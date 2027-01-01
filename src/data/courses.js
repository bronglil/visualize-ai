/* One entry per chapter, in the same order as G. slug: the address of the chapter's page. art: objects from lib/iso.js.
   main: the lessons of the chapter that are explained in depth. All others are short lessons on the same subject. */
export const COURSES = [
  { slug: 'chapter-first-ideas', name: 'First ideas', about: 'What AI is, what a model is, and when not to trust it. Short and without any sums.', level: 'Beginner', tint: '#d9ecc4', art: [['person', 'coral'], ['bot'], ['cat']], main: [] },
  { slug: 'chapter-machines-learn', name: 'How machines learn', about: 'Guess, measure the mistake, correct a little. Everything else is built on this.', level: 'Beginner', tint: '#ffd9a8', art: [['shop'], ['chart'], ['bot']], main: ['gradient-descent', 'neural-network'] },
  { slug: 'chapter-ai-reads', name: 'How AI reads', about: 'How words become pieces, then numbers, and how numbers can stand for meaning.', level: 'Beginner', tint: '#cfe0ff', art: [['doc'], ['cat'], ['map']], main: ['tokenization', 'embeddings'] },
  { slug: 'chapter-language-models', name: 'Inside a language model', about: 'How the words talk to each other, how a model is trained, and how it chooses the next word.', level: 'Intermediate', tint: '#cfe6dd', art: [['doc'], ['model'], ['clock']], main: ['self-attention', 'transformer-overview', 'how-llms-are-trained'] },
  { slug: 'chapter-see-hear', name: 'Pictures, voices and films', about: 'Photos, speech and video: how AI understands them and how it makes them.', level: 'Intermediate', tint: '#d6def7', art: [['map'], ['cat'], ['person', '#2aa79b']], main: [] },
  { slug: 'chapter-prompts', name: 'Talk to a model', about: 'Say what you want so that you get it, and know whether it was luck.', level: 'Beginner', tint: '#ffe59c', art: [['person', '#ff6b4a'], ['hub'], ['mailbox']], main: ['prompt-anatomy'] },
  { slug: 'chapter-knowledge', name: 'Give it your knowledge', about: 'Let a model answer from your own pages, with sources you can check.', level: 'Intermediate', tint: '#fbe3b5', art: [['books'], ['tools'], ['crates']], main: ['rag', 'chunking'] },
  { slug: 'chapter-agents', name: 'Tools and agents', about: 'From a single tool call to an agent that works through a task by itself.', level: 'Intermediate', tint: '#f7d3cc', art: [['bot'], ['tools'], ['bot', '#3565e8']], main: ['tool-calling', 'mcp', 'agents'] },
  { slug: 'chapter-fine-tuning', name: 'Teach it your way', about: 'When a prompt is not enough: train a ready-made model with your own examples.', level: 'Advanced', tint: '#e2dcf7', art: [['books'], ['model'], ['box']], main: ['fine-tuning'] },
  { slug: 'chapter-test-protect', name: 'Test, protect and run it', about: 'Prove that it works, keep it from doing harm, and serve it to many people.', level: 'Advanced', tint: '#e6ecc2', art: [['shield'], ['gate'], ['server']], main: ['testing-ai'] },
  { slug: 'chapter-python', name: 'Python for AI', about: 'The Python you meet most in AI work, shown with boxes, bakeries and a clever cook.', level: 'Beginner', tint: '#e3d9ff', art: [['crates'], ['oven'], ['safe']], main: [] },
  { slug: 'chapter-computers', name: 'How computers do it', about: 'Searching, sorting, large websites, passwords: the ideas behind every app.', level: 'Beginner', tint: '#c9ecf2', art: [['shelf'], ['server'], ['safe']], main: [] },
];

