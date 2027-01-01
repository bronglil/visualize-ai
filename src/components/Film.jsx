import { useEffect, useRef, useState } from 'react';
import { ST } from '../data/stories.js';
import { createStory } from '../lib/storyEngine.js';
import { CASES, FILM } from '../data/deep/films.js';
import '../data/deep/films2.js';
import { loadPack, speak, stop } from '../lib/narrator.js';
import { read, write } from '../lib/store.js';
import VoiceSwitch from './VoiceSwitch.jsx';

/* hand the films to the same engine that plays the lesson stories */
for (const [id, f] of Object.entries(FILM)) ST[`film-${id}`] = { cast: f.cast, sc: f.sc.map(([t, x, o]) => [t, x, '', o]) };
for (const [id, l] of Object.entries(CASES)) l.forEach(([cast, a, b], i) => { ST[`case-${id}-${i}`] = { cast, sc: [['What happens', '', '', a], ['The explanation', '', '', b]] }; });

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

export default function Film({ id }) {
  const f = FILM[id], last = f.sc.length - 1;
  const [n, setN] = useState(0), [again, setAgain] = useState(0), [note, setNote] = useState('');
  const [cue, setCue] = useState(null); // {auto}: tell this scene; auto goes on by itself
  const [voice, setVoice] = useState(() => read('see-ai-voice', 'hi'));
  const play = !!cue?.auto;
  const [title, text, o] = f.sc[n];
  useEffect(() => { if (voice !== 'off') loadPack(voice, `film-${id}`).catch(() => {}); }, [voice, id]);
  useEffect(() => {
    stop();
    if (!cue) return undefined;
    let live = true, timer = 0;
    const from = performance.now(), seen = 2500 + (o.go?.length || 0) * 1400; // the picture needs this long
    const next = (wait) => {
      if (!live || !cue.auto) return;
      timer = setTimeout(() => (n === last ? setCue(null) : (setN(n + 1), setCue({ auto: true }))), Math.max(wait, seen - (performance.now() - from)));
    };
    const silent = Math.max(6500, 1800 + text.split(' ').length * 330);
    if (voice === 'off') next(silent);
    else speak({ lang: voice, id: `film-${id}`, clip: `s${n}`, text: voice === 'en' ? `${title}. ${text}` : '', rate: 1 }).then((how) => {
      if (!live || how === 'stopped') return;
      setNote(how === 'blocked' ? 'Press Play to hear the voice.' : how === 'missing' ? 'The voice could not load. The film still plays without sound.' : '');
      next(how === 'done' ? 800 : silent);
    });
    return () => { live = false; clearTimeout(timer); stop(); };
  }, [cue, voice]);
  const go = (i) => { setN(i); setCue({ auto: play }); };
  const pick = (v) => { setVoice(v); write('see-ai-voice', v); setNote(''); setCue(v === 'off' && !play ? null : { auto: play }); };
  return (
    <figure className="film">
      <div className="fstage">
        <div className="ffacts">{f.facts.map(([label, ...v]) => <div key={`${label}${n}`} className={n && v[n] !== v[n - 1] ? 'chg' : ''}>{label}<b>{v[n]}</b></div>)}</div>
        <Stage story={`film-${id}`} n={n} replay={again} />
      </div>
      <figcaption aria-live="polite"><b>{n + 1}. {title}</b><p>{text}</p>{note && <p className="fnote" role="status">{note}</p>}</figcaption>
      <div className="fvoice"><VoiceSwitch voice={voice} onChange={pick} /></div>
      <div className="fbar">
        <button className="btn go" onClick={() => { if (play) setCue(null); else { if (n === last) setN(0); setCue({ auto: true }); } }}>{play ? 'Pause' : n === last ? 'Play again' : 'Play the film'}</button>
        <button className="btn" disabled={!n} onClick={() => go(n - 1)}>Back</button>
        <button className="btn" disabled={n === last} onClick={() => go(n + 1)}>Next</button>
        <button className="btn" onClick={() => { setAgain(again + 1); setCue({ auto: play }); }}>Replay scene</button>
        <span className="fdots">{f.sc.map((s, i) => <button key={s[0]} aria-label={`Scene ${i + 1}: ${s[0]}`} aria-current={i === n} onClick={() => go(i)}>{i + 1}</button>)}</span>
      </div>
    </figure>
  );
}

/* the picture for one case: first what happens, then, once solved, the explanation */
export const CaseStage = ({ id, i, solved, words = ['What happens', 'Repaired'] }) => (
  <div className={`cstage${solved ? ' solved' : ''}`}><span>{words[solved ? 1 : 0]}</span><Stage story={`case-${id}-${i}`} n={solved ? 1 : 0} /></div>
);
