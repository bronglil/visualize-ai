# visualize-ai

An illustrated React course on AI: 139 lessons in 5 courses and 20 modules, each with an animated story, a hands-on picture, a worked example and three questions.
All text is in English. The voice can be English or Hindi.

## Run it on your computer

1. Install Node.js (version 22.12 or newer) from https://nodejs.org
2. Open a terminal in this folder and run:

```
npm install
npm run dev
```

3. Your browser opens at http://localhost:5173

Stop it with Ctrl + C.

## Put it online

`npm run build` creates a `dist` folder. Upload that folder to any static host, such as Vercel, Netlify or GitHub Pages.

## Where things are

| Folder | What is in it |
| --- | --- |
| `src/App.jsx` | The page: lesson, step, voice and playback |
| `src/components` | Sidebar, story stage, hands-on stage, controls, quiz, step path |
| `src/lib/storyEngine.js` | Moves the camera, characters and messages |
| `src/lib/iso.js` | Draws every character and object |
| `src/lib/narrator.js` | Plays the recorded voices |
| `src/data` | Lessons, stories, status cards, links and Hindi text |
| `public/voice` | Recorded narration, one file per lesson and language |

## Add a lesson

Copy one of the lessons in `src/data/more.js`, `src/data/advanced.js`, `src/data/start.js` or one of the `src/data/deeper` files, then add its everyday example and extra questions to `src/data/practice.js` and its worked example to one of the `src/data/detail` files. Word meanings are in `src/data/words.js`. Each lesson entry holds the story, steps, quiz, links and Hindi text together.
Without a recording, the page uses a voice from the device.

## Add a voice language

Put `public/voice/<code>/<lesson>.json` files in place and add a button in `src/components/VoiceSwitch.jsx`.

The voices were made with the open-source Kokoro model. The typeface is JetBrains Mono (SIL Open Font License).

## Deep lessons

A lesson can have a second, deep level at `#<lesson>/deep`. Write it in `src/data/deep/<lesson>.jsx` and list it in `src/data/deep/index.js`. Programs (`.py`) and their real output (`.out.txt`) lie next to it and are shown on the page. Finished: RAG, gradient descent, neural network, tokenization, embeddings, self-attention, transformer, LLM training, prompting, agents, tool calling. The film at the top of each deep lesson and the animated cases are in `src/data/deep/films.js`. Every deep lesson lets the reader press a button once, follow the same step by hand, change something, and check themselves.

Powered by Sajid.
