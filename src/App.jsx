import { useCallback, useEffect, useRef, useState } from 'react';
import { G, LS } from './data/lessons.js';
import { ST } from './data/stories.js';
import { FX } from './data/facts.js';
import { HI } from './data/hindi.js';
import { LK, SRC } from './data/links.js';
import { loadPack, setRate, speak, stop } from './lib/narrator.js';
import { read, write } from './lib/store.js';
import { COURSES, trackOf } from './data/courses.js';
import { useLessonState } from './hooks/useLessonState.js';
import Sidebar from './components/Sidebar.jsx';
import StoryStage from './components/StoryStage.jsx';
import TryStage from './components/TryStage.jsx';
import Controls from './components/Controls.jsx';
import Quiz, { questionsFor } from './components/Quiz.jsx';
import { PRACTICE } from './data/practice.js';
import { DETAIL } from './data/detail.js';
import { DEEP } from './data/deep/index.js';
import LevelSwitch from './components/LevelSwitch.jsx';
import { WORDS, markWords } from './data/words.js';
import StepPath from './components/StepPath.jsx';
import TopBar from './components/TopBar.jsx';
import VoiceSwitch from './components/VoiceSwitch.jsx';

/* A lesson is nine stops: 0-2 story scenes, 3-7 hands-on steps, 8 the quick check. */
const QUIZ = 8;
const SPEEDS = { 1: 1.25, 1.25: 0.8, 0.8: 1 };
const fromHash = () => LS.find((l) => l.id === location.hash.slice(1));

