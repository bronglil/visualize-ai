/* Plays one narration clip at a time.
   voice/<language>/<lesson>.json holds that lesson's eight mp3 clips as base64. */
const packs = {};

export const loadPack = (lang, id) =>
  (packs[`${lang}/${id}`] ??= fetch(`./voice/${lang}/${id}.json`)
    .then((r) => {
      if (!r.ok) throw new Error('missing');
      return r.json();
    })
    .then((clips) =>
      Object.fromEntries(
        Object.entries(clips).map(([k, b]) => [
          k,
          URL.createObjectURL(new Blob([Uint8Array.from(atob(b), (c) => c.charCodeAt(0))], { type: 'audio/mpeg' })),
        ]),
      ),
    )
    .catch((e) => {
      delete packs[`${lang}/${id}`];
      throw e;
    }));

const audio = new Audio();
const synth = window.speechSynthesis;
let turn = 0;
let keep = null; // Chrome drops an utterance that nothing refers to

export function stop() {
  turn++;
  audio.pause();
  try {
    synth?.cancel();
  } catch {}
}

export const setRate = (r) => {
  audio.playbackRate = audio.defaultPlaybackRate = r;
};

/* fallback: the best matching voice on this device */
function speakOnDevice(lang, text, rate, me) {
  const good = /google|natural|neural|premium|enhanced|samantha/i;
  const v = (synth?.getVoices() || [])
    .filter((x) => x.lang.toLowerCase().startsWith(lang))
    .sort((a, b) => good.test(b.name) - good.test(a.name))[0];
  if (!v || !text) return Promise.resolve('missing');
  const parts = text.match(/[^.!?।]+[.!?।]*/g) || [text];
  return new Promise((done) => {
    const say = (i) => {
      if (me !== turn) return done('stopped');
      if (i >= parts.length) return done('done');
      const u = new SpeechSynthesisUtterance(parts[i].trim());
      u.voice = v;
      u.lang = v.lang;
      u.rate = 0.88 * rate;
      u.onend = () => setTimeout(() => say(i + 1), 350);
      u.onerror = () => done(me === turn ? 'missing' : 'stopped');
      keep = u;
      synth.speak(u);
    };
    say(0);
  });
}

/* resolves to 'done', 'stopped', 'blocked' (browser wants a click first) or 'missing' */
export async function speak({ lang, id, clip, text, rate }) {
  stop();
  const me = turn;
  let clips;
  try {
    clips = await loadPack(lang, id);
  } catch {
    return me === turn ? speakOnDevice(lang, text, rate, me) : 'stopped';
  }
  if (me !== turn) return 'stopped';
  return new Promise((done) => {
    audio.onended = () => done(me === turn ? 'done' : 'stopped');
    audio.onerror = () => done(me === turn ? speakOnDevice(lang, text, rate, me) : 'stopped');
    audio.src = clips[clip];
    setRate(rate);
    audio.play().catch((e) => {
      if (me !== turn || e.name === 'AbortError') done('stopped');
      else if (e.name === 'NotAllowedError') done('blocked');
    });
  });
}
