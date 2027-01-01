/* small building blocks shared by the hands-on pictures */
export const chip = (t, k = '', s = '') => `<span class="chip ${k}">${t}${s !== '' ? `<small>${s}</small>` : ''}</span>`;
export const doc = (a, b, k = '') => `<div class="doc ${k}"><span>${a}</span>${b !== undefined ? `<b>${b}</b>` : ''}</div>`;
export const say = (t, k = '') => `<p class="say ${k}">${t}</p>`;
export const mut = (t) => `<p class="mut">${t}</p>`;
export const V = (...x) => `<div class="v">${x.join('')}</div>`;
export const L = (s) => Math.floor(s.lv + 0.05);
export const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/* a list that lights up one line at a time: rows of [left, right], n = how many are done */
export const walk = (rows, n) => rows.map(([a, b, k], i) => doc(a, i < n ? b : '', i === n - 1 ? k || 'on' : i < n ? k || 'good' : 'off')).join('');
export const HF = (t, u) => [`Hugging Face: ${t}`, `https://huggingface.co/${u}`];
export const AN = (t, u) => [`Anthropic: ${t}`, `https://www.anthropic.com/${u}`];
export const who = (k) => ({ A: ['person', 'a', 'Asha', 'coral'], R: ['person', 'a', 'Riya', 'coral'], K: ['person', 'a', 'Kabir', 'blue'] })[k];
