/* building blocks shared by all deep lessons */
export const Fig = ({ children, note, two }) => <figure className={`dfig${two ? ' two' : ''}`}>{children}{note && <figcaption>{note}</figcaption>}</figure>;

export const Pick = ({ items, value, onPick, label, mark }) => (
  <div className="dpick" role="group" aria-label={label}>
    {items.map((t, i) => <button key={t} className={mark?.[i] || ''} aria-pressed={value === i} onClick={() => onPick(i)}>{t}</button>)}
  </div>
);

export const Slide = ({ label, value, show = value, set, min, max, step = 1 }) => (
  <label>{label}: <b>{show}</b><input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(+e.target.value)} /></label>
);

/* a table that turns into cards on a phone */
export const Table = ({ head, rows }) => (
  <table><thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, k) => (k ? <td key={k} data-h={`${head[k]}: `}>{c}</td> : <td key={k}><b>{c}</b></td>))}</tr>)}</tbody></table>
);

export const Bars = ({ items }) => (
  <div className="dbars">{items.map(([n, v]) => <div key={n}><span>{n}</span><i><u style={{ width: `${Math.max(0, Math.min(1, v)) * 100}%` }} /></i><b>{Math.round(v * 100)}%</b></div>)}</div>
);

export function Program({ code, output }) {
  const copy = (e) => {
    const b = e.currentTarget;
    (navigator.clipboard?.writeText(code) ?? Promise.reject()).then(() => { b.textContent = 'Copied'; }, () => { b.textContent = 'Select the text to copy it'; });
  };
  return (
    <div className="program">
      <button className="btn" onClick={copy}>Copy the program</button>
      <pre className="code" tabIndex="0">{code}</pre>
      {output && <><p><b>It prints:</b></p><pre className="code" tabIndex="0">{output.trimEnd()}</pre></>}
    </div>
  );
}

/* choose where the fault is: cases = [[name, facts as [[label, text]], right answer, why]] */
import { useState } from 'react';
import { CaseStage } from './Stage.jsx';
export function Find({ cases, options, ask, hint, film, words }) {
  const [i, setI] = useState(0);
  const [a, setA] = useState(null);
  const [, facts, right, why] = cases[i];
  return (
    <Fig>
      <Pick label="Cases" items={cases.map((c) => c[0])} value={i} onPick={(n) => { setI(n); setA(null); }} />
      {film && <CaseStage id={film} i={i} solved={a === right} words={words} />}
      {Array.isArray(facts) ? <dl className="case">{facts.flatMap(([d, t]) => [<dt key={d}>{d}</dt>, <dd key={d + t}>{t}</dd>])}</dl> : facts}
      <p><b>{ask}</b></p>
      <div className="dpick">{options.map((o, n) => <button key={o} className={n !== a ? '' : n === right ? 'yes' : 'nope'} onClick={() => setA(n)}>{o}</button>)}</div>
      <p role="status">{a === null ? 'Decide first, then press.' : a === right ? `Right. ${why}` : hint}</p>
    </Fig>
  );
}

export const Check = ({ q, children }) => <details className="check"><summary>Check yourself: {q}</summary><p>{children}</p></details>;
export const num = (v, d = 2) => (Math.abs(v) < 0.5 / 10 ** d ? (0).toFixed(d) : v.toFixed(d).replace('-', '−'));
export const par = (v, d = 2) => (v < 0 ? `(${num(v, d)})` : num(v, d));
