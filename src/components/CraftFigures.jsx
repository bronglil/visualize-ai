import { useMemo, useState } from 'react';
import { Fig, Pick, Slide, num, par } from './DeepParts.jsx';
import { ASK, LORA0, MENU, RULES, VERSION, cut, exam, loraStep, range, search, serve } from '../data/deep/craft.js';

const Cells = ({ items }) => <div className="wlist" style={{ marginBottom: 14 }}>{items.map(([a, b, c, k]) => <div key={a} className={k || ''}><span>{a}</span><i>{b}</i><small>{c}</small></div>)}</div>;
const pct = (v) => `${Math.round(v * 100)}%`;

/* ---------- chunking ---------- */
export function CutLab() {
  const [way, setWay] = useState(0), [size, setSize] = useState(12), [lap, setLap] = useState(0), [title, setTitle] = useState(false), [q, setQ] = useState(2);
  const over = Math.min(lap, size - 1), pieces = cut(way, size, over, title), { r, best, whole } = search(q, pieces);
  const found = whole[best], any = whole.some(Boolean);
  return (
    <Fig note="Real counting in your browser, with simple word matching instead of an embedding model. That way you can check every number yourself.">
      <Pick label="Question" items={ASK.map((a) => a[0])} value={q} onPick={setQ} />
      <Pick label="Where to cut" items={['Every few words', 'Only after a sentence', 'At the headings']} value={way} onPick={setWay} />
      {way < 2 && <Slide label="Words in one piece" value={size} set={setSize} min={6} max={64} />}
      {way === 0 && <Slide label="Words shared with the piece before (overlap)" value={over} set={setLap} min={0} max={Math.min(16, size - 1)} />}
      <div className="dpick"><button aria-pressed={title} onClick={() => setTitle(!title)}>Title on every piece: {title ? 'yes' : 'no'}</button></div>
      <ol className="cuts">{pieces.map((p, i) => {
        const w = p.text.split(' ');
        return <li key={i} className={i === best ? 'best' : ''}><p>{p.head && <b>{p.head} </b>}{p.shared > 0 && <mark>{w.slice(0, p.shared).join(' ')} </mark>}{w.slice(p.shared).join(' ')}</p><small>{r[i].hits} matching word{r[i].hits === 1 ? '' : 's'} ÷ √{r[i].length} = {num(r[i].score)}{i === best ? ' · found first' : ''}{whole[i] ? ' · holds the whole answer' : ''}</small></li>;
      })}</ol>
      <p role="status" className={`verdict ${found ? 'ok' : 'bad'}`}><b>{found ? 'The piece found first holds the whole answer.' : any ? 'The answer is in one piece, but another piece came first.' : 'The answer was torn apart. No single piece holds it.'}</b><br />{found ? r[best].length > 40 ? `But you send ${r[best].length} words to answer one small question. Try smaller pieces.` : 'Now try the other two questions with the same setting.' : any ? 'A title, a different size, or sending the best two pieces can help.' : 'Give the pieces some overlap, make them larger, or cut only after a sentence.'}</p>
    </Fig>
  );
}

/* ---------- MCP ---------- */
const STEPS = [
  ['Client → server', 'server/discover', { method: 'server/discover' }, '“Who are you, and which versions do you speak?” This step is optional. A client may also start with the next one.'],
  ['Client → server', 'tools/list', { method: 'tools/list' }, '“What is on the menu?” The app gives this list to its language model, just as in tool calling.'],
  ['Client → server', 'tools/call', { method: 'tools/call', params: { name: 'opening_hours', arguments: { day: 'Sunday' } } }, 'The model has chosen a tool. The client packs the wish into a request and sends it on.'],
];
const META = { 'io.modelcontextprotocol/protocolVersion': VERSION, 'io.modelcontextprotocol/clientCapabilities': {} };
const pack = (id, m) => ({ jsonrpc: '2.0', id, method: m.method, params: { ...m.params, _meta: META } });
const show = (o) => JSON.stringify(o, null, 2).replaceAll('io.modelcontextprotocol/', '…/');
export function Talk() {
  const [n, setN] = useState(0), [full, setFull] = useState(false);
  const [who, , m, why] = STEPS[n >> 1], back = n % 2, req = pack((n >> 1) + 1, m), [ans, whyA] = serve(JSON.stringify(req));
  const short = back ? (n === 1 ? `I speak ${VERSION}. I have tools.` : n === 3 ? `opening_hours(day): ${MENU[0].description}` : ans.result.content[0].text) : `${m.method}${m.params ? `: ${m.params.name}(day = ${m.params.arguments.day})` : ''}`;
  return (
    <Fig note="“…/” stands for io.modelcontextprotocol/. Everything else is the real form of the messages in the version of July 2026.">
      <p><b>Message {n + 1} of 6. {back ? 'Server → client' : who}</b></p>
      <pre className="code">{full ? show(back ? ans : req) : short}</pre>
      <p role="status">{back ? whyA : why}</p>
      <div className="dpick"><button disabled={!n} onClick={() => setN(n - 1)}>Back</button><button disabled={n === 5} onClick={() => setN(n + 1)}>Next message</button><button aria-pressed={full} onClick={() => setFull(!full)}>{full ? 'Show it in short' : 'Show the real message'}</button></div>
    </Fig>
  );
}

