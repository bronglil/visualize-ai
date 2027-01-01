/* Four more courses, kept whole in one file: each lesson carries its story, status cards, links and Hindi narration.
   steps: [title, English, state, Hindi]   story scenes: [title, English, Hindi, picture] */
import { esc, R, cl, INK, PINK, BLUE, YEL, LINE, rc, ci, ln, cv, tx, svg, bar } from '../lib/draw.js';

/* ---- small sums used by the pictures ---- */
const fit = (P, d) => {
  const n = d + 1;
  const A = Array.from({ length: n }, (_, i) => Array.from({ length: n + 1 }, (_, j) => P.reduce((s, [x, y]) => s + (j < n ? x ** (i + j) : y * x ** i), 0)));
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
    [A[i], A[p]] = [A[p], A[i]];
    for (let r = 0; r < n; r++) if (r !== i) { const f = A[r][i] / A[i][i]; for (let c = i; c <= n; c++) A[r][c] -= f * A[i][c]; }
  }
  const w = A.map((r, i) => r[n] / r[i]);
  return (x) => w.reduce((s, v, i) => s + v * x ** i, 0);
};
const seen = [[-1, .12], [-.75, .5], [-.5, .42], [-.25, .8], [0, .62], [.25, .86], [.5, .55], [.75, .6], [1, .22]];
const fresh = [[-.88, .28], [-.62, .52], [-.38, .68], [-.12, .77], [.12, .75], [.38, .74], [.62, .56], [.88, .33]];
const off = (f, P) => P.reduce((s, [x, y]) => s + Math.abs(f(x) - y), 0) / P.length * 100;
const shelf = [3, 8, 12, 17, 21, 26, 30, 35, 41, 48, 52, 59, 63, 70, 88];
const hunt = (t, k) => { let lo = 0, hi = 14, tried = [], hit = -1; while (lo <= hi && tried.length < k) { const m = (lo + hi) >> 1; tried.push(m); if (shelf[m] === t) { hit = m; break; } shelf[m] < t ? (lo = m + 1) : (hi = m - 1); } return { lo, hi, tried, hit }; };
const bubble = (k) => { const a = [5, 2, 6, 1, 4, 3]; let n = 0, last = [-1, -1], swaps = 0; for (let e = 5; e > 0; e--) for (let i = 0; i < e; i++) { if (n >= k) return { a, last, swaps, sorted: 5 - e }; last = [i, i + 1]; if (a[i] > a[i + 1]) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; swaps++; } n++; } return { a, last: [-1, -1], swaps, sorted: 6 }; };
const locker = (w) => [...w.toLowerCase()].reduce((s, c) => s + c.charCodeAt(0), 0) % 5;
const print = (t) => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0; h ^= h >>> 15; return (Math.imul(h, 2246822519) >>> 0).toString(16).padStart(8, '0'); };
const shift = (t, k) => t.replace(/[a-z]/gi, (c) => { const b = c < 'a' ? 65 : 97; return String.fromCharCode((c.charCodeAt(0) - b + k + 26) % 26 + b); });
const waiting = (t, w) => Math.max(0, Math.min(t, 4) * 5 - t * 2 * w);
const chip = (t, k = '', s = '') => `<span class="chip ${k}">${t}${s !== '' ? `<small>${s}</small>` : ''}</span>`;

export const GROUPS = ['Training AI models', 'Algorithms made visible', 'System design', 'Staying secure'];

