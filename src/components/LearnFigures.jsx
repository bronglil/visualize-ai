import { useEffect, useMemo, useRef, useState } from 'react';
import { Bars, Fig, Pick, Slide, num, par } from './DeepParts.jsx';

/* ---------- gradient descent ---------- */
const A = 14 / 3; // three taxi rides: loss = 14/3 · (w − 2)²
const LOSS = (w) => A * (w - 2) ** 2, SLOPE = (w) => 2 * A * (w - 2);

export function Descend() {
  const [r, setR] = useState(1);
  const [path, setPath] = useState([0]);
  const rate = [0.02, 0.05, 0.15, 0.22][r], w = path.at(-1), gone = Math.abs(w - 2) > 2.6;
  const X = (v) => 20 + ((v + 0.6) / 5.2) * 380, Y = (v) => 190 - Math.min(v, 34) * 5;
  const line = Array.from({ length: 53 }, (_, i) => -0.6 + i * 0.1).map((v) => `${X(v)} ${Y(LOSS(v))}`).join('L');
  const walk = (n) => setPath((p) => { const q = [...p]; for (let i = 0; i < n && Math.abs(q.at(-1) - 2) <= 2.6; i++) q.push(q.at(-1) - rate * SLOPE(q.at(-1))); return q; });
  return (
    <Fig note="Worked out live in your browser with the three rides from above.">
      <Pick label="Learning rate" items={['rate 0.02', 'rate 0.05', 'rate 0.15', 'rate 0.22']} value={r} onPick={(i) => { setR(i); setPath([0]); }} />
      <svg viewBox="0 0 420 215" role="img" aria-label={`Loss curve, the knob is at ${w.toFixed(2)}`}>
        <path d={`M${line}`} fill="none" stroke="var(--ink)" strokeWidth="2.5" />
        <path d={`M${path.slice(-14).map((v) => `${X(v)} ${Y(LOSS(v))}`).join('L')}`} fill="none" stroke="#ff6b4a" strokeWidth="2" strokeDasharray="5 4" />
        {path.slice(-14).map((v, i, l) => <circle key={i} cx={X(v)} cy={Y(LOSS(v))} r={i === l.length - 1 ? 8 : 4} fill={i === l.length - 1 ? '#ff6b4a' : '#fff'} stroke="#1c2b33" strokeWidth="2" />)}
        <text x={X(2)} y="209" textAnchor="middle">best price: 2</text>
      </svg>
      <p>After step {path.length - 1}: price per km <b>{w.toFixed(3)}</b>, slope <b>{SLOPE(w).toFixed(2)}</b>, loss <b>{LOSS(w).toFixed(3)}</b></p>
      {path.length > 1 && <pre className="code">{`Slope before the step:  ${num(SLOPE(path.at(-2)))}\nNew knob = ${path.at(-2).toFixed(3).replace('-', '−')} − ${rate} × ${par(SLOPE(path.at(-2)))} = ${w.toFixed(3).replace('-', '−')}`}</pre>}
      <div className="dpick"><button disabled={gone} onClick={() => walk(1)}>One step</button><button disabled={gone} onClick={() => walk(10)}>Ten steps</button><button onClick={() => setPath([0])}>Start again</button></div>
      <p role="status">{gone ? 'It has left the picture. Every step lands further away than the one before. This is called divergence.' : ['Safe but slow. Even after ten steps it is not there.', 'A good choice here: big steps at first, small ones near the bottom.', 'It jumps over the bottom each time, but the jumps get smaller, so it still arrives.', 'Too big. Press a few times and watch.'][r]}</p>
    </Fig>
  );
}

export function TurnKnob() {
  const [w, setW] = useState(0.5);
  const s = SLOPE(w);
  return (
    <Fig>
      <Slide label="Price per km, the knob w" value={w} show={w.toFixed(2)} set={setW} min={0} max={4} step={0.05} />
      <div className="wlist">{[1, 2, 3].map((km) => <div key={km}><span>{km} km, real price {2 * km}</span><i>guess {num(w * km)}</i><small>mistake {num(w * km - 2 * km)}, squared {num((w * km - 2 * km) ** 2)}</small></div>)}</div>
      <p>Loss: <b>{num(LOSS(w))}</b>. Slope: <b>{num(s)}</b>.</p>
      <p role="status">{Math.abs(s) < 0.01 ? 'The slope is 0. Neither up nor down helps, so you are at the bottom.' : s < 0 ? 'The slope is negative: turn the knob UP and the loss falls.' : 'The slope is positive: turn the knob DOWN and the loss falls.'}</p>
    </Fig>
  );
}

