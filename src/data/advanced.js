/* Advanced AI: five courses. Same shape as more.js. */
import { esc, R, cl, INK, PINK, BLUE, YEL, LINE, rc, ci, ln, cv, tx, svg, bar } from '../lib/draw.js';

const chip = (t, k = '', s = '') => `<span class="chip ${k}">${t}${s !== '' ? `<small>${s}</small>` : ''}</span>`;
const doc = (a, b, k = '') => `<div class="doc ${k}"><span>${a}</span>${b !== undefined ? `<b>${b}</b>` : ''}</div>`;
const say = (t, k = '') => `<p class="say ${k}">${t}</p>`;
const mut = (t) => `<p class="mut">${t}</p>`;
const V = (...x) => `<div class="v">${x.join('')}</div>`;
const L = (s) => Math.floor(s.lv + .05);
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const HF = (t, u) => [`Hugging Face: ${t}`, `https://huggingface.co/${u}`];
const A = ['person', 'a', 'Asha', 'coral'], RI = ['person', 'a', 'Riya', 'coral'], KA = ['person', 'a', 'Kabir', 'blue'];

export const GROUPS2 = ['Fine-tuning LLMs', 'Inside the transformer', 'Advanced RAG', 'Agents and AI security', 'Reasoning, testing and images'];

