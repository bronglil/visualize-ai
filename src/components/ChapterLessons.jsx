import { COURSES } from '../data/courses.js';
import { DEEP } from '../data/deep/index.js';
import { LS } from '../data/lessons.js';

/* the lessons of a chapter: first those explained in detail, then the short ones on the same subject */
export default function ChapterLessons({ g, done, open }) {
  const { main } = COURSES[g], all = LS.filter((l) => l.g === g), short = all.filter((l) => !main.includes(l.id));
  const list = <ol>{short.map((l) => <li key={l.id}><a href={`#${l.id}`} className={done.includes(l.id) ? 'done' : ''}>{l.name}</a></li>)}</ol>;
  return (
    <>
      {main.length > 0 && <ul className="mains">{main.map((id) => {
        const l = all.find((x) => x.id === id);
        return <li key={id}><a href={`#${id}/deep`}><span className="num">{done.includes(id) ? '✓' : '▶'}</span><span><strong>{l.name}</strong><small>{DEEP[id].lead}</small></span><b>{DEEP[id].minutes} min →</b></a></li>;
      })}</ul>}
      {!main.length ? list : <details className="shorts" open={open}><summary>{short.length} short lesson{short.length === 1 ? '' : 's'} on the same subject</summary>{list}</details>}
    </>
  );
}