export function TwoKnobs() {
  const [s, setS] = useState(0);
  const b = s ? 1 : 12, rate = s ? 0.3 : 0.075;
  let x = -9, y = 3.2; const P = [[x, y]];
  for (let i = 0; i < 24; i++) { x -= rate * 2 * x; y -= rate * 2 * b * y; P.push([x, y]); }
  const close = P.findIndex(([u, v]) => Math.hypot(u, v) < 0.5);
  return (
    <Fig>
      <Pick label="Scale" items={['Very different units', 'Same scale']} value={s} onPick={setS} />
      <svg viewBox="0 0 420 190" role="img" aria-label="Seen from above: a valley and the path to its lowest point">
        {[10, 30, 60, 100].map((c) => <ellipse key={c} cx="210" cy="95" rx={Math.sqrt(c) * 19} ry={Math.sqrt(c / b) * (s ? 17 : 24)} fill="none" stroke="var(--line)" strokeWidth="2" />)}
        <path d={`M${P.map(([u, v]) => `${210 + u * 19} ${95 - v * (s ? 17 : 24)}`).join('L')}`} fill="none" stroke="#ff6b4a" strokeWidth="2.5" />
        {P.map(([u, v], i) => <circle key={i} cx={210 + u * 19} cy={95 - v * (s ? 17 : 24)} r="3.5" fill="#fff" stroke="#1c2b33" strokeWidth="1.5" />)}
        <circle cx="210" cy="95" r="6" fill="#5d7f36" stroke="#1c2b33" strokeWidth="2" />
      </svg>
      <p>{s ? `Both knobs use a similar scale. The valley is round, the path is straight, and it is close after ${close} steps.` : `One knob is measured in metres, the other in millimetres, so to speak. The valley is long and narrow. The path zigzags and needs ${close < 0 ? 'more than 24' : close} steps to get close.`}</p>
    </Fig>
  );
}

const CURVES = {
  good: (t) => [0.12 + 0.8 * Math.exp(-5 * t), 0.17 + 0.77 * Math.exp(-4.6 * t)],
  slow: (t) => [0.92 - 0.14 * t, 0.94 - 0.13 * t],
  wild: (t) => [0.5 + 0.36 * Math.sin(t * 46) * (0.5 + t * 0.6), 0.55 + 0.34 * Math.sin(t * 46 + 0.4) * (0.5 + t * 0.6)],
  over: (t) => [0.05 + 0.87 * Math.exp(-5 * t), 0.2 + 0.72 * Math.exp(-6 * t) + 0.5 * t * t],
};
export const Curve = ({ kind }) => {
  const l = (k) => Array.from({ length: 81 }, (_, i) => `${30 + i * 4.6} ${170 - CURVES[kind](i / 80)[k] * 150}`).join('L');
  return (
    <svg viewBox="0 0 420 195" role="img" aria-label="Two loss curves over time"><path d="M30 12V170H405" fill="none" stroke="var(--ink)" strokeWidth="2" />
      <path d={`M${l(0)}`} fill="none" stroke="#3565e8" strokeWidth="3" /><path d={`M${l(1)}`} fill="none" stroke="#ff6b4a" strokeWidth="3" strokeDasharray="7 5" />
      <text x="400" y="188" textAnchor="end">time</text></svg>
  );
};

/* ---------- neural network ---------- */
export function OneNeuron() {
  const [a, setA] = useState(2), [b, setB] = useState(1), [c, setC] = useState(-1.5);
  const sum = 0.9 * a + 0.2 * b + c;
  return (
    <Fig>
      <p>Inputs: sun <b>0.9</b>, free time <b>0.2</b></p>
      <Slide label="Weight for sun" value={a} show={a.toFixed(1)} set={setA} min={-3} max={3} step={0.1} />
      <Slide label="Weight for free time" value={b} show={b.toFixed(1)} set={setB} min={-3} max={3} step={0.1} />
      <Slide label="Bias" value={c} show={c.toFixed(1)} set={setC} min={-3} max={3} step={0.1} />
      <pre className="code">{`0.9 × ${a.toFixed(1)}  +  0.2 × ${b.toFixed(1)}  +  (${c.toFixed(1)})  =  ${sum.toFixed(2)}\nReLU: below zero becomes zero  →  ${Math.max(0, sum).toFixed(2)}`}</pre>
      <p role="status">{sum > 0 ? 'The circle lights up and passes its number on.' : 'The circle stays dark and passes on 0.'}</p>
    </Fig>
  );
}

