import { Children } from 'react';
import { Check, Program, Table } from '../components/DeepParts.jsx';
import { FILM } from '../data/deep/films.js';
import { PARTS } from '../data/deep/parts.js';
import { explain } from './scene.js';

/* turns a lesson into one row of steps: story, then for each part the idea, the example, the sums line by line, your turn.
   kind: what the step is. part: -1 story, 0… the parts, then the end. */
const words = (e) => (typeof e === 'string' ? e : Array.isArray(e) ? e.map(words).join('') : e?.props ? words(e.props.children) : e ?? '').toString();
const kids = (e) => Children.toArray(e.props.children).filter((c) => c.props);
const live = (e) => e.type === 'figure' || (typeof e.type === 'function' && e.type !== Table && e.type !== Program && e.type !== Check);
const sentences = (t) => t.replace(/^By hand:\s*/, '').split(/(?<=[.:;?])\s+(?=[A-Z0-9“−√])/);

export function lessonSteps(id, d) {
  const S = FILM[id].sc.map(([title, text], n) => ({ kind: 'The story', part: -1, title, text, story: `film-${id}`, n, facts: FILM[id].facts.map(([k, ...v]) => [k, v[n], n > 0 && v[n] !== v[n - 1]]), clip: [`film-${id}`, `s${n}`] }));
  d.sections.forEach(([title, body], part) => {
    const all = kids(body), p = PARTS[id][part], base = { part, title }, told = p && explain(p[3], p[4]), story = p && { story: `part-${id}-${part}`, n: told.length };
    const rest = [], turns = [], sums = [], checks = [];
    all.forEach((e, i) => {
      const next = all[i + 1];
      if (live(e)) turns.push({ ...base, kind: 'Your turn', node: e, intro: all[i - 1]?.type === 'p' && !words(all[i - 1]).startsWith('By hand') ? all[i - 1] : null });
      else if (e.type === Check) checks.push(e);
      else {
        if (!(e.type === 'p' && next && live(next))) rest.push(e);
        if (e.props.className === 'calc') sums.push([all[i - 1]?.type === 'p' ? words(all[i - 1]) : '', kids(e).map((c) => c.props.children)]);
        else if (e.type === 'p' && /^By hand/.test(words(e))) sums.push(['', sentences(words(e)).map((t) => t[0].toUpperCase() + t.slice(1))]);
      }
    });
    if (p) {
      S.push({ ...base, kind: 'The idea', text: p[1], story: story.story, n: 0, clip: [`part-${id}`, `${part}a`] });
      told.forEach(([text], k) => S.push({ ...base, ...story, n: k + 1, kind: 'An example', text, before: told.slice(0, k).map((t) => t[0]).join(' '), bridge: k === 0, clip: [`part-${id}`, `${part}b${k}`] }));
    }
    for (const [intro, lines] of sums) lines.forEach((_, k) => S.push({ ...base, ...story, kind: 'The example, step by step', text: intro.length < 230 ? intro : '', lines, shown: k + 1 }));
    S.push(...turns);
    if (checks.length) S.push({ ...base, kind: 'Check yourself', node: checks });
    const last = S.at(-1);
    last.rest = rest; last.code = rest.some((e) => e.type === Program);
  });
  const end = d.sections.length;
  d.takeaways.forEach((_, k) => S.push({ part: end, title: 'The five things to keep', kind: 'Keep this', lines: d.takeaways, shown: k + 1 }));
  [0, 1, 2].forEach((q) => S.push({ part: end, title: 'Quick check', kind: 'Quick check', quiz: q }));
  return S;
}
