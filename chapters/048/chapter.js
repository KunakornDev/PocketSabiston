// Chapter 48, The Surgeon's Role in Disaster Management. Text: ['b', ...] = core text, shown bold; ['n', ...] = explanation, shown smaller.
// {view:part} before words = where the arrow points while those words are spoken. Words inside pictures are English in both languages.
// One night, one city, one cast: the same ten casualties (5 minimal, 3 delayed, 2 immediate = 50, 30, 20%) come back in every part,
// always in their triage colour. Orange vest = triage officer, green scrubs = surgeon, navy = EMS and police.
{
const GV={},LB={},GN={},GT={},own=new Set(),topics={},src={};
const DK='#11282b',TE='#0e5a60',MID='#4b8f94',LT='#cfe4e2',PALE='#e8f3f2',RD='#c0182f',YE='#f0b50f',GN2='#2f8a4e',BK='#2c2b30',GR='#5b7072',OR='#d9600f',BL='#1f5fa8',VI='#6b4a94',W='#ffffff',NV='#23395f',CR='#fdf4dc',SKY='#e3eef7',GD='#b9c4bd';
const R=n=>Math.round(n*10)/10,seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const lg=(a,b,h)=>i=>`<linearGradient id="${i}" x1="0" y1="0" x2="${h?1:0}" y2="${h?0:1}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg=(a,b,o1=1,o2=1)=>i=>`<radialGradient id="${i}"><stop offset="0" stop-color="${a}" stop-opacity="${o1}"/><stop offset="1" stop-color="${b}" stop-opacity="${o2}"/></radialGradient>`;
const DEF={day:lg('#dcebf6','#f7fbfd'),nite:lg('#1c2b47','#50628a'),dusk:lg('#41557f','#f2b98a'),flo:lg('#dfe6e4','#c3cfcc'),wal:lg('#f6faf9','#e2ecea'),bld:lg('#f4f7f8','#cfdbe0'),glass:lg('#cfe8f5','#8fbfdc'),fire:rg('#fff2a0','#f0641a',1,0),glow:rg('#ffd877','#ffb52e',.9,0),smo:rg('#6d6f75','#8b8f96',.85,0),blo:rg('#8f0f1f','#c0182f',.95,.75),met:lg('#eef3f5','#a9b8bf'),scr:lg('#17303a','#0c1b22'),wat:lg('#9ccbe8','#4a8fc0')};
const v=(id,n,t,h,fn,L,at=0)=>{for(const k in L)LB[`${id}:${k}`]=[].concat(L[k]);GV[id]=()=>{let s=fn();const d=Object.keys(DEF).filter(k=>s.includes(`url(#${k})`)).map(k=>DEF[k](k)).join('');s=(d?`<defs>${d}</defs>`:'')+s;s=s.replace(/ id="([^"]+)"/g,` id="${id}-$1"`).replace(/url\(#/g,`url(#${id}-`).replace(/href="#/g,`href="#${id}-`).replace(/data-k="([^" ]+)([^"]*)"/g,(m,a)=>{const q=LB[id+':'+a];return q?`${m} data-c="${q[1]} ${q[2]}"`:m});
 return`<svg class="sc" viewBox="0 0 1000 ${h}" role="img" aria-label="${String(t).replace(/"/g,'')}"${/<animate/.test(s)?` data-loop="${at}"`:''}>${s}</svg>`};GN[id]=n;GT[id]=t;if(own.has(id))console.error('two views named '+id);own.add(id)};
// parts: P always drawn, H only while pointed at, A only in the steps named
const P=(k,s='<path d="M0 0" fill="none"/>')=>`<g data-k="${k}">${s}</g>`,H=(k,s)=>`<g data-k="${k}" class="g">${s}</g>`,A=(st,s)=>`<g data-at="${st}">${s}</g>`;
const g=(x,y,s,o={})=>`<g transform="translate(${R(x)} ${R(y)})${o.r?` rotate(${R(o.r)})`:''}${o.s||o.fx?` scale(${R((o.fx?-1:1)*(o.s||1)*100)/100} ${R((o.s||1)*100)/100})`:''}"${o.o!=null?` opacity="${o.o}"`:''}>${s}</g>`;
const T=(x,y,t,o={})=>String(t).split('|').map((q,i)=>`<text class="lt${o.h?'':' nw'}" x="${R(x)}" y="${R(y+i*(o.f||30)*(o.l||1.16))}" text-anchor="${{m:'middle',e:'end'}[o.a]||'start'}" style="font-size:${o.f||30}px;fill:${o.c||DK};font-weight:${o.w||600}">${q}</text>`).join('');
const C=(x,y,t,o={})=>T(x,y,t,{a:'m',...o}),E=(x,y,t,o={})=>T(x,y,t,{a:'e',...o});
const p=(d,f='none',s=DK,w=4,x='')=>`<path d="${d}" fill="${f}"${s?` stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`:''} ${x}/>`,ln=(d,c=DK,w=5,x='')=>p(d,'none',c,w,x);
const ov=(x,y,a,b,f,s,w=3,z='')=>`<ellipse cx="${R(x)}" cy="${R(y)}" rx="${R(a)}" ry="${R(b)}" fill="${f}"${s?` stroke="${s}" stroke-width="${w}"`:''} ${z}/>`,ci=(x,y,r,f,s,w=3,z='')=>ov(x,y,r,r,f,s,w,z);
const bx=(x,y,w,h,f,s,r=14,k=3,z='')=>`<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" rx="${r}" fill="${f}"${s?` stroke="${s}" stroke-width="${k}"`:''} ${z}/>`;
// arrow along points; fl = moving dashes
const ar=(pts,c=TE,w=8,o={})=>{const n=pts.length,[a,b]=[pts[n-2],pts[n-1]],t=Math.atan2(b[1]-a[1],b[0]-a[0]),z=w*2.1,e=[b[0]-Math.cos(t)*z*.8,b[1]-Math.sin(t)*z*.8],d=o.q&&n===3?`M${pts[0]}Q${pts[1]} ${e.map(R)}`:'M'+pts.slice(0,-1).map(q=>q.join(' ')).join('L')+'L'+e.map(R).join(' ');
 return ln(d,c,w,o.fl?`class="a-flow" stroke-dasharray="${w*1.6} ${w*1.9}" style="--d:${R(w*3.5)};--t:.9s"`:o.d?`stroke-dasharray="${w*1.5} ${w*1.7}"`:'')+p(`M${R(b[0])} ${R(b[1])}L${R(b[0]-Math.cos(t-.5)*z)} ${R(b[1]-Math.sin(t-.5)*z)}L${R(b[0]-Math.cos(t+.5)*z)} ${R(b[1]-Math.sin(t+.5)*z)}Z`,c,c,2)};
const go=(d,s,dur,del=0,x='')=>`<g>${s}<animateMotion dur="${dur}s" begin="${-del}s" repeatCount="indefinite" path="${d}" ${x}/></g>`;
const ok=(x,y,r=22,c=GN2)=>ci(x,y,r,c,W,3)+ln(`M${R(x-r*.45)} ${y}l${R(r*.32)} ${R(r*.36)}l${R(r*.6)} ${R(-r*.7)}`,W,r*.24),no=(x,y,r=22,c=RD)=>ci(x,y,r,c,W,3)+ln(`M${R(x-r*.38)} ${R(y-r*.38)}L${R(x+r*.38)} ${R(y+r*.38)}M${R(x+r*.38)} ${R(y-r*.38)}L${R(x-r*.38)} ${R(y+r*.38)}`,W,r*.24);
// triage colours: each has a letter too, so colour is never the only sign
const CAT={R:[RD,'I',W,'Immediate'],Y:[YE,'D',DK,'Delayed'],G:[GN2,'M',W,'Minimal'],K:[BK,'E',W,'Expectant']};
const tg=(k,x,y,s=1)=>g(x,y,ln('M0 -26Q-10 -44 -20 -52',GR,3)+p('M-20 -14L-9 -27H9L20 -14V27Q20 31 16 31H-16Q-20 31 -20 27Z',CAT[k][0],W,3)+ci(0,-17,4,W)+C(0,20,CAT[k][1],{f:30,c:CAT[k][2],w:700}),{s});
const dot=(k,x,y,r=13)=>ci(x,y,r,CAT[k]?CAT[k][0]:k,W,2.5);
// ---------- people: standing, feet at 0,0, about 200 high ----------
const SKN=['#f3c9a5','#d99a6c','#8d5a3b','#f7d7bd','#b97a50'],HAR=['#3a2a22','#1d1a1c','#7a4a26','#c98f45','#8c8c90'];
const POS={stand:{la:[-31,-118,-30,-84],ra:[31,-118,30,-84],ll:[-12,-48,-14,-4],rl:[12,-48,14,-4]},walk:{la:[-34,-120,-20,-92],ra:[32,-122,44,-98],ll:[-20,-50,-34,-8],rl:[16,-52,26,-4]},wave:{la:[-31,-118,-30,-84],ra:[42,-160,38,-204],ll:[-12,-48,-14,-4],rl:[12,-48,14,-4]},point:{la:[-31,-118,-28,-84],ra:[46,-140,80,-146],ll:[-13,-48,-16,-4],rl:[13,-48,16,-4]},hold:{la:[-34,-118,-6,-108],ra:[34,-118,8,-108],ll:[-12,-48,-14,-4],rl:[12,-48,14,-4]},hips:{la:[-44,-122,-20,-98],ra:[44,-122,20,-98],ll:[-14,-48,-18,-4],rl:[14,-48,18,-4]},up:{la:[-42,-164,-34,-206],ra:[42,-164,34,-206],ll:[-12,-48,-14,-4],rl:[12,-48,14,-4]},push:{la:[8,-124,46,-118],ra:[36,-126,58,-116],ll:[-18,-50,-34,-6],rl:[14,-52,18,-4]},sit:{la:[-30,-118,-14,-92],ra:[30,-118,16,-92],ll:[-15,-78,-16,-34],rl:[15,-78,16,-34]}};
const face=(f,x=0,y=0)=>{const e=f==='out'?ln(`M${x-10} ${y-2}h6M${x+4} ${y-2}h6`,DK,2.4):ci(x-7,y-2,2.3,DK)+ci(x+7,y-2,2.3,DK),b={pain:`M${x-11} ${y-11}l7 3M${x+11} ${y-11}l-7 3`,worry:`M${x-11} ${y-8}l7 -3M${x+11} ${y-8}l-7 -3`,firm:`M${x-11} ${y-9}h7M${x+11} ${y-9}h-7`}[f];return e+(b?ln(b,DK,2):'')+ln({calm:`M${x-5} ${y+8}q5 3 10 0`,glad:`M${x-7} ${y+6}q7 8 14 0`,pain:`M${x-6} ${y+10}q3 -5 6 -1q3 3 6 -1`,worry:`M${x-5} ${y+10}q5 -4 10 0`,sad:`M${x-6} ${y+11}q6 -6 12 0`,firm:`M${x-5} ${y+9}h10`,out:`M${x-4} ${y+9}h8`}[f]||`M${x-5} ${y+8}q5 3 10 0`,'#7a3a2e',2.4)};
// o: c shirt, b trousers, k skin 0-4, h hair 0-4, ha hair style, po pose, f face, cap, vest, hi stripes, bag, extra x (drawn on top), tag [cat]
const man=(o={})=>{const q={...POS[o.po||'stand'],...o.j},sk=SKN[o.k||0],hr=HAR[o.h||0],c=o.c||'#7c94b8',b=o.b||'#3d4a5c',L=(a,x,col)=>ln(`M${x} -92L${a[0]} ${a[1]}L${a[2]} ${a[3]}`,col,17),am=(a,x)=>ln(`M${x} -142L${a[0]} ${a[1]}L${a[2]} ${a[3]}`,sk,11.5)+ln(`M${x} -142L${a[0]} ${a[1]}`+(o.sl?`L${a[2]*.92+a[0]*.08} ${a[3]*.92+a[1]*.08}`:''),c,14)+ci(a[2],a[3],7.4,sk);
 return L(q.ll,-9,b)+L(q.rl,9,b)+ov(q.ll[2]-3,q.ll[3]+1,12,6,'#26282c')+ov(q.rl[2]+3,q.rl[3]+1,12,6,'#26282c')+(o.back?'':am(q.la,-20))
 +(o.ha==='long'?p('M-19 -182Q-24 -150 -19 -142H19Q24 -150 19 -182Z',hr,0):'')+p('M-6 -164h12v14h-12z',sk,sk,3)+p('M-24 -142Q-23 -153 -8 -154H8Q23 -153 24 -142L21 -90Q0 -84 -21 -90Z',c,0)
 +(o.coat?p('M-25 -142Q-23 -153 -8 -154L0 -128L8 -154Q23 -153 25 -142L26 -66H4L0 -120L-4 -66H-26Z','#fbfdfd','#c5d2d4',2):'')
 +(o.vest?p('M-23 -144Q-21 -153 -9 -154L-4 -92H-21Z',o.vest,0)+p('M23 -144Q21 -153 9 -154L4 -92H21Z',o.vest,0)+ln('M-22 -118H-7M22 -118H7',"#fff7c9",6):'')+(o.hi?ln('M-21 -116H21M-20 -104H20',"#f2f0c0",5):'')
 +(o.scr?p('M-7 -154L0 -141L7 -154Z',sk,0)+bx(5,-134,10,3,W,0,1):'')
 +am(q.ra,20)+(o.back?am(q.la,-20):'')+ov(0,-180,16.5,19,sk)+(o.cap?p('M-18 -184Q-19 -203 0 -204Q19 -203 18 -184Q0 -191 -18 -184Z',o.cap,0):o.hat?p('M-19 -188Q-20 -206 0 -207Q20 -206 19 -188Z',o.hat,0)+bx(-22,-191,44,6,o.brim||'#14233d',0,3):p(o.ha==='bun'?'M-18 -178Q-21 -202 0 -203Q21 -202 18 -178Q13 -193 0 -193Q-13 -193 -18 -178ZM-8 -200a8 8 0 1 1 16 0Z':'M-18 -178Q-21 -202 0 -203Q21 -202 18 -178Q14 -192 4 -193Q-12 -190 -18 -178Z',hr,0))+face(o.f||'calm',0,-179)+(o.mask?p('M-13 -176Q0 -171 13 -176L11 -164Q0 -159 -11 -164Z','#bfe0ea','#8cb9c8',1.5):'')+(o.x||'')};
const surg=(o={})=>man({c:'#2f8f86',b:'#2f8f86',cap:'#1f6f68',scr:1,h:1,f:'firm',...o}),off=(o={})=>man({c:'#e9eef0',b:'#39424e',vest:'#ee7a1a',k:1,h:1,f:'firm',po:'point',...o}),ems=(o={})=>man({c:NV,b:NV,hi:1,k:0,h:2,...o}),pol=(o={})=>man({c:'#33507f',b:'#1f2f4d',hat:'#1f2f4d',f:'firm',...o}),nur=(o={})=>man({c:'#7fa9d8',b:'#7fa9d8',scr:1,ha:'bun',k:4,...o}),adm=(o={})=>man({c:'#4d5566',b:'#2f3542',sl:1,k:3,h:4,...o});
// ---------- the ten: number, category, look, what is wrong ----------
const cut=(x,y,s=1)=>g(x,y,p('M-9 -2Q0 -6 9 2Q0 5 -9 -2Z',RD,'#7d0c1c',1.6)+p('M2 4q3 7 0 11q-4 -4 0 -11',RD,0),{s});
const TEN=[
 {t:'G',k:0,h:2,c:'#c98b5a',f:'worry',po:'walk',w:'cut forearm',x:cut(-26,-104,1.1)},
 {t:'G',k:2,h:1,c:'#8a6fb0',f:'worry',po:'walk',ha:'long',w:'sprained ankle',x:p('M12 -22L18 -6',0,'#f7f2e4',13)+ln('M10 -20l12 4M13 -12l12 3','#d8cfb8',2)},
 {t:'G',k:3,h:3,c:'#5f9aa8',f:'calm',po:'walk',w:'small burn',x:ov(44,-98,9,7,'#e8604a')+ci(46,-101,2.4,'#ffd9cf')},
 {t:'G',k:1,h:0,c:'#b0574f',f:'worry',po:'walk',w:'cut forehead',x:cut(6,-191,.8)},
 {t:'G',k:4,h:4,c:'#6f8a4e',f:'worry',po:'walk',w:'sore shoulder',x:ln('M12 -150q14 -6 20 4M16 -158q14 -5 22 6',RD,2.6)},
 {t:'Y',k:0,h:1,c:'#7189ad',f:'pain',po:'wave',w:'broken leg',x:bx(3,-56,17,50,'#e3c48e','#a7854a',4,2)+ln('M4 -44H20M4 -20H20',W,5)},
 {t:'Y',k:2,h:1,c:'#c7a04c',f:'pain',po:'wave',w:'tourniquet on arm',x:ln('M-32 -127L-21 -130','#17191c',9)+ln('M-30 -134L-22 -121',"#d9dde0",4)},
 {t:'Y',k:3,h:2,c:'#a3617d',f:'pain',po:'wave',ha:'long',w:'face injury',x:p('M-17 -190Q0 -198 17 -190L16 -180Q0 -187 -16 -180Z','#fbf7ec','#d8cfb8',1.5)+ov(9,-186,5,4,RD)},
 {t:'R',k:1,h:0,c:'#d2d6da',f:'pain',w:'cannot breathe well',x:cut(10,-128,1.4)+ov(10,-120,10,13,RD,0,0,'opacity=".55"')},
 {t:'R',k:0,h:3,c:'#8c98a5',f:'out',w:'arterial bleeding',x:ov(12,-62,12,17,'#a80f24')+cut(12,-66,1.4)}];
const ten=(i,o={})=>man({...TEN[i],...o});
// lying seen from above, head to the left, about 200 long
const sup=(o={},r=90)=>g(0,0,g(0,96,man({po:'stand',...o})),{r:-90});
// a litter from above, with the person on it
const lit=(o={})=>bx(-112,-34,224,68,'#e9efe6','#8fa08f',8,3)+ln('M-128 -28H128M-128 28H128','#7a6a4a',5)+sup(o);
// lying seen from the side on a bed or stretcher: head left, about 190 long, back at y=0
const side=(o={})=>{const sk=SKN[o.k||0];return ov(-78,-14,17,15,sk)+p('M-94 -14Q-96 -31 -78 -31Q-68 -31 -66 -25Q-80 -25 -86 -10Z',HAR[o.h||0],0)+ln('M-74 -20h5',DK,2.4)+p('M-60 -26Q-40 -34 -14 -29L88 -20Q98 -19 98 -8V0H-60Z',o.bl||'#d5e4ea','#a9c0c9',2)+p('M-60 -26Q-40 -34 -8 -29L-6 -4H-60Z',o.c||'#8c98a5',0)+(o.x||'')};
const gur=(o={})=>ln('M-86 8L-70 52M86 8L70 52M-86 8H86M-78 34H78','#7d8d95',6)+ci(-70,58,9,'#33393d',W,3)+ci(70,58,9,'#33393d',W,3)+bx(-104,-2,208,14,'#f4f8f8','#9fb0b5',6,2)+bx(-102,-14,40,14,W,'#c3d0d3',6,2)+side(o);
const bed=(o={})=>ln('M-100 10V50M100 10V50','#7d8d95',7)+bx(-118,-52,12,82,'#a9bcc2',0,4)+bx(-108,4,216,22,'#c9d7da','#93a7ad',6,2)+bx(-106,-8,212,16,W,'#c3d0d3',6,2)+(o.e?bx(-102,-22,42,16,W,'#c3d0d3',7,2):bx(-102,-18,42,14,W,'#c3d0d3',6,2)+side(o));
// ---------- places ----------
const win=(x,y,w,h,on=1)=>bx(x,y,w,h,on?'#ffe39a':'#9fb7c6',on?'#d9a93a':'#7f97a6',3,2);
const hosp=(w,h,o={})=>{const n=Math.floor((w-24)/34),m=Math.floor((h-86)/40);return bx(0,-h,w,h,'url(#bld)','#8fa3ab',6,3)+bx(w/2-24,-h-36,48,48,W,'#8fa3ab',8,3)+p(`M${w/2-6} ${-h-28}h12v10h10v12h-10v10h-12v-10h-10v-12h10z`,BL,0)+seq(n*m,i=>win(17+(i%n)*34+((w-24)-n*34)/2,-h+24+Math.floor(i/n)*40,20,24,o.lit==null||i<o.lit))+bx(w/2-34,-50,68,50,'url(#glass)','#6f8d9b',4,3)+ln(`M${w/2} -48V0`,'#6f8d9b',3)+(o.t?bx(w/2-w*.46,-72,w*.92,2,'none',0,0):'')};
const tentS=(w,h,c='#f6ead0')=>p(`M0 0V${-h*.55}L${w/2} ${-h}L${w} ${-h*.55}V0`,c,'#b99d62',4)+p(`M-14 ${-h*.5}L${w/2} ${-h-6}L${w+14} ${-h*.5}`,'none','#d98a2b',8);
const wh=(x,y,r=15)=>ci(x,y,r,'#23282c')+ci(x,y,r*.45,'#c9d3d7');
const amb=()=>p('M0 -14V-86Q0 -94 8 -94H112V-76H138Q146 -76 150 -68L162 -46V-14Z',W,'#7f929a',3)+p('M118 -70H136L148 -48H118Z','url(#glass)','#7f929a',2)+bx(0,-44,162,10,RD,0,0)+p('M50 -84h12v9h9v12h-9v9h-12v-9h-9v-12h9z',BL,0)+bx(104,-103,20,10,BL,0,3)+wh(34,-12)+wh(130,-12);
const car=(c='#7b8fa6')=>p('M0 -14V-38Q2 -46 14 -48L34 -50L54 -76Q58 -80 66 -80H104Q112 -80 117 -74L134 -50L148 -46Q156 -44 156 -34V-14Z',c,'#4c5a68',3)+p('M44 -50L60 -71H82V-50ZM90 -71H104Q108 -71 111 -67L122 -50H90Z','url(#glass)','#4c5a68',2)+wh(34,-12)+wh(122,-12);
const pcar=()=>car('#f2f5f7')+p('M0 -34H156V-24H0Z',NV,0)+bx(74,-92,14,11,RD,0,3)+bx(88,-92,14,11,BL,0,3);
const boom=(x,y,s=1)=>g(x,y,ci(0,0,70,'url(#fire)')+p('M0 -46L12 -18L40 -30L24 -4L48 12L18 14L16 42L-4 20L-30 36L-20 8L-48 -2L-20 -14L-30 -40L-8 -22Z','#f58220','#ffd65a',4)+ci(0,0,13,'#fff3b8'),{s});
const cloud=(x,y,s=1,c='#ffffff')=>g(x,y,p('M-46 16Q-62 14 -58 -2Q-52 -16 -36 -12Q-28 -34 -4 -30Q14 -40 28 -20Q50 -24 54 -4Q58 14 42 16Z',c,0),{s});
const gnd=(y,h,c='url(#flo)',w=1000)=>`<rect x="0" y="${y}" width="${w}" height="${h-y}" fill="${c}"/>`,sky=(h,c='url(#day)')=>`<rect width="1000" height="${h}" fill="${c}"/>`;
const room=(x,y,w,h,t,c='#f4f9f8',o={})=>bx(x,y,w,h,c,o.s||'#8aa3a6',10,3)+(t?C(x+w/2,y+36,t,{f:o.f||28,c:o.c||TE,w:700}):'');
const lamp=(x,y,s=1)=>g(x,y,ln('M0 -60V-20','#8d9ca2',6)+p('M-42 0Q-38 -24 0 -24Q38 -24 42 0Z','#dbe5e8','#8d9ca2',3)+ov(0,1,40,6,'#fff3c0'),{s});
// ---------- small things ----------
const phone=(s=1)=>g(0,0,bx(-17,-32,34,64,'#23303a',0,7)+bx(-13,-25,26,44,'#bfe3f2',0,2)+ci(0,25,3,W),{s}),radio=()=>ln('M12 -30V-62','#23303a',6)+bx(-20,-32,40,66,'#33424d',0,7)+bx(-13,-24,26,16,'#c9e6a8',0,2)+seq(3,i=>ln(`M-11 ${2+i*8}H11`,'#9fb0ba',3)),clip=()=>bx(-26,-34,52,68,'#b9864e',0,6)+bx(-20,-26,40,54,W,0,2)+bx(-10,-40,20,12,'#8d9ca2',0,3)+seq(4,i=>ln(`M-13 ${-14+i*11}H13`,'#8fa3ab',3)),pc=()=>bx(-44,-36,88,58,'#2b3942',0,6)+bx(-38,-30,76,46,'#d8edf6',0,2)+bx(-8,22,16,10,'#6b7a83',0,0)+bx(-24,31,48,6,'#6b7a83',0,3),
 blood=(c=RD,t='')=>p('M-20 -30H20Q24 -30 24 -26V22Q24 34 10 34H-10Q-24 34 -24 22V-26Q-24 -30 -20 -30Z','#fdf3f3','#9b8a8c',2.5)+p('M-21 -16H21V21Q21 31 9 31H-9Q-21 31 -21 21Z',c,0)+bx(-6,-40,12,10,'#c9cfd2',0,2)+(t?C(0,14,t,{f:24,c:W,w:700}):''),clock=(r=34,a=0,b=90)=>ci(0,0,r,W,DK,4)+ln(`M0 0L${R(Math.sin(a*Math.PI/180)*r*.45)} ${R(-Math.cos(a*Math.PI/180)*r*.45)}`,DK,5)+ln(`M0 0L${R(Math.sin(b*Math.PI/180)*r*.72)} ${R(-Math.cos(b*Math.PI/180)*r*.72)}`,DK,3.5)+ci(0,0,3.5,DK),
 coin=()=>ci(0,0,17,'#f2c33c','#a87b12',3)+C(0,9,'$',{f:25,c:'#7a570a',w:700}),lockI=(o)=>ln(`M-13 -6V-20Q-13 -34 0 -34Q13 -34 13 -20V${o?-22:-6}`,'#5b6b73',6)+bx(-22,-8,44,34,'#e0a92e','#8f6712',5,3)+ci(0,6,5,'#5a400a'),scal=()=>p('M-40 4L6 -6L10 2L-34 12Q-42 12 -40 4Z','#aebcc3','#6d7e86',2)+p('M10 -6Q40 -14 46 -2Q38 6 10 3Z','#eef3f5','#6d7e86',2),cart=()=>bx(-30,-60,60,60,'#d7473f','#8f2620',5,3)+seq(3,i=>bx(-24,-54+i*18,48,14,'#f0a19b',0,2)+ln(`M-6 ${-47+i*18}H6`,W,3))+wh(-18,6,7)+wh(18,6,7),mic=()=>ln('M0 12V44','#5b6b73',5)+bx(-9,-24,18,38,'#2d3a42',0,9)+ln('M-16 0Q-16 20 0 20Q16 20 16 0','#5b6b73',3),tv=()=>bx(-30,-20,48,36,'#2d3a42',0,5)+p('M18 -10L36 -20V16L18 6Z','#2d3a42',0)+ci(-6,-2,9,'#9cc9e0'),box=()=>bx(-28,-24,56,46,'#d6a565','#96682c',3,3)+ln('M0 -24V22','#f0d3a2',8);
const bub=(x,y,w,h,tx,ty,s,c=W)=>p(`M${x+14} ${y}H${x+w-14}Q${x+w} ${y} ${x+w} ${y+14}V${y+h-14}Q${x+w} ${y+h} ${x+w-14} ${y+h}H${x+14}Q${x} ${y+h} ${x} ${y+h-14}V${y+14}Q${x} ${y} ${x+14} ${y}Z`,c,DK,3)+(tx==null?'':p(`M${tx<x+w/2?x+w*.3:x+w*.6} ${ty<y?y+1:y+h-1}L${tx} ${ty}L${tx<x+w/2?x+w*.3+26:x+w*.6+26} ${ty<y?y+1:y+h-1}`,c,DK,3)+bx(x+6,y+6,w-12,h-12,c,0,8))+(s||'');
const pill=(x,y,w,t,c=TE,o={})=>bx(x,y,w,o.h||44,c,0,(o.h||44)/2)+C(x+w/2,y+(o.h||44)/2+(o.f||28)*.35,t,{f:o.f||28,c:o.tc||W,w:700});
// ---------- the big picture ----------
const tbl=(x,y,w)=>bx(x,y,w,16,'#b98a55','#7f5a30',5,2)+ln(`M${x+18} ${y+16}V${y+70}M${x+w-18} ${y+16}V${y+70}`,'#7f5a30',9);
const board=(x,y,w,h,s='')=>bx(x,y,w,h,'#fdfefe','#7f979c',6,4)+g(x,y,s);
v('arc','One story','A disaster has four jobs, not one',600,()=>`<rect width="250" height="600" fill="url(#day)"/><rect x="250" width="250" height="600" fill="url(#dusk)"/><rect x="500" width="250" height="600" fill="url(#nite)"/><rect x="750" width="250" height="600" fill="url(#day)"/>`+gnd(500,600)
+P('plan',board(28,170,130,96,ln('M16 70L46 40L70 56L108 20',OR,5)+bx(14,16,26,16,LT,0,3))+g(196,500,surg({po:'point'}),{fx:1})+pill(24,60,202,'1 Plan',TE)+C(125,144,'before',{f:28}))
+P('sort',g(300,500,off({}),{s:.95})+g(400,500,ten(0),{s:.9})+g(462,500,ten(5),{s:.9})+tg('G',400,250,.8)+tg('Y',462,250,.8)+pill(274,60,202,'2 Sort',OR)+C(375,144,'first minutes',{f:28,c:W}))
+P('save',lamp(625,250,1.1)+`<path d="M585 262L545 430H705L665 262Z" fill="#fff3c0" opacity=".3"/>`+g(625,440,bed({k:0,h:3}),{s:.85})+g(700,500,surg({mask:1,po:'hold'}),{s:.95})+pill(524,60,202,'3 Treat',RD)+C(625,144,'first days',{f:28,c:W}))
+P('learn',g(825,500,nur({po:'hips'}),{s:.95})+g(925,500,surg({po:'point'}),{s:.95,fx:1})+g(872,250,clip(),{s:1.2})+pill(774,60,202,'4 Learn',GN2)+C(875,144,'afterward',{f:28}))
+P('back',ar([[875,540],[500,592],[125,540]],GN2,8,{q:1,fl:1})+C(500,548,'lessons change the next plan',{f:28,w:700})),
{plan:['Plan and train before it happens',150,240],sort:['Sort the casualties: triage',330,380],save:['Treat, with damage control first',620,420],learn:['Review what happened',872,250],back:['The lessons go back into the plan',500,566]});

v('kinds','Kinds','Mass casualty events come in many forms',660,()=>{const f=(x,y,k,t,s)=>P(k,`<svg x="${x}" y="${y}" width="480" height="310" viewBox="0 0 480 310">${bx(2,2,476,306,'url(#day)','#9db3b6',14,3)}${bx(4,220,472,86,'url(#flo)',0,10)}${s}</svg>`+pill(x+16,y+254,448,t,DK,{f:28}));
 return f(12,12,'int','Human, intentional',boom(130,130,1.4)+g(300,240,man({po:'walk',c:'#b0574f',f:'pain'}))+g(390,240,man({po:'walk',c:'#5f9aa8',f:'worry',ha:'long',h:1,k:2})))
 +f(508,12,'acc','Human, not intentional',p('M60 236V120L120 150V120L180 150V120L240 150V236Z','#a9b5ba','#6c7b82',3)+bx(256,60,34,176,'#b98a7a','#7d5648',3,3)+cloud(290,40,1.3,'url(#smo)')+cloud(230,60,1,'url(#smo)')+g(150,140,p('M-40 10Q-50 -30 -20 -50Q-20 -30 -4 -40Q0 -80 20 -90Q16 -50 40 -40Q56 -10 36 10Z','#f0641a',0)+p('M-18 10Q-24 -14 -4 -26Q4 -44 12 -44Q10 -20 20 -14Q26 0 16 10Z','#ffd65a',0))+g(390,240,ems({po:'point'}),{fx:1}))
 +f(12,336,'nat','Natural disaster',seq(9,i=>ln(`M${10+i*56} ${20+i%3*30}q-14 40 -34 70`,'#7fa6c2',4))+p('M250 236V150L330 96L410 150V236Z','#e9d3b0','#96774a',3)+p('M236 158L330 90L424 158','none','#a5523f',12)+bx(306,170,48,40,'url(#glass)','#96774a',3,3)+p('M4 214Q40 196 80 214T160 214T240 214T320 214T400 214T476 214V304H4Z','url(#wat)',0,0,'opacity=".9"')+g(110,222,man({po:'up',f:'worry',c:'#c7a04c'}),{s:.8}))
 +f(508,336,'cov','Long: a pandemic',seq(3,i=>g(110+i*0,96+i*62,bed({k:i,h:i,c:'#a9c2d8'}),{s:.72}))+seq(3,i=>g(290,96+i*62,bed({k:i+1,h:i+2,c:'#c2b5d8'}),{s:.72}))+g(420,240,nur({mask:1})))},
{int:['Mass shooting or bombing',140,150],acc:['Industrial accident or building fire',660,130],nat:['Hurricane or earthquake',340,470],cov:['COVID-19 filled systems quickly',620,470]});

v('role','Your role','A surgeon belongs in every phase',600,()=>sky(600)+gnd(330,600)+p('M0 372H1000V420H0Z','#8b979b',0)+ln('M20 396H980',W,5,'stroke-dasharray="34 26"')
+P('pre',board(36,80,150,104,ln('M20 24H126M20 48H100M20 72H112',MID,7))+g(230,350,surg({po:'point'}),{fx:1})+pill(40,24,250,'Prepare, train',TE))
+P('exe',g(480,300,gur({c:'#8c98a5',k:1}))+g(560,350,surg({po:'hold',mask:1}))+pill(372,24,250,'Respond',RD))
+P('rec',g(826,350,surg({po:'hips'}))+g(912,350,adm({}))+g(764,180,clip(),{s:1.2})+pill(706,24,250,'Recover',GN2))
+P('empty',bx(20,436,960,152,'#fff8ec','#d8b98a',14,3)+g(120,576,adm({}),{s:.62})+g(180,576,adm({k:0,h:2}),{s:.62})+tbl(230,510,250)+g(420,500,clip(),{s:.8})+p('M536 576V520H586V576M536 520V462','none','#b0884e',9)+ln('M526 452H596V520','#c0182f',4,'stroke-dasharray="8 8"')+T(640,496,'No surgeon at the table:|an unrealistic plan',{f:30,w:700,c:RD})),
{pre:['Preparation and training',230,240],exe:['Execution: care on the day',560,240],rec:['Recovery afterward',826,240],empty:['Planning left to others',560,500]});

