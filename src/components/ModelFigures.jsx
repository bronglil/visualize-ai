import { useMemo, useState } from 'react';
import { Bars, Fig, Pick, Slide, num, par } from './DeepParts.jsx';

const soft = (s) => { const m = Math.max(...s), e = s.map((v) => Math.exp(v - m)), t = e.reduce((a, b) => a + b); return e.map((v) => v / t); };
const sig = (z) => 1 / (1 + Math.exp(-z));
const big = (v) => (v >= 1e9 ? `${(v / 1e9).toFixed(1)} billion` : v >= 1e6 ? `${(v / 1e6).toFixed(1)} million` : Math.round(v).toLocaleString('en-US'));
const Switches = ({ names, on, set }) => <div className="dpick">{names.map((n, i) => <button key={n} aria-pressed={on[i]} onClick={() => set(on.map((v, k) => (k === i ? !v : v)))}>{n}: {on[i] ? 'on' : 'off'}</button>)}</div>;
const Cells = ({ items, four }) => <div className={`wlist${four ? ' four' : ''}`} style={{ marginBottom: 14 }}>{items.map(([a, b, c, k], i) => <div key={i} className={k || ''}><span>{a}</span><i>{b}</i><small>{c}</small></div>)}</div>;

/* ---------- transformer ---------- */
export const mini = (who, att, net, cut) => {
  const a = who ? [0, 1, 0] : [1, 0, 0], v = [0, 0, 1];
  const w = soft([4, 0]), got = att ? [w[0] * a[0], w[0] * a[1], w[1]] : [0, 0, 0];
  const x = v.map((n, i) => (cut ? n : 0) + got[i]);
  const c = net ? [Math.max(0, x[0] + x[2] - 1), Math.max(0, x[1] + x[2] - 1)] : [0, 0];
  const s = [0, 0, 0, 4 * c[0], 4 * c[1]];
  return { w, got, x, c, s, p: soft(s) };
};
export function MiniModel() {
  const [who, setWho] = useState(0), [on, setOn] = useState([true, true, true]);
  const m = mini(who, ...on), n = who ? 'dog' : 'cat', L = ['cat', 'dog', 'drinks', 'milk', 'water'];
  const off = ['attention', 'the small network', 'the shortcut'].filter((_, i) => !on[i]);
  return (
    <Fig note="All numbers are worked out live, by the same rules as the program below. The weights were set by hand.">
      <Pick label="Sentence" items={['cat drinks …', 'dog drinks …']} value={who} onPick={setWho} />
      <Switches names={['Attention', 'Small network', 'Shortcut']} on={on} set={setOn} />
      <pre className="code">{`1. "drinks" starts as      (0, 0, 1)        cat, dog, action
2. attention:             ${on[0] ? `${Math.round(m.w[0] * 100)}% to "${n}", ${Math.round(m.w[1] * 100)}% to itself\n   it takes over           (${m.got.map((v) => num(v)).join(', ')})` : 'switched off'}
   "drinks" is now         (${m.x.map((v) => num(v)).join(', ')})
3. circle cat + action:    ${on[1] ? `${num(m.x[0])} + ${num(m.x[2])} − 1 = ${num(m.c[0])}` : 'switched off'}
   circle dog + action:    ${on[1] ? `${num(m.x[1])} + ${num(m.x[2])} − 1 = ${num(m.c[1])}${m.x[1] + m.x[2] - 1 < 0 ? ' (below zero, so 0)' : ''}` : 'switched off'}
4. scores ×4:              milk ${num(m.s[3])}, water ${num(m.s[4])}`}</pre>
      <Bars items={L.map((w, i) => [w, m.p[i]])} />
      <p role="status">{!off.length ? `It is ${Math.round(Math.max(...m.p) * 100)}% sure of “${who ? 'water' : 'milk'}”. Now switch off one part at a time.` : !on[0] ? 'Without attention, “drinks” never learns who is drinking. Every word gets the same 20%. The cat and the dog look exactly alike.' : !on[1] ? 'The information has arrived, but nobody draws the conclusion. Without the small network all words stay at 20%.' : 'Without the shortcut, “drinks” forgets that it was an action and keeps only what it took over. No circle lights up, so all words stay at 20%.'}</p>
    </Fig>
  );
}

