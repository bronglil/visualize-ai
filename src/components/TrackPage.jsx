import { useEffect } from 'react';
import { LS } from '../data/lessons.js';
import { COURSES, MAIN } from '../data/courses.js';
import { read } from '../lib/store.js';
import ChapterLessons from './ChapterLessons.jsx';
import CourseArt from './CourseArt.jsx';
import TopBar from './TopBar.jsx';

/* one course: its chapters, each with its lessons in detail and the short ones that belong to them */
export default function TrackPage({ track }) {
  const done = read('see-ai-done', []);
  const count = track.modules.flatMap((g) => (COURSES[g].main.length ? COURSES[g].main : LS.filter((l) => l.g === g).map((l) => l.id))); // the path through this course
  const got = count.filter((id) => done.includes(id)).length;
  const next = count.find((id) => !done.includes(id)) || count[0], name = LS.find((l) => l.id === next).name;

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
          <a className="btn go" href={`#${next}${MAIN.includes(next) ? '/deep' : ''}`}>{got ? 'Continue' : 'Begin'}: {name}</a>
          <div className="hp"><u style={{ width: `${(got / count.length) * 100}%` }} /></div>
          <p>{got} of {count.length} lessons on this path finished</p>
        </div>
        <CourseArt course={track} />
      </section>
      <section className="courses">
        {track.modules.map((g, i) => (
          <article className="module" key={g} aria-labelledby={`m${g}`}>
            <header>
              <span className="cnum">{i + 1}</span>
              <div>
                <h2 id={`m${g}`}><a href={`#${COURSES[g].slug}`}>{COURSES[g].name}</a></h2>
                <p>{COURSES[g].about}</p>
              </div>
            </header>
            <ChapterLessons g={g} done={done} />
          </article>
        ))}
      </section>
      <footer className="foot"><span className="by">Powered by Sajid</span></footer>
    </div>
  );
}
