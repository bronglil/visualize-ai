/* One entry per course, in the same order as G. slug: the course page's address. art: objects from lib/iso.js */
export const COURSES = [
  { slug: 'course-machine-learning', about: 'The classic methods, from a simple line to forests of trees, and how to test them fairly.', level: 'Beginner', tint: '#ffd9a8', art: [['shop'], ['chart'], ['bot']] },
  { slug: 'course-ai-reads', about: 'How words become tokens, then numbers, and how a model works out what they mean.', level: 'Beginner', tint: '#cfe0ff', art: [['doc'], ['cat'], ['map']] },
  { slug: 'course-ai-answers', about: 'How AI picks each word, reasons in steps, looks things up and uses tools.', level: 'Intermediate', tint: '#c4ecdc', art: [['model'], ['dice'], ['books']] },
  { slug: 'course-real-world', about: 'How companies use AI: picking videos, spotting fraud, forecasting sales and testing ideas.', level: 'Intermediate', tint: '#ffd0c6', art: [['server'], ['gate'], ['person', '#4a7dff']] },
  { slug: 'course-python', about: 'The Python you meet most in AI work, shown with boxes, bakeries and a clever cook.', level: 'Beginner', tint: '#e3d9ff', art: [['crates'], ['oven'], ['safe']] },
  { slug: 'course-ai-apps', about: 'From your first AI call to prompts, tools, MCP and staying in control.', level: 'Intermediate', tint: '#ffe59c', art: [['person', '#ff6b4a'], ['hub'], ['mailbox']] },
  { slug: 'course-training', about: 'How a network is built, how it corrects itself, and how ChatGPT-style models learn to help.', level: 'Beginner', tint: '#d3ecb4', art: [['tree'], ['books'], ['model']] },
  { slug: 'course-algorithms', about: 'Searching, sorting and finding things instantly, one small move at a time.', level: 'Beginner', tint: '#ffd3e2', art: [['shelf'], ['crowd'], ['crates']] },
  { slug: 'course-system-design', about: 'How big websites stay quick and stay up when everyone arrives at once.', level: 'Intermediate', tint: '#c9ecf2', art: [['server'], ['bot'], ['box']] },
  { slug: 'course-security', about: 'Passwords, secret messages and fake emails: how to stay safe and why it works.', level: 'Beginner', tint: '#ffdcb8', art: [['safe'], ['shield'], ['mailbox']] },
  { slug: 'course-fine-tuning', about: 'Teach a ready-made model your style, shrink it, and see how giants are trained.', level: 'Advanced', tint: '#e2dcf7', art: [['books'], ['model'], ['box']] },
  { slug: 'course-transformer', about: 'Open up the engine behind ChatGPT-style models and see each part move.', level: 'Advanced', tint: '#cfe6dd', art: [['doc'], ['model'], ['clock']] },
  { slug: 'course-advanced-rag', about: 'Cut, search, rank and choose, so your AI reads just the right pages.', level: 'Advanced', tint: '#fbe3b5', art: [['books'], ['tools'], ['crates']] },
  { slug: 'course-agents-security', about: 'Plan, remember, use tools, work in teams: how agents get real jobs done.', level: 'Advanced', tint: '#f7d3cc', art: [['bot'], ['tools'], ['bot', '#3565e8']] },
  { slug: 'course-reasoning-media', about: 'How a model picks its words, learns to think first, and sometimes cheats.', level: 'Advanced', tint: '#cfdcf5', art: [['dice'], ['model'], ['clock']] },
  { slug: 'course-start', about: 'Never studied AI? Begin here. No maths, no code, just the ideas everyone should know.', level: 'Beginner', tint: '#d9ecc4', art: [['person', 'coral'], ['bot'], ['cat']] },
  { slug: 'course-ai-security', about: 'Limits, checks, privacy and laws: how to keep AI from doing harm.', level: 'Advanced', tint: '#f4d9d0', art: [['shield'], ['gate'], ['safe']] },
  { slug: 'course-testing-ai', about: 'How do you test something that answers differently each time? Like this.', level: 'Advanced', tint: '#e6ecc2', art: [['doc'], ['bot'], ['chart']] },
  { slug: 'course-see-hear', about: 'Photos, voices, films: how AI reads them and how it makes them.', level: 'Advanced', tint: '#d6def7', art: [['map'], ['cat'], ['person', '#2aa79b']] },
  { slug: 'course-production', about: 'What it takes to serve AI to thousands of people, quickly and at a fair price.', level: 'Advanced', tint: '#cdeaea', art: [['server'], ['clock'], ['crowd']] },
];

