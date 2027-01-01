import { useEffect, useRef, useState } from 'react';
import { G, LS } from '../data/lessons.js';
import { PATH, PLANNED, TRACKS } from '../data/courses.js';
import { ST } from '../data/stories.js';
import { createStory } from '../lib/storyEngine.js';
import { read } from '../lib/store.js';
import CourseArt from './CourseArt.jsx';
import TopBar from './TopBar.jsx';

const HERO = 'agents';

/* the picture beside the title is a real story scene that keeps playing */
function Hero() {
  const box = useRef(null);
  const [scene, setScene] = useState(1);
  const engine = useRef(null);
  useEffect(() => {
    const e = (engine.current = createStory(box.current));
    const ro = new ResizeObserver(() => e.resize());
    ro.observe(box.current);
    const t = setInterval(() => setScene((s) => (s === 1 ? 2 : 1)), 6500);
    return () => {
      clearInterval(t);
      ro.disconnect();
      e.destroy();
    };
  }, []);
  useEffect(() => {
    engine.current.show(HERO, scene, true);
  }, [scene]);
  return (
    <a className="hero-art" href={`#${HERO}`} aria-label="Open the AI agents lesson">
      <div className="scene" ref={box} />
      <span>{ST[HERO].sc[scene][0]}</span>
    </a>
  );
}

export default function Home() {
  const done = read('see-ai-done', []).filter((id) => LS.some((l) => l.id === id));
  const inOrder = PATH.flatMap((g) => LS.filter((l) => l.g === g)); // the order on this page
  const last = LS.find((l) => l.id === read('see-ai-last', ''));
  const [query, setQuery] = useState('');
  const f = query.trim().toLowerCase();
  const match = (l) => !f || `${l.name} ${l.hook} ${G[l.g]}`.toLowerCase().includes(f);
  const next = last && !done.includes(last.id) ? last : inOrder.find((l) => !done.includes(l.id)) || inOrder[0];
  const started = done.length > 0 || !!last;

  useEffect(() => {
    document.body.classList.remove('menu');
    window.scrollTo(0, 0);
  }, []);

  return (
    <div id="home">
      <TopBar>
        <input id="search" type="search" placeholder="Search all lessons" aria-label="Search all lessons" value={query} onChange={(e) => setQuery(e.target.value)} />
      </TopBar>

      {!f && (
        <section className="hero">
          <div>
            <h1>Learn AI by watching it happen</h1>
            <p className="lead">Every lesson starts with a short animated story, then lets you try the idea yourself. Plain words, no maths background needed. Listen in English or Hindi.</p>
            <a className="btn go" href={`#${next.id}`}>{started ? `Continue: ${next.name}` : 'Start the first lesson'}</a>
            <dl>
              {[[TRACKS.length, 'courses'], [PATH.length, 'modules'], [LS.length, 'lessons'], [`${done.length}/${LS.length}`, 'finished']].map(([v, k]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Hero />
        </section>
      )}

      {f ? (
        <section className="courses">
          <h2>Lessons matching “{query.trim()}”</h2>
          <ol className="steps2">
            {LS.filter(match).map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`}>
                  <span>
                    <strong>{l.name}</strong>
                    <small>{G[l.g]}. {l.hook}</small>
                  </span>
                  <b>Open →</b>
                </a>
              </li>
            ))}
          </ol>
          {!LS.some(match) && <p className="none">No lesson matches that. Try a shorter word, such as “prompt” or “python”.</p>}
        </section>
      ) : (
        <>
          <section className="courses">
            <h2>Courses</h2>
            <p className="shelf-note">Follow the numbers if you are not sure where to begin.</p>
            <div className="cards">
              {TRACKS.map((t, i) => {
                const all = LS.filter((l) => t.modules.includes(l.g));
                const got = all.filter((l) => done.includes(l.id)).length;
                return (
                  <a className="card" key={t.slug} href={`#${t.slug}`}>
                    <CourseArt course={t} />
                    <div className="body">
                      <h3><span className="cnum">{i + 1}</span>{t.title}</h3>
                      <p>{t.about}</p>
                      <div className="top"><span>{t.modules.length} module{t.modules.length > 1 ? 's' : ''}, {all.length} lessons</span><b>{got ? `${got}/${all.length} done` : 'Open →'}</b></div>
                      <div className="hp"><u style={{ width: `${(got / all.length) * 100}%` }} /></div>
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
          <section className="courses planned">
            <h2>Planned courses</h2>
            <p className="shelf-note">Not open yet.</p>
            <ul>{PLANNED.map((p) => <li key={p}>{p}</li>)}</ul>
          </section>
        </>
      )}
      <footer className="foot">Pictures use small, made-up numbers so each idea is easy to see. Every lesson links to trusted sources if you want to go deeper.<span className="by">Powered by Sajid</span></footer>
    </div>
  );
}
