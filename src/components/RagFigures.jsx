import { useState } from 'react';
import { Fig, num } from './DeepParts.jsx';
import { CaseStage } from './Stage.jsx';

/* interactive pictures for the deep RAG lesson. Everything is worked out here in the browser. */
const Pick = ({ items, value, onPick, label }) => (
  <div className="dpick" role="group" aria-label={label}>
    {items.map((t, i) => <button key={t} aria-pressed={value === i} onClick={() => onPick(i)}>{t}</button>)}
  </div>
);

/* 1. the two jobs */
const JOBS = [
  ['Collect', 'refunds.docx\nreturns.docx\nkettle-help.pdf\nopening-hours.html', 'Gather every page the helper may use. Note the source and the date of each.'],
  ['Cut', '“Refunds. You get your money back within 30 days of buying.”\n“Returns. Bring the box and the receipt to the shop.”', 'Long pages become small pieces. Each piece should make sense alone.'],
  ['Number', 'Refunds  →  [0.81, 0.10, 0.34, …]\nReturns  →  [0.62, 0.45, 0.29, …]', 'An embedding model turns each piece into a list of numbers that stands for its meaning.'],
  ['Store', 'piece 812\n  text:    “You get your money back…”\n  numbers: [0.81, 0.10, 0.34, …]\n  source:  refunds.docx, page 1\n  may see: everyone', 'Text, numbers, source and permissions go into an index that can be searched quickly.'],
  ['Ask', '“Can I still return my shoes after three weeks?”\n  →  [0.78, 0.22, 0.31, …]', 'The question is turned into numbers by the same embedding model. A different model would give numbers that do not fit.'],
  ['Find', '0.97  Refunds\n0.94  Returns\n0.41  Delivery\n0.12  Opening hours', 'The index gives back the pieces whose numbers are closest to the question.'],
  ['Answer', 'Yes. Three weeks are 21 days, and you have 30. [1]\nPlease bring the box and the receipt. [2]', 'The best pieces and the question go to the language model. It writes the answer and names its sources.'],
];
export function TwoJobs() {
  const [i, setI] = useState(0);
  return (
    <figure className="dfig">
      <div className="lanes">
        {[['Once, before anyone asks', 0, 4], ['Again for every question', 4, 7]].map(([name, a, b]) => (
          <div key={name}>
            <b>{name}</b>
            <ol>{JOBS.slice(a, b).map(([t], k) => <li key={t}><button aria-pressed={i === a + k} onClick={() => setI(a + k)}><i>{a + k + 1}</i>{t}</button></li>)}</ol>
          </div>
        ))}
      </div>
      <p>{JOBS[i][2]}</p>
      <pre className="code">{JOBS[i][1]}</pre>
      <figcaption>Press the seven steps one after the other. The numbers are made up to keep them short.</figcaption>
    </figure>
  );
}

/* 2. the angle between two arrows */
export function Angle() {
  const [d, setD] = useState(20);
  const end = (deg, r = 120) => [150 + r * Math.cos((deg * Math.PI) / 180), 150 - r * Math.sin((deg * Math.PI) / 180)];
  const q = end(10), p = end(10 + d), c = Math.cos((d * Math.PI) / 180), m = end(10 + d / 2, 138);
  return (
    <figure className="dfig two">
      <svg viewBox="0 -4 310 179" role="img" aria-label={`Two arrows with an angle of ${d} degrees`}>
        <path d="M10 150H290M150 165V10" stroke="var(--line)" strokeWidth="1.5" />
        <path d={`M${end(10, 34)}A34 34 0 0 0 ${end(10 + d, 34)}`} fill="none" stroke="var(--ink)" strokeWidth="1.5" />
        {[[q, '#3565e8'], [p, '#ff6b4a']].map(([e, col]) => <g key={col}><path d={`M150 150L${e}`} stroke={col} strokeWidth="5" strokeLinecap="round" /><circle cx={e[0]} cy={e[1]} r="7" fill={col} stroke="#1c2b33" strokeWidth="2" /></g>)}
        <text x={m[0]} y={m[1]} textAnchor="middle">{d}°</text>
      </svg>
      <div>
        <p><span className="dot" style={{ background: '#3565e8' }} />the question <span className="dot" style={{ background: '#ff6b4a' }} />a page</p>
        <label>Turn the page’s arrow<input type="range" min="0" max="120" value={d} onChange={(e) => setD(+e.target.value)} /></label>
        <p className="big">{c.toFixed(2)}</p>
        <p>{d < 26 ? 'Almost the same direction: very likely about the same thing.' : d < 60 ? 'Related, but not the same.' : d < 95 ? 'Little in common.' : 'Pointing away from each other.'}</p>
      </div>
    </figure>
  );
}

