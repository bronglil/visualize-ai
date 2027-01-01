import { G, LS } from '../data/lessons.js';
import { COURSES, trackOf } from '../data/courses.js';

/* only the lessons of the chapter you are in */
export default function Sidebar({ lesson, done, onPick }) {
  const items = LS.filter((l) => l.g === lesson.g);
  const got = items.filter((l) => done.includes(l.id)).length;
  return (
    <nav id="side" aria-label="Lessons in this chapter">
      <a className="back-link" href={`#${trackOf(lesson.g).slug}`}>← {trackOf(lesson.g).title}</a>
      <a className="course-link" href={`#${COURSES[lesson.g].slug}`}>{G[lesson.g]}</a>
      <div id="list">
        {items.map((l, i) => (
          <a key={l.id} href={`#${l.id}`} className={done.includes(l.id) ? 'done' : ''} aria-current={l === lesson ? 'page' : undefined} onClick={onPick}>
            {i + 1}. {l.name}
          </a>
        ))}
      </div>
      <footer>
        {got} of {items.length} finished in this chapter
        <div className="hp"><u style={{ width: `${(got / items.length) * 100}%` }} /></div>
        <span className="by">Powered by Sajid</span>
      </footer>
    </nav>
  );
}
