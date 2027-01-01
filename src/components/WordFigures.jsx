import { useState } from 'react';
import { Bars, Fig, Pick, Slide, num, par } from './DeepParts.jsx';

/* ---------- tokens ---------- */
const TEXT = { play: 8, played: 6, player: 5, stay: 7, stayed: 3, payer: 2 };
const glue = (p, [a, b]) => { const o = []; for (let i = 0; i < p.length; i++) { if (p[i] === a && p[i + 1] === b) { o.push(a + b); i++; } else o.push(p[i]); } return o; };
const STEPS = (() => {
  let w = Object.fromEntries(Object.keys(TEXT).map((k) => [k, [...k]])); const out = [{ w, rule: null }];
  for (let r = 0; r < 9; r++) {
    const c = new Map();
    for (const [k, p] of Object.entries(w)) for (let i = 0; i + 1 < p.length; i++) { const q = `${p[i]}\u0000${p[i + 1]}`; c.set(q, (c.get(q) || 0) + TEXT[k]); }
    let best = null; for (const e of c) if (!best || e[1] > best[1]) best = e;
    if (!best || best[1] < 2) break;
    const rule = best[0].split('\u0000'); w = Object.fromEntries(Object.entries(w).map(([k, p]) => [k, glue(p, rule)])); out.push({ w, rule, n: best[1], top: [...c].sort((a, b) => b[1] - a[1]).slice(0, 4) });
  }
  return out;
})();
export const cut = (word, n) => STEPS.slice(1, n + 1).reduce((p, s) => glue(p, s.rule), [...word]);
const Chips = ({ parts }) => <span className="tchips">{parts.map((p, i) => <i key={i} className={`t${i % 4}`}>{p}</i>)}</span>;

export function Joining() {
  const [n, setN] = useState(0), [t, setT] = useState('replayed');
  const word = t.toLowerCase().replace(/[^a-z]/g, '').slice(0, 16), s = STEPS[n];
  return (
    <Fig note="Worked out live from this tiny text of 31 words.">
      <Slide label="Rounds of joining" value={n} set={setN} min={0} max={STEPS.length - 1} />
      <p>{s.rule ? <>Round {n}: the most frequent pair is <b>{s.rule[0]}</b> + <b>{s.rule[1]}</b>, seen {s.n} times. Join it.</> : 'Before we start, every letter is a piece of its own.'}</p>
      {s.top && <div className="wlist four" style={{ marginBottom: 14 }}>{s.top.map(([q, c], i) => <div key={q} className={i ? '' : 'ok'}><span>{q.replace('\u0000', ' + ')}</span><i>{c} times</i><small>{i ? 'not now' : 'joined'}</small></div>)}</div>}
      <div className="tlist">{Object.entries(s.w).map(([k, p]) => <div key={k}><small>{TEXT[k]} times</small><Chips parts={p} /></div>)}</div>
      <label>Now cut a word of your own with these rules<input type="text" value={t} maxLength="16" onChange={(e) => setT(e.target.value)} /></label>
      <p>{word ? <><Chips parts={cut(word, n)} /> {cut(word, n).length} piece{cut(word, n).length === 1 ? '' : 's'}</> : 'Type a word with the letters a to z.'}</p>
    </Fig>
  );
}

export function Bytes() {
  const [t, setT] = useState('café नमस्ते 🙂');
  const list = [...t].slice(0, 24), enc = new TextEncoder(), total = enc.encode(list.join('')).length;
  return (
    <Fig>
      <label>Type anything, in any language<input type="text" value={t} maxLength="40" onChange={(e) => setT(e.target.value)} /></label>
      <div className="bytes">{list.map((c, i) => { const b = enc.encode(c); return <div key={i}><b>{c === ' ' ? '␣' : c}</b><small>{[...b].join(' ')}</small></div>; })}</div>
      <p>{list.length} signs, <b>{total} bytes</b>. Plain English letters need 1 byte, é needs 2, Hindi signs need 3, most emojis 4. Some Hindi letters are made of two signs, so they appear in two boxes.</p>
    </Fig>
  );
}

