import { useEffect, useRef, useState } from 'react';
import { COURSES } from '../data/courses.js';
import { LS } from '../data/lessons.js';

const Folder = ({ open }) => <svg className={`ico${open ? ' full' : ''}`} viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7.5A2.5 2.5 0 0 1 5.500 5h3.600c.6 0 1.100.2 1.500.6L12 7h6.500A2.500 2.500 0 0 1 21 9.500v7a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 16.500z" /></svg>;
const File = ({ done }) => <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />{done ? <path d="M8.500 13.500l2.500 2.500 4.500-5" /> : <path d="M14 3v5h5" />}</svg>;
const order = (g) => { const m = COURSES[g].main, all = LS.filter((l) => l.g === g); return [all.filter((l) => m.includes(l.id)), all.filter((l) => !m.includes(l.id))]; };

function Lesson({ l, now, done, parts, onPick }) {
  const here = l.id === now;
  return (
    <li>
      <a href={`#${l.id}`} className={done.includes(l.id) ? 'done' : ''} aria-current={here ? 'page' : undefined} onClick={onPick}><File done={done.includes(l.id)} />{l.name}</a>
      {here && parts && <ol className="sub">{parts.map(([name, go, on], i) => <li key={name}><button aria-current={on ? 'step' : undefined} onClick={() => { onPick?.(); go(); }}>{i && i < parts.length - 1 ? `${i}. ` : ''}{name}</button></li>)}</ol>}
    </li>
  );
}

/* the whole course as a tree: chapters are folders, lessons are files. parts: the sections of the open lesson */
export default function CourseTree({ track, now, done, parts, onPick }) {
  const g = now ? LS.find((l) => l.id === now).g : -1;
  const [open, setOpen] = useState(() => new Set([g >= 0 ? g : track.modules.find((m) => { const [a, b] = order(m); return (a.length ? a : b).some((l) => !done.includes(l.id)); }) ?? track.modules[0]]));
  const box = useRef(null);
  useEffect(() => { // bring the open lesson into sight, inside the menu only
    const a = box.current.querySelector('[aria-current]'), l = box.current;
    if (a) l.scrollTop += a.getBoundingClientRect().top - l.getBoundingClientRect().top - 90;
  }, [now]);
  const flip = (k) => setOpen((o) => { const n = new Set(o); n.has(k) ? n.delete(k) : n.add(k); return n; });
  const count = (ls) => ls.filter((l) => done.includes(l.id)).length;
  const path = track.modules.flatMap((m) => { const [a, b] = order(m); return a.length ? a : b; }), got = count(path);
  return (
    <div className="tree">
      <div className="thead"><Folder open /><a href={`#${track.slug}`} onClick={onPick}>{track.title}</a><small>{path.length} lessons</small></div>
      <ol className="chapters" ref={box}>
        {track.modules.map((m, i) => {
          const [main, short] = order(m), list = main.length ? main : short, isOpen = open.has(m), more = `s${m}`, moreOpen = open.has(more) || short.some((l) => l.id === now);
          return (
            <li key={m}>
              <button className="fold" aria-expanded={isOpen} onClick={() => flip(m)}><i /><Folder open={isOpen} /><span>{String(i + 1).padStart(2, '0')}. {COURSES[m].name}</span><small>{count(list)}/{list.length}</small></button>
              {isOpen && (
                <ol className="files">
                  {list.map((l) => <Lesson key={l.id} {...{ l, now, done, parts, onPick }} />)}
                  {main.length > 0 && short.length > 0 && (
                    <li>
                      <button className="fold small" aria-expanded={moreOpen} onClick={() => flip(more)}><i /><Folder open={moreOpen} /><span>Short lessons</span><small>{count(short)}/{short.length}</small></button>
                      {moreOpen && <ol className="files">{short.map((l) => <Lesson key={l.id} {...{ l, now, done, onPick }} />)}</ol>}
                    </li>
                  )}
                </ol>
              )}
            </li>
          );
        })}
      </ol>
      <div className="tprog"><b>Progress</b><div className="hp"><u style={{ width: `${(got / path.length) * 100}%` }} /></div><b>{got} / {path.length}</b></div>
    </div>
  );
}
