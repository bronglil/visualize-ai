# visualize-ai

An illustrated React site for learning AI, in three courses: AI Fundamentals and Language Models, Machine Learning, and AI Engineering. 15 main lessons explain their subject in detail. In each part the idea is shown with moving pictures, then an example follows, then the reader tries it. 124 short lessons on related subjects belong to the chapters, some of them in an extra collection on programming.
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
| `src/components` | Course tree, story stage, hands-on stage, controls, quiz, step path |
| `src/lib/storyEngine.js` | Moves the camera, characters and messages |
| `src/lib/iso.js` | Draws every character and object |
| `src/lib/narrator.js` | Plays the recorded voices |
| `src/data` | Lessons, stories, status cards, links and Hindi text |
| `public/voice` | Recorded narration, one file per lesson and language |

## The writing rule

First say in plain words what happens, then give it its name. Not “Add salt”, but “we add a random number to the password; this number is called a salt”. Show the same thing in the picture. Every fact must be checked against a trusted source.

## Add a lesson

Copy one of the lessons in `src/data/more.js`, `src/data/advanced.js`, `src/data/start.js` or one of the `src/data/deeper` files, then add its everyday example and extra questions to `src/data/practice.js` and its worked example to one of the `src/data/detail` files. Word meanings are in `src/data/words.js`. Each lesson entry holds the story, steps, quiz, links and Hindi text together.
Without a recording, the page uses a voice from the device.

## Add a voice language

Put `public/voice/<code>/<lesson>.json` files in place and add a button in `src/components/VoiceSwitch.jsx`.

The voices were made with the open-source Kokoro model. The typeface is JetBrains Mono (SIL Open Font License).

## The main lessons

A main lesson is one player (`src/components/Lesson.jsx`): one picture and one row of steps, made by `src/lib/steps.js`. Story, then for each part the idea, the example sentence by sentence, the sums line by line, and the reader's turn. At the end five things to keep and three questions. Write a lesson in `src/data/deep/<lesson>.jsx` and list it in `src/data/deep/index.js`. Programs (`.py`) and their real output (`.out.txt`) lie next to it. The courses, chapters, lesson names and the learning order are in `src/data/courses.js`.

- `src/data/deep/parts.js`: for every part the idea and the example with their pictures
- `films.js` and `films2.js`: the film at the top and the animated cases
- `src/data/deep/craft.js`: the sums behind the live figures
- `public/voice/<language>/film-<lesson>.json`: the voice of the films

Every deep lesson lets the reader press a button once, follow the same step by hand, change something, and check themselves.

Powered by Sajid.