/* ---------- embeddings ---------- */
const DIM = ['fur', 'feed', 'cup', 'hot', 'road'];
const W = { cat: [8, 6, 0, 0, 1], dog: [7, 7, 1, 0, 2], tea: [0, 1, 9, 7, 0], coffee: [0, 0, 8, 8, 1], car: [0, 0, 1, 1, 9] };
const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0), len = (a) => Math.sqrt(dot(a, a));
export function Neighbours() {
  const names = Object.keys(W);
  const [a, setA] = useState(0), [b, setB] = useState(1);
  const x = W[names[a]], y = W[names[b]], c = dot(x, y) / (len(x) * len(y));
  return (
    <Fig note="The counts are made up, but the sum is the real one.">
      <p>First word</p><Pick label="First word" items={names} value={a} onPick={setA} />
      <p>Second word</p><Pick label="Second word" items={names} value={b} onPick={setB} />
      <div className="counts"><span /><b>{names[a]}</b><b>{names[b]}</b>{DIM.flatMap((d, i) => [<span key={d}>near “{d}”</span>, <i key={d + 1}>{x[i]}</i>, <i key={d + 2}>{y[i]}</i>])}</div>
      <p>Closeness: <b className="big2">{c.toFixed(2)}</b> {a === b ? 'The same word, so exactly 1.' : c > 0.9 ? 'They keep the same company, so they mean similar things.' : c > 0.3 ? 'A little in common.' : 'They hardly ever share neighbours.'}</p>
    </Fig>
  );
}

export function Lengths() {
  const [n, setN] = useState(3);
  const q = [3, 1], p = [2 * n / 3, 1 * n / 3];
  const d = dot(q, p), c = d / (len(q) * len(p)), e = Math.hypot(q[0] - p[0], q[1] - p[1]);
  return (
    <Fig>
      <Slide label="Length of the page’s arrow" value={n} set={setN} min={1} max={12} />
      <svg viewBox="0 0 420 150" role="img" aria-label="Two arrows from one point">{[[q, '#3565e8', 'question'], [p, '#ff6b4a', 'page']].map(([v, col, t]) => <g key={t}><line x1="20" y1="135" x2={20 + v[0] * 36} y2={135 - v[1] * 30} stroke={col} strokeWidth="5" strokeLinecap="round" /><text x={28 + v[0] * 36} y={t === 'page' ? 128 - v[1] * 30 : 150 - v[1] * 30} >{t}</text></g>)}</svg>
      <div className="three"><div><b>Cosine</b><p className="big">{c.toFixed(2)}</p><small>only the direction</small></div><div><b>Dot product</b><p className="big">{d.toFixed(1)}</p><small>direction and length</small></div><div><b>Distance</b><p className="big">{e.toFixed(1)}</p><small>how far apart the tips are</small></div></div>
      <p>The direction never changes here, so the cosine stays the same. The other two change although the meaning did not.</p>
    </Fig>
  );
}

const mem = (gb) => (gb >= 1 ? `${gb.toFixed(1)} GB` : `${Math.round(gb * 1000)} MB`);
export function Storage() {
  const [m, setM] = useState(1), [k, setK] = useState(1);
  const dim = [384, 1024, 3072][k], full = (m * 1e6 * dim * 4) / 1e9;
  return (
    <Fig>
      <Slide label="Pieces of text" value={m} show={`${m} million`} set={setM} min={1} max={50} />
      <Pick label="Numbers per piece" items={['384 numbers', '1,024 numbers', '3,072 numbers']} value={k} onPick={setK} />
      <div className="three">{[['Full', full, '4 bytes each'], ['Rounded to 1 byte', full / 4, 'a quarter'], ['Only plus or minus', full / 32, 'one bit each']].map(([t, v, s]) => <div key={t}><b>{t}</b><p className="big">{mem(v)}</p><small>{s}</small></div>)}</div>
      <p>The rougher ones are quicker and cheaper but a little less exact. A common trick: search with the rough ones, then compare the best 100 with the full ones.</p>
    </Fig>
  );
}