/* Which lessons belong to each chapter, in teaching order. */
export const ORDER = {
  0: ['what-is-ai', 'what-is-a-model', 'kinds-of-learning', 'what-is-an-llm', 'hallucination', 'using-ai-safely'],
  1: ['features', 'train-test-split', 'linear-regression', 'gradient-descent', 'logistic-regression', 'confusion-matrix', 'nearest-neighbours', 'decision-tree', 'overfitting', 'random-forest', 'gradient-boosting', 'k-means', 'pca', 'neural-network', 'activation-functions', 'backpropagation', 'dropout', 'bias', 'recommendations', 'anomaly-detection', 'forecasting', 'ab-testing', 'data-drift'],
  2: ['tokenization', 'bpe', 'embeddings', 'rnn'],
  3: ['self-attention', 'multi-head-attention', 'positional-encoding', 'transformer-overview', 'kv-cache', 'efficient-attention', 'mixture-of-experts', 'mamba', 'interpretability', 'how-llms-are-trained', 'scaling-laws', 'gpus', 'distributed-training', 'token-sampling', 'decoding-methods', 'chain-of-thought', 'reasoning-models', 'grpo', 'reward-hacking'],
  4: ['image-recognition', 'vision-language', 'image-generation', 'voice-assistants', 'audio-understanding', 'realtime-voice', 'video-understanding', 'video-generation'],
  5: ['llm-api-call', 'prompt-anatomy', 'context-window', 'structured-output', 'context-engineering', 'long-context', 'semantic-caching'],
  6: ['rag', 'chunking', 'vector-index', 'reranking', 'graph-rag', 'agentic-retrieval', 'rag-evaluation', 'data-pipelines'],
  7: ['tool-calling', 'mcp', 'mcp-inside', 'agents', 'react-planning', 'agent-patterns', 'agent-memory', 'multi-agent', 'coding-agents', 'spec-driven', 'computer-use', 'long-running-agents', 'agent-protocols'],
  8: ['fine-tuning', 'lora', 'synthetic-data', 'preference-tuning', 'distillation', 'quantization'],
  9: ['testing-ai', 'golden-sets', 'llm-as-judge', 'trajectory-testing', 'eval-driven', 'shadow-testing', 'prompt-injection', 'agent-permissions', 'guardrails', 'agent-identity', 'red-teaming', 'ai-supply-chain', 'differential-privacy', 'data-lineage', 'ai-governance', 'llm-serving', 'speculative-decoding'],
  10: ['python-variables', 'python-collections', 'python-functions', 'comprehensions', 'slicing', 'python-errors', 'numpy', 'pandas', 'generators', 'pydantic', 'async-python'],
  11: ['big-o', 'binary-search', 'bubble-sort', 'merge-sort', 'hash-map', 'graph-search', 'load-balancer', 'caching', 'database-index', 'message-queue', 'rate-limiter', 'password-hashing', 'two-factor', 'encryption', 'public-key', 'phishing', 'sql-injection'],
};

/* The courses on the home page, in learning order. Each holds chapters (the entries of COURSES above). */
export const TRACKS = [
  { slug: 'how-ai-works', title: 'How AI works', about: 'From the first idea to the inside of a language model. You need no maths and no code.', level: 'Start here', tint: '#d9ecc4', art: [['person', '#ff6b4a'], ['model'], ['map']], modules: [0, 1, 2, 3, 4] },
  { slug: 'build-with-ai', title: 'Build with AI', about: 'Prompts, your own knowledge, tools, agents, training and testing: what you need for a real AI app.', level: 'After that', tint: '#ffe59c', art: [['bot'], ['tools'], ['shield']], modules: [5, 6, 7, 8, 9] },
  { slug: 'programming-basics', title: 'Extra: programming basics', about: 'Short lessons on Python and computers. Take what you need, when you need it.', level: 'Only if you like', tint: '#c9ecf2', art: [['crates'], ['shelf'], ['safe']], modules: [10, 11] },
];
export const PATH = TRACKS.flatMap((t) => t.modules);
export const trackOf = (g) => TRACKS.find((t) => t.modules.includes(g));
export const MAIN = PATH.flatMap((g) => COURSES[g].main); // all lessons in depth, in learning order

/* addresses from the time when there were more courses */
export const MOVED = { 'course-machine-learning': 'chapter-machines-learn', 'course-ai-reads': 'chapter-ai-reads', 'course-ai-answers': 'chapter-language-models', 'course-real-world': 'chapter-machines-learn', 'course-python': 'chapter-python', 'course-ai-apps': 'chapter-prompts', 'course-training': 'chapter-machines-learn', 'course-algorithms': 'chapter-computers', 'course-system-design': 'chapter-computers', 'course-security': 'chapter-computers', 'course-fine-tuning': 'chapter-fine-tuning', 'course-transformer': 'chapter-language-models', 'course-advanced-rag': 'chapter-knowledge', 'course-agents-security': 'chapter-agents', 'course-reasoning-media': 'chapter-language-models', 'course-start': 'chapter-first-ideas', 'course-ai-security': 'chapter-test-protect', 'course-testing-ai': 'chapter-test-protect', 'course-see-hear': 'chapter-see-hear', 'course-production': 'chapter-test-protect', 'learn-start': 'chapter-first-ideas', 'learn-ai': 'how-ai-works', 'build-ai': 'build-with-ai', 'advanced-ai': 'build-with-ai', 'computer-science': 'programming-basics' };
