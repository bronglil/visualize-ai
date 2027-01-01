import { useEffect, useRef, useState } from 'react';
import { ST } from '../data/stories.js';
import { createStory } from '../lib/storyEngine.js';
import { CASES, FILM } from '../data/deep/films.js';
import '../data/deep/films2.js';
import { PARTS } from '../data/deep/parts.js';
import { cast, explain, scene } from '../lib/scene.js';

/* hand the films to the same engine that plays the lesson stories */
for (const [id, f] of Object.entries(FILM)) ST[`film-${id}`] = { cast: f.cast, sc: f.sc.map(([t, x, o]) => [t, x, '', o]) };
for (const [id, l] of Object.entries(CASES)) l.forEach(([cast, a, b], i) => { ST[`case-${id}-${i}`] = { cast, sc: [['What happens', '', '', a], ['The explanation', '', '', b]] }; });

for (const [id, l] of Object.entries(PARTS)) l.forEach((p, i) => { if (p) ST[`part-${id}-${i}`] = { cast: cast(p[0]), sc: [['The idea', '', '', scene(p[2])], ...explain(p[3], p[4]).map(([, o]) => ['An example', '', '', o])] }; });

/* one stage. It only runs while it can be seen. */
export function Stage({ story, n, replay = 0 }) {
  const box = useRef(null), engine = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { rootMargin: '120px' });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen) return undefined;
    const e = (engine.current = createStory(box.current));
    e.show(story, n, true);
    const ro = new ResizeObserver(() => e.resize());
    ro.observe(box.current);
    return () => { ro.disconnect(); e.destroy(); engine.current = null; };
  }, [seen]);
  useEffect(() => { engine.current?.show(story, n, true); }, [story, n]);
  useEffect(() => { if (replay) engine.current?.replay(); }, [replay]);
  return <div className="scene" ref={box} />;
}

/* the picture for one case: first what happens, then, once solved, the explanation */
export const CaseStage = ({ id, i, solved, words = ['What happens', 'Repaired'] }) => (
  <div className={`cstage${solved ? ' solved' : ''}`}><span>{words[solved ? 1 : 0]}</span><Stage story={`case-${id}-${i}`} n={solved ? 1 : 0} /></div>
);
