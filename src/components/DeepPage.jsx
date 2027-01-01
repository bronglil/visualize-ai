import { Children, useEffect, useState } from 'react';
import { G, LS } from '../data/lessons.js';
import { COURSES, MAIN, trackOf } from '../data/courses.js';
import { DEEP } from '../data/deep/index.js';
import { read, write } from '../lib/store.js';
import { Program, Table } from './DeepParts.jsx';
import TopBar from './TopBar.jsx';
import CourseTree from './CourseTree.jsx';
import LevelSwitch from './LevelSwitch.jsx';
import Film from './Film.jsx';
import Part from './Part.jsx';

/* pictures and exercises stay in sight, long text waits behind a button. A short instruction just before an exercise stays too. */
const words = (e) => (typeof e === 'string' ? e : Array.isArray(e) ? e.map(words).join('') : e?.props ? words(e.props.children) : e ?? '').toString();
const live = (e) => typeof e.type === 'function' && e.type !== Table && e.type !== Program;
function Body({ children }) {
  const all = Children.toArray(children).filter((e) => e.props);
  const show = all.map((e, i) => live(e) || e.type === 'figure' || (e.type === 'p' && all[i + 1] && live(all[i + 1]) && all[i + 1].props.q === undefined && words(e).length < 230));
  const rest = all.filter((_, i) => !show[i]), code = rest.some((e) => e.type === Program);
  return <>{all.filter((_, i) => show[i])}{rest.length > 0 && <details className="readmore"><summary>{code ? 'Show the program' : 'Read it in words'}</summary>{rest}</details>}</>;
}

/* the deep level of a lesson: one page to watch and try */
export default function DeepPage({ id }) {
  const lesson = LS.find((l) => l.id === id);
  const d = DEEP[id];
  const track = trackOf(lesson.g);
  const [all, setAll] = useState(() => read('see-ai-done', [])), done = all.includes(id), [menu, setMenu] = useState(false);
  const finish = () => { const n = [...new Set([...read('see-ai-done', []), id])]; setAll(n); write('see-ai-done', n); };
  useEffect(() => { document.body.classList.toggle('menu', menu); return () => document.body.classList.remove('menu'); }, [menu]);
  const next = LS.find((l) => l.id === MAIN[MAIN.indexOf(id) + 1]);
  useEffect(() => { window.scrollTo(0, 0); write('see-ai-last', id); }, [id]);
  const jump = (n) => document.getElementById(`part-${n}`).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  return (
    <div id="home" className="deep">
      <TopBar><button className="btn coursebtn" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰ Course</button></TopBar>
      <div className="deepgrid">
        <nav className="cmenu" aria-label="Course">
          <CourseTree track={track} now={id} done={all} onPick={() => setMenu(false)} parts={[['Watch it happen', () => jump('film')], ...d.sections.map(([h], i) => [h, () => jump(i)])]} />
          <span className="by">Powered by Sajid</span>
        </nav>
        {menu && <div className="shade" onClick={() => setMenu(false)} />}
        <main>
          <div className="crumb"><a href="#home">All courses</a> / <a href={`#${track.slug}`}>{track.title}</a> / <a href={`#${COURSES[lesson.g].slug}`}>{G[lesson.g]}</a></div>
          <div className="deephead"><h1>{lesson.name}, in depth</h1><LevelSwitch id={id} deep /></div>
          <p className="lead2">{d.lead}</p>
          <section id="part-film" style={{ marginTop: 22 }}><h2>Watch it happen</h2><Film key={id} id={id} /></section>
          <details className="readmore"><summary>What you will be able to do (about {d.minutes} minutes)</summary><ul>{d.goals.map((g) => <li key={g}>{g}</li>)}</ul></details>
          {d.sections.map(([h, body], i) => <section key={h} id={`part-${i}`}><h2><span className="num">{i + 1}</span>{h}</h2><Part key={`${id}${i}`} id={id} i={i} /><Body>{body.props.children}</Body></section>)}
          <section><h2>The five things to keep</h2><ol className="keep">{d.takeaways.map((t) => <li key={t}>{t}</li>)}</ol></section>
          <section><h2>Could you explain it in an interview?</h2><p>Answer aloud first, then open the answer.</p>{d.questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
          <section><h2>Go on from here</h2>
            <p className="nexts"><button className="btn" onClick={finish} disabled={done}>{done ? '✓ Finished' : 'I have understood this lesson'}</button>{next && <a className="btn go" href={`#${next.id}/deep`}>Next: {next.name}</a>}</p>
            <h3>Related lessons</h3><p className="nexts">{d.next.map((n) => <a className="btn" key={n} href={`#${n}`}>{LS.find((l) => l.id === n).name}</a>)}</p>
            <details className="readmore"><summary>Sources</summary><ul>{d.sources.map(([t, u]) => <li key={u}><a href={u} target="_blank" rel="noopener">{t}</a></li>)}</ul></details></section>
        </main>
      </div>
    </div>
  );
}
