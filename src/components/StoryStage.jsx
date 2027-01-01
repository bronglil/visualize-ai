import { useEffect, useRef } from 'react';
import { FX } from '../data/facts.js';
import { createStory } from '../lib/storyEngine.js';

export default function StoryStage({ lesson, scene, began, replay, onStart }) {
  const box = useRef(null);
  const engine = useRef(null);

  useEffect(() => {
    const e = (engine.current = createStory(box.current));
    const ro = new ResizeObserver(() => e.resize());
    ro.observe(box.current);
    return () => {
      ro.disconnect();
      e.destroy();
    };
  }, []);
  useEffect(() => {
    engine.current.show(lesson.id, scene, began);
  }, [lesson, scene, began]);
  useEffect(() => {
    if (replay) engine.current.replay();
  }, [replay]);

  return (
    <>
      <div id="facts">
        {FX[lesson.id].slice(1).map((row) => {
          const [label, ...values] = row.split('|');
          const changed = scene > 0 && values[scene] !== values[scene - 1];
          return (
            <div key={`${label}${scene}`} className={changed ? 'chg' : ''}>
              {label}
              <b>{values[scene]}</b>
            </div>
          );
        })}
      </div>
      <div className="scene" ref={box} />
      {!began && scene === 0 && (
        <button id="start" className="btn" onClick={onStart}>▶ Start the story</button>
      )}
    </>
  );
}