const bar3=(x,y,w,h)=>{const q=[['G',.5,'50%'],['Y',.3,'30%'],['R',.2,'20%']];let a=x;return q.map(([k,f,t])=>{const s=bx(a+2,y,w*f-4,h,CAT[k][0],0,8)+C(a+w*f/2,y+h/2+12,t,{f:36,c:CAT[k][2],w:700});a+=w*f;return[k,s]})};
v('ten','Ten people','Who comes through the door',600,()=>{const b=bar3(20,424,960,64),X=i=>68+i*96;const G=(k,part,a,z,t)=>P(part,bx(20+a*96+4,40,(z-a)*96-8,370,{G:'#e6f3ea',Y:'#fdf3d3',R:'#fbe4e6'}[k],CAT[k][0],16,3)+seq(z-a,i=>g(X(a+i),390,ten(a+i)))+seq(z-a,i=>tg(k,X(a+i),142,.95))+b.find(q=>q[0]===k)[1]+C(20+(a+z)/2*96,536,t,{f:32,w:700}));
 return G('G','min',0,5,'Minimal')+G('Y','mod',5,8,'Moderate')+G('R','sev',8,10,'Severe')+C(500,584,'Every drawing in this chapter uses these ten',{f:28,c:GR})},
{min:['Half are minimally injured',260,455],mod:['Three in ten: moderate injuries',644,455],sev:['Two in ten need you right now',884,455]});

v('order','Arrival','The least injured arrive first',560,()=>sky(560)+gnd(330,560)+p('M0 356H1000V500H0Z','#8b979b',0)+ln('M10 428H720',W,5,'stroke-dasharray="34 26"')+g(800,340,hosp(180,250,{}))
+P('first',seq(4,i=>`<g class="s-to" style="--dx:${40}px">${g(500+i*70,356+ (i%2)*26,ten(i),{s:.86})}</g>`)+pill(500,40,270,'First wave',GN2)+C(635,122,'on foot, by car',{f:28}))
+P('car',g(560,500,car('#a3617d'),{s:.95}))
+P('later',g(40,470,`<g class="s-to" style="--dx:60px">${amb()}</g>`,{s:1.25})+g(270,470,amb(),{s:1.0})+pill(60,40,300,'Later wave',RD)+C(210,122,'by ambulance',{f:28})+tg('R',120,240)+tg('R',330,240))
+P('door',bx(842,282,96,64,'none',OR,8,7)+C(890,540,'your door',{f:30,w:700})),
{first:['Walking wounded reach you first',620,280],car:['They bring themselves',630,460],later:['The severe cases come after them',140,400],door:['Do not fill the ED with the first wave',890,310]});

v('goals','Goals','Three goals for any disaster response',560,()=>{const f=(x,k,n,t,c,s)=>P(k,bx(x,16,310,528,'#f8fbfa',c,18,4)+ci(x+46,62,30,c)+C(x+46,75,n,{f:36,c:W,w:700})+T(x+90,56,t,{f:30,w:700,l:1.1})+s);
 return f(16,'live','1','Save|lives',RD,g(150,400,gur({c:'#8c98a5'}))+g(240,470,surg({po:'hold',mask:1}),{s:1.1})+ln('M60 230h50l14 -36l22 74l18 -52l10 14h90',RD,6))
 +f(345,'norm','2','Return to|normal fast',TE,g(420,470,hosp(160,210,{}))+g(500,180,clock(46,300,60)))
 +f(674,'less','3','Learn and|revise the plan',GN2,g(780,300,clip(),{s:2.2})+ar([[860,250],[950,320],[860,410]],GN2,9,{q:1})+bx(730,410,130,96,TE,'#0a4146',6,4)+C(795,468,'PLAN',{f:32,c:W,w:700}))},
{live:['Save those hurt in the event',200,380],norm:['Bring the hospital back to normal',500,340],less:['Change the plan for next time',800,300]});

// ---------- history ----------
v('larrey','Larrey','Triage was born on the battlefield',600,()=>sky(600,'url(#dusk)')+gnd(360,600,'#b9a878')+p('M0 360Q200 300 420 350T1000 330V380H0Z','#8f8a5e',0)+cloud(740,120,1.6,'url(#smo)')+cloud(860,170,1.2,'url(#smo)')+g(40,390,tentS(200,170))
+P('lar',g(330,470,man({c:'#26396b',b:'#ece6d6',po:'point',h:4,f:'firm',x:p('M-32 -186Q-20 -222 0 -222Q20 -222 32 -186Q0 -200 -32 -186Z','#1b2238',0)+ln('M-14 -148V-96M14 -148V-96','#e0b94a',4)}),{s:1.25})+pill(210,24,280,'Baron Larrey',NV))
+P('sort',g(700,430,lit({c:'#a5442f',k:0,h:2,f:'pain'}),{s:.85})+g(700,510,lit({c:'#a5442f',k:3,h:0}),{s:.85})+g(886,470,man({c:'#a5442f',b:'#ece6d6',f:'worry',x:cut(-20,-120)}),{s:.8}))
+P('worst',g(700,430,ln('M-120 -42H120V42H-120Z','#ffd65a',7))+ar([[440,300],[560,400]],'#ffd65a',9)+C(560,280,'the worst wound first',{f:30,c:W,w:700}))
+P('few',bx(56,440,180,120,'#fdf4dc','#b99d62',12,3)+C(146,480,'few supplies',{f:28,w:700})+g(100,524,box(),{s:.8})+g(180,524,clip(),{s:.7})),
{lar:['Napoleon’s surgeon, Dr. Larrey',330,320],sort:['Sorting: save as many as you can',700,470],worst:['Most seriously injured first',700,400],few:['Not enough supplies for all',146,520]});

v('prio','Two questions','Severity alone does not set the order',620,()=>bx(110,30,860,500,'#fbfdfd','#9db3b6',10,3)+ln('M110 530H970M110 530V30',DK,6)+C(540,592,'chance of survival',{f:32,w:700})+ar([[720,582],[880,582]],DK,6)+`<g transform="translate(66 290) rotate(-90)">${C(0,0,'severity of injury',{f:32,w:700})}</g>`
+P('top',bx(560,46,396,240,'#fbe4e6',RD,14,4)+g(700,276,ten(8),{s:1})+tg('R',800,170,1.7)+C(884,150,'treat|first',{f:32,w:700,c:RD}))
+P('low',bx(124,46,420,240,'#e6e6e9',BK,14,4)+g(250,170,lit({c:'#6d6f78',k:0,h:4,f:'out'}),{s:.95})+tg('K',470,150,1.4))
+P('mild',bx(560,300,396,216,'#e6f3ea',GN2,14,4)+g(680,510,ten(2),{s:.95})+tg('G',800,400,1.7)+C(884,392,'can|wait',{f:32,w:700,c:GN2}))
+P('both',ar([[180,480],[300,360],[540,310]],OR,10,{q:1})+C(330,496,'ask both questions',{f:30,w:700,c:OR})),
{top:['Severe, but can be saved',700,160],low:['Severe, and unlikely to survive',250,170],mild:['Mild: will do well anyway',680,400],both:['Severity and likelihood of survival',330,370]});

v('tier','Every level','Surgeons at every level of the system',600,()=>{const q=[['me','One surgeon','individual'],['loc','Your hospital','local'],['reg','Your region','regional'],['nat','The country','national']];return sky(600)+q.map(([k,t,u],i)=>{const x=20+i*242,y=520-i*92;return P(k,bx(x,y,234,600-y,['#cfe4e2','#a9cfcc','#6aa5a7','#2a8088'][i],0,8)+C(x+117,y+46,u,{f:32,w:700,c:i>2?W:DK})+g(x+54,y,surg({k:i%4,po:['stand','hips','point','stand'][i]}),{s:.82})+[g(x+160,y-50,clip(),{s:1}),g(x+110,y,hosp(110,110)),seq(3,j=>g(x+92+j*46,y-j%2*30,hosp(44,60,{lit:0}),{s:.9})),p(`M${x+100} ${y-70}q30 -44 70 -20q50 -6 40 40q-6 40 -50 36q-60 4 -60 -56Z`,GD,MID,3)+[[130,-60],[170,-50],[150,-34]].map(([a,b])=>ci(x+a,y+b,6,RD)).join('')][i]+T(x+8,y-190,t,{f:30,w:700}))}).join('')},
{me:['Your own skills and triage practice',76,440],loc:['Hospital plan and drills',200,380],reg:['Regional trauma planning',640,300],nat:['National policy',800,200]});

// ---------- MCI, MCE, standards of care ----------
v('scope','Local or wide','An incident is local, an event is wide',580,()=>P('mci',bx(12,12,480,556,'url(#day)','#9db3b6',16,3)+gnd(0,0)+bx(14,330,476,236,'#9aa6a9',0,12)+ln('M30 450H470',W,6,'stroke-dasharray="34 26"')+g(120,420,p('M0 -14V-84Q0 -92 10 -92H190Q206 -92 208 -70V-14Z','#e0a92e','#8f6712',3)+seq(5,i=>bx(14+i*36,-80,28,30,'url(#glass)','#8f6712',3,2))+wh(44,-12)+wh(168,-12),{r:-14})+boom(330,350,.6)+g(420,470,ten(0),{s:.7})+g(370,480,ten(6),{s:.7})+g(60,540,amb(),{s:.8})+pill(40,34,424,'Incident (MCI)',OR)+C(252,130,'one place, right now',{f:30}))
+P('mce',bx(508,12,480,556,'#eaf1ee','#9db3b6',16,3)+p('M560 200Q620 120 740 150Q860 110 930 200Q980 320 910 430Q800 520 680 480Q560 470 540 360Z',GD,MID,4)+[[620,230],[720,210],[840,220],[620,330],[880,330],[640,420],[850,430]].map(([x,y],i)=>`<g class="a-pulse" style="--t:${1.2+i%3*.4}s">${ci(x,y,15,RD,W,3,'opacity=".85"')}</g>`).join('')+pill(536,34,424,'Event (MCE)',RD)+C(748,130,'wide area, long effects',{f:30}))
+P('infra',g(690,430,hosp(120,120,{lit:3})+ln('M20 -120L52 -70L40 -40L78 -6',RD,7))+C(750,540,'hospitals may be damaged too',{f:28,w:700})),
{mci:['Local and immediate',240,390],mce:['Broad: public health and safety',780,260],infra:['Local infrastructure is damaged',750,380]});

v('twoh','Two hospitals','Same crash, different meaning',580,()=>sky(580)+gnd(470,580)
+P('big',g(50,470,hosp(250,330,{}))+seq(20,i=>dot('R',330+i%4*30,330+Math.floor(i/4)*30,12))+C(230,522,'Major trauma center',{f:30,w:700})+C(230,558,'20 severe: can cope',{f:28,c:GN2,w:700})+ok(420,290,24))
+P('small',g(640,470,hosp(130,170,{}))+seq(3,i=>dot('R',820+i*32,440,13))+C(750,522,'Small rural hospital',{f:30,w:700})+C(750,558,'over 2 or 3: overwhelmed',{f:28,c:RD,w:700})+no(850,390,24))
+P('rel',bx(530,30,440,150,W,TE,14,4)+ln('M750 60V140M620 80L880 100',DK,6)+p('M590 118H650L636 134H604ZM850 138H910L896 154H864Z',TE,0)+dot('R',620,104,13)+g(880,122,surg({}),{s:.26})+T(544,62,'injuries',{f:28})+E(956,62,'resources',{f:28})),
{big:['A large center copes with 20',360,390],small:['Over 2 or 3 can swamp a rural hospital',850,440],rel:['What counts: injuries against resources',750,90]});

const ward=(n,s,sup,q)=>{let o='';for(let i=0;i<n;i++)o+=g(120+i%4*170,250+Math.floor(i/4)*110,bed({k:i%5,h:i%5,c:['#8c98a5','#c7a04c','#a3617d','#7189ad'][i%4]}),{s:.68});for(let i=0;i<s;i++)o+=g(700/(s)*(i+.5)+20,540,nur({k:i%5,h:i%4,po:i%2?'hold':'stand',f:q>60?'calm':'worry'}),{s:.72});o+=seq(6,i=>i<sup?g(770+i%3*76,270+Math.floor(i/3)*82,box(),{s:.95}):bx(742+i%3*76,246+Math.floor(i/3)*82,56,46,'none','#b7a27a',3,2,'stroke-dasharray="6 6"'));return o};
v('spec','Three phases','Standard, contingency, crisis care',620,()=>bx(8,90,984,470,'url(#wal)','#9db3b6',14,3)+gnd(480,558,'#d5e0dd')+bx(730,226,240,190,'none','#8a6a3a',6,5)+ln('M730 320H970','#8a6a3a',5)+T(740,212,'supplies',{f:28})
+A('all std',ward(3,3,6,95))+A('cont',ward(5,3,4,92))+A('crisis',ward(8,2,1,40))
+P('std',pill(20,20,300,'Standard',GN2))+P('cont',pill(350,20,300,'Contingency',YE,{tc:DK}))+P('crisis',pill(680,20,300,'Crisis',RD))
+T(30,150,'quality of care',{f:28})+bx(230,124,420,32,W,DK,8,3)+A('all std',bx(233,127,414,26,GN2,0,6))+A('cont',bx(233,127,396,26,GN2,0,6))+A('crisis',bx(233,127,150,26,RD,0,6))
+A('all std',C(500,602,'routine conditions, enough of everything',{f:30}))+A('cont',C(500,602,'adapted practice, quality is kept',{f:30}))+A('crisis',C(500,602,'the best possible with too little',{f:30})),
{std:['Routine: resources are adequate',170,42],cont:['Adapt, without losing quality',500,42],crisis:['Extreme shortage: best possible care',830,42]});

v('one','Hard choice','Crisis care: one place, two patients',560,()=>bx(8,8,984,544,'url(#wal)','#9db3b6',14,3)+gnd(430,550,'#d5e0dd')
+P('bed',lamp(500,120,1.2)+g(500,360,bed({e:1}),{s:1.25})+C(500,206,'one ICU bed',{f:32,w:700}))
+P('pa',g(150,430,ten(8),{s:1.2})+bx(30,470,260,66,W,GR,10,3)+C(160,498,'very severe,',{f:28})+C(160,528,'may survive',{f:28,w:700,c:GN2}))
+P('pb',g(850,430,man({k:0,h:4,c:'#6d6f78',f:'out',x:cut(4,-190)+cut(-8,-126,1.4)+cut(10,-60,1.3)}),{s:1.2})+bx(720,470,260,66,W,GR,10,3)+C(850,498,'very severe,',{f:28})+C(850,528,'survival unlikely',{f:28,w:700,c:RD}))
+P('team',g(330,540,surg({po:'hips',f:'worry'}),{s:.9})+g(672,540,adm({f:'worry'}),{s:.9})+C(500,500,'ethics',{f:32,w:700,c:VI})),
{bed:['Not enough beds, supplies or staff',500,330],pa:['How severe is it?',150,300],pb:['How likely is survival?',850,300],team:['Ethics comes to the front',500,490]});

v('suff','Enough or full','Sufficient care and standard care',560,()=>P('suf',bx(12,12,480,536,'#fdf6e3',YE,16,4)+C(252,60,'Sufficient care',{f:34,w:700})+g(220,370,bed({c:'#c7a04c',k:2,h:1,x:bx(-30,-32,24,28,W,'#c5d2d4',2,2)}),{s:1.3})+ln('M400 180V400','#7d8d95',6)+g(400,190,blood('#bfe0f0'),{s:1})+ln('M400 224Q380 320 300 338','#7fb3d0',4)+C(252,500,'stable, not getting worse',{f:30}))
+P('stdc',bx(508,12,480,536,'#e8f3ec',GN2,16,4)+C(748,60,'Standard care',{f:34,w:700})+g(690,370,bed({c:'#c7a04c',k:2,h:1}),{s:1.2})+g(590,160,pc())+ln('M556 150h20l8 -18l12 36l10 -18h30','#2f8a4e',4)+lamp(740,170,.9)+g(930,440,surg({mask:1,po:'hold'}),{s:.95})+ln('M860 170V390','#7d8d95',6)+g(860,180,blood())+C(748,500,'what you give on a normal day',{f:30}))
+P('mix',ar([[430,110],[570,110]],OR,10)+ar([[570,110],[430,110]],OR,10)),
{suf:['The minimum that stabilizes',220,350],stdc:['The full normal level of care',690,350],mix:['In one event, patients may get either',500,110]});

v('capa','How many, how well','Capacity and capability',580,()=>P('cty',bx(12,12,480,556,'#e9f1f7',BL,16,4)+C(252,62,'Capacity: how many',{f:34,w:700,c:BL})+seq(6,i=>g(110+i%2*170,160+Math.floor(i/2)*92,bed({e:i>3?1:0,k:i,h:i}),{s:.62}))+g(410,250,nur({}),{s:.8})+g(410,470,nur({k:0,h:1}),{s:.8})+g(70,474,blood(),{s:.9})+g(130,474,blood(),{s:.9})+g(190,474,blood(),{s:.9})+C(252,544,'beds, staff, resources',{f:30}))
+P('cly',bx(508,12,480,556,'#f1ecf6',VI,16,4)+C(748,62,'Capability: how well',{f:34,w:700,c:VI})+[[600,190,'brain|surgery'],[748,190,'vessel|surgery'],[896,190,'radiology|procedures']].map(([x,y,t],i)=>ci(x,y-20,52,W,VI,4)+[p('M-28 6Q-36 -14 -18 -22Q-8 -34 8 -28Q28 -28 30 -8Q36 8 18 14Q-6 22 -28 6Z','#eebfae','#a8675a',3)+ln('M-14 -10Q0 -2 -6 10M6 -22Q4 -8 18 -4','#a8675a',3),ln('M-28 -6H28M-4 -6L22 18','#c0182f',13)+ln('M8 -16V4M-8 -16V4',DK,3),pc()].map((s,j)=>j===i?g(x,y-18,s,{s:i===2?.75:1}):'').join('')+C(x,y+66,t,{f:28})).join('')+g(660,500,surg({po:'hold'}),{s:.88})+g(748,500,surg({k:2,po:'hips'}),{s:.88})+g(836,500,nur({k:0}),{s:.88})+C(748,544,'skills and expertise',{f:30}))
+P('two',ci(500,320,40,OR,W,5)+C(500,334,'+',{f:48,c:W,w:700})),
{cty:['Volume: beds, staff, blood',200,250],cly:['Quality: what you are able to do',748,170],two:['A surge needs both',500,320]});

const F3=[100,98,94.5,94,90,78,72,49,37,24,21.5,17,16.5,12.5,11,11.5,11,10,9.5,9.5],cv=(t,s=0)=>11.5+88/(1+Math.exp((t-s-7.5)/1.15));
const axs=(x0,y0,w,h,xt,yt,xl,yl)=>bx(x0,y0-h,w,h,'#fbfdfd',0,0)+ln(`M${x0} ${y0-h}V${y0}H${x0+w}`,DK,5)+xt.map(([f,t])=>ln(`M${x0+f*w} ${y0}v10`,DK,4)+C(x0+f*w,y0+42,t,{f:28})).join('')+yt.map(([f,t])=>ln(`M${x0} ${y0-f*h}h-10`,DK,4)+ln(`M${x0+4} ${y0-f*h}H${x0+w}`,'#dfe8e6',2)+E(x0-16,y0-f*h+10,t,{f:28})).join('')+C(x0+w/2,y0+86,xl,{f:30,w:700})+`<g transform="translate(${x0-104} ${y0-h/2}) rotate(-90)">${C(0,0,yl,{f:30,w:700})}</g>`;
const X3=t=>140+t*40,Y3=q=>500-q*4.2;
v('curve','Load and care','Care holds, then falls off a cliff',610,()=>axs(140,500,820,430,[[0,'0'],[5/20.5,'5'],[10/20.5,'10'],[15/20.5,'15'],[20/20.5,'20']],[[0,'0'],[.391,'40'],[.782,'80'],[.977,'100']],'severe patients per hour','level of care (%)')
+P('surge',bx(142,72,200,426,'#dff0e4',0,0)+C(242,470,'surge capacity',{f:28,w:700,c:GN2})+ar([[240,430],[338,430]],GN2,6)+ar([[240,430],[148,430]],GN2,6))
+P('drop2',bx(342,72,200,426,'#fbe4e6',0,0))+ln('M'+seq(39,i=>`${i?'L':''}${R(X3(1+i*.5))} ${R(Y3(cv(1+i*.5)))}`),RD,8)
+P('high',F3.slice(0,5).map((q,i)=>ci(X3(i+1),Y3(q),10,W,RD,4)).join(''))+P('drop2',F3.slice(5,10).map((q,i)=>ci(X3(i+6),Y3(q),10,W,RD,4)).join('')+T(500,220,'the cliff',{f:34,w:700,c:RD}))+P('low',F3.slice(10).map((q,i)=>ci(X3(i+11),Y3(q),10,W,RD,4)).join('')+C(760,352,'about a tenth of normal care',{f:30,w:700})),
{high:['Up to about 5 an hour, care holds',X3(3),Y3(94)],surge:['This range is the surge capacity',240,430],drop2:['From 6 to 10 an hour it collapses',X3(8),Y3(49)],low:['Beyond that, little care is left',X3(15),Y3(11)]});
v('push','Push it right','Preparation moves the cliff',600,()=>axs(140,500,820,430,[[0,'few'],[.98,'many']],[[0,'low'],[.977,'full']],'severe patients per hour','level of care')
+P('old',ln('M'+seq(39,i=>`${i?'L':''}${R(X3(1+i*.5))} ${R(Y3(cv(1+i*.5)))}`),'#8d9aa0',7,'stroke-dasharray="16 14"')+T(190,330,'unprepared',{f:30,w:700,c:GR}))
+P('new',ln('M'+seq(39,i=>`${i?'L':''}${R(X3(1+i*.5))} ${R(Y3(cv(1+i*.5,5)))}`),GN2,9)+T(660,190,'prepared',{f:32,w:700,c:GN2}))
+P('mv',ar([[440,300],[620,300]],OR,12,{fl:1}))
+P('gain',p('M'+seq(39,i=>`${i?'L':''}${R(X3(1+i*.5))} ${R(Y3(cv(1+i*.5,5)))}`)+[...Array(39)].map((_,i)=>`L${R(X3(20-i*.5))} ${R(Y3(cv(20-i*.5)))}`).join('')+'Z','#2f8a4e',0,0,'opacity=".2"')+C(574,384,'more|patients',{f:28,w:700})),
{old:['Without preparation',420,340],new:['With preparation: same shape, later',620,230],mv:['The goal: push capacity to the right',540,300],gain:['The extra people you can manage',560,360]});
// ---------- the words of triage ----------
v('sort','Sorting','Sort people, then match them to resources',600,()=>sky(600)+gnd(300,600)
+P('line',[3,6,9,1,8].map((n,i)=>g(56+i*72,350,ten(n),{s:.82})).join('')+C(200,150,'all comers',{f:30,w:700})+ar([[60,392],[390,392]],GR,8,{fl:1}))
+P('off',g(460,400,off(),{s:1.15})+pill(370,110,190,'Triage',OR))
+P('lanes',[['R',5,'now'],['Y',6,'soon'],['G',2,'later']].map(([k,n,t],i)=>{const y=60+i*182;return ar([[560,290],[600,y+80]],CAT[k][0],9)+bx(612,y-10,374,164,['#fbe4e6','#fdf3d3','#e6f3ea'][i],CAT[k][0],14,4)+tg(k,660,y+74,1.5)+g(760,y+148,ten(i?n:8),{s:.72})+g(840,y+148,ten(i?n-1:9),{s:.72})+C(930,y+84,t,{f:32,w:700})}).join(''))
+P('good',bx(20,440,530,140,W,TE,14,4)+C(285,496,'the greatest good',{f:34,w:700,c:TE})+C(285,544,'for the greatest number',{f:34,w:700,c:TE})),
{line:['Everyone who needs care',200,300],off:['One person sorts them',470,250],lanes:['Each group gets its own priority',800,250],good:['The aim: help the most people',285,500]});

v('twop','Two places','Field triage, then hospital triage',560,()=>P('field',bx(12,12,470,536,'url(#day)','#9db3b6',16,3)+bx(14,340,466,206,'url(#flo)',0,12)+pill(40,34,414,'Field triage',OR)+boom(90,300,.6)+g(180,440,ems({po:'point'}))+g(290,440,ten(6),{s:.9})+g(330,400,amb(),{s:.75})+C(247,150,'at or near the scene',{f:28})+C(247,512,'Which hospital?',{f:36,w:700,c:OR}))
+P('hos',bx(518,12,470,536,'url(#wal)','#9db3b6',16,3)+bx(520,400,466,146,'#d5e0dd',0,12)+pill(546,34,414,'Hospital triage',TE)+g(600,440,surg({vest:'#ee7a1a',po:'point'}))+g(720,390,gur({c:'#d2d6da',k:1}),{s:.75})+g(870,390,gur({c:'#7189ad'}),{s:.75})+tg('R',720,300)+tg('Y',870,300)+C(753,150,'at the hospital door',{f:28})+C(753,512,'Who goes first?',{f:36,w:700,c:TE}))
+P('go',ar([[440,460],[562,460]],OR,15)),
{field:['EMS decides where each patient goes',200,340],go:['Then on to the hospital',500,460],hos:['Staff set the order of treatment',640,330]});

v('grp','Three groups','What treatment can change',560,()=>[['k','K','dies even|with treatment',lit({c:'#6d6f78',h:4,f:'out'}),0],['g','G','recovers with|minimal care',ten(3),1],['r','R','dies without|treatment',ten(8),1]].map(([q,k,t,s,u],i)=>P(q,bx(14+i*328,20,316,520,['#e6e6e9','#e6f3ea','#fbe4e6'][i],CAT[k][0],16,i>1?8:4)+tg(k,172+i*328,92,1.4)+g(172+i*328,u?384:290,s,{s:1.15})+C(172+i*328,440,t,{f:32,w:700}))).join('')+H('r',bx(700,494,260,40,RD,0,20)+C(830,523,'first priority',{f:28,c:W,w:700})),
{k:['Not expected to survive',172,280],g:['Well with little treatment',500,280],r:['Highest priority: treatment decides',830,280]});

v('unov','Wrong road','Undertriage and overtriage',600,()=>sky(600,'#e4ece2')+ln('M500 300L190 190M500 300L820 190',W,44)+ln('M500 300L190 190M500 300L820 190','#c2cdc6',3,'stroke-dasharray="14 14"')+g(70,210,hosp(170,160,{}))+C(155,256,'Major trauma center',{f:28,w:700})+g(790,210,hosp(110,110,{lit:0}))+C(845,256,'Small hospital',{f:28,w:700})+boom(500,310,.7)
+P('under',ar([[540,270],[770,176]],RD,13,{fl:1})+g(640,218,ten(9),{s:.72})+tg('R',700,120)+C(740,370,'Undertriage',{f:34,w:700,c:RD})+C(740,408,'serious injury,|not enough hospital',{f:28}))
+P('over',ar([[460,270],[262,196]],GN2,13,{fl:1})+g(350,218,ten(1),{s:.72})+tg('G',410,110)+C(240,370,'Overtriage',{f:34,w:700,c:GN2})+C(240,408,'minor injury,|top hospital',{f:28}))
+P('goal',bx(60,478,880,100,W,TE,14,4)+C(500,520,'Goal: serious patients to major centers,',{f:30,w:700,c:TE})+C(500,558,'without flooding them with minor ones',{f:30,w:700,c:TE})),
{under:['Serious patient, wrong hospital',690,210],over:['Minor patient fills a major center',330,220],goal:['Concentrate the serious patients',500,520]});

const mx=(s)=>bx(230,120,370,200,'#e6f3ea',GN2,12,4)+bx(612,120,370,200,'#fdf3d3',OR,12,4)+bx(230,332,370,200,'#fbe4e6',RD,12,4)+bx(612,332,370,200,'#e6f3ea',GN2,12,4)+C(415,40,'Severe',{f:32,w:700})+C(415,82,'needs Level 1 or 2',{f:28})+C(797,40,'Not severe',{f:32,w:700})+C(797,82,'needs Level 3 or 4',{f:28})+T(14,196,'Sent to|Level 1 or 2',{f:30,w:700})+T(14,408,'Sent to|Level 3 or 4',{f:30,w:700})+(s||'');
v('mat','Four boxes','Every triage decision lands in one box',560,()=>mx()+P('a',C(270,170,'a',{f:44,w:700,c:GN2})+g(400,310,ten(9),{s:.9})+ok(530,220,30))+P('b',C(652,170,'b',{f:44,w:700,c:OR})+g(782,310,ten(2),{s:.9})+C(910,236,'over',{f:34,w:700,c:OR}))+P('c',C(270,382,'c',{f:44,w:700,c:RD})+g(400,522,ten(8),{s:.9})+C(530,448,'under',{f:34,w:700,c:RD}))+P('d',C(652,382,'d',{f:44,w:700,c:GN2})+g(782,522,ten(0),{s:.9})+ok(912,434,30)),
{a:['Severe, sent to a high-level center',400,220],b:['Not severe, sent there anyway',782,220],c:['Severe, sent to a low-level center',400,430],d:['Not severe, sent to a low level',782,430]});

v('rates','The sums','A made-up example: 100 injured people',680,()=>{const D=(k,n,x,y)=>seq(n,i=>dot(k,x+i%10*25,y+Math.floor(i/10)*25,10)),cel=(w)=>w.map(k=>({a:bx(230,120,370,200,'none',DK,12,9),b:bx(612,120,370,200,'none',DK,12,9),c:bx(230,332,370,200,'none',DK,12,9),d:bx(612,332,370,200,'none',DK,12,9)}[k])).join('');
 const F=(k,all,t,q)=>P(k,'<path d="M0 0" fill="none"/>')+A((all?'all ':'')+k,cel(q)+bx(40,552,920,112,W,TE,14,4)+C(500,598,t.split('|')[0],{f:32,w:700,c:TE})+C(500,644,t.split('|')[1],{f:32,w:700}));
 return mx(D('R',18,320,160)+D('G',24,700,160)+D('R',2,320,380)+D('G',56,700,360)+C(272,300,'18',{f:36,w:700})+C(654,300,'24',{f:36,w:700})+C(272,512,'2',{f:36,w:700})+C(654,512,'56',{f:36,w:700}))
 +F('under',1,'Undertriage = c / (a + c)|2 of 20 severe patients = 10%',['a','c'])+F('over',0,'Overtriage = b / (b + d)|24 of 80 not severe = 30%',['b','d'])+F('sens',0,'Sensitivity = a / (a + c)|18 of 20 = 90%',['a','c'])+F('spec',0,'Specificity = d / (b + d)|56 of 80 = 70%',['b','d'])+F('pred',0,'Predictive value: + a / (a + b), − d / (c + d)|+ 18 of 42 = 43%, − 56 of 58 = 97%',['a','b','c','d'])},
{under:['Undertriage: down the severe column',415,330],over:['Overtriage: down the other column',797,330],sens:['Sensitivity: 1 minus undertriage',415,220],spec:['Specificity: 1 minus overtriage',797,440],pred:['Predictive values: across the rows',606,220]});

const X2=q=>150+q*8,Y2=q=>470-q*10;
v('mort','The price','More overtriage, more deaths',632,()=>axs(150,520,800,460,[[0,'0%'],[.2,'20%'],[.4,'40%'],[.6,'60%'],[.8,'80%'],[1,'100%']],[[50/460,'0%'],[150/460,'10%'],[250/460,'20%'],[350/460,'30%'],[450/460,'40%']],'overtriage','critical mortality')
+P('line',ln(`M${X2(8.5)} ${Y2(-1.5)}L${X2(80)} ${Y2(31.5)}`,TE,8))
+[['low',[['GP',8.5,0,0,-22],['CA',20.5,4,-6,-22]]],['mid',[['OC',37,9.5,0,44],['TL',47.5,10,30,40],['BP',57,22,-36,-8],['AMIA',56,28.5,-54,-8]]],['high',[['Bol',73.5,23,0,44],['OB',79,25,38,10],['CC',75,33,-36,0],['BE',80,37,36,10]]]].map(([k,q])=>P(k,q.map(([t,x,y,a,b])=>ci(X2(x),Y2(y),12,{low:GN2,mid:YE,high:RD}[k],W,3)+C(X2(x)+a,Y2(y)+b,t,{f:28,w:700})).join(''))).join(''),
{low:['Little overtriage, few critical deaths',X2(20.5),Y2(4)],mid:['The middle of the series',X2(47.5),Y2(10)],high:['Beirut: 80% overtriage, 37% died',X2(80),Y2(37)],line:['The trend climbs in step',X2(40),Y2(13)]});

v('clog','The jam','Why overtriage kills',600,()=>{const bay=(i,s)=>bx(400+i%2*300,100+Math.floor(i/2)*200,284,180,W,'#8aa3a6',8,3)+g(546+i%2*300,232+Math.floor(i/2)*200,s,{s:.9});
 return bx(380,16,610,500,'#f4f9f8',RD,14,5)+C(685,66,'Immediate care beds',{f:32,w:700,c:RD})
 +A('all bog wait',[1,2,3,0].map((n,i)=>bay(i,bed({c:TEN[n].c,k:TEN[n].k,h:TEN[n].h}))+tg('G',650+i%2*300,150+Math.floor(i/2)*200,.8)).join('')+g(90,470,ten(8),{s:.95})+g(200,470,ten(9),{s:.95})+tg('R',90,200)+tg('R',200,200)+g(310,210,clock(38,0,120))+ln('M362 180V430',RD,14))
 +A('fix',[8,9].map((n,i)=>bay(i,bed({c:TEN[n].c,k:TEN[n].k,h:TEN[n].h}))+tg('R',650+i%2*300,150,.8)).join('')+[2,3].map(i=>bay(i,bed({e:1}))).join('')+[0,1,2,3].map(i=>g(56+i*86,470,ten(i),{s:.82})).join('')+ok(200,210,36))
 +P('bog')+P('wait')+P('fix')+A('all bog wait',C(500,572,'minor injuries hold the beds, severe ones wait',{f:30,w:700,c:RD}))+A('fix',C(500,572,'beds stay open for the people they can save',{f:30,w:700,c:GN2}))},
{bog:['Minor injuries fill the beds',560,215],wait:['The severe patients wait outside',150,330],fix:['Good triage keeps beds open',560,215]});

v('flip','The balance','Everyday rule and disaster rule',560,()=>{const S=(r,a,b)=>`<g transform="translate(500 330) rotate(${r})">${bx(-330,-10,660,20,'#7f5a30',0,8)}${bx(-330,-70-a,200,60+a,RD,0,10)}${bx(130,-70-b,200,60+b,GN2,0,10)}${C(-230,-28,'under',{f:34,c:W,w:700})}${C(230,-28,'over',{f:34,c:W,w:700})}</g>`;
 return sky(560)+gnd(470,560)+p('M500 336L440 470H560Z','#5b7072',0)
 +P('day',pill(30,24,450,'Everyday trauma',TE))+P('dis',pill(520,24,450,'Disaster',RD))
 +A('all day',S(-12,90,0)+C(500,520,'avoid undertriage at all costs, accept overtriage',{f:30,w:700}))+A('dis',S(0,40,40)+C(500,520,'avoid overtriage at least as hard',{f:30,w:700,c:RD}))+C(500,110,'What are you most afraid of?',{f:30,c:GR})},
{day:['Everyday: fear undertriage most',255,48],dis:['Disaster: fear both at least equally',745,48]});