export function Stairs() {
  const [p, setP] = useState([1, 0]);
  const s = p[0] + p[1], h1 = s, h2 = Math.max(0, s - 1), out = h1 - 2 * h2;
  const N = [[60, 55, p[0], 'A'], [60, 145, p[1], 'B'], [210, 55, h1, 'h1'], [210, 145, h2, 'h2'], [360, 100, out, 'lamp']];
  const E = [[0, 2, 1], [1, 2, 1], [0, 3, 1], [1, 3, 1], [2, 4, 1], [3, 4, -2]];
  return (
    <Fig>
      <div className="dpick">{['Switch A', 'Switch B'].map((t, i) => <button key={t} aria-pressed={!!p[i]} onClick={() => setP(p.map((v, k) => (k === i ? 1 - v : v)))}>{t}: {p[i] ? 'on' : 'off'}</button>)}</div>
      <svg viewBox="0 0 420 200" role="img" aria-label={`The lamp is ${out ? 'on' : 'off'}`}>
        {E.map(([a, b, w], i) => <line key={i} x1={N[a][0]} y1={N[a][1]} x2={N[b][0]} y2={N[b][1]} stroke={w < 0 ? '#3565e8' : '#1c2b33'} strokeWidth={w < 0 ? 5 : 2.5} />)}
        <text x="290" y="145" textAnchor="middle" fill="#3565e8">−2</text>
        {N.map(([x, y, v, t]) => <g key={t}><circle cx={x} cy={y} r="24" fill={v > 0 ? '#ffd676' : '#fff'} stroke="#1c2b33" strokeWidth="2.5" /><text x={x} y={y + 5} textAnchor="middle">{v}</text><text x={x} y={y + 42} textAnchor="middle">{t}</text></g>)}
      </svg>
      <p>h1 = A + B = <b>{h1}</b>. h2 = A + B − 1, not below zero = <b>{h2}</b>. Lamp = h1 − 2 × h2 = <b>{out}</b>, so it is <b>{out ? 'on' : 'off'}</b>.</p>
    </Fig>
  );
}

export function Softmax() {
  const [s, setS] = useState([2, 1, 0.1]);
  const e = s.map(Math.exp), t = e.reduce((a, b) => a + b);
  const names = ['cat', 'dog', 'bird'];
  return (
    <Fig>
      {names.map((n, i) => <Slide key={n} label={`Score for ${n}`} value={s[i]} show={s[i].toFixed(1)} set={(v) => setS(s.map((o, k) => (k === i ? v : o)))} min={-3} max={5} step={0.1} />)}
      <Bars items={names.map((n, i) => [n, e[i] / t])} />
      <p>Raise one score and the other chances fall, although you did not touch them. Together they are always 100%.</p>
    </Fig>
  );
}