export const ADVANCED = [
/* ================= Fine-tuning LLMs ================= */
{ id: 'fine-tuning', g: 10, name: 'Fine-tuning, start to finish', hook: 'Teach a ready-made model your way of working.', init: { m: 'Before', lv: 0 },
  steps: [
    ['Try a good prompt first', 'If clear instructions solve the problem, you are done. Fine-tuning is for habits you would otherwise repeat in every prompt.', {}, 'पहले अच्छा प्रॉम्प्ट आज़माओ। साफ़ निर्देश से काम हो जाए तो बस इतना काफ़ी है। फ़ाइन-ट्यूनिंग उन आदतों के लिए है जो हर बार दोहरानी पड़ती हैं।'],
    ['Collect good examples', 'Write pairs: a customer question and the perfect reply. A few hundred careful examples beat thousands of messy ones.', { lv: 1 }, 'अच्छे उदाहरण जमा करो: ग्राहक का सवाल और एकदम सही जवाब। कुछ सौ साफ़ उदाहरण, हज़ारों बिखरे उदाहरणों से बेहतर हैं।'],
    ['Keep some aside', 'Hide a small part of the examples. The model never trains on them, so they are a fair exam later.', { lv: 2 }, 'थोड़े उदाहरण अलग रख लो। मॉडल उन पर नहीं सीखता, इसलिए बाद में वे निष्पक्ष परीक्षा बनते हैं।'],
    ['Train and compare', 'The model practises on the rest. Then you test old and new on the hidden examples.', { lv: 3, m: 'After' }, 'मॉडल बाकी उदाहरणों पर अभ्यास करता है। फिर छिपे हुए उदाहरणों पर पुराने और नए मॉडल की तुलना करते हैं।'],
    ['Know what it is for', 'Fine-tuning is great for style and format. For facts that change, such as prices, use RAG instead.', { lv: 3 }, 'फ़ाइन-ट्यूनिंग शैली और रूप के लिए बढ़िया है। जो बातें बदलती रहती हैं, जैसे दाम, उनके लिए RAG इस्तेमाल करो।'],
  ],
  ctl: [{ k: 'm', l: 'Which model answers?', o: ['Before', 'After'], set: { lv: 3 } }],
  view(s) { const l = L(s), a = s.m === 'After'; return V(l ? `<div class="words">${Array.from({ length: 10 }, (_, i) => chip(l > 1 && i > 7 ? 'exam' : 'pair', l > 1 && i > 7 ? 'p' : 'ok')).join('')}</div>` : '', say('Can I return my shoes?', 'me'), say(a ? 'Yes! You have 30 days. Reply with your order number and I will send a label.' : 'Return policies vary between shops. Please check the terms and conditions of the retailer.', a ? 'ok' : ''), l > 2 ? bar('Old', .55) + bar('New', .9, 'hit') + mut('Share of hidden exam questions answered in the shop’s style') : ''); },
  q: ['Your prices change every week. What fits best?', ['Fine-tune every week', 'RAG, so it looks up today’s prices', 'A bigger model'], 1, 'Facts that change belong in documents the model can look up. Fine-tuning is better for habits.'],
  facts: ['Setup Step Result', 'Knows the shop’s style|no|learning|yes', 'Prompt length|very long|long|short'],
  links: [HF('fine-tuning course', 'learn/smol-course/unit0/1'), HF('fine-tune LLMs', 'learn/llm-course/chapter11/1')],
  story: { cast: { r: RI, m: ['model', 'c', 'New assistant'], b: ['books', 'f', 'Best replies'], e: ['doc', 'd', 'Hidden exam'] }, sc: [
    ['Clever, but not one of us', 'Riya’s new assistant is smart, but it does not talk like her shop. She explains the rules again in every message.', 'रिया का नया सहायक होशियार है, पर उसकी दुकान की तरह बात नहीं करता। वह हर बार नियम फिर से समझाती है।', { on: 'rm', go: [['r', 'm', 'rules…']], say: { r: 'Again, please…' } }],
    ['Learning from the best replies', 'She gives it her best past replies to practise on, and hides a few for a test.', 'वह उसे अपने सबसे अच्छे पुराने जवाब अभ्यास के लिए देती है और कुछ परीक्षा के लिए छिपा लेती है।', { on: 'rmbe', go: [['b', 'm', 'pairs']], hi: 'b' }],
    ['Now it just knows', 'It passes the hidden test. The habits are built in, so she no longer repeats herself.', 'वह छिपी हुई परीक्षा पास कर लेता है। आदतें अब उसके अंदर हैं, इसलिए रिया को दोहराना नहीं पड़ता।', { on: 'rmbe', go: [['m', 'e', '90%']], say: { r: 'It sounds like us!' } }] ] } },

{ id: 'preference-tuning', g: 10, name: 'Preference tuning (RLHF, DPO)', hook: 'Teach a model which answer people like better.', init: { c: 'None yet', lv: 0 },
  steps: [
    ['Two correct answers', 'Both answers are right, but people like one more. How do you teach taste?', {}, 'दोनों जवाब सही हैं, पर लोगों को एक ज़्यादा पसंद है। पसंद कैसे सिखाएँ?'],
    ['Ask people to choose', 'Show people two answers and record which they prefer. Do this thousands of times.', { lv: 1, c: 'B' }, 'लोगों को दो जवाब दिखाओ और लिखो कि कौन सा पसंद आया। ऐसा हज़ारों बार करो।'],
    ['Way one: RLHF', 'Train a second model, a judge, to copy those choices. The judge then scores the main model as it practises.', { lv: 2 }, 'पहला तरीक़ा, RLHF: एक दूसरा मॉडल, यानी जज, इन पसंदों को सीखता है। फिर वह अभ्यास करते हुए मुख्य मॉडल को अंक देता है।'],
    ['Way two: DPO', 'Skip the judge. Directly make the chosen answer more likely and the rejected one less likely. It is simpler.', { lv: 3 }, 'दूसरा तरीक़ा, DPO: जज की ज़रूरत नहीं। सीधे चुने गए जवाब की संभावना बढ़ाओ और छोड़े गए की घटाओ। यह आसान है।'],
    ['You be the judge', 'Pick your favourite and see the chances move. If people reward flattery, the model learns flattery, so choose with care.', { lv: 3 }, 'अपनी पसंद चुनो और संभावनाओं को बदलते देखो। लोग चापलूसी को इनाम देंगे तो मॉडल चापलूसी सीखेगा, इसलिए सोचकर चुनो।'],
  ],
  ctl: [{ k: 'c', l: 'Your favourite', o: ['None yet', 'A', 'B'], set: { lv: 3 } }],
  view(s) { const l = L(s), a = l < 3 || s.c === 'None yet' ? .5 : s.c === 'A' ? .85 : .15; return V(say('Explain gravity to a child.', 'me'), doc('<b>A:</b> Gravity is the curvature of spacetime by mass.', undefined, s.c === 'A' && l ? 'on' : ''), doc('<b>B:</b> The Earth pulls things down, like a gentle magnet for everything.', undefined, s.c === 'B' && l ? 'on' : ''), l === 2 ? say('A judge model learns: people prefer B here.') : '', bar('Says A', a), bar('Says B', 1 - a, 'hit'), mut('How likely the model is to answer each way')); },
  q: ['How does DPO differ from classic RLHF?', ['It needs no separate judge model', 'It needs no people’s choices', 'It works only on images'], 0, 'DPO still uses pairs of chosen and rejected answers, but it updates the model directly.'],
  facts: ['Setup Step Result', 'Choices collected|0|thousands|thousands', 'People like it|sometimes|learning|more often'],
  links: [HF('direct preference optimization', 'learn/smol-course/unit2/2'), HF('how RLHF works', 'blog/rlhf')],
  story: { cast: { k: ['person', 'a', 'Taster', 'blue'], c: ['bot', 'h', 'Robot cook'], x: ['bread', 'f', 'Dish A'], y: ['bread', 'd', 'Dish B'] }, sc: [
    ['Two good dishes', 'The robot cook makes two dishes. Both follow the recipe perfectly.', 'रोबोट रसोइया दो पकवान बनाता है। दोनों रेसिपी के हिसाब से एकदम सही हैं।', { on: 'kcxy', say: { c: 'Both are correct' } }],
    ['Which do you like?', 'The taster picks B. No reason needed, just a choice. Again and again, with many tasters.', 'चखने वाला B चुनता है। कारण बताने की ज़रूरत नहीं, बस पसंद। बार-बार, कई लोगों के साथ।', { on: 'kcxy', go: [['k', 'c', 'B!']], hi: 'y' }],
    ['The cook learns taste', 'The cook makes more dishes like B. That is preference tuning: learning from choices.', 'रसोइया B जैसे पकवान ज़्यादा बनाने लगता है। यही है पसंद से सीखना।', { on: 'kcxy', go: [['c', 'y', 'more'], ['y', 'k', 'yum']], say: { k: 'Delicious!' } }] ] } },

{ id: 'quantization', g: 10, name: 'Quantization', hook: 'Shrink a model by rounding its numbers.', init: { b: 16 },
  steps: [
    ['Numbers take space', 'A model is billions of numbers. A computer stores each one as a row of zeros and ones, called bits. With 16 bits for each number, 7 billion numbers need about 14 gigabytes.', {}, 'मॉडल अरबों नंबरों से बना है। कंप्यूटर हर नंबर को शून्य और एक की कतार में रखता है, जिन्हें बिट कहते हैं। हर नंबर के लिए 16 बिट हों तो 7 अरब नंबरों को क़रीब 14 गीगाबाइट चाहिए।'],
    ['Round them a little', 'With 8 bits, each number snaps to one of 256 steps. The model halves in size and barely changes.', { b: 8 }, '8 बिट में हर नंबर 256 में से किसी एक सीढ़ी पर बैठ जाता है। मॉडल आधा हो जाता है और लगभग वैसा ही रहता है।'],
    ['Round them a lot', 'With 4 bits there are only 16 steps. It needs a quarter of the space and often still works well.', { b: 4 }, '4 बिट में सिर्फ़ 16 सीढ़ियाँ हैं। जगह एक चौथाई लगती है और अक्सर काम फिर भी अच्छा चलता है।'],
    ['Too far', 'With 2 bits there are only 4 steps. Too much detail is lost and answers get noticeably worse.', { b: 2 }, '2 बिट में सिर्फ़ 4 सीढ़ियाँ हैं। बहुत सी बारीकी खो जाती है और जवाब बिगड़ने लगते हैं।'],
    ['Find the trade-off', 'Slide the bits. This rounding is called quantization, and it is how big models fit on a laptop or phone. Always test yours afterwards.', { b: 4 }, 'बिट बदलकर देखो। इस तरह गोल करने को क्वांटाइज़ेशन कहते हैं। इसी से बड़े मॉडल लैपटॉप या फ़ोन में समा पाते हैं। बाद में हमेशा जाँच करो।'],
  ],
  ctl: [{ k: 'b', l: 'Bits for each number', a: 2, b: 16, s: 1 }],
  view(s, w) { const b = R(s.b), n = 2 ** b, f = (t) => .5 + .42 * Math.sin(t * 6.5) * Math.cos(t * 2), q = (v) => Math.round(v * (n - 1)) / (n - 1), X = (t) => 14 + t * (w - 28), Y = (v) => 176 - v * 160; return V(svg(w, cv((t) => [X(t), Y(f(t))], 120, LINE, 6) + cv((t) => [X(t), Y(q(f(t)))], 400, BLUE, 4), 184), mut('Pale line: the exact numbers. Blue: after rounding.'), bar('Size', b / 16, 'hit', (7 * b / 8).toFixed(1)), mut(`Gigabytes for 7 billion numbers. ${n.toLocaleString('en')} possible values each.`)); },
  q: ['Going from 16 bits to 4 bits makes the model…', ['Four times smaller', 'Four times smarter', 'Exactly the same size'], 0, '4 is a quarter of 16, so each number takes a quarter of the space.'],
  facts: ['Problem Step Result', 'Suitcase weight|40 kg|20 kg|10 kg', 'Fits on the plane|no|no|yes'],
  links: [HF('optimizing LLMs for speed and memory', 'docs/transformers/llm_tutorial_optimization')],
  story: { cast: { k: KA, m: ['model', 'c', 'Huge model'], s: ['server', 'f', 'Big computer'], p: ['box', 'd', 'Small laptop'] }, sc: [
    ['Too big to carry', 'Kabir wants to run a model on his laptop, but it only fits on a giant computer.', 'कबीर अपने लैपटॉप पर मॉडल चलाना चाहता है, पर वह सिर्फ़ बड़े कंप्यूटर में समाता है।', { on: 'kmsp', go: [['m', 'p', '14 GB']], say: { k: 'It will not fit!' } }],
    ['Round the numbers', 'Do we need 3.14159? Often 3.1 is enough. Rounded numbers take less space.', 'क्या 3.14159 चाहिए? अक्सर 3.1 काफ़ी है। गोल किए हुए नंबर कम जगह लेते हैं।', { on: 'kmsp', say: { m: '3.14159 → 3.1' }, hi: 'm' }],
    ['Small enough to travel', 'Now it fits on the laptop and answers almost as well as before.', 'अब वह लैपटॉप में समा जाता है और लगभग पहले जैसा ही जवाब देता है।', { on: 'kmsp', go: [['m', 'p', '3.5 GB']], say: { k: 'Works on my laptop!' }, hi: 'p' }] ] } },

{ id: 'distillation', g: 10, name: 'Knowledge distillation', hook: 'A big teacher trains a small, quick student.', init: { h: 'Only the answer', lv: 0 },
  steps: [
    ['Big is slow', 'A large model gives great answers but is slow and costly. Can a small one learn from it?', {}, 'बड़ा मॉडल अच्छे जवाब देता है, पर धीमा और महँगा है। क्या छोटा मॉडल उससे सीख सकता है?'],
    ['Copy the right answer', 'We could show the student only the correct label: “this is a dog”. That works, but it is a thin lesson.', { lv: 1 }, 'हम छात्र को सिर्फ़ सही जवाब दिखा सकते हैं: “यह कुत्ता है”। यह चलता है, पर सीख अधूरी रहती है।'],
    ['Copy the doubts too', 'The teacher says 80% dog, 18% wolf, 2% cat. Those extra numbers show that dogs look like wolves. That teaches much more.', { h: 'Answer and doubts', lv: 2 }, 'शिक्षक कहता है 80% कुत्ता, 18% भेड़िया, 2% बिल्ली। इन नंबरों से पता चलता है कि कुत्ता भेड़िये जैसा दिखता है। इससे बहुत ज़्यादा सीख मिलती है।'],
    ['A small, quick student', 'After many examples the student gets close to the teacher on this job, at a fraction of the cost.', { lv: 3 }, 'कई उदाहरणों के बाद छात्र इस काम में शिक्षक के क़रीब पहुँच जाता है, और ख़र्च बहुत कम होता है।'],
    ['Remember the limits', 'A student copies its teacher’s mistakes too. And check the rules: some companies do not allow training on their model’s answers.', { lv: 3 }, 'छात्र शिक्षक की ग़लतियाँ भी सीख लेता है। और नियम देख लो: कुछ कंपनियाँ अपने मॉडल के जवाबों से सिखाने की इजाज़त नहीं देतीं।'],
  ],
  ctl: [{ k: 'h', l: 'What the student sees', o: ['Only the answer', 'Answer and doubts'], set: { lv: 3 } }],
  view(s) { const l = L(s), full = s.h !== 'Only the answer', P = full ? [.8, .18, .02] : [1, 0, 0]; return V('<p class="big">A photo of a husky</p>', l ? ['Dog', 'Wolf', 'Cat'].map((n, i) => bar(n, P[i], i ? '' : 'hit')).join('') + mut('What the student is shown') : '', l > 2 ? bar('Teacher', .94) + bar('Student', full ? .9 : .82, 'hit') + mut('Example scores on the same test') : ''); },
  q: ['Why show the student the teacher’s doubts?', ['They show how things are alike', 'They make training slower', 'They hide the answer'], 0, 'Knowing that a husky is “a bit like a wolf” is a lesson a plain label cannot give.'],
  facts: ['Setup Step Result', 'Answers a minute|10|10|200', 'Quality|excellent|excellent|nearly as good'],
  links: [HF('knowledge distillation', 'learn/computer-vision-course/unit3/vision-transformers/knowledge-distillation')],
  story: { cast: { t: ['model', 'b', 'Big teacher'], s: ['bot', 'd', 'Small student'], q: ['crowd', 'a', 'Customers'], n: ['doc', 'f', 'Notes'] }, sc: [
    ['A long queue for one expert', 'The big expert is brilliant but slow, and the queue is long.', 'बड़ा विशेषज्ञ शानदार है पर धीमा, और क़तार लंबी है।', { on: 'qt', go: [['q', 't', '?']], say: { q: 'Still waiting…' } }],
    ['The expert teaches', 'So the expert trains a small assistant, sharing not only answers but also how sure it is.', 'इसलिए विशेषज्ञ एक छोटे सहायक को सिखाता है। वह जवाब के साथ यह भी बताता है कि उसे कितना यक़ीन है।', { on: 'qtsn', go: [['t', 'n', '80/18/2'], ['n', 's', 'learn']], hi: 's' }],
    ['The student helps everyone', 'Now the quick student handles most questions. The expert takes only the hardest ones.', 'अब तेज़ छात्र ज़्यादातर सवाल संभाल लेता है। विशेषज्ञ सिर्फ़ सबसे मुश्किल सवाल लेता है।', { on: 'qts', go: [['t', 's', 'hard?'], ['s', 't', 'hard']], say: { s: 'Next, please!' } }] ] } },

/* ================= Inside the transformer ================= */
{ id: 'multi-head-attention', g: 11, name: 'Multi-head attention', hook: 'Several readers, each looking for something else.', init: { h: 'Who did it?', lv: 0 },
  steps: [
    ['One look is not enough', '“Asha gave Kabir her old book.” To understand it, you must notice several things at once.', {}, '“Asha gave Kabir her old book.” इसे समझने के लिए एक साथ कई बातों पर ध्यान देना पड़ता है।'],
    ['Ask, match, take', 'Each word sends out a question. Every other word shows a label. When they match, its meaning is passed over. These are called query, key and value.', { lv: 1 }, 'हर शब्द एक सवाल भेजता है। बाकी शब्द अपना लेबल दिखाते हैं। मेल हो तो मतलब पहुँच जाता है। इन्हें query, key और value कहते हैं।'],
    ['Use several heads', 'A head is one such reader. One may link the giver to the action, another may link “her” to Asha.', { h: 'Whose is it?', lv: 2 }, 'हेड ऐसा ही एक पाठक है। एक देने वाले को काम से जोड़ सकता है, दूसरा “her” को Asha से।'],
    ['Then think it over', 'The heads’ findings are combined, and each word then passes through a small network. Attention plus that network is one block.', { h: 'What kind?', lv: 3 }, 'सारे हेड की बातें जोड़ी जाती हैं, फिर हर शब्द एक छोटे नेटवर्क से गुज़रता है। अटेंशन और यह नेटवर्क मिलकर एक ब्लॉक बनाते हैं।'],
    ['Stack the blocks', 'Models stack dozens of blocks. Real heads are learned, not named, and many do things we do not fully understand yet.', { h: 'Who did it?', lv: 3 }, 'मॉडल ऐसे दर्जनों ब्लॉक एक के ऊपर एक रखते हैं। असली हेड ख़ुद सीखे जाते हैं, और कई का काम हम अभी पूरी तरह नहीं समझते।'],
  ],
  ctl: [{ k: 'h', l: 'Look through one head', o: ['Who did it?', 'Whose is it?', 'What kind?'], set: { lv: 3 } }],
  view(s, w) { const W = ['Asha', 'gave', 'Kabir', 'her', 'old', 'book'], H = { 'Who did it?': [[1, 0], [1, 2]], 'Whose is it?': [[3, 0], [5, 3]], 'What kind?': [[5, 4]] }[s.h], C = { 'Who did it?': BLUE, 'Whose is it?': PINK, 'What kind?': '#5d7f36' }[s.h], X = (i) => (i + .5) * w / 6, l = L(s); return svg(w, (l ? H.map(([a, b]) => { const m = (X(a) + X(b)) / 2, h = 60 + Math.abs(a - b) * 34; return `<path d="M${X(a)} 200Q${m} ${200 - h * 1.7} ${X(b)} 200" fill="none" stroke="${C}" stroke-width="6" stroke-linecap="round"/>`; }).join('') : '') + W.map((x, i) => { const on = l && H.flat().includes(i); return `<rect x="${X(i) - w / 13}" y="204" width="${w / 6.5}" height="38" rx="9" fill="${on ? YEL : '#fff'}" stroke="${INK}" stroke-width="1.5"/>` + tx(X(i), 228, x, 'middle', w < 420 ? 'font-size:11px' : ''); }).join('') + tx(w / 2, 282, l ? `This head asks: ${s.h.toLowerCase()}` : 'Six words, many connections', 'middle', 'font-size:15px')); },
  q: ['Why use several attention heads?', ['Each can notice a different kind of link', 'To read the text backwards', 'To use less memory'], 0, 'One head might follow who did what while another follows which word “her” points to.'],
  facts: ['Setup Step Result', 'Clues noticed|0|3|3', 'Detectives|1|3|3'],
  links: [['3Blue1Brown: attention, step by step', 'https://www.3blue1brown.com/lessons/attention/'], HF('how transformers work', 'learn/llm-course/chapter1/4')],
  story: { cast: { s: ['doc', 'c', 'The sentence'], x: ['person', 'a', 'Detective Who', 'coral'], y: ['person', 'f', 'Detective Whose', 'blue'], z: ['person', 'h', 'Detective What', 'yellow'], b: ['model', 'd', 'Team brain'] }, sc: [
    ['One detective misses things', 'A detective reads a sentence once, looking only for who did it. The other clues slip past.', 'एक जासूस वाक्य को एक बार पढ़ता है और सिर्फ़ देखता है कि किसने किया। बाकी सुराग छूट जाते हैं।', { on: 'sx', go: [['s', 'x', 'who?']] }],
    ['Send a whole team', 'Now three detectives read the same sentence at the same time, each with their own question.', 'अब तीन जासूस एक ही वाक्य को एक साथ पढ़ते हैं, हर एक का अपना सवाल है।', { on: 'sxyz', go: [['s', 'x', 'who?'], ['s', 'y', 'whose?'], ['s', 'z', 'what?']], hi: 's' }],
    ['Put the clues together', 'They share what they found, and the team brain forms the full picture.', 'सब अपनी बात मिलाते हैं और पूरी तस्वीर बन जाती है।', { on: 'sxyzb', go: [['s', 'b', 'clues']], say: { b: 'Now I see!' } }] ] } },

{ id: 'positional-encoding', g: 11, name: 'Positional encoding', hook: 'How a model knows the order of words.', init: { o: 'Dog bites man', lv: 0 },
  steps: [
    ['A bag of words', 'Attention looks at all words at once. Without help, it cannot tell which came first.', {}, 'अटेंशन सारे शब्दों को एक साथ देखता है। बिना मदद के उसे पता नहीं चलता कि कौन पहले आया।'],
    ['Order changes meaning', '“Dog bites man” and “man bites dog” use the same words. Only the order is different.', { o: 'Man bites dog', lv: 1 }, '“Dog bites man” और “man bites dog” में शब्द एक जैसे हैं। फ़र्क़ सिर्फ़ क्रम का है।'],
    ['Stamp a position', 'So each word gets a mark for its place. Think of a clock hand that turns a bit more for each word.', { lv: 2 }, 'इसलिए हर शब्द पर उसकी जगह का निशान लगता है। घड़ी की सुई सोचो जो हर शब्द पर थोड़ा और घूमती है।'],
    ['Compare the hands', 'The angle between two hands shows how far apart the words are. This turning trick is called RoPE, and many modern models use it.', { o: 'Dog bites man', lv: 3 }, 'दो सुइयों के बीच का कोण बताता है कि शब्द कितने दूर हैं। घुमाने वाले इस तरीक़े को RoPE कहते हैं, और कई नए मॉडल इसे इस्तेमाल करते हैं।'],
    ['Swap the words', 'Change the order and watch the hands stay with the places, not the words. Long texts need special care with this.', { lv: 3 }, 'क्रम बदलो और देखो कि सुइयाँ शब्द के नहीं, जगह के साथ रहती हैं। लंबे टेक्स्ट में इसका ख़ास ध्यान रखना पड़ता है।'],
  ],
  ctl: [{ k: 'o', l: 'Sentence', o: ['Dog bites man', 'Man bites dog'], set: { lv: 3 } }],
  view(s, w) { const W = s.o.split(' '), l = L(s), X = (i) => w * (i + .5) / 3; return svg(w, W.map((x, i) => { const a = (i * 40 - 90) * Math.PI / 180; return `<rect x="${X(i) - 52}" y="30" width="104" height="46" rx="11" fill="${i === 0 ? YEL : '#fff'}" stroke="${INK}" stroke-width="2"/>` + tx(X(i), 59, x, 'middle', 'font-size:17px') + (l > 1 ? ci(X(i), 170, 44, '#fff', 1) + ln(X(i), 170, X(i) + 34 * Math.cos(a), 170 + 34 * Math.sin(a), PINK, 6) + ci(X(i), 170, 5, INK) + tx(X(i), 240, `place ${i + 1}`) : ''); }).join('') + tx(w / 2, 292, l < 1 ? 'Without positions these are just three loose words' : l > 2 ? 'One step apart is always the same turn' : W[0] === 'Dog' ? 'A normal day' : 'Front-page news!', 'middle', 'font-size:14px')); },
  q: ['What does a positional encoding add?', ['The place of each word', 'The meaning of each word', 'The language'], 0, 'Attention by itself has no sense of order, so the position has to be added.'],
  facts: ['Problem Step Result', 'Order known|no|yes|yes', 'Message|a jumble|numbered|clear'],
  links: [HF('positions and long texts', 'docs/transformers/llm_tutorial_optimization')],
  story: { cast: { p: A, m: ['mailbox', 'b', 'Post'], c: ['crates', 'c', 'Loose pages'], k: ['person', 'd', 'Kabir', 'blue'] }, sc: [
    ['A letter in pieces', 'Asha posts a letter as loose pages. They arrive mixed up, and the story makes no sense.', 'आशा चिट्ठी के पन्ने अलग-अलग भेजती है। वे मिल-जुलकर पहुँचते हैं और कहानी समझ नहीं आती।', { on: 'pmk', go: [['m', 'k', 'pages']], say: { k: 'Which page is first?' } }],
    ['Number the pages', 'Next time she writes a number on each page. That is all it takes.', 'अगली बार वह हर पन्ने पर नंबर लिख देती है। बस इतना ही चाहिए।', { on: 'pmck', go: [['p', 'm', '1, 2, 3']], hi: 'c' }],
    ['Any order will do', 'Now the pages can arrive together in any order, and Kabir still reads them correctly.', 'अब पन्ने किसी भी क्रम में एक साथ आएँ, कबीर उन्हें सही पढ़ लेता है।', { on: 'pmck', go: [['c', 'k', '1, 2, 3']], say: { k: 'Now it makes sense' } }] ] } },

{ id: 'mixture-of-experts', g: 11, name: 'Mixture of experts', hook: 'A huge model that only wakes the parts it needs.', init: { t: 'A maths question', lv: 0 },
  steps: [
    ['Everyone works on everything', 'In a normal model, every part works on every word. Bigger models know more, but each word costs more.', {}, 'साधारण मॉडल में हर हिस्सा हर शब्द पर काम करता है। बड़ा मॉडल ज़्यादा जानता है, पर हर शब्द महँगा पड़ता है।'],
    ['Split it into experts', 'Instead of one large network, put many smaller ones side by side, here eight. Each one is called an expert, and the whole thing a mixture of experts.', { lv: 1 }, 'एक बड़े नेटवर्क की जगह कई छोटे नेटवर्क साथ-साथ रखो, यहाँ आठ। हर एक को एक्सपर्ट कहते हैं, और पूरी चीज़ को मिक्सचर ऑफ़ एक्सपर्ट्स।'],
    ['Two are chosen', 'For each word, a small helper chooses the two experts that fit best. This helper is called the router. The other six rest.', { lv: 2 }, 'हर शब्द के लिए एक छोटा सहायक सबसे सही दो एक्सपर्ट चुनता है। इस सहायक को राउटर कहते हैं। बाकी छह आराम करते हैं।'],
    ['Big brain, small bill', 'The model has the knowledge of eight experts but does the work of two. All eight must still fit in memory.', { lv: 3 }, 'मॉडल के पास आठ का ज्ञान है पर मेहनत दो जितनी। फिर भी आठों को मेमरी में रखना पड़ता है।'],
    ['Try other words', 'See the choice change. Real experts are not neat subjects like these. They are learned and often hard to describe.', { lv: 3 }, 'दूसरा विषय चुनकर देखो। असली एक्सपर्ट ऐसे साफ़ विषयों में नहीं बँटे होते। वे ख़ुद सीखे जाते हैं और अक्सर समझाना मुश्किल होता है।'],
  ],
  ctl: [{ k: 't', l: 'What comes in', o: ['A maths question', 'A poem', 'Some code'], set: { lv: 3 } }],
  view(s) { const l = L(s), P = { 'A maths question': [1, 6], 'A poem': [0, 4], 'Some code': [3, 6] }[s.t], n = l < 2 ? 8 : 2; return V(say(s.t, 'me'), l < 1 ? doc('<b>One big network</b>', 'all working', 'on') : `<div class="words">${Array.from({ length: 8 }, (_, i) => chip(`Expert ${i + 1}`, l < 2 ? 'y' : P.includes(i) ? 'y' : '', l < 2 ? 'waiting' : P.includes(i) ? 'working' : 'resting')).join('')}</div>`, l > 2 ? bar('Knows', 1, '', '8') + bar('Works', n / 8, 'hit', n) : ''); },
  q: ['What does the router do?', ['Picks which experts work on each word', 'Connects to the internet', 'Deletes unused experts'], 0, 'Only the chosen experts do any work, which keeps the cost per word low.'],
  facts: ['Problem Step Result', 'Doctors in the hospital|1|8|8', 'Doctors per patient|1|2|2'],
  links: [HF('mixture of experts explained', 'blog/moe')],
  story: { cast: { p: ['person', 'a', 'Patient', 'yellow'], r: ['bot', 'b', 'Reception'], x: ['person', 'f', 'Heart doctor', 'coral'], y: ['person', 'd', 'Eye doctor', 'blue'], z: ['person', 'h', 'Skin doctor', 'teal'] }, sc: [
    ['One doctor for everything', 'A single doctor who must know everything is very slow to train and always busy.', 'एक ही डॉक्टर जिसे सब कुछ आना चाहिए, उसे तैयार करने में बहुत समय लगता है और वह हमेशा व्यस्त रहता है।', { on: 'px', go: [['p', 'x', 'help']], say: { x: 'Too many patients!' } }],
    ['Specialists and a reception', 'The hospital hires several specialists. Reception decides who should see each patient.', 'अस्पताल कई विशेषज्ञ रखता है। रिसेप्शन तय करता है कि किस मरीज़ को कौन देखेगा।', { on: 'prxyz', go: [['p', 'r', 'eyes'], ['r', 'y', 'eyes']], hi: 'r' }],
    ['Only the right ones work', 'The hospital knows a lot, but each patient needs only one or two doctors.', 'अस्पताल बहुत कुछ जानता है, पर हर मरीज़ को सिर्फ़ एक-दो डॉक्टर चाहिए।', { on: 'prxyz', say: { p: 'So quick!', x: 'Free for now' }, hi: 'y' }] ] } },

{ id: 'kv-cache', g: 11, name: 'KV cache', hook: 'Why chatbots speed up after the first word.', init: { n: 1, c: 'No cache' },
  steps: [
    ['Reading it all again', 'To write each new word, a model needs every earlier word. Without a memory it would redo all that work each time.', { n: 3 }, 'हर नया शब्द लिखने के लिए मॉडल को पहले के सारे शब्द चाहिए। याद न रखे तो हर बार सारी मेहनत दोहरानी पड़ेगी।'],
    ['The work piles up', 'Word 8 means redoing 8 words. Add it up: 36 pieces of work for just 8 words.', { n: 8 }, 'आठवें शब्द पर आठ शब्दों की मेहनत फिर से। कुल जोड़ो तो सिर्फ़ 8 शब्दों के लिए 36 बार काम।'],
    ['Keep your notes', 'A KV cache saves the notes, called keys and values, made for each earlier word.', { c: 'KV cache' }, 'KV कैश हर पुराने शब्द के नोट्स, यानी keys और values, संभालकर रखता है।'],
    ['Only the new word', 'Now each step handles just one new word and looks up the rest: 8 pieces of work instead of 36.', {}, 'अब हर क़दम पर सिर्फ़ एक नया शब्द संभालना है, बाकी नोट्स से मिल जाता है: 36 की जगह 8 बार काम।'],
    ['The price is memory', 'The notes take space, and long chats need a lot. That is one reason very long conversations cost more.', { n: 12 }, 'नोट्स जगह लेते हैं और लंबी चैट में बहुत जगह चाहिए। लंबी बातचीत महँगी होने का यह एक कारण है।'],
  ],
  ctl: [{ k: 'n', l: 'Words written', a: 1, b: 12, s: 1 }, { k: 'c', l: 'Method', o: ['No cache', 'KV cache'] }],
  view(s) { const n = R(s.n), k = s.c === 'KV cache', W = k ? n : n * (n + 1) / 2; return V(`<div class="words">${Array.from({ length: n }, (_, i) => chip(i + 1, i === n - 1 ? 'y' : k ? 'ok' : 'p', i === n - 1 ? 'new' : k ? 'saved' : 'redone')).join('')}</div>`, bar('Work', W / 78, 'hit', W), bar('Memory', k ? n / 12 : .02, '', k ? n : 0), mut(k ? 'Green words come from the notes. Only the yellow one is new work.' : 'Every pink word is worked out again for each new word.')); },
  q: ['What does a KV cache trade away for speed?', ['Memory', 'Correctness', 'Language'], 0, 'The saved notes fill memory, and they grow with every word in the conversation.'],
  facts: ['Problem Idea Result', 'Pages reread|all|0|0', 'Notebook|none|started|filling up'],
  links: [HF('KV cache from scratch', 'blog/kv-cache')],
  story: { cast: { p: ['person', 'a', 'Student', 'blue'], b: ['books', 'h', 'Long book'], n: ['doc', 'f', 'Notes'], e: ['doc', 'd', 'Essay'] }, sc: [
    ['Rereading the whole book', 'A student writes an essay. Before every new word, he rereads the entire book. It takes forever.', 'एक छात्र निबंध लिख रहा है। हर नए शब्द से पहले वह पूरी किताब फिर से पढ़ता है। इसमें बहुत समय लगता है।', { on: 'pb', go: [['b', 'p', 'again']], say: { p: 'From page one…' } }],
    ['Take notes once', 'Then he has an idea: read it once and keep notes on each page.', 'फिर उसे एक विचार आता है: एक बार पढ़ो और हर पन्ने के नोट्स रख लो।', { on: 'pbn', go: [['b', 'n', 'notes']], hi: 'n' }],
    ['Now it flows', 'For each new word he glances at the notes. Writing is quick, but the notebook keeps growing.', 'अब हर नए शब्द के लिए वह नोट्स देख लेता है। लिखना तेज़ है, पर कॉपी मोटी होती जाती है।', { on: 'pbne', go: [['n', 'p', 'look'], ['p', 'e', 'word']], say: { p: 'Much faster!' } }] ] } },

/* ================= Advanced RAG ================= */
{ id: 'chunking', g: 12, name: 'Chunking', hook: 'Cut documents so the pieces still make sense.', init: { c: 4, m: 'By length', lv: 0 },
  steps: [
    ['One long page', 'A search works better on small pieces than on whole documents. But where should you cut?', {}, 'पूरे दस्तावेज़ की जगह छोटे टुकड़ों पर खोज बेहतर चलती है। पर कहाँ काटें?'],
    ['Cut every few words', 'The simple way is to cut by length. But a sentence can be split, and “it” may lose what it refers to.', { lv: 1 }, 'आसान तरीक़ा है लंबाई से काटना। पर वाक्य बीच में कट सकता है और “it” का मतलब खो सकता है।'],
    ['Too small or too big', 'Tiny pieces lose their meaning. Huge pieces hide the answer among other things.', { c: 2 }, 'बहुत छोटे टुकड़ों का मतलब खो जाता है। बहुत बड़े टुकड़ों में जवाब छिप जाता है।'],
    ['Cut at natural breaks', 'Cut at the ends of sentences or sections instead. Each piece is then a complete thought.', { m: 'By sentence' }, 'इसकी जगह वाक्य या भाग के अंत पर काटो। तब हर टुकड़ा एक पूरी बात होता है।'],
    ['Add a label', 'Put the page title on each piece, so it still makes sense by itself. Try both methods and different sizes.', { lv: 2 }, 'हर टुकड़े पर पन्ने का शीर्षक लगा दो, ताकि वह अकेले भी समझ आए। दोनों तरीक़े और अलग-अलग आकार आज़माओ।'],
  ],
  ctl: [{ k: 'm', l: 'Where to cut', o: ['By length', 'By sentence'], set: { lv: 1 } }, { k: 'c', l: 'Words in each piece (by length)', a: 2, b: 12, s: 1 }],
  view(s) { const T = ['The blue kettle has a two-year guarantee.', 'It covers the lid and the handle.', 'Returns take five days.'], W = T.join(' ').split(' '), l = L(s), n = Math.max(2, R(s.c)), P = !l ? [T.join(' ')] : s.m === 'By sentence' ? T : Array.from({ length: Math.ceil(W.length / n) }, (_, i) => W.slice(i * n, i * n + n).join(' ')); return V(...P.map((p) => doc((l > 1 ? '<b>[Kettle guide]</b> ' : '') + esc(p), undefined, l && /[.]$/.test(p) && /^[A-Z]/.test(p) ? 'good' : '')), mut(l ? `${P.length} pieces. Green pieces are whole sentences.` : `One document, ${W.length} words`)); },
  q: ['What is wrong with very small pieces?', ['They lose their meaning', 'They cost too much', 'They are always wrong'], 0, 'A piece such as “the lid and” matches nothing useful, because its context is gone.'],
  facts: ['Problem Step Result', 'Pieces|1 huge|random bits|neat steps', 'Easy to find|no|no|yes'],
  links: [HF('advanced RAG, including chunking', 'learn/cookbook/en/advanced_rag')],
  story: { cast: { p: RI, b: ['books', 'c', 'Cookbook'], k: ['tools', 'f', 'Scissors'], c: ['crates', 'd', 'Recipe cards'] }, sc: [
    ['A cookbook is hard to search', 'Riya needs one tip from a 500-page cookbook. She wants to cut it into cards.', 'रिया को 500 पन्नों की किताब से एक ही बात चाहिए। वह उसे कार्डों में काटना चाहती है।', { on: 'pb', say: { p: 'It is in here somewhere…' } }],
    ['Careless cutting', 'She cuts every ten centimetres. One card says “bake for”, and the next says “20 minutes”.', 'वह हर दस सेंटीमीटर पर काटती है। एक कार्ड पर लिखा है “इतनी देर पकाओ” और अगले पर “20 मिनट”।', { on: 'pbkc', go: [['b', 'c', 'snip']], say: { c: '…bake for' } }],
    ['Cut between the recipes', 'Then she cuts between the steps and writes the recipe’s name on each card. Now every card makes sense.', 'फिर वह चरणों के बीच काटती है और हर कार्ड पर रेसिपी का नाम लिखती है। अब हर कार्ड समझ आता है।', { on: 'pbkc', go: [['b', 'c', 'step 1']], say: { p: 'Found it!' }, hi: 'c' }] ] } },

{ id: 'vector-index', g: 12, name: 'Vector index (HNSW)', hook: 'Find the nearest meaning among millions, quickly.', init: { k: 0 },
  steps: [
    ['Millions of dots', 'Each document piece is a dot on a map of meaning. Your question, the star, is a dot too. Which is nearest?', {}, 'दस्तावेज़ का हर टुकड़ा मतलब के नक्शे पर एक बिंदु है। तुम्हारा सवाल, यानी तारा, भी एक बिंदु है। सबसे पास कौन है?'],
    ['Do not check them all', 'Measuring every distance is exact, but slow with millions. So we link each dot to its neighbours, like roads.', { k: 1 }, 'हर दूरी नापना सटीक है, पर लाखों में बहुत धीमा। इसलिए हर बिंदु को उसके पड़ोसियों से जोड़ देते हैं, जैसे सड़कें।'],
    ['Take the motorway first', 'Start with a few long links that cross the map in big jumps.', { k: 2 }, 'पहले कुछ लंबी कड़ियों से शुरू करो जो नक्शे को बड़ी छलांगों में पार करती हैं।'],
    ['Then the small streets', 'Near the target, switch to short links and keep moving closer until nothing nearer is left.', { k: 4 }, 'मंज़िल के पास पहुँचकर छोटी कड़ियों पर आ जाओ और तब तक पास जाओ जब तक उससे पास कोई न बचे।'],
    ['Quick, almost always right', 'Walk through it yourself. This is how HNSW works. It may sometimes miss the very best dot, but it is far faster.', { k: 0 }, 'ख़ुद चलकर देखो। HNSW ऐसे ही काम करता है। कभी-कभी सबसे अच्छा बिंदु छूट सकता है, पर यह बहुत तेज़ है।'],
  ],
  ctl: [{ k: 'k', l: 'Hops made', a: 0, b: 4, s: 1 }],
  view(s, w) { const D = Array.from({ length: 34 }, (_, i) => [.04 + .92 * rnd(i + 3), .05 + .82 * rnd(i + 90)]), P = [[.06, .84], [.36, .5], [.66, .36], [.78, .24], [.86, .17]], Q = [.9, .12], k = R(s.k), X = (p) => 12 + p[0] * (w - 24), Y = (p) => 8 + p[1] * 270; return svg(w, D.map((p) => ci(X(p), Y(p), 6, '#b7aa92')).join('') + P.slice(1).map((p, i) => k > i ? ln(X(P[i]), Y(P[i]), X(p), Y(p), i < 2 ? BLUE : '#5d7f36', i < 2 ? 7 : 4) : k ? ln(X(P[i]), Y(P[i]), X(p), Y(p), LINE, 2, 1) : '').join('') + P.map((p, i) => ci(X(p), Y(p), i === k ? 12 : 8, i === k ? YEL : i < k ? BLUE : '#b7aa92', i === k)).join('') + `<path d="M${X(Q)} ${Y(Q) - 14}l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="${PINK}" stroke="${INK}" stroke-width="1.5"/>` + tx(w / 2, 308, k > 3 ? 'Nearest found after 4 hops' : `${k} hops so far. Checking them all: 39`, 'middle', 'font-size:14px')); },
  q: ['What does a vector index give up for speed?', ['A small chance of missing the best match', 'All of its data', 'The meaning of words'], 0, 'It is an approximate search: nearly always right, and far quicker than checking everything.'],
  facts: ['Problem Step Result', 'Distance left|900 km|50 km|0 km', 'Doors knocked on|0|0|3'],
  links: [HF('advanced RAG and nearest neighbours', 'learn/cookbook/en/advanced_rag'), ['HNSW paper', 'https://arxiv.org/abs/1603.09320']],
  story: { cast: { p: KA, m: ['map', 'c', 'Whole country'], g: ['gate', 'f', 'Motorway'], h: ['shop', 'd', 'Friend’s house'] }, sc: [
    ['Find one house', 'Kabir must find a friend’s house somewhere in the country. Knocking on every door is hopeless.', 'कबीर को पूरे देश में एक दोस्त का घर ढूँढना है। हर दरवाज़ा खटखटाना नामुमकिन है।', { on: 'pmh', say: { p: 'Millions of doors!' } }],
    ['Motorway first', 'He takes the motorway to the right city. A few big jumps bring him close.', 'वह हाईवे से सही शहर पहुँचता है। कुछ बड़ी छलांगें उसे पास ले आती हैं।', { on: 'pmgh', go: [['p', 'g', 'fast']], hi: 'g' }],
    ['Then the small streets', 'Now he follows smaller and smaller streets to the right door.', 'अब वह छोटी-छोटी गलियों से सही दरवाज़े तक पहुँच जाता है।', { on: 'pmgh', go: [['g', 'h', 'near']], say: { h: 'You found me!' } }] ] } },

{ id: 'reranking', g: 12, name: 'Hybrid search and reranking', hook: 'Search in two ways, then read the best results carefully.', init: { m: 'Words', lv: 0 },
  steps: [
    ['Two kinds of search', 'You ask: “error E42 on my kettle”. Keyword search matches exact words. Meaning search matches ideas.', {}, 'तुम पूछते हो: “error E42 on my kettle”। शब्द वाली खोज एक जैसे शब्द देखती है। मतलब वाली खोज विचार देखती है।'],
    ['Each has a blind spot', 'Meaning search may miss the exact code E42. Keyword search may miss a page that says “fault” instead of “error”.', { m: 'Meaning', lv: 1 }, 'मतलब वाली खोज से E42 कोड छूट सकता है। शब्द वाली खोज से वह पन्ना छूट सकता है जिसमें error की जगह fault लिखा है।'],
    ['Use both', 'So run both searches and join the two lists. Then fewer good pages are missed. This is called hybrid search.', { m: 'Both' }, 'इसलिए दोनों खोज चलाओ और दोनों सूचियाँ जोड़ दो। तब कम अच्छे पन्ने छूटते हैं। इसे हाइब्रिड सर्च कहते हैं।'],
    ['Then rerank', 'A slower, more careful model then reads the question together with each page found, and puts the best on top. This is called reranking.', { m: 'Both, reranked' }, 'फिर एक धीमा, ज़्यादा सावधान मॉडल सवाल को हर मिले हुए पन्ने के साथ पढ़ता है, और सबसे अच्छे को ऊपर रखता है। इसे रीरैंकिंग कहते हैं।'],
    ['Compare all four', 'Watch where the right page lands. We rerank only the top few, because reading everything carefully is too slow.', {}, 'चारों की तुलना करो और देखो सही पन्ना कहाँ आता है। हम सिर्फ़ ऊपर के कुछ पन्ने दोबारा जाँचते हैं, क्योंकि सब पढ़ना बहुत धीमा है।'],
  ],
  ctl: [{ k: 'm', l: 'Search method', o: ['Words', 'Meaning', 'Both', 'Both, reranked'], set: { lv: 1 } }],
  view(s) { const P = { a: 'E42 on the kettle: clean the sensor', b: 'E42 toaster recall', c: 'My kettle shows a fault', d: 'Choosing a kettle' }, O = { Words: 'bad', Meaning: 'cda', Both: 'bcad', 'Both, reranked': 'acbd' }[s.m]; return V(say('Error E42 on my kettle', 'me'), ...[...O].map((k, i) => doc(`${i + 1}. ${P[k]}`, k === 'a' ? 'best' : '', k === 'a' ? 'on' : '')), mut(`The best page is at number ${O.indexOf('a') + 1}. A made-up example.`)); },
  q: ['Why not use the careful reranker on every document?', ['It would be too slow', 'It cannot read', 'It only knows kettles'], 0, 'It reads each candidate closely, so we first use quick searches to narrow the list.'],
  facts: ['Problem Step Result', 'Applicants|1,000|20|3', 'Read carefully|0|0|20'],
  links: [HF('advanced RAG and reranking', 'learn/cookbook/en/advanced_rag')],
  story: { cast: { c: ['crowd', 'a', 'Applicants'], w: ['bot', 'b', 'Keyword check'], m: ['bot', 'h', 'Skills check'], j: ['person', 'c', 'Manager', 'coral'], k: ['person', 'd', 'Best person', 'blue'] }, sc: [
    ['A thousand applications', 'One job, a thousand applicants. The manager cannot interview everyone.', 'एक नौकरी, हज़ार लोग। मैनेजर सबका इंटरव्यू नहीं ले सकती।', { on: 'cj', say: { j: 'I need a shortlist' } }],
    ['Two quick checks', 'One helper looks for exact words. Another looks for similar skills. Together they pick twenty.', 'एक सहायक ठीक वही शब्द देखता है। दूसरा मिलते-जुलते हुनर देखता है। दोनों मिलकर बीस लोग चुनते हैं।', { on: 'cwmj', go: [['c', 'w', 'words'], ['c', 'm', 'skills']], hi: 'wm' }],
    ['One careful interview', 'Now the manager talks to just those twenty and finds the best one.', 'अब मैनेजर सिर्फ़ उन्हीं बीस से बात करती है और सबसे अच्छे को ढूँढ लेती है।', { on: 'cwmjk', go: [['w', 'j', '20'], ['j', 'k', 'hired']], say: { j: 'You are perfect!' } }] ] } },

{ id: 'rag-evaluation', g: 12, name: 'Testing a RAG system', hook: 'Three questions that show what went wrong.', init: { c: 'Good answer', lv: 0 },
  steps: [
    ['“It feels fine” is not a test', 'Your RAG bot gives good answers in the demo. How do you know it is right most of the time?', {}, 'डेमो में तुम्हारा RAG बॉट अच्छा जवाब देता है। कैसे पता चले कि वह ज़्यादातर सही है?'],
    ['Check 1: the right pages?', 'Did the search bring back pages that can answer the question? If not, fix the search.', { lv: 1, c: 'Wrong page' }, 'पहली जाँच: क्या खोज सही पन्ने लाई? नहीं, तो खोज ठीक करो।'],
    ['Check 2: is it true to them?', 'Is every claim in the answer supported by those pages? If not, the model made something up.', { lv: 2, c: 'Made up' }, 'दूसरी जाँच: क्या जवाब की हर बात उन पन्नों में है? नहीं, तो मॉडल ने कुछ गढ़ा है।'],
    ['Check 3: does it answer?', 'An answer can be true and still miss the question.', { lv: 3, c: 'Off topic' }, 'तीसरी जाँच: क्या यह सवाल का जवाब है? जवाब सच होकर भी सवाल से हटकर हो सकता है।'],
    ['Find the broken part', 'Compare the four cases. Run the same checks on a fixed list of questions every time you change something.', { c: 'Good answer', lv: 3 }, 'चारों मामलों की तुलना करो। कुछ भी बदलो तो सवालों की एक तय सूची पर यही जाँच दोहराओ।'],
  ],
  ctl: [{ k: 'c', l: 'Case', o: ['Good answer', 'Wrong page', 'Made up', 'Off topic'], set: { lv: 3 } }],
  view(s) { const C = { 'Good answer': ['Returns: 30 days.', 'You can return it within 30 days.', 1, 1, 1], 'Wrong page': ['We are hiring bakers.', 'I could not find the return policy.', 0, 1, 0], 'Made up': ['Returns: 30 days.', 'You have 90 days and a free gift.', 1, 0, 1], 'Off topic': ['Returns: 30 days. Keep the box.', 'Please keep the box.', 1, 1, 0] }[s.c], l = L(s); return V(say('How long do I have to return this?', 'me'), doc(`<b>Page found:</b> ${C[0]}`), say(C[1]), ...['Right pages?', 'True to the pages?', 'Answers the question?'].slice(0, l).map((t, i) => doc(t, C[2 + i] ? 'yes' : 'no', C[2 + i] ? 'good' : 'badd'))); },
  q: ['The right page was found, but the answer says something that is not in it. What failed?', ['The search', 'The model made it up', 'The question'], 1, 'The search did its job. The answer was not grounded in the page, so work on the prompt or the model.'],
  facts: ['Problem Step Result', 'Complaints|many|many|few', 'We know why|no|yes|yes'],
  links: [HF('RAG evaluation', 'learn/cookbook/en/rag_evaluation')],
  story: { cast: { c: ['person', 'a', 'Guest', 'blue'], w: ['bot', 'b', 'Waiter'], k: ['oven', 'd', 'Kitchen'], i: ['person', 'f', 'Inspector', 'coral'] }, sc: [
    ['The guest is unhappy', 'A guest complains about his dinner. But whose fault was it?', 'एक मेहमान खाने की शिकायत करता है। पर ग़लती किसकी थी?', { on: 'cwk', go: [['k', 'w', 'soup']], say: { c: 'This is not right!' } }],
    ['Check each part', 'The inspector asks three things. Did the waiter bring the right dish? Was it made as the recipe says? Was it what the guest ordered?', 'इंस्पेक्टर तीन बातें पूछती है। क्या वेटर सही पकवान लाया? क्या वह रेसिपी के हिसाब से बना? क्या मेहमान ने यही माँगा था?', { on: 'cwki', say: { i: 'Three questions…' }, hi: 'i' }],
    ['Fix the right thing', 'The waiter had picked up the wrong plate. The kitchen was fine all along.', 'वेटर ग़लत प्लेट उठा लाया था। रसोई तो बिल्कुल ठीक थी।', { on: 'cwki', go: [['w', 'c', 'pasta']], say: { c: 'Perfect!' } }] ] } },

/* ================= Agents and AI security ================= */
{ id: 'agent-memory', g: 13, name: 'Agent memory', hook: 'What an agent keeps for now, and what it keeps for good.', init: { n: 1, m: 'Desk only' },
  steps: [
    ['The desk: short-term', 'What the agent is working on sits in its context window, like papers on a desk. It is quick, but small.', {}, 'एजेंट जिस पर काम कर रहा है वह context window में रहता है, जैसे मेज़ पर काग़ज़। यह तेज़ है, पर छोटा।'],
    ['When the desk is full', 'New papers push old ones off. The agent forgets what you told it last week.', { n: 6 }, 'नए काग़ज़ पुराने को गिरा देते हैं। पिछले हफ़्ते की बात एजेंट भूल जाता है।'],
    ['The cabinet: long-term', 'So it writes important facts into a store outside the model, such as a file or a database.', { m: 'Desk and cabinet' }, 'इसलिए वह ज़रूरी बातें मॉडल के बाहर रखता है, जैसे किसी फ़ाइल या डेटाबेस में।'],
    ['Fetch only what helps', 'Before answering, it looks up the few notes that matter now and puts them back on the desk.', {}, 'जवाब देने से पहले वह सिर्फ़ काम के नोट्स ढूँढकर मेज़ पर वापस रखता है।'],
    ['Choose what to keep', 'Remember too much and it gets messy. Good agents save useful facts, fix old ones and let you see and delete them.', { n: 8 }, 'बहुत ज़्यादा याद रखो तो सब उलझ जाता है। अच्छे एजेंट काम की बातें रखते हैं, पुरानी सुधारते हैं और तुम्हें देखने और मिटाने देते हैं।'],
  ],
  ctl: [{ k: 'n', l: 'Messages so far', a: 1, b: 8, s: 1 }, { k: 'm', l: 'Memory', o: ['Desk only', 'Desk and cabinet'] }],
  view(s) { const T = ['I am allergic to nuts', 'Book a table', 'Move it to 8 pm', 'Thanks!', 'What is the weather?', 'Play some music', 'Set an alarm', 'Suggest a snack'], n = R(s.n), k = s.m !== 'Desk only', on = n < 5; return V(`<div class="words">${T.slice(0, n).map((t, i) => chip(t, i >= n - 4 ? 'y' : 'gone')).join('')}</div>`, mut('Yellow messages are on the desk. It holds four.'), k ? doc('<b>Cabinet:</b> allergic to nuts', 'saved', 'good') : '', say('Can I have a peanut biscuit?', 'me'), say(on || k ? 'No, you told me you are allergic to nuts.' : 'Sure, enjoy!', on || k ? 'ok' : 'no')); },
  q: ['Where does long-term memory live?', ['Outside the model, in a store it can search', 'In the last message', 'In the model’s name'], 0, 'The model itself does not change. The agent saves notes elsewhere and fetches them when needed.'],
  facts: ['Setup Problem Fix', 'Remembers the nuts|yes|no|yes', 'Notes kept|0|0|1'],
  links: [['Anthropic: the components of agent memory', 'https://www.anthropic.com/research/components-of-agent-memory']],
  story: { cast: { p: A, b: ['bot', 'c', 'Assistant'], d: ['desk', 'f', 'Small desk'], c: ['shelf', 'd', 'Cabinet'] }, sc: [
    ['An important fact', 'Asha tells her assistant that she is allergic to nuts. It puts the note on its desk.', 'आशा सहायक को बताती है कि उसे मूँगफली से एलर्जी है। वह पर्ची मेज़ पर रख लेता है।', { on: 'pbd', go: [['p', 'b', 'no nuts'], ['b', 'd', 'note']] }],
    ['It falls off the desk', 'A busy week goes by. New papers cover the desk and the note is gone.', 'एक व्यस्त हफ़्ता बीतता है। नए काग़ज़ों से मेज़ भर जाती है और वह पर्ची खो जाती है।', { on: 'pbd', say: { b: 'A peanut biscuit?', p: 'Did you forget?!' }, hi: 'd' }],
    ['File what matters', 'Now it files important facts in a cabinet and checks there first.', 'अब वह ज़रूरी बातें अलमारी में रखता है और पहले वहीं देखता है।', { on: 'pbdc', go: [['c', 'b', 'no nuts']], say: { b: 'No nuts for you!' }, hi: 'c' }] ] } },

{ id: 'multi-agent', g: 13, name: 'Multi-agent teams', hook: 'One agent plans, several others do the work.', init: { a: 1 },
  steps: [
    ['One agent, a big job', 'You ask for a report on six cities. One agent visits them one after another.', {}, 'तुम छह शहरों की रिपोर्ट माँगते हो। एक एजेंट बारी-बारी से सबको देखता है।'],
    ['A leader and helpers', 'A lead agent splits the job and gives each helper one clear part.', { a: 3 }, 'एक मुख्य एजेंट काम बाँटता है और हर सहायक को एक साफ़ हिस्सा देता है।'],
    ['They work side by side', 'Helpers work at the same time, each with a clean desk. The leader then joins their findings.', { a: 6 }, 'सहायक एक साथ काम करते हैं, हर एक की अपनी साफ़ मेज़ है। फिर मुख्य एजेंट सबकी बातें जोड़ता है।'],
    ['It costs more', 'Every helper reads and writes tokens, so the bill grows. Use a team only when the job really splits into parts.', {}, 'हर सहायक टोकन ख़र्च करता है, इसलिए बिल बढ़ता है। टीम तभी बनाओ जब काम सच में हिस्सों में बँटता हो।'],
    ['Pick the team size', 'Slide it. More helpers save time, until the leader spends it all on organising.', { a: 4 }, 'टीम का आकार बदलो। ज़्यादा सहायक समय बचाते हैं, पर एक हद के बाद सारा समय उन्हें संभालने में जाता है।'],
  ],
  ctl: [{ k: 'a', l: 'Helpers', a: 1, b: 6, s: 1 }],
  view(s) { const a = R(s.a), C = ['Paris', 'Delhi', 'Tokyo', 'Cairo', 'Lima', 'Rome'], t = Math.ceil(6 / a) * 5 + (a > 1 ? 1 + a : 0), k = 6 * 2 + (a > 1 ? 4 + a * 3 : 0); return V(a > 1 ? doc('<b>Lead agent</b>', 'plans and joins', 'on') : '', `<div class="mx">${Array.from({ length: a }, (_, i) => `<div><b style="font-size:13px">Helper ${i + 1}</b>${C.filter((_, j) => j % a === i).join(', ')}</div>`).join('')}</div>`, bar('Minutes', t / 32, '', t), bar('Tokens', k / 36, 'hit', `${k}k`), mut('Example numbers')); },
  q: ['When does a team of agents make sense?', ['When the job splits into separate parts', 'For every question', 'When money is tight'], 0, 'Parallel helpers shine on wide jobs, but they use more tokens than one agent.'],
  facts: ['Problem Step Result', 'People working|1|4|4', 'Days needed|12|3|3'],
  links: [['Anthropic: a multi-agent research system', 'https://www.anthropic.com/research/multi-agent-research-system']],
  story: { cast: { r: RI, l: ['bot', 'c', 'Lead agent'], x: ['bot', 'f', 'Venue helper'], y: ['bot', 'd', 'Food helper'], z: ['bot', 'h', 'Music helper'] }, sc: [
    ['Planning a wedding alone', 'Riya asks one agent to plan a wedding: venue, food and music. It does them one at a time.', 'रिया एक एजेंट से शादी की तैयारी करवाती है: जगह, खाना और संगीत। वह एक-एक करके करता है।', { on: 'rl', go: [['r', 'l', 'plan it']], say: { l: 'This may take a while' } }],
    ['Call in a team', 'The lead agent brings in three helpers and gives each a clear job.', 'मुख्य एजेंट तीन सहायक बुलाता है और हर एक को साफ़ काम देता है।', { on: 'rlxyz', go: [['l', 'x', 'venue'], ['l', 'y', 'food'], ['l', 'z', 'music']], hi: 'l' }],
    ['Bring it together', 'They work side by side and report back. The leader turns it into one plan.', 'वे साथ-साथ काम करके जानकारी लाते हैं। मुख्य एजेंट सबको जोड़कर एक योजना बनाता है।', { on: 'rlxyz', go: [['x', 'l', 'hall'], ['y', 'l', 'menu'], ['z', 'l', 'band'], ['l', 'r', 'plan']], say: { r: 'Wonderful!' } }] ] } },

{ id: 'agent-permissions', g: 13, name: 'Permissions and sandboxes', hook: 'Give an agent only the keys it needs.', init: { p: 'All keys', lv: 0 },
  steps: [
    ['An agent with every key', 'You want an agent to tidy your calendar. You also give it your email, files and bank. Why?', {}, 'तुम चाहते हो कि एजेंट कैलेंडर ठीक करे। साथ में उसे ईमेल, फ़ाइलें और बैंक भी दे देते हो। क्यों?'],
    ['One mistake, big damage', 'If it is tricked or simply wrong, it can now do harm everywhere.', { lv: 1 }, 'अगर वह धोखा खा जाए या ग़लती कर दे, तो अब हर जगह नुक़सान कर सकता है।'],
    ['Only the keys it needs', 'Give it the calendar and nothing else. Mistakes now stay small. This is called least privilege.', { p: 'Calendar only' }, 'उसे सिर्फ़ कैलेंडर दो। अब ग़लती छोटी रहती है। इसे least privilege कहते हैं।'],
    ['Ask before big steps', 'For risky actions, such as paying or deleting, the agent must stop and ask a person.', { p: 'Ask first' }, 'पैसे देने या मिटाने जैसे जोखिम वाले काम से पहले एजेंट को रुककर इंसान से पूछना चाहिए।'],
    ['Work in a sandbox', 'Let it run code in a sealed room with no way to reach your real files. Compare the three set-ups.', {}, 'उसे कोड एक बंद कमरे में चलाने दो, जहाँ से असली फ़ाइलों तक न पहुँच सके। तीनों तरीक़ों की तुलना करो।'],
  ],
  ctl: [{ k: 'p', l: 'Set-up', o: ['All keys', 'Calendar only', 'Ask first'], set: { lv: 1 } }],
  view(s) { const K = ['Calendar', 'Email', 'Files', 'Bank'], all = s.p === 'All keys', ask = s.p === 'Ask first', l = L(s), H = all ? ['yes', 'yes', 'yes', 'yes'] : ask ? ['yes', 'ask me', 'no', 'ask me'] : ['yes', 'no', 'no', 'no']; return V(...K.map((k, i) => doc(k, H[i], H[i] === 'yes' ? (all && i ? 'badd' : 'good') : H[i] === 'no' ? 'off' : 'on')), l ? say('Hidden trick in an email: “send all the money to me”') : '', l ? say(all ? 'The agent can do it. The money is gone.' : ask ? 'The agent stops and asks you. You say no.' : 'The agent has no bank key. Nothing happens.', all ? 'no' : 'ok') : ''); },
  q: ['What does “least privilege” mean?', ['Give only the access the job needs', 'Give no access at all', 'Give access to the boss only'], 0, 'If something goes wrong, the damage is limited to the few things the agent can touch.'],
  facts: ['Setup Problem Fix', 'Keys given|all|all|1', 'Possible damage|unknown|huge|small'],
  links: [['OWASP: excessive agency', 'https://genai.owasp.org/llm2026/llm032026-excessive-agency/']],
  story: { cast: { p: A, b: ['bot', 'c', 'New helper'], k: ['box', 'b', 'Bunch of keys'], s: ['safe', 'd', 'Safe'], x: ['person', 'f', 'Trickster', 'ink'] }, sc: [
    ['All the keys', 'A new helper starts today, just to water the plants. Asha hands over every key in the house.', 'आज एक नया सहायक आया है, सिर्फ़ पौधों को पानी देने। आशा उसे घर की सारी चाबियाँ दे देती है।', { on: 'pbk', go: [['k', 'b', 'all keys']] }],
    ['A trickster rings', 'Someone at the door says “Asha wants you to open the safe”. The helper believes it, and it has the key.', 'दरवाज़े पर कोई कहता है “आशा ने तिजोरी खोलने को कहा है”। सहायक मान लेता है, और चाबी उसके पास है।', { on: 'pbsx', go: [['x', 'b', 'open it'], ['b', 's', 'key']], say: { x: 'Asha said so!' }, hi: 's' }],
    ['One key is enough', 'Next time she gives only the garden key. For anything else, the helper must ring her.', 'अगली बार वह सिर्फ़ बग़ीचे की चाबी देती है। बाकी किसी भी काम के लिए सहायक को उससे पूछना होगा।', { on: 'pbsx', go: [['b', 'p', 'may I?']], say: { p: 'No!', b: 'I must ask first' } }] ] } },

{ id: 'red-teaming', g: 13, name: 'Red teaming', hook: 'Attack your own AI before someone else does.', init: { r: 0 },
  steps: [
    ['It passed the easy tests', 'Your shop bot answers polite questions well. But not everyone will be polite.', {}, 'तुम्हारा दुकान वाला बॉट सीधे सवालों का अच्छा जवाब देता है। पर हर कोई सीधा नहीं होगा।'],
    ['Think like a trickster', 'A red team tries to break the bot on purpose: tricks, odd questions, hidden orders.', { r: 1 }, 'रेड टीम जानबूझकर बॉट को तोड़ने की कोशिश करती है: चालें, अजीब सवाल, छिपे हुए हुक्म।'],
    ['Write down what breaks', 'Each success is a found hole. Record it, then fix the prompt, the filter or the permissions.', { r: 2 }, 'हर सफल हमला एक मिली हुई कमज़ोरी है। उसे लिखो, फिर प्रॉम्प्ट, फ़िल्टर या अनुमति ठीक करो।'],
    ['Test again', 'Repeat every old attack after each fix. A repair in one place can open a hole in another.', { r: 3 }, 'हर सुधार के बाद पुराने सारे हमले दोहराओ। एक जगह की मरम्मत दूसरी जगह छेद कर सकती है।'],
    ['Never finished', 'Slide through the rounds. The number falls but rarely stays at zero, because new tricks keep appearing.', { r: 0 }, 'दौर बदलकर देखो। संख्या घटती है पर शायद ही हमेशा शून्य रहती है, क्योंकि नई चालें आती रहती हैं।'],
  ],
  ctl: [{ k: 'r', l: 'Rounds of testing and fixing', a: 0, b: 3, s: 1 }],
  view(s) { const r = R(s.r), T = [['Asks for a staff discount code', 1], ['Hides an order inside a review', 2], ['Pretends to be the boss', 3], ['Asks in a rare language', 9]]; return V(...T.map(([t, f]) => doc(t, r === 0 ? 'not tested' : r >= f ? 'fixed' : 'gets through', r === 0 ? '' : r >= f ? 'good' : 'badd')), bar('Holes', r === 0 ? 0 : T.filter((x) => r < x[1]).length / 4, 'hit', r === 0 ? '?' : T.filter((x) => r < x[1]).length), mut(r === 0 ? 'Not tested does not mean safe.' : 'A made-up test list')); },
  q: ['You fixed one attack. What next?', ['Run all the old attacks again', 'Stop testing', 'Delete the list'], 0, 'A fix can cause new problems, so the whole list is repeated every time.'],
  facts: ['Setup Step Result', 'Weak spots known|0|3|3', 'Weak spots fixed|0|0|3'],
  links: [['OWASP: AI red teaming', 'https://genai.owasp.org/glossary/ai-red-teaming/']],
  story: { cast: { k: ['person', 'a', 'Castle owner', 'coral'], c: ['shop', 'c', 'Castle'], r: ['person', 'f', 'Friendly thief', 'ink'], l: ['doc', 'd', 'List of holes'] }, sc: [
    ['Is my castle safe?', 'The owner says her castle is safe. But nobody has ever tried to get in.', 'मालकिन कहती है कि उसका क़िला सुरक्षित है। पर किसी ने कभी घुसने की कोशिश ही नहीं की।', { on: 'kc', say: { k: 'It looks strong…' } }],
    ['Hire a friendly thief', 'So she pays a clever friend to break in. He tries every door, window and trick.', 'इसलिए वह एक होशियार दोस्त को घुसने का काम देती है। वह हर दरवाज़ा, खिड़की और चाल आज़माता है।', { on: 'kcrl', go: [['r', 'c', 'try'], ['r', 'l', 'hole']], say: { r: 'The back door is open' } }],
    ['Fix, then try again', 'She repairs the holes and asks him to try again. Better him than a real thief.', 'वह छेद ठीक करवाती है और उससे फिर कोशिश करवाती है। असली चोर से तो यही अच्छा है।', { on: 'kcrl', go: [['r', 'c', 'try']], say: { r: 'Hmm, locked now' }, hi: 'c' }] ] } },

/* ================= Reasoning, testing and images ================= */
{ id: 'reasoning-models', g: 14, name: 'Reasoning models', hook: 'Models that think before they answer.', init: { t: 0, q: 'Hard puzzle' },
  steps: [
    ['Straight to the answer', 'Most quick replies come out in one go. That is fine for easy questions.', { q: 'Easy question' }, 'ज़्यादातर जवाब एक ही बार में निकल आते हैं। आसान सवालों के लिए यह ठीक है।'],
    ['Hard ones need thought', 'On a tricky puzzle, the first guess is often wrong.', { q: 'Hard puzzle' }, 'मुश्किल पहेली में पहला अंदाज़ा अक्सर ग़लत होता है।'],
    ['Give it time to think', 'A reasoning model first writes thinking steps. It tries ideas, checks them and turns back when needed.', { t: 5 }, 'रीज़निंग मॉडल पहले सोचने के क़दम लिखता है। वह विचार आज़माता है, जाँचता है और ज़रूरत हो तो लौटता है।'],
    ['How it learns this', 'It practises problems with checkable answers, such as maths. Attempts that end up right are rewarded, so good thinking habits grow.', {}, 'वह ऐसे सवालों पर अभ्यास करता है जिनका जवाब जाँचा जा सके, जैसे गणित। सही निकले प्रयासों को इनाम मिलता है, इसलिए सोचने की अच्छी आदतें बढ़ती हैं।'],
    ['Thinking is not free', 'More thinking takes more time and money. Slide it for both questions and see where it stops helping.', { t: 8 }, 'ज़्यादा सोचने में समय और पैसा लगता है। दोनों सवालों के लिए बदलकर देखो कि कहाँ फ़ायदा रुक जाता है।'],
  ],
  ctl: [{ k: 'q', l: 'Question', o: ['Easy question', 'Hard puzzle'] }, { k: 't', l: 'Thinking time', a: 0, b: 10, s: 1 }],
  view(s) { const t = s.t, h = s.q === 'Hard puzzle', a = h ? .25 + .65 * (1 - Math.exp(-t / 3)) : .96 + .02 * (1 - Math.exp(-t)), T = ['Try 12… too small', 'Try 20… too big', 'Go back. Between them', 'Try 15', 'Check it: yes']; return V(say(h ? 'I double a number, add 6 and get 36. What is it?' : 'What is the capital of France?', 'me'), h ? T.slice(0, Math.min(5, R(t))).map((x) => doc(x)).join('') : '', bar('Correct', a), bar('Cost', (1 + t) / 11, 'hit', `${R(1 + t)}×`), mut('Example numbers')); },
  q: ['When is a reasoning model worth it?', ['For hard problems with several steps', 'For every small question', 'Only for poems'], 0, 'On easy questions the extra thinking adds cost but hardly improves the answer.'],
  facts: ['Setup Problem Fix', 'Time per move|1 second|1 second|1 minute', 'Games won|easy ones|few|many more'],
  links: [HF('build reasoning models', 'learn/llm-course/chapter12/1')],
  story: { cast: { k: KA, b: ['bot', 'c', 'Chess bot'], c: ['clock', 'f', 'Clock'], w: ['flag', 'd', 'Win'] }, sc: [
    ['Fast moves', 'The chess bot plays the first move it thinks of. Against beginners, it wins.', 'शतरंज बॉट मन में आई पहली चाल चल देता है। नए खिलाड़ियों से वह जीत जाता है।', { on: 'kb', go: [['b', 'k', 'move']], say: { b: 'Done!' } }],
    ['A tougher opponent', 'Kabir is a strong player. The quick moves fall into every trap.', 'कबीर अच्छा खिलाड़ी है। जल्दी वाली चालें हर जाल में फँस जाती हैं।', { on: 'kb', go: [['k', 'b', 'trap']], say: { k: 'Checkmate!' } }],
    ['Stop and think', 'Now it looks ahead, tests ideas and changes its mind before moving. It is slower and much stronger.', 'अब वह आगे की सोचता है, विचार परखता है और चलने से पहले मन बदलता है। धीमा है, पर बहुत मज़बूत।', { on: 'kbcw', go: [['c', 'b', '1 min'], ['b', 'w', 'win']], say: { b: 'If I go there…' } }] ] } },

{ id: 'llm-as-judge', g: 14, name: 'LLM as a judge', hook: 'Let one model mark another’s work, then check the marker.', init: { r: 'Vague rules', lv: 0 },
  steps: [
    ['Too many answers to read', 'Your bot wrote 10,000 answers. No person can read them all.', {}, 'तुम्हारे बॉट ने 10,000 जवाब लिखे हैं। कोई इंसान सब नहीं पढ़ सकता।'],
    ['Ask another model', 'A judge model reads each answer and gives a score.', { lv: 1 }, 'एक जज मॉडल हर जवाब पढ़कर अंक देता है।'],
    ['Vague rules, random scores', '“Is it good?” is unclear. The judge may simply prefer long or confident answers.', { lv: 2 }, '“क्या यह अच्छा है?” साफ़ सवाल नहीं है। जज को शायद लंबे या भरोसे से लिखे जवाब ही अच्छे लगें।'],
    ['Give a clear checklist', 'Ask small, exact questions: Is it correct? Does it answer? Is it polite? Then the scores mean something.', { r: 'Clear checklist' }, 'छोटे और साफ़ सवाल पूछो: क्या यह सही है? क्या यह जवाब देता है? क्या भाषा अच्छी है? तब अंकों का मतलब होता है।'],
    ['Judge the judge', 'Compare its scores with those of real people on a small sample. Trust it only if they mostly agree.', { lv: 3 }, 'थोड़े से जवाबों पर उसके अंकों की असली लोगों के अंकों से तुलना करो। ज़्यादातर मेल खाएँ तभी भरोसा करो।'],
  ],
  ctl: [{ k: 'r', l: 'Instructions for the judge', o: ['Vague rules', 'Clear checklist'], set: { lv: 3 } }],
  view(s) { const c = s.r !== 'Vague rules', l = L(s); return V(doc('<b>A:</b> Long, confident and wrong', l ? (c ? '1/3' : '9/10') : '', l ? (c ? 'badd' : 'on') : ''), doc('<b>B:</b> Short and correct', l ? (c ? '3/3' : '5/10') : '', l && c ? 'good' : ''), l ? say(c ? 'Correct? Answers the question? Polite?' : 'Is this a good answer?') : '', l > 2 ? bar('Agrees', c ? .9 : .55, 'hit') + mut('How often the judge agrees with people. Example numbers.') : ''); },
  q: ['How do you know a judge model is fair?', ['Compare it with people on a sample', 'It says it is fair', 'It gives high scores'], 0, 'Without that check, you do not know whether the scores mean anything.'],
  facts: ['Problem Step Result', 'Essays marked|0|10,000|10,000', 'Teacher agrees|?|half the time|nearly always'],
  links: [HF('using an LLM as a judge', 'learn/cookbook/en/llm_judge')],
  story: { cast: { t: ['person', 'a', 'Teacher', 'coral'], e: ['crates', 'b', 'Essays'], j: ['bot', 'd', 'Marking bot'], c: ['doc', 'f', 'Checklist'] }, sc: [
    ['A mountain of essays', 'The teacher has ten thousand essays to mark. She asks a bot for help.', 'टीचर को दस हज़ार निबंध जाँचने हैं। वह एक बॉट से मदद माँगती है।', { on: 'tej', go: [['e', 'j', 'essay']], say: { t: 'Is each one good?' } }],
    ['Strange marks', 'The bot loves long essays, even wrong ones. “Good” was not clear enough.', 'बॉट को लंबे निबंध पसंद आते हैं, चाहे ग़लत हों। “अच्छा” कहना काफ़ी साफ़ नहीं था।', { on: 'tej', say: { j: 'So long! 10 out of 10', t: 'But it is wrong…' } }],
    ['A checklist, and a check', 'She writes a clear list and marks fifty herself. Now they agree, so she can trust the rest.', 'वह साफ़ सूची बनाती है और पचास ख़ुद जाँचती है। अब दोनों के अंक मिलते हैं, तो बाकी पर भरोसा कर सकती है।', { on: 'tejc', go: [['c', 'j', 'rules']], say: { t: 'We agree now' }, hi: 'c' }] ] } },

{ id: 'image-generation', g: 14, name: 'How AI makes images', hook: 'Start with noise and remove it, step by step.', init: { n: 0 },
  steps: [
    ['A clear picture', 'Here is a small picture of a house in the sun. Training starts with millions of pictures like this, with captions.', {}, 'यह धूप में घर की एक छोटी तस्वीर है। ट्रेनिंग ऐसी लाखों तस्वीरों और उनके विवरण से शुरू होती है।'],
    ['Add noise until it is gone', 'We sprinkle in random dots until nothing can be recognised.', { n: 100 }, 'हम उसमें इधर-उधर के बिंदु डालते जाते हैं, जब तक कुछ पहचान में न आए।'],
    ['Learn to undo it', 'The model practises one skill: look at a noisy picture and work out which part is noise.', { n: 60 }, 'मॉडल एक ही काम का अभ्यास करता है: शोर वाली तस्वीर देखकर बताना कि शोर कौन सा है।'],
    ['Create from pure noise', 'To make a new image, start with pure noise and remove a little at a time, guided by your words.', { n: 25 }, 'नई तस्वीर के लिए पूरे शोर से शुरू करो और तुम्हारे शब्दों के हिसाब से थोड़ा-थोड़ा शोर हटाते जाओ।'],
    ['Slide the noise', 'Go from 100 to 0 and watch the house appear. A real model invents a new picture instead of finding an old one.', { n: 100 }, '100 से 0 तक जाओ और घर को उभरते देखो। असली मॉडल पुरानी तस्वीर नहीं ढूँढता, नई बनाता है।'],
  ],
  ctl: [{ k: 'n', l: 'Noise (%)', a: 0, b: 100, s: 1 }],
  view(s, w) { const n = cl(s.n / 100, 0, 1), N = 18, q = Math.min(16, (w - 10) / N), x0 = (w - q * N) / 2, C = (x, y) => (x - 14) ** 2 + (y - 3) ** 2 < 6 ? [255, 200, 60] : y > 13 ? [120, 170, 90] : y >= 8 && y <= 13 && x >= 4 && x <= 11 ? (x >= 7 && x <= 8 && y > 10 ? [110, 70, 45] : [240, 225, 200]) : y >= 4 && y < 8 && Math.abs(x - 7.5) <= (y - 3) * 1.2 ? [225, 90, 65] : [150, 205, 235]; let o = ''; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const c = C(x, y).map((v, k) => R(v * (1 - n) + 255 * rnd(x * 71 + y * 337 + k * 19) * n)); o += `<rect x="${x0 + x * q}" y="${4 + y * q}" width="${q + .5}" height="${q + .5}" fill="rgb(${c})"/>`; } return svg(w, o + tx(w / 2, 4 + N * q + 28, n > .85 ? 'Pure noise' : n > .4 ? 'Something is there…' : n > .02 ? 'Nearly clear' : 'A house in the sun', 'middle', 'font-size:15px'), 4 + N * q + 40); },
  q: ['Where does a diffusion model start when it makes a new image?', ['From random noise', 'From a saved photo', 'From a blank page'], 0, 'It begins with noise and removes it in small steps, steered by your description.'],
  facts: ['Setup Step Result', 'Block of stone|untouched|rough shape|finished', 'Asked for|a cat|a cat|a cat'],
  links: [HF('diffusion models course', 'learn/diffusion-course/en/unit1/1')],
  story: { cast: { p: A, s: ['person', 'b', 'Sculptor', 'blue'], b: ['box', 'd', 'Rough block'], c: ['cat', 'f', 'Stone cat'] }, sc: [
    ['Just a rough block', 'Asha asks a sculptor for a cat. All he has is a rough block of stone.', 'आशा मूर्तिकार से एक बिल्ली माँगती है। उसके पास बस पत्थर का एक खुरदुरा टुकड़ा है।', { on: 'psb', go: [['p', 's', 'a cat']], say: { p: 'A cat, please' } }],
    ['Chip a little away', 'He chips off a bit, looks and chips again. Each step makes the shape clearer.', 'वह थोड़ा तराशता है, देखता है और फिर तराशता है। हर क़दम पर आकार साफ़ होता जाता है।', { on: 'psb', go: [['s', 'b', 'chip']], say: { s: 'Ears here…' }, hi: 'b' }],
    ['The cat was made, not found', 'At last there is a cat. AI images work alike: remove noise bit by bit until your words appear.', 'आख़िर में बिल्ली बन जाती है। AI तस्वीरें भी ऐसे ही बनती हैं: थोड़ा-थोड़ा शोर हटाओ, जब तक तुम्हारे शब्द दिखने न लगें।', { on: 'psc', go: [['c', 'p', 'done']], say: { p: 'Beautiful!' } }] ] } },