// ---------- the plan ----------
v('offc','The officer','What makes a good triage officer',620,()=>sky(620)+gnd(500,620)+g(500,560,off(),{s:1.9})
+P('exp',bx(24,40,300,180,W,TE,14,4)+g(80,196,surg(),{s:.66})+T(124,92,'one of the|most senior',{f:30,w:700})+ln('M320 160L440 250',TE,5))
+P('see',bx(676,40,300,180,W,RD,14,4)+g(740,204,ten(8),{s:.66})+ci(748,124,42,'none',DK,7)+ln('M778 154L806 182',DK,10)+T(812,92,'sees the|threat fast',{f:28,w:700})+ln('M680 160L560 250',RD,5))
+P('adv',bx(24,290,300,180,W,OR,14,4)+g(86,380,clip(),{s:1.6})+T(140,362,'named|before the|event',{f:30,w:700})+ln('M324 380H430',OR,5))
+P('who',bx(676,290,300,250,W,BL,14,4)+T(694,332,'in hospital:',{f:28})+T(694,366,'often a surgeon',{f:30,w:700})+T(694,416,'in the field:',{f:28})+T(694,450,'ED physician or|prehospital expert',{f:30,w:700})),
{exp:['Experienced and organized',174,130],see:['Recognizes life threats quickly',750,130],adv:['Chosen in the plan, not on the day',90,380],who:['Who usually does the job',820,360]});

v('backup','A spare','Never rely on one triage officer',560,()=>sky(560)+gnd(420,560)
+P('one',g(150,460,off({f:'pain',po:'stand',x:p('M-18 -192Q0 -200 18 -192L17 -183Q0 -190 -17 -183Z','#fbf7ec','#d8cfb8',1.5)+cut(4,-188,.7)}),{s:1.2})+no(150,180,28)+C(150,510,'injured, ill, busy',{f:28,w:700}))
+P('two',ar([[230,330],[390,330]],OR,12,{fl:1})+g(480,460,off({k:0,h:3,ha:'bun'}),{s:1.2})+ok(480,180,28)+C(480,510,'trained deputy',{f:28,w:700}))
+P('pt',bx(660,30,326,510,'#fff8ec',OR,14,4)+C(823,80,'a second point',{f:30,w:700})+g(720,250,tentS(200,130))+g(780,250,off({k:4,h:1}),{s:.6})+g(720,440,tentS(200,130))+g(780,440,off({k:3,h:2}),{s:.6})+C(823,508,'needs another officer',{f:28})),
{one:['The first officer may be lost',150,340],two:['Someone trained steps in',480,340],pt:['Several points need several officers',820,330]});

const amb0=(x,y,s=1)=>g(x,y,amb(),{s});
v('near','Small scale','Small event: one triage point at the ED door',560,()=>sky(560)+gnd(400,560)+bx(430,60,560,380,'url(#wal)','#8fa3ab',8,5)+C(710,106,'Emergency department',{f:32,w:700,c:TE})+bx(424,300,14,140,'url(#glass)','#6f8d9b',2,3)
+amb0(20,470,1)+P('pt',ln('M440 456H540',OR,10)+g(500,440,off(),{s:1.05})+tg('R',500,190,1.1))
+P('ins',[0,1,2].map(i=>g(690+i%2*190,200+Math.floor(i/2)*0+i%2*0,'')).join('')+[[680,220,8,'R'],[880,220,9,'R'],[680,390,5,'Y'],[880,390,6,'Y']].map(([x,y,n,k])=>g(x,y,bed({c:TEN[n].c,k:TEN[n].k,h:TEN[n].h}),{s:.78})+tg(k,x+56,y-46,.8)).join(''))
+P('one',ar([[210,430],[420,430]],TE,12,{fl:1})+C(500,520,'everyone fits inside at once',{f:32,w:700})),
{pt:['One triage point, near the ED entrance',500,300],ins:['All patients go straight inside',690,210],one:['Every patient passes this point',310,430]});
v('outs','Large scale','Large event: triage outside, then again inside',640,()=>sky(640,'#e4ece2')
+P('ext',g(20,330,tentS(330,240))+g(100,330,off(),{s:.8})+g(200,330,ten(9),{s:.7})+g(270,330,ten(6),{s:.7})+pill(30,24,310,'1 Outside',OR)+C(185,376,'sort, set priority',{f:28,w:700}))
+P('hold',bx(20,410,330,210,'#f3efe2','#b99d62',12,3)+[0,1,3,5,7].map((n,i)=>g(60+i*62,580,ten(n),{s:.68})).join('')+C(185,612,'hold until there is room',{f:28}))
+P('sec',bx(430,40,556,580,'url(#wal)','#8fa3ab',10,5)+ar([[356,270],[470,270]],TE,14,{fl:1})+g(530,360,surg({vest:'#ee7a1a',po:'point'}),{s:.95})+pill(450,56,240,'2 Inside',TE)+C(566,410,'triage again',{f:28,w:700}))
+P('loc',[['OR','#fbe4e6',RD],['ICU','#fdeedd',OR],['Ward','#fdf3d3',YE],['Clinic','#e6f3ea',GN2]].map(([t,f,c],i)=>ar([[640,290],[700,130+i*136]],c,7)+bx(710,74+i*134,256,118,f,c,12,4)+C(902,144+i*134,t,{f:32,w:700})+g(780,134+i*134,i<3?bed({k:i,h:i}):man({po:'walk'}),{s:i<3?.55:.01})+(i===3?g(790,582,ten(2),{s:.45}):'')).join('')),
{ext:['External primary triage site',110,260],hold:['Patients wait here in priority order',180,510],sec:['Secondary triage at the way in',530,260],loc:['Then to the right level of care',840,270]});

v('tent','The site','What the outside site needs',600,()=>sky(600,'url(#nite)')+gnd(420,600,'#5e6d72')+g(40,470,tentS(560,390,'#fbf1da'))
+P('light',ov(320,330,250,150,'url(#glow)')+lamp(230,250,1)+lamp(420,250,1)+C(320,210,'light',{f:32,w:700}))
+P('clim',bx(66,360,90,96,'#dfe9ec','#7f929a',8,3)+ci(111,400,28,W,'#7f929a',3)+`<g class="s-sp" style="transform-origin:111px 400px">${ln('M111 378V422M89 400H133',MID,7)}</g>`+T(76,344,'climate',{f:28,w:700}))
+P('sup',g(500,452,cart(),{s:1.25})+g(410,446,box())+C(478,330,'bleeding and|airway supplies',{f:28,w:700}))
+g(290,470,off({}),{s:.95})
+P('door',g(700,470,hosp(270,290,{lit:12}))+bx(790,410,92,64,'none',GN2,6,9)+ar([[620,500],[780,500]],GN2,12,{fl:1})+C(640,566,'one guarded entry',{f:32,w:700,c:W}))
+P('guard',bx(912,404,52,68,'#8fa3ab','#5e6d72',4,3)+no(938,428,20)+g(888,530,pol({po:'hips'}),{s:.8})),
{light:['Well lit',320,290],clim:['Climate control',111,400],sup:['Supplies for bleeding and breathing',470,420],door:['One tightly controlled entry',836,440],guard:['Security guards every other door',888,440]});

v('tri','The triangle','The triage triangle, seen from above',760,()=>{const A0=[360,90],B0=[90,520],C0=[630,520],side3=(a,b,k,ps,ang)=>ln(`M${a}L${b}`,CAT[k][0],16);
 return bx(8,8,714,744,'#eef2e6','#b9c4a0',16,3)+p(`M${A0}L${B0}L${C0}Z`,W,0)+side3(A0,B0,'Y')+side3(A0,C0,'G')+side3(B0,C0,'R')
 +P('off',g(360,440,off({po:'stand'}),{s:.98}))
 +P('imm',[210,360,510].map((x,i)=>g(x,612,g(0,0,lit({c:TEN[8+i%2].c,k:TEN[8+i%2].k,h:TEN[8+i%2].h,f:'pain'}),{r:90}),{s:.62})).join('')+C(360,738,'Immediate',{f:30,w:700,c:RD}))
 +P('del',[[150,212],[84,320]].map(([x,y],i)=>g(x+6,y,lit({c:TEN[5+i].c,k:TEN[5+i].k,h:TEN[5+i].h,f:'pain'}),{s:.6,r:212})).join('')+C(130,90,'Delayed',{f:30,w:700,c:'#8a6500'}))
 +P('min',[[570,212],[640,322]].map(([x,y],i)=>g(x-6,y,lit({c:TEN[2+i].c,k:TEN[2+i].k,h:TEN[2+i].h}),{s:.6,r:-32})).join('')+C(600,90,'Minimal',{f:30,w:700,c:GN2}))
 +P('head',ar([[360,560],[360,490]],DK,7)+'' )
 +P('flow',bx(752,30,236,150,'#e3eef7',BL,12,3)+amb0(790,140,1)+C(870,222,'drop-off',{f:30,w:700})+ar([[870,250],[870,430]],BL,20,{fl:1})+g(800,640,hosp(140,150,{}))+C(870,688,'medical facility',{f:28,w:700}))},
{off:['The triage officer stands inside',360,350],imm:['Red side: immediate',360,600],del:['Yellow side: delayed',130,270],min:['Green side: minimal',590,270],head:['Heads point to the center',360,520],flow:['Patients flow one way only',870,340]});

v('sweep','Three sweeps','Three sweeps, 10–15 seconds a person',640,()=>{const F=(i,k,t,s,c)=>P(k,bx(12+i*248+(i?0:0),16,238,612,'#fbfdfd',c,16,4)+ci(52+i*248,60,30,c)+C(52+i*248,73,i+1,{f:36,c:W,w:700})+g(131+i*248,470,man({c:'#d2d6da',k:1,f:'pain'}),{s:1.75})+s(131+i*248)+C(131+i*248,536,t,{f:28,w:700}));
 return F(0,'s1','arterial bleeding|and airway',x=>cut(x+22,350,2.4)+bx(x+6,318,32,14,'#17191c',0,3)+ci(x,162,24,'none',RD,6),RD)
 +F(1,'s2','breathing and|circulation',x=>ln(`M${x-28} 230q12 24 -4 56M${x+28} 230q-12 24 4 56`,BL,7)+ci(x+54,322,16,'none',RD,6)+g(x+82,420,clip(),{s:.75}),OR)
 +F(2,'s3','neurologic exam,|expose, warm',x=>ci(x,152,44,'none',VI,6)+p(`M${x-58} 330H${x+58}L${x+50} 470H${x-50}Z`,'#c9843c','#8a5520',3,'opacity=".9"')+ln(`M${x-56} 356H${x+56}M${x-54} 400H${x+54}`,'#e8b77a',5),VI)
 +P('time',bx(762,16,226,612,PALE,TE,16,4)+g(875,140,clock(74,0,75),{s:1})+p('M875 140V72A68 68 0 0 1 943 140Z',OR,0,0,'opacity=".5"')+C(875,280,'10–15|seconds|each person',{f:32,w:700})+C(875,440,'find those|who need|surgery at|any point',{f:30}))},
{s1:['First: bleeding artery and airway',150,340],s2:['Second: breathing and circulation',379,250],s3:['Third: disability and exposure',627,150],time:['Only 10 to 15 seconds each',875,140]});

v('hypo','Shock','Careful fluid: enough, but not more',600,()=>{const a=q=>Math.PI*(1-(q-20)/120),X=(q,r)=>R(330+r*Math.cos(a(q))),Y=(q,r)=>R(380-r*Math.sin(a(q))),arc=(q,w,c)=>ln(`M${X(q,220)} ${Y(q,220)}A220 220 0 0 1 ${X(w,220)} ${Y(w,220)}`,c,54,'style="stroke-linecap:butt"');
 return bx(12,12,650,576,'#fbfdfd','#9db3b6',16,3)
 +P('low',arc(20,50,BK)+C(130,440,'too low:',{f:28,w:700})+C(130,474,'organs starve',{f:28}))+P('high',arc(72,140,RD)+C(530,440,'too high:',{f:28,w:700,c:RD})+C(530,474,'bleeds more',{f:28}))
 +P('sixty',arc(50,72,GN2)+ln(`M330 380L${X(60,190)} ${Y(60,190)}`,DK,11)+ci(330,380,20,DK)+C(330,456,'about 60',{f:46,w:700,c:GN2})+C(330,496,'systolic, mm Hg',{f:28}))
 +C(330,60,'blood pressure while bleeding',{f:30,w:700})
 +P('mind',bx(684,12,304,576,'#eef5f3',TE,16,4)+g(836,410,man({c:'#8c98a5',f:'calm',h:3}),{s:1.5})+ln('M930 90V400','#7d8d95',6)+g(930,110,blood('#bfe0f0'),{s:.9})+ln('M930 146Q930 270 884 280','#7fb3d0',5)+bub(700,34,190,64,800,116,C(795,78,'I hear you',{f:28}))+C(836,490,'awake and clear?|then it is enough',{f:30,w:700}))},
{sixty:['Systolic about 60 mm Hg',330,440],low:['Lower: end organs are damaged',150,330],high:['Higher: more blood is lost',500,280],mind:['Titrate fluid to how clear they are',836,140]});

v('salt1','Step 1','SALT step 1: sort the whole crowd',580,()=>sky(580)+gnd(300,580)+g(90,470,ems({po:'up'}),{s:1.2})+bub(14,24,250,110,100,220,C(139,68,'Can you walk?',{f:28,w:700})+C(139,104,'Can you wave?',{f:28,w:700}))
+[['walk','G',[0,1,3],'walks','look 3rd',750],['wave','Y',[5,6],'waves','look 2nd',530]].map(([k,c,q,a,b,x])=>P(k,bx(x,24,212,530,['#e6f3ea','#fdf3d3'][c==='G'?0:1],CAT[c][0],14,4)+q.map((n,i)=>g(x+50+i*(q.length>2?56:90)+(q.length>2?0:12),380,ten(n),{s:.92})).join('')+C(x+106,72,a,{f:34,w:700})+C(x+106,470,b,{f:38,w:700}))).join('')
+P('still',bx(296,24,212,530,'#fbe4e6',RD,14,7)+g(402,220,lit({c:TEN[9].c,h:3,f:'out',x:TEN[9].x}),{s:.78})+g(402,330,lit({c:TEN[8].c,k:1,f:'pain',x:TEN[8].x}),{s:.78})+C(402,72,'still, or clear',{f:28,w:700})+C(402,106,'threat to life',{f:28,w:700})+C(402,470,'look 1st',{f:38,w:700,c:RD})),
{walk:['They can walk: assess third',850,300],wave:['Wave or move with purpose: second',630,300],still:['Still or obvious threat: first',402,240]});

v('lsi','Step 2 begins','Lifesaving moves before the label',660,()=>{const q=(i,k,t,s)=>P(k,bx(12+i%2*494,12+Math.floor(i/2)*322,482,312,'#fbfdfd',TE,14,3)+C(253+i%2*494,304+Math.floor(i/2)*322-8,t,{f:30,w:700})+g(12+i%2*494,12+Math.floor(i/2)*322,s));
 return q(0,'bleed','control major bleeding',p('M0 110H330Q440 108 470 150Q440 200 330 196H0Z',SKN[1],'#a86a48',3)+bx(150,96,46,114,'#17191c',0,8)+bx(130,140,86,18,'#cfd6da','#6d7e86',6,2)+cut(320,150,3.2)+ov(340,196,50,12,RD,0,0,'opacity=".5"')+T(110,62,'tourniquet',{f:28}))
 +q(1,'air','open the airway',p('M292 176L262 128Q246 106 226 104Q214 100 214 90Q206 84 208 74Q188 74 178 52Q168 74 160 82Q120 92 96 126Q74 166 98 200Q124 230 176 224Q230 226 300 244H478V120Q400 118 340 160Q312 178 292 176Z',SKN[0],'#a86a48',3)+p('M160 82Q120 92 96 126Q74 166 98 200Q124 230 170 224Q176 190 150 166Q140 120 160 82Z',HAR[2],0)+ln('M160 104q-10 4 -12 10',DK,4)+ar([[214,96],[236,142],[320,206]],BL,8,{q:1})+ar([[250,112],[266,46]],OR,10)+T(284,44,'child: consider',{f:26})+T(284,76,'2 rescue breaths',{f:26}))
 +q(2,'chest','decompress the chest',p('M120 14Q240 34 360 14Q400 34 396 110L384 236H96L84 110Q80 34 120 14Z',SKN[1],'#a86a48',3)+seq(4,i=>ln(`M232 ${56+i*38}Q150 ${50+i*38} 108 ${90+i*36}M248 ${56+i*38}Q330 ${50+i*38} 372 ${90+i*36}`,'#efe2c4',11))+bx(231,40,18,160,'#efe2c4',0,6)+ln('M462 128L372 124','#5b6b73',6)+bx(440,112,34,32,TE,0,5)+ln('M350 90q-14 -14 -8 -30M366 84q-4 -16 8 -28',BL,5))
 +q(3,'auto','autoinjector antidote',p('M0 150Q200 110 470 140V236H0Z','#3d4a5c',0)+g(250,60,bx(-22,-40,44,120,'#f2c33c','#8f6712',8,3)+bx(-22,-40,44,28,RD,0,6)+ln('M0 80V104','#5b6b73',5))+ar([[330,40],[330,120]],OR,9)+T(20,60,'into the thigh',{f:28}))},
{bleed:['Stop major bleeding first',190,150],air:['Open the airway',760,120],chest:['Let trapped air out of the chest',400,475],auto:['Give the antidote',756,420]});

v('saltf','The questions','SALT step 2: follow one person through',760,()=>{const N=(x,y,w,h,t,o={})=>bx(x,y,w,h,W,'#6d8b8e',10,3)+C(x+w/2,y+h/2+(t.split('|').length>1?-6:10),t,{f:28,w:700}),L=(x,y,k,w=184)=>bx(x,y,w,60,k==='X'?'#8b8e95':CAT[k][0],0,30)+C(x+w/2,y+40,k==='X'?'Dead':CAT[k][3],{f:30,w:700,c:k==='Y'?DK:W}),B='#b9c6c8',yn=(x,y,t)=>C(x,y,t,{f:28,w:700,c:GR});
 const pa={dead:[[500,74],[500,120],[760,150]],min:[[500,74],[500,120],[500,300],[500,520],[212,520],[212,610],[110,690]],del:[[500,74],[500,120],[500,300],[212,470],[212,560],[330,690]],imm:[],exp:[]};
 const S=(k,d,n,c)=>P(k)+A(k,ln(d,c,15)+g(n[0],n[1],ten(n[2],n[3]||{}),{s:n[4]||.62}));
 const base=ln('M500 76V130M500 190V250M640 160H760M360 440L230 500M640 440L770 500M150 570L110 670M250 570L310 670M720 570L650 670M820 570L880 670',B,7);
 const lay=N(340,16,320,60,'lifesaving moves')+N(360,130,280,60,'breathing?')+bx(300,250,400,190,W,'#6d8b8e',10,3)+['obeys, or moves with purpose?','pulse at the wrist or foot?','no trouble breathing?','major bleeding controlled?'].map((t,i)=>T(316,288+i*42,t,{f:27,w:600})).join('')+N(70,500,270,70,'only minor injuries?')+N(630,500,320,70,'likely to survive with|what we have now?')+L(760,130,'X',180)+L(14,670,'G')+L(224,670,'Y')+L(560,670,'R')+L(790,670,'K',196);
 return base+S('dead','M500 76V160H760',[900,300,9],'#8b8e95')+S('min','M500 76V440M360 440L230 500M170 570L110 670',[120,420,0],GN2)+S('del','M500 76V440M360 440L230 500M230 570L310 670',[120,420,5],YE)+S('imm','M500 76V440M640 440L770 500M740 570L650 670',[880,420,8],RD)+S('exp','M500 76V440M640 440L770 500M810 570L880 670',[880,420,9,{c:'#6d6f78',h:4}],BK)+lay
 +yn(700,148,'no')+yn(536,226,'yes')+yn(240,474,'all yes')+yn(770,474,'any no')+yn(78,622,'yes')+yn(320,622,'no')+yn(640,622,'yes')+yn(900,622,'no')},
{dead:['Not breathing after the moves: dead',850,160],min:['All yes, minor only: minimal',106,700],del:['All yes, but not minor: delayed',316,700],imm:['Any no, can survive: immediate',652,700],exp:['Any no, unlikely to survive: expectant',888,700]});

v('dime','Four labels','DIME: the four triage colors',640,()=>[['d','Y','Delayed','broken bones, controlled|bleeding, face, burns',5,'hours, recheck'],['i','R','Immediate','airway, breathing,|arterial bleeding',8,'now'],['m','G','Minimal','small cuts and burns,|sprains, walking',2,'can wait'],['e','K','Expectant','huge burns, severe|head injury',-1,'unlikely to live']].map(([q,k,t,x,n,w],i)=>{const X=12+i%2*494,Y=10+Math.floor(i/2)*314;return P(q,bx(X,Y,482,304,['#fdf3d3','#fbe4e6','#e6f3ea','#e6e6e9'][i],CAT[k][0],16,5)+tg(k,X+54,Y+92,1.6)+T(X+106,Y+60,t,{f:36,w:700})+T(X+106,Y+104,w,{f:30,c:k==='R'?RD:DK,w:700})+(n<0?g(X+376,Y+176,lit({c:'#6d6f78',h:4,f:'out'}),{s:.78}):g(X+410,Y+206,ten(n),{s:.92}))+T(X+22,Y+232,x,{f:30}))}).join(''),
{d:['Yellow: treat within hours, recheck',66,110],i:['Red: attention now prevents death',560,110],m:['Green: walking, can wait',66,424],e:['Black: survival is unlikely',560,424]});

v('quiz','You sort','Four people. Which color is each?',700,()=>[['q1','G','walks up to you,|small cut on the arm',0],['q2','Y','obeys, good pulse,|broken leg',5],['q3','R','chest wound,|struggling to breathe',8],['q4','K','breathing, no response,|severe head injury,|too few resources',-1]].map(([q,k,t,n],i)=>{const X=12+i%2*494,Y=10+Math.floor(i/2)*344;return P(q,bx(X,Y,482,334,'#fbfdfd','#8aa3a6',16,4)+ci(X+46,Y+46,28,TE)+C(X+46,Y+58,'ABCD'[i],{f:34,c:W,w:700})+(n<0?g(X+280,Y+80,lit({c:'#6d6f78',h:4,f:'out',x:cut(-4,-190)}),{s:.95}):g(X+240,Y+212,ten(n),{s:.94}))+T(X+20,Y+(n<0?234:252),t,{f:29}))+H(q,tg(k,X+418,Y+(n<0?200:110),1.7)+E(X+466,Y+(n<0?168:196)*1+(n<0?138:0),CAT[k][3],{f:30,w:700,c:k==='Y'?'#8a6500':CAT[k][0]}))}).join(''),
{q1:['A: minimal',140,120],q2:['B: delayed',640,120],q3:['C: immediate',140,470],q4:['D: expectant',640,430]});

const strip=(x,y,w,h,r)=>[['K','0','expectant'],['R','I','immediate'],['Y','II','delayed'],['G','III','minimal']].map(([k,n,t],i)=>bx(x,y+i*h,w,h,CAT[k][0],0,0)+ln(`M${x} ${y+i*h}H${x+w}`,W,3,'stroke-dasharray="10 8"')+T(x+16,y+i*h+h/2+11,n,{f:32,w:700,c:CAT[k][2]})+E(x+w-16,y+i*h+h/2+10,t,{f:28,w:700,c:CAT[k][2]})).join('');
v('card','The card','A field triage card, front and back',700,()=>{const cd=(x,s)=>ln(`M${x+190} 60Q${x+150} -6 ${x+230} 14Q${x+250} 34 ${x+190} 60`,'#8d9ca2',5)+bx(x,44,380,644,'#fffef8',DK,12,4)+ci(x+190,66,11,'#eef7f5',DK,3)+s;
 return cd(70,P('id',C(260,124,'FRONT',{f:28,w:700,c:GR})+seq(26,i=>bx(92+i*12.8,140,3+i*7%5*1.5,46,DK,0,0))+T(92,232,'time',{f:28})+ln('M160 234H428',GR,3)+T(92,284,'name',{f:28})+ln('M170 286H428',GR,3)+T(92,336,'injury',{f:28})+ln('M178 338H428',GR,3))+P('strip',strip(72,372,376,78)))
 +cd(550,P('body',C(740,124,'BACK',{f:28,w:700,c:GR})+[660,820].map((x,j)=>g(x,318,ci(0,-160,18,'#f7f0e2',DK,3)+p('M-26 -134H26L44 -72L34 -68L22 -108L20 -64L24 0H6L0 -56L-6 0H-24L-20 -64L-22 -108L-34 -68L-44 -72Z','#f7f0e2',DK,3)+(j?ln('M0 -130V-70',GR,3):ln('M-4 -88h8',GR,3)))).join('')+cut(668,270,1.6))
 +P('vit',bx(570,336,340,140,W,DK,4,3)+ln('M570 382H910M570 430H910M700 336V476M805 336V476',DK,2)+['BP','pulse','breaths'].map((t,i)=>T(580,369+i*47,t,{f:28,w:700})).join(''))+strip(552,494,376,48))},
{id:['Identity, time and injury',260,210],strip:['Tear off strips below the category',260,520],body:['Mark the wounds on the body',668,270],vit:['Vital signs, taken again and again',740,400]});

v('cardp','Its weak spots','Four ways a card fails',600,()=>{const c0=(x)=>bx(-50,-70,100,150,'#fffef8',DK,8,3)+ln('M-34 -36H34M-34 -12H34M-34 12H20',GR,4)+bx(-48,34,96,22,RD,0,0)+bx(-48,56,96,20,YE,0,0)+(x||''),q=(i,k,t,s)=>P(k,bx(12+i%2*494,12+Math.floor(i/2)*294,482,284,'#fbfdfd','#8aa3a6',14,3)+g(12+i%2*494,12+Math.floor(i/2)*294,s)+C(253+i%2*494,280+Math.floor(i/2)*294-6,t,{f:30,w:700}));
 return q(0,'lost','the card gets lost',gnd(0,0)+g(150,176,g(0,0,c0(),{s:.7,r:70}))+g(330,222,ten(6),{s:.95})+C(240,90,'?',{f:70,w:700,c:RD}))+q(1,'left','the patient moves on without it',g(110,130,c0(),{s:.9})+g(340,170,gur({c:'#c7a04c',k:2,h:1}),{s:.9})+ar([[190,100],[300,100]],OR,9,{fl:1}))
 +q(2,'blood','blood covers the writing',g(240,118,c0(ov(6,-20,44,34,'url(#blo)')+ov(-24,14,20,16,'url(#blo)')+cut(30,10,1.4)),{s:1.2}))+q(3,'read','nobody can read it',g(240,118,bx(-50,-70,100,150,'#fffef8',DK,8,3)+ln('M-36 -40q8 -14 14 2t14 -4t16 8t18 -6M-36 -10q10 12 16 -4t16 6t12 -8t20 6M-34 18q8 -12 18 0t20 -2t22 4',DK,3.5)+bx(-48,34,96,22,RD,0,0)+bx(-48,56,96,20,YE,0,0),{s:1.2})+g(410,230,nur({f:'worry'}),{s:.8}))},
{lost:['Lost on the way',150,190],left:['Does not stay with the patient',610,150],blood:['Blood hides the words',250,440],read:['Illegible writing',740,430]});

v('tune','Fit and check','Field protocols need care of their own',560,()=>{const q=[['loc','fit to|local needs',160,150,g(-28,40,hosp(70,90,{lit:0}),{s:.8})],['test','test: sensitivity,|specificity',840,150,C(0,16,'%',{f:54,w:700,c:TE})],['mon','watched by|senior doctors',840,400,g(0,58,surg({}),{s:.6})],['adj','adjust|the rules',160,400,g(0,0,clip(),{s:1.1})]];
 return ar([[250,150],[740,150]],MID,10,{fl:1})+ar([[840,240],[840,310]],MID,10)+ar([[740,400],[250,400]],MID,10,{fl:1})+ar([[160,310],[160,240]],MID,10)+q.map(([k,t,x,y,s],i)=>P(k,ci(x,y,78,W,TE,6)+g(x,y,s)+C(x<500?370:630,y<300?y+50:y-60,t,{f:32,w:700}))).join('')},
{loc:['Tailor it to local needs',160,150],test:['Test it in your own system',840,150],mon:['Experienced doctors keep watch',840,390],adj:['Change it when needed',160,400]});

v('bend','Bend the plan','No plan survives unchanged',560,()=>sky(560,'#e4ece2')+ln('M60 420H420Q500 420 500 340V180H900',W,54)+ln('M60 420H420Q500 420 500 340V180H900','#c2cdc6',3,'stroke-dasharray="14 14"')
+P('plan',amb0(70,440,.9)+pill(30,300,260,'the plan',TE)+ar([[300,420],[390,420]],TE,10))
+P('block',boom(500,320,.8)+C(330,230,'the unexpected',{f:32,w:700,c:RD}))
+P('lead',ar([[420,440],[640,480],[760,380],[800,230]],GN2,13,{fl:1})+g(610,440,off(),{s:.95})+C(830,520,'the leader adapts',{f:32,w:700,c:GN2}))
+g(830,170,hosp(130,130))
+P('same',bx(20,20,560,130,W,OR,14,4)+C(300,72,'What stays the same:',{f:28})+C(300,118,'the principles of triage',{f:34,w:700,c:OR})),
{plan:['The plan on paper',140,400],block:['Something nobody foresaw',500,320],lead:['If leaders adapt, the system adapts',610,320],same:['Triage principles do not change',300,90]});
// ---------- command, drills, system ----------
v('threat','Awareness','What the triage officer must know',620,()=>sky(620)+gnd(480,620)+g(500,560,off({po:'hold'}),{s:1.6})+[['ev','What|happened?',20,40,boom(56,70,.6)],['num','How many|are coming?',20,210,[0,6,9].map((n,i)=>g(30+i*30,112,ten(n),{s:.46})).join('')],['sec','Could it|happen again?',640,40,boom(44,70,.42)+boom(84,50,.42)],['eff','Is triage|working?',640,210,tg('G',34,74,.9)+tg('Y',62,74,.9)+tg('R',90,74,.9)]].map(([k,t,x,y,s])=>P(k,bx(x,y,340,150,W,TE,14,4)+g(x+10,y+10,s)+T(x+136,y+64,t,{f:29,w:700})+ar([[x<500?366:634,y+90],[x<500?430:570,y<100?270:320]],TE,7))).join('')
+P('com',g(130,540,radio(),{s:1.2})+g(220,540,phone(),{s:1.2})+T(270,530,'two ways',{f:30,w:700})+T(270,564,'to talk',{f:30,w:700})+g(870,560,ems({po:'hold'}),{s:.9})+T(660,530,'commander,',{f:28})+T(660,564,'EMS crews',{f:28})),
{ev:['The event and the situation',90,110],num:['Estimated number of casualties',90,290],sec:['Risk of a second event',700,110],eff:['Is triage at the scene effective?',700,290],com:['Backup ways to communicate',170,540]});

const org=(k,x,y,w,t,f,c,o={})=>P(k,bx(x,y,w,o.h||78,f,c,10,3)+C(x+w/2,y+(o.h||78)/2+(t.includes('|')?-6:10),t,{f:o.f||28,w:700,c:o.c||DK}));
v('hics','The chart','Hospital Incident Command System',640,()=>ln('M500 108V380M362 163H638M362 259H638M130 380H870M130 380V428M376 380V428M622 380V428M870 380V428','#8aa3a6',5)
+P('com',bx(330,16,340,90,OR,'#8f3d05',12,3)+g(372,104,adm({c:'#e9eef0'}),{s:.4})+C(520,54,'Incident',{f:32,c:W,w:700})+C(520,90,'commander',{f:32,c:W,w:700}))
+P('adv',[['Public information',90,130],['Safety',640,130],['Legal',90,226],['Liaison',640,226]].map(([t,x,y])=>bx(x,y,270,66,'#dfeaf3',BL,10,3)+C(x+135,y+43,t,{f:29,w:700})).join(''))
+[['op','Operations','care',12,'#fbe4e6',RD,()=>g(0,14,gur({}),{s:.72})],['lo','Logistics','supplies',258,'#fdf3d3',YE,()=>g(0,20,box(),{s:1.5})],['pl','Planning','next steps',504,'#e8f3ec',GN2,()=>g(0,14,clip(),{s:1.25})],['fi','Finance','costs',750,'#f1ecf6',VI,()=>g(-18,14,coin(),{s:1.5})+g(22,24,coin(),{s:1.5})]].map(([k,t,u,x,f,c,s])=>P(k,bx(x,430,238,196,f,c,12,4)+C(x+119,472,t,{f:32,w:700})+C(x+119,506,u,{f:28,c:GR})+g(x+119,562,s()))).join(''),
{com:['One person leads',500,40],adv:['Four advisers beside the commander',230,160],op:['Operations: the medical work',130,470],lo:['Logistics: supplies',376,470],pl:['Planning: what comes next',622,470],fi:['Finance: every cost is recorded',870,470]});
v('ops','Operations','Inside the medical operations section',660,()=>bx(300,10,400,72,RD,'#7d0c1c',12,3)+C(500,56,'Operations chief',{f:32,c:W,w:700})+ln('M500 82V600','#8aa3a6',5)
+P('tri',ln('M400 144H500','#8aa3a6',5)+bx(60,104,350,80,'#ffe9d6',OR,12,4)+g(100,180,off(),{s:.36})+T(150,154,'Triage officer',{f:30,w:700}))
+P('units',[['R','Immediate unit',590,104],['Y','Delayed unit',60,228],['G','Minimal unit',590,228]].map(([k,t,x,y])=>ln(`M${x<500?400:500} ${y+40}H${x<500?500:600}`,'#8aa3a6',5)+bx(x,y,350,80,W,CAT[k][0],12,5)+tg(k,x+42,y+46,.8)+T(x+84,y+50,t,{f:30,w:700})).join(''))
+P('sur',[['Surgical officer',60,352,surg()],['ICU officer',590,352,nur({mask:1})]].map(([t,x,y,m])=>ln(`M${x<500?400:500} ${y+40}H${x<500?500:600}`,'#8aa3a6',5)+bx(x,y,350,80,'#e3f1ee',TE,12,4)+g(x+40,y+76,m,{s:.36})+T(x+84,y+50,t,{f:30,w:700})).join(''))
+P('out',[['Discharge unit',60,476,man({po:'walk'})],['Morgue unit',590,476,'']].map(([t,x,y,m],i)=>ln(`M${x<500?400:500} ${y+40}H${x<500?500:600}`,'#8aa3a6',5)+bx(x,y,350,80,'#eceef0',GR,12,4)+(i?p(`M${x+22} ${y+56}Q${x+44} ${y+22} ${x+66} ${y+56}Z`,'#c9d0d3',GR,3):g(x+40,y+76,m,{s:.36}))+T(x+84,y+50,t,{f:30,w:700})).join(''))
+C(500,634,'every patient group has a named chief',{f:30,c:GR}),
{tri:['The triage officer sits here',180,130],units:['One chief for each color',640,130],sur:['Surgical and ICU officers',180,380],out:['Discharge and morgue units',180,500]});

