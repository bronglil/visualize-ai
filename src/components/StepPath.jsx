import { Fragment } from 'react';
import { ST } from '../data/stories.js';

const PARTS = [['Story', 0, 3], ['Try it', 3, 5], ['Check', 8, 1]];

export default function StepPath({ lesson, n, answered, onGo }) {
  const title = (i) => (i < 3 ? ST[lesson.id].sc[i][0] : i < 8 ? lesson.steps[i - 3][0] : 'Quick check');
  return (
    <div className="path">
      {PARTS.map(([name, from, count]) => (
        <div key={name} className={n >= from && n < from + count ? 'on' : ''}>
          <span>{name}</span>
          <p>
            {Array.from({ length: count }, (_, j) => {
              const i = from + j;
              return (
                <Fragment key={i}>
                  {j > 0 && <i />}
                  <button
                    data-n={i === 8 ? '?' : j + 1}
                    className={i < n || (i === 8 && answered) ? 'was' : ''}
                    aria-current={i === n ? 'step' : undefined}
                    aria-label={`${name} ${j + 1}: ${title(i)}`}
                    title={title(i)}
                    onClick={() => onGo(i)}
                  >
                    <em>{title(i)}</em>
                  </button>
                </Fragment>
              );
            })}
          </p>
        </div>
      ))}
    </div>
  );
}
