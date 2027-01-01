/* a scene in short form: "pb|p>b=hello|b:I see|*b|b@x" means: show p and b, p sends "hello" to b, b says "I see", mark b, move b to place x. "/": what follows belongs to the next sentence, "~": to the same sentence */
export const scene = (s) => {
  const [on, ...acts] = s.split('|'), o = { on };
  for (const a of acts) {
    let m;
    if (a === '/') (o.cut ??= []).push(o.go?.length || 0);
    else if (a === '~') (o.stay ??= []).push(o.go?.length || 0);
    else if ((m = a.match(/^(\w)>(\w)=(.*)$/))) (o.go ??= []).push([m[1], m[2], m[3]]);
    else if ((m = a.match(/^(\w):(.*)$/))) (o.say ??= {})[m[1]] = m[2];
    else if ((m = a.match(/^(\w)@(\w)$/))) (o.mv ??= {})[m[1]] = m[2];
    else if (a[0] === '*') o.hi = a.slice(1);
    else throw new Error(`scene: ${s}`);
  }
  return o;
};
export const cast = (s) => Object.fromEntries(s.split('|').map((c) => { const [k, v] = [c[0], c.slice(2).split(',')]; return [k, v]; }));

/* an example is explained sentence by sentence, and the picture moves along:
   a message travels with the sentence that holds its numbers or words, never before the message in front of it */
const marks = (t) => t.toLowerCase().match(/\d[\d.,]*\d|\d|[a-z]{3,}/g) || [];
const open = (t) => (t.match(/“/g) || []).length > (t.match(/”/g) || []).length;
export const explain = (text, short) => {
  const parts = text.split(/(?<=[.!?]”?)\s+(?=[A-Z0-9“−])/).reduce((l, t) => { const a = l.at(-1); a && (open(a) || a.length < 24 || t.length < 24 || /^(This|It|Such|That)\b.{0,40}\b(is|are) (a |an )?.{0,40}$/.test(t) || (/^(This|It|Such)\b/.test(t) && / called /.test(t))) ? (l[l.length - 1] = `${a} ${t}`) : l.push(t); return l; }, []);
  const o = scene(short), has = parts.map((t) => new Set(marks(t))), go = parts.map(() => []);
  const hops = o.go || [], K = parts.length, even = (i) => parts.findIndex((_, k) => Math.floor(((k + 1) * hops.length) / K) > i);
  const same = (m, x) => m === x || (!/\d/.test(m) && (m.length > 4 ? x.startsWith(m.slice(0, 5)) : x.startsWith(m)));
  const fit = hops.map((g) => {
    const score = has.map((h) => marks(g[2]).reduce((n, m) => n + ([...h].some((x) => same(m, x)) ? (/\d/.test(m) ? 3 : 1) : 0), 0)), best = Math.max(...score);
    return best ? score.map((v, k) => (v === best ? k : -1)).filter((k) => k >= 0) : null;
  });
  let at = 0;
  hops.forEach((g, i) => {
    if (o.cut?.includes(i) || o.stay?.includes(i)) { at += o.cut?.includes(i) ? 1 : 0; go[at].push(g); return; }
    const ok = fit[i]?.find((k) => k >= at), next = fit.slice(i + 1).find((f) => f?.some((k) => k >= at))?.find((k) => k >= at) ?? K - 1;
    at = ok ?? Math.min(Math.max(even(i), at), Math.max(next, at));
    go[at].push(g);
  });
  return parts.map((t, k) => [t, k === parts.length - 1 ? { ...o, go: go[k] } : { on: o.on, go: go[k] }]);
};