v('delay','It comes late','Command starts after the first patients',600,()=>ln('M60 500H960',DK,6)+p('M960 488L984 500L960 512Z',DK,0)+T(60,548,'event',{f:30,w:700})+E(960,548,'time',{f:30,w:700})
+P('pts',p('M70 330C150 330 150 90 250 90C350 90 370 330 520 330Z','#f4b9bf',RD,5)+[8,9,5,6].map((n,i)=>g(170+i*56,326,ten(n),{s:.6})).join('')+T(330,90,'first patients:|transport and urgent care',{f:30,w:700,c:RD}))
+P('gap',bx(70,376,420,64,'none',GR,10,4,'stroke-dasharray="12 10"')+C(280,418,'do not wait for it',{f:30,w:700,c:GR}))
+P('hic',bx(500,376,460,64,TE,'#0a4146',10,3)+C(730,418,'command system working',{f:32,w:700,c:W}))
+P('long',bx(610,176,372,150,'#e3eef7',BL,14,4)+C(795,218,'long events need it:',{f:30,w:700,c:BL})+g(670,276,box())+C(850,264,'resupply, rescue,',{f:28})+C(850,300,'repair',{f:28})),
{pts:['The first patients are already treated',250,200],gap:['The gap: your triage works alone',280,410],hic:['HICS comes into action',730,410],long:['Vital in long natural disasters',795,250]});

const hosR=(x,t,c,s,on)=>bx(x,170,230,220,on?W:'#dfe5e4',on?c:'#a9b7b9',10,on?6:3)+C(x+115,212,t,{f:32,w:700,c:on?c:'#8b999b'})+g(x+115,350,s,{s:.8,o:on?1:.35});
v('drill','Drill it all','A drill that stops at the ED teaches a lie',600,()=>{const E1=(on)=>['Field','ED','OR','ICU'].map((t,i)=>hosR(14+i*247,t,[OR,TE,RD,VI][i],[g(0,30,ems({po:'point'}),{s:.8}),gur({}),bed({}),bed({k:2,h:1})][i],on>i)).join('');
 return A('all part false',E1(2))+A('full',E1(4))+P('part',pill(20,24,460,'Usual drill',GR))+P('full',pill(520,24,460,'Full drill',GN2))
 +A('all part false',ar([[60,430],[480,430]],GR,12)+ln('M502 100V470',RD,10,'stroke-dasharray="18 14"')+C(500,560,'“ED emptied fast. We did well!”',{f:32,w:700,c:RD}))+A('full',ar([[60,430],[940,430]],GN2,14,{fl:1})+C(500,560,'the time operations take becomes visible',{f:32,w:700,c:GN2}))+P('false',H('false',bx(180,512,640,72,'none',RD,16,6)))},
{part:['Training that ends in the ED',250,48],false:['A false sense of success',500,530],full:['OR and ICU join the drill',750,48]});

v('scheme','Pick one','One scheme, kept simple, practiced often',560,()=>P('many',bx(12,20,300,520,'#f3f0ea','#a39a86',14,3)+C(162,70,'many schemes',{f:32,w:700,c:GR})+[[90,170,-14],[220,150,10],[150,290,6],[80,400,12],[226,400,-10]].map(([x,y,r])=>g(x,y,bx(-44,-54,88,108,W,'#a39a86',6,3)+ln('M0 -36V-10M-26 10H26M-26 10V32M26 10V32','#a39a86',4),{r})).join(''))
+P('one',ar([[320,280],[400,280]],GN2,14)+bx(412,60,240,440,W,GN2,14,7)+C(532,112,'one, simple',{f:32,w:700,c:GN2})+tg('R',476,220,1.4)+tg('Y',588,220,1.4)+tg('G',476,370,1.4)+tg('K',588,370,1.4))
+P('rep',ar([[660,280],[730,280]],TE,14)+bx(744,120,240,300,W,TE,12,5)+bx(744,120,240,60,TE,0,10)+C(864,162,'drills',{f:32,c:W,w:700})+seq(12,i=>(i%3===1?ok(784+i%4*54,218+Math.floor(i/4)*66,20):bx(766+i%4*54,200+Math.floor(i/4)*66,36,36,'#e3ecec',0,6)))+C(864,470,'again and again',{f:30,w:700})),
{many:['Many triage schemes exist',160,290],one:['Each system picks a single one',532,290],rep:['Train with it regularly',864,300]});

v('region','The region','A region gets ready together',600,()=>P('coord',ov(500,190,250,90,'#c99a63','#7f5a30',5)+[[290,150,ems()],[400,110,surg()],[500,100,off({po:'stand'})],[600,110,pol()],[710,150,adm()]].map(([x,y,s])=>g(x,y+110,s,{s:.78})).join('')+ov(500,226,216,60,'#d8ad78','#7f5a30',3)+g(500,222,clip(),{s:.7})+C(500,330,'advisory council',{f:32,w:700}))
+P('many',bx(12,360,480,228,'#e4ece2','#9db3a0',14,3)+[60,190,320].map(x=>g(x,510,hosp(100,110))+C(x+50,540,'Level 1',{f:28,w:700})).join('')+C(252,576,'one city: several',{f:28}))
+P('none',bx(508,360,480,228,'#e4ece2','#9db3a0',14,3)+g(560,510,hosp(70,70,{lit:0}))+C(600,540,'local',{f:28})+ar([[660,480],[850,480]],OR,9,{fl:1})+C(756,450,'far away',{f:28,w:700,c:OR})+g(870,510,hosp(90,110))+C(748,576,'another city: none',{f:28})),
{coord:['Regular regional councils',500,190],many:['Several Level 1 centers here',240,450],none:['No Level 1 center there',600,470]});

v('bord','Live board','Who can take the next patient?',600,()=>bx(10,10,980,500,'url(#scr)','#5b7072',18,8)+T(40,140,'Hospital A',{f:32,c:W,w:700})+T(40,270,'Hospital B',{f:32,c:W,w:700})+T(40,400,'Hospital C',{f:32,c:W,w:700})+[196,326].map(y=>ln(`M36 ${y}H964`,'#35525c',3)).join('')
+P('cab',C(400,66,'capability',{f:32,c:'#cdb8ec',w:700})+[[1,1,1],[0,1,0],[0,0,0]].map((r,i)=>r.map((q,j)=>g(300+j*100,130+i*130,ci(0,0,34,q?'#f1ecf6':'#24424c',q?VI:'#48636c',4)+(q?[p('M-20 5Q-26 -10 -12 -16Q-4 -24 8 -20Q22 -18 22 -4Q24 8 12 10Q-4 16 -20 5Z','#eebfae','#a8675a',3),ln('M-20 -2H20M0 -2L16 12',RD,9),g(0,-2,pc(),{s:.5})][j]:ln('M-12 0H12','#6d868e',4)))).join('')).join('')+C(400,490,'brain · vessel · radiology',{f:28,c:'#cdb8ec'}))
+P('cap',C(740,66,'capacity',{f:32,c:'#a9d3ee',w:700})+[[2,1],[9,8],[5,4]].map(([a,b],i)=>g(626,124+i*130,bed({e:1}),{s:.34})+T(676,142+i*130,a,{f:36,c:W,w:700})+g(766,128+i*130,blood(),{s:.8})+T(800,142+i*130,b,{f:36,c:W,w:700})).join('')+C(740,490,'beds · blood · OR',{f:28,c:'#a9d3ee'}))
+P('live',`<g class="a-blink">${ci(916,56,13,GN2,W,2)}</g>`+C(916,104,'live',{f:28,c:W})+[[RD],[GN2],[YE]].map(([c],i)=>ci(916,166+i*120,22,c,W,3)).join(''))+C(500,566,'made-up numbers',{f:28,c:GR}),
{cab:['Services available right now',400,130],cap:['Beds, blood and rooms right now',720,130],live:['Web tools keep it up to date',916,60]});

v('las','Las Vegas','Most victims went to Level 2 centers',560,()=>sky(560,'#eae3d2')+[80,260,440].map(y=>ln(`M0 ${y}H1000`,W,20)).join('')+[150,420,700,900].map(x=>ln(`M${x} 0V560`,W,20)).join('')
+P('site',boom(420,260,1.1)+C(420,170,'2017',{f:32,w:700,c:RD}))
+P('l2',[[190,220],[560,240],[300,470]].map(([x,y])=>g(x,y,hosp(110,110))+C(x+55,y+36,'Level 2',{f:30,w:700})).join('')+seq(16,i=>go([`M420 260L280 210`,`M420 260L600 220`,`M420 260L360 420`][i%3],dot('R',0,0,10),2.4,i*.15)).replace(/<g>/g,'<g class="mv">'))
+P('l1',g(790,240,hosp(130,170))+C(855,276,'Level 1',{f:30,w:700})+go('M420 260L800 210',dot('R',0,0,10),4,1))
+P('ln2',ln('M250 180Q520 40 850 60M360 440Q640 520 850 300',BL,6,'class="a-flow" stroke-dasharray="10 12" style="--d:22"')+C(560,50,'stay connected',{f:30,w:700,c:BL})),
{site:['Route 91 shooting, October 2017',420,260],l2:['Level 2 centers around the site',615,190],l1:['The Level 1 center got fewer',850,180],ln2:['Surgeons keep talking across centers',560,64]},1);

v('pipe','Inside','One slow room blocks the whole hospital',580,()=>{const S=[['ED',90],['X-ray',295],['OR',500],['PACU',705],['ICU',910]],R1=(q,c,cg)=>S.map(([t,x],i)=>bx(x-82,150,164,150,i===cg?'#fbe4e6':W,i===cg?RD:TE,12,i===cg?8:4)+C(x,200,t,{f:36,w:700,c:i===cg?RD:TE})+seq(q[i],j=>dot('R',x-48+j%4*32,240+Math.floor(j/4)*30,12))+(i<4?ln(`M${x+84} 225H${x+121}`,'#8aa3a6',i+1===cg?6:18):'')).join('');
 return P('dep',C(500,60,'every department is one part of the flow',{f:32,w:700})+g(150,450,blood(),{s:1.1})+g(300,450,gur({}),{s:.7})+T(90,546,'blood bank, transport',{f:28}))
 +A('all dep flow reh',R1([2,2,2,2,2],GN2,-1)+ar([[40,360],[960,360]],GN2,14,{fl:1}))+A('neck',R1([8,8,2,0,0],RD,2)+C(640,366,'jam: chaos and delay',{f:32,w:700,c:RD})+no(420,356,24))
 +P('flow')+P('neck')+P('reh',g(760,540,surg({po:'point'}),{s:.8})+g(860,540,nur({}),{s:.8})+g(930,540,adm({}),{s:.8})+T(480,470,'rehearse, find',{f:30,w:700})+T(480,506,'the weak spot',{f:30,w:700}))},
{dep:['Departments depend on each other',500,60],flow:['Good flow, no bottleneck',500,356],neck:['One tight spot backs everything up',500,190],reh:['Mock events reveal weak areas',760,440]});
// ---------- response in the hospital ----------
v('dcs','Shorter surgery','Damage control lets you save more people',600,()=>{const orr=(x,y,w,n,h)=>bx(x,y,w,150,W,'#8aa3a6',10,3)+lamp(x+w/2,y+58,.6)+g(x+w/2,y+122,bed({c:TEN[n].c,k:TEN[n].k,h:TEN[n].h}),{s:Math.min(.72,w/260)});
 return P('def',T(20,54,'Definitive surgery first',{f:32,w:700,c:GR})+orr(20,76,680,8)+C(890,120,'1 person',{f:36,w:700,c:GR})+C(890,160,'served',{f:30,c:GR}))
 +P('dc',T(20,290,'Damage control first',{f:32,w:700,c:TE})+[8,9,6].map((n,i)=>orr(20+i*230,312,220,n)).join('')+C(890,360,'3 people',{f:36,w:700,c:TE})+C(890,400,'served',{f:30,c:TE}))
 +ar([[20,506],[700,506]],DK,7)+T(720,516,'same time',{f:30,w:700})
 +P('atls',bx(20,530,960,60,PALE,TE,12,3)+C(500,571,'the ATLS rules for each patient stay the same',{f:30,w:700,c:TE}))},
{def:['One long, complete operation',360,150],dc:['Several short lifesaving operations',360,390],atls:['Familiar rules, faster pace',500,560]});

v('cbrn','Special threats','Three threats that need extra training',560,()=>[['bio','Biologic','#2f8a4e',ci(0,0,34,'#bfe3c9',GN2,5)+seq(8,i=>{const a=i*Math.PI/4;return ln(`M${R(34*Math.cos(a))} ${R(34*Math.sin(a))}L${R(50*Math.cos(a))} ${R(50*Math.sin(a))}`,GN2,6)+ci(54*Math.cos(a),54*Math.sin(a),6,GN2)})],['che','Chemical',OR,p('M-14 -46H14V-14L42 40Q46 52 34 52H-34Q-46 52 -42 40L-14 -14Z','#eef7fb',GR,5)+p('M-28 14H28L40 40Q44 50 34 50H-34Q-44 50 -40 40Z','#f2a24a',0)+ci(-6,30,6,W)+ci(12,24,4,W)],['nuc','Nuclear',VI,ci(0,0,50,'#f7d64a',DK,4)+[0,120,240].map(a=>g(0,0,p('M-9 -15A17 17 0 0 1 9 -15L23 -40A46 46 0 0 0 -23 -40Z',DK,0),{r:a})).join('')+ci(0,0,9,DK)]].map(([k,t,c,s],i)=>P(k,bx(12+i*328,20,320,520,'#fbfdfd',c,16,5)+C(172+i*328,76,t,{f:36,w:700,c})+g(172+i*328,180,s,{s:1.25})+g(172+i*328,480,man({c:'#f2d64f',b:'#f2d64f',cap:'#f2d64f',mask:1,f:'firm',po:'hips',x:bx(-15,-192,30,20,'#bfe0ea','#8f7a18',6,3)}),{s:1})+C(172+i*328,524,'trained team',{f:28}))).join(''),
{bio:['Biologic agents',172,180],che:['Chemical agents',500,180],nuc:['Nuclear or radiation',828,180]});

v('byp','The side door','Many victims skip field triage',600,()=>sky(600,'#e4ece2')+ln('M110 440H880M110 440Q300 120 780 150Q880 170 880 330',W,50)+boom(100,440,1)
+P('ems',ar([[180,440],[380,440]],TE,9)+g(470,480,off({}),{s:.8})+C(470,530,'field triage',{f:30,w:700})+amb0(580,460,.9))
+P('by',ar([[150,350],[250,240],[440,168],[640,146]],RD,10,{fl:1})+g(300,240,car('#a3617d'),{s:.8})+g(500,184,pcar(),{s:.8})+T(150,120,'private cars, police cars',{f:32,w:700,c:RD}))
+g(800,460,hosp(170,150))+P('warn',C(690,250,'little warning,',{f:28,w:700})+C(690,284,'little care yet',{f:28,w:700}))
+P('door',g(780,500,surg({vest:'#ee7a1a'}),{s:.8})+bx(720,520,266,64,OR,0,14)+C(853,562,'triage again here',{f:29,c:W,w:700})),
{ems:['The planned way: EMS and field triage',470,430],by:['The common way: any car',440,170],warn:['They come unannounced and untreated',690,266],door:['Triage everyone at arrival',780,420]});

v('paper','Paper or screen','Paper starts faster, screens link better',560,()=>P('pap',bx(12,20,480,410,'#fdf8ea','#b99d62',14,4)+C(252,74,'Paper',{f:36,w:700})+g(150,220,clip(),{s:1.9})+ok(300,150,22)+T(332,160,'easy start',{f:29,w:700})+no(300,240,22)+T(332,250,'type it',{f:29,w:700})+T(332,284,'in later',{f:29,w:700})+C(252,390,'works in the first chaos',{f:28}))
+P('ele',bx(508,20,480,410,'#e8f1f6',BL,14,4)+C(748,74,'Electronic',{f:36,w:700})+g(630,210,pc(),{s:1.5})+ok(740,150,22)+T(772,160,'joins the',{f:29,w:700})+T(772,194,'record',{f:29,w:700})+no(740,254,22)+T(772,264,'fell short',{f:29,w:700})+C(748,390,'lacking in several real events',{f:28}))
+P('ev',bx(12,450,976,92,W,TE,14,4)+C(500,508,'use it on every victim, at every stage, in every drill',{f:32,w:700,c:TE})),
{pap:['Simple at first, extra work later',150,220],ele:['Attractive, but has fallen short',630,200],ev:['Practice makes either one work',500,480]});

v('dust','Look again','Once the dust has settled, examine again',600,()=>{const M1=(x,s,t,c)=>bx(x,20,310,560,'#fbfdfd',c,16,4)+C(x+155,72,t,{f:32,w:700,c})+g(x+155,480,man({c:'#d2d6da',k:1,f:'pain'}),{s:1.75})+s;
 return P('first',M1(12,ci(167,320,0,RD)+cut(178,254,2.2)+bx(130,212,76,64,'none',RD,8,6)+C(167,550,'only what kills now',{f:28}),'First minutes',RD))
 +P('miss',M1(345,ci(456,330,28,'none',OR,6)+C(456,342,'?',{f:36,w:700,c:OR})+ci(520,440,28,'none',OR,6)+C(520,452,'?',{f:36,w:700,c:OR})+C(500,550,'what was missed?',{f:28}),'Hidden',OR))
 +P('again',M1(678,ln('M790 312L796 338',RD,6)+ln('M838 420L856 452',RD,6)+ci(792,326,28,'none',GN2,6)+ci(848,438,28,'none',GN2,6)+g(930,170,pc(),{s:.8})+C(833,550,'full exam and imaging',{f:28}),'Afterward',GN2))},
{first:['The first look: lifesaving only',178,254],miss:['History, exam, films were incomplete',456,330],again:['Reexamine and reimage everyone',848,438]});

v('plus','Plus a fifth','Plan for 20% more patients',580,()=>P('norm',bx(12,20,640,320,'#eef3f3','#9db3b6',14,3)+C(332,66,'a normal full day: 10 beds',{f:30,w:700})+seq(10,i=>g(84+i%5*124,170+Math.floor(i/5)*112,bed({k:i%5,h:i%5,c:'#a9b9bf'}),{s:.48})))
+P('more',bx(668,20,320,320,'#fff1e2',OR,14,5)+C(828,66,'+ 2 more',{f:36,w:700,c:OR})+g(828,170,bed({c:TEN[8].c,k:1}),{s:.8})+g(828,284,bed({c:TEN[6].c,k:2,h:1}),{s:.8}))
+P('four',[['staff',nur({}),.62,60],['supplies',box(),1.3,-6],['equipment',pc(),.95,-6],['space',hosp(80,70,{lit:0}),.9,36]].map(([t,s,z,d],i)=>bx(12+i*247,360,236,206,W,TE,14,4)+g(130+i*247-(i===3?36:0),440+d*.9,s,{s:z})+C(130+i*247,548,t,{f:30,w:700})).join('')),
{norm:['Your usual capacity',332,200],more:['A 20% increase is reasonable',828,180],four:['All four must grow together',377,450]});

v('orl','Orlando','How many needed an operation?',600,()=>P('need',bx(12,12,560,576,'#fbe4e6',RD,14,4)+seq(82,i=>dot('R',56+i%10*52,56+Math.floor(i/10)*56,17)))+P('rest',seq(18,i=>dot('G',56+(82+i)%10*52,56+Math.floor((82+i)/10)*56,17)))
+P('num',C(782,120,'82%',{f:100,w:700,c:RD})+C(782,176,'of admitted patients',{f:30})+C(782,214,'had surgery',{f:30})+g(782,320,clock(52,0,0))+C(782,424,'in the first 24 hours',{f:32,w:700}))+C(782,520,'Pulse Nightclub, 2016',{f:28,c:GR}),
{need:['82 of every 100 went to surgery',290,250],rest:['The other 18',300,500],num:['All in the first 24 hours',782,320]});

v('orup','Four levers','Four ways to open more OR time',680,()=>{const q=(i,k,t,s)=>P(k,bx(12+i%2*494,12+Math.floor(i/2)*332,482,322,'#fbfdfd',TE,14,4)+C(253+i%2*494,316+Math.floor(i/2)*332-4,t,{f:30,w:700})+g(12+i%2*494,12+Math.floor(i/2)*332,s));
 return q(0,'canc','cancel elective cases',bx(130,50,220,190,W,GR,10,4)+bx(130,50,220,48,TE,0,8)+seq(8,i=>bx(150+i%4*48,114+Math.floor(i/4)*56,38,42,'#dfe9e8',0,5)+ln(`M${156+i%4*48} ${122+Math.floor(i/4)*56}l26 26`,RD,5))+g(410,250,surg({}),{s:.9}))
 +q(1,'tier','tiered staffing',g(170,250,nur({mask:1}),{s:1})+g(250,250,nur({c:'#d79bb0',b:'#d79bb0',k:1,h:1}),{s:1})+g(320,250,nur({c:'#d79bb0',b:'#d79bb0',k:3,h:3}),{s:1})+C(80,120,'ICU',{f:30,w:700})+C(80,154,'expert',{f:28})+C(414,120,'ward',{f:30,w:700})+C(414,154,'helpers',{f:28}))
 +q(2,'tri','a surgeon picks who is next',g(90,250,surg({vest:'#ee7a1a',po:'point'}),{s:.95})+g(210,250,ten(8),{s:.8})+ln('M280 40V260','#8aa3a6',8)+g(380,210,bed({}),{s:.8})+g(440,256,surg({mask:1,po:'hold'}),{s:.85})+C(376,80,'others stay in',{f:28}))
 +q(3,'next','open the next set early',g(130,200,bed({}),{s:.85})+ar([[230,170],[290,170]],OR,10,{fl:1})+lamp(380,90,.8)+bx(310,190,150,16,'#b9c7cb','#7d8d95',4,3)+ln('M330 206V254M440 206V254','#7d8d95',7)+g(350,180,scal(),{s:.7})+g(424,180,scal(),{s:.7}))},
{canc:['Stop elective surgery, move the staff',250,150],tier:['Pair experts with other staff',700,150],tri:['Surgeons in the OR stay there',110,450],next:['Less turnover time between cases',860,500]});

v('spc','Which surgeons','Who is needed in the first 24 hours',640,()=>g(500,560,man({c:'#d2d6da',k:1,f:'pain'}),{s:2.3})+ov(500,300,0,0,RD)
+P('tra',cut(514,262,2.6)+ln('M530 262L690 180',RD,6)+bx(690,120,296,110,'#fbe4e6',RD,12,4)+C(838,166,'trauma',{f:32,w:700})+C(838,204,'chest and abdomen',{f:28}))
+P('ort',ln('M428 350L400 330M400 372L418 386',DK,0)+cut(432,362,1.8)+ln('M420 360L310 230',OR,6)+bx(14,160,296,110,'#ffeeda',OR,12,4)+C(162,206,'orthopedic, hand',{f:32,w:700})+C(162,244,'bones and tendons',{f:28}))
+P('vas',cut(526,430,2.4)+ln('M546 430L690 360',BL,6)+bx(690,310,296,110,'#e3eef7',BL,12,4)+C(838,356,'vascular',{f:32,w:700})+C(838,394,'torn arteries',{f:28}))
+P('sup',bx(14,460,370,166,PALE,TE,12,4)+T(36,502,'working with them:',{f:28,c:TE,w:700})+T(36,540,'emergency physicians,|intensivists, anesthesia,|interventional radiology',{f:28}))
+P('back',bx(640,480,346,146,'#f1ecf6',VI,12,4)+T(660,524,'then days of',{f:30,w:700})+T(660,558,'return trips|to a dedicated OR',{f:30,w:700})),
{tra:['Trauma surgeons',838,166],ort:['Orthopedic and hand surgeons',162,206],vas:['Vascular surgeons',838,356],sup:['The teams that make it possible',160,500],back:['Staged operations need their own OR',800,520]});

v('disch','Make room','Discharge teams empty beds quickly',560,()=>sky(560,'url(#wal)')+gnd(440,560,'#d5e0dd')
+P('team',g(70,470,nur({po:'hold'}))+g(150,470,man({c:'#fbfdfd',coat:1,b:'#4d5566',k:1}))+pill(14,190,220,'the team',TE,{f:28})+C(122,520,'not the surgeons',{f:28}))
+P('down',room(270,60,330,350,'ICU bed','#fdeedd')+g(430,220,bed({e:1}),{s:.9})+ar([[430,270],[430,320]],OR,11)+g(440,372,bed({c:'#a3b18a'}),{s:.7})+C(434,470,'step down a level',{f:28,w:700}))
+P('out',room(640,60,340,350,'waiting area','#e6f3ea')+[0,1,2].map(i=>g(700+i*100,390,man({po:'sit',c:['#6f8a4e','#8a6fb0','#c98b5a'][i],k:i,h:i+1,f:'glad'}),{s:.95})+bx(668+i*100,322,64,12,'#b98a55',0,3)).join('')+C(810,470,'wait here for the ride home',{f:28,w:700})),
{team:['Residents, nurses, other clinicians',110,300],down:['Move patients to lower-level beds',430,220],out:['Fit patients leave their beds now',800,280]});

v('repur','Hidden rooms','A hospital has more rooms than you think',640,()=>bx(12,20,976,520,'#cfdbe0','#8fa3ab',14,6)+[['bay','ambulance bay',30,40,()=>amb0(150,190,1)],['proc','procedure rooms',510,40,()=>lamp(240,110,.7)+g(240,170,bed({}),{s:.7})],['pacu','recovery (PACU)',30,290,()=>g(130,150,bed({k:2,h:1}),{s:.72})+g(330,150,bed({k:3,h:3}),{s:.72})],['clas','classroom',510,290,()=>bx(30,60,110,70,'#2f5d4e','#8a6a3a',4,5)+g(230,170,bed({k:1}),{s:.62})+g(380,170,bed({k:0}),{s:.62})]].map(([k,t,x,y,s])=>P(k,bx(x,y,462,232,'#fbfaf2',TE,10,4)+C(x+231,y+42,t,{f:31,w:700,c:TE})+g(x,y,s()))).join('')
+P('cart',g(440,300,cart(),{s:1.3})+g(540,280,cart(),{s:1.3})+bx(290,560,420,66,RD,0,14)+C(500,603,'ready-packed disaster carts',{f:29,c:W,w:700})),
{bay:['Ambulance bays',260,150],proc:['Procedure areas',750,190],pacu:['PACU',160,420],clas:['Even classrooms',740,440],cart:['Disaster supply carts',480,270]});

v('deleg','Any job','Do whatever needs doing',540,()=>sky(540,'url(#wal)')+gnd(400,540,'#d5e0dd')+[['push',120,'pushes beds',()=>g(-16,440,surg({po:'push'}),{s:1})+g(110,390,gur({k:2}),{s:.8})],['run',430,'carries blood',()=>g(0,440,adm({po:'walk'}),{s:1})+g(56,330,blood(),{s:.9})],['call',650,'calls families',()=>g(0,440,man({c:'#fbfdfd',coat:1,k:4,h:1,po:'hold'}),{s:1})+g(40,300,phone(),{s:.9})],['cln',870,'turns rooms over',()=>g(0,440,nur({po:'point'}),{s:1})+ln('M80 294L70 440','#8a6a3a',7)+bx(50,436,44,16,'#e0a92e',0,4)]].map(([k,x,t,s])=>P(k,g(x,0,s())+C(k==='push'?150:x,500,t,{f:29,w:700}))).join('')+pill(200,40,600,'“That is not my job” is not an answer',DK,{f:30,h:56}),
{push:['A surgeon can push a stretcher',110,330],run:['Office staff can run for blood',430,330],call:['Someone calls the families',650,330],cln:['Fast room turnover needs hands',870,330]});

v('alias','A stand-in name','Treat now, learn the name later',600,()=>P('band',g(200,250,gur({c:TEN[9].c,h:3}),{s:1.5})+bx(60,60,300,90,W,BL,14,5)+seq(12,i=>bx(76+i*7,78,2+i%3*1.6,54,DK,0,0))+T(176,118,'Trauma 12',{f:36,w:700,c:BL})+C(210,410,'alias made in advance',{f:30,w:700}))
+P('wait',ar([[400,200],[610,200]],TE,14,{fl:1})+g(504,120,clock(48,0,0))+C(504,266,'first 24 hours:',{f:30,w:700})+C(504,302,'do not change it',{f:30,w:700}))
+P('true',bx(640,60,340,90,W,GN2,14,5)+C(810,118,'true name',{f:36,w:700,c:GN2})+g(810,250,bed({c:TEN[9].c,h:3}),{s:1.2})+C(810,410,'once the chaos is over',{f:30,w:700}))
+P('fake',bx(12,446,480,140,'#fff1e2',OR,14,4)+bx(36,478,120,76,W,GR,8,3)+ci(64,508,14,SKN[0],GR,2)+ln('M88 500H142M88 520H130',GR,4)+no(150,480,18)+T(186,510,'some minors carried',{f:28,w:700})+T(186,544,'fake ID cards',{f:28,w:700}))
+P('lang',bx(508,446,480,140,'#e3eef7',BL,14,4)+bub(530,466,76,52,560,540,C(568,502,'?',{f:34,w:700}))+bub(620,480,76,52,680,556,C(658,516,'¿',{f:34,w:700}))+T(716,510,'translators,',{f:28,w:700})+T(716,544,'embassies',{f:28,w:700})),
{band:['A name ready before registration',210,100],wait:['Keep it through resuscitation',504,120],true:['Switch when things are calm',810,100],fake:['An ID card can be false',96,516],lang:['Many languages at once',600,500]});
// ---------- people, information, safety ----------
v('five','Five groups','Five groups need to hear from you',640,()=>g(500,480,off({c:'#4d5566',vest:'#1f5fa8',po:'hold'}),{s:1.1})+g(556,350,phone(),{s:.9})+[['team','care team',150,150,g(-26,52,surg({}),{s:.52})+g(26,52,nur({}),{s:.52})],['gov','government, police',500,96,g(-26,52,pol({}),{s:.52})+g(26,52,adm({}),{s:.52})],['staff','hospital staff',850,150,g(-34,52,nur({k:1}),{s:.5})+g(0,52,adm({k:1,h:1}),{s:.5})+g(34,52,man({c:'#fbfdfd',coat:1}),{s:.5})],['fam','families, friends',190,480,g(-26,52,man({f:'worry',c:'#8a6fb0',ha:'long'}),{s:.52})+g(26,52,man({f:'worry',c:'#c98b5a',k:0,h:4}),{s:.52})],['com','the community',810,480,g(-52,46,hosp(50,60,{lit:0}),{s:.8})+g(24,46,p('M-34 0V-34L0 -60L34 -34V0Z','#e9d3b0','#96774a',3),{s:1})]].map(([k,t,x,y,s])=>P(k,(k==='gov'?ar([[500,244],[500,186]],BL,7):ar([[500+(x-500)*.24,330+(y-330)*.24],[500+(x-500)*.66,330+(y-330)*.6]],BL,7,{fl:1}))+ci(x,y,78,W,BL,5)+g(x,y,s)+(k==='gov'?T(596,110,t.replace(' ','|'),{f:30,w:700}):C(x,y+116,t,{f:30,w:700})))).join(''),
{team:['Those giving direct care',150,150],gov:['Local, state and federal agencies',500,96],staff:['Everyone who works here',850,150],fam:['Families and friends of victims',190,480],com:['The public outside',810,480]});

v('radio3','Plan B, plan C','When one way to talk fails, use the next',580,()=>[['ph','1 phone','first choice',g(0,0,phone(),{s:2})],['ra','2 radio','backup',g(0,6,radio(),{s:1.9})],['ru','3 runner','no power at all',g(0,90,adm({po:'walk',c:'#d9600f'}),{s:.95})]].map(([k,t,u,s],i)=>P(k,bx(12+i*328,20,320,350,['#e8f3ec','#fdf3d3','#fbe4e6'][i],[GN2,YE,RD][i],16,5)+C(172+i*328,72,t,{f:36,w:700})+g(172+i*328,196,s)+C(172+i*328,350,u,{f:30}))).join('')+[0,1].map(i=>ar([[296+i*328,196],[376+i*328,196]],DK,13)).join('')
+P('pri',bx(12,392,480,172,W,BL,14,4)+g(66,478,phone(),{s:1.2})+T(116,446,'priority lines for',{f:29,w:700})+T(116,482,'responders: register',{f:29,w:700})+T(116,518,'before the event',{f:29,w:700}))
+P('test',bx(508,392,480,172,W,TE,14,4)+ok(562,478,28)+T(612,464,'test in every corner',{f:29,w:700})+T(612,500,'of the hospital, in drills',{f:29,w:700})),
{ph:['Primary system, often cell phones',172,200],ra:['Secondary system, such as VHF radio',500,200],ru:['Runners carry messages by hand',828,200],pri:['Priority access must be set up early',66,478],test:['Drills show where signals fail',562,478]});

v('notif','Calls out and in','Reach the staff, answer the families',580,()=>P('call',bx(12,16,480,548,'#eef5f3',TE,16,4)+C(252,66,'to the staff',{f:34,w:700,c:TE})+g(110,190,pc(),{s:1.3})+[0,1,2].map(i=>ar([[180,180],[300,140+i*120]],i===2?RD:GN2,7,{fl:i===2?1:0})+g(330,140+i*120,phone(),{s:1.1})).join(''))
+P('ack',ok(400,140,24)+ok(400,260,24)+`<g class="a-blink">${T(372,372,'again',{f:28,w:700,c:RD})}</g>`)
+P('upd',bx(36,450,432,90,W,TE,12,3)+C(252,488,'steady updates by email',{f:28,w:700})+C(252,522,'or a secure website',{f:28,w:700}))
+P('swi',bx(508,16,480,250,'#fff1e2',OR,16,4)+C(748,66,'families call the switchboard',{f:29,w:700,c:'#a64906'})+seq(8,i=>g(560+i%4*50,120+Math.floor(i/4)*80,phone(),{s:.85}))+ar([[770,160],[840,160]],RD,10,{fl:1})+g(910,250,nur({f:'worry'}),{s:.82}))
+P('hot',bx(508,284,480,280,'#e8f3ec',GN2,16,4)+C(748,334,'one hotline number',{f:32,w:700,c:GN2})+g(590,440,phone(),{s:2})+bub(660,370,300,120,null,0,C(810,420,'a prepared message',{f:28})+C(810,456,'for operators',{f:28}))+C(748,540,'calm answers, open lines',{f:28})),
{call:['Automatic calls to every provider',110,190],ack:['Keep trying until each one answers',400,380],upd:['Regular updates and security news',250,490],swi:['The switchboard is flooded',660,160],hot:['A dedicated hotline helps',590,440]});