const one = (m, meta = META) => JSON.stringify({ jsonrpc: '2.0', id: 7, method: m.method, params: { ...m.params, _meta: meta } }, null, 2);
const call = (name, args) => one({ method: 'tools/call', params: { name, arguments: args } });
const TRY = [['A good request', call('opening_hours', { day: 'Sunday' })], ['Misspelt day', call('opening_hours', { day: 'Sonday' })], ['Unknown tool', call('bake_bread', {})], ['No _meta', JSON.stringify({ jsonrpc: '2.0', id: 7, method: 'tools/list', params: {} }, null, 2)], ['Old version', one({ method: 'tools/list' }, { ...META, 'io.modelcontextprotocol/protocolVersion': '2025-11-25' })]];
export function Server() {
  const [i, setI] = useState(0), [t, setT] = useState(TRY[0][1]), [a, why] = serve(t), bad = a.error || a.result?.isError;
  return (
    <Fig note="Your browser plays the server. It follows the same rules as the program below.">
      <Pick label="Requests" items={TRY.map((x) => x[0])} value={i} onPick={(k) => { setI(k); setT(TRY[k][1]); }} />
      <label>The request. Change anything in it.<textarea rows="15" spellCheck="false" value={t} onChange={(e) => setT(e.target.value)} /></label>
      <p><b>The server answers:</b></p>
      <pre className="code">{JSON.stringify(a, null, 2)}</pre>
      <p role="status" className={`verdict ${bad ? 'bad' : 'ok'}`}><b>{a.error ? 'Error of the protocol' : bad ? 'The tool could not do it' : 'It worked'}</b><br />{why}</p>
    </Fig>
  );
}

/* ---------- fine-tuning ---------- */
export function LoraStep() {
  const [s, setS] = useState({ ...LORA0, n: 0, log: null });
  const out = (1 + s.b * s.a) * 2;
  const go = () => { const r = loraStep(s); setS({ a: r.a, b: r.b, n: s.n + 1, log: { ...r, a0: s.a, b0: s.b } }); };
  const l = s.log;
  return (
    <Fig note="Learning rate 0.1. A real model does the same with millions of numbers at once.">
      <p>The task: 2 goes in, 4 should come out. The old weight is 1 and is <b>locked</b>. Only a and b may learn.</p>
      <Cells items={[['Old weight', '1', 'locked, never changes'], ['b × a', `${num(s.b)} × ${num(s.a)} = ${num(s.a * s.b)}`, 'the small addition'], ['Answer', `(1 + ${num(s.a * s.b)}) × 2 = ${num(out)}`, 'should be 4', out > 3.95 ? 'ok' : '']]} />
      <div className="dpick"><button onClick={go}>Train one step</button><button onClick={() => setS({ ...LORA0, n: 0, log: null })}>Start again</button></div>
      {l ? <pre className="code" role="status">{`Step ${s.n}, worked out with the numbers from before:
1. mistake     ${num(l.out)} − 4 = ${num(l.err)}
2. slope of b  mistake × a × 2 = ${par(l.err)} × ${num(l.a0)} × 2 = ${num(l.gb)}
   slope of a  mistake × b × 2 = ${par(l.err)} × ${num(l.b0)} × 2 = ${num(l.ga)}
3. new b       ${num(l.b0)} − 0.1 × ${par(l.gb)} = ${num(s.b)}
   new a       ${num(l.a0)} − 0.1 × ${par(l.ga)} = ${num(s.a)}`}</pre> : <p role="status">b starts at 0. So at first the addition is 0, and the model behaves exactly as before.</p>}
      {s.n === 1 && <p>Look: a did not move, because b was 0. From the next step on, both learn.</p>}
      {s.n > 5 && <p>Almost 4, and the old weight is still 1. Take the addition away, and you have the old model back.</p>}
    </Fig>
  );
}

