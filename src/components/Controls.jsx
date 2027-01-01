/* sliders, choices and buttons for a hands-on picture */
export default function Controls({ lesson, state, onSet, onGlide }) {
  const show = (c) => {
    const v = +state[c.k];
    if (c.p) return `${Math.round(v * 100)}%`;
    return v.toFixed(c.s < 0.1 ? 2 : c.s < 1 ? 1 : 0);
  };
  return (
    <div id="ctl">
      {lesson.ctl.map((c) => {
        if (c.f) return <button key={c.l} className="btn" onClick={() => onGlide(c.f)}>{c.l}</button>;
        if (c.o) {
          const current = c.act ? (state.h > 0.5 ? 'MCP plug' : 'Custom wires') : String(state[c.k]);
          return (
            <div key={c.l} className="pick" role="group" aria-label={c.l}>
              <span>{c.l}</span>
              {c.o.map((o) => (
                <button key={o} className="btn" aria-pressed={o === current} onClick={() => (c.act ? onGlide(() => c.act(o)) : onSet({ [c.k]: o, ...c.set }))}>
                  {o}
                </button>
              ))}
            </div>
          );
        }
        if (c.txt)
          return (
            <label key={c.l}>
              {c.l}
              <input type="text" maxLength={60} autoComplete="off" value={state[c.k]} onChange={(e) => onSet({ [c.k]: e.target.value })} />
            </label>
          );
        return (
          <label key={c.l}>
            {c.l}
            <b>{show(c)}</b>
            <input type="range" min={c.a} max={c.b} step={c.s} value={state[c.k]} onChange={(e) => onSet({ [c.k]: +e.target.value })} />
          </label>
        );
      })}
    </div>
  );
}
