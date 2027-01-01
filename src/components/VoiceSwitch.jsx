const CHOICES = [['en', 'English'], ['hi', 'हिन्दी'], ['off', 'Off']];

/* every choice is always visible, so there is no menu to open */
export default function VoiceSwitch({ voice, onChange }) {
  return (
    <div className="voice" role="group" aria-label="Voice language">
      <span>Voice</span>
      {CHOICES.map(([code, name]) => (
        <button key={code} lang={code === 'hi' ? 'hi' : undefined} aria-pressed={voice === code} onClick={() => onChange(code)}>
          {name}
        </button>
      ))}
    </div>
  );
}