export function LoraSize() {
  const [d, setD] = useState(4096), [r, setR] = useState(8);
  const full = d * d, small = 2 * d * r, f = (v) => v.toLocaleString('en-US');
  return (
    <Fig>
      <Slide label="Width of the weight table" value={d} show={f(d)} set={setD} min={512} max={8192} step={512} />
      <Slide label="Rank r (how thick the two strips are)" value={r} set={setR} min={1} max={64} />
      <Cells items={[['Whole table', f(full), `${f(d)} × ${f(d)}`], ['Two strips', f(small), `2 × ${f(d)} × ${r}`], ['You train', `${num((small / full) * 100)}%`, 'of this table', 'ok']]} />
      <p role="status">A table of {f(d)} × {f(d)} would be {f(full)} numbers to learn. With LoRA it is {f(small)}. Twice the rank means twice the numbers, and room for a more difficult habit.</p>
    </Fig>
  );
}

const NS = [8, 15, 30, 80];
export function Exam() {
  const [k, setK] = useState(0), [t, setT] = useState(300);
  const e = useMemo(() => exam(NS[k]), [k]), best = e.reduce((b, v, i) => (v[1] < e[b][1] ? i : b), 0);
  const X = (i) => 40 + i * 1.45, Y = (v) => 190 - Math.min(4.4, v) * 40, line = (j) => e.slice(0, t + 1).filter((_, i) => !(i % 3) || i === t).map((v, i, l) => `${X(i === l.length - 1 ? t : i * 3).toFixed(1)},${Y(v[j]).toFixed(1)}`).join(' ');
  const [a, b] = e[t], min = e[best][1];
  return (
    <Fig note="Your browser really trains a small model with 12 weights each time. The examples contain mistakes, as real ones do. The hidden exam has 200 questions.">
      <Pick label="Number of examples" items={NS.map((n) => `${n} examples`)} value={k} onPick={setK} />
      <svg viewBox="0 0 490 222" role="img" aria-label={`Loss after ${t} rounds: ${num(a)} on its own examples, ${num(b)} on the hidden exam`}>
        <path d="M40 10V190H480" fill="none" stroke="currentColor" strokeWidth="1.5" />
        {t >= best && <path d={`M${X(best)} 14V190`} stroke="currentColor" strokeDasharray="4 5" opacity=".6" />}
        <polyline points={line(0)} fill="none" stroke="#3f6b35" strokeWidth="4" /><polyline points={line(1)} fill="none" stroke="#c4473a" strokeWidth="4" />
        <text x="6" y="20">4</text><text x="6" y="194">0</text><text x="40" y="214">0 rounds</text><text x="480" y="214" textAnchor="end">300 rounds</text>
      </svg>
      <p><span className="dot" style={{ background: '#3f6b35' }} />its own examples: <b>{num(a)}</b> <span className="dot" style={{ background: '#c4473a' }} />hidden exam: <b>{num(b)}</b></p>
      <Slide label="Rounds of training" value={t} set={setT} min={0} max={300} />
      <p role="status">{t <= best ? 'Both lines fall. The model is still learning something useful.' : b - min > 0.25 ? `Since round ${best} the exam has become worse, from ${num(min)} to ${num(b)}, though the other line looks better and better. It learns its examples by heart.` : `The exam has hardly changed since round ${best}. More training brings nothing more, but it does little harm with this many examples.`}</p>
    </Fig>
  );
}