/* a real small network that trains in the browser: is a dot inside the ring? */
const rnd = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
const DOTS = (() => { const r = rnd(7), l = []; while (l.length < 90) { const x = r() * 2 - 1, y = r() * 2 - 1, d = Math.hypot(x, y); if (d < 0.5 || (d > 0.66 && d < 1.05)) l.push([x, y, d < 0.5 ? 1 : 0]); } return l; })();
const fresh = (n) => { const r = rnd(n * 13 + 5), g = () => r() * 2 - 1; return { w: Array.from({ length: n }, () => [g() * 1.5, g() * 1.5, g()]), v: Array.from({ length: n }, g), c: 0, rounds: 0 }; };
export const netOut = (m, x, y) => 1 / (1 + Math.exp(-m.w.reduce((s, [a, b, c], i) => s + m.v[i] * Math.tanh(a * x + b * y + c), m.c)));
export const trainNet = (m, rounds, rate = 0.12) => {
  const n = { w: m.w.map((x) => [...x]), v: [...m.v], c: m.c, rounds: m.rounds + rounds };
  for (let k = 0; k < rounds; k++) for (const [x, y, t] of DOTS) {
    const h = n.w.map(([a, b, c]) => Math.tanh(a * x + b * y + c)), g = netOut(n, x, y) - t;
    n.w.forEach((q, i) => { const e = g * n.v[i] * (1 - h[i] ** 2); n.v[i] -= rate * g * h[i]; q[0] -= rate * e * x; q[1] -= rate * e * y; q[2] -= rate * e; });
    n.c -= rate * g;
  }
  return n;
};
export const rightOnes = (m) => DOTS.filter(([x, y, t]) => (netOut(m, x, y) > 0.5) === !!t).length;
export const SIZES = [1, 2, 3, 6];
export const freshNet = fresh;
export function TrainIt() {
  const [k, setK] = useState(0);
  const [m, setM] = useState(() => fresh(SIZES[0]));
  const box = useRef(null);
  const right = useMemo(() => rightOnes(m), [m]);
  useEffect(() => {
    const c = box.current.getContext('2d'), n = 56, z = 280 / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const p = netOut(m, ((i + 0.5) / n) * 2.2 - 1.1, 1.1 - ((j + 0.5) / n) * 2.2); c.fillStyle = p > 0.5 ? `rgba(255,191,60,${0.15 + (p - 0.5)})` : `rgba(53,101,232,${0.08 + (0.5 - p) * 0.55})`; c.clearRect(i * z, j * z, z, z); c.fillRect(i * z, j * z, z, z); }
    for (const [x, y, t] of DOTS) { c.beginPath(); c.arc(((x + 1.1) / 2.2) * 280, ((1.1 - y) / 2.2) * 280, 4.5, 0, 7); c.fillStyle = t ? '#ff9d1c' : '#3565e8'; c.fill(); c.strokeStyle = '#1c2b33'; c.lineWidth = 1.5; c.stroke(); }
  }, [m]);
  return (
    <Fig note="This is a real small network, trained in your browser by the method of this lesson.">
      <Pick label="Hidden circles" items={SIZES.map((n) => `${n} hidden`)} value={k} onPick={(i) => { setK(i); setM(fresh(SIZES[i])); }} />
      <div className="nettry"><canvas ref={box} width="280" height="280" role="img" aria-label={`${right} of ${DOTS.length} dots are right`} />
        <div><p>Yellow dots lie in the middle, blue ones around them. The coloured areas show what the network believes.</p>
          <p className="big">{right}/{DOTS.length}</p><p>dots right after {m.rounds} rounds</p>
          <div className="dpick"><button onClick={() => setM(trainNet(m, 100))}>Train 100 rounds</button><button onClick={() => setM(fresh(SIZES[k]))}>Start again</button></div></div></div>
      <p>Train each size a few times. One hidden circle can only cut the picture in two. With enough of them, the edges join into a closed shape.</p>
    </Fig>
  );
}

/* one neuron learns to tell a 7 from a 1 */
const PICS = [
  ['a 7', [1, 1], 1, ['11111', '00001', '00010', '00100', '00100']],
  ['a 1', [0, 1], 0, ['00100', '00100', '00100', '00100', '00100']],
];
const squeeze = (z) => 1 / (1 + Math.exp(-z));
export const oneRound = (w) => {
  const log = []; let [a, b] = w;
  for (const [name, [x, y], t] of PICS) {
    const z = a * x + b * y, p = squeeze(z), e = t - p, old = [a, b];
    a += e * x; b += e * y; log.push({ name, x: [x, y], z, p, e, t, old, now: [a, b] });
  }
  return { w: [a, b], log };
};
export function SevenOrOne() {
  const [s, setS] = useState({ w: [0, 0], log: null, n: 0 });
  const run = (k) => setS((o) => { let r = { w: o.w, log: o.log }; for (let i = 0; i < k; i++) r = oneRound(r.w); return { ...r, n: o.n + k }; });
  return (
    <Fig note="Learning rate 1, to keep the sums short. The program works with more decimals than you see here.">
      <div className="digits">{PICS.map(([name, [x, y], , rows]) => <div key={name}>
        <svg viewBox="0 0 50 50" role="img" aria-label={`Picture of ${name}`}>{rows.flatMap((r, j) => [...r].map((c, i) => <rect key={`${i}${j}`} x={i * 10} y={j * 10} width="9.4" height="9.4" rx="1.5" fill={c === '1' ? (x && j === 0 ? '#ff6b4a' : '#3565e8') : '#efe6d6'} />))}</svg>
        <p><b>{name}</b><br />bar {x}, stroke {y}<br />chance of 7: <b>{Math.round(squeeze(s.w[0] * x + s.w[1] * y) * 100)}%</b></p></div>)}</div>
      <p>After {s.n} round{s.n === 1 ? '' : 's'}: weight for the bar <b>{num(s.w[0])}</b>, weight for the stroke <b>{num(s.w[1])}</b></p>
      <div className="dpick"><button onClick={() => run(1)}>Train 1 round</button><button onClick={() => run(10)}>10 rounds</button><button onClick={() => run(100 - (s.n % 100))}>Go to round {s.n - (s.n % 100) + 100}</button><button onClick={() => setS({ w: [0, 0], log: null, n: 0 })}>Start again</button></div>
      {s.log && <div className="three pair">{s.log.map((l) => <div key={l.name}><b>Round {s.n}, picture of {l.name}</b>
        <ol className="sum"><li>Score: {num(l.old[0])} × {l.x[0]} + {par(l.old[1])} × {l.x[1]} = <b>{num(l.z)}</b></li><li>Chance of 7: <b>{l.p.toFixed(2)}</b></li><li>Error: {l.t} − {l.p.toFixed(2)} = <b>{num(l.e)}</b></li><li>Bar: {num(l.old[0])} + {par(l.e)} × {l.x[0]} = <b>{num(l.now[0])}</b></li><li>Stroke: {num(l.old[1])} + {par(l.e)} × {l.x[1]} = <b>{num(l.now[1])}</b></li></ol></div>)}</div>}
    </Fig>
  );
}

