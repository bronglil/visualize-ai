import { useEffect } from 'react';
import { G, LS } from '../data/lessons.js';
import { COURSES, PATH, trackOf } from '../data/courses.js';
import { read } from '../lib/store.js';
import CourseArt from './CourseArt.jsx';
import { DEEP } from '../data/deep/index.js';
import TopBar from './TopBar.jsx';

/* one module and nothing else */
export default function CoursePage({ g }) {
  const course = COURSES[g];
  const lessons = LS.filter((l) => l.g === g);
  const done = read('see-ai-done', []);
  const got = lessons.filter((l) => done.includes(l.id)).length;
  const track = trackOf(g);
  const after = PATH[PATH.indexOf(g) + 1];
  const next = lessons.find((l) => !done.includes(l.id)) || lessons[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [g]);

  return (
    <div id="home">
      <TopBar><a className="back-link" href={`#${track.slug}`}>{track.title}</a></TopBar>
      <section className="chead" style={{ background: course.tint }}>
        <div>
          <p className="kind"><a href={`#${track.slug}`}>{track.title}</a>, module {track.modules.indexOf(g) + 1} of {track.modules.length}</p>
          <h1>{G[g]}</h1>
          <p className="lead">{course.about}</p>
          <a className="btn go" href={`#${next.id}`}>
            {got === lessons.length ? 'Go through it again' : got ? `Continue: ${next.name}` : 'Start this module'}
          </a>
          <div className="hp"><u style={{ width: `${(got / lessons.length) * 100}%` }} /></div>
          <p>{got} of {lessons.length} lessons finished</p>
        </div>
        <CourseArt course={course} />
      </section>
      <section className="courses">
        <h2>Lessons in this module</h2>
        <ol className="steps2">
          {lessons.map((l, i) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className={done.includes(l.id) ? 'done' : ''}>
                <span className="num">{done.includes(l.id) ? '✓' : i + 1}</span>
                <span>
                  <strong>{l.name}{DEEP[l.id] && <em className="deeptag">also in depth</em>}</strong>
                  <small>{l.hook}</small>
                </span>
                <b>{done.includes(l.id) ? 'Again' : 'Open'} →</b>
              </a>
            </li>
          ))}
        </ol>
        {after !== undefined && <p className="after">Next module: <a href={`#${COURSES[after].slug}`}>{G[after]}</a></p>}
      </section>
      <footer className="foot"><span className="by">Powered by Sajid</span></footer>
    </div>
  );
}
