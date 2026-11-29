// Scratch check for attributeSpend: extracts the real function from the
// template so the test can never drift from the shipped code.
const fs = require('fs')
const path = require('path')

const source = fs.readFileSync(path.join(__dirname, '..', 'client.template.js'), 'utf8')
const start = source.indexOf('function attributeSpend(')
if (start < 0) throw new Error('attributeSpend not found')
const end = source.indexOf('\n    function useBalance(', start)
if (end < 0) throw new Error('end of attributeSpend not found')
const body = source.slice(start, end)
const factory = new Function('SPEND_GRACE_MS', `${body}\nreturn attributeSpend`)
const attributeSpend = factory(180_000)

const T = (h, m, s = 0) => new Date(2026, 0, 1, h, m, s).getTime()
const MIN = 60_000
let failures = 0

function check(name, got, want) {
  const round = list => list.map(([index, usd]) => [index, Number(usd.toFixed(6))])
  const ok = JSON.stringify(round(got)) === JSON.stringify(round(want))
  if (!ok) failures += 1
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name} -> ${JSON.stringify(round(got))}${ok ? '' : ` (attendu ${JSON.stringify(want)})`}`)
}

// A request that ran 10:00:00 -> 10:00:22, reading lands after it ended.
const solo = [{ index: 1, time: T(10, 0, 0), end: T(10, 0, 22) }]
check('réponse courte, lecture après la fin',
  [...attributeSpend([{ t: T(9, 59), v: 4.4 }, { t: T(10, 1), v: 4.34 }], solo, T(10, 5))],
  [[1, 0.06]])

// Same, but the two readings are right at the request and the drop is late.
check('baisse relevée dans la fenêtre de grâce',
  [...attributeSpend([{ t: T(10, 0, 30), v: 4.4 }, { t: T(10, 2), v: 4.38 }], solo, T(10, 10))],
  [[1, 0.02]])

// Two requests, two readings: each keeps its own money.
const two = [
  { index: 1, time: T(10, 0, 0), end: T(10, 0, 20) },
  { index: 2, time: T(10, 6, 0), end: T(10, 6, 30) },
]
check('deux requêtes séparées',
  [...attributeSpend([
    { t: T(9, 59), v: 4.4 }, { t: T(10, 1), v: 4.35 },
    { t: T(10, 5), v: 4.35 }, { t: T(10, 7), v: 4.3 },
  ], two, T(10, 20))].sort((a, b) => a[0] - b[0]),
  [[1, 0.05], [2, 0.05]])

// A drop twenty minutes after the last request must stay unassigned.
check('baisse hors fenêtre laissée de côté',
  [...attributeSpend([{ t: T(10, 20), v: 4.4 }, { t: T(10, 22), v: 4.2 }], solo, T(10, 30))],
  [])

// The newest request is still running: its window reaches "now".
check('requête en cours',
  [...attributeSpend([{ t: T(10, 0), v: 4.4 }, { t: T(10, 2), v: 4.36 }],
    [{ index: 1, time: T(10, 0, 10), end: T(10, 1, 50) }], T(10, 2, 10))],
  [[1, 0.04]])

// One reading interval covering two requests: the drop is shared in proportion
// to the time each one ran (20 s and 50 s), and the parts sum to the drop.
check('intervalle couvrant deux requêtes partagé au prorata',
  [...attributeSpend([{ t: T(10, 0), v: 4.4 }, { t: T(10, 6), v: 4.3 }],
    [{ index: 1, time: T(10, 0, 5), end: T(10, 0, 25) },
      { index: 2, time: T(10, 4), end: T(10, 4, 50) }], T(10, 6))].sort((a, b) => a[0] - b[0]),
  [[1, 0.1 * 20 / 70], [2, 0.1 * 50 / 70]])

// No readings, no requests: nothing to attribute.
check('aucune lecture', [...attributeSpend([], solo, T(10, 10))], [])
check('aucune requête', [...attributeSpend([{ t: T(9, 59), v: 4 }, { t: T(10, 1), v: 3 }], [], T(10, 1))], [])

console.log(failures === 0 ? '\nall checks passed' : `\n${failures} failing check(s)`)
process.exit(failures === 0 ? 0 : 1)
