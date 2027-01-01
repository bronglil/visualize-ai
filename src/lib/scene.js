/* a scene in short form: "pb|p>b=hello|b:I see|*b|b@x" means: show p and b, p sends "hello" to b, b says "I see", mark b, move b to place x */
export const scene = (s) => {
  const [on, ...acts] = s.split('|'), o = { on };
  for (const a of acts) {
    let m;
    if ((m = a.match(/^(\w)>(\w)=(.*)$/))) (o.go ??= []).push([m[1], m[2], m[3]]);
    else if ((m = a.match(/^(\w):(.*)$/))) (o.say ??= {})[m[1]] = m[2];
    else if ((m = a.match(/^(\w)@(\w)$/))) (o.mv ??= {})[m[1]] = m[2];
    else if (a[0] === '*') o.hi = a.slice(1);
    else throw new Error(`scene: ${s}`);
  }
  return o;
};
export const cast = (s) => Object.fromEntries(s.split('|').map((c) => { const [k, v] = [c[0], c.slice(2).split(',')]; return [k, v]; }));