export const MORE = [
/* ================= Training AI models ================= */
{ id: 'decision-tree', g: 6, name: 'Decision tree', hook: 'A model that asks simple yes or no questions.',
  init: { s: 'Round', c: 'Red', lv: 0 },
  steps: [
    ['Name the fruit', 'You have a mystery fruit. You may only ask yes or no questions. What would you ask first?', {}, 'एक अनजान फल है। तुम सिर्फ़ हाँ या ना वाले सवाल पूछ सकते हो। सबसे पहले क्या पूछोगे?'],
    ['Ask the best question first', 'A good first question splits the fruits into clear groups. “Is it long?” picks out bananas straight away.', { lv: 1 }, 'अच्छा पहला सवाल फलों को साफ़ समूहों में बाँट देता है। “क्या यह लंबा है?” केले को तुरंत अलग कर देता है।'],
    ['Then ask another', 'If it is not long, ask about the colour. Each question makes the choice smaller.', { lv: 2 }, 'लंबा नहीं है तो रंग पूछो। हर सवाल के साथ विकल्प कम होते जाते हैं।'],
    ['Reach a leaf', 'The end of a branch is called a leaf. It holds the answer. The computer finds good questions by looking at many examples.', { lv: 3 }, 'शाखा के आख़िरी सिरे को पत्ता कहते हैं। जवाब वहीं होता है। कंप्यूटर बहुत सारे उदाहरण देखकर अच्छे सवाल ढूँढता है।'],
    ['Try your own fruit', 'Change the shape and colour and follow the path. You can always see why it decided, which is a big plus of trees.', { s: 'Long' }, 'आकार और रंग बदलो और रास्ते को देखो। यह हमेशा दिखता है कि फ़ैसला क्यों हुआ, यही इसकी बड़ी ख़ूबी है।'],
  ],
  ctl: [{ k: 's', l: 'Shape', o: ['Long', 'Round'], set: { lv: 3 } }, { k: 'c', l: 'Colour', o: ['Red', 'Yellow'], set: { lv: 3 } }],
  view(s, w) {
    const m = w / 2, P = { q1: [m * .82, 48], ban: [w * .16, 168], q2: [w * .64, 168], app: [w * .46, 290], lem: [w * .84, 290] }, L = Math.floor(s.lv + .05), long = s.s === 'Long';
    const path = long ? ['q1', 'ban'] : ['q1', 'q2', s.c === 'Red' ? 'app' : 'lem'], on = (k) => path.indexOf(k) >= 0 && path.indexOf(k) <= L - 1;
    const edge = (a, b, t) => ln(P[a][0], P[a][1] + 18, P[b][0], P[b][1] - 20, on(b) ? '#ff6b4a' : LINE, on(b) ? 6 : 3) + tx((P[a][0] + P[b][0]) / 2 + (P[b][0] < P[a][0] ? -20 : 20), (P[a][1] + P[b][1]) / 2, t);
    const box = (k, t, leaf) => { const W = Math.min(w * .3, 128); return `<rect x="${P[k][0] - W / 2}" y="${P[k][1] - 20}" width="${W}" height="40" rx="${leaf ? 20 : 10}" fill="${on(k) ? YEL : '#fff'}" stroke="${INK}" stroke-width="2"/>` + tx(P[k][0], P[k][1] + 5, t); };
    return svg(w, edge('q1', 'ban', 'yes') + edge('q1', 'q2', 'no') + edge('q2', 'app', 'yes') + edge('q2', 'lem', 'no') + box('q1', 'Is it long?') + box('ban', 'Banana', 1) + box('q2', 'Is it red?') + box('app', 'Apple', 1) + box('lem', 'Lemon', 1));
  },
  q: ['What is a leaf in a decision tree?', ['The first question', 'The end of a path, with the answer', 'A wrong answer'], 1, 'You follow the answers down until no questions are left. That end point is the leaf.'],
  facts: ['Setup Step Result', 'Questions asked|0|1|2', 'Could still be|3 fruits|2 fruits|1 fruit'],
  links: [['scikit-learn: decision trees', 'https://scikit-learn.org/stable/modules/tree.html']],
  story: { cast: { p: ['person', 'a', 'Asha', 'coral'], x: ['box', 'c', 'Mystery fruit'], b: ['bot', 'f', 'Question bot'], t: ['tree', 'd', 'Fruit tree'] }, sc: [
    ['What is in the box?', 'Asha hides a fruit in a box. Bot has to find out what it is, but it can only ask yes or no questions.', 'आशा डिब्बे में एक फल छिपाती है। बॉट को पता लगाना है कि वह क्या है, पर वह सिर्फ़ हाँ या ना वाले सवाल पूछ सकता है।', { on: 'pxb', say: { p: 'Guess what it is!' } }],
    ['A clever first question', 'Bot does not ask “is it a lemon?” It asks something that splits all the fruits in two.', 'बॉट यह नहीं पूछता कि “क्या यह नींबू है?” वह ऐसा सवाल पूछता है जो सारे फलों को दो हिस्सों में बाँट दे।', { on: 'pxbt', go: [['b', 'x', 'long?']], say: { b: 'Is it long?', p: 'No' } }],
    ['Two questions are enough', 'One more question and Bot knows. A decision tree is just this game, learned from examples.', 'एक और सवाल और बॉट जान जाता है। डिसीज़न ट्री यही खेल है, जो उदाहरणों से सीखा जाता है।', { on: 'pxbt', go: [['b', 'x', 'red?']], say: { b: 'It is an apple!' }, hi: 'x' }] ] } },

{ id: 'overfitting', g: 6, name: 'Overfitting', hook: 'When a model memorises instead of learning.',
  init: { d: 1, t: 0 },
  steps: [
    ['Some noisy dots', 'These dots are what the model gets to study. They follow a gentle hill, with some random wobble.', { d: 1 }, 'ये बिंदु मॉडल को पढ़ने के लिए मिले हैं। ये एक हल्की पहाड़ी जैसे हैं, पर थोड़े ऊपर-नीचे भी हैं।'],
    ['Too simple', 'A straight line cannot bend, so it misses the hill completely. This is called underfitting.', { d: 1, t: 1 }, 'सीधी रेखा मुड़ नहीं सकती, इसलिए वह पहाड़ी को पकड़ ही नहीं पाती। इसे अंडरफ़िटिंग कहते हैं।'],
    ['Just right', 'A gentle curve follows the hill and ignores the wobble. It also does well on new pink dots it has never seen.', { d: 2, t: 1 }, 'हल्का मोड़ पहाड़ी के साथ चलता है और छोटे उतार-चढ़ाव को छोड़ देता है। नए गुलाबी बिंदुओं पर भी वह अच्छा करता है।'],
    ['Too clever', 'This wild curve touches every study dot. Perfect score! But on new dots it is terrible. That is overfitting.', { d: 8, t: 1 }, 'यह टेढ़ी-मेढ़ी रेखा पढ़े हुए हर बिंदु को छूती है। पूरे नंबर! पर नए बिंदुओं पर वह बहुत ख़राब है। यही ओवरफ़िटिंग है।'],
    ['Find the sweet spot', 'Slide the bendiness. Watch the two bars: the study error keeps falling, but the new-dot error falls and then climbs.', { d: 3, t: 1 }, 'मोड़ को बदलकर देखो। दोनों पट्टियों पर ध्यान दो: पढ़े हुए की ग़लती घटती जाती है, पर नए बिंदुओं की ग़लती घटकर फिर बढ़ने लगती है।'],
  ],
  ctl: [{ k: 'd', l: 'How bendy the curve can be', a: 1, b: 8, s: 1 }],
  view(s, w) {
    const f = fit(seen, cl(R(s.d), 1, 8)), X = (v) => 16 + (v + 1.05) / 2.1 * (w - 32), Y = (v) => 210 - cl(v, -.12, 1.12) * 180, a = off(f, seen), b = off(f, fresh);
    return `<div class="v">${svg(w, ln(10, 226, w - 10, 226, INK, 3) + cv((t) => [X(-1 + 2 * t), Y(f(-1 + 2 * t))], 160, BLUE, 5) + seen.map((p) => ci(X(p[0]), Y(p[1]), 8, INK)).join('') + (s.t > .5 ? fresh.map((p) => ci(X(p[0]), Y(p[1]), 8, PINK)).join('') : ''), 232)}${bar('Study', a / 25, '', a.toFixed(0))}${s.t > .5 ? bar('New', b / 25, 'hit', b.toFixed(0)) : ''}<p class="mut">Average miss. Black dots were studied, pink dots are new. Shorter bars are better.</p></div>`;
  },
  q: ['A model scores 100% on its study data and badly on new data. What happened?', ['It is overfitting', 'It is too simple', 'It needs a faster computer'], 0, 'It memorised the examples, wobbles included, instead of learning the general pattern.'],
  facts: ['Setup Problem Idea', 'Practice test|100%|100%|90%', 'Real exam|not yet|40%|88%'],
  links: [['scikit-learn: underfitting and overfitting', 'https://scikit-learn.org/stable/auto_examples/model_selection/plot_underfitting_overfitting.html'], ['Google Machine Learning Crash Course', 'https://developers.google.com/machine-learning/crash-course']],
  story: { cast: { k: ['person', 'a', 'Kabir', 'blue'], b: ['books', 'c', 'Old exam papers'], e: ['doc', 'f', 'Real exam'], t: ['person', 'h', 'Teacher', 'coral'] }, sc: [
    ['Kabir memorises', 'Kabir learns every answer in last year’s papers by heart. In practice he gets full marks.', 'कबीर पिछले साल के पेपरों के सारे जवाब रट लेता है। अभ्यास में उसे पूरे नंबर मिलते हैं।', { on: 'kb', go: [['b', 'k', 'answers']], say: { k: 'I know them all!' } }],
    ['The real exam is different', 'The new exam has new questions. He remembers answers, but he never understood the ideas.', 'नई परीक्षा में नए सवाल हैं। उसे जवाब याद हैं, पर वह बात समझा ही नहीं था।', { on: 'kbet', go: [['e', 'k', 'new Q']], say: { k: 'I never saw this one…' }, hi: 'e' }],
    ['Understand, do not memorise', 'So the teacher tests him on questions he has not seen. We test models in the same way, with data kept aside.', 'इसलिए टीचर उससे ऐसे सवाल पूछती हैं जो उसने नहीं देखे। मॉडल को भी हम ऐसे ही जाँचते हैं, अलग रखे हुए डेटा से।', { on: 'kbet', go: [['t', 'k', 'new Q'], ['k', 'e', '88%']], say: { t: 'Show me you understand' } }] ] } },

{ id: 'how-llms-are-trained', g: 6, name: 'How an LLM is trained', hook: 'From reading the internet to being helpful.',
  init: { m: '1. Read a lot', lv: 0 },
  steps: [
    ['An empty brain', 'A new model is full of random numbers. Ask it anything and you get nonsense.', {}, 'नया मॉडल बस इधर-उधर के नंबरों से भरा होता है। कुछ भी पूछो, बेमतलब जवाब मिलता है।'],
    ['Step 1: read a lot', 'It reads a huge amount of text and practises guessing the next word. It learns language and facts, but not how to help you.', { lv: 1 }, 'वह ढेर सारा टेक्स्ट पढ़ता है और अगला शब्द पहचानने का अभ्यास करता है। वह भाषा और बातें सीखता है, पर मदद करना नहीं।'],
    ['Step 2: learn to answer', 'People show it good examples: a question and a helpful answer. Now it replies instead of just continuing your text.', { m: '2. Learn to answer' }, 'लोग उसे अच्छे उदाहरण दिखाते हैं: सवाल और मददगार जवाब। अब वह तुम्हारे टेक्स्ट को आगे बढ़ाने की जगह जवाब देता है।'],
    ['Step 3: learn what people prefer', 'People compare two answers and pick the better one. The model is adjusted to give more answers like that.', { m: '3. Learn preferences' }, 'लोग दो जवाबों की तुलना करके बेहतर चुनते हैं। मॉडल को ऐसे बदला जाता है कि वह वैसे ही जवाब ज़्यादा दे।'],
    ['Compare all three', 'Same question, three stages. Step 1 costs by far the most computer time. Different companies vary the later steps.', { m: '1. Read a lot' }, 'एक ही सवाल, तीन पड़ाव। सबसे ज़्यादा कंप्यूटर समय पहले पड़ाव में लगता है। बाद के क़दम हर कंपनी में थोड़े अलग होते हैं।'],
  ],
  ctl: [{ k: 'm', l: 'Training stage', o: ['1. Read a lot', '2. Learn to answer', '3. Learn preferences'], set: { lv: 1 } }],
  view(s) {
    const i = s.lv < .5 ? 0 : +s.m[0], A = ['zq fork the the 9 of blue?', 'How do I fry an egg? How do I bake a potato? Ten kitchen questions people ask…', 'Boil water, add the egg, wait 8 minutes.', 'Put the egg in boiling water. 6 minutes gives a soft yolk, 10 a hard one. Cool it in cold water so it peels easily.'], N = ['Not trained yet', 'It continues the text', 'It answers', 'It answers helpfully'];
    return `<div class="v"><div class="words">${['Read', 'Answer', 'Prefer'].map((t, j) => chip(`${j + 1}. ${t}`, j + 1 === i ? 'y' : j + 1 < i ? 'ok' : '')).join('')}</div><p class="say me">How do I boil an egg?</p><p class="say ${i > 2 ? 'ok' : i < 1 ? 'no' : ''}">${A[i]}</p><p class="mut">${N[i]}</p></div>`;
  },
  q: ['What does a model practise in the first step?', ['Being polite', 'Guessing the next word', 'Drawing pictures'], 1, 'By guessing the next word billions of times, it picks up grammar, facts and patterns.'],
  facts: ['Setup Step Result', 'Knows language|no|yes|yes', 'Helpful|no|not yet|yes'],
  links: [['Hugging Face: how RLHF works', 'https://huggingface.co/blog/rlhf'], ['OpenAI: aligning models to follow instructions', 'https://openai.com/index/instruction-following/']],
  story: { cast: { m: ['model', 'c', 'New model'], b: ['books', 'a', 'A huge library'], t: ['person', 'f', 'Teacher', 'coral'], k: ['person', 'd', 'Kabir', 'blue'] }, sc: [
    ['It reads and reads', 'A new model is sent to a giant library. It reads for months, always guessing the next word.', 'एक नए मॉडल को बहुत बड़ी लाइब्रेरी में भेजा जाता है। वह महीनों पढ़ता है और हर बार अगला शब्द पहचानने की कोशिश करता है।', { on: 'bm', go: [['b', 'm', 'text']], say: { m: 'The next word is…' } }],
    ['Clever, but not helpful', 'It knows a lot, but it was never taught to answer. So teachers show it good questions and answers.', 'वह बहुत कुछ जानता है, पर उसे जवाब देना किसी ने नहीं सिखाया। इसलिए शिक्षक उसे अच्छे सवाल-जवाब दिखाते हैं।', { on: 'bmt', go: [['t', 'm', 'Q + A']], say: { t: 'Answer like this' } }],
    ['Which answer is better?', 'People compare its answers and choose the best. Slowly it becomes the helpful assistant you chat with.', 'लोग उसके जवाबों की तुलना करके सबसे अच्छा चुनते हैं। धीरे-धीरे वह वही मददगार सहायक बन जाता है जिससे तुम बात करते हो।', { on: 'bmtk', go: [['m', 'k', 'A or B'], ['k', 'm', 'B!']], say: { k: 'B is better' }, hi: 'm' }] ] } },

/* ================= Algorithms made visible ================= */
{ id: 'binary-search', g: 7, name: 'Binary search', hook: 'Find anything fast by cutting the search in half.',
  init: { t: 59, k: 0 },
  steps: [
    ['Fifteen books in order', 'The books are sorted by number. You want number 59. You could check them one by one from the left.', {}, 'किताबें नंबर के क्रम में रखी हैं। तुम्हें 59 नंबर चाहिए। तुम बाईं ओर से एक-एक करके देख सकते हो।'],
    ['Start in the middle', 'Instead, look at the middle book: 35. We want 59, which is bigger. So the whole left half can be ignored.', { k: 1 }, 'इसकी जगह बीच वाली किताब देखो: 35। हमें 59 चाहिए, जो बड़ा है। तो पूरा बायाँ हिस्सा छोड़ सकते हैं।'],
    ['Halve it again', 'Look at the middle of what is left: 59. Found it in two looks. One by one would have taken twelve.', { k: 2 }, 'बचे हुए हिस्से का बीच देखो: 59। दो बार में मिल गया। एक-एक करके बारह बार देखना पड़ता।'],
    ['It must be sorted', 'This trick only works when things are in order. Otherwise you cannot know which half to throw away.', { t: 12, k: 4 }, 'यह तरीक़ा तभी चलता है जब चीज़ें क्रम में हों। नहीं तो पता नहीं चलेगा कि कौन सा आधा हिस्सा छोड़ना है।'],
    ['Pick any book', 'Choose a number and count the looks. With a million sorted books you would need at most 20.', { t: 88, k: 4 }, 'कोई भी नंबर चुनो और गिनो। दस लाख किताबें क्रम में हों तो भी ज़्यादा से ज़्यादा 20 बार देखना पड़ेगा।'],
  ],
  ctl: [{ k: 't', l: 'Book to find', o: ['12', '35', '59', '70', '88'], num: true }, { k: 'k', l: 'Looks so far', a: 0, b: 4, s: 1 }],
  view(s) {
    const t = +s.t, r = hunt(t, R(s.k)), i = shelf.indexOf(t);
    return `<div class="v"><p class="big">Find ${t}</p><div class="words">${shelf.map((v, j) => { const last = r.tried[r.tried.length - 1] === j; return chip(v, j === r.hit ? 'ok' : last ? 'y' : j < r.lo || j > r.hi ? 'gone' : ''); }).join('')}</div>${bar('Halving', r.tried.length / 15, 'hit', r.tried.length)}${bar('One by one', (i + 1) / 15, '', i + 1)}<p class="say ${r.hit >= 0 ? 'ok' : ''}">${r.hit >= 0 ? `Found after ${r.tried.length} ${r.tried.length === 1 ? 'look' : 'looks'}.` : r.tried.length ? `${r.hi - r.lo + 1} books are still possible.` : 'All 15 books are possible.'}</p></div>`;
  },
  q: ['When can you use binary search?', ['Only when the list is sorted', 'Only for short lists', 'Always'], 0, 'The order tells you which half to throw away. Without it, the trick fails.'],
  facts: ['Setup Step Result', 'Books left|15|7|1', 'Looks used|0|1|2'],
  links: [['Python docs: bisect, a binary search module', 'https://docs.python.org/3/library/bisect.html']],
  story: { cast: { p: ['person', 'a', 'Asha', 'coral'], s: ['shelf', 'c', 'Library'], b: ['bot', 'f', 'Librarian bot'], k: ['doc', 'd', 'Book 59'] }, sc: [
    ['Where is book 59?', 'Asha needs one book from a long shelf. Looking at each one would take ages.', 'आशा को एक लंबी शेल्फ़ से एक किताब चाहिए। एक-एक देखने में बहुत समय लगेगा।', { on: 'ps', say: { p: 'This will take ages…' } }],
    ['Open the middle', 'The librarian looks at the middle book. It says 35. “Your book is higher, so forget this whole side.”', 'लाइब्रेरियन बीच वाली किताब देखता है। उस पर 35 लिखा है। “तुम्हारी किताब आगे है, तो यह पूरा हिस्सा भूल जाओ।”', { on: 'psb', go: [['b', 's', '35?']], say: { b: 'Not this half!' }, hi: 's' }],
    ['Halve, halve, found', 'Each look throws away half of what is left. That is why it is so fast.', 'हर बार देखने पर बचे हुए में से आधा हट जाता है। इसीलिए यह इतना तेज़ है।', { on: 'psbk', go: [['s', 'k', '59'], ['k', 'b', '59']], say: { p: 'That was quick!' } }] ] } },

{ id: 'bubble-sort', g: 7, name: 'Bubble sort', hook: 'Put things in order by swapping neighbours.',
  init: { k: 0 },
  steps: [
    ['A messy line', 'Six bars in the wrong order. We want the shortest on the left and the tallest on the right.', {}, 'छह पट्टियाँ ग़लत क्रम में हैं। हमें सबसे छोटी बाईं ओर और सबसे लंबी दाईं ओर चाहिए।'],
    ['Compare two neighbours', 'Look at the first two. If the left one is taller, swap them. That is the only rule.', { k: 1 }, 'पहली दो को देखो। बाईं वाली लंबी हो तो दोनों को बदल दो। बस यही एक नियम है।'],
    ['The biggest bubbles up', 'Keep going to the end. After one full pass, the tallest bar is always in its final place.', { k: 5 }, 'आख़िर तक ऐसे ही चलो। एक पूरा चक्कर होने पर सबसे लंबी पट्टी हमेशा अपनी सही जगह पहुँच जाती है।'],
    ['Repeat for the rest', 'Do another pass, but stop one place earlier. The sorted part grows from the right.', { k: 9 }, 'एक और चक्कर लगाओ, पर एक जगह पहले रुक जाओ। दाईं ओर से क्रम वाला हिस्सा बढ़ता जाता है।'],
    ['Simple, but slow', 'Six bars take 15 comparisons, but 1,000 bars take about 500,000. Real programs use faster methods, such as Python’s sorted().', { k: 15 }, 'छह पट्टियों में 15 तुलनाएँ लगती हैं, पर 1,000 में क़रीब पाँच लाख। असली प्रोग्राम तेज़ तरीक़े इस्तेमाल करते हैं।'],
  ],
  ctl: [{ k: 'k', l: 'Comparisons made', a: 0, b: 15, s: 1 }, { l: 'Next comparison', f: (s) => ({ k: Math.min(15, R(s.k) + 1) }) }, { l: 'Start over', f: () => ({ k: 0 }) }],
  view(s, w) {
    const k = R(s.k), r = bubble(k), bw = Math.min(70, (w - 20) / 6), x0 = (w - bw * 6) / 2;
    return svg(w, r.a.map((v, i) => { const h = v * 38, on = r.last.includes(i), done = i >= 6 - r.sorted; return `<rect x="${x0 + i * bw + 4}" y="${268 - h}" width="${bw - 8}" height="${h}" rx="6" fill="${done ? '#2aa79b' : on ? YEL : BLUE}" stroke="${INK}" stroke-width="2"/>` + tx(x0 + i * bw + bw / 2, 290, v); }).join('') + tx(w / 2, 324, `${k} comparisons, ${r.swaps} swaps`, 'middle', 'font-size:16px') + tx(w / 2, 24, r.sorted > 5 ? 'Sorted!' : r.last[0] >= 0 ? 'Yellow: just compared. Teal: finished.' : 'Not sorted yet'));
  },
  q: ['What is certain after the first full pass?', ['Everything is sorted', 'The biggest item is at the end', 'The smallest item is first'], 1, 'The biggest item wins every comparison, so it is carried all the way to the end.'],
  facts: ['Setup Step Result', 'In the right place|0|1|everyone', 'Rule|?|swap if taller|swap if taller'],
  links: [['Python docs: sorting techniques', 'https://docs.python.org/3/howto/sorting.html']],
  story: { cast: { a: ['person', 'a', 'Tall Kabir', 'blue'], b: ['person', 'b', 'Short Asha', 'coral'], c: ['person', 'c', 'Riya', 'yellow'], t: ['bot', 'f', 'Photo bot'] }, sc: [
    ['A photo in height order', 'The photo bot wants everyone in a row, shortest first. Right now the line is a mess.', 'फ़ोटो बॉट चाहता है कि सब क़तार में हों, सबसे छोटा पहले। अभी क़तार बिखरी हुई है।', { on: 'abct', say: { t: 'Shortest first, please' } }],
    ['Swap with your neighbour', 'Kabir is taller than Asha, so they swap places. Then he compares with the next person.', 'कबीर आशा से लंबा है, इसलिए दोनों जगह बदल लेते हैं। फिर वह अगले से तुलना करता है।', { on: 'abct', mv: { a: 'b', b: 'a' }, say: { a: 'Excuse me!' } }],
    ['The tallest reaches the end', 'Swap by swap, Kabir moves to the end. Repeat for the others and the photo is ready.', 'एक-एक बदलाव से कबीर आख़िर तक पहुँच जाता है। बाकी के लिए भी यही करो और फ़ोटो तैयार।', { on: 'abct', mv: { a: 'c', c: 'b' }, say: { t: 'Perfect!' }, hi: 'a' }] ] } },

{ id: 'hash-map', g: 7, name: 'Hash map', hook: 'Jump straight to the right locker.',
  init: { w: 'milk', lv: 0 },
  steps: [
    ['Five lockers', 'We want to store prices by name and find them again quickly, without searching every locker.', {}, 'हमें चीज़ों के दाम नाम से रखने हैं और जल्दी ढूँढने हैं, हर लॉकर देखे बिना।'],
    ['Turn the name into a number', 'We do some sums on the letters, and the same word always gives the same number. Such a calculation is called a hash function.', { lv: 1 }, 'हम अक्षरों पर कुछ हिसाब करते हैं, और एक ही शब्द से हमेशा एक ही नंबर आता है। ऐसे हिसाब को हैश फ़ंक्शन कहते हैं।'],
    ['Go straight there', 'That number is the locker. No searching at all. To find milk later, do the same sum and open the same door.', { lv: 2 }, 'वही नंबर लॉकर है। कोई खोज नहीं। बाद में दूध चाहिए तो वही हिसाब करो और वही दरवाज़ा खोलो।'],
    ['Two in one locker', 'Sometimes two words get the same number. This is a collision. The locker then keeps a short list, and we check that.', { w: 'eggs' }, 'कभी-कभी दो शब्दों का नंबर एक जैसा आता है। इसे टक्कर कहते हैं। तब लॉकर में छोटी सी सूची रहती है और हम उसे देखते हैं।'],
    ['Type your own word', 'See which locker it lands in. Python’s dict works on this idea, which is why looking things up is so fast.', { w: 'tea' }, 'अपना शब्द लिखो और देखो वह किस लॉकर में जाता है। Python का डिक्शनरी इसी विचार पर चलता है, इसीलिए उसमें खोजना इतना तेज़ है।'],
  ],
  ctl: [{ k: 'w', l: 'Word to store', txt: 1 }],
  view(s) {
    const w = s.w.trim(), h = w ? locker(w) : -1, held = ['bread', 'salt', 'jam'];
    return `<div class="v"><div class="words">${chip(esc(w) || '…', 'y')}${s.lv >= .5 && w ? `<span class="big">→ ${h}</span>` : ''}</div>${[0, 1, 2, 3, 4].map((i) => { const L = held.filter((x) => locker(x) === i && x !== w.toLowerCase()); const on = s.lv > 1.5 && i === h; if (on) L.push(w); return `<div class="doc ${on ? 'on' : ''}"><span><b>Locker ${i}</b></span><span>${L.map(esc).join(', ') || 'empty'}</span></div>`; }).join('')}<p class="mut">${s.lv > 1.5 && w ? (held.some((x) => locker(x) === h && x !== w.toLowerCase()) ? 'Collision: this locker holds two words.' : 'Found with one jump.') : 'A toy sum: add up the letter codes, then take the remainder after dividing by 5.'}</p></div>`;
  },
  q: ['What does a hash function do here?', ['Sorts the words', 'Turns a word into a locker number', 'Hides the word'], 1, 'The same word always gives the same number, so you know exactly where to look.'],
  facts: ['Problem Idea Result', 'Lockers checked|all of them|1|1', 'Finding it|slow|quick|instant'],
  links: [['Python tutorial: dictionaries', 'https://docs.python.org/3/tutorial/datastructures.html']],
  story: { cast: { p: ['person', 'a', 'Riya', 'coral'], s: ['shelf', 'c', 'Coat lockers'], b: ['bot', 'b', 'Cloakroom bot'], k: ['person', 'd', 'Kabir', 'blue'] }, sc: [
    ['Hundreds of coats', 'At a busy party, everyone wants their coat back. Searching each locker would take all night.', 'एक बड़ी पार्टी में सबको अपना कोट वापस चाहिए। हर लॉकर देखने में पूरी रात लग जाएगी।', { on: 'psk', say: { k: 'Where is my coat?' } }],
    ['A rule for every name', 'The cloakroom bot has a rule that turns a name into a locker number. Same name, same number, every time.', 'बॉट के पास एक नियम है जो नाम को लॉकर नंबर में बदल देता है। वही नाम, वही नंबर, हर बार।', { on: 'pbsk', go: [['p', 'b', 'Kabir'], ['b', 's', '3']], hi: 's' }],
    ['One jump', 'When Kabir returns, the bot does the same sum and opens locker 3. No searching.', 'कबीर लौटता है तो बॉट वही हिसाब करके लॉकर 3 खोल देता है। कोई खोज नहीं।', { on: 'pbsk', go: [['s', 'k', 'coat']], say: { k: 'So fast!' } }] ] } },

/* ================= System design ================= */
{ id: 'load-balancer', g: 8, name: 'Load balancer', hook: 'Share the work so no server falls over.',
  init: { r: 80, n: 1 },
  steps: [
    ['One server is fine', 'A small site has one server that can handle 100 visitors a second. With 80 visitors it copes well.', {}, 'एक छोटी साइट का एक सर्वर है जो हर सेकंड 100 लोगों को संभाल सकता है। 80 लोग हों तो वह आराम से चलता है।'],
    ['Then you go viral', 'Suddenly 240 people arrive every second. One server cannot cope and starts failing.', { r: 240 }, 'अचानक हर सेकंड 240 लोग आने लगते हैं। एक सर्वर नहीं संभाल पाता और गड़बड़ होने लगती है।'],
    ['Add more servers', 'Two more servers join in. In front of them stands a program that sends each visitor to one of the three. It is called a load balancer.', { n: 3 }, 'दो और सर्वर जुड़ते हैं। उनके आगे एक प्रोग्राम खड़ा है, जो हर मेहमान को तीनों में से किसी एक के पास भेजता है। इसे लोड बैलेंसर कहते हैं।'],
    ['If one breaks', 'With 3 servers and one failing, the balancer notices and sends people to the other two. Here that is too few, so keep a spare.', { n: 2 }, 'तीन में से एक सर्वर बिगड़ जाए तो बैलेंसर पहचानकर लोगों को बाकी दो पर भेज देता है। यहाँ दो कम पड़ते हैं, इसलिए एक अतिरिक्त सर्वर रखो।'],
    ['Find the balance', 'Change the visitors and servers. Too few servers fail, but too many cost money for nothing.', { r: 300, n: 4 }, 'लोगों और सर्वरों की गिनती बदलो। कम सर्वर हों तो साइट बिगड़ती है, ज़्यादा हों तो पैसा बेकार जाता है।'],
  ],
  ctl: [{ k: 'r', l: 'Visitors a second', a: 20, b: 500, s: 10 }, { k: 'n', l: 'Servers', a: 1, b: 6, s: 1 }],
  view(s) {
    const n = R(s.n), r = R(s.r), each = r / n, bad = each > 100;
    return `<div class="v"><p class="big">${r} visitors a second</p>${Array.from({ length: n }, (_, i) => bar(`Server ${i + 1}`, each / 100, bad ? 'hit' : '', R(each))).join('')}<p class="say ${bad ? 'no' : 'ok'}">${bad ? `Too much. Each server can take 100, so about ${r - n * 100} visitors a second get an error.` : each < 45 && n > 1 ? 'Everyone is served, but some servers are mostly idle.' : 'Everyone is served.'}</p></div>`;
  },
  q: ['What does a load balancer do?', ['Makes servers bigger', 'Shares visitors between servers', 'Stores photos'], 1, 'It stands in front and spreads the visitors, so no single server is overwhelmed.'],
  facts: ['Setup Problem Fix', 'Tills open|1|1|3', 'Queue|short|very long|short'],
  links: [['Cloudflare: load balancing algorithms', 'https://www.cloudflare.com/learning/performance/types-of-load-balancing-algorithms/']],
  story: { cast: { c: ['crowd', 'a', 'Shoppers'], g: ['bot', 'b', 'Greeter'], x: ['shop', 'f', 'Till 1'], y: ['shop', 'd', 'Till 2'], z: ['shop', 'g', 'Till 3'] }, sc: [
    ['One till, a few shoppers', 'A small shop has one till. On a quiet day that is plenty.', 'एक छोटी दुकान में एक ही काउंटर है। आराम वाले दिन इतना काफ़ी है।', { on: 'cx', go: [['c', 'x', 'pay']] }],
    ['The big sale', 'On sale day hundreds of people arrive. One till cannot serve them all, and people leave.', 'सेल वाले दिन सैकड़ों लोग आते हैं। एक काउंटर सबको नहीं संभाल पाता और लोग लौट जाते हैं।', { on: 'cx', go: [['c', 'x', '100s']], say: { x: 'Help!' } }],
    ['A greeter shares them out', 'The shop opens two more tills. A greeter at the door sends each person to a free one.', 'दुकान दो और काउंटर खोलती है। दरवाज़े पर खड़ा सहायक हर किसी को ख़ाली काउंटर पर भेजता है।', { on: 'cgxyz', go: [['g', 'x', '1'], ['g', 'y', '2'], ['g', 'z', '3']], say: { g: 'This way, please' }, hi: 'g' }] ] } },

{ id: 'caching', g: 8, name: 'Caching', hook: 'Keep popular things close at hand.',
  init: { h: 0, lv: 0 },
  steps: [
    ['A long trip each time', 'Every time someone opens your page, the server asks the database. That takes about 200 milliseconds.', {}, 'जब भी कोई पेज खोलता है, सर्वर डेटाबेस से पूछता है। इसमें क़रीब 200 मिलीसेकंड लगते हैं।'],
    ['Keep a copy nearby', 'So the first time you fetch something, you leave a copy on a small, very fast shelf. This shelf is called a cache.', { lv: 1 }, 'इसलिए पहली बार कुछ लाते समय उसकी एक नक़ल एक छोटी, बहुत तेज़ शेल्फ़ पर रख दो। इस शेल्फ़ को कैश कहते हैं।'],
    ['A hit is quick', 'Next time, is the copy there? That is called a hit: about 5 milliseconds. Not there? That is a miss, and you make the long trip.', { h: 60 }, 'अगली बार नक़ल वहाँ है? इसे हिट कहते हैं: क़रीब 5 मिलीसेकंड। नहीं है? यह मिस है, और लंबा चक्कर लगाना पड़ता है।'],
    ['More hits, faster site', 'When 9 out of 10 requests are hits, the average wait drops a lot.', { h: 90 }, 'दस में से नौ बार हिट हो तो औसत इंतज़ार बहुत घट जाता है।'],
    ['The catch: old copies', 'If the price changes, the copy may be out of date. So copies get an expiry time. Slide to compare.', { h: 90, lv: 2 }, 'दाम बदल जाए तो कॉपी पुरानी हो सकती है। इसलिए हर कॉपी की एक समय-सीमा होती है। स्लाइड करके तुलना करो।'],
  ],
  ctl: [{ k: 'h', l: 'Requests found in the cache (%)', a: 0, b: 99, s: 1 }],
  view(s) {
    const h = R(s.h), avg = (h * 5 + (100 - h) * 200) / 100;
    return `<div class="v">${bar('Cache', 5 / 200, '', '5')}${bar('Database', 1, 'hit', '200')}<p class="mut">Milliseconds for one request</p>${s.lv >= .5 ? `<div class="mx"><div><b>${h}</b>of 100 requests are hits</div><div class="bad"><b>${100 - h}</b>of 100 make the long trip</div></div>` : ''}<p class="say ${avg < 60 ? 'ok' : ''}"><b>Average wait: ${avg.toFixed(0)} ms</b></p>${s.lv > 1.5 ? '<p class="say no">Watch out: a cached price can be out of date until the copy expires.</p>' : ''}</div>`;
  },
  q: ['What is the main risk of a cache?', ['It shows an old copy', 'It makes the site slower', 'It deletes your data'], 0, 'A copy does not change by itself, so it needs an expiry time or a refresh.'],
  facts: ['Problem Idea Result', 'Trips to storage|every time|once|rarely', 'Wait|long|long, once|short'],
  links: [['Cloudflare docs: how a cache works', 'https://developers.cloudflare.com/cache/']],
  story: { cast: { k: ['person', 'a', 'Customer', 'blue'], b: ['shop', 'b', 'Café'], w: ['server', 'd', 'Far warehouse'], c: ['box', 'f', 'Counter shelf'] }, sc: [
    ['A walk for every biscuit', 'The café keeps its biscuits in a warehouse across town. Every order means a long walk.', 'कैफ़े के बिस्किट शहर के दूसरे छोर पर गोदाम में रखे हैं। हर ऑर्डर पर लंबा चक्कर लगाना पड़ता है।', { on: 'kbw', go: [['k', 'b', 'biscuit'], ['b', 'w', 'fetch']], say: { k: 'Still waiting…' } }],
    ['Keep some on the counter', 'So they bring back a whole box and keep it on a shelf by the counter.', 'इसलिए वे पूरा डिब्बा लाकर काउंटर के पास शेल्फ़ पर रख देते हैं।', { on: 'kbwc', go: [['w', 'c', 'box']], hi: 'c' }],
    ['The next one is instant', 'Now most orders come straight from the shelf. They just have to swap the box before the biscuits go stale.', 'अब ज़्यादातर ऑर्डर सीधे शेल्फ़ से पूरे होते हैं। बस बिस्किट बासी होने से पहले डिब्बा बदलना होता है।', { on: 'kbwc', go: [['c', 'b', 'biscuit'], ['b', 'k', 'biscuit']], say: { k: 'That was fast!' } }] ] } },

{ id: 'message-queue', g: 8, name: 'Message queue', hook: 'Take orders now, do the work in turn.',
  init: { t: 0, w: 1 },
  steps: [
    ['A sudden rush', 'For four seconds, 5 orders arrive every second. One worker can finish only 2 a second.', {}, 'चार सेकंड तक हर सेकंड 5 ऑर्डर आते हैं। एक कर्मचारी हर सेकंड सिर्फ़ 2 पूरे कर सकता है।'],
    ['Do not turn people away', 'Instead of saying “too busy”, put each order in a line. This line is called a queue. The customer gets a quick “order received”.', { t: 2 }, '“समय नहीं है” कहने की जगह हर ऑर्डर को कतार में लगा दो। इस कतार को क्यू कहते हैं। ग्राहक को तुरंत “ऑर्डर मिल गया” का जवाब मिलता है।'],
    ['The line grows', 'After four seconds, 12 orders are waiting. Nothing is lost. They are safe in the queue.', { t: 4 }, 'चार सेकंड बाद 12 ऑर्डर इंतज़ार में हैं। कुछ खोया नहीं। सब क़तार में सुरक्षित हैं।'],
    ['Then it empties', 'When the rush is over, the worker keeps going until the line is empty.', { t: 10 }, 'भीड़ ख़त्म होने पर भी कर्मचारी काम करता रहता है, जब तक क़तार ख़ाली न हो जाए।'],
    ['Add a helper', 'With two workers the line stays much shorter. Slide the time and compare.', { w: 2, t: 4 }, 'दो कर्मचारी हों तो क़तार बहुत छोटी रहती है। समय खिसकाकर तुलना करो।'],
  ],
  ctl: [{ k: 't', l: 'Seconds passed', a: 0, b: 10, s: .5 }, { k: 'w', l: 'Workers', a: 1, b: 3, s: 1 }],
  view(s, w) {
    const W = R(s.w), q = R(waiting(s.t, W)), got = R(Math.min(s.t, 4) * 5), X = (t) => 34 + t / 10 * (w - 50), Y = (v) => 150 - v / 12 * 120;
    return `<div class="v">${svg(w, ln(34, 150, w - 12, 150, INK, 3) + ln(34, 24, 34, 150, INK, 3) + cv((t) => [X(t * 10), Y(waiting(t * 10, W))], 100, BLUE, 5) + ci(X(s.t), Y(waiting(s.t, W)), 10, YEL, 1) + tx(w - 14, 170, 'Time →', 'end') + tx(42, 20, 'Orders waiting ↑', 'start'), 178)}<div class="words" style="min-height:44px">${Array.from({ length: q }, () => '<span class="chip y" style="padding:5px 8px">▤</span>').join('') || '<span class="mut">The queue is empty</span>'}</div><p class="say ${q ? '' : 'ok'}">${got} received, ${got - q} done, ${q} waiting</p></div>`;
  },
  q: ['Why use a queue?', ['To lose fewer orders in a rush', 'To make orders cheaper', 'To hide orders'], 0, 'The queue holds the work safely until someone is free, so a sudden rush does not break things.'],
  facts: ['Problem Idea Result', 'Orders lost|many|0|0', 'Orders waiting|nowhere|on the rail|none left'],
  links: [['RabbitMQ: queue tutorials', 'https://www.rabbitmq.com/tutorials']],
  story: { cast: { c: ['crowd', 'a', 'Hungry people'], w: ['person', 'b', 'Waiter', 'yellow'], q: ['doc', 'c', 'Order rail'], o: ['oven', 'd', 'Kitchen'] }, sc: [
    ['Everyone orders at once', 'At noon the whole office arrives. If everyone shouts at the cook, orders get lost.', 'दोपहर में पूरा ऑफ़िस आ जाता है। सब रसोइये पर चिल्लाएँ तो ऑर्डर खो जाते हैं।', { on: 'co', go: [['c', 'o', 'lunch!']], say: { o: 'Too much at once!' } }],
    ['Write it on a ticket', 'Now a waiter writes each order on a ticket and hangs it on a rail. People can sit down.', 'अब वेटर हर ऑर्डर पर्ची पर लिखकर टाँग देता है। लोग आराम से बैठ सकते हैं।', { on: 'cwqo', go: [['c', 'w', 'order'], ['w', 'q', 'ticket']], say: { w: 'Got it!' }, hi: 'q' }],
    ['One ticket at a time', 'The kitchen takes tickets in order. Nothing is lost, even in the rush.', 'रसोई बारी-बारी से पर्ची लेती है। भीड़ में भी कुछ नहीं खोता।', { on: 'cwqo', go: [['q', 'o', 'ticket']], say: { c: 'Smells good!' } }] ] } },

/* ================= Staying secure ================= */
{ id: 'password-hashing', g: 9, name: 'Password hashing', hook: 'How good sites keep passwords they cannot read.',
  init: { p: 'sunshine', salt: 'Password only', lv: 0 },
  steps: [
    ['Never store the password', 'If a site keeps your real password and gets hacked, the thief can read it. So good sites never store it.', {}, 'अगर साइट तुम्हारा असली पासवर्ड रखे और हैक हो जाए, तो चोर उसे पढ़ लेगा। इसलिए अच्छी साइटें उसे कभी नहीं रखतीं।'],
    ['Turn it into a jumble', 'The site puts the password through a calculation that only works in one direction. Out comes a jumble, called a hash. The same password always gives the same jumble, but there is no way back.', { lv: 1 }, 'साइट पासवर्ड को ऐसे हिसाब से गुज़ारती है जो सिर्फ़ एक दिशा में चलता है। बाहर एक उलझा हुआ कोड आता है, जिसे हैश कहते हैं। वही पासवर्ड हमेशा वही कोड देता है, पर वापस जाने का कोई रास्ता नहीं।'],
    ['A tiny change matters', 'Change one letter and the whole jumble is different. When you log in, the site compares jumbles.', { p: 'sunshinf' }, 'एक अक्षर बदलो तो पूरा कोड बदल जाता है। लॉगिन करते समय साइट दोनों कोड मिलाकर देखती है।'],
    ['Add a random number', 'Two people with the same password would get the same jumble. So first we add a random number to each password, a different one for each person. This number is called a salt.', { p: 'sunshine', salt: 'Password + random number' }, 'दो लोगों का पासवर्ड एक हो तो कोड भी एक होगा। इसलिए हम पहले हर पासवर्ड के साथ एक बेतरतीब नंबर जोड़ते हैं, हर व्यक्ति के लिए अलग। इसी नंबर को सॉल्ट कहते हैं।'],
    ['Try a made-up one', 'Type a pretend password, never your real one. Real sites use a calculation that is slow on purpose, for example one called Argon2id. So trying out millions of guesses takes a thief ages.', {}, 'एक बनावटी पासवर्ड लिखो, असली कभी नहीं। असली साइटें जान बूझकर धीमा हिसाब इस्तेमाल करती हैं। इसलिए लाखों अंदाज़े आज़माने में चोर को बहुत समय लगता है।'],
  ],
  ctl: [{ k: 'p', l: 'Pretend password', txt: 1 }, { k: 'salt', l: 'Protection', o: ['Password only', 'Password + random number'], set: { lv: 1 } }],
  view(s) {
    const S = s.salt === 'Password + random number', w = esc(s.p) || '…', box = (t, x, c = '') => `<span class="pwb ${c}"><small>${t}</small><b>${x}</b></span>`;
    const row = (n, salt) => `<div class="pwr"><strong>${n}</strong>${box('password', w, s.lv < .5 ? 'bad' : '')}${S ? `<i>+</i>${box('random number (salt)', salt, 'new')}` : ''}${s.lv < .5 ? '' : `<i>→</i>${box('jumble (hash)', print((S ? salt : '') + s.p), 'out')}`}</div>`;
    return `<div class="v"><p class="mut">${s.lv < .5 ? 'The site stores the passwords themselves' : S ? 'The site stores only the random number and the jumble' : 'The site stores only the jumble'}</p>${row('Asha', '7381')}${row('Kabir', '2964')}<p class="say ${s.lv < .5 ? 'no' : 'ok'}">${s.lv < .5 ? 'A thief can read both passwords.' : S ? 'Same password, but each got its own random number, the salt. So the jumbles differ, and a ready-made list of guesses no longer works.' : 'The password is hidden, but you can tell these two people use the same one.'}</p><p class="mut">A toy calculation, for showing the idea only.</p></div>`;
  },
  q: ['Why does each password get its own random number, the salt?', ['So that it is longer to type', 'So that equal passwords give different jumbles', 'So that the jumble can be opened again'], 1, 'Each person has a different random number, so even the same password gives a different result.'],
  facts: ['Problem Step Result', 'Stored|real passwords|jumbles|all different', 'Thief can read|everything|nothing useful|nothing useful'],
  links: [['OWASP: storing passwords safely', 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html']],
  story: { cast: { p: ['person', 'a', 'Asha', 'coral'], s: ['server', 'c', 'Website'], x: ['person', 'f', 'Thief', 'ink'], m: ['oven', 'b', 'Hash machine'], v: ['safe', 'd', 'Password list'] }, sc: [
    ['A list worth stealing', 'A careless website writes everyone’s password in a list. One night a thief gets in and reads them all.', 'एक लापरवाह वेबसाइट सबके पासवर्ड एक सूची में लिख देती है। एक रात चोर घुसकर सब पढ़ लेता है।', { on: 'psx', go: [['p', 's', 'pass'], ['s', 'x', 'pass']], say: { x: 'Thank you!' }, hi: 'x' }],
    ['Jumble it first', 'A careful site puts each password through a one-way machine and keeps only the jumble.', 'सावधान साइट हर पासवर्ड को एक ऐसी मशीन से गुज़ारती है जो सिर्फ़ एक दिशा में चलती है, और केवल उलझा हुआ कोड रखती है।', { on: 'pmv', go: [['p', 'm', 'pass'], ['m', 'v', '9f3a']], hi: 'm' }],
    ['Nothing to read', 'Now the thief finds only jumbles. He cannot turn them back into passwords.', 'अब चोर को सिर्फ़ उलझे हुए कोड मिलते हैं। वह उन्हें वापस पासवर्ड में नहीं बदल सकता।', { on: 'pmvx', go: [['v', 'x', '9f3a']], say: { x: 'What is this?!' } }] ] } },

{ id: 'encryption', g: 9, name: 'Encryption', hook: 'Lock a message so only one person can read it.',
  init: { t: 'meet me at noon', k: 3, lv: 0 },
  steps: [
    ['An open postcard', 'A normal message is like a postcard. Everyone who carries it can read it.', {}, 'साधारण संदेश पोस्टकार्ड जैसा है। जो भी उसे ले जाता है, पढ़ सकता है।'],
    ['Lock it with a key', 'We mix up the letters with the help of a secret key, so that nobody else can read them. This is called encryption. Here the key says how many places each letter moves.', { lv: 1 }, 'हम एक गुप्त चाबी की मदद से अक्षरों को बदल देते हैं, ताकि कोई और न पढ़ सके। इसे एन्क्रिप्शन कहते हैं। यहाँ चाबी बताती है कि हर अक्षर को कितना आगे खिसकाना है।'],
    ['Eve sees only noise', 'Someone listening in the middle sees the locked text. Without the key it makes no sense.', { lv: 2 }, 'बीच में सुनने वाला सिर्फ़ बंद टेक्स्ट देखता है। चाबी के बिना उसका कोई मतलब नहीं निकलता।'],
    ['The key opens it again', 'Your friend has the same key, shifts the letters back and reads the message.', { lv: 3 }, 'तुम्हारे दोस्त के पास वही चाबी है। वह अक्षरों को वापस खिसकाकर संदेश पढ़ लेता है।'],
    ['Change the key', 'This toy has only 25 keys, so it is easy to break. Real encryption, like the https in your browser, has far too many keys to try.', { k: 11 }, 'इस खिलौने में सिर्फ़ 25 चाबियाँ हैं, इसलिए यह आसानी से टूट जाता है। असली एन्क्रिप्शन में इतनी चाबियाँ होती हैं कि सब आज़माना नामुमकिन है।'],
  ],
  ctl: [{ k: 't', l: 'Your message', txt: 1 }, { k: 'k', l: 'Secret key', a: 1, b: 25, s: 1 }],
  view(s) {
    const k = R(s.k), L = Math.floor(s.lv + .05), c = shift(s.t, k), r = (n, t, kls) => `<div class="doc ${kls}"><span><b>${n}</b></span><code>${esc(t) || '…'}</code></div>`;
    return `<div class="v">${r('Asha writes', s.t, '')}${L ? r(`Locked, key ${k}`, c, 'on') : ''}${L > 1 ? r('Eve sees', c, 'badd') : ''}${L > 2 ? r('Kabir reads', s.t, 'good') : ''}<p class="mut">${L ? 'Each letter moves along the alphabet by the key.' : 'Anyone on the way can read this.'}</p></div>`;
  },
  q: ['Eve copies the locked message but has no key. What can she read?', ['Only a jumble', 'The whole message', 'Half of it'], 0, 'With strong encryption, the message is useless without the key.'],
  facts: ['Problem Idea Result', 'Message is|open|locked|locked', 'Eve can read it|yes|no|no'],
  links: [['OWASP: storing data with encryption', 'https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html']],
  story: { cast: { a: ['person', 'a', 'Asha', 'coral'], h: ['hub', 'c', 'Internet'], k: ['person', 'd', 'Kabir', 'blue'], e: ['person', 'f', 'Eve', 'ink'] }, sc: [
    ['Someone is listening', 'Asha sends Kabir a message. It travels through many computers, and Eve is watching one of them.', 'आशा कबीर को संदेश भेजती है। वह कई कंप्यूटरों से होकर जाता है, और ईव उनमें से एक पर नज़र रखे है।', { on: 'ahke', go: [['a', 'h', 'hello'], ['h', 'e', 'hello'], ['h', 'k', 'hello']], say: { e: 'I can read this' } }],
    ['Lock it before it leaves', 'This time Asha locks the message first. Only Kabir has the key.', 'इस बार आशा संदेश को पहले बंद कर देती है। चाबी सिर्फ़ कबीर के पास है।', { on: 'ahke', go: [['a', 'h', 'x#9k']], say: { a: 'Locked!' }, hi: 'a' }],
    ['Eve gets nothing', 'Eve still sees it go past, but it is just noise. Kabir opens it with his key.', 'ईव को वह अब भी गुज़रता दिखता है, पर वह बस शोर है। कबीर अपनी चाबी से उसे खोल लेता है।', { on: 'ahke', go: [['h', 'e', 'x#9k'], ['h', 'k', 'x#9k']], say: { e: 'Huh?', k: 'Hello, Asha!' } }] ] } },

{ id: 'phishing', g: 9, name: 'Spotting phishing', hook: 'Learn the clues that give a fake email away.',
  init: { n: 0, m: 'Email A' },
  steps: [
    ['An email arrives', 'It looks like it comes from your bank. Take a moment. Does anything feel wrong?', {}, 'एक ईमेल आता है जो बैंक का लगता है। एक पल रुको। क्या कुछ गड़बड़ लग रहा है?'],
    ['Check the sender', 'The name looks right, but the address is strange. Real companies write from their own address.', { n: 1 }, 'नाम सही लगता है, पर पता अजीब है। असली कंपनी अपने ही पते से लिखती है।'],
    ['Notice the hurry', '“In 10 minutes” is meant to scare you, so you act before you think.', { n: 2 }, '“10 मिनट में” डराने के लिए लिखा है, ताकि तुम सोचे बिना कुछ कर बैठो।'],
    ['Look before you click', 'The link does not go to the bank, and it asks for your password. Open the bank’s app yourself instead.', { n: 4 }, 'लिंक बैंक का नहीं है और वह पासवर्ड माँगता है। इसकी जगह बैंक का ऐप ख़ुद खोलो।'],
    ['Now compare', 'Look at email B. No hurry, no password, and it tells you to open the app yourself. If you are unsure, ask the company directly.', { m: 'Email B', n: 4 }, 'अब ईमेल B देखो। कोई जल्दी नहीं, पासवर्ड नहीं माँगा, और ऐप ख़ुद खोलने को कहता है। शक हो तो सीधे कंपनी से पूछो।'],
  ],
  ctl: [{ k: 'm', l: 'Which email?', o: ['Email A', 'Email B'], set: { n: 4 } }, { k: 'n', l: 'Clues shown', a: 0, b: 4, s: 1 }],
  view(s) {
    const n = R(s.n), A = s.m === 'Email A', E = A ? [['From', 'Maple Bank <help@maple-bank.win-prize.example>', 1], ['', 'Dear customer, your account closes in 10 minutes!', 2], ['Link', 'maple-bank.verify-now.example', 3], ['', 'Enter your password to keep your money.', 4]] : [['From', 'Maple Bank <news@maplebank.example>', 1], ['', 'Hi Asha, your June statement is ready.', 2], ['', 'Open the Maple Bank app to read it.', 3], ['', 'We never ask for your password by email.', 4]];
    const W = A ? ['The address is not the bank’s own.', 'It rushes you.', 'The link goes somewhere else.', 'It asks for your password.'] : ['The bank’s own address.', 'It uses your name and does not rush you.', 'You open the app yourself.', 'It never asks for a password.'];
    return `<div class="v"><div class="mailbox">${E.map(([k, t, i]) => `<p class="${n >= i && A ? 'trick' : ''}" style="margin:4px 0">${k ? `<b>${k}:</b> ` : ''}${esc(t)}</p>`).join('')}</div>${W.slice(0, n).map((t) => `<div class="doc ${A ? 'badd' : 'good'}"><span>${t}</span></div>`).join('')}<p class="mut">Made-up example. A real scam can look better than this.</p></div>`;
  },
  q: ['An urgent email asks for your password. What is safest?', ['Reply and ask if it is real', 'Click quickly before time runs out', 'Ignore the link and open the official app yourself'], 2, 'Never use the link or reply. Go to the real app or website yourself, or call a number you already trust.'],
  facts: ['Setup Problem Result', 'Clues found|0|2|3', 'Asha’s money|safe|at risk|safe'],
  links: [['CISA: how to spot phishing', 'https://www.cisa.gov/secure-our-world/recognize-and-report-phishing']],
  story: { cast: { p: ['person', 'a', 'Asha', 'coral'], m: ['mailbox', 'c', 'Inbox'], x: ['person', 'f', 'Scammer', 'ink'], s: ['shield', 'b', 'Stop and check'], b: ['shop', 'h', 'Real bank'] }, sc: [
    ['An urgent message', 'Asha gets an email from “her bank”. It says her account will close in ten minutes.', 'आशा को “उसके बैंक” से ईमेल आता है। लिखा है कि दस मिनट में खाता बंद हो जाएगा।', { on: 'pm', go: [['m', 'p', 'mail']], say: { p: 'Oh no, my money!' } }],
    ['Who really sent it?', 'It was a scammer in disguise. The hurry is the trick: he hopes she will not stop to think.', 'यह भेस बदले हुए ठग ने भेजा था। जल्दी ही उसकी चाल है: वह चाहता है कि आशा रुककर सोचे ही नहीं।', { on: 'pmx', go: [['x', 'm', 'mail']], say: { x: 'Quick, click it!' }, hi: 'x' }],
    ['Stop, check, ask', 'Asha stops, looks at the address and contacts the real bank herself. There was no problem at all.', 'आशा रुकती है, पता देखती है और ख़ुद असली बैंक से संपर्क करती है। कोई समस्या थी ही नहीं।', { on: 'pmsb', go: [['b', 'p', 'all OK']], say: { p: 'Nice try!' }, hi: 's' }] ] } },
];
