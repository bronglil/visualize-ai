/* plain meanings, shown when someone taps a word in a lesson. Longest match wins. */
export const WORDS = {
  'machine learning': 'Teaching a computer with examples instead of writing every rule.',
  'supervised learning': 'Learning from examples that come with the right answer.',
  'unsupervised learning': 'Finding groups or patterns when nobody gives the answers.',
  'reinforcement learning': 'Learning by trying things and getting points for what works.',
  'language model': 'AI that works with text by guessing what comes next. Chatbots are built on one.',
  'context window': 'How much text the AI can look at in one go. Like the size of a desk.',
  'fine-tuning': 'Extra training that teaches a ready-made model one particular job or style.',
  'learning rate': 'How big a step the model takes each time it corrects itself.',
  'speech recognition': 'Turning spoken words into written ones.',
  'text-to-speech': 'Turning written words into a spoken voice.',
  'least privilege': 'Giving only the access a job needs, and nothing more.',
  'hash function': 'A fixed sum that turns any word into a number. Same word, same number.',
  'load balancer': 'A helper that sends each visitor to a server that has room.',
  'training data': 'The examples a model learns from.',
  'wake word': 'The name that wakes a voice assistant.',
  'supply chain': 'All the parts made by others that your product depends on.',
  'model': 'A program that has learned from examples and can now make guesses.',
  'training': 'The practice phase, when the numbers inside a model are adjusted to make better guesses.',
  'inference': 'Using a finished model to get an answer.',
  'parameters': 'The adjustable numbers inside a model. Big models have billions.',
  'weights': 'Numbers that say how much each input counts. Learning means changing them.',
  'token': 'A small piece of text: a word or part of one. Roughly three quarters of an English word.',
  'prompt': 'What you type to an AI: your question or instruction.',
  'LLM': 'Large language model: the kind of AI inside ChatGPT, Claude or Gemini.',
  'RAG': 'Letting the AI look up the right pages before it answers.',
  'agent': 'AI that can take steps by itself: use a tool, look at the result, decide what is next.',
  'API': 'A way for one program to ask another for something.',
  'server': 'A computer that answers requests from other computers.',
  'database': 'An organised store of information that programs can search.',
  'hallucination': 'When AI states something false as if it were true.',
  'attention': 'How the AI decides which words matter most to each other.',
  'embedding': 'A list of numbers that stands for meaning. Similar things get similar numbers.',
  'gradient': 'Which way is downhill, and how steep it is.',
  'probability': 'How likely something is, from 0% to 100%.',
  'temperature': 'A setting for how adventurous the word choice is. Low is safe, high is surprising.',
  'label': 'The right answer attached to an example, such as “cat” on a photo.',
  'pixels': 'The tiny coloured squares that make up a picture.',
  'chunks': 'Small pieces cut from a long text.',
  'bits': 'The smallest pieces of computer memory. More bits can store a more exact number.',
  'gigabytes': 'A measure of computer memory. A film takes a few gigabytes.',
  'memory': 'Where a computer keeps what it is working with.',
  'pickle': 'An old way of saving Python data in a file. Opening one can run hidden code.',
  'safetensors': 'A model file format that holds only numbers, so nothing can run when you open it.',
  'encryption': 'Scrambling a message so only someone with the key can read it.',
  'hash': 'A scrambled fingerprint of some text that cannot be turned back.',
  'salt': 'A random number added to each password before it is turned into a jumble. Each person has a different one.',
  'cache': 'A small, fast store for things you need often.',
  'queue': 'A waiting line: first in, first out.',
  'list': 'A Python box that keeps things in order.',
  'dict': 'A Python box where each thing has a name, like a dictionary.',
  'function': 'A named piece of code you can use again and again.',
  'Python': 'A popular programming language, much used for AI.',
  'code': 'Instructions written for a computer.',
  'MCP': 'A shared standard for connecting AI apps to tools.',
  'streaming': 'Showing an answer bit by bit while it is being written.',
  'bias': 'When a model treats some people or cases unfairly.',
  'retrain': 'Train again, usually with newer examples.',
  'average': 'Add everything up and divide by how many there are.',
  'router': 'The part that decides where each piece of work goes.',
  'noise': 'Random dots or errors with no meaning.',
};
/* words with an everyday meaning too: explain them only in these lessons */
const ONLY = {
  memory: ['generators', 'mixture-of-experts', 'kv-cache'],
  label: ['distillation', 'kinds-of-learning'],
  list: ['python-collections', 'comprehensions', 'slicing', 'generators'],
  code: ['llm-api-call', 'agent-permissions', 'coding-agents', 'ai-supply-chain'],
  noise: ['image-generation'],
  queue: ['message-queue'],
  function: ['generators'],
};
const esc = (s) => s.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
const KEYS = Object.keys(WORDS).sort((a, b) => b.length - a.length);
const FIND = new RegExp(`(?<![\\w-])(${KEYS.map(esc).join('|')})s?(?![\\w-])`, 'gi');
const byLower = Object.fromEntries(KEYS.map((k) => [k.toLowerCase(), k]));

/* splits text into plain strings and {word, key}; each word is marked once, four at most */
export function markWords(text, lesson, seen = new Set()) {
  const out = [];
  let from = 0;
  for (const m of text.matchAll(FIND)) {
    const low = m[0].toLowerCase();
    const key = byLower[low] || byLower[low.slice(0, -1)];
    if (seen.has(key) || seen.size >= 4 || (ONLY[key] && !ONLY[key].includes(lesson))) continue;
    seen.add(key);
    out.push(text.slice(from, m.index), { word: m[0], key });
    from = m.index + m[0].length;
  }
  out.push(text.slice(from));
  return out;
}