/* ---------- testing ---------- */
const ANSWERS = [['Answer 1', 'You have 30 days to send it back. [1]'], ['Answer 2', 'Within thirty days, unused and in its box. [1]'], ['Answer 3', 'We always take everything back, no matter what!'], ['Answer 4', 'You have 14 days to send it back. [1]']];
export function RuleCheck() {
  const [i, setI] = useState(0), [t, setT] = useState(ANSWERS[0][1]), r = RULES.map(([n, f]) => [n, !!f(t)]), good = r.every((x) => x[1]);
  return (
    <Fig note="Each rule is one short line of code. No AI is needed for this.">
      <p>The question was: “How long can I send things back?”</p>
      <Pick label="Answers" items={ANSWERS.map((a) => a[0])} value={i} onPick={(k) => { setI(k); setT(ANSWERS[k][1]); }} />
      <label>The bot’s answer. Write your own if you like.<textarea rows="2" value={t} onChange={(e) => setT(e.target.value)} /></label>
      <ul className="ticks">{r.map(([n, y]) => <li key={n} className={y ? 'ok' : 'bad'}><b>{y ? 'passes' : 'fails'}</b> {n}</li>)}</ul>
      <p role="status" className={`verdict ${good ? 'ok' : 'bad'}`}><b>{good ? 'Passed: all four rules.' : `Failed: ${r.filter((x) => !x[1]).length} of 4 rules broken.`}</b><br />{i === 0 && good ? 'Now choose answer 2. Other words, same verdict.' : good ? 'The words may differ. What counts is what is in it.' : 'The list tells you at once what was wrong.'}</p>
    </Fig>
  );
}

const Span = ({ lo, hi, at, name }) => <div className="span"><span>{name}</span><i><u style={{ left: pct(lo), width: pct(hi - lo) }} /><s style={{ left: pct(at) }} /></i><b>{pct(lo)} to {pct(hi)}</b></div>;
export function Luck() {
  const [n, setN] = useState(10), [a, setA] = useState(90), [b, setB] = useState(94);
  const ga = Math.round((a / 100) * n), gb = Math.round((b / 100) * n), A = range(ga, n), B = range(gb, n), apart = A[1] < B[0] || B[1] < A[0];
  return (
    <Fig note="The bar shows where the true rate probably lies (95%, method of Wilson). The line in it is what you measured.">
      <Pick label="Number of questions" items={['10 questions', '100', '1,000', '5,000']} value={[10, 100, 1000, 5000].indexOf(n)} onPick={(i) => setN([10, 100, 1000, 5000][i])} />
      <Slide label="Version A passes" value={a} show={`${ga} of ${n}`} set={setA} min={50} max={100} />
      <Slide label="Version B passes" value={b} show={`${gb} of ${n}`} set={setB} min={50} max={100} />
      <Span name="A" lo={A[0]} hi={A[1]} at={ga / n} /><Span name="B" lo={B[0]} hi={B[1]} at={gb / n} />
      <p role="status">{apart ? `The bars do not touch. ${ga > gb ? 'A' : 'B'} is really better, as far as these questions go.` : ga === gb ? 'Both measured the same.' : 'The bars overlap. The difference may be luck. Ask more questions, or look only at those where the two versions differ.'}</p>
    </Fig>
  );
}

export function LazyJudge() {
  const [bad, setBad] = useState(10), [hit, setHit] = useState(0), [wrong, setWrong] = useState(0);
  const good = 100 - bad, h = Math.round((hit / 100) * bad), f = Math.round((wrong / 100) * good), agree = good - f + h;
  return (
    <Fig note="100 answers, already checked by a person.">
      <Slide label="Bad answers among the 100" value={bad} set={setBad} min={2} max={50} />
      <Slide label="Of the bad ones the judge finds" value={hit} show={`${h} of ${bad}`} set={setHit} min={0} max={100} />
      <Slide label="Good ones it wrongly calls bad" value={wrong} show={`${f} of ${good}`} set={setWrong} min={0} max={50} />
      <Cells items={[['Agrees with the person', `${agree} of 100`, `${good - f} good + ${h} bad`], ['Finds bad answers', pct(h / bad), `${h} of ${bad}`, h / bad < 0.7 ? 'bad' : 'ok'], ['Its alarm is right', h + f ? pct(h / (h + f)) : '–', h + f ? `${h} of ${h + f} alarms` : 'it never raises one', h + f && h / (h + f) >= 0.7 ? 'ok' : 'bad']]} />
      <p role="status">{!h && !f ? `This judge simply calls everything good. It still agrees with the person ${agree} times out of 100. And it is worth nothing.` : h / bad < 0.7 ? `${agree}% agreement sounds fine, but ${bad - h} of ${bad} bad answers slip through.` : h / (h + f) < 0.7 ? 'It finds most bad answers, but many alarms are false. Write its rules more exactly.' : 'This judge is useful. Keep checking a few of its verdicts by hand.'}</p>
    </Fig>
  );
}