/* ---------- attention ---------- */
const KEY = [['cat', [2, 0]], ['milk', [0, 2]], ['it', [1, 1]]], VAL = [[10, 0], [0, 10], [2, 2]];
export const shares = (s) => { const m = Math.max(...s), e = s.map((v) => Math.exp(v - m)), t = e.reduce((a, b) => a + b); return e.map((v) => v / t); };
export function AskAround() {
  const [q, setQ] = useState([2, 0.5]);
  const s = KEY.map(([, k]) => dot(q, k)), w = shares(s.map((v) => v / Math.SQRT2)), out = [0, 1].map((i) => w.reduce((t, v, j) => t + v * VAL[j][i], 0));
  return (
    <Fig note="The same numbers as in the sum above, worked out live.">
      <p>What is “it” looking for?</p>
      <Slide label="An animal that can be tired" value={q[0]} show={q[0].toFixed(1)} set={(v) => setQ([v, q[1]])} min={-1} max={3} step={0.1} />
      <Slide label="A food that can be sour" value={q[1]} show={q[1].toFixed(1)} set={(v) => setQ([q[0], v])} min={-1} max={3} step={0.1} />
      <div className="wlist">{KEY.map(([n, k], i) => <div key={n}><span>“it” asks “{n}”</span><small>{num(q[0], 1)} × {k[0]} + {num(q[1], 1)} × {k[1]} = {num(s[i])}</small><small>÷ 1.41 = {num(s[i] / Math.SQRT2)}</small><i>share <b>{Math.round(w[i] * 100)}%</b></i></div>)}</div>
      <Bars items={KEY.map(([n], i) => [n, w[i]])} />
      <p>New meaning of “it”: <b>{out[0].toFixed(1)}</b> parts animal, <b>{out[1].toFixed(1)}</b> parts food.</p>
    </Fig>
  );
}

export function Scale() {
  const [n, setN] = useState(64), [on, setOn] = useState(0);
  const s = [1, 0.4, -0.3].map((v) => v * Math.sqrt(n)), w = shares(on ? s.map((v) => v / Math.sqrt(n)) : s);
  return (
    <Fig>
      <Slide label="Length of the lists" value={n} set={setN} min={4} max={256} step={4} />
      <Pick label="Scaling" items={['Without dividing', 'Divided by the root']} value={on} onPick={setOn} />
      <p>Typical scores: {s.map((v) => (on ? v / Math.sqrt(n) : v).toFixed(1)).join(', ')}</p>
      <Bars items={['word A', 'word B', 'word C'].map((t, i) => [t, w[i]])} />
      <p>{on ? 'However long the lists are, the shares stay balanced, so training can still change them.' : n > 60 ? 'One word takes nearly everything. The others get almost no share, and almost nothing can be learned about them.' : 'With short lists it is still fine. Make them longer.'}</p>
    </Fig>
  );
}

const SENT = ['The', 'cat', 'drank', 'milk'], RAW = [[1, 0.6, 0.2, 0.1], [0.5, 1.4, 0.9, 0.3], [0.1, 1.6, 0.9, 1.7], [0.2, 0.7, 1.5, 1.2]];
export function Mask() {
  const [m, setM] = useState(0);
  return (
    <Fig note="The scores are made up. The shares are worked out from them.">
      <Pick label="Who may see whom" items={['Every word sees all', 'Only what came before']} value={m} onPick={setM} />
      <div className="grid5" role="img" aria-label="Shares of attention, one row for each word"><span />{SENT.map((w) => <b key={w}>{w}</b>)}
        {RAW.flatMap((r, i) => { const w = shares(m ? r.slice(0, i + 1) : r); return [<b key={i}>{SENT[i]}</b>, ...SENT.map((_, j) => <i key={`${i}${j}`} style={{ background: w[j] === undefined ? 'var(--line)' : `color-mix(in srgb, #ffbf3c ${Math.round(w[j] * 100)}%, #fff)` }}>{w[j] === undefined ? '–' : `${Math.round(w[j] * 100)}%`}</i>)]; })}</div>
      <p>{m ? 'While writing, the next words do not exist yet. In training they do, so they must be covered, or the model would simply copy them. Each row still adds up to 100% (give or take rounding).' : 'Read a row from left to right: “drank” looks mostly at who drank and at what was drunk. Good for understanding a finished text.'}</p>
    </Fig>
  );
}

