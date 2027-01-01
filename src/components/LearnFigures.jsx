import { useEffect, useMemo, useRef, useState } from 'react';
import { Bars, Fig, Pick, Slide } from './DeepParts.jsx';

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
      <div className="dpick"><button disabled={gone} onClick={() => walk(1)}>One step</button><button disabled={gone} onClick={() => walk(10)}>Ten steps</button><button onClick={() => setPath([0])}>Start again</button></div>
      <p role="status">{gone ? 'It has left the picture. Every step lands further away than the one before. This is called divergence.' : ['Safe but slow. Even after ten steps it is not there.', 'A good choice here: big steps at first, small ones near the bottom.', 'It jumps over the bottom each time, but the jumps get smaller, so it still arrives.', 'Too big. Press a few times and watch.'][r]}</p>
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
