import { useState } from 'react';
import { OB } from '../lib/iso.js';
import { PRACTICE } from '../data/practice.js';

const seed = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

/* three questions for each lesson: {ask, options, right, why}. Options get a fixed mixed order. */
export function questionsFor(lesson) {
  const [ask, options, right, why] = lesson.q;
  const all = [[ask, options[right], ...options.filter((_, i) => i !== right), why], ...PRACTICE[lesson.id].slice(2)];
  return all.map(([q, good, a, b, because], i) => {
    const rest = [a, b];
    rest.splice(seed(lesson.id + i) % 3, 0, good);
    return { ask: q, options: rest, right: good, why: because };
  });
}

export default function Quiz({ question, index, total, answered, onRight, onWrong }) {
  const [missed, setMissed] = useState([]);
  return (
    <div id="quiz">
      <p className="qcount">Question {index + 1} of {total}</p>
      <div className="qh">
        <svg viewBox="-28 -90 56 98" aria-hidden="true" dangerouslySetInnerHTML={{ __html: OB.bot(answered ? '#2aa79b' : '#ff6b4a') }} />
        <h3>{question.ask}</h3>
      </div>
      <div id="opts">
        {question.options.map((o) => (
          <button
            key={o}
            className={`btn ${answered && o === question.right ? 'yes' : ''} ${missed.includes(o) ? 'nope' : ''}`}
            onClick={() => {
              if (answered) return;
              if (o === question.right) onRight();
              else {
                setMissed([...missed, o]);
                onWrong();
              }
            }}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}
