import { K, OB } from './iso.js';

/* small shared helpers */
export const T=s=>s,F=(s,...a)=>s.replace(/\{(\d)\}/g,(_,i)=>a[i]);
export const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
export const R=Math.round,sum=a=>a.reduce((x,y)=>x+y,0),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
export const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
export const H=340;
const ink=K;

/* drawing helpers for the hands-on pictures */
export const INK=ink,PINK='#d63a5e',BLUE='#3565e8',YEL='#ffbf3c',LINE='#cdbfa6';
export const rc=(x,y,w,h,f,o=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${f}"${o<1?` opacity="${o}"`:''}/>`;
export const ci=(x,y,r,f,edge)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${edge?` stroke="${INK}" stroke-width="2.500"`:''}/>`;
export const ln=(a,b,c,d,f=LINE,s=3,dash=0,o=1)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${f}" stroke-width="${s}" stroke-linecap="round"${dash?' stroke-dasharray="3 8"':''}${o<1?` opacity="${o}"`:''}/>`;
export const cv=(fn,n,f,s=3,o=1)=>`<path d="M${Array.from({length:n+1},(_,i)=>fn(i/n).map(v=>v.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="${f}" stroke-width="${s}" stroke-linecap="round" stroke-linejoin="round"${o<1?` opacity="${o}"`:''}/>`;
export const tx=(x,y,t,a='middle',st='')=>`<text x="${x}" y="${y}" text-anchor="${a}" style="${st}">${esc(t)}</text>`;
export const pk=(P,f,dur)=>calm?'':`<circle r="7" fill="${f}" stroke="${INK}" stroke-width="2"><animateMotion dur="${dur}s" repeatCount="indefinite" path="M${P.map(p=>p.map(R).join(' ')).join('L')}"/></circle>`;
export const spr=(k,x,y,s=4,c)=>{const D={bot:[24,62,.62],person:[20,46,.6],model:[24,46,.5],tools:[20,38,.62],doc:[18,38,.7],mail:[16,26,1],server:[20,42,.45],flag:[8,38,.62],bread:[22,30,.8]}[k];return`<g transform="translate(${x+D[0]*s/4} ${y+D[1]*s/4}) scale(${D[2]*s/4})">${OB[k](c)}</g>`};
export const BOT='bot',DOC='doc',MAIL='mail',TOOL='tools',DB='server',FLAG='flag',LOAF='bread';
export const scene=(w,N,E,a)=>{const X=i=>N[i][1]*(w-20)+10,y=62,P=(i,j,lo)=>lo?[[X(i),y],[X(i),y+62],[X(j),y+62],[X(j),y]]:[[X(i),y],[X(j),y]];
return svg(w,E.map(e=>cv(t=>{const p=P(e[0],e[1],e[2]),k=Math.min(p.length-2,Math.floor(t*(p.length-1))),u=t*(p.length-1)-k;return[0,1].map(i=>p[k][i]+(p[k+1][i]-p[k][i])*u)},30,INK,2.5)).join('')+(a?pk(P(a[0],a[1],a[3]),a[2],1.6):'')
+N.map(([t,,l],i)=>`<g transform="translate(${X(i)} ${y+16}) scale(.72)">${OB[{user:'person',bot:'bot',llm:'model',tool:'tools'}[t]]()}</g>`+`<rect x="${X(i)-l.length*4.200-7}" y="${y+26}" width="${l.length*8.400+14}" height="22" rx="7" fill="#fff"/>`+tx(X(i),y+42,l,'middle','font-size:'+(w<420?13:14)+'px')).join(''),132)};
export const svg=(w,b,h=H)=>`<svg viewBox="0 0 ${w} ${h}" height="${h}" role="img" aria-label="Lesson picture">${b}</svg>`;
export const bar=(n,p,c='',v=R(p*100)+'%')=>`<div class="row ${c}"><span>${esc(n)}</span><div class="bar"><u style="width:${cl(p*100,0,100)}%"></u></div><span>${v}</span></div>`;
export const code=(t,h)=>`<pre class="code">${t.split('\n').map((l,i)=>`<span class="${h.includes(i)?'h':''}">${esc(l)}</span>`).join('')}</pre>`;

