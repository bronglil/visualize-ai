import { useEffect } from 'react';
import { G, LS } from '../data/lessons.js';
import { COURSES } from '../data/courses.js';
import { read } from '../lib/store.js';
import CourseArt from './CourseArt.jsx';
import TopBar from './TopBar.jsx';

/* one course group: its modules, each with its own lessons */
export default function TrackPage({ track }) {
  const done = read('see-ai-done', []);
  const modules = track.modules.map((g) => ({ g, lessons: LS.filter((l) => l.g === g) }));
  const all = modules.flatMap((m) => m.lessons);
  const got = all.filter((l) => done.includes(l.id)).length;
  const next = all.find((l) => !done.includes(l.id)) || all[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [track]);

  return (
    <div id="home">
      <TopBar><a className="back-link" href="#home">All courses</a></TopBar>
      <section className="chead" style={{ background: track.tint }}>
        <div>
          <p className="kind">{track.level}</p>
          <h1>{track.title}</h1>
          <p className="lead">{track.about}</p>
          <a className="btn go" href={`#${next.id}`}>{got === all.length ? 'Go through it again' : got ? `Continue: ${next.name}` : 'Start this course'}</a>
          <div className="hp"><u style={{ width: `${(got / all.length) * 100}%` }} /></div>
          <p>{got} of {all.length} lessons finished</p>
        </div>
        <CourseArt course={track} />
      </section>
      <section className="courses">
        {modules.map(({ g, lessons }, i) => (
          <article className="module" key={g} aria-labelledby={`m${g}`}>
            <header>
              <span className="cnum">{i + 1}</span>
              <div>
                <h2 id={`m${g}`}><a href={`#${COURSES[g].slug}`}>{G[g]}</a></h2>
                <p>{COURSES[g].about}</p>
              </div>
              <small>{lessons.filter((l) => done.includes(l.id)).length}/{lessons.length} done</small>
            </header>
            <ol>
              {lessons.map((l) => (
                <li key={l.id}><a href={`#${l.id}`} className={done.includes(l.id) ? 'done' : ''}>{l.name}</a></li>
              ))}
            </ol>
          </article>
        ))}
      </section>
      <footer className="foot"><span className="by">Powered by Sajid</span></footer>
    </div>
  );
}
