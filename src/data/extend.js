/* adds the lessons from more.js, advanced.js and start.js to the shared lists */
import { G, LS } from './lessons.js';
import { ST } from './stories.js';
import { FX } from './facts.js';
import { HI } from './hindi.js';
import { LK, SRC } from './links.js';
import { GROUPS, MORE } from './more.js';
import { ADVANCED, GROUPS2 } from './advanced.js';
import { GROUPS3, START } from './start.js';
import { DEEPER1 } from './deeper1.js';
import { DEEPER2 } from './deeper2.js';
import { DEEPER3 } from './deeper3.js';
import { DEEPER4 } from './deeper4.js';
import { COURSES, NAMES, ORDER } from './courses.js';
import { PRACTICE } from './practice.js';

G.push(...GROUPS, ...GROUPS2, ...GROUPS3);
for (const l of [...MORE, ...ADVANCED, ...START, ...DEEPER1, ...DEEPER2, ...DEEPER3, ...DEEPER4]) {
  if (l.p) PRACTICE[l.id] = l.p;
  LS.push(l);
  ST[l.id] = l.story;
  FX[l.id] = l.facts;
  HI[l.id] = l.steps.map(([t, , , hi]) => hi);
  LK[l.id] = l.links.map((link, i) => {
    SRC[`${l.id}-${i}`] = link;
    return `${l.id}-${i}`;
  });
}

G.splice(0, G.length, ...COURSES.map((c) => c.name)); // the chapters

/* put every lesson in its chapter and in teaching order */
for (const l of LS) l.name = NAMES[l.id] ?? l.name;
const byId = Object.fromEntries(LS.map((l) => [l.id, l]));
const listed = Object.entries(ORDER).flatMap(([g, ids]) => ids.filter((id) => byId[id]).map((id) => Object.assign(byId[id], { g: +g })));
LS.splice(0, LS.length, ...listed);