v('blood','Blood','The blood bank under strain',600,()=>P('sup',room(12,20,300,330,'blood supplier','#eef3f3')+g(70,300,amb0(0,0,1)))+ar([[318,220],[380,220]],TE,12,{fl:1})
+P('bank',bx(390,20,270,330,'#e3eef7','#6f8d9b',12,6)+C(525,62,'blood bank',{f:32,w:700})+[0,1,2].map(r=>ln(`M404 ${168+r*82}H646`,'#8aa3a6',4)+seq(4,c=>r*4+c<5?g(434+c*60,126+r*82,blood(),{s:.8}):bx(416+c*60,102+r*82,36,56,'none','#a9b9bf',6,2,'stroke-dasharray="6 6"'))).join(''))
+P('out',ar([[668,220],[730,220]],RD,20,{fl:1})+g(860,280,gur({c:'#8c98a5',k:1}),{s:1})+[0,1,2].map(i=>g(780+i*70,120,blood(),{s:1})).join('')+C(860,60,'massive transfusion',{f:28,w:700,c:RD}))
+P('don',bx(12,370,976,216,'#fbe4e6',RD,14,4)+seq(11,i=>g(50+i*42,566,man({c:['#8a6fb0','#5f9aa8','#c98b5a','#6f8a4e'][i%4],k:i%5,h:i%5,ha:i%3?'':'long',f:'glad'}),{s:.72}))+T(530,450,'over 26,000 units',{f:46,w:700,c:RD})+T(530,498,'given by the community',{f:30,w:700})+T(530,540,'in 72 hours, Orlando',{f:30})),
{bank:['Reserves run down quickly',520,130],out:['Massive transfusion, many at once',860,120],sup:['Plan with the supplier in advance',140,250],don:['Donors came in huge numbers',660,440]});

v('bbp','Blood exposure','Exposed to other people’s blood',580,()=>P('mix',bx(12,16,300,548,'#fbfdfd','#9db3b6',14,3)+g(100,400,ten(8),{s:1.2})+g(222,400,ten(0),{s:1.2})+cut(212,292,2)+ar([[122,262],[196,282]],RD,9,{fl:1})+C(162,470,'blood of one person',{f:28})+C(162,506,'on the wound',{f:28})+C(162,542,'of another',{f:28}))
+[['hb','hepatitis B','test, then vaccine|if never vaccinated',ok(938,0,28),GN2],['hc','hepatitis C','test, no|preventive drugs',no(938,0,28),OR],['hiv','HIV','test, no|preventive drugs',no(938,0,28),RD]].map(([k,t,u,s,c],i)=>P(k,bx(328,16+i*144,660,132,'#fbfdfd',c,14,4)+p(`M${364} ${46+i*144}h26v58a13 13 0 0 1 -26 0z`,'#fff',GR,3)+p(`M${366} ${72+i*144}h22v32a11 11 0 0 1 -22 0z`,RD,0)+T(412,76+i*144,t,{f:33,w:700})+T(610,70+i*144,u,{f:30})+g(0,82+i*144,s))).join('')
+P('news',bx(328,448,660,116,'#e3eef7',BL,14,4)+g(388,512,tv(),{s:1.2})+T(450,498,'tell the public too: many victims',{f:29,w:700})+T(450,534,'never come to a hospital',{f:29,w:700})),
{mix:['Victims meet each other’s blood',160,275],hb:['Hepatitis B: vaccinate',500,70],hc:['Hepatitis C: baseline test',500,214],hiv:['HIV: baseline test',470,358],news:['Local television and newspapers',388,512]});

v('evid','Evidence','The patient is also a crime scene',580,()=>P('bag',bx(12,16,480,320,'#fdf8ea','#b99d62',14,4)+p('M100 90H270L284 280H86Z','#d9b27c','#8a6a3a',4)+p('M120 90V70H250V90','#c99d62','#8a6a3a',4)+bx(118,150,134,80,W,RD,4,3)+C(185,184,'EVIDENCE',{f:24,w:700,c:RD})+ln('M130 204H240M130 218H210',GR,3)+T(310,150,'all clothes',{f:29,w:700})+T(310,186,'and items:',{f:29,w:700})+T(310,222,'label, keep',{f:29,w:700}))
+P('chain',bx(508,16,480,320,'#eef3f3',GR,14,4)+C(748,66,'chain of custody',{f:32,w:700})+[surg({}),adm({}),pol({})].map((m,i)=>g(590+i*158,290,m,{s:.95})+(i<2?ar([[626+i*158,190],[706+i*158,190]],OR,8):'')).join('')+C(748,324,'no gap from hand to hand',{f:28}))
+P('doc',bx(12,352,480,212,W,TE,14,4)+g(90,460,clip(),{s:2})+T(170,430,'write down',{f:30,w:700})+T(170,466,'every injury',{f:30,w:700})+T(170,512,'for the investigation',{f:28}))
+P('talk',bx(508,352,480,212,W,VI,14,4)+g(580,540,pol({}),{s:.72})+g(690,520,bed({c:'#7189ad'}),{s:.62})+T(780,430,'questions wait',{f:28,w:700})+T(780,466,'for care',{f:28,w:700})+T(780,502,'and family',{f:28,w:700})),
{bag:['Clothing and belongings',185,190],chain:['Hand over through a chain of custody',670,190],doc:['Careful notes on all injuries',90,460],talk:['Balance interviews against care',580,440]});

v('lock','Lock down','The hospital could be the next target',580,()=>sky(580,'url(#nite)')+gnd(440,580,'#5e6d72')+g(260,440,hosp(480,300,{lit:60}))
+P('door',bx(462,386,76,58,'none',GN2,6,9)+g(430,470,pol(),{s:.75})+g(576,470,pol({k:1,h:1}),{s:.75})+C(500,520,'one watched way in',{f:32,w:700,c:W}))
+P('shut',[[272,390],[678,390]].map(([x,y])=>bx(x,y,50,50,'#8fa3ab','#5e6d72',4,3)+g(x+25,y+26,lockI(),{s:.75})).join(''))
+P('tgt',ln('M500 60V130M500 220V290M350 180H440M560 180H650',RD,8)+ci(500,180,96,'none',RD,8)+pill(330,14,340,'second target?',RD))
+P('self',bx(760,70,226,250,W,OR,14,4)+g(832,240,pcar(),{s:.6})+C(873,120,'police are',{f:29,w:700})+C(873,154,'at the scene',{f:29,w:700})+C(873,290,'rely on yourself',{f:27,w:700,c:OR})),
{door:['Limited, monitored entry and exit',500,410],shut:['All other doors locked',297,416],tgt:['A possible secondary target',500,180],self:['Outside help may be busy',873,120]});

v('fin','The bill','Write down the cost from the first minute',540,()=>P('who',g(110,430,adm({}),{s:1.2})+C(110,480,'finance chief',{f:30,w:700}))
+P('what',bx(230,30,440,470,'#fffdf4','#b99d62',12,5)+C(450,80,'cost of the response',{f:31,w:700})+['patient care','staff pay','overtime','preparation'].map((t,i)=>ln(`M250 ${112+i*88}H650`,'#e2d5b2',3)+g(286,160+i*88,[gur({}),nur({}),clock(28,0,120),clip()][i],{s:[.3,.28,1,.75][i]})+T(334,168+i*88,t,{f:31})+g(560,158+i*88,coin(),{s:1.1})+g(590,164+i*88,coin(),{s:1.1})+(i%2?'':g(620,158+i*88,coin(),{s:1.1}))).join(''))
+P('pay',ar([[680,250],[740,250]],GN2,12)+p('M760 190L860 130L960 190V206H760Z','#dfe8ea','#6f8d9b',4)+seq(4,i=>bx(776+i*48,210,22,110,'#eef3f4','#6f8d9b',2,3))+bx(752,322,216,20,'#dfe8ea','#6f8d9b',2,3)+C(860,390,'government may pay,',{f:28,w:700})+C(860,426,'or may not:',{f:28,w:700})+C(860,462,'records are required',{f:28,w:700,c:OR})),
{who:['Finance chief of the command system',110,260],what:['Track expenses and labor',450,250],pay:['Repayment depends on the records',860,240]});

v('media','The press','One voice, planned times',580,()=>sky(580,'url(#wal)')+gnd(440,580,'#d5e0dd')
+P('press',[60,150,240].map((x,i)=>g(x,470,man({c:['#6b4a94','#5f9aa8','#a3617d'][i],k:i,h:i+1,po:'hold'}),{s:.9})+g(x+34,330,i%2?mic():tv(),{s:.9})).join('')+C(160,520,'arrive within hours',{f:28,w:700}).replace('within hours','very soon'))
+P('voice',bx(420,60,420,130,W,BL,12,4)+C(630,112,'one unified message',{f:32,w:700,c:BL})+C(630,154,'regular briefings',{f:29})+p('M470 470V360H620V470Z','#b98a55','#7f5a30',4)+g(544,400,adm({c:'#2d4a78'}),{s:1.05})+p('M470 470V376H620V470Z','#b98a55','#7f5a30',4)+g(590,340,mic(),{s:.9})+C(544,520,'information officer',{f:28,w:700}))
+P('surg',g(730,470,surg({po:'hips'}),{s:1.05})+C(752,558,'trained surgeon leader',{f:28,w:700}))
+P('post',bx(860,170,126,220,'#23303a',0,14)+bx(870,186,106,180,W,0,4)+ci(923,240,30,'#cfe4e2')+ln('M886 290H960M886 310H940',GR,4)+no(923,280,38)+C(888,434,'no patient posts',{f:26,w:700,c:RD})),
{press:['Reporters arrive soon',150,300],voice:['Through the public information officer',544,300],surg:['Surgeons explain the medical side',730,330],post:['Protect privacy on social media',923,280]});

v('hipaa','What to share','Privacy rules bend, they do not break',560,()=>P('may',bx(12,16,480,528,'#e8f3ec',GN2,16,4)+C(252,66,'You may share',{f:34,w:700,c:GN2})+[['who','identity'],['where','location'],['how','general condition'],['died','death']].map(([a,t],i)=>ok(66,136+i*68,22)+T(106,146+i*68,t,{f:32})).join('')+g(432,350,man({f:'worry',c:'#8a6fb0',ha:'long'}),{s:.95}))
+P('why',bx(36,400,432,122,W,GN2,12,3)+C(252,446,'to identify, locate and notify',{f:29,w:700})+C(252,486,'family or guardians',{f:29,w:700}))
+P('lim',bx(508,16,480,528,'#fbe4e6',RD,16,4)+C(748,66,'Keep it limited',{f:34,w:700,c:RD})+g(610,230,clip(),{s:2.4})+g(700,290,lockI(),{s:1.7})+g(880,350,tv(),{s:1.5})+no(880,270,30)+C(748,446,'only what is needed,',{f:30,w:700})+C(748,486,'only to those who need it',{f:30,w:700})),
{may:['Limited facts about the patient',80,170],why:['The reason: finding the family',250,440],lim:['Not a free pass',700,290]});

v('famv','Families','A place for the people who wait',580,()=>bx(12,12,976,556,'#fbf6ea','#c9b78d',16,4)+gnd(0,0)
+P('come',[70,150,230].map((x,i)=>g(x,330,man({c:['#8a6fb0','#c98b5a','#5f9aa8'][i],k:i*2%5,h:[1,4,2][i],ha:i?'':'long',f:'worry',po:i===1?'hold':'stand'}),{s:1.1})).join('')+bub(290,40,240,76,300,160,C(410,88,'Is she here?',{f:32,w:700})))
+P('need',[['food',p('M-24 0H24L18 26H-18Z','#e0a92e','#8f6712',3)+ln('M-10 -10q6 -8 0 -16M8 -10q6 -8 0 -16',GR,4)],['water',p('M-14 -20H14V24H-14Z','#bfe3f2',BL,3)+bx(-8,-32,16,12,BL,0,2)],['rest',ln('M-30 16H30M-30 -14V26M30 4V26',"#7f5a30",7)+bx(-26,-2,56,14,'#a9c0c9',0,5)],['charger',phone()],['translator',C(0,12,'A¿',{f:36,w:700,c:VI})],['care',ci(0,0,26,W,BL,4)+ln('M0 -14V14M-14 0H14',BL,8)]].map(([t,s],i)=>bx(560+i%3*140,40+Math.floor(i/3)*160,130,148,W,OR,12,3)+g(625+i%3*140,98+Math.floor(i/3)*160,s)+C(625+i%3*140,172+Math.floor(i/3)*160,t,{f:25,w:700})).join(''))
+P('tell',bx(36,380,440,166,W,VI,14,4)+g(86,530,man({coat:1,c:'#fbfdfd',f:'sad'}),{s:.68})+g(150,530,man({c:'#c98b5a',h:4,f:'sad'}),{s:.68})+T(200,440,'bad news is often',{f:29,w:700})+T(200,476,'given by you',{f:29,w:700}))
+P('scene',bx(500,380,464,166,W,GR,14,4)+boom(560,462,.55)+T(620,440,'also families of those',{f:29,w:700})+T(620,476,'who died at the scene',{f:29,w:700})),
{come:['Families arrive looking for someone',150,200],need:['Simple needs while they wait',700,120],tell:['Hospital staff notify the families',100,450],scene:['Plan for the scene deaths too',560,462]});

v('give','Kindness','Check every gift before you take it',620,()=>{const q=(i,k,t,s,z)=>P(k,bx(12+i%2*494,12+Math.floor(i/2)*302,482,292,'#fbfdfd','#8aa3a6',14,3)+C(253+i%2*494,282+Math.floor(i/2)*302-6,t,{f:29,w:700})+g(12+i%2*494,12+Math.floor(i/2)*302,s)+g(446+i%2*494,52+Math.floor(i/2)*302,z));
 const warn=p('M0 -28L30 24H-30Z',YE,DK,4)+C(0,18,'!',{f:36,w:700});
 return q(0,'food','food: could be tainted',g(230,140,p('M-90 20Q0 80 90 20Z','#e6d2ab','#96774a',4)+ci(-40,6,26,'#d9534a')+ci(6,-4,28,'#8fb548')+ci(50,8,24,'#f0a030')),warn)
 +q(1,'goods','goods: staff must handle them',[[100,190],[170,190],[135,140],[260,190],[330,190],[295,140]].map(([x,y])=>g(x,y,box())).join(''),warn)
 +q(2,'money','money to victim funds: easiest',g(150,140,coin(),{s:2.6})+g(230,170,coin(),{s:2.6})+g(310,140,coin(),{s:2.6}),ok(0,0,28))
 +q(3,'vol','volunteers: check credentials',g(130,232,man({coat:1,c:'#fbfdfd',k:3,h:2,f:'glad'}),{s:.95})+bx(210,80,180,110,W,GR,10,4)+ci(250,126,20,SKN[3],GR,3)+C(330,146,'?',{f:56,w:700,c:RD}),warn)},
{food:['A second attack through food',240,140],goods:['Material goods use up staff time',760,150],money:['Money helps with the least burden',240,460],vol:['Some helpers are not clinicians',830,440]});

v('vip','Important guests','A visit has a right time',540,()=>P('now',bx(12,16,480,508,'#fbe4e6',RD,16,4)+C(252,66,'right after the event',{f:32,w:700,c:RD})+g(120,360,adm({c:'#1f2f4d',f:'glad'}),{s:1.05})+g(60,360,man({c:'#23282c',b:'#23282c',f:'firm'}),{s:1.05})+g(190,360,man({c:'#23282c',b:'#23282c',f:'firm',k:1}),{s:1.05})+g(350,340,bed({f:1}),{s:.85})+g(420,400,nur({f:'worry',po:'hips'}),{s:.8})+no(440,120,28)+C(252,450,'needs guards and staff',{f:30,w:700})+C(252,488,'who should be with patients',{f:30,w:700}))
+P('later',bx(508,16,480,508,'#e8f3ec',GN2,16,4)+C(748,66,'at a better time',{f:32,w:700,c:GN2})+g(600,370,adm({c:'#1f2f4d',f:'glad',po:'wave'}),{s:1.05})+g(740,340,bed({c:'#7189ad',e:0}),{s:.85})+g(900,370,nur({f:'glad'}),{s:1})+ok(936,120,28)+C(748,450,'lifts patients and staff,',{f:30,w:700})+C(748,488,'and brings support',{f:30,w:700})),
{now:['Too early: takes staff from care',120,220],later:['Better timing: real encouragement',600,230]});

// ---------- afterward ----------
v('cope','After the shift','Help offered before people go home',580,()=>P('deb',bx(12,16,480,340,'#f1ecf6',VI,16,4)+C(252,66,'before you leave',{f:32,w:700,c:VI})+[80,170,330,420].map((x,i)=>g(x,320,[surg({f:'sad'}),nur({f:'sad'}),ems({f:'worry'}),nur({k:0,h:3,f:'worry'})][i],{s:.92})).join('')+g(250,320,man({c:'#6b4a94',k:3,h:4,f:'calm',po:'hold'}),{s:.98})+C(252,106,'counselor ready now',{f:28}))
+P('rest',bx(508,16,480,340,'#e3eef7',BL,16,4)+C(748,66,'before the next shift',{f:32,w:700,c:BL})+p('M560 280V170M560 250H930V280','none','#7f5a30',12)+bx(566,214,360,40,'#f4f8f8','#a9c0c9',8,3)+g(720,216,side({c:'#2f8f86',bl:'#a9c8e8',f:'out'}),{s:1.4})+T(860,130,'z z',{f:44,w:700,c:BL})+C(748,330,'time to recover',{f:29,w:700}))
+P('ways',bx(12,372,976,192,W,TE,14,4)+[['talks now',bub(-44,-40,88,56,0,40)],['wants friends',g(-22,40,nur({}),{s:.42})+g(22,40,surg({}),{s:.42})],['days or weeks later',g(0,-4,clock(38,0,140))],['needs months',bx(-36,-38,72,72,W,TE,6,4)+bx(-36,-38,72,20,TE,0,5)]].map(([t,s],i)=>g(130+i*246,458,s)+C(130+i*246,542,t,{f:28,w:700})).join('')),
{deb:['Debriefing for those who want it',250,220],rest:['Schedules leave time to recover',740,220],ways:['People cope in different ways',130,458]});

v('res','The residents','Surgical residents after Pulse',560,()=>{const row=(k,y,c,t,ix)=>P(k,bx(12,y,976,212,W,c,14,4)+T(36,y+88,'30%',{f:64,w:700,c})+T(36,y+136,t,{f:30,w:700})+seq(10,i=>g(392+i*61,y+196,man({c:ix>i?c:'#c5d0d2',b:ix>i?'#3d4a5c':'#aab6b9',k:i%5,h:i%5,f:ix>i?'sad':'calm'}),{s:.84})));
 return row('pt',16,RD,'met criteria for PTSD',3).replace('|',' ')+row('de',240,VI,'major depression',3)+P('tm',bx(12,464,976,84,PALE,TE,14,4)+C(500,518,'checked 3 and 7 months after the shooting',{f:32,w:700,c:TE}))},
{pt:['Posttraumatic stress disorder',460,110],de:['Major depression',460,330],tm:['The harm lasts for months',500,506]});

v('norm','Back to normal','Some work stops, some must never stop',560,()=>P('hold',bx(12,16,300,528,'#eceef0',GR,16,4)+C(162,64,'on hold',{f:34,w:700,c:GR})+bx(72,110,180,150,W,GR,10,4)+bx(72,110,180,40,GR,0,8)+ln('M104 180v50M140 180v50M184 180v50M220 180v50','#c5d0d2',10)+C(162,310,'elective surgery',{f:29,w:700})+g(162,420,amb0(-80,20,1))+C(162,490,'usual trauma arrivals',{f:28,w:700}))
+P('cont',bx(328,16,330,528,'#fbe4e6',RD,16,5)+C(493,64,'never stops',{f:34,w:700,c:RD})+[['stroke',p('M-28 6Q-36 -14 -18 -22Q-8 -34 8 -28Q28 -28 30 -8Q36 8 18 14Q-6 22 -28 6Z','#eebfae','#a8675a',3)+ci(8,-8,8,RD)],['heart attack',p('M0 26C-46 -4 -30 -36 -10 -30Q-2 -27 0 -18Q2 -27 10 -30C30 -36 46 -4 0 26Z',RD,'#7d0c1c',3)],['major trauma',cut(0,0,2.4)],['current inpatients',g(0,8,bed({c:'#a3b18a'}),{s:.42})]].map(([t,s],i)=>g(386,134+i*106,s)+T(446,144+i*106,t.replace(' ','|'),{f:t.length>8?28:30,w:700,l:1.1})).join(''))
+P('back',ar([[668,280],[722,280]],GN2,14)+bx(730,16,258,528,'#e8f3ec',GN2,16,4)+C(859,64,'the goal',{f:34,w:700,c:GN2})+g(774,380,hosp(170,240,{}))+C(859,436,'normal work,',{f:30,w:700})+C(859,474,'as soon as',{f:30,w:700})+C(859,512,'possible',{f:30,w:700})),
{hold:['Nonemergent work waits',162,190],cont:['Critical services must continue',386,240],back:['Restore normal operations quickly',859,300]});

v('rmocc','The hub','One hub joins the whole region',600,()=>{const N=[[150,130,g(-35,40,hosp(70,80,{lit:0}),{s:.95})],[850,130,g(-35,40,hosp(70,80,{lit:0}),{s:.95})],[150,440,g(-62,26,amb(),{s:.76})],[850,440,g(0,50,adm({}),{s:.5})]];return sky(600,'#eef3ec')+N.map(([x,y])=>ln(`M500 285L${x} ${y}`,MID,8,'class="a-flow" stroke-dasharray="14 14" style="--d:28"')).join('')+N.map(([x,y])=>ci(x,y,82,W)).join('')+ci(500,285,128,W)
+P('who',N.map(([x,y,s],i)=>ci(x,y,82,W,TE,5)+g(x,y,s)+C(x,y+118,['hospitals','more hospitals','EMS','public health'][i],{f:30,w:700})).join(''))
+P('hub',ci(500,285,128,TE,W,7)+g(500,270,pc(),{s:1.3})+C(500,368,'RMOCC',{f:36,c:W,w:700}))
+P('job',C(500,60,'shares news, beds,',{f:30,w:700})+C(500,96,'staff and supplies',{f:30,w:700}))
+P('goal',bx(270,486,460,100,OR,0,14)+C(500,528,'right patient, right place,',{f:30,c:W,w:700})+C(500,566,'right time',{f:30,c:W,w:700}))},
{hub:['Regional medical operations hub',500,270],who:['Hospitals, EMS, public health',150,130],job:['Real-time information and resources',500,90],goal:['The aim in one line',500,530]});

v('ntep','The next level','From region to nation',560,()=>P('now',bx(12,16,300,528,'#eceef0',GR,16,4)+C(162,64,'today',{f:34,w:700,c:GR})+[[90,170],[230,220],[110,330]].map(([x,y])=>ci(x,y,40,TE,W,4)+g(x,y,pc(),{s:.4})).join('')+C(162,440,'a few regional hubs,',{f:28,w:700})+C(162,476,'no national plan',{f:28,w:700,c:RD}))
+ar([[322,270],[376,270]],OR,14)
+P('next',bx(386,16,602,528,'#e8f3ec',GN2,16,4)+C(687,64,'proposed: national system',{f:32,w:700,c:GN2})+p('M450 170Q520 110 640 130Q780 96 880 140Q950 200 930 300Q900 390 780 380Q700 420 600 384Q470 390 446 290Z','#cfdcc8',GN2,4)+[[520,200],[680,170],[850,200],[540,320],[700,310],[860,310]].map(([x,y],i,a)=>ln(`M${x} ${y}L690 245`,GN2,6)).join('')+[[520,200],[680,170],[850,200],[540,320],[700,330],[860,310]].map(([x,y])=>ci(x,y,26,TE,W,4)).join('')+ci(690,245,34,OR,W,5))
+P('any',C(687,456,'the same quality of trauma care,',{f:30,w:700})+C(687,496,'wherever you live',{f:30,w:700})),
{now:['No national injury disaster plan yet',110,330],next:['National system joins the hubs',690,245],any:['Access no matter where you are',687,480]});

v('aar','The review','The after-action report',600,()=>P('good',bx(12,90,370,360,'#e8f3ec',GN2,16,5)+ok(66,146,30)+T(112,158,'what worked',{f:34,w:700,c:GN2})+seq(4,i=>ln(`M50 ${220+i*52}H${340-i%2*60}`,'#a9cfb6',12)))
+P('bad',bx(618,90,370,360,'#fbe4e6',RD,16,5)+no(668,146,30)+T(712,158,'what did not',{f:34,w:700,c:RD})+T(650,226,'poor outcomes',{f:30})+T(650,278,'harm',{f:30})+T(650,330,'near misses',{f:30}))
+P('soon',pill(250,20,500,'do it soon, while fresh',OR,{f:30,h:52}))
+P('safe',[430,500,570].map((x,i)=>g(x,470,[nur({}),surg({}),ems({})][i],{s:1})).join('')+bx(150,486,700,100,W,TE,14,4)+C(500,528,'no blame, no punishment,',{f:31,w:700,c:TE})+C(500,566,'every level speaks',{f:31,w:700,c:TE})),
{good:['Things that went well',66,146],bad:['Things to improve',668,146],soon:['As soon after the event as possible',500,46],safe:['Nonjudgmental, nonpunitive',500,320]});
v('aarup','Up the chain','A report must end in an action plan',600,()=>P('dept',['ED','OR','ICU'].map((t,i)=>bx(20+i*110,430,100,110,W,TE,10,4)+C(70+i*110,476,t,{f:30,w:700})+g(70+i*110,508,clip(),{s:.55})).join('')+C(185,580,'each department',{f:28,w:700}))
+P('hosp',ar([[180,420],[270,330]],TE,10,{fl:1})+g(270,350,hosp(130,150))+C(335,386,'hospital',{f:30,w:700}))
+P('sys',ar([[400,260],[480,200]],TE,10,{fl:1})+[0,1,2].map(i=>g(480+i*66,200-i%2*24,hosp(58,76,{lit:0}))).join('')+C(570,240,'whole system',{f:30,w:700}))
+P('act',ar([[690,170],[750,230]],OR,12,{fl:1})+bx(700,250,288,290,'#fff1e2',OR,16,6)+C(844,300,'action plan',{f:34,w:700,c:'#a64906'})+['1  first change','2  next','3  after that'].map((t,i)=>bx(724,324+i*68,240,54,W,OR,10,3)+T(740,361+i*68,t,{f:29,w:700})).join(''))
+C(480,470,'the chain',{f:28,c:GR})+C(480,504,'of command',{f:28,c:GR}),
{dept:['Every department writes one',180,480],hosp:['Joined at the hospital level',335,290],sys:['Then at the system level',570,150],act:['Ranked changes to carry out',844,360]});

v('bos','Boston','Five top centers, all about as close',600,()=>{const Q=[0,1,2,3,4].map(i=>{const a=-Math.PI/2+i*2*Math.PI/5;return[390+Math.cos(a)*280,310+Math.sin(a)*215]});return sky(600,'#e9efe6')+`<ellipse cx="390" cy="310" rx="280" ry="215" fill="none" stroke="${MID}" stroke-width="4" stroke-dasharray="12 12"/>`
+P('five',Q.map(([x,y])=>ar([[390+(x-390)*.24,310+(y-310)*.24],[390+(x-390)*.68,310+(y-310)*.6]],TE,8,{fl:1})+g(x-40,y+46,hosp(80,88,{lit:0}))+C(x,y+76,'Level 1',{f:28,w:700})).join(''))
+P('site',boom(390,300,.9))+P('two',boom(390,404,.55)+C(390,476,'a second bomb',{f:29,w:700,c:RD}))
+P('rare',bx(784,190,206,220,W,OR,14,4)+C(887,240,'Hard to copy:',{f:28,w:700,c:'#a64906'})+C(887,284,'few cities',{f:28})+C(887,318,'have five',{f:28})+C(887,352,'so near',{f:28}))},
{site:['Boston Marathon bombing, 2013',390,300],five:['Five Level 1 centers, equal distance',390,130],two:['Responders may be the target',390,404],rare:['An unusual city',887,280]});
v('sf','San Francisco','When most patients speak another language',560,()=>sky(560)+gnd(440,560)
+P('plane',g(210,330,p('M-190 10Q-196 -30 -150 -34H120Q180 -30 196 0Q170 20 120 22H-150Q-186 22 -190 10Z',W,'#7f929a',4)+p('M-168 -34L-196 -96H-160L-124 -34Z','#c0504a','#7f929a',4)+p('M-20 10L-70 76H-34L50 10Z','#d5dfe3','#7f929a',4)+seq(9,i=>bx(-110+i*26,-22,12,14,'#8fbfdc',0,4)),{r:8})+cloud(60,250,1.2,'url(#smo)')+C(210,110,'187 patients',{f:44,w:700,c:RD})+C(210,156,'sent to hospitals',{f:30}))
+P('lang',g(560,470,nur({f:'worry'}),{s:1.2})+g(740,470,man({f:'pain',c:'#8a6fb0',ha:'long',h:1,k:3}),{s:1.2})+bub(440,90,180,80,540,220,C(530,142,'pain?',{f:34,w:700}))+bub(690,60,160,90,740,210,C(770,118,'? ? ?',{f:40,w:700,c:VI})))
+P('hub',g(900,470,man({c:'#d9600f',k:3,h:1,po:'hold'}),{s:1.1})+C(890,520,'translator',{f:30,w:700})+C(640,520,'most spoke no English',{f:30,w:700})),
{plane:['Asiana crash, July 2013',210,330],lang:['Care without a shared language',650,130],hub:['Now part of that city’s plan',900,330]});
v('zero','Learning system','Every event should make the next one safer',600,()=>{const q=[['cap','care',500,90,()=>g(0,2,gur({}),{s:.5})],['mea','review',820,300,()=>g(0,0,clip(),{s:.9})],['chg','change',500,510,()=>ln('M-18 18L18 -18',GR,12)+ci(20,-20,14,'none',GR,9)],['shr','share',180,300,()=>g(0,2,pc(),{s:.7})]];
 return ar([[590,100],[740,130],[800,220]],TE,10,{q:1})+ar([[806,382],[740,480],[590,506]],TE,10,{q:1})+ar([[410,506],[260,480],[196,382]],TE,10,{q:1})+ar([[196,218],[260,130],[410,100]],TE,10,{q:1})
 +P('cyc',q.map(([k,t,x,y,s])=>ci(x,y,72,W,TE,5)+g(x,y-14,s())+C(x,y+48,t,{f:30,w:700})).join(''))
 +P('pat',ci(500,298,100,'#fff1e2',OR,6)+g(500,366,ten(5),{s:.72})+C(500,432,'patient at the center',{f:27,w:700,c:'#a64906'}))
 +P('goal',bx(262,180,1,1,'none')+T(20,60,'the aim:',{f:30})+T(20,106,'zero preventable',{f:36,w:700,c:GN2})+T(20,148,'deaths',{f:36,w:700,c:GN2}))},
{pat:['The patient stays at the center',500,300],cyc:['Care, review, change, share',820,300],goal:['Zero preventable deaths',150,100]});
// ---------- lessons ----------
topics.one={views:["arc"],text:[
 ['b',BI('{arc:sort}ภัยพิบัติทำให้มีผู้บาดเจ็บจำนวนมากมาพร้อมกัน และภัยพิบัติส่วนใหญ่มี major trauma รวมอยู่ด้วย','{arc:sort}A disaster puts many injured people in front of you at once, and most disasters include major trauma.')],
 ['n',BI('{arc:plan}งานของคุณเริ่มก่อนวันนั้นนานมาก คือการวางแผนและการซ้อม','{arc:plan}Your work starts long before that day, with a plan and with practice.')],
 ['n',BI('{arc:sort}ในนาทีแรก ๆ คุณคัดแยกผู้ป่วย {arc:save}จากนั้นจึงรักษา โดยเลือกผ่าตัดช่วยชีวิตแบบสั้นก่อนผ่าตัดแบบสมบูรณ์ที่ใช้เวลานาน','{arc:sort}In the first minutes you sort. {arc:save}Then you treat, and you choose short lifesaving surgery over long complete surgery.')],
 ['n',BI('{arc:learn}หลังเหตุการณ์ ทั้งทีมทบทวนว่าอะไรได้ผลและอะไรไม่ได้ผล {arc:back}บทเรียนนั้นย้อนกลับไปแก้แผน ครั้งต่อไปจึงดีขึ้น','{arc:learn}Afterward the whole team looks at what worked and what did not. {arc:back}Those lessons go back into the plan, so the next response is better.')]]};src.one=1;
topics.kinds={views:["kinds"],text:[
 ['b',BI('{kinds:all}mass casualty incident หรือ event คือการที่คนจำนวนมากบาดเจ็บหรือป่วยจากเหตุการณ์เดียวหรือหลายเหตุการณ์ที่เกี่ยวกัน','{kinds:all}In a mass casualty incident or event, a large number of people are injured or fall ill in one event or in a series of related events.')],
 ['n',BI('{kinds:int}บางเหตุการณ์คนตั้งใจทำ เช่น การกราดยิงและการวางระเบิด','{kinds:int}Some are caused by people on purpose, such as mass shootings and bombings.')],
 ['n',BI('{kinds:acc}บางเหตุการณ์เกิดจากคนแต่ไม่ได้ตั้งใจ เช่น อุบัติเหตุในโรงงานและไฟไหม้อาคาร','{kinds:acc}Some are caused by people without intent, such as industrial accidents and building fires.')],
 ['n',BI('{kinds:nat}บางเหตุการณ์เป็นภัยธรรมชาติ เช่น พายุเฮอริเคนและแผ่นดินไหว','{kinds:nat}Some are natural, such as hurricanes and earthquakes.')],
 ['n',BI('{kinds:cov}ภัยพิบัติอาจกินเวลานานก็ได้ การระบาดของ COVID-19 ทำให้ทั้งจำนวนผู้ป่วยที่รับได้และสิ่งที่โรงพยาบาลทำให้ได้เกินกำลังอย่างรวดเร็ว','{kinds:cov}A disaster can also last a long time. The COVID-19 pandemic quickly overwhelmed both how many patients hospitals could take and what they could do for them.')],
 ['n',BI('{kinds:int}การสอนและการเตรียมตัวเพิ่มขึ้นตั้งแต่ 11 กันยายน 2001 และเพิ่มอีกหลังระเบิดที่ Boston Marathon ปี 2013','{kinds:int}Teaching and preparation have grown since September 11, 2001, and again after the Boston Marathon bombing in 2013.')]]};src.kinds=1;
topics.role={views:["role"],text:[
 ['b',BI('{role:exe}ภัยพิบัติส่วนใหญ่มี major trauma ที่ต้อง triage ประเมิน และผ่าตัดอย่างรวดเร็ว ศัลยแพทย์จึงสำคัญเกือบทุกขั้นตอน','{role:exe}Most disasters bring major trauma that needs fast triage, evaluation and surgery, so the surgeon matters in nearly every step.')],
 ['n',BI('{role:pre}งานเริ่มที่การเตรียมตัวและการฝึก {role:exe}ต่อเนื่องถึงตอนรับมือจริง {role:rec}และยังดำเนินต่อในช่วงฟื้นฟู','{role:pre}The work begins with preparation and training. {role:exe}It goes on through the response itself, {role:rec}and it continues into recovery.')],
 ['n',BI('{role:empty}หลายระบบยกงานวางแผนให้คนที่ไม่ใช่ศัลยแพทย์ หรือไม่ใช่บุคลากรคลินิกเลย','{role:empty}In many systems, planning is handed to people who are not surgeons, or not clinicians at all.')],
 ['n',BI('{role:empty}ผลคือได้แผนที่ไม่ตรงกับความจริง และการดูแลผู้ป่วยด้อยลงเมื่อเกิดเหตุจริง','{role:empty}The result can be a plan that does not fit reality, and weaker care when the real event comes.')]]};src.role=1;