/* 3. where to cut */
const CUTS = [
  [['“…unused. You get your money back within 30”', 0], ['“days of buying. Bring the box and”', 0], ['“the receipt. Sale items cannot be”', 0], ['“returned. Gift cards never expire…”', 0]],
  [['“You get your money back within 30 days of buying.”', 1], ['“Bring the box and the receipt.”', 1], ['“Sale items cannot be returned.”', 1], ['“They never expire.”', 0]],
  [['“Refunds: You get your money back within 30 days of buying.”', 1], ['“Returns: Bring the box and the receipt.”', 1], ['“Returns: Sale items cannot be returned.”', 1], ['“Gift cards: They never expire.”', 1]],
];
const CUTNOTE = ['“30 days” is torn in two. No single piece holds the rule any more, so no search can find it.', 'Each piece is a whole sentence. But what never expires? The last piece has lost its subject.', 'Each piece carries its title. Now every one of them can be understood alone.'];
export function Cutting() {
  const [i, setI] = useState(0);
  return (
    <figure className="dfig">
      <Pick label="Ways to cut" items={['Every 7 words or so', 'At full stops', 'At full stops, with the title']} value={i} onPick={setI} />
      <div className="pieces">{CUTS[i].map(([t, ok]) => <div key={t} className={ok ? 'ok' : 'bad'}>{t}<small>{ok ? 'makes sense alone' : 'unclear alone'}</small></div>)}</div>
      <p>{CUTNOTE[i]}</p>
    </figure>
  );
}

/* 4. keyword search (really calculated), meaning search (made-up closeness) and both together */
const DOCS = [
  ['Refunds', 'You get your money back within 30 days of buying. The item must be unused.'],
  ['Returns', 'Bring the box and the receipt to the shop, or send them to us.'],
  ['Delivery', 'Orders arrive in 3 to 5 working days. You get a tracking number by email.'],
  ['Kettle help', 'Fault E42 on the kettle means there is no water. Fill it and press reset.'],
  ['Toaster help', 'If the toaster does not start, check the plug and push the lever down.'],
  ['Opening hours', 'We are open 9 to 6 from Monday to Saturday. Closed on Sundays.'],
];
const ASK = [
  ['Can I get my money back?', [0.93, 0.78, 0.35, 0.12, 0.11, 0.2], 'Both searches agree. Easy.'],
  ['My kettle shows E42', [0.15, 0.2, 0.1, 0.74, 0.79, 0.08], 'Meaning search thinks of “a broken kitchen machine” and puts the toaster first. Keyword search sees the exact code.'],
  ['When does my parcel come?', [0.21, 0.3, 0.88, 0.07, 0.06, 0.33], 'No page contains “parcel” or “come”, so keyword search finds nothing. Meaning search knows that a parcel is a delivery.'],
];
const SMALL = new Set('a an and are as at by can do does for from i if in is it me my of on or the them there they to up us we when you your get'.split(' '));
const toks = (t) => t.toLowerCase().match(/[a-z0-9]+/g).filter((w) => !SMALL.has(w));
const BAG = DOCS.map(([t, x]) => toks(`${t} ${x}`));
const AVG = BAG.reduce((s, b) => s + b.length, 0) / BAG.length;
export const bm25 = (q) => BAG.map((b) => toks(q).reduce((s, w) => {
  const f = b.filter((x) => x === w).length, n = BAG.filter((x) => x.includes(w)).length;
  return s + Math.log(1 + (BAG.length - n + 0.5) / (n + 0.5)) * ((f * 2.5) / (f + 1.5 * (0.25 + (0.75 * b.length) / AVG)));
}, 0));
const order = (s) => s.map((v, i) => [v, i]).filter(([v]) => v > 0).sort((a, b) => b[0] - a[0]);
export const fuse = (k, m) => {
  const s = DOCS.map(() => 0);
  [order(k), order(m)].forEach((l) => l.forEach(([, i], r) => { s[i] += 1 / (61 + r); }));
  return s;
};
export function Searches() {
  const [i, setI] = useState(0);
  const [q, m, note] = ASK[i], k = bm25(q);
  return (
    <figure className="dfig">
      <Pick label="Questions" items={ASK.map((a) => a[0])} value={i} onPick={setI} />
      <div className="three">
        {[['Keyword search', k, 2], ['Meaning search', m, 2], ['Both together', fuse(k, m), 3]].map(([name, s, n]) => {
          const l = order(s).slice(0, 3);
          return <div key={name}><b>{name}</b>{l.length ? <ol>{l.map(([v, d], r) => <li key={d} className={r ? '' : 'top'}><span>{DOCS[d][0]}</span><i>{v.toFixed(n)}</i></li>)}</ol> : <p className="none2">Nothing found</p>}</div>;
        })}
      </div>
      <p>{note}</p>
      <figcaption>Your browser works out the keyword and combined points. The meaning points are made up, because a real embedding model does not fit in this page.</figcaption>
    </figure>
  );
}

