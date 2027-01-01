import { useEffect, useRef, useState } from 'react';
import { ST } from '../data/stories.js';
import { PARTS } from '../data/deep/parts.js';
import { cast, scene } from '../lib/scene.js';
import { Stage } from './Film.jsx';

for (const [id, l] of Object.entries(PARTS)) l.forEach((p, i) => { if (p) ST[`part-${id}-${i}`] = { cast: cast(p[0]), sc: [['The idea', '', '', scene(p[2])], ['An example', '', '', scene(p[4])]] }; });

const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const time = (t, s) => 2600 + Math.max(t.split(' ').length * 360, (s.match(/>/g) || []).length * 1400);

/* first the idea, then "now with an example", then the example. It goes on by itself; what was said stays on the page. */
export default function Part({ id, i }) {
  const p = PARTS[id]?.[i], box = useRef(null);
  const [n, setN] = useState(0), [go, setGo] = useState(false), [again, setAgain] = useState(0); // n: 0 idea, 1 bridge, 2 example
  useEffect(() => {
    if (!p || calm) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); io.disconnect(); } }, { threshold: 0.6 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!go || n > 1) return undefined;
    const t = setTimeout(() => setN(n + 1), n ? 2400 : time(p[1], p[2]));
    return () => clearTimeout(t);
  }, [go, n, again]);
  if (!p) return null;
  return (
    <figure className="part">
      <div className={`cstage${n > 1 ? ' solved' : ''}`} ref={box}><span>{n > 1 ? 'An example' : 'The idea'}</span><Stage story={`part-${id}-${i}`} n={n > 1 ? 1 : 0} replay={again} /></div>
      <figcaption aria-live="polite">
        <p>{p[1]}</p>
        {n > 0 && <p className="bridge">Now let us understand it in more detail, with an example.</p>}
        {n > 1 && <p>{p[3]}</p>}
      </figcaption>
      <div className="dpick">
        {n < 2 ? <><button onClick={() => { setGo(true); setN(n + 1); }}>Go on</button>{go && <button onClick={() => setGo(false)}>Pause</button>}</> : <button onClick={() => setAgain(again + 1)}>Play the example again</button>}
        {n > 0 && <button onClick={() => { setN(0); setGo(!calm); setAgain(again + 1); }}>Explain it again</button>}
      </div>
    </figure>
  );
}