export default function App() {
  const [lesson, setLesson] = useState(() => fromHash() || LS.find((l) => l.id === 'what-is-ai'));
  const [n, setN] = useState(0);
  const [began, setBegan] = useState(false);
  const [cue, setCue] = useState(null); // what to narrate next: {auto} goes on by itself, null is silence
  const [voice, setVoice] = useState(() => read('see-ai-voice', 'hi'));
  const [rate, setSpeed] = useState(1);
  const [answered, setAnswered] = useState(false);
  const [missed, setMissed] = useState(false);
  const [qi, setQi] = useState(0); // which of the three questions
  const [word, setWord] = useState(null); // the word whose meaning is open
  const [done, setDone] = useState(() => read('see-ai-done', []).filter((id) => LS.some((l) => l.id === id)));
  const [replay, setReplay] = useState(0);
  const [note, setNote] = useState('');
  const [tab, setTab] = useState('detail'); // lower card: detail or plan
  const [menu, setMenu] = useState(false);
  const rateRef = useRef(rate);
  rateRef.current = rate;

  const isStory = n < 3;
  const isQuiz = n === QUIZ;
  const questions = questionsFor(lesson);
  const lastQuestion = qi === questions.length - 1;
  const finished = answered && lastQuestion;
  const playing = !!cue?.auto;
  const lab = useLessonState(lesson, isStory || isQuiz ? -1 : n - 3);

  const go = useCallback((i, auto) => {
    const to = Math.min(QUIZ, Math.max(0, i));
    setBegan(true);
    setWord(null);
    setN(to);
    setCue(to === QUIZ ? null : { auto: !!auto });
  }, []);
  const pause = () => setCue(null);

  /* open the lesson named in the address */
  useEffect(() => {
    const onHash = () => {
      const l = fromHash();
      setMenu(false);
      if (!l || l === lesson) return;
      setLesson(l);
      setN(0);
      setBegan(false);
      setCue(null);
      setAnswered(false);
      setMissed(false);
      setQi(0);
      setWord(null);
      setNote('');
      window.scrollTo(0, 0);
    };
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, [lesson]);

  useEffect(() => {
    write('see-ai-last', lesson.id);
  }, [lesson]);
  useEffect(() => {
    if (voice !== 'off') loadPack(voice, lesson.id).catch(() => {});
  }, [voice, lesson]);

  /* narrate, then move on if the lesson is playing */
  useEffect(() => {
    stop();
    if (!cue || isQuiz) return;
    let live = true;
    let timer = 0;
    const [title, english] = isStory ? ST[lesson.id].sc[n] : lesson.steps[n - 3];
    const next = (wait) => {
      if (live && cue.auto) timer = setTimeout(() => go(n + 1, true), wait / rateRef.current);
    };
    const silent = 2500 + english.length * 60;
    if (voice === 'off') next(silent);
    else
      speak({
        lang: voice,
        id: lesson.id,
        clip: isStory ? `s${n}` : `t${n - 3}`,
        text: voice === 'hi' ? (isStory ? ST[lesson.id].sc[n][2] : HI[lesson.id][n - 3]) : `${title}. ${english}`,
        rate: rateRef.current,
      }).then((how) => {
        if (!live || how === 'stopped') return;
        setNote(how === 'blocked' ? 'Press Play to hear the voice.' : how === 'missing' ? 'The voice could not load. The lesson still plays without sound.' : '');
        next(how === 'done' ? 900 : silent);
      });
    return () => {
      live = false;
      clearTimeout(timer);
      stop();
    };
  }, [cue, voice]);

  useEffect(() => {
    setRate(rate);
  }, [rate]);
  useEffect(() => {
    document.body.classList.toggle('menu', menu);
  }, [menu]);

  /* keyboard: arrows step, space plays or pauses */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenu(false);
      if (/INPUT|SELECT/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight' && !isQuiz) go(n + 1, playing);
      if (e.key === 'ArrowLeft') go(n - 1, playing);
      if (e.key === ' ' && !/BUTTON|SUMMARY|A/.test(e.target.tagName)) {
        e.preventDefault();
        playing ? pause() : go(isQuiz ? 0 : n, true);
      }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [n, playing, isQuiz, go]);

  const siblings = LS.filter((l) => l.g === lesson.g);
  const nextLesson = siblings[siblings.indexOf(lesson) + 1]; // stay inside this course
  const [title, text] = isQuiz
    ? answered
      ? ['Yes, that’s right!', questions[qi].why]
      : ['What did you learn?', missed ? 'Not quite. Go back to the pictures if you like, then try once more.' : 'Pick the answer you think is best. You can try again if you miss.']
    : isStory
      ? ST[lesson.id].sc[n]
      : lesson.steps[n - 3];
  /* say the current step at once in the new voice, so the change can be heard */
  const pickVoice = (v) => {
    setVoice(v);
    write('see-ai-voice', v);
    setNote('');
    if (isQuiz) return;
    if (v === 'off' && !playing) setCue(null);
    else {
      setBegan(true);
      setCue({ auto: playing });
    }
  };
  const tag = isStory ? FX[lesson.id][0].split(' ')[n] : isQuiz ? 'Check' : 'Try it';
  const first = LS.find((l) => l.id === PRACTICE[lesson.id][0]);
  const seen = new Set();
  const nextLabel = isQuiz ? answered && !lastQuestion ? 'Next question' : (nextLesson ? `Next lesson: ${nextLesson.name}` : 'Finish this chapter') : n === 2 ? 'Next: try it yourself' : n === 7 ? 'Next: quick check' : 'Next';

  return (
    <div className="shell">
      <TopBar>
        <button className="btn" id="menu" onClick={() => setMenu(!menu)}>☰ Course</button>
        <VoiceSwitch voice={voice} onChange={pickVoice} />
      </TopBar>
      <div className="app">
      <Sidebar lesson={lesson} done={done} onPick={() => setMenu(false)} />
      {menu && <div className="shade" onClick={() => setMenu(false)} />}

      <main id="main">
        <div className="head">
          <div>
            <div className="crumb"><a href="#home">All courses</a> / <a href={`#${trackOf(lesson.g).slug}`}>{trackOf(lesson.g).title}</a> / <a href={`#${COURSES[lesson.g].slug}`}>{G[lesson.g]}</a> / Lesson {siblings.indexOf(lesson) + 1} of {siblings.length}</div>
            <h2>{lesson.name}</h2>
            <p id="hook">{lesson.hook}{first && <span className="before"> New to this? First do <a href={`#${first.id}`}>{first.name}</a>.</span>}</p>
          </div>
          <div className="tools">
            {DEEP[lesson.id] && <LevelSwitch id={lesson.id} />}
            <button className="btn" id="auto" aria-pressed={playing} onClick={() => (playing ? pause() : go(isQuiz ? 0 : n, true))}>{playing ? 'Pause' : 'Play'}</button>
            <button className="btn" id="again" onClick={() => { setReplay(replay + 1); go(isQuiz ? 0 : n, playing); }}>Replay</button>
            <button className="btn" id="speed" onClick={() => setSpeed(SPEEDS[rate])}>Speed {rate}×</button>
          </div>
        </div>

        <div id="stage">
          {isStory && <StoryStage lesson={lesson} scene={n} began={began} replay={replay} onStart={() => go(0, true)} />}
          {!isStory && !isQuiz && <TryStage lesson={lesson} state={lab.state} />}
          {isQuiz && (
            <Quiz
              key={`${lesson.id}${qi}`}
              question={questions[qi]}
              index={qi}
              total={questions.length}
              answered={answered}
              onWrong={() => setMissed(true)}
              onRight={() => {
                setAnswered(true);
                if (!lastQuestion) return;
                const d = done.includes(lesson.id) ? done : [...done, lesson.id];
                setDone(d);
                write('see-ai-done', d);
              }}
            />
          )}
        </div>
        <StepPath lesson={lesson} n={n} answered={finished} onGo={(i) => go(i, playing)} />
      </main>

      <aside id="panel">
        <div className="explain">
        <div className="kickrow">
          <span>{isStory ? `Story ${n + 1} / 3` : isQuiz ? 'Quick check' : `Try it ${n - 2} / 5`}</span>
          <span id="kick" className={`tag-${tag.toLowerCase().replace(" ", "-")}`}>{tag}</span>
        </div>
        <h3 id="st">{title}</h3>
        <p id="text" aria-live="polite">
          {text.match(/[^.!?]+[.!?]+[”’]?\s*|[^.!?]+$/g).map((s, i) => (
            <span key={`${lesson.id}${n}${i}${answered}`} style={{ animationDelay: `${i * 0.16}s` }}>
              {markWords(s, lesson.id, seen).map((m, k) =>
                typeof m === 'string' ? m : <button key={k} className="word" aria-expanded={word === m.key} onClick={() => setWord(word === m.key ? null : m.key)}>{m.word}</button>
              )}
            </span>
          ))}
        </p>
        {word && <p className="meaning" role="status" key={word} ref={(el) => { el?.scrollIntoView({ block: 'nearest' }); }}><b>{word}</b> {WORDS[word]}</p>}
        {!isStory && !isQuiz && (
          <Controls
            lesson={lesson}
            state={lab.state}
            onSet={(patch) => { pause(); lab.set(patch); }}
            onGlide={(f) => { pause(); lab.set({}); lab.glide(f(lab.read())); }}
          />
        )}
        {note && <p id="note" role="status">{note}</p>}
        <div id="nav">
          <button className="btn" id="back" disabled={!n} onClick={() => go(n - 1, playing)}>Back</button>
          <button className="btn go" id="next" onClick={() => (isQuiz && answered && !lastQuestion ? (setQi(qi + 1), setAnswered(false), setMissed(false)) : isQuiz ? (location.hash = nextLesson ? nextLesson.id : COURSES[lesson.g].slug) : go(n + 1, playing))}>{nextLabel}</button>
        </div>
        </div>
        <div className="learn">
          <div className="tabs" role="group" aria-label="More about this lesson">
            <button aria-pressed={tab === 'detail'} onClick={() => setTab('detail')}>In more detail</button>
            <button aria-pressed={tab === 'plan'} onClick={() => setTab('plan')}>You’ll learn</button>
          </div>
          {tab === 'detail' ? (
            <div className="detail" key={lesson.id}>
              <b>A worked example</b>
              <p>{DETAIL[lesson.id][0]}</p>
              <b>Easy to mix up</b>
              <p>{DETAIL[lesson.id][1]}</p>
            </div>
          ) : (
          <ul>
            {lesson.steps.map(([t], i) => (
              <li key={t} className={n > i + 3 || finished ? 'got' : n === i + 3 ? 'now' : ''}>{t}</li>
            ))}
          </ul>
          )}
          <div className="real">
            <b>In real life</b>
            <p>{PRACTICE[lesson.id][1]}</p>
          </div>
          <div id="more">
            <b>Go deeper</b>
            {LK[lesson.id].map((k) => (
              <a key={k} href={SRC[k][1]} target="_blank" rel="noopener">{SRC[k][0]}</a>
            ))}
          </div>
          <span className="by small-only">Powered by Sajid</span>
        </div>
      </aside>
      </div>
    </div>
  );
}
