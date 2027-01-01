import { useEffect, useState } from 'react';
import { G, LS } from '../data/lessons.js';
import { COURSES, MAIN, trackOf } from '../data/courses.js';
import { DEEP } from '../data/deep/index.js';
import { read, write } from '../lib/store.js';
import TopBar from './TopBar.jsx';
import LevelSwitch from './LevelSwitch.jsx';
import Film from './Film.jsx';
import Part from './Part.jsx';

/* the deep level of a lesson: one long page to read and try */
export default function DeepPage({ id }) {
  const lesson = LS.find((l) => l.id === id);
  const d = DEEP[id];
  const track = trackOf(lesson.g);
  const [done, setDone] = useState(() => read('see-ai-done', []).includes(id));
  const finish = () => { setDone(true); write('see-ai-done', [...new Set([...read('see-ai-done', []), id])]); };
  const next = LS.find((l) => l.id === MAIN[MAIN.indexOf(id) + 1]);
  useEffect(() => { window.scrollTo(0, 0); write('see-ai-last', id); }, [id]);
  const jump = (n) => document.getElementById(`part-${n}`).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  return (
    <div id="home" className="deep">
      <TopBar />
      <div className="deepgrid">
        <nav aria-label="Parts of this lesson">
          <b>In this lesson</b>
          <ol><li><button onClick={() => jump('film')}>Watch it happen</button></li>{d.sections.map(([h], i) => <li key={h}><button onClick={() => jump(i)}>{h}</button></li>)}</ol>
          <span className="by">Powered by Sajid</span>
        </nav>
        <main>
          <div className="crumb"><a href="#home">All courses</a> / <a href={`#${track.slug}`}>{track.title}</a> / <a href={`#${COURSES[lesson.g].slug}`}>{G[lesson.g]}</a></div>
          <div className="deephead"><h1>{lesson.name}, in depth</h1><LevelSwitch id={id} deep /></div>
          <p className="lead2">{d.lead}</p>
          <section id="part-film" style={{ marginTop: 22 }}><h2>Watch it happen</h2><Film key={id} id={id} /></section>
          <div className="goals"><b>After this you can (about {d.minutes} minutes)</b><ul>{d.goals.map((g) => <li key={g}>{g}</li>)}</ul></div>
          {d.sections.map(([h, body], i) => <section key={h} id={`part-${i}`}><h2><span className="num">{i + 1}</span>{h}</h2><Part key={`${id}${i}`} id={id} i={i} />{body}</section>)}
          <section className="goals"><h2>The five things to keep</h2><ul>{d.takeaways.map((t) => <li key={t}>{t}</li>)}</ul></section>
          <section><h2>Could you explain it in an interview?</h2><p>Answer aloud first, then open the answer.</p>{d.questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
          <section><h2>Go on from here</h2>
            <p className="nexts"><button className="btn" onClick={finish} disabled={done}>{done ? '✓ Finished' : 'I have understood this lesson'}</button>{next && <a className="btn go" href={`#${next.id}/deep`}>Next lesson in detail: {next.name}</a>}</p>
            <h3>Related lessons</h3><p className="nexts">{d.next.map((n) => <a className="btn" key={n} href={`#${n}`}>{LS.find((l) => l.id === n).name}</a>)}</p>
            <h3>Sources</h3><ul>{d.sources.map(([t, u]) => <li key={u}><a href={u} target="_blank" rel="noopener">{t}</a></li>)}</ul></section>
        </main>
      </div>
    </div>
  );
}
