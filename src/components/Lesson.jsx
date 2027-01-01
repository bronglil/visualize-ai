import { useEffect, useMemo, useRef, useState } from 'react';
import { G, LS } from '../data/lessons.js';
import { COURSES, MAIN, trackOf } from '../data/courses.js';
import { DEEP } from '../data/deep/index.js';
import { lessonSteps } from '../lib/steps.js';
import { loadPack, speak, stop } from '../lib/narrator.js';
import { read, write } from '../lib/store.js';
import CourseTree from './CourseTree.jsx';
import Quiz, { questionsFor } from './Quiz.jsx';
import { Stage } from './Stage.jsx';
import TopBar from './TopBar.jsx';
import VoiceSwitch from './VoiceSwitch.jsx';

/* One lesson, one picture, one row of steps. Everything is shown in the same place, one thing after the other. */
export default function Lesson({ id, at }) {
  const d = DEEP[id], lesson = LS.find((l) => l.id === id), track = trackOf(lesson.g);
  const steps = useMemo(() => lessonSteps(id, d), [id]), last = steps.length - 1;
  const [n, setN] = useState(Math.min(at, last)), [cue, setCue] = useState(null); // cue {auto}: tell this step; auto goes on by itself
  const [voice, setVoice] = useState(() => read('see-ai-voice', 'hi')), [again, setAgain] = useState(0), [note, setNote] = useState('');
  const [all, setAll] = useState(() => read('see-ai-done', [])), [menu, setMenu] = useState(false), [answered, setAnswered] = useState({});
  const s = steps[n], play = !!cue?.auto, talks = !s.node && s.quiz === undefined, top = useRef(null);
  const first = (p) => steps.findIndex((x) => x.part === p), parts = ['The story', ...d.sections.map(([h]) => h), 'Keep and check'];
  const inPart = steps.filter((x) => x.part === s.part), next = LS.find((l) => l.id === MAIN[MAIN.indexOf(id) + 1]);

  const go = (i, auto = play) => {
    if (i < 0 || i > last) return;
    setN(i); setNote(''); setCue({ auto: auto && !steps[i].node && steps[i].quiz === undefined });
    if (top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView();
  };
  useEffect(() => { window.scrollTo(0, 0); write('see-ai-last', id); }, [id]);
  useEffect(() => { history.replaceState(null, '', `#${id}${n ? `/${n}` : ''}`); }, [n]);
  useEffect(() => { document.body.classList.toggle('menu', menu); return () => document.body.classList.remove('menu'); }, [menu]);
  useEffect(() => { if (voice !== 'off' && s.clip) loadPack(voice, s.clip[0]).catch(() => {}); }, [voice, s.clip?.[0]]);
  useEffect(() => {
    stop();
    if (!cue || !talks) return undefined;
    let live = true, timer = 0;
    const from = performance.now(), text = s.lines ? s.lines[s.shown - 1] : s.text, seen = s.lines ? 0 : 3600;
    const on = (wait) => { if (live && cue.auto) timer = setTimeout(() => (n === last ? setCue(null) : go(n + 1, true)), Math.max(wait, seen - (performance.now() - from))); };
    const silent = 2600 + (typeof text === 'string' ? text : 'x '.repeat(14)).split(' ').length * 340;
    if (voice === 'off' || !s.clip) on(silent);
    else speak({ lang: voice, id: s.clip[0], clip: s.clip[1], text: '', rate: 1 }).then((how) => {
      if (!live || how === 'stopped') return;
      if (how === 'blocked') setNote('Press Play to hear the voice.');
      on(how === 'done' ? 700 : silent);
    });
    return () => { live = false; clearTimeout(timer); stop(); };
  }, [cue, voice]);
  useEffect(() => {
    const key = (e) => {
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight') go(n + 1);
      if (e.key === 'ArrowLeft') go(n - 1);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  });
  const right = (q) => {
    const a = { ...answered, [q]: true };
    setAnswered(a);
    if (a[0] && a[1] && a[2]) { const done = [...new Set([...read('see-ai-done', []), id])]; setAll(done); write('see-ai-done', done); }
  };
  const quiz = s.quiz !== undefined && questionsFor(lesson)[s.quiz];

  return (
    <div id="home" className="deep one">
      <TopBar><button className="btn coursebtn" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰ Course</button><VoiceSwitch voice={voice} onChange={(v) => { setVoice(v); write('see-ai-voice', v); setNote(''); if (talks) setCue(v === 'off' && !play ? null : { auto: play }); }} /></TopBar>
      <div className="deepgrid">
        <nav className="cmenu" aria-label="Course">
          <CourseTree track={track} now={id} done={all} onPick={() => setMenu(false)} parts={parts.map((h, i) => [h, () => go(first(i - 1), false), s.part === i - 1])} />
          <span className="by">Powered by Sajid</span>
        </nav>
        {menu && <div className="shade" onClick={() => setMenu(false)} />}
        <main ref={top}>
          <div className="crumb"><a href="#home">All courses</a> / <a href={`#${track.slug}`}>{track.title}</a> / <a href={`#${COURSES[lesson.g].slug}`}>{G[lesson.g]}</a></div>
          <h1>{lesson.name}</h1>
          <div className="pbar" aria-hidden="true">{parts.map((h, i) => { const a = first(i - 1), k = steps.filter((x) => x.part === i - 1).length; return <i key={h} title={h} onClick={() => go(a, false)}><u style={{ width: `${Math.max(0, Math.min(1, (n - a + 1) / k)) * 100}%` }} /></i>; })}</div>

          <section className="player">
            <header><span className={`kind k${s.kind.split(' ')[0]}`}>{s.kind}</span><h2>{s.part < 0 || s.part >= d.sections.length ? '' : `${s.part + 1}. `}{s.title}</h2><small>{inPart.indexOf(s) + 1} / {inPart.length}</small></header>
            {s.story && (
              <div className={`view${s.lines ? ' half' : ''}`}>
                <div className="pic">{s.facts && <div className="ffacts">{s.facts.map(([k, v, c]) => <div key={k + v} className={c ? 'chg' : ''}>{k}<b>{v}</b></div>)}</div>}<Stage story={s.story} n={s.n} replay={again} /></div>
                {s.lines && <Lines s={s} />}
              </div>
            )}
            {!s.story && s.lines && <Lines s={s} />}
            {s.node && <div className="turn" key={n}>{s.intro}{s.node}</div>}
            {quiz && <div className="turn"><Quiz key={n} question={quiz} index={s.quiz} total={3} answered={!!answered[s.quiz]} onRight={() => right(s.quiz)} onWrong={() => {}} />{answered[s.quiz] && <p role="status"><b>Yes, that’s right!</b> {quiz.why}</p>}</div>}
            {s.text && <div className="tell" aria-live="polite" key={`t${s.part}${s.kind}${s.text}`}>{s.bridge && <b>Now let us understand it in more detail, with an example.</b>}<p>{s.before && <span>{s.before} </span>}{s.text}</p></div>}
            {note && <p className="fnote" role="status">{note}</p>}
            <footer>
              <button className="btn" disabled={!n} onClick={() => go(n - 1)}>Back</button>
              {talks && <button className="btn" onClick={() => (play ? setCue(null) : setCue({ auto: true }))}>{play ? 'Pause' : 'Play'}</button>}
              {s.story && <button className="btn again" onClick={() => { setAgain(again + 1); setCue({ auto: play }); }}>Show again</button>}
              {n < last ? <button className="btn go" onClick={() => go(n + 1)}>{steps[n + 1].part !== s.part ? 'Next part' : steps[n + 1].bridge ? 'Next: an example' : steps[n + 1].node && steps[n + 1].kind === 'Your turn' ? 'Next: your turn' : 'Next'} →</button> : <a className="btn go" href={`#${next ? next.id : track.slug}`}>{next ? `Next lesson: ${next.name}` : 'Back to the course'} →</a>}
            </footer>
          </section>

          {s.rest?.length > 0 && <details className="readmore" key={`r${n}`}><summary>{s.code ? 'Show the program' : 'More about this in words'}</summary>{s.rest}</details>}
          {n === last && <details className="readmore"><summary>Interview questions and sources</summary>{d.questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}<ul>{d.sources.map(([t, u]) => <li key={u}><a href={u} target="_blank" rel="noopener">{t}</a></li>)}</ul></details>}
        </main>
      </div>
    </div>
  );
}

/* the board: one line more with each step */
const Lines = ({ s }) => <ol className="board">{s.lines.slice(0, s.shown).map((l, i) => <li key={i} className={i === s.shown - 1 ? 'now' : ''}><span>{l}</span></li>)}</ol>;
