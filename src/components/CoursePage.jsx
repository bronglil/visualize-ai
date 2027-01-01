import { useEffect } from 'react';
import { COURSES, PATH, trackOf } from '../data/courses.js';
import { read } from '../lib/store.js';
import ChapterLessons from './ChapterLessons.jsx';
import CourseArt from './CourseArt.jsx';
import TopBar from './TopBar.jsx';

/* one chapter and nothing else */
export default function CoursePage({ g }) {
  const course = COURSES[g], track = trackOf(g), after = PATH[PATH.indexOf(g) + 1];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [g]);

  return (
    <div id="home">
      <TopBar><a className="back-link" href={`#${track.slug}`}>{track.title}</a></TopBar>
      <section className="chead" style={{ background: course.tint }}>
        <div>
          <p className="kind"><a href={`#${track.slug}`}>{track.title}</a>, chapter {track.modules.indexOf(g) + 1} of {track.modules.length}</p>
          <h1>{course.name}</h1>
          <p className="lead">{course.about}</p>
        </div>
        <CourseArt course={course} />
      </section>
      <section className="courses">
        <article className="module"><ChapterLessons g={g} done={read('see-ai-done', [])} open /></article>
        {after !== undefined && <p className="after">Next chapter: <a href={`#${COURSES[after].slug}`}>{COURSES[after].name}</a></p>}
      </section>
      <footer className="foot"><span className="by">Powered by Sajid</span></footer>
    </div>
  );
}