export function Cost() {
  const [k, setK] = useState(1);
  const n = [500, 1000, 2000, 8000, 100000][k], f = (v) => v.toLocaleString('en-US');
  return (
    <Fig>
      <Pick label="Length of the text" items={['500 tokens', '1,000', '2,000', '8,000', '100,000']} value={k} onPick={setK} />
      <p>Every token with every token: {f(n)} × {f(n)}</p><p className="big">{f(n * n)}</p>
      <p>scores, in each head of each layer. Twice the text means four times the scores.</p>
    </Fig>
  );
}

/* one real learning step for a word: the word2vec rule with one true and one false neighbour */
const V0 = { cat: [0.2, 0.4], fur: [0.6, -0.2], cup: [0.5, 0.6] };
const sq = (z) => 1 / (1 + Math.exp(-z));
export const pull = (v) => {
  const log = []; const n = { cat: [...v.cat], fur: [...v.fur], cup: [...v.cup] };
  for (const [o, t] of [['fur', 1], ['cup', 0]]) {
    const c = n.cat, u = n[o], d = dot(c, u), p = sq(d), e = t - p;
    n.cat = c.map((x, i) => x + e * u[i]); n[o] = u.map((x, i) => x + e * c[i]);
    log.push({ o, t, c, u, d, p, e, now: n.cat });
  }
  return { v: n, log };
};
export function LearnWord() {
  const [s, setS] = useState({ v: V0, log: null, n: 0 });
  const run = (k) => setS((o) => { let r = { v: o.v }; for (let i = 0; i < k; i++) r = pull(r.v); return { ...r, n: o.n + k }; });
  const m = Math.max(1, ...Object.values(s.v).flat().map(Math.abs)), at = ([x, y]) => [150 + (x / m) * 120, 105 - (y / m) * 85];
  return (
    <Fig note="This is the real word2vec rule with a learning rate of 1, for one word and two others. In truth there are thousands of words with hundreds of numbers each.">
      <div className="dfig two inner">
        <svg viewBox="0 0 300 210" role="img" aria-label="The three words as arrows"><path d="M10 105H290M150 10V200" stroke="var(--line)" strokeWidth="1.5" />{[['cat', '#ff6b4a'], ['fur', '#5d7f36'], ['cup', '#3565e8']].map(([w, col]) => { const [x, y] = at(s.v[w]); return <g key={w}><line x1="150" y1="105" x2={x} y2={y} stroke={col} strokeWidth="4.5" strokeLinecap="round" /><text x={Math.max(24, Math.min(276, x))} y={y + (y < 105 ? -7 : 18)} textAnchor="middle" fill={col === '#3565e8' ? '#234fc4' : col === '#ff6b4a' ? '#c43d1e' : '#42602a'}>{w}</text></g>; })}</svg>
        <div><p>After {s.n} round{s.n === 1 ? '' : 's'}</p><p>“cat” near “fur”: <b>{Math.round(sq(dot(s.v.cat, s.v.fur)) * 100)}%</b></p><p>“cat” near “cup”: <b>{Math.round(sq(dot(s.v.cat, s.v.cup)) * 100)}%</b></p></div>
      </div>
      <div className="dpick"><button onClick={() => run(1)}>Learn 1 round</button><button onClick={() => run(10)}>10 rounds</button><button onClick={() => setS({ v: V0, log: null, n: 0 })}>Start again</button></div>
      {s.log && <div className="three pair">{s.log.map((l) => <div key={l.o}><b>“cat” and “{l.o}”: {l.t ? 'seen together' : 'not seen together'}</b><ol className="sum"><li>Score: {num(l.c[0])} × {par(l.u[0])} + {par(l.c[1])} × {par(l.u[1])} = <b>{num(l.d)}</b></li><li>Chance: <b>{num(l.p)}</b></li><li>Error: {l.t} − {num(l.p)} = <b>{num(l.e)}</b></li><li>cat, 1st: {num(l.c[0])} + {par(l.e)} × {par(l.u[0])} = <b>{num(l.now[0])}</b></li><li>cat, 2nd: {num(l.c[1])} + {par(l.e)} × {par(l.u[1])} = <b>{num(l.now[1])}</b></li></ol></div>)}</div>}
    </Fig>
  );
}