/* 5. how many pieces */
const RANK = [0, 1, 2, 5, 4, 3];
export function HowMany() {
  const [k, setK] = useState(1);
  return (
    <figure className="dfig">
      <p><b>Question:</b> “I bought shoes three weeks ago. Can I get my money back, and what must I bring?”</p>
      <label>Pieces sent to the model: <b>{k}</b><input type="range" min="1" max="6" value={k} onChange={(e) => setK(+e.target.value)} /></label>
      <div className="pieces six">{RANK.map((d, r) => <div key={d} className={r >= k ? 'off' : r < 2 ? 'ok' : 'meh'}>{DOCS[d][0]}<small>{r >= k ? 'left out' : r < 2 ? 'needed' : 'not needed'}</small></div>)}</div>
      <p>{k === 1 ? 'It can say “yes, within 30 days”. But it never saw the page about the box and the receipt, so half of the answer is missing.' : k === 2 ? 'Both needed pieces are there and nothing else. The best case.' : k < 5 ? 'The answer is still right. You just pay for pieces that do not help.' : 'More than half is noise. It costs more, and the chance grows that the model picks up the wrong line.'}</p>
      <figcaption>In this small example 2 is best. With real pages, people often start with about 5 and then measure.</figcaption>
    </figure>
  );
}

/* 6. find the fault */
const CASES = [
  ['Is delivery free from 50 euros?', 'Opening hours', 'I could not find that.', 0, 'The delivery page exists, but the search brought the wrong one. The model behaved well: it did not invent anything. Repair the search.'],
  ['How long can I return things?', 'Refunds: “…within 30 days…”', 'You have 60 days.', 2, 'The right piece was there and says 30. The model wrote something else. Make the instruction stricter, or use a better model.'],
  ['How late are you open on Friday?', 'Opening hours, from last year: “9 to 6”', 'Until 6.', 1, 'Search and writing were both right. But since May the shop is open until 8, and nobody changed the page. Repair the page.'],
];
const PLACE = ['The search', 'The page', 'The writing'];
export function FindFault() {
  const [i, setI] = useState(0);
  const [a, setA] = useState(null);
  const [q, found, ans, right, why] = CASES[i];
  return (
    <figure className="dfig">
      <Pick label="Cases" items={['Case 1', 'Case 2', 'Case 3']} value={i} onPick={(n) => { setI(n); setA(null); }} />
      <CaseStage id="rag" i={i} solved={a === right} />
      <dl className="case"><dt>Question</dt><dd>{q}</dd><dt>Piece found</dt><dd>{found}</dd><dt>Answer</dt><dd>{ans}</dd></dl>
      <p><b>Where is the fault?</b></p>
      <div className="dpick">{PLACE.map((p, n) => <button key={p} className={a === null ? '' : n === right && a === right ? 'yes' : n === a ? 'nope' : ''} onClick={() => setA(n)}>{p}</button>)}</div>
      <p role="status">{a === null ? 'Decide first, then press.' : a === right ? `Right. ${why}` : 'Not there. Compare the piece that was found with the question, and then with the answer.'}</p>
    </figure>
  );
}

/* follow one question of your own: rare words give points */
export const rare = (w) => { const n = BAG.filter((b) => b.includes(w)).length; return n ? Math.log(1 + (BAG.length - n + 0.5) / (n + 0.5)) : 0; };
export function Follow() {
  const [q, setQ] = useState('My kettle shows E42');
  const ws = [...new Set((q.toLowerCase().match(/[a-z0-9]+/g) || []).filter((w) => !SMALL.has(w)))].slice(0, 8);
  const rows = DOCS.map(([t], i) => { const hit = ws.filter((w) => BAG[i].includes(w)); return { t, i, hit, s: hit.reduce((a, w) => a + rare(w), 0) }; }).sort((a, b) => b.s - a.s);
  const top = rows.filter((r) => r.s > 0).slice(0, 2);
  return (
    <Fig note="A simplified keyword search, worked out live. Real BM25 also looks at how often a word occurs and how long the page is.">
      <label>Ask the shop in your own words<input type="text" value={q} maxLength="60" onChange={(e) => setQ(e.target.value)} /></label>
      <p><b>Step 1. Points for each word.</b> The rarer, the more.</p>
      <div className="wlist four" style={{ marginBottom: 14 }}>{ws.length ? ws.map((w) => { const n = BAG.filter((b) => b.includes(w)).length; return <div key={w} className={n ? 'ok' : ''}><span>{w}</span><i>{num(rare(w))}</i><small>{n ? `on ${n} of 6 pages` : 'on no page'}</small></div>; }) : <div><span>no useful word yet</span></div>}</div>
      <p><b>Step 2. Add them up for each page.</b></p>
      <div className="wlist">{rows.map((r) => <div key={r.t} className={top.includes(r) ? 'ok' : ''}><span>{r.t}</span><i>{num(r.s)}</i><small>{r.hit.length ? r.hit.map((w) => `${w} ${num(rare(w))}`).join(' + ') : 'no word found'}</small></div>)}</div>
      <p><b>Step 3. Send the best pages with the question.</b></p>
      <pre className="code">{top.length ? `Answer only from the sources below.\n\n${top.map((r, k) => `[${k + 1}] ${r.t}: ${DOCS[r.i][1]}`).join('\n')}\n\nQuestion: ${q}` : 'Nothing was found. A good program now says so, and does not ask the model to guess.'}</pre>
    </Fig>
  );
}
