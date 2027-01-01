/* the sums behind the live figures of chunking, MCP, fine-tuning and testing. No page code here, so they can be tested alone. */

/* ---------- chunking ---------- */
export const TITLE = 'Returns policy';
export const PAGE = [
  ['Sending back', 'You can send back any item within 30 days. It must be unused and in its box. We pay the postage.'],
  ['Refunds', 'We pay the money back within 5 days after the item arrives. It goes to the card you paid with. Gift cards are not refunded.'],
  ['Repairs', 'A broken lamp is repaired free for 2 years. After that it costs 15 euros. Send it with the receipt.'],
];
export const ASK = [
  ['Until when can I send an item back?', ['send back', '30 days']],
  ['When do I get my money back?', ['money back', '5 days']],
  ['What does a repair cost after 2 years?', ['2 years', '15 euros']],
];
const SKIP = new Set('a an and any are be can do does get how i in is it me my of the to until we what when with you your after'.split(' '));
const stem = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 5);
const body = PAGE.map((p) => p[1]).join(' ');
export const cut = (way, size, overlap, title) => {
  let pieces = [];
  if (way === 0) {
    const w = body.split(' '), step = Math.max(1, size - overlap);
    for (let i = 0; ; i += step) { pieces.push([w.slice(i, i + size).join(' '), i ? Math.min(overlap, w.length - i) : 0]); if (i + size >= w.length) break; }
  } else if (way === 1) {
    let now = [], n = 0;
    for (const s of body.match(/[^.]+\./g).map((x) => x.trim())) { const k = s.split(' ').length; if (n && n + k > size) { pieces.push([now.join(' '), 0]); now = []; n = 0; } now.push(s); n += k; }
    pieces.push([now.join(' '), 0]);
  } else pieces = PAGE.map(([h, t]) => [t, 0, h]);
  return pieces.map(([text, shared, h]) => ({ text, shared, head: title ? `${TITLE}${h ? `, ${h}` : ''}:` : '' }));
};
export const points = (q, p) => {
  const ask = [...new Set(q.split(' ').filter((w) => !SKIP.has(w.toLowerCase().replace(/[^a-z0-9]/g, ''))).map(stem))];
  const words = `${p.head} ${p.text}`.trim().split(/\s+/), have = new Set(words.map(stem));
  const hits = ask.filter((w) => have.has(w)).length;
  return { hits, length: words.length, score: hits / Math.sqrt(words.length) };
};
export const search = (q, pieces) => {
  const r = pieces.map((p) => points(ASK[q][0], p)), best = r.reduce((b, v, i) => (v.score > r[b].score ? i : b), 0);
  const whole = pieces.map((p) => ASK[q][1].every((m) => p.text.includes(m)));
  return { r, best, whole };
};

/* ---------- fine-tuning: LoRA on one weight, then a small exam ---------- */
export const LORA0 = { a: 1, b: 0 };
export const loraStep = ({ a, b }, w = 1, x = 2, y = 4, lr = 0.1) => {
  const out = (w + b * a) * x, err = out - y, gb = err * a * x, ga = err * b * x;
  return { out, err, ga, gb, a: a - lr * ga, b: b - lr * gb };
};
const rng = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const bell = (r) => Math.sqrt(-2 * Math.log(r())) * Math.cos(2 * Math.PI * r());
/* a model with 12 weights learns a new habit from n noisy examples. Returns the loss on them and on 200 hidden ones after every round. */
export const exam = (n, rounds = 300) => {
  const r = rng(11), D = 12, truth = Array.from({ length: D }, (_, i) => (i < 3 ? 1 : 0));
  const make = (k, noise) => Array.from({ length: k }, () => { const x = truth.map(() => bell(r)); return [x, x.reduce((s, v, i) => s + v * truth[i], 0) + noise * bell(r)]; });
  const hidden = make(200, 0.8), train = make(80, 0.8).slice(0, n), w = truth.map(() => 0);
  const loss = (set) => set.reduce((s, [x, y]) => s + (x.reduce((t, v, i) => t + v * w[i], 0) - y) ** 2, 0) / set.length;
  const out = [[loss(train), loss(hidden)]];
  for (let t = 0; t < rounds; t++) {
    const g = w.map(() => 0);
    for (const [x, y] of train) { const e = x.reduce((s, v, i) => s + v * w[i], 0) - y; x.forEach((v, i) => { g[i] += (2 * e * v) / train.length; }); }
    g.forEach((v, i) => { w[i] -= 0.03 * v; });
    out.push([loss(train), loss(hidden)]);
  }
  return out;
};