topics.ten={views:["ten", "order"],text:[
 ['b',BI('{ten:min}ลองนึกถึงคนสิบคนที่มาถึงโรงพยาบาล ห้าคนหรือ 50% บาดเจ็บเพียงเล็กน้อย','{ten:min}Picture ten people reaching your hospital. Five of them, or 50%, have only minimal injuries.')],
 ['n',BI('{ten:mod}สามคนหรือ 30% บาดเจ็บปานกลาง','{ten:mod}Three of them, or 30%, have moderate injuries.')],
 ['b',BI('{ten:sev}สองคนหรือราว 20% บาดเจ็บรุนแรง การรักษาแรกของคุณควรเป็นของสองคนนี้','{ten:sev}Two of them, about 20%, are severely injured. Your first interventions belong to these two.')],
 ['n',BI('{order:first}กับดักอยู่ที่ลำดับการมาถึง คนเจ็บเล็กน้อยมักมาก่อน {order:car}เพราะเดินทางมาเองได้หรือเคลื่อนย้ายง่าย','{order:first}The trap is the order of arrival. People with small injuries usually come first, {order:car}because they can travel by themselves, or are easy to transport.')],
 ['n',BI('{order:later}คนที่บาดเจ็บรุนแรงมักมาทีหลัง {order:door}ถ้าคลื่นแรกเต็ม emergency department ไปแล้ว ก็ไม่เหลือที่ให้พวกเขา','{order:later}The severely injured tend to come later. {order:door}If the first wave fills your emergency department, there is no room left for them.')]]};src.ten='Figure 48.1+';
topics.goals={views:["goals"],text:[
 ['b',BI('{goals:live}เป้าหมายแรกคือช่วยชีวิตคนที่บาดเจ็บจากเหตุการณ์','{goals:live}The first goal is to save the lives of people injured in the event.')],
 ['b',BI('{goals:norm}เป้าหมายที่สองคือทำให้โรงพยาบาลกลับสู่ภาวะปกติเร็วที่สุด','{goals:norm}The second is to get the hospital back to normal operations as quickly as possible.')],
 ['b',BI('{goals:less}เป้าหมายที่สามคือเรียนรู้จากเหตุการณ์แล้วปรับแผนรับภัยพิบัติของโรงพยาบาล','{goals:less}The third is to learn from the incident and revise the hospital’s disaster plan.')],
 ['n',BI('{goals:norm}ข้อที่สองลืมง่าย แต่ผลต่อโรงพยาบาลและชุมชนอยู่นานกว่าชั่วโมงแรก ๆ มาก','{goals:norm}The second goal is easy to forget, but the effects on the hospital and the community last far longer than the first hours.')]]};src.goals=1;
topics.larrey={views:["larrey", "prio"],text:[
 ['b',BI('{larrey:lar}Triage มาจากการแพทย์ทหาร คำนี้ถือว่ามาจาก Dr. Larrey ศัลยแพทย์ของ Napoleon Bonaparte','{larrey:lar}Triage comes from military medicine. The word is credited to Dr. Larrey, the surgeon of Napoleon Bonaparte.')],
 ['n',BI('{larrey:few}สงครามทำให้มีผู้บาดเจ็บมากแต่ของมีน้อย {larrey:sort}การคัดแยกจึงเป็นวิธีช่วยคนให้ได้มากที่สุด','{larrey:few}War produced many wounded and few supplies. {larrey:sort}Sorting was the way to save the greatest number.')],
 ['n',BI('{larrey:worst}Larrey สอนว่าควรดูแลคนที่บาดเจ็บหนักที่สุดก่อน','{larrey:worst}Larrey taught that the most seriously injured should be cared for first.')],
 ['b',BI('{prio:both}การคัดแยกของเขาถามสองคำถามพร้อมกัน แผลรุนแรงแค่ไหน และคนนี้มีโอกาสรอดแค่ไหน','{prio:both}His sorting asked two questions together: how severe is the wound, and how likely is this person to survive?')],
 ['n',BI('{prio:top}แผลรุนแรงในคนที่ยังรอดได้มาก่อน {prio:mild}แผลเล็กรอได้ {prio:low}แผลที่แทบไม่มีโอกาสรอดไม่ควรใช้ของที่ช่วยคนอื่นได้','{prio:top}A severe wound in someone who can survive goes first. {prio:mild}A mild wound can wait. {prio:low}A wound with little chance of survival cannot take the supplies that would save others.')]]};src.larrey=1;
topics.mci={views:["scope", "twoh"],text:[
 ['b',BI('{scope:mci}Mass casualty incident หรือ MCI มักเกิดเฉพาะที่และทันที เช่น รถชนหรืออุบัติเหตุโรงงานในที่เดียว','{scope:mci}A mass casualty incident, or MCI, is usually local and immediate, such as a crash or an industrial accident in one place.')],
 ['b',BI('{scope:mce}Mass casualty event หรือ MCE กว้างกว่า รวมเหตุการณ์ที่ตั้งใจและไม่ตั้งใจ ตั้งแต่การก่อการร้ายถึงโรคระบาด ซึ่งกระทบสุขภาพและความปลอดภัยของสาธารณะมาก','{scope:mce}A mass casualty event, or MCE, is the broader term. It covers intentional and unintentional events, from terrorism to pandemics, with a large effect on public health and safety.')],
 ['n',BI('{scope:infra}MCE มักเกินกำลังของระบบ และอาจทำให้ถนน ไฟฟ้า หรือแม้แต่โรงพยาบาลเสียหาย','{scope:infra}An event often overwhelms the system, and may damage roads, power and even the hospitals themselves.')],
 ['b',BI('{twoh:rel}สิ่งที่แยกสองคำนี้คือความพอดีกันของการบาดเจ็บกับทรัพยากร ไม่ใช่จำนวนคนอย่างเดียว','{twoh:rel}What separates the two is the match between the injuries and the resources, not the number alone.')],
 ['n',BI('{twoh:big}Trauma center ใหญ่อาจรับผู้ป่วยหนัก 20 คนจากเหตุการณ์เดียวได้ {twoh:small}โรงพยาบาลเล็กในชนบทอาจรับไม่ไหวเมื่อเกิน 2 หรือ 3 คน','{twoh:big}A large trauma center may handle 20 severely injured patients from one incident. {twoh:small}A small rural hospital may be overwhelmed by more than 2 or 3.')],
 ['n',BI('{scope:mci}ใน MCI การดูแลแทบไม่เปลี่ยน {scope:mce}ใน MCE คุณอาจต้องเลือกผลดีของคนทั้งกลุ่มก่อนผลดีที่สุดของคนคนเดียว','{scope:mci}In an incident, usual care hardly changes. {scope:mce}In an event, you may have to put the good of the group before the best result for one person.')]]};src.mci=1;
topics.spec={views:["spec", "one"],text:[
 ['b',BI('{spec:std}Standard care คือภาวะปกติ คน ที่ และของมีเพียงพอ','{spec:std}Standard care is the usual state. Staff, space and supplies are enough.')],
 ['b',BI('{spec:cont}เมื่อภาระเกินความจุ โรงพยาบาลเข้าสู่ contingency care ทุกคนปรับวิธีทำงาน แต่คุณภาพไม่ลดลงอย่างมีนัยสำคัญ','{spec:cont}When the load goes past capacity, the hospital moves to contingency care. Everyone adapts, but quality is not significantly affected.')],
 ['b',BI('{spec:crisis}ถ้าแย่ลงมากจะกลายเป็น crisis care เป้าหมายเปลี่ยนจากการดูแลที่ดีที่สุดเป็นการดูแลที่ดีที่สุดเท่าที่ทำได้เมื่อของขาดหนัก','{spec:crisis}If things get much worse, it becomes crisis care. The goal changes from the optimal care to the best care possible with severe shortages.')],
 ['n',BI('{one:bed}ใน crisis care คุณอาจต้อง triage ผู้ป่วยซ้ำ {one:pa}ต้องชั่งว่าอาการรุนแรงแค่ไหน {one:pb}และมีโอกาสรอดแค่ไหน','{one:bed}In crisis care you may have to triage patients again. {one:pa}You weigh how severe the condition is, {one:pb}and how likely survival is.')],
 ['n',BI('{one:team}การเลือกนี้เป็นเรื่องจริยธรรมด้วย ไม่ใช่แค่เรื่องการแพทย์ เพราะของอาจไม่พอสำหรับทุกคน','{one:team}These choices are ethical as well as medical, because there may not be enough for everyone.')],
 ['n',BI('{spec:cont}การเปลี่ยนระยะให้ราบรื่นต้องมีการวางแผน การประสานงาน และการฝึกมาก่อน','{spec:cont}A smooth move between the phases needs planning, coordination and training beforehand.')]]};src.spec=1;
topics.suff={views:["suff"],text:[
 ['b',BI('{suff:suf}Sufficient care คือการดูแลขั้นต่ำที่ทำให้ผู้ป่วยคงที่และไม่แย่ลง','{suff:suf}Sufficient care is the minimum that stabilizes a patient and stops the condition from getting worse.')],
 ['b',BI('{suff:stdc}Standard care คือการดูแลที่คุณจะให้ผู้ป่วยคนเดียวกันในภาวะปกติ','{suff:stdc}Standard care is what you would give the same patient under normal circumstances.')],
 ['n',BI('{suff:mix}ใน MCE ทั้งสองแบบเกิดพร้อมกันได้ บางคนได้ sufficient care บางคนได้ standard care','{suff:mix}In a mass casualty event both can exist side by side. Some patients get sufficient care while others get standard care.')],
 ['n',BI('{suff:suf}นี่ไม่ใช่การทอดทิ้ง แต่เป็นวิธีที่ทีมให้การดูแลที่ดีที่สุดเท่าที่ทำได้กับคนจำนวนมากที่สุด','{suff:suf}This is not neglect. It is how a team gives the best possible care to the greatest number of people.')]]};src.suff=1;
topics.capa={views:["capa"],text:[
 ['b',BI('{capa:cty}Capacity คือรับผู้ป่วยได้กี่คน ให้นึกถึงเตียง คน เลือด และห้องผ่าตัดที่ว่าง','{capa:cty}Capacity is how many patients you can take. Think of beds, staff, blood and open operating rooms.')],
 ['b',BI('{capa:cly}Capability คือทำอะไรให้ผู้ป่วยได้ ให้นึกถึงทักษะและบริการ เช่น neurosurgery, vascular surgery และ interventional radiology','{capa:cly}Capability is what you can do for them. Think of skills and services, such as neurosurgery, vascular surgery and interventional radiology.')],
 ['n',BI('{capa:two}สองอย่างนี้แยกกัน โรงพยาบาลอาจมีเตียงว่างมากแต่ไม่มี neurosurgeon หรือมีทีมเก่งแต่ไม่มีเตียง','{capa:two}They are separate. A hospital can have many empty beds and no neurosurgeon, or an expert team and no bed.')],
 ['n',BI('{capa:two}ตอนผู้ป่วยล้น ต้องสมดุลทั้งสองอย่างเพื่อรักษามาตรฐานการดูแล','{capa:two}During a surge you have to balance both to keep care at a high standard.')]]};src.capa=1;
topics.curve={views:["curve", "push"],text:[
 ['b',BI('{curve:high}ช่วงแรกผู้ป่วยเพิ่มขึ้นแทบไม่มีผล จนถึงราว 5 คนวิกฤตต่อชั่วโมง ระดับการดูแลยังใกล้ปกติ','{curve:high}At first, more patients make little difference. Up to about 5 critical patients an hour, the level of care stays near normal.')],
 ['b',BI('{curve:surge}ช่วงที่ยังปลอดภัยนี้คือ surge capacity','{curve:surge}That safe range is the surge capacity.')],
 ['b',BI('{curve:drop2}พอเกินไป การดูแลไม่ได้ค่อย ๆ ลด แต่ตกฮวบระหว่างราว 6 ถึง 10 คนต่อชั่วโมง','{curve:drop2}Go past it and care does not fade slowly. It falls steeply, between about 6 and 10 patients an hour.')],
 ['n',BI('{curve:low}หลังจากนั้นเหลือเพียงราวหนึ่งในสิบของระดับปกติ','{curve:low}After that, only about a tenth of the usual level is left.')],
 ['b',BI('{push:mv}เป้าหมายของการเตรียมตัวคือดันกราฟนี้ไปทางขวา','{push:mv}The goal of preparation is to push this curve to the right.')],
 ['n',BI('{push:old}หน้าผาที่โรงพยาบาลซึ่งไม่ได้เตรียมตัวเจอเร็ว {push:new}จะมาถึงช้าลงมาก {push:gain}และผู้ป่วยรวมทั้งหมดที่ได้รับการดูแลดีมีมากขึ้น','{push:old}The cliff that an unprepared hospital meets early {push:new}then comes much later, {push:gain}and more patients in total get good care.')]]};src.curve='Figure 48.3+';
topics.triage={views:["sort", "tier"],text:[
 ['b',BI('{sort:off}Triage คือการคัดแยกผู้ป่วย {sort:good}เพื่อให้เกิดผลดีมากที่สุดกับคนจำนวนมากที่สุด','{sort:off}Triage is the sorting of patients {sort:good}to do the greatest good for the greatest number.')],
 ['n',BI('{sort:line}ในวันปกติ triage ส่งผู้ป่วยแต่ละคนไปโรงพยาบาลที่มีความสามารถเหมาะสม ไม่ว่าจะเป็น trauma, heart attack, stroke หรือ sepsis','{sort:line}On an ordinary day, it sends each sick or injured person to a hospital with the right skills. That may be for trauma, a heart attack, a stroke or sepsis.')],
 ['n',BI('{sort:lanes}ในภัยพิบัติ การกระทำเดียวกันนี้ต้องชั่งความต้องการกับทรัพยากรที่จำกัด ความสำเร็จวัดจากชีวิตที่ช่วยได้และทรัพยากรที่ใช้คุ้ม','{sort:lanes}In a disaster the same act balances need against limited resources. Success is measured in lives saved and in resources used well.')],
 ['b',BI('{tier:me}ศัลยแพทย์ควรมีส่วนร่วมทุกระดับ ตั้งแต่ตัวบุคคล {tier:loc}โรงพยาบาลในพื้นที่ {tier:reg}ระดับภูมิภาค {tier:nat}และระดับประเทศ','{tier:me}Surgeons should take part at every level: the individual, {tier:loc}the local hospital, {tier:reg}the region {tier:nat}and the nation.')]]};src.triage=1;
topics.twop={views:["twop", "grp"],text:[
 ['b',BI('{twop:field}Field triage ทำที่หรือใกล้ที่เกิดเหตุ EMS ตัดสินว่าผู้ป่วยแต่ละคนควรไปโรงพยาบาลไหน','{twop:field}Field triage happens at or near the scene. EMS providers decide which hospital each patient should go to.')],
 ['b',BI('{twop:hos}Hospital triage ทำเมื่อผู้ป่วยมาถึง {twop:go}เพื่อตัดสินว่าใครได้รักษาก่อน','{twop:hos}Hospital triage happens on arrival. {twop:go}It decides who is treated first.')],
 ['n',BI('{grp:k}Hospital triage แบ่งเป็นสามกลุ่มหลัก กลุ่มแรกไม่น่ารอดแม้ได้รักษา {grp:g}กลุ่มที่สองหายได้ด้วยการรักษาเพียงเล็กน้อย','{grp:k}Hospital triage makes three basic groups. The first is not expected to survive even with treatment. {grp:g}The second will recover with minimal treatment.')],
 ['b',BI('{grp:r}กลุ่มที่สามจะไม่รอดถ้าไม่ได้รักษา กลุ่มนี้สำคัญที่สุด เพราะการรักษาของคุณเปลี่ยนผลลัพธ์ได้','{grp:r}The third will not survive without treatment. This group has the highest priority, because here your work changes the outcome.')]]};src.twop=1;
topics.unov={views:["unov", "mat", "rates"],text:[
 ['b',BI('{unov:under}Undertriage คือผู้ป่วยบาดเจ็บหนักถูกส่งไปโรงพยาบาลที่ดูแลการบาดเจ็บนั้นไม่ได้','{unov:under}In undertriage, a seriously injured patient goes to a hospital that cannot manage the injury.')],
 ['b',BI('{unov:over}Overtriage คือผู้ป่วยเจ็บเล็กน้อยถูกส่งไป major trauma center หรือได้เตียง immediate care','{unov:over}In overtriage, a patient with a minor injury goes to a major trauma center, or takes an immediate care bed.')],
 ['n',BI('{unov:goal}Field triage ที่ดีรวมผู้ป่วยหนักไว้ที่ศูนย์ใหญ่ โดยไม่ทำให้ศูนย์ล้นด้วยคนเจ็บเล็กน้อย','{unov:goal}Good field triage brings the serious patients to major centers without flooding those centers with minor injuries.')],
 ['n',BI('{mat:a}ทุกการตัดสินใจตกในหนึ่งในสี่ช่อง ถูกสองช่อง คือคนเจ็บหนักไปศูนย์ระดับสูง {mat:d}และคนเจ็บไม่หนักไประดับต่ำกว่า','{mat:a}Every decision lands in one of four boxes. Two are correct: severe to a high-level center, {mat:d}and not severe to a lower-level one.')],
 ['n',BI('{mat:c}ช่อง c คือ undertriage {mat:b}ช่อง b คือ overtriage','{mat:c}Box c is undertriage. {mat:b}Box b is overtriage.')],
 ['b',BI('{rates:under}ให้อ่านลงตามคอลัมน์ อัตรา undertriage คือ c หารด้วย a บวก c {rates:sens}ซึ่งเท่ากับ 1 ลบ sensitivity','{rates:under}Read down the columns. The undertriage rate is c divided by a plus c, {rates:sens}which is 1 minus sensitivity.')],
 ['b',BI('{rates:over}อัตรา overtriage คือ b หารด้วย b บวก d {rates:spec}ซึ่งเท่ากับ 1 ลบ specificity','{rates:over}The overtriage rate is b divided by b plus d, {rates:spec}which is 1 minus specificity.')],
 ['n',BI('{rates:pred}ส่วน predictive value อ่านตามแถว เกณฑ์ระดับประเทศของอัตราเหล่านี้กำหนดโดย American College of Surgeons Committee on Trauma','{rates:pred}Predictive values are read across the rows instead. National benchmarks for these rates come from the American College of Surgeons Committee on Trauma.')]]};src.unov='Figure 48.7+';
topics.mort={views:["mort", "clog"],text:[
 ['b',BI('{mort:line}จากภัยพิบัติหลายครั้งในอดีต critical mortality เพิ่มขึ้นตาม overtriage','{mort:line}Across a series of past disasters, critical mortality rises as overtriage rises.')],
 ['n',BI('{mort:low}เมื่อ overtriage ราว 20% หรือน้อยกว่า critical mortality ต่ำกว่า 5% {mort:mid}ช่วงกลางผลไม่แน่นอน {mort:high}ที่ Beirut overtriage ราว 80% มาคู่กับ critical mortality ราว 37%','{mort:low}When overtriage was about 20% or less, critical mortality was under 5%. {mort:mid}In the middle, results were mixed. {mort:high}In Beirut, overtriage of about 80% went with a critical mortality of about 37%.')],
 ['b',BI('{clog:bog}กลไกคือการจราจรติดขัด คนเจ็บเล็กน้อยเต็มเตียง immediate care {clog:wait}ส่วนคนที่ช่วยชีวิตได้ต้องรออยู่ข้างนอก','{clog:bog}The mechanism is a traffic jam. Minor injuries fill the immediate care beds, {clog:wait}and the patients who could be saved wait outside.')],
 ['n',BI('{clog:fix}ถ้า triage ดี เตียงเหล่านั้นจะว่างให้พวกเขา','{clog:fix}With good triage, those beds stay open for them.')]]};src.mort='Figure 48.2+';
topics.flip={views:["flip"],text:[
 ['b',BI('{flip:day}ใน trauma ประจำวัน ต้องเลี่ยง undertriage ให้ได้ทุกวิถีทาง และยอมรับ overtriage ที่สูงเป็นราคาที่ต้องจ่าย','{flip:day}In everyday trauma, the aim is to avoid undertriage at all costs. High overtriage is accepted as the price.')],
 ['b',BI('{flip:dis}ในภัยพิบัติ การเลี่ยง overtriage สำคัญเท่ากับหรือมากกว่าการเลี่ยง undertriage','{flip:dis}In a disaster, avoiding overtriage matters as much as avoiding undertriage, or more.')],
 ['n',BI('{flip:dis}เหตุผลคือของมีจำกัด ทุกเตียงที่ใช้กับแผลเล็กคือเตียงที่แย่งมาจากคนที่กำลังจะตาย','{flip:dis}The reason is scarcity. Each bed used for a minor injury is a bed taken from someone who is dying.')]]};src.flip=1;
topics.offc={views:["offc", "backup"],text:[
 ['b',BI('{offc:adv}กำหนดว่าใครเป็น triage officer ไว้ในแผน อย่ารอเลือกในวันเกิดเหตุ','{offc:adv}Decide who the triage officer is in the plan, never on the day of the disaster.')],
 ['b',BI('{offc:exp}เลือกคนที่มีประสบการณ์และจัดระบบเก่งที่สุดคนหนึ่ง {offc:see}คนนี้ต้องเห็นการบาดเจ็บที่อันตรายถึงชีวิตได้เร็วและจัดกลุ่มได้ถูก','{offc:exp}Pick one of the most experienced and organized people. {offc:see}That person has to recognize life-threatening injuries quickly and choose the right category.')],
 ['n',BI('{offc:who}ในโรงพยาบาลมักเป็นศัลยแพทย์ที่มีประสบการณ์ แต่ emergency physician ก็ทำได้ดีมาก ในภาคสนามเป็น ED physician หรือ prehospital provider ที่มีประสบการณ์','{offc:who}In the hospital it is often an experienced surgeon, though emergency physicians can be excellent. In the field it is an ED physician or an experienced prehospital provider.')],
 ['b',BI('{backup:one}ฝึกไว้มากกว่าหนึ่งคน คนแรกอาจบาดเจ็บ ป่วย หรือติดงาน {backup:two}ต้องมีคนแทนได้ทันที','{backup:one}Train more than one. The first officer may be injured, ill or busy, {backup:two}and someone must step in at once.')],
 ['n',BI('{backup:pt}ถ้ามีจุด triage หลายจุดพร้อมกัน ก็ต้องมีหลายคน','{backup:pt}Several triage points at the same time also need several officers.')]]};src.offc=1;
topics.near={views:["near", "outs"],text:[
 ['b',BI('{near:pt}ความผิดพลาดที่พบบ่อยคือเตรียมแผน triage แบบเดียวไว้ที่เดียว ทั้งที่แต่ละเหตุการณ์ต่างกันมาก','{near:pt}A common planning error is to prepare a single triage plan at a single location. Events vary too much for that.')],
 ['n',BI('{near:one}ถ้าเหตุการณ์เล็ก ผู้ป่วยทุกคนเข้าข้างในได้เลย {near:pt}จุด triage จุดเดียวใกล้ทางเข้า emergency department ก็พอ {near:ins}แล้วเริ่มรักษาได้ทันที','{near:one}For a small incident, all patients can come straight inside. {near:pt}One triage point near the emergency department entrance is enough, {near:ins}and care starts at once.')],
 ['b',BI('{outs:ext}ถ้าเหตุการณ์ใหญ่ ให้ตั้งจุด primary triage นอกอาคาร {outs:hold}จัดกลุ่ม จัดลำดับ และให้รอที่นั่นจนกว่าจะมีที่ว่าง','{outs:ext}For a large event, set up a primary triage site outside the building. {outs:hold}Patients are categorized, prioritized and held there until there is room.')],
 ['n',BI('{outs:sec}เมื่อเข้ามาจึงทำ secondary triage {outs:loc}แล้วส่งแต่ละคนไปยังระดับการดูแลที่เหมาะสม','{outs:sec}Secondary triage follows as they enter, {outs:loc}and sends each one to the right level of care.')],
 ['b',BI('{outs:ext}จึงควรเขียนแผนที่ยืดหยุ่นอย่างน้อยสองแบบ สำหรับเหตุการณ์เล็กหนึ่งแบบและเหตุการณ์ใหญ่หนึ่งแบบ','{outs:ext}So write at least two flexible schemes, one for small incidents and one for large events.')]]};src.near=1;
topics.tent={views:["tent"],text:[
 ['b',BI('{tent:light}คนอาจต้องรอข้างนอกหลายชั่วโมงในทุกสภาพอากาศ จุดนี้ต้องสว่าง {tent:clim}และควบคุมอุณหภูมิได้','{tent:light}People may wait outside for hours, in any weather. The site must be well lit {tent:clim}and climate controlled.')],
 ['n',BI('{tent:sup}เตรียมของสำหรับความต้องการเร่งด่วนไว้ก่อน รวมถึงของห้ามเลือดและดูแล airway กับ breathing','{tent:sup}Stock it beforehand with supplies for immediate needs, including hemorrhage control and airway and breathing care.')],
 ['b',BI('{tent:door}ผู้ป่วยทุกคนต้องผ่าน triage และเข้าทางเดียวที่ควบคุมเข้มงวด','{tent:door}Every patient is triaged and enters by one tightly controlled entrance.')],
 ['n',BI('{tent:guard}เจ้าหน้าที่รักษาความปลอดภัยเฝ้าประตูอื่นทุกบาน','{tent:guard}Security staff protect every other door.')]]};src.tent=1;
topics.tri={views:["tri"],text:[
 ['b',BI('{tri:off}ทำเครื่องหมายสามเหลี่ยมใหญ่บนพื้น แล้วให้ triage officer อยู่ตรงกลาง','{tri:off}Mark a large triangle on the ground and put the triage officer in the middle.')],
 ['n',BI('{tri:imm}แต่ละด้านมีสีและกลุ่มของตัวเอง สีแดงคือ immediate {tri:del}สีเหลืองคือ delayed {tri:min}สีเขียวคือ minimal','{tri:imm}Each side has a color and a category: red for immediate, {tri:del}yellow for delayed, {tri:min}and green for minimal.')],
 ['n',BI('{tri:head}ให้แต่ละด้านยาวพอวางเปลได้หลายเตียง หันศีรษะผู้ป่วยเข้าหาศูนย์กลาง คนเดียวจึงเห็นและได้ยินทุกคน','{tri:head}Make each side long enough for several litters, with the patients’ heads toward the center. One officer can then see and hear everyone.')],
 ['n',BI('{tri:flow}ผู้ป่วยเคลื่อนไปทิศทางเดียว จากจุดส่งผู้ป่วยผ่านสามเหลี่ยมไปยังสถานพยาบาล','{tri:flow}Patients move in one direction, from the drop-off point through the triangle to the medical facility.')]]};src.tri='Figure 48.4';
topics.sweep={views:["sweep", "hypo"],text:[
 ['b',BI('{sweep:time}ใช้เวลาเพียง 10 ถึง 15 วินาทีต่อคน และทำเป็นสามรอบ','{sweep:time}Spend only 10 to 15 seconds on each casualty, and work in three sweeps.')],
 ['b',BI('{sweep:s1}รอบแรกหาสองอย่างที่ฆ่าเร็วที่สุด คือ arterial hemorrhage และ airway ที่อุดตัน เจอแล้วแก้ทันที','{sweep:s1}The first sweep looks for two things that kill fastest: arterial hemorrhage and a blocked airway. Treat them as you find them.')],
 ['n',BI('{sweep:s2}รอบที่สองดู breathing และ circulation แล้วเขียนการบาดเจ็บ vital signs การรักษา และเวลาลงใน casualty card','{sweep:s2}The second sweep covers breathing and circulation. Write injuries, vital signs, treatments and times on the casualty card.')],
 ['n',BI('{sweep:s3}รอบที่สามดู disability ด้วยการตรวจระบบประสาทอย่างเร็วและ GCS เปิดเสื้อผ้าหาแผลที่พลาด และป้องกัน hypothermia','{sweep:s3}The third sweep covers disability, with a quick neurologic exam and GCS. Expose the patient to find missed injuries, and protect against hypothermia.')],
 ['b',BI('{hypo:sixty}ถ้า shock ให้ IV fluid อย่างระวัง เป้าหมายคือ systolic ราว 60 mm Hg','{hypo:sixty}In shock, give IV fluid carefully. The aim is a systolic pressure of about 60 mm Hg.')],
 ['n',BI('{hypo:mind}ใช้ความรู้ตัวของผู้ป่วยเป็นตัวนำ {hypo:low}ความดันต่ำกว่านี้ทำให้อวัยวะเสียหาย {hypo:high}ความดันสูงกว่านี้ทำให้เลือดออกมากขึ้น','{hypo:mind}Use how clear the patient’s mind is as your guide. {hypo:low}Lower pressure damages organs. {hypo:high}Higher pressure makes the patient bleed more.')]]};src.sweep='Figure 48.4';
topics.salt={views:["salt1", "lsi"],text:[
 ['b',BI('{salt1:all}SALT ย่อมาจาก sort, assess, lifesaving interventions และ treatment หรือ transport เป็นตัวอย่างหนึ่งของ triage scheme','{salt1:all}SALT stands for sort, assess, lifesaving interventions, and treatment or transport. It is one example of a triage scheme.')],
 ['b',BI('{salt1:still}ขั้นที่ 1 คัดคนทั้งกลุ่ม ไปหาคนที่นิ่งหรือมีอันตรายต่อชีวิตชัดเจนก่อน','{salt1:still}Step 1 sorts the whole crowd. Go first to people who are still or have an obvious threat to life.')],
 ['n',BI('{salt1:wave}ลำดับที่สองคือคนที่โบกมือหรือขยับอย่างมีจุดหมายได้ {salt1:walk}ลำดับสุดท้ายคือคนที่เดินได้','{salt1:wave}Go second to those who can wave or move with purpose. {salt1:walk}Go last to those who can walk.')],
 ['b',BI('{lsi:bleed}ขั้นที่ 2 ดูทีละคน และเริ่มที่การลงมือทำ ห้าม major hemorrhage {lsi:air}เปิด airway และในเด็กให้พิจารณา 2 rescue breaths','{lsi:bleed}Step 2 looks at one person at a time, and it starts with your hands. Control major hemorrhage. {lsi:air}Open the airway, and in a child consider 2 rescue breaths.')],
 ['n',BI('{lsi:chest}ทำ chest decompression {lsi:auto}ให้ antidote ด้วย autoinjector แล้วจึงกำหนดกลุ่ม','{lsi:chest}Decompress the chest. {lsi:auto}Give autoinjector antidotes. Only then do you assign a category.')]]};src.salt='Figure 48.5';
topics.saltf={views:["saltf"],text:[
 ['b',BI('{saltf:dead}หลังทำ lifesaving interventions ให้ถามว่าผู้ป่วยหายใจไหม ถ้าไม่หายใจถือว่าเสียชีวิต','{saltf:dead}After the lifesaving moves, ask if the patient is breathing. If not, the patient is dead.')],
 ['b',BI('{saltf:all}ถ้าหายใจ ให้ดูสี่อย่าง ทำตามคำสั่งหรือขยับอย่างมีจุดหมาย มี peripheral pulse ไม่มี respiratory distress และห้าม major hemorrhage ได้แล้ว','{saltf:all}If yes, check four things: obeys commands or moves with purpose, has a peripheral pulse, is not in respiratory distress, and has major hemorrhage under control.')],
 ['n',BI('{saltf:min}ถ้าใช่ทั้งสี่ข้อและบาดเจ็บเล็กน้อยเท่านั้น คือ minimal {saltf:del}ถ้าไม่ใช่แผลเล็ก คือ delayed','{saltf:min}If all four are yes and the injuries are only minor, the label is minimal. {saltf:del}If the injuries are not minor, it is delayed.')],
 ['b',BI('{saltf:imm}ถ้ามีข้อใดตอบว่าไม่ ให้ถามว่าน่าจะรอดไหมด้วยทรัพยากรที่มีตอนนี้ ถ้ารอดคือ immediate {saltf:exp}ถ้าไม่คือ expectant','{saltf:imm}If any answer is no, ask whether the patient is likely to survive with the resources you have now. If yes, immediate. {saltf:exp}If no, expectant.')],
 ['n',BI('{saltf:exp}แผลเดียวกันจึงอาจเป็น immediate ในที่หนึ่งและ expectant ในอีกที่ ป้ายขึ้นกับทรัพยากรด้วย','{saltf:exp}So the same wound can be immediate in one place and expectant in another. The label depends on resources too.')]]};src.saltf='Figure 48.5';
topics.dime={views:["dime"],text:[
 ['b',BI('{dime:i}Immediate คือสีแดง ถ้าไม่ได้ดูแลตอนนี้จะเสียชีวิต มักเป็นเรื่อง airway, arterial bleeding, ventilation หรือ circulation','{dime:i}Immediate is red. Without attention now, the patient dies, usually from the airway, arterial bleeding, ventilation or circulation.')],
 ['b',BI('{dime:d}Delayed คือสีเหลือง การบาดเจ็บอาจอันตรายถึงชีวิต แต่รอได้หลายชั่วโมงถ้าประเมินซ้ำบ่อย ๆ เช่น กระดูกหัก เลือดออกที่ tourniquet คุมได้ บาดเจ็บศีรษะหรือใบหน้า และแผลไหม้','{dime:d}Delayed is yellow. The injury may threaten life, but treatment can wait several hours if you reassess often. Examples are fractures, bleeding held by a tourniquet, head or facial injuries, and burns.')],
 ['b',BI('{dime:m}Minimal คือสีเขียว ผู้ป่วยเดินได้ มีแผลฉีก แผลไหม้เล็กน้อย หรือบาดเจ็บกล้ามเนื้อและข้อ รอการรักษาขั้นสุดท้ายได้','{dime:m}Minimal is green. These patients walk, with lacerations, minor burns or sprains, and can wait for definitive care.')],
 ['b',BI('{dime:e}Expectant คือสีดำ มีโอกาสรอดน้อย เช่น แผลไหม้กว้างมากหรือบาดเจ็บศีรษะรุนแรง','{dime:e}Expectant is black. Survival is unlikely, as with extensive burns or severe head injury.')],
 ['n',BI('{dime:d}อักษรตัวแรกเรียงเป็น DIME ซึ่งเป็นชื่อเรียกมาตรฐานของ NATO ที่แนะนำ','{dime:d}The first letters spell DIME, the recommended NATO naming.')]]};src.dime='Figure 48.6';