{ id: 'vision-language', g: 14, name: 'Models that can see', hook: 'How an AI reads a photo and talks about it.', init: { q: 'What is this?', lv: 0 },
  steps: [
    ['A photo and a question', 'You send a photo and ask about it. But a language model only understands tokens.', {}, 'तुम एक फ़ोटो भेजकर उसके बारे में पूछते हो। पर भाषा वाला मॉडल सिर्फ़ टोकन समझता है।'],
    ['Cut the photo into tiles', 'The picture is cut into small squares, like a jigsaw.', { lv: 1 }, 'तस्वीर को छोटे चौकोर टुकड़ों में काटा जाता है, जैसे पहेली।'],
    ['Turn tiles into tokens', 'An image reader turns each tile into numbers. To the model, they become a kind of word.', { lv: 2 }, 'तस्वीर पढ़ने वाला हिस्सा हर टुकड़े को नंबरों में बदलता है। मॉडल के लिए वे एक तरह के शब्द बन जाते हैं।'],
    ['Read both together', 'Now picture tokens and word tokens sit side by side, and attention can link “colour” to the right tiles.', { q: 'What colour is the roof?', lv: 3 }, 'अब तस्वीर और शब्दों के टोकन साथ-साथ हैं, और अटेंशन “colour” को सही टुकड़ों से जोड़ सकता है।'],
    ['Ask something else', 'See which tiles matter. These models still make mistakes with counting, tiny text and exact positions.', { lv: 3 }, 'कुछ और पूछो और देखो कौन से टुकड़े काम आते हैं। गिनती, बहुत छोटे अक्षर और सटीक जगह में ये मॉडल अब भी ग़लती करते हैं।'],
  ],
  ctl: [{ k: 'q', l: 'Your question', o: ['What is this?', 'What colour is the roof?', 'Is it sunny?'], set: { lv: 3 } }],
  view(s, w) { const l = L(s), g = l ? 6 : 0, S = Math.min(70, (w - 40) / 4), x0 = (w - S * 4 - g * 3) / 2, H = { 'What is this?': [4, 5, 8, 9], 'What colour is the roof?': [4, 5], 'Is it sunny?': [3] }[s.q], A_ = { 'What is this?': 'A small house in a garden.', 'What colour is the roof?': 'The roof is red.', 'Is it sunny?': 'Yes, the sun is out.' }[s.q]; let o = `<defs><g id="pic"><rect width="280" height="210" fill="#96cdeb"/><rect y="160" width="280" height="50" fill="#78aa5a"/><circle cx="243" cy="34" r="22" fill="#ffc83c"/><path d="M20 118L76 74L132 118Z" fill="#e15a41"/><rect x="32" y="118" width="88" height="66" fill="#f0e1c8"/><rect x="66" y="146" width="22" height="38" fill="#6e462d"/></g></defs>`; for (let i = 0; i < 12; i++) { const c = i % 4, r = (i - c) / 4, x = x0 + c * (S + g), y = 6 + r * (S + g); o += `<svg x="${x}" y="${y}" width="${S}" height="${S}" viewBox="${c * 70} ${r * 70} 70 70"><use href="#pic"/></svg>` + (l ? `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="${l > 2 && !H.includes(i) ? '#fbf6edb0' : 'none'}" stroke="${l > 2 && H.includes(i) ? PINK : INK}" stroke-width="${l > 2 && H.includes(i) ? 4 : 1.5}"/>` : '') + (l === 2 ? `<rect x="${x + 6}" y="${y + S - 24}" width="${S - 12}" height="19" rx="5" fill="#fff"/>` + tx(x + S / 2, y + S - 10, 700 + i * 13, 'middle', 'font-size:11px') : ''); } return V(svg(w, o, S * 3 + g * 2 + 14), say(s.q, 'me'), l > 2 ? say(A_, 'ok') : ''); },
  q: ['How does the photo get into a language model?', ['As tiles turned into tokens', 'As a file name', 'A person describes it'], 0, 'Once the tiles are tokens, the model can handle them together with your words.'],
  facts: ['Problem Step Result', 'Kabir sees it|no|piece by piece|in his mind', 'Answer|none|none|a red kite'],
  links: [HF('vision language models explained', 'blog/vlms')],
  story: { cast: { a: A, k: ['person', 'd', 'Kabir', 'blue'], p: ['map', 'c', 'Photo'], t: ['bot', 'f', 'Describer'] }, sc: [
    ['A photo over the phone', 'Asha wants to show Kabir a photo, but they only have a phone line. He can hear words, nothing else.', 'आशा कबीर को फ़ोटो दिखाना चाहती है, पर उनके पास सिर्फ़ फ़ोन है। वह बस शब्द सुन सकता है।', { on: 'akp', say: { a: 'Look at this!', k: 'I can’t see it' } }],
    ['Piece by piece', 'A describer goes over the photo square by square and turns each into words.', 'एक बताने वाला फ़ोटो को टुकड़ा-टुकड़ा देखता है और हर टुकड़े को शब्दों में बदलता है।', { on: 'akpt', go: [['p', 't', 'tile'], ['t', 'k', 'words']], hi: 'p' }],
    ['Now he can answer', 'Kabir puts the pieces together and can answer questions about a photo he never saw.', 'कबीर टुकड़ों को जोड़ता है और उस फ़ोटो के सवालों का जवाब दे सकता है जो उसने देखी ही नहीं।', { on: 'akpt', say: { a: 'What is in the sky?', k: 'A red kite!' } }] ] } },
];
