// Chapter 33, Shock, Electrolytes, and Fluid. Text: ['b', ...] = core text, shown bold; ['n', ...] = explanation, shown smaller.
// {view:part} before words = where the arrow points while those words are spoken. Words inside pictures are English in both languages.
// Every picture is drawn here from scratch. Two models run through the chapter: one blood circuit (red) and one water tank with three rooms (blue).
// Every ion keeps one color: Na orange, K purple, Ca bone, Mg green, Cl grey green, phosphate yellow, lactate pink.
{
const TP={},W={},LB={},NM={},TT={},own=new Set();let cur={};
const INK='#11282b',TEAL='#0e5a60',TEM='#2a8088',TEL='#cfe4e2',RED='#b0152a',DRD='#7d1020',BLU='#1f5fa8',WAT='#4f9fd3',WAL='#cbe5f4',ORA='#c4560f',GRE='#2f7d4f',GRL='#d5ebdc',PUR='#6b3f95',YEL='#ffd23f',GLD='#9a6a00',GRY='#56727a',LIN='#b9cccc',WHI='#ffffff',SKN='#f2c4a2';
const n1=n=>Math.round(n*10)/10,seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const rnd=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// ---- marks
const P=(d,f='none',s=null,w=3,x='')=>`<path d="${d}" fill="${f}"${s?` stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`:''}${x?' '+x:''}/>`;
const L=(d,s=INK,w=4,x='')=>P(d,'none',s,w,x);
const E=(x,y,a,b,f,s=null,w=3,z='')=>`<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(a)}" ry="${n1(b)}" fill="${f}"${s?` stroke="${s}" stroke-width="${w}"`:''}${z?' '+z:''}/>`;
const O=(x,y,r,f,s,w,z)=>E(x,y,r,r,f,s,w,z);
const R=(x,y,w,h,f,s=null,r=12,k=3,z='')=>`<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${r}" fill="${f}"${s?` stroke="${s}" stroke-width="${k}"`:''}${z?' '+z:''}/>`;
const A=(x,y,s,c,r=0,fx=0)=>`<g transform="translate(${n1(x)} ${n1(y)})${r?` rotate(${r})`:''}${s!==1||fx?` scale(${fx?-s:s} ${s})`:''}">${c}</g>`;
const T=(x,y,t,o={})=>String(t).split('|').map((q,i)=>`<text class="lt${o.h?'':' nw'}" x="${n1(x)}" y="${n1(y+i*(o.s||30)*1.14)}" text-anchor="${o.a||'middle'}" style="font-size:${o.s||30}px;fill:${o.c||INK};font-weight:${o.w||600}">${q}</text>`).join('');
const Tl=(x,y,t,o={})=>T(x,y,t,{a:'start',...o}),Tr=(x,y,t,o={})=>T(x,y,t,{a:'end',...o}),B=(x,y,t,o={})=>T(x,y,t,{s:36,w:700,...o});
const nums=d=>{const o=[];for(const[,c,a]of d.matchAll(/([MLCQTHV])([^MLCQTHV]*)/g)){const n=(a.match(/-?\d*\.?\d+/g)||[]).map(Number);c==='H'?o.push(n[0],o[o.length-1]):c==='V'?o.push(o[o.length-2],n[0]):o.push(...n)}return o};
const head=(x,y,a,c,w)=>{const z=w*2.2+9,q=(g,k)=>`${n1(x+k*Math.cos(a+g))} ${n1(y+k*Math.sin(a+g))}`;return P(`M${q(0,z*.35)}L${q(2.55,z)}L${q(3.1416,z*.5)}L${q(-2.55,z)}Z`,c)};
// arrow along a line. d: dashes that run, e: a head at both ends, b: a bar instead of a head
const ar=(d,c=INK,w=7,o={})=>{const n=nums(d),k=n.length,x=n[k-2],y=n[k-1];let i=k-4;while(i>0&&Math.hypot(x-n[i],y-n[i+1])<3)i-=2;const a=Math.atan2(y-n[i+1],x-n[i]),b=Math.atan2(n[1]-n[3],n[0]-n[2]);
 return L(d,c,w,o.d?`stroke-dasharray="2 14" class="a-flow"`:'')+(o.b?L(`M${n1(x-17*Math.sin(a))} ${n1(y+17*Math.cos(a))}L${n1(x+17*Math.sin(a))} ${n1(y-17*Math.cos(a))}`,c,w+1):head(x,y,a,c,w))+(o.e?head(n[0],n[1],b,c,w):'')};
const lead=(x,y,X,Y,c=INK)=>L(`M${x} ${y}L${X} ${Y}`,c,2.6)+O(X,Y,5.5,c);
const no=(x,y,s=1)=>A(x,y,s,O(0,0,20,RED,WHI,3)+L('M-7 -7L7 7M7 -7L-7 7',WHI,6)),ok=(x,y,s=1)=>A(x,y,s,O(0,0,20,GRE,WHI,3)+L('M-9 1L-2 8L10 -7',WHI,6)),qm=(x,y,s=1)=>A(x,y,s,O(0,0,20,ORA,WHI,3)+T(0,10,'?',{s:30,c:WHI,w:700}));
const num=(x,y,n,c=TEAL,s=1)=>A(x,y,s,O(0,0,24,c,WHI,3)+T(0,11,n,{s:32,c:WHI,w:700}));
const wid=(t,s)=>Math.max(...String(t).split('|').map(q=>q.length))*s*.53;
const tag=(x,y,t,c=TEAL,o={})=>{const s=o.s||30,w=o.w||wid(t,s)+36,n=String(t).split('|').length,h=n*s*1.14+20;return R(x-w/2,y-h/2,w,h,o.f||c,o.f?c:null,o.r||16)+T(x,y-h/2+s*.92+9,t,{s,c:o.f?c:WHI,w:700})};
const curve=(q,z)=>{const n=q.length,g=i=>z?q[(i+n)%n]:q[Math.max(0,Math.min(n-1,i))];let d=`M${n1(q[0][0])} ${n1(q[0][1])}`;for(let i=0;i<(z?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2);d+=`C${n1(b[0]+(c[0]-a[0])/6)} ${n1(b[1]+(c[1]-a[1])/6)} ${n1(c[0]-(e[0]-b[0])/6)} ${n1(c[1]-(e[1]-b[1])/6)} ${n1(c[0])} ${n1(c[1])}`}return d+(z?'Z':'')};
const blob=(x,y,r,n,k,s,sx=1)=>{const g=rnd(s*7919+13);g();return curve(Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n,q=r*(1+(g()-.5)*k);return[x+q*Math.cos(a)*sx,y+q*Math.sin(a)]}),1)};
// ---- motion: SMIL, runs only while the picture is shown
const run=(d,n,t,s,o={})=>seq(n,i=>`<g>${typeof s==='function'?s(i):s}<animateMotion path="${d}" dur="${t}s" begin="${n1(-(i+(o.o||0))*t/n)}s" repeatCount="indefinite"${o.r?' rotate="auto"':''}/></g>`);
const mv=(ty,v,t,o={})=>`<animateTransform attributeName="transform" type="${ty}" values="${v.join(';')}" dur="${t}s"${o.kt?` keyTimes="${o.kt.join(';')}"`:''} repeatCount="indefinite" additive="sum"/>`;
const pulse=(t=1,k=1.06)=>mv('scale',[1,k,1,1],t,{kt:[0,.18,.42,1]});
const lg=(id,a,b,c,v=0)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`,rg=(id,a,b,c)=>`<radialGradient id="${id}" cx=".38" cy=".3" r=".82"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
const GR={qHe:rg('qHe','#ee8577','#c8433d','#8a2322'),qHp:rg('qHp','#d9a79c','#b37b72','#80504a'),qKi:rg('qKi','#cf7763','#a84f3f','#74301f'),qLi:rg('qLi','#bb6950','#964530','#6a2a19'),qBr:rg('qBr','#fbdcd5','#ecb5ac','#cc8279'),qLu:rg('qLu','#fbdcd6','#f0b3a9','#d08579'),qGu:rg('qGu','#fbd9cb','#eeb3a0','#cb7d6a'),qRb:rg('qRb','#f1847a','#cf3b39','#94201f'),qNe:rg('qNe','#ffffff','#e9e3f5','#c3b4dd'),qNu:rg('qNu','#a486c6','#6b4594','#432765'),qPl:rg('qPl','#d9c2ea','#b18acb','#8159a3'),qEn:rg('qEn','#fbd3c7','#efac9b','#cf7f6d'),qWa:lg('qWa','#a9d9f1','#5caadb','#2f7fb3',1),qBl:lg('qBl','#d9434a','#b3202c','#7f0f1c',1),qPm:lg('qPm','#fae9b0','#f0cf72','#d9ab43',1),qAr:lg('qAr','#bf3532','#ea7a6d','#a72a28',1),qVe:lg('qVe','#456bb0','#8eaee3','#3b5e9f',1),qSt:lg('qSt','#f7fafb','#d5dfe3','#a3b3ba'),qBo:rg('qBo','#fffaf0','#f0e4c8','#cdb78a'),qCe:rg('qCe','#fef0e6','#f7cdb8','#e2a187'),qGl:lg('qGl','#ffffff','#e8f2f6','#c4d8e0'),qAd:rg('qAd','#fbe3a0','#eec04e','#c08d1f'),qSk:rg('qSk','#fbdac2','#f2c4a2','#dda47f'),qGn:rg('qGn','#a9d3b4','#5c9f72','#2f7049')};
// a picture: id, name on its tab, title, drawing, height. The width is always 1000
const V=(id,name,title,fn,h=900,still=.6)=>{W[id]=()=>{cur={};let s=fn();const d=Object.keys(GR).filter(k=>s.includes(`url(#${k})`)).map(k=>GR[k]).join('');s=(d?`<defs>${d}</defs>`:'')+s;s=s.replace(/ id="([^"]+)"/g,` id="${id}-$1"`).replace(/url\(#/g,`url(#${id}-`);
 for(const t in TP)if(t.startsWith(id+':')){const k=t.slice(id.length+1);s=s.replace(new RegExp(`data-k="${k}" data-c="[^"]*"`),`data-k="${k}" data-c="${TP[t].join(' ')}"`)}return`<svg class="sc" viewBox="0 0 1000 ${h+24}" role="img" aria-label="${String(title).replace(/"/g,'')}"${/<animate/.test(s)?` data-loop="${still}"`:''}>${s}</svg>`};
 if(own.has(id))throw Error('two pictures named '+id);NM[id]=name;TT[id]=title;own.add(id);W[id]();for(const k in cur)LB[`${id}:${k}`]=[cur[k]]};
// TP: places where the arrow was moved so that it does not cover a word (src/98_tips.js, made by tips.py): name, caption, tip of the arrow. G = seen only while it is pointed at. H = a spot with no drawing of its own. S = there only in these steps
const K=(k,cap,x,y,s='',c='')=>{k.split(' ').forEach((q,i)=>cur[q]=Array.isArray(cap)?cap[i]:cap);return`<g data-k="${k}" data-c="${n1(x)} ${n1(y)}"${c?` class="${c}"`:''}>${s}</g>`},S=(steps,s)=>`<g data-at="${steps}">${s}</g>`,hl=s=>`<g class="hl">${s}</g>`;
// ---- blood and cells
const rbc=(x=0,y=0,r=15)=>O(x,y,r,'url(#qRb)','#8a1d1d',r*.1)+E(x-r*.1,y-r*.08,r*.42,r*.36,'#e8776d',null,0,'opacity=".75"');
const neu=(x,y,r=34,o={})=>A(x,y,r/34,P(blob(0,0,34,11,.14,o.s||3),'url(#qNe)',o.on?RED:'#8f7bb5',o.on?4:2.6)+P('M-15 -6C-20 -18 -4 -22 -2 -12C2 -24 18 -18 13 -6C24 -2 18 14 8 10C6 20 -8 20 -8 10C-20 12 -24 0 -15 -6Z','url(#qNu)')+(o.on?seq(7,i=>{const a=i*.9;return O(24*Math.cos(a),24*Math.sin(a),3,RED)}):''));
const plt=(x,y,r=12,s=1)=>P(blob(x,y,r,9,.55,s),'url(#qPl)','#6d4a90',2);
const endo=(x,y,w,n,o={})=>seq(n,i=>{const c=w/n,X=x+c*i+c/2;return(o.gap||[]).includes(i)?'':A(X,y,1,P(`M${-c/2+2} 0C${-c/4} ${-(o.t||13)} ${c/4} ${-(o.t||13)} ${c/2-2} 0C${c/4} ${o.t||13} ${-c/4} ${o.t||13} ${-c/2+2} 0Z`,'url(#qEn)','#b8695a',2)+E(0,0,c*.16,(o.t||13)*.42,'#8b5a86'))});
const drop=(x,y,s=1,c=WAT,k='#2f7fb3')=>A(x,y,s,P('M0 -20C9 -6 13 0 13 8A13 13 0 1 1 -13 8C-13 0 -9 -6 0 -20Z',c,k,2.4)),bdrop=(x,y,s=1)=>drop(x,y,s,'url(#qRb)','#8a1d1d');
const ION={Na:['Na⁺','#e8761a'],K:['K⁺','#7a4aa8'],Ca:['Ca²⁺','#b08a4e'],Mg:['Mg²⁺','#3d9157'],Cl:['Cl⁻','#5f8f7e'],HCO3:['HCO₃⁻','#2d78b8'],PO4:['PO₄','#b89400'],Lac:['Lac⁻','#c94f7c'],H:['H⁺','#c0282f'],Glu:['Glc','#9a7b2e'],Prot:['Prot','#7c8a35']};
const ion=(k,x,y,r=26)=>{const small=r<37,t=small?ION[k][0].replace(/[⁺⁻²]/g,''):ION[k][0],n=t.length,q=r*(n>4?.62:n>3?(small?.66:.76):n>2?.92:small?1.02:.9);return O(x,y,r,ION[k][1],WHI,r*.1)+T(x,y+q*.34,t,{s:q,c:WHI,w:700})};
// ---- things
// bag of fluid hanging: c color of the fluid, f how full, lab words on its label
const bag=(x,y,s,c,lab,f=.8,o={})=>{const fs=o.s||Math.max(27,25/s);return A(x,y,s,L('M0 -14V0',GRY,6)+P('M-52 0H52Q64 0 64 14V150Q64 176 30 182L18 200H-18L-30 182Q-64 176 -64 150V14Q-64 0 -52 0Z','url(#qGl)','#7f97a0',3.4)+P(`M-59 ${n1(172-162*f)}H59V150Q58 172 28 177L16 194H-16L-28 177Q-58 172 -59 150Z`,c,null,0,'opacity=".92"')+(lab?R(-48,48,96,String(lab).split('|').length*fs*1.05+14,WHI,'#9fb3ba',6,2)+T(0,52+fs*.92,lab,{s:fs,w:700}):'')+R(-8,200,16,16,'#cfdade','#7f97a0',3,2))};
const bbag=(x,y,s,lab='',f=.85)=>bag(x,y,s,'url(#qBl)',lab,f),pbag=(x,y,s,lab='',f=.85)=>bag(x,y,s,'url(#qPm)',lab,f);
// bottle filled to a level
const bot=(x,y,s,c,f=1)=>A(x,y,s,P('M-14 -180H14V-160C14 -140 40 -136 40 -108V-14Q40 0 26 0H-26Q-40 0 -40 -14V-108C-40 -136 -14 -140 -14 -160Z','url(#qGl)','#7f97a0',3)+(f?P('M-14 -156H14C15 -138 37 -134 37 -108V-14Q37 -3 26 -3H-26Q-37 -3 -37 -14V-108C-37 -134 -15 -138 -14 -156Z',c):'')+R(-17,-198,34,20,RED,null,4)+L('M-27 -104V-30',WHI,5,'opacity=".45"'));
const therm=(x,y,h,f,c=RED,s=1)=>A(x,y,s,R(-15,-h,30,h+6,WHI,'#7f97a0',15,3.4)+O(0,18,26,WHI,'#7f97a0',3.4)+O(0,18,18,c)+R(-7,-h*f,14,h*f+14,c,null,7));
const dial=(x,y,r,f,c,t,o={})=>{const a=Math.PI*(1-f),q=(k,g)=>`${n1(x+k*Math.cos(g))} ${n1(y-k*Math.sin(g))}`;return L(`M${x-r} ${y}A${r} ${r} 0 0 1 ${x+r} ${y}`,'#d5e2e2',r*.24)+L(`M${x-r} ${y}A${r} ${r} 0 0 1 ${q(r,a)}`,c,r*.24)+L(`M${x} ${y}L${q(r*.78,a)}`,INK,r*.08)+O(x,y,r*.1,INK)+(t?T(x,y+r*.5,t,{s:o.s||30,w:700}):'')};
const clock=(x,y,r,a=0,b=90,c=TEAL)=>O(x,y,r,WHI,c,r*.12)+seq(12,i=>{const g=i*Math.PI/6;return L(`M${n1(x+r*.74*Math.cos(g))} ${n1(y+r*.74*Math.sin(g))}L${n1(x+r*.84*Math.cos(g))} ${n1(y+r*.84*Math.sin(g))}`,c,r*.05)})+L(`M${x} ${y}V${n1(y-r*.62)}`,INK,r*.09,`transform="rotate(${b} ${x} ${y})"`)+L(`M${x} ${y}V${n1(y-r*.42)}`,INK,r*.12,`transform="rotate(${a} ${x} ${y})"`)+O(x,y,r*.09,INK);
// chart frame: returns places on it
const chart=(x,y,w,h,x0,x1,y0,y1)=>{const X=v=>n1(x+(v-x0)/(x1-x0)*w),Y=v=>n1(y+h-(v-y0)/(y1-y0)*h);return{X,Y,line:(q,c,k=6,z='')=>L('M'+q.map(p=>X(p[0])+' '+Y(p[1])).join('L'),c,k,z),cur:(q,c,k=6,z='')=>L(curve(q.map(p=>[X(p[0]),Y(p[1])])),c,k,z),d:q=>curve(q.map(p=>[X(p[0]),Y(p[1])])),
 axis:(xt=[],yt=[],xl='',yl='',o={})=>yt.map(v=>{const[a,b]=[].concat(v);return L(`M${x} ${Y(a)}H${x+w}`,'#dbe6e6',2)+Tr(x-12,Y(a)+9,b??a,{s:26,c:GRY})}).join('')+L(`M${x} ${y}V${y+h}H${x+w}`,INK,4)+xt.map(v=>{const[a,b]=[].concat(v);return T(X(a),y+h+32,b??a,{s:26,c:GRY})}).join('')+(xl?T(x+w/2,y+h+(xt.length?70:40),xl,{s:28,c:INK}):'')+(yl?Tl(x-(o.yo||0),y-20,yl,{s:28}):'')}};
// electrocardiogram: beats across w, each part can be changed. Baseline is y
const ecg=(x,y,w,n,o={})=>{const u=w/n,p={p:14,pr:.17,q:-9,r:92,s:-22,wd:.075,st:0,t:26,tw:.17,tn:0,qt:.42,u:0,...o};let q=[];for(let i=0;i<n;i++){const X=x+u*i,a=v=>n1(X+v*u);let k=p.pr,s=`${i?'L':'M'}${a(0)} ${y}`;s+=p.p?`L${a(.05)} ${y}Q${a(.09)} ${n1(y-p.p*2)} ${a(.13)} ${y}L${a(k+.05)} ${y}`:`L${a(k+.05)} ${y}`;k+=.05;s+=`L${a(k+p.wd*.25)} ${n1(y-p.q)}L${a(k+p.wd*.8)} ${n1(y-p.r)}L${a(k+p.wd*1.5)} ${n1(y-p.s)}L${a(k+p.wd*1.9)} ${n1(y-p.st)}`;const e=k+p.qt,m=p.tw;s+=`L${a(e-m)} ${n1(y-p.st)}`+(p.tn?`L${a(e-m*.5)} ${n1(y-p.t)}L${a(e)} ${y}`:`C${a(e-m*.6)} ${n1(y-p.st)} ${a(e-m*.75)} ${n1(y-p.t*1.02)} ${a(e-m*.5)} ${n1(y-p.t)}C${a(e-m*.3)} ${n1(y-p.t*1.02)} ${a(e-m*.3)} ${y} ${a(e)} ${y}`);if(p.u)s+=`Q${a(e+.07)} ${n1(y-p.u*2)} ${a(e+.13)} ${y}`;q.push(s+`L${a(1)} ${y}`)}return q.join('')};
const paper=(x,y,w,h,c='#f2c9c9')=>R(x,y,w,h,'#fffafa','#dfa9a9',8,2)+L(seq(Math.floor(w/25)-0,i=>i?`M${x+i*25} ${y+2}V${y+h-2}`:'')+seq(Math.floor(h/25),i=>i?`M${x+2} ${y+i*25}H${x+w-2}`:''),c,1);
const trace=(d,c=RED,t=3,w=5)=>L(d,c,w)+`<g>${O(0,0,9,c,WHI,3)}<animateMotion path="${d}" dur="${t}s" repeatCount="indefinite"/></g>`;
// ---- organs, front view. The patient's right is on the left of the picture
const heart=(o={})=>P('M-34 -78C-40 -104 -38 -120 -34 -136H-12C-14 -118 -14 -104 -10 -84Z','url(#qVe)','#3b5e9f',2.6)+P('M4 -74C-6 -128 22 -150 52 -134C66 -126 66 -108 60 -92L42 -96C46 -110 42 -116 34 -114C24 -110 26 -90 30 -72Z','url(#qAr)','#8e1f1f',2.6)+L('M18 -138V-156M34 -142V-160M48 -136L56 -152','#c94842',9)+P('M22 -76C30 -100 54 -104 72 -100L74 -82C58 -84 48 -78 44 -64Z','url(#qVe)','#3b5e9f',2.4)+P('M-46 -66C-66 -44 -62 -8 -40 16C-14 44 28 72 58 78C78 60 84 14 74 -20C66 -50 44 -72 16 -78C-8 -84 -34 -80 -46 -66Z',o.pale?'url(#qHp)':'url(#qHe)','#7d2220',3)+P('M-46 -66C-60 -52 -62 -30 -52 -14C-40 -30 -30 -52 -28 -78C-36 -76 -42 -72 -46 -66Z',o.pale?'#c08d84':'#b4524a','#7d2220',2)+L('M30 -70C22 -30 34 24 58 70M30 -40C10 -28 -6 -8 -12 14','#f1b45f',4,'opacity=".85"')+L('M34 -62C28 -26 38 24 58 64','#a3211f',3);
const kidney=(o={})=>P('M10 -70C50 -84 84 -44 84 4C84 52 50 84 14 74C-10 66 -14 44 0 24C10 10 10 -8 0 -22C-14 -44 -10 -62 10 -70Z','url(#qKi)','#6c2b1c',3)+(o.cut?P('M26 -54C54 -52 68 -24 66 4C66 36 46 58 22 56C12 48 14 36 20 24C28 8 28 -8 20 -26C14 -38 16 -48 26 -54Z','#e7b7a2')+[[44,-34,-40],[56,-2,0],[46,32,38]].map(([x,y,r])=>A(x,y,1,P('M10 -14L-12 0L10 14Z','#a34632','#7d3020',1.6),r)).join('')+P('M22 -26C36 -14 36 14 22 26L-10 10V-8Z','#f2d588','#b98f3a',2):'')+L('M2 4C-14 10 -16 40 -14 96','#e8c76a',11)+L('M4 -8H-44','#d24a41',9)+L('M4 4H-44','#5f84c9',9);
const brain=()=>P('M-70 10C-84 -30 -56 -70 -14 -74C30 -80 72 -56 74 -14C76 14 58 28 34 28C28 44 -4 42 -14 30C-40 34 -62 30 -70 10Z','url(#qBr)','#a8615a',3)+P('M10 32C28 26 50 30 54 42C50 56 24 58 12 50Z','#dd9d94','#a8615a',2.4)+P('M-6 34L4 72H22L18 40Z','#e9b9ad','#a8615a',2.4)+L('M-54 -8C-40 -22 -30 0 -14 -14M-44 -42C-28 -54 -20 -30 -2 -42M-8 -70C-4 -56 12 -58 10 -42M22 -66C22 -50 40 -50 38 -34M50 -40C40 -28 58 -20 48 -8M-52 14C-34 8 -24 20 -8 12M14 -24C24 -14 18 -2 34 2M0 6C14 14 20 6 32 14','#b87068',3);
const lungs=(o={})=>L('M0 -112V-58M0 -58L-30 -32M0 -58L30 -32','#dfe8ea',15)+L('M0 -112V-58M0 -58L-30 -32M0 -58L30 -32','#9fb0b6',15,'opacity=".3"')+P('M-16 -76C-50 -96 -86 -34 -92 26C-96 66 -78 76 -50 62C-28 52 -14 48 -14 24Z',o.f||'url(#qLu)','#ad5f54',3)+P('M16 -76C50 -96 86 -34 92 26C96 66 78 76 50 62C40 56 38 44 28 38C18 32 14 24 14 6Z',o.f||'url(#qLu)','#ad5f54',3)+L('M-88 0C-66 -4 -42 4 -16 18M-60 -52C-50 -34 -34 -22 -16 -16M88 4C66 -2 48 -14 16 -34','#b8695d',2.6,'opacity=".7"');
const liver=()=>P('M-104 -30C-96 -58 -40 -66 20 -58C66 -52 104 -44 112 -28C108 -12 78 -8 52 6C28 20 10 34 -24 48C-60 62 -92 58 -102 30C-108 10 -108 -14 -104 -30Z','url(#qLi)','#5c2414',3)+L('M24 -56C26 -36 24 -14 20 10','#5c2414',3)+L('M-84 -36C-60 -48 -30 -50 0 -48','#d68f76',5,'opacity=".6"');
const gut=()=>L('M-70 54V-34Q-70 -56 -48 -54Q0 -40 48 -54Q70 -56 70 -34V44Q70 62 48 60','#b8695a',29)+L('M-70 54V-34Q-70 -56 -48 -54Q0 -40 48 -54Q70 -56 70 -34V44Q70 62 48 60','#eeb3a0',22)+L('M-38 -20Q-10 -34 14 -20T44 -14Q50 6 18 4T-34 10Q-42 30 -8 28T38 30Q36 50 6 48T-34 50','#b8695a',23)+L('M-38 -20Q-10 -34 14 -20T44 -14Q50 6 18 4T-34 10Q-42 30 -8 28T38 30Q36 50 6 48T-34 50','#f3c3b2',17);
const adrenal=()=>P('M-52 26C-48 -8 -22 -34 6 -36C30 -36 50 -10 58 26C36 14 -26 12 -52 26Z','url(#qAd)','#8a6312',3)+P('M-30 14C-24 -8 -8 -18 6 -18C20 -18 32 -4 38 14C20 8 -12 8 -30 14Z','#9a4f3a','#7a3826',2);
const muscle=()=>P('M-78 0C-60 -8 -50 -26 0 -28C50 -26 60 -8 78 0C60 8 50 26 0 28C-50 26 -60 8 -78 0Z','#bf5145','#7f2c25',3)+L('M-54 -6Q0 -22 54 -6M-60 2Q0 -4 60 2M-54 9Q0 20 54 9','#e08a7c',3)+P('M-78 0L-58 -6V6ZM78 0L58 -6V6Z','#f4ead3');
const bone=()=>P('M-70 -18C-88 -30 -98 -8 -84 0C-98 8 -88 30 -70 18C-50 10 50 10 70 18C88 30 98 8 84 0C98 -8 88 -30 70 -18C50 -10 -50 -10 -70 -18Z','url(#qBo)','#a58f5f',3);
// person standing, front view, about 760 high, feet at 0,0. o.sk skin, o.top shirt, o.leg trousers, o.hair, o.face: sad ill
const face=(o={})=>P('M-46 -10C-48 -52 -26 -66 0 -66C26 -66 48 -52 46 -10C44 26 22 50 0 50C-22 50 -44 26 -46 -10Z',o.sk||'url(#qSk)','#b98a68',2.6)+E(-47,-4,8,13,o.sk||SKN,'#b98a68',2)+E(47,-4,8,13,o.sk||SKN,'#b98a68',2)+P(o.f?'M-52 6C-62 -60 -30 -84 0 -82C30 -84 62 -60 52 6C48 -14 44 -28 38 -38C16 -34 -20 -36 -34 -46C-42 -34 -48 -14 -52 6Z':'M-49 -14C-54 -62 -28 -78 2 -78C34 -78 54 -58 49 -14C44 -30 42 -36 34 -44C14 -38 -18 -40 -32 -48C-42 -38 -44 -30 -49 -14Z',o.hair||'#4a3328')+(o.eyes==='x'?L('M-24 -8H-10M10 -8H24','#4a3328',4):o.eyes==='droop'?E(-17,-6,6,5,'#2b1d18')+E(17,-6,6,5,'#2b1d18')+L('M-27 -12Q-17 -13 -8 -8M27 -12Q17 -13 8 -8','#8d6a55',4):E(-17,-7,5.5,6.5,'#2b1d18')+E(17,-7,5.5,6.5,'#2b1d18'))+L(o.sad?'M-24 -24L-10 -28M24 -24L10 -28':'M-26 -25Q-17 -30 -9 -25M26 -25Q17 -30 9 -25','#5a4034',3.4)+L('M0 -4Q5 8 -3 11','#c18f6d',3)+L(o.sad?'M-13 31Q0 22 13 31':'M-14 25Q0 35 14 25',o.lip||'#a4504a',4);
const man=(o={})=>{const s=o.sk||SKN,t=o.top||'#7fb3b1',l=o.leg||'#4c6076';return L('M-90 -566C-120 -500 -128 -440 -134 -344',s,40)+L('M90 -566C120 -500 128 -440 134 -344',s,40)+E(-136,-322,20,27,s)+E(136,-322,20,27,s)+(o.bare?'':L('M-92 -566C-112 -530 -116 -510 -120 -480',t,50)+L('M92 -566C112 -530 116 -510 120 -480',t,50))+L('M-42 -330L-48 -170L-50 -28',o.bare?s:l,62)+L('M42 -330L48 -170L50 -28',o.bare?s:l,62)+P('M-80 0C-82 -22 -62 -30 -44 -26H-22V0Z M80 0C82 -22 62 -30 44 -26H22V0Z','#3a3f4a')+R(-22,-634,44,56,s,null,10)+P('M-104 -580C-80 -606 -40 -608 -22 -612Q0 -596 22 -612C40 -608 80 -606 104 -580C112 -520 92 -460 84 -420C80 -390 84 -350 82 -312H-82C-84 -350 -80 -390 -84 -420C-92 -460 -112 -520 -104 -580Z',o.bare?s:t,o.bare?'#c08e6b':'#4d8583',2.6)+(o.bare?P('M-83 -346H83L84 -262Q42 -250 0 -276Q-42 -250 -84 -262Z','#5b7f9a'):'')+A(0,-684,1,face(o))};
const doc=(o={})=>man({top:'#ffffff',leg:'#2a8088',...o})+L('M-26 -606C-30 -540 -8 -520 0 -500M26 -606C30 -540 8 -520 0 -500V-470',TEAL,6)+O(0,-460,12,'#8ea2aa',INK,2)+L('M0 -440V-314',LIN,3);
const sol=(o={})=>man({top:'#7d8a5a',leg:'#69754b',...o})+P('M-58 -712C-60 -776 60 -776 58 -712L66 -700H-66Z','#69754b','#4c5636',3);
// patient lying on a stretcher, side view, head on the right. 640 wide
const lie=(o={})=>R(-330,6,650,26,'#dfe8ea','#8ea2aa',12,3)+L('M-250 32V120M250 32V120','#8ea2aa',12)+O(-250,132,17,'#4b5b61',WHI,4)+O(250,132,17,'#4b5b61',WHI,4)+P('M150 6C150 -26 262 -32 280 6Z',WHI,'#b9c9ce',3)+L('M-306 -16H-120',o.sk||SKN,34)+P('M-316 4C-330 -10 -326 -44 -310 -44C-298 -44 -300 -24 -296 -4Z',o.sk||SKN)+P('M-150 4C-150 -56 -60 -74 40 -70C110 -68 156 -54 160 -20L156 4Z',o.top||'#a9cfd6','#5f949d',3)+E(222,-44,46,38,o.sk||SKN,'#b98a68',2.6)+P('M262 -28C276 -60 252 -92 212 -86C228 -74 242 -52 262 -28Z',o.hair||'#4a3328')+P('M206 -84L200 -96L216 -88Z',o.sk||SKN)+L('M190 -62L200 -58',"#2b1d18",4)+L('M178 -42Q184 -36 192 -38',o.lip||'#a4504a',4)+L('M120 -34C60 -20 20 -14 -40 -12',o.sk||SKN,26)+O(-46,-12,16,o.sk||SKN);
const pig=(c='#efb0a4')=>E(0,-46,92,46,c,'#b56f63',3)+L('M-54 -16V6M-28 -10V6M36 -10V6M60 -16V6','#d98f82',17)+P('M70 -80C96 -96 126 -78 128 -52C128 -30 106 -22 88 -26Z',c,'#b56f63',3)+E(130,-50,11,15,'#dc8f83','#b56f63',2.4)+P('M84 -84L82 -110L104 -92Z','#dc8f83','#b56f63',2.4)+O(108,-66,4,'#3a2320')+L('M-90 -58Q-112 -66 -104 -80Q-94 -88 -92 -74','#b56f63',5);
const dog=(c='#c79a6b')=>E(0,-62,80,34,c,'#7d5a36',3)+L('M-52 -40L-58 6M-32 -36L-30 6M38 -36L36 6M58 -40L62 6',c,15)+P('M58 -84C66 -116 98 -122 116 -106L142 -98C146 -86 128 -80 112 -80C104 -66 84 -58 66 -62Z',c,'#7d5a36',3)+P('M74 -112C62 -108 58 -84 66 -70C80 -78 84 -96 84 -110Z','#8d6337')+O(106,-101,4,'#2b1d18')+O(143,-96,6,'#2b1d18')+L('M-78 -72Q-108 -86 -110 -114',c,12);
// ---- the two models of the chapter
// water tank: three rooms side by side. a cells, b between the cells, c blood vessel; each 0 to 1 full
const tank=(x,y,w,h,o={})=>{const g=10,wa=w*.56,wb=w*.25,wc=w*.19,f=(X,ww,l,c,k)=>R(X,y+h*(1-l),ww,h*l,c,null,0)+(l>0?L(`M${n1(X)} ${n1(y+h*(1-l))}q${n1(ww/8)} -9 ${n1(ww/4)} 0t${n1(ww/4)} 0t${n1(ww/4)} 0t${n1(ww/4)} 0`,k,5):'');const v={a:.8,b:.8,c:.8,...o};
 return R(x-8,y-8,w+16,h+16,WHI,'#7f97a0',16,4)+f(x,wa,v.a,'#8fc6e8','#5a9fcb')+f(x+wa,wb,v.b,'#cfe8f5','#93c6e2')+f(x+wa+wb,wc,v.c,'#e9837c','#c2403c')+seq(o.nr??4,i=>rbc(x+wa+wb+wc*(.3+.42*(i%2)),y+h-26-i*Math.max(24,h*.14),13))+L(`M${n1(x+wa)} ${y}V${y+h}`,'#6b8f3a',g,'stroke-dasharray="16 12" stroke-linecap="butt"')+L(`M${n1(x+wa+wb)} ${y}V${y+h}`,'#c9705c',g,'stroke-dasharray="34 10" stroke-linecap="butt"')+(o.lab===0?'':T(x+wa/2,y+h+42,o.la||'in the cells',{s:o.ls||30})+T(x+wa+wb/2,y+h+42,o.lb||'between',{s:o.ls||30})+T(x+wa+wb+wc/2,y+h+42,o.lc||'in vessels',{s:o.ls||30,c:RED}))};
// blood circuit: pump on the left, arteries on top, small vessels on the right, veins below. sp seconds for one round, n red cells, wide small vessels
const CIR='M250 330C250 200 330 150 480 150H640C760 150 800 210 800 300V420C800 510 760 570 640 570H480C330 570 250 520 250 420Z';
const circ=(o={})=>{const w=o.w||44,cp=o.wide?30:16,pale=o.pale;const caps=seq(5,i=>{const X=700+i*48,b=o.wide?16:0;return L(`M${X} 268C${X-b} 320 ${X+b} 400 ${X} 452`,'#b5636a',cp+6)+L(`M${X} 268C${X-b} 320 ${X+b} 400 ${X} 452`,o.wide?'#e9b3b8':'#d98d95',cp)});
 return L('M262 330C250 200 340 150 480 150H640C760 150 796 190 796 262','#8e1f1f',w+8)+L('M262 330C250 200 340 150 480 150H640C760 150 796 190 796 262','#e36a60',w)+L('M796 458C796 530 760 570 640 570H480C340 570 250 520 262 400','#2f4f8c',w+14)+L('M796 458C796 530 760 570 640 570H480C340 570 250 520 262 400','#86a6de',w+6)+L('M690 262H902M690 458H902','#a04a55',18)+caps+(o.sp?run(CIR,o.n||14,o.sp,rbc(0,0,o.r||12)):'')+A(250,365,1.5,heart({pale}))};
const tet=(x,y,s=1,l=0)=>A(x,y,s,O(-8,-8,9,RED)+O(8,-8,9,RED)+O(-8,8,9,'#8a1d1d')+O(8,8,9,'#8a1d1d')+(l?L('M-8 -8L8 8M8 -8L-8 8',YEL,4):''));
const sch=(x,y)=>Tr(x,y,'schematic',{s:25,c:GRY});
const topics={},XP=BI('ภาพเสริม','Extra picture');
// topic: id, pictures, where the pictures come from (1 = extra picture, 'Figure 33.1+' = figure and extra), rows [b or n, Thai, English]. The arrows stand in the English words; {} in the Thai takes them in the same order
const topic=(id,views,from,rows)=>{topics[id]={views,src:[].concat(from).map(q=>q===1?XP:typeof q==='string'&&q.endsWith('+')?q.slice(0,-1)+' · '+XP:q),text:rows.map(([k,t,e])=>{const c=e.match(/\{[^}]*\}/g)||[];let i=0;const h=t.replace(/\{\}/g,()=>c[i++]||'{MISSING}');if(i!==c.length)throw Error(`${id}: ${i} arrows in Thai, ${c.length} in English: ${e.slice(0,50)}`);return[k,BI(h,e)]})}};
// ==== the chapter in brief, the three rooms, history (pages 221-226)
V('map',BI('ทั้งบท','The chapter'),'From bleeding to daily fluid care',()=>
L('M150 170H820Q900 170 900 260V330Q900 410 820 410H200Q110 410 110 490V570Q110 650 190 650H860','#d6e5e4',46)+L('M150 170H820Q900 170 900 260V330Q900 410 820 410H200Q110 410 110 490V570Q110 650 190 650H860',WHI,4,'stroke-dasharray="18 18"')
+K('cell','Shock: tissue is not perfused enough',214,196,P(blob(190,170,78,10,.12,4),'url(#qCe)','#c0806a',4)+O(196,176,26,'url(#qNu)')+L('M100 96Q180 60 270 100','#c9403c',15)+bdrop(290,130,.8)+T(190,296,'Shock',{s:36,w:700}))
+K('stop','First find the bleeding and stop it',560,190,L('M430 170H650',SKN,74)+L('M430 170H650','#e6b48f',74,'opacity=".25"')+R(520,126,34,88,'#3a3f4a',null,6)+R(500,106,76,20,'#6b7b84','#3a3f4a',8,3)+bdrop(640,238,.9)+no(664,238,.8)+T(546,296,'Stop the bleeding',{s:36,w:700}))
+K('blood','Replace blood with blood',820,480,bbag(740,354,.62)+pbag(822,354,.62)+A(904,430,1,plt(0,0,26,2)+plt(-14,30,20,5)+plt(18,26,16,3))+T(820,530,'Give blood',{s:36,w:700}))
+K('tri','Break the lethal triad',490,440,therm(380,440,96,.4,BLU)+O(480,410,44,'#fbe7c6',ORA,4)+T(480,422,'pH',{s:36,c:ORA,w:700})+bdrop(580,408,1.7)+T(480,530,'Cold, acid, not clotting',{s:36,w:700}))
+K('day','Then keep water and ions right each day',330,700,tank(150,596,230,120,{lab:0,nr:2})+ion('Na',480,640,34)+ion('K',560,680,34)+ion('Ca',640,636,34)+ion('Mg',720,680,34)+ion('PO4',800,640,34)+T(480,790,'Daily water and electrolytes',{s:36,w:700})),840);
V('tk',BI('ห้องน้ำสามห้อง','Three rooms'),'Body water sits in three rooms',()=>
K('a','Most water is inside the cells',240,430,'')+tank(60,250,800,380,{})
+K('b','Interstitial or third space',610,470,ar('M456 420H560',BLU,9,{e:1}))+K('c','The only room we can reach directly',800,380,bag(796,20,.72,'url(#qWa)','IV')+L('M796 164V300',WAT,9)+drop(796,318,.8))
+K('mv','Water keeps moving between the rooms',712,540,ar('M660 540H760',BLU,9,{e:1})+ar('M456 560H560',BLU,9,{e:1}))
+K('chg','Illness and treatment change it all the time',300,140,bdrop(130,120,1.5)+P(blob(260,110,38,9,.4,7),'#b7c46a','#6f7d25',3)+A(390,130,.62,brain())+clock(530,112,44)+T(330,210,'bleeding, sepsis, hormones, time',{s:30})),720);
V('ann',BI('ค.ศ. 1650','The year 1650'),'Anne Green wakes up',()=>{const pet=(x,f)=>A(x,800,.72,man({top:'#33363d',leg:'#33363d',hair:'#6d4a2e'})+P('M-60 -600Q0 -560 60 -600L48 -630H-48Z',WHI,'#b9c4c8',3)+P('M-70 -742H70L48 -752L40 -806H-40L-48 -752Z','#24262b'),0,f);
 return R(0,800,1000,100,'#e3d6bf',null,0)+pet(140)+pet(870,1)
 +S('br co ru all',P('M250 560H770L800 700H220Z','#8a5a34','#5d3a1e',5)+A(500,560,.86,L('M-306 -16H-120',SKN,34)+P('M-150 4C-150 -56 -60 -74 40 -70C110 -68 156 -54 160 -20L156 4Z','#e9e4d6','#b8ae95',3)+E(222,-44,46,38,SKN,'#b98a68',2.6)+P('M180 -72C200 -100 280 -90 276 -20C290 10 262 14 250 -8C262 -40 240 -70 180 -72Z','#8d5a2b')+L('M190 -50L202 -47','#2b1d18',4)+L('M178 -34Q184 -28 192 -30','#a4504a',4)+L('M120 -34C60 -20 20 -14 -40 -12',SKN,26))+P('M220 700H800L812 740H208Z','#6f4526','#5d3a1e',4)+L('M250 566H770','#5d3a1e',12))
 +S('wa',R(220,560,580,150,'#c8574d','#7d2a24',26,5)+R(220,520,560,90,'#e6d9c0','#b8ae95',30,4)+A(330,520,.8,face({f:1,hair:'#8d5a2b'}))+A(500,520,.8,face({f:1,hair:'#3d2b27'}))+R(220,590,580,120,'#d9695e','#7d2a24',26,5)+L('M260 640H760M260 676H760','#e9988f',5))
 +K('br','She takes a breath in the coffin',640,440,hl(L('M650 480Q630 450 650 424T640 370M690 476Q676 450 694 424T684 372','#8fb3bd',7))+S('br',T(500,330,'a breath, a rattle',{s:36,w:700})))
 +K('co','Hot cordial, and she coughs',640,452,S('co',P('M600 430H664L652 480H612Z',YEL,GLD,4)+L('M614 416Q606 400 616 386M640 416Q632 400 642 386','#c9a13a',5)+T(500,330,'hot cordial',{s:36,w:700})))
 +K('ru','Rubbing her hands, arms and feet',420,486,S('ru',ar('M330 470H440',ORA,8,{e:1})+ar('M500 440H590',ORA,8,{e:1})+T(500,330,'rub the limbs, bandage them',{s:36,w:700})))
 +K('wa','A warm bed, with someone to keep her warm',420,560,S('wa',T(500,440,'a warm bed',{s:36,w:700})))
 +K('ti','Two days later her memory was normal',620,96,L('M170 100H830',TEAL,7)+[[170,'0'],[390,'12 h'],[610,'24 h'],[830,'2 days']].map(([x,t],i)=>O(x,100,15,i?GRE:RED,WHI,3)+T(x,60,t,{s:32,w:700})).join('')+T(390,146,'speaks',{s:28})+T(610,146,'answers|questions',{s:28})+T(830,146,'memory|normal',{s:28})+T(170,146,'coffin|opened',{s:28}))},900);
V('def',BI('นิยาม','The definition'),'Shock: inadequate perfusion of tissue',()=>
L('M20 420H640','#8e1f1f',96)+L('M20 420H640','#f3b7b1',84)+run('M20 420H620',7,6,i=>[rbc(0,-10,22),ion('Glu',0,8,29),ion('Prot',0,-4,30),rbc(0,14,22),ion('Na',0,-8,27),ion('HCO3',0,6,31),rbc(0,0,22)][i])
+K('cell','The cell needs flow, not only oxygen',800,470,P(blob(790,420,150,12,.12,6),'url(#qCe)','#c0806a',5)+O(816,440,46,'url(#qNu)','#432765',3)+[[720,350],[740,500],[850,330]].map(([x,y])=>E(x,y,32,16,'#f0a56a','#a85e25',3)+L(`M${x-18} ${y}q6 -10 12 0t12 0t12 0`,'#a85e25',3)).join(''))
+K('nut','Oxygen, fuel, buffers, antibodies, hormones',330,410,ar('M560 420H640',INK,10))
+K('sup','Supply: volume, hemoglobin, cardiac output',230,218,T(250,40,'Supply',{s:38,w:700,c:RED})+dial(120,180,62,.5,RED,'blood|volume')+dial(290,180,62,.5,RED,'Hb')+dial(460,180,62,.5,RED,'cardiac|output'))
+K('use','Use: infection and drugs change it',850,210,T(790,40,'Use',{s:38,w:700,c:ORA})+P(blob(720,140,40,9,.4,3),'#b7c46a','#6f7d25',3)+T(720,226,'infection')+R(840,112,74,54,WHI,ORA,27,4)+R(840,112,37,54,ORA,null,0)+T(880,226,'drugs'))
+K('ton','Vessel tone matters as well',330,640,T(500,600,'Vessel tone',{s:38,w:700,c:PUR})+[[210,40,'normal'],[500,92,'nerves cut off'],[800,92,'sepsis']].map(([x,w,t],i)=>L(`M${x-120} 690H${x+120}`,'#8e1f1f',w+10,'stroke-linecap="butt"').replace('stroke-linecap="round"','')+L(`M${x-120} 690H${x+120}`,'#f3b7b1',w,'').replace('stroke-linecap="round"','')+T(x,776,t,{s:30})).join('')),800);
V('wor',BI('เส้นเวลา','Timeline'),'What people thought shock was',()=>L('M110 60V850',TEAL,8)+[['le','1743','Le Dran: shock is the blow itself','#7f97a0'],['gu','1815','Guthrie: an unstable body','#7f97a0'],['ch','1830–31','Cholera: first IV water and salt',BLU],['gr','1872','Gross: “rude unhinging|of the machinery of life”',PUR],['ne','1880s','Surgeons blame the nerves',ORA],['cr','1899','Crile: blood pressure falls',RED],['vo','later','Crile: volume lost matters most',RED]].map(([k,y,t,c],i)=>K(k,['First used for the blow, not the body','Unstable physiology','Water and salts into the vein','A famous definition','A failing nervous system was blamed','Falling pressure explains the signs','Volume matters more than pressure'][i],150,94+i*118,O(110,86+i*118,18,c,WHI,4)+Tl(160,80+i*118,y,{s:34,w:700,c})+Tl(330,80+i*118,t,{s:32})+[L('M846 62l34 34',INK,9)+R(866,72,60,34,'#8a5a34','#5c3a1e',6,3,'transform="rotate(45 890 92)"'),A(890,236,.085,man(),14),A(880,326,.9,drop(0,0,1.7)+drop(40,14,1.1)),[[868,452,28],[914,474,20]].map(([x,y,r])=>O(x,y,r,'none',PUR,9)+seq(8,i=>{const a=i*Math.PI/4;return L(`M${n1(x+(r+5)*Math.cos(a))} ${n1(y+(r+5)*Math.sin(a))}L${n1(x+(r+12)*Math.cos(a))} ${n1(y+(r+12)*Math.sin(a))}`,PUR,8)})).join(''),A(890,562,.5,brain())+L('M892 596L880 616H898L886 636',YEL,7),dial(890,694,38,.22,RED),bot(890,848,.5,'url(#qBl)',.35)][i])).join('')
,900);
V('kin',BI('ระบบของ Crile','Crile’s system'),'Crile’s kinetic system runs out of fuel',()=>{const st=(k,x,y,o,t,l,cap)=>K(k,cap,x+92,y+20,A(x,y,.9,o)+T(x,y+106,t,{s:30,w:700})+R(x-60,y+126,120,24,WHI,GRY,8,3)+S('br ad li th all',R(x-56,y+130,112*l,16,GRE,null,5))+S('ex',R(x-56,y+130,16,16,RED,null,5)));
 return K('br','The brain sends impulses after injury',560,120,A(500,110,1.1,brain())+Tl(610,110,'Injury reaches|the brain',{s:32,w:700}))+ar('M420 190L240 340',ORA,8,{d:1})+ar('M500 210V330',ORA,8,{d:1})+ar('M580 190L760 340',ORA,8,{d:1})
 +st('ad',180,420,adrenal(),'epinephrine',.9,'Adrenal medulla: epinephrine')+st('li',500,420,A(0,0,.8,liver()),'glycogen to sugar',.9,'Liver: glycogen becomes sugar')+st('th',820,420,P('M-10 0C-60 -70 -84 -30 -70 30C-60 64 -20 50 -10 20H10C20 50 60 64 70 30C84 -30 60 -70 10 0Z','url(#qHe)','#7d2220',3),'thyroid hormone',.9,'Thyroid hormone')
 +K('ex','Stores run out, pressure falls, shock follows',520,740,S('ex',T(500,660,'All stores empty',{s:36,w:700,c:RED})))+(c=>c.axis([],[],'','')+c.cur([[0,8],[3,9],[6,8.6],[7,5],[8,2.4],[10,1.4]],RED,8)+Tl(c.X(7.3),c.Y(7.4),'blood pressure',{s:30,c:RED}))(chart(160,690,700,130,0,10,0,10))},860);
V('bla',BI('สาเหตุห้าแบบ','Five causes'),'Five causes of shock, 1930',()=>circ({sp:7})
+K('vol','Hematogenic: too little blood',560,140,bdrop(560,196,1.4)+bdrop(588,232,1)+tag(560,70,'Hematogenic: blood lost',RED))
+K('neu','Neurogenic: the nerves fail',892,340,L('M960 210Q900 260 940 300T900 350',YEL,9)+L('M960 210Q900 260 940 300T900 350',GLD,2)+tag(850,230,'Neurogenic',GLD))
+K('vas','Vasogenic: vessels wide, as in sepsis',880,430,P(blob(930,430,30,9,.4,3),'#b7c46a','#6f7d25',3)+tag(836,520,'Vasogenic',ORA))
+K('car','Cardiogenic: the pump fails',214,400,tag(150,620,'Cardiogenic',PUR)+L('M200 330L222 352L206 374L232 392',YEL,8))
+K('ecf','Large fluid loss: diarrhea, vomiting, fistula',540,640,drop(480,640,1.5)+drop(540,664,1.2)+drop(596,640,1.5)+tag(540,740,'Large-volume loss of extracellular fluid',BLU)),800);
V('thr',BI('Third space','Third space'),'Fluid that is in the body but out of reach',()=>
K('no','Before injury',220,310,'')+S('no all',tank(80,170,840,360,{a:.8,b:.7,c:.85}))+S('in',tank(80,170,840,360,{a:.8,b:.95,c:.45,nr:3}))
+K('in','Extracellular fluid moves into injured tissue',650,330,S('in',ar('M790 330H690',BLU,13)+tag(652,120,'swollen, injured tissue',ORA)))+T(500,640,'Same water in the body, less in the vessels',{s:34,w:700}),700);
V('wig',BI('Wiggers prep','The Wiggers prep'),'Hold the pressure at 40 and watch the bottle',()=>{const c=chart(130,110,800,330,0,10,0,120);return c.axis([],[40,80,120],'time','arterial pressure (mm Hg)')+L(`M130 ${c.Y(40)}H930`,ORA,4,'stroke-dasharray="14 10"')+c.cur([[0,110],[.8,104],[1.4,42],[2,40]],RED,8)
 +K('set','Bleed to a set point, usually 40 mm Hg',c.X(1.5),c.Y(46),T(c.X(1.9),c.Y(100),'bleed',{s:32,c:RED,w:700}))
 +K('com','Pressure climbs, so more blood is drawn',c.X(3.6),c.Y(58),c.line([[2,40],[2.5,60],[2.6,40],[3.2,58],[3.3,40],[4,56],[4.1,40],[4.8,52],[5,40]],GRE,7)+T(c.X(3.4),c.Y(88),'pressure rises by itself',{s:30,c:GRE,w:700}))
 +K('irr','Now blood must be given back: irreversible',c.X(6.9),c.Y(32),c.line([[5,40],[5.6,26],[5.7,40],[6.3,24],[6.4,40],[7,22],[7.1,40],[7.8,18],[8,40],[8.6,20],[9.6,4]],RED,7)+T(c.X(7.4),c.Y(62),'pressure keeps falling',{s:30,c:RED,w:700}))
 +S('set all',bot(300,800,1.2,'url(#qBl)',0)+P('M256 752H344V786Q344 796 330 796H270Q256 796 256 786Z','url(#qBl)'))+S('com',bot(300,800,1.2,'url(#qBl)',1)+ar('M470 640H366',RED,10))+S('irr',bot(300,800,1.2,'url(#qBl)',0)+P('M256 720H344V786Q344 796 330 796H270Q256 796 256 786Z','url(#qBl)')+ar('M366 640H470',RED,10))
 +A(640,770,1.5,dog())+S('com',tag(640,560,'Compensated',GRE))+S('irr',tag(640,560,'Uncompensated',RED))},840);
V('sy1',BI('ใบหน้าและผิวหนัง','Face and skin'),'Shock seen from the outside',()=>A(500,1010,1.28,man({bare:1,sk:'#d3c6bd',sad:1,eyes:'droop',lip:'#8d7f9a',hair:'#4a3328'}))
+K('men','Mental state: apathy, slow answers, restless',450,120,Tl(20,70,'Mental state',{s:34,w:700,c:PUR})+Tl(20,112,'apathy, slow replies,|weak voice, restless',{s:28}))
+K('cou','Sunken eyes, drooping lids, anxious look',524,130,Tr(985,70,'Face',{s:34,w:700,c:PUR})+Tr(985,112,'anxious, sunken|dull eyes, lids droop',{s:28}))
+K('ski','Skin pale, moist, clammy, mottled, cold',560,520,Tr(985,330,'Skin',{s:34,w:700,c:BLU})+Tr(985,372,'pale or gray,|moist, clammy,|mottled below',{s:28})+[[448,724],[470,700],[546,716],[566,740],[327,560],[340,520],[672,560],[664,596]].map(([x,y],i)=>P(blob(x,y,16,7,.6,i+3),'#a98bb0',null,0,'opacity=".6"')).join(''))
+K('mou','Dry, pale, parched tongue',506,174,Tl(20,330,'Tongue',{s:34,w:700,c:BLU})+Tl(20,372,'dry, parched',{s:28}))
+K('mus','Weak, floppy muscles, tremor',340,470,Tl(20,520,'Muscles',{s:34,w:700,c:ORA})+Tl(20,562,'floppy, weak,|tremor, slow|reflexes',{s:28}))
+K('gen','Thirst, vomiting, very little urine',500,540,Tr(985,600,'General',{s:34,w:700,c:ORA})+Tr(985,642,'thirst, vomiting,|diarrhea, oliguria',{s:28})),760);
V('sy2',BI('ไหลเวียนและหายใจ','Circulation and breathing'),'Shock measured from the inside',()=>
K('vei','Superficial veins collapse and stay flat',250,150,T(250,60,'Veins',{s:34,w:700,c:BLU})+L('M120 120H380','#2f4f8c',16)+L('M120 120H380','#86a6de',8)+T(250,186,'collapsed, do not fill',{s:28}))
+K('hea','Heart sounds feeble, rate rapid',770,130,A(660,130,.62,heart({pale:1}))+T(850,90,'Heart',{s:34,w:700,c:RED})+T(850,132,'feeble sounds,|rapid rate',{s:28}))
+K('pul','A rapid, thready pulse',250,330,trace('M90 330'+seq(9,i=>`l10 0l8 -18l10 26l6 -8`),RED,3,5)+T(250,280,'Radial pulse',{s:34,w:700,c:RED})+T(250,390,'rapid, thready',{s:28}))
+K('bp','Low pressure and a small pulse pressure',740,340,T(740,280,'Blood pressure',{s:34,w:700,c:RED})+dial(740,390,72,.22,RED,'low, small pulse pressure',{s:28}))
+K('res','Breathing usually faster, with deep sighs',250,540,A(120,560,.62,lungs())+Tl(210,510,'Breathing',{s:34,w:700,c:TEAL})+Tl(210,552,'usually faster,|occasional deep sigh',{s:28}))
+K('che','Venous oxygen low, alkali reserve low',740,570,T(740,510,'Blood',{s:34,w:700,c:PUR})+T(740,552,'volume down, venous O₂ down,|A-V O₂ difference up, CO₂ down,|alkali reserve down',{s:28}))
+K('tem','Temperature can be low, normal or high',250,700,therm(110,740,92,.4,BLU,.9)+Tl(160,690,'Temperature: any',{s:32,w:700})+Tl(160,730,'metabolic rate reduced (?)',{s:28})),790);
V('mod',BI('แบบจำลองสัตว์','Animal models'),'Three ways to study bleeding',()=>[['con',170,'Controlled',BLU,'the scientist|sets the pressure','easy to repeat,|artificial'],['unc',500,'Uncontrolled',RED,'the animal|bleeds freely','most realistic,|most variable'],['hyb',830,'Hybrid',GRE,'grade V liver cut,|then packing','realistic and|repeatable']].map(([k,x,t,c,a,b],i)=>K(k,['Controlled: easy to repeat but artificial','Uncontrolled: real but very variable','Hybrid: standard liver wound, then packed'][i],x+60,300,tag(x,60,t,c)+A(x,300,1.15,pig())+T(x,410,a,{s:30})+T(x,640,b,{s:32,w:700,c}))).join('')+bot(170,215,.6,'url(#qBl)',1)+bdrop(486,350,1)+bdrop(520,366,1.3)+A(830,540,.7,liver())+L('M800 520L850 552',RED,9)+R(818,500,54,60,WHI,'#9fb3ba',8,3)+dial(170,540,50,.4,BLU)+[0,1,2,3].map(i=>bdrop(440+i*40,540,.6+.35*i)).join(''),740);
V('nsl',BI('0.9% มาจากไหน','Why 0.9%'),'“Normal” saline is not normal',()=>
K('ham','1882: red cells in salt water, in a dish',180,250,E(170,240,130,50,'#e8f2f6','#7f97a0',4)+E(170,232,112,38,WAL)+rbc(120,230,17)+rbc(170,242,17)+rbc(215,226,17)+T(170,60,'1882',{s:36,w:700})+T(170,104,'Hamburger, in vitro',{s:28}))
+K('fre','Chosen because it freezes like serum',500,220,therm(430,250,130,.3,BLU)+therm(560,250,130,.3,GLD)+T(430,320,'0.9%|saline',{s:28})+T(560,320,'human|serum',{s:28})+T(495,60,'same freezing|point',{s:30,w:700}))
+K('wro','Neither physiologic nor normal',860,300,bag(830,60,1.15,'url(#qWa)','0.9%')+no(900,60,1.2))
+(()=>{const bar=(x,v,c,t,k)=>R(x,760-v*1.75,70,v*1.75,c,null,6)+T(x+35,745-v*1.75,t||v,{s:30,w:700})+T(x+35,794,k,{s:27,c:GRY});return K('lat','1832: Latta’s mix was closer to blood',250,560,T(240,410,'Latta’s cholera mix',{s:32,w:700})+bar(90,134,'#e8761a','','Na')+bar(190,118,'#5f8f7e','','Cl')+bar(290,16,'#2d78b8','','HCO₃'))+K('cmp','Saline: equal sodium and chloride, no buffer',760,560,T(730,410,'0.9% saline',{s:32,w:700})+bar(580,154,'#e8761a','','Na')+bar(680,154,'#5f8f7e','','Cl')+bar(780,0,'#2d78b8','0','HCO₃')+T(500,850,'mmol/L',{s:28,c:GRY}))})(),870);
V('rin',BI('น้ำประปา','Tap water'),'Ringer’s lucky tap water',()=>{const fh=(c)=>P('M0 -60C-46 -70 -64 -26 -44 14C-28 48 -8 62 0 74C8 62 28 48 44 14C64 -26 46 -70 0 -60Z',c,'#7d2220',4)+L('M-16 -60V-104M16 -60V-104','#c94842',15)+L('M-20 -20Q0 -6 20 -20','#8a2322',4);
 return A(150,800,.92,man({top:'#3f4650',leg:'#3f4650',hair:'#b9b4ac'})+P('M-22 -606L0 -560L22 -606Z',WHI)+P('M-10 -596H10L6 -520L0 -508L-6 -520Z',RED)+P('M-32 -656Q0 -628 32 -656L22 -616Q0 -600 -22 -616Z','#b9b4ac'))+T(170,60,'Sydney Ringer, 1883',{s:32,w:700})
 +K('jar','A frog heart kept beating in a jar',470,360,[[470,'tap water','url(#qWa)'],[790,'distilled water','#eaf4f9']].map(([x,t,c])=>R(x-115,170,230,300,'#ffffff','#7f97a0',20,5)+R(x-108,210,216,253,c,null,16)+T(x,520,t,{s:34,w:700})).join('')+A(470,340,1,`<g>${fh('url(#qHe)')}${pulse(1,1.1)}</g>`)+A(790,340,.94,fh('#b98d86')))
 +K('dis','In true distilled water the heart failed',800,376,no(890,190,1.2))+K('tap','The technician had used tap water instead',560,200,L('M330 140H440V190','#8ea2aa',22)+L('M384 140V104M356 100H412','#8ea2aa',14)+drop(440,222,1)+ok(570,190,1.2))
 +K('thr','Three things were essential',640,660,T(630,610,'Essential for the beat',{s:34,w:700})+ion('K',470,690,46)+ion('Ca',630,690,46)+ion('HCO3',790,690,46))},830);
V('riw',BI('ในน้ำมีอะไร','What was in it'),'What the tap water held (per million)',()=>{const q=[['Combined carbonic acid',78.2,'#2d78b8'],['Sulfuric acid',55.8,'#9a7b2e'],['Free carbonic acid',54.2,'#2d78b8'],['Calcium',38.3,'#b08a4e'],['Sodium',23.3,'#e8761a'],['Chlorine',15,'#5f8f7e'],['Potassium',7.1,'#7a4aa8'],['Silicates',7.1,'#8ea2aa'],['Magnesium',4.5,'#3d9157']];
 return K('acd','Mostly carbonic and sulfuric acid',760,70,q.slice(0,3).map(([t,v,c],i)=>Tr(380,64+i*84,t,{s:31})+R(400,34+i*84,v*6.2,46,c,null,8)+Tl(414+v*6.2,68+i*84,v,{s:32,w:700})).join(''))+K('ca','Calcium was there',600,330,q.slice(3,4).map(([t,v,c],i)=>Tr(380,64+252,t,{s:31,w:700})+R(400,34+252,v*6.2,46,c,null,8)+Tl(414+v*6.2,68+252,v,{s:32,w:700})).join(''))+K('oth','Sodium, chlorine and magnesium too',540,412,q.slice(4,6).concat([q[7],q[8]]).map(([t,v,c],i)=>{const j=[4,5,7,8][i];return Tr(380,64+j*84,t,{s:31})+R(400,34+j*84,v*6.2,46,c,null,8)+Tl(414+v*6.2,68+j*84,v,{s:32,w:700})}).join(''))+K('k','And potassium',430,570,Tr(380,64+504,'Potassium',{s:31,w:700})+R(400,34+504,44,46,'#7a4aa8',null,8)+Tl(458,68+504,7.1,{s:32,w:700}))},790);
V('har',BI('Hartmann','Hartmann'),'Why Hartmann chose lactate',()=>
bag(150,60,1.2,'url(#qWa)','Ringer')+K('add','1932: sodium lactate added to Ringer',400,170,T(270,180,'+',{s:60,w:700})+ion('Na',350,140,40)+ion('Lac',400,190,44)+ar('M470 170H560',INK,9)+bag(660,60,1.2,'url(#qWa)','LR')+T(660,350,'lactated Ringer,|or Hartmann solution',{s:30}))
+(()=>{const c=chart(120,470,780,250,0,10,7.1,7.7);return sch(900,460)+c.axis([],[[7.4,'7.4']],'time','blood pH')+R(120,c.Y(7.45),780,c.Y(7.35)-c.Y(7.45),GRL,null,0,0,'opacity=".8"')+K('bic','Bicarbonate acts fast and can overshoot',c.X(4.2),c.Y(7.62),c.cur([[0,7.2],[1,7.24],[2,7.5],[3.4,7.62],[6,7.6],[10,7.58]],'#2d78b8',8)+Tl(c.X(4.6),c.Y(7.65),'bicarbonate: too fast',{s:30,c:'#2d78b8',w:700}))+K('lac','Lactate turns into bicarbonate slowly',c.X(5.4),c.Y(7.34),c.cur([[0,7.2],[2,7.23],[5,7.32],[8,7.39],[10,7.4]],'#c94f7c',8)+Tl(c.X(4.8),c.Y(7.23),'lactate: slow and steady',{s:30,c:'#c94f7c',w:700}))})(),820);
V('ret',BI('เหลือเท่าไร','What stays'),'One liter in, about 200 mL stays',()=>L('M30 300H970','#c0665a',150)+L('M30 300H970','#f6d0ca',134)+endo(30,226,940,9,{gap:[2,5,7]})+endo(30,374,940,9,{gap:[1,4,6]})+run('M30 300H970',6,8,i=>rbc(0,i%2?-24:24,24))
+K('in','1 L of saline or LR goes in',200,190,bag(150,-10,.9,'url(#qWa)','1 L')+L('M150 180V262',WAT,9))
+K('out','It slips through the vessel wall',560,470,ar('M288 232V120',WAT,10)+ar('M602 232V120',WAT,10)+ar('M498 372V480',WAT,10)+ar('M706 372V480',WAT,10)+[[470,500],[530,520],[690,505],[740,525],[610,100],[640,86]].map(([x,y])=>drop(x,y,.8)).join(''))
+K('few','After a few hours: 175 to 200 mL left',240,690,T(500,600,'left in the vessels after a few hours',{s:32,w:700})+R(80,630,840,70,WAL,'#7f97a0',14,4)+R(83,633,166,64,'url(#qWa)',null,11)+Tl(270,678,'175–200 mL of 1000 mL',{s:34,w:700}))
+K('ok','Fine for dehydration at 1 to 3 L a day',700,790,ok(130,790,1)+Tl(170,801,'dehydration: 1–3 L/day is well tolerated',{s:31}))+K('not','Not made to replace blood',500,846,no(130,846,1)+Tl(170,857,'never designed to replace blood',{s:31})),890);
V('xfu',BI('ต่อเส้นเลือด','Joining vessels'),'Early transfusion, person to person',()=>
L('M20 210H420',SKN,120)+L('M580 210H980','#d9a57f',120)+L('M60 210H440','#c94842',15)+L('M560 210H940','#c94842',15)
+K('car','Carrel sewed vessels together: slow',498,176,S('car all',L('M430 210H570','#c94842',15)+seq(5,i=>L(`M${496-10+i*7} 190l-10 40`,INK,3))+T(500,60,'Carrel: triangulated suture',{s:34,w:700})))
+K('cri','Crile used a short cannula: quick',500,206,S('cri',R(446,192,108,36,'url(#qSt)','#5f737b',8,4)+T(500,60,'Crile: a short cannula',{s:34,w:700})))
+K('sho','Saline could replace blood only up to a point',300,470,bag(150,370,.8,'url(#qWa)','NaCl')+bbag(300,370,.8,'blood')+Tl(390,430,'Saline and adrenaline help|only up to a point',{s:31}))
+K('cit','World War II: blood 6 to citrate 1',690,690,seq(6,i=>bdrop(150+i*62,680,1.4))+T(540,692,'+',{s:50,w:700})+drop(610,680,1.4,'#c8d86a','#7c8a35')+Tl(660,672,'6 : 1 with citrate',{s:33,w:700})+Tl(660,712,'binds calcium, no clot',{s:29})),760);
V('ww2',BI('สงครามโลก','World War II'),'Plasma was not enough',()=>
K('pea','1941: no blood bank, almost no fluids',180,220,T(170,60,'1941',{s:36,w:700})+R(80,120,180,170,'#efe6d3','#8d7a55',10,4)+L('M80 178H260M80 236H260','#8d7a55',5)+T(170,340,'no blood banks,|a few liters of saline',{s:28}))
+K('chu','1942: some wounded were in dire need of blood',500,240,T(500,60,'1942',{s:36,w:700})+A(500,236,.42,lie({sk:'#d9cbc1'}))+T(500,340,'“dire need of|whole blood”',{s:28}))
+K('no','1943: no blood shipped, plasma judged enough',830,200,T(830,60,'1943',{s:36,w:700})+bbag(830,86,.9)+no(884,120,1.1)+T(830,340,'plasma judged enough,|no shipping space',{s:28}))
+L('M60 430H940',LIN,3)+K('bank','Need pushed blood banking forward',260,560,bbag(170,480,.9)+bbag(290,480,.9)+T(230,720,'blood banks and|whole blood, widely used',{s:29}))
+K('kor','Korea: replacing the loss took more than was lost',710,560,bot(560,660,.8,'url(#qBl)',1)+T(560,710,'lost',{s:30})+ar('M620 580H680',INK,8)+bot(740,660,.8,'url(#qBl)',1)+bot(830,660,.8,'url(#qBl)',1)+T(790,710,'needed',{s:30})),770);
topic('brief',['map'],1,[
['b','{}Shock คือเนื้อเยื่อได้เลือดไปเลี้ยงไม่พอ {}ถ้าเกิดจากเสียเลือด งานแรกคือหาจุดเลือดออกแล้วหยุดให้ได้','{map:cell}Shock means that tissue is not perfused enough. {map:stop}When bleeding is the cause, the first job is to find it and stop it.'],
['b','{}สิ่งที่ควรใช้แทนเลือดคือเลือด น้ำเกลือปริมาณมากทำร้ายผู้ป่วยได้','{map:blood}The best replacement for blood is blood. Large volumes of salt water can do harm.'],
['n','{}ความเย็น กรด และเลือดไม่แข็งตัว ทำให้กันและกันแย่ลง ต้องตัดวงจรนี้','{map:tri}Cold, acidosis and failure to clot make each other worse, so the circle must be broken.'],
['n','{}พ้นช่วงวิกฤตแล้ว งานประจำวันคือคุมน้ำและ electrolyte ให้พอดีกับผู้ป่วยแต่ละคน','{map:day}After the crisis, the daily work is to keep water and electrolytes right for each patient.']]);
topic('rooms',['tk'],1,[
['b','{}น้ำในร่างกายส่วนใหญ่อยู่ในเซลล์ {}ที่เหลืออยู่ระหว่างเซลล์ หรือที่เรียกว่า third space {}กับในหลอดเลือด','{tk:a}Most body water is inside the cells. {tk:b}The rest lies between the cells, the interstitial or third space, {tk:c}and inside the vessels.'],
['b','{}ศัลยแพทย์เข้าถึงโดยตรงได้แค่ห้องหลอดเลือด จะแก้อีกสองห้องก็ต้องผ่านห้องนี้','{tk:c}Surgeons can reach only the vessels directly. The other two rooms can be changed only through this one.'],
['n','{}น้ำไหลไปมาระหว่างห้องตลอดเวลา','{tk:mv}Water moves between the rooms all the time.'],
['n','{}เลือดออก sepsis ฮอร์โมน และเวลา ทำให้สถานะน้ำเปลี่ยนไปเรื่อย ๆ จึงต้องประเมินซ้ำและปรับตลอด','{tk:chg}Bleeding, sepsis, hormones and time keep changing the patient’s fluid status, so it must be checked and adjusted again and again.'],
['n','{}ต้องแยกให้ออกว่าผู้ป่วยขาดน้ำ ซีด เสียเลือด หรือได้น้ำเกิน','{tk:chg}Tell apart dehydration, anemia, hemorrhage and too much resuscitation.']]);
topic('anne',['ann'],'Figure 33.1',[
['b','{}ปี 1650 Anne Green ถูกแขวนคอนานครึ่งชั่วโมงและทุกคนคิดว่าตายแล้ว แต่พอเปิดโลง เธอหายใจ','{ann:br}In 1650 Anne Green was hanged for half an hour and thought dead. When her coffin was opened, she took a breath.'],
['n','{}แพทย์สองคนเลิกคิดเรื่องชำแหละ แล้วกรอกเครื่องดื่มร้อนให้เธอไอ {}ถูมือ แขน และเท้า แล้วพันผ้ารัดแขนขา','{ann:co}Two physicians gave up the dissection and poured in a hot cordial, which made her cough. {ann:ru}They rubbed her hands, arms and feet and bandaged her limbs.'],
['n','{}พวกเขาเจาะเลือดออก 5 ออนซ์ด้วย {}แล้วให้นอนเตียงอุ่นโดยมีผู้หญิงอีกคนนอนข้าง ๆ','{ann:ru}They also bled her of 5 ounces, {ann:wa}then kept her warm in bed with another woman beside her.'],
['b','{}เธอพูดได้ใน 12 ชั่วโมง ตอบคำถามได้ใน 24 ชั่วโมง และความจำปกติใน 2 วัน ยกเว้นช่วงที่ถูกประหารและช่วยชีวิต','{ann:ti}She spoke after 12 hours, answered questions at 24 hours, and at 2 days her memory was normal except for the execution and the rescue.']]);
topic('defs',['def'],1,[
['b','{}Shock คือการที่เนื้อเยื่อได้ perfusion ไม่พอ','{def:cell}Shock is inadequate perfusion of tissue.'],
['n','{}ออกซิเจนสำคัญที่สุด แต่เลือดยังพาสารอาหาร buffer เซลล์ antibody และฮอร์โมน ถ้าคิดแค่ออกซิเจนก็ง่ายเกินไป','{def:nut}Oxygen matters most, but blood also carries nutrients, buffers, cells, antibodies and hormones. Thinking only of oxygen is too simple.'],
['b','{}ฝั่งส่งขึ้นกับปริมาตรเลือด hemoglobin และ cardiac output {}ฝั่งใช้เปลี่ยนไปตามการติดเชื้อและยา','{def:sup}Supply depends on blood volume, hemoglobin and cardiac output. {def:use}Use changes with infection and drugs.'],
['n','{}Vascular tone ก็มีผล ใน neurogenic shock เสีย sympathetic tone ส่วนใน sepsis ความต้านทานหลอดเลือดลดลง','{def:ton}Vessel tone also counts. Sympathetic tone is lost in neurogenic shock, and vascular resistance falls in sepsis.']]);
topic('words',['wor'],1,[
['n','{}คำว่า shock ใช้ครั้งแรกปี 1743 หมายถึงแรงกระแทก {}ปี 1815 Guthrie จึงใช้กับร่างกายที่ไม่คงที่','{wor:le}The word shock was first used in 1743 for the blow itself. {wor:gu}In 1815 Guthrie used it for an unstable body.'],
['n','{}ช่วง 1830 ถึง 1831 Herman กับ O’Shaughnessy ฉีดน้ำและเกลือเข้าหลอดเลือดผู้ป่วย cholera แต่วิธีแก้ขาดน้ำไม่ใช่วิธีที่ดีที่สุดสำหรับเสียเลือด','{wor:ch}In 1830 and 1831 Herman and O’Shaughnessy put water and salts into the veins of cholera patients. What suits dehydration is not ideal for hemorrhage.'],
['b','{}ปี 1872 Gross เรียก shock ว่าเครื่องจักรของชีวิตที่หลุดจากบานพับอย่างแรง','{wor:gr}In 1872 Gross called shock a “rude unhinging of the machinery of life.”'],
['n','{}ปลายทศวรรษ 1880 ศัลยแพทย์ส่วนใหญ่โทษระบบประสาท ซึ่งไม่ใช่สาเหตุหลัก','{wor:ne}In the late 1880s most surgeons blamed the nervous system, which was not the main reason.'],
['b','{}ปี 1899 Crile เสนอว่าความดันที่ตกอธิบายอาการทั้งหมด การวัดความดันจึงแพร่หลาย {}ต่อมาเขาสรุปว่าปริมาตรเลือดที่ลดสำคัญกว่าความดัน','{wor:cr}In 1899 Crile proposed that falling blood pressure explained every sign, and measuring it became routine. {wor:vo}He later concluded that the lost volume mattered more than the pressure.']]);
topic('crile',['kin'],1,[
['b','{}ปี 1913 Crile เสนอ kinetic system ว่าหลังบาดเจ็บ สมองสั่งให้ต่อมต่าง ๆ หลั่งฮอร์โมน','{kin:br}In 1913 Crile proposed the kinetic system. After injury the brain drives the glands to release their hormones.'],
['n','{}Cannon พบว่า epinephrine ย้ายเลือดจากลำไส้ไปสมองและแขนขา {}และให้ตับเปลี่ยน glycogen เป็นน้ำตาล ทั้งหมดช่วยให้สัตว์ป้องกันตัว','{kin:ad}Cannon had shown that epinephrine moves blood from the intestines to the brain and extremities {kin:li}and makes the liver turn glycogen into sugar. All of it helps the animal defend itself.'],
['b','{}ถ้าเครียดมากเกินไป epinephrine, glycogen และฮอร์โมน thyroid จะหมด ความดันตก แล้วเข้า shock','{kin:ex}Under too much stress the epinephrine, glycogen and thyroid hormone run out. Pressure falls and shock follows.'],
['n','{}เขามองว่า shock ไม่ใช่การตาย แต่เป็นการระดมกำลังป้องกันของร่างกายที่พยายามมีชีวิตรอด','{kin:th}He saw shock not as dying but as the body gathering its defenses to live.']]);
topic('blal',['bla','thr'],'Box 33.1+',[
['b','{}ทศวรรษ 1930 Blalock แบ่งสาเหตุของ shock เป็น hematogenic คือเลือดน้อย {}neurogenic คือจากระบบประสาท {}vasogenic คือหลอดเลือดขยายและจุมากขึ้น เช่น sepsis','{bla:vol}In the 1930s Blalock sorted the causes of shock: hematogenic, too little blood; {bla:neu}neurogenic, from the nerves; {bla:vas}vasogenic, with wide vessels that hold more, as in sepsis;'],
['b','{}cardiogenic คือหัวใจปั๊มไม่ได้ เช่น tamponade หรือ myocardial infarction {}และการเสียน้ำนอกเซลล์ปริมาณมาก เช่น ท้องเสีย อาเจียน fistula','{bla:car}cardiogenic, a failing pump as in tamponade or myocardial infarction; {bla:ecf}and large losses of extracellular fluid from diarrhea, vomiting or a fistula.'],
['b','{}เขายังพบว่าน้ำที่บวมในเนื้อเยื่อบาดเจ็บคือน้ำนอกเซลล์ที่หลอดเลือดดึงกลับมาใช้ไม่ได้ จึงเกิดแนวคิด third space','{thr:in}He also showed that fluid in injured tissue is extracellular fluid that the vessels can no longer use. The idea of a third space grew from this.'],
['n','{}น้ำทั้งตัวเท่าเดิม แต่ในหลอดเลือดเหลือน้อยลง','{thr:in}The body holds the same water, but less of it is in the vessels.']]);
topic('wigg',['wig','mod'],1,[
['b','{}Wiggers เอาเลือดออกจากสุนัขจนความดันเหลือจุดที่ตั้งไว้ มักเป็น 40 mm Hg','{wig:set}Wiggers bled dogs down to a set pressure, usually 40 mm Hg.'],
['b','{}ช่วงแรกความดันขึ้นเอง เพราะร่างกายดึงน้ำเข้าหลอดเลือด เขาต้องเอาเลือดออกเพิ่ม นี่คือระยะ compensated','{wig:com}At first the pressure climbed by itself as fluid was drawn into the vessels, so he had to remove more blood. This is compensated shock.'],
['b','{}ต่อมากลับต้องคืนเลือดเพื่อรักษาความดันเท่าเดิม นี่คือระยะ uncompensated หรือ irreversible และสุนัขก็ตาย','{wig:irr}Later he had to give blood back just to hold the same pressure. This is uncompensated, or irreversible, shock, and the dogs died.'],
['n','{}แบบควบคุมความดันทำซ้ำได้แต่ไม่เหมือนจริง {}แบบปล่อยให้เลือดออกเองเหมือนจริงที่สุดแต่ผลแกว่งมาก','{mod:con}Pressure-controlled models can be repeated but are artificial. {mod:unc}Uncontrolled bleeding is the most realistic but varies the most.'],
['n','{}แบบผสมทำแผลตับ grade V มาตรฐานในหมู ปล่อยให้เลือดออกถึงค่าที่กำหนด แล้ว packing','{mod:hyb}A hybrid model makes a standard grade V liver laceration in pigs, lets it bleed to a set point, then packs it.']]);
topic('sympt',['sy1','sy2'],'Figure 33.2',[
['b','{}Wiggers รวมอาการของ shock ไว้ ด้านจิตใจคือเฉยเมย ตอบช้า เสียงเบา หรือกระสับกระส่าย {}หน้าตากังวล ตาลึกและหมอง หนังตาตก','{sy1:men}Wiggers gathered the signs of shock. The mind is apathetic and slow, the voice weak, or the patient is restless. {sy1:cou}The face looks anxious, with sunken dull eyes and drooping lids.'],
['b','{}ผิวซีดหรือเทา ชื้น เย็น เป็นจ้ำในส่วนที่อยู่ต่ำ {}ลิ้นแห้งซีด','{sy1:ski}The skin is pale or gray, moist, clammy, and mottled in the lower parts. {sy1:mou}The tongue is dry and pale.'],
['n','{}กล้ามเนื้ออ่อนปวกเปียก สั่น reflex ช้า {}กระหายน้ำ อาเจียน ปัสสาวะน้อย','{sy1:mus}Muscles are floppy and weak, with tremor and slow reflexes. {sy1:gen}Thirst, vomiting and oliguria may come.'],
['b','{}หลอดเลือดดำใต้ผิวแฟบ {}เสียงหัวใจเบาแต่เต้นเร็ว {}ชีพจรเร็วและเบาเหมือนเส้นด้าย {}ความดันต่ำและ pulse pressure แคบ','{sy2:vei}Surface veins collapse. {sy2:hea}Heart sounds are feeble but the rate is fast. {sy2:pul}The pulse is rapid and thready, {sy2:bp}pressure is low and pulse pressure small.'],
['n','{}หายใจมักเร็วขึ้น มีถอนหายใจลึกเป็นช่วง {}ปริมาตรเลือดลด ออกซิเจนในเลือดดำต่ำ และ alkali reserve ลด {}อุณหภูมิเป็นได้ทั้งต่ำ ปกติ และสูง','{sy2:res}Breathing is usually faster with occasional deep sighs. {sy2:che}Blood volume, venous oxygen and alkali reserve fall. {sy2:tem}Temperature can be low, normal or high.']]);
topic('nsal',['nsl'],1,[
['b','{}ปี 1882 Hamburger ศึกษา red cell ในหลอดทดลองแล้วเสนอผิดว่าเลือดคนมีเกลือ 0.9% {}เขาเลือกค่านี้เพราะมันแข็งตัวที่อุณหภูมิเดียวกับ serum','{nsl:ham}In 1882 Hamburger studied red cells in the laboratory and wrongly suggested that human blood holds 0.9% salt. {nsl:fre}He chose it because it freezes at the same point as serum.'],
['b','{}จึงถูกเรียกว่า normal หรือ physiologic saline ทั้งที่ไม่ normal และไม่ physiologic','{nsl:wro}It is called normal or physiologic saline, but it is neither.'],
['n','{}ก่อนหน้านั้นปี 1832 Latta ให้น้ำเกลือผู้ป่วย cholera ที่มี sodium 134, chloride 118 และ bicarbonate 16 mmol/L','{nsl:lat}Earlier, in 1832, Latta gave cholera patients a solution later found to hold sodium 134, chloride 118 and bicarbonate 16 mmol/L.'],
['n','{}Normal saline มี sodium และ chloride อย่างละ 154 และไม่มี buffer','{nsl:cmp}Normal saline has sodium and chloride at 154 each and no buffer.'],
['n','{}อาสาสมัครสุขภาพดีที่ได้ normal saline มีปวดท้อง คลื่นไส้ ง่วง และทำงานซับซ้อนได้แย่ลง','{nsl:wro}In healthy volunteers, normal saline can cause abdominal pain, nausea, drowsiness and poorer performance on complex tasks.']]);
topic('ringer',['rin','riw'],'Figure 33.3, 33.4',[
['b','{}ปี 1883 Sydney Ringer ทดลองว่าอะไรในเลือดทำให้หัวใจกบบีบตัว','{rin:jar}In 1883 Sydney Ringer tested which parts of blood keep a frog heart contracting.'],
['b','{}ต่อมาเขาทำซ้ำไม่ได้ เพราะน้ำที่คิดว่าเป็นน้ำกลั่น จริง ๆ แล้วผู้ช่วยใช้น้ำประปา {}พอใช้น้ำกลั่นแท้หัวใจก็บีบไม่ดี','{rin:tap}Later he could not repeat it. His technician had used tap water instead of distilling it. {rin:dis}In true distilled water the heart did not beat well.'],
['n','{}ในน้ำประปามี calcium 38.3 ส่วนในล้านส่วน {}และ potassium 7.1','{riw:ca}The tap water held 38.3 parts per million of calcium {riw:k}and 7.1 of potassium.'],
['n','{}นอกนั้นส่วนใหญ่เป็น carbonic และ sulfuric acid {}กับ sodium, chlorine และ magnesium','{riw:acd}Most of the rest was carbonic and sulfuric acid, {riw:oth}with sodium, chlorine and magnesium.'],
['b','{}เขาสรุปว่าสามอย่างที่ขาดไม่ได้คือ potassium, calcium และ bicarbonate','{rin:thr}He found three essentials: potassium, calcium and bicarbonate.']]);
topic('hartm',['har','ret'],1,[
['b','{}ปี 1932 กุมารแพทย์ Hartmann เติม sodium lactate ลงใน Ringer เพื่อแก้ acidosis จึงได้ LR','{har:add}In 1932 the pediatrician Hartmann added sodium lactate to Ringer solution to treat acidosis. That is lactated Ringer, or LR.'],
['n','{}Bicarbonate ออกฤทธิ์เร็ว อาจพลิกเป็น alkalosis {}ส่วน lactate ค่อย ๆ เปลี่ยนเป็น bicarbonate จึงปลอดภัยกว่า','{har:bic}Bicarbonate acts fast and can tip the patient into alkalosis. {har:lac}Lactate turns into bicarbonate slowly, which is safer.'],
['b','{}ทั้ง normal saline และ LR ซึมออกจากหลอดเลือดง่าย {}ให้ 1 ลิตร ผ่านไปไม่กี่ชั่วโมงเหลือในหลอดเลือดแค่ 175 ถึง 200 mL','{ret:out}Both normal saline and LR pass easily through the vessel wall. {ret:few}A few hours after 1 liter, only 175 to 200 mL remains in the vessels.'],
['n','{}ใช้แก้ขาดน้ำวันละ 1 ถึง 3 ลิตรได้ดี {}แต่ไม่ได้ออกแบบมาแทนเลือด','{ret:ok}At 1 to 3 liters a day they work well for dehydration. {ret:not}They were not designed to replace blood.'],
['n','{}Matas ซึ่งเริ่มการหยด IV ต่อเนื่องในปี 1924 ก็เตือนเรื่องอันตรายของ saline ไว้แล้ว','{ret:in}Matas, who introduced the continuous IV drip in 1924, had already warned about the dangers of saline.']]);
topic('xfus',['xfu','ww2'],1,[
['b','{}Crile เห็นว่า saline กับ adrenaline แทนเลือดได้แค่ระดับหนึ่ง จึงหันมาให้เลือด','{xfu:sho}Crile saw that saline and adrenaline could stand in for blood only up to a point, so he turned to transfusion.'],
['n','{}Carrel เย็บต่อหลอดเลือดคนสู่คน แต่ช้า {}Crile จึงทำ cannula สั้น ๆ ให้ต่อได้เร็ว','{xfu:car}Carrel sewed vessels together from person to person, which was slow. {xfu:cri}Crile made a short cannula to speed it up.'],
['n','{}ตอน Pearl Harbor ปี 1941 ไม่มีธนาคารเลือดเลย {}ปี 1942 Churchill บันทึกว่าผู้บาดเจ็บบางคนต้องการ whole blood มาก {}แต่ปี 1943 กองทัพยังไม่ส่งเลือด เพราะเชื่อว่า plasma พอ','{ww2:pea}At Pearl Harbor in 1941 there were no blood banks. {ww2:chu}In 1942 Churchill noted that some wounded were in dire need of whole blood, {ww2:no}yet in 1943 the army still refused to ship blood, trusting plasma.'],
['b','{}ความจำเป็นทำให้เกิดธนาคารเลือด {}โดยผสมเลือดกับ citrate 6 ต่อ 1 เพื่อจับ calcium ไม่ให้เลือดแข็ง','{ww2:bank}Need led to blood banking. {xfu:cit}Whole blood was mixed 6 to 1 with citrate, which binds calcium and prevents clotting.'],
['n','{}ในสงครามเกาหลีพบว่าต้องให้เลือดมากกว่าที่เสียไป ปริมาตรจึงจะกลับมาพอ','{ww2:kor}In Korea it was seen that more blood had to be given than had been lost before the volume was restored.']]);
// ==== kinds and classes of shock (pages 226-229)
V('typ',BI('สามจุดที่ล้มเหลว','Three places to fail'),'Shock starts in one of three places',()=>
S('all',circ({sp:7}))+S('car ext int',circ({sp:22,n:14,pale:1}))+S('hem',circ({sp:14,n:5,pale:1}))+S('dis sep',circ({sp:12,n:9,wide:1}))
+K('car','Level 1, the heart: cardiogenic',250,440,tag(170,60,'1 The heart',PUR))
+K('ext','Outside: tamponade, tension pneumothorax',330,330,S('ext',O(250,365,142,'#c0392b',null,0,'opacity=".28"')+O(250,365,142,'none','#8e1f1f',6)+ar('M80 360H140',RED,9)+ar('M420 360H366',RED,9)+T(200,640,'squeezed from outside',{s:32,w:700,c:PUR})))
+K('int','From inside: infarct, contusion, failure',318,424,S('int',P(blob(306,428,34,9,.3,5),'#4b3a3a',null,0,'opacity=".8"')+T(200,640,'the muscle itself fails',{s:32,w:700,c:PUR})))
+K('hem','Level 2, large vessels: blood is lost',560,150,tag(560,60,'2 Large vessels',RED)+S('hem all',bdrop(520,206,1.4)+bdrop(556,232,1.1)+bdrop(588,208,1.2)))
+K('dis','Level 3, small vessels: distributive',800,370,tag(850,60,'3 Small vessels',ORA)+S('dis',T(500,640,'wide small vessels, blood pools',{s:32,w:700,c:ORA})))
+K('sep','Sepsis or failed nerves open the vessels',900,350,S('sep',P(blob(936,400,28,9,.4,3),'#b7c46a','#6f7d25',3)+L('M960 200Q900 240 936 280T912 330',YEL,9)+T(720,640,'sepsis, or nerve failure',{s:32,w:700,c:ORA}))),690);
V('atl',BI('ATLS 4 class','ATLS classes'),'Four classes by blood lost',()=>{const D=[['I','0–15%',.93,'slightly anxious','<100','normal','normal','14–20','>30','crystalloid'],['II','15–30%',.77,'mildly anxious','>100','normal','decreased','20–30','20–30','crystalloid'],['III','30–40%',.65,'anxious, confused','>120','decreased','decreased','30–40','5–15','crystalloid, + blood'],['IV','>40%',.52,'confused, lethargic','>140','decreased','decreased','>35','negligible','crystalloid, + blood']],k=['c1','c2','c3','c4'],cap=['Class I: anxiety is the main sign','Class II: pulse up, pulse pressure narrow','Class III: now the blood pressure falls','Class IV: urine stops, the mind clouds'],lab=['Mind','Pulse','BP','Pulse pressure','Breaths/min','Urine mL/h','Fluid'];
 return D.map((d,i)=>{const x=310+i*188,bad=[0,i>0,i>1,i>0,i>0,i>1,i>1];return K(k[i],cap[i],x+30,250,R(x-90,14,180,866,WHI,['#8fb0a8',YEL,ORA,RED][i],16,4)+T(x,58,'Class '+d[0],{s:34,w:700})+P(`M${x-46} 90H${x+46}V260Q${x+46} 280 ${x+26} 280H${x-26}Q${x-46} 280 ${x-46} 260Z`,'#eef4f5','#7f97a0',4)+P(`M${x-43} ${n1(278-184*d[2])}H${x+43}V260Q${x+43} 277 ${x+26} 277H${x-26}Q${x-43} 277 ${x-43} 260Z`,'url(#qBl)')+T(x,326,d[1]+' lost',{s:28,w:700,c:RED})+d.slice(3).map((v,j)=>{const w=v.split(', ');return T(x,392+j*72+(w.length>1?-10:0),v.length>13?v.replace(/, | /,'|'):v,{s:27,c:bad[j]?RED:INK,w:bad[j]?700:600})}).join(''))}).join('')+lab.map((t,j)=>Tl(14,392+j*72,t,{s:28,w:700,c:TEAL})).join('')+T(110,190,'of 5 L',{s:28,c:GRY})},896);
V('six',BI('2 ลิตร','2 liters'),'Class III: 2 of 5 liters are gone',()=>[0,1,2,3,4].map(i=>i<2?'':bot(170+i*165,330,1.35,'url(#qBl)',1)).join('')
+K('two','40% of 5 L is 2 L lost',330,290,[0,1].map(i=>bot(170+i*165,330,1.35,'url(#qBl)',0)).join('')+T(252,392,'2 L lost',{s:38,w:700,c:RED}))+T(665,392,'3 L left',{s:38,w:700})
+K('can','A six-pack is 2130 mL',330,600,seq(6,i=>A(130+(i%3)*96,490+Math.floor(i/3)*140,1,R(-36,-6,72,118,'url(#qSt)','#7f97a0',12,3)+R(-36,26,72,54,RED,null,0)+E(0,-4,32,8,'#c9d2d8','#7f97a0',2)))+T(226,790,'6 × 355 = 2130 mL',{s:32,w:700}))
+K('hyp','Low pressure from bleeding: about 2 L are gone',740,560,dial(720,580,120,.24,RED)+T(720,650,'Low pressure means|about a six-pack is gone',{s:33,w:700})),810);
V('why',BI('อาการหลอกได้','Signs mislead'),'The same sign has many causes',()=>
K('arb','The four classes were never rigorously tested',500,60,tag(500,50,'Classes set by opinion, never rigorously tested',ORA))
+K('min','Confused: blood loss, brain, pain or drugs',210,250,A(170,220,1.25,face({sad:1,eyes:'droop'}))+T(170,340,'Confused',{s:32,w:700})+T(170,382,'blood loss? head injury?|pain? drugs?',{s:28}))
+K('bre','Fast breathing: chest injury or pain too',500,240,A(500,220,1.05,lungs())+T(500,340,'Breathing fast',{s:32,w:700})+T(500,382,'pneumothorax?|rib fracture? inhalation?',{s:28}))
+K('pul','Fast pulse: pain and fear do it as well',830,240,A(830,226,.85,heart())+T(830,340,'Fast pulse',{s:32,w:700})+T(830,382,'pain? anxiety?',{s:28}))
+(()=>{const c=chart(120,520,780,250,0,60,0,10);return sch(900,510)+c.axis([],[],'blood lost','how well they hold up')+K('kid','Children hold up well, then crash',c.X(41),c.Y(8.6),c.cur([[0,9.6],[20,9.4],[38,8.9],[44,7],[48,2.4],[52,.8]],GRE,8)+Tl(c.X(24),c.Y(8),'child',{s:32,c:GRE,w:700}))+K('old','Older people show shock after a small loss',c.X(16),c.Y(5.2),c.cur([[0,8.6],[8,7.4],[16,5],[26,2.6],[36,1.2]],PUR,8)+Tl(c.X(4),c.Y(3.4),'older adult',{s:32,c:PUR,w:700}))})(),870);
V('hr1',BI('ชีพจรเชื่อไม่ได้','Pulse misleads'),'Pulse rate and survival in bleeding',()=>{const c=chart(120,90,800,380,40,140,0,10);return sch(920,80)+c.axis([[60,'60'],[90,'90'],[120,'120']],[],'heart rate (beats/min)','survival when bleeding')+R(c.X(60),90,c.X(90)-c.X(60),380,GRL,null,0)
 +K('mor','Below 60: usually dying',c.X(50),c.Y(2),P(c.d([[41,.6],[52,1.8],[60,5]]),'none',RED,9)+T(c.X(50),c.Y(6),'below 60:|moribund',{s:30,c:RED,w:700}))+K('bes','60 to 90: best survival',c.X(75),c.Y(9),P(c.d([[60,5],[66,8.4],[75,9],[84,8.4],[90,7]]),'none',GRE,9)+T(c.X(75),c.Y(5.6),'best',{s:36,c:GRE,w:700}))+K('tac','Above 90: survival is lower',c.X(112),c.Y(4.4),P(c.d([[90,7],[104,5],[120,3.4],[138,2.4]]),'none',ORA,9)+T(c.X(118),c.Y(6),'above 90: lower',{s:30,c:ORA,w:700}))
 +K('rel','Relative bradycardia: pulse <100, SBP <90',320,660,R(60,600,880,110,WHI,TEAL,16,4)+Tl(90,646,'Relative bradycardia',{s:34,w:700,c:TEAL})+Tl(90,688,'pulse below 100 while systolic is below 90',{s:31}))
 +K('not','Up to 44% of those not bleeding have it too',240,780,R(60,744,880,46,TEL,null,10)+R(60,744,387,46,TEM,null,10)+Tl(76,779,'up to 44%',{s:32,c:WHI,w:700})+Tl(462,778,'of those not bleeding have it too',{s:28}))},810);
V('nos',BI('ชีพจรบอกอะไรไม่ได้','What pulse cannot tell'),'A pulse above 100 does not tell you',()=>K('mon','Heart rate above 100: weak evidence',500,190,R(150,40,700,230,'#12282c','#4b5b61',22,8)+trace('M180 170'+seq(5,i=>'l24 0l6 -10l6 10l12 0l6 12l12 -104l12 118l6 -26l10 0'),'#6fe0a0',4,5)+T(740,110,'118',{s:62,c:'#6fe0a0',w:700}))
+[['Who needs emergency surgery','surg'],['Who needs red cells in 2 hours','rbc'],['How severe the injury is','sev'],['Whether pressure is low','lo']].map(([t,k],i)=>K(k,['Not who needs emergency surgery','Not who needs red cells within 2 hours','Not how severe the injury is','It is unchanged by low pressure'][i],210,370+i*92,no(180,360+i*92,1.2)+Tl(230,372+i*92,t,{s:36}))).join(''),690);
V('avb',BI('แดงหรือดำ','Artery or vein'),'Arterial and venous bleeding',()=>{const ps=(x,y,f,c)=>dial(x,y,64,f,c);
 return L('M500 30V840',LIN,3)+T(250,56,'Artery',{s:40,w:700,c:RED})+T(750,56,'Vein',{s:40,w:700,c:BLU})
 +L('M30 190H250','#8e1f1f',86)+L('M30 190H250','#ee8c80',68)+L('M40 190H230','#c73a37',34)+K('spa','A cut artery can spasm and clot',268,190,P('M250 146Q300 160 292 190Q300 222 250 234Q276 190 250 146Z','#8e1f1f')+O(270,190,17,'#5a1015')+T(330,130,'spasm, clot',{s:30,w:700}))
 +K('lac','A side tear may bleed more',290,372,L('M40 340H460','#8e1f1f',70)+L('M40 340H460','#ee8c80',54)+E(250,322,56,20,'#5a1015')+ar('M200 322H176',INK,6)+ar('M300 322H324',INK,6)+bdrop(240,282,1)+bdrop(272,276,1.2)+T(250,424,'spasm pulls a side tear open',{s:28}))
 +L('M540 190H960','#2f4f8c',96)+L('M540 190H960','#a9c1ea',80)+L('M540 190H960','#5f84c9',44)+K('slo','Venous bleeding is slower but can be massive',740,250,bdrop(700,258,1)+bdrop(740,274,1.2)+bdrop(780,260,1)+T(750,340,'slow, so the body refills|from its other rooms',{s:28})+ar('M600 420H900',BLU,8,{d:1}))
 +K('adr','Pressure can drop early',200,560,ps(130,560,.2,RED)+T(130,620,'BP low early',{s:29,w:700}))+K('ano','Lactate and base deficit may be normal',370,560,ps(370,560,.25,GRE)+T(370,620,'lactate normal',{s:29,w:700}))
 +K('vdr','Pressure holds until late',650,560,ps(630,560,.55,GRE)+T(630,620,'BP holds',{s:29,w:700}))+K('vla','Tissue ischemia has time to raise lactate',870,560,ps(870,560,.85,RED)+T(870,620,'lactate high',{s:29,w:700}))},660);
V('hbl',BI('Hb','Hemoglobin'),'What a hemoglobin value can tell',()=>{const c=chart(130,90,790,280,0,60,4,14);return sch(920,70)+c.axis([[0,'0'],[30,'30 min'],[60,'60 min']],[],'after arrival','hemoglobin')
 +K('nor','A normal Hb does not rule out serious bleeding',c.X(30),c.Y(12.4),c.cur([[0,13],[20,12.8],[60,12.2]],GRY,8)+T(c.X(42),c.Y(13.1),'normal: may still be bleeding',{s:30,c:GRY,w:700}))+K('low','A low Hb early means severe blood loss',c.X(29),c.Y(8.2),c.cur([[0,13],[10,11],[22,8.6],[30,7.8],[60,7]],RED,9)+T(c.X(43),c.Y(8.5),'low within 30 min: severe loss',{s:30,c:RED,w:700}))
 +K('hrv','Heart rate variability: lost variability is bad',240,620,Tl(60,520,'Heart rate variability',{s:32,w:700,c:PUR})+L('M60 580'+[34,52,40,60,36,50].map(d=>`h${d}l5 -40l5 40`).join(''),GRE,5)+Tl(420,580,'healthy: uneven',{s:29})+L('M60 660'+seq(7,()=>'h38l5 -40l5 40'),RED,5)+Tl(420,660,'poor outcome: regular',{s:29}))
 +K('crm','Compensatory reserve from the pulse wave',850,590,L('M770 600Q790 500 806 540Q820 575 834 560Q850 590 880 600Q896 500 914 540',RED,7)+T(860,650,'compensatory|reserve',{s:29,w:700})+T(860,520,'',{s:20}))+T(500,740,'Variability needs software, and its use is not yet confirmed',{s:30,c:GRY})},770);
V('hyp',BI('90 หรือ 110','90 or 110'),'Where does hypotension begin?',()=>{const c=chart(130,80,790,330,60,160,0,40);return sch(920,70)+c.axis([[90,'90'],[110,'110'],[150,'150']],[],'prehospital systolic pressure (mm Hg)','deaths')+R(c.X(60),80,c.X(110)-c.X(60),330,'#fbe3df',null,0)+c.cur([[62,38],[80,30],[95,22],[110,13],[125,7],[158,5]],RED,9)
 +K('old','The old line at 90 was arbitrary',c.X(90),c.Y(25),L(`M${c.X(90)} 80V410`,GRY,5,'stroke-dasharray="12 10"')+T(c.X(90)-6,70,'old: 90',{s:30,c:GRY,w:700}))+K('new','Deaths start to climb at 110',c.X(110),c.Y(13),L(`M${c.X(110)} 80V410`,RED,6)+Tl(c.X(112),130,'proposed: 110',{s:32,c:RED,w:700}))
 +K('dea','15% of those below 110 will die in hospital',340,590,seq(20,i=>A(90+(i%10)*44,592+Math.floor(i/10)*84,.1,man({top:i<3?RED:'#9fbcbc',leg:i<3?RED:'#9fbcbc',sk:i<3?RED:'#9fbcbc'})))+Tl(560,574,'15% of those below 110',{s:33,w:700,c:RED})+Tl(560,616,'die later in the hospital',{s:30}))
 +K('eld','In older people “normal” can be too low',700,730,Tl(90,740,'Usual pressure high? Then “normal” may hide shock.',{s:33,w:700,c:PUR}))},770);
V('end',BI('เป้าหมาย','End points'),'When is resuscitation enough?',()=>K('no','No single end point fits everyone',500,80,T(500,60,'No single number. Look at them together.',{s:36,w:700}))+[['lac',160,'Lactate|normal','#c94f7c',.2,'Lactate back to normal'],['bas',390,'Base deficit|normal',BLU,.2,'Base deficit corrected'],['ph',620,'pH|normal',GRE,.5,'pH back to normal'],['ble',850,'Bleeding|controlled',RED,.05,'Bleeding under control']].map(([k,x,t,c,f,cap])=>K(k,cap,x+30,200,dial(x,240,92,f,c)+T(x,314,t,{s:32,w:700}))).join('')+K('who','And the whole patient',500,480,A(500,500,1.05,lie())+T(500,700,'and the whole clinical picture',{s:32,w:700}))+K('bp','Blood pressure is still the most useful measure',760,440,L('M560 452H440','#3f6f78',44)+R(446,414,52,72,'#4f7f88','#2a4d55',8,3)+tag(780,390,'blood pressure',TEAL)),730);
V('sin',BI('Shock index','Shock index'),'Two numbers in one',()=>
K('si','Shock index: heart rate over systolic',330,130,Tl(60,130,'Shock index =',{s:42,w:700,c:RED})+T(530,96,'heart rate',{s:40,w:700})+L('M410 116H650',INK,5)+T(530,160,'systolic BP',{s:40,w:700}))
+K('msi','Modified: heart rate over mean pressure',330,290,Tl(60,290,'Modified SI =',{s:42,w:700,c:PUR})+T(530,256,'heart rate',{s:40,w:700})+L('M360 276H700',INK,5)+T(530,320,'mean arterial pressure',{s:36,w:700}))
+K('sho','Pulse up and pressure down: the ratio climbs',800,180,ar('M790 230V120',RED,14)+T(790,280,'pulse',{s:30})+ar('M900 120V230',BLU,14)+T(900,280,'pressure',{s:30}))
+L('M60 390H940',LIN,3)+K('hi','High MSI: low stroke volume, low resistance',250,520,dial(230,540,110,.88,RED)+T(230,610,'High MSI: hypodynamic',{s:33,w:700,c:RED})+T(230,652,'low stroke volume,|low vascular resistance',{s:29}))+K('lo','Low MSI: hyperdynamic state',760,520,dial(740,540,110,.14,GRE)+T(740,610,'Low MSI: hyperdynamic',{s:33,w:700,c:GRE}))
+K('exp','Nothing replaces an experienced surgeon',520,640,A(500,850,.3,doc({f:1}))),870);
V('sco',BI('คะแนนทำนาย','Scores'),'Who will need a massive transfusion?',()=>{const col=(k,x,t,c,L2,cap)=>K(k,cap,x+100,60,R(x-150,20,300,560,WHI,c,18,4)+T(x,74,t,{s:36,w:700,c})+L2.map((q,i)=>O(x-118,124+i*49,7,c)+Tl(x-98,134+i*49,q,{s:28})).join(''));
 return col('abc',175,'ABC',TEAL,['mechanism','systolic BP','heart rate','FAST scan'],'ABC score: four items')+col('al1',500,'ALERT, scene',ORA,['systolic, diastolic','heart rate','respiratory rate','SpO₂','motor GCS','penetrating'],'ALERT at the scene')+col('al2',825,'ALERT, arrival',RED,['systolic BP','heart rate','respiratory rate','GCS','temperature','FAST scan','prehospital SBP','prehospital DBP'],'ALERT on arrival does better')
 +K('ai','A computer can recount the risk every hour',620,690,R(120,620,760,130,'#12282c','#4b5b61',18,6)+L('M150 710L250 690L340 700L430 660L520 676L620 640',YEL,7)+Tl(650,672,'23 variables,',{s:32,c:WHI,w:700})+Tl(650,714,'every hour',{s:32,c:WHI,w:700}))},770);
topic('types',['typ'],'Figure 33.5',[
['b','{}Shock แบ่งตามจุดที่ระบบไหลเวียนล้มเหลวได้สามระดับ {}ระดับแรกคือหัวใจ','{typ:all}Shock can be sorted by where the circulation fails. There are three levels. {typ:car}The first is the heart.'],
['n','{}ถูกบีบจากภายนอก เช่น tension pneumothorax, hemothorax หรือ tamponade {}หรือเสียจากภายใน เช่น infarction, contusion หรือ heart failure','{typ:ext}It can be squeezed from outside by tension pneumothorax, hemothorax or tamponade, {typ:int}or fail from within after infarction, contusion or heart failure.'],
['b','{}ระดับที่สองคือหลอดเลือดขนาดใหญ่และกลาง เสียเลือดจนปริมาตรไม่พอ','{typ:hem}The second level is the large and medium vessels, where bleeding empties the system.'],
['b','{}ระดับที่สามคือหลอดเลือดเล็ก ขยายกว้างจนเลือดไปค้างผิดที่ {}จากระบบประสาทเสียหรือ sepsis','{typ:dis}The third is the small vessels. They open wide and blood goes to the wrong places, {typ:sep}because of nerve failure or sepsis.']]);
topic('atls',['atl'],'Table 33.1',[
['b','{}ATLS แบ่ง hemorrhagic shock เป็น 4 class ตามเลือดที่เสีย class I เสีย 0 ถึง 15% แค่กังวลเล็กน้อย','{atl:c1}ATLS sorts hemorrhagic shock into 4 classes by blood lost. Class I, 0 to 15%, brings only slight anxiety.'],
['b','{}Class II เสีย 15 ถึง 30% ชีพจรเกิน 100 และ pulse pressure แคบลง เพราะ epinephrine บีบหลอดเลือดทำให้ diastolic สูงขึ้น','{atl:c2}Class II, 15 to 30%: pulse above 100 and a narrower pulse pressure, because epinephrine tightens the vessels and raises diastolic pressure.'],
['b','{}Class III เสีย 30 ถึง 40% ความดันเพิ่งเริ่มตก ชีพจรเกิน 120 ปัสสาวะเหลือ 5 ถึง 15 mL ต่อชั่วโมง และเริ่มต้องให้เลือด','{atl:c3}Class III, 30 to 40%: only now does pressure fall. Pulse is above 120, urine 5 to 15 mL an hour, and blood is needed.'],
['b','{}Class IV เสียเกิน 40% ชีพจรเกิน 140 สับสนหรือซึม แทบไม่มีปัสสาวะ','{atl:c4}Class IV, above 40%: pulse above 140, confusion or lethargy, and almost no urine.']]);
topic('liters',['six'],'Figure 33.6',[
['b','{}Class III เสียได้ถึง 40% ของเลือด 5 ลิตร เท่ากับ 2 ลิตร','{six:two}Class III can mean 40% of 5 liters of blood, which is 2 liters.'],
['n','{}เทียบให้เห็นภาพ น้ำอัดลมหนึ่งกระป๋องมี 355 mL หกกระป๋องเท่ากับ 2130 mL','{six:can}To picture it, one can of soda is 355 mL and a six-pack is 2130 mL.'],
['b','{}ถ้าความดันต่ำเพราะเสียเลือด แปลว่าเลือดหายไปราวหกกระป๋องแล้ว','{six:hyp}If bleeding has made the pressure low, about a six-pack of blood is already gone.'],
['n','{}ก้าวแรกคือรู้ว่าสาเหตุคือเลือดออก หาจุดที่ออก แล้วรักษา โดย resuscitate ไปพร้อมกัน','{six:hyp}The first key is to recognize blood loss as the cause, find the source and treat it, while resuscitating at the same time.']]);
topic('mislead',['why','nos'],1,[
['b','{}ตาราง ATLS ตั้งขึ้นโดยไม่ได้ทดสอบจริงจัง ผู้ป่วยจำนวนมากไม่เป็นตามนั้น','{why:arb}The ATLS classes were set without rigorous testing, and many patients do not follow them.'],
['b','{}เด็กชดเชยได้ดี มีแค่ชีพจรเร็ว แล้วทรุดทันที {}ผู้สูงอายุแสดงอาการหนักทั้งที่เสียเลือดน้อย เพราะหัวใจและ reserve มีจำกัด','{why:kid}Children compensate well, showing only a fast pulse, and then crash. {why:old}Older people show worse shock after a smaller loss, because heart and reserve are limited.'],
['n','{}สับสนอาจมาจาก brain injury, pain หรือยา {}หายใจเร็วอาจมาจากปอดหรือซี่โครง {}ชีพจรเร็วก็มาจากความปวดหรือกลัวได้','{why:min}Confusion may come from brain injury, pain or drugs. {why:bre}Fast breathing may come from the chest. {why:pul}A fast pulse may be pain or fear.'],
['b','{}ชีพจรเกิน 100 มีหลักฐานน้อยมาก {}ไม่ได้บอกว่าใครต้องผ่าตัดฉุกเฉิน {}ใครต้องได้เลือดใน 2 ชั่วโมงแรก {}หรือบาดเจ็บหนักแค่ไหน','{nos:mon}A pulse above 100 has little evidence behind it. {nos:surg}It does not show who needs an emergency procedure, {nos:rbc}who needs red cells in the first 2 hours, {nos:sev}or how severe the injury is.'],
['n','{}ชีพจรยังไม่ต่างกันแม้ความดันต่ำกว่า 90','{nos:lo}The pulse did not differ even when systolic pressure was below 90.']]);
topic('brady',['hr1'],1,[
['b','{}ผู้ป่วยที่เลือดออกบางคนชีพจรไม่เร็ว ถ้าต่ำกว่า 100 ทั้งที่ systolic ต่ำกว่า 90 เรียกว่า relative bradycardia','{hr1:rel}Some bleeding patients have no fast pulse. A rate below 100 with systolic below 90 is called relative bradycardia.'],
['n','{}เชื่อว่าช่วยลด cardiac output เพื่อให้เลือดออกน้อยลง และกลุ่มนี้ตายน้อยกว่า','{hr1:rel}It may lower cardiac output so that less blood is lost, and these patients die less often.'],
['b','{}รอดมากที่สุดเมื่อชีพจร 60 ถึง 90 {}เกิน 90 รอดน้อยลง {}ต่ำกว่า 60 มักใกล้เสียชีวิต','{hr1:bes}Survival is best at 60 to 90 beats. {hr1:tac}Above 90 it is lower. {hr1:mor}Below 60 the patient is usually dying.'],
['n','{}แต่ผู้ป่วยความดันต่ำที่ไม่ได้เลือดออกก็มี relative bradycardia ได้ถึง 44%','{hr1:not}Still, up to 44% of hypotensive patients who are not bleeding have relative bradycardia too.']]);
topic('artven',['avb'],1,[
['b','{}หลอดเลือดแดงที่ขาดออกจากกันจะหดเกร็งและมี clot อุด เลือดมักหยุดชั่วคราว {}แต่ถ้าฉีกด้านข้าง การหดเกร็งกลับดึงรูให้กว้าง จึงอาจออกมากกว่า','{avb:spa}An artery cut right through goes into spasm and clots, so bleeding often stops for a while. {avb:lac}A side tear can bleed more, because spasm pulls the hole open.'],
['b','{}เลือดแดงออกทำให้ความดันตกเร็ว {}ก่อนที่เนื้อเยื่อจะขาดเลือด lactate และ base deficit จึงอาจยังปกติ','{avb:adr}Arterial bleeding can drop the pressure early, {avb:ano}before tissue is ischemic, so lactate and base deficit may still be normal.'],
['b','{}เลือดดำออกช้ากว่า ร่างกายมีเวลาดึงน้ำจากอีกสองห้องมาเติม จึงเสียเลือดได้มาก {}ก่อนที่ความดันจะตก','{avb:slo}Venous bleeding is slower. The body has time to draw fluid from its other rooms, so a great deal can be lost {avb:vdr}before the pressure falls.'],
['n','{}ระหว่างนั้นเนื้อเยื่อขาดเลือดนานพอ lactate และ base deficit จึงผิดปกติ','{avb:vla}Meanwhile tissue is ischemic long enough for lactate and base deficit to become abnormal.']]);
topic('hbsign',['hbl'],1,[
['b','{}Hb ปกติไม่ได้แปลว่าไม่มีเลือดออกรุนแรง','{hbl:nor}A normal hemoglobin does not rule out serious bleeding.'],
['b','{}แต่ Hb ที่ต่ำตั้งแต่ 30 นาทีแรกมักแปลว่าเสียเลือดรุนแรง การให้ crystalloid ก็ทำให้ Hb ลดเร็วได้เช่นกัน','{hbl:low}A low value within the first 30 minutes usually means severe blood loss. Crystalloid can also make it drop quickly.'],
['n','{}Heart rate variability ที่ลดลงสัมพันธ์กับผลที่แย่ แต่ต้องใช้โปรแกรมคำนวณ และยังไม่รู้กลไก','{hbl:hrv}Lower heart rate variability goes with poor outcome, but it needs software and the mechanism is unknown.'],
['n','{}Compensatory reserve วัดจากรูปคลื่นชีพจร อาจไวและจำเพาะกว่า และกำลังพัฒนาให้อยู่ใน pulse oximeter','{hbl:crm}Compensatory reserve, read from the pulse wave, may be more sensitive and specific. It is being built into pulse oximeters.']]);
topic('hypo',['hyp','end'],1,[
['b','{}เส้น 90 mm Hg ที่ใช้กันมาเป็นค่าที่ตั้งขึ้นเอง','{hyp:old}The usual line for hypotension, 90 mm Hg, was chosen arbitrarily.'],
['b','{}อัตราตายเริ่มพุ่งที่ต่ำกว่า 110 {}ผู้ป่วยที่ความดันก่อนถึงโรงพยาบาลต่ำกว่า 110 เสียชีวิต 15%','{hyp:new}Mortality starts to climb below 110. {hyp:dea}Of patients with a prehospital pressure below 110, 15% died in the hospital.'],
['n','{}ผู้สูงอายุมักความดันสูงเป็นทุนเดิม ค่าที่ดูปกติจึงอาจซ่อน shock ไว้','{hyp:eld}Older people often have high pressure to begin with, so a normal value may hide poor perfusion.'],
['b','{}ความดันยังเป็นตัววัดที่ใช้งานได้ดีที่สุด {}แต่ไม่มีตัวเลขเดียวที่บอกว่า resuscitate พอแล้ว','{end:bp}Blood pressure is still the most useful measure, {end:no}but no single number shows that resuscitation is complete.'],
['n','{}ให้ดู lactate {}base deficit {}pH {}และการคุมเลือดออก {}ร่วมกับอาการโดยรวม','{end:lac}Consider lactate, {end:bas}base deficit, {end:ph}pH {end:ble}and bleeding control {end:who}along with the whole patient.']]);
topic('sindex',['sin'],1,[
['b','{}Shock index คือชีพจรหารด้วย systolic {}พอชีพจรขึ้นและความดันลง ค่านี้จะสูงขึ้นชัด','{sin:si}Shock index is heart rate divided by systolic pressure. {sin:sho}As the pulse climbs and pressure drops, the ratio rises.'],
['n','{}ดีกว่าดูชีพจรหรือความดันอย่างเดียว ใช้ได้ใน trauma, sepsis, สูติ, หัวใจขาดเลือด รวมถึงเด็กและผู้สูงอายุ','{sin:si}It beats either number alone, in trauma, sepsis, obstetrics and myocardial infarction, and in children and older adults.'],
['b','{}Modified shock index ใช้ mean arterial pressure แทน และถือว่าทำนายการตายได้ดีกว่า {}ค่าสูงแปลว่า stroke volume และ vascular resistance ต่ำ {}ค่าต่ำแปลว่า hyperdynamic','{sin:msi}The modified shock index uses mean arterial pressure instead, and is considered better at predicting death. {sin:hi}A high value means low stroke volume and low vascular resistance. {sin:lo}A low value means a hyperdynamic state.'],
['n','{}ตัวเลขช่วยได้ แต่แทนแพทย์ที่มีประสบการณ์ข้างเตียงไม่ได้','{sin:exp}The numbers help, but they do not replace an experienced clinician at the bedside.']]);
topic('scores',['sco'],1,[
['b','{}ABC score ใช้ 4 อย่างคือ mechanism, systolic, ชีพจร และ FAST เพื่อทำนาย massive transfusion แต่อาจไวน้อยกว่า shock index','{sco:abc}The ABC score uses 4 items, mechanism, systolic pressure, heart rate and FAST, to predict massive transfusion. It may be less sensitive than the shock index.'],
['n','{}ALERT score มีแบบจุดเกิดเหตุ {}และแบบแรกรับ ทั้งสองทำนายได้แม่น แต่แบบแรกรับดีกว่า','{sco:al1}The ALERT score has a version for the scene {sco:al2}and one for arrival. Both are accurate, and arrival does better.'],
['n','{}Parkland Trauma Index of Mortality ใช้ข้อมูล 23 ตัวแปรในเวชระเบียน ทำนายความเสี่ยงตายใหม่ทุกชั่วโมง','{sco:ai}The Parkland Trauma Index of Mortality takes 23 variables from the health record and updates the risk of death every hour.']]);
// ==== lactate, base deficit, how the body compensates, the lethal triad (pages 229-235)
V('fir',BI('นักดับเพลิง','Firefighters'),'Seen at every fire, but not the cause',()=>{const f=P('M0 -120C30 -80 64 -50 60 4C56 50 24 66 0 66C-24 66 -58 50 -60 4C-62 -30 -30 -50 -24 -78C-10 -66 -4 -90 0 -120Z','#ef7d1a','#c4560f',4)+P('M0 -40C16 -20 34 0 30 28C26 50 12 58 0 58C-12 58 -28 48 -30 26C-30 8 -10 -8 0 -40Z',YEL);
 return K('fire','The fire is the tissue in distress',250,200,`<g>${A(230,220,1.5,f)}${''}</g>`+T(230,390,'tissue in distress',{s:34,w:700}))+K('man','Lactate arrives like a firefighter',740,240,A(720,400,.42,man({top:'#d9a21b',leg:'#3a3f4a'})+P('M-60 -706C-60 -780 60 -780 60 -706L84 -696H-84Z',RED,'#7d1020',3))+ion('Lac',800,150,50)+T(720,450,'lactate',{s:34,w:700}))
 +K('old','Old view: a waste product of no oxygen',300,560,no(80,550,1.2)+Tl(120,562,'old view: a waste product of cells without oxygen',{s:32}))+K('new','New view: a fuel made when cells are stressed',300,626,ok(80,616,1.2)+Tl(120,628,'new view: a fuel, released by stress',{s:32,w:700}))
 +K('eve','Everest: little oxygen, normal lactate',300,730,P('M60 800L250 660L330 730L420 690L560 800Z','#b9cccc','#7f97a0',4)+P('M250 660L212 690L240 702L262 692L288 696Z',WHI)+Tl(560,716,'Everest summit: PO₂ 28 mm Hg',{s:31,w:700})+Tl(560,758,'lactate as at sea level',{s:31}))},820);
V('shu',BI('Lactate shuttle','The lactate shuttle'),'Lactate moves energy between organs',()=>
K('mus','Muscle under stress makes lactate',190,300,A(180,300,1.5,muscle())+T(180,394,'working muscle',{s:30,w:700}))+L('M300 300H560','#8e1f1f',66)+L('M300 300H560','#f3b7b1',54)+run('M300 300H560',4,4,ion('Lac',0,0,26))
+K('hea','The heart burns it first',700,140,A(700,140,.72,heart())+Tl(770,140,'heart: fuel',{s:31,w:700})+ar('M560 276L640 190','#c94f7c',8))+K('bra','The brain prefers it too',700,300,A(700,300,.8,brain())+Tl(784,310,'brain: fuel',{s:31,w:700})+ar('M580 300H630','#c94f7c',8))+K('liv','The liver clears it and remakes glucose',700,470,A(710,470,.78,liver())+Tl(816,470,'liver:',{s:31,w:700})+Tl(816,508,'glucose',{s:31,w:700})+ar('M560 326L640 420','#c94f7c',8))
+K('adr','Epinephrine alone also raises lactate',210,540,A(180,560,.9,adrenal())+T(180,640,'epinephrine raises it too',{s:30,w:700})+ar('M180 510V430',ORA,8))+K('sig','It also acts as a signal: collagen, new vessels',760,650,T(700,620,'also a signal: new vessels, collagen,|wider vessels, fat burning',{s:30})),700);
V('bas',BI('Base deficit','Base deficit'),'How much base is missing',()=>
K('def','Base needed to bring 1 L of blood to pH 7.4',240,240,L('M240 120V360',INK,8)+L('M100 150H380',INK,8,'transform="rotate(12 240 150)"')+A(116,180,1,P('M-60 0H60L40 40H-40Z','#dfe8ea','#7f97a0',3)+ion('HCO3',0,-24,30))+A(364,236,1,P('M-60 0H60L40 40H-40Z','#dfe8ea','#7f97a0',3)+ion('H',-24,-24,26)+ion('H',26,-24,26)+ion('H',0,-60,26))+P('M170 360H310L290 384H190Z',INK)+T(240,430,'base to reach pH 7.4',{s:31,w:700}))
+K('eig','Base deficit 8: 25% died in these groups',740,200,T(730,70,'Base deficit 8',{s:38,w:700,c:RED})+[0,1,2,3].map(i=>A(580+i*100,330,.28,man({top:i?'#9fbcbc':RED,leg:i?'#9fbcbc':RED,sk:i?'#9fbcbc':RED}))).join('')+T(730,376,'25% mortality',{s:34,w:700})+T(730,418,'over 55, no head injury, or|under 55 with head injury',{s:28}))
+K('fix','Back to normal within 48 hours is better',300,590,clock(110,590,54)+Tl(190,580,'normal again within 48 h:',{s:32,w:700,c:GRE})+Tl(190,620,'lower mortality',{s:32}))
+K('chl','Chloride in the fluids distorts the number',760,600,ion('Cl',620,592,42)+Tl(680,580,'chloride in fluids',{s:32,w:700,c:ORA})+Tl(680,620,'makes it look worse',{s:32}))+K('kid','Acute renal failure: above 6, poor outcome',200,740,A(110,740,.56,kidney())+Tl(190,752,'acute renal failure: above 6 mmol/L, poor outcome',{s:29})),810);
V('sym',BI('Sympathetic','Sympathetic drive'),'First answer: tighten and beat faster',()=>
K('bar','Pressure sensors notice the drop',230,150,A(110,150,1,L('M-10 90V-10M-10 -10L-44 -80M-10 -10L26 -80','#e36a60',30)+O(-10,-4,14,YEL,INK,3))+Tl(180,110,'baroreceptors in aorta,|carotids and atria',{s:30,w:700}))+K('ner','Norepinephrine and epinephrine pour out',640,150,L('M540 150Q600 110 660 160T800 150',YEL,10)+T(610,60,'sympathetic nerves, adrenal medulla',{s:30,w:700}))
+K('hea','Heart: faster and stronger',850,240,`<g>${A(880,200,.8,heart())}</g>`+T(870,340,'faster, stronger',{s:30,w:700}))
+K('los','Skin, muscle and gut give up blood',250,560,T(250,400,'Blood leaves',{s:36,w:700,c:BLU})+R(70,430,110,90,SKN,'#b98a68',12,3)+A(300,476,.8,muscle())+A(140,610,.7,gut())+Tl(210,600,'skin, muscle,|gut',{s:31})+[[70,680],[300,680]].map(([x,y])=>L(`M${x} ${y}h160`,'#8e1f1f',30)+L(`M${x} ${y}h160`,'#f3b7b1',10)).join('')+T(260,740,'vessels narrow',{s:28}))
+ar('M440 560H560',RED,16)+K('win','Brain, liver and kidneys keep theirs',760,560,T(760,400,'Blood is kept for',{s:36,w:700,c:RED})+A(660,500,.8,brain())+A(860,500,.7,liver())+A(760,620,.7,kidney())+L('M660 710h200','#8e1f1f',44)+L('M660 710h200','#f3b7b1',30)),770);
V('raa',BI('Renin','Renin to aldosterone'),'Renin, angiotensin, aldosterone',()=>
K('ren','Kidney senses low flow and makes renin',150,170,A(150,160,1,kidney())+T(150,300,'renin',{s:34,w:700}))+ar('M236 160H290',INK,8)+K('a1','Angiotensin I',420,176,tag(430,160,'Angiotensin I',GRY))+ar('M566 160H618',INK,8)+K('ace','ACE in lung vessels makes angiotensin II',720,160,A(720,150,.95,lungs())+T(720,270,'ACE in the lungs',{s:30,w:700}))+ar('M720 296V350',INK,8)+K('a2','Angiotensin II drives nerves and adrenal',720,390,tag(720,388,'Angiotensin II',RED))
+ar('M600 400L420 470',INK,8)+K('ald','Zona glomerulosa releases aldosterone',330,520,A(320,510,1.15,adrenal())+T(320,590,'aldosterone',{s:34,w:700}))+K('tub','Aldosterone saves sodium and loses potassium',320,700,L('M80 700H560','#c9a13a',74)+L('M80 700H560','#f5e3b0',58)+ion('Na',200,700,28)+ar('M200 664V616','#e8761a',9)+ion('K',420,628,28)+ar('M420 660V704','#7a4aa8',9)+T(320,780,'kidney tubule',{s:29}))
+K('wat','Water follows sodium, volume grows',800,660,ar('M720 430V540',INK,8)+drop(700,600,1.5)+ion('Na',780,600,32)+ar('M740 640V690',WAT,9)+L('M640 730H900','#8e1f1f',62)+L('M640 730H900','#ee8c80',48)+T(770,806,'more volume in the vessels',{s:29,w:700}))+K('end','The supply is not endless',860,470,T(870,480,'can run out',{s:30,c:ORA,w:700})),830);
V('adv',BI('ADH','ADH and refill'),'Save water, then borrow it',()=>
K('hyp','Hypothalamus signals, pituitary releases ADH',240,150,A(200,150,1.25,brain())+O(164,196,13,YEL,INK,3)+L('M162 208L154 234',INK,5)+E(152,246,17,13,'#dd7f74','#7d2220',3)+drop(152,286,.7,'#a486c6','#6b3f95')+Tl(320,120,'hypothalamus',{s:30})+lead(316,112,176,192)+Tl(250,276,'pituitary: ADH',{s:32,w:700,c:PUR}))
+K('kid','ADH makes the kidney keep free water',760,210,A(720,180,1.15,kidney({cut:1}))+ar('M836 230H930',WAT,10)+Tl(822,120,'water kept',{s:31,w:700,c:BLU}))
+K('ref','Water comes in from the cells and between',420,520,tank(80,390,540,270,{a:.7,b:.55,c:.62,nr:3,ls:27,lc:'vessels'})+ar('M340 560H420',BLU,11)+ar('M470 610H550',BLU,11))
+K('cap','Precapillary squeeze lowers capillary pressure',820,520,L('M690 470H780','#8e1f1f',50)+L('M690 470H780','#ee8c80',36)+L('M780 470H900','#a04a55',34)+L('M780 470H900','#f3c5c0',22)+L('M900 470H980','#2f4f8c',50)+L('M900 470H980','#86a6de',36)+ar('M776 410V448',RED,8)+ar('M776 530V492',RED,8)+ar('M820 560V500',WAT,9)+ar('M860 560V500',WAT,9)+T(830,610,'less pressure inside,|so water comes in',{s:29,w:700})),730);
V('tri',BI('วงจรมรณะ','The triad'),'The lethal triad feeds itself',()=>{const q=(x,y,s,c)=>O(x,y,108,WHI,c,7)+s;return ar('M610 200Q740 280 770 440',INK,10)+ar('M650 600Q500 680 350 600',INK,10)+ar('M230 440Q260 280 390 200',INK,10)
+K('aci','Too little perfusion makes acid',520,130,q(500,150,O(500,132,46,'#fbe7c6',ORA,4)+T(500,146,'pH',{s:38,c:ORA,w:700})+T(500,216,'acidosis',{s:32,w:700}),ORA))+K('hyp','Little ATP and cold fluids: temperature falls',800,520,q(770,550,therm(770,552,86,.35,BLU,.9)+T(770,636,'cold',{s:32,w:700}),BLU))+K('coa','Cold slow enzymes fail to clot',220,540,q(230,550,bdrop(200,520,1.4)+bdrop(240,550,1.7)+bdrop(272,516,1.1)+T(230,612,'no clotting',{s:29,w:700}),RED))
+K('ble','Bleeding keeps the circle turning',500,440,bdrop(500,390,2.6)+T(500,490,'bleeding',{s:36,w:700,c:RED}))
+K('cut','Stop the bleeding, stop the cold',500,760,S('cut',L('M430 330L570 520',GRE,14)+L('M430 520L570 330',GRE,14))+tag(500,750,'Stop the bleeding and the cooling',GRE))
+K('flu','Room-temperature fluid chills and dilutes',890,700,bag(910,640,.62,'url(#qWa)','22°C'))},810);
V('bic',BI('Bicarbonate','Bicarbonate'),'What an ampule of bicarbonate really does',()=>
K('amp','One ampule: 50 mL at 1 mEq/mL',150,200,A(150,120,1,P('M-16 -60H16V-30Q44 -20 44 10V130Q44 146 28 146H-28Q-44 146 -44 130V10Q-44 -20 -16 -30Z','url(#qGl)','#7f97a0',4)+P('M-41 20H41V130Q41 143 28 143H-28Q-41 143 -41 130Z','#9cc7e6'))+T(150,316,'50 mL',{s:34,w:700})+T(150,354,'1 mEq/mL',{s:30}))+T(290,190,'=',{s:70,w:700})
+K('eq','As much sodium as 325 mL of saline',560,190,bag(430,70,1.1,'url(#qWa)','NS',.5)+T(430,340,'325 mL saline',{s:31,w:700})+T(560,190,'or',{s:34})+bag(690,70,1.1,'url(#qWa)','LR',.6)+T(690,340,'385 mL LR',{s:31,w:700}))+K('bp','So pressure rises: it works like hypertonic saline',880,220,dial(890,230,74,.7,GRE)+T(890,300,'BP rises',{s:31,w:700}))
+L('M60 410H940',LIN,3)+K('co2','It turns into CO₂, which enters the cells',330,570,P(blob(250,570,110,12,.1,6),'url(#qCe)','#c0806a',5)+T(250,560,'pH falls',{s:32,w:700,c:RED})+T(250,598,'inside',{s:30})+T(480,520,'CO₂',{s:44,w:700,c:GRY})+ar('M440 560H376',GRY,10)+T(250,730,'worse acid inside the cell',{s:30}))+K('ven','So the patient must breathe it out',760,560,A(740,560,1.05,lungs())+ar('M740 440V400',GRY,9)+T(830,466,'CO₂',{s:34,c:GRY,w:700})+T(740,690,'needs more ventilation,|or respiratory acidosis follows',{s:30})),770);
V('rot',BI('แก้ที่ต้นเหตุ','Treat the cause'),'Treat the cause, not the number',()=>
K('cau','Fix bleeding and ischemic tissue first',250,250,A(240,350,.4,doc())+tag(240,400,'Stop bleeding, restore flow',GRE))+K('num','Correcting pH alone showed no benefit',740,160,R(610,60,260,150,'#12282c','#4b5b61',18,6)+T(740,156,'pH 7.1',{s:56,c:'#ff9d8a',w:700})+no(880,60,1.3)+T(740,260,'treating only the number',{s:31,w:700}))
+K('tol','Acid blood gives up oxygen more easily',300,560,rbc(150,560,66)+ar('M226 530L330 500',RED,9)+ar('M226 580L330 600',RED,9)+T(400,502,'O₂',{s:44,w:700,c:RED})+T(400,626,'O₂',{s:44,w:700,c:RED})+T(260,700,'acid blood lets go of O₂',{s:30}))+K('enz','Dire cases: clotting enzymes like pH 7.4, 37°C',760,560,T(740,520,'clotting enzymes work best at',{s:30})+T(740,580,'pH 7.4 and 37°C',{s:42,w:700,c:PUR})+T(740,640,'so some give it|in dire cases',{s:30})),760);
V('tha',BI('THAM','THAM'),'THAM: a buffer without sodium or CO₂',()=>
[['','Bicarbonate',270,BLU],['','THAM',730,PUR]].map(([,t,x,c])=>tag(x,60,t,c,{s:36})).join('')+L('M500 30V480',LIN,3)
+K('co','Bicarbonate makes CO₂, THAM takes it up',730,220,T(270,190,'makes CO₂',{s:34})+no(110,180,1)+T(730,190,'takes up CO₂',{s:34})+ok(560,180,1))+K('na','THAM has no sodium',730,280,T(270,270,'brings sodium',{s:34})+no(110,260,1)+T(730,270,'no sodium',{s:34})+ok(560,260,1))+K('clo','THAM works even if CO₂ cannot leave',730,360,T(296,350,'needs open breathing',{s:34})+no(110,340,1)+T(778,350,'works in a closed system',{s:34})+ok(560,340,1))+K('col','It keeps working in the cold',730,440,T(730,430,'works when cold',{s:34})+ok(560,420,1))
+K('dos','Loading dose: lean weight times base deficit',500,580,R(80,520,840,110,WHI,PUR,18,5)+T(500,570,'mL of 0.3 M = lean kg × base deficit',{s:38,w:700,c:PUR})+T(500,612,'most per day: 15 mmol/kg (3.5 L at 70 kg)',{s:30}))
+K('ris','Watch breathing and glucose',240,720,A(130,720,.6,lungs())+Tl(210,712,'can slow breathing|and lower glucose',{s:30}))+K('pro','Not proven better than bicarbonate',740,720,T(740,712,'no proof that it beats|bicarbonate in patients',{s:30,c:ORA,w:700})),790);
topic('lact',['fir','shu'],1,[
['b','{}Lactate ขึ้นเมื่อเนื้อเยื่อเดือดร้อน {}แต่มันเหมือนนักดับเพลิงที่อยู่ในทุกเหตุไฟไหม้ ไม่ใช่คนวางเพลิง','{fir:fire}Lactate rises when tissue is in distress. {fir:man}But it is like the firefighters seen at every fire: they did not start it.'],
['n','{}เดิมเชื่อว่าเป็นของเสียจากเซลล์ที่ขาดออกซิเจน {}ตอนนี้ดูเหมือนว่าการขาดออกซิเจนเป็นเพียงส่วนน้อยของสาเหตุ','{fir:old}It used to be seen as waste from cells without oxygen. {fir:new}Now it seems that lack of oxygen is the exception, not the rule, as its source.'],
['n','{}บนยอด Everest ออกซิเจนในเลือดราว 28 mm Hg แต่ lactate เท่ากับที่ระดับน้ำทะเล','{fir:eve}On the summit of Everest arterial oxygen was about 28 mm Hg, yet lactate was about the same as at sea level.'],
['b','{}Lactate เป็นเชื้อเพลิงที่ส่งจากกล้ามเนื้อ {}ไปให้หัวใจ {}และสมองใช้ก่อน glucose {}ตับเป็นตัวกำจัดหลัก โรคตับจึงทำให้ค่าสูงได้','{shu:mus}Lactate is a fuel sent from muscle {shu:hea}to the heart {shu:bra}and brain, which use it before glucose. {shu:liv}The liver clears most of it, so liver disease raises the level.'],
['n','{}Epinephrine จากความเครียดก็ทำให้ขึ้นได้ {}ส่วน lactate เองยังเป็นสัญญาณกระตุ้น collagen กับหลอดเลือดใหม่ สรุปว่าค่าที่สูงบอกว่าเนื้อเยื่อเดือดร้อน ไม่ว่าจากสาเหตุใด','{shu:adr}Epinephrine released in stress raises it too. {shu:sig}Lactate also signals for collagen and new vessels. A high level means tissue distress, whatever the reason.']]);
topic('based',['bas'],1,[
['b','{}Base deficit คือจำนวน mmol ของ base ที่ต้องเติมให้เลือด 1 ลิตรมี pH 7.4 และไปในทางเดียวกับ lactate ใน 24 ชั่วโมงแรก','{bas:def}Base deficit is the millimoles of base needed to bring 1 liter of blood to pH 7.4. It follows lactate for the first 24 hours.'],
['b','{}ค่า 8 สัมพันธ์กับอัตราตาย 25% ในคนอายุเกิน 55 ที่ไม่มี head injury หรืออายุต่ำกว่า 55 ที่มี head injury','{bas:eig}A base deficit of 8 went with 25% mortality in patients over 55 without head injury, or under 55 with one.'],
['n','{}ถ้ายังสูงอยู่ ส่วนใหญ่ถือว่ายัง shock ถ้ากลับปกติใน 48 ชั่วโมง ผลจะดีกว่า','{bas:fix}If it stays high, most clinicians take it as ongoing shock. Return to normal within 48 hours goes with better survival.'],
['n','{}Chloride ในน้ำเกลือทำให้ค่านี้ดูแย่ลงได้ จึงต้องแปลผลระวัง โดยเฉพาะเมื่อใช้ hypertonic saline {}ไตวายก็ทำให้แปลผลยาก แต่ในระยะเฉียบพลัน ค่าที่เกิน 6 mmol/L สัมพันธ์กับผลที่แย่','{bas:chl}Chloride in the fluids can make it look worse, so read it with care, above all with hypertonic saline. {bas:kid}Renal failure also confuses it, though above 6 mmol/L in the acute stage goes with poor outcome.']]);
topic('symp',['sym'],1,[
['b','{}พอปริมาตรเลือดลด baroreceptor จับได้ก่อน {}แล้วสั่งให้หลั่ง norepinephrine กับ epinephrine','{sym:bar}When volume falls, pressure receptors notice first {sym:ner}and call for norepinephrine and epinephrine.'],
['b','{}หัวใจเต้นเร็วและแรงขึ้น หลอดเลือดบีบตัว ความดันจึงขึ้น','{sym:hea}The heart beats faster and harder, vessels tighten and pressure rises.'],
['b','{}เลือดถูกย้ายออกจากผิวหนัง กล้ามเนื้อ และลำไส้ {}ไปให้สมอง ตับ และไต','{sym:los}Blood is moved away from skin, muscle and gut {sym:win}toward the brain, liver and kidneys.'],
['n','{}Catecholamine ยังทำให้น้ำตาลสูง น้ำตาลที่สูงค้างหลังบาดเจ็บให้ผลเสีย และน้ำตาลสูงก่อนถึงโรงพยาบาลอาจเป็นสัญญาณเตือนว่ากำลังจะทรุด','{sym:ner}Catecholamines also raise glucose. High glucose that persists after injury is harmful, and a high value before hospital may warn of coming instability.']]);
topic('raas',['raa'],1,[
['b','{}ไตที่ได้เลือดน้อยหลั่ง renin {}เพื่อสร้าง angiotensin I {}แล้ว ACE ที่หลอดเลือดปอดเปลี่ยนเป็น angiotensin II','{raa:ren}A kidney with low flow releases renin, {raa:a1}which makes angiotensin I. {raa:ace}ACE on the lung vessels turns it into angiotensin II.'],
['b','{}Angiotensin II กระตุ้น sympathetic และ adrenal medulla {}กับสั่ง zona glomerulosa ให้หลั่ง aldosterone','{raa:a2}Angiotensin II drives the sympathetic nerves and adrenal medulla {raa:ald}and tells the zona glomerulosa to release aldosterone.'],
['b','{}Aldosterone ทำให้ไตเก็บ sodium และทิ้ง potassium {}น้ำตาม sodium กลับมา ปริมาตรในหลอดเลือดจึงเพิ่ม','{raa:tub}Aldosterone makes the kidney keep sodium and lose potassium. {raa:wat}Water follows the sodium and vascular volume grows.'],
['n','{}ฮอร์โมนเหล่านี้หมดได้ ถ้า shock ยังไม่หยุด','{raa:end}These hormones can run out if shock goes on.']]);
topic('adhr',['adv'],1,[
['b','{}สมองส่วน hypothalamus สั่งให้ pituitary หลั่ง ADH {}ไตจึงเก็บน้ำไว้','{adv:hyp}The hypothalamus signals the pituitary to release ADH, {adv:kid}so the kidney keeps free water.'],
['b','{}พร้อมกันนั้น น้ำจากในเซลล์และระหว่างเซลล์ก็ไหลเข้าหลอดเลือด','{adv:ref}At the same time water moves from the cells and the interstitium into the vessels.'],
['n','{}เพราะ precapillary sphincter บีบมากกว่า postcapillary แรงดันใน capillary จึงลด และน้ำไหลกลับเข้ามาได้','{adv:cap}Precapillary sphincters tighten more than postcapillary ones. Pressure in the capillary drops and water can come back in.']]);
topic('triad',['tri'],1,[
['b','{}Lethal triad เริ่มจาก perfusion ไม่พอ เกิด lactic acidosis {}ATP น้อยจนรักษาอุณหภูมิไม่ได้ ร่างกายจึงเย็นลงตามห้องซึ่งราว 22°C','{tri:aci}In the lethal triad, poor perfusion brings acidosis. {tri:hyp}With too little ATP the body cannot hold its temperature and drifts toward the room, about 22°C.'],
['b','{}Enzyme การแข็งตัวทำงานดีที่สุดที่ 37°C และ pH 7.4 พอเย็นและเป็นกรด เลือดก็ไม่แข็งตัว {}เลือดออกมากขึ้น แล้ววนซ้ำ','{tri:coa}Clotting enzymes work best at 37°C and pH 7.4. Cold and acid, the blood does not clot. {tri:ble}Bleeding increases and the circle turns again.'],
['n','{}ส่วนใหญ่ความเย็นไม่ได้เกิดเอง แต่มาจากน้ำเกลืออุณหภูมิห้องหรือเลือดเย็นที่เราให้ ซึ่งยังทำให้เลือดเจือจางด้วย','{tri:flu}Most of the cold is not spontaneous. It comes from the room-temperature fluid and cold blood we give, which also dilute the clotting factors.'],
['b','{}ตัดวงจรด้วยการหยุดเลือดและหยุดสาเหตุของความเย็น','{tri:cut}Break the circle by stopping the bleeding and the causes of cooling.']]);
topic('bicarb',['rot','bic'],1,[
['b','{}Metabolic acidosis จาก shock ให้แก้ที่ต้นเหตุ คือเลือดออกหรือเนื้อเยื่อขาดเลือด {}แก้แต่ค่า pH ไม่มีประโยชน์ที่พิสูจน์ได้ และทำให้ชะล่าใจ','{rot:cau}For metabolic acidosis from shock, treat the cause: blood loss or ischemic tissue. {rot:num}Treating pH alone has shown no benefit and breeds complacency.'],
['n','{}ร่างกายทนกรดได้ดีกว่าด่าง และในภาวะกรด hemoglobin ปล่อยออกซิเจนง่ายขึ้น {}บางคนให้ bicarbonate เฉพาะรายวิกฤต เพราะ enzyme การแข็งตัวต้องการ pH ที่เหมาะ','{rot:tol}The body tolerates acid better than alkali, and in acid blood hemoglobin gives up oxygen more easily. {rot:enz}Some give bicarbonate only in dire cases, because clotting enzymes need the right pH.'],
['b','{}Sodium bicarbonate 1 ampule คือ 50 mL ที่ 1 mEq/mL {}มี sodium เท่ากับ normal saline 325 mL หรือ LR 385 mL {}ความดันจึงขึ้นเพราะ sodium ไม่ใช่เพราะ pH','{bic:amp}One ampule of sodium bicarbonate is 50 mL at 1 mEq/mL. {bic:eq}It acts like 325 mL of normal saline or 385 mL of LR. {bic:bp}Pressure rises because of the sodium, as with hypertonic saline.'],
['n','{}Bicarbonate เปลี่ยนเป็น CO₂ ที่แพร่เข้าเซลล์ทำให้ในเซลล์เป็นกรดขึ้น {}ถ้าไม่เพิ่ม ventilation จะเกิด respiratory acidosis','{bic:co2}Bicarbonate turns into CO₂, which enters cells and can make them more acidic. {bic:ven}Unless ventilation is increased, respiratory acidosis can follow.']]);
topic('tham',['tha'],1,[
['b','{}THAM เป็น buffer ที่จับ CO₂ แทนที่จะสร้าง {}และไม่มี sodium','{tha:co}THAM is a buffer that takes up CO₂ instead of making it, {tha:na}and it has no sodium.'],
['n','{}จึงใช้ได้แม้ CO₂ ระบายออกไม่ได้ {}และยังทำงานตอนร่างกายเย็น ค่า pKa คือ 7.8 ที่ 37°C','{tha:clo}So it works even when CO₂ cannot escape, {tha:col}and it keeps working in hypothermia. Its pKa is 7.8 at 37°C.'],
['n','{}ข้อบ่งชี้คือ respiratory failure เช่น ARDS รวมถึง diabetic และ renal acidosis, พิษจาก salicylate หรือ barbiturate และความดันในกะโหลกสูงจาก brain trauma','{tha:clo}It is indicated in respiratory failure such as ARDS, and also in diabetic and renal acidosis, salicylate or barbiturate poisoning, and raised intracranial pressure from brain trauma.'],
['b','{}ขนาดเริ่ม หน่วย mL ของสารละลาย 0.3 M เท่ากับ lean body weight คูณ base deficit สูงสุดวันละ 15 mmol/kg หรือ 3.5 ลิตรในคน 70 กิโลกรัม','{tha:dos}Loading dose in mL of the 0.3 M solution is lean body weight times base deficit. The daily limit is 15 mmol/kg, or 3.5 liters at 70 kg.'],
['n','{}ระวังกดการหายใจและน้ำตาลต่ำ {}และยังไม่มีหลักฐานว่าดีกว่า bicarbonate','{tha:ris}It may depress breathing and lower glucose. {tha:pro}It has not been shown to work better than bicarbonate.']]);
// ==== hypothermia, coagulopathy, TEG, clotting drugs (pages 231-235)
V('col',BI('เย็นดีหรือร้าย','Cold: good or bad'),'Cold on purpose, or cold from shock',()=>
tag(260,50,'Cooled on purpose',BLU,{s:34})+tag(740,50,'Cold from shock',RED,{s:34})+L('M500 20V500',LIN,3)
+K('ice','Cooling slows metabolism and protects tissue',260,190,A(150,206,.78,heart())+R(230,120,170,130,'#dff0f9','#7fb3d5',14,4)+L('M262 150l40 40m0 -40l-40 40m70 10l40 40m0 -40l-40 40','#7fb3d5',6)+T(250,310,'heart and transplant surgery,|iced limb before replanting',{s:29}))
+K('arr','32 to 36°C for 12 to 24 h after cardiac arrest',260,430,therm(110,440,86,.42,BLU,.9)+Tl(170,410,'after cardiac arrest:',{s:29,w:700})+Tl(170,448,'32–36°C, 12–24 h',{s:29}))
+K('sho','Shock, poor flow and cold fluids',740,190,A(740,180,.72,lie({sk:'#c9cfe0',top:'#a9b6c9',lip:'#5f6fa8'}))+bag(560,90,.5,'url(#qWa)','22°')+T(740,340,'poor perfusion,|cold fluid, more bleeding',{s:29}))
+(()=>{const yy=t=>860-(t-26)*27;return T(500,560,'Trauma uses a stricter scale',{s:36,w:700})+K('tra','Trauma: below 32°C is already severe',380,720,Tr(230,650,'Trauma',{s:33,w:700,c:RED})+[['mild','36–34',GRL],['moderate','34–32',YEL],['severe','<32','#f0a39a']].map(([a,b,c],i)=>R(250+i*225,606,215,76,c,INK,10,3)+T(357+i*225,640,a,{s:28,w:700})+T(357+i*225,672,b+'°C',{s:28})).join(''))+K('acc','Accidental: severe is below 28°C',600,790,Tr(230,760,'Accidental',{s:33,w:700,c:BLU})+[['mild','35–32',GRL],['moderate','32–28',YEL],['severe','<28','#f0a39a']].map(([a,b,c],i)=>R(250+i*225,716,215,76,c,INK,10,3)+T(357+i*225,750,a,{s:28,w:700})+T(357+i*225,782,b+'°C',{s:28})).join(''))})(),820);
V('die',BI('เย็นแล้วตาย','Cold and death'),'The same cold, two outcomes',()=>{const c=chart(150,90,770,380,37,28,0,100);return c.axis([36,34,32,30,28].map(v=>[v,v+'°']),[0,50,100],'lowest core temperature','deaths (%)')+sch(920,78)
 +K('tra','Trauma: deaths near 100% at 32°C',c.X(33.4),c.Y(66),c.cur([[36.5,10],[35,30],[33.6,62],[32.4,96],[31.6,100],[30,100],[28.4,100]],RED,9)+Tr(c.X(33.2),c.Y(84),'trauma',{s:34,c:RED,w:700}))+K('acc','Accidental: 12 to 39% survive, mean drop to 30°C',c.X(30),c.Y(74),L(`M${c.X(30)} ${c.Y(61)}V${c.Y(88)}`,BLU,20)+O(c.X(30),c.Y(74),15,BLU,WHI,4)+T(c.X(30),c.Y(46),'accidental, at 30°C:|12–39% survive',{s:29,c:BLU,w:700}))
 +K('fou','Below 35°C: death 4 times as likely',230,630,R(80,580,400,100,WHI,ORA,16,4)+T(280,620,'below 35°C after surgery',{s:30})+T(280,662,'4 × deaths',{s:36,w:700,c:ORA}))+K('sev','Below 33°C: 7 times as likely',720,630,R(520,580,400,100,WHI,RED,16,4)+T(720,620,'below 33°C after surgery',{s:30})+T(720,662,'7 × deaths',{s:36,w:700,c:RED}))
 +K('ski','A skier survived 13.7°C under the ice',300,750,therm(110,770,64,.12,BLU,.7)+Tl(160,746,'lowest survivor: 13.7°C, a skier under ice',{s:30}))+K('new','A few trauma patients now survive below 32°C',500,790,Tl(160,790,'and a few trauma patients now survive below 32°C',{s:30}))},810);
V('ccl',BI('เย็นแล้วไม่แข็งตัว','Cold and clotting'),'Why cold blood does not clot',()=>
L('M20 170H980','#c0665a',190)+L('M20 170H980','#f6d0ca',172)+K('enz','Clotting enzymes slow down: 40% inefficiency',200,170,[120,200,280].map((x,i)=>A(x,150+i%2*44,1,P('M-30 -20Q0 -40 30 -20L14 0L30 20Q0 40 -30 20Z','#8f6bb5','#5b3a80',4)+T(0,8,'❄',{s:26,c:WHI}))).join('')+T(200,320,'enzymes slow:|40% inefficiency',{s:30,w:700}))
+K('pla','Platelets do not stick together',500,170,[[440,130],[520,110],[570,190],[470,210],[530,170]].map(([x,y],i)=>plt(x,y,20,i+2)).join('')+T(500,320,'platelets do|not clump',{s:30,w:700}))+K('fib','Fibrin is dissolved faster',800,170,L('M700 120L760 200M720 210L800 110M780 200L850 130M830 210L900 120','#d9a441',6,'stroke-dasharray="20 14"')+T(800,320,'fibrin breaks|down faster',{s:30,w:700}))
+K('lab','The lab warms the sample to 37°C first',250,560,R(190,440,56,160,'url(#qGl)','#7f97a0',26,4)+R(194,500,48,96,'url(#qBl)',null,22)+ar('M280 520H380',ORA,10)+R(400,440,56,160,'url(#qGl)','#7f97a0',26,4)+R(404,500,48,96,'url(#qBl)',null,22)+T(330,480,'warmed',{s:30,c:ORA,w:700})+T(218,642,'cold patient',{s:29})+T(430,642,'lab: 37°C',{s:29}))
+K('wor','A cold patient clots worse than the report says',740,560,R(560,430,370,150,WHI,'#9fb3ba',10,4)+T(745,480,'Report: normal',{s:34,w:700,c:GRE})+T(745,540,'Patient: still bleeding',{s:34,w:700,c:RED})+T(745,640,'worse than the paper says',{s:31,w:700})),670);
V('cal',BI('นับแคลอรี','Counting heat'),'How much heat does 1°C cost?',()=>
K('one','75 kg × 0.83 = 62 kcal for each 1°C',240,240,A(170,420,.5,man({bare:1}))+Tl(280,150,'75 kg × 0.83',{s:42,w:700})+Tl(280,205,'= 62 kcal for 1°C',{s:42,w:700,c:ORA}))+K('bas','The body makes 70 kcal an hour, shivering 250',460,300,Tl(280,290,'body at rest makes',{s:30})+R(280,304,70,34,ORA,null,6)+Tl(364,332,'70 kcal/h',{s:30,w:700})+Tl(280,380,'shivering',{s:30})+R(280,394,250,34,RED,null,6)+Tl(544,422,'250 kcal/h',{s:30,w:700}))
+K('con','Conduction works, air hardly does',820,330,T(850,150,'Contact|carries heat',{s:31,w:700,c:GRE})+R(740,230,220,24,'#6b7b84',null,6)+L('M770 280q10 -14 0 -26M850 280q10 -14 0 -26M930 280q10 -14 0 -26',ORA,7)+T(850,330,'Air does not',{s:31,w:700,c:GRY})+[[760,380],[830,400],[900,372],[940,410]].map(([x,y])=>O(x,y,8,'#c4d6d8')).join(''))
+L('M40 470H960',LIN,3)+K('lit','1 L at 40°C gives a 34°C patient 6 kcal',180,650,bag(130,520,1,'#f3a35c','40°C')+Tl(230,590,'1 L at 40°C into|a 34°C patient',{s:31})+Tl(230,680,'= 6 kcal',{s:40,w:700,c:ORA}))+K('ten','10.4 L to gain 1°C, then 12.5 L for the next',660,600,seq(10,i=>bag(540+i*42,520,.34,'#f3a35c','')).replace(/<text.*?<\/text>/g,'')+Tl(520,650,'10.4 L to go from 34 to 35°C',{s:33,w:700})+Tl(520,694,'12.5 L from 35 to 36°C',{s:33,w:700}))
+K('why','Warm fluids to stop cooling, not to heat',500,790,R(80,752,840,60,GRL,GRE,14,4)+T(500,793,'5 L at 22°C, or 2 L of cold blood, cools a patient by 1°C',{s:31,w:700})),830);
V('wm1',BI('วิธีอุ่น','Ways to warm'),'Keep heat in, then add heat',()=>{const col=(k,x,t,c,q,pic,cap)=>K(k,cap,x+110,60,R(x-155,16,310,560,WHI,c,18,4)+T(x,64,t,{s:33,w:700,c})+pic+q.map((v,i)=>T(x,300+i*52,v,{s:28})).join(''));
 return col('pas',170,'Passive',BLU,['dry the patient','warm fluids','warm blankets','cover the head','warm the room'],A(170,170,.9,face()+P('M-54 -20C-60 -90 60 -90 54 -20C30 -34 -30 -34 -54 -20Z','url(#qSt)','#7f97a0',3)),'Passive: stop the loss of heat')+col('ext',500,'Active, outside',ORA,['forced-air blanket','heated pads','lamps','radiant warmers','fluidized bed'],A(500,200,.36,lie())+L('M430 120q14 -18 0 -34M500 120q14 -18 0 -34M570 120q14 -18 0 -34',ORA,8),'Active external: heat through the skin')+col('int',830,'Active, inside',RED,['warmed fluids','heated ventilator','cavity lavage','arteriovenous loop','bypass'],A(810,196,.6,heart())+L('M866 150Q900 180 866 210T866 256',RED,8),'Active internal: heat straight to the core')
 +K('wet','First take off wet clothes and dry the skin',500,650,tag(500,640,'First: wet clothes off, dry the skin',TEAL,{s:34}))+K('fat','Fat keeps heat in, and keeps heat out',500,730,T(500,720,'fat blocks heat both ways, so warming from inside works better',{s:30}))},750);
V('wm2',BI('ให้ได้กี่ kcal','kcal per hour'),'Heat delivered per hour (kcal)',()=>{const q=[['ventilator air','9',9],['radiant warmer','17',17],['heating blanket','20',20],['convective warmer','15–26',26],['cavity lavage','35',35],['arteriovenous loop','92–140',140],['bypass','710',710]];const bar=i=>{const[t,v,n]=q[i],w=Math.min(n,620)*.88;return Tr(330,72+i*84,t,{s:31})+R(350,40+i*84,Math.max(w,8),46,n>600?RED:n>90?ORA:'#8fb0a8',null,8)+(n>600?L(`M860 ${34+i*84}l-14 58M880 ${34+i*84}l-14 58`,WHI,7):'')+Tl(n>600?770:364+w,72+i*84,v,{s:34,w:700,c:n>600?WHI:INK})};
 return K('air','Air is a poor carrier of heat',380,60,bar(0))+K('skin','From outside: only 15 to 26',400,230,bar(1)+bar(2)+bar(3))+K('lav','Warm lavage of a body cavity: 35',420,394,bar(4))+K('cav','Arteriovenous rewarming: 92 to 140',500,478,bar(5))+K('cpb','Bypass: 710, blood returns warm at 5 L/min',800,560,bar(6))+K('fir','Forced air: about 10 in practice',420,680,T(500,690,'forced air in practice: about 10, and shivering stops',{s:30,c:ORA,w:700}))},720);
V('ecm',BI('อุ่นเลือดนอกตัว','Warming the blood'),'Warm the blood itself',()=>
A(300,250,.8,lie(),0,1)+K('eca','ECMO: pump, artificial lung, warmer',760,170,L('M330 210V90H620','#5f84c9',14)+R(620,40,120,100,'#5f7f8a','#2e4750',14,4)+T(680,100,'pump',{s:29,c:WHI,w:700})+R(780,30,180,120,'#dfeef3','#2e4750',14,4)+T(870,80,'artificial|lung',{s:28,w:700})+L('M740 90H780','#5f84c9',14)+R(800,180,140,60,'#f3a35c','#a85e25',12,4)+T(870,220,'warmer',{s:29,w:700})+L('M870 150V180M800 210H400V230','#c94842',14))
+K('sur','Cardiac arrest: 71% against 29% survived',260,440,T(250,440,'Cold cardiac arrest: survival',{s:31,w:700})+Tr(170,500,'ECMO',{s:30})+R(190,470,71*3.4,42,GRE,null,8)+Tl(446,502,'71%',{s:33,w:700})+Tr(170,560,'usual',{s:30})+R(190,530,29*3.4,42,GRY,null,8)+Tl(304,562,'29%',{s:33,w:700}))
+K('avr','Artery to warmer to vein: 37°C in 39 minutes',760,480,T(760,440,'Artery to vein loop',{s:31,w:700})+L('M600 480H700','#c94842',12)+R(700,455,120,52,'#f3a35c','#a85e25',12,4)+T(760,491,'warmer',{s:27,w:700})+L('M820 480H920','#5f84c9',12)+T(600,540,'femoral|artery',{s:27})+T(920,540,'femoral|vein',{s:27})+T(760,560,'39 min',{s:38,w:700,c:ORA}))+K('std','Standard methods take 3.2 hours',760,640,T(760,630,'instead of 3.2 hours',{s:31}))+K('bpd','The artery is the pump, so it needs pressure',760,690,T(760,686,'needs enough blood pressure',{s:29,c:RED})),720);
V('coa',BI('หลายสาเหตุ','Many causes'),'Why a surgical patient stops clotting',()=>{const a=[['cold',500,90,therm(500,70,50,.35,BLU,.75)],['acid',780,190,O(780,160,32,'#fbe7c6',ORA,4)+T(780,170,'pH',{s:27,c:ORA,w:700})],['dilution',850,420,bag(850,330,.42,'url(#qWa)','')],['factors used up',720,640,[0,1,2].map(i=>O(680+i*40,590,14,'#fff','#8f6bb5',4,'stroke-dasharray="6 6"')).join('')],['fibrinolysis, tPA up',280,640,L('M220 570L280 610M250 610L330 570M310 610L360 575','#d9a441',6,'stroke-dasharray="16 12"')],['weak platelets',150,420,plt(120,370,20,3)+plt(170,360,18,5)],['inflamed endothelium',220,190,endo(120,150,200,3)]];
 return bdrop(500,370,4)+a.map(([t,x,y,s],i)=>{const g=Math.atan2(370-y,500-x);return ar(`M${n1(x+(i===6?150:i===3||i===4?125:90)*Math.cos(g))} ${n1(y+(i===6?146:i===3||i===4?125:70)*Math.sin(g))}L${n1(500-110*Math.cos(g))} ${n1(370-100*Math.sin(g))}`,GRY,7)}).join('')+a.map(([t,x,y,s],i)=>K(['col','aci','dil','use','lys','pla','end'][i],['Cold','Acid','Diluted by clear fluid','Clotting factors used up','Fibrin broken down','Platelets do not work','Inflamed endothelium'][i],x+20,y-20,s+T(x,y+46,t,{s:30,w:700}))).join('')},720);
V('ptt',BI('จุดบอดของ PT','What PT misses'),'What PT and PTT do not see',()=>
R(60,60,400,300,WHI,'#9fb3ba',12,4)+T(260,120,'PT, PTT, INR',{s:38,w:700})+K('one','One moment in time',260,200,A(260,210,1,R(-60,-40,120,84,'#3a4f55',null,12)+O(0,4,30,'#dfe8ea','#8ea2aa',5)+O(0,4,15,'#3a4f55')+R(-20,-52,40,16,'#3a4f55',null,4))+T(260,310,'a single snapshot',{s:31}))
+K('nor','Done at normal pH and temperature',730,110,no(530,96,1.1)+Tl(570,108,'measured at 37°C, normal pH',{s:32}))+K('ser','Done without whole blood',730,190,no(530,176,1.1)+Tl(570,188,'not on whole blood',{s:32}))+K('pla','Factors and platelets are not seen together',730,270,no(530,256,1.1)+Tl(570,268,'platelets not included',{s:32}))
+K('cha','Clotting keeps changing after injury',500,500,L('M80 560C200 560 220 640 330 640S460 450 580 450S720 620 920 620',PUR,9)+T(320,700,'too little',{s:30})+T(580,430,'too much',{s:30})+T(860,680,'fibrinolysis',{s:30})+T(180,520,'the real patient',{s:31,w:700,c:PUR})),720);
const TEG=(x,y,w,h,o={})=>{const p={r:.14,a:.26,m:1,l:.86,...o},u=v=>n1(x+w*v),U=s=>`M${x} ${y}L${u(p.r)} ${y}C${u(p.r+p.a*.4)} ${n1(y+s*h*p.m*.15)} ${u(p.r+p.a*.55)} ${n1(y+s*h*p.m)} ${u(p.r+p.a+.08)} ${n1(y+s*h*p.m)}L${u(1)} ${n1(y+s*h*p.m*p.l)}`;return{d:U(-1)+U(1),u}};
V('teg',BI('อ่าน TEG','Reading a TEG'),'A clot drawn from birth to death',()=>{const g=TEG(60,340,880,190),u=g.u;return L('M60 340H940',LIN,3,'stroke-dasharray="8 10"')+L(g.d,INK,8)
 +K('r','R: time until fibrin starts',u(.07),340,hl(L(`M60 340H${u(.14)}`,RED,14))+L(`M60 380V396H${u(.14)}V380`,RED,5)+T(u(.07),440,'R',{s:44,w:700,c:RED})+T(u(.07)+10,480,'factors',{s:28}))
 +K('k','K: time to a set firmness, needs fibrinogen',u(.18),350,L(`M${u(.145)} 380V396H${u(.215)}V380`,GLD,5)+T(u(.18),440,'K',{s:44,w:700,c:GLD})+T(u(.16),524,'fibrinogen',{s:28}))
 +K('a','Alpha angle: how fast fibrin builds',u(.24),250,L(`M${u(.14)} 340L${u(.31)} 110`,BLU,6,'stroke-dasharray="12 9"')+L(`M${u(.235)} 340A84 84 0 0 0 ${u(.2)} 262`,BLU,6)+T(u(.13),180,'α angle',{s:38,w:700,c:BLU}))
 +K('ma','MA: how strong the clot is',u(.5),230,ar(`M${u(.5)} 330V160`,PUR,8)+ar(`M${u(.5)} 350V520`,PUR,8)+Tl(u(.52),260,'MA: strength',{s:36,w:700,c:PUR})+Tl(u(.52),300,'platelets, fibrin',{s:28}))
 +K('ly','LY30: how much is lost after 30 minutes',u(.88),190,L(`M${u(.5)} 430V446H${u(.97)}V430`,ORA,5)+T(u(.74),486,'LY30: lysis',{s:34,w:700,c:ORA}))
 +K('co','First coagulation',u(.26),610,L(`M60 580H${u(.49)}`,GRE,10)+T(u(.25),630,'coagulation',{s:32,w:700,c:GRE}))+K('fi','Then fibrinolysis',u(.74),610,L(`M${u(.51)} 580H940`,ORA,10)+T(u(.75),630,'fibrinolysis',{s:32,w:700,c:ORA}))},660);
V('te2',BI('TEG ผิดปกติ','Abnormal TEG'),'What each shape is telling you',()=>{const f=(k,x,y,t,s,c,o,cap)=>K(k,cap,x+250,y-10,R(x-6,y-120,470,250,WHI,c,16,4)+L(TEG(x+20,y,410,70).d,'#c4d3d5',5)+L(TEG(x+20,y,410,70,o).d,c,7)+T(x+229,y-84,t,{s:31,w:700,c})+T(x+229,y+112,s,{s:28}));
 return f('r',20,160,'Long R','few or weak clotting factors',RED,{r:.34,a:.26},'Long R: clotting factors missing')+f('sh',514,160,'Short R','clots too easily',GRE,{r:.05,a:.2,m:1.05},'Short R: hypercoagulable')+f('a',20,450,'Flat angle','fibrin builds slowly',BLU,{a:.6,m:.85},'Flat angle: slow fibrin')+f('m',514,450,'Small MA','platelets, fibrin or factors',PUR,{m:.48},'Small MA: a weak clot')+f('l',267,740,'Tapering tail','dissolves too fast: antifibrinolytic?',ORA,{l:.22},'High lysis: think of tranexamic acid')},880);
V('pcc',BI('PCC','PCC'),'Prothrombin complex concentrate',()=>
K('fac','Factors II, VII, IX and X in a small volume',200,220,bot(180,340,1.2,'#fbf3d6',.8)+[['II',300,140],['VII',390,200],['IX',300,260],['X',390,320]].map(([t,x,y])=>O(x,y,34,PUR,WHI,3)+T(x,y+11,t,{s:32,c:WHI,w:700})).join(''))
+K('war','Best for bleeding on warfarin',720,140,tag(720,80,'On warfarin: treatment of choice',GRE)+Tl(520,160,'replaces what warfarin blocks',{s:30}))+K('bra','Small volume spares the weak heart',720,250,A(560,250,.6,brain())+Tl(630,240,'older patient, head injury,|heart disease: less volume',{s:30}))+K('fas','Faster than plasma',640,350,clock(556,350,34)+Tl(630,360,'faster than thawed plasma',{s:30}))
+K('tri','Trauma trial: no less blood used, more clots',500,520,R(60,430,880,180,'#fbe9e6',RED,18,4)+T(500,484,'Trauma at risk of massive transfusion',{s:34,w:700,c:RED})+no(200,540,1)+Tl(234,551,'did not reduce blood products',{s:31})+P(blob(200,585,18,8,.4,3),'#7d1020')+Tl(234,594,'more thromboembolic events',{s:31})),640);
V('txa',BI('TXA','TXA'),'Tranexamic acid protects the clot',()=>
K('how','It keeps plasminogen from becoming plasmin',260,150,tag(180,120,'plasminogen',GRY)+ar('M300 120H470',GRY,8)+tag(570,120,'plasmin',RED)+L('M384 80V160',GRE,14)+T(384,60,'TXA',{s:36,w:700,c:GRE})+ar('M650 120H740',GRY,8)+L('M770 80L900 170M780 170L900 90M830 70L840 180','#d9a441',7)+T(836,226,'fibrin mesh kept',{s:29}))
+K('dea','CRASH-2: all deaths 16.0 to 14.5%',250,380,T(250,300,'CRASH-2, 20,211 patients',{s:32,w:700})+[['placebo','16.0%',160,GRY],['TXA','14.5%',145,GRE]].map(([t,v,w,c],i)=>Tr(190,370+i*56,t,{s:29})+R(205,340+i*56,w*1.35,40,c,null,8)+Tl(220+w*1.35,370+i*56,v,{s:31,w:700})).join(''))
+K('ble','Deaths from bleeding 5.7 to 4.9%',750,380,T(750,300,'deaths from bleeding',{s:32,w:700})+[['placebo','5.7%',57,GRY],['TXA','4.9%',49,GRE]].map(([t,v,w,c],i)=>Tr(690,370+i*56,t,{s:29})+R(705,340+i*56,w*2.4,40,c,null,8)+Tl(720+w*2.4,370+i*56,v,{s:31,w:700})).join(''))
+K('thr','Give it within 3 hours; later may harm',300,580,clock(120,570,62,90,0)+R(210,540,330,56,GRE,null,10)+T(375,578,'within 3 h: helps',{s:31,c:WHI,w:700})+R(546,540,390,56,'#f0a39a',null,10)+T(740,578,'later: may harm',{s:31,w:700}))
+K('nnt','Treat 68 to save 1',500,720,seq(34,i=>O(110+i*23.5,680,8,i?'#a9c3c3':RED)+O(110+i*23.5,708,8,'#a9c3c3'))+T(500,762,'number needed to treat: 68',{s:31,w:700})),790);
V('txb',BI('TXA กับสมอง','TXA and the brain'),'TXA in head injury',()=>
K('cr3','CRASH-3: deaths 14 to 12.5%',250,250,A(130,120,.9,brain())+T(300,90,'CRASH-3',{s:36,w:700,a:'start'}).replace('x="300"','x="230"')+Tl(230,132,'12,737 patients',{s:29})+[['placebo','14%',140,GRY],['TXA','12.5%',125,GRE]].map(([t,v,w,c],i)=>Tr(170,250+i*56,t,{s:29})+R(185,220+i*56,w*1.35,40,c,null,8)+Tl(200+w*1.35,250+i*56,v,{s:31,w:700})).join('')+T(230,356,'head injury deaths',{s:29}))
+K('mil','It helped mild to moderate injury',740,120,ok(560,90,1.3)+Tl(600,102,'mild to moderate injury',{s:33,w:700}))+K('sev','No clear benefit in severe injury',740,180,no(560,160,1.3)+Tl(600,172,'severe injury',{s:33,w:700}))+K('dos','1 g, then 1 g over 8 hours',740,280,R(540,220,400,110,WHI,TEAL,14,4)+T(740,264,'1 g loading dose, then',{s:31})+T(740,306,'1 g over 8 hours',{s:34,w:700,c:TEAL}))
+L('M60 400H940',LIN,3)+K('tbi','Second trial: no better neurologic outcome',500,490,T(500,460,'TXA in TBI trial, moderate to severe injury',{s:32,w:700})+[['2 g in the field',200],['1 g field + 1 g hospital',500],['placebo',800]].map(([t,x])=>R(x-140,490,280,60,WHI,GRY,12,3)+T(x,529,t,{s:26})).join('')+T(500,600,'no better neurologic outcome',{s:33,w:700,c:RED}))
+K('why','Cheap, easy and few side effects',500,670,tag(500,670,'cheap, easy to use, few side effects',GRE)),720);
topic('cold1',['col','die'],'Table 33.2+',[
['b','{}ความเย็นที่ตั้งใจทำช่วยลด metabolism จึงใช้ปกป้องอวัยวะ เช่น ผ่าตัดหัวใจ ปลูกถ่าย และแช่เย็นแขนขาที่ขาดก่อนต่อ {}หลังหัวใจหยุดเต้นเคยใช้ 32 ถึง 36°C นาน 12 ถึง 24 ชั่วโมง ซึ่งหลักฐานยังไม่นิ่ง','{col:ice}Cooling on purpose slows metabolism and protects tissue in cardiac and transplant surgery, and for a severed limb. {col:arr}After cardiac arrest 32 to 36°C for 12 to 24 hours has been used, with shifting evidence.'],
['b','{}ความเย็นจาก shock ต่างกันมาก เพราะมาจาก perfusion ไม่พอและน้ำเกลือเย็น','{col:sho}Cold from shock is quite different. It comes from poor perfusion and cold fluids.'],
['b','{}ใน trauma จึงใช้เกณฑ์เข้มกว่า ต่ำกว่า 32°C ถือว่ารุนแรง {}ส่วน accidental hypothermia รุนแรงเมื่อต่ำกว่า 28°C','{col:tra}Trauma therefore has a stricter scale: below 32°C is severe. {col:acc}For accidental hypothermia severe means below 28°C.'],
['b','{}ผู้ป่วย trauma ที่ลงถึง 32°C เดิมตาย 100% {}ส่วน accidental hypothermia ที่ราว 30°C ยังรอด 12 ถึง 39%','{die:tra}Trauma mortality reached 100% at 32°C. {die:acc}Accidental hypothermia, with an average temperature near 30°C, still had 12 to 39% survival.'],
['n','{}ผู้ป่วย trauma ที่หลังผ่าตัดอุณหภูมิแกนต่ำกว่า 35°C ตายเพิ่ม 4 เท่า {}ต่ำกว่า 33°C เพิ่ม 7 เท่า {}คนที่รอดจากอุณหภูมิต่ำสุดคือ 13.7°C เป็นนักสกีที่ติดใต้น้ำแข็ง {}ปัจจุบันผู้ป่วย trauma บางรายที่ต่ำกว่า 32°C ก็รอดแล้ว','{die:fou}In trauma patients, a core below 35°C after surgery went with 4 times the deaths, {die:sev}and below 33°C with 7 times. {die:ski}The lowest survivor, a skier trapped under ice, was at 13.7°C. {die:new}A small number of trauma patients have now survived below 32°C.']]);
topic('coldclot',['ccl'],1,[
['b','{}เย็นแล้ว enzyme การแข็งตัวช้าลง ลดแค่ไม่กี่องศาบางตัวก็ด้อยประสิทธิภาพไป 40%','{ccl:enz}Cold slows the clotting enzymes. A drop of just a few degrees makes some of them 40% inefficient.'],
['b','{}Platelet เกาะกลุ่มไม่ดี {}และ fibrin ถูกสลายเร็วขึ้น','{ccl:pla}Platelets clump poorly {ccl:fib}and fibrin is broken down faster.'],
['b','{}ห้องแล็บอุ่นเลือดเป็น 37°C ก่อนตรวจเสมอ {}ผู้ป่วยที่ตัวเย็นจึงแข็งตัวแย่กว่าที่รายงานบอก ผลปกติไม่ได้แปลว่าในตัวผู้ป่วยปกติ','{ccl:lab}The laboratory always warms the sample to 37°C first. {ccl:wor}So a cold patient clots worse than the report says, and a normal report does not mean a normal patient.']]);
topic('heat',['cal'],1,[
['b','{}อุ่นคน 75 กิโลกรัมขึ้น 1°C ใช้ความร้อนราว 62 kcal','{cal:one}Warming a 75-kg person by 1°C takes about 62 kcal.'],
['n','{}ร่างกายสร้างเองชั่วโมงละ 70 kcal ถ้าสั่นได้ถึง 250 {}ความร้อนส่งผ่านการสัมผัสได้ดี แต่ผ่านอากาศได้แย่มาก','{cal:bas}The body makes about 70 kcal an hour, and shivering can raise this to 250. {cal:con}Heat travels well by contact and very poorly through air.'],
['b','{}เครื่องอุ่นน้ำตั้งได้ไม่เกิน 40°C ผู้ป่วย 34°C จึงได้แค่ 6 kcal ต่อลิตร {}ต้องให้ 10.4 ลิตรถึงจะขึ้น 1°C และอีก 12.5 ลิตรสำหรับองศาถัดไป','{cal:lit}Fluid warmers may not go above 40°C, so 1 liter gives a patient at 34°C only 6 kcal. {cal:ten}It takes 10.4 liters to gain 1°C, and 12.5 liters for the next.'],
['b','{}ดังนั้นเหตุผลหลักที่อุ่นน้ำเกลือคือกันไม่ให้ผู้ป่วยเย็นลง น้ำ 22°C แค่ 5 ลิตร หรือเลือดเย็น 2 ลิตร ก็ทำให้ลดลง 1°C แล้ว','{cal:why}The main reason to warm fluids is to avoid cooling. Just 5 liters at 22°C, or 2 liters of cold blood, lowers the patient by 1°C.']]);
topic('warm',['wm1','wm2','ecm'],'Table 33.3, 33.4+',[
['b','{}ก่อนอื่นถอดผ้าเปียกและเช็ดให้แห้ง ไม่อย่างนั้นทุกวิธีจะด้อยลงมาก','{wm1:wet}First take off wet clothes and dry the patient, or every method loses most of its effect.'],
['b','{}Passive คือกันไม่ให้เสียความร้อน เช่น ห่มผ้า คลุมศีรษะ อุ่นห้อง {}Active external ให้ความร้อนผ่านผิวหนัง {}Active internal ให้ถึงแกนกลาง {}ชั้นไขมันกันความร้อนไม่ให้เข้า วิธีจากข้างในจึงดีกว่า','{wm1:pas}Passive warming stops heat loss: blankets, a head cover, a warm room. {wm1:ext}Active external warming works through the skin. {wm1:int}Active internal warming reaches the core. {wm1:fat}Fat keeps heat out as well as in, so warming from inside works better.'],
['n','{}ลมร้อนผ่านเครื่องช่วยหายใจให้แค่ 9 kcal ต่อชั่วโมง {}อุปกรณ์ภายนอกให้ราว 15 ถึง 26 {}และผ้าห่มลมร้อนจริง ๆ ได้ราว 10 แถมทำให้หยุดสั่น','{wm2:air}Heated ventilator air gives only 9 kcal an hour. {wm2:skin}External devices give about 15 to 26, {wm2:fir}and forced air in practice about 10, while it also stops shivering.'],
['b','{}ล้างช่องท้องหรือช่องอกด้วยน้ำอุ่นให้ 35 {}ต่อวงจร arteriovenous ให้ 92 ถึง 140 {}cardiopulmonary bypass ให้ 710','{wm2:lav}Warm lavage of a body cavity gives 35, {wm2:cav}an arteriovenous circuit 92 to 140, {wm2:cpb}and cardiopulmonary bypass 710.'],
['n','{}ECMO อุ่นเลือดและพยุงหัวใจกับปอดไปด้วย {}ผู้ป่วยตัวเย็นที่หัวใจหยุดเต้นรอด 71% เมื่อใช้ ECMO เทียบกับ 29% เมื่ออุ่นแบบเดิม {}วงจร arteriovenous อุ่นถึง 37°C ใน 39 นาที {}แทนที่จะเป็น 3.2 ชั่วโมง {}แต่ต้องมีความดันพอที่จะดันเลือด','{ecm:eca}ECMO warms the blood and supports heart and lungs. {ecm:sur}In cold patients with cardiac arrest, 71% survived with ECMO, against 29% with conventional rewarming. {ecm:avr}An arteriovenous circuit reaches 37°C in about 39 minutes {ecm:std}instead of 3.2 hours, {ecm:bpd}but it needs enough blood pressure to drive it.']]);
topic('coag',['coa','ptt'],1,[
['b','{}ผู้ป่วยศัลยกรรมเลือดไม่แข็งได้จากหลายเหตุพร้อมกัน ทั้งเย็น {}เป็นกรด {}ถูกเจือจาง {}และ factor ถูกใช้หมด','{coa:col}Many things stop a surgical patient from clotting at once: cold, {coa:aci}acid, {coa:dil}dilution {coa:use}and used-up factors.'],
['n','{}รวมถึง fibrinolysis กับ tPA ที่เพิ่ม {}platelet ทำงานไม่ดี {}และ endothelium ที่อักเสบ','{coa:lys}Fibrinolysis and tPA also increase, {coa:pla}platelets work poorly {coa:end}and the endothelium is inflamed.'],
['b','{}PT, PTT และ INR เป็นแค่ภาพนิ่งชั่วขณะ {}ทั้งที่การแข็งตัวเปลี่ยนไปเรื่อย ๆ จากน้อยไปเป็นมาก แล้วละลายลิ่ม','{ptt:one}PT, PTT and INR are one snapshot, {ptt:cha}while clotting keeps moving through too little, too much and fibrinolysis.'],
['n','{}ตรวจที่ pH และอุณหภูมิปกติ {}ไม่ได้ใช้ whole blood {}จึงไม่เห็นการทำงานร่วมกันของ factor กับ platelet','{ptt:nor}They are run at normal pH and temperature, {ptt:ser}not on whole blood, {ptt:pla}so they miss how factors and platelets work together.']]);
topic('teg',['teg','te2'],'Figure 33.7+',[
['b','{}TEG วัดความแข็งแรงของ clot ใน whole blood ต่อเนื่องตั้งแต่เริ่ม {}จนถึงสลาย','{teg:co}TEG follows the strength of a clot in whole blood from its start {teg:fi}until it dissolves.'],
['b','{}R คือเวลาก่อน fibrin เริ่มก่อตัว {}ถ้ายาวแปลว่า factor น้อย {}ถ้าสั้นแปลว่าแข็งตัวง่ายเกิน','{teg:r}R is the time until fibrin starts to form. {te2:r}Long means too few factors. {te2:sh}Short means clotting too easily.'],
['n','{}K คือเวลาจนถึงความแข็งที่กำหนด ขึ้นกับ fibrinogen {}มุม alpha บอกความเร็วของการสร้าง fibrin {}มุมแบนแปลว่าช้า','{teg:k}K is the time to a set firmness and depends on fibrinogen. {teg:a}The alpha angle shows how fast fibrin builds. {te2:a}A flat angle means slowly.'],
['b','{}MA คือความแข็งแรงสูงสุด มาจาก platelet, fibrin และ factor {}ถ้าแคบแปลว่า clot อ่อน','{teg:ma}MA is the greatest strength, from platelets, fibrin and factors together. {te2:m}Small means a weak clot.'],
['b','{}LY30 คือความแข็งแรงที่หายไปใน 30 นาที {}ถ้าสูงแปลว่าละลายเร็ว ช่วยตัดสินใจให้ antifibrinolytic ซึ่งลดการตายได้ถ้าให้ใน 3 ชั่วโมง','{teg:ly}LY30 is the strength lost at 30 minutes. {te2:l}A large value means fast lysis and may guide an antifibrinolytic, which lowers mortality when given within 3 hours of injury.']]);
topic('pccs',['pcc'],1,[
['b','{}PCC มี factor II, VII, IX และ X ในปริมาตรน้อย','{pcc:fac}PCC packs factors II, VII, IX and X into a small volume.'],
['b','{}เป็นตัวเลือกแรกในคนที่กิน warfarin {}เหมาะกับผู้สูงอายุที่สมองบาดเจ็บและมีโรคหัวใจ เพราะไม่ต้องรับน้ำมาก {}และแก้ได้เร็วกว่า FFP','{pcc:war}It is the treatment of choice for patients on warfarin. {pcc:bra}It suits older patients with brain injury and heart disease, who may not tolerate the volume of plasma, {pcc:fas}and it works faster than FFP.'],
['b','{}แต่ใน trauma ที่เสี่ยง massive transfusion การทดลองพบว่า PCC ไม่ลดการใช้เลือด และเกิดลิ่มเลือดอุดตันมากขึ้น','{pcc:tri}In trauma patients at risk of massive transfusion, a trial found no saving in blood products and more thromboembolic events.']]);
topic('txas',['txa','txb'],1,[
['b','{}TXA ขวางไม่ให้ plasminogen กลายเป็น plasmin จึงรักษา fibrin ไว้ แรงกว่า aminocaproic acid ราว 8 เท่า','{txa:how}TXA stops plasminogen from becoming plasmin, so the fibrin stays. It is about 8 times as strong as aminocaproic acid.'],
['b','{}CRASH-2 ในผู้ป่วย 20,211 คน TXA ลดการตายรวมจาก 16.0% เหลือ 14.5% {}และตายจากเลือดออกจาก 5.7% เหลือ 4.9%','{txa:dea}In CRASH-2, with 20,211 patients, TXA cut all deaths from 16.0% to 14.5% {txa:ble}and deaths from bleeding from 5.7% to 4.9%.'],
['b','{}ต้องให้ภายใน 3 ชั่วโมง ช้ากว่านั้นได้ผลน้อยและอาจเป็นโทษ {}ต้องรักษา 68 คนจึงช่วยได้ 1 คน','{txa:thr}Give it within 3 hours. Later it works less and may harm. {txa:nnt}About 68 patients must be treated to save 1.'],
['b','{}CRASH-3 ในผู้ป่วยสมองบาดเจ็บ ตายจาก head injury 12.5% เทียบกับ 14% {}ได้ผลในรายเล็กน้อยถึงปานกลาง {}แต่ไม่ชัดในรายรุนแรง {}ขนาดยาคือ 1 g แล้วตามด้วย 1 g ใน 8 ชั่วโมง','{txb:cr3}In CRASH-3, head injury deaths were 12.5% against 14%. {txb:mil}The benefit was in mild to moderate injury, {txb:sev}not clearly in severe injury. {txb:dos}The dose was 1 g, then 1 g over 8 hours.'],
['n','{}อีกการทดลองในรายปานกลางถึงรุนแรง ผลทางระบบประสาทไม่ดีขึ้น {}แต่ TXA ราคาถูก ใช้ง่าย และผลข้างเคียงน้อย','{txb:tbi}Another trial in moderate to severe injury found no better neurologic outcome. {txb:why}Still, TXA is cheap, easy to use and has few side effects.']]);
// ==== oxygen delivery, optimization, flow or pressure, septic shock (pages 235-239)
V('hil',BI('ถุงของ Hill','Hill’s bag'),'Running with a bag of breath',()=>L('M0 760H1000','#8fb58a',90)+L('M0 730H1000',WHI,4,'stroke-dasharray="30 20"')
+K('bag','A bag on the back collects the breath',230,430,P('M330 250C200 230 120 340 130 470C140 580 250 620 340 560Z','#55606e','#2d3640',6)+L('M180 360Q230 330 290 340M170 470Q230 500 300 480','#7b8896',5))
+L('M400 520L330 640L230 640',SKN,44)+L('M400 520L500 610L470 720',SKN,44)+P('M200 620h50v44h-70zM448 706h84v34h-84z','#3a3f4a')+L('M400 290L396 520','#f3f6f7',110)+L('M400 290L396 520','#c5d3d8',3)+L('M420 300L520 380L600 330',SKN,34)
+A(440,190,1.1,face({}))+K('mou','A tube runs from the mouth to the bag',470,226,L('M462 226Q520 250 470 280Q420 300 330 290','#6b7b84',18)+L('M462 226Q520 250 470 280Q420 300 330 290','#a9b7be',7,'stroke-dasharray="4 10"'))+K('tap','A tap held in the hand',606,330,O(604,328,26,'#d9a21b','#7a5a00',4)+L('M604 302V270M588 270H620','#7a5a00',7))
+K('hil','Four runners on an 88-m grass track',780,130,Tl(620,90,'Archibald Hill',{s:38,w:700})+Tl(620,134,'4 runners, 88-m track',{s:31}))+K('ter','He defined intake, requirement and debt',800,480,Tl(660,420,'He named',{s:32,w:700,c:TEAL})+Tl(660,466,'maximum O₂ intake',{s:30})+Tl(660,508,'O₂ requirement',{s:30})+Tl(660,550,'O₂ debt',{s:30})),810);
V('do2',BI('สมการ DO₂','Delivery equation'),'Oxygen delivery = flow × cargo',()=>
B(500,60,'DO₂ = CO × CaO₂',{s:48,c:RED})+L('M40 250H960','#c0665a',130)+L('M40 250H960','#f6d0ca',116)+run('M40 250H960',9,7,i=>rbc(0,i%2?-24:24,30))
+K('co','Cardiac output = heart rate × stroke volume',200,440,`<g>${A(150,450,.85,heart())}</g>`+Tl(240,420,'CO: the flow',{s:34,w:700,c:RED})+Tl(240,462,'heart rate ×|stroke volume',{s:30}))
+K('hb','Each gram of hemoglobin carries 1.34 mL',720,420,rbc(620,450,56)+[0,1,2,3].map(i=>O(620+72*Math.cos(i*1.57+.8),450+72*Math.sin(i*1.57+.8),16,'#5caadb',WHI,3)).join('')+Tl(730,420,'CaO₂: the cargo',{s:34,w:700,c:RED})+Tl(730,462,'1.34 × Hb × SaO₂',{s:30}))
+K('dis','Very little is dissolved in plasma',760,530,Tl(730,514,'+ 0.003 × PaO₂',{s:30,c:GRY})+Tl(730,552,'(dissolved: tiny)',{s:28,c:GRY}))
+K('hr','When volume falls, the rate rises to help',300,640,Tl(60,630,'Volume lost: stroke volume falls, so the heart rate rises',{s:31,w:700})),670);
V('vo2',BI('ใช้ไปเท่าไร','How much is used'),'The body uses 1 of every 4',()=>{const tr=(x,y,n)=>R(x,y,250,80,'#e8f2f6','#7f97a0',10,4)+[0,1,2,3].map(i=>O(x+40+i*57,y+40,22,i<n?'#5caadb':'#ffffff',i<n?'#2f7fb3':'#c4d6d8',3)).join('')+O(x+50,y+88,14,INK)+O(x+200,y+88,14,INK);
 return K('art','Arterial blood leaves nearly full',200,130,T(180,60,'artery',{s:34,w:700,c:RED})+tr(50,90,4))+ar('M320 130H400',INK,8)+K('cel','Cells take about 250 of 1000 mL a minute',500,140,P(blob(500,140,86,12,.12,5),'url(#qCe)','#c0806a',4)+O(500,130,22,'#5caadb','#2f7fb3',3)+T(500,280,'cells use 25%',{s:32,w:700}))+ar('M600 130H680',INK,8)+K('vei','Mixed venous blood is still 75% full',820,130,T(820,60,'vein',{s:34,w:700,c:BLU})+tr(696,90,3)+T(820,240,'75% saturated',{s:31,w:700}))
 +K('eq','Consumption: flow × what is missing',500,350,B(500,360,'VO₂ = CO × (CaO₂ – CvO₂)',{s:42,c:PUR}))
 +K('sam','Pulmonary artery: here all blood has mixed',330,560,A(230,590,1.3,heart())+L('M198 412V530Q196 640 236 640Q282 630 284 520Q284 480 304 472',YEL,9)+O(306,471,11,ORA,WHI,3)+T(230,770,'sampled in the|pulmonary artery',{s:28}))
 +K('sat','Oxygen left: IVC most, coronary sinus least',720,580,[['inferior vena cava',.86],['superior vena cava',.68],['coronary sinus',.36]].map(([t,f],i)=>Tl(480,480+i*96,t,{s:30})+R(480,494+i*96,440,34,'#e3ecec',null,8)+R(480,494+i*96,440*f,34,'#5caadb',null,8)).join('')+T(700,776,'oxygen still in the blood',{s:28,c:GRY}))},830);
V('cur',BI('เส้นโค้ง DO₂ VO₂','The DO₂–VO₂ curve'),'Delivery and consumption',()=>{const c=chart(120,90,820,480,0,1200,0,600);return R(120,90,c.X(400)-120,480,'#fbe3df',null,0)+c.axis([0,200,400,600,800,1000,1200],[0,200,400,600],'delivery DO₂ (mL/min)','consumption VO₂ (mL/min)')
 +K('deb','The oxygen debt being paid back',c.X(800),c.Y(320),P(`M${c.X(360)} ${c.Y(262)}L${c.X(440)} ${c.Y(340)}L${c.X(600)} ${c.Y(372)}L${c.X(1200)} ${c.Y(376)}V${c.Y(262)}Z`,'#cfe9e2')+T(c.X(800),c.Y(306),'oxygen debt',{s:32,w:700,c:GRE}))
 +K('dep','Left: too little arrives, use falls with it',c.X(200),c.Y(150),T(c.X(190),c.Y(470),'delivery|dependent',{s:30,w:700,c:RED}))
 +K('nor','Normal: 1000 delivered, about 250 used',c.X(1000),c.Y(255),c.line([[0,0],[350,245],[400,254],[1200,256]],BLU,8)+Tl(c.X(700),c.Y(196),'normal',{s:30,c:BLU,w:700}).replace('text-anchor="start"','text-anchor="end"')+O(c.X(1000),c.Y(256),14,BLU,WHI,4))
 +K('sep','Sepsis: a little lower and later',c.X(620),c.Y(238),c.line([[0,0],[400,238],[1200,238]],'#e06a4a',5)+Tl(c.X(1010),c.Y(196),'sepsis',{s:30,c:'#c9502f',w:700}))
 +K('hyp','Hyperdynamic stage: more used in recovery',c.X(700),c.Y(392),c.line([[0,0],[440,350],[600,382],[700,392],[1200,392]],GRE,8)+T(c.X(900),c.Y(414),'hyperdynamic',{s:30,c:GRE,w:700}))},680);
V('opt',BI('Optimization','Optimization'),'Shoemaker’s supranormal delivery',()=>
K('flu','Fast fluid boluses until output stops rising',180,200,bag(150,60,1,'url(#qWa)','LR')+ar('M230 160H320',WAT,10)+T(150,310,'fluid bolus|in about 20 min',{s:29}))+K('chk','Measure wedge and output after each one',430,190,dial(430,190,90,.7,TEAL)+T(430,260,'measure,|then repeat',{s:29}))+K('dob','Then dobutamine to push further',760,190,ar('M530 160H610',INK,9)+R(640,120,200,60,WHI,PUR,28,5)+T(740,162,'dobutamine',{s:31,w:700,c:PUR})+T(740,260,'push the output|even higher',{s:29}))
+L('M60 400H940',LIN,3)+K('tri','Randomized trials found no better outcome',250,520,A(190,578,.2,man())+A(250,578,.2,man())+A(310,578,.2,man())+T(250,620,'trials: no benefit',{s:32,w:700,c:RED}))
+K('res','Those who could respond did well anyway',590,520,ok(470,470,1)+Tl(504,481,'responders did well',{s:30})+no(470,530,1)+Tl(504,541,'others did poorly',{s:30})+T(590,620,'a sign, not a treatment',{s:29,w:700}))
+K('com','Too much fluid: organ failure, tight abdomen',850,500,P(blob(870,490,70,10,.05,2,1.1),SKN,'#b98a68',5)+ar('M870 490L920 440',WAT,8)+ar('M870 490L816 446',WAT,8)+ar('M870 490V556',WAT,8)+T(872,620,'tight abdomen',{s:28}))+K('pac','The pulmonary artery catheter faded away',500,720,T(500,710,'the pulmonary artery catheter is now rare outside cardiac surgery',{s:30,c:GRY})),750);
V('hea',BI('หัวใจทำงานหนัก','The hard-working heart'),'Who used the extra oxygen?',()=>K('nor','Normal output is about 5 L a minute',240,240,`<g>${A(240,240,1.1,heart())}</g>`+T(240,400,'5 L/min',{s:42,w:700})+T(240,440,'normal',{s:30}))+ar('M400 230H540',INK,10)+K('pus','Pushed to 15 L a minute or more',740,260,`<g>${A(740,270,1.5,heart())}</g>`+T(740,420,'15 L/min',{s:42,w:700,c:RED})+T(740,460,'pushed',{s:30}))+K('use','The heart itself may eat the extra oxygen',740,240,[0,1,2,3,4].map(i=>O(560+i*22,110+i*20,13,'#5caadb','#2f7fb3',3)).join('')+T(500,540,'the harder it works, the more oxygen it burns',{s:32,w:700})),580);
V('rev',BI('ยังเหลือเท่าไร','The reserve'),'Hard to reach the anaerobic line',()=>{const c=(x,t,q,co)=>T(x,520,t,{s:28})+R(x-70,60,140,400,'#eef4f5','#7f97a0',8,4)+R(x-67,460-394*q,134,394*q-3,co,null,4)+T(x,440-394*q>100?450-394*q:100,Math.round(q*100)+'%',{s:36,w:700});
 return K('nor','Full delivery; cells need only 25%',160,200,c(160,'normal','1'*1,'#e6877f'))+K('ble','Pressure 40 mm Hg: output halves',400,380,c(400,'severe bleeding,|BP 40: flow halved',.5,'#e6877f'))+K('dil','Clear fluid: Hb halves, output recovers',640,380,c(640,'after clear fluid:|Hb halved',.5,'#e6877f'))+K('thr','The anaerobic line: below 25%',880,370,c(880,'needed to become|anaerobic',.25,'#b0152a'))+L('M60 361H960',ORA,5,'stroke-dasharray="14 10"')+K('ath','In exercise the debt is repaid quickly, not in days',500,640,T(500,640,'after exercise the debt is repaid in a short time, not days',{s:31,w:700}))},680);
V('hbt',BI('เติม Hb','Adding Hb'),'Hb from 8 to 10 adds 25%',()=>K('two','2 units raise Hb from 8 to 10',240,240,T(120,150,'8',{s:72,w:700})+ar('M170 126H300',RED,10)+T(360,150,'10',{s:72,w:700,c:RED})+T(240,210,'g/dL',{s:28,c:GRY})+bbag(190,250,.8)+bbag(300,250,.8)+T(245,460,'2 units',{s:31}))+K('gai','Delivery rises by 25%',720,200,T(720,80,'delivery +25%',{s:38,w:700,c:RED})+R(560,110,240,50,'#e6877f',null,8)+R(804,110,60,50,RED,null,8))+K('vis','Thicker blood slows flow by only a few percent',720,290,Tl(560,240,'thicker blood slows flow',{s:30})+Tl(560,278,'by only a few percent',{s:30,w:700}))+K('ath','Athletes with high Hb perform better',720,390,A(600,470,.2,man())+Tl(660,380,'athletes do better|with extra Hb',{s:30}))+K('but','Injured capillaries stay narrow and often plug',500,600,L('M120 580H880','#c0665a',64)+L('M120 580H880','#f6d0ca',50)+neu(420,580,24,{on:1})+rbc(460,574,18)+rbc(380,586,18)+rbc(500,588,18)+T(500,664,'injured: capillaries not widened, often plugged',{s:30})),690);
V('flw',BI('ความดันหรือการไหล','Pressure or flow'),'Does pressure or flow matter more?',()=>{const h=(x,cl,t,s,c,p)=>T(x,60,t,{s:36,w:700,c})+dial(x-110,190,74,p,RED,'pressure')+dial(x+110,190,74,1-p*.75,BLU,'flow')+L(`M${x-200} 330H${x+200}`,'#8e1f1f',cl+14)+L(`M${x-200} 330H${x+200}`,'#f3b7b1',cl);
 return K('pre','High-dose pressor: pressure up, flow down',250,330,h(250,18,'High-dose pressor','',RED,.85)+T(250,420,'lactate may rise',{s:30,c:RED,w:700}))+K('wid','Low resistance lets output rise easily',750,330,h(750,76,'Low resistance','',BLU,.35)+T(750,420,'output rises easily',{s:30,c:BLU,w:700}))+K('org','Brain and kidneys: thought to need pressure',500,560,A(400,560,.9,brain())+A(600,550,.8,kidney())+T(500,680,'traditionally thought to need pressure',{s:31,w:700}))},720);
V('riv',BI('EGDT','Early goal-directed'),'Early therapy for septic shock',()=>
K('one','2001: 6-hour protocol, deaths 46.5 to 30.5%',250,230,T(250,60,'2001, one center',{s:34,w:700})+[['usual','46.5%',46.5,GRY],['6-h protocol','30.5%',30.5,GRE]].map(([t,v,w,c],i)=>Tr(200,130+i*62,t,{s:29})+R(214,98+i*62,w*4.2,44,c,null,8)+Tl(224+w*4.2,131+i*62,v,{s:32,w:700})).join('')+T(250,270,'deaths',{s:28,c:GRY}))
+K('how','Central line targets: pressure and saturation',760,170,T(760,60,'aim at targets',{s:34,w:700})+[['CVP',670],['ScvO₂',850]].map(([t,x])=>dial(x,170,56,.6,TEAL,t)).join('')+T(760,270,'fluids, pressors, blood,|dobutamine',{s:28}))
+L('M60 340H940',LIN,3)+K('lat','Later trial: protocol gave no better outcome',300,460,T(500,400,'Later randomized trial',{s:34,w:700})+R(140,430,330,64,WHI,GRY,12,4)+T(305,472,'protocol',{s:32})+T(500,474,'=',{s:52,w:700})+R(530,430,330,64,WHI,GRY,12,4)+T(695,472,'usual care',{s:32}))+K('why','Usual care may have caught up already',500,560,T(500,556,'usual care may have adopted the ideas already',{s:32,w:700,c:GRE}))+K('cvc','Not every patient needs a central line',500,610,T(500,606,'no gain from a central line in everyone',{s:31})),640);
V('sir',BI('SIRS','SIRS'),'Two of four, plus a source of infection',()=>[['tem',260,150,'>38°C or <36°C',therm(120,160,90,.8,RED,.9),'Temperature above 38 or below 36°C'],['hr',740,150,'>90 beats/min',A(600,150,.6,heart()),'Heart rate above 90'],['rr',260,370,'>20/min or|PaCO₂ <32 mm Hg',A(110,370,.62,lungs()),'Breaths above 20 or PaCO₂ below 32'],['wbc',740,370,'>12,000 or <4000/mm³|or >10% immature',neu(572,370,44),'White cells high, low or immature']].map(([k,x,y,t,s,cap])=>K(k,cap,x+60,y+30,R(x-220,y-110,460,200,WHI,'#9fb3ba',16,4)+s+T(x+74,y-(t.includes('|')?4:-8),t,{s:28,w:700}))).join('')
+K('pro','Inflammation without infection looks the same',500,560,tag(500,560,'Any inflammation can look like this',ORA,{s:33})),620);
V('sof',BI('SOFA','SOFA'),'SOFA: 0 to 4 points for each organ',()=>{const Q=[['lun','Lungs','PaO₂/FiO₂',['≥400','<400','<300','<200*','<100*'],'Lungs: PaO₂ over FiO₂'],['pla','Platelets','×10³/µL',['≥150','<150','<100','<50','<20'],'Platelets'],['liv','Liver','bilirubin, mg/dL',['<1.2','1.2–1.9','2.0–5.9','6.0–11.9','>12.0'],'Liver: bilirubin'],['cv','Circulation','MAP or drug',['MAP ≥70','MAP <70','dopa <5,|dobut.','dopa 5.1–15|epi/NE ≤0.1','dopa >15|epi/NE >0.1'],'Circulation: pressure, then pressor dose'],['cns','Brain','GCS',['15','13–14','10–12','6–9','<6'],'Brain: Glasgow Coma Scale'],['kid','Kidney','creatinine, mg/dL|or urine, mL/day',['<1.2','1.2–1.9','2.0–3.4','3.5–4.9|<500','>5.0|<200'],'Kidney: creatinine or urine']],C=['#d5ebdc','#eef0c0','#fbe2a6','#f6bd8f','#eb8f86'];
 return [0,1,2,3,4].map(i=>T(330+i*146,46,i,{s:36,w:700})).join('')+Tl(16,46,'points',{s:28,c:GRY})+Q.map(([k,n,u,v,cap],r)=>K(k,cap,560,110+r*118,Tl(16,104+r*118,n,{s:31,w:700})+Tl(16,136+r*118,u,{s:24,c:GRY})+v.map((t,i)=>R(262+i*146,66+r*118,138,100,C[i],null,10)+T(331+i*146,(t.includes('|')?110:126)+r*118,t,{s:t.length>12?23.5:27,w:700})).join(''))).join('')
 +K('two','Sepsis: a rise of 2 points or more',400,820,T(500,818,'Sepsis = infection plus a rise of 2 points',{s:35,w:700,c:RED})+Tl(16,862,'* with respiratory support. Drug doses as in the book.',{s:24,c:GRY}))},880);
V('qso',BI('qSOFA','qSOFA'),'Three questions at the bedside',()=>[['rr',180,'breaths ≥22|per minute',A(180,190,1,lungs()),'Breathing 22 or faster'],['ams',500,'altered|mental status',A(500,190,1.1,brain()),'Altered mental status'],['sbp',820,'systolic ≤100|mm Hg',dial(820,220,96,.25,RED),'Systolic 100 or lower']].map(([k,x,t,s,cap])=>K(k,cap,x+40,200,R(x-150,50,300,340,WHI,TEAL,18,4)+s+T(x,320,t,{s:32,w:700}))).join('')+K('two','Two of three: look for infection',500,460,tag(500,450,'2 of 3: look for infection',ORA,{s:36}))+K('new','2021: do not screen with qSOFA alone',500,560,no(120,550,1.2)+Tl(160,562,'2021: do not use qSOFA as the only screening tool',{s:33,w:700}))+K('alt','SIRS, NEWS or MEWS are preferred for screening',500,640,ok(120,630,1.2)+Tl(160,642,'SIRS, NEWS or MEWS screen better',{s:33})),690);
topic('hill',['hil'],'Figure 33.8',[
['b','{}ความรู้เรื่องการส่งและใช้ออกซิเจนเริ่มจาก Hill นักวิ่งที่วัดออกซิเจนของนักวิ่ง 4 คนในสนามหญ้ารอบละ 88 เมตร','{hil:hil}Much of what we know of oxygen delivery and use began with Archibald Hill, a runner who measured 4 runners on an 88-meter grass track.'],
['n','{}นักวิ่งสะพายถุงเก็บลมหายใจ {}ต่อท่อจากปาก {}และเปิดปิดวาล์วด้วยมือ','{hil:bag}The runner carried a bag for the breath, {hil:mou}with a tube from the mouth {hil:tap}and a tap held in the hand.'],
['b','{}เขานิยามคำว่า maximum O₂ intake, O₂ requirement และ O₂ debt งานร่วมกับ Meyerhof เรื่อง aerobic กับ anaerobic metabolism ได้รางวัล Nobel ปี 1922','{hil:ter}He defined maximum O₂ intake, O₂ requirement and O₂ debt. With Meyerhof, who told aerobic from anaerobic metabolism, he won the Nobel Prize in 1922.']]);
topic('do2t',['do2'],1,[
['b','{}การส่งออกซิเจนหรือ DO₂ คือ cardiac output {}คูณปริมาณออกซิเจนในเลือด','{do2:co}Oxygen delivery, DO₂, is cardiac output {do2:hb}times the oxygen each volume of blood carries.'],
['b','{}Hemoglobin 1 กรัมพาออกซิเจนได้ 1.34 mL ขึ้นกับ saturation {}ส่วนที่ละลายใน plasma น้อยมาก คือ 0.003 คูณ PaO₂','{do2:hb}Each gram of hemoglobin carries 1.34 mL of oxygen, according to its saturation. {do2:dis}Very little dissolves in plasma: 0.003 times PaO₂.'],
['n','{}Cardiac output คือชีพจรคูณ stroke volume {}พอเสียเลือด stroke volume ลด ร่างกายจึงเร่งชีพจรชดเชย','{do2:co}Cardiac output is heart rate times stroke volume. {do2:hr}When blood is lost, stroke volume falls and the heart rate rises to make up for it.']]);
topic('vo2t',['vo2'],1,[
['b','{}การใช้ออกซิเจนหรือ VO₂ คือ cardiac output คูณส่วนต่างระหว่างเลือดแดงกับเลือดดำ','{vo2:eq}Oxygen consumption, VO₂, is cardiac output times the difference between arterial and venous content.'],
['b','{}ปกติส่งไปราว 1000 mL ต่อนาที แต่เซลล์ใช้แค่ 25% {}เลือดดำรวมจึงยังอิ่มตัว 75% ร่างกายมีสำรองมาก','{vo2:cel}Normally about 1000 mL a minute is delivered and cells use only 25%. {vo2:vei}Mixed venous blood is still 75% saturated, so the reserve is ample.'],
['n','{}ต้องเก็บจาก pulmonary artery เพราะเลือดดำจากทั้งตัวผสมกันที่นั่น {}ส่วน IVC มีออกซิเจนมากกว่า SVC และ SVC มากกว่า coronary sinus','{vo2:sam}The sample comes from the pulmonary artery, where blood from the whole body has mixed. {vo2:sat}The inferior vena cava holds more oxygen than the superior, and that more than the coronary sinus.']]);
topic('curve',['cur'],'Figure 33.9',[
['b','{}ปกติส่ง 1000 ใช้ราว 250 mL ต่อนาที เส้นจึงแบน ส่งเพิ่มก็ไม่ใช้เพิ่ม','{cur:nor}Normally 1000 mL a minute is delivered and about 250 used. The line is flat: sending more does not raise use.'],
['b','{}ถ้าส่งน้อยมาก การใช้จะลดตาม เชื่อว่าเกิดใน shock','{cur:dep}When delivery is very low, use falls with it. This is believed to happen in shock.'],
['n','{}ช่วงฟื้นตัวเป็น hyperdynamic ใช้มากกว่าปกติ {}เพื่อชดใช้ oxygen debt','{cur:hyp}During recovery comes a hyperdynamic stage with higher use, {cur:deb}thought to pay back the oxygen debt.'],
['n','{}ใน sepsis เส้นต่ำกว่าปกติเล็กน้อย','{cur:sep}In sepsis the line runs slightly below normal.']]);
topic('starl',['sta'],'Figure 33.10',[
['b','{}ยิ่งเลือดเติม ventricle ใยกล้ามเนื้อยิ่งยืดและบีบแรงขึ้น cardiac output จึงเพิ่ม','{sta:up}As the ventricle fills, its fibers stretch and contract harder, so cardiac output rises.'],
['b','{}จนถึงจุดหนึ่ง เติมต่อก็ไม่เพิ่ม {}มีแต่จะทำให้ปอดบวมน้ำ','{sta:fla}Past a certain point more filling adds nothing {sta:ede}except pulmonary edema.'],
['n','{}ประเมิน filling จาก wedge pressure ของ pulmonary artery catheter {}หรือดูจาก echo แต่ขนาดหัวใจเปลี่ยนตามโรค จึงต้องตีความเอง','{sta:wed}Filling can be inferred from the wedge pressure of a pulmonary artery catheter {sta:ech}or seen by echocardiography. Disease changes heart size, so reading it is subjective.']]);
topic('optim',['opt','hea'],1,[
['b','{}ปลายทศวรรษ 1980 Shoemaker เสนอให้เพิ่มการส่งออกซิเจนจนการใช้ไม่เพิ่มอีก โดยให้ LR เร็ว ๆ {}แล้ววัด wedge pressure กับ cardiac output ทุกครั้ง {}จากนั้นเสริม dobutamine','{opt:flu}In the late 1980s Shoemaker urged raising oxygen delivery until use stopped climbing. Give rapid boluses of LR, {opt:chk}measure wedge pressure and output each time, {opt:dob}then add dobutamine.'],
['b','{}แต่การทดลองแบบสุ่มภายหลังไม่พบว่าผลดีขึ้น {}คนที่ตอบสนองได้ผลดีอยู่แล้ว มันจึงเป็นตัวบอกพยากรณ์ ไม่ใช่การรักษา','{opt:tri}Later randomized trials found no better outcome. {opt:res}Patients who could respond did well anyway, so it was a sign of prognosis, not a treatment.'],
['b','{}น้ำที่มากเกินทำให้อวัยวะล้มเหลว abdominal compartment syndrome และตายมากขึ้น','{opt:com}Too much crystalloid brought organ failure, abdominal compartment syndrome and more deaths.'],
['n','{}หัวใจปกติบีบราว 5 ลิตรต่อนาที {}แต่ถูกเร่งไปถึง 15 ลิตรขึ้นไป {}ออกซิเจนที่เพิ่มมาอาจถูกหัวใจใช้เอง','{hea:nor}Normal output is about 5 liters a minute, {hea:pus}yet patients were driven to 15 or more. {hea:use}The heart itself may have used the extra oxygen.'],
['n','{}Pulmonary artery catheter จึงแทบหายไปจาก surgical ICU ยกเว้นผู้ป่วยผ่าตัดหัวใจ','{opt:pac}The pulmonary artery catheter has almost vanished from the surgical ICU, except after cardiac surgery.']]);
topic('debt',['rev','hbt'],1,[
['b','{}ปกติเซลล์ใช้แค่ 25% ของที่ส่งไป {}ตอนเลือดออกจนความดันเหลือ 40 mm Hg cardiac output ลดลงแค่ครึ่งเดียว','{rev:nor}Cells normally use only 25% of what is delivered. {rev:ble}In acute hemorrhage with a pressure of 40 mm Hg, cardiac output falls by only half.'],
['b','{}พอให้น้ำใส Hb ลดครึ่ง แต่ output กลับมา การส่งก็ยังเหลือครึ่ง {}ต้องลดเหลือ 25% จึงจะเข้าสู่ anaerobic ในทางทฤษฎี','{rev:dil}With clear fluid, hemoglobin may halve but output recovers, so delivery is again only halved. {rev:thr}In theory it must fall to 25% before cells turn anaerobic.'],
['n','{}ในการออกกำลังกาย oxygen debt ถูกชดใช้เร็ว ไม่ใช่เป็นวัน แนวคิดนี้ใน shock จึงยังน่าสงสัย','{rev:ath}After exercise, oxygen debt is repaid in a short time, not days. The idea of long debt in shock is in question.'],
['b','{}ถ้าต้องการเพิ่มการส่ง การเพิ่ม Hb เป็นวิธีที่คุ้มที่สุด ให้เลือด 2 units Hb จาก 8 เป็น 10 g/dL {}การส่งเพิ่ม 25%','{hbt:two}If more delivery is the goal, hemoglobin is the efficient way. Two units take it from 8 to 10 g/dL {hbt:gai}and delivery up 25%.'],
['n','{}เลือดข้นขึ้นทำให้ไหลช้าลงแค่ไม่กี่เปอร์เซ็นต์ {}และนักกีฬาที่ Hb สูงก็ทำผลงานดีกว่า {}แต่ capillary ของผู้บาดเจ็บไม่ได้ขยายตัว และมักอุดตัน จึงเทียบกันตรง ๆ ไม่ได้','{hbt:vis}Thicker blood slows flow by only a few percent, {hbt:ath}and athletes with high hemoglobin perform better. {hbt:but}But in the injured, capillaries are not dilated and are often plugged, so the comparison is limited.']]);
topic('flow',['flw'],1,[
['b','{}หน้าที่ของระบบไหลเวียนคือส่งของให้เซลล์ คำถามคือความดันหรือการไหลสำคัญกว่า {}Pressor ขนาดสูงทำให้ความดันสวย แต่อาจทำให้การไหลใน capillary แย่ลงและ lactate ขึ้น','{flw:org}Vessels exist to supply cells, so is pressure or flow more important? {flw:pre}A high dose of pressor gives a good pressure but may worsen capillary flow, and lactate rises.'],
['n','{}ความต้านทานที่ต่ำใน sepsis อาจเป็นการปรับตัว เพื่อให้หัวใจเพิ่ม output ได้ง่าย','{flw:wid}The low resistance of sepsis may be an adaptation that lets the heart raise its output easily.'],
['n','{}บางอวัยวะ เช่น สมองและไต เชื่อกันว่าต้องพึ่งความดัน แต่การทดลองยุคแรกแยกความดันออกจากการไหลได้ยาก','{flw:org}The brain and kidneys are traditionally thought to depend on pressure, but early experiments could hardly separate pressure from flow.']]);
topic('egdt',['riv'],1,[
['b','{}ปี 2001 Rivers พบว่าการรักษา severe sepsis และ septic shock ตาม protocol ใน 6 ชั่วโมงแรก ลดการตายจาก 46.5% เหลือ 30.5%','{riv:one}In 2001 Rivers reported that a 6-hour protocol for severe sepsis and septic shock lowered mortality from 46.5% to 30.5%.'],
['n','{}ใช้ central line ดู central venous pressure และ venous saturation แล้วปรับน้ำ pressor เลือด และ dobutamine ให้ถึงเป้า','{riv:how}A central line guided fluids, vasopressors, red cells and dobutamine toward set targets for venous pressure and saturation.'],
['b','{}การศึกษาแบบสุ่มภายหลังพบว่า protocol ไม่ได้ดีกว่า {}อาจเพราะการดูแลปกติรับหลักการเหล่านี้มาใช้แล้ว','{riv:lat}A later randomized study found that protocol-based care did not improve outcome, {riv:why}perhaps because usual care had already taken up its principles.'],
['n','{}การใส่ central line ให้ทุกคนก็ไม่ได้ประโยชน์ชัดเจน','{riv:cvc}Placing a central line in every patient brought no significant benefit.']]);
topic('sirs',['sir','qso'],'Table 33.5, 33.7',[
['b','{}นิยามเดิมของ sepsis คือมีแหล่งติดเชื้อร่วมกับ SIRS 2 ใน 4 ข้อ อุณหภูมิเกิน 38 หรือต่ำกว่า 36°C {}ชีพจรเกิน 90','{sir:tem}Sepsis used to mean a source of infection plus 2 of 4 SIRS criteria: temperature above 38 or below 36°C, {sir:hr}heart rate above 90,'],
['b','{}หายใจเกิน 20 หรือ PaCO₂ ต่ำกว่า 32 mm Hg {}และ white cell เกิน 12,000 หรือต่ำกว่า 4000 หรือมีตัวอ่อนเกิน 10%','{sir:rr}breathing above 20 or PaCO₂ below 32 mm Hg, {sir:wbc}and white cells above 12,000, below 4000 or more than 10% immature.'],
['n','{}ปัญหาคือการอักเสบที่ไม่ใช่ติดเชื้อก็ให้ภาพเดียวกันได้','{sir:pro}The trouble is that inflammation without infection can look just the same.'],
['b','{}qSOFA ใช้ข้างเตียงได้ หายใจตั้งแต่ 22 {}สติเปลี่ยน {}systolic ไม่เกิน 100 {}ถ้าได้ 2 ข้อและเสี่ยง ให้หาแหล่งติดเชื้อ','{qso:rr}The quick SOFA can be done at the bedside: breathing 22 or more, {qso:ams}altered mental status, {qso:sbp}systolic 100 or less. {qso:two}With 2 of these in a patient at risk, look for infection.'],
['b','{}แต่แนวทางปี 2021 ไม่ให้ใช้ qSOFA เป็นเครื่องมือคัดกรองเดี่ยว {}เมื่อเทียบกับ SIRS, NEWS หรือ MEWS','{qso:new}The 2021 guideline advises against qSOFA as a single screening tool {qso:alt}compared with SIRS, NEWS or MEWS.'],
['n','{}NEWS กับ MEWS ให้คะแนนจากสิ่งที่วัดข้างเตียง คือการหายใจ, systolic, ชีพจร, ระดับสติ และอุณหภูมิ NEWS ดู oxygen saturation ด้วย','{qso:alt}NEWS and MEWS score what is measured at the bedside: breathing, systolic pressure, pulse, level of consciousness and temperature. NEWS adds oxygen saturation.']]);
topic('sofa',['sof'],'Table 33.6',[
['b','{}ตั้งแต่ปี 2016 sepsis คือการติดเชื้อที่ทำให้ SOFA เพิ่มจากเดิม 2 คะแนน','{sof:two}Since the 2016 guideline, sepsis is infection with a rise of 2 points in the SOFA score from baseline.'],
['n','{}ให้คะแนน 0 ถึง 4 กับ 6 ระบบ ปอดดู PaO₂ ต่อ FiO₂ {}platelet {}bilirubin','{sof:lun}Six systems score 0 to 4. Lungs by PaO₂ over FiO₂, {sof:pla}platelets, {sof:liv}bilirubin,'],
['n','{}การไหลเวียนดู MAP แล้วต่อด้วยขนาดยา pressor {}สมองดู GCS {}ไตดู creatinine หรือปัสสาวะ','{sof:cv}circulation by mean pressure and then pressor dose, {sof:cns}brain by the Glasgow Coma Scale, {sof:kid}and kidney by creatinine or urine.'],
['n','{}ข้อเสียคือคำนวณข้างเตียงยาก เพราะต้องรอผลแล็บ','{sof:two}Its weakness is that it needs laboratory results and is awkward to work out at the bedside.']]);
// ==== problems with resuscitation, trauma immunology (pages 239-242)
V('shi',BI('สุนัขของ Shires','Shires’s dogs'),'One experiment that changed practice',()=>
K('ble','Bled to 50 mm Hg for 90 minutes',250,120,A(130,130,1,dog())+Tl(270,80,'30 dogs bled to 50 mm Hg',{s:33,w:700})+Tl(270,122,'for 90 minutes',{s:31}))
+[['lr',170,'LR, then blood','url(#qWa)',GRE,'LR then blood: best survival'],['pl',500,'plasma, then blood','url(#qPm)',GRY,'Plasma then blood'],['bl',830,'blood alone','url(#qBl)',GRY,'Shed blood alone']].map(([k,x,t,c,q,cap],i)=>K(k,cap,x+50,280,R(x-150,200,300,300,WHI,q,16,i?3:7)+(i<2?bag(x-50,220,.8,c,'')+bbag(x+60,220,.8):bbag(x,220,.8))+T(x,428,t,{s:29,w:700})+T(x,470,'10 dogs',{s:27,c:GRY})+(i?'':ok(x+134,212,1.3)))).join('')
+K('con','His point: salt water while blood is on its way',500,600,T(500,560,'What he said: use LR while whole blood is being fetched',{s:32,w:700,c:GRE})+T(500,610,'What people heard: use LR',{s:32,w:700,c:RED})),640);
V('dan',BI('Da Nang lung','Da Nang lung'),'More fluid, a new lung disease',()=>
K('kor','Korea: limited salt water, and blood',190,160,T(190,50,'Korea',{s:36,w:700})+bbag(130,80,.9)+bbag(230,80,.9)+T(190,320,'blood, little salt water',{s:29}))+ar('M350 170H430',INK,9)
+K('vie','Vietnam: more fluid than the blood lost',560,160,T(570,50,'Vietnam',{s:36,w:700})+[0,1,2,3].map(i=>bag(470+i*68,90,.6,'url(#qWa)','')).join('')+T(570,320,'aggressive crystalloid',{s:29}))
+K('ard','A new illness: shock lung, later called ARDS',860,170,A(860,170,1.15,lungs({f:'#a8bccb'}))+T(860,320,'Da Nang lung,|now ARDS',{s:29,w:700,c:RED}))
+K('exp','The usual story: they lived long enough to get it',300,470,qm(100,440,1.2)+Tl(140,452,'“They lived long enough to get it”',{s:33}))+K('evi','No evidence supported that story',300,530,no(100,510,1.2)+Tl(140,522,'the death rates did not agree',{s:33,w:700})),560);
V('war',BI('อัตราตายในสงคราม','Deaths in six wars'),'Did aggressive fluid save lives?',()=>{const D=[['Civil War',16,13],['Russo-|Japanese',20,9],['WW I',19.6,8.1],['WW II',19.8,3],['Korea',19.5,2.4],['Vietnam',20.2,3.5]],c=chart(110,90,840,470,0,6,0,22);return c.axis([],[0,10,20],'','% of wounded')+D.map(([n,a,b],i)=>T(c.X(i+.5),598,n,{s:26,w:700})).join('')
 +K('kia','Killed in action: unchanged for a century',c.X(3.3),c.Y(19.8),D.map(([n,a],i)=>R(c.X(i+.12),c.Y(a),50,c.Y(0)-c.Y(a),'#6b7b84',null,5)+T(c.X(i+.12)+25,c.Y(a)-10,a.toFixed(1),{s:24,w:700})).join('')+R(130,664,30,30,'#6b7b84',null,5)+Tl(172,690,'killed in action (before care)',{s:28}))
 +K('dow','Died of wounds: fell with antibiotics',c.X(3.62),c.Y(3),D.map(([n,a,b],i)=>R(c.X(i+.12)+54,c.Y(b),50,c.Y(0)-c.Y(b),RED,null,5)+T(c.X(i+.12)+79,c.Y(b)-10,b.toFixed(1),{s:24,w:700,c:RED})).join('')+R(590,664,30,30,RED,null,5)+Tl(632,690,'died of wounds (after)',{s:28}))
 +K('vn','Vietnam: a little higher despite helicopters',c.X(5.62),c.Y(3.5),L(`M${c.X(5.05)} 100V560`,ORA,4,'stroke-dasharray="10 10"')+T(c.X(5.5),66,'helicopters',{s:27,c:ORA,w:700}))},710);
V('agg',BI('ยุค pound น้ำ','The flood years'),'The years of pouring it in',()=>
K('hea','1970s: ambulances grew out of hearses',190,170,P('M60 200V120Q60 100 80 100H230L280 140L330 150V200Z',WHI,'#6b7b84',5)+O(120,204,28,'#3a3f4a',WHI,5)+O(270,204,28,'#3a3f4a',WHI,5)+L('M140 125V165M120 145H160',RED,10)+T(190,280,'field care grows',{s:29}))
+K('atl','1978: two large IVs and 2 L of LR for all',520,170,bag(440,60,.8,'url(#qWa)','1 L')+bag(560,60,.8,'url(#qWa)','1 L')+T(500,280,'ATLS 1978: 2 L of LR',{s:30,w:700}))
+K('pou','1980s: bigger lines, machines, massive volume',830,170,R(740,70,190,150,'#5f7f8a','#2e4750',16,5)+dial(835,170,56,.92,RED)+T(835,280,'rapid infusers',{s:29}))
+L('M60 330H940',LIN,3)+K('goa','The goal was maximum oxygen delivery',500,380,T(500,384,'“No ARDS? Then you did not give enough.”',{s:34,w:700,c:ORA}))
+K('stu','Eight studies: prehospital fluid did not help',500,560,T(500,450,'Eight papers on prehospital fluid, 1983–2002',{s:32,w:700})+['’83','’90','’94','’00','’01','’02','’02','’02'].map((y,i)=>R(74+i*108,480,96,110,WHI,'#7f97a0',10,3)+T(122+i*108,522,y,{s:28,w:700})+no(122+i*108,560,.8)).join('')+T(500,640,'trials and reviews: fluid in the field did not improve outcome',{s:30})),670);
V('mat',BI('การทดลอง Houston','The Houston trial'),'Fluid now, or fluid after control?',()=>
K('who','Penetrating torso injury, pressure below 90',500,80,T(500,56,'Penetrating torso injury, systolic below 90',{s:34,w:700})+T(500,100,'every other day, the other plan',{s:29,c:GRY}))+L('M500 130V520',LIN,3)
+K('imm','Fluid at once, in the field',250,280,T(250,170,'fluid in the field',{s:34,w:700,c:BLU})+A(250,360,.62,lie())+bag(120,196,.55,'url(#qWa)','')+bdrop(270,420,1.1)+bdrop(300,440,1.3)+bdrop(330,420,1.1)+T(250,510,'more deaths',{s:34,w:700,c:RED}))
+K('del','No fluid until the bleeding was controlled',750,280,T(750,170,'fluid only after control',{s:34,w:700,c:GRE})+A(750,360,.62,lie())+no(620,240,1.2)+bdrop(780,424,.8)+T(750,510,'more survivors',{s:34,w:700,c:GRE}))
+K('per','Permissive hypotension: accept low pressure',500,600,tag(500,590,'Permissive hypotension until surgery controls it',TEAL,{s:33})),650);
V('pop',BI('ลิ่มเลือดหลุด','Popping the clot'),'Raise the pressure and the clot blows off',()=>{const ves=(s,cl)=>S(s,cl);return L('M20 230H980','#8e1f1f',150)+L('M20 230H980','#ee8c80',130)+P('M430 150Q500 176 570 150V120H430Z','#f3f8f7')+L('M432 158Q500 150 568 158','#ee8c80',4)+run('M20 230H980',8,5,i=>rbc(0,i%2?-26:26,20))
 +S('low all can mod',P(blob(500,140,52,12,.25,4,1.4),'#7d1020','#4f0a14',4))+S('pop dut',P(blob(600,60,40,12,.3,4,1.3),'#7d1020','#4f0a14',4)+ar('M500 200V60',RED,16)+bdrop(450,70,1.4)+bdrop(420,40,1)+bdrop(660,110,1.2))
 +K('can','Cannon said it in 1918',300,60,Tl(40,50,'Cannon, 1918: no fluid|until surgical control',{s:28}))+K('low','A clot holds while the pressure is low',540,130,'')
 +K('pop','Pigs bled again at 94 over 45, mean 64',760,420,dial(200,440,110,.5,RED)+T(200,506,'rebleeding in pigs',{s:30,w:700})+Tl(380,400,'systolic 94 ± 3',{s:34,w:700})+Tl(380,446,'diastolic 45 ± 2',{s:34,w:700})+Tl(380,492,'mean 64 ± 2 mm Hg',{s:34,w:700,c:RED}))
 +K('mod','Moderate resuscitation beat none and too much',700,440,T(820,400,'moderate',{s:32,w:700,c:GRE})+T(820,440,'better than none|or aggressive',{s:29}))
 +K('dut','In surgery the low target could not be held',500,610,T(500,580,'Operating room trial: aim 70 or above 100',{s:32,w:700})+T(500,624,'reached 100 and 114, survival the same',{s:31}))},660);
V('tbh',BI('สมองกับความดันต่ำ','Brain and low pressure'),'Does low pressure hurt the injured brain more?',()=>[['tbi',260,'with brain injury','4.1','3.5–4.9',A(260,170,1,brain()),'With brain injury: risk 4.1 times'],['non',740,'without brain injury','4.6','3.4–6.0',A(740,300,.32,man()),'Without brain injury: 4.6 times']].map(([k,x,t,o,ci,s,cap])=>K(k,cap,x+70,400,s+T(x,360,t,{s:32,w:700})+T(x,450,'× '+o,{s:72,w:700,c:RED})+T(x,496,'95% CI '+ci,{s:27,c:GRY}))).join('')+K('sam','Hypotension is as bad with or without it',500,580,T(500,576,'low pressure quadruples deaths in both',{s:35,w:700}))+K('kid','It did not cause kidney failure by itself',500,640,T(500,630,'and was not an independent cause of renal failure',{s:30})),660);
V('trm',BI('ตายเมื่อไร','When deaths happen'),'When trauma patients die',()=>{const c=chart(110,80,830,330,0,10,0,10);return sch(940,70)+c.axis([[.6,'minutes'],[4.4,'days'],[8.6,'weeks']],[],'after injury','deaths')
 +K('old','Old idea: three peaks',c.X(4.4),c.Y(5),L(c.d([[0,3],[.5,9],[1.2,3],[2.6,1.2],[3.6,3.6],[4.4,5],[5.2,3.4],[6.6,1],[7.8,2.8],[8.6,3.6],[9.8,1.6]]),GRY,6,'stroke-dasharray="14 12"')+T(c.X(5.4),c.Y(5.8),'old: three peaks',{s:30,c:GRY,w:700}))
 +K('new','New data: one early peak, then a slow tail',c.X(1),c.Y(7),L(c.d([[0,4],[.5,9.4],[1.4,6],[2.6,3],[4,1.7],[6,1.1],[9.8,.7]]),RED,9)+Tl(c.X(1.4),c.Y(8.4),'now: one early peak, then a slow tail',{s:30,c:RED,w:700}))
 +K('per','74% within 72 hours, 26% over 174 days',400,580,R(110,540,614,66,RED,null,10)+R(728,540,212,66,'#8fb0a8',null,10)+T(417,583,'74% in the first 72 hours',{s:32,c:WHI,w:700})+T(834,583,'26%, to day 174',{s:26,w:700}))
 +K('pre','First group: prevention and prehospital care',250,680,T(500,670,'prevention first, then bleeding control; late: immune response',{s:30}))},700);
V('mec',BI('กลไก','The mechanism'),'From bleeding to leaking capillaries',()=>{const n=(x,y,t,c=TEAL,w=200)=>tag(x,y,t,c,{w,s:29});return K('top','Bleeding, shock, ischemia, then reperfusion',620,110,n(120,100,'Hemorrhage',RED)+ar('M226 100H262',INK,7)+n(364,100,'Shock',RED,180)+ar('M460 100H500',INK,7)+n(610,100,'Ischemia',ORA,200)+ar('M716 100H752',INK,7)+n(870,100,'Reperfusion',ORA,220))+ar('M870 140V190H500V240',INK,7)
 +K('mid','Cytokines, radicals and vessels act together',500,300,n(170,290,'Cytokines',PUR,220)+ar('M290 290H360',INK,7,{e:1})+n(500,290,'Oxygen radicals',PUR,260)+ar('M640 290H700',INK,7,{e:1})+n(840,290,'Microcirculation',PUR,270))
 +K('neu','Neutrophils sit in the middle of it',500,500,ar('M190 330L380 460',INK,7,{e:1})+ar('M500 330V430',INK,7,{e:1})+ar('M830 330L620 460',INK,7,{e:1})+neu(500,500,64,{on:1})+T(500,606,'activated neutrophils',{s:33,w:700}))
 +K('exa','Femoral artery: 4 to 6 h, then swelling',500,690,T(500,680,'femoral artery blocked 4 to 6 h, then reopened: the muscle swells',{s:29}))},710);
V('roll',BI('กลิ้ง เกาะ ลอด','Roll, stick, slip out'),'How a neutrophil leaves the vessel',()=>R(0,60,1000,330,'#fbe3df',null,0)+endo(0,390,1000,8,{t:20,gap:[]})+R(0,410,1000,170,'#f7efe2',null,0)
+K('rol','Selectins make it roll',130,290,neu(130,320,46)+ar('M80 250Q130 220 180 250',INK,6)+T(130,120,'1 Rolling',{s:32,w:700})+T(130,480,'L-, P-,|E-selectin',{s:28,c:PUR,w:700})+L('M110 368V384M130 370V386M150 368V384',PUR,6))
+K('act','Chemokines switch it on',380,290,ar('M200 320H300',INK,6)+neu(380,326,46,{on:1})+T(380,120,'2 Activation',{s:32,w:700})+T(380,480,'chemokines,|cytokines',{s:28,c:ORA,w:700})+[[330,250],[360,232],[420,240]].map(([x,y])=>O(x,y,7,ORA)).join(''))
+K('adh','Integrins and ICAM hold it fast',630,330,ar('M450 320H550',INK,6)+A(630,344,1,P('M-70 26C-60 -30 60 -30 70 26Z','url(#qNe)',RED,4)+O(-16,4,14,'url(#qNu)')+O(14,2,15,'url(#qNu)'))+T(630,120,'3 Firm adhesion',{s:32,w:700})+T(630,480,'β₂-integrin (CD18)|to ICAM-1, ICAM-2',{s:28,c:BLU,w:700}))
+K('mig','It squeezes out between the cells',876,400,ar('M720 320H800',INK,6)+P('M838 330Q876 310 914 330Q910 366 888 384Q892 420 916 452Q876 480 838 452Q862 420 864 384Q842 366 838 330Z','url(#qNe)',RED,4)+O(876,350,15,'url(#qNu)')+O(876,436,17,'url(#qNu)')+T(870,120,'4 Migration',{s:32,w:700})+T(876,536,'PECAM-1, ICAM-1',{s:28,c:BLU,w:700}))
+K('inj','Oxygen radicals injure the wall and fluid leaks',800,404,[[808,392],[944,392],[560,392],[700,392]].map(([x,y])=>P(`M${x} ${y-20}l6 13l14 -4l-8 12l10 10l-14 0l-4 14l-7 -12l-14 5l5 -13l-12 -8l14 -3Z`,RED)).join('')+drop(700,640,1)+drop(740,660,1.2)+drop(780,640,1)+Tl(810,650,'fluid leaks',{s:30,c:BLU,w:700})+Tl(60,650,'free radicals injure the endothelium',{s:30,c:RED,w:700})),690);
V('gut',BI('ลำไส้','The gut'),'Was the gut the culprit?',()=>L('M500 20V560',LIN,3)
+K('rat','Rats: the mesenteric artery clamped for hours',250,230,T(250,60,'rat model',{s:36,w:700})+A(250,230,1.5,gut())+L('M250 340V400','#c94842',16)+L('M226 372L274 372',INK,12)+T(250,450,'artery fully clamped:|dead bowel, bacteria cross',{s:30}))
+K('hum','Humans: flow falls but never stops',750,230,T(750,60,'bleeding human',{s:36,w:700})+A(750,230,1.5,gut())+run('M750 420V340',3,2,rbc(0,0,9))+L('M750 340V400','#c94842',9)+T(750,450,'some flow remains',{s:30}))+K('por','No bacteria found in human portal blood',750,520,no(560,520,1.1)+Tl(596,531,'no bacteria in portal blood',{s:30,w:700}))
+K('hit','Second hit: primed first, then overreacts',500,640,neu(170,640,34)+ar('M220 640H300',INK,7)+neu(350,640,36,{on:1})+T(260,600,'shock primes',{s:27})+ar('M400 640H500',INK,7)+neu(560,640,46,{on:1})+T(448,600,'then sepsis',{s:27})+Tl(630,650,'an exaggerated response',{s:30,w:700})),700);
V('old',BI('เลือดเก่า','Old blood'),'Does old blood do harm?',()=>
K('she','Red cells keep for 42 days',230,200,bbag(130,60,1)+A(300,190,1,R(-70,-90,140,160,WHI,'#7f97a0',10,4)+R(-70,-90,140,36,RED,null,8)+T(0,36,'42',{s:64,w:700}))+T(230,330,'days of shelf life',{s:29}))
+K('tri','Trials with 3 to 4 units: no worse',740,120,ok(500,100,1.1)+Tl(540,112,'3 to 4 units: old blood is no worse',{s:30,w:700}))+K('mas','Massive transfusion: over 22 days, more deaths',740,190,no(500,170,1.1)+Tl(540,182,'massive transfusion, >22 days:',{s:30,w:700})+Tl(540,220,'more deaths at 24 hours',{s:30}))+K('ten','Not seen with fewer than 10 units',740,280,ok(500,268,1.1)+Tl(540,280,'under 10 units: no effect seen',{s:30}))
+L('M60 380H940',LIN,3)+K('leu','A filter removes 99.9% of white cells',250,500,bbag(120,410,.6)+P('M190 460h90l-16 60h-58z','#dfe8ea','#7f97a0',4)+neu(235,440,18)+ar('M290 490H360',INK,7)+bbag(420,410,.6)+Tl(500,460,'leukoreduction: 99.9% of|white cells out, less fever',{s:30}))+K('los','But up to 10% of red cells are lost',700,550,Tl(500,552,'also up to 10% of red cells lost',{s:30,c:RED})),590);
V('cyt',BI('ยาต้าน cytokine','Anti-cytokine trials'),'Looking for one bad molecule',()=>['TNF','IL-1','CD18','endotoxin','bradykinin','PAF'].map((t,i)=>K('t'+i,['Anti-TNF antibody: two large trials, no benefit','IL-1 receptor: no benefit','CD11/CD18: no benefit','Endotoxin antibodies: no benefit','Bradykinin antagonists: no benefit','Platelet-activating factor: no benefit'][i],190+(i%3)*310,150+Math.floor(i/3)*170,R(60+(i%3)*310,60+Math.floor(i/3)*170,260,140,WHI,GRY,16,4)+A(172+(i%3)*310,104+Math.floor(i/3)*170,1,P(blob(0,0,25,[9,7,11,8,6,10][i],.36,i+3),[ORA,PUR,BLU,GRE,GLD,'#8e4a5a'][i],WHI,3)+L('M64 0H42M42 0L26 -14M42 0L26 14',GRY,8))+T(190+(i%3)*310,176+Math.floor(i/3)*170,t,{s:36,w:700})+no(306+(i%3)*310,74+Math.floor(i/3)*170,1.2))).join('')+K('cok','Shock has many causes, so perhaps a mixture',500,480,T(500,470,'no single target worked',{s:36,w:700,c:RED})+T(500,520,'the answer may be a cocktail',{s:33})),560);
topic('shires',['shi'],1,[
['b','{}Shires ทำให้สุนัข 30 ตัวความดันเหลือ 50 mm Hg นาน 90 นาที แล้วแบ่งเป็นสามกลุ่ม','{shi:ble}Shires bled 30 dogs to a mean of 50 mm Hg for 90 minutes, then split them into three groups.'],
['b','{}กลุ่มที่ได้ LR แล้วตามด้วยเลือดรอดมากที่สุด {}ดีกว่า plasma ตามด้วยเลือด {}และเลือดอย่างเดียว','{shi:lr}Those given LR followed by blood survived best, {shi:pl}better than plasma then blood {shi:bl}or blood alone.'],
['b','{}เขาสรุปว่าเลือดยังเป็นการรักษาหลัก และให้ LR ระหว่างรอเลือด แต่วงการกลับหันไปให้ crystalloid อย่างหนัก','{shi:con}He concluded that whole blood remains the main treatment and that LR helps while blood is on its way. The field turned to heavy crystalloid instead.']]);
topic('danang',['dan','war'],'Table 33.8+',[
['b','{}ในสงครามเกาหลีให้เลือดและจำกัดน้ำเกลือ {}พอถึงเวียดนามให้น้ำมากกว่าเลือดที่เสีย {}แล้วเกิดโรคปอดใหม่ เรียกว่า Da Nang lung ปัจจุบันคือ ARDS','{dan:kor}In Korea patients got blood and limited salt water. {dan:vie}In Vietnam they got more fluid than the blood they had lost, {dan:ard}and a new disease appeared, Da Nang lung, now called ARDS.'],
['n','{}คำอธิบายตอนนั้นคือรอดนานพอจะป่วย {}แต่ไม่มีหลักฐานรองรับ','{dan:exp}The explanation was that patients now lived long enough to get it, {dan:evi}but nothing supported that.'],
['b','{}อัตราตายก่อนถึงมือแพทย์คงที่ราว 16 ถึง 20% มากว่าศตวรรษ {}ส่วนที่ตายหลังถึงมือแพทย์ลดลงในสงครามโลกครั้งที่สองเพราะ antibiotic','{war:kia}The killed-in-action rate stayed at about 16 to 20% for more than a century. {war:dow}The died-of-wounds rate fell in World War II thanks to antibiotics.'],
['n','{}ที่เวียดนามเพิ่มเป็น 3.5% แม้ helicopter ลดเวลาขนส่งจาก 4 ชั่วโมงเหลือ 40 นาที ถ้าคนหนักมาถึงเร็วขึ้นจริง อัตราตายในสนามควรลด แต่ก็ไม่ลด','{war:vn}In Vietnam it rose to 3.5%, though helicopters cut transport from 4 hours to 40 minutes. If sicker patients had simply arrived alive, deaths in the field should have dropped. They did not.']]);
topic('aggr',['agg'],'Table 33.9',[
['n','{}เดิมรถพยาบาลมักเป็นรถขนศพ ต้นทศวรรษ 1970 จึงเริ่มมีระบบก่อนถึงโรงพยาบาล และ paramedic เริ่มรักษาตั้งแต่จุดเกิดเหตุ','{agg:hea}Ambulances used to be hearses. In the early 1970s the prehospital system began to grow, and paramedics started treatment in the field.'],
['b','{}ปี 1978 ATLS สอนให้เปิดเส้นใหญ่ 2 เส้นและให้ LR 2 ลิตรกับผู้ป่วย trauma ทุกคน ทั้งที่ในตำรา ATLS เองเขียนไว้สำหรับ class III และให้เลือดตาม ฉบับหลัง ๆ หันมาเน้นการให้เลือด','{agg:atl}In 1978 the ATLS course advised two large-bore lines and 2 liters of LR for every trauma patient. Its text, though, meant class III shock, with blood to follow. Later versions favor transfusion.'],
['n','{}ทศวรรษ 1980 ใช้สายใหญ่ขึ้นและเครื่องอัดน้ำ {}สอนกันว่าถ้าไม่เกิด ARDS แปลว่าให้น้ำไม่พอ','{agg:pou}In the 1980s came bigger lines and rapid infusers. {agg:goa}Trainees were taught that a patient without ARDS had not been given enough.'],
['b','{}แต่การศึกษาหลายชิ้นพบว่าการให้น้ำก่อนถึงโรงพยาบาลไม่ช่วยให้ผลดีขึ้น','{agg:stu}Yet many studies showed that prehospital fluids did not improve outcome.']]);
topic('permis',['mat'],1,[
['b','{}ปี 1994 ทีมของ Mattox ทดลองในผู้ป่วยแผลทะลุลำตัวที่ความดันต่ำกว่า 90','{mat:who}In 1994 Mattox’s team studied patients with penetrating torso injury and a pressure below 90.'],
['b','{}วันหนึ่งให้น้ำทันที {}อีกวันงดน้ำจนกว่าจะห้ามเลือดได้ กลุ่มที่งดน้ำรอดมากกว่า','{mat:imm}On one day fluid was given in the field; {mat:del}on the next it was withheld until bleeding was controlled. Those without fluid survived more.'],
['b','{}จึงเกิดแนวคิด permissive hypotension คือยอมให้ความดันต่ำระหว่างที่ยังห้ามเลือดไม่ได้','{mat:per}From this came permissive hypotension: allow a low pressure while bleeding is uncontrolled.']]);
topic('clot',['pop','tbh'],1,[
['b','{}เหตุผลคือ ถ้าดันความดันขึ้น clot ที่อุดอยู่จะหลุด {}ซึ่ง Cannon เตือนไว้ตั้งแต่ปี 1918','{pop:low}The reason is simple: raise the pressure and the clot may be pushed off. {pop:can}Cannon had warned of this in 1918.'],
['b','{}ในหมู เลือดออกซ้ำเมื่อ mean pressure ราว 64 และ systolic ราว 94 mm Hg {}การให้น้ำพอประมาณดีกว่าไม่ให้เลยหรือให้มากไป','{pop:pop}In pigs, rebleeding began at a mean of about 64 and a systolic of about 94 mm Hg. {pop:mod}Moderate resuscitation did better than none or too much.'],
['n','{}ในห้องผ่าตัด ตั้งเป้า systolic 70 เทียบกับเกิน 100 แต่ความดันขึ้นเองจนได้ 100 กับ 114 และรอดไม่ต่างกัน','{pop:dut}In the operating room a target of 70 was compared with above 100. Pressure rose by itself to 100 and 114, and survival did not differ.'],
['b','{}มีคนกลัวว่าวิธีนี้จะทำร้ายผู้ป่วยสมองบาดเจ็บ แต่ความดันต่ำเพิ่มความเสี่ยงตายราว 4 เท่า {}ไม่ว่าจะมีหรือไม่มี brain injury {}ไม่ได้แย่กว่ากัน','{tbh:tbi}Some feared for brain-injured patients. Hypotension raised the odds of death about 4 times {tbh:non}with or without brain injury, {tbh:sam}no more in one than in the other.'],
['n','{}และความดันต่ำที่ห้องฉุกเฉินไม่ใช่ปัจจัยเสี่ยงอิสระของไตวาย','{tbh:kid}Hypotension in the emergency department was also not an independent risk factor for renal failure.']]);
topic('trimod',['trm'],1,[
['b','{}เดิมเชื่อว่าผู้ป่วย trauma ตายเป็นสามช่วง คือทันที ภายในไม่กี่วัน และช่วงท้าย','{trm:old}Trauma deaths were once said to come in three peaks: at once, within days, and late.'],
['b','{}ข้อมูลใหม่พบแค่ช่วงต้นช่วงเดียว {}ในกลุ่มที่ตาย 74% ตายใน 72 ชั่วโมงแรก อีก 26% กระจายช้า ๆ จนถึง 174 วัน','{trm:new}Newer data show one early peak. {trm:per}Of the deaths, 74% came in the first 72 hours and 26% slowly over the next 174 days.'],
['n','{}กลุ่มแรกต้องพึ่งการป้องกันและระบบก่อนถึงโรงพยาบาล กลุ่มที่สองพึ่งการห้ามเลือด ส่วนกลุ่มท้ายเคยหวังพึ่งการปรับภูมิคุ้มกัน','{trm:pre}The first group needs prevention and prehospital care, the second bleeding control. For the late group, hopes were placed on changing the immune response.']]);
topic('reper',['mec'],'Figure 33.11',[
['b','{}ทฤษฎีคือเลือดออกทำให้ shock และเนื้อเยื่อขาดเลือด พอเลือดกลับมาจึงเกิด reperfusion injury','{mec:top}The theory: bleeding causes shock and ischemia, and when flow returns there is reperfusion injury.'],
['b','{}Cytokine, oxygen radical และหลอดเลือดฝอยกระตุ้นกันไปมา {}โดยมี neutrophil อยู่ตรงกลาง ผลคือหลอดเลือดรั่ว','{mec:mid}Cytokines, oxygen radicals and the microcirculation drive one another, {mec:neu}with the neutrophil in the middle. The vessels leak.'],
['n','{}ตัวอย่างชัดคือ femoral artery ที่ขาดเลือด 4 ถึง 6 ชั่วโมง พอต่อเสร็จกล้ามเนื้อบวม และอาจเกิด compartment syndrome','{mec:exa}A clear example is a femoral artery closed for 4 to 6 hours. Once flow is restored, the muscle swells and compartment syndrome can follow.'],
['n','{}ต่อมาพบว่าตัวการให้น้ำเองก็ทำร้ายเนื้อเยื่อ เรียกว่า resuscitation injury ซึ่งกลไกต่างกัน','{mec:mid}Later it became clear that the resuscitation itself also does harm. This resuscitation injury has a different mechanism.']]);
topic('neutro',['roll'],'Figure 33.12',[
['b','{}ปกติ neutrophil ไหลผ่านเร็ว พอมีสัญญาณ มันเริ่มกลิ้งโดยเกาะ selectin','{roll:rol}Neutrophils normally race through capillaries. On a signal, selectins make them roll along the wall.'],
['b','{}Chemokine กระตุ้นให้ตื่นตัว {}แล้ว integrin CD18 จับกับ ICAM จนแน่น','{roll:act}Chemokines switch them on, {roll:adh}and the integrin CD18 grips ICAM firmly.'],
['b','{}จากนั้นแทรกตัวออกระหว่าง endothelium โดยใช้ PECAM','{roll:mig}Then they squeeze out between the endothelial cells, using PECAM.'],
['n','{}เชื่อว่า oxygen radical ที่ปล่อยออกมาทำร้ายผนังหลอดเลือด น้ำจึงรั่ว','{roll:inj}The oxygen radicals they release are thought to injure the wall, so fluid leaks out.'],
['n','{}ใน shock ตัวหลักคือ neutrophil ส่วน lymphocyte มีบทบาทในโรคเรื้อรังมากกว่า','{roll:act}In acute shock the neutrophil matters most. Lymphocytes matter more in chronic disease.']]);
topic('guts',['gut'],1,[
['b','{}ลำไส้ขาดเลือดมากที่สุดใน shock จึงเคยเชื่อว่าเป็นต้นเหตุของอวัยวะล้มเหลว','{gut:rat}The gut suffers the most ischemia in shock, so it was suspected of starting organ failure.'],
['b','{}ในหนูที่หนีบ superior mesenteric artery เป็นชั่วโมง แบคทีเรียเล็ดลอดเข้า portal vein ได้ {}แต่ในคนเสียเลือด เส้นเลือดนี้ไม่ได้ตัน ยังมีเลือดไหลอยู่บ้าง','{gut:rat}In rats with the superior mesenteric artery clamped for hours, bacteria crossed into the portal blood. {gut:hum}In a bleeding human the artery is not blocked, and some flow remains.'],
['b','{}และตรวจ portal vein ในคนก็ไม่พบแบคทีเรีย','{gut:por}Samples of human portal blood showed no such bacteria.'],
['n','{}อีกแนวคิดคือ two-hit การบาดเจ็บครั้งแรกเตรียมภูมิคุ้มกันไว้ พอเจอ sepsis ซ้ำจึงตอบสนองเกินเหตุ','{gut:hit}Another idea is two hits. The injury primes the immune system, and a second insult such as sepsis brings an exaggerated response.']]);
topic('oldb',['old','cyt'],1,[
['b','{}Red cell เก็บได้ 42 วัน ยิ่งเก่ายิ่งกระทบภูมิคุ้มกัน','{old:she}Red cells keep for 42 days, and storage changes how they affect the immune system.'],
['b','{}แต่การทดลองที่ให้เฉลี่ย 3 ถึง 4 units ไม่พบว่าเลือดเก่าแย่กว่า {}ใน massive transfusion เลือดเกิน 22 วันสัมพันธ์กับการตายใน 24 ชั่วโมงมากขึ้น {}แต่ไม่พบผลนี้ถ้าได้ไม่ถึง 10 units','{old:tri}Trials averaging 3 to 4 units found old blood no worse. {old:mas}In massive transfusion, cells older than 22 days went with more deaths at 24 hours, {old:ten}but not in those receiving under 10 units.'],
['n','{}Leukoreduction เอา white cell ออก 99.9% ลดไข้จากการให้เลือด {}แต่เสีย red cell ไปถึง 10% และยังไม่ลดการตายใน trauma','{old:leu}Leukoreduction removes 99.9% of white cells and reduces transfusion fever, {old:los}but up to 10% of red cells are lost, and in trauma it has not lowered mortality.'],
['b','{}การทดลองยาต้าน TNF ขนาดใหญ่สองเรื่องไม่ได้ผล {}ตัวอื่นก็น่าผิดหวัง {}อาจไม่มีตัวการเดียว คำตอบอาจเป็นยาหลายตัวร่วมกัน','{cyt:t0}Two large trials of antibody to TNF showed no benefit. {cyt:t2}Other targets disappointed as well. {cyt:cok}There may be no single culprit, and the answer may be a mixture.']]);
// ==== fluids cause inflammation, damage control, whole blood, 1:1:1 (pages 242-248)
V('nav',BI('หมูของ US Navy','The Navy pigs'),'Is it the shock, or is it the fluid?',()=>{const c=chart(120,80,820,400,0,7,50,300),X=['base','15','30','60','end','+60','+120','+180'],g=(q,co,w)=>c.line(q,co,w);
 return R(c.X(3.45),80,c.X(4.4)-c.X(3.45),400,'#fdf0d2',null,0)+c.axis(X.map((t,i)=>[i,t]),[100,200,300],'baseline, bleeding and shock, end of resuscitation, after','neutrophil activation, %')
 +K('sho','Bled, then LR: strong activation',c.X(4),c.Y(274),g([[0,103],[1,134],[2,149],[3,148],[4,274],[5,184],[6,170],[7,190]],RED,9)+Tl(c.X(4.25),c.Y(272),'bled + LR',{s:31,c:RED,w:700}))
 +K('lr','Never bled, only LR: almost the same',c.X(4),c.Y(258),g([[0,128],[3,142],[4,260],[5,170],[6,130],[7,104]],BLU,7)+Tr(c.X(3.7),c.Y(262),'LR, no bleeding',{s:31,c:BLU,w:700}))
 +K('blo','Bled, then given back their blood: calm',c.X(4),c.Y(98),g([[0,109],[1,150],[2,138],[3,186],[4,98],[5,114],[6,121],[7,134]],GRE,7)+T(c.X(4.05),c.Y(74),'bled + blood',{s:31,c:GRE,w:700}))
 +K('hts','Bled, then 7.5% saline: calm',c.X(4),c.Y(130),g([[0,100],[1,175],[2,155],[3,147],[4,130],[5,112],[6,124],[7,124]],PUR,7)+Tl(c.X(5.1),c.Y(82),'bled + 7.5% saline',{s:31,c:PUR,w:700}))
 +K('so','So the fluid, not the shock, set them off',500,640,neu(140,640,40,{on:1})+Tl(200,630,'The fluid itself set the neutrophils off',{s:34,w:700})+Tl(200,668,'values read from the graph, approximate',{s:26,c:GRY}))},700);
V('dil',BI('เลือดคนในหลอด','Human blood in a tube'),'Mix human blood with each fluid',()=>{const q=[['PBS',2000,0],['saline',1350,0],['LR',1200,0],['dextran',1650,0],['Hespan',1850,0],['5% albumin',60,1],['25% albumin',60,1],['3.5% HTS',60,1],['7.5% HTS',60,1]];
 return K('art','Artificial fluids switch neutrophils on',300,150,q.slice(0,5).map(([t,v],i)=>R(70+i*100,440-v*.17,76,v*.17,RED,null,8)+T(108+i*100,474,t,{s:26})+neu(108+i*100,410-v*.17,24,{on:1})).join('')+T(310,40,'neutrophils switched on',{s:32,w:700,c:RED}))
 +K('alb','Albumin and hypertonic saline stay quiet',780,400,q.slice(5).map(([t],i)=>R(590+i*102,430,76,10,GRE,null,4)+T(628+i*102,474,t.replace(' ','|'),{s:25})+neu(628+i*102,396,24)).join('')+T(780,300,'quiet',{s:34,w:700,c:GRE}))
 +T(500,560,'whole blood diluted 75%, heights approximate',{s:26,c:GRY})+K('mor','The more it is diluted, the stronger it gets',500,610,T(500,610,'more dilution, more activation',{s:33,w:700}))},640);
V('t10',BI('14 การทดลอง','14 experiments'),'What the fluids did to cells',()=>{const c=(x,t,s,col)=>R(x-150,20,300,130,WHI,col,16,5)+s+T(x+40,96,t,{s:30,w:700});
 return K('lr','LR and hetastarch: the harmful side',250,110,bag(160,30,.62,'url(#qWa)','LR')+bag(260,30,.62,'#e6dcae','HES')+T(400,100,'harm',{s:36,w:700,c:RED}))+K('cal','Blood, plasma, albumin, HTS: calmer',750,110,bbag(650,30,.62)+pbag(740,30,.62)+bag(830,30,.62,'#d9ecc4','HTS')+T(935,100,'calm',{s:36,w:700,c:GRE}))
 +[['neu','Neutrophils activated, even at slow rates','activates neutrophils',neu(100,260,34,{on:1})],['sel','Selectins and adhesion molecules appear','raises E- and P-selectin, ICAM',L('M70 375q14 -34 0 -50M100 375q14 -34 0 -50M130 375q14 -34 0 -50',PUR,7)],['cyt','More cytokines released','releases cytokines',[0,1,2,3,4].map(i=>O(70+i*16,440+(i%2)*18,8,ORA)).join('')],['apo','Cells of lung, liver and gut die by apoptosis','apoptosis in lung, liver, gut',P(blob(100,550,30,9,.3,3),'#f3bfa9','#a85e4a',3)+[[70,520],[132,526],[128,576]].map(([x,y])=>O(x,y,9,'#f3bfa9','#a85e4a',2)).join('')],['gen','Even gene activity changes','changes gene expression',L('M72 610q14 20 28 0t28 0M72 640q14 -20 28 0t28 0',TEAL,6)]].map(([k,cap,t,s],i)=>K(k,cap,460,250+i*94,s+Tl(170,270+i*94,t,{s:33,w:700}))).join('')
 +K('mod','Pigs, rats and human cells agree',820,420,A(820,330,.9,pig())+A(820,430,.6,E(0,0,60,34,'#b9b4ac','#6b665f',3)+O(-58,-10,20,'#b9b4ac','#6b665f',3)+O(-52,-30,12,'#dcb7ae','#6b665f',2)+O(-66,-12,3,INK)+L('M58 6Q110 30 130 -10','#dcb7ae',7))+E(820,540,64,22,'#e8f2f6','#7f97a0',4)+T(820,620,'pigs, rats,|human cells',{s:30}))},690);
V('iso',BI('D กับ L lactate','D- and L-lactate'),'Two mirror forms of lactate',()=>{const h=(x,c,t,f)=>A(x,190,1,L('M0 0L-50 60M0 0L50 60M0 0V-70M0 0L40 -30',INK,7)+O(0,0,26,'#4b5b61')+O(-50,62,22,'#c94f7c')+O(50,62,18,'#e8eef0',INK,3)+O(0,-74,24,'#c0282f')+O(42,-32,15,'#e8eef0',INK,3),0,f)+T(x,330,t,{s:42,w:700,c});
 return L('M500 90V340',LIN,4,'stroke-dasharray="12 12"')+K('l','L-lactate: the body’s own form, low toxicity',300,190,h(280,GRE,'L-lactate',0)+T(280,374,'normal in mammals',{s:30})+T(280,410,'cleared fast',{s:30}))+K('d','D-lactate: inflames, more toxic',760,190,h(720,RED,'D-lactate',1)+T(720,374,'made by bacteria',{s:30})+T(720,410,'inflames, more toxic',{s:30}))
 +K('iom','1999: use only the L form; try ketones',300,520,R(60,460,880,90,WHI,TEAL,16,4)+T(500,498,'1999 Institute of Medicine: only L-lactate,',{s:31,w:700})+T(500,536,'and look for fluids without lactate',{s:31,w:700}))+K('bax','LR from Baxter now holds only the L form',250,620,ok(100,610,1.1)+Tl(136,621,'LR from Baxter now has only L-lactate',{s:31}))+K('ket','Ketone or pyruvate Ringer inflames less',250,676,ok(100,666,1.1)+Tl(136,677,'ketone or pyruvate Ringer: less inflammation, still research',{s:31}))},700);
V('tcc',BI('แนวทางสนามรบ','Battlefield plan'),'Fluid on the battlefield, 2003',()=>K('sto','First stop the bleeding, then move',280,150,tag(500,40,'Combat casualty',INK)+ar('M500 66V96',INK,7)+R(200,100,600,96,WHI,RED,16,5)+T(500,140,'press on the bleeding, or tourniquet',{s:31,w:700})+T(500,178,'then move to higher care',{s:30}))
+K('loo','Check vital signs and mental status',500,250,ar('M500 196V226',INK,7)+tag(500,254,'vital signs, mental status',TEAL))+L('M500 282V310M250 340V310H750V340',INK,7)
+K('nor','Normal: IV in, no fluid, let them drink',250,480,tag(250,370,'Normal',GRE)+R(60,410,380,210,WHI,GRE,16,4)+T(250,460,'IV access,|but hold the fluid',{s:30,w:700})+P('M200 530H270L262 600H208Z','#a9d9f1','#7f97a0',4)+Tl(290,574,'drink',{s:30}))
+K('abn','Abnormal: 500 mL, and 500 mL more if needed',750,480,tag(750,370,'Abnormal',RED)+R(520,410,430,210,WHI,RED,16,4)+bag(590,424,.7,'#e6dcae','500')+Tl(660,470,'500 mL Hextend',{s:30,w:700})+Tl(660,512,'once more if needed',{s:28})+Tl(660,550,'then crystalloid',{s:28})+Tl(660,588,'until blood comes',{s:28}))
+K('now','Today: blood first',500,680,tag(500,680,'Today: blood products first',RED,{s:33})),720);
V('pre',BI('ลำดับที่ควรให้','Order of choice'),'What to give, best first',()=>[['1','Cold-stored low-titer type O whole blood',bbag(130,40,.52),RED],['2','Fresh whole blood; or plasma, red cells|and platelets 1:1:1',bbag(130,0,.5)+'',RED],['3','Plasma and red cells 1:1','',ORA],['4','Plasma or red cells alone','',GRY]].map(([n,t,s,c],i)=>K('p'+n,['Best: whole blood, cold and ready','Fresh whole blood, or 1:1:1','Plasma and red cells','Either one alone'][i],200,90+i*140,R(60+i*24,30+i*140,880-i*48,116,WHI,c,16,5)+num(110+i*24,88+i*140,n,c,1.3)+Tl(162+i*24,(t.includes('|')?80:98)+i*140,t,{s:31,w:i?600:700})+[bbag(862,38,.46),bbag(752,184,.38)+T(796,234,'/',{s:36})+pbag(832,184,.38)+bbag(882,184,.38),pbag(784,324,.38)+bbag(836,324,.38),pbag(764,464,.38)+T(799,512,'/',{s:36})+bbag(836,464,.38)][i])).join('')+K('why','Cold blood is approved, and nobody must donate',500,640,T(500,630,'cold-stored blood is approved, and no soldier has|to give blood in the middle of a fight',{s:29})),690);
V('dcr',BI('Damage control','Damage control'),'Damage control resuscitation',()=>[['bp','Permissive hypotension until surgery',dial(150,110,64,.3,RED),'low pressure until|surgical control'],['cry','Keep clear fluid to a minimum',bag(500,40,.6,'url(#qWa)','')+no(546,56,1.1),'little crystalloid'],['hts','5% hypertonic saline at first',bag(840,40,.6,'#d9ecc4','5%'),'5% hypertonic|saline at first'],['blo','Blood products early',bbag(110,350,.6)+pbag(190,350,.6),'red cells, plasma,|platelets, cryo early'],['dru','Consider drugs that help clotting',[['TXA',430,GRE],['PCC',500,PUR],['VIIa',570,BLU]].map(([t,x,c])=>O(x,410,34,c,WHI,3)+T(x,419,t,{s:25,c:WHI,w:700})).join(''),'drugs for|coagulopathy'],['sur','Rapid control of bleeding comes first',L('M790 370L890 450M790 450L890 370','#6b7b84',12)+O(782,460,18,'none','#6b7b84',8)+O(898,460,18,'none','#6b7b84',8),'first of all:|stop the bleeding']].map(([k,cap,s,t],i)=>K(k,cap,[150,500,840][i%3]+50,130+Math.floor(i/3)*310,s+T([150,500,840][i%3],230+Math.floor(i/3)*310,t,{s:30,w:700,c:k==='sur'?RED:INK}))).join('')+K('res','25% fewer red cells, and ARDS became rare',500,680,tag(500,670,'25% fewer red cells used; ARDS no longer common',GRE,{s:31})),720);
V('acs',BI('ท้องตึง','The tight abdomen'),'Abdominal compartment syndrome',()=>S('swe all nor pre org dir',E(260,280,190,130,SKN,'#b98a68',6)+E(260,280,160,102,'#f7e3d5')+A(260,284,.95,gut())+T(260,470,'normal',{s:33,w:700}))+K('nor','Room to spare around the bowel',330,250,'')+S('swe all nor pre org dir',E(740,270,220,196,SKN,'#b98a68',6)+E(740,270,196,172,'#f3cfc4')+A(740,276,1.75,gut())+T(740,520,'after massive fluid',{s:33,w:700,c:RED}))
+K('swe','Leaked fluid swells the bowel wall',800,250,[[600,150],[880,160],[610,380],[870,390]].map(([x,y])=>drop(x,y,1.1)).join(''))+K('pre','Pressure rises in a closed space',740,440,ar('M740 270V94',RED,12)+ar('M740 270L560 340',RED,12)+ar('M740 270L920 340',RED,12))
+K('org','It presses on the lungs, kidneys and vessels',260,560,A(120,590,.55,lungs())+A(250,590,.6,kidney())+Tl(330,580,'pressed: lungs, kidneys, veins',{s:31,w:700}))+K('dir','The more crystalloid, the more often',260,660,Tl(60,676,'directly linked to the volume of crystalloid given',{s:31}))+T(500,730,'drawing, not a photograph',{s:24,c:GRY}),750);
V('wbb',BI('Walking blood bank','Walking blood bank'),'Whole blood from the people next door',()=>K('cal','Prescreened soldiers are called to donate',200,220,[0,1,2].map(i=>A(90+i*110,330,.36,sol())).join('')+T(200,380,'prescreened,|blood typed',{s:29}))+K('tes','Rapid tests: about 85% sensitive',480,200,ar('M380 200H430',INK,8)+R(440,110,130,180,WHI,'#7f97a0',12,4)+T(505,160,'HIV',{s:30,w:700})+T(505,200,'hep C',{s:30,w:700})+T(505,256,'85%',{s:38,w:700,c:ORA})+T(505,380,'rapid test',{s:29}))
+K('fre','Fresh whole blood, usually within 60 minutes',780,190,ar('M580 200H650',INK,8)+bbag(720,90,1)+clock(860,180,56,0,0)+T(780,380,'within 60 minutes',{s:31,w:700}))+K('ini','1:1 red cells and plasma until then',780,240,T(780,420,'1:1 until it arrives',{s:28}))
+L('M60 460H940',LIN,3)+K('col','Cold whole blood keeps up to 35 days at 4°C',240,560,R(90,500,150,170,'#dfeef3','#2e4750',14,5)+bbag(165,516,.62)+Tl(270,550,'whole blood',{s:31,w:700})+Tl(270,592,'4°C, up to 35 days',{s:30}))+K('pla','Cold platelets keep up to 21 days',730,560,plt(620,560,34,3)+plt(660,600,24,5)+Tl(710,550,'cold platelets',{s:31,w:700})+Tl(710,592,'up to 21 days',{s:30}))+K('war','Patients came out warm, not acidotic, clotting',500,730,tag(500,720,'patients: warm, not acidotic, not coagulopathic',GRE,{s:31})),760);
V('one',BI('1:1:1','1:1:1'),'Rebuild whole blood from its parts',()=>K('who','Whole blood is split into three',160,200,bbag(150,80,1.2)+T(150,374,'whole blood',{s:31,w:700})+ar('M260 200H330',INK,9))
+K('par','Red cells, plasma and platelets, 1:1:1',620,190,bbag(430,80,.9)+T(430,300,'red cells',{s:29})+T(545,190,'+',{s:50})+pbag(640,80,.9)+T(640,300,'plasma',{s:29})+T(745,190,'+',{s:50})+bag(850,80,.9,'#ecdcae','')+[[830,180],[866,200],[840,222],[876,164]].map(([x,y],i)=>plt(x,y,13,i+1)).join('')+T(850,300,'platelets',{s:29})+T(640,350,'1 : 1 : 1',{s:40,w:700,c:RED}))
+K('aph','One apheresis platelet unit counts as six',500,470,seq(6,i=>bbag(90+i*62,420,.36)+pbag(90+i*62,510,.36))+T(480,520,'to',{s:30})+bag(570,440,.7,'#ecdcae','')+Tl(640,500,'6 red cells + 6 plasma',{s:31,w:700})+Tl(640,542,'to 1 apheresis platelet',{s:31,w:700}))+K('lab','Do not wait for the laboratory',500,650,no(200,644,1.1)+Tl(236,655,'waiting for lab results costs time',{s:32,w:700})),700);
V('t11',BI('17 การศึกษา','17 studies'),'Studies of more plasma, 2007–2023',()=>{const f=[['Borgman',246],['Gonzalez',97],['Gunter',259],['Holcomb',467],['Spinella',708],['Maegele',713],['Duchesne',135],['Sperry',415],['Moore',93],['Teixeira',383],['Duchesne',435],['Zink',466],['Riskin',77],['Ohbe',5247]];
 return K('yes','14 of 17 favor more plasma, or an early plan',330,220,T(330,44,'favor more, or earlier, plasma',{s:32,w:700,c:GRE})+f.map(([n,v],i)=>R(30+(i%4)*152,70+Math.floor(i/4)*104,144,92,GRL,GRE,12,3)+T(102+(i%4)*152,112+Math.floor(i/4)*104,n,{s:26,w:700})+T(102+(i%4)*152,146+Math.floor(i/4)*104,v,{s:26})).join(''))
 +K('no','3 raise doubts',820,220,T(810,44,'raise doubts',{s:32,w:700,c:RED})+[['Kashuk 133','better clotting,|same survival'],['Snyder 134','gain lost after|survival bias'],['Watson','more organ failure|and ARDS']].map(([n,t],i)=>R(664,70+i*138,300,126,'#fbe9e6',RED,12,3)+T(814,108+i*138,n,{s:28,w:700})+T(814,144+i*138,t,{s:27})).join(''))
 +K('bia','Survivors live long enough to get more plasma',500,560,Tl(40,560,'Survival bias:',{s:32,w:700,c:ORA})+Tl(262,560,'those who live longer have time for more plasma',{s:30}))+K('tei','1 plasma to 2 red cells may be as good',500,612,Tl(40,612,'Teixeira:',{s:32,w:700})+Tl(180,612,'1 plasma to 2 red cells may be equal',{s:30}))+T(500,664,'number = patients. Ohbe: 5247, Japan, 9 years',{s:25,c:GRY})},680);
V('ppr',BI('PROPPR','PROPPR'),'The trial: 1:1:1 against 1:1:2',()=>K('des','Severe bleeding, two ratios',500,120,tag(260,60,'1:1:1',RED,{s:40})+tag(740,60,'1:1:2',GRY,{s:40})+[[200,1],[260,2],[320,3]].map(([x,t])=>t===1?bbag(x,110,.45):t===2?pbag(x,110,.45):bag(x,110,.45,'#ecdcae','')).join('')+[[650,1],[710,2],[770,3],[830,3]].map(([x,t])=>t===3?bbag(x,110,.45):t===2?pbag(x,110,.45):bag(x,110,.45,'#ecdcae','')).join(''))
+K('mor','Deaths at 24 h and 30 days: no difference',500,300,R(100,240,800,110,WHI,GRY,16,4)+T(500,286,'deaths at 24 hours and 30 days',{s:32,w:700})+T(500,328,'no significant difference (P = 0.12, 0.26)',{s:30}))
+K('hem','1:1:1: more stopped bleeding',300,420,ok(130,410,1.1)+Tl(166,421,'1:1:1: more reached hemostasis',{s:32,w:700}))+K('exs','Fewer bled to death in 24 hours',300,476,ok(130,466,1.1)+Tl(166,477,'fewer bled to death by 24 hours',{s:32,w:700}))+K('thr','More alive at 3 hours',300,532,ok(130,522,1.1)+Tl(166,533,'more alive at 3 hours',{s:32,w:700}))+K('saf','No extra ARDS, infection or clots',300,588,ok(130,578,1.1)+Tl(166,589,'no more ARDS, infection or clots',{s:32,w:700}))
+K('use','Start 1:1:1, then follow the laboratory',500,660,tag(500,654,'start with 1:1:1, then go by the laboratory',TEAL,{s:32})),700);
V('gly',BI('Glycocalyx','The glycocalyx'),'Plasma rebuilds the vessel’s coat',()=>{const coat=(x,n,h,c)=>seq(n,i=>L(`M${x+i*22} 306q8 ${-h/2} 0 ${-h}`,c,5));return R(0,120,1000,190,'#fbe3df',null,0)+endo(0,322,1000,7,{t:20})+R(0,344,1000,120,'#f7efe2',null,0)
 +K('hea','A healthy wall wears a fuzzy coat',150,270,coat(20,13,60,GRE)+T(150,100,'healthy',{s:33,w:700}))+K('sho','Shock and trauma strip it: endotheliopathy',430,290,coat(340,3,20,'#b9a36a')+L('M400 286l12 -16M450 280l10 -18M480 290l14 -12','#b9a36a',5)+T(430,100,'trauma, shock',{s:33,w:700,c:RED})+drop(400,400,1)+drop(450,420,1.2)+T(430,500,'leaks',{s:30}))
 +K('lr','LR makes it worse',650,300,bag(650,130,.5,'url(#qWa)','LR')+drop(600,390,1.2)+drop(650,420,1.4)+drop(700,390,1.2)+T(650,500,'LR: worse',{s:30,w:700,c:BLU}))+K('pla','Plasma builds it back',870,270,coat(760,11,54,GRE)+pbag(870,130,.5,'')+T(870,500,'plasma: rebuilt',{s:30,w:700,c:GRE}))+K('sum','Over a thousand proteins in plasma may help',500,580,T(500,570,'plasma holds over a thousand proteins',{s:32,w:700}))},610);
V('mtp',BI('MTP','MTP'),'Massive transfusion protocol',()=>{const ice=(x,t)=>R(x-130,150,260,190,'#3d7d94','#1d4a5b',18,6)+R(x-140,120,280,50,'#dfeef3','#1d4a5b',14,5)+T(x,154,t,{s:28,w:700});
 return K('blo','Draw a crossmatch sample before the first unit',130,240,R(110,120,40,170,'url(#qGl)','#7f97a0',18,4)+R(114,180,32,106,'url(#qBl)',null,14)+T(130,340,'sample|first',{s:29,w:700}))+ar('M190 230H250',INK,8)+K('fir','First cooler: 5 whole blood, or 4 and 4',400,240,ice(400,'first cooler')+seq(5,i=>bbag(312+i*44,194,.42))+T(400,390,'5 whole blood (low-titer O)',{s:29,w:700})+T(400,428,'or 4 type O red cells|+ 4 plasma, AB or A',{s:29}))
 +ar('M560 230H620',INK,8)+K('nex','Next coolers: whole blood or 1:1:1',780,240,ice(780,'next coolers')+bbag(712,194,.42)+pbag(780,194,.42)+bag(848,194,.42,'#ecdcae','')+T(780,390,'whole blood, or|1:1:1',{s:29,w:700}))
 +K('neg','O-negative: for females who may bear children',500,560,R(80,510,840,96,'#fbe9e6',RED,16,4)+T(500,550,'O-negative is saved for females of childbearing age',{s:31,w:700})+T(500,588,'with unknown or Rh-negative type',{s:29}))+K('req','Every trauma center must have one',500,660,T(500,660,'every trauma center must have a protocol and review it',{s:30}))},690);
topic('navy',['nav'],'Figure 33.13',[
['b','{}กองทัพเรือสหรัฐทำให้หมูเสียเลือด 40% แล้วให้ LR พบว่า neutrophil ถูกกระตุ้นอย่างแรง','{nav:sho}The US Navy bled pigs of 40% of their blood volume and gave LR. Their neutrophils were strongly activated.'],
['b','{}ที่น่าแปลกคือหมูที่ไม่ได้เสียเลือดเลยแต่ได้ LR ก็ถูกกระตุ้นใกล้เคียงกัน','{nav:lr}The surprise: pigs that never bled but received LR were activated almost as much.'],
['b','{}ส่วนหมูที่ได้เลือดตัวเองคืน {}หรือได้ hypertonic saline 7.5% ไม่ถูกกระตุ้น','{nav:blo}Pigs given back their own blood {nav:hts}or 7.5% hypertonic saline were not activated.'],
['b','{}แปลว่าตัวก่อการอักเสบคือน้ำที่ให้ ไม่ใช่ตัว shock','{nav:so}So the inflammation came from the fluid, not from the shock.']]);
topic('dilut',['dil','t10'],'Figure 33.14, Table 33.10',[
['b','{}พอผสมเลือดคนกับน้ำแต่ละชนิด saline, LR, dextran และ hetastarch กระตุ้น neutrophil ทั้งหมด {}ยิ่งเจือจางมากยิ่งแรง','{dil:art}When human blood was mixed with each fluid, saline, LR, dextran and hetastarch all switched neutrophils on, {dil:mor}and more so with more dilution.'],
['b','{}Albumin กับ hypertonic saline แทบไม่กระตุ้น','{dil:alb}Albumin and hypertonic saline hardly did.'],
['n','{}การทดลองชุดนี้ 14 เรื่องในหมู หนู และเซลล์คน ให้ผลไปทางเดียวกัน {}น้ำสังเคราะห์กระตุ้น neutrophil {}เพิ่ม selectin กับโมเลกุลที่ใช้เกาะผนัง {}ปล่อย cytokine {}และทำให้เซลล์ปอด ตับ ลำไส้ตายแบบ apoptosis','{t10:mod}A series of 14 studies in pigs, rats and human cells pointed the same way. {t10:neu}Artificial fluids activated neutrophils, {t10:sel}raised selectins and adhesion molecules, {t10:cyt}released cytokines {t10:apo}and caused apoptosis in lung, liver and gut.'],
['n','{}ผลลึกถึงระดับการแสดงออกของยีน {}ส่วนเลือด plasma และ albumin รบกวนน้อยกว่า','{t10:gen}The effect reached down to gene expression. {t10:cal}Blood, plasma and albumin disturbed cells less.']]);
topic('isom',['iso'],1,[
['b','{}Lactate มีสองรูปแบบที่เป็นเงาสะท้อนกัน L เป็นแบบที่ร่างกายใช้และมีพิษน้อย','{iso:l}Lactate comes in two mirror forms. L-lactate is the one the body uses, and it is of low toxicity.'],
['b','{}D มาจากแบคทีเรีย พิษมากกว่า เคยสัมพันธ์กับอาการทางจิตประสาท และกระตุ้น neutrophil','{iso:d}D-lactate is made by bacteria. It is more toxic, has been linked to psychoneurotic disturbances and activates neutrophils.'],
['b','{}ปี 1999 Institute of Medicine แนะนำให้ LR มีแต่แบบ L และหาน้ำที่ไม่มี lactate เช่น ketone โดยมองว่า hypertonic saline 7.5% ดีที่สุดในตอนนั้น {}ปัจจุบัน LR ของ Baxter มีแต่แบบ L แล้ว','{iso:iom}In 1999 the Institute of Medicine advised that LR hold only the L form and that fluids without lactate, such as ketones, be sought. It judged 7.5% hypertonic saline the best fluid. {iso:bax}LR from Baxter now holds only L-lactate.'],
['n','{}การเปลี่ยน lactate เป็น ketone หรือ pyruvate ช่วยลดการอักเสบในสัตว์','{iso:ket}Replacing lactate with ketones or pyruvate reduced inflammation in animals.']]);
topic('tccc',['tcc','pre'],'Figure 33.15+',[
['b','{}แนวทางทหารเริ่มด้วยการห้ามเลือดและส่งต่อ {}แล้วดูสัญญาณชีพกับสติ','{tcc:sto}The military plan starts with stopping the bleeding and moving the casualty, {tcc:loo}then checks vital signs and mental status.'],
['b','{}ถ้าปกติ เปิดเส้นไว้แต่ไม่ให้น้ำ ให้ดื่มเองได้ {}ถ้าผิดปกติ ให้ Hextend 500 mL ซ้ำได้อีกครั้ง แล้วตามด้วย crystalloid จนกว่าจะมีเลือด','{tcc:nor}If they are normal, get access but hold fluids and let the casualty drink. {tcc:abn}If not, give 500 mL of Hextend, once more if needed, then crystalloid until blood is available.'],
['b','{}ปัจจุบันเลือกเลือดก่อน อันดับหนึ่งคือ whole blood กรุ๊ป O แบบ low titer ที่แช่เย็น {}รองลงมาคือ whole blood สด หรือ plasma, red cell และ platelet 1:1:1 {}แล้ว plasma กับ red cell 1:1 {}สุดท้ายคืออย่างใดอย่างหนึ่ง','{pre:p1}Today blood comes first. Best is cold-stored low-titer type O whole blood, {pre:p2}then fresh whole blood or plasma, red cells and platelets 1:1:1, {pre:p3}then plasma and red cells 1:1, {pre:p4}then either alone.'],
['n','{}แบบแช่เย็นผ่าน FDA และไม่ต้องให้ทหารบริจาคเลือดระหว่างสู้รบ','{pre:why}The cold-stored kind is FDA approved, and no one has to donate blood in a firefight.']]);
topic('dcrs',['dcr','acs'],['Box 33.2, Figure 33.16',BI('ไม่ได้มาจากเล่ม: ท้องที่ตึงกดปอด ไต และหลอดเลือดดำ','Not from the book: a tight abdomen presses on lungs, kidneys and veins')],[
['b','{}Damage control resuscitation มีหัวใจคือห้ามเลือดให้เร็ว {}ระหว่างนั้นยอมให้ความดันต่ำ {}ใช้ crystalloid น้อยที่สุด','{dcr:sur}Damage control resuscitation puts rapid control of bleeding first. {dcr:bp}Until then allow a low pressure {dcr:cry}and keep crystalloid to a minimum.'],
['b','{}เริ่มด้วย hypertonic saline 5% {}ให้ red cell, FFP, platelet และ cryoprecipitate เร็ว {}และพิจารณายา เช่น TXA, PCC หรือ rFVIIa','{dcr:hts}Use 5% hypertonic saline at first, {dcr:blo}give red cells, plasma, platelets and cryoprecipitate early, {dcr:dru}and consider drugs such as TXA, PCC or recombinant factor VIIa.'],
['b','{}วิธีนี้ลดการใช้ red cell ลง 25% และ ARDS ไม่ใช่ภาวะแทรกซ้อนที่พบบ่อยอีกต่อไป','{dcr:res}It cut red cell use by 25%, and ARDS is no longer a common complication in these patients.'],
['b','{}น้ำที่มากเกินรั่วเข้าลำไส้จนบวม {}ความดันในช่องท้องสูง {}กดปอด ไต และหลอดเลือดดำ','{acs:swe}Too much fluid leaks and swells the bowel, {acs:pre}pressure in the abdomen climbs, {acs:org}and it presses on the lungs, kidneys and veins.'],
['n','{}Abdominal compartment syndrome พบมากขึ้นตามปริมาณ crystalloid ที่ให้','{acs:dir}Abdominal compartment syndrome is directly linked to the volume of crystalloid infused.']]);
topic('whole',['wbb'],1,[
['b','{}ในอิรักและอัฟกานิสถาน ผู้ป่วยที่ได้ whole blood ตัวอุ่น ไม่เป็นกรด และเลือดแข็งตัวดี','{wbb:war}In Iraq and Afghanistan, patients given whole blood came out warm, not acidotic and not coagulopathic.'],
['n','{}ทหารที่ตรวจคัดกรองไว้แล้วมาบริจาคทันที เรียกว่า walking blood bank {}ตรวจ HIV กับ hepatitis C แบบเร็ว ซึ่งไวราว 85%','{wbb:cal}Prescreened soldiers come to donate at once, a walking blood bank. {wbb:tes}Rapid tests for HIV and hepatitis C are about 85% sensitive.'],
['n','{}มักได้เลือดสดภายใน 60 นาที {}ระหว่างรอให้ red cell กับ plasma 1:1','{wbb:fre}Fresh blood is usually ready within 60 minutes. {wbb:ini}Until then, red cells and plasma go in 1:1.'],
['b','{}ปัจจุบันใช้ whole blood แช่เย็น 4°C เก็บได้ถึง 35 วัน {}และ platelet แช่เย็นได้ถึง 21 วัน เริ่มใช้ในพลเรือนและก่อนถึงโรงพยาบาลแล้ว','{wbb:col}Whole blood is now also stored at 4°C for up to 35 days {wbb:pla}and cold platelets for up to 21. Civilian centers and prehospital teams have begun to use it.']]);
topic('ratio',['one','t11'],'Table 33.11+',[
['b','{}ถ้าไม่มี whole blood ให้ประกอบคืนจากส่วนต่าง ๆ {}คือ red cell, plasma และ platelet ในสัดส่วน 1:1:1','{one:who}Without whole blood, rebuild it from its parts: {one:par}red cells, plasma and platelets at 1:1:1.'],
['b','{}Platelet แบบ apheresis 1 unit เท่ากับแบบเดิม 6 units จึงให้ 1 unit ต่อ red cell และ plasma อย่างละ 6','{one:aph}One unit of apheresis platelets equals a former six-pack, so give 1 for every 6 units of red cells and plasma.'],
['n','{}การรอผลแล็บทำให้ช้า และผลไม่ทันสภาพผู้ป่วย','{one:lab}Waiting for laboratory results costs time, and they may no longer fit the patient.'],
['b','{}จาก 17 การศึกษา ส่วนใหญ่พบว่าให้ plasma มากหรือเร็วแล้วรอดมากขึ้น {}แต่ 3 เรื่องตั้งข้อสงสัย','{t11:yes}Of 17 studies, most linked more or earlier plasma with better survival. {t11:no}Three raised doubts.'],
['n','{}อาจเป็น survival bias เพราะคนที่อยู่นานพอจึงได้ plasma ครบ {}และมีการศึกษาหนึ่งพบว่า plasma 1 ต่อ red cell 2 อาจดีเท่ากัน','{t11:bia}Survival bias is one: those who live longer have time to receive more plasma. {t11:tei}One study found that 1 plasma to 2 red cells may be just as good.']]);
topic('proppr',['ppr'],1,[
['b','{}PROPPR เปรียบเทียบ plasma, platelet และ red cell แบบ 1:1:1 กับ 1:1:2 {}การตายที่ 24 ชั่วโมงและ 30 วันไม่ต่างกัน','{ppr:des}The PROPPR trial compared plasma, platelets and red cells at 1:1:1 with 1:1:2. {ppr:mor}Mortality at 24 hours and 30 days did not differ.'],
['b','{}แต่กลุ่ม 1:1:1 ห้ามเลือดได้มากกว่า {}ตายจากเสียเลือดน้อยกว่า {}และรอดที่ 3 ชั่วโมงมากกว่า','{ppr:hem}But with 1:1:1 more patients reached hemostasis, {ppr:exs}fewer bled to death {ppr:thr}and more were alive at 3 hours.'],
['n','{}โดยไม่มี ARDS ติดเชื้อ หรือลิ่มเลือดเพิ่ม','{ppr:saf}There was no increase in ARDS, infection or thromboembolism.'],
['b','{}จึงแนะนำให้เริ่ม 1:1:1 ขณะเลือดยังออก แล้วเปลี่ยนไปตามผลแล็บเมื่อคุมได้','{ppr:use}So start with 1:1:1 during active bleeding and move to laboratory guidance once it is controlled.']]);
topic('glyco',['gly'],1,[
['b','{}ผนังหลอดเลือดมี glycocalyx เคลือบอยู่ {}Trauma และ shock ลอกชั้นนี้ออก หลอดเลือดจึงรั่ว เรียกว่า endotheliopathy of trauma','{gly:hea}The vessel wall wears a coat, the glycocalyx. {gly:sho}Trauma and shock strip it and the vessel leaks. This is the endotheliopathy of trauma.'],
['b','{}LR ทำให้แย่ลง {}ส่วน plasma ช่วยสร้างกลับ','{gly:lr}LR makes it worse. {gly:pla}Plasma rebuilds it.'],
['n','{}Plasma มีโปรตีนกว่าพันชนิด ผลของสารน้ำต่อ glycocalyx น่าจะอธิบายว่าทำไมยิ่งให้ crystalloid น้อย ARDS และอวัยวะล้มเหลวจึงลดลง','{gly:sum}Plasma holds over a thousand proteins. What each fluid does to the glycocalyx probably explains why ARDS and organ failure became rarer as crystalloid was cut back.']]);
topic('mtps',['mtp'],1,[
['b','{}Massive transfusion protocol ทำให้ธนาคารเลือดส่งของได้ทันที {}กล่องแรกมี whole blood 5 units หรือ red cell กรุ๊ป O 4 units กับ plasma กรุ๊ป AB หรือ A 4 units','{mtp:fir}A massive transfusion protocol lets the blood bank send at once. {mtp:fir}The first cooler may hold 5 units of whole blood, or 4 type O red cells with 4 AB or A plasma.'],
['b','{}ถ้าทำได้ ให้เจาะเลือดก่อนเริ่มให้ เพราะ red cell แค่ 1 unit ก็รบกวน crossmatch ได้','{mtp:blo}Draw a sample first if you can. Even 1 unit of red cells can disturb crossmatching.'],
['n','{}กล่องต่อ ๆ ไปเป็น whole blood หรือ 1:1:1','{mtp:nex}Later coolers bring whole blood or 1:1:1.'],
['b','{}เลือด O-negative เก็บไว้ให้หญิงวัยเจริญพันธุ์ที่ยังไม่รู้กรุ๊ปหรือเป็น Rh ลบ {}ศูนย์ trauma ทุกแห่งต้องมี protocol นี้','{mtp:neg}O-negative blood is kept for females of childbearing age whose type is unknown or Rh-negative. {mtp:req}Every verified trauma center must have a protocol.']]);
// ==== the fluids of today and tomorrow (pages 248-254)
V('meq',BI('mEq กับ mOsm','mEq and mOsm'),'Counting charges or counting particles',()=>
K('meq','mEq counts charges: plus equals minus',250,170,T(250,50,'mEq/L: charges',{s:36,w:700,c:ORA})+L('M250 90V280',INK,7)+L('M110 130H390',INK,7)+ion('Na',130,190,34)+ion('Na',190,220,34)+ion('K',120,250,30)+ion('Cl',310,200,34)+ion('Cl',370,230,34)+ion('HCO3',310,262,32)+T(250,330,'plus always equals minus',{s:30}))
+K('osm','mOsm counts particles, whatever their size',750,170,T(750,50,'mOsm/L: particles',{s:36,w:700,c:BLU})+[[600,150],[680,210],[760,140],[850,200],[900,130],[620,250],[780,260]].map(([x,y],i)=>O(x,y,[18,30,14,24,12,16,20][i],['#5caadb','#8fc6e8','#2f7fb3'][i%3],WHI,3)).join('')+T(750,330,'each one pulls water',{s:30}))
+L('M60 380H940',LIN,3)+K('nac','NaCl gives 2 particles',200,520,ion('Na',150,480,40)+ion('Cl',240,480,40)+T(195,570,'NaCl: 2',{s:36,w:700}))+K('na2','Sodium sulfate gives 3',500,520,ion('Na',420,480,40)+ion('Na',500,480,40)+O(584,480,40,'#9a7b2e',WHI,4)+T(584,491,'SO₄',{s:30,c:WHI,w:700})+T(500,570,'Na₂SO₄: 3',{s:36,w:700}))+K('glu','Glucose stays whole: 1',820,520,ion('Glu',820,480,46)+T(820,570,'glucose: 1',{s:36,w:700})),620);
V('nsa',BI('กรดจาก saline','Saline acidosis'),'Too much chloride pushes bicarbonate out',()=>{const col=(x,cl,h,o)=>R(x-150,70,140,430,WHI,INK,8,4)+R(x-147,73,134,424*.9,'#f3a866',null,6)+T(x-80,280,'Na⁺',{s:38,w:700,c:WHI})+R(x-147,460,134,37,'#c9a7dd',null,4)+R(x+10,70,140,430,WHI,INK,8,4)+R(x+13,73,134,cl,'#8fb8a9',null,6)+T(x+80,73+cl/2+10,'Cl⁻',{s:38,w:700,c:WHI})+R(x+13,73+cl,134,h,'#6fa9d8',null,4)+T(x+80,73+cl+h/2+11,'HCO₃⁻',{s:30,w:700,c:WHI})+R(x+13,73+cl+h,134,424-cl-h,'#d9dfe0',null,4)+T(x,550,o,{s:33,w:700});
 return K('nor','Normally chloride and bicarbonate balance',250,180,col(240,270,100,'normal'))+ar('M430 280H560',WAT,13)+T(495,240,'saline',{s:29,w:700,c:BLU})+K('aci','More chloride, less bicarbonate: acid',850,380,col(760,326,44,'after much saline'))+K('gap','The anion gap stays normal',850,470,L('M930 446H960V494H930',INK,5)+T(860,600,'gap unchanged',{s:28}))
 +K('eff','Extreme acid weakens heart and clotting',250,660,Tl(60,650,'extreme acidosis: weaker heart, weaker drugs, worse clotting',{s:31}))+K('vom','But saline is ideal after vomiting',250,710,ok(80,696,1)+Tl(114,707,'ideal for vomiting with contraction alkalosis',{s:31,w:700,c:GRE}))},730);
V('t12',BI('ส่วนประกอบ','What is inside'),'Five fluids side by side',()=>{const C=[['Normal|saline',154,0,0,0,154,0,0,'5.4–7.0','308'],['LR',130,4,3,0,109,28,0,'6.5','273'],['Plasma-|Lyte A',140,5,0,3,98,27,23,'7.4','294'],['Normosol',140,5,0,3,98,27,23,'7.4','295'],['Plasma','134–145','3.4–5','2.25–2.65','0.7–1.1','98–108',0,0,'7.4','280–295']],N=['Na⁺','K⁺','Ca²⁺','Mg²⁺','Cl⁻','lactate','gluconate','pH','osmolarity'],K9=['na','k','ca','mg','cl','lac','glu','ph','os'],col=['#e8761a','#7a4aa8','#b08a4e','#3d9157','#5f8f7e','#c94f7c','#8a8f6a','#56727a','#1f5fa8'],cap=['Sodium: highest in saline, lowest in LR','Potassium: none in saline','Calcium: only in LR','Magnesium: Plasma-Lyte and Normosol','Chloride: 154 in saline, 98 in Plasma-Lyte','Lactate, as listed in the table','Gluconate: Plasma-Lyte and Normosol','pH: saline is the most acid','Osmolarity: LR is the lowest'];
 return C.map((c,i)=>R(196+i*160,10,150,80,i===4?'#fae9b0':WAL,null,10)+T(271+i*160,c[0].includes('|')?42:60,c[0],{s:28,w:700})).join('')+N.map((n,r)=>K(K9[r],cap[r],290,124+r*78,Tl(14,134+r*78,n,{s:30,w:700,c:col[r]})+L(`M10 ${160+r*78}H990`,'#dbe6e6',2)+C.map((c,i)=>{const v=c[r+1],num1=typeof v==='number'?v:+String(v).split('–')[0],z=v===0;return(r<7&&!z&&num1>20?R(201+i*160,102+r*78,Math.min(140,num1*.9),46,col[r],null,8,0,'opacity=".28"'):'')+T(271+i*160,136+r*78,z?'–':v,{s:typeof v==='string'&&v.length>8?26:32,w:700,c:z?'#9fb3ba':INK})}).join(''))).join('')+K('bic','Only plasma holds bicarbonate, 22 to 32',820,838,T(500,842,'Only plasma has bicarbonate: 22–32',{s:30,w:700,c:'#2d78b8'}))},870);
V('bal',BI('เลือกตัวไหน','Which one'),'Choosing a crystalloid',()=>K('smt','15,802 ICU patients: balanced fluids did better',500,110,T(500,50,'15,802 ICU patients',{s:36,w:700})+tag(270,120,'balanced: LR, Plasma-Lyte',GRE)+tag(740,120,'normal saline',GRY)+T(500,176,'balanced: lower combined rate of death, new dialysis|or lasting kidney damage',{s:30}))
+L('M60 230H940',LIN,3)+[['lr','LR','least chloride by the text; best in bleeding pigs',GRE,'LR: best in large volume in swine'],['pl','Plasma-Lyte','brings magnesium; careful in renal failure',ORA,'Plasma-Lyte: magnesium, a plus and a risk'],['ns','Saline','one bag for everything; most chloride',GRY,'Saline: convenient but most chloride']].map(([k,t,s,c,cap],i)=>K(k,cap,190,290+i*76,tag(160,290+i*76,t,c,{w:220})+Tl(290,300+i*76,s,{s:30}))).join('')
+K('mix','LR and blood in one line: a rule, not a danger',600,580,bag(120,500,.62,'url(#qWa)','LR')+bbag(220,500,.62)+L('M120 630Q170 690 170 730M220 630Q170 690 170 730','#c0665a',7)+Tl(300,560,'LR has calcium, which binds citrate,',{s:30})+Tl(300,600,'so rules forbid mixing it with blood.',{s:30})+Tl(300,650,'Studies found no relevant harm.',{s:30,w:700,c:GRE}))+K('cos','They cost about the same: $3 a liter',700,710,Tl(300,710,'all cost about $3 a liter',{s:30})),740);
V('hts',BI('Hypertonic saline','Hypertonic saline'),'Same sodium, far less volume',()=>K('vol','1 L of saline, or 182 mL, or 120 mL',300,220,[['0.9%',1000,160],['5%',182,430],['7.5%',120,620]].map(([t,v,x])=>{const w=v===1000?200:v===182?92:76,h=v===1000?240:v===182?102:82;return R(x-w/2,330-h,w,h,'url(#qWa)','#2f7fb3',12,4)+T(x,376,t,{s:36,w:700})+T(x,414,v+' mL',{s:31})}).join('')+T(330,56,'to reach the same blood pressure',{s:31}))
+K('dra','Salt pulls water in from the other rooms',820,220,tank(720,120,250,200,{a:.45,b:.6,c:.95,lab:0,nr:2})+ar('M810 240H880',BLU,10)+ar('M880 280H950',BLU,10)+T(845,376,'draws water in',{s:30,w:700}))
+L('M60 460H940',LIN,3)+K('cal','After LR the wall is crowded with white cells',250,600,T(250,510,'after LR',{s:32,w:700,c:RED})+L('M100 600H400','#c0665a',130)+L('M100 600H400','#f6d0ca',116)+[[80,556],[140,560],[200,556],[270,562],[330,556],[400,562],[110,644],[180,642],[250,646],[320,642],[390,644]].map(([x,y])=>neu(x,y,17,{on:1})).join(''))+K('few','After hypertonic saline only a few',750,600,T(750,510,'after hypertonic saline',{s:32,w:700,c:GRE})+L('M600 600H900','#c0665a',130)+L('M600 600H900','#f6d0ca',116)+[[600,556],[780,560],[880,644]].map(([x,y])=>neu(x,y,17)).join(''))+T(500,710,'drawing of what the microscope showed',{s:25,c:GRY}),730);
V('roc',BI('การทดลอง ROC','The ROC trial'),'250 mL before the hospital: did it help?',()=>[['7.5% saline','73%',73,'#5caadb'],['7.5% + dextran','74.5%',74.5,'#7a4aa8'],['normal saline','74.4%',74.4,GRY]].map(([t,v,w,c],i)=>K('a'+i,['7.5% saline: 73% alive at 28 days','With dextran: 74.5%','Normal saline: 74.4%'][i],620,130+i*76,Tr(330,136+i*76,t,{s:31})+R(350,102+i*76,w*5.4,50,c,null,8)+Tl(364+w*5.4,138+i*76,v,{s:33,w:700}))).join('')+T(500,50,'alive at 28 days, 250 mL each',{s:33,w:700})
+K('sto','Stopped early: no difference in sight',500,410,tag(500,390,'stopped early for futility',RED,{s:34}))+K('har','No red cells in 24 h: more deaths with hypertonic',500,470,T(500,470,'and, without red cells in 24 h, more deaths with hypertonic saline',{s:30}))
+K('cri','Too small a dose, and never continued',500,580,Tl(80,550,'Critics: too little, prehospital only.',{s:31,w:700})+Tl(80,592,'Sodium reached just 147 mEq/L, against 140.',{s:31}))+K('eqv','250 mL acts like 2 L of saline',500,660,bag(120,620,.5,'#d9ecc4','')+T(200,680,'=',{s:52,w:700})+bag(270,620,.5,'url(#qWa)','')+bag(340,620,.5,'url(#qWa)','')+Tl(400,662,'250 mL acts like 2 L of saline,',{s:30})+Tl(400,702,'so the groups were not equal',{s:30})),740);
V('htb',BI('สมองบวม','The swollen brain'),'Hypertonic saline or mannitol?',()=>K('hts','Hypertonic saline: brain shrinks, BP rises',250,240,T(250,50,'hypertonic saline',{s:36,w:700,c:GRE})+A(250,180,1.3,brain())+[[120,150],[380,150],[130,240],[372,240]].map(([x,y],i)=>ar(`M${x<250?x+50:x-50} ${y}H${x<250?x-10:x+10}`,WAT,9)).join('')+T(250,340,'less swelling, more blood|volume, better flow',{s:30}))+L('M500 20V400',LIN,3)
+K('man','Mannitol: also dries out, lowers blood pressure',750,240,T(750,50,'mannitol',{s:36,w:700,c:ORA})+A(700,180,1.1,brain())+A(890,170,.7,kidney())+drop(890,290,1.1)+T(750,340,'less swelling, but water lost:|low pressure, kidney risk',{s:30}))
+L('M60 430H940',LIN,3)+K('sol','Sold as 3%, 5% and 23%; studied at 7.5%',300,530,[['3%',120],['5%',240],['23%',360]].map(([t,x])=>bag(x,460,.62,'#d9ecc4',t)).join('')+T(240,630,'sold in the US',{s:29})+bag(620,460,.62,'#e4e9ea','7.5%')+T(620,630,'studied',{s:29})+no(664,470,1)+Tl(720,530,'7.5% is not made|in the US',{s:29}))
+K('use','5%: 250 mL doses, check sodium after 500 mL',500,700,R(80,660,840,96,WHI,TEAL,16,4)+T(500,698,'5%: 250 mL at a time = sodium of 1645 mL of LR',{s:31,w:700})+T(500,738,'needs more than 500 mL? check the sodium first',{s:30}))+K('vei','Irritates veins: use a central vein',500,800,T(500,796,'hurts peripheral veins; a central vein is preferred',{s:30,c:RED})),820);
V('alb',BI('Albumin','Albumin'),'Small bottle, large effect',()=>K('mid','The usual 5% comes in a 500 mL bottle',150,280,R(85,120,130,230,'#ecc872','#7a5a12',14,4)+R(117,92,66,32,'#8ea2aa',null,6)+T(150,246,'5%',{s:36,w:700})+T(150,400,'500 mL',{s:33,w:700}))+K('sma','50 mL of 25% albumin',340,300,R(290,220,100,130,'#d9a441','#7a5a12',12,4)+R(310,196,60,28,'#8ea2aa',null,6)+T(340,296,'25%',{s:34,w:700})+T(340,400,'50 mL',{s:33,w:700}))+T(445,306,'≈',{s:60,w:700})+K('cry','2 to 2.5 L of crystalloid do the same',730,240,bag(570,110,1.15,'url(#qWa)','1 L')+bag(730,110,1.15,'url(#qWa)','1 L')+bag(880,110,1.15,'url(#qWa)','½ L',.4)+T(730,400,'2000 to 2500 mL',{s:33,w:700}))
+L('M60 450H940',LIN,3)+K('saf','SAFE study: 4% albumin as safe as saline',300,510,ok(90,500,1.1)+Tl(126,511,'SAFE trial: 4% albumin and saline, same deaths at 28 days',{s:30}))+K('ant','It calms inflammation, hardly affects clotting',300,564,ok(90,554,1.1)+Tl(126,565,'less inflammation, little effect on clotting',{s:30}))+K('cos','It costs about 30 times more than crystalloid',300,618,no(90,608,1.1)+Tl(126,619,'costs about 30 times as much as crystalloid',{s:30}))+K('sou','Taken from blood and heated to kill viruses',300,672,Tl(70,672,'made from blood, heat treated against viruses',{s:30})),700);
V('hes',BI('Colloid สังเคราะห์','Synthetic colloids'),'Starch and dextran',()=>K('mak','Starch comes from corn, sorghum or potato',180,170,E(120,150,34,70,'#f1cf74','#b98f3a',4)+L('M96 110h48M92 135h56M92 160h56M96 185h48','#b98f3a',3)+E(230,170,54,40,'#c79a6b','#7d5a36',4)+T(180,270,'from corn, sorghum,|potato starch',{s:29}))
+K('clo','They disturb clotting',500,170,bdrop(460,140,1.8)+bdrop(520,170,1.4)+L('M430 210L570 100',RED,8)+T(500,270,'weaker clots; dextran is|used to prevent clots',{s:29}))+K('kid','They settle in skin, liver and kidney',830,170,A(790,150,.9,kidney())+A(900,140,.6,liver())+T(830,270,'stays in skin,|liver, kidneys',{s:29}))
+L('M60 340H940',LIN,3)+K('sep','Severe sepsis: more deaths and dialysis',500,420,T(500,400,'Severe sepsis, starch 130/0.4 against Ringer acetate',{s:31,w:700})+T(500,446,'more deaths by day 90, more dialysis',{s:35,w:700,c:RED}))+K('con','Concentrated 10% starch: kidney injury, death',500,510,T(500,506,'10% starch in severe sepsis: death, kidney injury, dialysis',{s:30}))+K('max','Upper limit 33 to 55 mL/kg a day',300,580,tag(270,580,'at most 33–55 mL/kg a day',ORA))+K('non','No colloid is proven better than crystalloid',760,580,tag(730,580,'no colloid proven best',GRY)),630);
V('hbo',BI('Hb นอกเซลล์','Free hemoglobin'),'Can hemoglobin work without its cell?',()=>K('ide','The ideal: carries oxygen, fits all, keeps long',500,90,T(500,50,'The ideal substitute',{s:36,w:700})+['carries O₂','fits every|blood type','few side|effects','keeps|long','stays in|the blood','affordable'].map((t,i)=>R(24+i*160,76,152,92,GRL,GRE,12,3)+T(100+i*160,t.includes('|')?114:132,t,{s:26,w:700})).join(''))
+K('fre','Out of its cell, hemoglobin is toxic',210,340,rbc(130,310,56)+L('M160 270L200 360M150 262L176 284','#8a1d1d',5)+[[240,280],[280,320],[230,350],[290,370]].map(([x,y])=>A(x,y,1,O(-8,-8,9,RED)+O(8,-8,9,RED)+O(-8,8,9,'#8a1d1d')+O(8,8,9,'#8a1d1d'))).join('')+T(210,440,'free hemoglobin',{s:31,w:700}))
+K('no','It mops up nitric oxide, so vessels clamp down',560,310,O(440,270,26,'#5f8f7e',WHI,3)+T(440,281,'NO',{s:26,c:WHI,w:700})+ar('M410 290L320 320',INK,6)+L('M480 340H640','#8e1f1f',56)+L('M480 340H640','#f3b7b1',14)+T(560,440,'vessels tighten',{s:31,w:700}))+K('kid','And it harms the kidney',850,310,A(840,310,.9,kidney())+T(850,440,'kidney damage',{s:31,w:700}))
+K('fix','Fixes: link it, chain it, or wrap it',500,560,[['cross-linked',180,A(180,540,1.4,O(-8,-8,9,RED)+O(8,-8,9,RED)+O(-8,8,9,RED)+O(8,8,9,RED)+L('M-8 -8L8 8M8 -8L-8 8',YEL,4))],['polymerized',500,[0,1,2,3,4].map(i=>A(420+i*40,540+(i%2)*14,1,O(-8,-8,9,RED)+O(8,-8,9,RED)+O(-8,8,9,RED)+O(8,8,9,RED))).join('')+L('M428 542L452 552M470 552L492 542M508 542L532 552M550 552L572 542',YEL,5)],['in a liposome',820,O(820,540,44,'#fdf3df','#c9a441',7)+[[806,528],[834,532],[818,556]].map(([x,y])=>O(x,y,10,RED)).join('')]].map(([t,x,s])=>s+T(x,626,t,{s:30,w:700})).join('')),650);
V('hb2',BI('ผลิตภัณฑ์','The products'),'Hemoglobin products so far',()=>[['dcl','HemAssist','human, cross-linked','28-day deaths 47% against 25%: stopped',RED,'HemAssist: trial stopped for more deaths'],['hem','Hemopure','cow, polymerized','3 years at room temperature; heart risk',ORA,'Hemopure: stable, but heart risk'],['o2l','HemO2life','sea worm, giant molecule','binds 156 O₂; approved for organ storage in Europe',GRE,'HemO2life: preserves donor organs'],['met','16 trials together','','more myocardial infarction and death',RED,'16 trials: more infarcts and deaths']].map(([k,a,b,c,co,cap],i)=>K(k,cap,140,70+i*120,R(40,20+i*120,920,106,WHI,co,16,4)+[tet(100,74,1.9,1),[0,1,2].map(j=>tet(74+j*27,196+(j%2)*10,.95)).join('')+L('M82 198L94 204M108 204L120 198',YEL,5),L('M66 330q10 -34 20 -14t18 6t18 -4t16 -22','#8e4a3a',15)+L('M66 330q10 -34 20 -14t18 6t18 -4t16 -22','#c98672',9),A(100,442,.32,heart())+no(130,416,.75)][i]+Tl(164,66+i*120,a,{s:34,w:700,c:co})+Tr(930,64+i*120,b,{s:28,c:GRY})+Tl(164,106+i*120,c,{s:30}))).join('')
+K('src','Two old units make one; bacteria need 750 L',500,560,Tl(60,550,'Sources: 2 outdated units for 1; cow or pig blood;',{s:30})+Tl(60,590,'or 750 L of E. coli culture for 1 unit',{s:30}))+K('who','Still wanted where no red cells can be had',500,650,tag(500,650,'for remote care, combat, or refusal of blood',TEAL,{s:32})),690);
V('pfc',BI('PFC','PFC'),'Breathing a liquid',()=>K('mou','1966: a mouse breathes under liquid',220,240,R(70,40,300,410,'url(#qGl)','#7f97a0',22,6)+R(80,90,280,350,'#bfe3ea',null,16)+A(220,280,1,E(0,0,58,88,'#f4f1ec','#a9a39a',4)+E(0,-104,40,42,'#f4f1ec','#a9a39a',4)+O(-32,-138,18,'#eac5bd','#a9a39a',3)+O(32,-138,18,'#eac5bd','#a9a39a',3)+O(-13,-110,5,INK)+O(13,-110,5,INK)+O(0,-90,6,'#d98f86')+L('M-46 -30L-74 -46M46 -30L74 -46M-34 70L-54 98M34 70L54 98','#eac5bd',11)+L('M0 88Q30 130 70 118','#eac5bd',8))+[[120,160],[136,200],[320,180],[306,230]].map(([x,y])=>O(x,y,9,'none',WHI,3)).join('')+T(220,500,'a mouse lives while|submerged, 1966',{s:30}))
+(()=>{const c=chart(500,80,420,300,0,600,0,24);return c.axis([[100,'100'],[500,'500']],[],'PO₂','oxygen carried')+K('hb','Hemoglobin: full at normal air',c.X(120),c.Y(19.6),c.cur([[0,0],[14,3],[28,9],[45,14.6],[70,18],[110,19.5],[200,20],[400,20.3],[600,20.4]],RED,9)+T(c.X(330),c.Y(22),'hemoglobin: full early',{s:30,c:RED,w:700}))+K('lin','PFC: a straight line, so it needs high FiO₂',c.X(420),c.Y(9),c.line([[0,0],[600,13]],TEM,9)+T(c.X(420),c.Y(2),'PFC: needs high FiO₂',{s:30,c:TEM,w:700}))+sch(920,70)})()
+K('emu','It will not mix with water, so it is emulsified',500,590,[0,1,2,3,4,5].map(i=>O(500+i*34,560+(i%2)*22,13,'#8fd0d8','#2a8088',3)).join('')+Tl(730,560,'needs an|emulsion',{s:30}))+K('oxy','Oxygent: less transfusion, more harm',500,680,Tl(60,664,'Oxygent: transfusion 16% against 26%,',{s:31,w:700})+Tl(60,706,'but serious adverse events 32% against 21%; possible strokes; halted',{s:29,c:RED})),730);
V('fdp',BI('Plasma แห้ง','Dried plasma'),'Plasma without a freezer',()=>K('ww2','World War II: from many donors, spread hepatitis',190,190,R(90,70,90,190,'#8ea2aa','#4b5b61',10,4)+E(135,70,45,14,'#c9d2d8','#4b5b61',3)+R(200,90,80,170,'url(#qGl)','#7f97a0',14,4)+R(206,160,68,94,'#ecd08a',null,10)+T(185,310,'World War II:|pooled, spread hepatitis',{s:29}))
+K('mak','Today: freeze-dried or spray-dried, made safe',500,170,L('M420 90l40 40m0 -40l-40 40M440 82v56M412 110h56','#5caadb',7)+T(440,190,'freeze dry',{s:28})+ar('M530 90Q570 120 540 160',ORA,8)+T(570,190,'spray dry',{s:28})+T(500,310,'pathogens reduced,|no refrigeration',{s:29}))+K('mix','Add water, ready in under 3 minutes',820,170,bag(760,70,.8,'#ecd08a','')+drop(830,110,1.1)+clock(890,170,46)+T(820,310,'French: 200 mL water,|under 3 minutes',{s:29,w:700}))
+L('M60 380H940',LIN,3)+K('fra','France: 10 donors, any blood type, 2 years',250,450,Tl(60,440,'France',{s:34,w:700,c:BLU})+Tl(60,482,'up to 10 donors, fits all blood types,',{s:29})+Tl(60,518,'2 years on the shelf',{s:29}))+K('ger','Germany: one donor, over 500,000 units',700,450,Tl(560,440,'Germany',{s:34,w:700,c:GLD})+Tl(560,482,'one donor, over 500,000 units,',{s:29})+Tl(560,518,'4–25°C for 12 months',{s:29}))
+K('usa','No FDA-approved product in the US yet',500,590,tag(500,586,'no FDA-approved product in the US yet',GRY,{s:31}))+K('pig','In pigs it worked as well as plasma',500,650,T(500,650,'after 60% blood loss in pigs: as good as thawed plasma',{s:30})),680);
V('nov',BI('แห้งทุกอย่าง','Everything dried'),'Dried cells and new fuels',()=>K('rbc','Dried red cells: about a week, with trehalose',180,170,[[120,130],[180,110],[230,150],[150,180],[210,200]].map(([x,y])=>P(blob(x,y,26,9,.4,x),'#a8323a','#6d1520',3)).join('')+T(180,280,'dried red cells:|about 1 week',{s:29}))+K('plt','Dried platelets: work for only 4 to 6 hours',500,170,[[440,130],[500,160],[560,130],[470,200],[540,205]].map(([x,y],i)=>plt(x,y,24,i+4)).join('')+T(500,280,'dried platelets:|work 4–6 h',{s:29}))+K('fro','Frozen platelets: −80°C, up to 10 years',820,170,R(750,90,140,130,'#dfeef3','#2e4750',14,5)+plt(800,150,24,3)+plt(845,165,20,8)+T(820,280,'frozen platelets|10 years at −80°C',{s:29}))
+L('M60 360H940',LIN,3)+K('fue','Swap lactate for ketone or pyruvate',300,460,ion('Lac',130,440,44)+ar('M190 440H280',INK,8)+tag(390,410,'ketone',GRE,{w:170})+tag(390,474,'pyruvate',GRE,{w:170})+Tl(500,436,'less inflammation, protects|the brain (animals)',{s:30}))+K('who','The dream: whole blood grown from stem cells',500,590,bbag(120,530,.7)+Tl(200,590,'the final aim: man-made whole blood, decades away',{s:31,w:700})),680);
V('hda',BI('เปิดยีนให้รอด','Genes for survival'),'Drugs that help cells survive shock',()=>{const nuc=(x,cl,t,c)=>L(`M${x-150} 170Q${x-100} 110 ${x-50} 170T${x+50} 170T${x+150} 170`,BLU,7)+[-100,0,100].map(d=>O(x+d,170,cl,'#e6b85c','#9a6a00',4)+(cl<34?[-1,1].map(q=>O(x+d+q*16,170-34,7,GRE)).join(''):'')).join('')+T(x,270,t,{s:31,w:700,c});
 return K('off','Shock: histone acetylation loses its balance',240,170,nuc(240,44,'shock: acetyl lost',RED))+ar('M420 170H560',GRE,10)+T(490,140,'valproic acid',{s:29,w:700,c:GRE})+K('on','HDAC inhibitor: acetyl groups come back',750,170,nuc(750,28,'acetyl back',GRE))
 +K('pig','Pigs, 60% blood loss, no resuscitation',500,420,T(500,340,'pigs after 60% blood loss, early survival',{s:32,w:700})+[['fresh whole blood',100,RED],['valproic acid, no fluid',86,GRE],['nothing',25,GRY]].map(([t,v,c],i)=>Tr(380,396+i*62,t,{s:30})+R(400,364+i*62,v*4.6,46,c,null,8)+Tl(414+v*4.6,398+i*62,v+'%',{s:32,w:700})).join(''))
 +K('est','Estrogen and progesterone: large trials failed',500,620,no(90,606,1.1)+Tl(126,617,'estrogen, progesterone: good in animals, no benefit in brain injury trials',{s:27}))+K('not','Most are not in clinical use for shock yet',500,674,T(500,674,'most are not yet in clinical use for resuscitation',{s:30,c:GRY}))},700);
topic('units',['meq'],1,[
['b','{}mEq/L นับจำนวนประจุ ฝั่งบวกต้องเท่ากับฝั่งลบเสมอ','{meq:meq}mEq/L counts electrical charges, and plus must always equal minus.'],
['b','{}mOsm/L นับจำนวนอนุภาคที่ดึงน้ำ ไม่เกี่ยวกับขนาด','{meq:osm}mOsm/L counts the particles that pull water, whatever their size.'],
['n','{}NaCl แตกเป็น 2 อนุภาค {}sodium sulfate ได้ 3 {}ส่วน glucose ไม่แตกตัวจึงนับเป็น 1','{meq:nac}NaCl splits into 2 particles, {meq:na2}sodium sulfate into 3, {meq:glu}and glucose does not split, so it counts as 1.']]);
topic('nsac',['nsa'],1,[
['b','{}ปกติ chloride กับ bicarbonate ปรับสวนทางกันเพื่อให้ประจุสมดุล {}ให้ normal saline มาก ๆ chloride ขึ้น bicarbonate จึงลง เกิด hyperchloremic acidosis','{nsa:nor}Chloride and bicarbonate move in opposite directions to keep charges balanced. {nsa:aci}Large volumes of saline raise chloride and dilute bicarbonate, giving hyperchloremic acidosis.'],
['b','{}เป็นแบบ non-anion-gap','{nsa:gap}It is a non-anion-gap acidosis.'],
['n','{}ถ้ากรดมากจริง ๆ หัวใจบีบแย่ลง ตอบสนองต่อ inotrope น้อยลง และการแข็งตัวเสีย','{nsa:eff}When extreme, acidosis weakens the heart, blunts inotropes and disturbs clotting.'],
['n','{}แต่ saline เหมาะมากกับคนอาเจียนที่มี contraction alkalosis','{nsa:vom}Saline is ideal, though, for vomiting patients with contraction alkalosis.']]);
topic('compo',['t12'],'Table 33.12',[
['b','{}Normal saline มี sodium 154 {}และ chloride 154 mEq/L ไม่มีอย่างอื่นเลย','{t12:na}Normal saline has sodium 154 {t12:cl}and chloride 154 mEq/L and nothing else.'],
['b','{}LR มี sodium 130, chloride 109, {}potassium 4, {}calcium 3 {}และ lactate 28','{t12:na}LR has sodium 130 and chloride 109, {t12:k}potassium 4, {t12:ca}calcium 3 {t12:lac}and lactate 28.'],
['b','{}Plasma-Lyte A กับ Normosol มี sodium 140, chloride 98, {}magnesium 3 {}และ gluconate 23','{t12:cl}Plasma-Lyte A and Normosol have sodium 140 and chloride 98, {t12:mg}magnesium 3 {t12:glu}and gluconate 23.'],
['n','{}pH ของ saline ต่ำสุด คือ 5.4 ถึง 7.0 {}LR มี osmolarity ต่ำสุดคือ 273','{t12:ph}Saline is the most acid, at 5.4 to 7.0. {t12:os}LR has the lowest osmolarity, 273.'],
['n','{}ไม่มีตัวไหนมี bicarbonate เหมือน plasma','{t12:bic}None holds bicarbonate as plasma does.']]);
topic('balan',['bal'],1,[
['b','{}ในผู้ป่วย ICU 15,802 คน กลุ่มที่ได้ balanced crystalloid มีผลรวมของการตาย การเริ่มฟอกไต และไตทำงานผิดปกติต่อเนื่อง น้อยกว่ากลุ่ม normal saline','{bal:smt}In 15,802 ICU patients, balanced crystalloids gave less of the combined outcome of death, new renal replacement and lasting renal dysfunction than normal saline.'],
['n','{}LR ให้ผลดีที่สุดในหมูที่เสียเลือดและได้น้ำมาก {}Plasma-Lyte ทำให้เป็นกรดน้อยกว่า saline และมี magnesium ช่วยลดการเสริม แต่ต้องระวังในคนไตวาย {}Saline สะดวกเพราะใช้ถุงเดียวได้ทุกงาน','{bal:lr}LR did best in bleeding swine given large volumes. {bal:pl}Plasma-Lyte causes less acidosis than saline and brings magnesium, which saves replacement but needs care in renal failure. {bal:ns}Saline is convenient: one fluid for everything.'],
['b','{}LR มี calcium ซึ่งจับ citrate ได้ จึงมีข้อห้ามไม่ให้ใช้สายร่วมกับเลือด แต่การศึกษาไม่พบผลเสียที่สำคัญ','{bal:mix}LR holds calcium, which can bind citrate, so policy forbids sharing a line with blood. Studies found no relevant side effects.'],
['n','{}ทั้งสามชนิดราคาใกล้กัน ราว 3 ดอลลาร์ต่อลิตร','{bal:cos}All three cost about the same, near $3 a liter.'],
['n','{}ถ้าใช้เป็นน้ำประจำวันไม่กี่ลิตรในคนที่ไตไม่วาย Plasma-Lyte หรือ Normosol อาจดีกว่า LR และ saline','{bal:pl}For a few liters of daily maintenance without renal failure, Plasma-Lyte or Normosol may be better than LR or saline.']]);
topic('htsal',['hts'],'Figure 33.17+',[
['b','{}Sodium คือตัวกำหนดปริมาตรในหลอดเลือด ถ้า sodium เท่ากัน ใช้ปริมาตรน้อยกว่ามากก็ได้ผลเท่ากัน {}saline 1 ลิตร เทียบได้กับ 5% แค่ 182 mL หรือ 7.5% แค่ 120 mL','{hts:vol}Sodium sets the volume in the vessels. With the same sodium load, far less fluid does the job: {hts:vol}1 liter of saline equals 182 mL at 5% or 120 mL at 7.5%.'],
['b','{}เพราะเกลือดึงน้ำจากในเซลล์และระหว่างเซลล์เข้ามา','{hts:dra}The salt draws water in from the cells and the space between them.'],
['n','{}หลังให้ LR มี white cell เกาะผนังหลอดเลือดเต็มไปหมด {}หลังให้ hypertonic saline เหลือแค่ไม่กี่ตัว','{hts:cal}After LR, white cells crowd the vessel wall. {hts:few}After hypertonic saline only a few remain.'],
['n','{}การกดภูมิคุ้มกันนี้อาจเป็นคุณหรือโทษ ขึ้นกับว่าใช้เมื่อไร','{hts:few}This damping of immunity can help or harm, depending on when it is used.']]);
topic('roct',['roc'],1,[
['b','{}การทดลอง ROC ให้ 250 mL ก่อนถึงโรงพยาบาล รอดที่ 28 วันเกือบเท่ากัน คือ 7.5% saline 73% {}แบบผสม dextran 74.5% {}และ normal saline 74.4%','{roc:a0}The ROC trial gave 250 mL before the hospital. Survival at 28 days was nearly the same: 73% with 7.5% saline, {roc:a1}74.5% with added dextran {roc:a2}and 74.4% with normal saline.'],
['b','{}จึงหยุดก่อนกำหนด เพราะผลไม่น่าจะต่าง {}และเพราะในคนที่ไม่ได้รับ red cell ใน 24 ชั่วโมงแรก กลุ่ม hypertonic ตายมากกว่า','{roc:sto}It was stopped early for futility, {roc:har}and because those given no red cells in the first 24 hours died more often with hypertonic saline.'],
['n','{}ผู้วิจารณ์บอกว่าขนาดน้อยไป sodium ขึ้นแค่ 147 เทียบกับ 140 mEq/L {}และ 250 mL ของ hypertonic เท่ากับ saline ราว 2 ลิตร สองกลุ่มจึงไม่ได้รับน้ำเท่ากัน','{roc:cri}Critics say the dose was too small, with sodium at 147 against 140 mEq/L. {roc:eqv}And 250 mL acts like about 2 liters of saline, so the groups were not given equal resuscitation.']]);
topic('htsbr',['htb'],1,[
['b','{}ในสมองบวม hypertonic saline ลดความดันในกะโหลก และเพิ่มปริมาตรเลือด ความดัน และเลือดไปสมองไปพร้อมกัน','{htb:hts}In brain swelling, hypertonic saline lowers intracranial pressure while raising blood volume, blood pressure and cerebral flow.'],
['b','{}Mannitol ก็ลดบวมได้ แต่ขับน้ำออก ในผู้ป่วย polytrauma ที่ความดันต่ำอยู่แล้วอาจยิ่งต่ำลง และเสี่ยงต่อ renal failure','{htb:man}Mannitol also reduces swelling but drives water out. In a hypotensive polytrauma patient it can worsen hypotension, and it carries a risk of renal failure.'],
['n','{}ในสหรัฐมีขาย 3%, 5% และ 23% แต่การทดลองในคนใช้ 7.5% ซึ่งไม่มีขาย','{htb:sol}The US sells 3%, 5% and 23%, yet the human trials used 7.5%, which is not available.'],
['b','{}วิธีใช้ในผู้ป่วย trauma คือ 5% ครั้งละ 250 mL ถ้าจะให้เกิน 500 mL ให้เช็ก sodium ก่อน {}ให้ทางหลอดเลือดดำใหญ่ดีกว่า เพราะระคายเส้นเล็ก','{htb:use}In trauma give 5% in 250-mL doses, and check sodium if more than 500 mL is needed. {htb:vei}A central vein is preferred, because it irritates peripheral veins.']]);
topic('album',['alb'],'Figure 33.18',[
['b','{}Albumin 25% แค่ 50 mL {}ให้ผลเท่ากับ crystalloid ราว 2000 ถึง 2500 mL จึงพกพาง่ายมาก {}ขวดเล็กกว่า albumin 5% ที่มาเป็นขวด 500 mL','{alb:sma}Just 50 mL of 25% albumin {alb:cry}acts like about 2000 to 2500 mL of crystalloid, so it is easy to carry. {alb:mid}Albumin at 5% comes in a much larger 500-mL bottle.'],
['b','{}SAFE study พบว่า albumin 4% ปลอดภัยเท่า saline การตายที่ 28 วันไม่ต่างกัน','{alb:saf}The SAFE study found 4% albumin as safe as saline, with the same mortality at 28 days.'],
['n','{}ข้อดีคืออักเสบน้อยกว่า และแทบไม่กระทบการแข็งตัว {}ข้อเสียคือแพงกว่า crystalloid ราว 30 เท่า','{alb:ant}It inflames less and hardly affects clotting. {alb:cos}It costs about 30 times as much as crystalloid.'],
['n','{}สกัดจากเลือดและใช้ความร้อนกำจัดไวรัส','{alb:sou}It is separated from blood and heat treated to prevent viral transmission.']]);
topic('starch',['hes'],1,[
['b','{}Hetastarch ทำจากแป้ง {}รบกวนการแข็งตัว ส่วน dextran ใช้กัน clot หลังผ่าตัดหลอดเลือดอยู่แล้ว','{hes:mak}Hetastarch is made from plant starch. {hes:clo}It disturbs clotting, and dextran is even used to prevent clots after vascular surgery.'],
['b','{}ใน severe sepsis คนที่ได้ starch 130/0.4 ตายที่วันที่ 90 มากกว่าและต้องฟอกไตมากกว่ากลุ่ม Ringer acetate {}ชนิด 10% ก็สัมพันธ์กับการตายและไตเสีย','{hes:sep}In severe sepsis, starch 130/0.4 brought more deaths by day 90 and more renal replacement than Ringer acetate. {hes:con}The 10% kind is linked to death and kidney injury too.'],
['n','{}มันสะสมในผิวหนัง ตับ และไต {}จึงจำกัดไว้ที่ 33 ถึง 55 mL/kg ต่อวัน','{hes:kid}It builds up in skin, liver and kidney, {hes:max}so the daily limit is 33 to 55 mL/kg.'],
['b','{}ยังไม่มีหลักฐานว่า colloid ตัวไหนดีกว่ากัน หรือดีกว่า crystalloid','{hes:non}No colloid has been shown to be better than another, or better than crystalloid.']]);
topic('hboc',['hbo'],1,[
['b','{}สารทดแทนเลือดต้องพาออกซิเจนได้ เข้าได้กับทุกกรุ๊ป เก็บได้นาน และราคาไม่แพง','{hbo:ide}A blood substitute must carry oxygen, suit every blood type, keep for a long time and be affordable.'],
['b','{}แต่ hemoglobin ที่อยู่นอกเซลล์เป็นพิษ {}มันจับ nitric oxide จนหลอดเลือดหดตัว {}และทำร้ายไต','{hbo:fre}Out of its cell, hemoglobin is toxic. {hbo:no}It takes up nitric oxide, so vessels tighten, {hbo:kid}and it harms the kidney.'],
['n','{}แก้โดยเชื่อมโมเลกุล ต่อเป็นสาย หรือห่อด้วย liposome','{hbo:fix}The fixes are to cross-link it, join it into chains or wrap it in a liposome.'],
['n','{}รุ่นที่สองแก้เรื่องอายุสั้นและพิษต่อไตได้แล้ว แต่ยังมี free radical, methemoglobin และผลต่อภูมิคุ้มกัน','{hbo:fix}Second-generation products solved the short life and kidney toxicity, but free radicals, methemoglobin and immune effects remain.']]);
topic('hbocp',['hb2'],1,[
['b','{}HemAssist ถูกหยุดการทดลอง เพราะตายที่ 28 วัน 47% เทียบกับ 25%','{hb2:dcl}The HemAssist trial was stopped: 28-day mortality was 47% against 25%.'],
['n','{}Hemopure ทำจากเลือดวัว เก็บที่อุณหภูมิห้องได้ 3 ปี แต่อาจทำให้หัวใจขาดเลือด {}HemO2life จากหนอนทะเล จับออกซิเจนได้ 156 โมเลกุล ใช้ถนอมอวัยวะบริจาคในยุโรป','{hb2:hem}Hemopure, from cow blood, keeps 3 years at room temperature but may cause myocardial infarction. {hb2:o2l}HemO2life, from a sea worm, binds 156 oxygen molecules and is approved in Europe for organ preservation.'],
['b','{}รวม 16 การทดลอง เพิ่ม myocardial infarction และการตาย','{hb2:met}Across 16 trials these products raised myocardial infarction and death.'],
['n','{}แหล่ง hemoglobin มีจำกัด เลือดหมดอายุ 2 units ทำได้ 1 {}แต่ผลิตภัณฑ์เหล่านี้ยังมีประโยชน์ในที่ที่ไม่มีเลือด หรือผู้ป่วยไม่รับเลือด','{hb2:src}Sources are limited: 2 outdated human units make 1. {hb2:who}The products could still help where there are no red cells or when a patient refuses blood.']]);
topic('pfcs',['pfc'],'Figure 33.19+',[
['b','{}ปี 1966 มีภาพหนูจมอยู่ใน perfluorocarbon แต่ยังหายใจได้ เพราะของเหลวนี้ละลายออกซิเจนและ CO₂ ได้มากกว่า plasma','{pfc:mou}In 1966 pictures showed a mouse living submerged in perfluorocarbon. The liquid dissolves more oxygen and CO₂ than plasma.'],
['b','{}ปัญหาแรกคือไม่ผสมกับน้ำ ต้องทำเป็น emulsion {}ปัญหาที่สองคือพาออกซิเจนเป็นเส้นตรงตาม PO₂ ต้องใช้ FiO₂ สูง {}ต่างจาก hemoglobin ที่เต็มตั้งแต่ระดับอากาศปกติ','{pfc:emu}The first problem: it does not mix with water and must be emulsified. {pfc:lin}The second: it carries oxygen in a straight line with PO₂, so it needs a high FiO₂, {pfc:hb}while hemoglobin is full at normal air.'],
['b','{}Oxygent ลดการให้เลือดจาก 26% เหลือ 16% แต่ผลข้างเคียงรุนแรง 32% เทียบกับ 21% และอาจเพิ่ม stroke จึงหยุดพัฒนา','{pfc:oxy}Oxygent cut transfusion from 26% to 16%, but serious adverse events were 32% against 21% and strokes possibly rose, so studies were halted.']]);
topic('dryp',['fdp'],'Figure 33.20+',[
['b','{}Plasma แห้งใช้ตั้งแต่สงครามโลกครั้งที่สอง แต่รวมจากหลายคนและไม่ได้ตรวจเชื้อ จึงแพร่ hepatitis','{fdp:ww2}Dried plasma was used in World War II, but it was pooled and unscreened, so it spread hepatitis.'],
['b','{}ปัจจุบันลดเชื้อได้แล้ว ไม่ต้องแช่เย็น {}ของฝรั่งเศสผสมน้ำ 200 mL ใช้ได้ในไม่ถึง 3 นาที','{fdp:mak}Today pathogens are reduced and no refrigeration is needed. {fdp:mix}The French product is ready in under 3 minutes with 200 mL of water.'],
['n','{}แบบฝรั่งเศสรวมจากไม่เกิน 10 คน ใช้ได้ทุกกรุ๊ป เก็บได้ 2 ปี {}แบบเยอรมันมาจากคนเดียว ใช้ไปแล้วกว่า 500,000 units โดยไม่มีปัญหาผิดปกติ','{fdp:fra}The French kind comes from up to 10 donors, suits any blood type and keeps 2 years. {fdp:ger}The German kind comes from one donor, and over 500,000 units have been used without unusual adverse effects.'],
['n','{}ในหมูที่เสียเลือด 60% ได้ผลเท่า plasma ปกติ {}แต่ในสหรัฐยังไม่มีตัวที่ FDA รับรอง','{fdp:pig}In pigs after a 60% blood loss it worked as well as thawed plasma. {fdp:usa}The US still has no FDA-approved product.']]);
topic('novel',['nov','hda'],1,[
['n','{}กำลังพัฒนา red cell แห้งที่เก็บได้ราวสัปดาห์ {}platelet แห้งที่ออกฤทธิ์ 4 ถึง 6 ชั่วโมง {}และ platelet แช่แข็งที่ −80°C เก็บได้ถึง 10 ปี','{nov:rbc}In development: dried red cells that keep about a week, {nov:plt}dried platelets that work for about 4 to 6 hours, {nov:fro}and platelets frozen at −80°C that keep up to 10 years.'],
['n','{}เปลี่ยน lactate เป็น ketone หรือ pyruvate ลดการอักเสบในสัตว์','{nov:fue}Replacing lactate with ketones or pyruvate lowers inflammation in animals.'],
['b','{}อีกทางคือใช้ยาช่วยให้เซลล์รอด Shock ทำให้ acetylation ของ histone เสียสมดุล {}HDAC inhibitor เช่น valproic acid แก้กลับได้','{hda:off}Another path is drugs that help cells survive. Shock upsets the balance of acetyl groups on histones. {hda:on}HDAC inhibitors such as valproic acid can reverse this.'],
['b','{}ในหมูที่เสียเลือด 60% กลุ่ม valproic acid โดยไม่ให้น้ำเลย รอดช่วงต้น 86% เทียบกับ 25% ถ้าไม่รักษา และ 100% ถ้าได้ whole blood','{hda:pig}In pigs after 60% blood loss, valproic acid without any fluid gave 86% early survival, against 25% untreated and 100% with fresh whole blood.'],
['n','{}Estrogen และ progesterone ได้ผลในสัตว์ แต่การทดลองใหญ่ในสมองบาดเจ็บไม่ได้ผล {}ยาส่วนใหญ่ยังไม่ได้ใช้จริงในการ resuscitate','{hda:est}Estrogen and progesterone worked in animals, but large trials in brain injury failed. {hda:not}Most of these agents are not yet in clinical use for resuscitation.']]);
// ==== perioperative fluid: water, osmosis, maintenance, volume status, adrenal, ADH (pages 255-258)
V('bw',BI('น้ำในตัว','Body water'),'Where the water is',()=>K('tot','Water is 50 to 70% of body weight',150,330,A(150,690,.82,man({bare:1}))+T(150,740,'50–70% of weight',{s:32,w:700}))
+tank(330,150,620,330,{a:.8,b:.8,c:.8})+K('icf','In the cells: 30 to 40% of weight, two-thirds',500,300,T(500,270,'30–40%',{s:44,w:700})+T(500,316,'of body weight',{s:28})+T(500,356,'2/3 of the water',{s:28}))+K('ivf','In the vessels: 5 to 7% of weight',890,330,T(884,262,'5–7%',{s:32,w:700}))+K('isf','Between the cells: lymph carries it back',752,420,P('M720 110Q780 60 860 110','none','#7a9a4a',8)+T(780,60,'lymph returns it',{s:28,c:'#5f7d33',w:700}))
+K('who','More in lean people, males, very young and old',640,620,T(640,596,'more water: lean, male, very young or old',{s:30,w:700})+T(640,636,'less water: more fat',{s:30}))+K('mea','Volume can be measured, the goal is unknown',640,700,T(640,690,'blood volume can be measured with a tracer,|but nobody knows the right target',{s:28,c:GRY})),760);
V('ino',BI('ในเซลล์กับนอกเซลล์','Inside and outside'),'Potassium inside, sodium outside',()=>P('M300 90H700Q790 90 790 180V470Q790 560 700 560H300Q210 560 210 470V180Q210 90 300 90Z','#fdeadf','#c0806a',12)+T(500,60,'cell',{s:34,w:700})
+K('in','Inside: potassium, magnesium, phosphate',400,330,ion('K',310,190,40)+ion('K',420,170,40)+ion('K',360,280,40)+ion('Mg',500,240,36)+ion('PO4',330,390,36)+ion('PO4',440,350,36)+ion('Prot',540,430,42)+ion('Prot',420,470,42))
+K('out','Outside: sodium, chloride, bicarbonate',900,250,ion('Na',900,140,40)+ion('Na',870,260,40)+ion('Na',940,360,40)+ion('Cl',90,180,38)+ion('Cl',130,320,38)+ion('HCO3',80,430,38)+ion('Na',120,540,40)+ion('Cl',900,480,38))
+K('pum','A pump burns ATP to keep them apart',770,330,O(790,330,48,YEL,INK,4)+T(790,341,'ATP',{s:28,w:700})+ar('M700 296H870','#e8761a',9)+ar('M880 366H700','#7a4aa8',9))+K('wat','Water crosses freely, toward more particles',500,640,ar('M400 640H600',WAT,14,{e:1})+T(500,696,'water crosses freely, so it follows sodium',{s:31,w:700,c:BLU}))+K('osm','About 290 to 310 mOsm on both sides',500,740,T(500,742,'about 290–310 mOsm',{s:30})),760);
V('onc',BI('Oncotic pressure','Oncotic pressure'),'Protein holds water in the vessel',()=>R(0,80,1000,220,'#fbe3df',null,0)+endo(0,310,1000,7,{t:18,gap:[3]})+R(0,330,1000,160,'#eaf3f7',null,0)+K('pro','Plasma proteins are too big to leave',300,190,[[120,150],[230,230],[330,140],[640,220],[760,140],[880,220]].map(([x,y])=>ion('Prot',x,y,38)).join('')+T(500,60,'vessel',{s:32,w:700,c:RED}))
+K('pul','They pull water back in',500,310,ar('M500 440V230',WAT,14)+drop(450,430,1)+drop(550,430,1)+T(500,540,'colloid osmotic pressure',{s:34,w:700,c:BLU}))+K('sod','Sodium level does not show the volume',500,620,T(500,610,'a low or high sodium says nothing about volume:',{s:30})+T(500,650,'either can come with a severe deficit',{s:30,w:700})),680);
V('soc',BI('ลูกบอลกับเม็ดทราย','Ball and sand'),'Why packed cells push water out',()=>K('bal','One red cell counts as one particle',220,190,O(200,190,110,WHI,INK,5)+P('M200 130l42 30l-16 50h-52l-16 -50Z',INK)+L('M200 130V84M242 160L290 140M226 210L262 256M174 210L138 256M158 160L110 140',INK,5)+T(200,350,'red cell: 1 particle',{s:32,w:700}))
+K('san','One grain of protein also counts as one',500,200,O(500,196,7,'#b08a4e')+T(500,350,'protein: 1 particle',{s:32,w:700}))+K('man','So plasma holds far more particles',800,200,[...Array(70)].map((_,i)=>O(720+(i*37)%180,110+(i*53)%170,6,'#b08a4e')).join('')+T(810,350,'a stadium of sand|holds many more',{s:30}))
+L('M60 430H940',LIN,3)+K('prb','PRBC: hematocrit 60 to 70% but few particles',280,560,tank(80,470,380,170,{a:.7,b:.72,c:.95,lab:0,nr:5})+bbag(400,430,.35)+ar('M400 560H330',BLU,11)+T(270,700,'after packed cells, water moves out',{s:30,w:700}))+K('why','More pressure inside, less pull',740,580,T(740,540,'more pressure inside,',{s:31})+T(740,584,'fewer particles per volume',{s:31})),730);
V('band',BI('แถบแคบ','The narrow band'),'Rarely just right',()=>R(80,120,360,120,'#f3b9b1',null,14)+R(560,120,360,120,'#a9d0ea',null,14)+K('dry','Assume dry',250,190,T(255,195,'too dry',{s:40,w:700}))+K('wet','Or assume overfilled',750,190,T(745,195,'too full',{s:40,w:700}))+K('nor','The normal band is very small',500,180,R(446,96,108,168,GRL,GRE,12,6)+T(500,300,'normal',{s:32,w:700,c:GRE}))
+K('los','Losses: blood, vomiting, tubes, fistulas, drains',250,440,T(250,380,'lost from the body',{s:32,w:700})+bdrop(130,430,1.4)+drop(190,430,1.4,'#b9c06a','#7c8a35')+drop(250,430,1.4)+T(250,500,'blood, vomit, diarrhea,|tubes, fistulas, drains',{s:29}))+K('shi','Shifts: burns, pancreatitis, obstruction, sepsis',750,440,T(750,380,'shifted out of the vessels',{s:32,w:700})+ar('M660 430H840',BLU,11)+T(750,500,'burns, pancreatitis,|obstruction, sepsis',{s:29}))
+K('adj','Adjust every day, never one fixed rate',500,620,tag(500,620,'check and adjust, not one fixed rate',TEAL,{s:33})),670);
V('npo',BI('งดน้ำก่อนผ่าตัด','Before surgery'),'Fasting overnight is just sleeping',()=>R(0,0,1000,330,'#23395a',null,0)+O(860,80,38,'#fbeeb0')+[[120,60],[250,110],[600,50],[700,130],[400,80]].map(([x,y])=>O(x,y,4,WHI)).join('')+A(420,220,1,lie())+K('sle','Nobody wakes up in shock from a night asleep',560,170,T(640,110,'z z z',{s:44,c:WHI,w:700}))
+K('sam','Same-day surgery needs little fluid beforehand',300,400,ok(90,400,1.1)+Tl(126,411,'same-day surgery: little need for fluid before',{s:32}))+K('maj','Even before major surgery: no night drip',300,460,ok(90,460,1.1)+Tl(126,471,'major surgery: no IV needed the night before',{s:32}))+K('col','Less crystalloid in colectomy: better recovery',500,570,A(140,570,.7,gut())+Tl(240,556,'colectomy with less crystalloid:',{s:31,w:700})+Tl(240,598,'less nausea, bowel back sooner, home earlier',{s:31})),650);
V('fou',BI('4-2-1','The 4-2-1 rule'),'Maintenance rate by weight',()=>{const blk=(x,y,w,h,t,c)=>R(x,y,w,h,c,WHI,8,4)+T(x+w/2,y+h/2+10,t,{s:29,c:WHI,w:700}),col=(x,kg,r,tot)=>blk(x,470-80,230,80,'first 10 kg: 40',RED)+blk(x,470-140,230,60,'next 10 kg: 20',ORA)+blk(x,470-140-r*2.4,230,r*2.4,`rest ${r} kg: ${r}`,TEM)+T(x+115,530,kg+' kg',{s:38,w:700})+T(x+115,590,tot+' mL/h',{s:46,w:700,c:TEAL});
 return K('rul','4, then 2, then 1 mL per kg an hour',170,250,T(160,90,'mL/kg/h',{s:32,w:700})+[['4','first 10 kg',RED],['2','next 10 kg',ORA],['1','each kg after',TEM]].map(([n,t,c],i)=>O(70,170+i*100,38,c,WHI,4)+T(70,184+i*100,n,{s:44,c:WHI,w:700})+Tl(124,181+i*100,t,{s:32})).join(''))+K('k45','45 kg: 40 + 20 + 25 = 85 mL/h',500,430,col(390,45,25,85))+K('k73','73 kg: 40 + 20 + 53 = 113 mL/h',820,330,col(690,73,53,113))
 +K('sho','Above 40 kg: just add 40 to the weight',500,690,tag(500,686,'over 40 kg: weight + 40',TEAL,{s:38}))},740);
V('nee',BI('ให้กับต้องการ','Given and needed'),'What the standard drip really gives',()=>{const row=(k,y,t,a,b,la,lb,c,cap)=>K(k,cap,470,y+40,Tl(30,y+50,t,{s:34,w:700,c})+R(230,y,a,44,c,null,8)+Tl(244+a,y+33,la,{s:31,w:700})+R(230,y+52,b,44,'#c4d3d5',null,8)+Tl(244+b,y+85,lb,{s:31}));
 return R(230,20,32,32,TEM,null,5)+Tl(274,46,'given in 24 h',{s:29})+R(560,20,32,32,'#c4d3d5',null,5)+Tl(604,46,'needed, 70-kg man',{s:29})+row('wat',90,'Water',460,333,'2760 mL','2000 mL',WAT,'Water: 2760 given, 2000 needed')+row('na',220,'Sodium',500,170,'11.8 g','2–4 g','#e8761a','Sodium: 11.8 g given, 2 to 4 needed')+row('k',350,'Potassium',212,400,'53 mEq','100 mEq','#7a4aa8','Potassium: 53 given, 100 needed')+row('dex',480,'Dextrose',300,0,'132 g','','#9a7b2e','Dextrose: 132 g')
 +K('src','The recipe was never tested',500,640,T(500,640,'5% dextrose in half-normal saline: a habit, not a tested recipe',{s:30,w:700,c:ORA}))+K('har','100 g of glucose spared protein in the 1920s',500,690,T(500,690,'about 100 g glucose spared protein in fasting students, 1920s',{s:28,c:GRY}))},720);
V('uri',BI('ปัสสาวะน้อย','Low urine output'),'How much urine is enough?',()=>{const beak=(x,f,c,t,s,k,cap)=>K(k,cap,x+20,330-200*f,P(`M${x-80} 90V340Q${x-80} 360 ${x-60} 360H${x+60}Q${x+80} 360 ${x+80} 340V90`,'#ffffff','#7f97a0',5)+P(`M${x-77} ${355-250*f}H${x+77}V340Q${x+77} 357 ${x+60} 357H${x-60}Q${x-77} 357 ${x-77} 340Z`,c)+T(x,410,t,{s:33,w:700})+T(x,450,s,{s:28}));
 return beak(190,.3,'#e8c34e','0.24 mL/kg/h','true minimum|(400 mL a day)','min','Oliguria: below 400 mL a day at 70 kg')+beak(500,.62,'#f0d987','0.5 mL/kg/h','the habit, with|a safety margin','hab','0.5 mL/kg/h has a margin built in')+K('bol','A liter for every low hour floods the patient',820,250,bag(790,100,1.1,'url(#qWa)','1 L')+no(866,110,1.4)+T(820,410,'a liter each time?',{s:33,w:700})+T(820,450,'overhydration',{s:28,c:RED}))
 +L('M60 530H940',LIN,3)+K('lun','Too much: lung edema, tight abdomen',250,620,A(130,620,.7,lungs({f:'#a9cfe4'}))+Tl(210,612,'pulmonary edema,|tight abdomen',{s:31}))+K('fur','Furosemide in a dry patient does harm',700,620,no(520,606,1.1)+Tl(556,612,'furosemide in a dry patient:',{s:31,w:700})+Tl(556,652,'urine rises, volume falls',{s:31}))},690);
V('clu',BI('ร่องรอย','The clues'),'Reading the volume status',()=>K('bun','BUN over creatinine: >20 dry, <10 full',230,180,T(230,50,'BUN : creatinine',{s:33,w:700})+dial(230,190,110,.85,ORA)+T(110,236,'<10',{s:28})+T(350,236,'>20',{s:28})+T(230,280,'above 20: dry, below 10: full',{s:28}))+K('uop','High output: the body is shedding water',740,170,T(740,50,'urine output',{s:33,w:700})+[0,1,2,3].map(i=>drop(650+i*60,140,1.4,'#f0d987','#b98f3a')).join('')+T(740,230,'high: help it by|slowing the drip',{s:28}))
+L('M60 330H940',LIN,3)+K('pf','P/F ratio: 500 is healthy, less may mean water',250,470,T(230,380,'P/F ratio',{s:33,w:700})+A(120,480,.75,lungs())+Tl(210,440,'100 ÷ 0.21 ≈ 500',{s:32,w:700})+Tl(210,484,'healthy lungs: a falling',{s:28})+Tl(210,518,'ratio can mean lung water',{s:28}))
+K('ana','Swollen body, empty vessels: both at once',740,470,T(740,380,'swollen but dry inside',{s:33,w:700})+tank(580,410,320,120,{a:.7,b:1,c:.4,lab:0,nr:2})+T(740,580,'anasarca can hide|a low blood volume',{s:28}))+K('hr','Do not trust the heart rate alone',500,660,T(500,664,'heart rate: pain, anxiety and fever change it too',{s:30,c:GRY})),690);
V('icu',BI('ICU','In the ICU'),'Little room for error',()=>K('war','On the ward, healthy kidneys fix our errors',240,200,T(240,60,'ward patient',{s:34,w:700,c:GRE})+A(230,190,1.2,kidney())+T(240,350,'kidneys correct|our mistakes',{s:30}))+L('M500 30V420',LIN,3)+K('icu','Ventilated, septic, injured: no such margin',750,180,T(750,60,'ICU patient',{s:34,w:700,c:RED})+A(750,220,.68,lie())+R(560,100,100,70,'#12282c','#4b5b61',8,4)+L('M570 140h20l8 -20l12 34l8 -14h30','#6fe0a0',4)+T(750,350,'little margin',{s:30}))
+K('end','Leaky vessels: overloaded yet dry',750,410,T(750,410,'leaky vessels: full tissue, empty vessels',{s:28}))+K('mor','Deaths: lung failure 20–25%, renal failure 48%',500,530,[['lung failure','20–25%',25,'#5caadb'],['renal failure','48%',48,RED]].map(([t,v,w,c],i)=>Tr(330,506+i*66,t,{s:31})+R(350,472+i*66,w*8,48,c,null,8)+Tl(364+w*8,506+i*66,v,{s:33,w:700})).join('')+T(500,640,'mortality',{s:28,c:GRY})),660);
V('adr',BI('Adrenal ล้า','Adrenal failure'),'When cortisol runs out',()=>K('chr','Slowly: tired, thin, dizzy, vague belly pain',250,200,T(250,60,'chronic',{s:36,w:700,c:ORA})+A(120,170,.9,adrenal())+Tl(200,130,'fatigue, weight loss,|dizzy on standing,|cramps, nausea',{s:29}))+K('acu','Suddenly: vomiting, belly pain, then collapse',750,200,T(750,60,'acute',{s:36,w:700,c:RED})+Tl(560,130,'belly pain, vomiting, then|coma and low pressure that|ignores catecholamines',{s:29}))
+K('lab','Sodium low, potassium high, acid, creatinine up',500,300,ion('Na',250,300,34)+ar('M300 280V324','#e8761a',8)+ion('K',400,300,34)+ar('M450 324V280','#7a4aa8',8)+ion('H',550,300,34)+ar('M600 324V280','#c0282f',8)+Tl(640,310,'creatinine up',{s:30}))
+K('tre','Treat at once, do not wait for the result',500,410,tag(500,400,'give steroid now, results take hours',RED,{s:34}))
+K('pot','Potency: 1, then 5, then 25',300,560,T(290,480,'potency',{s:30,w:700})+[['hydrocortisone',1,14],['methylprednisolone',5,50],['dexamethasone',25,250]].map(([t,v,w],i)=>Tr(290,524+i*52,t,{s:28})+R(304,500+i*52,w,36,PUR,null,6)+Tl(316+w,526+i*52,v,{s:30,w:700})).join(''))+K('dex','Dexamethasone does not spoil the test',780,540,T(790,500,'dexamethasone',{s:30,w:700,c:PUR})+T(790,540,'does not disturb the|cosyntropin test',{s:28}))+K('flu','Primary failure: fludrocortisone 50 to 200 µg',500,690,T(500,690,'primary failure: add fludrocortisone 50–200 µg a day',{s:30})),720);
V('sdi',BI('SIADH กับ DI','SIADH and DI'),'Too much ADH, or none',()=>{const side=(x,t,c,urine,cap,k)=>T(x,54,t,{s:40,w:700,c});return L('M500 20V640',LIN,3)+side(250,'SIADH',PUR)+side(750,'Diabetes insipidus',ORA)
 +K('si1','ADH stays on although there is enough water',250,150,A(130,150,.8,brain())+[0,1,2,3].map(i=>drop(230+i*50,150,1,'#a486c6','#6b3f95')).join('')+T(290,220,'too much ADH',{s:30}))+K('si2','Little, concentrated urine: above 300 mmol/kg',250,340,P('M170 270V390Q170 404 184 404H256Q270 404 270 390V270',WHI,'#7f97a0',5)+P('M173 350H267V390Q267 401 256 401H184Q173 401 173 390Z','#c9971d')+Tl(290,340,'urine >300',{s:30,w:700})+Tl(290,378,'mmol/kg',{s:27}))+K('si3','Water is kept, sodium falls',250,480,ion('Na',170,480,38)+ar('M224 456V506','#e8761a',9)+Tl(250,490,'sodium falls',{s:32,w:700}))+K('si4','Treat with water restriction',250,580,tag(250,580,'restrict water',PUR,{s:33}))
 +K('di1','No ADH, often after brain injury',750,150,A(630,150,.8,brain())+no(700,150,1.1)+T(800,160,'no ADH',{s:30})+T(790,220,'after brain injury',{s:28}))+K('di2','A flood of dilute urine: about 100 mmol/kg',750,340,P('M600 260V390Q600 404 614 404H706Q720 404 720 390V260',WHI,'#7f97a0',5)+P('M603 274H717V390Q717 401 706 401H614Q603 401 603 390Z','#f7edc0')+Tl(740,340,'urine ~100',{s:30,w:700})+Tl(740,378,'mmol/kg',{s:27}))+K('di3','Water is lost, sodium climbs',750,480,ion('Na',670,480,38)+ar('M724 506V456','#e8761a',9)+Tl(750,490,'sodium rises',{s:32,w:700}))+K('di4','Treat with desmopressin',750,580,tag(750,580,'desmopressin (DDAVP)',ORA,{s:33}))},640);
topic('bwater',['bw'],1,[
['b','{}ร่างกายเป็นน้ำ 50 ถึง 70% ของน้ำหนัก {}มากกว่าในผู้ชาย คนที่ไขมันน้อย เด็กเล็ก และผู้สูงอายุ','{bw:tot}The body is 50 to 70% water by weight, {bw:who}more in males, in lean people and at the extremes of age.'],
['b','{}สองในสามอยู่ในเซลล์ หรือ 30 ถึง 40% ของน้ำหนัก {}ในหลอดเลือดมี 5 ถึง 7%','{bw:icf}Two-thirds is inside the cells, 30 to 40% of body weight. {bw:ivf}The vessels hold 5 to 7%.'],
['n','{}น้ำระหว่างเซลล์ถูกระบบน้ำเหลืองพากลับเข้าหลอดเลือด','{bw:isf}The lymphatics return interstitial water to the vessels.'],
['n','{}วัดปริมาตรเลือดได้ด้วยสารติดตาม แต่ไม่ค่อยใช้ เพราะไม่รู้ค่าตั้งต้นและค่าที่ควรเป็น','{bw:mea}Blood volume can be measured with a tracer, but this is rarely used because neither the baseline nor the right target is known.']]);
topic('inout',['ino','onc'],1,[
['b','{}ในเซลล์มี potassium และ magnesium คู่กับ phosphate และโปรตีน {}นอกเซลล์มี sodium คู่กับ chloride และ bicarbonate','{ino:in}Inside the cell are potassium and magnesium with phosphate and protein. {ino:out}Outside are sodium with chloride and bicarbonate.'],
['b','{}ปั๊มคอยพา sodium ออกและ potassium เข้า {}ส่วนน้ำผ่านได้อิสระ จึงไหลตาม sodium','{ino:pum}A pump keeps sodium out and potassium in. {ino:wat}Water crosses freely, so it goes where sodium takes it.'],
['n','{}ความเข้มข้นของอนุภาครวมราว 290 ถึง 310 mOsm','{ino:osm}The total is about 290 to 310 mOsm.'],
['b','{}โปรตีนใน plasma ออกจากหลอดเลือดไม่ได้ {}จึงดึงน้ำไว้ข้างใน เรียกว่า colloid osmotic pressure','{onc:pro}Plasma proteins cannot leave the vessel, {onc:pul}so they hold water inside. This is colloid osmotic pressure.'],
['n','{}ค่า sodium ไม่ได้บอกปริมาตรน้ำ จะต่ำหรือสูงก็ขาดน้ำรุนแรงได้','{onc:sod}Sodium concentration does not tell you the volume. A severe deficit can come with a low or a high value.']]);
topic('ball',['soc'],1,[
['b','{}แรงดึงน้ำขึ้นกับจำนวนอนุภาค ไม่ใช่ขนาด red cell ใหญ่เหมือนลูกฟุตบอล {}albumin เล็กเหมือนเม็ดทราย แต่นับเป็น 1 เท่ากัน','{soc:bal}Osmotic pull depends on the number of particles, not their size. A red cell is like a soccer ball {soc:san}and albumin like a grain of sand, yet each counts as 1.'],
['b','{}ในปริมาตรเท่ากัน เม็ดทรายจึงมีจำนวนมากกว่ามหาศาล','{soc:man}In the same space there can be vastly more grains.'],
['b','{}PRBC มี hematocrit 60 ถึง 70% แต่อนุภาคน้อย {}พอให้แล้วแรงดันในหลอดเลือดขึ้น แต่แรงดึงน้ำลด น้ำจึงถูกดันออก','{soc:prb}Packed red cells have a hematocrit of 60 to 70% but few particles. {soc:why}After transfusion the pressure inside rises while the osmotic pull falls, so water is pushed out.']]);
topic('statusv',['band','npo'],1,[
['b','{}ช่วงที่น้ำพอดีแคบมาก {}ให้คิดไว้ก่อนว่าผู้ป่วยแห้งไป {}หรือน้ำเกิน จะปลอดภัยกว่า','{band:nor}The normal band is very small. {band:dry}It is safer to assume the patient is too dry {band:wet}or too full.'],
['n','{}น้ำเสียไปทางเลือด อาเจียน สาย และ fistula {}หรือรั่วออกจากหลอดเลือดในแผลไหม้ ตับอ่อนอักเสบ ลำไส้อุดตัน และ sepsis','{band:los}Fluid is lost as blood, vomit, tube output and fistulas, {band:shi}or shifts out of the vessels in burns, pancreatitis, obstruction and sepsis.'],
['b','{}จึงต้องปรับอยู่ตลอด ไม่ใช่ตั้งอัตราเดียวทิ้งไว้','{band:adj}So adjust it constantly, not at one fixed rate.'],
['n','{}การงดน้ำข้ามคืนก็เหมือนนอนหลับปกติ {}ผ่าตัดกลับบ้านแทบไม่ต้องให้น้ำก่อน {}ผ่าตัดใหญ่ก็ไม่ต้องให้ตั้งแต่คืนก่อน','{npo:sle}Fasting overnight is what we all do in our sleep. {npo:sam}Same-day surgery needs little fluid beforehand, {npo:maj}and major surgery needs no drip the night before.'],
['b','{}ใน colectomy ให้ crystalloid น้อย คลื่นไส้น้อยกว่า ลำไส้ทำงานเร็ว และกลับบ้านเร็วขึ้น','{npo:col}In colectomy, less crystalloid meant less nausea and vomiting, faster bowel recovery and a shorter stay.']]);
topic('maint',['fou'],'Box 33.3',[
['b','{}Maintenance คิดแบบ 4-2-1 คือ 4 mL/kg ต่อชั่วโมงสำหรับ 10 กิโลกรัมแรก 2 สำหรับ 10 ถัดไป และ 1 สำหรับที่เหลือ','{fou:rul}Maintenance follows 4-2-1: 4 mL/kg an hour for the first 10 kg, 2 for the next 10, and 1 for every kilogram after.'],
['b','{}คน 45 กิโลกรัม ได้ 40 บวก 20 บวก 25 เท่ากับ 85 mL ต่อชั่วโมง','{fou:k45}At 45 kg: 40 plus 20 plus 25 makes 85 mL an hour.'],
['b','{}คน 73 กิโลกรัม ได้ 40 บวก 20 บวก 53 เท่ากับ 113','{fou:k73}At 73 kg: 40 plus 20 plus 53 makes 113.'],
['n','{}ทางลัดสำหรับคนหนักเกิน 40 กิโลกรัม เอาน้ำหนักบวก 40 ได้เลย','{fou:sho}The shortcut above 40 kg: weight plus 40.']]);
topic('stdrip',['nee'],'Table 33.13, 33.14',[
['b','{}สูตรมาตรฐานคือ 5% dextrose ใน half-normal saline เติม potassium แต่ไม่เคยทดสอบจริงจัง','{nee:src}The standard drip is 5% dextrose in half-normal saline with potassium, but it was never rigorously tested.'],
['b','{}ใน 24 ชั่วโมง คน 70 กิโลกรัมได้น้ำ 2760 mL ทั้งที่ต้องการ 2000 {}ได้ sodium 11.8 g ซึ่งเป็นน้ำหนักเกลือ ทั้งที่ต้องการ 2 ถึง 4 {}แต่ได้ potassium แค่ 53 จากที่ต้องการ 100 mEq','{nee:wat}In 24 hours a 70-kg man gets 2760 mL of water but needs 2000. {nee:na}He gets 11.8 g of sodium, counted as salt, but needs 2 to 4. {nee:k}He gets only 53 of the 100 mEq of potassium he needs.'],
['n','{}มี dextrose 132 g {}ที่มาคือการศึกษาในนักศึกษา Harvard ทศวรรษ 1920 ว่า glucose ราว 100 g ช่วยลดการเสียโปรตีน','{nee:dex}It carries 132 g of dextrose. {nee:har}That comes from fasting Harvard students in the 1920s, in whom about 100 g of glucose reduced protein loss.']]);
topic('urine',['uri'],1,[
['b','{}Oliguria ในคน 70 กิโลกรัมคือปัสสาวะน้อยกว่า 400 mL ต่อวัน เท่ากับ 0.24 mL/kg ต่อชั่วโมง','{uri:min}In a 70-kg man, oliguria is less than 400 mL a day, or 0.24 mL/kg an hour.'],
['n','{}เป้า 0.5 ที่ใช้กันมีส่วนเผื่อความปลอดภัยอยู่แล้ว','{uri:hab}The usual goal of 0.5 already has a safety margin in it.'],
['b','{}การให้ 1 ลิตรทุกครั้งที่ปัสสาวะต่ำกว่า 0.5 จึงมักทำให้น้ำเกิน {}และอาจเกิด pulmonary edema กับความดันในช่องท้องสูง','{uri:bol}Giving 1 liter each time urine falls below 0.5 usually overhydrates, {uri:lun}and can lead to pulmonary edema and intraabdominal hypertension.'],
['b','{}และอย่าให้ furosemide ในคนที่แห้ง ปัสสาวะออกมากขึ้น แต่ปริมาตรยิ่งหาย','{uri:fur}Do not give furosemide to a dry patient. Urine rises, but volume falls further.']]);
topic('clues',['clu','icu'],1,[
['b','{}BUN ต่อ creatinine เกิน 20 มักเป็น prerenal ต่ำกว่า 10 น่าจะน้ำพอ ใช้ได้เฉพาะไตปกติ','{clu:bun}A BUN to creatinine ratio above 20 suggests prerenal, below 10 a full state. This holds only with normal kidneys.'],
['n','{}ปัสสาวะมากแปลว่าร่างกายกำลังขับน้ำ ช่วยด้วยการลดน้ำเกลือ','{clu:uop}High urine output means the body is shedding water. Help it by slowing the drip.'],
['b','{}P/F ratio คือ PaO₂ หารด้วย FiO₂ คนปกติราว 500 ถ้าปอดไม่มีโรคอื่น ค่าที่ลดบอกน้ำในปอดได้','{clu:pf}The P/F ratio is PaO₂ divided by FiO₂, about 500 in health. Without other lung disease, it can reflect lung water.'],
['b','{}ผู้ป่วยบวมทั้งตัวแต่ในหลอดเลือดแห้งได้ เช่น sepsis หรือหัวใจล้มเหลวในผู้สูงอายุ จึงอาจยังต้องให้น้ำ {}ส่วนชีพจรเชื่ออย่างเดียวไม่ได้','{clu:ana}A patient can be swollen all over and still dry in the vessels, as in sepsis or heart failure in older patients, and may still need fluid. {clu:hr}Do not trust heart rate alone.'],
['n','{}บนหอผู้ป่วย ไตปกติช่วยแก้ความผิดพลาดของเราได้ {}แต่ใน ICU พลาดได้น้อยมาก {}pulmonary failure มีอัตราตาย 20 ถึง 25% และ renal failure 48%','{icu:war}On the ward, normal kidneys make up for our errors. {icu:icu}In the ICU there is less room: {icu:mor}pulmonary failure carries 20 to 25% mortality and renal failure 48%.']]);
topic('adrf',['adr'],1,[
['b','{}Adrenal insufficiency เรื้อรังมาแบบเพลีย น้ำหนักลด หน้ามืดเวลาลุก ปวดท้อง คลื่นไส้ {}แบบเฉียบพลันคืออาเจียน ปวดท้อง แล้วความดันตกที่ไม่ตอบสนองต่อ catecholamine','{adr:chr}Chronic adrenal insufficiency brings fatigue, weight loss, dizziness on standing, cramps and nausea. {adr:acu}Acute failure brings abdominal pain and vomiting, then low pressure that does not answer to catecholamines.'],
['b','{}แล็บพบ sodium ต่ำ potassium สูง เป็นกรด และ creatinine สูง','{adr:lab}Laboratory clues are low sodium, high potassium, acidemia and a raised creatinine.'],
['b','{}ผลตรวจใช้เวลาหลายชั่วโมง จึงให้ steroid ไปก่อน {}Dexamethasone เหมาะถ้าจะตรวจด้วย เพราะไม่รบกวน cosyntropin test','{adr:tre}Results take hours, so give steroid first. {adr:dex}Dexamethasone is preferred when testing, because it does not interfere with the cosyntropin test.'],
['n','{}เทียบความแรงกับ hydrocortisone ที่เป็น 1 methylprednisolone เท่ากับ 5 และ dexamethasone เท่ากับ 25 {}ถ้า adrenal เสียเอง ให้ fludrocortisone เพิ่ม วันละ 50 ถึง 200 ไมโครกรัม','{adr:pot}Against hydrocortisone at 1, methylprednisolone has a potency of 5 and dexamethasone 25. {adr:flu}Primary failure also needs fludrocortisone, 50 to 200 micrograms a day.']]);
topic('sidi',['sdi'],1,[
['b','{}SIADH คือ ADH ออกมาทั้งที่น้ำพอแล้ว {}ปัสสาวะจึงเข้มข้นเกิน 300 mmol/kg {}น้ำค้างในตัวและ sodium ต่ำ','{sdi:si1}In SIADH, ADH keeps coming although there is enough water. {sdi:si2}Urine is concentrated, above 300 mmol/kg, {sdi:si3}water is kept and sodium falls.'],
['b','{}DI คือไม่มี ADH มักเจอหลังสมองบาดเจ็บ {}ปัสสาวะออกมากและจาง ราว 100 mmol/kg {}sodium จึงสูง','{sdi:di1}In diabetes insipidus there is no ADH, often after brain injury. {sdi:di2}Urine pours out dilute, near 100 mmol/kg, {sdi:di3}and sodium rises.'],
['b','{}SIADH รักษาด้วยการจำกัดน้ำ {}DI รักษาด้วย desmopressin','{sdi:si4}Treat SIADH with water restriction {sdi:di4}and DI with desmopressin.'],
['n','{}DI หลังสมองบาดเจ็บแปลว่าบาดเจ็บหนักและพยากรณ์ไม่ดี','{sdi:di1}DI after brain injury signals severe damage and a poor prognosis.']]);
// ==== sodium and potassium (pages 258-262)
V('sca',BI('ระดับ sodium','Sodium scale'),'Reading a sodium value',()=>{const X=v=>60+(v-105)*13.4,seg=(k,a,b,c,t,r,cap,dy=0)=>K(k,cap,(X(a)+X(b))/2,200,R(X(a),150,X(b)-X(a)-4,96,c,null,8)+T((X(a)+X(b))/2,294+dy,t,{s:29,w:700})+T((X(a)+X(b))/2,330+dy,r,{s:28}));
 return Tl(20,60,'serum sodium, mEq/L',{s:33,w:700})+seg('ls',105,120,'#6fa9d8','severe low','<120','Below 120: severe')+seg('lm',120,130,'#a9d0ea','moderate','120–130','120 to 130: moderate')+seg('no',135,145,GRE,'normal','135–145','Normal: 135 to 145',-190)+seg('ll',130,135,'#d3e6f3','mild','130–138','Mild: 130 to 138 in the book',84)+seg('hm',145,160,'#f6cf9f','moderate high','146–159','146 to 159: usually tolerated')+seg('hs',160,172,'#e07a4a','severe high','>160','Above 160: harmful')
 +K('sy1','Low: headache, lethargy, seizures, coma',250,560,A(150,560,.95,brain())+Tl(250,520,'low: brain swells',{s:32,w:700,c:BLU})+Tl(250,562,'headache, lethargy,|seizures, coma',{s:29}))+K('sy2','High: weakness, restless, lethargy, coma',750,560,A(650,560,.72,brain())+Tl(730,520,'high: brain shrinks',{s:32,w:700,c:ORA})+Tl(730,562,'weak, restless,|then coma',{s:29}))
 +K('tes','No sign is specific: only a blood test tells',500,690,T(500,690,'no sign is specific; only a blood test tells',{s:30}))},720);
V('osw',BI('เซลล์บวม เซลล์หด','Swell or shrink'),'Water moves toward the salt',()=>{const s=(x,r,t,c,o,a)=>P(blob(x,220,r,12,.07,5),'url(#qCe)',c,7)+O(x,220,r*.34,'url(#qNu)')+a+T(x,400,t,{s:32,w:700,c})+T(x,440,o,{s:28});
 return K('low','Low sodium outside: water enters, cell swells',190,220,s(180,140,'low sodium',BLU,'cell swells',ar('M180 30V76',WAT,11)+ar('M52 96L84 124',WAT,11)+ar('M330 96L298 124',WAT,11)))+K('nor','Balanced',500,220,s(500,100,'normal',GRE,'steady',''))+K('hi','High sodium: water leaves, cell shrinks',810,220,s(810,68,'high sodium',ORA,'cell shrinks',ar('M810 140V80',WAT,11)+ar('M886 220H946',WAT,11)+ar('M734 220H674',WAT,11)))
 +K('acu','Fast changes give symptoms, slow ones may not',500,540,T(500,520,'fast change: symptoms',{s:31,w:700,c:RED})+T(500,562,'slow change: often none',{s:31}))+K('iat','The most common cause is water we give',500,640,bag(150,560,.55,'url(#qWa)','D5W')+Tl(210,620,'most common cause of low sodium:|too much water in the IV fluids',{s:30,w:700}))},690);
V('glu',BI('น้ำตาลเจือจาง','Diluted by sugar'),'High glucose lowers the sodium reading',()=>K('dra','Glucose draws water out of the cells',260,240,tank(60,90,480,260,{a:.62,b:.9,c:.92,nr:2,ls:26,lb:'outside',lc:'blood'})+ion('Glu',360,150,28)+ion('Glu',410,230,28)+ion('Glu',490,170,28)+ar('M280 260H360',BLU,12))+K('low','Same sodium, more water: diluted',760,200,ion('Na',650,130,34)+ion('Na',760,130,34)+drop(660,220,1.3)+drop(720,220,1.3)+drop(780,220,1.3)+T(740,310,'same sodium,|more water',{s:31,w:700}))
+K('cor','Add 1.6 for each 100 mg/dL above 100',500,500,R(80,440,840,130,WHI,'#e8761a',18,5)+T(500,494,'add 1.6 mEq/L for every 100 mg/dL',{s:36,w:700})+T(500,542,'of glucose above 100',{s:33,w:700}))+K('tre','Treat the sugar; the sodium corrects itself',500,640,T(500,640,'treat the high glucose and the sodium comes back by itself',{s:30})),670);
V('for',BI('สูตร','The formulas'),'Formulas for sodium and water',()=>[['def','Sodium deficit (mEq)','(goal Na – plasma Na) × TBW','Sodium deficit'],['tbw','Total body water','weight × 60%','Total body water: 60% of weight'],['fre','Free water deficit','(Na ÷ 140 – 1) × TBW','Free water deficit'],['cor','Corrected sodium','Na + 0.016 × (glucose – 100)','Corrected sodium in high glucose'],['osm','Serum osmolality','2 × Na + BUN ÷ 2.8 + glucose ÷ 18','Calculated osmolality'],['fen','FeNa','(urine Na × plasma Cr) ÷|(plasma Na × urine Cr)','FeNa: below 1% dry, above 2% kidney']].map(([k,a,b,cap],i)=>K(k,cap,300,60+i*122,R(30,16+i*122,940,108,WHI,i%2?TEM:TEAL,14,3)+[A(396,70,1,ion('Na',0,0,30)),drop(396,192,1.7),drop(396,314,1.7,'none'),ion('Glu',396,436,30),[[380,544],[410,536],[398,566],[424,568],[372,572]].map(([x,y],j)=>O(x,y,9,[ION.Na[1],ION.Glu[1],GRY,ION.Na[1],ION.Glu[1]][j])).join(''),A(392,680,.42,kidney())][i]+Tl(56,80+i*122,a,{s:31,w:700,c:TEAL})+T(690,(b.includes('|')?62:81)+i*122,b,{s:32,w:700}))).join('')+T(500,790,'FeNa below 1%: prerenal?  above 2%: intrinsic renal disease',{s:29,c:RED,w:700})+T(500,836,'FeNa: the book prints + where × is meant',{s:26,c:GRY}),860);
V('hyc',BI('ADH มาก่อน','Volume first'),'The body saves volume before sodium',()=>K('nor','Low sodium normally switches ADH off',250,160,T(250,50,'enough volume',{s:34,w:700,c:GRE})+A(130,160,.75,brain())+no(210,150,1)+Tl(250,140,'low sodium:',{s:30})+Tl(250,178,'ADH stops',{s:30,w:700})+T(250,280,'the extra water is passed',{s:29}))+L('M500 20V310',LIN,3)
+K('dry','But a dry patient keeps making ADH',750,160,T(750,50,'too little volume',{s:34,w:700,c:RED})+A(620,160,.75,brain())+[0,1,2].map(i=>drop(700+i*40,150,.9,'#a486c6','#6b3f95')).join('')+Tl(820,140,'ADH',{s:30})+Tl(820,178,'stays on',{s:30,w:700})+T(750,280,'water is kept, sodium falls more',{s:29}))
+K('d5w','Dextrose water in a dry patient: quick fall',500,390,R(60,340,880,90,'#fbe9e6',RED,16,4)+T(500,396,'5% dextrose in water for a dry patient: sodium drops fast',{s:31,w:700}))
+[['los','Lost with salt: wounds, burns, gut','wounds, burns, sweat, gut losses',500],['ren','Kidney: renal failure, diuretics','renal failure, ADH problems, diuretics',560],['csw','Brain injury: salt wasting, 4 to 6 L urine a day','cerebral salt wasting: 4–6 L of urine a day; replace the salt',620],['tur','Irrigation fluid in prostate or uterine surgery','hypoosmotic irrigation in prostate or uterine surgery',680]].map(([k,cap,t,y],i)=>K(k,cap,140,y-10,O(90,y-10,11,[ORA,TEAL,PUR,BLU][i])+Tl(120,y,t,{s:30}))).join(''),710);
V('sia',BI('เกณฑ์ SIADH','SIADH criteria'),'Four things that make SIADH',()=>[['euv','Volume is normal: euvolemic','euvolemic',tank(80,70,200,110,{lab:0,nr:1}),'euvolemic'],['ser','Serum osmolality often below 270','serum often|<270 mmol',drop(620,130,2.4,'#f3dc92','#b98f3a'),'dilute blood'],['uos','Urine osmolality above 150','urine osm >150|mmol/kg',P('M130 330V430Q130 442 142 442H218Q230 442 230 430V330',WHI,'#7f97a0',5)+P('M133 392H227V430Q227 439 218 439H142Q133 439 133 430Z','#c9971d')],['una','Urine sodium above 20','urine sodium|>20 mmol/L',ion('Na',620,390,50)]].map(([k,cap,t,s],i)=>K(k,cap,[330,760][i%2],120+Math.floor(i/2)*260,s+Tl([310,700][i%2],(t.includes('|')?110:130)+Math.floor(i/2)*260+(i>1?10:0),t,{s:32,w:700}))).join('')+L('M60 500H940',LIN,3)+K('cau','Lung tumors, carcinoid, AIDS up to 35%',500,570,A(120,580,.55,lungs())+Tl(200,564,'small cell lung cancer, carcinoid,',{s:30})+Tl(200,602,'up to 35% of admitted patients with AIDS',{s:30}))+K('tre','Restrict fluid',850,660,tag(500,690,'restrict fluid',PUR,{s:33})),730);
V('hnt',BI('น้ำสามแบบ','Three volumes'),'High sodium: ask about the volume',()=>[['hypo',180,'dry',BLU,'vomiting, tube loss,|diarrhea, no water',.45,'isotonic fluid','Dry: replace with isotonic fluid'],['eu',500,'normal volume',GRE,'diabetes insipidus',.72,'free water|± desmopressin','Normal volume: diabetes insipidus'],['hyper',820,'overfilled',RED,'hypertonic saline,|Conn, Cushing',.98,'free water, careful|diuretic','Overfilled: usually from our treatment']].map(([k,x,t,c,ca,f,tr,cap])=>K(k,cap,x,230,T(x,56,t,{s:35,w:700,c})+R(x-110,90,220,170,WHI,'#7f97a0',14,5)+R(x-105,255-160*f,210,160*f,'#a9d4ee',null,8)+ion('Na',x-40,200,28)+ion('Na',x+40,214,28)+(k==='hyper'?ion('Na',x,140,28):'')+T(x,306,ca,{s:28})+R(x-150,390,300,100,WHI,c,14,4)+T(x,tr.includes('|')?430:450,tr,{s:29,w:700}))).join('')
+K('ndi','Kidney deaf to ADH: lithium and others',500,570,Tl(60,560,'nephrogenic DI:',{s:31,w:700})+Tl(300,560,'lithium, amphotericin B, demeclocycline, glyburide',{s:28})+Tl(300,600,'urine stays dilute; amiloride for lithium',{s:28}))+K('brn','Raised on purpose to shrink a swollen brain',500,660,T(500,660,'with a swollen brain, sodium is raised on purpose',{s:29,c:GRY})),690);
V('slo',BI('แก้ช้า ๆ','Go slowly'),'Bring a high sodium down slowly',()=>{const c=chart(130,90,790,330,0,48,140,170);return sch(920,78)+c.axis([[0,'0'],[24,'24 h'],[48,'48 h']],[[145,'145'],[165,'165']],'','sodium, mEq/L')
 +K('fas','Too fast: water rushes into the brain',c.X(9),c.Y(148),c.cur([[0,165],[4,155],[10,146],[20,143]],RED,8)+Tl(c.X(12),c.Y(149),'too fast: cerebral edema',{s:30,c:RED,w:700}))+K('chr','Chronic: 0.5 an hour. Always: 8 a day at most',c.X(24),c.Y(157),c.line([[0,165],[48,149]],GRE,9)+Tl(c.X(20),c.Y(162),'safe: at most 8 a day',{s:30,c:GRE,w:700}))
 +K('acu','Acute: 1 to 2 mEq an hour at most',250,560,R(70,500,400,110,WHI,ORA,16,4)+T(270,546,'acute',{s:32,w:700,c:ORA})+T(270,588,'1–2 mEq an hour',{s:32,w:700}))+T(720,546,'',{})+R(530,500,400,110,WHI,GRE,16,4)+T(730,546,'chronic',{s:32,w:700,c:GRE})+T(730,588,'0.5 mEq an hour',{s:32,w:700})
 +K('dda','DDAVP: no squeeze on vessels, lasts hours',500,680,Tl(70,676,'DDAVP 10 µg by nose once or twice a day; IV in the ICU',{s:30}))+K('swi','It keeps water without tightening vessels',500,724,Tl(70,720,'keeps water, but does not tighten vessels as ADH does',{s:30}))},745);
const strip=(k,cap,y,t,c,o,s)=>K(k,cap,560,y+40,paper(20,y,600,150)+L(ecg(40,y+105,560,3,o),c,5)+Tl(640,y+50,t,{s:32,w:700,c})+(s?Tl(640,y+92,s,{s:28}):''));
V('lok',BI('ECG ตอน K ต่ำ','ECG in low K'),'What low potassium does to the ECG',()=>strip('nor','Normal: clear T wave, no U wave',30,'normal','#2f7d4f',{r:70})+strip('low','Low: flat T wave, then a U wave',200,'low potassium',RED,{r:70,t:8,u:13,st:-3},'T flat, U wave appears')
+K('lev','<3.5 weak, <2.5 muscle breaks, <2 no breath',500,480,[['<3.5','weak, ileus,|arrhythmia','#f8e3b5'],['<2.5','muscle|breakdown','#f3b98c'],['<2','paralysis,|no breathing','#e8837a']].map(([v,t,c],i)=>R(40+i*315,390,290,170,c,null,16)+T(185+i*315,440,v,{s:42,w:700})+T(185+i*315,486,t,{s:30})).join('')+T(500,600,'mmol/L',{s:27,c:GRY}))+K('dig','Digoxin makes it more dangerous',500,650,T(500,650,'with digoxin, the risk is higher even at low-normal levels',{s:30,c:RED,w:700})),680);
V('kca',BI('K หายไปไหน','Where K goes'),'Three ways to lose potassium',()=>K('gut','Out of the gut: vomiting, tubes, fistula',180,220,A(170,190,1.1,gut())+ion('K',170,300,30)+T(170,370,'vomiting, tubes,|diarrhea, fistulas',{s:29}))+K('kid','Out of the kidney: diuretics, aldosterone',500,220,A(490,180,1.1,kidney())+ion('K',500,300,30)+T(500,370,'diuretics,|aldosterone',{s:29}))+K('cel','Into the cells: insulin, alkalosis, catecholamine',830,220,P(blob(830,190,110,12,.1,6),'url(#qCe)','#c0806a',5)+ion('K',830,190,34)+ar('M690 190H770','#7a4aa8',10)+T(830,370,'insulin, alkalosis,|catecholamines',{s:29}))
+L('M60 450H940',LIN,3)+K('sma','A small fall in blood means a big hole in the cells',300,540,R(60,490,520,90,'#cbb3e0','#7a4aa8',12,4)+R(594,490,26,90,'#f3b7b1',RED,6,4)+T(320,546,'most potassium is in the cells',{s:31,w:700})+Tl(640,530,'blood: 4.5',{s:31,w:700,c:RED})+Tl(640,566,'mmol/L normal',{s:28}))+K('dai','50 to 100 mmol eaten a day, 20 to 400 excreted',500,640,T(500,640,'eaten 50–100 mmol a day; kidneys can excrete 20–400',{s:30})),670);
V('ktx',BI('เติม K','Giving K'),'Refilling potassium safely',()=>K('mg','Magnesium first, or it will not work',200,170,O(200,150,96,'#d5ebdc',GRE,5)+ion('Mg',200,130,42)+T(200,206,'first',{s:30,w:700})+T(200,300,'low magnesium keeps|potassium low',{s:29}))+K('ora','By mouth: 40 to 100 mEq a day in 2 to 4 doses',500,170,R(420,100,160,100,WHI,'#7a4aa8',50,5)+ion('K',500,150,36)+T(500,260,'by mouth',{s:32,w:700})+T(500,300,'40–100 mEq a day|in 2 to 4 doses',{s:29}))+K('iv','By vein: 10 to 20 mEq an hour',820,170,bag(820,50,.85,'#d9c9ea','K⁺')+T(820,260,'by vein',{s:32,w:700})+T(820,300,'10–20 mEq an hour',{s:29}))
+[['mon','>10','monitor the heart',ORA,'Above 10 an hour: cardiac monitor'],['cen','up to 40','emergency only, central vein',RED,'Up to 40 only in emergencies, central vein']].map(([k,v,t,c,cap],i)=>K(k,cap,300,440+i*90,R(60,410+i*90,880,74,WHI,c,14,4)+Tl(90,459+i*90,v+' mEq/h',{s:35,w:700,c})+Tl(390,458+i*90,t,{s:31}))).join('')+K('aci','With acidosis: potassium first',500,640,T(500,632,'acidotic too? potassium first, bicarbonate after',{s:31,w:700}))+K('car','Heart disease: keep above 4.0',500,686,T(500,680,'heart disease: keep it above 4.0; kidney disease: less and slower',{s:29})),710);
V('hik',BI('ECG ตอน K สูง','ECG in high K'),'High potassium, step by step',()=>strip('nor','Normal',20,'normal','#2f7d4f',{r:70})+strip('pea','T tall, narrow and symmetric',182,'peaked T',ORA,{r:66,t:62,tw:.13},'tall, narrow, even')+strip('hig','6 to 7 mmol/L: T taller than R',344,'6–7 mmol/L',RED,{r:44,t:84,tw:.13,p:7},'T taller than R')+strip('wid','P gone, QRS wide: arrest is near',506,'arrest near',DRD,{p:0,r:52,wd:.17,s:-38,t:58,tw:.17,qt:.52},'P gone, QRS broad')+K('def','Hyperkalemia: above 5.0 mmol/L',500,720,T(500,716,'high potassium: above 5.0 mmol/L',{s:32,w:700})),745);
V('tmi',BI('T สูงสองแบบ','Two tall T waves'),'Tall T: potassium or infarction?',()=>K('hk','Potassium: narrow and symmetric, like a tent',250,150,paper(40,60,410,330)+L('M60 300q18 -14 34 0l16 0l14 -150l14 176l12 -26q30 0 44 -10C212 280 222 112 246 112C270 112 282 280 300 292Q330 302 430 300',RED,7)+T(245,450,'high potassium',{s:35,w:700,c:RED})+T(245,494,'narrow base, symmetric',{s:30}))+K('mi','Infarction: broad base, asymmetric',750,150,paper(550,60,410,330)+L('M570 220H646l8 -8l14 160l16 -150Q720 196 760 96Q776 70 792 110Q816 214 860 232Q900 240 940 240',PUR,7)+T(755,450,'early infarction',{s:35,w:700,c:PUR})+T(755,494,'broad base, uneven sides',{s:30}))+T(500,570,'drawings, not patient tracings',{s:25,c:GRY}),600);
V('hkc',BI('K สูงจากไหน','Why K is high'),'Where the extra potassium comes from',()=>K('kid','Kidney failure: the most common cause',190,180,A(180,170,1.2,kidney())+no(256,110,1.2)+T(190,310,'kidney failure:|most common',{s:30,w:700}))+K('cel','Broken cells spill it: ischemia, sepsis',500,180,P('M400 180C400 100 470 80 520 90C570 96 600 130 596 180L560 170L566 210L530 200C540 260 470 270 440 250C410 236 400 210 400 180Z','url(#qCe)','#c0806a',5)+ion('K',480,170,30)+ion('K',600,220,28)+ion('K',640,160,26)+T(488,310,'dying cells: ischemia,|rhabdomyolysis, sepsis',{s:27}))+K('dru','Drugs: spironolactone, β-blockers, tacrolimus',820,180,R(750,120,140,70,WHI,ORA,35,5)+R(750,120,70,70,ORA,null,0)+T(826,310,'spironolactone, β-blockers,|cyclosporine, tacrolimus',{s:25}))
+L('M60 400H940',LIN,3)+K('suc','Succinylcholine after burns or long bed rest',300,470,no(90,460,1.1)+Tl(126,472,'succinylcholine in burns, denervation, long bed rest',{s:30,w:700}))+K('rep','Before reopening an artery: bicarbonate',300,530,O(90,520,15,ORA)+Tl(126,531,'artery reopened after 4–6 h: bicarbonate before',{s:30}))+K('hem','Broken cells in the tube: repeat the test',300,590,R(78,556,24,52,'url(#qBl)','#7f97a0',11,3)+Tl(126,591,'odd result? the sample may have hemolyzed: repeat it',{s:30})),620);
V('hkt',BI('รักษา K สูง','Treating high K'),'Treat high potassium by the ECG',()=>{const row=(k,y,h,t,sub,c,L2,cap,g)=>K(k,cap,250,y+40,R(20,y,960,h,WHI,c,18,5)+Tl(48,y+46,t,{s:33,w:700,c})+Tr(956,y+44,sub,{s:27,c:GRY})+L2.map((q,i)=>Tl(48,y+88+i*42,q,{s:29})).join('')+paper(700,y+62,256,h-78)+L(ecg(706,y+(k==='arr'?160:140),244,2,g),c,5));
 return K('sto','First: stop every potassium infusion',500,50,tag(500,44,'First: stop all potassium',INK,{s:36}))+row('arr',90,232,'P gone, QRS broad','now',RED,['1  calcium IV: 10% chloride 10 mL over 10 min,','    or 10% gluconate 10 mL over 3 to 5 min','2  bicarbonate 50–100 mEq over 10 to 20 min'],'Arrest is near: calcium first',{p:0,r:46,wd:.17,s:-32,t:44,tw:.17,qt:.52})+row('pea',340,190,'Peaked T','promptly',ORA,['1  50 mL of D50W + 10 units regular insulin','2  hemodialysis at once'],'Peaked T: insulin with glucose, dialysis',{r:52,t:50,tw:.13})+row('lab',548,190,'High value, normal ECG','within hours',TEM,['1  binding resin in the gut with 20% sorbitol','2  loop diuretic'],'Only the number is high: resin, diuretic',{r:56,t:14})},755);
V('hkm',BI('ยาทำอะไร','How each works'),'Shield, shift, then remove',()=>K('shi','Calcium shields the heart at once',180,220,A(180,200,1,heart())+L('M180 60C260 90 300 90 320 90C320 220 270 310 180 350C90 310 40 220 40 90C60 90 100 90 180 60Z','#b08a4e',9)+ion('Ca',290,320,38)+T(180,430,'shield',{s:36,w:700})+T(180,470,'calcium',{s:30}))+K('mov','Insulin and bicarbonate push K into cells',500,220,P(blob(510,210,120,12,.08,4),'url(#qCe)','#c0806a',6)+ion('K',510,210,34)+ar('M350 210H450','#7a4aa8',12)+T(510,430,'shift',{s:36,w:700})+T(510,470,'insulin, bicarbonate',{s:30}))+K('rem','Kidney, dialysis and gut take it out',830,220,A(820,190,1.1,kidney())+ion('K',900,310,34)+ar('M880 250L910 270','#7a4aa8',9)+T(830,430,'remove',{s:36,w:700})+T(830,470,'dialysis, diuretic, resin',{s:30}))+K('ald','Low aldosterone: fludrocortisone',500,560,T(500,550,'low aldosterone: fludrocortisone makes the kidney lose potassium',{s:29})),590);
topic('nascale',['sca','osw'],1,[
['b','{}Sodium ปกติ 135 ถึง 145 mEq/L เป็นตัวหลักที่คุมการเคลื่อนของน้ำ','{sca:no}Normal sodium is 135 to 145 mEq/L. It is the main control on where water goes.'],
['b','{}ต่ำแบบ moderate คือ 120 ถึง 130 {}severe คือต่ำกว่า 120 {}อาการมาจากเซลล์สมองบวม ปวดหัว ซึม ชัก หรือ coma','{sca:lm}Moderate hyponatremia is 120 to 130 {sca:ls}and severe is below 120. {sca:sy1}Symptoms come from a swelling brain: headache, lethargy, seizures or coma.'],
['n','{}Sodium สูง 146 ถึง 159 มักทนได้ {}เกิน 160 อันตราย {}ทำให้อ่อนแรง กระสับกระส่าย จน coma','{sca:hm}High sodium of 146 to 159 is fairly well tolerated, {sca:hs}but above 160 can harm, {sca:sy2}with weakness, restlessness and coma.'],['n','{}น้ำไหลไปหาฝั่งที่เกลือมากกว่า sodium ต่ำทำให้เซลล์บวม {}sodium สูงทำให้เซลล์หด','{osw:low}Water moves toward the saltier side. Low sodium outside makes cells swell, {osw:hi}and high sodium makes them shrink.'],
['b','{}ลดเร็วมักมีอาการ ลดช้าอาจไม่มีอาการเลยแม้ต่ำมาก {}สาเหตุที่พบบ่อยที่สุดของ sodium ต่ำคือสารน้ำ IV ที่เราให้มีน้ำมากเกินไป','{osw:acu}A fast fall gives symptoms; a slow one may give none even when severe. {osw:iat}The most common cause of low sodium is excess water in the IV fluids we give.'],
['n','{}ไม่มีอาการไหนจำเพาะ ต้องเจาะเลือดเท่านั้น','{sca:tes}No sign is specific, so a blood test is always required.']]);
topic('naglu',['glu','for'],'Box 33.4',[
['b','{}น้ำตาลสูงดึงน้ำออกจากเซลล์ {}sodium จึงถูกเจือจาง ทั้งที่น้ำทั้งตัวเท่าเดิม','{glu:dra}High glucose draws water out of the cells {glu:low}and dilutes the sodium, though total body water is unchanged.'],
['b','{}ค่าที่วัดได้ลดลง 1.6 mEq/L ต่อ glucose ทุก 100 mg/dL ที่เกิน 100 {}รักษาน้ำตาล แล้ว sodium จะกลับมาเอง','{glu:cor}The reading falls 1.6 mEq/L for every 100 mg/dL of glucose above 100. {glu:tre}Treat the glucose and the sodium returns by itself.'],
['n','{}Sodium deficit คือเป้าหมายลบค่าปัจจุบัน คูณน้ำทั้งตัว {}ซึ่งคิดเป็น 60% ของน้ำหนัก {}free water deficit คือ sodium หาร 140 ลบ 1 แล้วคูณน้ำทั้งตัว','{for:def}Sodium deficit is the goal minus the current value, times total body water, {for:tbw}which is 60% of weight. {for:fre}Free water deficit is sodium over 140, minus 1, times total body water.'],
['n','{}Osmolality คือ 2 เท่าของ sodium บวก BUN หาร 2.8 บวก glucose หาร 18 {}FeNa ต่ำกว่า 1% ชี้ไปทาง prerenal เกิน 2% ชี้ว่าไตเสียเอง','{for:osm}Osmolality is twice the sodium plus BUN over 2.8 plus glucose over 18. {for:fen}A FeNa below 1% suggests prerenal, above 2% an intrinsic renal disorder.']]);
topic('nacause',['hyc'],1,[
['b','{}ปกติพอ sodium ต่ำ ADH จะหยุดหลั่ง น้ำส่วนเกินจึงถูกขับทิ้ง','{hyc:nor}Normally, low sodium shuts off ADH and the extra water is passed.'],
['b','{}แต่คนที่ขาดน้ำยังหลั่ง ADH ต่อ เพราะร่างกายรักษาปริมาตรก่อน sodium {}ถ้าให้ 5% dextrose in water (D5W) ในคนกลุ่มนี้ sodium จะตกเร็ว','{hyc:dry}A volume-depleted patient keeps releasing ADH, because the body protects volume before sodium. {hyc:d5w}Give 5% dextrose in water here and sodium drops fast.'],
['n','{}สาเหตุอื่นคือเสียเกลือทางแผล ไหม้ เหงื่อ และทางเดินอาหาร {}หรือทางไตจากไตวายและ diuretic','{hyc:los}Other causes are salt lost through wounds, burns, sweat and the gut, {hyc:ren}or through the kidney in renal failure and with diuretics.'],
['b','{}Cerebral salt wasting ปัสสาวะได้ถึง 4 ถึง 6 ลิตรต่อวัน ต้องเติมเกลือคืน {}การผ่าตัดต่อมลูกหมากหรือมดลูกที่ใช้น้ำล้าง hypoosmotic ก็ทำให้ต่ำเฉียบพลันได้','{hyc:csw}Cerebral salt wasting can pass 4 to 6 liters of urine a day, and the salt must be replaced. {hyc:tur}Hypoosmotic irrigation in prostate or uterine surgery can cause acute hyponatremia.']]);
topic('siadh',['sia'],1,[
['b','{}วินิจฉัย SIADH ได้เฉพาะคนที่ปริมาตรน้ำปกติ','{sia:euv}SIADH can be diagnosed only when volume is normal.'],
['b','{}เลือดเจือจาง มักต่ำกว่า 270 {}แต่ปัสสาวะยังเข้มข้นเกิน 150 mmol/kg {}และ urine sodium เกิน 20 mmol/L','{sia:ser}Serum osmolality is often below 270, {sia:uos}yet urine stays above 150 mmol/kg {sia:una}with sodium above 20 mmol/L.'],
['n','{}เนื้องอกที่หลั่ง ADH ได้ เช่น small cell lung cancer กับ carcinoid และพบในผู้ป่วย AIDS ที่นอนโรงพยาบาลถึง 35%','{sia:cau}Small cell lung cancer and carcinoid can secrete ADH, and up to 35% of patients admitted with active AIDS have SIADH.'],
['b','{}รักษาด้วยการจำกัดน้ำ และต้องแยกจาก adrenal insufficiency','{sia:tre}Treat it by restricting fluid, and tell it apart from adrenal insufficiency.']]);
topic('hyperna',['hnt','slo'],1,[
['b','{}เจอ sodium สูง ให้ดูปริมาตรน้ำก่อน {}ถ้าแห้งจากอาเจียนหรือท้องเสีย ให้ isotonic fluid','{hnt:hypo}With high sodium, look at the volume first. {hnt:hypo}If dry from vomiting or diarrhea, give isotonic fluid.'],
['b','{}ถ้าปริมาตรปกติ นึกถึง DI ให้ free water กับ desmopressin {}ถ้าน้ำเกิน มักมาจาก hypertonic saline ที่เราให้ หรือ Conn กับ Cushing ให้ free water และอาจใช้ diuretic อย่างระวัง','{hnt:eu}With normal volume think of diabetes insipidus: free water and desmopressin. {hnt:hyper}With too much volume it is usually our own hypertonic fluid, or Conn or Cushing syndrome. Give free water, and a diuretic with care.'],
['b','{}อย่าลดเร็ว ไม่อย่างนั้นสมองจะบวม {}แบบเฉียบพลันลดได้ 1 ถึง 2 mEq ต่อชั่วโมง {}แบบเรื้อรังไม่เกิน 0.5 ต่อชั่วโมง และทุกรายไม่เกิน 8 ต่อวัน','{slo:fas}Do not lower it fast, or the brain swells. {slo:acu}In acute cases 1 to 2 mEq an hour at most; {slo:chr}in chronic cases 0.5 an hour. In every case, no more than 8 a day.'],
['n','{}Nephrogenic DI คือไตไม่ตอบสนองต่อ ADH ยาที่ทำให้เกิดคือ lithium, amphotericin B, demeclocycline และ glyburide ถ้าจาก lithium ใช้ amiloride วันละ 5 ถึง 10 mg','{hnt:ndi}In nephrogenic DI the kidney does not answer to ADH. Lithium, amphotericin B, demeclocycline and glyburide can cause it. Amiloride, 5 to 10 mg a day, treats the lithium kind.'],
['n','{}DDAVP พ่นจมูก 10 ไมโครกรัมวันละครั้งหรือสองครั้ง ใน ICU ให้ทาง IV {}มันเก็บน้ำแต่ไม่บีบหลอดเลือดเหมือน ADH','{slo:dda}DDAVP is given as 10 micrograms by nose once or twice a day, or IV in the ICU. {slo:swi}It keeps water but does not tighten vessels as ADH does.']]);
topic('hypok',['lok','kca'],1,[
['b','{}Potassium ในเลือดปกติราว 4.5 mmol/L แต่ส่วนใหญ่อยู่ในเซลล์ ค่าในเลือดลดนิดเดียวแปลว่าในเซลล์ขาดมาก','{kca:sma}Normal serum potassium is about 4.5 mmol/L, but most of it is in the cells. A small fall in blood means a large deficit inside.'],
['b','{}ต่ำกว่า 3.5 จะอ่อนแรง ลำไส้ไม่ขยับ หัวใจเต้นผิดจังหวะ ต่ำกว่า 2.5 บางรายกล้ามเนื้อสลาย ต่ำกว่า 2 อาจอัมพาตจนหายใจไม่ได้','{lok:lev}Below 3.5 come weakness, ileus and arrhythmia; below 2.5 rhabdomyolysis at times; below 2 flaccid paralysis that can stop breathing.'],
['b','{}ใน ECG คลื่น T แบนลงและมี U wave {}ถ้าใช้ digoxin อยู่ยิ่งเสี่ยง แม้ค่าอยู่แถวขอบล่างของปกติ','{lok:low}On the ECG the T wave flattens and a U wave appears. {lok:dig}Digoxin raises the risk of arrhythmia even at low-normal values.'],
['n','{}คนเรากินวันละ 50 ถึง 100 mmol และไตขับได้ตั้งแต่ 20 ถึง 400 {}เสียทางลำไส้ เช่น อาเจียน สายกระเพาะ fistula {}ทางไตจาก diuretic หรือ aldosterone สูง {}หรือย้ายเข้าเซลล์จาก insulin และ alkalosis','{kca:dai}We take in 50 to 100 mmol a day, and the kidneys can excrete 20 to 400. {kca:gut}It is lost from the gut by vomiting, tubes and fistulas, {kca:kid}from the kidney with diuretics or high aldosterone, {kca:cel}or moves into cells with insulin and alkalosis.']]);
topic('hypoktx',['ktx'],1,[
['b','{}เติม magnesium ก่อน ถ้า magnesium ต่ำ potassium จะแก้ไม่ขึ้น','{ktx:mg}Replace magnesium first. While it is low, potassium will not correct.'],
['b','{}ทางปากให้ 40 ถึง 100 mEq ต่อวัน แบ่ง 2 ถึง 4 ครั้ง {}ทาง IV 10 ถึง 20 mEq ต่อชั่วโมง','{ktx:ora}By mouth give 40 to 100 mEq a day in 2 to 4 doses. {ktx:iv}By vein give 10 to 20 mEq an hour.'],
['b','{}เกิน 10 mEq ต่อชั่วโมงต้องติด cardiac monitor {}ฉุกเฉินให้ได้ถึง 40 แต่ต้องผ่าน central vein','{ktx:mon}Above 10 mEq an hour the heart must be monitored. {ktx:cen}In an emergency up to 40 an hour may go through a central vein.'],
['n','{}ถ้ามี acidosis ด้วย ให้ potassium ก่อนแก้ pH {}ผู้ป่วยโรคหัวใจให้สูงกว่า 4.0 ส่วนไตเสียให้น้อยและช้าลง','{ktx:aci}With acidosis as well, give potassium before correcting pH. {ktx:car}In heart disease keep it above 4.0. In kidney disease give less, more slowly.']]);
topic('hyperk',['hik','tmi','hkc'],'Figure 33.21+',[
['b','{}Hyperkalemia คือเกิน 5.0 mmol/L อันตรายหลักคือหัวใจเต้นผิดจังหวะ','{hik:def}Hyperkalemia is above 5.0 mmol/L. The main danger is a lethal arrhythmia.'],
['b','{}เริ่มจาก T สูงแหลม {}ที่ 6 ถึง 7 คลื่น T สูงกว่า R {}ถ้า P หายและ QRS กว้าง หัวใจใกล้หยุด','{hik:pea}First the T wave peaks. {hik:hig}At 6 to 7 it stands taller than the R wave. {hik:wid}When P is gone and QRS is broad, arrest is near.'],
['b','{}T จาก potassium สูงจะแคบและสมมาตร {}ส่วน T จาก infarction ฐานกว้างและไม่สมมาตร','{tmi:hk}The T of high potassium is narrow and symmetric. {tmi:mi}The T of acute infarction is broad based and asymmetric.'],
['n','{}สาเหตุที่พบบ่อยที่สุดคือไตวาย {}นอกจากนี้คือเซลล์แตกจากขาดเลือดหรือ sepsis {}และยา เช่น spironolactone','{hkc:kid}The most common cause is renal failure, {hkc:cel}followed by cells broken in ischemia or sepsis, {hkc:dru}and drugs such as spironolactone.'],
['n','{}เลี่ยง succinylcholine ในแผลไหม้หรือนอนติดเตียงนาน {}ก่อนเปิดหลอดเลือดที่ขาดเลือดมา 4 ถึง 6 ชั่วโมงมักให้ bicarbonate {}ถ้าผลดูแปลก ให้เจาะซ้ำ เพราะ sample อาจ hemolysis','{hkc:suc}Succinylcholine is dangerous after burns or long bed rest. {hkc:rep}Before reopening an artery closed for 4 to 6 hours, bicarbonate is usually given. {hkc:hem}If the value looks wrong, repeat it: the sample may have hemolyzed.']]);
topic('hyperktx',['hkt','hkm'],'Box 33.5+',[
['b','{}อันดับแรกหยุด potassium ทุกทาง','{hkt:sto}First, stop all potassium.'],
['b','{}ถ้า P หายและ QRS กว้าง ให้ calcium ทันที คือ 10% calcium chloride 10 mL ใน 10 นาที หรือ 10% calcium gluconate 10 mL ใน 3 ถึง 5 นาที แล้วตามด้วย bicarbonate 50 ถึง 100 mEq','{hkt:arr}If P is lost and QRS broad, give calcium now: 10 mL of 10% calcium chloride over 10 minutes, or 10 mL of 10% calcium gluconate over 3 to 5 minutes. Then bicarbonate, 50 to 100 mEq.'],
['b','{}ถ้ามีแค่ T แหลม ให้ D50W 50 mL กับ regular insulin 10 units พร้อมเฝ้าดู glucose แล้วฟอกไต','{hkt:pea}With peaked T waves, give 50 mL of D50W with 10 units of regular insulin and watch the glucose, then hemodialysis.'],
['b','{}ถ้าค่าสูงแต่ ECG ปกติ ให้รักษาภายในไม่กี่ชั่วโมง ใช้ resin กับ loop diuretic','{hkt:lab}If only the number is high and the ECG normal, treat within hours with binding resin and a loop diuretic.'],
['n','{}Calcium ปกป้องหัวใจ {}insulin กับ bicarbonate แค่ย้าย potassium เข้าเซลล์ {}ต้องใช้ไต เครื่องฟอก หรือลำไส้จึงจะเอาออกจากตัวได้จริง','{hkm:shi}Calcium shields the heart. {hkm:mov}Insulin and bicarbonate only move potassium into cells. {hkm:rem}Only the kidney, dialysis or the gut takes it out of the body.']]);
// ==== calcium, magnesium, phosphate, source notes, review (pages 262-267)
V('caf',BI('Calcium สามแบบ','Three forms'),'Only free calcium works',()=>K('pro','Bound to protein, mostly albumin',230,200,O(150,190,64,ION.Prot[1],WHI,4)+T(150,201,'albumin',{s:28,c:WHI,w:700})+[[96,120],[208,120],[232,210],[84,250]].map(([x,y])=>ion('Ca',x,y,26)).join('')+T(160,310,'held by protein',{s:31,w:700}))+K('ani','About 6% is bound to small anions',500,190,ion('Ca',470,180,30)+ion('PO4',530,196,28)+T(500,310,'with anions ~6%',{s:31,w:700}))+K('fre','Ionized: about 45%, the active form',820,190,[[740,140],[820,190],[900,130],[780,240],[890,230]].map(([x,y])=>ion('Ca',x,y,34)).join('')+T(820,310,'free, ionized ~45%',{s:31,w:700,c:GRE})+T(820,348,'the one that works',{s:28}))
+K('ph','Alkalosis binds calcium, acidosis frees it',500,460,ar('M660 440H340',ORA,11)+T(500,420,'alkalosis: more bound',{s:30,c:ORA,w:700})+ar('M340 500H660',BLU,11)+T(500,540,'acidosis: more free',{s:30,c:BLU,w:700}))
+K('cor','Low albumin lowers the total: correct it',500,630,R(60,590,880,90,WHI,'#b08a4e',16,5)+T(500,648,'corrected Ca = total Ca + 0.8 × (4 – albumin)',{s:35,w:700}))+K('bon','99% is in the bones; normal total 8.5 to 10.5',500,740,A(120,740,.75,bone())+Tl(210,750,'99% lies in bone. Normal total: 8.5–10.5 mg/dL',{s:31,w:700})),790);
V('cah',BI('ใครคุม calcium','Who controls it'),'Three hormones keep calcium steady',()=>K('pth','PTH rises when calcium falls',500,100,O(390,90,17,'#d9a441','#8a6312',3)+O(430,74,17,'#d9a441','#8a6312',3)+O(392,130,17,'#d9a441','#8a6312',3)+O(434,122,17,'#d9a441','#8a6312',3)+Tl(480,90,'PTH from the parathyroids',{s:32,w:700,c:GLD})+Tl(480,130,'released when free calcium falls',{s:28}))
+ar('M400 170L200 280',GLD,9)+ar('M430 180L480 280',GLD,9)+K('bon','Bone: osteoclasts release calcium',180,370,A(170,360,1.1,bone())+T(170,440,'bone gives calcium',{s:30})+ion('Ca',250,300,26))+K('kid','Kidney: saves calcium, drops phosphate',500,370,A(490,370,.9,kidney())+T(500,490,'keeps calcium,|passes phosphate',{s:30}))+K('vit','Active vitamin D opens the gut',820,370,A(820,370,1,gut())+T(820,490,'absorbs calcium',{s:30}))
+K('dd','Skin or food, then liver, then kidney',500,600,Tl(40,606,'vitamin D:',{s:31,w:700,c:ORA})+tag(280,596,'skin, food',ORA,{s:28})+ar('M374 596H420',INK,7)+tag(500,596,'liver: 25-OH',ORA,{s:28})+ar('M610 596H650',INK,7)+tag(800,596,'kidney: 1,25-(OH)₂',ORA,{s:28}))+K('cal','Calcitonin does the opposite',500,690,T(500,696,'calcitonin, from thyroid C cells, does the opposite: calcium into bone',{s:29,c:BLU,w:700})),730);
V('cls',BI('Ca ต่ำ','Low calcium'),'Low calcium makes nerves jumpy',()=>K('ner','Tingling, spasm, tetany, seizures',220,200,L('M150 380V250Q150 220 180 210M190 380V240',SKN,50)+L('M170 210L150 120M190 200L190 100M212 206L228 110M232 226L262 150M150 250L100 210',SKN,20)+L('M300 120l-24 34l26 4l-28 38',YEL,9)+T(210,440,'tingling, cramps,|tetany, seizures',{s:31,w:700}))
+K('hea','The QT interval grows long',680,190,paper(380,70,590,200)+L(ecg(400,210,550,2,{r:90,qt:.62,tw:.16,t:30}),RED,6)+L('M478 246V256H672V246',PUR,6)+T(576,302,'long QT',{s:33,w:700,c:PUR})+T(676,346,'then heart block or ventricular fibrillation',{s:27}))
+K('hyp','Overbreathing makes it worse',680,430,A(470,430,.55,lungs())+Tl(540,420,'overbreathing: alkalosis',{s:30,w:700})+Tl(540,460,'binds still more calcium',{s:30}))+K('def','Below 8.4 mg/dL total',500,560,tag(500,560,'total below 8.4 mg/dL, or ionized below 4.5 mg/dL','#8a6a34',{s:31})),610);
const CLI={nec:[[-14,-14],[14,-14],[-14,14],[14,14]].map(([x,y])=>O(x,y,10,'#d9a53a','#8a6312',2.4)).join('')+L('M-28 -28L28 28',RED,6),mag:ion('Mg',0,0,30),pho:ion('PO4',0,0,30),pan:P('M-34 10C-36 -14 -14 -20 2 -12C14 -8 24 -18 34 -16C34 -4 22 4 8 8C-8 14 -18 26 -34 10Z','#f0b878','#a86a22',3)+O(-14,2,4,'#a86a22')+O(6,-2,4,'#a86a22'),hun:A(0,-4,.33,bone())+ar('M0 -40V-14','#8a6a34',6),cit:bbag(0,-32,.32),vit:O(0,0,14,'#f3bd2f','#b57a00',3)+seq(8,i=>{const a=i*Math.PI/4;return L(`M${n1(20*Math.cos(a))} ${n1(20*Math.sin(a))}L${n1(30*Math.cos(a))} ${n1(30*Math.sin(a))}`,'#d99a10',5)}),shk:A(0,16,1,dial(0,0,28,.2,RED))};
V('clc',BI('สาเหตุ Ca ต่ำ','Causes'),'Where the calcium went',()=>[['nec','No PTH: neck surgery','no PTH: neck surgery|1–2%, total thyroidectomy','#b0152a'],['mag','Low magnesium: PTH fails','low magnesium: less PTH,|and tissues ignore it','#3d9157'],['pho','Phosphate binds it: tumor lysis, rhabdomyolysis','phosphate surge: tumor lysis,|rhabdomyolysis','#b89400'],['pan','Pancreatitis traps it in fat','pancreatitis: trapped|in inflamed fat','#c4560f'],['hun','Hungry bone after parathyroid surgery','hungry bone after|parathyroid surgery','#8a6a34'],['cit','Citrate in fast transfusion','citrate in fast transfusion:|platelets, plasma','#1f5fa8'],['vit','Too little vitamin D','too little vitamin D,|resistance to PTH','#6b3f95'],['shk','After resuscitation from shock, and in sepsis','after shock and|in sepsis','#56727a']].map(([k,cap,t,c],i)=>K(k,cap,[250,740][i%2]+100,70+Math.floor(i/2)*150,R([20,510][i%2],16+Math.floor(i/2)*150,470,132,WHI,c,16,5)+A([62,552][i%2],82+Math.floor(i/2)*150,1,CLI[k])+Tl([104,594][i%2],72+Math.floor(i/2)*150,t,{s:28,w:700}))).join(''),630);
V('clt',BI('รักษา Ca ต่ำ','Treating low Ca'),'Giving calcium safely',()=>K('fir','First: 1 to 2 g gluconate over 10 to 20 minutes',200,170,bag(120,50,.9,'#efe3c8','Ca²⁺')+Tl(200,110,'1–2 g calcium gluconate',{s:32,w:700})+Tl(200,152,'= 100–200 mg of calcium',{s:29})+Tl(200,194,'over 10 to 20 minutes',{s:31,w:700,c:GRE}))+K('fas','Too fast can stop the heart',780,130,A(760,140,.7,heart())+no(820,80,1.2)+T(790,240,'faster: arrest',{s:31,w:700,c:RED}))
+K('inf','Then 0.5 to 1.5 mg of calcium per kg an hour',500,310,tag(500,310,'then calcium 0.5–1.5 mg/kg an hour','#8a6a34',{s:34}))+K('glu','Gluconate is kinder to tissue than chloride',500,390,ok(90,380,1.1)+Tl(126,391,'gluconate: less tissue damage if it leaks than chloride',{s:30}))+K('mix','Never in one line with bicarbonate or phosphate',500,444,no(90,434,1.1)+Tl(126,445,'never in one line with bicarbonate or phosphate',{s:30,w:700}))+K('mag','Correct magnesium as well',500,498,ion('Mg',90,490,24)+Tl(126,499,'low magnesium: 2 g over 10–15 min, then 1 g an hour',{s:30}))
+K('chr','Long term: calcium and vitamin D by mouth',500,600,R(60,550,880,110,WHI,TEAL,16,4)+T(500,592,'long term: oral calcium, then vitamin D',{s:31,w:700})+T(500,634,'aim near 8.0 mg/dL; higher spills calcium into the urine',{s:29})),690);
V('chs',BI('Ca สูง','High calcium'),'How high, and what it does',()=>[['mil','mild','10.5–12','#f8e3b5','10.5 to 12: mild; a short rise is usually silent'],['mod','moderate','12–14.5','#f3b98c','12 to 14.5: moderate'],['sev','severe','>15','#e8837a','Above 15: weak, stuporous'],['cri','crisis','>17','#b0152a','Above 17: arrhythmia, coma, renal failure']].map(([k,t,v,c,cap],i)=>K(k,cap,140+i*240,190-i*20,R(30+i*240,230-i*46,220,90+i*46,c,null,12)+T(140+i*240,284-i*20,v,{s:38,w:700,c:i===3?WHI:INK})+T(140+i*240,364,t,{s:30,w:700}))).join('')+T(120,60,'mg/dL',{s:27,c:GRY})
+K('sto','Stones, groans, moans',500,470,[['stones',170,A(150,470,.6,kidney())+P(blob(160,470,12,7,.4,3),'#fff3cf','#7a5a12',3)],['groans',500,A(500,470,.62,gut())],['moans',830,A(830,470,.65,brain())]].map(([t,x,s])=>s+T(x,570,t,{s:32,w:700})).join(''))+K('dry','Water and salt are lost: the patient is dry',500,650,drop(110,632,1.2,'#f0d987','#b98f3a')+drop(150,650,1,'#f0d987','#b98f3a')+Tl(190,650,'the kidney cannot concentrate: polyuria, and a dry patient',{s:30,w:700})),690);
V('chc',BI('PTH หรือมะเร็ง','PTH or cancer'),'Parathyroid or cancer?',()=>L('M500 20V470',LIN,3)+K('pth','Primary hyperparathyroidism: 85% one adenoma',250,200,T(250,50,'hyperparathyroidism',{s:34,w:700,c:GLD})+[[180,130],[320,130],[180,230]].map(([x,y])=>O(x,y,18,'#d9a441','#8a6312',3)).join('')+O(322,232,48,'#e8b64c','#8a6312',5)+T(250,330,'85% one adenoma,|15% all four glands',{s:30}))+K('lab1','PTH up, phosphate low, calcitriol usually up',250,430,T(250,420,'phosphate low, calcitriol up,|bone lost and built',{s:28}))
+K('hhm','Cancer: PTHrP copies PTH',750,200,T(750,50,'cancer (HHM, PTHrP)',{s:34,w:700,c:RED})+P(blob(750,180,76,13,.35,5),'#8a4a6a','#4d2238',5)+T(750,190,'PTHrP',{s:32,c:WHI,w:700})+T(750,330,'squamous cell, renal,|bladder, ovarian',{s:30}))+K('lab2','Calcitriol low, much calcium in the urine',750,430,T(750,420,'calcitriol low, more calcium|in urine, only bone loss',{s:28}))
+K('whe','Clinic: parathyroid. Hospital: cancer',500,530,tag(500,530,'general population: parathyroid.  in hospital: cancer',TEAL,{s:31}))+K('oth','Also drugs, immobility, milk-alkali',500,620,T(500,606,'also thiazides, lithium, vitamins A and D,|myeloma, bone metastases, long bed rest, milk-alkali',{s:29})),670);
V('cht',BI('รักษา Ca สูง','Treating high Ca'),'Fill first, then flush, then lock the bone',()=>[['sal',170,'1  fill','isotonic saline',bag(170,80,.85,'url(#qWa)','NaCl'),'First isotonic saline: they are dry'],['loo',500,'2  flush','loop diuretic',A(480,160,1.05,kidney())+drop(570,250,1.2,'#f0d987','#b98f3a')+ion('Ca',612,250,26),'Then a loop diuretic to pass calcium'],['bon',830,'3  lock bone','bisphosphonate',A(830,150,1.1,bone())+L('M790 210h80v60h-80zM806 210v-20q24 -26 48 0v20','#56727a',9),'Bisphosphonate: less release from bone']].map(([k,x,t,s,p,cap])=>K(k,cap,x+40,180,p+T(x,340,t,{s:35,w:700,c:TEAL})+T(x,382,s,{s:30}))).join('')
+K('cal','Calcitonin works sooner, but fades',500,480,R(60,430,430,100,WHI,BLU,14,4)+T(275,470,'calcitonin 4 U/kg q12h',{s:30,w:700,c:BLU})+T(275,510,'fast, then wears off',{s:29}))+K('slo','Bisphosphonate: strong but takes days',740,480,R(510,430,430,100,WHI,GLD,14,4)+T(725,470,'zoledronic acid first',{s:30,w:700,c:GLD})+T(725,510,'strong, but takes days',{s:29}))+K('dia','Renal failure: dialysis',300,590,ok(90,580,1.1)+Tl(126,591,'renal failure: hemodialysis',{s:31}))+K('cau','Cure the cause: remove the adenoma',300,644,ok(90,634,1.1)+Tl(126,645,'and treat the cause: remove the adenoma, treat the cancer',{s:31,w:700})),680);
V('mgb',BI('Magnesium','Magnesium'),'Magnesium hides in the cells',()=>K('ice','Less than 1% is outside the cells',240,240,P('M0 200H480V420H0Z','#cbe5f4')+P('M130 200L200 70L280 60L350 200L320 380L240 420L150 370Z','#d5ebdc',GRE,6)+ion('Mg',240,300,44)+L('M0 200H480','#4f9fd3',6)+T(240,150,'<1%',{s:36,w:700})+T(240,470,'blood shows only the tip',{s:31,w:700}))
+K('jobs','Every ATP reaction needs it; it blocks calcium',740,120,O(600,110,44,YEL,INK,4)+T(600,121,'ATP',{s:28,w:700})+Tl(664,100,'needed by every|ATP reaction',{s:30,w:700})+Tl(560,210,'natural calcium blocker',{s:30}))+K('nor','Normal 1.5 to 2.0 mEq/L',740,290,tag(740,290,'normal 1.5–2.0 mEq/L',GRE))
+K('loa','Load test: keeps over 30% means depleted',740,400,T(740,370,'give 800 mg IV:',{s:30,w:700})+T(740,412,'keeps >30%: depleted',{s:30,c:RED})+T(740,454,'keeps <20%: replete',{s:30,c:GRE}))+K('kid','The kidney can save up to 99.5%',500,570,A(130,570,.7,kidney())+Tl(220,560,'the kidney balances it: saves up to 99.5%',{s:31})+Tl(220,602,'when short, nearly none when full',{s:31})),640);
V('mgl',BI('Mg ต่ำ','Low magnesium'),'Low magnesium opens a potassium leak',()=>K('pum','Less ATP, so the pump slows',230,190,P(blob(230,190,140,12,.07,6),'url(#qCe)','#c0806a',6)+O(200,150,42,'#f1e6b4',GRY,4)+T(200,160,'ATP↓',{s:26,w:700,c:GRY})+ion('K',250,250,32))+K('lea','Potassium leaks into the urine',500,270,ar('M290 260H440','#7a4aa8',12)+L('M480 60V380','#c9a13a',76)+L('M480 60V380','#f5e3b0',60)+ion('K',480,250,30)+ion('K',480,340,26)+T(480,440,'urine',{s:30})).replace('','')+K('ref','Potassium will not correct until magnesium does',230,420,T(210,400,'so give magnesium first',{s:30,w:700,c:GRE}))
+K('tor','Severe: torsades de pointes',770,150,paper(580,60,400,190)+L('M590 155'+seq(38,i=>{const a=12+58*Math.abs(Math.sin(i*.17)),s=i%2?1:-1;return`L${n1(595+i*10)} ${n1(155+s*a)}`}),RED,4)+T(780,300,'torsades de pointes',{s:32,w:700,c:RED}))+K('ass','60% of low K have low Mg too',770,380,T(780,362,'60% of low K: low Mg too',{s:30,w:700})+T(780,402,'40% of low Mg: low K too',{s:30}))
+K('cau','Diuretics, diarrhea, alcohol, burns',500,520,T(500,520,'causes: diuretics, diarrhea, heavy alcohol, burns, diabetes',{s:30})).trim()+K('icu','11 to 65% of ICU patients, mostly silent',500,570,T(500,570,'11–65% of ICU patients, usually silent',{s:30,c:GRY})),600);
V('mgt',BI('เติม Mg','Giving Mg'),'How to replace magnesium',()=>[['tor','Torsades: 1 to 2 g over 5 minutes','torsades de pointes','1–2 g IV over 5 min',RED],['mi','Suspected infarct with low Mg: 2 g, then 18 g','infarct with low magnesium','2 g in 15 min, then 18 g in 24 h',ORA],['rep','Symptoms: 8 to 12 g on day 1, then 4 to 6 g','symptoms, body stores low','8–12 g day 1, then 4–6 g a day × 3–4 days',TEAL],['ora','Mild: by mouth','mild','by mouth',GRE]].map(([k,cap,a,b,c],i)=>K(k,cap,400,70+i*116,R(40,20+i*116,920,102,WHI,c,16,5)+Tl(70,62+i*116,a,{s:30,w:700,c})+Tl(70,102+i*116,b,{s:32,w:700})+[paper(800,30,140,82)+L('M806 71'+seq(20,j=>{const a=5+24*Math.abs(Math.sin(j*.3)),s=j%2?1:-1;return`L${n1(809+j*6.4)} ${n1(71+s*a)}`}),RED,3),A(870,190,.33,heart()),L('M806 346H936',INK,3)+[1,.5,.5,.5].map((v,j)=>R(812+j*32,346-72*v,24,72*v,ION.Mg[1],null,4)).join(''),P('M865 392H837A27 27 0 0 0 837 446H865Z',GRE)+R(810,392,110,54,'none',GRE,27,5)][i])).join('')+K('kid','Kidney disease: cut the dose 50 to 75%',300,530,A(110,540,.55,kidney())+Tl(180,532,'renal insufficiency: cut the dose by 50–75%',{s:31,w:700}))+K('ref','Watch the knee jerk while it runs',300,600,Tl(180,590,'check deep tendon reflexes during the infusion',{s:31})),630);
V('mgh',BI('Mg สูง','High magnesium'),'High magnesium: quiet, limp, then still',()=>K('ref','First the reflexes go',160,250,L('M90 120H190L230 300',SKN,46)+L('M200 330h50','#3a3f4a',26)+A(280,170,1,L('M0 0L-50 40','#8a5a34',9)+E(-58,46,22,13,'#c4560f','#7a3a12',3),0)+no(120,60,1.1)+T(170,410,'1  reflexes lost',{s:31,w:700}))+K('par','Then paralysis and apnea',500,250,A(500,240,.42,lie({eyes:1}))+T(500,410,'2  limp, no breath',{s:31,w:700}))+K('hea','Slow heart, low pressure, block, arrest',830,200,paper(680,110,300,190)+L(ecg(690,230,280,2,{r:70,pr:.3,wd:.12,s:-16,qt:.46,t:22}),RED,5)+T(830,340,'long PR, QRS, QT',{s:29})+T(830,410,'3  heart block, arrest',{s:31,w:700}))
+L('M60 450H940',LIN,3)+K('who','Renal failure, antacids, enemas, eclampsia drips',500,510,T(500,500,'renal failure, magnesium antacids and enemas,|infusions for preeclampsia',{s:30}))+K('sto','Stop the source',200,620,tag(100,610,'stop it',INK))+K('ca','Calcium gluconate 10%, 10 to 20 mL over 10 min',500,620,tag(450,610,'calcium gluconate 10%, 10–20 mL','#8a6a34',{s:27,w:470}))+K('dia','Dialysis clears it fastest',820,620,tag(840,610,'hemodialysis',RED))+K('sal','Kidneys work: saline and a loop diuretic',500,680,T(500,680,'saline and loop diuretic if the kidneys work',{s:29})),710);
V('pol',BI('Phosphate ต่ำ','Low phosphate'),'Low phosphate: no power, no oxygen',()=>K('dia','A weak diaphragm: hard to leave the ventilator',200,200,A(200,170,1.2,lungs())+L('M70 300Q200 230 330 300','#bf5145',16)+T(200,370,'weak diaphragm:|slow to wean',{s:31,w:700}))+(()=>{const c=chart(480,80,440,230,0,100,0,100);return c.axis([],[],'PO₂','O₂ on hemoglobin')+K('cur','Less 2,3-DPG: hemoglobin holds its oxygen',c.X(26),c.Y(66),c.cur([[0,0],[20,22],[32,56],[50,82],[75,95],[100,98]],GRY,6)+c.cur([[0,0],[12,22],[21,56],[36,84],[60,96],[100,99]],RED,8)+ar(`M${c.X(48)} ${c.Y(50)}H${c.X(26)}`,RED,8)+Tl(c.X(50),c.Y(44),'left shift: O₂',{s:28,c:RED,w:700})+Tl(c.X(50),c.Y(30),'is not released',{s:28,c:RED,w:700}))})()
+L('M60 460H940',LIN,3)+K('ref','Refeeding: food pulls phosphate into cells',500,560,R(70,500,860,120,'#fbf2d3','#b89400',18,5)+T(500,546,'refeeding after starvation: phosphate falls',{s:33,w:700})+T(500,592,'with magnesium, potassium and thiamine',{s:31}))+K('oth','After liver resection, trauma, burns, alkalosis',500,680,T(500,680,'also after major liver resection, trauma and burns',{s:30})),720);
V('pot',BI('แก้ phosphate','Treating phosphate'),'Too little, or too much',()=>L('M500 20V520',LIN,3)+K('low','Severe low: below 1.0, IV up to 45 mmol',250,200,T(250,56,'low: <2.5 mg/dL',{s:35,w:700,c:BLU})+ion('PO4',250,130,46)+T(250,230,'severe (<1.0): IV,',{s:31,w:700})+T(250,272,'up to 45 mmol, 20 an hour',{s:31}))+K('too','Too fast: it precipitates with calcium',250,350,ion('PO4',210,350,28)+ion('Ca',262,350,28)+T(250,416,'too fast: precipitates|with calcium',{s:29,c:RED}))+K('mod','Moderate: by mouth, up to triple intake',250,490,T(250,490,'moderate: by mouth',{s:30}))
+K('hig','High: above 4.5, from kidneys, cells, enemas',750,200,T(750,56,'high: >4.5 mg/dL',{s:35,w:700,c:RED})+[[690,130],[750,120],[810,134]].map(([x,y])=>ion('PO4',x,y,34)).join('')+T(750,230,'renal failure, dying cells,|phosphate laxatives, enemas',{s:29}))+K('cal','It drags calcium down: fix phosphate first',750,350,ion('Ca',700,340,30)+ar('M744 316V368','#b08a4e',9)+Tl(770,352,'calcium falls',{s:31,w:700})+T(750,416,'correct the phosphate first',{s:29,c:RED}))+K('trt','Fluids, loop diuretic, dialysis',750,490,T(750,490,'fluids, diuretic, dialysis',{s:30})),540);
V('nts',BI('หมายเหตุ','Notes'),'Where the book needs care',()=>[['cl','Chloride: text says LR least, table says 109 vs 98','chloride: LR “least”, but table 109 against 98'],['k','Drip: 20 mEq/L in the text, 40 in the table','potassium in the drip: 20 or 40 mEq/L'],['hk','SIADH part: “hypokalemia” should be high','adrenal failure: potassium is high, not low'],['cor','“Hypercortisolism” should be hypo-','test is for hypo-, not hypercortisolism'],['cit','Citrate: “eliminated”, yet it still causes low Ca','citrate: “eliminated”, yet still a cause'],['cri','Calcium crisis: above 17, or above 14','calcium crisis: above 17, or above 14'],['mg','Calcitriol dose printed in mg, usually µg','calcitriol dose: printed mg, usual unit µg'],['lym','Hodgkin sentence is garbled','“most cases” due to Hodgkin: garbled'],['na','Drip: 11.8 g is the weight of the salt','drip “sodium” 11.8 g: that is sodium chloride'],['mil','Mild low sodium, 130–138, overlaps normal','mild low sodium 130–138 overlaps normal'],['new','Newer than the book: 2025 and 2026','newer: sepsis guideline 2026, ATLS 11']].map(([k,cap,t],i)=>K(k,cap,120,46+i*68,num(70,54+i*68,i+1,i>9?TEAL:ORA,1)+Tl(120,65+i*68,t,{s:31}))).join(''),790);
topic('cab',['caf'],1,[
['b','{}Calcium 99% อยู่ในกระดูก ค่ารวมในเลือดปกติ 8.5 ถึง 10.5 mg/dL','{caf:bon}Bone holds 99% of calcium. The normal total in blood is 8.5 to 10.5 mg/dL.'],
['b','{}ส่วนหนึ่งจับกับโปรตีน ส่วนใหญ่คือ albumin {}ราว 6% จับกับ anion เล็ก ๆ {}ที่เหลือเป็น ionized calcium ราว 45% ซึ่งเป็นส่วนที่ออกฤทธิ์','{caf:pro}Part is bound to protein, mostly albumin. {caf:ani}About 6% is bound to small anions. {caf:fre}About 45% is ionized, and only this part is active.'],
['b','{}ถ้า albumin ต่ำ ค่ารวมจะต่ำตาม ให้บวก 0.8 ต่อ albumin ทุก 1 g/dL ที่ต่ำกว่า 4','{caf:cor}With low albumin the total falls too. Add 0.8 mg/dL for every 1 g/dL of albumin below 4.'],
['n','{}ภาวะด่างทำให้ calcium จับ albumin มากขึ้น ส่วนที่ใช้ได้จึงลด ภาวะกรดกลับกัน','{caf:ph}Alkalosis binds more calcium to albumin, so less is free. Acidosis does the reverse.']]);
topic('cahorm',['cah'],1,[
['b','{}พอ ionized calcium ลด parathyroid หลั่ง PTH {}ให้ osteoclast ปล่อย calcium จากกระดูก {}ให้ไตเก็บ calcium และทิ้ง phosphate','{cah:pth}When ionized calcium falls, the parathyroids release PTH. {cah:bon}Osteoclasts free calcium from bone, {cah:kid}and the kidney keeps calcium and passes phosphate.'],
['b','{}Vitamin D จากผิวหนังหรืออาหาร ถูกเปลี่ยนที่ตับก่อน แล้วจึงเป็นรูปที่แรงที่สุดที่ไต {}จากนั้นช่วยให้ลำไส้ดูดซึม calcium','{cah:dd}Vitamin D from skin or food is changed first in the liver, then in the kidney into its most potent form. {cah:vit}It makes the gut absorb calcium.'],
['n','{}Calcitonin จาก C cell ของ thyroid ทำตรงข้าม คือพา calcium เข้ากระดูก','{cah:cal}Calcitonin, from the C cells of the thyroid, does the opposite and sends calcium into bone.']]);
topic('hypoca',['cls','clc'],1,[
['b','{}Hypocalcemia คือค่ารวมต่ำกว่า 8.4 mg/dL {}ทำให้ชา ตะคริว tetany และชัก {}ใน ECG คลื่น QT ยาว อาจต่อเป็น heart block หรือ ventricular fibrillation','{cls:def}Hypocalcemia is a total below 8.4 mg/dL. {cls:ner}It brings tingling, cramps, tetany and seizures. {cls:hea}The QT interval lengthens and may lead to heart block or ventricular fibrillation.'],
['n','{}หายใจเร็วเกินทำให้เลือดเป็นด่าง ionized calcium ยิ่งลด','{cls:hyp}Hyperventilation causes alkalosis and lowers ionized calcium further.'],
['b','{}สาเหตุที่พบบ่อยที่สุดคือขาด PTH หลังผ่าตัดคอ พบ 1 ถึง 2% หลัง total thyroidectomy {}Magnesium ต่ำก็ทำให้ PTH หลั่งน้อยและไม่ออกฤทธิ์','{clc:nec}The most common cause is loss of PTH after neck surgery, in 1 to 2% after total thyroidectomy. {clc:mag}Low magnesium also cuts PTH and blunts its effect.'],
['b','{}Phosphate ที่ทะลักออกมาใน tumor lysis หรือ rhabdomyolysis จับ calcium ไป {}pancreatitis กักไว้ในไขมันที่อักเสบ {}และ citrate จากการให้เลือดเร็วก็จับ calcium','{clc:pho}The phosphate surge of tumor lysis or rhabdomyolysis takes calcium with it. {clc:pan}Pancreatitis traps it in inflamed fat. {clc:cit}Citrate from fast transfusion binds it.'],
['n','{}Hungry bone หลังผ่าตัด parathyroid คือกระดูกดูด calcium กลับอย่างรวดเร็ว {}หลัง shock และใน sepsis ก็พบบ่อย','{clc:hun}In hungry bone syndrome after parathyroid surgery, bone takes calcium up rapidly. {clc:shk}Low calcium is also frequent after shock and in sepsis.']]);
topic('hypocatx',['clt'],1,[
['b','{}ถ้ามีอาการ ซึ่งมักเป็นเมื่อค่ารวมต่ำกว่า 7.0 mg/dL หรือ ionized ต่ำกว่า 0.8 mmol/L ให้ calcium gluconate 1 ถึง 2 g ทาง IV ใน 10 ถึง 20 นาที {}ให้เร็วกว่านั้นหัวใจอาจหยุด','{clt:fir}With symptoms, usually at a total below 7.0 mg/dL or ionized below 0.8 mmol/L, give 1 to 2 g of calcium gluconate IV over 10 to 20 minutes. {clt:fas}Faster can cause cardiac arrest.'],
['b','{}ขนาดแรกนี้มีเนื้อ calcium 100 ถึง 200 mg แล้วหยดต่อโดยคิดเป็นเนื้อ calcium 0.5 ถึง 1.5 mg/kg ต่อชั่วโมง ไม่ใช่น้ำหนัก gluconate จนกินเองได้พอ','{clt:inf}That first dose holds 100 to 200 mg of calcium itself. Then infuse 0.5 to 1.5 mg of calcium per kg an hour, not of gluconate, until oral treatment works.'],
['n','{}Gluconate ดีกว่า chloride เพราะรั่วแล้วเนื้อตายน้อยกว่า {}ห้ามให้สายเดียวกับ bicarbonate หรือ phosphate เพราะตกตะกอน','{clt:glu}Gluconate is preferred, since it harms tissue less if it leaks. {clt:mix}Never share a line with bicarbonate or phosphate: an insoluble salt forms.'],
['b','{}แก้ magnesium ไปด้วย ให้ magnesium sulfate 2 g ใน 10 ถึง 15 นาที แล้ว 1 g ต่อชั่วโมง ระวังในคนที่ไตไม่ดี','{clt:mag}Correct magnesium as well: 2 g of magnesium sulfate over 10 to 15 minutes, then 1 g an hour, with care in renal insufficiency.'],
['n','{}ระยะยาวให้กิน calcium แล้วเสริม vitamin D ตั้งเป้าราว 8.0 mg/dL ถ้าสูงกว่านี้ calcium จะล้นออกปัสสาวะและเกิดนิ่ว ถ้าปัสสาวะมี calcium สูง เติม thiazide ได้','{clt:chr}For the long term, give oral calcium, then vitamin D, and aim for about 8.0 mg/dL. Higher levels spill calcium into the urine and risk stones. If urine calcium is high, a thiazide can be added.']]);
topic('hyperca',['chs','chc'],1,[
['b','{}Hypercalcemia เล็กน้อยคือ 10.5 ถึง 12 mg/dL {}ปานกลางคือ 12 ถึง 14.5 ถ้าสูงแค่ชั่วคราวมักไม่มีอาการ {}เกิน 15 จะอ่อนแรงและซึม {}เกิน 17 คือ crisis หัวใจเต้นผิดจังหวะ coma และไตวาย','{chs:mil}Mild hypercalcemia is 10.5 to 12 mg/dL, {chs:mod}and moderate is 12 to 14.5. A rise that soon passes usually gives no symptoms. {chs:sev}Above 15 come weakness and stupor. {chs:cri}Above 17 is a crisis with arrhythmia, coma and renal failure.'],
['n','{}อาการเรื้อรังคือนิ่ว ปวดท้อง และซึมเศร้า {}ไตเข้มข้นปัสสาวะไม่ได้ ผู้ป่วยจึงขาดน้ำ','{chs:sto}Chronic signs are stones, abdominal groans and psychic moans. {chs:dry}The kidney cannot concentrate urine, so patients are dry.'],
['b','{}คนทั่วไปมักเป็นจาก hyperparathyroidism ในโรงพยาบาลมักเป็นจากมะเร็ง ที่พบบ่อยที่สุดคือ breast cancer {}Hyperparathyroidism 85% มาจาก adenoma ต่อมเดียว {}และ phosphate มักต่ำ','{chc:whe}In the general population the usual cause is hyperparathyroidism; in hospital it is cancer, most often of the breast. {chc:pth}In hyperparathyroidism, 85% have a single adenoma, {chc:lab1}and phosphate is typically low.'],
['b','{}มะเร็งมักสร้าง PTHrP ที่เลียนแบบ PTH {}แต่ calcitriol จะต่ำ และ calcium ออกปัสสาวะมากกว่า','{chc:hhm}Cancer often makes PTHrP, which mimics PTH, {chc:lab2}but calcitriol is low and more calcium is lost in the urine.'],
['n','{}สาเหตุอื่นคือ thiazide, lithium, vitamin A และ D, myeloma, นอนนิ่งนาน และ milk-alkali syndrome','{chc:oth}Other causes are thiazides, lithium, vitamins A and D, myeloma, long immobility and milk-alkali syndrome.']]);
topic('hypercatx',['cht'],1,[
['b','{}เริ่มด้วย isotonic saline เพราะผู้ป่วยขาดน้ำ {}แล้วให้ loop diuretic ขับ calcium ออก','{cht:sal}Start with isotonic saline, because these patients are dry. {cht:loo}Then give a loop diuretic to pass calcium.'],
['b','{}Bisphosphonate ลดการปล่อย calcium จากกระดูก แรงแต่ใช้เวลาหลายวัน {}ตัวเลือกแรกคือ zoledronic acid','{cht:bon}Bisphosphonates reduce release from bone. {cht:slo}They are strong but take days. Zoledronic acid is the first choice.'],
['n','{}Calcitonin ฉีดใต้ผิวหนัง 4 U/kg ทุก 12 ชั่วโมงออกฤทธิ์เร็วกว่า แต่ใช้ไปสักพักจะดื้อ','{cht:cal}Calcitonin, 4 U/kg under the skin every 12 hours, acts sooner but wears off with time.'],
['b','{}ไตวายให้ฟอกไต {}และต้องรักษาต้นเหตุเสมอ เช่น ผ่าตัด adenoma','{cht:dia}In renal failure use hemodialysis. {cht:cau}Always treat the cause, such as removing the adenoma.'],
['n','{}ถ้า lymphoma สร้าง calcitriol จนสูง มักตอบสนองดีต่อ corticosteroid','{cht:cau}When a lymphoma raises calcium by making calcitriol, corticosteroids usually work well.']]);
topic('mgbas',['mgb'],1,[
['b','{}Magnesium อยู่นอกเซลล์ไม่ถึง 1% ค่าในเลือดจึงไม่บอกปริมาณในตัว {}ค่าปกติ 1.5 ถึง 2.0 mEq/L','{mgb:ice}Less than 1% of magnesium is outside the cells, so the blood level says little about body stores. {mgb:nor}Normal is 1.5 to 2.0 mEq/L.'],
['b','{}ปฏิกิริยาที่ใช้ ATP ทุกตัวต้องมีมัน และมันยังต้าน calcium channel ด้วย','{mgb:jobs}Every reaction powered by ATP needs it, and it is a natural calcium channel antagonist.'],
['n','{}ทดสอบได้โดยให้ 800 mg ทาง IV ถ้าเก็บไว้เกิน 30% แปลว่าขาด ถ้าต่ำกว่า 20% แปลว่าพอ','{mgb:loa}A load test helps: after 800 mg IV, keeping more than 30% means depleted, less than 20% replete.'],
['n','{}ไตเป็นตัวปรับ ตอนขาดดูดกลับได้ถึง 99.5% ตอนเกินแทบไม่ดูดกลับ','{mgb:kid}The kidney balances it, reabsorbing up to 99.5% when short and almost none in excess.']]);
topic('hypomg',['mgl','mgt'],1,[
['b','{}Magnesium ต่ำทำให้ ATP น้อย ปั๊มช้าลง {}potassium จึงรั่วออกทางปัสสาวะ {}และจะแก้ไม่ขึ้นจนกว่าจะเติม magnesium','{mgl:pum}Low magnesium slows ATP production and the pump. {mgl:lea}Potassium leaks into the urine {mgl:ref}and will not correct until magnesium is replaced.'],
['b','{}อันตรายที่สุดคือ torsades de pointes {}ผู้ป่วย potassium ต่ำ 60% มี magnesium ต่ำด้วย','{mgl:tor}The gravest danger is torsades de pointes. {mgl:ass}Of patients with low potassium, 60% have low magnesium too.'],
['n','{}พบใน ICU 11 ถึง 65% ส่วนใหญ่ไม่มีอาการ {}สาเหตุคือ diuretic ท้องเสีย แอลกอฮอล์ และแผลไหม้','{mgl:icu}It is found in 11 to 65% of ICU patients, usually without symptoms. {mgl:cau}Diuretics, diarrhea, alcohol and burns are causes.'],
['b','{}Torsades ให้ magnesium sulfate 1 ถึง 2 g ใน 5 นาที {}สงสัย infarction ที่ magnesium ต่ำ ให้ 2 g ใน 15 นาที แล้ว 18 g ใน 24 ชั่วโมง {}ถ้าต้องเติมทั้งตัว ให้ 8 ถึง 12 g ใน 24 ชั่วโมงแรก แล้ว 4 ถึง 6 g ต่อวัน อีก 3 ถึง 4 วัน','{mgt:tor}For torsades give 1 to 2 g of magnesium sulfate over 5 minutes. {mgt:mi}For suspected infarction with low magnesium give 2 g over 15 minutes, then 18 g over 24 hours. {mgt:rep}To refill the stores give 8 to 12 g in the first 24 hours, then 4 to 6 g a day for 3 or 4 days.'],
['n','{}รายเล็กน้อยให้กินได้ {}ไตเสียให้ลดขนาดลง 50 ถึง 75% {}และตรวจ deep tendon reflex ระหว่างให้','{mgt:ora}Mild cases can take it by mouth. {mgt:kid}In renal insufficiency cut the dose by 50 to 75%, {mgt:ref}and check deep tendon reflexes during the infusion.']]);
topic('hypermg',['mgh'],1,[
['b','{}Magnesium สูงกดเส้นประสาท เริ่มจาก reflex หาย {}แล้วอัมพาตและหยุดหายใจ {}หัวใจเต้นช้า ความดันต่ำ PR, QRS, QT ยาว จนเกิด heart block หรือหยุดเต้น','{mgh:ref}High magnesium blocks nerve signals. Reflexes go first, {mgh:par}then paralysis and apnea. {mgh:hea}The heart slows, pressure drops, PR, QRS and QT lengthen, and heart block or arrest can follow.'],
['n','{}มักเกิดในไตวาย หรือได้ยาลดกรด ยาสวนที่มี magnesium หรือยาหยดใน preeclampsia ซึ่งให้ 4 ถึง 6 g แล้ว 1 ถึง 2 g ต่อชั่วโมง ได้ระดับ 4 ถึง 8 mg/dL','{mgh:who}It comes mostly with renal failure, magnesium antacids or enemas, or infusions for preeclampsia, where 4 to 6 g and then 1 to 2 g an hour give levels of 4 to 8 mg/dL.'],
['b','{}หยุดตัวที่ให้ {}ให้ calcium gluconate 10% 10 ถึง 20 mL ใน 10 นาทีเพื่อปกป้องหัวใจ {}ถ้าไตเสีย ให้ฟอกไต ซึ่งลดได้เร็วที่สุด','{mgh:sto}Stop the source. {mgh:ca}Protect the heart with 10 to 20 mL of 10% calcium gluconate over 10 minutes. {mgh:dia}In renal insufficiency hemodialysis lowers it fastest.'],
['n','{}ถ้าไตยังดี แค่หยุดให้ก็ลงเอง มักให้ normal saline และ loop diuretic ช่วยขับด้วย แม้ยังไม่มีงานวิจัยรองรับชัด','{mgh:sal}With working kidneys, stopping the source is enough. Saline and a loop diuretic are often added, though no study clearly supports them.']]);
topic('hypophos',['pol','pot'],1,[
['b','{}Phosphate ปกติ 2.5 ถึง 4.5 mg/dL ถ้าต่ำเซลล์ขาดพลังงาน กะบังลมอ่อนแรงและหย่าเครื่องช่วยหายใจยาก','{pol:dia}Normal phosphate is 2.5 to 4.5 mg/dL. When it is low, cells lack energy: the diaphragm weakens and weaning from the ventilator is slow.'],
['b','{}2,3-DPG ลด hemoglobin จึงจับออกซิเจนแน่น ไม่ปล่อยให้เนื้อเยื่อ','{pol:cur}With less 2,3-DPG, hemoglobin holds its oxygen and gives less to tissue.'],
['b','{}Refeeding syndrome เกิดในคนขาดอาหารนานแล้วได้อาหาร จุดเด่นคือ phosphate ต่ำ ร่วมกับ magnesium, potassium และ thiamine ต่ำ จึงต้องเริ่มอาหารช้า ๆ','{pol:ref}Refeeding syndrome strikes the long undernourished when feeding starts. Its hallmark is low phosphate, with low magnesium, potassium and thiamine. Refeed slowly.'],
['n','{}Phosphate ต่ำยังพบหลังตัดตับมาก และใน trauma หรือแผลไหม้','{pol:oth}Low phosphate also follows major liver resection, trauma and burns.'],
['b','{}ถ้าต่ำกว่า 1.0 ให้ทาง IV ได้ถึง 45 mmol ไม่เกิน 20 ต่อชั่วโมง {}เร็วเกินจะตกตะกอนกับ calcium','{pot:low}Below 1.0 give it IV, up to 45 mmol at no more than 20 an hour. {pot:too}Too fast, and it precipitates with calcium.'],
['n','{}รายปานกลางให้กินได้ แบ่งให้ถึงสามเท่าของปกติ เลือก sodium หรือ potassium phosphate ตามระดับ potassium','{pot:mod}Moderate cases can take it by mouth, up to three times the normal intake in divided doses. Choose sodium or potassium phosphate by the potassium level.']]);
topic('hyperphos',['pot'],1,[
['b','{}Phosphate เกิน 4.5 มักมาจากไตวาย เซลล์แตก หรือยาระบายกับยาสวนที่มี phosphate','{pot:hig}Phosphate above 4.5 mostly comes from renal failure, dying cells, or phosphate laxatives and enemas.'],
['b','{}มันดึง calcium ให้ต่ำ ต้องแก้ phosphate ก่อน จึงค่อยแก้ calcium','{pot:cal}It pulls calcium down. Correct the phosphate before the calcium.'],
['n','{}ถ้าไตดีจะลงเอง ช่วยด้วย crystalloid และ loop diuretic แต่ saline อาจทำให้ calcium ต่ำลงอีก ถ้าไตเสียให้ฟอกไต','{pot:trt}With good kidneys it settles quickly, helped by crystalloid and a loop diuretic, though saline can lower calcium further. With poor kidneys use hemodialysis.'],
['n','{}Acetazolamide 10 ถึง 15 mg/kg ทุก 3 ถึง 4 ชั่วโมง ช่วยขับ phosphate ได้ ถ้าสูงเรื้อรัง ให้คุมอาหารที่มี phosphate และกิน phosphate binder พร้อมอาหาร','{pot:trt}Acetazolamide, 10 to 15 mg/kg every 3 to 4 hours, can help pass phosphate. For long-standing cases use a low-phosphate diet and a phosphate binder with meals.']]);
topic('notes',['nts'],[1,'Newer guidance, not from the book: Prescott H, et al. Surviving Sepsis Campaign 2026. Crit Care Med 2026, doi:10.1097/CCM.0000000000007075','Newer guidance, not from the book: Advanced Trauma Life Support, 11th ed., American College of Surgeons, 2025'],[
['n','{}เนื้อหาบอกว่า LR มี chloride น้อยที่สุด แต่ในตาราง LR มี 109 ส่วน Plasma-Lyte มี 98 ตารางยังเขียนว่า Plasma-Lyte มี lactate ทั้งที่เนื้อหาบอกว่าเป็น acetate','{nts:cl}The text says LR has the least chloride, yet the table gives LR 109 and Plasma-Lyte 98. The table also lists lactate in Plasma-Lyte, where the text says acetate.'],
['n','{}น้ำ maintenance ในเนื้อหามี potassium 20 mEq/L แต่ใต้ตารางเขียน 40 ตัวเลขรวม 53 mEq ตรงกับ 20 น้ำ 2760 mL น่าจะเป็น 2640 คือ 110 mL ต่อชั่วโมงครบ 24 ชั่วโมง ซึ่งตรงกับ dextrose และเกลือแร่ในตาราง','{nts:k}The maintenance drip has 20 mEq/L of potassium in the text but 40 under the table. The total of 53 mEq fits 20. The water, 2760 mL, should probably be 2640: that is 110 mL an hour for 24 hours, and it fits the dextrose and the salts in the table.'],
['n','{}ตอน SIADH เขียนว่า adrenal insufficiency มี hypokalemia น่าจะเป็น hyperkalemia ตามที่เขียนไว้ในส่วน adrenal {}และคำว่า hypercortisolism ตอนใช้ dexamethasone น่าจะเป็น hypocortisolism','{nts:hk}The SIADH section says adrenal insufficiency comes with hypokalemia. The adrenal section says hyperkalemia, which is right. {nts:cor}Where dexamethasone is recommended, hypercortisolism should probably read hypocortisolism.'],
['n','{}เล่มเขียนว่าเลิกใช้ citrate ในธนาคารเลือดแล้ว แต่ต่อมาบอกว่า citrate จากการให้เลือดเร็วทำให้ calcium ต่ำ {}และ calcium crisis ให้เกณฑ์ไว้ทั้งเกิน 17 และเกิน 14','{nts:cit}The book says citrate is no longer used in blood banking, then warns that citrate from fast transfusion lowers calcium. {nts:cri}It also sets hypercalcemic crisis at above 17 in one place and above 14 in another.'],
['b','{}ขนาด 1,25-dihydroxyvitamin D ในเล่มพิมพ์เป็น mg แต่ขนาดที่ใช้ทั่วไปเป็นไมโครกรัม บทเรียนนี้จึงไม่ใส่ตัวเลขนี้ {}และประโยคที่ว่า hypercalcemia ส่วนใหญ่เกิดจาก Hodgkin น่าจะพิมพ์ตก','{nts:mg}The dose of 1,25-dihydroxyvitamin D is printed in milligrams, while the usual dose is in micrograms, so this lesson leaves the number out. {nts:lym}The sentence that most hypercalcemia comes from Hodgkin disease seems to have lost some words.'],
['n','{}ตาราง maintenance เขียนว่า sodium 11.8 g เท่ากับ 203 mEq แต่ 11.8 g คือน้ำหนักของ sodium chloride ถ้าคิดเฉพาะ sodium จะได้ราว 4.7 g {}และช่วง mild hyponatremia 130 ถึง 138 ซ้อนกับค่าปกติที่เริ่มจาก 135','{nts:na}The maintenance table gives sodium as 11.8 g, or 203 mEq, but 11.8 g is the weight of sodium chloride. The sodium alone weighs about 4.7 g. {nts:mil}The range for mild hyponatremia, 130 to 138, overlaps the normal range, which starts at 135.'],
['n','{}ใหม่กว่าเล่ม: แนวทาง sepsis ปี 2026 ยังไม่ให้ใช้ qSOFA คัดกรองอย่างเดียว และให้ใช้ NEWS, MEWS หรือ SIRS แทน ส่วน ATLS ฉบับที่ 11 ปี 2025 ให้ห้ามเลือดภายนอกที่ออกรุนแรงก่อนดูทางเดินหายใจ เน้น permissive hypotension ให้เลือดเร็ว และใช้ crystalloid น้อย','{nts:new}Newer than the book: the 2026 sepsis guideline still advises against screening with qSOFA alone and prefers NEWS, MEWS or SIRS. The 11th edition of ATLS, from 2025, controls severe external bleeding before the airway, and favors permissive hypotension, early blood and little crystalloid.']]);
topics.recall={recall:[
[BI('Shock คืออะไร','What is shock?'),BI('เนื้อเยื่อได้ perfusion ไม่พอ ไม่ใช่แค่ขาดออกซิเจน','Inadequate perfusion of tissue, not only a lack of oxygen.')],
[BI('Class ไหนของ ATLS ที่ความดันเพิ่งเริ่มตก','In which ATLS class does blood pressure first fall?'),BI('Class III เสียเลือด 30 ถึง 40% หรือราว 2 ลิตร','Class III, after losing 30 to 40%, or about 2 liters.')],
[BI('Shock index คำนวณอย่างไร','How is the shock index worked out?'),BI('ชีพจรหารด้วย systolic pressure','Heart rate divided by systolic pressure.')],
[BI('Lethal triad มีอะไรบ้าง และตัดวงจรอย่างไร','What makes the lethal triad, and how is it broken?'),BI('Acidosis, hypothermia, coagulopathy ตัดด้วยการหยุดเลือดและหยุดความเย็น','Acidosis, hypothermia and coagulopathy. Stop the bleeding and the cooling.')],
[BI('ทำไมต้องอุ่นน้ำเกลือ','Why warm the fluids?'),BI('เพื่อไม่ให้ผู้ป่วยเย็นลง น้ำ 40°C 1 ลิตรให้ความร้อนแค่ 6 kcal','To avoid cooling the patient. One liter at 40°C gives only 6 kcal.')],
[BI('TEG: R ยาว MA แคบ LY30 สูง บอกอะไร','TEG: what do a long R, a small MA and a high LY30 mean?'),BI('ขาด factor, clot อ่อน และละลายเร็วเกิน','Too few factors, a weak clot, and lysis that is too fast.')],
[BI('TXA ต้องให้ภายในกี่ชั่วโมง','How soon must TXA be given?'),BI('ภายใน 3 ชั่วโมง ช้ากว่านั้นอาจเป็นโทษ','Within 3 hours. Later it may harm.')],
[BI('ปกติร่างกายใช้ออกซิเจนกี่เปอร์เซ็นต์ของที่ส่งไป','What share of delivered oxygen is normally used?'),BI('25% เลือดดำรวมจึงยังอิ่มตัว 75%','25%, so mixed venous blood is still 75% saturated.')],
[BI('นิยาม sepsis ปัจจุบันใช้อะไร','How is sepsis defined now?'),BI('การติดเชื้อร่วมกับ SOFA เพิ่ม 2 คะแนน','Infection with a rise of 2 points in SOFA.')],
[BI('Permissive hypotension คืออะไร','What is permissive hypotension?'),BI('ยอมให้ความดันต่ำจนกว่าจะห้ามเลือดได้ เพื่อไม่ให้ clot หลุด','Accepting a low pressure until bleeding is controlled, so the clot is not dislodged.')],
[BI('Damage control resuscitation มีหลักอะไร','What are the parts of damage control resuscitation?'),BI('ห้ามเลือดเร็ว ความดันต่ำพอรับได้ crystalloid น้อย ให้เลือดเร็ว และพิจารณายาช่วยการแข็งตัว','Rapid bleeding control, permissive hypotension, little crystalloid, early blood products and clotting drugs when needed.')],
[BI('ทำไม normal saline มาก ๆ ทำให้เป็นกรด','Why does a lot of normal saline cause acidosis?'),BI('Chloride เกิน ทำให้ bicarbonate ลด เป็น non-anion-gap acidosis','Extra chloride lowers bicarbonate, giving a non-anion-gap acidosis.')],
[BI('Maintenance ของคน 73 กิโลกรัมเท่าไร','What is the maintenance rate at 73 kg?'),BI('113 mL ต่อชั่วโมง','113 mL an hour.')],
[BI('ลด sodium ในภาวะ hypernatremia เรื้อรังได้เร็วแค่ไหน','How fast may chronic hypernatremia be corrected?'),BI('ไม่เกิน 0.5 mEq ต่อชั่วโมง และไม่เกิน 8 ต่อวัน','No more than 0.5 mEq an hour and 8 a day.')],
[BI('Hyperkalemia ที่ P หายและ QRS กว้าง ให้อะไรก่อน','High potassium with no P wave and a broad QRS: what comes first?'),BI('Calcium ทาง IV เพื่อปกป้องหัวใจ','IV calcium, to protect the heart.')],
[BI('ทำไมต้องแก้ magnesium ก่อน potassium','Why correct magnesium before potassium?'),BI('ถ้า magnesium ต่ำ potassium จะรั่วทางไตไม่หยุด','While magnesium is low, potassium keeps leaking through the kidney.')],
[BI('ECG ของ hypocalcemia เป็นอย่างไร','What does low calcium do to the ECG?'),BI('QT ยาว','It lengthens the QT interval.')],
[BI('Refeeding syndrome มีจุดเด่นคืออะไร','What is the hallmark of refeeding syndrome?'),BI('Phosphate ต่ำ','Low phosphate.')]]};
// arrow tips moved off the words, made by tips.py
Object.assign(TP,{'map:cell':[240,196],
'map:stop':[552,156],
'map:blood':[820,391],
'map:tri':[517,384],
'map:day':[318,648],
'tk:chg':[269,76],
'ann:ti':[673,96],
'def:use':[920,155],
'wor:le':[107,104],
'wor:gu':[107,222],
'wor:ch':[107,340],
'wor:gr':[107,458],
'wor:ne':[107,576],
'wor:cr':[107,694],
'kin:li':[584,406],
'kin:th':[893,400],
'bla:vas':[906,430],
'bla:ecf':[574,613],
'mod:con':[217,289],
'mod:unc':[577,300],
'mod:hyb':[903,289],
'sy2:vei':[381,120],
'sy2:hea':[708,130],
'sy2:pul':[339,330],
'sy2:bp':[627,286],
'sy2:res':[181,556],
'sy2:che':[756,639],
'sy2:tem':[125,700],
'nsl:fre':[541,187],
'riw:ca':[626,330],
'riw:k':[405,564],
'riw:acd':[793,29],
'riw:oth':[545,418],
'rin:thr':[667,638],
'har:add':[434,143],
'har:lac':[443,620],
'ret:out':[517,460],
'ret:few':[229,667],
'ret:ok':[734,763],
'ret:not':[508,880],
'ww2:pea':[169,207],
'ww2:chu':[492,206],
'xfu:cit':[628,690],
'atl:c1':[350,207],
'atl:c2':[538,207],
'atl:c3':[726,207],
'atl:c4':[904,206],
'six:hyp':[717,512],
'why:arb':[511,83],
'why:old':[339,633],
'why:min':[202,216],
'why:bre':[492,206],
'why:pul':[822,206],
'nos:surg':[176,362],
'nos:rbc':[176,454],
'nos:sev':[166,554],
'hr1:rel':[332,712],
'avb:lac':[270,285],
'avb:adr':[186,500],
'avb:ano':[352,482],
'avb:slo':[778,416],
'avb:vdr':[694,560],
'avb:vla':[920,497],
'hbl:nor':[438,115],
'hbl:low':[522,266],
'hbl:hrv':[232,586],
'hbl:crm':[815,518],
'hyp:eld':[708,756],
'end:lac':[185,194],
'end:bas':[435,193],
'end:ble':[875,194],
'sin:si':[323,145],
'sin:sho':[785,148],
'sin:msi':[303,312],
'sin:hi':[227,472],
'sin:lo':[737,472],
'sco:al1':[620,76],
'sco:al2':[925,95],
'fir:old':[58,560],
'fir:new':[306,651],
'shu:mus':[171,260],
'shu:adr':[183,506],
'shu:sig':[760,676],
'bas:fix':[157,590],
'bas:chl':[664,622],
'bas:kid':[156,740],
'sym:bar':[141,150],
'sym:hea':[850,205],
'sym:los':[170,599],
'raa:a1':[427,191],
'raa:ace':[714,135],
'raa:a2':[735,422],
'raa:ald':[374,464],
'raa:tub':[409,700],
'raa:end':[868,504],
'adv:hyp':[227,139],
'adv:cap':[820,476],
'tri:aci':[564,130],
'tri:hyp':[808,520],
'tri:coa':[206,480],
'tri:ble':[500,351],
'tri:flu':[894,717],
'tri:cut':[511,783],
'rot:num':[838,82],
'rot:enz':[848,603],
'bic:amp':[157,185],
'bic:eq':[613,190],
'bic:bp':[913,179],
'bic:ven':[754,555],
'tha:co':[573,184],
'tha:na':[814,213],
'tha:clo':[538,316],
'tha:col':[573,404],
'tha:dos':[473,636],
'tha:ris':[178,720],
'tha:pro':[779,768],
'col:ice':[249,177],
'col:arr':[138,458],
'col:tra':[421,687],
'col:acc':[653,790],
'die:acc':[743,163],
'die:fou':[96,630],
'die:sev':[833,656],
'die:ski':[134,788],
'die:new':[516,792],
'ccl:enz':[226,170],
'ccl:lab':[238,508],
'ccl:wor':[928,560],
'cal:one':[227,251],
'cal:bas':[460,389],
'cal:con':[834,390],
'cal:ten':[640,513],
'cal:why':[506,815],
'wm1:wet':[789,584],
'wm1:ext':[627,64],
'wm1:int':[946,65],
'wm1:fat':[513,736],
'wm2:air':[399,20],
'wm2:skin':[431,166],
'wm2:fir':[435,712],
'wm2:lav':[380,413],
'wm2:cav':[473,500],
'wm2:cpb':[853,560],
'ecm:sur':[249,463],
'ecm:avr':[820,494],
'ecm:std':[768,658],
'ecm:bpd':[776,710],
'coa:col':[531,83],
'coa:aci':[817,174],
'coa:dil':[870,347],
'coa:use':[784,564],
'coa:lys':[370,565],
'coa:pla':[154,331],
'coa:end':[260,257],
'ptt:one':[254,175],
'ptt:nor':[843,136],
'ptt:ser':[506,190],
'ptt:pla':[746,290],
'teg:co':[393,586],
'teg:fi':[816,586],
'teg:r':[139,340],
'te2:r':[257,139],
'te2:sh':[751,139],
'teg:k':[240,377],
'te2:a':[257,429],
'teg:ma':[500,301],
'te2:m':[751,429],
'te2:l':[504,719],
'pcc:war':[528,184],
'pcc:bra':[568,250],
'pcc:fas':[588,338],
'pcc:tri':[546,616],
'txa:thr':[316,600],
'txa:nnt':[706,720],
'txb:cr3':[244,225],
'txb:mil':[543,120],
'txb:sev':[803,130],
'txb:dos':[763,328],
'txb:tbi':[727,542],
'txb:why':[515,702],
'hil:hil':[780,156],
'hil:ter':[812,532],
'do2:co':[200,457],
'do2:hb':[676,420],
'do2:dis':[848,573],
'do2:hr':[311,653],
'vo2:eq':[361,382],
'vo2:vei':[814,105],
'cur:nor':[781,393],
'cur:hyp':[520,274],
'cur:deb':[674,348],
'cur:sep':[571,435],
'opt:flu':[180,183],
'opt:chk':[457,134],
'opt:dob':[847,170],
'opt:tri':[250,485],
'opt:res':[445,450],
'opt:com':[839,487],
'opt:pac':[511,733],
'rev:thr':[887,373],
'rev:ath':[527,662],
'hbt:gai':[698,104],
'hbt:vis':[895,250],
'hbt:ath':[633,410],
'hbt:but':[508,680],
'flw:org':[468,545],
'flw:pre':[366,330],
'flw:wid':[884,330],
'riv:one':[298,207],
'riv:how':[801,137],
'riv:lat':[148,460],
'riv:why':[787,560],
'riv:cvc':[516,630],
'sir:rr':[336,420],
'sir:wbc':[816,420],
'sir:pro':[515,592],
'qso:rr':[226,195],
'qso:ams':[532,198],
'qso:sbp':[853,185],
'qso:two':[710,412],
'qso:new':[692,604],
'qso:alt':[519,665],
'sof:two':[408,864],
'sof:liv':[547,335],
'sof:cv':[547,453],
'sof:kid':[526,673],
'shi:con':[508,626],
'dan:exp':[76,470],
'dan:evi':[311,543],
'war:kia':[583,150],
'war:dow':[640,507],
'war:vn':[819,467],
'agg:hea':[179,147],
'agg:atl':[504,141],
'agg:pou':[819,147],
'agg:goa':[841,380],
'agg:stu':[500,507],
'mat:who':[510,123],
'mat:per':[511,623],
'pop:can':[335,60],
'pop:pop':[691,436],
'pop:mod':[699,445],
'pop:dut':[519,650],
'tbh:tbi':[378,377],
'tbh:non':[842,385],
'tbh:sam':[527,602],
'tbh:kid':[505,646],
'trm:per':[601,534],
'trm:pre':[263,686],
'mec:top':[636,130],
'mec:mid':[511,323],
'mec:neu':[485,468],
'mec:exa':[513,698],
'gut:por':[562,520],
'old:she':[225,194],
'old:tri':[480,120],
'old:mas':[480,190],
'old:ten':[767,302],
'old:los':[706,575],
'nav:blo':[589,305],
'nav:hts':[566,304],
'nav:so':[515,686],
'dil:mor':[527,632],
'dil:alb':[780,480],
't10:neu':[487,216],
't10:sel':[493,385],
't10:cyt':[446,408],
't10:apo':[548,575],
't10:gen':[501,669],
'iso:l':[294,185],
'iso:d':[768,190],
'iso:iom':[152,486],
'iso:bax':[80,620],
'iso:ket':[107,676],
'tcc:sto':[276,167],
'tcc:loo':[519,290],
'tcc:nor':[231,520],
'tcc:abn':[780,611],
'dcr:sur':[916,440],
'dcr:bp':[192,96],
'dcr:cry':[542,96],
'dcr:hts':[882,96],
'dcr:blo':[192,406],
'dcr:dru':[567,440],
'dcr:res':[511,703],
'acs:pre':[718,344],
'acs:org':[276,540],
'acs:dir':[279,700],
'wbb:war':[512,747],
'wbb:tes':[439,233],
'wbb:col':[243,567],
'wbb:pla':[682,583],
'one:par':[609,167],
'one:lab':[522,677],
't11:yes':[322,186],
't11:no':[900,220],
't11:bia':[909,577],
't11:tei':[215,635],
'ppr:mor':[629,362],
'ppr:hem':[103,420],
'ppr:exs':[103,476],
'ppr:thr':[103,532],
'ppr:saf':[121,588],
'ppr:use':[500,686],
'gly:sum':[511,593],
'mtp:blo':[136,215],
'mtp:neg':[877,560],
'mtp:req':[512,677],
'meq:meq':[217,129],
'meq:nac':[271,520],
'meq:na2':[598,520],
'meq:glu':[863,432],
'nsa:aci':[885,380],
'nsa:gap':[930,470],
'nsa:eff':[44,660],
'nsa:vom':[98,710],
't12:na':[325,124],
't12:cl':[325,436],
't12:mg':[305,390],
't12:glu':[331,625],
't12:ph':[317,704],
't12:os':[202,791],
'bal:smt':[481,54],
'bal:lr':[209,250],
'bal:pl':[205,398],
'bal:ns':[224,450],
'bal:mix':[672,671],
'hts:cal':[250,574],
'roc:a2':[604,262],
'roc:sto':[694,317],
'roc:har':[710,518],
'roc:cri':[317,622],
'roc:eqv':[348,660],
'htb:hts':[242,206],
'htb:man':[742,206],
'htb:sol':[325,536],
'htb:use':[859,700],
'htb:vei':[516,800],
'alb:sma':[193,300],
'alb:mid':[383,269],
'alb:saf':[58,510],
'alb:ant':[64,510],
'alb:cos':[300,644],
'alb:sou':[304,689],
'hes:mak':[172,136],
'hes:clo':[485,138],
'hes:sep':[886,420],
'hes:con':[516,530],
'hes:kid':[815,138],
'hes:max':[315,612],
'hes:non':[775,612],
'hbo:ide':[502,98],
'hbo:fre':[191,300],
'hbo:no':[473,290],
'hbo:kid':[845,304],
'hbo:fix':[589,560],
'hb2:dcl':[33,70],
'hb2:hem':[11,252],
'hb2:o2l':[11,372],
'hb2:met':[11,368],
'hb2:src':[727,508],
'hb2:who':[508,676],
'pfc:emu':[622,562],
'pfc:lin':[771,220],
'pfc:oxy':[530,707],
'fdp:ww2':[171,175],
'fdp:mak':[631,175],
'fdp:fra':[68,541],
'fdp:ger':[853,524],
'fdp:pig':[512,667],
'fdp:usa':[500,622],
'nov:rbc':[169,147],
'nov:plt':[489,147],
'nov:fro':[809,147],
'nov:fue':[293,457],
'hda:off':[240,135],
'hda:on':[750,135],
'hda:pig':[475,426],
'hda:est':[105,620],
'hda:not':[515,689],
'bw:who':[927,620],
'bw:icf':[518,378],
'bw:isf':[752,115],
'bw:mea':[704,746],
'ino:in':[366,322],
'ino:out':[916,230],
'ino:pum':[750,346],
'ino:wat':[669,722],
'ino:osm':[337,743],
'onc:sod':[512,672],
'soc:why':[740,606],
'band:nor':[485,163],
'band:dry':[256,215],
'band:wet':[756,215],
'band:los':[398,474],
'band:shi':[889,472],
'band:adj':[508,654],
'npo:sam':[67,400],
'npo:maj':[94,460],
'npo:col':[512,622],
'fou:rul':[104,387],
'fou:k45':[596,476],
'fou:k73':[898,312],
'fou:sho':[515,722],
'nee:src':[906,663],
'nee:na':[490,244],
'nee:k':[477,405],
'nee:dex':[459,507],
'nee:har':[512,707],
'uri:lun':[179,620],
'uri:fur':[512,620],
'clu:bun':[222,146],
'clu:uop':[817,109],
'clu:pf':[187,520],
'clu:ana':[721,445],
'clu:hr':[524,680],
'icu:mor':[489,507],
'adr:chr':[163,180],
'adr:acu':[837,220],
'adr:lab':[466,273],
'adr:tre':[511,433],
'adr:dex':[893,594],
'adr:pot':[311,547],
'adr:flu':[512,707],
'sdi:si1':[162,193],
'sdi:si3':[389,512],
'sdi:di1':[654,196],
'sdi:di2':[707,350],
'sdi:di3':[708,451],
'sdi:si4':[258,614],
'sdi:di4':[758,614],
'sca:lm':[309,160],
'sca:ls':[141,160],
'sca:sy1':[198,548],
'sca:hm':[677,160],
'sca:hs':[858,160],
'sca:sy2':[672,542],
'osw:acu':[675,500],
'osw:iat':[519,680],
'sca:tes':[512,707],
'glu:low':[745,168],
'glu:cor':[789,434],
'glu:tre':[527,662],
'for:def':[310,103],
'for:tbw':[307,167],
'for:fre':[320,288],
'for:osm':[315,541],
'for:fen':[289,657],
'hyc:nor':[210,141],
'hyc:dry':[739,147],
'hyc:d5w':[564,421],
'hyc:los':[66,468],
'hyc:ren':[62,568],
'hyc:csw':[62,628],
'hyc:tur':[88,682],
'sia:euv':[290,139],
'sia:ser':[656,144],
'sia:uos':[234,402],
'sia:una':[672,423],
'sia:cau':[613,624],
'hnt:hypo':[250,175],
'hnt:eu':[570,175],
'hnt:hyper':[890,175],
'slo:acu':[398,526],
'slo:chr':[429,187],
'hnt:ndi':[834,583],
'slo:dda':[805,680],
'slo:swi':[516,724],
'kca:sma':[76,540],
'lok:lev':[578,462],
'lok:dig':[512,667],
'kca:dai':[515,655],
'kca:gut':[188,220],
'kca:kid':[517,220],
'ktx:mg':[252,158],
'ktx:ora':[533,129],
'ktx:iv':[835,138],
'ktx:mon':[293,425],
'ktx:cen':[333,489],
'ktx:aci':[507,681],
'ktx:car':[521,697],
'hik:def':[519,733],
'hkc:kid':[175,175],
'hkc:cel':[506,155],
'hkc:suc':[58,470],
'hkc:rep':[67,530],
'hkc:hem':[311,613],
'hkt:sto':[639,82],
'hkt:arr':[286,287],
'hkt:pea':[403,454],
'hkt:lab':[285,660],
'hkm:mov':[485,227],
'caf:bon':[508,774],
'caf:pro':[262,185],
'caf:ani':[564,159],
'caf:fre':[916,168],
'caf:cor':[877,630],
'caf:ph':[631,490],
'cah:pth':[452,123],
'cah:bon':[285,286],
'cah:kid':[493,355],
'cah:dd':[588,557],
'cah:vit':[813,355],
'cah:cal':[516,719],
'cls:def':[515,592],
'cls:hyp':[510,430],
'clt:fir':[175,176],
'clt:fas':[774,105],
'clt:inf':[727,258],
'clt:glu':[859,390],
'clt:mix':[735,471],
'clt:mag':[850,506],
'clt:chr':[514,660],
'chs:mil':[212,225],
'chs:mod':[458,188],
'chs:sev':[655,150],
'chs:cri':[895,130],
'chs:sto':[511,447],
'chs:dry':[511,673],
'chc:whe':[895,530],
'chc:pth':[270,184],
'chc:lab1':[71,430],
'chc:hhm':[672,182],
'chc:lab2':[889,462],
'chc:oth':[541,663],
'cht:loo':[527,172],
'cht:slo':[883,480],
'cht:dia':[67,590],
'cht:cau':[311,667],
'mgb:ice':[284,240],
'mgb:nor':[919,290],
'mgb:jobs':[883,120],
'mgb:loa':[801,477],
'mgb:kid':[527,626],
'mgl:pum':[265,190],
'mgl:ref':[375,350],
'mgl:ass':[945,420],
'mgl:icu':[527,592],
'mgl:cau':[769,542],
'mgh:who':[668,547],
'mgh:sto':[173,642],
'mgh:ca':[500,652],
'mgh:dia':[847,642],
'pol:ref':[832,560],
'pol:oth':[511,703],
'pot:low':[300,95],
'pot:too':[395,420],
'pot:hig':[839,88],
'pot:cal':[933,392],
'pot:trt':[777,512],
'cyt:cok':[500,542],
'pre:p1':[66,90],
'pre:p2':[160,249],
'pre:p3':[193,385],
'pre:p4':[140,496],
'pre:why':[523,688],
'clc:nec':[454,46],
'clc:mag':[874,97],
'clc:pho':[356,245],
'clc:pan':[883,230],
'clc:cit':[851,393],
'clc:hun':[367,370],
'mgt:tor':[404,53],
'mgt:mi':[513,160],
'mgt:rep':[427,358],
'mgt:ora':[384,398],
'mgt:kid':[152,564],
'mgt:ref':[311,613]});
// arrow tips set by hand
Object.assign(TP,{'sir:tem':[150,170],'sir:hr':[600,170],'sir:rr':[125,400],'sir:wbc':[562,398],'sof:lun':[186,75],'sof:pla':[186,190],'sof:liv':[186,306],'sof:cv':[186,420],'sof:cns':[186,532],'sof:kid':[196,640],
't12:na':[356,127],'t12:cl':[356,428],'wm2:air':[445,75],'wm2:skin':[445,190],'wm2:lav':[455,390],'hkt:arr':[760,220],'hkt:pea':[765,425],'hkt:lab':[765,650],'pop:dut':[772,580],'tbh:tbi':[385,411],'tbh:non':[885,411],'tbh:sam':[806,553],'tbh:kid':[830,600],
'hb2:dcl':[76,60],'hb2:hem':[76,180],'hb2:o2l':[76,300],'hb2:met':[76,420],'cyt:t0':[222,104],'cyt:t2':[842,104],'mgt:rep':[812,300],'mgt:mi':[850,190],'mgt:tor':[800,70],'wor:le':[880,86],'wor:gu':[884,200],'wor:ch':[880,326],'wor:gr':[890,450],'wor:ne':[890,555],'wor:cr':[890,680],'wor:vo':[890,800],'alb:cos':[714,592],'alb:sou':[700,644],'alb:mid':[352,292],'sia:tre':[642,668],'fdp:ger':[850,486],'npo:col':[127,555],'band:dry':[350,176],'band:wet':[828,176],'txa:nnt':[122,628]});

Book.add("ch33",{topics,views:W,labels:LB,names:NM,titles:TT,new2:own});
}
// Words made a little smaller so they stay inside their boxes: {picture:{number of the text:size factor}}, applied by Stage.refit
Book.data.ch33.fit=Object.assign(Book.data.ch33.fit||{},{"wig":{"9":0.86},"xfu":{"3":0.9},"sof":{"33":0.9,"34":0.9,"35":0.9,"36":0.9},"t12":{"12":0.8},"tha":{"6":0.9}});
// A scan is never imitated here. Its place holds a plain label with the figure number of the real image, or a card that says what to look for in it.
{const D=Book.data.ch33,S=(v,n,t,s,l)=>{for(const k in D.labels)if(k.startsWith(v+':'))delete D.labels[k];D.views[v]=()=>s;D.names[v]=n;D.titles[v]=t;Object.assign(D.labels,l);D.new2.add(v)};
S("sta","Starling","Fill the heart, but only up to a point",`<svg class="sc" viewBox="0 0 1000 874" role="img" aria-label="Fill the heart, but only up to a point"><defs><radialGradient id="sta-qHe" cx=".38" cy=".3" r=".82"><stop offset="0" stop-color="#ee8577"></stop><stop offset=".6" stop-color="#c8433d"></stop><stop offset="1" stop-color="#8a2322"></stop></radialGradient><linearGradient id="sta-qAr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bf3532"></stop><stop offset=".5" stop-color="#ea7a6d"></stop><stop offset="1" stop-color="#a72a28"></stop></linearGradient><linearGradient id="sta-qVe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#456bb0"></stop><stop offset=".5" stop-color="#8eaee3"></stop><stop offset="1" stop-color="#3b5e9f"></stop></linearGradient></defs><path d="M120 70V440H940" fill="none" stroke="#11282b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><text class="lt nw" x="530" y="480" text-anchor="middle" style="font-size:28px;fill:#11282b;font-weight:600">filling of the left ventricle (preload)</text><text class="lt nw" x="120" y="50" text-anchor="start" style="font-size:28px;fill:#11282b;font-weight:600">cardiac output</text><path d="M185.6 403C202 383.3 248.5 317.9 284 284.6C319.5 251.3 357.8 224.2 398.8 203.2C439.8 182.2 480.8 169.3 530 158.8C579.2 148.3 633.9 143.4 694 140.3C754.1 137.2 858 140.3 890.8 140.3" fill="none" stroke="#b0152a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"></path><g data-k="up" data-c="284 284.6"><ellipse cx="284" cy="284.6" rx="15" ry="15" fill="#2f7d4f" stroke="#ffffff" stroke-width="4"></ellipse><text class="lt nw" x="316.8" y="314.2" text-anchor="start" style="font-size:30px;fill:#2f7d4f;font-weight:700">more filling, more output</text></g><g data-k="fla" data-c="776 140.3"><ellipse cx="776" cy="140.3" rx="15" ry="15" fill="#c4560f" stroke="#ffffff" stroke-width="4"></ellipse><text class="lt nw" x="726.8" y="103.3" text-anchor="middle" style="font-size:30px;fill:#c4560f;font-weight:700">more filling, no gain</text></g><g data-k="wed" data-c="240 640"><g transform="translate(170 650)"><path d="M-34 -78C-40 -104 -38 -120 -34 -136H-12C-14 -118 -14 -104 -10 -84Z" fill="url(#sta-qVe)" stroke="#3b5e9f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path><path d="M4 -74C-6 -128 22 -150 52 -134C66 -126 66 -108 60 -92L42 -96C46 -110 42 -116 34 -114C24 -110 26 -90 30 -72Z" fill="url(#sta-qAr)" stroke="#8e1f1f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path><path d="M18 -138V-156M34 -142V-160M48 -136L56 -152" fill="none" stroke="#c94842" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"></path><path d="M22 -76C30 -100 54 -104 72 -100L74 -82C58 -84 48 -78 44 -64Z" fill="url(#sta-qVe)" stroke="#3b5e9f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-46 -66C-66 -44 -62 -8 -40 16C-14 44 28 72 58 78C78 60 84 14 74 -20C66 -50 44 -72 16 -78C-8 -84 -34 -80 -46 -66Z" fill="url(#sta-qHe)" stroke="#7d2220" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-46 -66C-60 -52 -62 -30 -52 -14C-40 -30 -30 -52 -28 -78C-36 -76 -42 -72 -46 -66Z" fill="#b4524a" stroke="#7d2220" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M30 -70C22 -30 34 24 58 70M30 -40C10 -28 -6 -8 -12 14" fill="none" stroke="#f1b45f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".85"></path><path d="M34 -62C28 -26 38 24 58 64" fill="none" stroke="#a3211f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path></g><path d="M147 510V604Q146 690 176 690Q212 682 212 596Q212 562 228 558" fill="none" stroke="#ffd23f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"></path><text class="lt nw" x="170" y="800" text-anchor="middle" style="font-size:28px;fill:#11282b;font-weight:600">wedge pressure</text><text class="lt nw" x="170" y="831.9" text-anchor="middle" style="font-size:28px;fill:#11282b;font-weight:600">as preload</text></g><g data-k="ech" data-c="500 640"><rect x="470" y="520" width="60" height="46" rx="8" fill="#7f97a0"></rect><text class="lt nw" x="500" y="800" text-anchor="middle" style="font-size:28px;fill:#11282b;font-weight:600">echocardiography</text></g><g data-k="ede" data-c="820 640"><g transform="translate(820 640) scale(0.95 0.95)"><path d="M0 -112V-58M0 -58L-30 -32M0 -58L30 -32" fill="none" stroke="#dfe8ea" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"></path><path d="M0 -112V-58M0 -58L-30 -32M0 -58L30 -32" fill="none" stroke="#9fb0b6" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" opacity=".3"></path><path d="M-16 -76C-50 -96 -86 -34 -92 26C-96 66 -78 76 -50 62C-28 52 -14 48 -14 24Z" fill="#a9cfe4" stroke="#ad5f54" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path><path d="M16 -76C50 -96 86 -34 92 26C96 66 78 76 50 62C40 56 38 44 28 38C18 32 14 24 14 6Z" fill="#a9cfe4" stroke="#ad5f54" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-88 0C-66 -4 -42 4 -16 18M-60 -52C-50 -34 -34 -22 -16 -16M88 4C66 -2 48 -14 16 -34" fill="none" stroke="#b8695d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" opacity=".7"></path></g><text class="lt nw" x="820" y="800" text-anchor="middle" style="font-size:28px;fill:#11282b;font-weight:600">pulmonary edema</text></g><g><rect x="400.0" y="560.0" width="200.0" height="205.0" rx="14.0" fill="#e6f1ef" stroke="#2a8088" stroke-width="3"></rect><text x="500.0" y="672.7" text-anchor="middle" class="nw" style="font-size:34.0px;font-weight:700;fill:#0e5a60">Echo</text></g></svg>`,{"sta:up":["Stretched fibers contract harder",286,286],"sta:fla":["Here extra fluid adds no output"],"sta:wed":["Wedge pressure stands in for filling"],"sta:ech":["Echo looks at the filling directly"],"sta:ede":["Past the top, the lungs fill with water"]});
}
// Arrow tips moved off the words, inside the picture and next to their part (measured on the finished pages, phone and desktop)
{const L=Book.data.ch33.labels,T={"kin:li":[581,394],"bla:vas":[912,420],"sy2:bp":[589,286],"sy2:che":[776,655],"nsl:lat":[260,568],"riw:oth":[577,458],"ret:ok":[723,741],"ret:not":[649,848],"ww2:pea":[170,205],"why:arb":[527,102],"why:bre":[500,202],"why:pul":[810,203],"nos:lo":[202,656],"hr1:rel":[351,728],"hr1:not":[262,733],"avb:adr":[174,497],"hbl:low":[569,289],"hbl:crm":[803,515],"hyp:eld":[911,710],"end:no":[511,102],"end:lac":[175,186],"end:ble":[872,182],"sin:msi":[308,323],"sco:al2":[941,115],"fir:new":[322,670],"shu:sig":[776,695],"bas:chl":[867,668],"raa:a1":[443,210],"raa:a2":[750,441],"raa:end":[887,520],"tri:coa":[194,477],"tri:ble":[488,348],"tri:flu":[883,723],"tri:cut":[456,540],"rot:enz":[898,614],"tha:dos":[489,655],"tha:pro":[917,658],"col:tra":[424,699],"col:acc":[685,749],"die:sev":[844,661],"die:new":[848,716],"cal:ten":[628,510],"cal:why":[891,727],"wm1:ext":[652,64],"wm1:fat":[579,751],"wm2:fir":[115,667],"wm2:lav":[426,451],"wm2:cav":[484,522],"wm2:cpb":[863,579],"ecm:sur":[249,500],"ecm:std":[918,572],"ecm:bpd":[534,655],"coa:dil":[867,341],"coa:end":[276,277],"ptt:one":[260,166],"ptt:nor":[909,151],"ptt:pla":[762,310],"teg:ma":[490,309],"pcc:war":[520,194],"pcc:tri":[678,552],"txa:how":[270,158],"txa:thr":[331,620],"txb:cr3":[232,222],"txb:sev":[828,130],"txb:dos":[810,350],"txb:why":[788,681],"hil:hil":[796,176],"hil:ter":[828,551],"do2:dis":[864,593],"do2:hr":[321,661],"vo2:eq":[376,402],"vo2:sat":[757,580],"cur:deb":[690,368],"opt:pac":[598,750],"rev:thr":[923,381],"rev:ath":[925,594],"hbt:gai":[551,104],"hbt:but":[431,520],"flw:org":[475,544],"riv:how":[745,134],"riv:why":[866,527],"riv:cvc":[801,565],"sir:pro":[530,611],"qso:sbp":[841,182],"qso:two":[702,402],"qso:alt":[723,618],"sof:two":[853,763],"sof:liv":[196,314],"sof:kid":[230,656],"shi:ble":[242,130],"shi:con":[59,524],"dan:evi":[326,562],"war:kia":[608,156],"war:dow":[648,544],"agg:hea":[168,145],"agg:pou":[807,144],"agg:goa":[864,391],"agg:stu":[492,497],"mat:who":[526,143],"mat:per":[900,534],"pop:can":[343,50],"pop:pop":[600,321],"pop:mod":[687,442],"pop:dut":[833,550],"tbh:sam":[840,537],"tbh:kid":[854,571],"trm:old":[495,261],"trm:pre":[48,634],"mec:top":[652,150],"mec:mid":[527,343],"mec:exa":[516,710],"old:ten":[782,321],"old:los":[948,520],"cyt:t0":[234,104],"cyt:t2":[854,104],"cyt:cok":[723,435],"nav:so":[147,625],"dil:mor":[542,651],"dil:alb":[809,541],"t10:sel":[509,405],"t10:apo":[573,581],"t10:gen":[566,587],"tcc:sto":[268,204],"tcc:loo":[539,306],"tcc:nor":[231,532],"tcc:abn":[800,627],"pre:p2":[79,267],"pre:p3":[110,385],"pre:why":[855,612],"dcr:res":[894,616],"acs:dir":[313,716],"wbb:war":[848,670],"wbb:tes":[428,220],"wbb:col":[231,570],"wbb:pla":[676,594],"one:par":[601,157],"one:lab":[711,586],"t11:yes":[326,324],"t11:bia":[928,592],"t11:tei":[179,643],"ppr:use":[837,609],"gly:sum":[526,612],"mtp:req":[900,588],"meq:nac":[283,520],"meq:na2":[610,520],"nsa:vom":[33,658],"t12:ph":[336,623],"bal:smt":[878,54],"bal:pl":[234,421],"bal:mix":[804,608],"htb:hts":[248,205],"htb:man":[745,202],"htb:use":[871,700],"htb:vei":[851,724],"alb:sma":[206,300],"alb:mid":[424,343],"alb:cos":[739,592],"alb:sou":[706,620],"hes:clo":[473,135],"hes:con":[531,549],"hes:max":[516,566],"hes:non":[933,536],"hbo:ide":[492,90],"hbo:kid":[852,303],"hb2:src":[722,497],"hb2:who":[845,599],"pfc:lin":[759,217],"pfc:oxy":[641,568],"fdp:fra":[60,551],"fdp:ger":[873,533],"fdp:pig":[900,578],"fdp:usa":[524,651],"hda:off":[228,132],"hda:on":[756,126],"hda:not":[827,621],"bw:icf":[552,394],"bw:mea":[929,637],"ino:wat":[829,645],"ino:osm":[325,746],"onc:sod":[528,691],"soc:why":[756,625],"band:adj":[171,577],"fou:rul":[115,409],"fou:sho":[703,631],"nee:src":[925,581],"nee:k":[466,428],"nee:har":[515,720],"clu:hr":[861,603],"adr:acu":[853,240],"adr:tre":[527,453],"adr:pot":[324,547],"adr:flu":[899,619],"sdi:si3":[405,532],"sdi:si4":[390,551],"sdi:di4":[947,523],"osw:acu":[690,481],"osw:iat":[720,634],"sca:tes":[797,642],"glu:low":[735,176],"glu:tre":[542,681],"for:def":[325,122],"hyc:dry":[727,144],"hyc:d5w":[584,437],"sia:cau":[629,644],"hnt:hypo":[239,170],"hnt:eu":[559,170],"hnt:ndi":[849,602],"slo:dda":[828,633],"slo:swi":[801,659],"lok:dig":[900,578],"kca:dai":[898,568],"ktx:mg":[264,158],"ktx:aci":[519,684],"ktx:car":[521,710],"hik:def":[804,668],"hkc:hem":[326,632],"hkt:sto":[659,98],"hkm:rem":[814,240],"caf:bon":[894,686],"caf:fre":[928,171],"caf:cor":[890,630],"cah:kid":[481,352],"cah:vit":[801,352],"cah:cal":[526,727],"cls:def":[898,505],"clc:mag":[893,112],"clc:pho":[371,264],"clc:cit":[866,412],"clc:hun":[375,380],"clt:fir":[167,166],"clt:fas":[773,95],"clt:inf":[860,283],"clt:mix":[837,448],"clt:mag":[861,501],"clt:chr":[902,571],"chs:dry":[111,625],"chc:lab2":[904,481],"chc:oth":[873,587],"cht:slo":[908,480],"cht:cau":[66,611],"mgb:nor":[932,290],"mgb:jobs":[891,130],"mgb:loa":[817,497],"mgb:kid":[791,499],"mgl:ass":[939,444],"mgl:icu":[542,611],"mgl:cau":[913,542],"mgt:ref":[140,574],"mgh:who":[856,456],"mgh:ca":[164,575],"mgh:dia":[945,564],"pol:oth":[847,626],"pot:cal":[933,459],"pot:trt":[793,531],"sta:ech":[541,608],"mgh:sal":[512,683],"pot:mod":[282,530],"nts:cl":[8,100],"nts:k":[8,168],"nts:hk":[8,236],"nts:cor":[8,304],"nts:cit":[8,372],"nts:cri":[8,440],"nts:mg":[8,508],"nts:lym":[-2,494],"nts:na":[-2,562],"nts:mil":[8,712],"nts:new":[19,749],"riv:lat":[110,460]};for(const k in T)if(L[k])L[k]=[L[k][0],T[k][0],T[k][1],L[k][3]]}