topics.quiz={views:["quiz"],text:[
 ['b',BI('{quiz:all}ดูคนทั้งสี่แล้วเลือกสีของแต่ละคนก่อนไปต่อ','{quiz:all}Look at the four people and choose a color for each one before you go on.')],
 ['n',BI('{quiz:q1}ผู้ป่วย A เดินได้และมีแค่แผลเล็ก คำตอบคือ minimal','{quiz:q1}Patient A walks and has only a small cut. The answer is minimal.')],
 ['n',BI('{quiz:q2}ผู้ป่วย B ผ่านทั้งสี่ข้อ แต่ขาหักไม่ใช่แผลเล็ก คำตอบคือ delayed','{quiz:q2}Patient B passes all four checks, but a broken leg is not a minor injury. The answer is delayed.')],
 ['n',BI('{quiz:q3}ผู้ป่วย C มี respiratory distress และยังช่วยได้ คำตอบคือ immediate','{quiz:q3}Patient C is in respiratory distress and can still be saved. The answer is immediate.')],
 ['n',BI('{quiz:q4}ผู้ป่วย D หายใจแต่ไม่ตอบสนอง และช่วยไม่ได้ด้วยของที่มี คำตอบคือ expectant','{quiz:q4}Patient D breathes but does not respond, and cannot be saved with what is available. The answer is expectant.')]]};src.quiz=1;
topics.card={views:["card", "cardp"],text:[
 ['b',BI('{card:strip}Triage card ทำให้เห็นกลุ่มของผู้ป่วยในพริบตา','{card:strip}A triage card shows the patient’s category at a glance.')],
 ['n',BI('{card:id}ด้านหน้ามีหมายเลขประจำตัว เวลา และรายละเอียดของคนไข้ {card:body}ด้านหลังมีรูปร่างกายไว้ทำเครื่องหมายแผล {card:vit}และตารางลง vital signs ซ้ำ','{card:id}The front carries an identity number, the time and the details of the person. {card:body}The back has a body outline for marking injuries, {card:vit}and a table for repeated vital signs.')],
 ['n',BI('{card:strip}แถบสีด้านล่างเรียงจากดำ แดง เหลือง ถึงเขียว','{card:strip}The colored strips at the bottom run from black to red, yellow and green.')],
 ['b',BI('{cardp:lost}การ์ดใช้ง่ายแต่พลาดในแบบเดิม ๆ คือหาย {cardp:left}ไม่ไปกับผู้ป่วย {cardp:blood}เลือดเปื้อน {cardp:read}หรืออ่านลายมือไม่ออก','{cardp:lost}Cards are simple, but they fail in familiar ways. They get lost, {cardp:left}they do not stay with the patient, {cardp:blood}blood covers them, {cardp:read}or nobody can read the writing.')],
 ['n',BI('{cardp:read}ให้ใช้การ์ดมาตรฐานแบบเดียวทั้งระบบ และซ้อมใช้','{cardp:read}Use one standard card within a system, and rehearse with it.')]]};src.card='Figure 48.8+';
topics.tune={views:["tune"],text:[
 ['b',BI('{tune:loc}Field triage protocol ได้ผลดีที่สุดเมื่อเข้ากับความต้องการของพื้นที่','{tune:loc}A field triage protocol works best when it fits local needs.')],
 ['n',BI('{tune:test}ทดสอบ sensitivity และ specificity ในแต่ละระบบ','{tune:test}Test it in each system for sensitivity and specificity.')],
 ['n',BI('{tune:mon}แพทย์และศัลยแพทย์ที่มีประสบการณ์ควรติดตามผล {tune:adj}และปรับเมื่อจำเป็น','{tune:mon}Experienced physicians and surgeons should monitor it, {tune:adj}and adjust it when necessary.')],
 ['n',BI('{tune:adj}ใส่ระบบ performance improvement ไว้ใน protocol ตั้งแต่ต้น และฝึกคนให้ใช้เป็น','{tune:adj}Build performance improvement into the protocol from the start, and train people to use it.')]]};src.tune=1;
topics.bend={views:["bend"],text:[
 ['b',BI('{bend:plan}แผนที่ดีที่สุด {bend:block}ก็อาจเจอสิ่งที่ไม่มีใครคาดไว้','{bend:plan}Even the best plan {bend:block}may meet something nobody predicted.')],
 ['b',BI('{bend:lead}ตอนนั้นผู้นำสำคัญมาก ถ้าผู้นำปรับตัวไม่ได้ ระบบก็ปรับตัวไม่ได้','{bend:lead}Leadership is crucial then. If the leaders cannot adapt, the system cannot adapt.')],
 ['n',BI('{bend:same}ภัยพิบัติไม่เคยเหมือนกันสองครั้ง แต่หลักการ triage และการดูแลผู้ป่วยยังเหมือนเดิม','{bend:same}No two disasters are the same, but the principles of triage and patient management stay the same.')]]};src.bend=1;
topics.threat={views:["threat"],text:[
 ['b',BI('{threat:ev}Triage officer ใช้ทรัพยากรให้ดีไม่ได้ถ้าไม่รู้สถานการณ์ เกิดอะไรขึ้น {threat:num}จะมีผู้บาดเจ็บราวกี่คน {threat:sec}และอาจเกิดเหตุซ้ำไหม','{threat:ev}The triage officer cannot use resources well without knowing the situation: what happened, {threat:num}how many casualties to expect, {threat:sec}and whether a second event is possible.')],
 ['n',BI('{threat:eff}รู้ว่า field triage ได้ผลแค่ไหนก็ช่วยได้ ถ้าไม่ดี ให้เตรียมรับคนเจ็บเล็กน้อยที่ประตูมากขึ้น','{threat:eff}It also helps to know how well field triage is working. If it is poor, expect more minor injuries at your door.')],
 ['n',BI('{threat:com}ข้อมูลมาจาก incident commander และ prehospital provider ระบบสื่อสารจึงต้องมีสำรอง','{threat:com}The news comes from the incident commander and prehospital providers, so communication needs a backup.')],
 ['b',BI('{threat:num}ต้องเก็บความสามารถบางส่วนไว้ให้ผู้ป่วยที่ยังมาไม่ถึงเสมอ','{threat:num}Always keep some capability for the patients still to come.')]]};src.threat=1;
topics.hics={views:["hics", "ops"],text:[
 ['b',BI('{hics:com}ในโรงพยาบาล โครงสร้างบัญชาการคือ Hospital Incident Command System หรือ HICS มี incident commander คนเดียวเป็นผู้นำ','{hics:com}In a hospital, the command structure is the Hospital Incident Command System, or HICS. One incident commander leads it.')],
 ['n',BI('{hics:adv}มีสี่คนคอยช่วยผู้บัญชาการ คือ public information, safety, legal และ liaison officer','{hics:adv}Four people advise the commander: public information, safety, legal and liaison officers.')],
 ['b',BI('{hics:op}ถัดลงมามีสี่ส่วน คือ operations {hics:lo}logistics {hics:pl}planning {hics:fi}และ finance','{hics:op}Below are four sections: operations, {hics:lo}logistics, {hics:pl}planning {hics:fi}and finance.')],
 ['n',BI('{ops:tri}Medical operations chief นำงานด้านคลินิก triage officer อยู่ส่วนนี้ {ops:sur}ร่วมกับ surgical officer และ ICU officer','{ops:tri}The medical operations chief leads the clinical side. The triage officer works here, {ops:sur}with the surgical and ICU officers.')],
 ['n',BI('{ops:units}หน่วย immediate, delayed และ minimal มีหัวหน้าของตัวเอง {ops:out}เช่นเดียวกับหน่วย discharge และ morgue','{ops:units}The immediate, delayed and minimal units each have a chief, {ops:out}and so do the discharge and morgue units.')],
 ['n',BI('{hics:com}โครงสร้างเดียวกันนี้ใช้ได้กับภัยทุกชนิด','{hics:com}The same structure is used for all types of hazard.')]]};src.hics='Figure 48.9';
topics.delay={views:["delay"],text:[
 ['b',BI('{delay:hic}HICS ใช้เวลาหลังจากรู้ว่าเกิดเหตุแล้วกว่าจะเริ่มทำงานได้','{delay:hic}HICS takes time to become operational after the event is recognized.')],
 ['b',BI('{delay:pts}ในเหตุการณ์ส่วนใหญ่ การเคลื่อนย้ายและการรักษาเร่งด่วนช่วงแรกเสร็จไปก่อนแล้ว','{delay:pts}In most incidents, all of the first transport and urgent care is finished before then.')],
 ['n',BI('{delay:gap}จึงอย่าหวังพึ่ง HICS ในช่วงแรก triage และการดูแลเบื้องต้นต้องเดินได้เอง','{delay:gap}So do not count on it for the early response. Triage and first care must run without it.')],
 ['n',BI('{delay:long}ในเหตุการณ์ที่ยืดเยื้อ มักเป็นภัยธรรมชาติ HICS สำคัญขึ้นมาก ดูแลการเติมของ การกู้ภัย การซ่อม และการติดต่อหน่วยงาน','{delay:long}In a long event, typically a natural disaster, HICS becomes much more important. It handles resupply, rescue, repairs and contact with agencies.')],
 ['n',BI('{delay:hic}ถึงอย่างนั้นก็ให้เปิดใช้ทันทีที่รู้ว่าเกิดเหตุ','{delay:hic}Start it immediately all the same, as soon as the event is identified.')]]};src.delay=1;
topics.drill={views:["drill", "scheme"],text:[
 ['b',BI('{drill:part}การซ้อมหลายครั้งมีแค่ทีม prehospital กับ emergency department แล้วก็จบ','{drill:part}Many drills involve prehospital teams and the emergency department, and then stop.')],
 ['b',BI('{drill:false}ผู้ป่วยออกจาก emergency department เร็ว ทุกคนจึงรู้สึกว่าสำเร็จ แต่ความสำเร็จนั้นอาจไม่จริง','{drill:false}Patients leave the emergency department quickly, so everyone feels successful. But that success may be false.')],
 ['n',BI('{drill:full}เมื่อรวมห้องผ่าตัดและ ICU เข้าไป จึงเห็นว่าการผ่าตัดหลายรายใช้เวลาจริงแค่ไหน','{drill:full}Bring in the operating rooms and the ICU, and you see how long several operations really take.')],
 ['n',BI('{scheme:many}Triage scheme มีหลายแบบ {scheme:one}ให้เลือกแบบเดียว ทำให้ง่าย {scheme:rep}และซ้อมสม่ำเสมอ','{scheme:many}There are many triage schemes. {scheme:one}Choose one, keep it simple, {scheme:rep}and train with it regularly.')],
 ['n',BI('{scheme:rep}Triage ขนาดนี้อยู่นอกงานประจำของบุคลากรส่วนใหญ่ จึงต้องสอนซ้ำบ่อย ๆ','{scheme:rep}Triage on this scale is outside most clinicians’ daily practice, so it has to be taught again and again.')]]};src.drill=1;
topics.region={views:["region"],text:[
 ['b',BI('{region:coord}โรงพยาบาลเตรียมพร้อมคนเดียวไม่ได้ ความพร้อมของภูมิภาครวมโรงพยาบาล EMS และ first responder ทุกฝ่าย','{region:coord}A hospital does not get ready alone. Regional readiness joins hospitals, EMS and all first responders.')],
 ['n',BI('{region:many}บางชุมชนมี Level 1 trauma center หลายแห่ง {region:none}บางแห่งไม่มีเลย แผนจึงต้องต่างกัน','{region:many}Some communities have several Level 1 trauma centers. {region:none}Others have none, so their plans must differ.')],
 ['n',BI('{region:coord}ศัลยแพทย์ที่ร่วมสภาที่ปรึกษาระดับภูมิภาคเป็นประจำช่วยให้การทำงานเป็นระบบ','{region:coord}Surgeons who join regular regional advisory councils help keep the approach systematic.')],
 ['b',BI('{region:none}ชุมชนที่ไม่เคยซ้อมแผนมีแนวโน้มต้องจ่ายด้วยชีวิตคน','{region:none}A community that is caught without a rehearsed plan is likely to pay in lives.')]]};src.region=1;
topics.bord={views:["bord"],text:[
 ['b',BI('{bord:cab}ก่อนส่งผู้ป่วย ให้ดู capability ว่าโรงพยาบาลนี้มีบริการนั้นพร้อมตอนนี้ไหม','{bord:cab}Before sending a patient, check capability: does this hospital have the clinical service right now?')],
 ['b',BI('{bord:cap}แล้วดู capacity ว่ามีเตียง เลือด และห้องผ่าตัดไหม','{bord:cap}Then check capacity: are there beds, blood and an operating room?')],
 ['n',BI('{bord:live}ปัจจุบันมีเครื่องมือบนเว็บที่แสดงสถานะของทุกโรงพยาบาลในภูมิภาคและอัปเดตตลอด','{bord:live}Web-based tools can now show the status of every hospital in a region and keep it updated.')],
 ['n',BI('{bord:cap}ควรมีความสามารถสำรอง แต่อย่าให้สองทีมทำงานซ้ำกัน เพราะเสียแรงเปล่า','{bord:cap}Have backup capability, but do not have two teams doing the same thing. That is wasted effort.')],
 ['n',BI('{bord:cab}ในการซ้อมระดับภูมิภาค ให้ฝึกกับสถานะที่เปลี่ยนไปด้วย','{bord:cab}Practice with changing status in regional drills.')]]};src.bord=1;
topics.las={views:["las"],text:[
 ['b',BI('{las:site}เดือนตุลาคม 2017 เกิดเหตุกราดยิงที่งาน Route 91 ใน Las Vegas','{las:site}In October 2017 a gunman attacked the Route 91 festival in Las Vegas.')],
 ['b',BI('{las:l2}ผู้บาดเจ็บส่วนใหญ่ถูกพาไป Level 2 trauma center รอบที่เกิดเหตุ','{las:l2}Most of the victims were taken to Level 2 trauma centers around the site.')],
 ['n',BI('{las:l1}ศูนย์ระดับรองจึงอาจมีบทบาทมากกว่า Level 1 center ของภูมิภาค','{las:l1}So a lower-level center can play a bigger part than the regional Level 1 center.')],
 ['n',BI('{las:ln2}ทุกศูนย์ต้องมีศัลยแพทย์เป็นผู้นำ ติดต่อกันสม่ำเสมอ และมีวิธีกระจายผู้ป่วยไม่ให้ศูนย์ใดศูนย์หนึ่งล้น','{las:ln2}All centers need surgeon leaders, regular contact, and a way to spread patients so that no single center is overwhelmed.')]]};src.las=1;
topics.pipe={views:["pipe"],text:[
 ['b',BI('{pipe:dep}ในโรงพยาบาล ทุกแผนกพึ่งพากัน ทั้ง blood bank, transport, radiology, ห้องผ่าตัด และห้องพักฟื้น','{pipe:dep}Inside the hospital, every department depends on the others: blood bank, transport, radiology, operating rooms and recovery.')],
 ['n',BI('{pipe:flow}ถ้าทำงานเป็นหนึ่งเดียว ผู้ป่วยก็ไหลต่อ {pipe:neck}ถ้าจุดหนึ่งติด ผู้ป่วยจะกองอยู่ข้างหลังและการรักษาช้าลง','{pipe:flow}When they work as one, patients flow. {pipe:neck}When one of them jams, patients pile up behind it and care is delayed.')],
 ['b',BI('{pipe:reh}แผนบนกระดาษไม่บอกจุดอ่อน แต่การซ้อมและเหตุการณ์จำลองที่กดดันระบบจะบอก','{pipe:reh}A plan on paper will not show you the weak spot. Rehearsals and mock events that stress the system will.')],
 ['n',BI('{pipe:reh}แก้คอขวดในแผน และให้แต่ละแผนกมีช่องทางสื่อสารสำรอง','{pipe:reh}Fix the bottleneck in the plan, and give departments a backup way to talk to each other.')]]};src.pipe=1;
topics.dcs={views:["dcs", "cbrn"],text:[
 ['b',BI('{dcs:atls}ผู้ป่วยแต่ละคนยังได้รับการดูแลเบื้องต้นตามหลัก Advanced Trauma Life Support ส่วนนี้คุณคุ้นอยู่แล้ว','{dcs:atls}Each patient still gets initial care by Advanced Trauma Life Support principles. That part is familiar.')],
 ['b',BI('{dcs:dc}สิ่งที่เปลี่ยนคือความเร็ว damage control surgery มาก่อน {dcs:def}ส่วนการผ่าตัดแบบสมบูรณ์ที่ใช้เวลานานเอาไว้ทีหลัง','{dcs:dc}What changes is the pace. Damage control surgery comes first, {dcs:def}and long definitive operations are left for later.')],
 ['n',BI('{dcs:dc}ในเวลาที่ผ่าตัดสมบูรณ์ได้หนึ่งคน อาจทำส่วนที่ช่วยชีวิตให้ได้หลายคน','{dcs:dc}In the time of one complete operation, several people can have the part that saves their life.')],
 ['n',BI('{cbrn:bio}เหตุการณ์ biologic {cbrn:che}chemical {cbrn:nuc}และ nuclear พบน้อยกว่า แต่ต้องฝึกเพิ่ม ศัลยแพทย์ควรพิจารณาเข้าอบรม','{cbrn:bio}Biologic, {cbrn:che}chemical {cbrn:nuc}and nuclear events are less common, but they need extra training. Surgeons should consider taking it.')]]};src.dcs=1;
topics.byp={views:["byp"],text:[
 ['b',BI('{byp:ems}ตามแผน EMS จะคัดผู้ป่วยที่เกิดเหตุ {byp:by}ในความจริง ผู้บาดเจ็บจำนวนมากมากับรถส่วนตัวหรือรถตำรวจและข้าม field triage','{byp:ems}The plan says that EMS sorts patients at the scene. {byp:by}In real disasters, many victims come in private or police cars and skip field triage.')],
 ['n',BI('{byp:warn}พวกเขาอาจมาโดยแทบไม่มีการแจ้งล่วงหน้า และแทบไม่ได้รับการดูแลก่อนถึงโรงพยาบาล','{byp:warn}They can arrive with little or no warning, and with minimal prehospital care.')],
 ['b',BI('{byp:door}จึงต้อง triage หรือ triage ซ้ำทุกคนที่มาถึงโรงพยาบาล','{byp:door}So triage, or triage again, everyone who reaches the hospital.')],
 ['n',BI('{byp:by}กลุ่มแรกมักเป็นคนเจ็บที่ยังเดินได้ การคัดกลุ่มนี้ให้ดีจะเก็บทรัพยากรไว้ให้ผู้ป่วยวิกฤตที่ตามมา','{byp:by}The first ones in are often the walking wounded. Careful triage of this wave keeps resources for the critical patients who follow.')]]};src.byp=1;
topics.paper={views:["paper"],text:[
 ['b',BI('{paper:ev}เครื่องมือติดตามผู้ป่วยจะได้ผลก็ต่อเมื่อใช้กับทุกคนและทุกขั้นตอน','{paper:ev}A tracking tool works only if it is used on every victim and at every stage.')],
 ['n',BI('{paper:pap}กระดาษใช้ง่ายกว่าตอนเริ่ม แต่ต้องมีคนพิมพ์เข้าเวชระเบียนภายหลัง','{paper:pap}Paper is easier at the start, but someone has to type it into the health record later.')],
 ['n',BI('{paper:ele}ระบบอิเล็กทรอนิกส์น่าสนใจเพราะเชื่อมกับเวชระเบียน แต่ในเหตุการณ์ใหญ่หลายครั้งกลับใช้ได้ไม่ดีพอ','{paper:ele}Electronic systems look attractive because they join the hospital record. In several large events, they fell short.')],
 ['n',BI('{paper:ev}ใช้เครื่องมือเดียวกันตอนซ้อม จะได้ไม่มีใครเพิ่งเจอครั้งแรกในวันจริง','{paper:ev}Use the same tool in disaster drills, so that nobody meets it for the first time on the day.')]]};src.paper=1;
topics.dust={views:["dust"],text:[
 ['b',BI('{dust:first}การดูครั้งแรกมีไว้เพื่อการช่วยชีวิตเร่งด่วนเท่านั้น','{dust:first}The first look is only about immediate lifesaving interventions.')],
 ['n',BI('{dust:miss}ในความวุ่นวายนั้น ประวัติ การตรวจร่างกาย ภาพถ่ายรังสี และบันทึกมักไม่ครบ การบาดเจ็บจึงซ่อนอยู่ได้','{dust:miss}In that turmoil, history, physical examination, imaging and notes are often missing. An injury can hide.')],
 ['b',BI('{dust:again}เมื่อเหตุการณ์สงบลง ให้ตรวจผู้บาดเจ็บทุกคนซ้ำอย่างละเอียด และทำ imaging ซ้ำตามความเหมาะสม','{dust:again}Once things settle, thoroughly reexamine every victim, and repeat imaging as appropriate.')]]};src.dust=1;
topics.plus={views:["plus"],text:[
 ['b',BI('{plus:norm}Surge capacity คือความสามารถในการขยายตัวเร็วเมื่อความต้องการพุ่งขึ้นทันที','{plus:norm}Surge capacity is the ability to grow quickly when demand suddenly rises.')],
 ['b',BI('{plus:more}เป้าหมายที่สมเหตุสมผลในการวางแผนคือรับผู้ป่วยเพิ่ม 20% ถ้ามี 10 เตียงเต็มอยู่ ก็คือต้องมีที่ให้อีก 2 คน','{plus:more}A reasonable target for planning is 20% more patients. For every 10 full beds, that means room for 2 more.')],
 ['n',BI('{plus:four}มีแค่เตียงไม่พอ คน ของใช้ เครื่องมือ และพื้นที่ดูแลผู้ป่วยต้องเพิ่มด้วย','{plus:four}Beds alone are not enough. Staff, supplies, equipment and patient care areas must all increase.')]]};src.plus=1;
topics.orl={views:["orl", "orup"],text:[
 ['b',BI('{orl:need}หลังเหตุกราดยิงที่ Pulse Nightclub ใน Orlando ผู้ป่วยที่รับไว้ 82% ต้องผ่าตัด {orl:num}ทั้งหมดภายใน 24 ชั่วโมงแรก {orl:rest}มีเพียง 18% ที่ไม่ต้อง','{orl:need}After the Pulse Nightclub shooting in Orlando, 82% of admitted patients needed surgery, {orl:num}all within the first 24 hours. {orl:rest}Only 18% did not.')],
 ['b',BI('{orup:canc}ถ้าจะเปิดห้องให้เร็ว ให้ยกเลิกการผ่าตัด elective แล้วย้ายทีมศัลยกรรมและ anesthesia มาช่วย','{orup:canc}To open rooms fast, cancel elective operations and move those surgical and anesthesia teams over.')],
 ['n',BI('{orup:tier}Tiered staffing จับคู่บุคลากรเฉพาะทางของห้องผ่าตัดหรือ ICU กับบุคลากรจากส่วนอื่น ผู้เชี่ยวชาญหนึ่งคนจึงดูแลผู้ป่วยได้มากขึ้น','{orup:tier}Tiered staffing pairs specialized operating room or ICU staff with staff from other areas, so each expert covers more patients.')],
 ['n',BI('{orup:tri}ให้ศัลยแพทย์ที่มีประสบการณ์อยู่ในจุด triage เพื่อเลือกผู้ป่วยคนต่อไป ศัลยแพทย์คนอื่นจึงอยู่ในห้องผ่าตัดได้ตลอด','{orup:tri}Put an experienced surgeon in the triage area to choose the next patient. The other surgeons then stay in the operating room.')],
 ['n',BI('{orup:next}เปิดเครื่องมือระหว่างที่ผู้ป่วยคนต่อไปกำลังมาและกำลัง induction จะช่วยลดเวลาเปลี่ยนเคส','{orup:next}Open the instruments while the next patient is on the way and anesthesia is induced. That shortens the turnover.')]]};src.orl=1;
topics.spc={views:["spc"],text:[
 ['b',BI('{spc:tra}ใน 24 ชั่วโมงแรกหลังเหตุกราดยิง ศัลยแพทย์ที่จำเป็นคือ trauma surgeon {spc:ort}orthopedic และ hand surgeon {spc:vas}และ vascular surgeon','{spc:tra}In the first 24 hours after a mass shooting, the essential surgeons are trauma surgeons, {spc:ort}orthopedic and hand surgeons, {spc:vas}and vascular surgeons.')],
 ['n',BI('{spc:sup}มี emergency physician, intensivist, ทีม anesthesia และ interventional radiologist คอยสนับสนุน','{spc:sup}They are supported by emergency physicians, intensivists, anesthesia providers and interventional radiologists.')],
 ['b',BI('{spc:back}Damage control แปลว่าต้องกลับมาอีก ในวันต่อ ๆ มา ผู้ป่วยที่บาดเจ็บหลายระบบต้องเข้าห้องผ่าตัดบ่อย','{spc:back}Damage control means coming back. In the days after, patients with multisystem injuries make frequent trips to the operating room.')],
 ['n',BI('{spc:back}ให้กันห้องผ่าตัดไว้สำหรับการผ่าตัดเป็นขั้น ๆ เหล่านี้','{spc:back}Keep dedicated rooms open for these staged operations.')]]};src.spc=1;
topics.disch={views:["disch"],text:[
 ['b',BI('{disch:team}Discharge team ไม่ต้องใช้ศัลยแพทย์ แพทย์ประจำบ้าน พยาบาล และบุคลากรคลินิกอื่นทำได้','{disch:team}Discharge teams do not need a surgeon. Residents, nurses and other clinicians can do this work.')],
 ['n',BI('{disch:down}ทีมนี้ย้ายผู้ป่วยในที่พร้อมแล้วไปเตียงที่ระดับการดูแลต่ำกว่า','{disch:down}They move inpatients who are ready to beds with a lower level of care.')],
 ['n',BI('{disch:out}คนที่กลับบ้านได้ไปรอรถในพื้นที่ส่วนกลาง เตียงจึงว่างทันที','{disch:out}Those who can go home wait in a public area for their transport. The bed is free right away.')]]};src.disch=1;
topics.repur={views:["repur"],text:[
 ['b',BI('{repur:bay}โรงพยาบาลเปลี่ยนพื้นที่ธรรมดาเป็นที่ดูแลผู้ป่วยได้ ทั้งจุดจอดรถพยาบาล {repur:proc}ห้องหัตถการ {repur:pacu}PACU {repur:clas}หรือแม้แต่ห้องเรียน','{repur:bay}A hospital can turn ordinary spaces into care areas: ambulance bays, {repur:proc}procedural areas, {repur:pacu}the PACU {repur:clas}and even classrooms.')],
 ['b',BI('{repur:clas}เลือกพื้นที่เหล่านี้ไว้ก่อนและซ้อมในที่จริง อย่ารอเลือกตอนวุ่นวาย','{repur:clas}Choose these surge areas beforehand and practice in them, not in the heat of the moment.')],
 ['n',BI('{repur:cart}รถเข็นภัยพิบัติที่เตรียมไว้มีของที่แต่ละพื้นที่ต้องใช้','{repur:cart}Dedicated disaster carts carry what each area needs.')],
 ['n',BI('{repur:cart}สร้าง surge unit ไว้ในระบบคอมพิวเตอร์ด้วย จะได้เปิดใช้ได้เมื่อจำเป็น','{repur:cart}Build the surge units in the computer system as well, so they can be switched on when they are needed.')]]};src.repur=1;
topics.deleg={views:["deleg"],text:[
 ['b',BI('{deleg:push}การรับมือผู้ป่วยล้นที่ดีต้องให้คนทำงานนอกหน้าที่เดิม','{deleg:push}A good surge response asks people to work outside their usual role.')],
 ['n',BI('{deleg:run}บุคลากรอาจต้องวิ่งส่งเลือด {deleg:call}โทรหาครอบครัว {deleg:cln}หรือช่วยเตรียมห้อง','{deleg:run}Staff may carry blood, {deleg:call}call families {deleg:cln}or help to turn over a room.')],
 ['b',BI('{deleg:push}ความยืดหยุ่นและความเต็มใจเป็นส่วนสำคัญของการรับมือ และการแบ่งงานช่วยให้โรงพยาบาลกลับสู่ปกติเร็วขึ้น','{deleg:push}Flexibility and willingness are essential parts of the response, and delegation brings the hospital back to normal sooner.')]]};src.deleg=1;
topics.alias={views:["alias"],text:[
 ['b',BI('{alias:band}ผู้บาดเจ็บบางคนบอกไม่ได้ว่าตัวเองเป็นใคร ชื่อสมมติทำให้เริ่มรักษาได้โดยไม่ต้องรอลงทะเบียน','{alias:band}Some victims cannot tell you who they are. An alias lets trauma care begin without waiting for registration.')],
 ['n',BI('{alias:band}ลงทะเบียนชื่อสมมติไว้ในระบบคอมพิวเตอร์ให้พอตั้งแต่เนิ่น ๆ','{alias:band}Register enough aliases in the computer system well in advance.')],
 ['b',BI('{alias:wait}ใช้ชื่อสมมติตลอด 24 ชั่วโมงแรก {alias:true}จนความวุ่นวายสงบลง การเปลี่ยนชื่อระหว่าง resuscitation และให้เลือดจำนวนมากทำให้สับสน','{alias:wait}Keep the alias for the first 24 hours, {alias:true}until the chaos has settled. Changing names in the middle of resuscitation and mass transfusion causes confusion.')],
 ['n',BI('{alias:fake}อย่าเชื่อบัตรประจำตัวทุกใบ ในบางเหตุการณ์ ผู้บาดเจ็บที่ยังไม่บรรลุนิติภาวะพกบัตรปลอม','{alias:fake}Do not trust every ID card. In some events, underage victims carried false ones.')],
 ['n',BI('{alias:lang}ผู้บาดเจ็บอาจมาจากหลายประเทศ จึงอาจต้องใช้ล่ามและสถานทูต','{alias:lang}Victims may come from many countries, so translators and embassies may be needed.')]]};src.alias=1;
topics.five={views:["five"],text:[
 ['b',BI('{five:all}การสื่อสารที่ไม่ดีเป็นปัญหาที่พบบ่อยในรายงานหลังภัยพิบัติ ให้วางแผนสำหรับผู้ฟังห้ากลุ่ม','{five:all}Poor communication is a common finding in reports after disasters. Plan for five audiences.')],
 ['n',BI('{five:team}ทีมที่ดูแลผู้ป่วยโดยตรงต้องบอกกันว่าผู้ป่วยและทรัพยากรต้องการอะไร','{five:team}The direct care team needs to share patient and resource needs.')],
 ['n',BI('{five:gov}หน่วยงานรัฐและตำรวจทำงานด้วยง่ายขึ้นถ้ารู้จักกันก่อน ให้เชิญมาร่วมซ้อม','{five:gov}Government and law enforcement are easier to work with if you met before the event. Invite them to your drills.')],
 ['n',BI('{five:staff}บุคลากรโรงพยาบาลต้องถูกเรียกตัวและได้ข่าวล่าสุด {five:fam}ครอบครัวและเพื่อนอยากรู้ข่าวของคนที่รัก','{five:staff}Hospital staff need to be called and kept up to date. {five:fam}Families and friends want news of the people they love.')],
 ['n',BI('{five:com}ชุมชนต้องรู้ว่ามีอันตรายอะไร และไปรักษาเรื่องอื่นได้ที่ไหน','{five:com}The community needs to know about any danger, and where to go for other care.')]]};src.five=1;
topics.radio3={views:["radio3"],text:[
 ['b',BI('{radio3:ph}ทุกแผนต้องมีระบบหลัก {radio3:ra}และระบบสำรองเป็นอย่างน้อย เช่น โทรศัพท์มือถือและวิทยุ very high-frequency','{radio3:ph}Every plan needs at least a primary {radio3:ra}and a secondary system, such as cell phones and very high-frequency radios.')],
 ['n',BI('{radio3:ru}ถ้าไฟดับเป็นวงกว้าง อาจต้องใช้คนวิ่งส่งข่าวระหว่าง HICS กับส่วนอื่นของโรงพยาบาล','{radio3:ru}In a mass power outage, runners may have to carry messages between HICS and the rest of the hospital.')],
 ['n',BI('{radio3:pri}เครือข่ายโทรศัพท์บางรายให้สิทธิ์ก่อนแก่ผู้รับมือเหตุและบุคลากรสุขภาพ แต่ต้องลงทะเบียนก่อนเกิดเหตุ','{radio3:pri}Some phone carriers give priority to responders and healthcare providers. You must register before the event.')],
 ['b',BI('{radio3:test}ทดสอบอุปกรณ์ตอนซ้อมในทุกพื้นที่ของโรงพยาบาล','{radio3:test}Test the devices in drills, in every area of the hospital.')]]};src.radio3=1;
topics.notif={views:["notif"],text:[
 ['b',BI('{notif:call}โรงพยาบาลต้องมีระบบแจ้งบุคลากร {notif:ack}ระบบควรติดต่อซ้ำจนกว่าแต่ละคนจะตอบ และบันทึกเวลาที่ตอบ','{notif:call}The hospital needs a system that notifies its providers. {notif:ack}It should keep trying until each one responds, and record the time.')],
 ['n',BI('{notif:upd}ระหว่างเหตุการณ์ ส่งข่าวล่าสุดและข้อมูลความปลอดภัยที่สำคัญเป็นระยะทางอีเมลหรือเว็บไซต์ที่ปลอดภัย','{notif:upd}During the event, send routine updates and important security news by email or a secure website.')],
 ['b',BI('{notif:swi}ในเวลาเดียวกัน ครอบครัวโทรเข้ามาจนสายของโรงพยาบาลล้น','{notif:swi}At the same time, families flood the switchboard with calls.')],
 ['n',BI('{notif:hot}เตรียมข้อความให้พนักงานรับสายไว้ก่อน และพิจารณาเปิดเบอร์สายด่วนโดยเฉพาะ','{notif:hot}Prepare the operators’ message in advance, and consider a dedicated hotline number.')]]};src.notif=1;
topics.blood={views:["blood"],text:[
 ['b',BI('{blood:out}massive transfusion หลายรายพร้อมกันเป็นภาระหนักมากของ blood bank {blood:bank}แม้แต่ trauma center ที่งานเยอะก็ใช้เลือดสำรองหมดได้เร็ว','{blood:out}Many massive transfusions at once strain the blood bank enormously. {blood:bank}Even a busy trauma center can use up its reserves quickly.')],
 ['n',BI('{blood:bank}ต้องมีคนเพิ่มใน blood bank เพื่อเตรียมเลือด {blood:sup}และตกลงกับผู้จัดหาเลือดไว้ก่อนเกิดเหตุนาน ๆ','{blood:bank}You need extra blood bank staff to prepare the products, {blood:sup}and an agreement with your supplier made well before the event.')],
 ['n',BI('{blood:don}ประชาชนช่วยได้มาก หลังเหตุกราดยิงที่ Orlando มีคนบริจาคเลือดกว่า 26,000 ยูนิตใน 72 ชั่วโมง','{blood:don}The public can respond strongly. After the Orlando shooting, people gave over 26,000 units of blood in 72 hours.')],
 ['b',BI('{blood:bank}คนมักกังวลว่าเลือดจะขาด แต่ในเหตุการณ์ช่วงหลัง ปริมาณเลือดไม่ได้เป็นตัวจำกัด','{blood:bank}Shortage is a common worry, but in recent events the supply of blood has not been the limiting factor.')]]};src.blood=1;