/* ---------- testing ---------- */
export const RULES = [
  ['says 30 days', (t) => /\b(30|thirty) days\b/i.test(t)],
  ['names the source [1]', (t) => t.includes('[1]')],
  ['at most 40 words', (t) => t.trim().split(/\s+/).length <= 40],
  ['promises nothing extra', (t) => !/guarantee|always|no matter what/i.test(t)],
];
/* the range in which the true rate probably lies (Wilson, 95%) */
export const range = (good, n) => {
  const z = 1.96, p = good / n, d = 1 + (z * z) / n, m = (p + (z * z) / (2 * n)) / d, h = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / d;
  return [Math.max(0, m - h), Math.min(1, m + h)];
};

/* ---------- MCP: a very small server, as in the program of the lesson ---------- */
export const VERSION = '2026-07-28';
const V = 'io.modelcontextprotocol/protocolVersion', C = 'io.modelcontextprotocol/clientCapabilities';
export const MENU = [{ name: 'opening_hours', description: 'When the bakery opens on a given day.', inputSchema: { type: 'object', properties: { day: { type: 'string', description: 'Day in English, e.g. Sunday' } }, required: ['day'] } }];
const HOURS = { Monday: 'closed', Saturday: '7 to 13', Sunday: '8 to 11' };
export const serve = (text) => {
  let q;
  try { q = JSON.parse(text); } catch { return [{ jsonrpc: '2.0', error: { code: -32700, message: 'Parse error' } }, 'The text is not valid JSON. The server cannot even read the id.']; }
  const ok = (r, why) => [{ jsonrpc: '2.0', id: q.id, result: { resultType: 'complete', ...r } }, why], no = (code, message, why) => [{ jsonrpc: '2.0', id: q?.id, error: { code, message } }, why];
  const m = q?.params?._meta;
  if (!q || typeof q !== 'object' || q.jsonrpc !== '2.0' || !['string', 'number'].includes(typeof q.id) || typeof q.method !== 'string') return no(-32600, 'Invalid Request', 'A request needs "jsonrpc": "2.0", an id and a method.');
  if (!m?.[V] || !m[C]) return no(-32602, 'Invalid params: _meta is incomplete', 'Every request must say which version it speaks and what the client can do. The server remembers nothing from before.');
  if (m[V] !== VERSION) return no(-32022, 'Unsupported protocol version', `This server speaks ${VERSION} only.`);
  if (q.method === 'server/discover') return ok({ supportedVersions: [VERSION], capabilities: { tools: {} }, ttlMs: 3600000, cacheScope: 'public' }, 'The server introduces itself. ttlMs means: you may keep this answer for an hour.');
  if (q.method === 'tools/list') return ok({ tools: MENU, ttlMs: 300000, cacheScope: 'public' }, 'The menu. The app shows it to its language model.');
  if (q.method !== 'tools/call') return no(-32601, 'Method not found', 'The server does not know this kind of request.');
  if (q.params.name !== 'opening_hours') return no(-32602, `Unknown tool: ${q.params.name}`, 'This is a mistake of the program, not of the tool. So it is an “error”.');
  const say = (t, bad, why) => ok({ content: [{ type: 'text', text: t }], isError: bad }, why), day = q.params.arguments?.day;
  if (typeof day !== 'string') return say('The field day is missing. Example: Sunday', true, 'The tool could not work. This goes back as a normal result with isError, so that the model reads it and tries again.');
  return HOURS[day] ? say(`${day}: ${HOURS[day]}`, false, 'The tool has done its work.') : say(`I do not know “${day}”. Known: ${Object.keys(HOURS).join(', ')}`, true, 'The tool could not work. The model reads this message and can correct itself.');
};