const STAGE = [
  ['Text', '“The cat sat on the”', 'one line of text', 'This is what you type.'],
  ['Tokens', 'The · cat · sat · on · the', '5 numbers (IDs)', 'Cut into pieces, and each piece gets its number.'],
  ['Meanings', '5 rows × 768 numbers', '5 × 768', 'Each ID is looked up in a large table. The place in the sentence is added here or inside attention.'],
  ['Attention', 'every row takes from earlier rows', '5 × 768', 'The words exchange information. The size does not change.'],
  ['Small network', 'every row by itself', '5 × 768', 'Each word works on what it has collected. Attention and this network together are one block.'],
  ['Repeat', 'the same kind of block, 12 times', '5 × 768', 'Each block has its own weights. The result of one is the input of the next.'],
  ['Scores', 'only the last row', '50,257 scores', 'The last row is compared with every token the model knows.'],
  ['Chances', 'mat 31%, floor 12%, …', '50,257 chances', 'Softmax turns scores into chances. One token is chosen, added to the text, and all of it starts again.'],
];
export function Stages() {
  const [i, setI] = useState(0), s = STAGE[i];
  return (
    <Fig note="The sizes are those of GPT-2 small from 2019. The percentages are made up.">
      <div className="lanes one"><ol>{STAGE.map(([t], k) => <li key={t}><button aria-pressed={k === i} onClick={() => setI(k)}><i>{k + 1}</i>{t}</button></li>)}</ol></div>
      <Cells items={[['What is there', s[1], 'content'], ['Size', s[2], 'rows × numbers']]} />
      <p>{s[3]}</p>
      <div className="dpick"><button disabled={!i} onClick={() => setI(i - 1)}>Back</button><button disabled={i === STAGE.length - 1} onClick={() => setI(i + 1)}>Next stage</button></div>
    </Fig>
  );
}

export function CountModel() {
  const [l, setL] = useState(12), [d, setD] = useState(768), [v, setV] = useState(50257);
  const block = 12 * d * d, table = v * d, all = l * block + table;
  return (
    <Fig note="A good estimate for the classic design. Newer models vary some of the numbers.">
      <Slide label="Number of blocks" value={l} set={setL} min={1} max={96} />
      <Slide label="Numbers per token (width)" value={d} set={setD} min={256} max={8192} step={256} />
      <Slide label="Known tokens" value={v} show={v.toLocaleString('en-US')} set={setV} min={10257} max={200257} step={10000} />
      <Cells items={[['One block', big(block), '12 × width × width'], ['All blocks', big(l * block), `${l} blocks`], ['Word table', big(table), 'tokens × width']]} />
      <p>Together about</p><p className="big">{big(all)}</p><p>weights. With 2 bytes each that is {(all * 2 / 1e9).toFixed(1)} GB of memory. Double the width and watch: the blocks become four times as large.</p>
    </Fig>
  );
}