topics.bbp={views:["bbp"],text:[
 ['b',BI('{bbp:mix}ผู้บาดเจ็บมักสัมผัสเลือดและสารคัดหลั่งของผู้บาดเจ็บคนอื่น','{bbp:mix}Victims are commonly exposed to the blood and body fluids of other victims.')],
 ['b',BI('{bbp:hb}เสนอการตรวจพื้นฐานสำหรับ hepatitis B, hepatitis C และ HIV ถ้าไม่เคยได้วัคซีน hepatitis B ให้เริ่มวัคซีน','{bbp:hb}Offer baseline tests for hepatitis B, hepatitis C and HIV. If the patient was never vaccinated against hepatitis B, start the vaccine.')],
 ['n',BI('{bbp:hc}ในกรณีนี้ยังไม่แนะนำ postexposure prophylaxis สำหรับ hepatitis C {bbp:hiv}หรือ HIV','{bbp:hc}Postexposure prophylaxis is not currently recommended for hepatitis C {bbp:hiv}or for HIV in this setting.')],
 ['n',BI('{bbp:news}ผู้บาดเจ็บบางคนไม่เคยมาโรงพยาบาล จึงควรให้คำแนะนำนี้ทางโทรทัศน์และหนังสือพิมพ์ท้องถิ่นด้วย','{bbp:news}Some victims never come to a hospital, so give this advice through local television and newspapers too.')]]};src.bbp=1;
topics.evid={views:["evid"],text:[
 ['b',BI('{evid:bag}MCE ส่วนใหญ่ถือเป็นที่เกิดเหตุอาชญากรรม เสื้อผ้าและของใช้คือหลักฐาน จึงต้องติดป้ายและเก็บไว้','{evid:bag}Most mass casualty events are treated as crime scenes. Clothing and belongings are evidence, so label and keep them.')],
 ['n',BI('{evid:chain}เก็บไว้ให้เจ้าหน้าที่บังคับใช้กฎหมายโดยมี chain of custody ที่ถูกต้อง','{evid:chain}Hold them for law enforcement with a proper chain of custody.')],
 ['b',BI('{evid:doc}บันทึกการบาดเจ็บทุกจุดให้ดี การสอบสวนต้องใช้บันทึกของคุณ','{evid:doc}Document every injury well. The investigation will depend on your notes.')],
 ['n',BI('{evid:talk}ตำรวจอาจขอสอบปากคำเร็ว แม้ก่อนผู้บาดเจ็บได้เจอครอบครัว ต้องชั่งกับการรักษา การ resuscitation และการแจ้งครอบครัว','{evid:talk}Police may ask to interview victims early, even before they see their family. Balance that with care, resuscitation and family notification.')]]};src.evid=1;
topics.lock={views:["lock"],text:[
 ['b',BI('{lock:tgt}ตัวโรงพยาบาลเองอาจเป็นเป้าหมายที่สอง','{lock:tgt}The hospital itself may be a secondary target.')],
 ['b',BI('{lock:shut}ให้ล็อกโรงพยาบาล {lock:door}เหลือทางเข้าออกที่มีคนเฝ้าไว้เพียงไม่กี่จุด จนกว่าจะระบุภัยที่เป็นไปได้ทั้งหมด','{lock:shut}Lock it down {lock:door}and keep only a few monitored entrances and exits, until all possible threats are identified.')],
 ['n',BI('{lock:self}วางแผนให้ฝ่ายรักษาความปลอดภัยดูแลตัวเองได้ เพราะตำรวจในพื้นที่อาจติดงานภัยพิบัติ','{lock:self}Plan for hospital security to manage alone. The local police may be busy with the disaster.')]]};src.lock=1;
topics.fin={views:["fin"],text:[
 ['b',BI('{fin:who}Finance chief ใน HICS ติดตามค่าใช้จ่ายทั้งหมดของการรับมือ','{fin:who}The finance chief of HICS keeps track of everything the response costs.')],
 ['n',BI('{fin:what}รวมถึงค่าดูแลผู้ป่วยโดยตรง ค่าแรงรวมค่าล่วงเวลา และค่าเตรียมความพร้อม','{fin:what}That includes direct patient care, staff pay with overtime, and the cost of preparation.')],
 ['b',BI('{fin:pay}รัฐอาจจ่ายคืนหรือไม่ก็ได้ ถ้าไม่มีเอกสารที่ถูกต้องก็เบิกไม่ได้','{fin:pay}The government may or may not pay some of it back. Without proper records, there is nothing to claim.')]]};src.fin=1;
topics.media={views:["media"],text:[
 ['b',BI('{media:press}นักข่าวจะมาถึงไม่นานหลังเกิดเหตุ อาจรบกวนการรักษาและกระทบความเป็นส่วนตัว','{media:press}News crews will arrive soon after the event. They can distract from care and put privacy at risk.')],
 ['b',BI('{media:voice}ให้ข้อมูลเป็นเสียงเดียวผ่าน public information officer ของ HICS และนัดแถลงข่าวเป็นระยะ','{media:voice}Give one unified message through the HICS public information officer, and schedule regular press conferences.')],
 ['n',BI('{media:surg}ศัลยแพทย์มักถูกขอให้อธิบายเหตุการณ์ จำนวนผู้บาดเจ็บ และการรักษา จึงควรมีการฝึกพูดกับสื่อให้ศัลยแพทย์ผู้นำอยู่ในแผน','{media:surg}Surgeons are often asked to explain the event, the number of victims and the medical response. Media training for surgeon leaders belongs in the disaster plan.')],
 ['n',BI('{media:post}สอนบุคลากรทุกคนว่าจะตอบนักข่าวอย่างไร และอะไรห้ามโพสต์ใน social media','{media:post}Teach all staff how to answer reporters, and what they must not post on social media.')]]};src.media=1;
topics.hipaa={views:["hipaa"],text:[
 ['b',BI('{hipaa:may}ในสหรัฐอเมริกา HIPAA คุ้มครองข้อมูลผู้ป่วย ในสถานการณ์ mass casualty กฎนี้ทำงานต่างไปเล็กน้อย','{hipaa:may}In the United States, HIPAA protects patient information. In a mass casualty situation, it works slightly differently.')],
 ['b',BI('{hipaa:why}ช่วงพายุเฮอริเคน Katrina ปี 2005 รัฐบาลระบุว่าผู้ให้บริการแชร์ข้อมูลได้เท่าที่จำเป็น เพื่อระบุตัว ตามหา และแจ้งครอบครัวหรือผู้ดูแล','{hipaa:why}During Hurricane Katrina in 2005, the government stated that providers can share information as needed to identify, locate and notify family or others responsible for the patient.')],
 ['n',BI('{hipaa:may}บอกได้ว่าผู้ป่วยอยู่ที่ไหน อาการโดยรวมเป็นอย่างไร หรือเสียชีวิตแล้ว','{hipaa:may}They may be told the location, the general condition, or that the patient has died.')],
 ['n',BI('{hipaa:lim}ข้อมูลที่แชร์ควรจำกัดอยู่แค่เพื่อจุดประสงค์นี้','{hipaa:lim}The information shared should stay limited to that purpose.')]]};src.hipaa=1;
topics.famv={views:["famv"],text:[
 ['b',BI('{famv:come}ครอบครัวและเพื่อนจะมาเต็มโรงพยาบาลอย่างรวดเร็วเพื่อตามหาคนที่รัก','{famv:come}Family and friends will fill the hospital quickly, looking for the people they love.')],
 ['n',BI('{famv:need}ระหว่างรอ ให้อาหาร น้ำ ที่พัก ที่ชาร์จโทรศัพท์ ล่าม และการรักษาตามความจำเป็น','{famv:need}While they wait, give them food, water, a place to rest, phone chargers, translators, and medical care as needed.')],
 ['b',BI('{famv:scene}วางแผนสำหรับครอบครัวของผู้ที่อาจเสียชีวิตในที่เกิดเหตุด้วย','{famv:scene}Plan also for the families of victims who may have died at the scene.')],
 ['n',BI('{famv:tell}การแจ้งข่าวการเสียชีวิตมักเป็นหน้าที่ของแพทย์และบุคลากรโรงพยาบาล','{famv:tell}Telling a family about a death often falls to hospital physicians and staff.')]]};src.famv=1;
topics.give={views:["give"],text:[
 ['b',BI('{give:food}ชุมชนอยากช่วย แต่ต้องตรวจอาหารที่ให้มาอย่างละเอียด อาหารปนเปื้อนอาจเป็นการโจมตีครั้งที่สองต่อบุคลากร','{give:food}Communities want to help, but check food gifts closely. Tainted food could be a second attack, this time on the staff.')],
 ['n',BI('{give:goods}ของบริจาคต้องใช้เวลาของบุคลากรในการรับและจัดการ','{give:goods}Donated goods take staff time to receive and sort.')],
 ['b',BI('{give:money}เงินที่ให้กับกองทุนช่วยผู้เสียหายที่ถูกต้องช่วยได้ และเป็นภาระกับโรงพยาบาลน้อยที่สุด','{give:money}Money given to a legitimate victims’ fund helps, with the least burden on the hospital.')],
 ['b',BI('{give:vol}บุคลากรอาสาต้องผ่านขั้นตอนตรวจคุณสมบัติตามปกติ เพราะภัยพิบัติดึงดูดคนที่อ้างว่าเป็นบุคลากรสุขภาพแต่ไม่ใช่','{give:vol}Volunteer clinicians must go through the routine credentialing process. Disasters attract people who claim to be healthcare providers and are not.')]]};src.give=1;
topics.vip={views:["vip"],text:[
 ['b',BI('{vip:now}นักการเมืองและคนดังมักอยากมาเยี่ยมทันทีหลังเกิดเหตุ ทำให้ต้องดึงเจ้าหน้าที่รักษาความปลอดภัยและบุคลากรไปจากผู้ป่วย','{vip:now}Politicians and celebrities often want to visit right after the event. Security and staff are then taken away from patients.')],
 ['b',BI('{vip:later}ให้นัดการเยี่ยมไว้ทีหลัง ซึ่งจะเป็นกำลังใจให้ผู้ป่วยและบุคลากรได้','{vip:later}Arrange such visits for a later time, when they can encourage patients and staff.')],
 ['n',BI('{vip:later}การเยี่ยมของนักการเมืองที่มาจากการเลือกตั้งอาจช่วยให้ได้การสนับสนุนจากรัฐด้วย','{vip:later}Visits by elected officials can also help to gain government support for the response.')]]};src.vip=1;
topics.cope={views:["cope", "res"],text:[
 ['b',BI('{cope:deb}ให้มีผู้ให้คำปรึกษาพร้อมทันที คนที่อยากทำ critical incident stress debriefing จะได้ทำก่อนกลับบ้าน','{cope:deb}Make counselors available immediately, so that staff who want critical incident stress debriefing can have it before they leave.')],
 ['n',BI('{cope:rest}ปรับตารางเวรให้คนที่ร่วมรับมือมีเวลาพักพอก่อนเวรต่อไป','{cope:rest}Change the schedule to give those who responded enough time to recover before the next shift.')],
 ['n',BI('{cope:ways}แต่ละคนรับมือต่างกัน บางคนอยากพูดทันที บางคนอยากอยู่กับคนในหน่วยเดียวกัน และบางคนต้องการความช่วยเหลือหลายสัปดาห์หรือหลายเดือนต่อมา','{cope:ways}People cope differently. Some want to talk at once, some prefer the company of their own unit, and some need help weeks or months later.')],
 ['b',BI('{res:pt}มีการศึกษา surgical resident ที่ร่วมรับมือเหตุกราดยิง Pulse ปี 2016 พบว่า 30% เข้าเกณฑ์ posttraumatic stress disorder {res:de}และ 30% เข้าเกณฑ์ major depression','{res:pt}Surgical residents who responded to the 2016 Pulse shooting were studied. Of these, 30% met criteria for posttraumatic stress disorder, {res:de}and 30% met criteria for major depression.')],
 ['n',BI('{res:tm}ประเมินที่ 3 และ 7 เดือน ซึ่งนานหลังจากข่าวเงียบไปแล้ว','{res:tm}They were assessed at 3 and 7 months, long after the news had moved on.')]]};src.cope=1;
topics.norm={views:["norm"],text:[
 ['b',BI('{norm:hold}ระหว่างเหตุการณ์ มักพักการผ่าตัดที่ไม่เร่งด่วนและการรับ trauma ตามปกติไว้ก่อน','{norm:hold}During the event, nonemergent surgery and the usual trauma arrivals are commonly put on hold.')],
 ['b',BI('{norm:cont}บางงานหยุดไม่ได้ trauma care, stroke alert, การดูแล heart attack และผู้ป่วยในที่อยู่ก่อนแล้วยังต้องการคุณ','{norm:cont}Some work cannot stop. Trauma care, stroke alerts, heart attack care and the patients already in the hospital still need you.')],
 ['n',BI('{norm:cont}แผนรับผู้ป่วยล้นจึงต้องครอบคลุมทั้งผู้บาดเจ็บและผู้ป่วยในเดิม','{norm:cont}So the surge plan must cover both the victims and the current inpatients.')],
 ['b',BI('{norm:back}แผนต้องบอกด้วยว่าจะกลับสู่การทำงานปกติให้เร็วที่สุดอย่างไร','{norm:back}The plan must also say how normal operations will be restored as quickly as possible.')]]};src.norm=1;
topics.rmocc={views:["rmocc"],text:[
 ['b',BI('{rmocc:hub}Regional medical operations coordination center หรือ RMOCC คือศูนย์กลางหนึ่งเดียวของพื้นที่','{rmocc:hub}A regional medical operations coordination center, or RMOCC, is one central hub for a geographic region.')],
 ['n',BI('{rmocc:who}เชื่อมโรงพยาบาล หน่วยงานสาธารณสุข EMS และองค์กรสุขภาพอื่นเข้าด้วยกัน','{rmocc:who}It links hospitals, public health agencies, EMS and other healthcare organizations.')],
 ['n',BI('{rmocc:job}แลกเปลี่ยนข้อมูลแบบ real time จัดสรรทรัพยากร และประสานคน ของใช้ กับการส่งผู้ป่วย','{rmocc:job}It shares information in real time, assigns resources, and coordinates staff, supplies and patient transport.')],
 ['b',BI('{rmocc:goal}เป้าหมายคือพาผู้ป่วยที่ใช่ไปที่ที่ใช่ในเวลาที่ใช่','{rmocc:goal}The goal is to get the right patient to the right place at the right time.')],
 ['n',BI('{rmocc:hub}ในสหรัฐอเมริกาส่วนใหญ่ ศูนย์แบบนี้ยังมีน้อย','{rmocc:hub}In most of the United States, such centers are still uncommon.')]]};src.rmocc=1;
topics.ntep={views:["ntep"],text:[
 ['b',BI('{ntep:now}ปัจจุบันสหรัฐอเมริกายังไม่มีแผนภัยพิบัติด้านการบาดเจ็บระดับประเทศ','{ntep:now}The United States does not currently have a national injury disaster plan.')],
 ['b',BI('{ntep:next}มีข้อเสนอให้มี national trauma and emergency preparedness system หรือ NTEPS เป็นระดับที่อยู่เหนือศูนย์ภูมิภาค','{ntep:next}A national trauma and emergency preparedness system, or NTEPS, is proposed as the level above the regional hubs.')],
 ['n',BI('{ntep:any}แนวคิดคือทุกคนเข้าถึง trauma care คุณภาพสูงได้ ไม่ว่าอยู่ที่ไหน','{ntep:any}The idea is that anyone can reach high-quality trauma care, no matter where they live.')],
 ['n',BI('{ntep:next}บทเรียนจากหลายรัฐในช่วง COVID-19 สนับสนุนแนวทางนี้','{ntep:next}Lessons from several states during the COVID-19 pandemic support this approach.')]]};src.ntep=1;
topics.aar={views:["aar", "aarup"],text:[
 ['b',BI('{aar:soon}ความสำเร็จครั้งหน้าขึ้นกับ after-action report หรือ AAR ที่มีโครงสร้าง ให้ทำเร็วตอนที่ความจำยังสด','{aar:soon}Success in the next event depends on a structured after-action report, or AAR. Do it soon, while memories are fresh.')],
 ['n',BI('{aar:good}ถามสองเรื่อง อะไรไปได้ดี {aar:bad}อะไรไม่ได้ผลหรือต้องปรับปรุง ให้มองหาผลลัพธ์ที่ไม่ดี อันตรายต่อผู้ป่วยหรือผู้ให้บริการ และ near miss','{aar:good}Ask two things. What went well? {aar:bad}What did not work, or needs to improve? Look for poor outcomes, harm to patients or providers, and near misses.')],
 ['b',BI('{aar:safe}ต้องไม่ตัดสินและไม่ลงโทษใคร และเชิญคนทุกระดับให้พูด','{aar:safe}Keep it nonjudgmental and nonpunitive, and invite people from all levels to speak.')],
 ['n',BI('{aarup:dept}แต่ละแผนกเขียนของตัวเอง {aarup:hosp}แล้วรายงานถูกส่งขึ้นไปที่ระดับโรงพยาบาล {aarup:sys}และทั้งระบบ','{aarup:dept}Each department writes one. {aarup:hosp}The reports then go up to the hospital {aarup:sys}and to the whole system.')],
 ['b',BI('{aarup:act}ขั้นที่สำคัญที่สุดคือขั้นสุดท้าย คือ action plan ที่จัดลำดับสิ่งที่ต้องเปลี่ยน','{aarup:act}The most important step is the last one: an action plan that ranks the changes to make.')]]};src.aar=1;
topics.zero={views:["zero"],text:[
 ['b',BI('{zero:cyc}Learning health system ทำวงจรนี้ซ้ำ คือดูแลผู้ป่วย ทบทวน ปรับปรุง และแบ่งปันบทเรียน','{zero:cyc}A learning health system repeats this cycle: give care, review it, make changes, share the lesson.')],
 ['n',BI('{zero:pat}ผู้ป่วยอยู่ตรงกลางของทุกรอบ','{zero:pat}The patient stays at the center of every turn.')],
 ['b',BI('{zero:goal}รายงานของ National Academies ตั้งเป้าไว้ในชื่อเรื่อง คือไม่มีการเสียชีวิตที่ป้องกันได้เลย และเรียกร้องให้ปฏิรูประบบ trauma ของประเทศ','{zero:goal}A National Academies report set the target in its title: zero preventable deaths. It called for an overhaul of the national trauma systems.')]]};src.zero=1;
topics.bos={views:["bos"],text:[
 ['b',BI('{bos:site}การรับมือระเบิดที่ Boston Marathon ปี 2013 มักถูกยกเป็นตัวอย่างความสำเร็จ การคัดแยกที่เกิดเหตุกระจายผู้บาดเจ็บวิกฤตจำนวนมากไปทั่วเมืองได้เร็ว','{bos:site}The response to the 2013 Boston Marathon bombing is often cited as a success. Scene triage spread many critically injured patients across the city quickly.')],
 ['n',BI('{bos:five}ภูมิศาสตร์ช่วยไว้ ที่เกิดเหตุอยู่ห่างจาก Level 1 trauma center ห้าแห่งเกือบเท่ากัน {bos:rare}แทบไม่มีที่อื่นในประเทศเป็นแบบนี้','{bos:five}The geography helped. The site was almost equally close to five Level 1 trauma centers. {bos:rare}Almost no other place in the country has that.')],
 ['b',BI('{bos:two}ระเบิดลูกที่สองให้อีกบทเรียน การโจมตีอาจเล็งไปที่ first responder ความปลอดภัยในที่เกิดเหตุจึงสำคัญ','{bos:two}The second bomb brought another lesson. An attack may be aimed at first responders, so scene safety matters.')]]};src.bos=1;
topics.sf={views:["sf"],text:[
 ['b',BI('{sf:plane}กรกฎาคม 2013 เครื่องบิน Asiana ตกที่ San Francisco มีผู้ป่วย 187 คนถูกส่งไปโรงพยาบาลในพื้นที่','{sf:plane}In July 2013 an Asiana airliner crashed in San Francisco, and 187 patients were sent to hospitals in the area.')],
 ['n',BI('{sf:lang}ส่วนใหญ่ไม่พูดภาษาอังกฤษ ทำให้โรงพยาบาลรับภาระที่ไม่เคยเจอ','{sf:lang}Most of them did not speak English, which put an unusual strain on the hospitals.')],
 ['b',BI('{sf:hub}การทบทวนหลังเหตุการณ์ทำให้ปัญหาที่ไม่มีใครคาดกลายเป็นสิ่งที่วางแผนได้ ให้ดูว่าใครเดินทางผ่านเมืองของคุณ แล้วเตรียมไว้','{sf:hub}Review after the event turned this unexpected problem into a planned one. Look at who travels through your own city, and prepare.')]]};src.sf=1;
topics.notes={text:[
 ['b',BI('บทเรียนนี้คงเนื้อหาตามเล่ม จุดต่อไปนี้อาจทำให้สับสนถ้าเปิดเทียบกัน','The book is kept as written in this lesson. These points may confuse you if you compare the two.')],
 ['n',BI('ในเล่มนิยาม mass casualty incident ไว้สองแบบ แบบหนึ่งบอกว่าเกินทรัพยากรในพื้นที่ อีกแบบบอกว่าทรัพยากรเพียงพอและระบบไม่ได้ตึงมาก','The book defines a mass casualty incident in two ways. One says it overwhelms local resources. The other says resources are adequate and the system is not significantly stressed.')],
 ['n',BI('มีประโยคหนึ่งเขียนว่า MCI เกิดเฉพาะที่ และ MCI กว้างกว่า คำที่สองควรเป็น MCE','One sentence says that incidents are local and that incidents have a broader scope. The second word should be events.')],
 ['n',BI('คำบรรยายใต้ภาพสี่ภาพสุดท้ายน่าจะสลับกัน ภาพกลุ่มสี ตารางสี่ช่อง triage card และผังบัญชาการมีคำบรรยายของภาพอื่น','The captions of the last four pictures seem to be mixed up. The color categories, the four-box table, the triage card and the command chart each carry the caption of another one.')],
 ['n',BI('เป้า systolic ราว 60 mm Hg เป็นตัวเลขตามเล่ม ต่ำกว่า trauma guideline หลายฉบับ ซึ่งมักใช้ 80 ถึง 90 mm Hg เมื่อไม่มีการบาดเจ็บที่สมอง การเทียบนี้ไม่ได้มาจากเล่ม','A systolic target of about 60 mm Hg is what the book prints. It is lower than many trauma guidelines, which often use 80 to 90 mm Hg when there is no brain injury. That comparison does not come from the book.')],
 ['n',BI('ในเล่มเรียกการลดลงของกราฟ surge ว่า logarithmic แต่เส้นที่วาดเป็นรูปตัว S คือราบ ชัน แล้วราบอีกครั้ง','The book calls the fall in the surge curve logarithmic, but the drawn curve is S-shaped: flat, then steep, then flat again.')]]};src.notes='Notes';
topics.recall={recall:[
[BI('คนที่มาถึงโรงพยาบาลก่อนมักเป็นใคร และทำไมเป็นกับดัก','Who usually reaches the hospital first, and why is that a trap?'),BI('คนเจ็บเล็กน้อย เพราะเดินทางมาเองได้ ถ้าปล่อยให้เต็ม ED จะไม่เหลือที่ให้ราว 20% ที่บาดเจ็บรุนแรงซึ่งมาทีหลัง','People with minor injuries, because they can travel by themselves. If they fill the ED, there is no room for the roughly 20% with severe injuries who come later.')],
[BI('Contingency care ต่างจาก crisis care ตรงไหน','How does contingency care differ from crisis care?'),BI('Contingency: ปรับวิธีทำงานแต่คุณภาพไม่ลดลงอย่างมีนัยสำคัญ Crisis: ของขาดหนัก ทำได้แค่ดีที่สุดเท่าที่ทำได้','Contingency: practice adapts, and quality is not significantly affected. Crisis: extreme shortage, so you give the best care that is possible.')],
[BI('Capacity กับ capability ต่างกันอย่างไร','What is the difference between capacity and capability?'),BI('Capacity คือรับได้กี่คน (เตียง คน เลือด ห้องผ่าตัด) Capability คือทำอะไรให้ได้ (ทักษะและบริการ)','Capacity is how many you can take (beds, staff, blood, operating rooms). Capability is what you can do (skills and services).')],
[BI('คำนวณ undertriage และ overtriage จากตารางสี่ช่องอย่างไร','How do you work out undertriage and overtriage from the four boxes?'),BI('Undertriage = c/(a + c) = 1 − sensitivity และ overtriage = b/(b + d) = 1 − specificity','Undertriage = c/(a + c) = 1 − sensitivity. Overtriage = b/(b + d) = 1 − specificity.')],
[BI('ทำไม overtriage ในภัยพิบัติทำให้คนตายเพิ่ม','Why does overtriage cause more deaths in a disaster?'),BI('คนเจ็บเล็กน้อยใช้เตียงและทีม immediate care คนที่ช่วยชีวิตได้จึงต้องรอ','Minor injuries take up the immediate care beds and teams, so patients who could be saved have to wait.')],
[BI('ใน SALT ใครถูกประเมินก่อน','In SALT, who is assessed first?'),BI('คนที่นิ่งหรือมีอันตรายต่อชีวิตชัดเจน ต่อด้วยคนที่โบกมือหรือขยับอย่างมีจุดหมาย แล้วจึงคนที่เดินได้','People who are still or have an obvious threat to life, then those who wave or move with purpose, then those who can walk.')],
[BI('SALT: หายใจอยู่ แต่มี respiratory distress ป้ายสีอะไร','SALT: breathing, but in respiratory distress. Which label?'),BI('Immediate ถ้าน่าจะรอดด้วยทรัพยากรที่มีตอนนี้ ถ้าไม่ คือ expectant','Immediate, if likely to survive with the resources available now. If not, expectant.')],
[BI('DIME แต่ละตัวคือสีอะไร','What are the colors of DIME?'),BI('Delayed เหลือง, Immediate แดง, Minimal เขียว, Expectant ดำ','Delayed yellow, Immediate red, Minimal green, Expectant black.')],
[BI('ทำไมจึงอย่ารอ HICS ในช่วงแรก','Why should the early response not wait for HICS?'),BI('HICS ใช้เวลากว่าจะเริ่มทำงาน ในเหตุการณ์ส่วนใหญ่การเคลื่อนย้ายและรักษาเร่งด่วนช่วงแรกเสร็จไปก่อนแล้ว','It takes time to become operational. In most incidents the first transport and urgent care are finished before then.')],
[BI('เพิ่ม operative capacity ได้อย่างไร บอกมาสี่วิธี','Name four ways to increase operative capacity.'),BI('ยกเลิกเคส elective, tiered staffing, ให้ศัลยแพทย์อยู่จุด triage เลือกคนต่อไป และเปิดเครื่องมือชุดถัดไปไว้ก่อน','Cancel elective cases, use tiered staffing, keep a surgeon in triage to choose the next patient, and open the next set of instruments early.')],
[BI('หลังสัมผัสเลือดผู้อื่นใน MCE ทำอะไร','What do you do after exposure to other victims’ blood?'),BI('เสนอตรวจ hepatitis B, hepatitis C และ HIV เริ่มวัคซีน hepatitis B ถ้าไม่เคยได้ ยังไม่แนะนำ prophylaxis สำหรับ hepatitis C และ HIV','Offer baseline tests for hepatitis B, hepatitis C and HIV. Start hepatitis B vaccine if never vaccinated. Prophylaxis for hepatitis C and HIV is not currently recommended.')],
[BI('ชื่อสมมติของผู้ป่วยควรใช้นานเท่าไร','How long should a patient’s alias stay in use?'),BI('24 ชั่วโมงแรก จนความวุ่นวายสงบ เพื่อไม่ให้สับสนระหว่าง resuscitation และให้เลือด','The first 24 hours, until the chaos has settled, to avoid confusion during resuscitation and transfusion.')],
[BI('After-action report ต้องจบด้วยอะไร','What must an after-action report end with?'),BI('Action plan ที่จัดลำดับสิ่งที่ต้องเปลี่ยน','An action plan that identifies and ranks the changes to make.')]]};
// arrow tips moved off the words, found by place.py
const TP={"ten:min":[337,448],"ten:mod":[694,394],"ten:sev":[946,457],"prio:both":[327,361],"tier:me":[77,427],"tier:loc":[256,425],"tier:reg":[696,297],"tier:nat":[803,151],"twoh:small":[899,420],"spec:std":[230,68],"spec:cont":[497,68],"spec:crisis":[827,68],"one:bed":[500,348],"one:team":[635,476],"suff:mix":[451,112],"capa:cly":[745,123],"capa:two":[526,328],"curve:surge":[244,489],"curve:low":[775,458],"push:mv":[623,282],"push:gain":[561,436],"sort:good":[284,560],"twop:go":[533,457],"unov:under":[669,206],"unov:goal":[783,517],"mort:line":[455,284],"mort:mid":[593,267],"mort:high":[790,245],"flip:day":[222,72],"flip:dis":[748,72],"offc:exp":[171,142],"offc:adv":[54,383],"offc:who":[922,347],"near:one":[393,412],"outs:ext":[114,243],"outs:hold":[176,476],"outs:loc":[787,266],"tent:light":[289,287],"tri:head":[356,511],"tri:flow":[872,384],"hypo:low":[148,299],"hypo:sixty":[330,303],"dime:d":[384,114],"dime:i":[680,105],"dime:m":[69,606],"dime:e":[563,606],"quiz:q1":[213,123],"card:id":[248,196],"cardp:lost":[150,132],"cardp:left":[608,132],"cardp:blood":[249,426],"tune:test":[840,183],"bend:same":[455,140],"threat:ev":[68,106],"threat:num":[68,294],"threat:eff":[699,330],"threat:com":[163,542],"hics:com":[504,109],"hics:adv":[273,187],"hics:op":[177,487],"hics:lo":[378,523],"hics:pl":[624,523],"hics:fi":[915,487],"ops:tri":[63,134],"ops:units":[585,305],"ops:sur":[54,382],"ops:out":[153,542],"delay:gap":[280,433],"delay:hic":[728,433],"delay:long":[721,278],"drill:part":[248,72],"drill:full":[748,72],"drill:false":[741,533],"scheme:one":[494,252],"region:many":[240,399],"region:none":[601,399],"bord:cap":[589,134],"bord:live":[915,136],"las:l2":[616,140],"las:l1":[846,136],"pipe:dep":[372,425],"dcs:atls":[824,560],"byp:ems":[471,393],"byp:warn":[694,304],"paper:ev":[501,525],"dust:miss":[483,311],"dust:again":[852,410],"plus:four":[375,408],"orl:num":[778,286],"spc:tra":[899,222],"spc:ort":[161,262],"spc:vas":[840,412],"spc:sup":[350,499],"spc:back":[913,519],"disch:team":[116,310],"alias:band":[209,135],"alias:true":[814,135],"alias:lang":[601,530],"five:team":[147,129],"five:staff":[848,129],"five:fam":[192,459],"five:com":[811,459],"radio3:pri":[24,476],"radio3:test":[520,476],"notif:ack":[402,236],"notif:upd":[246,534],"notif:hot":[592,404],"blood:don":[663,553],"bbp:hb":[322,73],"bbp:hc":[502,235],"bbp:hiv":[484,361],"bbp:news":[358,514],"evid:bag":[186,199],"lock:door":[498,381],"lock:shut":[266,420],"lock:self":[961,154],"fin:what":[467,213],"media:surg":[702,331],"hipaa:may":[33,154],"hipaa:why":[246,502],"famv:need":[653,187],"famv:scene":[557,491],"give:goods":[761,141],"give:money":[357,443],"give:vol":[869,443],"cope:rest":[736,190],"cope:ways":[132,402],"res:tm":[825,503],"norm:hold":[159,172],"norm:cont":[358,244],"rmocc:who":[152,105],"rmocc:hub":[501,223],"rmocc:job":[504,112],"rmocc:goal":[579,543],"ntep:now":[114,307],"ntep:any":[686,517],"aar:good":[69,174],"aar:bad":[621,84],"aar:soon":[496,77],"aarup:dept":[311,496],"aarup:hosp":[336,248],"aarup:sys":[574,103],"aarup:act":[909,380],"bos:five":[388,191],"bos:two":[430,360],"bos:rare":[958,283],"sf:lang":[623,126],"zero:cyc":[876,300],"zero:goal":[149,121]};
for(const k in TP)LB[k]=[LB[k][0],...TP[k]];
for(const[k,x,y]of[['saltf:dead',900,186],['saltf:min',150,726],['saltf:del',360,726],['saltf:imm',696,726],['saltf:exp',930,726]])LB[k]=[LB[k][0],x,y];
const XP=BI('ภาพเสริม','Extra picture');
for(const k in topics)if(src[k])topics[k].src=[src[k]===1?XP:src[k].replace('+',' · '+XP)];
Book.add("ch48",{topics,views:GV,labels:LB,names:GN,titles:GT,new2:own});
}
// Words made a little smaller so they stay inside their boxes: {picture:{number of the text:size factor}}, applied by Stage.refit
Book.data.ch48.fit=Object.assign(Book.data.ch48.fit||{},{"lsi":{"3":0.9,"4":0.9}});
// Arrow tips moved off the words, inside the picture and next to their part (measured on the finished pages, phone and desktop)
{const L=Book.data.ch48.labels,T={"arc:back":[258,511],"ten:sev":[935,407],"spec:cont":[502,92],"spec:crisis":[838,90],"capa:two":[548,339],"curve:surge":[255,511],"push:gain":[511,448],"sort:good":[42,505],"unov:goal":[808,517],"rates:pred":[577,244],"flip:day":[233,94],"flip:dis":[759,94],"offc:exp":[171,167],"near:one":[416,383],"saltf:min":[169,644],"saltf:del":[379,644],"saltf:imm":[732,651],"saltf:exp":[742,635],"dime:i":[730,117],"dime:m":[-6,570],"dime:e":[470,561],"tune:test":[845,207],"bend:same":[477,151],"hics:com":[515,131],"hics:adv":[279,211],"hics:op":[200,516],"hics:lo":[383,547],"hics:pl":[625,546],"hics:fi":[930,506],"ops:out":[142,564],"delay:hic":[728,458],"delay:gap":[280,458],"drill:part":[259,94],"drill:full":[759,94],"las:ln2":[583,93],"pipe:flow":[489,334],"pipe:neck":[532,230],"byp:warn":[709,324],"paper:ev":[507,549],"dust:miss":[493,303],"spc:tra":[910,244],"spc:ort":[172,284],"spc:vas":[851,434],"alias:band":[220,157],"alias:true":[825,157],"notif:upd":[53,467],"blood:don":[462,507],"bbp:hc":[507,259],"bbp:hiv":[509,361],"evid:bag":[185,224],"hipaa:why":[252,526],"give:money":[382,443],"give:vol":[894,443],"res:tm":[850,503],"rmocc:job":[510,136],"rmocc:goal":[676,466],"ntep:any":[541,517],"aar:soon":[511,97],"aarup:dept":[319,506],"aarup:act":[931,391],"zero:goal":[172,150],"bos:five":[403,210],"bos:rare":[935,384],"bos:two":[415,341]};for(const k in T)if(L[k])L[k]=[L[k][0],T[k][0],T[k][1],L[k][3]]}
