/**
 * Orcale — host half.
 *
 * Two same-origin routes for the browser half:
 *   GET  /orcale/state   current DeepSeek balance (cached 60 s, ?refresh=1 forces)
 *   GET  /orcale/store   persisted widget state
 *   POST /orcale/store   save it
 *
 * The state lives in a JSON file next to the Harness profile because the web
 * GUI binds a new port on every launch, which wipes browser storage per origin.
 *
 * The API key is resolved per request through the credentials seam, so a
 * rotated DEEPSEEK_API_KEY applies without restarting the Harness.
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'

const BALANCE_URL = 'https://api.deepseek.com/user/balance'
const CACHE_TTL_MS = 60_000
const STORE_DIR = join(homedir(), '.dsh', 'orcale')
const STORE_FILE = join(STORE_DIR, 'state.json')
const LEGACY_FILE = join(homedir(), '.dsh', 'orca-balance', 'state.json')
const STORE_BODY_LIMIT = 256 * 1024

/** Last successful reading, so reopening the widget does not re-hit the API. */
const cache = { at: 0, body: null }

function json(body) {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  })
}

function amount(value) {
  const n = Number(value)
  return Number.isFinite(n) ? n : 0
}

async function readStore() {
  try {
    const parsed = JSON.parse(await readFile(STORE_FILE, 'utf8'))
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    // first launch under the new name: carry the previous file over
    try {
      const legacy = JSON.parse(await readFile(LEGACY_FILE, 'utf8'))
      if (legacy && typeof legacy === 'object') {
        await writeStore(legacy)
        return legacy
      }
    } catch { /* nothing to migrate */ }
    return {}
  }
}

async function writeStore(data) {
  await mkdir(STORE_DIR, { recursive: true })
  await writeFile(STORE_FILE, JSON.stringify(data), 'utf8')
}

/**
 * Read the platform balance once.
 * @param ctx - the plugin context, used for the credentials seam.
 * @returns a display-ready payload, or `{ ok: false, error }`.
 */
async function readBalance(ctx) {
  const hit = await ctx.credentials.resolve('DEEPSEEK_API_KEY')
  const key = hit && hit.value
  if (!key) return { ok: false, error: 'missing-key' }

  let response
  try {
    response = await fetch(BALANCE_URL, {
      headers: { authorization: `Bearer ${key}`, accept: 'application/json' },
      signal: AbortSignal.timeout(15_000),
    })
  } catch {
    return { ok: false, error: 'network' }
  }

  if (response.status === 401) return { ok: false, error: 'bad-key' }
  if (response.status === 402) return { ok: false, error: 'no-credit' }
  if (response.status === 429) return { ok: false, error: 'rate-limited' }
  if (!response.ok) return { ok: false, error: `http-${response.status}` }

  const body = await response.json()
  const infos = Array.isArray(body && body.balance_infos) ? body.balance_infos : []
  if (infos.length === 0) return { ok: false, error: 'no-balance' }

  const info = infos.find(entry => entry && entry.currency === 'USD') || infos[0]
  return {
    ok: true,
    available: body.is_available !== false,
    currency: String(info.currency || 'USD'),
    total: amount(info.total_balance),
    granted: amount(info.granted_balance),
    toppedUp: amount(info.topped_up_balance),
    at: Date.now(),
  }
}

/** Answer GET and POST on the persisted widget state. */
async function handleStore(req, res) {
  if (req.method === 'GET' || req.method === 'HEAD') {
    const stored = await readStore()
    res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
    res.end(req.method === 'HEAD' ? undefined : JSON.stringify(stored))
    return
  }

  if (req.method !== 'POST') {
    res.writeHead(405, { allow: 'GET, HEAD, POST' })
    res.end()
    return
  }

  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > STORE_BODY_LIMIT) {
      res.writeHead(413)
      res.end()
      return
    }
    chunks.push(chunk)
  }

  try {
    const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'))
    if (!parsed || typeof parsed !== 'object') throw new Error('not an object')
    await writeStore(parsed)
    res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' })
    res.end('{"ok":true}')
  } catch {
    res.writeHead(400, { 'content-type': 'application/json; charset=utf-8' })
    res.end('{"ok":false}')
  }
}

export const inject = ['webServer', 'credentials']

/**
 * Register the widget routes on the GUI's own web server.
 * @param ctx - plugin context with `webServer` and `credentials`.
 */
export function apply(ctx) {
  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: '/orcale/state',
    resource: async request => {
      let force = false
      try {
        force = new URL(request.url).searchParams.has('refresh')
      } catch {
        force = false
      }

      const fresh = cache.body !== null && Date.now() - cache.at < CACHE_TTL_MS
      if (!force && fresh) return json(cache.body)

      try {
        const body = await readBalance(ctx)
        if (body.ok) {
          cache.body = body
          cache.at = Date.now()
        }
        return json(body)
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error)
        return json({ ok: false, error: message })
      }
    },
  }))

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: '/orcale/store',
    handler: (req, res) => { void handleStore(req, res) },
  }))
}