/* ---------- training an LLM ---------- */
const OPT = ['cat', 'dog', 'milk', 'sleeps'];
export function NextWord() {
  const [s, setS] = useState([0, 0, 0, 0]), [log, setLog] = useState(null), [n, setN] = useState(0);
  const p = soft(s);
  const read = (k) => { const q = s.map((v, i) => v + ((i === k) - p[i])); setLog({ k, old: s, p, q, a: soft(q)[k] }); setS(q); setN(n + 1); };
  return (
    <Fig note="Learning rate 1. Only four possible words, so that you can check every number.">
      <p>The text so far: <b>“the …”</b> What comes next?</p>
      <Bars items={OPT.map((w, i) => [w, p[i]])} />
      <p>Let it read a sentence that goes on like this:</p>
      <div className="dpick">{OPT.slice(0, 2).map((w, i) => <button key={w} onClick={() => read(i)}>the {w}</button>)}<button onClick={() => { setS([0, 0, 0, 0]); setLog(null); setN(0); }}>Start again</button></div>
      {log && <><Cells four items={OPT.map((w, i) => [w, `${num(log.old[i])} + (${i === log.k ? 1 : 0} − ${num(log.p[i])}) = ${num(log.q[i])}`, i === log.k ? 'was right, goes up' : 'goes down', i === log.k ? 'ok' : ''])} />
        <p role="status">After {n} sentence{n > 1 ? 's' : ''}: “{OPT[log.k]}” had {Math.round(log.p[log.k] * 100)}% before this one and {Math.round(log.a * 100)}% now. Loss before: −ln({num(log.p[log.k])}) = {num(-Math.log(log.p[log.k]))}.</p></>}
    </Fig>
  );
}

