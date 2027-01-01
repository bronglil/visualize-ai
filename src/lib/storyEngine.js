/* The animated story stage. React decides WHICH scene to show; this engine draws and moves it.
   One loop moves the camera, the characters, their labels and the messages.
   Messages go one hop at a time: each leaves only when the one before has arrived. */
import { ST } from '../data/stories.js';
import { OB, COL, TALL, AT, K, rr } from './iso.js';
import { cl, esc, calm } from './draw.js';

export function createStory(root){
let id='',n=0,began=false,dead=false,shown={};
const q$=s=>root.querySelector(s),labsEl=()=>q$('#labs');
const posOf=(k,i)=>{const C=ST[id].cast[k];let p=C[1];for(let j=0;j<=i;j++){const m=ST[id].sc[j][3].mv;if(m&&m[k])p=m[k]}return AT[p]};
const NS='http://www.w3.org/2000/svg',cam={x:0,y:116,w:540},aim={...cam};let run=0,lastT=0,hops=[],clock=0,tags=[],ratio=.7,seen='',stale=true;
const RAD={model:54,shop:60,server:48,hub:62,hill:74,crates:52,crowd:44,gate:42,oven:42,map:74};
const DROP={hill:38,map:46,hub:36,shop:32,model:30,crates:30,crowd:16,gate:24};
const chip=t=>{const w=Math.max(34,t.length*9.500+20);return t==='mail'?`<g transform="translate(0 12)">${OB.mail('#3565e8')}</g>`:`<ellipse cy="19" rx="${w/3}" ry="4" fill="#b5763a" opacity=".3"/>`+rr(-w/2,-14,w,28,14,'#fff',2)+`<text y="5.500" text-anchor="middle" style="font:700 15px JetBrains Mono,monospace;fill:${K}">${esc(t)}</text>`};
const tile=(p,c,r=1)=>`<path d="M${p[0]-58*r} ${p[1]}l${58*r}-${29*r} ${58*r} ${29*r}-${58*r} ${29*r}Z" fill="${c}"/>`;
/* keep every label and bubble inside the stage; a bubble's tail still points at its speaker */
const place=e=>{const B=e._B,[x,y,up]=e._at(),w=e._w,h=e._h,X=(x-cam.x+cam.w/2)/cam.w*B.w,Y=(y-cam.y)/cam.w*B.w+B.h/2,l=cl(X,w+5,B.w-w-5),t=up?cl(Y-h,5,B.h-h-5):cl(Y,5,B.h-h-5);e.style.transform=`translate(${l-w}px,${t}px)`;if(up)e.style.setProperty('--t',cl(X-l,14-w,w-14)+'px')};
const frame=t=>{run=0;if(dead||!root.firstChild)return;const dt=calm?9:Math.min(.05,(t-lastT)/1000||.016);lastT=t;const k=1-Math.exp(-dt*4.200);
for(const q of['x','y','w'])cam[q]+=(aim[q]-cam[q])*k;const vh=cam.w*ratio,sig=[cam.x,cam.y,cam.w,vh].map(v=>v.toFixed(1)).join(),moved=sig!==seen;if(moved){seen=sig;root.firstChild.setAttribute('viewBox',`${(cam.x-cam.w/2).toFixed(1)} ${(cam.y-vh/2).toFixed(1)} ${cam.w.toFixed(1)} ${vh.toFixed(1)}`)}let walk=false;
for(const i in shown){const o=shown[i];if(o.at&&Math.hypot(o.to[0]-o.p[0],o.to[1]-o.p[1])<.2)continue;walk=true;o.at=1;o.p[0]+=(o.to[0]-o.p[0])*k*.7;o.p[1]+=(o.to[1]-o.p[1])*k*.7;const far=Math.hypot(o.to[0]-o.p[0],o.to[1]-o.p[1])>3;o.e.setAttribute('transform',`translate(${o.p[0].toFixed(1)} ${(o.p[1]-(far?Math.abs(Math.sin(t/110))*4:0)).toFixed(1)})`)}
if(!calm&&hops.length){clock+=dt;const D=1.35,total=hops.length*D+1.5;if(clock>total)clock=0;const i=Math.floor(clock/D),u=(clock-i*D)/1.05;
hops.forEach((h,j)=>{const on=j===i;h.line.setAttribute('stroke-width',on?4:2.500);h.line.setAttribute('stroke',on?'#ff6b4a':K);h.c.style.opacity=on&&u<1.02?Math.min(1,u*8):0;if(on&&u<=1.02){const e=u<.5?2*u*u:1-((-2*u+2)**2)/2,v=cl(e,0,1);h.c.setAttribute('transform',`translate(${h.s[0]+(h.t[0]-h.s[0])*v} ${h.s[1]+(h.t[1]-h.s[1])*v-15-Math.sin(v*Math.PI)*10})`)}
if(on&&u>=1&&!h.hit){h.hit=1;const o=shown[h.b];if(o){o.e.firstChild.classList.remove('hit');void o.e.getBoundingClientRect();o.e.firstChild.classList.add('hit');const r=document.createElementNS(NS,'g');r.setAttribute('class','ring');r.innerHTML=tile([0,0],'none').replace('/>',' stroke="#ff6b4a" stroke-width="3.5"/>');r.setAttribute('transform',`translate(${o.to})`);q$('#ways').append(r);setTimeout(()=>r.remove(),900)}}if(!on)h.hit=0})}
if(moved||walk||stale){stale=false;tags.forEach(place)}if(!calm)run=requestAnimationFrame(frame)};
const kickLoop=()=>{if(!run){lastT=performance.now();run=requestAnimationFrame(frame)}};
const tagOf=(cls,k,text,at)=>{const e=document.createElement('div');e.className=cls;e.dataset.k=k;e.textContent=text;labsEl().append(e);e._at=at;e._B={w:labsEl().clientWidth,h:labsEl().clientHeight};e._w=e.offsetWidth/2;e._h=e.offsetHeight;tags.push(e);return e};
/* frame everything on stage, leaving room for bubbles and the start button */
const fit=()=>{if(!root.firstChild)return;const o=ST[id].sc[n][3],W=root.clientWidth||700,Hh=root.clientHeight||480;ratio=Hh/W;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;[...o.on].forEach(k=>{const p=posOf(k,n),C=ST[id].cast[k];x0=Math.min(x0,p[0]-80);x1=Math.max(x1,p[0]+80);y0=Math.min(y0,p[1]-TALL[C[0]]-(o.say?.[k]?64:14));y1=Math.max(y1,p[1]+(DROP[C[0]]||14)+34)});
let w=cl(Math.max(x1-x0,(y1-y0)/ratio),340,1100);const pad=!began&&n===0?100*w/W:0;w=cl(Math.max(w,(y1-y0+pad)/ratio),340,1200);aim.w=w;aim.x=(x0+x1)/2;aim.y=(y0+y1+pad)/2;tags.forEach(e=>{e._B={w:W,h:Hh}});stale=true;if(calm)frame(0)};
const drawStory=()=>{const st=ST[id],o=st.sc[n][3],fresh=!root.firstChild;
if(fresh){let f='';for(let i=-24;i<=24;i++)f+=`<path d="M${i*44-1000} -370l2000 1000M${i*44+1000} -370l-2000 1000" stroke="#e4d6bf" stroke-width="1.5"/>`;root.innerHTML=`<svg role="img"><g>${f}</g><g id="ways"></g><g id="objs"></g><g id="chips"></g></svg><div id="labs"></div>`;shown={}}
root.firstChild.setAttribute('aria-label',st.sc[n][0]);
const keys=[...o.on].sort((a,b)=>posOf(a,n)[1]-posOf(b,n)[1]);
for(const k in shown)if(!o.on.includes(k)){const e=shown[k].e;e.classList.add('gone2');setTimeout(()=>e.remove(),350);delete shown[k]}
let order=0;keys.forEach(k=>{const C=st.cast[k];let s=shown[k];if(!s){const e=document.createElementNS(NS,'g');e.innerHTML=`<g class="in new" style="animation-delay:${.1+order++*.16}s">${OB[C[0]](C[3]&&COL[C[3]])}</g>`;s=shown[k]={e,p:[...posOf(k,Math.max(0,n-1))]}}s.to=posOf(k,n);q$('#objs').append(s.e);s.e.firstChild.classList.toggle('talk',!!o.say?.[k])});
hops=[];q$('#chips').innerHTML='';q$('#ways').innerHTML=[...(o.hi||'')].map(k=>`<g class="glow">${tile(posOf(k,n),'#ffbf3c')}</g>`).join('');
const twin=(o.go||[]).map(([a,b])=>(o.go||[]).some(([c,d])=>c===b&&d===a));
(o.go||[]).forEach(([a,b,t],i)=>{const p=posOf(a,n),q=posOf(b,n),d=Math.hypot(q[0]-p[0],q[1]-p[1])||1,u=[(q[0]-p[0])/d,(q[1]-p[1])/d],off=twin[i]?9:0,ra=RAD[st.cast[a][0]]||30,rb=(RAD[st.cast[b][0]]||30)+10,s=[p[0]+u[0]*ra-u[1]*off,p[1]+u[1]*ra*.75+u[0]*off],e=[q[0]-u[0]*rb-u[1]*off,q[1]-u[1]*rb*.75+u[0]*off];
const w=document.createElementNS(NS,'g');w.setAttribute('class','way');w.style.animationDelay=.35+i*.15+'s';w.innerHTML=`<path d="M${s}L${e}" stroke="${K}" stroke-width="2.5" stroke-linecap="round"/><path d="M1 0l-12-6v12z" fill="${K}" transform="translate(${e}) rotate(${Math.atan2(u[1],u[0])*180/Math.PI})"/>`;q$('#ways').append(w);
const c=document.createElementNS(NS,'g');c.innerHTML=chip(t);c.style.opacity=0;q$('#chips').append(c);if(calm){c.style.opacity=1;c.setAttribute('transform',`translate(${(s[0]+e[0])/2} ${(s[1]+e[1])/2-15})`)}hops.push({s,t:e,b,c,line:w.firstChild,hit:0})});clock=-.9;
labsEl().innerHTML='';tags=[];keys.forEach((k,i)=>{const C=st.cast[k],s=shown[k];if(C[2])tagOf('lab',k,C[2],()=>[s.p[0],s.p[1]+(DROP[C[0]]||14)]);if(o.say?.[k])tagOf('bub',k,o.say[k],()=>[s.p[0],s.p[1]-TALL[C[0]]-12,1])});
seen='';fit();if(fresh)Object.assign(cam,aim,{w:aim.w*1.15});
if(run)cancelAnimationFrame(run),run=0;if(calm)frame(0);else kickLoop()};


return{
  show(lesson,scene,started){if(lesson!==id||!root.firstChild){root.innerHTML='';shown={}}id=lesson;n=scene;began=started;drawStory()},
  replay(){root.innerHTML='';shown={};drawStory()},
  resize(){if(root.firstChild)fit()},
  destroy(){dead=true;cancelAnimationFrame(run);root.innerHTML=''}
};
}
