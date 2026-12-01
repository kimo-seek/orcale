window.__ModuleLoader__.load({
  id: 'orcale',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useCallback, useEffect, useMemo, useRef, useState } = React
    const createPortal = (() => {
      try {
        const dom = require('react-dom')
        return typeof dom.createPortal === 'function' ? dom.createPortal : null
      } catch {
        return null
      }
    })()

    /** Two orca portraits, embedded so the client bundle stays self-contained. */
    const FACE_HEAD = /*__FACE_HEAD__*/
    const FACE_WORK = /*__FACE_WORK__*/
    /** The diving orca: NOAA Fisheries illustration, public domain, tinted. */
    const DIVE_IMG = /*__FACE_DIVE__*/

    /**
     * The "Dive" look is drawn in vector, not embedded as a bitmap: a flat orca
     * in profile at the surface, and a small underwater scene where it heads
     * down for as long as a reply runs. `__ID__` is replaced per instance so
     * two copies on the page never share a gradient or symbol id.
     */
    const SCENE_SVG = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <clipPath id="slice0-__ID__"><rect x="6.0" y="18" width="8.8" height="60"/></clipPath>
        <clipPath id="slice1-__ID__"><rect x="14.8" y="18" width="8.8" height="60"/></clipPath>
        <clipPath id="slice2-__ID__"><rect x="23.6" y="18" width="8.8" height="60"/></clipPath>
        <clipPath id="slice3-__ID__"><rect x="32.4" y="18" width="8.8" height="60"/></clipPath>
        <clipPath id="slice4-__ID__"><rect x="41.2" y="18" width="8.8" height="60"/></clipPath>
        <clipPath id="slice5-__ID__"><rect x="50.0" y="18" width="8.8" height="60"/></clipPath>
        <clipPath id="slice6-__ID__"><rect x="58.8" y="18" width="8.8" height="60"/></clipPath>
        <clipPath id="slice7-__ID__"><rect x="67.6" y="18" width="8.8" height="60"/></clipPath>
        <clipPath id="slice8-__ID__"><rect x="76.4" y="18" width="8.8" height="60"/></clipPath>
        <clipPath id="slice9-__ID__"><rect x="85.2" y="18" width="8.8" height="60"/></clipPath>
      </defs>
      <g class="ob-scene-orca">
          <g class="ob-scene-band" style="--a:2.6;animation-delay:0.0s"><image href="__IMG__" x="6.0" y="27" width="88.0" height="43" preserveAspectRatio="xMidYMid meet" clip-path="url(#slice0-__ID__)"/></g>
          <g class="ob-scene-band" style="--a:2.76;animation-delay:0.095s"><image href="__IMG__" x="6.0" y="27" width="88.0" height="43" preserveAspectRatio="xMidYMid meet" clip-path="url(#slice1-__ID__)"/></g>
          <g class="ob-scene-band" style="--a:2.92;animation-delay:0.19s"><image href="__IMG__" x="6.0" y="27" width="88.0" height="43" preserveAspectRatio="xMidYMid meet" clip-path="url(#slice2-__ID__)"/></g>
          <g class="ob-scene-band" style="--a:3.08;animation-delay:0.285s"><image href="__IMG__" x="6.0" y="27" width="88.0" height="43" preserveAspectRatio="xMidYMid meet" clip-path="url(#slice3-__ID__)"/></g>
          <g class="ob-scene-band" style="--a:3.56;animation-delay:0.38s"><image href="__IMG__" x="6.0" y="27" width="88.0" height="43" preserveAspectRatio="xMidYMid meet" clip-path="url(#slice4-__ID__)"/></g>
          <g class="ob-scene-band" style="--a:3.4;animation-delay:0.475s"><image href="__IMG__" x="6.0" y="27" width="88.0" height="43" preserveAspectRatio="xMidYMid meet" clip-path="url(#slice5-__ID__)"/></g>
          <g class="ob-scene-band" style="--a:3.56;animation-delay:0.57s"><image href="__IMG__" x="6.0" y="27" width="88.0" height="43" preserveAspectRatio="xMidYMid meet" clip-path="url(#slice6-__ID__)"/></g>
          <g class="ob-scene-band" style="--a:3.72;animation-delay:0.665s"><image href="__IMG__" x="6.0" y="27" width="88.0" height="43" preserveAspectRatio="xMidYMid meet" clip-path="url(#slice7-__ID__)"/></g>
          <g class="ob-scene-band" style="--a:3.88;animation-delay:0.76s"><image href="__IMG__" x="6.0" y="27" width="88.0" height="43" preserveAspectRatio="xMidYMid meet" clip-path="url(#slice8-__ID__)"/></g>
          <g class="ob-scene-band" style="--a:4.04;animation-delay:0.855s"><image href="__IMG__" x="6.0" y="27" width="88.0" height="43" preserveAspectRatio="xMidYMid meet" clip-path="url(#slice9-__ID__)"/></g>
      </g>
      <g class="ob-scene-trails">
        <path class="ob-scene-trail" d="M8.5 60.0 L119.0 24.1" stroke="#9db4ff" stroke-width="1.12" stroke-linecap="round" fill="none" style="animation-delay:-0.00s"/>
        <path class="ob-scene-trail" d="M13.2 62.7 L88.5 38.2" stroke="#9db4ff" stroke-width="1.16" stroke-linecap="round" fill="none" style="animation-delay:-0.11s"/>
        <path class="ob-scene-trail" d="M23.5 83.3 L94.5 60.2" stroke="#9db4ff" stroke-width="0.97" stroke-linecap="round" fill="none" style="animation-delay:-0.22s"/>
        <path class="ob-scene-trail" d="M-22.3 85.0 L77.3 52.6" stroke="#9db4ff" stroke-width="0.74" stroke-linecap="round" fill="none" style="animation-delay:-0.33s"/>
        <path class="ob-scene-trail" d="M53.5 100.5 L151.2 68.8" stroke="#9db4ff" stroke-width="1.25" stroke-linecap="round" fill="none" style="animation-delay:-0.44s"/>
        <path class="ob-scene-trail" d="M-16.6 5.5 L75.1 -24.3" stroke="#9db4ff" stroke-width="0.75" stroke-linecap="round" fill="none" style="animation-delay:-0.55s"/>
        <path class="ob-scene-trail" d="M-13.8 28.2 L54.2 6.1" stroke="#9db4ff" stroke-width="1.12" stroke-linecap="round" fill="none" style="animation-delay:-0.66s"/>
        <path class="ob-scene-trail" d="M7.4 88.2 L98.7 58.5" stroke="#9db4ff" stroke-width="1.28" stroke-linecap="round" fill="none" style="animation-delay:-0.77s"/>
      </g>
      <g class="ob-scene-fish">
        <path d="M0 0 C2.6-4.2 10.4-4.4 14.6 0 C10.4 4.4 2.6 4.2 0 0 Z M14.6 0 L20-3.6 L20 3.6 Z" fill="#b9c8f5"/>
        <circle cx="3.6" cy="-0.9" r="0.65" fill="#0b1220"/>
      </g>
      <g class="ob-scene-fish ob-scene-fish-b">
        <path d="M0 0 C2.6-4.2 10.4-4.4 14.6 0 C10.4 4.4 2.6 4.2 0 0 Z M14.6 0 L20-3.6 L20 3.6 Z" fill="#b9c8f5"/>
        <circle cx="3.6" cy="-0.9" r="0.65" fill="#0b1220"/>
      </g>
      <g class="ob-scene-dots">
        <circle class="ob-scene-dot" cx="32.5" cy="53.5" r="2.5" fill="#cfe0ff" style="animation-delay:-0.00s"/>
        <circle class="ob-scene-dot" cx="51.2" cy="64.3" r="1.2" fill="#cfe0ff" style="animation-delay:-0.08s"/>
        <circle class="ob-scene-dot" cx="7.3" cy="67.7" r="1.2" fill="#cfe0ff" style="animation-delay:-0.11s"/>
        <circle class="ob-scene-dot" cx="41.4" cy="87.3" r="1.4" fill="#cfe0ff" style="animation-delay:-0.18s"/>
        <circle class="ob-scene-dot" cx="59.2" cy="93.4" r="2.3" fill="#cfe0ff" style="animation-delay:-0.24s"/>
        <circle class="ob-scene-dot" cx="89.9" cy="48.3" r="2.9" fill="#cfe0ff" style="animation-delay:-0.29s"/>
        <circle class="ob-scene-dot" cx="16.7" cy="51.9" r="1.7" fill="#cfe0ff" style="animation-delay:-0.37s"/>
        <circle class="ob-scene-dot" cx="19.9" cy="75.1" r="2.4" fill="#cfe0ff" style="animation-delay:-0.40s"/>
        <circle class="ob-scene-dot" cx="52.2" cy="49.1" r="1.2" fill="#cfe0ff" style="animation-delay:-0.45s"/>
        <circle class="ob-scene-dot" cx="63.9" cy="67.4" r="1.8" fill="#cfe0ff" style="animation-delay:-0.52s"/>
        <circle class="ob-scene-dot" cx="43.9" cy="61.0" r="2.8" fill="#cfe0ff" style="animation-delay:-0.58s"/>
        <circle class="ob-scene-dot" cx="25.5" cy="74.7" r="2.2" fill="#cfe0ff" style="animation-delay:-0.65s"/>
        <circle class="ob-scene-dot" cx="68.2" cy="60.4" r="3.2" fill="#cfe0ff" style="animation-delay:-0.67s"/>
        <circle class="ob-scene-dot" cx="40.8" cy="83.9" r="1.4" fill="#cfe0ff" style="animation-delay:-0.74s"/>
        <circle class="ob-scene-dot" cx="7.5" cy="79.4" r="2.7" fill="#cfe0ff" style="animation-delay:-0.80s"/>
        <circle class="ob-scene-dot" cx="81.0" cy="61.7" r="2.6" fill="#cfe0ff" style="animation-delay:-0.85s"/>
        <circle class="ob-scene-dot" cx="55.0" cy="68.8" r="2.9" fill="#cfe0ff" style="animation-delay:-0.93s"/>
        <circle class="ob-scene-dot" cx="45.7" cy="79.2" r="1.2" fill="#cfe0ff" style="animation-delay:-0.97s"/>
        <circle class="ob-scene-dot" cx="60.9" cy="95.7" r="2.8" fill="#cfe0ff" style="animation-delay:-1.00s"/>
        <circle class="ob-scene-dot" cx="37.9" cy="79.4" r="1.1" fill="#cfe0ff" style="animation-delay:-1.07s"/>
      </g>
    </svg>`

    let sceneSeq = 0
    function sceneMarkup() {
      sceneSeq += 1
      return SCENE_SVG.split('__ID__').join(`s${sceneSeq}`).split('__IMG__').join(DIVE_IMG)
    }

    const SLOT = 'conversation.composer.dock'
    const SETTINGS_SLOT = 'plugins.bundle.config'
    const BUNDLE = 'orcale'
    const ROUTE = '/orcale/state'
    const REFRESH_MS = 120_000
    const SMALL_WIDTH = 300
    const LARGE_WIDTH = 560
    /** Windows offered for the consumption curve, widest first. */
    const CURVE_RANGES = [
      { id: '7d', ms: 7 * 24 * 3_600_000, label: 'range7d', foot: 'today' },
      { id: '1d', ms: 24 * 3_600_000, label: 'range1d', foot: 'lastDay' },
      { id: '1h', ms: 3_600_000, label: 'range1h', foot: 'lastHour' },
    ]
    const PREF_KEY = 'orcale-pref'
    const HISTORY_KEY = 'orcale-history'
    const HISTORY_DAYS = 7
    /** How long after a reply the balance drop may still be recorded by the API. */
    const SPEND_GRACE_MS = 180_000
    const EMPTY_NODES = []

    const STRINGS = {
      fr: {
        title: 'Orcale',
        updated: 'Actualisé à',
        refresh: 'Actualiser',
        topUp: 'Recharger sur DeepSeek',
        loading: 'Lecture du solde…',
        modeDock: 'Barre',
        modeFloat: 'Flottant',
        look: 'Habillage',
        lookClassic: 'Portraits',
        lookDive: 'Plongée',
        lookNote: "S'applique tout de suite au widget, sans redémarrer DSH.",
        swimming: 'Réponse en cours',
        chat: 'Ce chat',
        lastRequest: 'Dernière requête',
        currentRequest: 'En cours',
        detail: 'Voir le détail',
        close: 'Fermer',
        requests: 'Requêtes',
        average: 'Moyenne',
        curve: 'Consommation',
        today: "Aujourd'hui",
        range7d: '7 j',
        range1d: '24 h',
        range1h: '1 h',
        lastDay: '24 dernières heures',
        lastHour: 'Dernière heure',
        curveRange: 'Plage du graphique',
        noRange: 'Pas encore assez de relevés sur cette plage.',
        threshold: 'Alerter sous',
        request: 'Requête',
        noRequests: 'Aucune requête mesurée pour ce chat.',
        pending: 'Pas encore mesuré : la baisse du solde n’a pas encore été relevée.',
        noHistory: 'Historique en cours de constitution.',
        hide: 'Masquer le montant',
        show: 'Afficher le montant',
        notifyOn: 'Notifications activées',
        notifyOff: 'Activer les notifications',
        notifyBlocked: 'Notifications bloquées',
        offline: 'hors ligne',
        justNow: "à l'instant",
        minutesAgo: 'il y a {n} min',
        hoursAgo: 'il y a {n} h',
        estimate: "d'après la baisse du solde",
        errors: {
          'missing-key': 'Aucune clé DEEPSEEK_API_KEY configurée.',
          'bad-key': 'Clé refusée par DeepSeek (401). Vérifie la clé dans les réglages.',
          'no-credit': 'Crédit épuisé côté DeepSeek (402).',
          'rate-limited': 'Trop de requêtes (429). Réessaie dans un instant.',
          network: 'Réseau indisponible.',
          'no-balance': "DeepSeek n'a renvoyé aucun solde.",
          unknown: 'Solde illisible.',
        },
        retry: 'Réessayer',
      },
      en: {
        title: 'Orcale',
        updated: 'Updated at',
        refresh: 'Refresh',
        topUp: 'Top up on DeepSeek',
        loading: 'Reading balance…',
        modeDock: 'Dock',
        modeFloat: 'Floating',
        look: 'Look',
        lookClassic: 'Portraits',
        lookDive: 'Dive',
        lookNote: 'Applies to the widget straight away, no DSH restart.',
        swimming: 'Replying',
        chat: 'This chat',
        lastRequest: 'Last request',
        currentRequest: 'Running',
        detail: 'See details',
        close: 'Close',
        requests: 'Requests',
        average: 'Average',
        curve: 'Spending',
        today: 'Today',
        range7d: '7 d',
        range1d: '24 h',
        range1h: '1 h',
        lastDay: 'Last 24 hours',
        lastHour: 'Last hour',
        curveRange: 'Chart range',
        noRange: 'Not enough readings for this range yet.',
        threshold: 'Warn under',
        request: 'Request',
        noRequests: 'No measured request in this chat yet.',
        pending: 'Not measured yet: the balance drop has not been recorded.',
        noHistory: 'History is still filling up.',
        hide: 'Hide amount',
        show: 'Show amount',
        notifyOn: 'Notifications on',
        notifyOff: 'Enable notifications',
        notifyBlocked: 'Notifications blocked',
        offline: 'offline',
        justNow: 'just now',
        minutesAgo: '{n} min ago',
        hoursAgo: '{n} h ago',
        estimate: 'from the balance drop',
        errors: {
          'missing-key': 'No DEEPSEEK_API_KEY configured.',
          'bad-key': 'DeepSeek rejected the key (401). Check it in settings.',
          'no-credit': 'Credit exhausted on DeepSeek (402).',
          'rate-limited': 'Too many requests (429). Retry shortly.',
          network: 'Network unavailable.',
          'no-balance': 'DeepSeek returned no balance.',
          unknown: 'Unreadable balance.',
        },
        retry: 'Retry',
      },
    }
    const t = (navigator.language || 'en').toLowerCase().startsWith('fr') ? STRINGS.fr : STRINGS.en
    const locale = t === STRINGS.fr ? 'fr-FR' : 'en-US'

    const money = new Intl.NumberFormat(locale, {
      style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol',
      minimumFractionDigits: 2, maximumFractionDigits: 2,
    })
    const small = new Intl.NumberFormat(locale, {
      style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol',
      minimumFractionDigits: 2, maximumFractionDigits: 2,
    })

    function formatMoney(value) {
      const n = Number(value)
      return money.format(Number.isFinite(n) ? n : 0)
    }

    function formatCost(value) {
      const n = Number(value)
      if (!Number.isFinite(n)) return '—'
      if (n > 0 && n < 0.005) return `< ${small.format(0.01)}`
      return small.format(n)
    }

    function formatTime(ms) {
      if (!ms) return '—'
      const d = new Date(ms)
      return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
    }

    function formatAgo(ms) {      if (!ms) return ''
      const diff = Date.now() - ms
      if (diff < 60_000) return t.justNow
      if (diff < 3_600_000) return t.minutesAgo.replace('{n}', String(Math.round(diff / 60_000)))
      return t.hoursAgo.replace('{n}', String(Math.round(diff / 3_600_000)))
    }

    function formatTokens(count) {
      const n = Number(count)
      if (!Number.isFinite(n) || n <= 0) return '0'
      if (n < 1000) return String(Math.round(n))
      if (n < 1_000_000) return `${(n / 1000).toFixed(n < 10_000 ? 1 : 0)}k`
      return `${(n / 1_000_000).toFixed(1)}M`
    }

    function cleanChats(value) {
      const out = {}
      if (value && typeof value === 'object') {
        for (const [key, entry] of Object.entries(value)) {
          if (entry && typeof entry.total === 'number' && Number.isFinite(entry.total)) {
            out[key] = { total: entry.total, at: typeof entry.at === 'number' ? entry.at : 0 }
          }
        }
      }
      return out
    }

    function cleanCosts(value) {
      const out = {}
      if (value && typeof value === 'object') {
        for (const [session, entries] of Object.entries(value)) {
          if (!entries || typeof entries !== 'object') continue
          const kept = {}
          for (const [key, amount] of Object.entries(entries)) {
            if (typeof amount === 'number' && Number.isFinite(amount)) kept[key] = amount
          }
          out[session] = kept
        }
      }
      return out
    }

    function readPref() {
      try {
        const raw = JSON.parse(window.localStorage.getItem(PREF_KEY) || '{}')
        const chats = cleanChats(raw.chats)
        // migrate the single-chat shape written by older builds
        if (raw.chatStart && typeof raw.chatStart.sessionId === 'string' && !chats[raw.chatStart.sessionId]) {
          chats[raw.chatStart.sessionId] = { total: raw.chatStart.total, at: raw.chatStart.at || 0 }
        }
        return {
          mode: raw.mode === 'float' ? 'float' : 'dock',
          hidden: raw.hidden === true,
          threshold: typeof raw.threshold === 'number' && raw.threshold >= 0 ? raw.threshold : 2,
          pos: raw.pos && typeof raw.pos.x === 'number' && typeof raw.pos.y === 'number' ? raw.pos : null,
          notifiedLevel: typeof raw.notifiedLevel === 'string' ? raw.notifiedLevel : 'ok',
          notifiedAt: typeof raw.notifiedAt === 'number' ? raw.notifiedAt : 0,
          lastKnown: raw.lastKnown && typeof raw.lastKnown.total === 'number' ? raw.lastKnown : null,
          range: CURVE_RANGES.some(r => r.id === raw.range) ? raw.range : '7d',
          look: raw.look === 'classic' ? 'classic' : 'dive',
          chats,
          costs: cleanCosts(raw.costs),
        }
      } catch {
        return {
          mode: 'dock', hidden: false, threshold: 2, pos: null, notifiedLevel: 'ok',
          notifiedAt: 0, lastKnown: null, range: '7d', look: 'dive', chats: {}, costs: {},
        }
      }
    }

    /** Tiny persisted preference store shared by the dock entry and its portal. */
    const store = (() => {
      let state = readPref()
      const listeners = new Set()
      return {
        get: () => state,
        subscribe(listener) {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        set(patch) {
          state = { ...state, ...patch }
          try { window.localStorage.setItem(PREF_KEY, JSON.stringify(state)) } catch { /* private mode */ }
          for (const listener of [...listeners]) listener()
        },
      }
    })()

    function useStore() {
      const [, force] = useState(0)
      useEffect(() => store.subscribe(() => { force(v => v + 1) }), [])
      return store.get()
    }

    function readHistory() {
      try {
        const raw = JSON.parse(window.localStorage.getItem(HISTORY_KEY) || '[]')
        if (!Array.isArray(raw)) return []
        const floor = Date.now() - HISTORY_DAYS * 86_400_000
        return raw.filter(p => p && typeof p.t === 'number' && typeof p.v === 'number' && p.t >= floor)
      } catch {
        return []
      }
    }

    function appendHistory(total) {
      try {
        const list = readHistory()
        const last = list[list.length - 1]
        if (!last || Date.now() - last.t > 5 * 60_000 || Math.abs(last.v - total) > 0.001) {
          list.push({ t: Date.now(), v: total })
        }
        const floor = Date.now() - HISTORY_DAYS * 86_400_000
        const kept = list.filter(p => p.t >= floor).slice(-1200)
        window.localStorage.setItem(HISTORY_KEY, JSON.stringify(kept))
      } catch { /* storage full or unavailable */ }
    }

    function readUsage(value) {
      if (!value || typeof value !== 'object') return null
      const pick = (...keys) => {
        for (const key of keys) {
          const v = value[key]
          if (typeof v === 'number' && Number.isFinite(v)) return v
        }
        return null
      }
      const input = pick('uncachedInputTokens', 'inputTokens', 'input', 'promptTokens')
      const cacheRead = pick('cacheReadTokens', 'cachedInputTokens', 'cacheRead', 'cacheHitTokens')
      const cacheWrite = pick('cacheWriteTokens', 'cacheWrite')
      const output = pick('outputTokens', 'output', 'completionTokens')
      if (input === null && cacheRead === null && cacheWrite === null && output === null) return null
      return { input: input || 0, cacheRead: cacheRead || 0, cacheWrite: cacheWrite || 0, output: output || 0 }
    }

    function mergeUsage(a, b) {
      if (!a) return { ...b }
      return {
        input: a.input + b.input,
        cacheRead: a.cacheRead + b.cacheRead,
        cacheWrite: a.cacheWrite + b.cacheWrite,
        output: a.output + b.output,
      }
    }

    function priceFor(pricing, model) {
      if (!pricing) return null
      const key = typeof model === 'string' ? model.toLowerCase() : ''
      return pricing[key] || pricing.default || null
    }

    /** USD for one usage bucket set under one price row (prices are per 1M tokens). */
    function costOf(usage, price) {
      if (!usage || !price) return null
      const value = (usage.input * price.input
        + usage.cacheRead * price.cacheRead
        + usage.cacheWrite * price.cacheWrite
        + usage.output * price.output) / 1_000_000
      return Number.isFinite(value) ? value : null
    }

    /** First text block of a user message, short enough for one row. */
    function previewOf(node) {
      const blocks = Array.isArray(node && node.content) ? node.content : []
      for (const block of blocks) {
        if (block && typeof block.text === 'string' && block.text.trim() !== '') {
          const text = block.text.replace(/\s+/g, ' ').trim()
          return text.length > 46 ? `${text.slice(0, 45)}…` : text
        }
      }
      return ''
    }

    /**
     * Fold the loaded chat into one entry per request: a user message and every
     * assistant message that answers it, until the next user message.
     */
    function foldRequests(nodes) {
      const requests = []
      let current = null
      for (const node of nodes) {
        if (!node) continue
        if (node.kind === 'user') {
          current = { index: requests.length + 1, time: node.time, end: node.time, preview: previewOf(node), usage: null, model: null }
          requests.push(current)
          continue
        }
        if (node.kind !== 'assistant') continue
        if (!current) {
          current = { index: requests.length + 1, time: node.time, end: node.time, preview: '', usage: null, model: null }
          requests.push(current)
        }
        if (node.time > current.end) current.end = node.time
        const model = (node.requestConfig && node.requestConfig.model)
          || (node.providerMetadata && node.providerMetadata.model)
          || null
        if (model) current.model = model
        const usage = readUsage(node.usage)
        if (usage) current.usage = mergeUsage(current.usage, usage)
      }
      return requests
    }

    /**
     * Turn the balance curve into real money per request.
     *
     * A request owns the time it ran plus a grace window after its last
     * message, because the balance only drops once DeepSeek bills the reply —
     * up to a couple of minutes later. The grace stops at the next request, so
     * one drop is never charged twice. A drop is shared between the requests
     * that were running during the reading interval, in proportion to the time
     * each of them spent running; when none was running, it goes to the request
     * that just ended.
     *
     * @returns Map of request index to the USD that left the account during it.
     */
    function attributeSpend(readings, requests, now) {
      const costs = new Map()
      if (!Array.isArray(readings) || readings.length < 2 || requests.length === 0) return costs
      const windows = requests.map((request, position) => {
        const next = requests[position + 1]
        const end = Math.max(request.time, request.end || request.time)
        const cap = next ? next.time : now
        return {
          index: request.index,
          start: request.time,
          end,
          grace: Math.max(end, Math.min(end + SPEND_GRACE_MS, cap)),
        }
      })
      for (let index = 0; index < readings.length - 1; index += 1) {
        const before = readings[index]
        const after = readings[index + 1]
        const drop = before.v - after.v
        if (!(drop > 0.0001)) continue
        const running = []
        let runningFor = 0
        for (const window of windows) {
          const overlap = Math.min(after.t, window.end) - Math.max(before.t, window.start)
          if (overlap > 0) { running.push([window.index, overlap]); runningFor += overlap }
        }
        if (runningFor > 0) {
          for (const [owning, overlap] of running) {
            costs.set(owning, (costs.get(owning) || 0) + (drop * overlap) / runningFor)
          }
          continue
        }
        let owner = null
        let widest = 0
        for (const window of windows) {
          const overlap = Math.min(after.t, window.grace) - Math.max(before.t, window.end)
          if (overlap > widest) { widest = overlap; owner = window }
        }
        if (owner) costs.set(owner.index, (costs.get(owner.index) || 0) + drop)
      }
      return costs
    }

    function useBalance() {
      const [data, setData] = useState(null)
      const [loading, setLoading] = useState(true)

      const load = useCallback(force => {
        setLoading(true)
        const suffix = force ? '?refresh=1' : ''
        fetch(ROUTE + suffix, { cache: 'no-store', headers: { accept: 'application/json' } })
          .then(response => {
            if (!response.ok) throw new Error(`http-${response.status}`)
            return response.json()
          })
          .then(next => {
            setData(next)
            if (next && next.ok === true) {
              store.set({ lastKnown: { total: next.total, currency: next.currency, at: next.at } })
              appendHistory(next.total)
            }
          })
          .catch(error => {
            const code = String((error && error.message) || error)
            setData({ ok: false, error: /^http-/.test(code) ? code : 'network' })
          })
          .finally(() => { setLoading(false) })
      }, [])

      useEffect(() => {
        load(false)
        const id = window.setInterval(() => load(false), REFRESH_MS)
        return () => window.clearInterval(id)
      }, [load])

      return {
        data,
        loading,
        refresh: useCallback(() => load(true), [load]),
        reload: useCallback(() => load(false), [load]),
      }
    }

    function useSpending(props, pricing) {
      const useChat = props && typeof props.useChat === 'function' ? props.useChat : null
      const useProjection = props && typeof props.useProjection === 'function' ? props.useProjection : null
      const nodes = useChat ? useChat(snapshot => (snapshot && snapshot.legacy ? snapshot.legacy.nodes : EMPTY_NODES)) : EMPTY_NODES
      const projection = useProjection ? useProjection('tokenUsage') : null

      return useMemo(() => {
        const requests = foldRequests(nodes || EMPTY_NODES)
        for (const request of requests) {
          request.cost = costOf(request.usage, priceFor(pricing, request.model))
        }
        const summed = requests.reduce((acc, r) => (r.usage ? mergeUsage(acc, r.usage) : acc), null)
        const sessionUsage = readUsage(projection) || summed
        // The chat total is the sum of the listed requests, so the headline and
        // the rows always agree; the projection only answers when the window is
        // too paged to list any request.
        const rowTotal = requests.reduce((acc, r) => acc + (r.cost || 0), 0)
        const rowsHaveCost = requests.some(r => r.cost !== null)
        const chatCost = requests.length > 0
          ? (rowsHaveCost ? rowTotal : null)
          : costOf(sessionUsage, priceFor(pricing, null))
        const last = requests.length > 0 ? requests[requests.length - 1] : null
        const priced = requests.filter(r => r.cost !== null)
        return {
          requests,
          chatCost,
          lastRequest: last,
          requestCount: requests.length,
          average: priced.length > 0 ? rowTotal / priced.length : null,
          totalTokens: sessionUsage,
          model: last ? last.model : null,
        }
      }, [nodes, projection, pricing])
    }

    function levelFor(total, threshold) {
      if (typeof total !== 'number') return 'ok'
      if (total <= threshold * 0.5) return 'danger'
      if (total <= threshold) return 'warn'
      return 'ok'
    }

    function notifyLevel(level, total, threshold) {
      if (typeof Notification === 'undefined') return
      if (Notification.permission !== 'granted') return
      const state = store.get()
      if (state.notifiedLevel === level) return
      if (Date.now() - state.notifiedAt < 6 * 3_600_000) return
      const title = level === 'danger' ? 'Solde DeepSeek très bas' : 'Solde DeepSeek bas'
      try {
        new Notification(title, {
          body: `${formatMoney(total)} restants — seuil ${formatMoney(threshold)}`,
          tag: 'orcale',
          silent: false,
        })
        store.set({ notifiedLevel: level, notifiedAt: Date.now() })
      } catch { /* notifications unavailable */ }
    }

    /**
     * The chat view keeps a `[data-chat-running]` element on screen for the
     * whole time its "Deep diving" status shows — including the gaps between
     * two model calls, which is exactly when a turn looks over but is not.
     * Watching that element keeps the portrait in step with the badge.
     */
    function useRunningIndicator() {
      const [visible, setVisible] = useState(false)
      useEffect(() => {
        // A plain read on each mutation: the selector is one attribute test, and
        // requestAnimationFrame can stay parked in a window that never paints.
        const read = () => setVisible(document.querySelector('[data-chat-running]') !== null)
        read()
        const observer = new MutationObserver(read)
        observer.observe(document.body, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['data-chat-running', 'data-holding'],
        })
        return () => observer.disconnect()
      }, [])
      return visible
    }

    /**
     * A boolean that switches on at once and off only after `holdMs` without
     * activity — so a short gap inside one turn does not look like the end.
     */
    function useStableFlag(flag, holdMs) {
      const [stable, setStable] = useState(flag)
      const timer = useRef(null)
      useEffect(() => {
        window.clearTimeout(timer.current)
        if (flag) {
          setStable(true)
          return () => window.clearTimeout(timer.current)
        }
        timer.current = window.setTimeout(() => setStable(false), holdMs)
        return () => window.clearTimeout(timer.current)
      }, [flag, holdMs])
      return stable
    }

    function Orca({ size, swimming, tone, className, look }) {
      const scene = look === 'dive'
      // Two looks: the drawn portraits, or the vector scene where the orca
      // waits at the surface then keeps diving while a reply is written.
      return h('span', {
        className: `ob-av${swimming ? ' ob-swimming' : ''}${tone ? ` ob-tone-${tone}` : ''}`
          + `${scene ? ' ob-av-scene' : ''}${className ? ` ${className}` : ''}`,
        style: { width: `${size}px`, height: `${size}px` },
        'aria-hidden': true,
      },
        scene
          ? h('span', {
              className: 'ob-scene',
              dangerouslySetInnerHTML: { __html: sceneMarkup() },
            })
          : [
              h('img', { key: 'h', src: FACE_HEAD, alt: '', draggable: false, className: 'ob-av-head' }),
              h('img', { key: 'w', src: FACE_WORK, alt: '', draggable: false, className: 'ob-av-work' }),
            ])
    }

    function RefreshIcon() {
      return h('svg', { viewBox: '0 0 16 16', width: 13, height: 13, 'aria-hidden': true },
        h('path', {
          d: 'M13.2 8a5.2 5.2 0 1 1-1.6-3.7M13.4 2.4v3.1h-3.1',
          fill: 'none', stroke: 'currentColor', strokeWidth: 1.5,
          strokeLinecap: 'round', strokeLinejoin: 'round',
        }))
    }

    function EyeIcon({ off }) {
      return h('svg', { viewBox: '0 0 16 16', width: 13, height: 13, 'aria-hidden': true },
        h('path', {
          d: 'M1.6 8S4.2 3.9 8 3.9 14.4 8 14.4 8 11.8 12.1 8 12.1 1.6 8 1.6 8Z',
          fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, strokeLinejoin: 'round',
        }),
        h('circle', { cx: 8, cy: 8, r: 1.9, fill: 'currentColor' }),
        off ? h('path', { d: 'M2.4 13.6 13.6 2.4', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' }) : null)
    }

    function BellIcon() {
      return h('svg', { viewBox: '0 0 16 16', width: 13, height: 13, 'aria-hidden': true },
        h('path', {
          d: 'M4.2 6.6a3.8 3.8 0 0 1 7.6 0c0 3 1.1 3.9 1.1 3.9H3.1s1.1-.9 1.1-3.9Z',
          fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, strokeLinejoin: 'round',
        }),
        h('path', { d: 'M6.6 12.4a1.5 1.5 0 0 0 2.8 0', fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round' }))
    }

    function CloseIcon() {
      return h('svg', { viewBox: '0 0 16 16', width: 13, height: 13, 'aria-hidden': true },
        h('path', {
          d: 'M4 4l8 8M12 4l-8 8',
          fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round',
        }))
    }

    function DockIcon() {
      return h('svg', { viewBox: '0 0 16 16', width: 12, height: 12, 'aria-hidden': true },
        h('rect', { x: 1.5, y: 9, width: 13, height: 4.5, rx: 2.25, fill: 'none', stroke: 'currentColor', strokeWidth: 1.3 }),
        h('circle', { cx: 8, cy: 4.6, r: 2.4, fill: 'none', stroke: 'currentColor', strokeWidth: 1.3 }))
    }

    function FloatIcon() {
      return h('svg', { viewBox: '0 0 16 16', width: 12, height: 12, 'aria-hidden': true },
        h('circle', { cx: 10, cy: 6, r: 3.4, fill: 'none', stroke: 'currentColor', strokeWidth: 1.3 }),
        h('path', { d: 'M2 13.5h8', fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round', opacity: 0.6 }))
    }

    function Sparkline({ history, tall, width }) {
      const w = width || 100
      const height = tall ? 46 : 30
      const [hover, setHover] = useState(null)
      const list = useMemo(() => history.slice(-240), [history])
      const points = useMemo(() => {
        if (list.length < 2) return null
        const times = list.map(p => p.t)
        const values = list.map(p => p.v)
        const minT = Math.min(...times)
        const maxT = Math.max(...times)
        const minV = Math.min(...values)
        const maxV = Math.max(...values)
        const spanV = maxV - minV || 1
        return list.map((p, index) => {
          const x = maxT === minT ? (index / (list.length - 1)) * w : ((p.t - minT) / (maxT - minT)) * w
          const y = height - ((p.v - minV) / spanV) * (height - 8) - 4
          return [x, y]
        })
      }, [list, tall, w, height])

      if (!points) return h('div', { className: 'ob-note' }, t.noHistory)
      const line = points.map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
      const area = `${line} L${w} ${height} L0 ${height} Z`

      const onMove = event => {
        const rect = event.currentTarget.getBoundingClientRect()
        if (rect.width === 0) return
        const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
        let best = 0
        let bestDistance = Infinity
        for (let index = 0; index < points.length; index += 1) {
          const distance = Math.abs(points[index][0] / w - ratio)
          if (distance < bestDistance) { bestDistance = distance; best = index }
        }
        setHover(best)
      }

      const active = hover !== null && points[hover] ? points[hover] : null

      return h('div', { className: 'ob-spark', onMouseMove: onMove, onMouseLeave: () => setHover(null) },
        h('svg', {
          className: 'ob-spark-svg', viewBox: `0 0 ${w} ${height}`,
          preserveAspectRatio: 'none', style: { height: `${height}px` }, 'aria-hidden': true,
        },
          h('path', { d: area, fill: 'url(#ob-spark-fill)' }),
          h('defs', null, h('linearGradient', { id: 'ob-spark-fill', x1: 0, y1: 0, x2: 0, y2: 1 },
            h('stop', { offset: '0', stopColor: 'rgba(109,141,255,.45)' }),
            h('stop', { offset: '1', stopColor: 'rgba(109,141,255,0)' }))),
          h('path', { d: line, fill: 'none', stroke: '#7a96ff', strokeWidth: 1.4, strokeLinejoin: 'round', strokeLinecap: 'round' }),
          points.map(([x, y], index) => h('circle', {
            key: index, cx: x, cy: y, r: index === hover ? 4.2 : 3,
            fill: index === hover ? '#ffffff' : '#c6d4ff',
          }))),
        active
          ? h('div', {
              className: 'ob-spark-tip',
              style: { left: `${(active[0] / w) * 100}%`, top: `${(active[1] / height) * 100}%` },
            }, `${formatTime(list[hover].t)} · ${formatMoney(list[hover].v)}`)
          : null)
    }

    function RequestRow({ request, hidden }) {
      const usage = request.usage
      const tokens = usage
        ? `${formatTokens(usage.input)} entrée · ${formatTokens(usage.cacheRead)} cache · ${formatTokens(usage.output)} sortie`
        : null
      return h('li', null,
        h('div', { className: 'ob-req-main' },
          h('span', { className: 'ob-req-name' }, `${t.request} ${request.index}`),
          h('span', { className: 'ob-req-preview' }, request.preview),
          h('span', { className: 'ob-req-time' }, formatTime(request.time)),
          h('span', { className: 'ob-req-cost', title: request.cost === null ? t.pending : null }, hidden ? '•••' : (request.cost === null ? '—' : formatCost(request.cost)))),
        tokens ? h('div', { className: 'ob-req-tokens' }, tokens) : null)
    }

    function Head({ data, lastKnown, total, hidden, swimming, level, onToggleHidden, big, look }) {
      const ready = data && data.ok === true
      const stale = !ready && lastKnown !== null
      const titleRow = onToggleHidden
        ? h('div', { className: 'ob-title-row' },
            h('span', { className: 'ob-title' }, t.title),
            h('button', {
              type: 'button',
              className: 'ob-icon-btn',
              title: hidden ? t.show : t.hide,
              'aria-label': hidden ? t.show : t.hide,
              'aria-pressed': hidden,
              onClick: onToggleHidden,
            }, h(EyeIcon, { off: hidden })))
        : null
      return h('div', { className: 'ob-head' },
        h(Orca, { size: big ? 74 : 58, swimming, tone: level, look }),
        h('div', { className: 'ob-head-text' },
          titleRow,
          h('div', { className: 'ob-total' + (stale ? ' ob-total-stale' : '') },
            hidden ? '•••' : (total === null ? '— $' : formatMoney(total)),
            !hidden && total !== null
              ? h('span', { className: 'ob-total-cur' }, ready ? (data.currency || 'USD') : t.offline)
              : null),
          stale ? h('div', { className: 'ob-stale' }, formatAgo(lastKnown.at)) : null,
          swimming ? h('div', { className: 'ob-busy' }, h('span', { className: 'ob-dot' }), t.swimming) : null))
    }

    function SmallPanel({ ctx }) {
      const { data, lastKnown, hidden, level, swimming, spending, onToggleHidden, onClose, onDetail, onMode, onRefresh, loading, mode } = ctx
      const ready = data && data.ok === true
      const errorCode = data && data.ok !== true ? (data.error || 'unknown') : null
      const last = spending.lastRequest

      return h('div', {
        className: 'ob-panel ob-panel-small',
        role: 'dialog',
        'aria-label': t.title,
        style: { position: 'fixed', left: `${ctx.pos.left}px`, width: `${SMALL_WIDTH}px`, ...ctx.pos.anchor },
      },
        h(Head, { data, lastKnown, total: ready ? data.total : (lastKnown ? lastKnown.total : null), hidden, swimming, level, onToggleHidden, look: ctx.look }),

        errorCode
          ? h('div', { className: 'ob-error' },
              h('span', null, t.errors[errorCode] || `${t.errors.unknown} (${errorCode})`),
              h('button', { type: 'button', className: 'ob-text-btn', onClick: onRefresh }, t.retry))
          : null,

        h('div', { className: 'ob-lines' },
          h('div', { className: 'ob-line' },
            h('span', null, t.chat),
            h('b', null, hidden ? '•••' : (spending.chatCost === null ? '—' : formatCost(spending.chatCost)))),
          h('div', { className: 'ob-line' },
            h('span', null, last ? `${t.lastRequest} · ${formatTime(last.time)}` : t.lastRequest),
            h('b', { title: last && last.cost !== null ? null : t.pending }, hidden ? '•••' : (last && last.cost !== null ? formatCost(last.cost) : '—')))),

        h('button', { type: 'button', className: 'ob-open', onClick: onDetail },
          h('span', null, t.detail),
          h('span', { className: 'ob-open-chev', 'aria-hidden': true }, '›')),

        h('div', { className: 'ob-modes', role: 'group', 'aria-label': 'Mode' },
          h('button', {
            type: 'button', className: 'ob-mode' + (mode === 'dock' ? ' ob-mode-on' : ''),
            'aria-pressed': mode === 'dock', onClick: () => onMode('dock'),
          }, h(DockIcon), t.modeDock),
          h('button', {
            type: 'button', className: 'ob-mode' + (mode === 'float' ? ' ob-mode-on' : ''),
            'aria-pressed': mode === 'float', onClick: () => onMode('float'),
          }, h(FloatIcon), t.modeFloat)),

        h('div', { className: 'ob-footer' },
          h('span', null, ready ? `${t.updated} ${formatTime(data.at)}` : (errorCode ? '' : t.loading)),
          h('button', {
            type: 'button', className: 'ob-icon-btn' + (loading ? ' ob-spin' : ''),
            title: t.refresh, 'aria-label': t.refresh, onClick: onRefresh,
          }, h(RefreshIcon))))
    }

    function LargePanel({ ctx }) {
      const {
        data, lastKnown, hidden, level, swimming, spending, history, threshold,
        permission, mode, range, look, onRange, onLook, onToggleHidden, onClose, onThreshold, onNotify, onMode, onRefresh, loading,
      } = ctx
      const ready = data && data.ok === true
      const errorCode = data && data.ok !== true ? (data.error || 'unknown') : null
      const active = CURVE_RANGES.find(entry => entry.id === range) || CURVE_RANGES[0]

      // Only the readings inside the selected window are drawn and summed.
      const points = useMemo(() => {
        const from = Date.now() - active.ms
        return history.filter(point => point.t >= from)
      }, [history, active.ms])

      const burn = useMemo(() => {
        if (points.length < 2) return null
        const first = points[0]
        const last = points[points.length - 1]
        const hours = (last.t - first.t) / 3_600_000
        // an hour-long window needs a shorter span before a rate means anything
        if (hours < (active.ms <= 3_600_000 ? 0.08 : 0.5)) return null
        return (last.v - first.v) / hours
      }, [points, active.ms])

      const rangeSpend = useMemo(() => {
        if (active.id === '7d') {
          const midnight = new Date()
          midnight.setHours(0, 0, 0, 0)
          const todays = points.filter(p => p.t >= midnight.getTime())
          if (todays.length < 2) return null
          return Math.max(0, todays[0].v - todays[todays.length - 1].v)
        }
        if (points.length < 2) return null
        return Math.max(0, points[0].v - points[points.length - 1].v)
      }, [points, active.id])

      const rate = burn === null || !Number.isFinite(burn)
        ? ''
        : (Math.abs(burn) < 0.005 ? '0.00' : `${burn > 0 ? '+' : ''}${burn.toFixed(2)}`) + ' $/h'

      // The list runs oldest first, so opening the detail view should land on
      // the newest request: scroll the box to its end once, when it first has
      // rows (scrolling again later would fight someone reading the history).
      const listRef = useRef(null)
      const reachedEnd = useRef(false)
      useEffect(() => {
        const node = listRef.current
        if (!node || reachedEnd.current) return
        node.scrollTop = node.scrollHeight
        reachedEnd.current = true
      }, [spending.requests.length])

      const requests = spending.requests

      return h('div', {
        className: 'ob-panel ob-panel-large',
        role: 'dialog',
        'aria-label': t.title,
        style: {
          position: 'fixed',
          left: `${ctx.pos.left}px`,
          top: `${ctx.pos.top}px`,
          width: `${Math.min(LARGE_WIDTH, Math.max(280, window.innerWidth - 32))}px`,
          maxHeight: ctx.pos.anchor.maxHeight,
        },
      },
        h('div', { className: 'ob-large-head' },
          h('span', { className: 'ob-large-title' }, t.title),
          h('div', { className: 'ob-large-actions' },
            h('button', {
              type: 'button',
              className: 'ob-icon-btn',
              title: hidden ? t.show : t.hide,
              'aria-label': hidden ? t.show : t.hide,
              'aria-pressed': hidden,
              onClick: onToggleHidden,
            }, h(EyeIcon, { off: hidden })),
            h('button', {
              type: 'button', className: 'ob-icon-btn', title: t.close, 'aria-label': t.close, onClick: onClose,
            }, h(CloseIcon)))),

        h(Head, { data, lastKnown, total: ready ? data.total : (lastKnown ? lastKnown.total : null), hidden, swimming, level, big: true, look: ctx.look }),

        errorCode
          ? h('div', { className: 'ob-error' },
              h('span', null, t.errors[errorCode] || `${t.errors.unknown} (${errorCode})`),
              h('button', { type: 'button', className: 'ob-text-btn', onClick: onRefresh }, t.retry))
          : null,

        h('div', { className: 'ob-stats' },
          h('div', { className: 'ob-stat' },
            h('span', null, t.chat),
            h('b', null, hidden ? '•••' : (spending.chatCost === null ? '—' : formatCost(spending.chatCost)))),
          h('div', { className: 'ob-stat' },
            h('span', null, t.requests),
            h('b', null, String(spending.requestCount)))),

        h('div', { className: 'ob-curve' },
          h('div', { className: 'ob-curve-head' },
            h('span', null, t.curve),
            h('span', { className: 'ob-curve-rate' }, rate)),
          h('div', { className: 'ob-range', role: 'group', 'aria-label': t.curveRange },
            CURVE_RANGES.map(entry => h('button', {
              key: entry.id,
              type: 'button',
              className: 'ob-range-btn' + (entry.id === active.id ? ' ob-range-on' : ''),
              'aria-pressed': entry.id === active.id,
              onClick: () => onRange(entry.id),
            }, t[entry.label]))),
          points.length < 2
            ? h('div', { className: 'ob-note' }, t.noRange)
            : h(Sparkline, { history: points, tall: true, width: 524 }),
          rangeSpend === null
            ? null
            : h('div', { className: 'ob-curve-foot' }, `${t[active.foot]} · ${formatCost(rangeSpend)}`)),

        h('div', { className: 'ob-threshold' },
          h('label', { htmlFor: 'ob-threshold-input' }, t.threshold),
          h('span', { className: 'ob-threshold-input' },
            h('input', {
              id: 'ob-threshold-input', type: 'number', min: 0, step: 0.5,
              value: String(threshold),
              onChange: event => onThreshold(Number(event.target.value)),
            }),
            h('span', { className: 'ob-unit' }, '$')),
          h('button', {
            type: 'button',
            className: 'ob-icon-btn' + (permission === 'granted' ? ' ob-on' : ''),
            title: permission === 'granted' ? t.notifyOn : (permission === 'denied' ? t.notifyBlocked : t.notifyOff),
            'aria-label': t.notifyOn, onClick: onNotify,
          }, h(BellIcon))),

        h('div', { className: 'ob-look' },
          h('span', null, t.look),
          h('div', { className: 'ob-range', role: 'group', 'aria-label': t.look },
            h('button', {
              type: 'button',
              className: 'ob-range-btn' + (look === 'classic' ? ' ob-range-on' : ''),
              'aria-pressed': look === 'classic',
              onClick: () => onLook('classic'),
            }, t.lookClassic),
            h('button', {
              type: 'button',
              className: 'ob-range-btn' + (look === 'dive' ? ' ob-range-on' : ''),
              'aria-pressed': look === 'dive',
              onClick: () => onLook('dive'),
            }, t.lookDive))),

        h('div', { className: 'ob-usage' },
          h('div', { className: 'ob-usage-head' },
            h('span', null, t.requests),
            h('span', { className: 'ob-usage-hint' }, t.estimate)),
          requests.length === 0
            ? h('div', { className: 'ob-note' }, t.noRequests)
            : h('ul', { className: 'ob-usage-list ob-usage-scroll', ref: listRef },
                requests.map(request => h(RequestRow, {
                  key: request.index,
                  request,
                  hidden,
                })))),

        h('a', {
          className: 'ob-link', href: 'https://platform.deepseek.com/top_up',
          target: '_blank', rel: 'noreferrer', onClick: onClose,
        }, t.topUp, h('span', { 'aria-hidden': true }, ' ↗')),

        h('div', { className: 'ob-modes', role: 'group', 'aria-label': 'Mode' },
          h('button', {
            type: 'button', className: 'ob-mode' + (mode === 'dock' ? ' ob-mode-on' : ''),
            'aria-pressed': mode === 'dock', onClick: () => onMode('dock'),
          }, h(DockIcon), t.modeDock),
          h('button', {
            type: 'button', className: 'ob-mode' + (mode === 'float' ? ' ob-mode-on' : ''),
            'aria-pressed': mode === 'float', onClick: () => onMode('float'),
          }, h(FloatIcon), t.modeFloat)),

        h('div', { className: 'ob-footer' },
          h('span', null, ready ? `${t.updated} ${formatTime(data.at)}` : (errorCode ? '' : t.loading)),
          h('button', {
            type: 'button', className: 'ob-icon-btn' + (loading ? ' ob-spin' : ''),
            title: t.refresh, 'aria-label': t.refresh, onClick: onRefresh,
          }, h(RefreshIcon))))
    }

    /** The Plugins-page card: pick the avatar look without opening the widget. */
    function LookCard() {
      useStore()
      const current = store.get().look
      const option = (id, label) => h('button', {
        key: id,
        type: 'button',
        className: 'ob-range-btn' + (current === id ? ' ob-range-on' : ''),
        'aria-pressed': current === id,
        onClick: () => store.set({ look: id }),
      }, label)
      return h('div', { className: 'ob-card' },
        h('span', { className: 'ob-card-title' }, t.look),
        h('div', { className: 'ob-range' },
          option('classic', t.lookClassic),
          option('dive', t.lookDive)),
        h('p', { className: 'ob-card-note' }, t.lookNote))
    }

    function OrcaWidget(props) {
      const pref = useStore()
      const { data, loading, refresh, reload } = useBalance()
      const rawSpending = useSpending(props, data && data.pricing ? data.pricing : null)
      const [history, setHistory] = useState(() => readHistory())
      const [view, setView] = useState('closed')
      const [permission, setPermission] = useState(() => (typeof Notification === 'undefined' ? 'denied' : Notification.permission))
      const [pos, setPos] = useState({ left: 12, top: 80, anchor: { bottom: '12px' } })
      const [dragPos, setDragPos] = useState(null)
      const anchorRef = useRef(null)
      const panelRef = useRef(null)
      const drag = useRef(null)
      const justDragged = useRef(false)

      const useChat = props && typeof props.useChat === 'function' ? props.useChat : null
      const busy = useChat
        ? useChat(snapshot => {
            const legacy = snapshot && snapshot.legacy
            if (!legacy) return false
            if (legacy.partial !== null && legacy.partial !== undefined) return true
            return Array.isArray(legacy.runningCalls) && legacy.runningCalls.length > 0
          })
        : false
      // A turn with tool calls drops out of "busy" for a moment between two
      // model calls. The running badge stays on screen through those gaps, so
      // it decides; the session flag is only a fallback when the badge is not
      // rendered at all.
      const indicator = useRunningIndicator()
      const swimming = useStableFlag(busy || indicator, 10_000)

      // Restore persisted chat starts, recorded costs and balance history.
      const [restored, setRestored] = useState(false)
      useEffect(() => {
        let cancelled = false
        fetch('/orcale/store', { cache: 'no-store' })
          .then(response => (response.ok ? response.json() : null))
          .then(saved => {
            if (cancelled || !saved) return
            const patch = {}
            const chats = cleanChats(saved.chats)
            if (Object.keys(chats).length > 0) {
              patch.chats = { ...chats, ...store.get().chats }
            }
            const costs = cleanCosts(saved.costs)
            if (Object.keys(costs).length > 0) {
              const merged = { ...costs }
              for (const [session, entries] of Object.entries(store.get().costs)) {
                merged[session] = { ...(merged[session] || {}), ...entries }
              }
              patch.costs = merged
            }
            if (Object.keys(patch).length > 0) store.set(patch)
            if (Array.isArray(saved.history) && saved.history.length > 0) {
              const merged = new Map()
              for (const point of [...saved.history, ...readHistory()]) {
                if (point && typeof point.t === 'number' && typeof point.v === 'number') merged.set(point.t, point)
              }
              const list = [...merged.values()].sort((a, b) => a.t - b.t).slice(-1200)
              try { window.localStorage.setItem(HISTORY_KEY, JSON.stringify(list)) } catch { /* quota */ }
              setHistory(list)
            }
          })
          .catch(() => { /* no persisted state */ })
          .finally(() => { if (!cancelled) setRestored(true) })
        return () => { cancelled = true }
      }, [])

      const saveTimer = useRef(null)
      const saveState = useCallback(() => {
        if (saveTimer.current) window.clearTimeout(saveTimer.current)
        saveTimer.current = window.setTimeout(() => {
          const state = store.get()
          const body = JSON.stringify({ chats: state.chats, costs: state.costs, history: readHistory() })
          fetch('/orcale/store', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body,
          }).catch(() => { /* persistence is best effort */ })
        }, 1500)
      }, [])

      useEffect(() => {
        if (restored) saveState()
      }, [data, pref.chats, pref.costs, restored, saveState])

      // Remember where each chat started, so "ce chat" stays real money after a switch.
      const sessionId = props && typeof props.sessionId === 'string' ? props.sessionId : 'local'
      useEffect(() => {
        if (!data || data.ok !== true || !restored) return
        const chats = store.get().chats
        if (chats[sessionId]) return
        store.set({ chats: { ...chats, [sessionId]: { total: data.total, at: Date.now() } } })
      }, [data, sessionId, restored])

      useEffect(() => { setView('closed') }, [pref.mode])

      useEffect(() => {
        if (!data || data.ok !== true) return
        const level = levelFor(data.total, pref.threshold)
        notifyLevel(level, data.total, pref.threshold)
        if (level === 'ok' && pref.notifiedLevel !== 'ok') store.set({ notifiedLevel: 'ok' })
      }, [data, pref.threshold])

      useEffect(() => {
        if (view === 'closed') return undefined
        setHistory(readHistory())
        const timer = window.setInterval(() => setHistory(readHistory()), 30_000)
        return () => window.clearInterval(timer)
      }, [view])

      /** Anchor the small panel on whichever side of the trigger has room. */
      const placeSmall = useCallback(() => {
        const el = anchorRef.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        const width = SMALL_WIDTH
        const left = Math.min(Math.max(12, rect.left), Math.max(12, window.innerWidth - width - 12))
        const above = rect.top - 12
        const below = window.innerHeight - rect.bottom - 12
        if (above >= 220 || above >= below) {
          setPos({ left, top: 12, anchor: { bottom: `${Math.max(12, window.innerHeight - rect.top + 10)}px`, maxHeight: `${Math.min(above, window.innerHeight - 24)}px` } })
        } else {
          setPos({ left, top: rect.bottom + 10, anchor: { top: `${rect.bottom + 10}px`, maxHeight: `${Math.max(160, below)}px` } })
        }
      }, [])

      /** Center the large panel and keep it inside the viewport. */
      const placeLarge = useCallback(() => {
        const width = Math.min(LARGE_WIDTH, Math.max(280, window.innerWidth - 32))
        const left = Math.max(16, Math.round((window.innerWidth - width) / 2))
        setPos({ left, top: 32, anchor: { maxHeight: `${Math.max(240, window.innerHeight - 64)}px` } })
      }, [])

      useEffect(() => {
        if (view === 'closed') return undefined
        if (view === 'large') placeLarge(); else placeSmall()
        const onDown = event => {
          const target = event.target
          if (anchorRef.current && anchorRef.current.contains(target)) return
          if (panelRef.current && panelRef.current.contains(target)) return
          setView('closed')
        }
        const onKey = event => { if (event.key === 'Escape') setView('closed') }
        const onResize = () => { if (view === 'large') placeLarge(); else placeSmall() }
        document.addEventListener('pointerdown', onDown, true)
        document.addEventListener('keydown', onKey)
        window.addEventListener('resize', onResize)
        return () => {
          document.removeEventListener('pointerdown', onDown, true)
          document.removeEventListener('keydown', onKey)
          window.removeEventListener('resize', onResize)
        }
      }, [view, placeSmall, placeLarge])

      const onPointerDown = event => {
        if (pref.mode !== 'float') return
        const el = anchorRef.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        drag.current = {
          pointerId: event.pointerId,
          offsetX: event.clientX - rect.left,
          offsetY: event.clientY - rect.top,
          startX: event.clientX,
          startY: event.clientY,
          moved: false,
        }
        try { el.setPointerCapture(event.pointerId) } catch { /* older engines */ }
      }

      const onPointerMove = event => {
        const state = drag.current
        if (!state || state.pointerId !== event.pointerId) return
        if (!state.moved && Math.hypot(event.clientX - state.startX, event.clientY - state.startY) < 4) return
        state.moved = true
        const width = anchorRef.current ? anchorRef.current.offsetWidth : 90
        const left = Math.min(Math.max(6, event.clientX - state.offsetX), window.innerWidth - width - 6)
        const top = Math.min(Math.max(6, event.clientY - state.offsetY), window.innerHeight - 40)
        setDragPos({ x: left, y: top })
      }

      const onPointerUp = event => {
        const state = drag.current
        drag.current = null
        if (!state || state.pointerId !== event.pointerId) return
        if (state.moved) {
          justDragged.current = true
          setDragPos(current => {
            if (current) store.set({ pos: current })
            return current
          })
        }
      }

      const onClick = () => {
        if (justDragged.current) {
          justDragged.current = false
          return
        }
        const next = view === 'closed' ? 'small' : 'closed'
        setView(next)
        if (next !== 'closed') { reload(); setHistory(readHistory()) }
      }

      const requestNotify = async () => {
        if (typeof Notification === 'undefined') return
        let next = Notification.permission
        if (next === 'default') {
          try { next = await Notification.requestPermission() } catch { next = 'denied' }
        }
        setPermission(next)
        if (next === 'granted') {
          try {
            new Notification('Orque veille sur ton solde', { body: `Alerte sous ${formatMoney(pref.threshold)}`, tag: 'orca-test' })
            store.set({ notifiedLevel: 'ok', notifiedAt: 0 })
          } catch { /* ignore */ }
        }
      }

      useEffect(() => {
        if (!swimming) return undefined
        // While a reply runs, sample faster so each request's real cost is caught.
        const id = window.setInterval(() => refresh(), 45_000)
        return () => window.clearInterval(id)
      }, [swimming, refresh])

      const wasSwimming = useRef(false)
      useEffect(() => {
        const previous = wasSwimming.current
        wasSwimming.current = swimming
        if (!previous || swimming) return undefined
        // The reply just ended: DeepSeek bills it within seconds, so read the
        // balance twice to close the request instead of leaving a "—" for
        // up to two minutes.
        const soon = window.setTimeout(() => refresh(), 8_000)
        const later = window.setTimeout(() => refresh(), 45_000)
        return () => { window.clearTimeout(soon); window.clearTimeout(later) }
      }, [swimming, refresh])

      const ready = data && data.ok === true
      const lastKnown = pref.lastKnown
      const total = ready ? data.total : (lastKnown ? lastKnown.total : null)

      const spending = useMemo(() => {
        const attributed = attributeSpend(history, rawSpending.requests, Date.now())
        const remembered = pref.costs && pref.costs[sessionId] ? pref.costs[sessionId] : {}
        const requests = rawSpending.requests.map(request => {
          const key = String(Math.round(request.time))
          const live = attributed.has(request.index) ? attributed.get(request.index) : null
          const saved = typeof remembered[key] === 'number' ? remembered[key] : null
          return { ...request, costKey: key, cost: live !== null ? live : saved }
        })
        const start = pref.chats ? pref.chats[sessionId] : null
        return {
          ...rawSpending,
          requests,
          lastRequest: requests.length > 0 ? requests[requests.length - 1] : null,
          chatCost: start && typeof total === 'number' ? Math.max(0, start.total - total) : null,
        }
      }, [history, rawSpending, pref.chats, pref.costs, sessionId, total])

      // Freeze each measured request cost, so returning to this chat keeps its prices.
      useEffect(() => {
        if (!restored) return
        const remembered = pref.costs && pref.costs[sessionId] ? pref.costs[sessionId] : {}
        const fresh = spending.requests.filter(request => request.cost !== null && remembered[request.costKey] !== request.cost)
        if (fresh.length === 0) return
        const costs = { ...pref.costs }
        const forSession = { ...remembered }
        for (const request of fresh) forSession[request.costKey] = request.cost
        // keep the file bounded: newest 300 requests per chat, newest 30 chats
        const keys = Object.keys(forSession).sort((a, b) => Number(a) - Number(b))
        costs[sessionId] = keys.length > 300
          ? Object.fromEntries(keys.slice(-300).map(key => [key, forSession[key]]))
          : forSession
        const sessions = Object.keys(costs)
        for (const stale of sessions.slice(0, Math.max(0, sessions.length - 30))) delete costs[stale]
        store.set({ costs })
      }, [spending, pref.costs, sessionId, restored])
      const level = levelFor(total, pref.threshold)
      const hidden = pref.hidden
      const label = total === null ? '— $' : (hidden ? '•••' : formatMoney(total))
      const floating = pref.mode === 'float'
      const position = floating ? (dragPos || pref.pos) : null

      const pillStyle = floating
        ? (position
            ? { position: 'fixed', left: `${position.x}px`, top: `${position.y}px`, right: 'auto', bottom: 'auto' }
            : { position: 'fixed', right: '24px', bottom: '96px' })
        : undefined

      const pill = h('button', {
        type: 'button',
        ref: anchorRef,
        className: `ob-pill ob-tone-${level}${floating ? ' ob-pill-float' : ''}${view !== 'closed' ? ' ob-pill-open' : ''}`,
        style: pillStyle,
        'aria-haspopup': 'dialog',
        'aria-expanded': view !== 'closed',
        'aria-label': `${t.title} ${label}`,
        title: `${t.title} · ${label}`,
        onPointerDown,
        onPointerMove,
        onPointerUp,
        onClick,
      },
        h(Orca, { size: floating ? 26 : 20, swimming, tone: level, look: pref.look }),
        h('span', { className: 'ob-label' }, label))

      const ctx = {
        data, lastKnown, loading, hidden, level, swimming, spending, history, threshold: pref.threshold,
        permission, mode: pref.mode, pos, range: pref.range, look: pref.look,
        onToggleHidden: () => store.set({ hidden: !hidden }),
        onLook: next => store.set({ look: next === 'classic' ? 'classic' : 'dive' }),
        onRange: next => {
          if (!CURVE_RANGES.some(entry => entry.id === next)) return
          store.set({ range: next })
        },
        onThreshold: next => {
          if (!Number.isFinite(next) || next < 0) return
          store.set({ threshold: next, notifiedLevel: 'ok' })
        },
        onMode: next => { store.set({ mode: next }); setView('closed') },
        onRefresh: () => { refresh(); setHistory(readHistory()) },
        onNotify: requestNotify,
        onDetail: () => { setView('large'); reload(); setHistory(readHistory()) },
        onClose: () => setView('closed'),
      }

      const intoBody = node => (createPortal ? createPortal(node, document.body) : node)

      const panel = view === 'closed'
        ? null
        : (view === 'large'
            ? h('div', { ref: panelRef, className: 'ob-layer' }, h(LargePanel, { ctx }))
            : h('div', { ref: panelRef, className: 'ob-layer' }, h(SmallPanel, { ctx })))

      if (floating) {
        return h(React.Fragment, null, intoBody(pill), view === 'closed' ? null : intoBody(panel))
      }
      return h(React.Fragment, null, pill, view === 'closed' ? null : intoBody(panel))
    }

    const CSS = `
      .ob-layer { position: fixed; inset: 0; z-index: 1100; pointer-events: none; }
      .ob-layer > * { pointer-events: auto; }

      .ob-av {
        position: relative;
        display: inline-flex;
        flex: none;
        border-radius: 50%;
        overflow: hidden;
        box-shadow: 0 0 0 1px rgba(122,150,255,.45), 0 0 9px rgba(77,107,255,.30);
        background: #0a1020;
        transform-origin: 50% 55%;
      }
      .ob-av img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: opacity .5s ease;
      }
      /* One portrait at a time: the head at rest, the orca while it works. */
      .ob-av-head, .ob-av-work { opacity: 0; }
      .ob-av:not(.ob-swimming) .ob-av-head { opacity: 1; }
      .ob-av.ob-swimming .ob-av-work { opacity: 1; }
      @media (prefers-reduced-motion: reduce) {
        .ob-av img { transition: none; }
      }
      .ob-tone-warn { box-shadow: 0 0 0 1px rgba(240,180,80,.65), 0 0 10px rgba(240,180,80,.30); }
      .ob-tone-danger { box-shadow: 0 0 0 1px rgba(232,96,108,.75), 0 0 10px rgba(232,96,108,.35); }

      /* Dive look: the CC0 orca silhouette in DeepSeek blue, no background of
         its own. The artwork faces right, so the group is mirrored to swim
         left; the extra -5.4deg cancels the tilt baked into the drawing, which
         makes the resting pose genuinely horizontal. */
      .ob-scene { position: absolute; inset: 0; display: block; }
      .ob-scene svg { width: 100%; height: 100%; display: block; }
      .ob-scene-orca { transform-box: view-box; transform-origin: 50% 50%; }
      .ob-av-scene:not(.ob-swimming) .ob-scene-orca { animation: ob-surface 6s ease-in-out infinite; }
      .ob-av-scene.ob-swimming .ob-scene-orca { animation: ob-dive 2.4s ease-in-out infinite; }
      /* the wave starts at the nose and travels down the body: each band runs
         the same sine, a little later and with a wider swing than the last */
      .ob-scene-band { animation: ob-wave 1.9s ease-in-out infinite; }
      @keyframes ob-wave {
        0%, 100% { transform: translateY(calc(var(--a) * -1px)); }
        50% { transform: translateY(calc(var(--a) * 1px)); }
      }
      .ob-scene-dot, .ob-scene-fish, .ob-scene-trail { opacity: 0; }
      .ob-av-scene.ob-swimming .ob-scene-dot { animation: ob-rise .5s linear infinite; }
      .ob-av-scene.ob-swimming .ob-scene-dot:nth-of-type(2) { animation-delay: -.2s; }
      .ob-av-scene.ob-swimming .ob-scene-dot:nth-of-type(3) { animation-delay: -.4s; }
      .ob-av-scene.ob-swimming .ob-scene-dot:nth-of-type(4) { animation-delay: -.55s; }
      .ob-av-scene.ob-swimming .ob-scene-dot:nth-of-type(5) { animation-delay: -.7s; }
      .ob-av-scene.ob-swimming .ob-scene-dot:nth-of-type(6) { animation-delay: -.85s; }
      .ob-av-scene.ob-swimming .ob-scene-dot:nth-of-type(7) { animation-delay: -1s; }
      .ob-av-scene.ob-swimming .ob-scene-dot:nth-of-type(8) { animation-delay: -.35s; }
      .ob-av-scene.ob-swimming .ob-scene-dot:nth-of-type(9) { animation-delay: -.6s; }
      .ob-av-scene.ob-swimming .ob-scene-trail { animation: ob-streak .42s linear infinite; }
      .ob-av-scene .ob-scene-fish { animation: ob-pass 9s linear infinite; }
      .ob-av-scene .ob-scene-fish-b { animation-duration: 13s; animation-delay: -4s; }
      @keyframes ob-surface {
        0%, 100% { transform: translate(3px, 0) rotate(-2deg); }
        50% { transform: translate(-3px, -1.2px) rotate(-4deg); }
      }
      /* camera follows: the orca stays in frame, nose down to the left */
      @keyframes ob-dive {
        0%, 100% { transform: translate(1px, -2px) rotate(-16deg); }
        50% { transform: translate(-2px, 2px) rotate(-21deg); }
      }
      /* bubbles and streaks climb against the dive, up and to the right */
      /* bubbles and streaks follow the body axis: 18 degrees up to the right */
      @keyframes ob-rise {
        0% { transform: translate(-12px, 3.9px); opacity: 0; }
        16% { opacity: .95; }
        80% { opacity: .95; }
        100% { transform: translate(38px, -12.3px); opacity: 0; }
      }
      @keyframes ob-streak {
        0% { transform: translate(-46px, 15px); opacity: 0; }
        22% { opacity: .5; }
        78% { opacity: .5; }
        100% { transform: translate(46px, -15px); opacity: 0; }
      }
      @keyframes ob-pass {
        0% { transform: translate(-20px, 0); opacity: 0; }
        12% { opacity: .55; }
        88% { opacity: .55; }
        100% { transform: translate(104px, -6px); opacity: 0; }
      }
      .ob-look {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-top: 12px;
        color: var(--dsw-alias-label-tertiary, #8b98ad);
        font-size: 11px;
      }
      .ob-look .ob-range { margin: 0; }
      .ob-card { display: flex; flex-direction: column; gap: 8px; padding: 2px 0; }
      .ob-card-title { font-size: 12px; color: var(--dsw-alias-label-secondary, #b8c3d6); }
      .ob-card .ob-range { margin: 0; }
      .ob-card-note { margin: 0; font-size: 11px; color: var(--dsw-alias-label-quaternary, #6b778a); }
      @media (prefers-reduced-motion: reduce) {
        .ob-av-scene .ob-scene-orca, .ob-av-scene .ob-scene-dot, .ob-av-scene .ob-scene-fish { animation: none !important; }
      }

      .ob-av.ob-swimming { animation: ob-swim 1.9s ease-in-out infinite, ob-glow 1.9s ease-in-out infinite; }
      @keyframes ob-swim {
        0%, 100% { transform: translateY(0) rotate(-3deg) scale(1); }
        35% { transform: translateY(-1.5px) rotate(2.5deg) scale(1.03); }
        70% { transform: translateY(0.5px) rotate(-1deg) scale(0.99); }
      }
      @keyframes ob-glow {
        0%, 100% { box-shadow: 0 0 0 1px rgba(122,150,255,.45), 0 0 8px rgba(77,107,255,.28); }
        50% { box-shadow: 0 0 0 2px rgba(122,150,255,.55), 0 0 16px rgba(77,107,255,.55); }
      }
      @media (prefers-reduced-motion: reduce) {
        .ob-av.ob-swimming { animation: none; }
      }

      .ob-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        box-sizing: border-box;
        max-width: 100%;
        padding: 1px 8px 1px 2px;
        border: none;
        border-radius: 999px;
        background: transparent;
        color: var(--dsw-alias-label-tertiary, #8b98ad);
        font: inherit;
        font-size: calc(var(--dsh-content-font-size-secondary, 13px) - 1px);
        font-variant-numeric: tabular-nums;
        line-height: 20px;
        white-space: nowrap;
        cursor: pointer;
        -webkit-user-select: none;
        user-select: none;
        touch-action: none;
      }
      .ob-pill:hover, .ob-pill:focus-visible, .ob-pill-open {
        background: var(--dsw-alias-interactive-bg-hover, rgba(255,255,255,.08));
        color: var(--dsw-alias-label-secondary, #b8c3d6);
        outline: none;
      }
      .ob-pill.ob-tone-warn .ob-label { color: #e8b45c; }
      .ob-pill.ob-tone-danger .ob-label { color: #e8606c; font-weight: 600; }
      .ob-pill:active { cursor: grabbing; }

      .ob-pill-float {
        z-index: 1090;
        padding: 4px 12px 4px 4px;
        gap: 7px;
        background: var(--dsw-specific-menu, rgba(20,26,38,.94));
        border: 0.5px solid var(--dsw-alias-border-l1, rgba(255,255,255,.14));
        box-shadow: var(--dsw-elevation-prominent, 0 10px 30px rgba(0,0,0,.45));
        backdrop-filter: var(--dsw-menu-backdrop-filter, blur(12px));
        color: var(--dsw-alias-label-secondary, #b8c3d6);
        cursor: grab;
      }
      .ob-pill-float:hover { background: var(--dsw-specific-menu, rgba(24,31,45,.98)); }

      .ob-panel {
        box-sizing: border-box;
        padding: 14px;
        border: 0.5px solid var(--dsw-alias-border-l1, rgba(255,255,255,.12));
        border-radius: var(--dsw-radius-lg, 12px);
        background: var(--dsw-specific-menu, var(--dsw-alias-bg-layer-3, #141a26));
        box-shadow: var(--dsw-elevation-prominent, 0 12px 40px rgba(0,0,0,.45));
        backdrop-filter: var(--dsw-menu-backdrop-filter, blur(14px));
        color: var(--dsw-alias-label-secondary, #b8c3d6);
        font-size: 12px;
        line-height: 18px;
        font-variant-numeric: tabular-nums;
        overflow-y: auto;
      }
      .ob-panel-small { z-index: 1101; }
      .ob-panel-large { z-index: 1102; padding: 18px; font-size: 13px; }

      .ob-head { display: flex; align-items: center; gap: 12px; }
      .ob-head-text { min-width: 0; flex: 1; }
      .ob-title-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
      .ob-title { color: var(--dsw-alias-label-primary, #e8edf7); font-weight: 500; }
      .ob-total {
        margin-top: 1px;
        color: var(--dsw-alias-label-primary, #e8edf7);
        font-size: 22px;
        line-height: 27px;
        font-weight: 600;
        letter-spacing: -0.01em;
      }
      .ob-panel-large .ob-total { font-size: 30px; line-height: 36px; }
      .ob-total-stale { opacity: .65; }
      .ob-total-cur { margin-left: 5px; color: var(--dsw-alias-label-tertiary, #8b98ad); font-size: 11px; font-weight: 500; }
      .ob-stale { color: var(--dsw-alias-label-quaternary, #6b778a); font-size: 11px; }
      .ob-busy { display: flex; align-items: center; gap: 5px; margin-top: 2px; color: var(--dsw-alias-brand-primary, #6f88ff); font-size: 11px; }
      .ob-dot { width: 5px; height: 5px; border-radius: 50%; background: currentColor; animation: ob-blink 1.1s ease-in-out infinite; }
      @keyframes ob-blink { 0%, 100% { opacity: .25; } 50% { opacity: 1; } }
      .ob-note { color: var(--dsw-alias-label-tertiary, #8b98ad); }
      .ob-error {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-top: 10px;
        padding: 7px 9px;
        border-radius: 8px;
        background: rgba(232,96,108,.10);
        color: var(--dsw-alias-label-error, #e06c75);
        font-size: 11px;
      }
      .ob-text-btn {
        flex: none;
        padding: 0;
        border: none;
        background: transparent;
        color: var(--dsw-alias-brand-primary, #6f88ff);
        font: inherit;
        font-size: 11px;
        cursor: pointer;
      }
      .ob-text-btn:hover { text-decoration: underline; }

      .ob-lines { margin-top: 12px; padding-top: 10px; border-top: 0.5px solid var(--dsw-alias-border-l2, rgba(255,255,255,.09)); }
      .ob-line {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 10px;
        color: var(--dsw-alias-label-tertiary, #8b98ad);
        font-size: 11px;
        padding: 2px 0;
      }
      .ob-line b { color: var(--dsw-alias-label-primary, #e8edf7); font-size: 13px; font-weight: 600; }

      .ob-open {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        width: 100%;
        margin-top: 10px;
        padding: 7px 10px;
        border: 0.5px solid var(--dsw-alias-border-l2, rgba(255,255,255,.10));
        border-radius: 8px;
        background: transparent;
        color: var(--dsw-alias-label-secondary, #b8c3d6);
        font: inherit;
        font-size: 12px;
        cursor: pointer;
      }
      .ob-open:hover {
        background: var(--dsw-alias-interactive-bg-hover, rgba(255,255,255,.06));
        color: var(--dsw-alias-label-primary, #e8edf7);
      }
      .ob-open-chev { color: var(--dsw-alias-label-quaternary, #6b778a); font-size: 15px; line-height: 1; }

      .ob-stats { display: flex; gap: 14px; margin-top: 12px; padding-top: 10px; border-top: 0.5px solid var(--dsw-alias-border-l2, rgba(255,255,255,.09)); }
      .ob-stat { flex: 1; display: flex; flex-direction: column; gap: 1px; min-width: 0; }
      .ob-stat span { color: var(--dsw-alias-label-tertiary, #8b98ad); font-size: 11px; }
      .ob-stat b { color: var(--dsw-alias-label-primary, #e8edf7); font-size: 15px; font-weight: 600; }

      .ob-curve { margin-top: 10px; }
      .ob-curve-head { display: flex; justify-content: space-between; color: var(--dsw-alias-label-tertiary, #8b98ad); font-size: 11px; }
      .ob-range { display: flex; gap: 3px; margin: 6px 0 2px; }
      .ob-range-btn {
        flex: none;
        padding: 2px 9px;
        border-radius: 999px;
        border: 0.5px solid var(--dsw-alias-border-l2, rgba(255,255,255,.10));
        background: transparent;
        color: var(--dsw-alias-label-tertiary, #8b98ad);
        font-size: 11px;
        line-height: 16px;
        cursor: pointer;
        font-family: inherit;
      }
      .ob-range-btn:hover { color: var(--dsw-alias-label-secondary, #b8c3d6); }
      .ob-range-on {
        background: rgba(122,150,255,.16);
        border-color: rgba(122,150,255,.45);
        color: var(--dsw-alias-label-primary, #e8edf7);
      }
      .ob-curve-rate { color: var(--dsw-alias-label-secondary, #b8c3d6); }
      .ob-spark { position: relative; margin-top: 4px; }
      .ob-spark-svg { display: block; width: 100%; }
      .ob-spark-tip {
        position: absolute;
        transform: translate(-50%, -135%);
        padding: 2px 7px;
        border-radius: 6px;
        background: var(--dsw-alias-bg-layer-1, rgba(16,22,34,.96));
        border: 0.5px solid var(--dsw-alias-border-l2, rgba(255,255,255,.14));
        color: var(--dsw-alias-label-primary, #e8edf7);
        font-size: 10px;
        white-space: nowrap;
        pointer-events: none;
      }
      .ob-curve-foot { margin-top: 4px; color: var(--dsw-alias-label-quaternary, #6b778a); font-size: 11px; }

      .ob-threshold { display: flex; align-items: center; gap: 8px; margin-top: 10px; color: var(--dsw-alias-label-tertiary, #8b98ad); font-size: 11px; }
      .ob-threshold label { flex: 1; }
      .ob-threshold-input {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        flex: none;
        padding: 3px 8px;
        border: 1px solid var(--dsw-alias-border-l2, rgba(255,255,255,.16));
        border-radius: 7px;
        background: var(--dsw-alias-bg-layer-2, rgba(255,255,255,.06));
        cursor: text;
        transition: border-color .12s ease, box-shadow .12s ease;
      }
      .ob-threshold-input:hover { border-color: var(--dsw-alias-border-l3, rgba(255,255,255,.28)); }
      .ob-threshold-input:focus-within {
        border-color: var(--dsw-alias-brand-primary, #5d78ff);
        box-shadow: 0 0 0 2px rgba(93,120,255,.25);
      }
      .ob-threshold-input input {
        width: 40px;
        border: none;
        background: transparent;
        color: var(--dsw-alias-label-primary, #e8edf7);
        font: inherit;
        font-variant-numeric: tabular-nums;
        text-align: right;
        outline: none;
        -moz-appearance: textfield;
        cursor: text;
      }
      .ob-threshold-input input:hover,
      .ob-threshold-input input:focus { cursor: text; }
      .ob-threshold-input input::-webkit-outer-spin-button,
      .ob-threshold-input input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
      .ob-unit { color: var(--dsw-alias-label-quaternary, #6b778a); }
      .ob-icon-btn.ob-on { color: var(--dsw-alias-brand-primary, #6f88ff); }

      .ob-usage { margin-top: 12px; padding-top: 10px; border-top: 0.5px solid var(--dsw-alias-border-l2, rgba(255,255,255,.09)); }
      .ob-usage-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; color: var(--dsw-alias-label-tertiary, #8b98ad); font-size: 11px; }
      .ob-usage-hint { color: var(--dsw-alias-label-quaternary, #6b778a); font-size: 10px; }
      .ob-usage-list { list-style: none; margin: 6px 0 0; padding: 0; }
      .ob-usage-list li { padding: 4px 0; }
      .ob-req-main {
        display: grid;
        grid-template-columns: 76px minmax(0, 1fr) 44px 62px;
        gap: 10px;
        align-items: baseline;
      }
      .ob-req-tokens { margin-top: 1px; padding-left: 76px; color: var(--dsw-alias-label-quaternary, #6b778a); font-size: 10px; }
      .ob-usage-scroll { max-height: 210px; overflow-y: auto; padding-right: 4px; }
      .ob-req-name { color: var(--dsw-alias-label-secondary, #b8c3d6); }
      .ob-req-preview { color: var(--dsw-alias-label-quaternary, #6b778a); font-size: 11px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .ob-req-time { color: var(--dsw-alias-label-quaternary, #6b778a); font-size: 11px; text-align: right; }
      .ob-req-cost { text-align: right; color: var(--dsw-alias-label-primary, #e8edf7); }

      .ob-large-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
      .ob-large-actions { display: flex; align-items: center; gap: 2px; }
      .ob-large-title { color: var(--dsw-alias-label-primary, #e8edf7); font-size: 12px; font-weight: 500; }

      .ob-link { display: inline-block; margin-top: 12px; color: var(--dsw-alias-brand-primary, #4d6bfe); text-decoration: none; }
      .ob-link:hover { text-decoration: underline; }
      .ob-modes { display: flex; gap: 4px; margin-top: 10px; padding: 3px; border-radius: 8px; background: var(--dsw-alias-bg-layer-2, rgba(255,255,255,.04)); }
      .ob-mode {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        flex: 1;
        padding: 4px 6px;
        border: none;
        border-radius: 6px;
        background: transparent;
        color: var(--dsw-alias-label-tertiary, #8b98ad);
        font: inherit;
        font-size: 11px;
        cursor: pointer;
      }
      .ob-mode:hover { color: var(--dsw-alias-label-secondary, #b8c3d6); }
      .ob-mode-on { background: var(--dsw-alias-bg-layer-1, rgba(255,255,255,.09)); color: var(--dsw-alias-label-primary, #e8edf7); }
      .ob-footer { display: flex; align-items: center; justify-content: space-between; margin-top: 8px; color: var(--dsw-alias-label-quaternary, #6b778a); font-size: 11px; }
      .ob-icon-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        padding: 0;
        border: none;
        border-radius: 6px;
        background: transparent;
        color: inherit;
        cursor: pointer;
      }
      .ob-icon-btn:hover { background: var(--dsw-alias-interactive-bg-hover, rgba(255,255,255,.08)); color: var(--dsw-alias-label-secondary, #b8c3d6); }
      .ob-spin svg { animation: ob-rotate 900ms linear infinite; }
      @keyframes ob-rotate { to { transform: rotate(360deg); } }
    `

    return {
      inject: ['slots'],
      apply(ctx) {
        const style = document.createElement('style')
        style.setAttribute('data-orcale', '')
        style.textContent = CSS
        document.head.appendChild(style)
        ctx.effect(() => () => style.remove())

        ctx.slots.inject(SLOT, () => ctx.slots.register({
          name: SLOT,
          id: 'orcale',
          order: 6,
        }, OrcaWidget))

        // The Plugins page shows this card in the Orcale row, so the look can
        // be changed without opening the widget.
        ctx.slots.inject(SETTINGS_SLOT, () => ctx.slots.register({
          name: SETTINGS_SLOT,
          key: BUNDLE,
        }, LookCard))
      },
    }
  },
})

