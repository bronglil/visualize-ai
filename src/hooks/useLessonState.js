import { useCallback, useEffect, useRef, useState } from 'react';
import { calm } from '../lib/draw.js';

const isNum = (v) => typeof v === 'number';
const sameList = (a, b) =>
  Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.length > 0 && a.every(isNum) && b.every(isNum);

/* The numbers behind a hands-on picture. glide() eases them to new values, so the picture moves instead of jumping. */
export function useLessonState(lesson, step) {
  const [state, setState] = useState(lesson.init);
  const live = useRef(state);
  const goal = useRef({});
  const raf = useRef(0);

  const put = (s) => {
    live.current = s;
    setState(s);
  };
  const settle = useCallback(() => {
    cancelAnimationFrame(raf.current);
    live.current = { ...live.current, ...goal.current };
    goal.current = {};
  }, []);

  const glide = useCallback(
    (next) => {
      settle();
      const from = {};
      const now = { ...live.current };
      for (const k in next) {
        const smooth = !calm && k !== 'tr' && k !== 'pk' && ((isNum(now[k]) && isNum(next[k])) || sameList(now[k], next[k]));
        if (smooth && String(now[k]) !== String(next[k])) {
          from[k] = now[k];
          goal.current[k] = next[k];
        } else now[k] = next[k];
      }
      put(now);
      if (!Object.keys(from).length) return;
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, Math.max(0, (t - t0) / 800));
        const e = 1 - (1 - p) ** 3;
        const s = { ...live.current };
        for (const k in from)
          s[k] = isNum(from[k])
            ? from[k] + (goal.current[k] - from[k]) * e
            : from[k].map((v, i) => v + (goal.current[k][i] - v) * e);
        if (p === 1) Object.assign(s, goal.current), (goal.current = {});
        put(s);
        if (p < 1) raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
    },
    [settle],
  );

  const set = useCallback(
    (patch) => {
      settle();
      put({ ...live.current, ...patch });
    },
    [settle],
  );

  useEffect(() => {
    settle();
    put({ ...lesson.init });
  }, [lesson, settle]);

  useEffect(() => {
    if (step >= 0) glide(Object.assign({}, lesson.init, ...lesson.steps.slice(0, step + 1).map((s) => s[2])));
    return () => cancelAnimationFrame(raf.current);
  }, [lesson, step, glide]);

  return { state, glide, set, read: () => live.current };
}