/* Which lessons belong to each course, in teaching order. */
export const ORDER = {
  0: ['features', 'train-test-split', 'linear-regression', 'gradient-descent', 'logistic-regression', 'confusion-matrix', 'nearest-neighbours', 'decision-tree', 'overfitting', 'random-forest', 'gradient-boosting', 'k-means', 'pca'],
  1: ['tokenization', 'embeddings', 'rnn', 'self-attention', 'transformer-overview'],
  2: ['token-sampling', 'chain-of-thought', 'rag', 'agents'],
  3: ['recommendations', 'anomaly-detection', 'forecasting', 'ab-testing', 'data-drift'],
  4: ['python-variables', 'python-collections', 'python-functions', 'comprehensions', 'slicing', 'python-errors', 'numpy', 'pandas', 'generators', 'pydantic', 'async-python'],
  5: ['llm-api-call', 'context-window', 'prompt-anatomy', 'structured-output', 'tool-calling', 'mcp', 'prompt-injection', 'semantic-caching'],
  6: ['neural-network', 'activation-functions', 'backpropagation', 'dropout', 'image-recognition', 'how-llms-are-trained', 'bias'],
  7: ['big-o', 'binary-search', 'bubble-sort', 'merge-sort', 'hash-map', 'graph-search'],
  8: ['load-balancer', 'caching', 'database-index', 'message-queue', 'rate-limiter'],
  9: ['password-hashing', 'two-factor', 'encryption', 'public-key', 'phishing', 'sql-injection'],
  10: ['fine-tuning', 'lora', 'synthetic-data', 'preference-tuning', 'distillation', 'quantization', 'gpus', 'distributed-training'],
  11: ['multi-head-attention', 'positional-encoding', 'bpe', 'kv-cache', 'efficient-attention', 'mixture-of-experts', 'mamba', 'scaling-laws', 'interpretability'],
  12: ['chunking', 'vector-index', 'reranking', 'graph-rag', 'agentic-retrieval', 'context-engineering', 'rag-evaluation'],
  13: ['react-planning', 'agent-patterns', 'agent-memory', 'mcp-inside', 'multi-agent', 'coding-agents', 'computer-use', 'long-running-agents', 'agent-protocols'],
  14: ['decoding-methods', 'reasoning-models', 'grpo', 'reward-hacking'],
  15: ['what-is-ai', 'what-is-a-model', 'kinds-of-learning', 'what-is-an-llm', 'hallucination', 'using-ai-safely'],
  16: ['agent-permissions', 'guardrails', 'agent-identity', 'red-teaming', 'ai-supply-chain', 'differential-privacy', 'data-lineage', 'ai-governance'],
  17: ['testing-ai', 'golden-sets', 'llm-as-judge', 'trajectory-testing', 'eval-driven', 'shadow-testing'],
  18: ['vision-language', 'image-generation', 'voice-assistants', 'audio-understanding', 'realtime-voice', 'video-understanding', 'video-generation'],
  19: ['llm-serving', 'speculative-decoding', 'long-context', 'data-pipelines', 'spec-driven'],
};

/* The home page shows these course groups, in learning order. Each holds modules (the entries of COURSES above). */
export const TRACKS = [
  { slug: 'learn-start', title: 'Start here', about: 'Never studied AI? The six ideas everyone should know, in about 20 minutes.', level: 'Beginner', tint: '#d9ecc4', art: [['person', '#ff6b4a'], ['bot'], ['cat']], modules: [15] },
  { slug: 'learn-ai', title: 'Understand AI', about: 'How machines learn, read and answer. No coding needed.', level: 'Beginner to intermediate', tint: '#ffd9a8', art: [['chart'], ['model'], ['map']], modules: [0, 6, 1, 2, 3] },
  { slug: 'build-ai', title: 'Build with AI', about: 'The Python you need, then your first AI apps.', level: 'Beginner to intermediate', tint: '#ffe59c', art: [['crates'], ['hub'], ['mailbox']], modules: [4, 5] },
  { slug: 'advanced-ai', title: 'Advanced AI', about: 'Agents, search, security, testing, and what happens deep inside a model.', level: 'Advanced', tint: '#e2dcf7', art: [['bot'], ['shield'], ['server']], modules: [13, 12, 16, 17, 11, 14, 10, 18, 19] },
  { slug: 'computer-science', title: 'Computer science basics', about: 'The ideas behind every app, with or without AI.', level: 'Beginner to intermediate', tint: '#c9ecf2', art: [['shelf'], ['server'], ['safe']], modules: [7, 8, 9] },
];
export const PATH = TRACKS.flatMap((t) => t.modules);
export const trackOf = (g) => TRACKS.find((t) => t.modules.includes(g));

/* shown on the home page as planned, without a link */
export const PLANNED = ['Data structures and algorithms', 'System design in depth', 'Networking and APIs', 'Cybersecurity', 'Programming: Python, Java and .NET', 'Cloud with Azure', 'DevOps', 'MLOps', 'Data engineering', 'Building software, step by step', 'Project management', 'Marketing with AI'];
