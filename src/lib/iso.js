/* isometric drawing kit: every object stands on (0,0) and grows upwards */
export const K='#1c2b33',COL={coral:'#ff6b4a',blue:'#4a7dff',yellow:'#ffbf3c',teal:'#2aa79b',ink:'#4b5a63',cream:'#fff4e2'};
export const shade=(c,k)=>{if(c.length===4)c='#'+[...c.slice(1)].map(x=>x+x).join('');const n=parseInt(c.slice(1),16);return'#'+[16,8,0].map(s=>Math.min(255,Math.max(0,Math.round(((n>>s)&255)*k))).toString(16).padStart(2,'0')).join('')};
export const pg=(p,f,x='')=>`<polygon points="${p.map(q=>q.join()).join(' ')}" fill="${f}" stroke="${K}" stroke-width="1.6" stroke-linejoin="round" ${x}/>`;
export const ph=(d,f='none',w=1.6,s=K,x='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
export const cc=(x,y,r,f,w=1.6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${w?` stroke="${K}" stroke-width="${w}"`:''}/>`;
export const rr=(x,y,w,h,r,f,s=1.6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${s?` stroke="${K}" stroke-width="${s}"`:''}/>`;
export const sh=(rx,ry=rx/2)=>`<ellipse cx="4" cy="4" rx="${rx}" ry="${ry}" fill="#b5763a" opacity=".28"/>`;
/* box: w runs down-right, d runs down-left, h up; L, R and T hold drawings laid onto each face */
export const bx=(x,y,w,d,h,c,o={})=>{const a=w/2,b=d/2,B=[x-a+b,y-a/2-b/2],r=[x+a+b,y+a/2-b/2],f=[x+a-b,y+a/2+b/2],l=[x-a-b,y-a/2+b/2],up=p=>[p[0],p[1]-h];
return pg([up(l),up(f),f,l],c)+pg([up(f),up(r),r,f],shade(c,.8))+pg([up(B),up(r),up(f),up(l)],o.t||shade(c,1.12))
+(o.L?`<g transform="matrix(1,.5,0,1,${l[0]},${l[1]-h})">${o.L}</g>`:'')+(o.R?`<g transform="matrix(1,-.5,0,1,${f[0]},${f[1]-h})">${o.R}</g>`:'')+(o.T?`<g transform="matrix(1,.5,-1,.5,${B[0]},${B[1]-h})">${o.T}</g>`:'')};
export const line=(x,y,w,c=K,s=2)=>ph(`M${x} ${y}h${w}`,'none',s,c);
export const OB={
person:(c='#ff6b4a')=>{const lo=c===COL.coral||c===COL.yellow;return sh(24)+`<ellipse cx="0" cy="1" rx="20" ry="9" fill="${shade(c,.75)}" stroke="${K}" stroke-width="1.6"/><ellipse cx="0" cy="-2" rx="20" ry="9" fill="${c}" stroke="${K}" stroke-width="1.6"/>`
+rr(-8,-24,7,22,3,'#33475b')+rr(1,-24,7,22,3,'#33475b')+(lo?ph('M-12-62Q-15-46-11-40L11-40Q15-46 12-62Z','#3a2430'):'')
+ph('M-11-44L-17-29','none',9)+ph('M-11-44L-17-29','none',6,c)+ph('M11-44L17-29','none',9)+ph('M11-44L17-29','none',6,c)+cc(-17,-27,3.6,'#d99a6c')+cc(17,-27,3.6,'#d99a6c')
+ph('M-14-21L-11-46Q0-52 11-46L14-21Z',c)+cc(0,-60,12,'#e3a878')+ph(lo?'M-12-59Q-14-75 0-75Q14-75 12-59Q8-68-3-68Q-9-66-12-59Z':'M-12-60Q-14-75 1-75Q14-74 12-60Q9-67 0-67Q-8-67-12-60Z','#3a2430')+cc(-4,-58,1.5,K,0)+cc(5,-58,1.5,K,0)+ph('M-3-53Q1-50 5-53')},
bot:(c='#ff6b4a')=>sh(24)+rr(-11,-14,8,13,3,'#33475b')+rr(3,-14,8,13,3,'#33475b')+ph('M-15-34L-22-24','none',5)+ph('M15-34L22-24','none',5)+cc(-22,-23,3.5,c)+cc(22,-23,3.5,c)+rr(-15,-40,30,28,8,'#fff')+rr(-8,-32,16,11,4,c)+ph('M0-72V-80','none',2.4)+cc(0,-82,3.6,COL.yellow)+rr(-21,-72,42,31,10,'#fff')+rr(-15,-66,30,19,7,K,0)+`<g class="eye">${rr(-8,-61,4.500,8,2,COL.yellow,0)+rr(4,-61,4.500,8,2,COL.yellow,0)}</g>`,
model:()=>sh(52)+[0,1,2].map(i=>ph(`M${-46+i*16} ${2+i*8}l-7 4M${46-i*16} ${2+i*8}l7 4`,'none',3)).join('')+bx(0,0,54,54,48,'#2aa79b',{L:rr(7,9,40,30,8,'#173f45',0)+`<g class="eye">${rr(16,18,5,8,2.5,'#ffe08a',0)+rr(33,18,5,8,2.5,'#ffe08a',0)}</g>`+ph('M21 31Q27 35 33 31','none',2,'#ffe08a'),R:[0,1,2,3].map(i=>line(9,12+i*8,36,'#bfe8df',2.4)).join(''),T:rr(12,12,30,30,6,'#8fdcd0')+ph('M27 18v18M18 27h18','none',3)}),
server:()=>sh(46)+[[-18,-9],[8,4]].map(([x,y])=>bx(x,y,26,40,66,'#3b4a63',{L:[0,1,2,3,4,5].map(i=>rr(3,5+i*10,20,7,1.5,'#24304a',0)+cc(7,8.5+i*10,1.6,i%2?'#ffbf3c':'#5fe0a8',0)).join('')})).join(''),
shop:(c='#ff6b4a')=>sh(58)+bx(0,0,64,52,40,'#fff4e2',{L:rr(8,16,20,24,2,'#7fb7c9')+rr(36,14,18,26,2,'#8a5a3a')+cc(50,28,1.5,COL.yellow,0),R:rr(12,14,28,16,2,'#7fb7c9')})+bx(0,-40,70,58,6,c)+[0,1,2,3,4].map(i=>{const x=-61+i*14,y=-36.500+i*7+3;return pg([[x,y-6],[x+14,y+1],[x+10,y+13],[x-4,y+6]],i%2?'#fff':c)}).join('')+ph('M0-52v-14','none',2.4)+cc(0,-72,9,COL.yellow)+ph('M-4-72h8M0-76v8','none',2),
chart:()=>sh(34)+ph('M-22-12v12M22 10v12','none',3)+bx(0,-6,56,6,50,'#fff',{L:[14,22,31,38].map((h,i)=>rr(7+i*11,44-h,7,h,1,[COL.blue,COL.teal,COL.yellow,COL.coral][i],1)).join('')+line(5,44,46)}),
hill:()=>sh(70)+ph('M-84 14Q-62-6-44-34Q-26-68 0-70Q26-66 42-36Q58-8 86 16Q40 38 0 36Q-46 36-84 14Z','#7fb069')+ph('M0-70Q26-66 42-36Q58-8 86 16Q44 36 8 36Q34 10 18-20Q10-46 0-70Z','#5f9150',0)+ph('M-58 2q12 6 22 0M-26-24q10 5 18 0M10 12q12 6 24 0','none',2)+`<g class="fog" fill="#fff" opacity=".85"><rect x="-70" y="-46" width="74" height="12" rx="6"/><rect x="-16" y="-30" width="84" height="12" rx="6"/></g>`,
flag:(c='#ff6b4a')=>sh(16)+`<ellipse cx="0" cy="0" rx="14" ry="6.500" fill="#fff" stroke="${K}" stroke-width="1.6"/>`+ph('M0 0V-66','none',3.6)+`<g class="wave">${ph('M1-65Q14-72 24-64T44-63V-42Q34-48 24-42T1-44Z',c)}</g>`,
tree:()=>sh(24)+rr(-4,-20,8,20,2,'#8a5a3a')+cc(-10,-34,14,'#6aa056')+cc(11,-36,14,'#5f9150')+cc(0,-50,17,'#7fb069'),
crowd:()=>[[-26,-8,'#4a7dff'],[8,-14,'#ffbf3c'],[-8,8,'#ff6b4a'],[26,4,'#2aa79b']].map(([x,y,c])=>`<g transform="translate(${x} ${y}) scale(.62)">${OB.person(c)}</g>`).join(''),
mailbox:()=>sh(24)+rr(-4,-26,8,28,2,'#8a5a3a')+bx(0,-24,40,26,24,'#4a7dff',{L:line(8,8,22,'#fff',3)})+ph('M22-40v-20h12v8h-12','#ff6b4a'),
gate:()=>sh(46)+bx(-26,-13,14,14,56,'#ffbf3c')+pg([[-26,-66],[26,-40],[26,-54],[-26,-80]],'#fff')+[0,1,2].map(i=>pg([[-20+i*16,-63+i*8],[-12+i*16,-59+i*8],[-12+i*16,-73+i*8],[-20+i*16,-77+i*8]],'#ff6b4a',0)).join('')+bx(26,13,14,14,56,'#ffbf3c'),
bin:()=>sh(26)+bx(0,0,34,34,34,'#6b7a86',{t:'#24303a',L:[0,1,2].map(i=>ph(`M${8+i*9} 6v22`,'none',2)).join(''),R:[0,1,2].map(i=>ph(`M${8+i*9} 6v22`,'none',2)).join('')}),
tools:()=>sh(34)+ph('M-14-34q0-18 14-18t14 18','none',4.500)+bx(0,0,46,32,28,'#ff6b4a',{L:line(0,10,46)+rr(17,6,12,10,2,COL.yellow),R:line(0,10,32)}),
box:()=>sh(34)+bx(0,0,40,40,34,'#e0a766',{T:rr(15,0,10,40,0,'#f6d9a8',1),L:rr(15,0,10,10,0,'#f6d9a8',1)+line(8,24,14)}),
crates:()=>sh(56)+[-1,0,1].map(i=>bx(i*30,i*15,26,28,24,['#4a7dff','#ffbf3c','#2aa79b'][i+1],{L:`<text x="13" y="18" text-anchor="middle" style="font:700 14px JetBrains Mono,monospace;fill:#fff">${i+1}</text>`})).join(''),
map:()=>sh(80)+bx(0,0,86,86,7,'#fff4e2',{t:'#cfe8b8',T:rr(0,36,86,12,0,'#fff',0)+rr(36,0,12,86,0,'#fff',0)+[[8,8,'#ff6b4a'],[58,10,'#4a7dff'],[10,58,'#ffbf3c'],[60,60,'#2aa79b'],[22,20,'#ffbf3c']].map(([x,y,c])=>rr(x,y,12,12,2,c)).join('')}),
cat:()=>sh(24)+ph('M16-6q18-2 14-20','none',8)+ph('M16-6q18-2 14-20','none',5,'#f2a154')+ph('M-15 0Q-18-34 0-36Q18-34 15 0Z','#f2a154')+ph('M-7 0Q-6-20 0-20T7 0Z','#fff4e2')+ph('M-16-62L-14-44M16-62L14-44','none',1)+ph('M-15-46L-16-64L-6-56Q0-58 6-56L16-64L15-46Q14-32 0-32T-15-46Z','#f2a154')+cc(-6,-46,2,K,0)+cc(6,-46,2,K,0)+ph('M-2-41L0-39L2-41M0-39v2'),
doc:()=>sh(24)+bx(0,0,38,4,50,'#fff',{L:line(6,10,18,COL.coral,3)+[0,1,2,3].map(i=>line(6,19+i*7,i%2?20:26,'#7b8a94',2)).join('')}),
dice:()=>sh(32)+bx(0,0,40,40,38,'#fff',{L:cc(20,19,4,COL.coral,0),R:[[11,10],[29,10],[11,28],[29,28]].map(p=>cc(...p,3.6,K,0)).join(''),T:[[10,10],[20,20],[30,30]].map(p=>cc(...p,3.6,K,0)).join('')}),
books:()=>sh(38)+bx(0,0,48,34,12,'#4a7dff',{L:line(6,6,14,'#fff',3)})+bx(2,-12,44,32,12,'#ffbf3c',{L:line(6,6,14,'#fff',3)})+bx(-2,-24,46,30,12,'#ff6b4a',{L:line(6,6,14,'#fff',3)}),
clock:()=>sh(30)+bx(0,0,48,6,48,'#fff',{L:rr(0,0,48,12,0,COL.coral)+[0,1,2].map(j=>[0,1,2,3].map(i=>rr(6+i*10,17+j*9,6,5,1,i===2&&j===1?COL.yellow:'#c9d2d8',0)).join('')).join('')}),
shelf:()=>sh(38)+bx(0,0,50,22,66,'#c98545',{L:[0,1,2].map(i=>rr(4,4+i*20,42,17,2,'#e8b06a')+rr(13,8+i*20,24,7,1,'#fff',1)).join('')}),
safe:()=>sh(38)+bx(0,0,44,44,42,'#6b7a86',{L:rr(5,5,34,32,3,'#93a2ad')+cc(22,21,8,'#fff')+ph('M22 21l4-5','none',2.4)}),
oven:()=>sh(38)+`<g class="steam">${ph('M-8-58q6-6 0-12t0-12M8-60q6-6 0-12','none',2.6,'#fff')}</g>`+bx(0,0,46,42,40,'#d9e1e6',{L:rr(7,14,32,20,3,'#ff9f43')+[0,1,2].map(i=>cc(11+i*12,7,2.6,K,0)).join(''),R:rr(7,14,28,20,3,'#b9c5cc')})+bx(8,-40,14,14,8,'#6b7a86'),
bread:()=>sh(36)+[-2,-1,0,1].map(i=>bx(i*13,i*6.500,9,30,24,'#f0c07a',{t:'#c98545',R:rr(3,4,24,17,4,'#ffe3b3',1)})).join(''),
hub:()=>sh(62)+bx(0,0,66,66,20,'#ffbf3c',{L:[0,1,2].map(i=>rr(8+i*18,5,12,9,2,K,0)).join(''),R:[0,1,2].map(i=>rr(8+i*18,5,12,9,2,K,0)).join(''),T:cc(33,33,17,'#fff')+ph('M26 24v8M40 24v8M23 32h20v4q0 8-10 8t-10-8Z','#ff6b4a',2)}),
desk:()=>sh(46)+[[-40,-2],[40,-2],[0,20]].map(([x,y])=>ph(`M${x} ${y-24}v24`,'none',4)).join('')+bx(0,-22,60,40,5,'#c98545',{T:rr(8,7,16,20,1,'#fff')+rr(32,10,16,20,1,'#ffe08a')}),
shield:(c)=>sh(22)+`<ellipse cx="0" cy="0" rx="18" ry="8" fill="#fff" stroke="${K}" stroke-width="1.6"/>`+ph('M0-68L25-58Q26-24 0-6Q-26-24-25-58Z','#2aa79b')+ph('M-10-38L-2-29L12-46','none',5,'#fff'),
car:(c='#ff6b4a')=>sh(50)+bx(0,-6,70,36,15,c)+bx(-5,-21,38,32,14,'#cfe6f5',{t:c})+[[-37,-1],[-1,17]].map(([x,y])=>cc(x,y,7.5,'#33475b')+cc(x,y,2.8,'#d9e1e6',0)).join(''),
lorry:()=>sh(62)+bx(34,13,24,42,34,'#ff6b4a',{L:rr(4,5,15,12,2,'#cfe6f5'),R:rr(5,5,32,13,2,'#cfe6f5')})+bx(-14,-11,72,42,46,'#fff4e2',{L:line(8,14,54,'#ff6b4a',4)+line(8,24,36,'#c9d2d8',4)})+[[-57,-10],[-16,11],[14,26]].map(([x,y])=>cc(x,y,8,'#33475b')+cc(x,y,3,'#d9e1e6',0)).join(''),
boat:()=>sh(56)+ph('M-50-26L46 10Q40 26 18 24L-38-4Q-50-12-50-26Z','#c98545')+ph('M-50-26Q-22-36 12-24Q38-12 46 10Q16 10-14-4Q-40-14-50-26Z','#e8b06a')+[[-24,-22],[-4,-14],[16,-6]].map(([x,y])=>pg([[x-9,y+4],[x+7,y-5],[x+14,y-1],[x-2,y+8]],'#8a5a3a')).join('')+ph('M-8-10L-44 18','none',4,'#8a5a3a'),
pipe:()=>sh(52)+bx(0,0,96,16,16,'#93a2ad',{L:line(6,8,84,'#d9e1e6',3)}),
mail:(c='#4a7dff')=>rr(-16,-24,32,22,3,c)+ph('M-15-22L0-11L15-22','none',2.2,'#fff')
};
export const TALL={car:58,lorry:80,boat:56,pipe:52,person:80,bot:92,model:104,server:112,shop:112,chart:66,hill:78,flag:76,tree:70,crowd:66,mailbox:76,gate:84,bin:62,tools:58,box:62,crates:54,map:56,cat:70,doc:66,dice:66,books:64,clock:68,shelf:92,safe:72,oven:92,bread:50,hub:60,desk:60,shield:74};
export const AT={a:[-184,62],b:[-68,122],c:[56,184],d:[188,262],f:[182,66],g:[-62,272],h:[-184,226],x:[120,258]};