const split = (t) => (t.toLowerCase().match(/[\p{L}\p{M}\d']+|[.?!]/gu) || []).slice(0, 80);
export const learnText = (score, text, rounds) => {
  const s = {}; for (const k in score) s[k] = { ...score[k] };
  const V = Object.keys(s);
  for (let r = 0; r < rounds; r++) for (let i = 0; i + 1 < text.length; i++) { const row = s[text[i]], p = soft(V.map((n) => row[n])); V.forEach((n, k) => { row[n] += 0.5 * ((n === text[i + 1]) - p[k]); }); }
  return s;
};
export function OwnModel() {
  const [read, setRead] = useState('how do i boil an egg ? how do i fry an egg ? how do i peel an egg ?'), [ans, setAns] = useState('how do i boil an egg ? put it in hot water .');
  const A = split(read), B = split(ans), V = [...new Set([...A, ...B])], key = V.join(' ');
  const zero = () => Object.fromEntries(V.map((a) => [a, Object.fromEntries(V.map((b) => [b, 0]))]));
  const [m, setM] = useState({ key: null, s: null, r: 0, a: 0 });
  const cur = m.key === key ? m : { key, s: zero(), r: 0, a: 0 };
  const q = B.slice(0, B.indexOf('?') + 1 || 1);
  const out = useMemo(() => {
    if (!V.length || (!cur.r && !cur.a)) return null;
    const t = [...q]; for (let i = 0; i < 9 && t.length && t.at(-1) !== '.'; i++) t.push(V[V.map((n) => cur.s[t.at(-1)][n]).reduce((b, v, k, l) => (v > l[b] ? k : b), 0)]);
    return t.slice(q.length).join(' ');
  }, [cur, key]);
  return (
    <Fig note="A real language model of the smallest kind, trained in your browser. It looks back only one word, so it gets lost easily. Large models look back over thousands of words.">
      <label>1. Text to read<input type="text" value={read} maxLength="240" onChange={(e) => setRead(e.target.value)} /></label>
      <label>2. One good answer to practise (question, then answer)<input type="text" value={ans} maxLength="120" onChange={(e) => setAns(e.target.value)} /></label>
      <div className="dpick"><button disabled={A.length < 2} onClick={() => setM({ ...cur, s: learnText(cur.s, A, 30), r: cur.r + 1 })}>Read the text</button><button disabled={B.length < 2} onClick={() => setM({ ...cur, s: learnText(cur.s, B, 20), a: cur.a + 1 })}>Practise the answer</button><button onClick={() => setM({ key: null, s: null, r: 0, a: 0 })}>Forget everything</button></div>
      <p>You ask: <b>{q.join(' ')}</b></p>
      <pre className="code">{out === null ? '(It has learned nothing yet. Press “Read the text” first.)' : `It goes on: ${out || '(nothing)'}`}</pre>
      <p role="status">{out === null ? '' : cur.a ? 'It has practised the answer, so it now replies.' : 'It has only read. So it does what the text does, and continues with what usually comes next.'}</p>
    </Fig>
  );
}

export function Prefer() {
  const [d, setD] = useState(0), [log, setLog] = useState(null);
  const p = sig(d);
  const vote = (a) => { const e = a ? 1 - p : -p; setLog({ a, d, p, e, n: d + e }); setD(d + e); };
  return (
    <Fig note="Simplified from DPO: one number for the difference between two answers, learning rate 1.">
      <p>Question: “My parcel is late.”</p>
      <Cells items={[['Answer A', '“I am sorry. Let me look for your parcel.”', `chosen ${Math.round(p * 100)}%`, p > 0.5 ? 'ok' : ''], ['Answer B', '“Then wait.”', `chosen ${Math.round((1 - p) * 100)}%`, p < 0.5 ? 'ok' : '']]} />
      <p>You are the judge. Which one is better?</p>
      <div className="dpick"><button onClick={() => vote(true)}>A is better</button><button onClick={() => vote(false)}>B is better</button><button onClick={() => { setD(0); setLog(null); }}>Start again</button></div>
      {log && <pre className="code">{`Chance of A before:  ${num(log.p)}\nError:               ${log.a ? 1 : 0} − ${num(log.p)} = ${num(log.e)}\nDifference:          ${num(log.d)} + ${par(log.e)} = ${num(log.n)}\nChance of A now:     ${num(sig(log.n))}`}</pre>}
      <p role="status">{!log ? '' : p > 0.5 ? 'It leans towards the friendly answer.' : 'It leans towards the rude answer. It learns what the judges like, whatever that is.'}</p>
    </Fig>
  );
}

export function HowMuchText() {
  const [b, setB] = useState(1);
  const tok = b * 20e9, years = (tok * 0.75) / 250 / 60 / 16 / 365;
  return (
    <Fig note="20 tokens per weight is the rule of thumb from the Chinchilla study of 2022. Many later models read far more than that.">
      <Slide label="Size of the model" value={b} show={`${b} billion weights`} set={setB} min={1} max={100} />
      <Cells items={[['Text by the rule', `${big(tok)} tokens`, '20 for each weight'], ['In English words', big(tok * 0.75), 'about three quarters'], ['If a person read it', `${Math.round(years).toLocaleString('en-US')} years`, '16 hours every day, 250 words a minute']]} />
    </Fig>
  );
}

/* ---------- prompts ---------- */
const PARTS = [
  ['Task', 'Write one line of advertising for my bakery.', 'what you want at all'],
  ['Facts', 'It is called Asha\'s, it is in Pune, and it opens at 7 am.', 'the name, the place, the opening time'],
  ['Reader', 'It is for students who walk past at 8 in the morning.', 'who will read it'],
  ['Example', 'The style I like: "Cold hands? Hot chai. You know where."', 'which tone you like'],
  ['Limits', 'At most 10 words. No words like "best" or "amazing".', 'how long it may be and what to avoid'],
];
export function Builder() {
  const [on, setOn] = useState([true, false, false, false, false]);
  const miss = PARTS.filter((_, i) => !on[i]);
  return (
    <Fig>
      <Switches names={PARTS.map((p) => p[0])} on={on} set={setOn} />
      <pre className="code">{PARTS.filter((_, i) => on[i]).map((p) => p[1]).join('\n') || '(empty)'}</pre>
      <p><b>{miss.length ? `The AI still has to guess ${miss.length} thing${miss.length > 1 ? 's' : ''}:` : 'Nothing important is left to guess.'}</b></p>
      {miss.length > 0 && <ul>{miss.map((p) => <li key={p[0]}>{p[2]}</li>)}</ul>}
      <p>{miss.length ? 'It will fill each gap with the most usual thing. That is why the result sounds like everyone else’s.' : 'Copy this prompt into any chatbot and compare it with the first line alone.'}</p>
    </Fig>
  );
}

export const RULES = [['At most 10 words', (a) => a.trim().split(/\s+/).filter(Boolean).length <= 10 && !!a.trim()], ['Names the shop (Asha’s)', (a) => /asha['’]s/i.test(a)], ['Says when it opens (7)', (a) => /\b7\b/.test(a)], ['No empty praise', (a) => !!a.trim() && !/\b(best|amazing|delicious)\b/i.test(a)]];
export function Checker() {
  const [t, setT] = useState('Discover our bakery, the best place in town for delicious bread!');
  const r = RULES.map(([n, f]) => [n, f(t)]), ok = r.filter((x) => x[1]).length;
  return (
    <Fig>
      <label>An answer from an AI. Repair it until every box is green.<input type="text" value={t} maxLength="140" onChange={(e) => setT(e.target.value)} /></label>
      <Cells items={r.map(([n, v]) => [n, v ? 'passed' : 'failed', '', v ? 'ok' : 'bad'])} four />
      <p role="status">{ok} of {r.length} rules passed.{ok === 4 ? ' Now notice: the program can check the rules, but not whether the line is charming. That is for a person.' : ''}</p>
    </Fig>
  );
}

export const range = (k, n) => { const p = k / n, z = 1.96, m = (p + (z * z) / 2 / n) / (1 + (z * z) / n), s = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / 4 / n / n)) / (1 + (z * z) / n); return [Math.max(0, m - s), Math.min(1, m + s)]; };
export function Luck() {
  const [n, setN] = useState(0), [a, setA] = useState(60), [b, setB] = useState(90);
  const N = [10, 20, 50, 100, 500][n], A = range(Math.round((a / 100) * N), N), B = range(Math.round((b / 100) * N), N), over = A[1] >= B[0] && B[1] >= A[0];
  return (
    <Fig note="The bars show where the true share probably lies (95% range by Wilson).">
      <Pick label="Tests" items={['10 tests each', '20', '50', '100', '500']} value={n} onPick={setN} />
      <Slide label="Prompt A passes" value={a} show={`${Math.round((a / 100) * N)} of ${N}`} set={setA} min={0} max={100} step={10} />
      <Slide label="Prompt B passes" value={b} show={`${Math.round((b / 100) * N)} of ${N}`} set={setB} min={0} max={100} step={10} />
      <svg viewBox="0 0 420 110" role="img" aria-label="Two ranges">{[[A, '#3565e8', 'A', 32], [B, '#ff6b4a', 'B', 72]].map(([r, c, t, y]) => <g key={t}><text x="10" y={y + 5}>{t}</text><line x1="40" y1={y} x2="400" y2={y} stroke="var(--line)" strokeWidth="2" /><line x1={40 + r[0] * 360} y1={y} x2={40 + r[1] * 360} y2={y} stroke={c} strokeWidth="12" strokeLinecap="round" /></g>)}<text x="40" y="104" textAnchor="middle">0%</text><text x="400" y="104" textAnchor="middle">100%</text></svg>
      <p role="status">{over ? 'The bars overlap. It may be a real difference or just luck. Test more often before you decide.' : 'The bars do not overlap. The difference is very probably real.'}</p>
    </Fig>
  );
}

/* ---------- agents ---------- */
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
export const decide = (h, w) => {
  const cal = h.find((x) => x.tool === 'read_calendar');
  if (!cal) return ['I do not know which days are free.', 'read_calendar', ''];
  for (const d of w.broken ? [] : cal.free) {
    const o = h.find((x) => x.tool === 'dentist_open' && x.arg === d);
    if (!o) return [`${d} is free. Is the dentist open?`, 'dentist_open', d];
    if (o.ok) return [`${d} works for both.`, 'ask', `Shall I book ${d}?`];
  }
  return w.broken ? ['The calendar does not answer. I must not guess.', 'ask', 'I cannot read your calendar. Please tell me a free day.'] : ['No day works for both.', 'ask', 'No day fits this week. Shall I look at the next one?'];
};
export function AgentLoop() {
  const W0 = { busy: [true, true, false, true, false], shut: [false, false, true, false, false], broken: false };
  const [w, setW] = useState(W0), [h, setH] = useState([]), [lim, setLim] = useState(5);
  const change = (p) => { setW({ ...w, ...p }); setH([]); };
  const end = h.at(-1)?.tool === 'ask' || h.at(-1)?.tool === 'limit';
  const next = () => {
    if (h.length >= lim) return setH([...h, { think: 'I have used all my steps.', tool: 'limit', see: 'It stops and says what is still missing.' }]);
    const [think, tool, arg] = decide(h, w);
    const e = { think, tool, arg };
    if (tool === 'read_calendar') { e.free = DAYS.filter((_, i) => !w.busy[i]); e.see = w.broken ? 'error: no connection' : e.free.length ? `free: ${e.free.join(', ')}` : 'no free day'; }
    if (tool === 'dentist_open') { e.ok = !w.shut[DAYS.indexOf(arg)]; e.see = e.ok ? 'yes, open' : 'no, closed'; }
    if (tool === 'ask') e.see = `It stops and asks: “${arg}”`;
    setH([...h, e]);
  };
  const Week = ({ name, k }) => <><p>{name}</p><div className="dpick">{DAYS.map((d, i) => <button key={d} aria-pressed={w[k][i]} onClick={() => change({ [k]: w[k].map((v, j) => (j === i ? !v : v)) })}>{d}</button>)}</div></>;
  return (
    <Fig note="Simple rules stand in for the language model here, so you can always see why it decides something. The loop is the real one.">
      <p><b>Task: “Book the dentist for a day when I am free.”</b></p>
      <Week name="You are busy on:" k="busy" /><Week name="The dentist is closed on:" k="shut" />
      <div className="dpick"><button aria-pressed={w.broken} onClick={() => change({ broken: !w.broken })}>Calendar broken: {w.broken ? 'yes' : 'no'}</button></div>
      <Slide label="Most steps allowed" value={lim} set={(v) => { setLim(v); setH([]); }} min={1} max={8} />
      <div className="dpick"><button disabled={end} onClick={next}>Next step</button><button onClick={() => setH([])}>Start again</button></div>
      {h.length > 0 && <ol className="trace">{h.map((e, i) => <li key={i}><b>Think:</b> {e.think}<br />{e.tool !== 'limit' && e.tool !== 'ask' && <><b>Act:</b> {e.tool}({e.arg})<br /></>}<b>{e.tool === 'ask' || e.tool === 'limit' ? 'Stop:' : 'See:'}</b> {e.see}</li>)}</ol>}
      <p role="status">{!h.length ? 'Press “Next step”. Then change the week and run it again.' : end ? 'Finished. Change a day above and see how the path changes.' : ''}</p>
    </Fig>
  );
}

export function StepCost() {
  const [n, setN] = useState(5), [p, setP] = useState(95);
  const t = n * 500 + (300 * n * (n - 1)) / 2;
  return (
    <Fig>
      <Slide label="Steps" value={n} set={setN} min={1} max={30} />
      <Slide label="Each step goes well in" value={p} show={`${p}% of cases`} set={setP} min={80} max={100} />
      <div className="three"><div><b>Text read in total</b><p className="big">{t.toLocaleString('en-US')}</p><small>tokens, if it starts with 500 and each step adds 300</small></div><div><b>Everything goes well</b><p className="big">{Math.round((p / 100) ** n * 100)}%</p><small>{p}% multiplied {n} times</small></div><div><b>One step alone</b><p className="big">500</p><small>tokens, for comparison</small></div></div>
      <p>More steps cost more than you would expect, because everything so far is read again each time. And small mistakes add up.</p>
    </Fig>
  );
}

/* ---------- tool calling ---------- */
const WX = { Oslo: -4, Paris: 9, Delhi: 18 };
export const handle = (text, agree) => {
  let c; try { c = JSON.parse(text); } catch { return [false, 'This is not valid JSON. Look for a missing quotation mark, comma or bracket.']; }
  const T = { get_weather: { city: 'string' }, delete_mail: { number: 'number' } }, f = T[c?.tool];
  if (!f) return [false, `There is no tool called “${c?.tool}”. Known: get_weather, delete_mail.`];
  const g = c.input || {};
  for (const k in f) { if (!(k in g)) return [false, `The field “${k}” is missing.`]; if (typeof g[k] !== f[k] || (f[k] === 'number' && !Number.isInteger(g[k]))) return [false, `“${k}” must be a ${f[k] === 'number' ? 'whole number' : 'text'}.`]; }
  const x = Object.keys(g).filter((k) => !(k in f)); if (x.length) return [false, `Unknown field: ${x.join(', ')}.`];
  if (c.tool === 'get_weather') return g.city in WX ? [true, `${WX[g.city]} degrees`] : [false, `I do not know ${g.city}. Known: ${Object.keys(WX).join(', ')}.`];
  return agree ? [true, `mail ${g.number} deleted`] : [false, 'The person said no.'];
};
const TRY = [['Correct', '{"tool": "get_weather", "input": {"city": "Oslo"}}'], ['Wrong field', '{"tool": "get_weather", "input": {"town": "Oslo"}}'], ['Broken JSON', '{"tool": "get_weather", "input": {"city": "Oslo}}'], ['Risky', '{"tool": "delete_mail", "input": {"number": 7}}']];
export function Desk() {
  const [i, setI] = useState(0), [t, setT] = useState(TRY[0][1]), [ok, setOk] = useState(false);
  const [good, msg] = handle(t, ok);
  return (
    <Fig note="Your browser plays the app. It checks what you type, just as a real app checks the request of a model.">
      <Pick label="Requests" items={TRY.map((x) => x[0])} value={i} onPick={(k) => { setI(k); setT(TRY[k][1]); }} />
      <label>The request from the model. Change anything in it.<textarea rows="3" spellCheck="false" value={t} onChange={(e) => setT(e.target.value)} /></label>
      <div className="dpick"><button aria-pressed={ok} onClick={() => setOk(!ok)}>The person agrees to risky actions: {ok ? 'yes' : 'no'}</button></div>
      <div className={`verdict ${good ? 'ok' : 'bad'}`} role="status"><b>{good ? 'Allowed and carried out' : 'Refused'}</b><br />The app sends back: {good ? 'ok' : 'error'}: {msg}</div>
      <p>{good ? 'The model now gets this result and can write its answer.' : 'This message also goes back to the model. A clear error lets it correct itself and try again.'}</p>
    </Fig>
  );
}

const MSG = [
  ['You → app', '“Do I need a coat in Oslo?”', 'A normal question.'],
  ['App → model', 'the question + a list of tools:\nget_weather(city) "Current temperature in a city"', 'The app always sends the list along. The model knows no other tools.'],
  ['Model → app', '{"tool": "get_weather", "input": {"city": "Oslo"}}', 'Instead of an answer comes a request. The model stops here and waits.'],
  ['App → weather service', 'GET /weather?city=Oslo   →   -4', 'The app checks the request and does the real work. The model sees none of this.'],
  ['App → model', 'everything so far + "result: -4 degrees"', 'The model remembers nothing between two calls, so all of it is sent again.'],
  ['Model → you', '“Yes. It is −4 degrees in Oslo, so take a warm coat.”', 'Only now it writes for you.'],
];
export function SixMessages() {
  const [n, setN] = useState(1);
  return (
    <Fig>
      <ol className="trace">{MSG.slice(0, n).map(([w, t, x]) => <li key={w + t}><b>{w}</b><pre className="code">{t}</pre>{x}</li>)}</ol>
      <div className="dpick"><button disabled={n === MSG.length} onClick={() => setN(n + 1)}>Next message</button><button onClick={() => setN(1)}>Start again</button></div>
      <p role="status">Message {n} of {MSG.length}. The model was called {n < 2 ? 0 : n < 5 ? 1 : 2} time{n >= 2 && n < 5 ? '' : 's'} so far.</p>
    </Fig>
  );
}