/* a whole small network, open: change any weight, or let it correct itself. Two switches, two hidden circles, one lamp. */
const WN = ['A → h1', 'B → h1', 'bias of h1', 'A → h2', 'B → h2', 'bias of h2', 'h1 → lamp', 'h2 → lamp', 'bias of lamp'];
const W0 = [1, 1, -0.5, 1, 1, -1.5, 1, -1, 0];
const FOUR = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]];
const FNAME = ['both off', 'only B on', 'only A on', 'both on'];
export const flow = (w, [a, b]) => {
  const h1 = squeeze(w[0] * a + w[1] * b + w[2]), h2 = squeeze(w[3] * a + w[4] * b + w[5]);
  return { h1, h2, p: squeeze(w[6] * h1 + w[7] * h2 + w[8]) };
};
export const correct = (w, ex, rate = 0.5) => {
  const [a, b, t] = ex, { h1, h2, p } = flow(w, ex), e = t - p, e1 = e * w[6] * h1 * (1 - h1), e2 = e * w[7] * h2 * (1 - h2);
  const d = [e1 * a, e1 * b, e1, e2 * a, e2 * b, e2, e * h1, e * h2, e].map((v) => v * rate);
  return { w: w.map((v, i) => v + d[i]), d, e, e1, e2 };
};
export function NetLab() {
  const [w, setW] = useState(W0), [x, setX] = useState(1), [k, setK] = useState(6);
  const [say, setSay] = useState(null), [log, setLog] = useState(null), [n, setN] = useState(0);
  const ex = FOUR[x], f = flow(w, ex), err = ex[2] - f.p;
  const turn = (v) => {
    const q = w.map((o, i) => (i === k ? v : o)), from = say?.k === k && say?.x === x ? say : { k, x, v: w[k], p: f.p };
    setW(q); setLog(null); setSay({ ...from, now: v, q: flow(q, ex).p });
  };
  const learn = (rounds) => {
    if (!rounds) { const r = correct(w, ex); setLog({ ...r, old: w, x }); setW(r.w); } else { let q = w; for (let i = 0; i < rounds; i++) for (const d of FOUR) q = correct(q, d).w; setW(q); setN(n + rounds); setLog(null); }
    setSay(null);
  };
  const N = [[50, 60, ex[0], 'switch A'], [50, 190, ex[1], 'switch B'], [215, 60, f.h1, 'h1'], [215, 190, f.h2, 'h2'], [380, 125, f.p, 'lamp']];
  const E = [[0, 2, 0, 0.5, -9], [1, 2, 1, 0.27, -3], [0, 3, 3, 0.27, 14], [1, 3, 4, 0.5, 20], [2, 4, 6, 0.5, -11], [3, 4, 7, 0.5, 22]];
  const closer = say && Math.abs(ex[2] - say.q) < Math.abs(ex[2] - say.p) - 0.0005, same = say && Math.abs(say.q - say.p) < 0.0005;
  return (
    <Fig note="Everything is worked out live, with a learning rate of 0.5. All circles use the sigmoid curve.">
      <p><b>1. Choose what goes in</b></p>
      <Pick label="Example" items={FNAME} value={x} onPick={(i) => { setX(i); setSay(null); setLog(null); }} />
      <svg className="netsvg" viewBox="0 8 430 234" role="img" aria-label={`The network says ${f.p.toFixed(2)}, right is ${ex[2]}`}>
        {E.map(([a, b, i]) => <line key={i} x1={N[a][0]} y1={N[a][1]} x2={N[b][0]} y2={N[b][1]} stroke={i === k ? '#ff6b4a' : w[i] < 0 ? '#3565e8' : '#1c2b33'} strokeWidth={Math.min(9, 1 + Math.abs(w[i]) * 1.1)} strokeLinecap="round" />)}
        {E.map(([a, b, i, at, dy]) => <text key={i} className="wt" x={N[a][0] + (N[b][0] - N[a][0]) * at} y={N[a][1] + (N[b][1] - N[a][1]) * at + dy} textAnchor="middle" fill={i === k ? '#c43d1e' : w[i] < 0 ? '#234fc4' : '#1c2b33'}>{num(w[i])}</text>)}
        {N.map(([cx, cy, v, t], i) => <g key={t}><circle cx={cx} cy={cy} r="25" fill={`color-mix(in srgb, #ffbf3c ${Math.round(v * 100)}%, #fff)`} stroke="#1c2b33" strokeWidth="2.5" /><text x={cx} y={cy + 5} textAnchor="middle">{i < 2 ? v : v.toFixed(2)}</text><text x={cx} y={i % 2 ? cy + 44 : i === 4 ? cy + 44 : cy - 34} textAnchor="middle">{t}</text></g>)}
      </svg>
      <p>The lamp should be <b>{ex[2]}</b>. The network says <b>{f.p.toFixed(2)}</b>. Error: <b>{num(err)}</b></p>
      <p><b>2. Change one weight yourself</b></p>
      <Pick label="Weight" items={WN} value={k} onPick={(i) => { setK(i); setSay(null); }} />
      <Slide label={WN[k]} value={Math.max(-8, Math.min(8, w[k]))} show={num(w[k])} set={turn} min={-8} max={8} step={0.1} />
      <p role="status">{!say ? 'Move it and see what happens to the lamp.' : same ? `You changed ${WN[k]} from ${num(say.v)} to ${num(say.now)}, and nothing happened. Its input is 0, so this weight has no say in this example.` : `You changed ${WN[k]} from ${num(say.v)} to ${num(say.now)}. So the lamp went from ${say.p.toFixed(2)} to ${say.q.toFixed(2)}. That is ${closer ? 'closer to' : 'further from'} the right answer, ${ex[2]}.`}</p>
      <p><b>3. Or let it correct itself</b></p>
      <div className="dpick"><button onClick={() => learn(0)}>Correct it once, for this example</button><button onClick={() => learn(1)}>1 round with all four</button><button onClick={() => learn(300)}>300 rounds</button><button onClick={() => { setW(W0); setSay(null); setLog(null); setN(0); }}>Start again</button></div>
      {log && <><p>Error {num(log.e)}. Blame passed back: h1 gets {num(log.e1)}, h2 gets {num(log.e2)}.</p>
        <div className="wlist">{WN.map((t, i) => <div key={t}><span>{t}</span><i>{num(log.old[i])} → <b>{num(log.w[i])}</b></i><small>{Math.abs(log.d[i]) < 1e-9 ? 'input was 0, no change' : log.d[i] > 0 ? 'up' : 'down'}</small></div>)}</div></>}
      <p>All four cases{n ? ` after ${n} round${n > 1 ? 's' : ''}` : ''}:</p>
      <div className="wlist four">{FOUR.map((d, i) => { const p = flow(w, d).p, ok = (p > 0.5) === !!d[2]; return <div key={i} className={ok ? 'ok' : 'bad'}><span>{FNAME[i]}</span><i>{p.toFixed(2)}</i><small>should be {d[2]}, {ok ? 'right' : 'wrong'}</small></div>; })}</div>
    </Fig>
  );
}
