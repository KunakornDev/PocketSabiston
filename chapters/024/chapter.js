// Chapter 24, The Evolving Role of the Microbiome in Surgical Practice. Text: ['b', ...] = core text, shown bold; ['n', ...] = explanation, shown smaller.
// {view:part} before words = where the arrow points while those words are spoken. Words inside pictures are English in both languages.
// Every picture is drawn here from scratch. The same cast plays in every scene: each microbe, each molecule and each macrophage keeps its shape and colour through the chapter.
// data-at="part part" = this piece is there only while one of those parts is spoken about (all = when the picture opens), so one scene can change step by step and stay changed.
{
const GV={},GL={},GN={},GT={},own=new Set(),topics={},src={};
const TE='#0e5a60',MID='#4b8f94',LT='#cfe4e2',PALE='#e8f3f2',OR='#c4560f',RD='#b0152a',DK='#11282b',GR='#5d7a7c',GD='#8a5f00',BL='#1f5fa8',GN2='#2a7a4b',VI='#6b4a94',BG='#f3f8f7',W='#ffffff';
const R=n=>Math.round(n*10)/10;
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const DEF={mA:['#c3ecb4','#6fbf73','#2f8450'],mB:['#c9f0e6','#62b7a8','#22776f'],mC:['#dcc8f0','#9a74c4','#5d3a8c'],mP:['#ffd0a8','#ef8240','#a8440f'],mF:['#f3b3c8','#c4406f','#7c1840'],c1:['#ffd3c4','#ee8b70','#c04c36'],c2:['#d6f0d2','#86c79a','#3f8d66'],nu:['#b29ad0','#74539a','#452a68'],rb:['#f79c8e','#d9493d','#9e221f'],sk:['#fce3cd','#f0c29b','#cc9167'],br:['#fbd9cd','#eba896','#c06c58'],ms:['#fbf6ee','#d9cbb8','#a08d76'],me:['#ffffff','#dfe9eb','#a9bdc4'],li:['#c77a64','#9c4a37','#66281b'],lu:['#ffe6de','#f4b9ac','#d07f70'],tu:['#c98cb0','#8b4478','#4d1f48']};
const rgd=(id,[a,b,c])=>`<radialGradient id="${id}" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
// v(id, tab name, title, height of the picture (width 1000), drawing, {part: name}, second at which loops stand still)
const v=(id,n,t,h,fn,L,at=1)=>{GV[id]=()=>{let s=fn();const d=Object.keys(DEF).filter(k=>s.includes(`url(#${k})`)).map(k=>rgd(k,DEF[k])).join('');s=(d?`<defs>${d}</defs>`:'')+s;s=s.replace(/ id="([^"]+)"/g,` id="${id}-$1"`).replace(/url\(#/g,`url(#${id}-`);
 return`<svg viewBox="0 0 1000 ${h}" class="sc" role="img" aria-label="${String(t).replace(/"/g,'')}"${/<animate/.test(s)?` data-loop="${at}"`:''}>${s}</svg>`};
 GN[id]=n;GT[id]=t;own.add(id);for(const k in L)GL[`${id}:${k}`]=[].concat(L[k])};
// a part that can be pointed at, p = tip of the arrow; H = seen only while pointed at; A = there only in these steps
const P=(k,p,s)=>`<g data-k="${k}" data-c="${R(p[0])} ${R(p[1])}">${s}</g>`,H=(k,p,s)=>`<g data-k="${k}" class="g" data-c="${R(p[0])} ${R(p[1])}">${s}</g>`,A=(at,s)=>`<g data-at="${at}">${s}</g>`;
const T=(x,y,t,o={})=>String(t).split('|').map((q,i)=>`<text class="lt${o.h?'':' nw'}" x="${R(x)}" y="${R(y+i*(o.f||30)*(o.l||1.16))}" text-anchor="${{m:'middle',e:'end'}[o.a]||'start'}" style="font-size:${o.f||30}px;fill:${o.c||DK};font-weight:${o.w||600}${o.i?';font-style:italic':''}">${q}</text>`).join('');
const C=(x,y,t,o={})=>T(x,y,t,{a:'m',...o}),E=(x,y,t,o={})=>T(x,y,t,{a:'e',...o});
const p=(d,f='none',s=DK,w=3,x='')=>`<path d="${d}" fill="${f}"${s?` stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`:''} ${x}/>`;
const ln=(d,c=DK,w=4,x='')=>p(d,'none',c,w,x);
const ov=(x,y,a,b,f,s=DK,w=2.5,z='')=>`<ellipse cx="${R(x)}" cy="${R(y)}" rx="${R(a)}" ry="${R(b)}" fill="${f}"${s?` stroke="${s}" stroke-width="${w}"`:''} ${z}/>`,ci=(x,y,r,f,s=null,w=2.5,z='')=>ov(x,y,r,r,f,s,w,z);
const bx=(x,y,w,h,f,s=null,r=12,k=2.5,z='')=>`<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" rx="${r}" fill="${f}"${s?` stroke="${s}" stroke-width="${k}"`:''} ${z}/>`;
const mv=(x,y,s,o={})=>`<g transform="translate(${R(x)} ${R(y)})${o.r?` rotate(${R(o.r)})`:''}${o.s?` scale(${R(o.s*100)/100})`:''}${o.fx?' scale(-1 1)':''}"${o.o?` opacity="${o.o}"`:''}>${s}</g>`;
// smooth closed line and smooth open line through points
const seg=(a,b,c,e)=>`C${R(b[0]+(c[0]-a[0])/6)} ${R(b[1]+(c[1]-a[1])/6)} ${R(c[0]-(e[0]-b[0])/6)} ${R(c[1]-(e[1]-b[1])/6)} ${R(c[0])} ${R(c[1])}`;
const loop=q=>{const n=q.length;let d=`M${R(q[0][0])} ${R(q[0][1])}`;for(let i=0;i<n;i++)d+=seg(q[(i+n-1)%n],q[i],q[(i+1)%n],q[(i+2)%n]);return d+'Z'};
const open=q=>{const n=q.length;let d=`M${R(q[0][0])} ${R(q[0][1])}`;for(let i=0;i<n-1;i++)d+=seg(q[Math.max(0,i-1)],q[i],q[i+1],q[Math.min(n-1,i+2)]);return d};
// arrows: the head turns with the end of the line. bar = blocks, d = dashes, two = a head at both ends
const nums=d=>{const o=[];for(const[,c,a]of d.matchAll(/([MLCQHV])([^MLCQHV]*)/g)){const n=(a.match(/-?\d*\.?\d+/g)||[]).map(Number);if(c==='H')o.push(n[0],o[o.length-1]);else if(c==='V')o.push(o[o.length-2],n[0]);else o.push(...n)}return o};
const head=(x,y,a,c,w)=>{const z=w*2.4+5,q=(s,k)=>`${R(x-k*Math.cos(a+s))} ${R(y-k*Math.sin(a+s))}`;return`<path d="M${R(x+z*.25*Math.cos(a))} ${R(y+z*.25*Math.sin(a))}L${q(.52,z)}L${q(0,z*.62)}L${q(-.52,z)}Z" fill="${c}"/>`};
const ar=(d,c=DK,w=6,o={})=>{const n=nums(d),L=n.length,x=n[L-2],y=n[L-1],a=Math.atan2(y-n[L-3],x-n[L-4]),b=Math.atan2(n[1]-n[3],n[0]-n[2]);
 return ln(d,c,w,`${o.d?`stroke-dasharray="${o.d===1?'4 13':o.d}"`:''} ${o.x||''}`)+(o.bar?ln(`M${R(x-16*Math.sin(a))} ${R(y+16*Math.cos(a))}L${R(x+16*Math.sin(a))} ${R(y-16*Math.cos(a))}`,c,w+1):head(x,y,a,c,w))+(o.two?head(n[0],n[1],b,c,w):'')};
const lead=(x,y,X,Y,c=GR)=>ln(`M${x} ${y}L${X} ${Y}`,c,2.4)+ci(X,Y,4.5,c);
// looped motion: n copies along a line; a looped attribute; a looped transform
const run=(d,n,t,s,o={})=>Array.from({length:n},(_,i)=>`<g${o.fade?' opacity="0"':''}>${typeof s==='function'?s(i):s}<animateMotion path="${d}" dur="${t}s" begin="${R(-(i+(o.o||0))*t/n)}s" repeatCount="indefinite"${o.rot?' rotate="auto"':''}/>${o.fade?`<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.86;1" dur="${t}s" begin="${R(-(i+(o.o||0))*t/n)}s" repeatCount="indefinite"/>`:''}</g>`).join('');
const an=(a,vals,t,o={})=>`<animate attributeName="${a}" values="${vals.join(';')}" dur="${t}s"${o.kt?` keyTimes="${o.kt}"`:''}${o.b?` begin="${o.b}s"`:''} repeatCount="indefinite" calcMode="spline" keySplines="${Array(vals.length-1).fill('.4 0 .3 1').join(';')}"/>`;
const tf=(ty,vals,t,o={})=>`<animateTransform attributeName="transform" type="${ty}" values="${vals.join(';')}" dur="${t}s"${o.kt?` keyTimes="${o.kt}"`:''}${o.b?` begin="${o.b}s"`:''} repeatCount="indefinite" additive="sum" calcMode="spline" keySplines="${Array(vals.length-1).fill('.4 0 .3 1').join(';')}"/>`;
const wob=(i,s)=>`<g>${s}${tf('translate',['0 0',`${(i*7)%5-2} ${(i*5)%7-3}`,'0 0'],R(2.6+(i%5)*.5),{b:-R(i*.37%3)})}</g>`;
// ---------- microbes, centred on 0,0, about 40 long ----------
const rod=(g,d,l=40,w=18)=>bx(-l/2,-w/2,l,w,`url(#${g})`,d,w/2,2)+ln(`M${-l/2+9} ${-w/4}H${l/2-12}`,'#fff',2.6,'opacity=".6"');
const mic={
 a:()=>rod('mA','#1d5c38'),                                                   // obligate anaerobe, rod
 b:()=>ln('M-18 8C-10 -10 10 -10 18 8','#174f4b',18)+ln('M-18 8C-10 -10 10 -10 18 8','#62b7a8',13.5)+ln('M-14 1C-8 -8 4 -9 10 -5','#d9f5ee',2.6,'opacity=".8"'), // obligate anaerobe, curved
 y:()=>ln('M0 18V0L-14 -15M0 0L14 -15','#3d6b16',15)+ln('M0 18V0L-14 -15M0 0L14 -15','#a5d05c',10.5)+ln('M-2 14V2','#f0fbd0',2.4,'opacity=".8"'), // obligate anaerobe, forked
 e:()=>ov(-10,0,12,10.5,'url(#mC)','#3f2368',2)+ov(10,0,12,10.5,'url(#mC)','#3f2368',2),   // Enterococcus faecalis: pairs of cocci
 p:()=>ln('M20 0C28 -9 33 9 41 0C48 -8 53 7 60 0','#a8440f',2.8)+rod('mP','#7a2f08',40,17), // Pseudomonas aeruginosa: rod with one polar flagellum
 f:()=>p('M-40 0C-20 -10 20 -10 40 0C20 10 -20 10 -40 0Z','url(#mF)','#5c0f2e',2)+ln('M-22 -3H12','#fff',2.2,'opacity=".6"')}; // Fusobacterium nucleatum: long, pointed ends
const M=(k,x,y,o={})=>mv(x,y,mic[k](),o);
// points spread over a box, never closer than d; seeded, so they are always the same
const spread=(n,x,y,w,h,d,sd=1,ok=()=>1)=>{const g=rng(sd),q=[];for(let t=0;t<9000&&q.length<n;t++){const a=x+g()*w,b=y+g()*h;if(ok(a,b)&&q.every(c=>Math.hypot(c[0]-a,(c[1]-b)*1.25)>d))q.push([a,b,g()*180-90,g()])}return q};
// ---------- molecules ----------
const HEX=r=>Array.from({length:6},(_,i)=>`${i?'L':'M'}${R(r*Math.cos(i*Math.PI/3+Math.PI/6))} ${R(r*Math.sin(i*Math.PI/3+Math.PI/6))}`).join('')+'Z';
const IND='M6.930 -4L14.540 -6.470L19.240 0L14.540 6.470L6.930 4';
const ind=(s=1.3,o={})=>mv(0,0,mv(-8,0,p(HEX(8),o.f||'#ffc93c',o.s||'#7a5300',2)+p(IND+'Z',o.f||'#ffc93c',o.s||'#7a5300',2)+(o.t||'')),{s});              // indole: a six-ring joined to a five-ring
const trp=(s=1.3)=>ind(s,{f:'#fff1c2',t:ln('M14.500 -6.500L20 -14L28 -12','#7a5300',2.4)+ci(29,-12,3.6,'#3f74c4','#1c3f7a',1.2)});     // tryptophan: indole with an amino acid tail
const kyn=(s=1.3)=>mv(0,0,mv(-7,0,p(HEX(8),'#ff9f6b','#7c2d00',2)+mv(13.860,0,p(HEX(8),'#ff9f6b','#7c2d00',2))),{s});                 // kynurenic acid: two six-rings
const fa=(n=4,s=1)=>mv(0,0,Array.from({length:n},(_,i)=>[(i-(n-1)/2)*11,i%2?5:-5]).map(([x,y],i,q)=>(i?ln(`M${R(q[i-1][0])} ${q[i-1][1]}L${R(x)} ${y}`,'#0b6b78',3):'')).join('')+Array.from({length:n},(_,i)=>ci((i-(n-1)/2)*11,i%2?5:-5,i===n-1?6.200:5,i===n-1?'#e0503a':'#38b6c2','#0a4a54',1.6)).join(''),{s}); // short-chain fatty acid: n carbons, red end = acid group
const o2=(s=1)=>mv(0,0,ci(-7,0,8.5,'#8fc4ef','#235a8e',1.8)+ci(7,0,8.5,'#8fc4ef','#235a8e',1.8),{s});
// ---------- macrophages: M1 is round and armed, M2 is long and calm; both outlines have the same number of points, so one can turn into the other ----------
const m1q=Array.from({length:16},(_,i)=>{const a=i*Math.PI/8,r=[50,42,47,40,52,43,48,41,51,44,46,40,50,42,49,43][i];return[r*Math.cos(a),r*Math.sin(a)]});
const m2q=[[104,-4],[66,-8],[46,-30],[22,-20],[0,-26],[-24,-18],[-48,-32],[-66,-8],[-106,6],[-66,14],[-40,28],[-20,20],[2,28],[26,20],[50,32],[68,12]].reverse();
const m2s=(()=>{const i=m2q.findIndex(q=>q[0]===104);return m2q.slice(i).concat(m2q.slice(0,i))})();
const M1D=loop(m1q),M2D=loop(m2s);
const mac=(k,s=1,o={})=>mv(0,0,(k===1?p(M1D,'url(#c1)','#8a2b1a',2.6)+[[-26,16],[-6,30],[20,24],[32,2],[-34,-8],[-14,-32],[12,-34]].map(([x,y])=>ci(x,y,4.600,'#fff3b8','#a04a10',1.4)).join('')+p('M-18 -14C-6 -26 18 -20 16 -2C14 12 4 6 -2 4C-10 2 -24 2 -18 -14Z','url(#nu)','#33204d',2)
 :p(M2D,'url(#c2)','#256045',2.6)+[[-38,4],[34,6],[-54,2],[50,-2]].map(([x,y])=>ci(x,y,4,'#fff','#4f9a72',1.2)).join('')+ov(0,1,21,13,'url(#nu)','#33204d',2)),{s,...o});
const rbc=(s=1)=>mv(0,0,ov(0,0,15,13,'url(#rb)','#8d1a1a',1.6)+ov(0,0,6.5,5,'#a3221f',null,0,'opacity=".5"'),{s});
const cancer=(s=1)=>mv(0,0,p(loop([[34,2],[26,20],[8,30],[-12,28],[-30,16],[-32,-6],[-20,-26],[2,-32],[24,-22]]),'url(#tu)','#3a1230',2.4)+p(loop([[14,-2],[8,12],[-8,12],[-16,0],[-8,-14],[8,-14]]),'#4d1f48','#2a0d28',1.6)+ci(-3,-2,3.6,'#e9b9da'),{s});
// a tube with content of colour c; a syringe; a swab; a clock face
const tub=(c='#8a5a2e',s=1)=>mv(0,0,p('M-15 -34H15V22C15 44 -15 44 -15 22Z','#ffffffcc','#5d7a7c',2.6)+p('M-12 -4H12V22C12 39 -12 39 -12 22Z',c,null)+bx(-20,-48,40,15,'#0e5a60',null,5),{s});
const syr=(s=1,c='#ff9a3d')=>mv(0,0,bx(-12,-40,24,58,'#fff','#4d6468',3,2.4)+bx(-9,-18,18,33,c,null,2)+ln('M0 -40V-62M-13 -62H13M-17 -40H17','#4d6468',4)+ln('M0 18V46','#7b8f94',3),{s});
const clock=(x,y,r,a,b,c=TE)=>ci(x,y,r,'#fff',c,r*.13)+Array.from({length:12},(_,i)=>{const t=i*Math.PI/6;return ln(`M${R(x+r*.72*Math.sin(t))} ${R(y-r*.72*Math.cos(t))}L${R(x+r*.82*Math.sin(t))} ${R(y-r*.82*Math.cos(t))}`,c,2.4)}).join('')+ln(`M${x} ${y}L${R(x+r*.42*Math.sin(a*Math.PI/6))} ${R(y-r*.42*Math.cos(a*Math.PI/6))}`,DK,r*.11)+ln(`M${x} ${y}L${R(x+r*.62*Math.sin(b*Math.PI/30))} ${R(y-r*.62*Math.cos(b*Math.PI/30))}`,OR,r*.08)+ci(x,y,r*.09,DK);
const xm=(x,y,r=20,c=RD)=>ci(x,y,r,c,'#fff',3)+ln(`M${x-r*.38} ${y-r*.38}L${x+r*.38} ${y+r*.38}M${x+r*.38} ${y-r*.38}L${x-r*.38} ${y+r*.38}`,'#fff',r*.24),ok=(x,y,r=20,c=GN2)=>ci(x,y,r,c,'#fff',3)+ln(`M${x-r*.42} ${y+r*.04}L${x-r*.1} ${y+r*.36}L${x+r*.44} ${y-r*.34}`,'#fff',r*.24),qm=(x,y,r=20,c=OR)=>ci(x,y,r,c,'#fff',3)+C(x,y+r*.42,'?',{f:r*1.35,c:'#fff',w:700});
// ---------- mouse, side view, nose to the right ----------
const mouse=(s=1,o={})=>{const f=o.c||'url(#ms)',k=o.k||'#6d5c48';return mv(0,0,(o.flat?ln('M-62 22C-88 26 -104 18 -124 24',k,6)+ln('M-62 22C-88 26 -104 18 -124 24','#f0c2b4',3.4):ln('M-60 12C-92 14 -92 -24 -124 -16',k,7)+ln('M-60 12C-92 14 -92 -24 -124 -16','#f0c2b4',4))
 +ln('M-34 22V32H-22M30 20V32H42',k,6)+(o.flat?'':ci(26,-33,13,f,k,2.4))+p(o.flat?'M-64 28C-70 2 -34 -14 4 -8C34 -8 60 4 82 20C86 26 80 30 70 30H-50C-58 30 -62 30 -64 28Z':'M-64 18C-68 -22 -28 -44 10 -34C38 -32 64 -14 82 4C88 12 80 20 68 21H-46C-56 22 -62 22 -64 18Z',f,k,2.6)+ci(38,o.flat?-10:-34,14,f,k,2.4)+ci(38,o.flat?-10:-34,8,'#f0c2b4')
 +(o.flat?ln('M54 8L62 14M62 8L54 14',DK,2.6):ci(60,-6,3.8,DK)+ci(61.3,-7.2,1.2,'#fff'))+ci(84,o.flat?22:7,4.4,'#d98a80',k,1.4)+ln(o.flat?'M74 24L92 30M74 25L88 36':'M74 10L96 4M74 12L96 14',k,1.6)+(o.gut||''),{s,fx:o.fx})};
// ---------- person from the front, about 660 tall, centred on the navel ----------
const HB=[[14,-236],[52,-222],[88,-208],[104,-168],[112,-104],[120,-42],[128,18],[134,52],[124,74],[112,58],[106,18],[94,-42],[82,-104],[70,-146],[66,-96],[58,-46],[66,0],[78,44],[76,120],[62,200],[56,286],[62,322],[24,324],[26,286],[22,200],[16,120],[0,62]];
const BODY=(()=>{const a=HB,b=HB.slice(0,-1).reverse().map(([x,y])=>[-x,y]);return loop([...a,...b])})();
const body=(o={})=>p(BODY,o.f||'#dcebe9',o.s||'#7fb3b1',o.w||3)+ov(0,-278,36,46,o.f||'#dcebe9',o.s||'#7fb3b1',o.w||3)+p('M-13.500 -240H13.500V-222H-13.500Z',o.f||'#dcebe9',null);
// a small whole person: c = colour of the clothes
const man=(s=1,c='#4b8f94',o={})=>mv(0,0,(o.hair===0?'':p('M-17 -78C-20 -104 20 -104 17 -78C10 -86 -10 -86 -17 -78Z',o.h||'#3b2a22',null))+ov(0,-76,14.5,17,o.k||'#f0c29b','#9b6a45',2)+p('M-15 -84C-14 -98 14 -98 15 -84C6 -90 -6 -90 -15 -84Z',o.h||'#3b2a22',null)+p('M-28 -44C-26 -56 26 -56 28 -44L34 6C35 13 25 14 24 7L19 -28V8H-19V-28L-24 7C-25 14 -35 13 -34 6Z',c,'#0b2427',2)+p('M-18 8H18L16 78H4L0 26L-4 78H-16Z',o.l||'#38575c','#0b2427',2)+(o.x||''),{s});
// ---------- colon from the front: a chain of haustra. Patient's right is on the left side of the picture ----------
const CP=[[-116,96],[-118,58],[-119,20],[-118,-18],[-112,-54],[-86,-72],[-50,-62],[-14,-52],[24,-54],[62,-66],[98,-78],[118,-56],[122,-18],[122,22],[118,62],[106,96],[78,112],[50,100],[28,88],[8,102],[0,132],[0,164]];
const cat=(q,step)=>{const o=[];let last=null,acc=0;for(let i=0;i<q.length-1;i++){const a=q[Math.max(0,i-1)],b=q[i],c=q[i+1],e=q[Math.min(q.length-1,i+2)];for(let t=0;t<1;t+=.02){const f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-e[j])*t*t+(3*b[j]-a[j]-3*c[j]+e[j])*t*t*t),z=[f(0),f(1)];if(last)acc+=Math.hypot(z[0]-last[0],z[1]-last[1]);last=z;if(!o.length||acc>=step){o.push(z);acc=0}}}return o};
const HAU=cat(CP.slice(0,-2),29);
const colon=(s=1,o={})=>{const q=HAU,nn=q.length,r=i=>i>nn-9?16.500:21.500,st=o.st||'#a9523f',f=o.f||'url(#br)';
 return mv(0,0,ln(open(CP),st,30)+(o.app===0?'':ln('M-106 104C-96 118 -88 122 -92 142',st,12)+ln('M-50 78C-66 88 -80 74 -104 66',st,17))+q.map(([x,y],i)=>ci(x,y,r(i)+2.6,st)).join('')+ln(open(CP),o.f1||'#eba896',25)+(o.app===0?'':ln('M-106 104C-96 118 -88 122 -92 142',o.f1||'#eba896',7.5)+ln('M-50 78C-66 88 -80 74 -104 66',o.f1||'#eba896',12))+q.map(([x,y],i)=>ci(x,y,r(i),f)).join('')+ln(open(CP.slice(0,-3)),o.tae||'#fbe0d6',3.4,'opacity=".75"')+(o.x||''),{s})};
// ---------- colon wall cut across: open space above, crypts, cells, tissue below ----------
// y surface, cr = centres of the crypts, dp = depth of the crypts, bot = bottom of the tissue, x0 x1, h = height of the cells
const wall=(o={})=>{const{y=330,cr=[180,420,660,900],dp=170,bot=700,x0=0,x1=1000,h=34,hw=17,sh=44}=o,q=[];let x=x0;
 const push=(a,b)=>q.push([a,b]);for(const c of cr){for(;x<c-hw-sh;x+=3)push(x,y);for(let a=0;a<=90;a+=6)push(c-hw-sh+sh*Math.sin(a*Math.PI/180),y+sh-sh*Math.cos(a*Math.PI/180));for(let t=y+sh+3;t<y+dp-hw;t+=3)push(c-hw,t);for(let a=180;a>=0;a-=4)push(c+hw*Math.cos(a*Math.PI/180),y+dp-hw+hw*Math.sin(a*Math.PI/180));for(let t=y+dp-hw-3;t>y+sh;t-=3)push(c+hw,t);for(let a=90;a>=0;a-=6)push(c+hw+sh-sh*Math.sin(a*Math.PI/180),y+sh-sh*Math.cos(a*Math.PI/180));x=c+hw+sh}
 for(;x<=x1;x+=3)push(x,y);
  const N=i=>{const a=q[Math.max(0,i-2)],b=q[Math.min(q.length-1,i+2)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/l,(b[0]-a[0])/l]};
 const md=q.map((a,i)=>{const n=N(i);return[a[0]+n[0]*h*.62,a[1]+n[1]*h*.62]}),cut=[0];let acc=0;for(let i=1;i<q.length;i++){acc+=Math.hypot(md[i][0]-md[i-1][0],md[i][1]-md[i-1][1]);if(acc>=18){cut.push(i);acc=0}}cut.push(q.length-1);
 const line='M'+q.map(a=>`${R(a[0])} ${R(a[1])}`).join('L');let s=bx(x0,y+h*.4,x1-x0,bot-y-h*.4,o.tis||'#fbe3d8',null,0)+`<path d="${line}V0H${x0}Z" fill="${o.lum||'#fff7e6'}"/>`+(o.muc===0?'':`<path d="${line}" fill="none" stroke="#bfe3e4" stroke-width="54" stroke-linejoin="round" opacity=".75"/>`);
 let cells='';for(let i=0;i<cut.length-1;i++){const a=cut[i],b=cut[i+1],u=q[a],z=q[b],n=N(a),m=N(b),g=i%5===2,mx=[(u[0]+z[0])/2,(u[1]+z[1])/2],mn=[(n[0]+m[0])/2,(n[1]+m[1])/2],an=Math.atan2(mn[1],mn[0])*180/Math.PI;
  cells+=p(`M${R(u[0])} ${R(u[1])}L${R(z[0])} ${R(z[1])}L${R(z[0]+m[0]*h)} ${R(z[1]+m[1]*h)}L${R(u[0]+n[0]*h)} ${R(u[1]+n[1]*h)}Z`,g?'#f8d8c6':'#f2b49c','#b5654d',1.8);
  if(g)cells+=mv(mx[0]+mn[0]*h*.36,mx[1]+mn[1]*h*.36,ov(0,0,h*.32,6.500,'#d3edf0','#6aa5a7',1.4),{r:an});cells+=mv(mx[0]+mn[0]*h*.74,mx[1]+mn[1]*h*.74,ov(0,0,6.500,5,'#8a64a8','#4b2f6b',1),{r:an})}
 return s+cells+`<path d="${line}" fill="none" stroke="#8f4632" stroke-width="3.4"/>`};
// a vessel lying across the picture; blood cells move along it
const vess=(y,r=40,o={})=>{const x0=o.x0??-10,x1=o.x1??1010;return bx(x0,y-r-9,x1-x0,2*r+18,'#d97b6b',null,o.rx||0)+bx(x0,y-r,x1-x0,2*r,o.f||'#ffe3cf',null,o.rx||0)+Array.from({length:Math.floor((x1-x0)/92)},(_,i)=>ov(x0+48+i*92,y-r-4,24,5.500,'#f0a898','#a8483a',1.4)+ov(x0+48+i*92,y+r+4,24,5.500,'#f0a898','#a8483a',1.4)).join('')+(o.rbc===0?'':run(`M${x0} ${y}H${x1}`,o.n||7,o.t||16,i=>mv(0,(i%3-1)*r*.42,rbc(o.rs||.9))))};
// a name on a coloured strip; a card
const tag=(x,y,t,c=TE,o={})=>{const f=o.f||28,w=o.w||String(t).length*f*.54+34;return bx(x-(o.a==='s'?0:o.a==='e'?w:w/2),y-f*.98,w,f*1.62,c,null,f*.8)+C(x+(o.a==='s'?w/2:o.a==='e'?-w/2:0),y+f*.18,t,{f,c:o.tc||'#fff',w:700})};
const lens=(x,y,r,c,s,id)=>`<clipPath id="lc${id}"><circle cx="${x}" cy="${y}" r="${r-3}"/></clipPath>`+ci(x,y,r,'#fff',c,6)+`<g clip-path="url(#lc${id})">${s}</g>`+ci(x,y,r,'none',c,6);
const topic=(id,views,from,text)=>{topics[id]={...(views?{views}:{}),text:text.map(([k,t,e])=>[k,BI(t,e)])};src[id]=from};
// a mixed community laid out over a box: kinds like 'aaabbye'
const comm=(kinds,x,y,w,h,d,sd,o={})=>spread(kinds.length,x,y,w,h,d,sd,o.ok).map(([a,b,r,g],i)=>{const m=wob(i+sd,M(kinds[i],a,b,{r:kinds[i]==='y'?r*.4:r*.6,s:o.s||1}));return o.at?A(o.at(i,kinds[i],g),m):m}).join('');
const inC=(cx,cy,r)=>(a,b)=>Math.hypot(a-cx,b-cy)<r;
// a stitched line; a drop; a sheet of skin with a cut: st = ok | open | pus
const drop=(x,y,s=1,c='#d4303a',k='#7d1519')=>mv(x,y,p('M0 -16C10 -2 13 4 13 10A13 13 0 0 1 -13 10C-13 4 -10 -2 0 -16Z',c,k,2),{s});
const cutSkin=(x,y,w,st,s=1)=>mv(x,y,bx(-w/2,40,w,46,'#f5d37a',null,0)+bx(-w/2,0,w,44,'#f7c7b6',null,0)+bx(-w/2,-16,w,20,'#e9b48f','#a8683f',4,2)+(st==='ok'?ln('M0 -14V62','#b9573f',3.4)+ln('M-24 -14C-24 34 24 34 24 -14','#1f5fa8',4)+ln('M-24 -14C-12 -24 12 -24 24 -14M-3 -21L-14 -40M3 -21L15 -39','#1f5fa8',4)+ci(0,-21,5,'#1f5fa8')
 :p('M-34 -18C-26 20 -12 60 0 66C12 60 26 20 34 -18Z',st==='pus'?'#c9c24a':'#8e1c22','#7d1519',2.6)+(st==='pus'?mv(-8,4,mic.e(),{s:.5})+mv(8,24,mic.p(),{s:.5,r:60}):'')),{s});
// ---------- 1 What a microbiome is ----------
v('loop','Overview','The whole chapter in one picture',800,()=>{
 const good='all gut met mac heal',bad='hit few leak';
 return wall({y:262,cr:[150,480,860],dp:120,bot:800,lum:'#fff6e2'})+vess(500,34,{n:6,t:18})
 +P('gut few',[640,196],A(good,comm('aabyaabaybaaybaabyaeabp',30,28,940,175,74,4))+A(bad,comm('epeapepe',60,40,880,150,120,9)))
 +P('met',[352,452],A(good,run('M300 190C306 290 300 420 306 500C312 560 270 590 236 640',5,7,i=>i%2?ind(1.25):fa(4,.95),{fade:1})+run('M660 190C654 300 668 420 650 500C560 508 420 520 330 540C270 560 250 600 236 640',6,9,i=>i%2?fa(3,.95):ind(1.25),{fade:1})))
 +P('mac',[226,690],A(good,mv(200,660,mac(2,1.05)))+A(bad,mv(200,660,mac(1,1.25))))
 +P('heal leak',[826,700],A(good,cutSkin(790,650,300,'ok',1.15))+A(bad,cutSkin(790,650,300,'pus',1.15)))
 +A(good,ar('M330 660C420 640 500 640 600 652',GN2,8)+T(352,622,'repair',{c:GN2,h:1}))+A(bad,ar('M330 660C420 640 500 640 600 652',RD,8,{d:1})+T(330,622,'may keep fighting',{c:RD,h:1}))
 +P('hit',[560,84],A(bad,mv(520,64,p('M10 -52L-34 8H-4L-16 56L36 -10H4Z','#ffd23f','#7a4b00',4),{s:1.1})))+A(good,T(36,785,'Macrophage, repair state (M2)',{f:26,c:GN2,h:1}))+A(bad,T(36,785,'Macrophage, killing state (M1)',{f:26,c:RD,h:1}))+C(790,785,'Surgical wound',{f:26,c:GR,h:1})+T(560,512,'Plasma',{f:26,c:'#8d3a2a',h:1})},
 {gut:'Healthy gut community',met:'Metabolites enter the plasma',mac:'Macrophages change to repair',heal:'The wound heals',hit:'Illness, drugs, fasting, surgery',few:'The community shrinks',leak:'Infection, leak, slow recovery'},3);
topic('brief',['loop'],1,[
 ['b','{loop:gut}ลำไส้ของผู้ป่วยทุกคนมีชุมชนจุลชีพอาศัยอยู่ {loop:met}จุลชีพที่มีประโยชน์สร้างสารเล็ก ๆ ที่เรียกว่า metabolite แล้วสารเหล่านี้เข้าสู่ plasma','{loop:gut}Every surgical patient carries a community of microbes in the gut. {loop:met}Its helpful members make small molecules, called metabolites, that pass into the plasma.'],
 ['b','{loop:mac}Metabolite เหล่านี้ช่วยให้ macrophage เปลี่ยนจากโหมดต่อสู้ไปเป็นโหมดซ่อมแซม {loop:heal}แผลจึงหายตามปกติ','{loop:mac}These metabolites help macrophages change from fighting to repairing, {loop:heal}and the wound heals.'],
 ['b','{loop:hit}ความเครียด ยา การงดอาหาร และตัวการผ่าตัดเองรบกวนชุมชนนี้ {loop:few}สมาชิกที่มีประโยชน์ลดลง metabolite ก็ลดลงตาม','{loop:hit}Stress, drugs, fasting and the operation itself disturb this community. {loop:few}Helpful members are lost, and their metabolites go with them.'],
 ['n','{loop:leak}นี่อาจอธิบายได้ส่วนหนึ่งว่า ทำไมบางคนยังติดเชื้อหรือมี anastomotic leak ทั้งที่ผ่าตัดเรียบร้อยดี','{loop:leak}This may partly explain why some patients get an infection or an anastomotic leak even when the operation goes as planned.'],
 ['n','{loop:all}บทนี้ยังเตือนอีกเรื่องหนึ่งตลอดทั้งบท คือการพบว่าสองอย่างเกิดร่วมกัน ไม่ได้แปลว่าอย่างหนึ่งเป็นสาเหตุของอีกอย่าง','{loop:all}The chapter repeats one more warning throughout: finding two things together does not mean that one causes the other.']]);

v('sites','Where they live','Each site has its own community',770,()=>{
 const L=(k,x,y,c,kinds,sd,bg,n,q,id)=>P(k,[x+44,y+24],lens(x,y,86,c,bx(x-90,y-90,180,180,bg)+comm(kinds,x-62,y-62,124,124,46,sd,{s:.92,ok:inC(x,y,64)}),id)+C(x,y+122,n,{c,f:30})+(q||''));
 return mv(500,398,body({f:'#e6d3c4',s:'#b98f74'}),{s:1.04})+P('gut2',[545,452],mv(500,426,colon(.36)))
 +ln('M440 330C446 270 470 236 486 222M560 330C554 270 530 236 514 222','#e2b7a6',0)+p('M488 226C456 232 446 290 446 336C462 346 482 340 490 330ZM512 226C544 232 554 290 554 336C538 346 518 340 510 330Z','url(#lu)','#b4695b',2.4)
 +lead(256,120,488,128)+lead(256,350,452,424)+lead(744,120,536,268)+lead(744,350,624,330)+lead(744,590,506,488)+lead(256,590,452,440)
 +L('mouth',170,120,OR,'ebfeabf',3,'#fdeee6','Mouth','',1)+L('gut',170,350,GN2,'aabyabayb',5,'#fff3d8','Gut and stool','',2)+L('spec',170,590,'#7d3b6d','fabf',8,'#f4e3ee','Cancer specimen',mv(150,600,cancer(1.1)),3)
 +L('lung',830,120,RD,'bebp',2,'#ffeae5','Lung','',4)+L('skin',830,350,'#a05a2c','eeyee',7,'#fbe4cf','Skin','',5)+L('uri',830,590,GD,'aeb',6,'#fff6c9','Urine','',6)
 +T(20,756,'Members drawn are examples',{f:25,c:GR})},
 {mouth:'Mouth',gut:'Gut: expelled stool',gut2:'The colon holds most of them',spec:'Inside a resected cancer',lung:'Lung',skin:'Skin and mucous membranes',uri:'Urine'});
v('habit','Habitat','The environment decides who lives there',740,()=>{
 const kn=(k,x,n,a,b)=>C(x,706,n,{f:29})+ci(x,612,46,'#fff',TE,6)+[-60,60].map(q=>ln(`M${R(x+58*Math.sin(q*Math.PI/180))} ${R(612-58*Math.cos(q*Math.PI/180))}L${R(x+68*Math.sin(q*Math.PI/180))} ${R(612-68*Math.cos(q*Math.PI/180))}`,GR,4)).join('')+T(x-104,570,'low',{f:24,c:GR})+T(x+66,570,'high',{f:24,c:GR})+A('all com one',mv(x,612,ln('M0 6V-34',OR,8),{r:a}))+A('two',mv(x,612,ln('M0 6V-34',OR,8),{r:b}));
 return p('M150 500V210C150 60 850 60 850 210V500Z',null||'#fff',null)+A('all com one',p('M150 500V210C150 60 850 60 850 210V500Z','#fff1cf',null))+A('two',p('M150 500V210C150 60 850 60 850 210V500Z','#dcecf8',null))
 +P('com',[600,300],A('all com one',comm('aabyaabybaayabyaabbyaeap',190,140,620,330,78,11,{s:1.25,ok:(x,y)=>y>150+Math.abs(x-500)*.16})))
 +P('two',[610,330],A('two',comm('pepeepepbpep',190,140,620,330,104,14,{s:1.25,ok:(x,y)=>y>150+Math.abs(x-500)*.16})+[[240,250],[420,180],[640,170],[760,300],[340,420],[700,430]].map(([x,y])=>mv(x,y,o2(1.2))).join('')))
 +p('M150 500V210C150 60 850 60 850 210V500Z','none',TE,8)+ln('M250 200C260 160 300 134 350 122','#fff',10,'opacity=".9"')+bx(110,494,780,26,TE,null,8)
 +P('one',[300,636],kn('a',250,'Oxygen',-60,60)+kn('b',500,'Fiber as food',60,-60)+kn('c',750,'Drug exposure',-60,60))},
 {com:'A community in its habitat',one:'Oxygen, food, drugs set the scene',two:'New setting, new community'});
topic('def',['sites','habit'],1,[
 ['b','{habit:com}Microbiome คือชุมชนของจุลชีพ {habit:one}ที่สิ่งแวดล้อมรอบตัวเป็นตัวกำหนดว่ามีใครอยู่ จัดกลุ่มกันอย่างไร และทำอะไร','{habit:com}A microbiome is a community of microorganisms. {habit:one}The environment around it decides who is in it, how it is arranged and what it does.'],
 ['n','{habit:two}เมื่อสิ่งแวดล้อมเปลี่ยน ชุมชนก็เปลี่ยนตาม นิยามเมื่อปี 1988 จึงเน้นว่าเป็นชุมชนเฉพาะที่อยู่ในถิ่นอาศัยซึ่งมีคุณสมบัติทางกายภาพและเคมีของตัวเอง','{habit:two}When the environment changes, the community changes with it. The 1988 definition therefore stresses a characteristic community in a habitat with its own physical and chemical properties.'],
 ['b','{sites:gut}ศัลยแพทย์สนใจจุลชีพในอุจจาระ {sites:skin}บนผิวหนังและ mucous membrane {sites:mouth}ในปาก {sites:lung}ในปอด {sites:uri}และในปัสสาวะ','{sites:gut}Surgeons care about the microbes in stool, {sites:skin}on the skin and mucous membranes, {sites:mouth}in the mouth, {sites:lung}in the lung {sites:uri}and in the urine.'],
 ['n','{sites:spec}รวมถึงถิ่นเล็ก ๆ เฉพาะที่ เช่น ในชิ้นเนื้อมะเร็งที่ตัดออกมา','{sites:spec}They also live in very small niches, such as inside a resected cancer specimen.'],
 ['n','{sites:gut2}ชุมชนเหล่านี้มีบทบาทสำคัญต่อการเกิด การดำเนิน และผลลัพธ์ของโรค','{sites:gut2}These communities play a key role in how a disease starts, how it runs and how it ends.']]);

v('smf','Three questions','Structure, membership and function',800,()=>{
 const N={a:9,b:6,y:5,e:3,p:1},K='abyep',nm={a:1,b:1,y:1,e:1,p:1},ks=K.split('').flatMap(k=>Array(N[k]).fill(k)).sort((a,b)=>(a.charCodeAt()*7%5)-(b.charCodeAt()*7%5)).join('');
 const q=spread(24,90,130,400,400,64,21,inC(290,330,192)),sh=[...ks].map((k,i)=>[k,i*7%24]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
 const row=(k,i)=>M(k,590,150+i*86,{s:1.35,r:0});
 return ci(290,330,246,'#fff6e2',TE,8)+P('com',[330,420],q.map(([x,y,r],i)=>wob(i,M(sh[i],x,y,{r:sh[i]==='y'?r*.3:r*.6,s:1.12}))).join(''))
 +P('mem',[726,512],A('all com mem',[...K].map((k,i)=>row(k,i)+ok(716,150+i*86,22)).join('')))
 +P('str',[868,176],A('str',[...K].map((k,i)=>row(k,i)+bx(660,128+i*86,N[k]*29,44,{a:'#6fbf73',b:'#62b7a8',y:'#a5d05c',e:'#9a74c4',p:'#ef8240'}[k],null,8)+T(674+N[k]*29,160+i*86,N[k],{f:32,w:700})).join('')))
 +P('fun',[884,300],A('fun',q.slice(0,16).map(([x,y],i)=>`<g>${run(`M${R(x)} ${R(y)}C${R(x+80)} ${R(y-30)} 520 ${200+i%5*60} ${700+i%4*56} ${170+(i*83)%330}`,1,5,i%2?fa(4,1.3):ind(1.6),{o:i/16,fade:1})}</g>`).join('')))
 +tag(170,680,'Membership',TE,{w:240})+tag(500,680,'Structure',OR,{w:240})+tag(830,680,'Function',GD,{w:240})
 +C(170,744,'Who is present?',{f:28})+C(500,744,'How much of each?',{f:28})+C(830,744,'What do they make?',{f:28})
 +A('mem',ln('M56 768H284',TE,7))+A('str',ln('M386 768H614',OR,7))+A('fun',ln('M716 768H944',GD,7))},
 {com:'One community',mem:'Which strains and species',str:'Abundance of one against another',fun:'The metabolites they produce'},2.4);
v('same','Same members','Same members, different community',760,()=>{
 const side=(x,ks,sd,c,n)=>ci(x,250,190,'#fff6e2',c,8)+comm(ks,x-150,100,300,300,66,sd,{ok:inC(x,250,150),s:1.05})+C(x,42,n,{c,f:34,w:700});
 return P('one',[330,340],side(250,'aabyaabyaabyabaep',31,GN2,'Mostly anaerobes'))+P('two',[830,340],side(750,'epepepepepeapbyep',33,RD,'Mostly others'))
 +P('mem',[545,508],[...'abyep'].map((k,i)=>M(k,356+i*72,490,{s:1.05})).join('')+ln('M330 528H690',DK,3)+C(500,566,'the same five kinds in both',{f:27}))
 +P('out',[300,690],[0,1,2,3,4,5,6,7,8,9].map(i=>mv(120+(i%5)*66,632+(i>4?52:0),i%2?ind(1.5):fa(4,1.15))).join('')+ar('M250 446V588',GN2,9))
 +P('no',[790,680],mv(750,640,fa(4,1.15))+ar('M750 446V588',RD,9,{d:1}))+T(60,744,'plenty of metabolites',{f:27,c:GN2})+C(750,744,'almost none',{f:27,c:RD})},
 {one:'Community A',two:'Community B',mem:'Membership alone looks equal',out:'A feeds the host',no:'B does not'});
topic('smf',['smf','same'],1,[
 ['b','{smf:com}ดูชุมชนเดียวกันได้สามมุม {smf:mem}มุมแรกคือ membership มี strain หรือ species ใดอยู่บ้าง','{smf:com}The same community can be described in three ways. {smf:mem}Membership is which strains or species are present.'],
 ['b','{smf:str}มุมที่สองคือ structure กลุ่มหนึ่งมีมากแค่ไหนเมื่อเทียบกับอีกกลุ่ม {smf:fun}มุมที่สามคือ function จุลชีพสร้าง metabolite อะไร','{smf:str}Structure is how much there is of one group compared with another. {smf:fun}Function is which metabolites they produce.'],
 ['n','{same:mem}ต้องดูทั้งสามมุม เพราะสองชุมชนอาจมีสมาชิกชุดเดียวกัน {same:one}แต่ชุมชนหนึ่งมี anaerobe เป็นส่วนใหญ่ {same:two}อีกชุมชนแทบไม่มี','{same:mem}All three matter, because two communities can have the same members, {same:one}yet one is mostly anaerobes {same:two}and the other has hardly any.'],
 ['n','{same:out}ชุมชนแรกปล่อย metabolite ให้ร่างกายมาก {same:no}ชุมชนหลังแทบไม่ให้อะไรเลย รายชื่อสมาชิกอย่างเดียวจึงบอกไม่พอ ตัวอย่างนี้เพิ่มเข้ามาเพื่อช่วยให้เข้าใจ','{same:out}The first sends the body plenty of metabolites. {same:no}The second sends almost none, so a list of names is not enough. This example was added here.']]);

v('five','Five problems','Where the gut community meets surgery',780,()=>{
 const S=(k,x,y,n,s,tx,ty,o={})=>P(k,[x+40,y+22],ci(x,y,88,'#fff',o.c||OR,5)+s+C(tx,ty,n,{f:31,w:700}));
 const tubeH=(x,y,c)=>bx(x-74,y-26,148,52,'#eba896','#a9523f',0,4)+bx(x-76,y-12,152,24,'#8a5a2e',null,0,0,'opacity=".35"');
 return [[232,170],[768,170],[222,560],[778,560],[500,690]].map(([x,y])=>{const a=Math.atan2(y-330,x-500),r=196;return run(`M${R(500+180*Math.cos(a))} ${R(330+170*Math.sin(a))}L${R(x-20*Math.cos(a))} ${R(y-20*Math.sin(a))}`,4,3.6,i=>ci(0,0,7,'#ff9a3d','#7a3a00',1.6),{fade:1})}).join('')
 +P('gut',[540,372],mv(500,320,colon(1.1))+ln('M462 246L462 262L436 296M494 252L538 264L562 296','#7a5230',2.4)+ci(478,254,18,'none','#7a5230',4)+lens(500,334,66,'#7a5230',bx(420,250,160,160,'#fff6e2')+comm('aybaeabp',446,282,108,104,38,3,{s:.78,ok:inC(500,334,52)}),1))
 +S('can',150,130,'Cancer',mv(150,130,cancer(1.7)),150,256,{c:'#7d3b6d'})+S('inf',850,130,'Infection',cutSkin(850,120,118,'pus',.92),850,256,{c:GD})
 +S('leak',140,560,'Anastomotic leak',tubeH(140,552)+ln('M140 526V578',BL,5,'stroke-dasharray="7 7"')+p('M130 576L150 576L156 616L126 616Z','#8a5a2e',null)+ci(134,628,6,'#8a5a2e')+ci(150,636,5,'#8a5a2e'),150,688,{c:RD})
 +S('heal',860,560,'Wound healing',cutSkin(860,550,118,'ok',.92),850,688,{c:GN2})+S('ble',500,670,'',drop(500,670,3),500,650,{c:RD})+T(604,726,'Bleeding',{f:31,w:700})},
 {gut:'Gut microbes and metabolites',can:'Cancer',inf:'Infection',leak:'Anastomotic leak',heal:'Wound healing',ble:'Bleeding'});
v('gene','Gene pool','The largest gene pool in the body',720,()=>{
 const g=rng(5),cs=['#6fbf73','#62b7a8','#a5d05c','#9a74c4','#ef8240','#c4406f','#3f8d66','#22776f'];let b='';
 for(let r=0;r<4;r++){let x=386;while(x<936){const w=11+g()*13,h=92+g()*24;b+=bx(x,170+r*134-h,w,h,cs[Math.floor(g()*8)],'#0b242755',2,1.2);x+=w+1.5}b+=bx(370,170+r*134,584,12,'#7a5230',null,2)}
 return P('mic',[760,440],bx(356,36,612,560,'#f0dfc4','#7a5230',8,10)+b)
 +P('hum',[210,470],bx(150,392,26,108,RD,'#5c0a18',3,3)+ln('M157 412H169M157 422H169','#fff',3)+bx(70,500,200,14,'#7a5230',null,3)+ln('M92 514V600M248 514V600','#7a5230',10))
 +C(170,346,'Human genes',{f:32,c:RD,w:700})+C(662,656,'Microbial genes, all sites together',{f:32,c:GN2,w:700})+C(500,706,'Each book stands for a set of genes. A picture of the idea, not a count',{f:25,c:GR})},
 {hum:'The genes of the host',mic:'The genes of the microbiota'});
topic('five',['five','gene'],1,[
 ['b','{five:gut}จุลชีพในลำไส้ เชื้อก่อโรคที่แฝงอยู่ และ metabolite ของมัน เป็นเป้าหมายงานวิจัยหลายเรื่องในศัลยกรรม','{five:gut}The gut microbiota, its harmful members and its metabolites are now studied across surgery.'],
 ['n','{five:can}ได้แก่ มะเร็ง {five:inf}การติดเชื้อ {five:leak}anastomotic leak {five:heal}การหายของแผล {five:ble}และเลือดออก','{five:can}The topics include cancer, {five:inf}infection, {five:leak}anastomotic leak, {five:heal}wound healing {five:ble}and bleeding.'],
 ['b','{gene:mic}จุลชีพในลำไส้ ปาก ผิวหนัง ปอด และปัสสาวะ รวมกันเป็นแหล่งยีนที่ใหญ่ที่สุดในร่างกาย {gene:hum}ใหญ่กว่าชุดยีนของตัวเราเอง','{gene:mic}Together, the microbes of the gut, mouth, skin, lung and urine hold the largest gene pool in the body, {gene:hum}larger than our own set of genes.'],
 ['n','{gene:all}ยีนมากหมายถึงความสามารถสร้างสารได้มาก จึงมองข้ามไม่ได้เวลาคิดว่าทำไมโรคหรือภาวะแทรกซ้อนจึงเกิดขึ้น','{gene:all}More genes mean more things that can be made, so this pool cannot be ignored when we ask why a disease or a complication happens.']]);
// ---------- 2 How it is measured ----------
const mon=(x,y,w,h,s)=>bx(x,y,w,h,'#11282b',null,14)+bx(x+12,y+12,w-24,h-24,'#fff',null,6)+p(`M${x+w/2-26} ${y+h}H${x+w/2+26}L${x+w/2+40} ${y+h+30}H${x+w/2-40}Z`,'#4d6468',null)+s;
const dots=(x,y,c,n,sd,r=58)=>{const g=rng(sd);return Array.from({length:n},()=>{const a=g()*6.28,q=Math.sqrt(g())*r;return ci(x+q*Math.cos(a),y+q*Math.sin(a)*.8,8,c,'#fff',2)}).join('')};
v('pipe','From sample to plot','What happens to one sample',800,()=>{
 const cup=(x,n,s)=>mv(x,104,s)+C(x,206,n,{f:28}),st=(x,y,n)=>ci(x,y,22,OR)+C(x,y+10,n,{f:28,c:'#fff',w:700});
 return P('smp',[886,150],cup(140,'Water',p('M-34 -44H34L26 48H-26Z','#fff','#4d6468',3)+p('M-31 -12H31L26 45H-26Z','#a9d8ee',null))+cup(380,'Sewage',bx(-54,-34,70,60,'#8fa3a6','#4d6468',4,3)+p('M16 -8C44 -8 46 20 46 52H20C20 34 18 24 16 22Z','#7c6a3a','#4a3f1f',2.6))+cup(620,'Feces',tub('#8a5a2e',1.15))+cup(860,'Surface swab',ln('M-40 44L22 -28','#b98a5a',7)+mv(30,-37,ov(0,0,20,11,'#fff','#8ba0a3',2.6),{r:-49})+ln('M-56 52H36','#4d6468',5)))
 +ln('M140 226V258H860V226M380 226V258M620 226V258',GR,4)+mv(0,34,ar('M205 224L205 254',GR,7)
 +P('lab',[268,520],bx(60,330,290,220,'#e3eef0',TE,10,5)+p('M44 336L205 262L366 336Z',TE,null)+C(205,322,'Outside lab',{f:27,c:'#fff',w:700})+bx(84,368,120,96,'#fff','#4d6468',8,3)+bx(98,382,60,40,'#bfe3e4','#4d6468',4,2)+ci(182,392,8,OR)+ci(182,416,8,GN2)+bx(98,434,92,16,'#4d6468',null,4)+bx(224,368,104,164,'#fff','#4d6468',8,3)+ln('M246 392V470C246 494 306 494 306 470V392',OR,7)+bx(236,500,80,16,'#4d6468',null,4)+mv(144,516,tub('#8a5a2e',.72)))
 +ar('M372 440L430 440',GR,7)+P('dat',[552,520],[0,1,2,3].map(i=>bx(452,346+i*50,130,42,'#38575c','#11282b',8,3)+ci(474,367+i*50,6,'#7be0a5')+ln(`M494 ${367+i*50}H564`,'#8fb0b3',4)).join('')+C(517,592,'Terabytes of data',{f:27}))
 +ar('M602 440L652 440',GR,7)+P('plt',[884,480],mon(672,336,280,206,dots(760,408,GN2,7,3,40)+dots(866,474,RD,7,4,38)+ln('M700 516V362M700 516H930',DK,3))+C(812,612,'One picture',{f:27}))
 +P('sta',[700,706],bx(452,640,500,84,'#fff1dc',OR,14,3.4)+C(702,692,'Biostatistics and special software',{f:28,w:700,c:OR})+ln('M560 640V604M812 640V624',OR,4))
 +C(205,592,'Complex instruments',{f:27})+T(60,680,'Most samples are|sent out',{f:28,c:GR}))},
 {smp:'A mixed sample of microbes',lab:'Most samples are outsourced',dat:'Data too large to read by eye',sta:'The statistics are outsourced too',plt:'Shown as an ordination plot'});
topic('pipe',['pipe'],1,[
 ['b','{pipe:smp}ตัวอย่างที่มีจุลชีพปนกันหลายชนิด เช่น น้ำ น้ำเสีย อุจจาระ หรือ swab จากพื้นผิว ส่งตรวจ microbiome ได้ทั้งนั้น','{pipe:smp}Any mixed sample can be tested: water, sewage, feces or a swab of a surface.'],
 ['b','{pipe:lab}ปัจจุบันตัวอย่างส่วนใหญ่ส่งไปแล็บภายนอก เพราะเครื่องมือซับซ้อน','{pipe:lab}Most samples are now sent to an outside laboratory, because the instruments are complex.'],
 ['n','{pipe:dat}ผลที่ได้มักเป็นข้อมูลระดับ terabyte {pipe:sta}จึงต้องส่งต่อให้ทีมสถิติที่มีซอฟต์แวร์เฉพาะและทันสมัย','{pipe:dat}The result is often terabytes of data, {pipe:sta}so the statistics are also sent out, to people with special and up-to-date software.'],
 ['n','{pipe:plt}สุดท้ายศัลยแพทย์จะเห็นเป็นภาพเดียว ภาพนั้นผ่านการแปลงมาหลายขั้น เวลาอ่านจึงต้องรู้ว่าแต่ละขั้นวัดอะไร','{pipe:plt}In the end the surgeon sees one picture. It has passed through many steps, so it helps to know what each step measured.']]);

const GEN=['#6fbf73','#e2a93b','#62b7a8','#9a74c4','#ef8240','#c4406f','#5a8fd0','#a5d05c'];
v('bact','What each test reads','One bacterium, four questions',820,()=>{
 const cx=420,cy=270,q=Array.from({length:241},(_,i)=>{const a=i/240*2*Math.PI,r=112+34*Math.cos(9*a);return[cx+r*1.65*Math.cos(a),cy+r*.92*Math.sin(a)]}),arc=(i,n)=>'M'+q.slice(i,i+n+1).map(z=>`${R(z[0])} ${R(z[1])}`).join('L'),G=(i,o='')=>`<path d="${arc(i*10,8)}" fill="none" stroke="${GEN[i%8]}" stroke-width="13" stroke-linecap="round" ${o}/>`;
 const mr=[[3,300,150],[9,196,252],[15,316,392],[21,560,372]];
 return p('M170 70H700C810 70 860 160 860 270C860 380 810 470 700 470H170C70 470 30 380 30 270C30 160 70 70 170 70Z','#dff0d8','#2f8450',13)+p('M172 88H698C794 88 842 170 842 270C842 370 794 452 698 452H172C84 452 48 370 48 270C48 170 84 88 172 88Z','none','#8fc995',4)
 +ln(arc(0,240),'#b8c9c2',5)+P('mg',[600,346],Array.from({length:24},(_,i)=>i===2?'':G(i)).join('')+H('mg',[600,346],Array.from({length:24},(_,i)=>G(i,'style="filter:drop-shadow(0 0 5px #ffb300)"')).join('')))
 +P('s16',[522,424],`<path d="${arc(20,8)}" fill="none" stroke="#11282b" stroke-width="24" stroke-linecap="butt"/><path d="${arc(20,8)}" fill="none" stroke="#fff" stroke-width="18" stroke-dasharray="4 3 7 4 3 3" stroke-linecap="butt"/>`)
 +P('mt',[676,196],A('mt',[[330,176,1],[520,150,2],[250,330,0],[600,330,4],[660,180,1],[120,220,2],[150,330,4],[720,300,2],[440,410,1]].map(([x,y,c],i)=>wob(i,mv(x,y,ln('M-34 0C-24 -14 -12 14 0 0C12 -14 24 14 34 0',GEN[c],7)+ci(-34,0,5,GEN[c]),{r:i*37}))).join('')))
 +P('mb',[930,300],A('mb',[0,1,2].map(i=>run(`M${640} ${200+i*70}C${760} ${200+i*70} 860 ${190+i*76} 985 ${150+i*110}`,3,4.5,j=>j%2?ind(1.7):fa(4,1.4),{o:i/3,fade:1})).join('')))
 +[['s16',RD,'16S rRNA sequencing','reads one gene, like a barcode','Which bacteria are here?'],['mg','#b06a00','Metagenomics','reads every gene of every microbe','What could they do?'],['mt',VI,'Metatranscriptomics','counts the genes that are switched on','What are they trying to do?'],['mb',GN2,'Metabolomics','measures the molecules that come out','What have they made?']].map(([k,c,a,b,d])=>A(k,bx(30,524,940,262,'#fff',c,18,5)+T(70,592,a,{f:42,c,w:700})+T(70,648,b,{f:33})+T(70,726,d,{f:40,w:700}))).join('')
 +A('all',C(500,610,'One bacterium, cut open',{f:38,w:700})+C(500,668,'Tap a part to see what each test reads',{f:30,c:GR}))},
 {s16:'One gene used as a barcode',mg:'All the genes in the sample',mt:'Genes that are being used',mb:'What actually comes out'},2);
v('kitch','As a kitchen','The same four tests, seen in a kitchen',760,()=>{
 const pl=(x,y,s)=>ov(x,y,62,20,'#fff','#8ba0a3',4)+ov(x,y-3,42,12,'#e8f0f0',null)+s;
 return bx(20,470,960,34,'#9a6a3e',null,6)+bx(50,504,900,120,'#c99763',null,4)
 +P('who',[182,330],mv(130,330,p('M-62 150V20C-62 -22 -34 -36 0 -36C34 -36 62 -22 62 20V150Z','#fff','#5d7a7c',4)+ov(0,-92,38,44,'#f0c29b','#9b6a45',3)+p('M-44 -118C-78 -130 -66 -188 -26 -176C-14 -204 30 -204 34 -176C70 -186 78 -132 44 -118Z','#fff','#5d7a7c',4)+ci(-13,-92,4,DK)+ci(13,-92,4,DK)+ln('M-12 -72Q0 -62 12 -72','#8a4a32',3.4)+bx(4,-6,54,34,TE,null,5)+ln('M12 5H48M12 16H38','#fff',4)))
 +P('book',[428,420],[0,1,2,3,4].map(i=>bx(286+i*30,336-(i%2)*18,26,134+(i%2)*18,GEN[i],'#0b2427',3,2)).join('')+mv(384,442,p('M0 14C-26 -4 -60 -4 -78 6V-44C-58 -54 -24 -54 0 -36C24 -54 58 -54 78 -44V6C60 -4 26 -4 0 14Z','#fffdf4','#7a5230',4)+ln('M0 -36V14M-62 -36H-16M-62 -22H-16M16 -36H62M16 -22H62','#b9a184',3),{s:.95}))
 +P('ord',[664,250],ln('M520 128H780','#4d6468',9)+[0,1,2].map(i=>mv(566+i*84,136,p('M-32 0H32V118L22 108L11 118L0 108L-11 118L-22 108L-32 118Z','#fffbe0','#8a7a40',3)+ln('M-20 30H20M-20 50H10M-20 70H16','#8a7a40',4))).join(''))
 +P('dish',[904,466],pl(690,452,'')+mv(690,436,ind(2.4))+pl(850,452,'')+mv(850,436,fa(4,1.9))+[668,712,836,866].map((x,i)=>ln(`M${x} 400C${x-10} 386 ${x+10} 374 ${x} 358`,'#9fb5b7',4)).join(''))
 +[[130,'16S rRNA','Who works here'],[345,'Metagenomics','All the recipes'],[610,'Metatranscriptomics','Orders sent in'],[872,'Metabolomics','Food served']].map(([x,a,b],i)=>C(x,672,a,{f:27,c:[RD,'#b06a00',VI,GN2][i],w:700})+C(x,712,b,{f:28})).join('')},
 {who:'16S: the name badge',book:'Metagenomics: every recipe',ord:'Metatranscriptomics: the orders',dish:'Metabolomics: what is served'});
topic('reads',['bact','kitch'],1,[
 ['b','{bact:s16}16S rRNA sequencing อ่านยีนเพียงตัวเดียวที่ใช้เป็นเหมือน barcode บอกว่าเป็นแบคทีเรียกลุ่มไหน','{bact:s16}16S rRNA sequencing reads a single gene that works like a barcode. It tells which bacteria are present.'],
 ['b','{bact:mg}Metagenomics หายีนทุกตัวของจุลชีพทุกชนิดในตัวอย่าง {bact:mt}Metatranscriptomics วัดว่ายีนไหนกำลังถูกใช้ และใช้มากน้อยเท่าไร','{bact:mg}Metagenomics finds all the genes of all the microbes in the sample. {bact:mt}Metatranscriptomics measures which genes are being expressed, and how much.'],
 ['b','{bact:mb}Metabolomics วัดสารที่ถูกสร้างออกมาจริง','{bact:mb}Metabolomics measures the molecules that are really made.'],
 ['n','{kitch:who}ลองนึกถึงครัว 16S คือป้ายชื่อคนทำงาน {kitch:book}metagenomics คือสูตรอาหารทั้งหมดที่มี {kitch:ord}metatranscriptomics คือใบสั่งอาหารที่เข้ามา {kitch:dish}และ metabolomics คือจานที่เสิร์ฟออกไป','{kitch:who}Think of a kitchen. 16S is the name badge, {kitch:book}metagenomics is every recipe on the shelf, {kitch:ord}metatranscriptomics is the orders that came in, {kitch:dish}and metabolomics is the food that leaves the kitchen.'],
 ['n','{kitch:all}การเทียบกับครัวและคำอธิบายเรื่อง barcode เพิ่มเข้ามาเพื่อช่วยให้เข้าใจ ไม่ได้มาจากในเล่ม','{kitch:all}The kitchen and the barcode were added here to help. They are not in the chapter.']]);

v('comp','Stool against plasma','Molecules show what the community does',800,()=>{
 const pk=(y,c,q)=>ln(`M250 ${y}H960`,DK,3.4)+q.map(([x,h])=>p(`M${x-11} ${y}L${x} ${y-h}L${x+11} ${y}Z`,c,null)).join('');
 const ch=(k,y,n,c,f)=>P(k,[905,y+16],bx(560,y-22,400,46,f,c,23,5)+T(566,y-34,n,{f:28,c,w:700}));
 return bx(0,0,300,420,'#fff1cf',null,0)+P('stl',[232,330],comm('abyabaeyb',36,70,220,310,84,9,{s:1.1})+C(140,44,'Stool',{f:34,w:700}))
 +[0,1,2,3,4,5,6,7,8,9].map(i=>bx(300,i*42,74,42,'#f2b49c','#b5654d',0,2.4)+ov(350,i*42+21,9,8,'#8a64a8','#4b2f6b',1.4)).join('')+C(462,44,'Gut wall',{f:28,c:GR})
 +ch('pla',116,'Plasma',RD,'#ffe0d8')+ch('lym',230,'Lymph',GN2,'#e2f3dc')+ch('csf',344,'Cerebrospinal fluid',BL,'#dcebfa')
 +[[116,0],[116,.5],[230,.25],[344,.7]].map(([y,o],i)=>run(`M200 ${150+i*50}C320 ${150+i*50} 420 ${y} 600 ${y}C740 ${y} 820 ${y} 940 ${y}`,2,7,j=>(i+j)%2?ind(1.4):fa(4,1.15),{o,fade:1})).join('')
 +P('pk1',[402,520],T(30,556,'In stool',{f:30,w:700})+pk(560,'#b06a00',[[300,40],[382,92],[470,30],[560,104],[660,54],[760,30],[860,80]]))+P('pk2',[402,690],T(30,724,'In plasma',{f:30,w:700})+pk(728,RD,[[330,54],[382,62],[520,84],[560,70],[700,36],[860,48],[920,70]]))
 +P('mat',[582,640],[382,560,860].map(x=>ln(`M${x} 572V652`,GN2,6,'stroke-dasharray="3 12"')).join('')+H('mat',[582,640],[382,560,860].map(x=>bx(x-22,440,44,296,'#2a7a4b22',GN2,10,4)).join('')))
 +C(610,776,'Same peak in both: it probably crossed from the gut',{f:27,c:GN2})},
 {stl:'Metabolites made in the sample',pla:'Plasma',lym:'Lymph',csf:'Cerebrospinal fluid',pk1:'The molecules found in stool',pk2:'The molecules found in blood',mat:'Matching molecules probably crossed over'},3);
v('inst','The instruments','How three instruments tell molecules apart',800,()=>{
 const cap=(y,a,b)=>T(28,y,a,{f:32,w:700,c:TE})+T(28,y+38,b,{f:26,c:GR});
 return P('mal',[930,170],cap(46,'MALDI-TOF','a laser frees the ions; small ones land first')+bx(120,120,760,84,'#eef6f7','#4d6468',12,4)+bx(120,132,20,60,'#4d6468',null,3)+ln('M40 236L128 172',RD,7)+ci(34,240,15,RD)+bx(880,112,34,100,OR,'#7a3a00',6,3)
 +[[9,'#62b7a8',2.4,146],[15,'#e2a93b',3.6,162],[22,'#9a74c4',5.4,178]].map(([r,c,t,y])=>`<g>${ci(0,0,r,c,'#0b2427',2)}<animateMotion path="M150 162H862" dur="5.4s" keyPoints="0;1;1" keyTimes="0;${R(t/5.4*100)/100};1" calcMode="linear" repeatCount="indefinite"/></g>`).join(''))
 +P('hpl',[786,460],cap(300,'High-pressure liquid chromatography','liquid pushes the mixture through a packed column')+ar('M40 420H112',BL,9)+bx(130,376,700,88,'#dcebfa','#4d6468',16,4)+spread(120,142,386,676,68,19,4).map(([x,y])=>ci(x,y,6,'#fff','#9db9cf',1.6)).join('')+[['#62b7a8',740],['#e2a93b',520],['#9a74c4',320]].map(([c,x])=>`<g>${bx(-22,380,44,80,c,null,6,0,'opacity=".85"')}<animateMotion path="M160 0H${x}" dur="6s" keyPoints="0;1;1" keyTimes="0;.8;1" calcMode="linear" repeatCount="indefinite"/></g>`).join('')+ln('M830 420H900',BL,8)+bx(900,384,56,72,OR,'#7a3a00',6,3))
 +P('gc',[640,740],cap(552,'Gas chromatography','gas carries the vapor through a long coil in an oven')+bx(300,618,430,160,'#fff0dc',OR,14,4)+Array.from({length:9},(_,i)=>ov(360+i*38,698,24,58,'none','#7a5230',5)).join('')+ar('M190 698H330','#5d7a7c',8)+ln('M690 698H850','#5d7a7c',7)+bx(850,662,56,72,OR,'#7a3a00',6,3)+[['#62b7a8',3.2],['#e2a93b',4.4],['#9a74c4',5.8]].map(([c,t])=>`<g>${ci(0,0,10,c,'#0b2427',2)}<animateMotion path="M200 698H340L372 648L400 748L428 648L456 748L484 648L512 748L540 648L568 748L596 648L624 748L664 698H842" dur="6s" keyPoints="0;1;1" keyTimes="0;${R(t/6*100)/100};1" calcMode="linear" repeatCount="indefinite"/></g>`).join(''))},
 {mal:'Ions race down a tube',hpl:'Molecules travel at different speeds',gc:'The same idea, carried by gas'},1.6);
topic('metab',['comp','inst'],1,[
 ['b','{comp:stl}การรู้ว่ามีใครและมียีนอะไร ยังไม่ได้บอกว่าชุมชนทำอะไรจริง มีเพียง metabolomics ที่วัดผลผลิตได้โดยตรง','{comp:stl}Knowing who is there and which genes they hold does not show what the community really does. Only metabolomics measures its output.'],
 ['b','{comp:pk1}วิธีคือเทียบ metabolite ในตัวอย่าง เช่น อุจจาระ ปัสสาวะ หรือสารคัดหลั่งจากปอด {comp:pk2}กับที่พบใน plasma, {comp:lym}lymph {comp:csf}หรือ cerebrospinal fluid','{comp:pk1}The method is to compare the metabolites in a sample, such as feces, urine or lung secretions, {comp:pk2}with those in plasma, {comp:lym}lymph {comp:csf}or cerebrospinal fluid.'],
 ['n','{comp:mat}ถ้าพบสารตัวเดียวกันทั้งสองฝั่ง แสดงว่าสารจากจุลชีพน่าจะข้ามเข้าร่างกายและออกฤทธิ์ที่อื่นได้','{comp:mat}A molecule found on both sides has probably crossed into the body, where it can act far from the gut.'],
 ['n','{inst:mal}เครื่องมือที่ใช้ เช่น MALDI-TOF ซึ่งแยกสารจากเวลาที่ ion ใช้วิ่งผ่านท่อ, {inst:hpl}high-pressure liquid chromatography {inst:gc}และ gas chromatography','{inst:mal}Instruments include MALDI-TOF, which sorts ions by the time they need to fly down a tube, {inst:hpl}high-pressure liquid chromatography {inst:gc}and gas chromatography.'],
 ['n','{inst:all}ในเล่มบอกแค่ชื่อเครื่องมือ หลักการทำงานและข้อสังเกตเรื่องสารที่พบทั้งสองฝั่ง เพิ่มเข้ามาเพื่อช่วยให้เข้าใจ','{inst:all}The chapter only names the instruments. How they work, and the remark about molecules found on both sides, were added here.']]);

v('ord','Ordination plot','Many numbers become one dot',760,()=>{
 const g=rng(12),hue=['#e8f3f2','#bfe0dc','#7fbdb8','#3a8d8b','#0e5a60'],pat={h:[4,3,4,2,3,1,0,1,0,1],d:[1,0,1,2,0,3,4,3,4,2]},ord='hdhhddhdhddh',P1=[[640,190],[720,150],[690,250],[770,220],[620,270],[730,300]],P2=[[800,420],[880,390],[860,480],[790,510],[920,450],[840,560]];let a=0,b=0;
 const tb=[...ord].map((k,i)=>pat[k].map((v,j)=>bx(70+j*32,120+i*42,30,38,hue[Math.max(0,Math.min(4,v+(g()>.82?(g()>.5?1:-1):0)))],null,3)).join('')).join('');
 const ds=[...ord].map((k,i)=>{const[x,y]=k==='h'?P1[a++]:P2[b++];return`<g transform="translate(${430} ${139+i*42})"><g class="s-to" style="--dx:${x-430}px;--dy:${y-139-i*42}px;--t:1.5s">${ci(0,0,14,k==='h'?GN2:RD,'#fff',3)}</g></g>`}).join('');
 return P('tab',[330,560],C(228,76,'Each row is one sample',{f:29,w:700})+tb+C(228,664,'Each column is one microbe',{f:27,c:GR})+C(228,700,'darker = more of it',{f:25,c:GR}))
 +ln('M540 90V640H980',DK,4)+C(760,684,'Two axes built from all the columns',{f:27,c:GR})
 +P('clu near dis',[752,232],ds)+P('near',[752,232],A('near dis',ov(695,226,120,116,'#2a7a4b18',GN2,4,'stroke-dasharray="10 9"')+T(566,86,'Healthy',{f:31,c:GN2,w:700})))+P('dis',[900,528],A('near dis',ov(850,468,112,130,'#b0152a16',RD,4,'stroke-dasharray="10 9"')+E(984,322,'Disease',{f:31,c:RD,w:700})))},
 {tab:'A large table of numbers','clu':'Every sample becomes a dot',near:'Similar samples lie close together',dis:'One disease, one cluster'});
topic('ord',['ord'],1,[
 ['b','{ord:tab}งานวิจัยหนึ่งชิ้นได้ข้อมูลเป็นตารางใหญ่ แต่ละตัวอย่างมีตัวแปรจำนวนมาก สมองคนดูทั้งหมดพร้อมกันไม่ได้','{ord:tab}One study gives a huge table, with many variables for each sample. Nobody can take it in at once.'],
 ['b','{ord:clu}Ordination plot ย่อตัวแปรทั้งหมดของหนึ่งตัวอย่างให้เหลือหนึ่งจุด บนภาพสองหรือสามมิติ','{ord:clu}An ordination plot squeezes all the variables of one sample into a single dot, in two or three dimensions.'],
 ['b','{ord:near}จุดที่อยู่ใกล้กันแปลว่าชุมชนคล้ายกัน {ord:dis}จึงเห็นได้ว่าโรคหนึ่งสัมพันธ์กับแบคทีเรียกลุ่มใด','{ord:near}Dots that lie close together have similar communities, {ord:dis}so the plot shows which bacteria go with a given disease.'],
 ['n','{ord:dis}แต่ภาพนี้บอกได้แค่ว่าอะไรอยู่คู่กับอะไร ไม่ได้บอกว่าอะไรทำให้เกิดอะไร ซึ่งเป็นเรื่องของหัวข้อถัดไป','{ord:dis}It only shows what goes with what. It does not show what causes what, which is the next question.']]);
// ---------- 3 Association or cause ----------
const two=(x,y,X,Y,c=MID,o={})=>{const l=Math.hypot(X-x,Y-y),a=(X-x)/l,b=(Y-y)/l,n=9;return ar(`M${R(x-b*n)} ${R(y+a*n)}L${R(X-b*n)} ${R(Y+a*n)}`,c,6)+ar(`M${R(X+b*n)} ${R(Y-a*n)}L${R(x+b*n)} ${R(y-a*n)}`,c,6)+run(`M${R(x-b*n)} ${R(y+a*n)}L${R(X-b*n)} ${R(Y+a*n)}`,2,2.8,ci(0,0,8,'#ffd23f','#7a5300',2),{fade:1})+run(`M${R(X+b*n)} ${R(Y-a*n)}L${R(x+b*n)} ${R(y-a*n)}`,2,2.8,ci(0,0,8,'#ff9a3d','#7a3a00',2),{o:.5,fade:1})};
v('f1','The interactome','Microbes and host, shifting with time',860,()=>{
 const ms=(x,y,ks,c,sd)=>ci(x,y,66,'#fff',c,5)+comm(ks,x-46,y-46,92,92,40,sd,{s:.86,ok:inC(x,y,46)});
 const hub=(x,y,c)=>ci(x,y,70,'#fdebdc',c,5)+mv(x,y+6,man(.72,'#4b8f94'));
 return P('time',[610,176],p('M60 196C260 120 420 250 620 170C760 116 860 130 930 150','none','#c9d6d4',46)+ln('M60 196C260 120 420 250 620 170C760 116 860 130 930 150','#fff',3.4,'stroke-dasharray="16 14"')+head(968,160,.32,'#9db3b1',22)+run('M60 196C260 120 420 250 620 170C760 116 860 130 930 150',1,9,ci(0,0,13,OR,'#fff',4)))
 +P('soc',[252,120],mv(205,76,p('M-44 0L0 -40L44 0V46H-44Z','#fff',TE,5)+bx(-12,12,24,34,OR,null,3)+bx(-34,6,14,14,'#ffd23f',null,2)+bx(20,6,14,14,'#ffd23f',null,2)))+T(270,62,'Social determinants|of health',{f:27})
 +P('abx',[634,96],mv(600,66,`<g transform="rotate(-32)">${bx(-42,-16,84,32,'#fff',RD,16,4)}<path d="M0 -14H26A14 14 0 0 1 26 14H0Z" fill="${RD}"/></g>`))+T(656,54,'Antibiotics,|global travel',{f:27})+mv(884,62,p('M0 -44C6 -44 8 -32 8 -18L46 6V15L8 5L6 28L18 37V44L0 38L-18 44V37L-6 28L-8 5L-46 15V6L-8 -18C-8 -32 -6 -44 0 -44Z','#5a8fd0','#1c3f7a',3),{r:62})
 +P('mem',[404,272],T(212,290,'Ecologic memory of the microbiome',{f:27,c:GD,w:700})+ar('M690 281L850 281',GD,7))
 +P('A',[272,640],C(230,362,'A   At first',{f:32,w:700,c:TE})+two(192,500,268,500)+two(146,566,192,648)+two(314,566,268,648)+ms(118,500,'aby',GN2,3)+ms(342,500,'bae',GN2,9)+hub(230,720,OR)+C(230,826,'Host',{f:30,w:700}))
 +C(118,418,'Microbe',{f:28})+C(342,418,'Microbe',{f:28})
 +P('B',[790,640],C(742,362,'B   After years of exposure',{f:32,w:700,c:TE})+two(694,500,790,500)+two(646,566,696,648)+two(838,566,788,648)+hub(742,720,OR))
 +P('nor',[660,508],ms(618,500,'aybab',GN2,5))+P('pat',[908,508],ms(866,500,'epep',RD,8))
 +C(618,418,'Normal',{f:28,c:GN2})+C(866,418,'Pathogenic',{f:28,c:RD})+P('hos',[846,756],T(826,712,'Genetics|Immunity',{f:29,w:700,c:OR}))+C(742,826,'Host',{f:30,w:700})},
 {time:'Time and exposure',soc:'Social determinants of health',abx:'Antibiotics, global travel',mem:'The microbiome keeps a memory',A:['A: every link runs both ways',null,null,'0 330 480 530'],B:['B: a three-way conversation',null,null,'490 330 510 530'],nor:'Normal microbiota',pat:'Pathogenic microbiota',hos:'Host genetics and immunity'},2.2);
topic('inter',['f1'],'Figure 24.1',[
 ['b','{f1:A}จุลชีพคุยกันเองและคุยกับ host อยู่ตลอดเวลา และทุกเส้นเป็นสองทาง เครือข่ายนี้เรียกว่า interactome','{f1:A}Microbes talk with one another and with the host all the time, and every link runs both ways. This network is called the interactome.'],
 ['b','{f1:time}ความสัมพันธ์นี้ไม่คงที่ {f1:soc}เมื่อเวลาผ่านไป social determinants of health {f1:abx}การได้ antibiotic และการเดินทางไปทั่วโลก จะค่อย ๆ เปลี่ยนมัน','{f1:time}The network is not fixed. {f1:soc}As time passes, social determinants of health, {f1:abx}antibiotic exposure and global travel slowly change it.'],
 ['n','{f1:mem}ชุมชนจุลชีพเก็บร่องรอยของสิ่งที่เคยเจอไว้ ในเล่มเรียกว่า ecologic memory','{f1:mem}The community keeps a trace of what it has met, which the authors call its ecologic memory.'],
 ['b','{f1:nor}ทั้งจุลชีพปกติ {f1:pat}และเชื้อก่อโรคสื่อสารถึงกันได้ แล้วร่วมกันกระทบพฤติกรรมของ host {f1:hos}ขณะที่พันธุกรรมและภูมิคุ้มกันของ host ก็กำหนดองค์ประกอบและหน้าที่ของจุลชีพกลับ','{f1:nor}Normal microbes {f1:pat}and pathogens signal to each other, and together they influence the host. {f1:hos}In return, the genetics and immunity of the host shape which microbes live there and what they do.'],
 ['n','{f1:B}เพราะทุกอย่างกระทบกันหลายทิศ การวิเคราะห์ microbiome ครั้งเดียวจึงแทบไม่เคยพิสูจน์ได้ว่าเชื้อหรือยีนตัวเดียวเป็นสาเหตุ','{f1:B}Because everything acts in many directions, a single microbiome analysis can rarely prove that one organism or one gene is the cause.']]);

v('thr','Three readings','One finding, three possible stories',800,()=>{
 const mb=(x,y)=>ci(x,y,56,'#fff',VI,5)+mv(x-14,y-10,mic.e(),{s:1.05})+mv(x+12,y+18,mic.e(),{s:1.05,r:40}),dz=(x,y)=>ci(x,y,56,'#fff',RD,5)+mv(x,y+4,man(.52,'#c98a80',{k:'#d9d0a0'}));
 const row=(k,y,n,s,q)=>P(k,q,bx(30,y-84,940,168,'#fff','#c9dedc',18,3)+T(56,y-44,n,{f:29,w:700,c:TE})+s);
 return P('fnd',[546,136],mb(250,78)+dz(640,78)+ln('M312 78H578',DK,6,'stroke-dasharray="4 14"')+C(446,54,'found together',{f:29,w:700}))
 +row('a',268,'1',mb(250,268)+dz(640,268)+ar('M316 268L566 268',GN2,10)+T(752,260,'The microbe|causes it',{f:28,c:GN2}),[560,296])
 +row('b',458,'2',mb(250,458)+dz(640,458)+ar('M574 458L324 458',OR,10)+T(752,450,'The disease|changes it',{f:28,c:OR}),[352,488])
 +row('c',668,'3',mb(250,680)+dz(640,680)+mv(446,632,`<g transform="rotate(-28)">${bx(-44,-17,88,34,'#fff',BL,17,4)}<path d="M0 -15H27A15 15 0 0 1 27 15H0Z" fill="${BL}"/></g>`)+ar('M392 648L322 664',BL,9)+ar('M500 648L568 664',BL,9)+T(752,672,'A drug or diet|moves both',{f:28,c:BL}),[478,650])},
 {fnd:'What the analysis shows',a:'The microbe causes the disease',b:'The disease changes the microbe',c:'Something else drives both'});
topic('assoc',['thr'],1,[
 ['b','{thr:fnd}สมมติพบว่าผู้ป่วยโรคหนึ่งมีเชื้อตัวหนึ่งเยอะกว่าปกติ สิ่งที่รู้มีแค่ว่าสองอย่างนี้พบร่วมกัน','{thr:fnd}Suppose patients with a disease carry more of one microbe. All we know is that the two are found together.'],
 ['b','{thr:a}เชื้ออาจทำให้เกิดโรค {thr:b}หรือโรคอาจทำให้เชื้อเปลี่ยนไป {thr:c}หรือมีอย่างอื่น เช่น ยาหรืออาหาร ที่เปลี่ยนทั้งสองอย่างพร้อมกัน','{thr:a}The microbe may cause the disease, {thr:b}the disease may change the microbe, {thr:c}or something else, such as a drug or a diet, may move both.'],
 ['n','{thr:all}ข้อมูลจากการ sequencing อย่างเดียวแยกสามกรณีนี้ไม่ออก ต้องทำการทดลองที่ออกแบบมาเพื่อตอบเรื่องสาเหตุโดยเฉพาะ','{thr:all}Sequencing alone cannot tell these three apart. That takes an experiment designed to test cause.'],
 ['n','{thr:fnd}การแบ่งเป็นสามกรณีเพิ่มเข้ามาเพื่อช่วยให้เข้าใจ ในเล่มเขียนแค่ว่าความสัมพันธ์ไม่ใช่สาเหตุ','{thr:fnd}The three readings were added here to help. The chapter itself only says that association is not causation.']]);

v('ms','The twin study','Stool from a twin with multiple sclerosis',800,()=>{
 const br=(x,y,s,l)=>mv(x,y,p(loop([[-46,8],[-40,-22],[-14,-38],[18,-36],[42,-16],[46,10],[28,24],[-26,26]]),'#f3c6bd','#a8604f',3)+ln('M-30 -10C-16 -24 -8 -6 4 -20M-22 10C-6 -2 8 14 24 0M12 -24C26 -18 30 -4 38 2','#c9806f',3)+(l?[[-22,-14],[10,-6],[26,10],[-8,12]].map(([x,y])=>ov(x,y,8,6,'#fff','#8e1c22',2.6)).join(''):''),{s});
 const t=(x,c)=>mv(x,214,man(1.9,c));
 return P('twn',[322,262],t(150,'#4b8f94')+t(290,'#4b8f94')+ln('M176 150H264',GD,4,'stroke-dasharray="4 10"')+C(220,396,'34 monozygotic twins',{f:29,w:700})+C(220,432,'same genes',{f:27,c:GR}))
 +P('sck',[486,176],br(450,120,1.25,1)+ln('M318 78L390 96',GR,3)+T(384,204,'only one has|multiple sclerosis',{f:28,c:RD}))
 +P('stl',[700,176],ar('M610 132H654',GR,8)+mv(690,130,tub('#8a5a2e',1.35))+C(690,222,'stool',{f:28}))
 +ar('M726 132C850 140 880 260 850 400',OR,9,{d:1})+P('mou',[784,556],mv(700,520,mouse(1.5))+C(700,612,'Mouse model of MS',{f:28}))+T(876,250,'transfer',{f:28,c:OR,w:700})
 +ar('M560 540H470',RD,9)+P('dis',[330,574],mv(290,546,mouse(1.5),{r:7})+C(270,640,'The disease appears',{f:30,c:RD,w:700}))
 +P('mean',[880,756],bx(40,676,920,92,'#fff1dc',OR,16,4)+C(500,732,'Same genes, different stool: the community carried the disease',{f:29,w:700}))},
 {twn:'Twins with the same genes',sck:'One twin is affected',stl:'Stool of the affected twin',mou:'A mouse model of the disease',dis:'The mouse copies the disease',mean:'The step beyond association'});
topic('ms',['ms'],1,[
 ['b','{ms:twn}ตัวอย่างที่ดีคือ multiple sclerosis นักวิจัยดูอุจจาระของฝาแฝดไข่ใบเดียวกัน 34 ราย {ms:sck}ที่คนหนึ่งเป็นโรคแต่อีกคนไม่เป็น','{ms:twn}Multiple sclerosis is a good example. Researchers examined the stool of 34 monozygotic twins {ms:sck}in whom one had the disease and the other did not.'],
 ['b','{ms:stl}เมื่อนำอุจจาระของแฝดคนที่ป่วย {ms:mou}ใส่ให้หนูที่เป็น mouse model ของโรคนี้ {ms:dis}หนูแสดงอาการแบบเดียวกับโรค เรียกว่า phenocopy','{ms:stl}When stool from the affected twin {ms:mou}was given to a mouse model of multiple sclerosis, {ms:dis}the mice showed the features of the disease. This is called phenocopying.'],
 ['n','{ms:mean}แฝดมียีนเหมือนกัน จึงตัดเรื่องพันธุกรรมออกไปได้มาก และการย้ายทั้งชุมชนแล้วโรคตามไปด้วย ใกล้คำว่าสาเหตุกว่าการนับเชื้ออย่างเดียว','{ms:mean}Twins share their genes, so genetics is largely ruled out. If the disease moves with the whole community, that is much closer to cause than counting microbes.'],
 ['n','{ms:dis}แพทย์หากลไกและการรักษาของโรคนี้มาหลายสิบปีแต่ยังไม่ได้คำตอบ ส่วนหนึ่งของคำตอบอาจอยู่ในลำไส้','{ms:dis}The mechanism and treatment of this disease have escaped doctors for decades. Part of the answer may lie in the gut.']]);

// bowel wall cut along its length: mucosa next to the lumen, submucosa that holds the sutures, muscle, serosa
v('ana','How a leak starts','What bacteria can do to a well-made anastomosis',800,()=>{
 const cp='all wall suture ok',cut='enz mmp',lk='leak',band=(y,h,f,x0=0,x1=1000)=>bx(x0,y,x1-x0,h,f,null,0);
 const L=(a,b)=>band(300,46,'#f0a893',a,b)+band(346,96,'#fbeee2',a,b)+band(442,92,'#c9685a',a,b)+band(534,16,'#f3d9c4',a,b)+Array.from({length:Math.floor((b-a)/26)},(_,i)=>ln(`M${a+13+i*26} 304V340`,'#c9705c',3)).join('')+ln(`M${a} 466H${b}M${a} 490H${b}M${a} 514H${b}`,'#a8483a',3.4);
 const col=(full)=>Array.from({length:11},(_,i)=>{const y=354+i*8;return full?ln(`M350 ${y}C430 ${y-10+(i%3)*8} 560 ${y+10-(i%3)*8} 650 ${y}`,'#c98f6a',5):ln(`M350 ${y}C390 ${y-6} 430 ${y+4} ${452+(i*13)%30} ${y+2}M650 ${y}C610 ${y+6} 580 ${y-4} ${548-(i*17)%30} ${y-2}`,'#c98f6a',5)}).join('');
 const enz=(x,y,r)=>mv(x,y,p('M0 0L22 -13A26 26 0 1 0 22 13Z','#ef8240','#7a2f08',3)+ci(-4,-12,3.6,'#fff'),{r});
 return bx(0,0,1000,300,'#fff1cf',null,0)+T(26,46,'Inside the bowel',{f:29,c:GR})+P('bug',[330,196],comm('eppeepe',80,90,320,160,92,6,{s:1.25})+comm('pepe',600,90,300,150,110,9,{s:1.25}))
 +A(cp+' '+cut+' bug',L(0,1000))+A(lk,L(0,470)+L(530,1000)+p('M470 300L486 420L470 550H530L514 420L530 300Z','#8a5a2e',null)+p('M462 550C420 620 440 700 500 712C566 704 580 620 538 550Z','#8a5a2e',null,0,'opacity=".85"')+[[420,650],[590,668],[450,716],[574,712]].map(([x,y])=>ci(x,y,10,'#8a5a2e')).join(''))
 +P('ok',[640,404],A(cp+' bug',col(1)))+P('enz',[604,420],A('enz mmp',col(0)+[[470,372,0],[530,396,180],[482,424,20]].map(([x,y,r],i)=>`<g>${enz(x,y,r)}${tf('translate',['0 0',`${i%2?-9:9} 0`,'0 0'],1.1+i*.2)}</g>`).join('')))
 +P('mmp',[784,410],A('mmp',ov(700,390,46,30,'#fff',VI,4)+C(700,400,'MMP9',{f:26,c:VI,w:700})+run('M656 390L560 396',3,1.8,ci(0,0,6,VI),{fade:1})))
 +P('wall',[196,410],T(26,404,'Submucosa: collagen',{f:28,c:'#8a5a2e',w:700}))+T(26,500,'Muscle',{f:28,c:'#fff',w:700})
 +P('suture',[538,500],ln('M500 300V550','#8f4632',4,'stroke-dasharray="8 7"')+ln('M452 560C452 380 548 380 548 560M452 560C470 580 530 580 548 560','#1f5fa8',7)+ln('M500 574L480 606M500 574L522 606','#1f5fa8',6))
 +P('leak',[560,650],A(lk,T(610,660,'Leak',{f:40,c:RD,w:700})))+A(cp+' bug',T(26,660,'Good blood supply, no tension, well sutured',{f:30,c:GN2,w:700}))+A(cut,T(26,660,'Collagenase cuts the collagen that holds the join',{f:30,c:OR,w:700}))
 +T(26,770,'Wall drawn along its length, not to scale',{f:25,c:GR})},
 {bug:'E. faecalis and P. aeruginosa',wall:'The layer that holds sutures',suture:'A well-made join',ok:'Collagen bridges the join',enz:'Collagenase from the bacteria',mmp:'MMP9 is switched on',leak:'The join opens'},.6);
topic('leak',['ana'],1,[
 ['b','{ana:suture}รอยต่อลำไส้ที่เย็บดี เลือดเลี้ยงดี และไม่ตึง ควรจะหาย {ana:ok}เพราะ collagen ช่วยยึดสองปลายเข้าหากัน','{ana:suture}An anastomosis that is well made, has a good blood supply and is under no tension should heal, {ana:ok}because collagen holds the two ends together.'],
 ['b','{ana:bug}แต่กลุ่มผู้เขียนพบว่า Enterococcus faecalis และ Pseudomonas aeruginosa ในลำไส้ {ana:enz}สร้าง collagenase ได้ เอนไซม์นี้ตัด collagen','{ana:bug}The authors found that Enterococcus faecalis and Pseudomonas aeruginosa from the gut {ana:enz}can make collagenase, an enzyme that cuts collagen.'],
 ['n','{ana:mmp}E. faecalis ยังเปลี่ยน MMP9 ของ host ให้อยู่ในสภาพที่ทำงานได้ จึงช่วยกันย่อยเนื้อเยื่อ','{ana:mmp}E. faecalis also turns the MMP9 of the host into its active form, which adds to the damage.'],
 ['b','{ana:leak}ในหนู ผลคือ anastomotic leak ทั้งที่เทคนิคผ่าตัดไม่ได้ผิดพลาด','{ana:leak}In mice the result is an anastomotic leak, even though nothing was wrong with the technique.'],
 ['n','{ana:wall}ชื่อชั้นของผนังลำไส้ในภาพเพิ่มเข้ามาเพื่อช่วยให้เข้าใจ submucosa คือชั้นที่รับแรงไหมเย็บ','{ana:wall}The layers of the bowel wall were added to the picture to help. The submucosa is the layer that holds the sutures.']]);

v('gfm','Human stool, germ-free mice','The experiment that allows the word cause',800,()=>{
 const bub=(x,y)=>p(`M${x-150} ${y+76}V${y-20}C${x-150} ${y-130} ${x+150} ${y-130} ${x+150} ${y-20}V${y+76}Z`,'#e6f1fb','#5a8fd0',5)+ln(`M${x-118} ${y-22}C${x-112} ${y-66} ${x-84} ${y-82} ${x-60} ${y-88}`,'#fff',8);
 const tb=(x,y,lk)=>bx(x-84,y-28,168,56,'#eba896','#a9523f',0,4)+bx(x-86,y-13,172,26,'#8a5a2e',null,0,0,'opacity=".3"')+ln(`M${x} ${y-32}V${y+32}`,BL,6,'stroke-dasharray="8 7"')+(lk?p(`M${x-11} ${y+26}H${x+11}L${x+20} ${y+66}H${x-20}Z`,'#8a5a2e',null)+ci(x-12,y+80,7,'#8a5a2e')+ci(x+9,y+86,6,'#8a5a2e'):'');
 const row=(k,y,c,n,lk,q)=>P(k,q,mv(96,y,man(1.35,lk?'#c98a80':'#6fb08a'))+T(40,y-140,n,{f:29,w:700,c})+ar(`M152 ${y}H214`,GR,8)+mv(250,y,tub('#8a5a2e',1.3))+ar(`M286 ${y}H352`,c,8)+bub(520,y)+mv(512,y+42,mouse(1.15)))+P(k+'2',[866,y+30],ar(`M690 ${y}H748`,c,8)+tb(860,y,lk)+C(860,y-60,lk?'Poor healing':'Good healing',{f:32,c,w:700}));
 return row('lk',206,RD,'Patients whose anastomosis leaked',1,[588,268])+row('hl',566,GN2,'Patients who healed',0,[588,628])+C(520,328,'Germ-free mouse',{f:27,c:BL})+C(520,690,'Germ-free mouse',{f:27,c:BL})+C(500,770,'Only the stool differs, so the stool made the difference',{f:29,w:700})},
 {lk:'Stool from patients who leaked',lk2:'Healing follows the donor',hl:'Stool from patients who healed',hl2:'Healing follows the donor'});
v('net','One target or the whole','One target, or the whole network',760,()=>{
 const n=[[620,180],[760,142],[900,190],[598,320],[746,300],[894,350],[640,460],[780,486],[908,514]],e=[[0,1],[1,2],[0,3],[0,4],[1,4],[2,4],[2,5],[3,4],[4,5],[3,6],[4,6],[4,7],[5,7],[5,8],[6,7],[7,8],[1,5],[3,7]],K=['a','e','m','b','h','y','p','a','m'];
 return P('one',[300,420],bx(40,80,400,500,'#fff','#c9dedc',18,3)+C(240,60,'One target',{f:34,w:700,c:GR})+p('M120 340C120 300 170 300 180 330H300C310 300 360 300 360 340V420H120Z','#f2b49c','#b5654d',4)+p('M196 214H284L272 330H208Z','#62b7a8','#174f4b',4)+ar('M240 126V196',BL,9)+C(240,520,'one drug, one receptor',{f:28}))
 +P('web',[776,330],bx(540,80,430,500,'#fff',GN2,18,4)+C(755,60,'The whole network',{f:34,w:700,c:GN2})+e.map(([a,b],i)=>ln(`M${n[a]}L${n[b]}`.replace(/,/g,' '),'#9fc3bf',4)+(i%2?run(`M${n[a]}L${n[b]}`.replace(/,/g,' '),1,2.4+i%4*.4,ci(0,0,6,OR)):'')).join('')+n.map(([x,y],i)=>ci(x,y,38,'#fff',TE,4)+(K[i]==='h'?mv(x,y+2,man(.36)):K[i]==='m'?mv(x,y,mac(i===2?1:2,.42)):M(K[i],x,y,{s:.95}))).join(''))
 +C(240,630,'finds a part',{f:28,c:GR})+C(755,630,'strains, species, kingdoms, together',{f:28,c:GN2})+C(500,716,'The whole is greater than the sum of its parts',{f:33,w:700})},
 {one:'Search for a single drug target',web:'Study all the links together'},1.1);
topic('stool',['gfm','net'],1,[
 ['b','{gfm:lk}ขั้นต่อมาใช้อุจจาระของคน ทีมของ Hajjar นำ whole stool จากผู้ป่วยที่เกิด anastomotic leak {gfm:hl}และจากผู้ป่วยที่รอยต่อหายดี ไปใส่ให้หนู germ-free','{gfm:lk}The next step used human stool. Hajjar and colleagues took whole stool from patients who had an anastomotic leak, {gfm:hl}and from patients who healed, and gave it to germ-free mice.'],
 ['b','{gfm:lk2}การหายของรอยต่อในหนูเดินตามผู้ให้อุจจาระ {gfm:hl2}ถึงตอนนี้จึงพูดได้ว่าจุลชีพในลำไส้มีผลเชิงสาเหตุต่อการหายของรอยต่อในคน','{gfm:lk2}The healing of the mice followed the donor. {gfm:hl2}Only then was it possible to claim that the gut microbiota has a causal role in human anastomotic healing.'],
 ['n','{net:web}เกณฑ์ของคำว่าสาเหตุจึงสูง การทดลองอาจต้องดูทั้งระบบ ข้าม strain, species และ kingdom คือทั้ง host และจุลชีพ','{net:web}So the bar for cause is high. Experiments may need to look at the whole system, across strains, species and kingdoms, host and microbe together.'],
 ['n','{net:one}แนวคิดนี้ต่างจากแบบเดิมที่ค้นหา receptor ตัวเดียวแล้วทำยาไปจับ','{net:one}This departs from the usual approach, which looks for one receptor and designs one drug for it.']]);
// ---------- 4 The whole organism ----------
v('holo','Hologenome','Host and microbes as one unit of evolution',820,()=>{
 const st=(ph,c)=>Array.from({length:19},(_,i)=>{const x0=60+i*46.5,f=x=>650+46*Math.sin((x-60)/88+ph),q=[0,1,2,3,4].map(j=>x0+j*11.6);return ln('M'+q.map(x=>`${R(x)} ${R(f(x))}`).join('L'),c(i),14)}).join('');
 return P('one',[748,470],ov(500,300,330,280,'#fff',OR,6,'stroke-dasharray="18 13"')+T(800,72,'One unit',{f:34,w:700,c:OR}))
 +P('hst',[566,226],mv(500,322,body({f:'#f3d6c0',s:'#b98f74'}),{s:.8}))
 +P('mic',[552,350],mv(500,330,colon(.3))+[[500,112,'e'],[486,128,'f'],[474,206,'b'],[526,212,'p'],[458,300,'a'],[500,300,'b'],[540,304,'a'],[474,336,'y'],[528,336,'a'],[500,350,'b'],[412,300,'e'],[590,240,'e'],[500,386,'a']].map(([x,y,k],i)=>wob(i,M(k,x,y,{s:.62,r:i*41}))).join('')+[[250,220,'a'],[230,300,'b'],[262,380,'y'],[748,220,'e'],[772,300,'a']].map(([x,y,k],i)=>wob(i+4,M(k,x,y,{s:1.15,r:i*31}))).join(''))
 +P('dna',[846,694],Array.from({length:30},(_,i)=>{const x=74+i*29.4,a=650+46*Math.sin((x-60)/88),b=650+46*Math.sin((x-60)/88+Math.PI);return ln(`M${R(x)} ${R(a)}V${R(b)}`,'#c5d3d1',4)}).join('')+st(0,()=>'#c9473f')+st(Math.PI,i=>GEN[i%8]))
 +T(60,766,'Host genome',{f:29,c:RD,w:700})+E(940,766,'Genomes of all its microbes',{f:29,c:GN2,w:700})+C(500,806,'together: the hologenome',{f:28})},
 {one:'One evolutionary unit',hst:'The eukaryotic host',mic:'All its associated microbes',dna:'Two sets of genes, one hologenome'},1);
topic('holo',['holo'],1,[
 ['b','{holo:one}ทฤษฎี hologenome มองว่าหน่วยของวิวัฒนาการไม่ใช่ตัวเราคนเดียว {holo:hst}แต่คือ host {holo:mic}รวมกับจุลชีพทั้งหมดที่อยู่ด้วยกัน','{holo:one}The hologenome theory says that the unit of evolution is not the body alone. {holo:hst}It is the host {holo:mic}together with all its microbes.'],
 ['b','{holo:dna}ยีนสองชุดนี้ทำงานคู่กัน ผลรวมจึงมากกว่าเอาแต่ละส่วนมาบวกกัน','{holo:dna}The two sets of genes work side by side, and the whole is greater than the sum of its parts.'],
 ['n','{holo:mic}หลักฐานเพิ่มขึ้นเรื่อย ๆ ว่าจุลชีพมีส่วนใน physiology สุขภาพ และโรคของ host','{holo:mic}The known contributions of microbes to human physiology, health and disease keep growing.'],
 ['n','{holo:one}สำหรับศัลยแพทย์ แปลว่าเราผ่าตัดทั้งคนและชุมชนจุลชีพของเขาไปพร้อมกัน','{holo:one}For a surgeon this means that every operation is done on a person and on that person’s microbes at the same time.']]);

v('crowd','One dose for all','Everyone gets the same dose',800,()=>{
 const g=rng(9),rk=[17,44,71],pos=Array.from({length:100},(_,i)=>[64+(i%20)*45.900,150+Math.floor(i/20)*98]);
 return C(500,48,'About 100,000 elective procedures a day in the US',{f:31,w:700})+C(500,86,'each figure = 1,000 procedures',{f:26,c:GR})
 +P('ppl',[948,560],pos.map(([x,y],i)=>mv(x,y,man(.44,['#4b8f94','#7a9fb0','#8fae9a','#6f8d92'][Math.floor(g()*4)],{h:['#3b2a22','#8b8f92','#6b4a2e'][Math.floor(g()*3)]}))).join(''))
 +P('abx',[892,572],A('abx tie risk',pos.map(([x,y])=>mv(x+17,y-12,syr(.27),{r:28})).join('')))
 +P('tie',[610,690],A('tie risk',bx(60,628,400,70,'#fff1dc',OR,14,3.4)+mv(98,664,syr(.5),{r:30})+T(134,674,'Antibiotic: nearly all',{f:28,w:700})+bx(500,628,440,70,'#fde8e6',RD,14,3.4)+drop(536,664,1.05,'#ffd7d2',RD)+T(562,674,'Anticoagulant: any concern',{f:28,w:700})))
 +P('risk',[pos[44][0]+16,pos[44][1]+22],A('risk',rk.map(i=>ci(pos[i][0],pos[i][1]-4,31,'none',RD,6)).join('')+C(500,756,'A few are at high risk, but nobody can tell which ones (sketch)',{f:30,c:RD,w:700})))
 +A('all ppl',C(500,680,'One size fits all?',{f:40,w:700,c:TE}))},
 {ppl:'About 100,000 every day',abx:'One dose before nearly every case',tie:'The same rule for clots',risk:'High risk cannot be picked out'});
topic('crowd',['crowd'],1,[
 ['b','{crowd:ppl}ในสหรัฐอเมริกามี elective procedure วันละราว 100,000 ราย {crowd:abx}และเกือบทุกรายได้ antibiotic แบบ parenteral หนึ่ง dose','{crowd:ppl}About 100,000 elective procedures are done every day in the United States, {crowd:abx}and in nearly every one the patient gets a single parenteral dose of an antibiotic.'],
 ['b','{crowd:tie}Anticoagulant ก็เช่นกัน ให้ทุกคนที่มีข้อกังวลเรื่อง thromboembolism แม้เพียงเล็กน้อย','{crowd:tie}Anticoagulants follow the same rule. They are given to everyone with even a minimal concern for thromboembolism.'],
 ['n','{crowd:risk}เหตุผลคือเรายังแยกคนเสี่ยงสูงออกจากคนเสี่ยงต่ำไม่ได้ และไม่มีใครยอมให้เกิดการติดเชื้อหรือลิ่มเลือดแม้แต่รายเดียว','{crowd:risk}The reason is that we cannot yet tell high risk from low risk, and not even one infection or clot is thought acceptable.'],
 ['n','{crowd:all}แต่เมื่อเชื้อดื้อยามากขึ้น ผู้ป่วยอายุมากขึ้นและมีโรคร่วมหลายอย่าง ผู้เขียนเห็นว่าต้องเลิกคิดว่าใช้แบบเดียวได้กับทุกคน แล้วหันไปเลือกให้เหมาะกับแต่ละคน','{crowd:all}With more antibiotic resistance, and with older and sicker patients, the authors argue that one size no longer fits all and that care should become more personal.']]);

v('half','The other half','What about the other 50%?',740,()=>{
 const cx=330,cy=340,r=250;
 return P('hum',[228,470],p(`M${cx} ${cy-r}A${r} ${r} 0 0 0 ${cx} ${cy+r}Z`,'#9db9bb','#fff',6)+mv(212,330,man(1.75,TE))+ln('M262 318L312 262',DK,6)+p('M306 268L326 232L334 262Z','#dfe9eb','#4d6468',3))
 +P('bio',[486,452],p(`M${cx} ${cy-r}A${r} ${r} 0 0 1 ${cx} ${cy+r}Z`,'#ffe0b8','#fff',6)+comm('aybepabeya',352,140,200,400,86,21,{s:1.15,ok:(x,y)=>Math.hypot(x-cx,y-cy)<200})+mv(392,356,mac(1,.7)))
 +T(616,190,'50%',{f:64,w:700,c:TE})+T(616,236,'at most: human|performance deficiency',{f:30})+T(616,404,'The other 50%?',{f:44,w:700,c:OR})+T(616,452,'surgical biology,|not only skill',{f:30})
 +P('hind',[720,650],bx(120,626,760,72,'#fff',GR,14,3.4)+C(500,672,'“Preventable” is often hindsight',{f:32,w:700}))},
 {hum:'Up to 50%: human performance',bio:'The rest may be biology',hind:'Hindsight bias'});
v('zero','Getting to zero','What it takes to move toward zero',740,()=>{
 const cx=500,cy=300,pt=(a,r)=>`${R(cx+r*Math.cos(a))} ${R(cy+r*Math.sin(a))}`,sg=(a,b,c)=>p(`M${pt(a,230)}A230 230 0 0 1 ${pt(b,230)}L${pt(b,170)}A170 170 0 0 0 ${pt(a,170)}Z`,c,'#fff',4),pi=Math.PI;
 const ic=[['Sequencing',s=>ln('M-26 -30C-26 -6 26 6 26 30M26 -30C26 -6 -26 6 -26 30','#5a8fd0',7)+ln('M-18 -20H18M-18 20H18M-8 -6H8','#5a8fd0',5)],['Data science',s=>bx(-30,2,14,28,GN2,null,2)+bx(-8,-14,14,44,GD,null,2)+bx(14,-30,14,60,OR,null,2)],['Bioinformatics',s=>ln('M-22 -22L-34 0L-22 22M22 -22L34 0L22 22M8 -26L-8 26',TE,7)],['Artificial|intelligence',s=>bx(-24,-24,48,48,'#fff',VI,8,6)+ln('M-10 -24V-36M10 -24V-36M-10 24V36M10 24V36M-24 -10H-36M-24 10H-36M24 -10H36M24 10H36',VI,5)+ci(0,0,9,VI)],['Team science',s=>[-20,20,0].map((x,i)=>ci(x,i===2?-16:-8,10,[MID,GR,OR][i])+p(`M${x-15} ${i===2?24:28}C${x-15} ${i===2?-6:2} ${x+15} ${i===2?-6:2} ${x+15} ${i===2?24:28}Z`,[MID,GR,OR][i],'#fff',2)).join('')]];
 return P('now',[592,226],sg(-pi,-pi*.8,'#8fc7a0')+sg(-pi*.8,-pi*.5,'#d8e3a0')+sg(-pi*.5,-pi*.2,'#ffcf8a')+sg(-pi*.2,0,'#e88a7a')+`<g transform="translate(${cx} ${cy})"><g>${ln('M0 0L-150 -78',DK,11)}${tf('rotate',['0','-9','0'],3)}</g></g>`+ci(cx,cy,20,DK)+T(190,330,'0',{f:44,w:700,c:GN2})+C(500,386,'Complication rate',{f:31,w:700})+C(500,422,'lower than ever, but not zero',{f:28,c:GR}))
 +P('tool',[930,610],ic.map(([n,f],i)=>{const x=108+i*196;return ci(x,540,60,'#fff',TE,4)+mv(x,540,f())+C(x,640,n,{f:27,w:600})}).join(''))},
 {now:'Low, but not zero',tool:'Study the whole system'},0);
topic('half',['half','zero'],1,[
 ['b','{half:hum}งานวิจัยชี้ว่าภาวะแทรกซ้อนรุนแรงทางศัลยกรรมได้ถึง 50% มาจาก human performance deficiency {half:bio}ผู้เขียนจึงถามกลับว่า แล้วอีก 50% ล่ะ','{half:hum}Studies suggest that as many as 50% of serious surgical complications come from a human performance deficiency. {half:bio}The authors ask: what about the other 50%?'],
 ['n','{half:hind}Bleeding, anastomotic leak, surgical site infection (SSI) และ pulmonary embolism มักถูกมองย้อนหลังว่าป้องกันได้ {half:bio}ทั้งที่ชีววิทยาของการผ่าตัดอาจสำคัญเท่ากัน','{half:hind}Bleeding, anastomotic leak, surgical site infection and pulmonary embolism are often judged preventable with hindsight, {half:bio}yet the biology of surgery may matter just as much.'],
 ['b','{zero:now}อัตราภาวะแทรกซ้อนต่ำเป็นประวัติการณ์แล้ว แต่การบังคับใช้ protocol อย่างเดียวไม่ทำให้เหลือศูนย์','{zero:now}Complication rates are at a historic low, but enforcing protocols will not by itself bring them to zero.'],
 ['n','{zero:tool}ต้องศึกษาทั้งระบบ ด้วย sequencing, data science, bioinformatics, artificial intelligence และการทำงานเป็นทีม','{zero:tool}That will take the study of whole systems, with sequencing, data science, bioinformatics, artificial intelligence and team science.']]);
// ---------- 5 Gut and immune system ----------
v('mice','Three mice','Three gut communities, three recoveries',800,()=>{
 const col=(k,x,n,ks,h,c,q,gf,sd)=>P(k,q,ci(x,150,104,'#fff6e2',c,6)+(ks?comm(ks,x-74,76,148,148,46,sd,{ok:inC(x,150,74)}):C(x,162,'empty',{f:30,c:GR}))+ln(`M${x-40} 246L${x-14} 300M${x+40} 246L${x+16} 300`,c,3)+(gf?p(`M${x-138} 402V330C${x-138} 262 ${x+138} 262 ${x+138} 330V402Z`,'#e6f1fb','#5a8fd0',4):'')+mv(x-4,360,mouse(.96))+C(x,452,n,{f:29,w:700,c})
  +bx(x-52,690-h,104,h,c,null,6)+C(x,674-h,'',{f:26}));
 return col('con',170,'Conventional','aabyabaybeaybap',170,GN2,[236,206],0,3)+col('abx',500,'Antibiotic-treated','epe',84,OR,[566,206],0,6)+col('gf',830,'Germ-free','',84,RD,[896,380],1,1)
 +ln('M60 690H940',DK,4)+C(500,734,'How well they recover from surgery or infection',{f:29,w:700})+C(500,774,'Bars are a sketch, not data',{f:25,c:GR})},
 {con:'A normal gut community',abx:'Community lost to antibiotics',gf:'Never had microbes'});
topic('gf',['mice'],1,[
 ['b','{mice:con}หนูที่มีจุลชีพปกติ {mice:gf}ฟื้นจากการบาดเจ็บจากการผ่าตัดหรือการติดเชื้อได้ดีกว่าหนู germ-free {mice:abx}และหนูที่ได้ antibiotic','{mice:con}Mice with a normal gut community recover better from a surgical injury or an infection {mice:gf}than germ-free mice {mice:abx}or mice treated with antibiotics.'],
 ['n','{mice:abx}เมื่อ structure, membership และ function ของชุมชนเสียไป จุลชีพก็สร้าง metabolite สำคัญไม่ได้','{mice:abx}When the structure, membership and function of the community are lost, it can no longer make its key metabolites.'],
 ['b','{mice:con}Metabolite เหล่านี้ขับเคลื่อนสิ่งที่ผู้เขียนเรียกว่า recovery-directed immune response คือภูมิคุ้มกันที่มุ่งไปสู่การฟื้นตัว','{mice:con}These metabolites drive what the authors call a recovery-directed immune response, one that is aimed at recovery.'],
 ['n','{mice:all}องค์ประกอบและหน้าที่ของจุลชีพมีผลต่อภูมิคุ้มกันทั้งสองแบบ คือ innate และ adaptive','{mice:all}The make-up and the function of the microbiota change both arms of immunity, innate and adaptive.']]);

v('trp','From food to signal','Tryptophan becomes a message',820,()=>wall({y:360,cr:[150,860],dp:170,bot:820,lum:'#fff6e2'})+vess(660,36,{n:5,t:18})
 +P('food',[196,128],ov(140,96,96,34,'#fff','#8ba0a3',5)+p('M70 88C70 40 210 40 210 88Z','#c98f5a','#7a4b22',4)+mv(108,68,trp(1.2))+mv(160,62,trp(1.2)))+T(36,176,'Dietary tryptophan',{f:29,w:700,c:GD})
 +run('M230 110C300 120 350 160 420 190',2,3.4,trp(1.7),{fade:1})
 +P('bug',[562,236],mv(500,206,M('b',0,0,{s:3.2}))+mv(640,250,M('a',0,0,{s:2.4,r:-20})))+T(560,112,'Key gut microbes',{f:29,w:700,c:GN2})
 +P('ind',[548,440],run('M520 250C530 320 520 380 520 470C520 560 520 620 480 660C420 672 380 700 350 724',4,6.5,ind(1.9),{fade:1})+T(560,520,'Indoles',{f:33,w:700,c:GD,h:1}))
 +P('mac',[330,790],mv(262,752,mac(2,1.15))+T(392,772,'Macrophage in the tissues',{f:29,w:700,c:GN2,h:1}))+T(716,672,'Plasma',{f:27,c:'#8d3a2a',h:1}),
 {food:'An essential amino acid from food',bug:'Microbes turn it into indoles',ind:'Indoles cross the gut wall',mac:'Macrophages receive the signal'},2.2);
v('ahr','Inside the macrophage','What an indole does inside a macrophage',820,()=>{
 const rec=(s='')=>p('M-54 -30C-54 -58 54 -58 54 -30V18C54 42 -54 42 -54 18ZM-24 -46V-14H24V-46Z','#a98bd0','#4a2f73',4,'fill-rule="evenodd"')+C(0,20,'AhR',{f:29,c:'#fff',w:700})+s;
 return p(loop([[60,420],[90,190],[300,70],[560,60],[830,130],[950,360],[920,620],[720,760],[380,770],[130,660]]),'#e3f3e0','#3f8d66',8)
 +P('nuc',[866,560],ov(690,470,226,190,'#ded3ee','#5f4390',6)+C(690,336,'Nucleus',{f:29,c:VI,w:700}))
 +P('in',[176,136],A('all in',mv(158,90,ind(3)))+T(24,40,'Indole',{f:31,w:700,c:GD})+A('all in',ar('M190 116C220 160 240 200 262 236',GD,7,{d:1})))
 +P('bind',[330,322],A('all in bind',mv(290,300,rec()))+A('bind',mv(278,262,ind(2.5))))
 +P('go',[600,500],A('go gene m2',ar('M320 330C400 380 440 420 500 446',VI,8,{d:1})+mv(620,452,rec(mv(-12,-38,ind(2.3))),{s:.92})))
 +P('gene',[820,574],Array.from({length:12},(_,i)=>{const x=516+i*31;return ln(`M${x} ${R(560+24*Math.sin(i*.9))}V${R(560-24*Math.sin(i*.9))}`,'#b9a7d6',4)}).join('')+ln('M'+Array.from({length:35},(_,i)=>`${510+i*10} ${R(560+24*Math.sin(i*.29))}`).join('L'),'#c9473f',7)+ln('M'+Array.from({length:35},(_,i)=>`${510+i*10} ${R(560-24*Math.sin(i*.29))}`).join('L'),'#5a8fd0',7)
  +A('gene m2',bx(590,528,180,62,'#ffd23f55',OR,8,5)+C(680,630,'genes on',{f:29,c:OR,w:700})))
 +P('m2',[420,668],A('gene m2',run('M600 610C540 650 480 660 400 640',3,3.6,ln('M-20 0C-12 -9 -6 9 2 0C8 -8 14 8 20 0','#c4560f',5),{fade:1})+T(190,590,'homeostatic|gene expression',{f:31,c:GN2,w:700})))},
 {in:'An indole enters the cell',bind:'It binds the AhR',go:'The pair moves into the nucleus',nuc:'Nucleus',gene:'Balance-keeping genes switch on',m2:'The cell shifts toward repair'},1.6);
topic('trp',['trp','ahr'],1,[
 ['b','{trp:food}Tryptophan เป็น essential amino acid ที่ได้จากอาหาร {trp:bug}จุลชีพบางกลุ่มในลำไส้เปลี่ยนมันเป็น indole','{trp:food}Tryptophan is an essential amino acid from food. {trp:bug}Certain gut microbes turn it into indoles.'],
 ['b','{trp:ind}Indole ผ่านผนังลำไส้ {trp:mac}ไปถึง macrophage {ahr:bind}แล้วจับกับ aryl hydrocarbon receptor หรือ AhR','{trp:ind}Indoles cross the gut wall {trp:mac}and reach macrophages, {ahr:bind}where they bind the aryl hydrocarbon receptor, or AhR.'],
 ['b','{ahr:gene}ผลคือ macrophage เปิดยีนชุดที่รักษาสมดุล เรียกว่า homeostatic gene expression {ahr:m2}ซึ่งพามันไปสู่การซ่อมแซม','{ahr:gene}The macrophage then switches on genes that restore balance, called homeostatic gene expression, {ahr:m2}and this leads it toward repair.'],
 ['n','{ahr:go}การผ่านผนังลำไส้และการเคลื่อนเข้า nucleus เพิ่มเข้ามาเพื่อช่วยให้เข้าใจ ในเล่มไม่ได้อธิบายสองขั้นนี้','{ahr:go}The passage through the gut wall and the move into the nucleus were added to help. The chapter does not describe them.']]);

v('m12','M1 to M2','The macrophage changes its job',780,()=>
 bx(30,60,300,430,'#fdeae4','#c04c36',20,4)+bx(670,60,300,430,'#e4f3e4','#3f8d66',20,4)
 +P('m1',[232,322],mv(180,270,mac(1,1.7))+wob(2,M('p',92,150,{s:1.1,r:30}))+wob(4,M('e',262,146,{s:1.1}))+ln('M100 156L128 200M254 158L234 196',RD,5,'stroke-dasharray="3 10"'))+C(180,440,'M1: kills bacteria',{f:31,c:RD,w:700})
 +P('m2',[860,316],mv(820,250,mac(2,1.25))+[0,1,2,3].map(i=>ln(`M700 ${334+i*17}C760 ${322+i*17} 860 ${348+i*17} 940 ${332+i*17}`,'#c98f6a',7)).join(''))+C(820,440,'M2: repairs, calms',{f:31,c:GN2,w:700})
 +P('mid',[544,318],mv(500,270,`<path d="${M1D}" fill="#e6b58a" stroke="#7a4b22" stroke-width="2.6"><animate attributeName="d" values="${M1D};${M1D};${M2D};${M2D};${M1D}" keyTimes="0;.15;.5;.85;1" dur="6s" repeatCount="indefinite"/><animate attributeName="fill" values="#ee8b70;#ee8b70;#86c79a;#86c79a;#ee8b70" keyTimes="0;.15;.5;.85;1" dur="6s" repeatCount="indefinite"/></path>`+ov(0,0,19,14,'url(#nu)','#33204d',2),{s:1.1})+ar('M352 410L648 410',DK,9)+C(500,458,'smooth change',{f:28}))
 +P('sig',[500,128],[0,1,2,3].map(i=>run(`M${440+i*40} 60C${440+i*40} 110 ${470+i*20} 160 500 220`,1,2.6,ind(1.5),{o:i/4,fade:1})).join('')+C(500,46,'indoles',{f:30,c:GD,w:700}))
 +P('bad',[676,646],bx(30,540,940,190,'#fff',RD,18,4)+[0,1,2,3,4].map(i=>mv(110+i*88,634,mac(1,.76))).join('')+T(560,618,'Without indoles the change|may fail (added)',{f:29,c:RD,w:700})),
 {m1:'M1: bactericidal',m2:'M2: repair, less inflammation',mid:'One cell, two states',sig:'Indoles allow the change',bad:'Without them the change may fail'},2.4);
v('lac','Histone lactylation','How the repair genes are opened',760,()=>{
 const nuc=(x,y)=>ci(x,y,52,'#d8c6ee','#5f4390',4)+ln(`M${x-62} ${y+22}C${x-40} ${y+70} ${x+40} ${y+70} ${x+62} ${y+22}M${x-62} ${y-10}C${x-40} ${y+30} ${x+40} ${y+30} ${x+62} ${y-10}`,'#5a8fd0',9),tail=(x,y,l)=>ln(`M${x-14} ${y-48}C${x-34} ${y-84} ${x-6} ${y-98} ${x-22} ${y-128}M${x+16} ${y-48}C${x+38} ${y-80} ${x+10} ${y-100} ${x+28} ${y-126}`,'#7a5ba6',7)+(l?ci(x-22,y-132,14,'#ff9a3d','#7a3a00',3)+ci(x+28,y-130,14,'#ff9a3d','#7a3a00',3):'');
 const row=(xs,y,l)=>ln(`M20 ${y+22}H${xs[0]-60}`,'#5a8fd0',9)+xs.slice(1).map((x,i)=>ln(`M${xs[i]+60} ${y+22}H${x-60}`,'#5a8fd0',9)).join('')+ln(`M${xs[xs.length-1]+60} ${y+22}H980`,'#5a8fd0',9)+xs.map(x=>tail(x,y,l)+nuc(x,y)).join('');
 return P('shut',[560,226],T(30,44,'Closed: DNA wound tight on histones',{f:31,w:700})+row([260,390,520,650,780],204,0))
 +P('tag',[334,474],T(30,340,'Lactyl groups are added to the histones',{f:31,w:700,c:OR})+row([310,730],560,1))
 +P('opn',[560,620],bx(432,552,176,60,'#ffd23f66',OR,8,5)+ar('M470 540C500 470 560 460 610 480',GN2,8))+C(520,680,'repair genes can be read',{f:30,c:GN2,w:700})+T(30,738,'How it works: added, not in the chapter',{f:25,c:GR})},
 {shut:'Repair genes are out of reach',tag:'Lactylation of histones',opn:'Repair genes are open'});
topic('m12',['m12','lac'],1,[
 ['b','{m12:m1}Macrophage ในโหมด M1 มีหน้าที่ฆ่าเชื้อ {m12:m2}ส่วนโหมด M2 ซ่อมเนื้อเยื่อและลดการอักเสบ','{m12:m1}In the M1 state a macrophage kills bacteria. {m12:m2}In the M2 state it repairs tissue and calms inflammation.'],
 ['b','{m12:sig}เมื่อ macrophage ได้รับ indole {m12:mid}จะเปลี่ยนจาก M1 ไปเป็น M2 ได้อย่างราบรื่น','{m12:sig}When exposed to indoles, {m12:mid}macrophages move smoothly from M1 to M2.'],
 ['n','{lac:shut}กลไกที่เพิ่งค้นพบเรียกว่า histone lactylation {lac:tag}คือการเติมหมู่ lactyl ลงบน histone ที่ DNA พันอยู่ {lac:opn}แล้วยีนซ่อมแซมจึงเปิดให้อ่านได้','{lac:shut}A newly described mechanism is histone lactylation. {lac:tag}Lactyl groups are added to the histones that the DNA is wound on, {lac:opn}and the repair genes can then be read.'],
 ['n','{m12:bad}ถ้าการเปลี่ยนนี้ติดขัด การอักเสบอาจดำเนินต่อนานเกินไป ข้อนี้และวิธีที่หมู่ lactyl เปิดยีน เพิ่มเข้ามาเพื่อช่วยให้เข้าใจ ไม่ได้มาจากในเล่ม','{m12:bad}If this change fails, inflammation may go on for too long. This point, and how lactyl groups open the genes, were added here and are not in the chapter.']]);

const HIT=[['dx','Biopsies,|antibiotics'],['str','Fear and|stress'],['che','Chemo-|therapy'],['slp','Anxiety,|insomnia'],['npo','Nothing|by mouth'],['prep','Bowel|prep'],['or','Drugs in|surgery'],['nut','Little food|after']],HIC=[()=>mv(-12,2,syr(.52),{r:20})+ln('M20 26L30 -22',GR,5),()=>p('M8 -34L-20 6H-2L-8 36L22 -8H4Z','#ffd23f','#7a4b00',3),()=>p('M-18 -34H18V-6C30 6 26 34 0 34C-26 34 -30 6 -18 -6Z','#e8dcf4',VI,3)+ln('M0 34V44',VI,4),()=>ci(0,0,27,'#2b3f66')+ci(11,-8,23,'#fff'),()=>ov(0,6,34,12,'#fff','#8ba0a3',3)+ln('M-28 -24L28 28',RD,7),()=>p('M-16 -32H16L22 -14V34H-22V-14Z','#bfe3f4','#235a8e',3),()=>ln('M-26 22L8 -12',GR,6)+p('M6 -10L26 -36L30 -6L14 0Z','#dfe9eb','#4d6468',3)+mv(-14,-16,bx(-15,-7,30,14,'#fff',RD,7,3)),()=>bx(-16,-36,32,42,'#eaf5fb','#235a8e',8,3)+ln('M0 6V36','#235a8e',4)];
v('hits','One hit after another','The community around an operation',820,()=>{
 const ks=[...'aabyabaybaabyabayeabaybpaaybabyaeabyabay'],pos=spread(40,72,50,856,284,71,17),g=rng(33),st=['all',...HIT.map(h=>h[0])],die=ks.map((k,i)=>'ep'.includes(k)?99:1+Math.floor(((i*17)%36)/36*8.6)),w=k=>k<6?70+k*110:k===6?774:914,nh=die.filter(d=>d<99).length;
 return bx(30,16,940,350,'#fff6e2','#c9a86a',22,4)+pos.map(([x,y,r],i)=>{const d=die[i],m=wob(i,M(ks[i],x,y,{r:ks[i]==='y'?r*.3:r*.6,s:1.15}));return d>8?m:A(st.slice(0,d).join(' '),m)}).join('')
 +A('or nut',[[300,120],[640,250]].map(([x,y])=>M('p',x,y,{s:1.15})).join(''))+A('nut',[[480,190],[820,110]].map(([x,y])=>M('e',x,y,{s:1.2})).join(''))
 +ln('M30 640H970',DK,5)+[[340,'Before'],[772,''],[0,'']].map(([x,t])=>t?C(x,794,t,{f:32,w:700,c:TE}):'').join('')+C(774,794,'Surgery',{f:32,w:700,c:RD})+C(914,794,'After',{f:32,w:700,c:TE})
 +HIT.map(([k,n],i)=>{const x=w(i);return P(k,[x+30,526],ci(x,500,46,'#fff',i>5?RD:OR,5)+mv(x,500,HIC[i]())+ln(`M${x} 546V630`,i>5?RD:OR,4)+ci(x,640,9,i>5?RD:OR,'#fff',3)+C(x,692,n,{f:24,l:1.2}))}).join('')
 +st.map((k,i)=>A(k,bx(30,392,940,28,'#e3ecea',null,14)+bx(30,392,R(940*(ks.filter((_,j)=>die[j]>i&&die[j]<99).length/nh)),28,i>5?RD:i>2?OR:GN2,null,14))).join('')},
 {dx:'Diagnosis: biopsies, antibiotics',str:'Psychological stress alone is enough',che:'Neoadjuvant chemotherapy in some',slp:'Anxiety and lost sleep',npo:'NPO before surgery',prep:'Bowel prep, if needed',or:'Polypharmacy and antibiotics',nut:'Nutritional deprivation'});
topic('pre',['hits'],1,[
 ['b','{hits:dx}ชุมชนในลำไส้เริ่มถูกรบกวนตั้งแต่ช่วงวินิจฉัย ทั้งจาก biopsy และ antibiotic {hits:str}ความเครียดทางใจเพียงอย่างเดียวก็ส่งผลเสียได้','{hits:dx}The gut community is disturbed from the time of diagnosis, with biopsies and antibiotics. {hits:str}Psychological stress alone can harm it.'],
 ['b','{hits:che}ผู้ป่วยมะเร็งบางคนได้ neoadjuvant chemotherapy ซึ่งอาจพ่วงด้วย antibiotic อีก {hits:slp}แล้วยังมีความกังวลและการนอนไม่หลับก่อนผ่าตัด','{hits:che}Some patients with cancer have neoadjuvant chemotherapy, which may bring still more antibiotics. {hits:slp}Anxiety and insomnia before surgery add to it.'],
 ['b','{hits:npo}การงดน้ำงดอาหารส่งผลเสียต่อ microbiome {hits:prep}ส่วน bowel prep ในรายที่ต้องทำ ก็ส่งผลเสียเช่นกัน','{hits:npo}Nothing by mouth also harms the microbiome, {hits:prep}and so does a bowel prep when one is needed.'],
 ['n','{hits:all}แต่ละอย่างดูเล็กน้อย แต่เกิดซ้อนกัน ก่อนลงมีดชุมชนจึงอาจบางลงแล้ว จำนวนจุลชีพในภาพเป็นภาพร่าง ไม่ใช่ข้อมูลจริง','{hits:all}Each hit looks small, but they add up, so the community may already be thin before the first cut. The numbers in the picture are a sketch, not data.']]);
v('q4','Four open questions','Four questions that remain',800,()=>{
 const curve='M50 170H250C300 170 316 470 390 470C480 470 520 220 700 190C800 176 880 172 960 170',Q=(k,x,y,n)=>P(k,[x+22,y+22],ci(x,y,34,OR,'#fff',5)+C(x,y+15,n,{f:42,c:'#fff',w:700}));
 return bx(236,60,120,470,'#fbdcd8',null,8)+C(296,100,'Surgery',{f:28,c:RD,w:700})+ln('M50 60V540H970',DK,4)+T(66,46,'Health of the gut community',{f:27,c:GR})+E(966,580,'Time',{f:27,c:GR})+ln(curve,GN2,11)+ln('M50 230H290C330 230 340 500 420 500C520 500 580 270 760 246L960 240',BL,7,'stroke-dasharray="16 12"')+T(720,300,'patient recovery',{f:27,c:BL})+T(720,150,'microbiome',{f:27,c:GN2})
 +run(curve,1,8,ci(0,0,14,GN2,'#fff',4))+Q('q1',390,416,'1')+Q('q2',540,302,'2')+Q('q3',880,206,'3')+Q('q4',282,486,'4')
 +[['q1','How much does this harm recovery?'],['q2','How does the community bounce back?'],['q3','Do the two curves go together?'],['q4','Which of our habits could we change?']].map(([k,t],i)=>T(60+(i%2)*470,640+Math.floor(i/2)*84,`${i+1}`,{f:34,c:OR,w:700})+T(96+(i%2)*470,640+Math.floor(i/2)*84,t.replace(/^(.{14,22}?) /,'$1|'),{f:28})).join('')},
 {q1:'The depth of the dip',q2:'The way back up',q3:'Resilience and outcome',q4:'Surgical habits that could change'},3.4);
topic('peri',['hits','q4'],1,[
 ['b','{hits:or}ระหว่างผ่าตัดผู้ป่วยได้ยาหลายตัวและ antibiotic {hits:nut}หลังผ่าตัดยังขาดอาหารอีกช่วงหนึ่ง ซึ่งรบกวน microbiome ต่อ','{hits:or}During surgery the patient meets many drugs and antibiotics. {hits:nut}Afterward comes a period of poor nutrition, which disturbs the microbiome further.'],
 ['b','{q4:q1}จึงมีคำถามค้างอยู่สี่ข้อ ข้อแรก การรบกวนนี้ทำให้ฟื้นตัวแย่ลงแค่ไหน {q4:q2}ข้อสอง ผู้ป่วยส่วนใหญ่ฟื้นได้ดี แล้วชุมชนรักษาความยืดหยุ่น (resilience) ไว้ได้อย่างไร','{q4:q1}Four questions remain. First, how much does this disturbance harm recovery? {q4:q2}Second, since most patients recover without trouble, how does the community stay resilient?'],
 ['b','{q4:q3}ข้อสาม ความยืดหยุ่นของ microbiome สัมพันธ์กับผลการผ่าตัดหรือไม่ {q4:q4}ข้อสี่ มีธรรมเนียมใดในศัลยกรรมที่เปลี่ยนแล้วช่วยได้','{q4:q3}Third, does the resilience of the microbiome go with the outcome of surgery? {q4:q4}Fourth, which traditional practices could be changed to protect it?'],
 ['n','{q4:all}เส้นกราฟในภาพเป็นภาพร่างเพื่อวางตำแหน่งคำถาม ไม่ใช่ข้อมูล','{q4:all}The curves are a sketch that shows where each question belongs. They are not data.']]);
// ---------- 6 Recovery-directed response ----------
const dog=(s=1,o={})=>mv(0,0,ln('M-62 -18C-86 -30 -92 -52 -86 -66','#7a4b22',13)+[-48,-26,32,54].map(x=>bx(x-8,6,16,58,'#b9793f','#6a3f18',7,2.6)).join('')+p('M-70 -30C-40 -44 20 -40 44 -52C56 -58 66 -44 66 -20C66 18 40 20 20 16C-20 14 -40 20 -62 14C-76 6 -78 -20 -70 -30Z','#c98a4c','#6a3f18',3)+p('M40 -58C44 -88 92 -92 100 -66C112 -62 128 -60 126 -48C120 -34 88 -34 70 -30C52 -30 40 -40 40 -58Z','#c98a4c','#6a3f18',3)+p('M46 -78C34 -74 30 -46 42 -36C54 -42 58 -66 58 -78Z','#8a5a2e','#6a3f18',2.6)+ci(86,-66,4,DK)+ci(124,-56,6,DK),{s,fx:o.fx});
const kit=(s=1)=>mv(0,0,ln('M-58 -14C-92 -20 -84 -70 -104 -78','#5d6f78',11)+[-44,-24,30,48].map(x=>bx(x-7,6,14,56,'#8fa3ab','#46565e',7,2.6)).join('')+p('M-62 -24C-30 -40 20 -34 44 -40C62 -40 62 -10 54 8C30 20 -40 20 -58 12C-70 4 -70 -14 -62 -24Z','#a3b5bc','#46565e',3)+p('M40 -58L42 -92L60 -78H84L102 -92L104 -58C104 -34 88 -26 72 -26C56 -26 40 -34 40 -58Z','#a3b5bc','#46565e',3)+ci(60,-60,4.4,DK)+ci(84,-60,4.4,DK)+p('M68 -48H76L72 -43Z','#d98a80',null)+ln('M54 -46L32 -50M54 -42L34 -38M90 -46L112 -50M90 -42L110 -38','#46565e',1.8),{s});
v('res','Resilience and resistance','Two ways to live through a blow',800,()=>{
 const wind=(y)=>[0,26,52].map((d,i)=>ln(`M${40+i*10} ${y+d}H${130+i*16}C${156+i*16} ${y+d} ${156+i*16} ${y+d-24} ${138+i*16} ${y+d-20}`,'#8fb4c4',5)).join('');
 const ax=(y,n)=>ln(`M500 ${y-190}V${y}H970`,DK,4)+E(966,y+36,'time after the injury',{f:25,c:GR})+ln(`M560 ${y-190}V${y}`,RD,4,'stroke-dasharray="6 9"');
 return P('sil',[346,330],T(30,46,'Resilience: a measured response, then recovery',{f:32,w:700,c:GN2})+wind(130)+`<g transform="translate(300 330)"><g>${ln('M0 0C-6 -50 4 -90 0 -130','#7a4b22',16)+p(loop([[0,-250],[52,-226],[78,-170],[56,-116],[0,-104],[-56,-116],[-78,-170],[-52,-226]]),'#7dbb7a','#2f6b3f',4)}${tf('rotate',['0','26','20','-4','0','0'],5,{kt:'0;.18;.34;.5;.62;1'})}</g></g>`+ln('M200 332H410','#7a5230',7))
 +P('cur',[744,186],ax(340)+ln('M510 320H560C610 320 640 180 700 176C770 172 800 312 860 318H950',GN2,10)+T(590,142,'crescendo',{f:26,c:GN2})+T(792,236,'decrescendo',{f:26,c:GN2}))
 +P('ist',[356,716],T(30,446,'Resistance: hardly any response at all',{f:32,w:700,c:GR})+wind(560)+p('M190 730C186 640 236 566 300 570C360 566 410 640 412 730Z','#a7b3b5','#5c6a6d',5)+ln('M250 620C270 606 296 604 316 612M286 670C310 660 340 662 360 674','#7d8b8e',5)+ln('M170 732H430','#7a5230',7))
 +P('fla',[800,726],ax(730)+ln('M510 710H560C600 710 610 696 640 698C680 700 700 710 740 710H950',GR,10)+T(620,650,'the blow leaves little mark',{f:26,c:GR}))},
 {sil:'Bends, then comes back',cur:'Rises, falls, recovers',ist:'Does not move',fla:'Little or no response'},1.1);
topic('resi',['res'],1,[
 ['b','{res:sil}Resilience คือความสามารถที่จะตอบสนองอย่างพอเหมาะเมื่อถูกรบกวน แล้วกลับสู่ปกติ เหมือนต้นไม้ที่เอนตามลมแล้วตั้งตรงได้ใหม่','{res:sil}Resilience is the ability to give a measured response to a disturbance and then return, like a tree that bends in the wind and stands up again.'],
 ['b','{res:cur}การตอบสนองนี้มีช่วงเร่งขึ้นและช่วงผ่อนลงที่ปรับมาอย่างละเอียด จนนำไปสู่การฟื้นตัว','{res:cur}The response has a finely tuned rise and fall, a crescendo and a decrescendo, that leads to recovery.'],
 ['b','{res:ist}ส่วน resistance คือการแทบไม่ตอบสนองต่อสิ่งรบกวนตั้งแต่แรก {res:fla}เหมือนก้อนหินที่ลมพัดไม่ขยับ','{res:ist}Resistance is different. It means hardly responding to the disturbance in the first place, {res:fla}like a rock that the wind does not move.'],
 ['n','{res:cur}การบาดเจ็บไม่ว่าทาง physiology ทางใจ หรือจาก trauma สะเทือนไปทุกอวัยวะและทุกเซลล์ เราจึงไม่ได้ต้องการให้ร่างกายเงียบ แต่ต้องการให้ตอบสนองพอดี','{res:cur}An injury, whether physiologic, psychological or traumatic, reaches every organ and cell. The aim is not a silent body but a well-measured reply.']]);

v('orch','The body as an orchestra','Recovery is a piece played together',820,()=>{
 const rows=[['Gut microbes','#6fbf73',s=>M('a',0,0,{s:.95})],['Macro- phage','#ee8b70',s=>mac(1,.42)],['Liver','#9c4a37',s=>p('M-28 -4C-24 -22 14 -24 30 -10C32 2 10 6 -4 14C-20 20 -30 10 -28 -4Z','url(#li)','#4b1b10',2.4)],['Brain','#c9806f',s=>p(loop([[-26,4],[-20,-14],[-4,-20],[16,-18],[26,-2],[18,12],[-14,14]]),'#f3c6bd','#a8604f',2.4)],['Wound','#1f5fa8',s=>ln('M-26 0H26','#b9573f',5)+[-16,0,16].map(x=>ln(`M${x} -10V10`,'#1f5fa8',4)).join('')]];
 const y=i=>120+i*112,f=x=>Math.exp(-(((x-560)/170)**2));
 const note=(x,y,r,c)=>ov(x,y,r,r*.74,c,'#0b2427',1.8,`transform="rotate(-18 ${R(x)} ${R(y)})"`)+ln(`M${R(x+r*.86)} ${R(y-r*.3)}V${R(y-r*3)}`,DK,3);
 const N=i=>Array.from({length:9},(_,j)=>{const x=296+j*76+(i%2)*14;return note(x,y(i)+((i*3+j*2)%3-1)*14,6.500+12*f(x),rows[i][1])});
 return P('row',[108,164],rows.map(([n,c,g],i)=>ci(64,y(i)-10,38,'#fff',c,4)+mv(64,y(i)-10,g())+T(112,y(i)-1,n.replace(' ','|'),{f:25,l:1})).join(''))
 +rows.map((_,i)=>[-28,-14,0,14,28].map(d=>ln(`M250 ${y(i)+d}H970`,'#c3d2d1',2)).join('')).join('')+ln(`M250 ${y(0)-28}V${y(4)+28}M970 ${y(0)-28}V${y(4)+28}`,DK,4)
 +P('hit',[300,628],bx(262,78,16,526,RD,null,4)+C(300,652,'Injury',{f:28,c:RD,w:700}))
 +P('syn',[640,520],rows.map((_,i)=>N(i).join('')).join('')+`<g>${bx(-3,78,6,526,OR,null,2)}${tf('translate',['280 0','960 0'],7)}</g>`)
 +P('dyn',[560,716],ln('M300 716L560 690M300 716L560 742M960 716L600 690M960 716L600 742',GN2,5)+C(430,776,'crescendo',{f:28,c:GN2,i:1})+C(780,776,'decrescendo',{f:28,c:GN2,i:1}))},
 {row:'Every cell and organ is a player',hit:'The disturbance',syn:'Sense and response circuits',dyn:'The net result is recovery'},3.4);
topic('orch',['orch'],1,[
 ['b','{orch:row}ผู้เขียนเปรียบร่างกายกับวงออร์เคสตรา แต่ละเซลล์และอวัยวะเป็นผู้เล่นหนึ่งคน','{orch:row}The authors compare the body to an orchestra in which each cell and organ is one player.'],
 ['b','{orch:hit}เมื่อถูกรบกวน {orch:syn}ทุกส่วนรับรู้และตอบสนองต่อกันเป็นวงจร sense and response จนได้ผลที่ต้องการ','{orch:hit}After an injury {orch:syn}all of them sense and answer one another in coordinated circuits, and the desired result follows.'],
 ['n','{orch:dyn}คำว่า homeostatic gene expression ใช้เรียกการที่วงจรทั้งหมดตอบสนองพอดีกับสถานการณ์ จนผลรวมคือการฟื้นตัว','{orch:dyn}Homeostatic gene expression is the name for this: interconnected circuits that respond to the situation so that the net result is recovery.'],
 ['n','{orch:all}ผู้เขียนอ้างหนังสือของ Daniel Dennett ที่อธิบายว่าดนตรีเกิดจากการประสานจังหวะ การเรียบเรียง และการสื่อสาร เหมือนชีววิทยาของเรา','{orch:all}They cite Daniel Dennett, who describes music as synchronization, orchestration and communication, much like our own biology.']]);

v('twop','Same injury, different fate','Two patients, one injury, two outcomes',820,()=>{
 const same='all sam a b',why='why';
 return mv(200,150,man(1.5,'#4b8f94'))+mv(800,150,man(1.5,'#4b8f94'))
 +P('sam',[576,226],bx(320,30,360,236,'#fff',GR,16,4)+['Time in shock','Blood units','Age','Injury score'].map((t,i)=>T(352,82+i*50,t,{f:29})+ln(`M606 ${68+i*50}H640M606 ${78+i*50}H640`,GN2,5)).join(''))
 +ar('M200 284L200 352',GR,8)+ar('M800 284L800 352',GR,8)
 +P('a',[262,560],bx(40,366,360,296,'#e4f3e4',GN2,18,4)+mv(146,546,man(1.08,'#6fb08a'))+mv(300,540,p('M-56 0L0 -54L56 0V60H-56Z','#fff',GN2,5)+bx(-14,14,28,46,OR,null,3))+C(220,408,'Home in a few days',{f:30,w:700,c:GN2}))
 +P('b',[872,560],bx(600,366,360,296,'#fde8e6',RD,18,4)+C(780,408,'ICU for weeks',{f:30,w:700,c:RD})+bx(636,548,290,18,'#7b8f94',null,4)+ln('M650 566V610M912 566V610','#7b8f94',8)+p('M700 546C710 508 880 508 912 546Z','#9dc3c4','#38757a',3)+ov(672,528,24,20,'#f0c29b','#9b6a45',2.6)+ln('M668 536C690 500 700 470 742 458','#5a8fd0',6)+bx(742,436,64,50,'#fff','#4d6468',6,3)+ln('M750 462H762L768 446L778 476L784 462H798',RD,3)+C(780,645,'multiple organ failure',{f:26,c:RD}))
 +P('why',[540,540],A(why,ci(500,480,92,'#fff',OR,6)+comm('aabyab',446,404,54,150,34,5,{s:.72})+comm('epe',508,410,50,140,50,3,{s:.72})+ln('M500 392V568',OR,4,'stroke-dasharray="8 8"')))
 +A(same,C(500,500,'?',{f:110,c:OR,w:700}))+C(500,712,'Not one rogue cytokine, but the whole biology,',{f:31,w:700})+C(500,756,'including genes and metabolites of the gut',{f:31,w:700})},
 {sam:'All else is equal',a:'One goes home in days',b:'One stays in the ICU for weeks',why:'The gut may be the hidden difference'});
topic('twop',['twop'],1,[
 ['b','{twop:sam}ลองนึกถึงคนหนุ่มสาวแข็งแรงสองคนที่เสียเลือดจนช็อก ห้ามเลือดได้ และ resuscitate สำเร็จ ทุกอย่างเท่ากันหมด','{twop:sam}Think of two healthy young people with severe hemorrhagic shock. In both, bleeding is controlled and resuscitation succeeds. Everything else is equal.'],
 ['b','{twop:a}คนหนึ่งกลับบ้านได้ในไม่กี่วัน {twop:b}อีกคนนอน ICU หลายสัปดาห์ด้วย multiple organ failure','{twop:a}One goes home in a few days. {twop:b}The other stays in intensive care for weeks with multiple organ failure.'],
 ['n','{twop:all}ความต่างขนาดนี้อธิบายด้วย cytokine ตัวเดียวหรือ cytokine storm ไม่ได้ ต้องดูชีววิทยาของทั้งร่างกาย','{twop:all}One rogue cytokine or a “cytokine storm” cannot explain such a gap. The biology of the whole organism has to be considered.'],
 ['n','{twop:why}และทั้งร่างกายรวมถึงยีนและสารจาก gut microbiome ด้วย เพราะ metabolite ของมันเข้า plasma และกระตุ้นภูมิคุ้มกันได้โดยตรง','{twop:why}That includes the genes and products of the gut microbiome, because its metabolites reach the plasma and can directly activate immune function.']]);

v('syl','False logic','A trap in reasoning',720,()=>
 P('dog',[360,250],mv(230,190,dog(1.5))+C(230,330,'A dog has four feet',{f:31,w:700}))+P('kit',[884,250],mv(740,190,kit(1.5))+C(740,330,'A cat has four feet',{f:31,w:700}))
 +P('so',[772,440],bx(190,376,620,84,'#fde8e6',RD,16,4)+C(470,430,'So a cat is a dog?',{f:36,w:700,c:RD})+xm(764,418,28))
 +P('med',[880,640],bx(60,520,880,150,'#fff',TE,16,4)+T(96,578,'Marker X changes when patients do badly.',{f:32})+T(96,632,'So X is the cause, and fixing X will help?',{f:32})+xm(880,622,28)),
 {dog:'First fact',kit:'Second fact',so:'The conclusion does not follow',med:'The same mistake at the bedside'});
v('alb','Albumin','Raising the marker does not raise the outcome',780,()=>{
 const tk=(x,n,c)=>bx(x-84,120,168,420,'#fff','#4d6468',18,5)+[1,2,3].map(i=>ln(`M${x+58} ${120+i*105}H${x+82}`,'#4d6468',4)).join('')+C(x,92,n,{f:32,w:700,c}),
 lv=(x,h,c)=>bx(x-79,535-h,158,h,c,null,13);
 return P('lvl',[338,460],tk(270,'Plasma albumin',GD)+A('all',lv(270,350,'#ffd98a'))+A('low',lv(270,90,'#ffd98a'))+A('inf same',lv(270,340,'#ffd98a')))+P('low',[336,506],A('low',ar('M270 200L270 400',RD,11)))
 +P('inf',[180,120],A('inf same',mv(100,170,bx(-40,-64,80,110,'#fff4d0',GD,12,4)+C(0,0,'Alb',{f:30,c:GD,w:700}))+ln('M100 218V300H186',GD,6)))
 +P('same',[806,506],tk(730,'Outcome',GN2)+A('all',lv(730,340,'#8fc7a0'))+A('low inf same',lv(730,96,'#e88a7a')))
 +P('mark',[640,392],ar('M370 330L630 330',GR,8,{d:1})+C(500,300,'goes with',{f:28,c:GR})+A('same inf',xm(500,372,30)+C(500,440,'does not cause',{f:28,c:RD,w:700})))
 +A('all',C(500,630,'Healthy: both are high',{f:34,w:700}))+A('low',C(500,622,'Albumin falls fast after trauma or a burn;|a low level goes with a worse outcome',{f:30,w:700}))+A('inf same',C(500,630,'Infuse albumin: the level rises, the outcome does not',{f:34,w:700}))+A('mark lvl',C(500,630,'A marker, not a cause',{f:34,w:700}))
 +C(500,730,'Levels are a sketch, not data',{f:25,c:GR})+A('mark lvl',lv(270,90,'#ffd98a')+lv(730,96,'#e88a7a'))},
 {lvl:'A strong prognostic marker',low:'It falls fast after injury',inf:'Albumin is infused',same:'The outcome does not follow',mark:'A surrogate marker'});
topic('marker',['syl','alb'],1,[
 ['b','{syl:dog}สุนัขมีสี่ขา {syl:kit}แมวก็มีสี่ขา {syl:so}แต่แมวไม่ใช่สุนัข การสรุปแบบนี้คือ syllogism ที่ผิด','{syl:dog}A dog has four feet. {syl:kit}A cat has four feet. {syl:so}That does not make a cat a dog. This is a faulty syllogism.'],
 ['b','{syl:med}การแพทย์พลาดแบบเดียวกันได้ เมื่อเห็นว่า biomarker เปลี่ยนไปพร้อมกับผลลัพธ์ แล้วสรุปว่ามันเป็นสาเหตุ','{syl:med}Medicine can make the same mistake when a biomarker changes together with the outcome and is then taken for the cause.'],
 ['b','{alb:low}Albumin ลดลงเร็วหลัง trauma หรือ burn และพยากรณ์ผลได้ดีมาก {alb:inf}แต่การให้ albumin ทดแทน {alb:same}ไม่ได้ทำให้ผลลัพธ์ดีขึ้น','{alb:low}Albumin falls fast after trauma or a burn and predicts the outcome very well. {alb:inf}Yet infusing albumin to restore its level {alb:same}does not change the outcome.'],
 ['n','{alb:mark}เพราะมันเป็น surrogate marker ของความผิดปกติ ไม่ใช่สาเหตุ อาจเป็นเหตุผลเดียวกับที่ยามุ่งเป้า cytokine หรือ chemokine ตัวเดียวล้มเหลวใน clinical trial หลายครั้ง','{alb:mark}Albumin is a surrogate marker of the disorder, not its cause. This may also be why drugs aimed at a single cytokine or chemokine have failed in so many clinical trials.']]);

v('flat','Take out one note','You cannot fix a piece by deleting one note',780,()=>{
 const y0=250,g=22,Y=n=>y0-n*g/2,nt=[[150,1,0],[222,4,1],[294,6,0],[366,4,1],[438,7,0],[510,4,1],[582,5,0],[654,4,1],[726,6,0],[798,4,1],[870,3,0]],fl=(x,y)=>ln(`M${x} ${y-40}V${y+12}M${x} ${y-8}C${x+20} ${y-22} ${x+22} ${y+4} ${x} ${y+12}`,DK,4.4),nn=(x,n,c)=>ov(x,Y(n),14,10.500,c||DK,null,0,`transform="rotate(-20 ${x} ${Y(n)})"`)+ln(`M${x+12.500} ${Y(n)-4}V${Y(n)-78}`,c||DK,4);
 return P('all2',[660,330],[0,1,2,3,4].map(i=>ln(`M60 ${y0-i*g}H940`,'#7d8f90',3)).join('')+ln(`M60 ${y0-4*g}V${y0}M940 ${y0-4*g}V${y0}`,DK,5)+nt.filter(n=>!n[2]).map(([x,n])=>nn(x,n)).join('')+[[222,294],[366,438],[510,582],[654,726],[798,870]].map(([a,b])=>'').join('')+A('all all2 ev',nt.filter(n=>n[2]).map(([x,n])=>nn(x,n)+fl(x-36,Y(n))).join(''))+A('cut',nt.filter(n=>n[2]).map(([x,n])=>ov(x-8,Y(n)-18,28,46,'none',RD,4,'stroke-dasharray="8 7"')).join('')))
 +P('cut',[554,170],A('cut',C(500,64,'All the B flats removed',{f:34,w:700,c:RD})))+A('all all2 ev',C(500,64,'Every note belongs to the whole',{f:34,w:700,c:TE}))
 +A('cut',C(500,372,'The chords and the harmony fall apart',{f:32,c:RD,w:700}))+A('all all2 ev',C(500,372,'chords, melody and harmony together',{f:32}))
 +P('ev',[900,664],bx(40,440,920,250,'#fff',GR,18,4)+T(76,490,'A real patient, all at once:',{f:31,w:700})+[['Back to the|operating room',s=>ln('M-26 22L8 -12',GR,6)+p('M6 -10L26 -36L30 -6L14 0Z','#dfe9eb','#4d6468',3)],['Blood|transfusion',s=>drop(0,-2,1.7)],['More|antibiotics',s=>bx(-32,-14,64,28,'#fff',RD,14,4)+p('M0 -12H18A12 12 0 0 1 18 12H0Z',RD,null)],['Many|drugs',s=>[[-18,-10],[14,-14],[0,12]].map(([x,y],i)=>ci(x,y,13,['#ffd23f','#9a74c4','#62b7a8'][i],DK,2.4)).join('')]].map(([n,f],i)=>mv(160+i*226,558,f())+C(160+i*226,628,n,{f:27})).join(''))
 +T(40,752,'Notes drawn as an example, not from a real piece',{f:25,c:GR})},
 {all2:'The notes work together',cut:'One kind of note is taken out',ev:'Many events at the same time'});
topic('note',['flat'],1,[
 ['b','{flat:all2}ถ้าไม่ชอบเพลง Nocturne ของ Chopin เพลงหนึ่ง {flat:cut}จะลบโน้ต B flat ทิ้งทั้งหมดแล้วหวังให้เพลงเพราะขึ้นไม่ได้ เพราะคอร์ดและทำนองเกี่ยวโยงกัน','{flat:all2}If you dislike a Chopin nocturne, {flat:cut}you cannot delete all the B flats and expect it to sound better. The chords, melodies and harmonies depend on one another.'],
 ['b','{flat:ev}ผู้ป่วยก็เช่นกัน เมื่อมีทั้งการกลับเข้าห้องผ่าตัด การให้เลือด การให้ antibiotic และยาหลายตัวพร้อมกัน ค่าเดียวอธิบายสาเหตุของผลลัพธ์ไม่ได้','{flat:ev}Patients are the same. With returns to the operating room, transfusions, antibiotics and many drugs all at once, no single measure can explain the cause of the outcome.'],
 ['n','{flat:all}สิ่งที่กำหนดผลมีทั้งประวัติชีวิตของ host และจุลชีพ ความหนักของโรค สิ่งรบกวนก่อน ระหว่าง และหลังผ่าตัด และการเปลี่ยนแปลงทาง physiology ระหว่างฟื้นตัว','{flat:all}What counts is the life history of the host and its microbes, the burden of disease, the disturbances before, during and after surgery, and the physiologic changes of recovery.'],
 ['n','{flat:ev}Molecular signature ที่สัมพันธ์กับการฟื้นตัวอาจอธิบายออกมาได้ แต่ค่าเดียวบอกสาเหตุของผลลัพธ์ไม่ได้','{flat:ev}Molecular signatures of recovery can be described, but no single one can explain the cause of the outcome.']]);

v('more','More is not better','Where extra measures stop helping',820,()=>{
 const S=[[84,120],[176,190],[268,260],[360,330],[452,392]],n1=['Clean|skin','Single|antibiotic','Careful|technique','Human|factors'],n2=['Wound protector','Stronger antiseptic','Wider antibiotics','Ultraviolet light','Filtered air'];
 return ln('M60 60V470H970',DK,5)+T(80,50,'Complications and infections',{f:28,c:GR})
 +P('few',[330,372],S.slice(0,4).map(([x,y],i)=>ln(`M${x} ${y}H${x+92}V${S[i+1][1]}`,GN2,11)).join('')+n1.map((t,i)=>ci(S[i][0]+118,S[i][1]+4,22,GN2)+C(S[i][0]+118,S[i][1]+14,i+1,{f:27,c:'#fff',w:700})).join(''))
 +P('ext',[790,426],ln('M452 392H950',OR,11)+[0,1,2,3,4].map(i=>ci(500+i*100,392,22,'#fff',OR,5)+C(500+i*100,402,'+',{f:34,c:OR,w:700})).join('')+C(720,344,'no further fall',{f:31,c:OR,w:700}))
 +bx(40,510,430,240,'#e4f3e4',GN2,16,4)+T(66,556,'These helped',{f:31,w:700,c:GN2})+['Cleaning the skin','One agent antibiotic','Meticulous technique','Human factors analysis'].map((t,i)=>ci(84,592+i*40,17,GN2)+C(84,601+i*40,i+1,{f:24,c:'#fff',w:700})+T(112,601+i*40,t,{f:28})).join('')
 +bx(500,510,460,240,'#fff1dc',OR,16,4)+T(526,556,'These did not change the rate',{f:30,w:700,c:OR})+n2.map((t,i)=>T(536,592+i*34,'+  '+t,{f:28})).join('')+T(60,802,'Steps are a sketch, not data',{f:25,c:GR})},
 {few:'Simple measures work',ext:'Adding more changes nothing'});
topic('more',['more'],1,[
 ['b','{more:few}การทำความสะอาดผิวหนัง การให้ antibiotic ตัวเดียวก่อนผ่าตัด เทคนิคที่ประณีต และการวิเคราะห์ human factors ช่วยให้ภาวะแทรกซ้อนลดลงจนต่ำเป็นประวัติการณ์','{more:few}Cleaning the skin, a single antibiotic before surgery, meticulous technique and human factors analysis have brought complications to a record low.'],
 ['b','{more:ext}แต่การเพิ่มสิ่งต่าง ๆ เข้าไปอีก ไม่ว่า wound protector, antiseptic ที่แรงขึ้น, extended-spectrum antibiotic, แสง ultraviolet หรืออากาศกรอง ผู้เขียนบอกว่าไม่ได้เปลี่ยนอัตราการติดเชื้อ','{more:ext}Adding more, such as wound protectors, stronger antiseptics, extended-spectrum antibiotics, ultraviolet light or filtered air, does not change infection rates, according to the authors.'],
 ['n','{more:all}ความคิดว่าถ้ามีบ้างแล้วดี มีมากต้องดีกว่า จึงไม่ใช่ทางที่ควรเดินต่อ','{more:all}“If some is good, more must be better” is therefore not a useful way forward.'],
 ['n','{more:ext}เรื่อง antibiotic ให้อ่านอย่างระวัง เอกสารอ้างอิงหนึ่งที่ผู้เขียนใช้มีชื่อเรื่องบอกตรงกันข้าม ดูหมายเหตุท้ายบท','{more:ext}Read the antibiotic point with care. One of the papers cited for it says the opposite in its own title. See the source notes at the end of the chapter.']]);

v('o2t','Two oxygen trials','Two trials of high oxygen, two answers',740,()=>{
 const bar=(x,y0,a,b,c)=>bx(x,y0-a,70,a,'#9db3b1',null,5)+bx(x+100,y0-b,70,b,c,null,5)+C(x+35,y0+34,'usual',{f:26})+C(x+135,y0+34,'high O₂',{f:26});
 const pn=(k,x,n,a,b,c,t,q,m)=>P(k,q,bx(x,70,420,480,'#fff',c,18,4)+C(x+210,122,n,{f:31,w:700,c})+T(x+34,184,'SSI rate',{f:27,c:GR})+ln(`M${x+60} 460H${x+360}`,DK,4)+bar(x+126,460,a,b,c)+C(x+210,532,t,{f:30,w:700,c}));
 return pn('t1',40,'First trial',210,104,GN2,'fewer infections',[366,430])+pn('t2',540,'Second trial, later',130,226,RD,'more infections',[866,430])
 +ar('M468 300L532 300',GR,9)+P('why',[812,650],mv(130,640,o2(2.4))+T(196,632,'High oxygen was meant to prevent|tissue hypoxia, a risk factor for infection',{f:29}))+C(500,722,'Bars are a sketch, not data',{f:25,c:GR})},
 {t1:'A substantial benefit',t2:'The opposite result',why:'The reason it was tried'});
v('o2m','What oxygen did to the gut','High oxygen in a mouse',800,()=>{
 const air='all',hi='hi gut lun';
 const lung=(x,c,k)=>p(`M${x-6} 470C${x-44} 480 ${x-60} 560 ${x-56} 616C${x-34} 630 ${x-12} 618 ${x-6} 600ZM${x+6} 470C${x+44} 480 ${x+60} 560 ${x+56} 616C${x+34} 630 ${x+12} 618 ${x+6} 600Z`,c,k,4)+ln(`M${x} 440V490L${x-16} 516M${x} 490L${x+16} 516`,'#d9e5e6',8);
 return p('M250 330V170C250 60 750 60 750 170V330Z','#e6f1fb','#5a8fd0',5)+P('hi',[640,300],mv(480,260,mouse(1.7))+A(hi,spread(15,280,104,440,116,56,8,(x,y)=>y>104+Math.abs(x-500)*.3).map(([x,y],i)=>wob(i,mv(x,y,o2(1.15),{r:i*40}))).join('')))
 +A(air,C(500,380,'Breathing room air',{f:31,w:700}))+A(hi,C(500,380,'Breathing high oxygen',{f:31,w:700,c:BL}))
 +P('gut',[300,640],ci(230,570,130,'#fff6e2',GN2,6)+A(air,comm('aabyabaybaae',140,480,180,180,50,7,{ok:inC(230,570,98)}))+A(hi,comm('epe',150,490,160,160,80,7,{ok:inC(230,570,98)})+[[190,540],[270,600],[220,636]].map(([x,y])=>ln(`M${x-12} ${y-12}L${x+12} ${y+12}M${x+12} ${y-12}L${x-12} ${y+12}`,'#b9c8c6',5)).join(''))+C(230,740,'Gut anaerobes',{f:29,w:700}))
 +P('lun',[806,600],ci(760,570,130,'#fff',RD,6)+A(air,lung(760,'url(#lu)','#b4695b'))+A(hi,lung(760,'#d4483c','#7d1519')+[[724,560],[792,540],[790,592],[730,600]].map(([x,y])=>mv(x,y,mac(1,.3))).join(''))+C(760,740,'Lungs',{f:29,w:700}))
 +ar('M384 570L604 570',RD,9,{d:1})+A(hi,C(496,540,'then',{f:28,c:RD}))},
 {hi:'High inspired oxygen',gut:'Obligate anaerobes disappear',lun:'The lungs become inflamed'});
topic('o2',['o2t','o2m'],1,[
 ['b','{o2t:why}เคยเสนอให้ oxygen ความเข้มข้นสูงระหว่างผ่าตัด เพื่อกัน tissue hypoxia ซึ่งเป็น risk factor ของ SSI','{o2t:why}High inspired oxygen during surgery was once proposed to prevent tissue hypoxia, a known risk factor for surgical site infection.'],
 ['b','{o2t:t1}Randomized trial แรกพบว่า SSI ลดลงชัดเจน {o2t:t2}แต่ trial ต่อมาที่ตีพิมพ์ 5 ปีให้หลังกลับพบว่า SSI เพิ่มขึ้น','{o2t:t1}The first randomized trial showed a clear fall in infections. {o2t:t2}A later trial, published 5 years afterward, showed more infections.'],
 ['b','{o2m:hi}คำอธิบายมาจากหนู เมื่อได้ oxygen สูง {o2m:gut}obligate anaerobe ที่เป็นประโยชน์ในลำไส้หายไป {o2m:lun}ปอดอักเสบและผลลัพธ์แย่ลง','{o2m:hi}Mice gave an explanation. With high oxygen, {o2m:gut}the helpful obligate anaerobes in the gut were lost, {o2m:lun}the lungs became inflamed and the outcome was poor.'],
 ['n','{o2m:all}การรักษาที่ดูมีเหตุผลกับเนื้อเยื่อหนึ่งอาจทำร้ายอีกระบบ จึงต้องเข้าใจกลไกทั้งร่างกาย ไม่ใช่ดูแค่ว่าอะไรสัมพันธ์กับอะไร','{o2m:all}A treatment that makes sense for one tissue can harm another system. That is why the mechanism in the whole organism matters, and not only what goes with what.']]);
// ---------- 7 Elite survivors ----------
const rad=(x,y,r=34)=>ci(x,y,r,'#ffd23f',DK,4)+[0,120,240].map(a=>{const q=(t,k)=>`${R(x+k*Math.cos((a+t-90)*Math.PI/180))} ${R(y+k*Math.sin((a+t-90)*Math.PI/180))}`;return p(`M${q(-28,r*.28)}L${q(-28,r*.82)}A${r*.82} ${r*.82} 0 0 1 ${q(28,r*.82)}L${q(28,r*.28)}Z`,DK,null)}).join('')+ci(x,y,r*.14,DK);
v('eli','Elite survivors','Three of twenty mice lived',780,()=>{
 const sv=[3,11,17],xy=i=>[116+(i%5)*192,210+Math.floor(i/5)*122];
 return P('dose',[534,92],rad(500,62,44)+T(570,52,'Lethal dose of radiation',{f:31,w:700})+T(570,92,'to the whole body',{f:29}))
 +P('dead',[330,356],Array.from({length:20},(_,i)=>sv.includes(i)?'':(A('all dose',mv(...xy(i),mouse(.66)))+A('dead sur micro',mv(...xy(i),mouse(.66,{flat:1}),{o:.38})))).join(''))
 +P('sur micro',[xy(11)[0]+50,xy(11)[1]+20],A('all dose dead',sv.map(i=>mv(...xy(i),mouse(.66))).join(''))+A('sur micro',sv.map(i=>ci(xy(i)[0]-4,xy(i)[1]-6,64,'#e4f3e4',GN2,5)+mv(...xy(i),mouse(.66))).join('')))
 +P('micro2',[xy(3)[0]+36,xy(3)[1]+30],A('micro',sv.map((i,j)=>comm('abyab',xy(i)[0]-46,xy(i)[1]-70,92,40,26,40+j,{s:.5})).join('')))
 +A('all dose',C(500,730,'20 mice',{f:34,w:700}))+A('dead',C(500,730,'Most died',{f:34,w:700,c:GR}))+A('sur',C(500,730,'3 of 20 were alive over 500 days: elite survivors',{f:33,w:700,c:GN2}))+A('micro',C(500,730,'The survivors carried a distinct gut community',{f:33,w:700,c:GN2}))},
 {dose:'Total body irradiation',dead:'Most mice died',sur:'3 of 20 survived',micro:'A distinct gut microbiome',micro2:'A distinct gut microbiome'});
v('fmt','Pass it on','The protection moves with the microbes',780,()=>{
 const rw=(y,n,k,gf,q)=>P(k,q,bx(470,y-120,490,222,'#fff',k==='gfr'?BL:GR,18,4)+T(496,y-78,n,{f:29,w:700,c:k==='gfr'?BL:DK})+mv(650,y+34,mouse(1.15))+comm('abyab',590,y-62,120,34,27,gf+50,{s:.58})+[0,1,2].map(i=>ln(`M${836+i*34} ${y-60}L${800+i*34} ${y}`,'#e0a800',7)).join('')+p(`M790 ${y-10}C800 ${y+40} 760 ${y+66} 744 ${y+74}C728 ${y+66} 730 ${y+20} 738 ${y-22}C756 ${y-20} 776 ${y-24} 790 ${y-10}Z`,'#8fc7a0',GN2,4)+T(806,y+66,'lives',{f:32,w:700,c:GN2}));
 return P('don',[290,430],ci(190,390,130,'#e4f3e4',GN2,6)+mv(184,430,mouse(1.35))+comm('abyabay',104,290,170,60,38,61,{s:.75})+C(190,566,'Elite survivor',{f:31,w:700,c:GN2}))
 +ar('M330 350C390 320 410 260 452 230',OR,9)+ar('M330 430C390 460 410 520 452 556',OR,9)+T(350,398,'transfer',{f:28,c:OR,w:700})
 +rw(210,'Germ-free mouse','gfr',1,[704,258])+rw(570,'Conventionally housed mouse','cv',2,[704,618])+mv(904,60,rad(0,0,34))+T(496,54,'then radiation',{f:29})},
 {don:'Microbes of an elite survivor',gfr:'Germ-free recipient',cv:'Conventional recipient'});
topic('elite',['eli','fmt'],1,[
 ['b','{eli:dose}งานวิจัยหนึ่งฉายรังสีทั้งตัวหนูในขนาดที่ทำให้ตาย {eli:dead}ส่วนใหญ่ตายจริง {eli:sur}แต่มีหนู 3 จาก 20 ตัวรอดนานเกิน 500 วัน เรียกว่า elite survivor','{eli:dose}In one study, mice were given a lethal dose of total body irradiation, {eli:dead}and most died. {eli:sur}Yet 3 of 20 mice survived over 500 days. They were called elite survivors.'],
 ['b','{eli:micro}หนูที่รอดมี gut microbiome ต่างจากตัวอื่น','{eli:micro}The gut microbiome of the survivors was different from that of the others.'],
 ['b','{fmt:don}เมื่อย้าย microbiome ชุดนี้ {fmt:gfr}ให้หนู germ-free {fmt:cv}หรือหนูที่เลี้ยงตามปกติ หนูผู้รับก็ทนรังสีได้ เรียกว่า radioprotective','{fmt:don}When this microbiome was moved {fmt:gfr}into germ-free mice {fmt:cv}or mice housed in the usual way, it protected them from radiation too.'],
 ['n','{fmt:all}ผลที่เดินตามจุลชีพไปถึงตัวรับ คือหลักฐานเชิงสาเหตุแบบเดียวกับเรื่อง multiple sclerosis และ anastomotic leak','{fmt:all}An effect that travels with the microbes is evidence of cause, just as in the stories of multiple sclerosis and anastomotic leak.']]);
v('mets','Two protective metabolites','Two small molecules and who makes them',840,()=>{
 const lab=(x,y,t,c=DK)=>`<text class="lt nw" x="${x}" y="${y}" text-anchor="middle" style="font-size:7px;fill:${c};font-weight:700">${t}</text>`;
 const ica=mv(0,0,p(HEX(8),'#ffc93c','#7a5300',1)+p(IND+'Z','#ffc93c','#7a5300',1)+ln('M14.540 -6.470L17.500 -15.500M17.500 -15.500L25 -18.500M17 -17.200L24.300 -20.200','#7a5300',1.1)+ci(27.500,-20.200,3.6,'#e0503a','#7a1a10',.6)+lab(27.500,-17.800,'O','#fff')+ci(14.540,8.600,3.6,'#3f74c4','#1c3f7a',.6)+lab(14.540,11,'N','#fff'),{});
 const kya=mv(0,0,p(HEX(8),'#ff9f6b','#7c2d00',1)+mv(13.860,0,p(HEX(8),'#ff9f6b','#7c2d00',1))+ln('M13.860 -8V-14M20.780 4L27.500 8M27.500 8L33 4.500M27.500 8V14.500','#7c2d00',1.1)+[[13.860,-16.500],[35,3.200],[27.500,17]].map(([x,y])=>ci(x,y,3.6,'#e0503a','#7a1a10',.6)+lab(x,y+2.400,'O','#fff')).join('')+ci(13.860,8,3.6,'#3f74c4','#1c3f7a',.6)+lab(13.860,10.400,'N','#fff'),{});
 return P('ica',[332,196],bx(30,40,450,240,'#fff8e2',GD,18,4)+mv(190,176,ica,{s:5.4})+C(255,326,'1H-indole-3-|carboxaldehyde',{f:31,w:700,c:GD}))
 +P('kya',[850,196],bx(520,40,450,240,'#fff0e6',OR,18,4)+mv(680,162,kya,{s:5.4})+C(745,340,'Kynurenic acid',{f:31,w:700,c:OR}))
 +P('s1',[296,470],ln('M255 380V416',GR,5)+[0,1].map(i=>M('ab'[i],210+i*90,452,{s:1.6})).join('')+C(255,522,'gut microbes only',{f:30,w:700,c:GN2}))
 +P('s2',[790,470],ln('M745 380V416',GR,5)+M('b',650,452,{s:1.6})+C(714,464,'+',{f:44,w:700})+mv(806,452,p(loop([[34,0],[22,24],[-4,30],[-30,18],[-34,-8],[-14,-28],[16,-28]]),'#f8d8c6','#b5654d',3)+ov(0,0,12,10,'#8a64a8','#4b2f6b',1.6))+C(745,522,'gut microbes and host cells',{f:30,w:700,c:OR}))
 +P('pla',[770,636],vess(612,34,{x0:30,x1:970,rx:30,n:5,t:14,rbc:1})+run('M60 612H940',4,9,i=>i%2?ind(1.6):kyn(1.5),{fade:1})+T(420,560,'',{}))+C(500,686,'higher in the plasma of surviving mice',{f:29,c:RD,w:700})
 +P('mac',[640,790],mv(250,768,mac(1,.95))+ar('M330 768L470 768',DK,8)+C(400,746,'AhR',{f:28,w:700,c:VI})+mv(596,768,mac(2,1.05))+T(730,780,'M1 to M2',{f:34,w:700,c:GN2}))},
 {ica:'Made only by gut microbes',kya:'Made by microbes and by us',s1:'Source: gut microbiota only',s2:'Source: microbiota and host cells',pla:'Enriched in the plasma',mac:'Both act on the macrophage'},2);
topic('mets',['mets'],1,[
 ['b','{mets:pla}Untargeted metabolomics พบ metabolite สำคัญสองตัวที่สูงใน plasma ของหนูที่รอด และป้องกันรังสีได้จริงในสัตว์ทดลอง','{mets:pla}Untargeted metabolomics found two key metabolites that were high in the plasma of the survivors and that protected animals from radiation.'],
 ['b','{mets:ica}ตัวแรกคือ 1H-indole-3-carboxaldehyde {mets:s1}ซึ่งมีแต่จุลชีพในลำไส้ที่สร้างได้ {mets:kya}ตัวที่สองคือ kynurenic acid {mets:s2}สร้างได้ทั้งจากจุลชีพและเซลล์ของ host','{mets:ica}The first is 1H-indole-3-carboxaldehyde, {mets:s1}which only gut microbes can make. {mets:kya}The second is kynurenic acid, {mets:s2}which both gut microbes and host cells can make.'],
 ['b','{mets:mac}ทั้งคู่กระตุ้น aryl hydrocarbon receptor บน macrophage ให้เปลี่ยนจาก M1 ไป M2 อย่างราบรื่น','{mets:mac}Both have been shown to activate the aryl hydrocarbon receptor on macrophages, for a smooth change from M1 to M2.'],
 ['n','{mets:all}การฟื้นจากการบาดเจ็บที่ถึงตายจึงต้องใช้สารจากทั้งสองฝั่ง และการวิเคราะห์แบบ multiomics ควรรวม metabolite จากจุลชีพไว้ด้วยเสมอ','{mets:all}Recovery from a lethal injury therefore needs molecules from both sides, and a multiomics study should always include metabolites from the microbiota.']]);
// ---------- 8 Sudden injury and the gut ----------
v('sud','Within hours','Any sudden insult reaches the gut',820,()=>{
 const ic=(k,x,n,s)=>P(k,[x+46,132],ci(x,110,80,'#fff',RD,5)+mv(x,110,s)+C(x,228,n,{f:29,w:700})+ar(`M${x} 246L${R(500+(x-500)*.32)} 300`,RD,8));
 const be='all str mi inj',af='gut fa';
 return ic('str',170,'Stroke',p(loop([[-56,10],[-48,-26],[-16,-46],[24,-42],[52,-18],[56,12],[34,28],[-32,30]]),'#f3c6bd','#a8604f',3.4)+ln('M-34 -12C-18 -28 -8 -8 6 -24M-24 12C-6 0 10 18 30 2','#c9806f',3.4)+p(loop([[16,-30],[40,-20],[44,4],[24,6],[10,-8]]),'#7d1519',null))
 +ic('mi',500,'Myocardial infarction',p('M-34 -20C-52 8 -26 46 8 58C40 40 52 6 36 -18C20 -34 -14 -36 -34 -20Z','#d4584c','#7d1519',4)+ln('M-10 -26C-14 -52 14 -58 24 -44','#d4584c',15)+ln('M8 -28C10 -10 16 10 12 34M12 0C24 4 28 12 30 20','#ffe0b0',4)+p(loop([[8,20],[28,22],[26,42],[10,54],[-6,40]]),'#5a1a1e',null))
 +ic('inj',830,'Surgical injury',ln('M-40 40L4 -8',GR,10)+p('M0 -6L30 -46L38 0L14 10Z','#dfe9eb','#4d6468',4))
 +P('gut',[590,452],mv(500,430,colon(.98))+lens(500,440,74,'#7a5230',bx(420,360,160,160,'#fff6e2')+A(be,comm('aabyabaybay',444,384,112,112,36,63,{s:.72,ok:inC(500,440,58)}))+A(af,comm('eaep',444,384,112,112,50,65,{s:.8,ok:inC(500,440,56)})),1))
 +P('fa',[906,712],bx(40,630,920,150,'#fff','#0b6b78',18,4)+T(70,676,'Short-chain fatty acids in the gut',{f:30,w:700,c:'#0b6b78'})+[...Array(10)].map((_,i)=>i?A(be+' gut',mv(108+i*76,730,fa(4,1.25))):mv(108,730,fa(4,1.25))).join('')+A('fa',T(180,744,'near 90% gone within an hour',{f:33,w:700,c:RD})+clock(860,706,52,12,60)))
 +A(af,T(56,420,'altered',{f:31,c:RD,w:700})+T(56,456,'within hours',{f:29,c:RD}))},
 {str:'Stroke',mi:'Myocardial infarction',inj:'Surgical injury',gut:'Composition and function change',fa:'Fatty acids almost disappear'});
topic('sudden',['sud'],1,[
 ['b','{sud:str}ตั้งแต่ปี 2011 นักวิจัยในญี่ปุ่นพบว่าการบาดเจ็บเฉียบพลันทุกแบบ ไม่ว่า stroke, {sud:mi}myocardial infarction {sud:inj}หรือการผ่าตัด {sud:gut}ทำให้องค์ประกอบและหน้าที่ของ gut microbiome เปลี่ยนไปอย่างมากภายในไม่กี่ชั่วโมง','{sud:str}As far back as 2011, researchers in Japan found that any sudden insult, whether a stroke, {sud:mi}a myocardial infarction {sud:inj}or a surgical injury, {sud:gut}changes the make-up and function of the gut microbiome dramatically within hours.'],
 ['b','{sud:fa}กลุ่มเดียวกันพบว่า short-chain fatty acid ในลำไส้หายไปเกือบ 90% ภายในหนึ่งชั่วโมงหลังบาดเจ็บ','{sud:fa}The same group showed that nearly 90% of the short-chain fatty acids in the gut are gone within an hour of injury.'],
 ['n','{sud:gut}แม้จุดที่ป่วยจะเป็นสมองหรือหัวใจ ชุมชนในลำไส้ก็ยังเปลี่ยนตามสภาพของ host','{sud:gut}Even when the injury is in the brain or the heart, the community in the gut changes with the state of the host.'],
 ['n','{sud:fa}เวลาหนึ่งชั่วโมงสั้นกว่าการผ่าตัดใหญ่ส่วนมาก ข้อสังเกตนี้เพิ่มเข้ามาเพื่อให้เห็นภาพ ไม่ได้มาจากในเล่ม','{sud:fa}One hour is shorter than most major operations. That comparison was added here and is not in the chapter.']]);
v('oxy','Life without oxygen','The helpers live almost without oxygen',860,()=>{
 const g=rng(71),ox=Array.from({length:44},()=>{const u=g();return[g()*960+20,505+u*u*0+Math.pow(g(),.7)*300]}).filter(([x,y])=>y<800);
 return wall({y:430,cr:[130,500,870],dp:130,bot:860,lum:'#fff1cf'})+vess(740,34,{n:6,t:16})
 +P('tis',[700,650],ox.filter(([x,y])=>y>610&&Math.abs(y-740)>48).slice(0,20).map(([x,y],i)=>wob(i,mv(x,y,o2(1.05),{r:i*50}))).join('')+T(250,640,'Tissue: plenty of oxygen',{f:29,w:700,c:'#235a8e',h:1}))
 +P('ana',[330,350],comm('abyabaybaby',40,226,920,130,86,72,{s:1.2}))+T(24,412-30,'',{})
 +P('tor',[930,52],bx(706,20,276,60,'#fff',BL,30,4)+C(844,60,'1 to 5 torr oxygen',{f:28,w:700,c:BL}))
 +P('sc',[300,176],bx(20,20,296,184,'#ffffffee','#0b6b78',16,3.4)+T(36,58,'Short-chain fatty acids',{f:25,w:700,c:'#0b6b78'})+[['butyrate',4],['propionate',3],['acetate',2]].map(([n,c],i)=>mv(78,92+i*42,fa(c,1.15))+T(130,101+i*42,n,{f:28})).join(''))
 +P('in',[640,176],bx(328,20,366,184,'#ffffffee',GD,16,3.4)+T(346,58,'Indoles',{f:27,w:700,c:GD})+['tryptophol','indole-3-acetic acid','indole-3-carboxylic acid'].map((n,i)=>mv(362,92+i*42,ind(1.05))+T(390,101+i*42,n,{f:26})).join(''))
 +run('M560 330C600 420 690 480 690 600C690 680 720 720 760 740',5,6,i=>i%2?ind(1.4):fa(4,1.05),{fade:1})},
 {tor:'Oxygen tension in the colon',ana:'Obligate anaerobes',tis:'The tissue below is rich in oxygen',sc:'Butyrate, propionate, acetate','in':'Three of the indoles'},2);
topic('anaer',['oxy'],1,[
 ['b','{oxy:ana}จุลชีพส่วนใหญ่ในลำไส้คนเป็น anaerobe อยู่ใน colon {oxy:tor}ที่มี oxygen tension เพียง 1 ถึง 5 torr','{oxy:ana}Most microbes of the human gut are anaerobes that live in the colon, {oxy:tor}where the oxygen tension is only 1 to 5 torr.'],
 ['b','{oxy:sc}กลุ่ม obligate anaerobe นี่เองที่สร้าง short-chain fatty acid คือ butyrate, propionate, acetate {oxy:in}และ indole เช่น tryptophol, indole-3-acetic acid และ indole-3-carboxylic acid','{oxy:sc}These obligate anaerobes make the short-chain fatty acids butyrate, propionate and acetate, {oxy:in}and indoles such as tryptophol, indole-3-acetic acid and indole-3-carboxylic acid.'],
 ['n','{oxy:ana}เมื่อสภาพของ host เปลี่ยน ชุมชนนี้ก็เปลี่ยนทันที ถ้า obligate anaerobe หายไป ภูมิคุ้มกันของ host อาจตอบสนองต่อการบาดเจ็บได้แย่ลงมาก','{oxy:ana}When the condition of the host changes, this community changes at once. If the obligate anaerobes are lost, the response to injury may be badly impaired.'],
 ['n','{oxy:tis}ภาพเพิ่มเรื่อง oxygen ในเนื้อเยื่อใต้ผนังลำไส้เข้ามา เพื่อให้เห็นว่าสองฝั่งต่างกันแค่ไหน','{oxy:tis}The oxygen in the tissue under the gut wall was added to the picture, to show how different the two sides are.']]);
v('deal','A fair exchange','What each side gives',760,()=>{
 const it=(x,y,n,s)=>ci(x,y,50,'#fff',GR,3.4)+mv(x,y,s)+C(x,y+86,n,{f:28});
 return P('hst',[232,360],mv(150,330,body({f:'#f3d6c0',s:'#b98f74'}),{s:.78})+C(150,632,'Host',{f:34,w:700,c:OR}))+P('mic',[906,370],ci(840,310,120,'#fff6e2',GN2,6)+comm('aabyabayb',760,230,160,160,50,81,{ok:inC(840,310,82)})+C(840,480,'Gut microbes',{f:34,w:700,c:GN2}))
 +P('giv',[662,200],ar('M270 60L720 60',OR,11)+[['shelter',p('M-30 0L0 -28L30 0V28H-30Z','#ffe0b8',OR,4)],['food',ov(0,8,32,12,'#fff','#8ba0a3',3)+p('M-22 6C-22 -14 22 -14 22 6Z','#c98f5a','#7a4b22',3)],['upkeep',p('M0 28C-40 0 -30 -30 -8 -26C-2 -24 0 -18 0 -14C0 -18 2 -24 8 -26C30 -30 40 0 0 28Z','#e0503a','#7d1519',3)]].map(([n,s],i)=>it(330+i*150,146,n,s)).join(''))
 +P('ret',[590,520],[['digestion',mv(-6,8,colon(.24,{app:0}))],['nutrients',ln('M0 26V-6',GN2,5)+p('M0 -4C-24 -4 -26 -26 -24 -30C-6 -30 2 -18 0 -4ZM0 6C22 6 26 -12 24 -18C8 -18 -2 -8 0 6Z','#8fc75a','#3d6b16',3)],['metabolites',mv(-14,-10,ind(1.15))+mv(4,14,fa(4,1))]].map(([n,s],i)=>it(330+i*150,440,n,s)).join('')+ar('M720 590L270 590',GN2,11))
 +C(500,700,'Both sides gain from the other',{f:33,w:700})},
 {hst:'The host',mic:'The gut microbes',giv:'Shelter, food, health maintenance',ret:'Digestion, nutrients, metabolites'});
v('hib','The community goes quiet','When the host is in danger, the microbes go quiet',780,()=>{
 const Z=spread(20,70,80,840,250,90,83);
 return wall({y:420,cr:[150,840],dp:120,bot:700,lum:'#fff6e2'})+P('act',[560,250],A('all act',Z.map(([x,y,r],i)=>wob(i,M('aby'[i%3],x,y,{r:i%3===2?r*.3:r*.6,s:1.15}))).join('')+run('M320 300C330 420 340 500 330 620',4,5,i=>i%2?ind(1.5):fa(4,1.1),{fade:1})+run('M640 300C650 420 660 500 650 620',4,5,i=>i%2?fa(4,1.1):ind(1.5),{fade:1})))
 +A('slp shd',bx(0,0,1000,400,'#1d3a4a',null,0,0,'opacity=".62"'))+P('slp',[590,226],A('slp shd',Z.filter((_,i)=>i%2).map(([x,y,r],i)=>mv(x,y,mic['aby'[i%3]](),{r:i%3===2?0:r*.2,s:1.15,o:.75})+T(x+22,y-16,'z',{f:30,c:'#fff',w:700})+T(x+40,y-34,'z',{f:25,c:'#fff',w:700})).join('')))
 +P('shd',[560,440],A('shd',ln('M30 398H970','#ffd23f',9,'stroke-dasharray="22 12"')+T(250,372,'no attack on the deeper tissues',{f:31,c:'#fff',w:700})))
 +A('all act',C(500,750,'A healthy host: busy microbes, plenty of metabolites',{f:31,w:700,c:GN2}))+A('slp shd',C(500,750,'A host in danger: fewer, quieter, harmless for now',{f:31,w:700,c:BL}))},
 {act:'Active in a healthy host',slp:'Composition and function turned down',shd:'They hold back from invading'},2);
topic('deal',['deal','hib'],1,[
 ['b','{deal:giv}แบคทีเรียได้ที่อยู่ อาหาร และการดูแลจาก host {deal:ret}ส่วน host ได้การย่อยอาหาร สารอาหาร และ metabolite กลับมา ทั้งสองฝ่ายได้ประโยชน์','{deal:giv}Bacteria get shelter, food and health maintenance from the host. {deal:ret}The host gets digestion, key nutrients and metabolites in return. Both sides gain.'],
 ['b','{hib:slp}เมื่อ host บาดเจ็บหนัก จุลชีพเหมือนเข้าสู่ภาวะจำศีล ลดทั้งองค์ประกอบและหน้าที่ลง','{hib:slp}When the host is badly hurt, the microbes seem to hibernate and turn down their composition and function.'],
 ['n','{hib:shd}มองตามวิวัฒนาการก็สมเหตุสมผล การบุกเนื้อเยื่อตอนที่ host อ่อนแอจะทำให้ที่อยู่ของตัวเองพังไปด้วย','{hib:shd}In evolutionary terms this makes sense. Invading a weak host would destroy their own home.'],
 ['n','{hib:all}คำถามที่น่าสนใจกว่าคือ จุลชีพรู้ได้อย่างไรว่า host ป่วย ซึ่งพาไปสู่หัวข้อถัดไป','{hib:all}The more interesting question is how microbes can tell that the host is sick. That is the next topic.']]);
v('jump','When the host is lost','What bacteria gain when the host is dying',760,()=>{
 const st=(k,x,y,n,t,s,q)=>P(k,q,bx(x,y,440,290,'#fff',k==='viru'?RD:GR,18,4)+ci(x+40,y+40,24,k==='viru'?RD:TE)+C(x+40,y+50,n,{f:29,c:'#fff',w:700})+T(x+80,y+50,t,{f:29,w:700,c:k==='viru'?RD:DK})+s);
 return st('viru',40,40,'1','Host no longer useful',mv(220,268,mouse(1.25))+comm('epep',328,140,84,80,46,91,{s:.9})+T(80,134,'virulence|genes on',{f:27,c:RD}),[346,280])
 +ar('M488 180L516 180',DK,8)+st('die',524,40,'2','The host dies',mv(720,250,mouse(1.35,{flat:1,c:'#c9c4bb'}))+M('e',650,230,{s:.9})+M('p',730,218,{s:.9})+M('e',780,240,{s:.9}),[830,256])
 +ar('M744 340L744 384',DK,8)+st('eat',524,394,'3','A healthy animal feeds',mv(660,570,dog(1.02))+mv(860,620,mouse(.7,{flat:1,c:'#c9c4bb'}))+M('e',850,590,{s:.7})+M('p',890,596,{s:.7}),[720,610])
 +ar('M516 540L488 540',DK,8)+st('new',40,394,'4','A new home',mv(230,570,dog(1.25))+M('e',200,560,{s:.8})+M('p',250,566,{s:.8})+M('e',226,590,{s:.7}),[296,608])},
 {viru:'They sense it and turn virulent',die:'The host dies',eat:'A scavenger eats the carcass',new:'The bacteria have a new host'});
v('qs','Sense and respond','How bacteria and host sense each other',800,()=>{
 const sig=(q,n,c)=>q.flatMap(([x,y],i)=>Array.from({length:n},(_,j)=>{const a=i*1.7+j*2.1;return wob(i+j,ci(x+42*Math.cos(a),y+34*Math.sin(a),6,c,'#fff',1.4))})).join(''),F=[[190,190],[470,130],[760,220]],K=spread(12,90,74,820,196,100,93);
 return bx(20,20,960,360,'#fff6e2','#c9a86a',20,4)+P('few',[520,166],A('all few',F.map(([x,y],i)=>M('ep'[i%2],x,y,{s:1.3,r:i*30})).join('')+sig(F,2,'#5a8fd0')))
 +P('many',[560,250],A('many two',K.map(([x,y,r],i)=>M('ep'[i%2],x,y,{s:1.3,r:r*.5})).join('')+sig(K,4,'#5a8fd0')))
 +A('all few',bx(60,300,30,56,'#fff','#5a8fd0',6,3)+bx(63,340,24,13,'#5a8fd0',null,3)+T(106,340,'signal level low: genes off',{f:29,c:BL,w:700}))+A('many two',bx(60,300,30,56,'#fff',RD,6,3)+bx(63,304,24,49,RD,null,3)+T(106,340,'signal level high: virulence genes on',{f:29,c:RD,w:700}))
 +P('two',[640,560],Array.from({length:12},(_,i)=>bx(20+i*80,600,80,90,'#f2b49c','#b5654d',10,3)+ov(60+i*80,660,14,11,'#8a64a8','#4b2f6b',2)).join('')+A('two',two(360,404,360,590,OR)+two(640,404,640,590,OR)))
 +T(30,744,'Gut lining of the host',{f:29,w:700})+A('two',T(690,506,'telesensing',{f:34,w:700,c:OR}))+T(400,744,'Signal threshold: added to explain quorum sensing',{f:24,c:GR})},
 {few:'Few bacteria, little signal',many:'Many bacteria, strong signal',two:'Host and bacteria talk both ways'},1.4);
topic('turn',['jump','qs'],1,[
 ['b','{jump:viru}ถ้าแบคทีเรียรับรู้ว่า host ไม่มีประโยชน์ต่อการอยู่รอดอีกแล้ว มันอาจเพิ่ม virulence คือความสามารถในการทำอันตราย','{jump:viru}If bacteria sense that the host no longer helps them to survive, they can respond with more virulence, the power to do harm.'],
 ['b','{jump:die}การทำให้ host ตายเปิดทางให้ย้ายบ้าน {jump:eat}เมื่อสัตว์แข็งแรงตัวอื่นมากินซาก {jump:new}แบคทีเรียก็ได้ host ใหม่','{jump:die}Killing the host opens a way out. {jump:eat}When a healthy animal feeds on the carcass, {jump:new}the bacteria gain a new host.'],
 ['b','{qs:few}ทั้งหมดนี้อาศัยวงจร sense and respond เช่น quorum sensing {qs:many}บทนี้ไม่ได้อธิบายไว้ สรุปสั้น ๆ คือเมื่อสัญญาณสะสมมากพอ พฤติกรรมของทั้งกลุ่มก็เปลี่ยน','{qs:few}All of this runs on sense and respond circuits such as quorum sensing. {qs:many}The chapter does not explain it. In short: when enough signal builds up, the whole group changes its behavior.'],
 ['n','{qs:two}แบคทีเรียกับ host ส่งสัญญาณโมเลกุลถึงกันสองทางตลอดเวลา เรียกว่า telesensing','{qs:two}Bacteria and host keep up a two-way molecular conversation, which has been termed telesensing.']]);
v('icu','A new situation','A place that evolution never met',800,()=>
 bx(260,420,470,30,'#7b8f94',null,6)+ln('M290 450V530M700 450V530','#7b8f94',13)+P('pt',[560,410],p('M370 418C390 340 640 336 716 418Z','#9dc3c4','#38757a',4)+ov(326,386,42,35,'#f0c29b','#9b6a45',4)+mv(560,390,colon(.24)))
 +P('ven',[170,250],bx(40,150,150,200,'#e3eef0','#4d6468',12,4)+bx(58,170,114,66,'#11282b',null,6)+ln('M66 210C76 176 88 176 96 210C106 176 118 176 126 210C136 180 150 180 164 208','#7be0a5',4)+ln('M190 300C250 300 262 360 300 392','#5a8fd0',13)+ln('M190 300C250 300 262 360 300 392','#cfe4f7',5)+C(115,394,'Ventilator',{f:28}))
 +P('dia',[934,260],bx(810,150,150,200,'#e3eef0','#4d6468',12,4)+bx(850,176,34,120,'#d9493d','#7d1519',14,3)+bx(896,176,34,120,'#8fc4ef','#235a8e',14,3)+ln('M810 300C770 300 760 372 700 392',RD,8)+C(885,394,'Dialysis',{f:28}))
 +P('drg',[604,176],[0,1,2,3].map(i=>mv(404+i*66,96,bx(-20,-46,40,58,['#fff1c2','#e8dcf4','#dcebfa','#fde0dc'][i],'#4d6468',8,3)+ln('M0 12V40','#4d6468',3.4))).join('')+ln('M404 136C410 200 470 260 480 352M470 136C474 200 486 260 492 352M536 136C534 200 508 260 504 352M602 136C596 200 528 260 516 352','#8fb0b3',4)+C(500,32,'Many drugs, always antibiotics',{f:29,w:700}))
 +P('evo',[880,700],bx(60,570,880,180,'#fff1dc',OR,18,4)+C(500,628,'For most of evolution: recover, or die',{f:32})+C(500,676,'Now: weeks of life support',{f:32,w:700,c:OR})+C(500,724,'An old response can work against recovery',{f:30,c:RD})),
 {pt:'Rescued, but critically ill',ven:'Ventilator support',dia:'Dialysis',drg:'Polypharmacy and antibiotics',evo:'“Pathoadaptive”'});
v('abx','What antibiotics remove','An antibiotic cannot tell friend from foe',800,()=>{
 const q=spread(22,80,90,840,270,86,97),ks=[...'aeybapabyeabaybapeabya'],hard=[5,17];
 return bx(30,40,940,370,'#fff6e2','#c9a86a',22,4)+P('mix',[330,220],q.map(([x,y,r],i)=>[9,12].includes(i)?wob(i,M(ks[i],x,y,{r:r*.4,s:1.25})):A('all mix res',wob(i,M(ks[i],x,y,{r:ks[i]==='y'?r*.3:r*.5,s:1.25})))).join(''))
 +P('los',[600,300],A('los wor',q.map(([x,y],i)=>[9,12].includes(i)?'':`<g opacity=".38">${M(ks[i],x,y,{s:1.05})}</g>`+ln(`M${x-16} ${y-16}L${x+16} ${y+16}M${x+16} ${y-16}L${x-16} ${y+16}`,'abyx'.includes(ks[i])?'#7fa08a':'#b7a0a0',4)).join('')))
 +P('res',[q[5][0]+20,q[5][1]+16],A('res',hard.map(i=>ci(q[i][0]+8,q[i][1],48,'none',RD,6)).join('')))
 +A('all mix',C(500,480,'Before: helpers and pathogens together',{f:32,w:700}))+A('los wor',C(500,480,'After: the helpers can be lost too',{f:32,w:700,c:RD}))+A('res',C(500,480,'Aimed at these, the possible pathogens',{f:32,w:700,c:RD}))
 +P('wor',[850,690],bx(60,540,880,200,'#fff',RD,18,4)+C(500,598,'Critically ill patients',{f:31,w:700})+T(96,656,'given antibiotics against anaerobes',{f:30})+ar('M606 646L670 646',RD,8)+T(692,656,'worse outcome',{f:30,w:700,c:RD})+T(96,708,'An association, so cause is not proven',{f:27,c:GR}))},
 {mix:'A mixed community',res:'The target',los:'Beneficial bacteria can be lost as well',wor:'Antianaerobic drugs, worse outcome'});
topic('icu',['icu','abx'],1,[
 ['b','{icu:pt}วันนี้ผู้ป่วยวิกฤตถูกกู้ชีพกลับมาได้ {icu:ven}แล้วอยู่ต่อด้วย ventilator, {icu:dia}dialysis {icu:drg}และยาหลายชนิด','{icu:pt}Today critically ill patients are rescued {icu:ven}and then live on ventilators, {icu:dia}dialysis {icu:drg}and many drugs.'],
 ['n','{icu:evo}วิวัฒนาการไม่เคยเจอสถานการณ์นี้ การตอบสนองที่เคยช่วย จึงอาจกลายเป็นผลเสียต่อการฟื้นตัว ผู้เขียนใช้คำว่า pathoadaptive','{icu:evo}Evolution never met this situation, so a response that once helped may now work against recovery. The authors call it pathoadaptive.'],
 ['b','{abx:res}Antibiotic ให้เพื่อกำจัดเชื้อก่อโรค {abx:los}แต่จุลชีพที่มีประโยชน์ก็อาจหายไปด้วย','{abx:res}Antibiotics are given to remove pathogens, {abx:los}but helpful bacteria can be lost as well.'],
 ['b','{abx:wor}ผู้ป่วยวิกฤตที่ได้ antianaerobic antibiotic มีผลลัพธ์แย่กว่าคนที่ไม่ได้ ข้อมูลนี้เป็นความสัมพันธ์','{abx:wor}In critically ill patients, antianaerobic antibiotics were associated with a worse outcome than no such treatment.']]);
v('try3','Three attempts','Three ways to help the helpers, none perfect yet',760,()=>{
 const cd=(k,x,n,s)=>P(k,[x+240,248],bx(x,60,290,560,'#fff',TE,20,4)+mv(x+145,200,s)+C(x+145,350,n,{f:30,w:700,c:TE,l:1.12})+[['Perfectly safe?',470],['Proven to work?',550]].map(([t,y])=>T(x+24,y,t,{f:27})+qm(x+254,y-9,20)).join(''));
 return cd('pro',30,'Probiotics',`<g transform="rotate(-30)">${bx(-80,-34,160,68,'#fff',GN2,34,5)}${mv(-38,0,mic.a(),{s:.9})}${mv(6,-6,mic.y(),{s:.8})}${mv(44,4,mic.b(),{s:.85})}</g>`)
 +cd('fmt',355,'Fecal transplant',mv(-92,6,tub('#8a5a2e',1.6))+ar('M-52 0L-10 0',GR,8)+mv(64,0,colon(.44)))
 +cd('sdd',680,'Selective digestive|decontamination',mv(0,10,colon(.5))+mv(40,-46,`<g transform="rotate(-30)">${bx(-38,-15,76,30,'#fff',RD,15,4)}<path d="M0 -13H23A13 13 0 0 1 23 13H0Z" fill="${RD}"/></g>`))
 +P('non',[790,706],C(500,700,'Keep the helpers, stop the pathogens: still unsolved',{f:32,w:700,c:OR}))},
 {pro:'Probiotics',fmt:'Fecal transplant',sdd:'Selective digestive decontamination',non:'None yet shown to be perfectly safe and effective'});
topic('try3',['try3'],1,[
 ['b','{try3:non}โจทย์คือเก็บจุลชีพที่ดีไว้ พร้อมกับกดเชื้อก่อโรค ซึ่งไม่ใช่เรื่องง่าย','{try3:non}The task is to keep the helpful microbes while suppressing the pathogens, and that is no simple matter.'],
 ['b','{try3:pro}ทางที่มีการพิจารณาแล้วคือ probiotic, {try3:fmt}fecal transplant {try3:sdd}และ selective digestive decontamination','{try3:pro}What has been considered includes probiotics, {try3:fmt}fecal transplant {try3:sdd}and selective digestive decontamination.'],
 ['b','{try3:non}จนถึงตอนนี้ยังไม่มีวิธีใดพิสูจน์แล้วว่าปลอดภัยสมบูรณ์และได้ผลทางคลินิก','{try3:non}So far, none has been shown to be both perfectly safe and clinically effective.'],
 ['n','{try3:all}ทางที่จับต้องได้มากกว่าในตอนนี้จึงเป็นการไม่รบกวนชุมชนเดิมโดยไม่จำเป็น ข้อสรุปนี้เพิ่มเข้ามา ไม่ใช่คำแนะนำในเล่ม','{try3:all}For now, a more practical aim is not to disturb the community without need. This conclusion was added here and is not a recommendation of the chapter.']]);
// ---------- 9 Infection after surgery ----------
const petri=(s=1,g=1)=>mv(0,0,ov(0,0,52,46,'#fff8e2','#8ba0a3',4)+ov(0,0,42,36,'#fdebc0','#d9c48a',2)+(g?[[-16,-8],[10,-14],[18,10],[-8,14],[0,-2]].map(([x,y])=>ci(x,y,6.500,'#b59a3a','#7a6420',1.6)).join(''):''),{s});
v('ssi','What has not changed','Hospital infections fell, wound infections did not',820,()=>{
 const X=i=>300+(i%30)*21.500,Y=i=>560+Math.floor(i/30)*52;
 return ln('M70 70V360H620',DK,5)+T(84,60,'Rate of infection',{f:27,c:GR})+E(620,398,'past several decades (sketch)',{f:27,c:GR})
 +P('hos',[520,300],ln('M80 120C240 130 340 290 610 316',GN2,11)+T(646,326,'infections in hospital|patients: falling',{f:28,c:GN2,w:700}))
 +P('flat',[470,212],ln('M80 206C240 212 400 200 610 208',RD,11)+T(646,206,'surgical site|infections: no change',{f:28,c:RD,w:700}))
 +T(40,478,'Days after surgery',{f:30,w:700})
 +P('hom',[330,582],[0,1].map(i=>bx(X(i)-9,Y(i)-20,19,40,OR,null,4)).join('')+T(40,560,'home on|day 1 or 2',{f:28,c:OR,w:700}))
 +P('trk',[900,690],Array.from({length:88},(_,i)=>bx(X(i+2)-9,Y(i+2)-20,19,40,i+2<30?'#e8968c':'#f3c9c2',null,4)).join('')+T(40,656,'SSI is counted|up to day 30 to 90',{f:28,c:RD,w:700}))
 +C(500,776,'Most of the counting happens after the patient has gone home',{f:29,w:700})},
 {hos:'Infections in hospital fell',flat:'SSI has stayed the same',hom:'Discharged in 1 or 2 days',trk:'Tracked for 30 to 90 days'});
topic('ssi',['ssi'],1,[
 ['b','{ssi:hos}การติดเชื้อในโรงพยาบาลโดยรวมลดลงตลอดหลายสิบปี {ssi:flat}แต่ surgical site infection หรือ SSI ไม่ลดลงเลย','{ssi:hos}Infections in hospital patients have fallen over several decades, {ssi:flat}but the rate of surgical site infection, or SSI, has not changed.'],
 ['n','{ssi:hom}เหตุผลส่วนหนึ่งอาจเป็นเพราะผู้ป่วย elective ส่วนใหญ่กลับบ้านใน 1 หรือ 2 วัน {ssi:trk}แต่ SSI ต้องติดตามไปถึง 30 วัน หรือนานถึง 90 วัน','{ssi:hom}Part of the reason may be that most elective patients go home in 1 or 2 days, {ssi:trk}while SSI is tracked for up to 30 to 90 days.'],
 ['b','{ssi:flat}การปนเปื้อนระหว่างผ่าตัดทำให้เกิด SSI ได้แน่ แต่ในยุคที่มี asepsis protocol, enhanced recovery และ antibiotic prophylaxis อาจมีกลไกอื่นที่ยังไม่มีใครสำรวจ','{ssi:flat}Contamination during surgery can certainly cause an SSI. But in an era of asepsis protocols, enhanced recovery and antibiotic prophylaxis, other mechanisms may be at work, and they remain unexplored.'],
 ['n','{ssi:all}ผู้เขียนชี้ว่า ภายใต้ protocol ปัจจุบัน ยังไม่มีหลักฐานระดับ strain ที่ยืนยันว่าเชื้อที่ปนเปื้อนตอนผ่าตัดคือเชื้อที่ทำให้แผลติดเชื้อ และหลักฐานที่ค้านความเชื่อนี้มีมากกว่าหลักฐานที่สนับสนุน','{ssi:all}The authors point out that, under current protocols, strain-level evidence that the contaminating microbe is the one that causes the infection is lacking. They add that there is more evidence against this idea than for it.']]);
v('glo','The glove trial','Changing gloves and instruments before closing',800,()=>{
 const G=(x,n,c)=>Array.from({length:100},(_,i)=>{const k=(i*37)%100<n;return ci(x+(i%10)*39,204+Math.floor(i/10)*39,14.500,k?RD:'#cfe0de',k?'#7d1519':'#a9c2bf',2)}).join('');
 const glv=(x,y)=>mv(x,y,p('M-22 40V4L-32 -18C-34 -26 -24 -30 -20 -22L-12 -8V-40C-12 -48 -2 -48 -2 -40V-12V-46C-2 -54 9 -54 9 -46V-12V-40C9 -48 19 -48 19 -40V-6L22 -24C24 -32 33 -30 32 -22L24 40Z','#9fd3e0','#235a8e',3),{s:.8});
 return P('no',[420,560],T(72,60,'No change required',{f:31,w:700})+G(72,19,RD)+C(248,656,'18.9%',{f:58,w:700,c:RD}))
 +P('yes',[910,560],T(560,60,'New gloves, instruments',{f:31,w:700,c:TE})+glv(590,126)+mv(660,126,ln('M-20 28L6 -10',GR,6)+p('M6 -8L24 -34L30 -4L16 4Z','#dfe9eb','#4d6468',3))+G(560,16,RD)+C(736,656,'16%',{f:58,w:700,c:RD}))
 +T(72,120,'each dot is one patient in 100',{f:26,c:GR})+P('eff',[530,650],C(492,640,'to',{f:34,w:700}))+C(500,736,'A small effect, yet significant, and simple to do anywhere',{f:30,w:700,c:TE})},
 {no:'SSI without a change',yes:'SSI with new gloves and instruments',eff:'A small but real difference'});
v('lim','Three gaps','What the trial could not tell us',800,()=>{
 const r=(k,y,n,a,b,s,q)=>P(k,q,bx(30,y,940,220,'#fff','#c9dedc',18,3.4)+ci(70,y+44,26,OR)+C(70,y+55,n,{f:31,c:'#fff',w:700})+mv(196,y+116,s)+T(340,y+82,a,{f:33,w:700})+T(340,y+130,b,{f:29,l:1.24}));
 return r('cul',20,'1','No cultures were reported','Most were probably superficial, not opened,|and treated with antibiotics alone',petri(1.4,0)+xm(52,44,26),[268,196])
 +r('eye',270,'2','The diagnosis can be made by eye','CDC criteria let a physician call a superficial|SSI just by looking at the wound',p('M-74 0C-40 -46 40 -46 74 0C40 46 -40 46 -74 0Z','#fff',DK,5)+ci(0,0,25,'#4b8f94',DK,4)+ci(0,0,11,DK),[240,430])
 +r('res',520,'3','Was the prophylaxis even active?','As many as 50% of pathogens in an SSI resist|the antibiotic that was given to prevent it',ci(0,0,70,'#fff',GR,4)+p('M0 -70A70 70 0 0 1 0 70Z','#f3c9c2',null)+ln('M0 -70V70',GR,3)+mv(-34,0,mic.e(),{s:1})+mv(34,0,mic.e(),{s:1})+ci(34,0,29,'none',RD,5),[258,680])},
 {cul:'No culture results',eye:'Diagnosis by inspection alone',res:'Resistance was not known'});
topic('glove',['glo','lim'],1,[
 ['b','{glo:no}งานวิจัยใน The Lancet ให้เปลี่ยนถุงมือและเครื่องมือก่อนปิดแผล อัตรา SSI ลดจาก 18.9% {glo:yes}เหลือ 16%','{glo:no}A trial in The Lancet changed gloves and instruments before closure. The SSI rate fell from 18.9% {glo:yes}to 16%.'],
 ['n','{glo:eff}ผลมีนัยสำคัญแต่ขนาดเล็ก เป็นวิธีง่ายที่ทำได้ทั่วโลก แต่ยังต้องถามเรื่องความคุ้มค่าและผลต่อสิ่งแวดล้อมถ้าทำเป็น routine','{glo:eff}The effect was small but significant. The step is simple and could be used worldwide, though its cost and its impact on the environment as a routine are still questions.'],
 ['b','{lim:cul}ผู้เขียนเตือนสามเรื่อง ข้อแรกไม่มีผล culture เลย {lim:eye}ข้อสอง ตามเกณฑ์ของ CDC แพทย์วินิจฉัย superficial SSI ได้จากการดูแผลอย่างเดียว โดยไม่ต้องเปิดแผลหรือเพาะเชื้อ','{lim:cul}The authors raise three cautions. First, there were no culture results at all. {lim:eye}Second, under CDC criteria a physician can diagnose a superficial SSI just by looking at the wound, without opening it or taking a culture.'],
 ['b','{lim:res}ข้อสาม จึงไม่รู้ว่าเชื้อไวต่อ antibiotic ที่ให้ป้องกันหรือไม่ ทั้งที่ปัจจุบันเชื้อใน SSI ได้ถึง 50% ดื้อต่อยาที่ให้ป้องกัน','{lim:res}Third, nobody could tell whether the pathogens were susceptible to the prophylactic antibiotic. Today as many as 50% of the pathogens in an SSI are resistant to it.']]);
v('wit','Between and within','The question the comparison leaves out',800,()=>{
 const box=(k,x,n,c,q)=>P(k,q,bx(x,90,410,330,'#fff',c,18,4)+Array.from({length:50},(_,i)=>{const b=[4,11,17,23,29,34,38,42,47,8].slice(0,n).includes(i);return mv(x+42+(i%10)*36,136+Math.floor(i/10)*61,man(.29,b?'#d4303a':'#8fb0b3',{l:b?'#7d1519':'#5d7a7c'}))}).join(''));
 return box('g1',40,9,GR,[424,380])+box('g2',550,8,TE,[934,380])+T(60,66,'Usual care',{f:32,w:700})+E(940,66,'Intervention',{f:32,w:700,c:TE})
 +P('btw',[520,262],ar('M458 250L542 250',OR,9,{two:1}))+C(500,470,'“Between groups”: which rate is lower?',{f:32,w:700,c:OR})
 +P('in',[640,650],bx(60,510,880,230,'#fff1dc',OR,18,4)+mv(150,628,man(.98,'#d4303a',{l:'#7d1519'}))+mv(260,628,man(.98,'#8fb0b3'))+T(340,574,'“Within a group”: same care, so why',{f:32,w:700})+T(340,618,'did this one get an SSI',{f:32,c:RD,w:700})+T(340,662,'and this one did not?',{f:32,c:GR,w:700})+T(340,710,'18.9% did, 81.1% did not. Nobody explained it.',{f:27}))},
 {g1:'Usual care: 81.1% had no SSI',g2:'Some still had an SSI',btw:'The usual comparison',in:'The missing question'});
topic('within',['wit'],1,[
 ['b','{wit:btw}งานวิจัยแบบนี้หลายชิ้นถามว่ากลุ่มไหนติดเชื้อน้อยกว่า {wit:in}แต่ไม่ได้ถามว่าในกลุ่มเดียวกัน ทำไมบางคนติดเชื้อและบางคนไม่ติด','{wit:btw}Many such trials ask which group had fewer infections. {wit:in}They do not ask why, in the same group, some patients were infected and others were not.'],
 ['b','{wit:g1}ในกลุ่มที่ไม่ได้เปลี่ยนถุงมือ มี 81.1% ที่ไม่ติดเชื้อ แต่ไม่มีใครอธิบายว่าทำไม {wit:g2}ส่วนในกลุ่มที่เปลี่ยน ก็ยังมีบางคนเกิด SSI และไม่มีคำอธิบายเช่นกัน','{wit:g1}Without the change, 81.1% had no infection, and nobody explained why. {wit:g2}With the change, some patients still got an SSI, and that was not explained either.'],
 ['n','{wit:in}ผู้เขียนเรียกจุดอ่อนนี้ว่า between-group comparison fallacy','{wit:in}The authors call this weakness the between-group comparison fallacy.'],
 ['n','{wit:all}ถ้าไม่มีรายละเอียดเชิงกลไก ก็ยากจะเอาผลไปใช้ โดยเฉพาะในยุคที่เชื้อดื้อยามากขึ้น','{wit:all}Without detail about mechanism, such results are hard to apply, above all when antibiotic resistance is rising.']]);
v('par','The culture paradox','Culture and infection do not match',820,()=>{
 const c=(k,x,y,g,st,col,t,q)=>P(k,q,bx(x,y,350,190,col==='x'?'#fff1dc':'#fff',col==='x'?OR:'#c9dedc',16,col==='x'?6:3)+mv(x+76,y+84,petri(1.05,g))+cutSkin(x+240,y+58,170,st,1)+C(x+175,y+172,t,{f:26,w:700,c:col==='x'?OR:GR}));
 return C(425,44,'No SSI',{f:32,w:700,c:GN2})+C(795,44,'SSI',{f:32,w:700,c:RD})+T(20,150,'Culture|positive',{f:29,w:700})+T(20,356,'Culture|negative',{f:29,w:700})
 +c('a',250,64,1,'ok','x','bacteria grew, no SSI',[566,222])+c('d',620,64,1,'pus','','as expected',[930,222])+c('d2',250,270,0,'ok','','as expected',[566,430])+c('b',620,270,0,'pus','x','nothing grew, yet SSI',[930,430])
 +P('why',[900,690],bx(30,500,940,290,'#fff',TE,18,4)+T(64,550,'What a culture cannot show',{f:32,w:700,c:TE})+[['Strain phenotype',()=>mv(-6,0,mic.p(),{s:.62})],['Virulence genes in use',()=>ln('M-20 0C-12 -10 -6 10 0 0C6 -10 12 10 20 0',RD,6)],['Strains that cannot be grown',()=>`<g opacity=".45">${mic.b()}</g>`+xm(12,8,11)],['Immunity of the tissue',()=>mac(1,.44)]].map(([n,f],i)=>{const x=76+(i%2)*450,y=614+Math.floor(i/2)*98;return ci(x+16,y,36,'#e8f3f2',TE,3)+mv(x+14,y,f())+T(x+68,y+10,n.replace('Strains that ','Strains that|'),{f:28})}).join(''))},
 {a:'Bacteria grew, no infection',b:'Culture negative, yet infected',d:'Positive and infected',d2:'Negative and healthy',why:'Culture is too narrow a test'});
v('much','Too little, too much','From too little information to too much',720,()=>{
 const g=rng(41);return P('lit',[262,330],bx(30,70,280,390,'#fff',GR,18,4)+mv(170,210,petri(1.7,1))+C(170,366,'Culture',{f:32,w:700})+C(170,412,'too little',{f:29,c:GR}))
 +P('big',[930,330],bx(690,70,280,390,'#fff',GR,18,4)+Array.from({length:13},(_,r)=>Array.from({length:14},(_,c)=>bx(712+c*17,92+r*17,14,14,['#e8f3f2','#7fbdb8','#0e5a60','#ff9a3d','#c4406f'][Math.floor(g()*5)],null,2)).join('')).join('')+C(830,366,'Multiomics',{f:32,w:700})+C(830,412,'too much to read',{f:29,c:GR}))
 +P('mid',[566,330],bx(360,70,280,390,'#e4f3e4',GN2,18,4)+qm(500,200,56,GN2)+C(500,320,'What we need',{f:32,w:700,c:GN2})+C(500,366,'a clear answer|at the bedside',{f:29}))
 +P('ask',[880,620],T(60,530,'Which antibiotic should be used?',{f:30})+T(60,578,'Which pathogen matters most?',{f:30})+T(60,626,'How does it cause the infection?',{f:30})+C(780,578,'still open',{f:34,w:700,c:OR})+ar('M560 566L660 566',OR,8))},
 {lit:'Culture says too little',big:'Sequencing gives too much',mid:'An answer that can be used',ask:'The questions still open'});
topic('cult',['par','much'],1,[
 ['b','{par:a}เคยมีการเพาะเชื้อจากแผลก่อนปิด บางรายพบเชื้อแต่ไม่เกิด SSI {par:b}บางรายเพาะไม่ขึ้นแต่กลับติดเชื้อ','{par:a}When wounds were cultured just before closure, some grew bacteria and yet no SSI followed. {par:b}Others grew nothing, and an SSI still developed.'],
 ['b','{par:why}เพราะ culture อย่างเดียวไม่บอก strain phenotype, virulence gene ที่กำลังทำงาน, เชื้อที่เพาะไม่ขึ้น หรือภูมิคุ้มกันของเนื้อเยื่อ','{par:why}A culture alone does not show strain phenotype, which virulence genes are in use, strains that cannot be grown, or the immunity of the tissue.'],
 ['n','{much:lit}Culture ให้ข้อมูลน้อยเกินไป {much:big}ส่วน sequencing และ metabolomics แบบเต็มชุดให้ข้อมูลมากจนจัดการและแปลผลยาก','{much:lit}Culture gives too little. {much:big}Full sequencing and untargeted metabolomics often give too much to manage and interpret.'],
 ['n','{much:ask}จะเลือก antibiotic ตัวไหน เชื้อตัวไหนสำคัญที่สุด และมันทำให้ติดเชื้อได้อย่างไร จึงยังเป็นคำถามที่ตอบยาก','{much:ask}Which antibiotic to use, which pathogen matters most and how it causes an SSI are still hard questions.']]);
v('spi','No operation is sterile','Contaminated, yet mostly not infected',800,()=>
 P('cut',[560,214],bx(40,120,390,110,'#eba896','#a9523f',0,5)+bx(570,120,390,110,'#eba896','#a9523f',0,5)+ov(430,175,22,55,'#c9705c','#8e3b30',5)+ov(570,175,22,55,'#c9705c','#8e3b30',5)+ov(430,175,12,38,'#5a2a1e',null)+ov(570,175,12,38,'#5a2a1e',null)+[[470,186,'e'],[500,236,'p'],[530,196,'a'],[486,290,'e'],[524,300,'b'],[452,264,'a']].map(([x,y,k],i)=>wob(i,M(k,x,y,{s:1.05,r:i*40}))).join(''))+T(40,86,'Bowel opened during surgery: contamination is certain',{f:30,w:700})
 +P('fac',[886,560],[['How much|spilled',()=>[0,1,2].map(i=>drop(-20+i*20,8-i%2*14,.9,'#8a5a2e','#4a2f16')).join('')],['Phenotype of|the bacteria',()=>mic.p()],['Which virulence|genes',()=>ln('M-24 0C-14 -13 -8 13 0 0C8 -13 14 13 24 0',RD,7)],['The tissue’s|immune response',()=>mac(1,.62)]].map(([n,f],i)=>{const x=140+i*240;return ci(x,440,64,'#fff',[GD,OR,RD,VI][i],5)+mv(x,440,f())+C(x,552,n,{f:29,w:700})}).join(''))
 +P('mos',[840,706],bx(60,640,880,104,'#e4f3e4',GN2,18,4)+C(500,704,'In most cases no SSI develops',{f:36,w:700,c:GN2})),
 {cut:'Local contamination is a given',fac:'Four things that may decide',mos:'Most wounds still heal'});
v('vir','Harm is an interaction','Virulence belongs to neither side alone',820,()=>{
 const pzL=(x,y,f,s)=>mv(x,y,p('M-130 -110H70V-36C70 -36 84 -50 104 -44C130 -36 130 36 104 44C84 50 70 36 70 36V110H-130Z',f,s,6)),pzR=(x,y,f,s)=>mv(x,y,p('M-70 -110H130V110H-70V36C-70 36 -56 50 -36 44C-10 36 -10 -36 -36 -44C-56 -50 -70 -36 -70 -36Z',f,s,6));
 return P('mic',[262,300],A('all mic hst dual',pzL(230,220,'#fde3cf',OR)+mv(180,220,mic.p(),{s:2.4})+C(200,376,'Pathogen',{f:33,w:700,c:OR}))+A('int',pzL(400,290,'#fde3cf',OR)+mv(340,290,mic.p(),{s:2.2})))
 +P('hst',[850,300],A('all mic hst dual',pzR(730,220,'#e6dcf5',VI)+mv(772,220,mac(1,1.35))+C(760,376,'Host',{f:33,w:700,c:VI}))+A('int',pzR(540,290,'#e6dcf5',VI)+mv(596,290,mac(1,1.35))))
 +P('int',[520,140],A('int',mv(470,92,p('M0 -84L20 -40L68 -54L48 -14L96 0L48 16L68 56L20 40L0 82L-20 40L-68 56L-48 16L-96 0L-48 -14L-68 -54L-20 -40Z','#ffd23f','#c4560f',5)+C(0,13,'SSI',{f:38,w:700,c:RD}))))
 +A('all',C(500,460,'Neither one is harmful by itself',{f:33,w:700}))+A('mic',C(500,460,'Not a property of the pathogen',{f:33,w:700,c:OR}))+A('hst',C(500,460,'Not a property of the host',{f:33,w:700,c:VI}))+A('int',C(500,460,'Virulence is a property of their interaction',{f:33,w:700,c:RD}))
 +P('dual',[780,690],bx(40,510,920,260,'#fff',BL,18,4)+T(76,560,'Dual RNA-Seq reads both sides at the same moment',{f:31,w:700,c:BL})+mv(170,650,mic.p(),{s:1.7})+mv(170,722,mac(1,.62))+run('M250 650C360 650 420 670 560 684',4,4,ln('M-18 0C-10 -9 -6 9 2 0C8 -8 12 8 18 0',OR,5),{fade:1})+run('M230 724C360 730 420 710 560 696',4,4,ln('M-18 0C-10 -9 -6 9 2 0C8 -8 12 8 18 0',VI,5),{fade:1})+bx(590,620,320,124,'#11282b',null,12)+[0,1,2,3,4,5,6].map(i=>bx(618+i*40,720-[60,30,76,44,22,68,38][i],14,[60,30,76,44,22,68,38][i],'#ff9a3d',null,2)+bx(634+i*40,720-[24,70,40,64,50,30,78][i],14,[24,70,40,64,50,30,78][i],'#b29ad0',null,2)).join(''))},
 {mic:'Not in the pathogen alone',hst:'Not in the host alone',int:'In the meeting of the two',dual:'Reading both at once'},1.5);
topic('vir',['spi','vir'],1,[
 ['b','{spi:cut}ศัลยแพทย์รู้ดีว่าไม่มีการผ่าตัดใดปลอดเชื้อสมบูรณ์ เมื่อเปิดลำไส้ เชื้อย่อมปนเปื้อนแน่ {spi:mos}แต่ส่วนใหญ่ไม่เกิด SSI','{spi:cut}Surgeons know that no operation is perfectly sterile. When the bowel is opened, contamination is a given, {spi:mos}yet in most cases no SSI develops.'],
 ['n','{spi:fac}จะติดหรือไม่ขึ้นกับอะไร ปริมาณที่รั่ว phenotype ของเชื้อ, virulence gene ที่มันมี หรือภูมิคุ้มกันของเนื้อเยื่อ','{spi:fac}What decides it? It could be the amount spilled, the phenotype of the bacteria, the virulence genes they carry or the immune response of the tissue.'],
 ['b','{vir:mic}Casadevall บอกว่า virulence ไม่ใช่คุณสมบัติของเชื้อ {vir:hst}และไม่ใช่ของ host {vir:int}แต่เป็นคุณสมบัติของปฏิสัมพันธ์ระว่างทั้งสอง','{vir:mic}In Casadevall’s view, virulence is not a property of the pathogen, {vir:hst}nor of the host. {vir:int}It is a property of their interaction.'],
 ['n','{vir:dual}เทคนิคอย่าง dual RNA-Seq อ่านทั้งสองฝั่งพร้อมกันได้ แต่ยังต้องเรียนรู้อีกมากกว่าจะมีชุดตรวจข้างเตียง ดังนั้นการจะลด SSI ให้เข้าใกล้ศูนย์ ต้องคิดไกลกว่าการทำให้ปลอดเชื้อมากขึ้น หรือใช้ antibiotic ที่กว้างขึ้น','{vir:dual}Techniques such as dual RNA-Seq can read both sides together, but much remains to be learned before there is a point-of-care test. So moving toward zero SSI needs more than extra sterility and broader antibiotics.']]);
// ---------- 10 Cancer ----------
v('can','From start to treatment','Where the microbiome touches cancer',780,()=>{
 const st=[[130,'Healthy cells'],[372,'Cancer starts'],[620,'It spreads'],[868,'Treatment']],ok2=(x,y,s=1)=>mv(x,y,p(loop([[34,0],[22,24],[-4,30],[-30,18],[-34,-8],[-14,-28],[16,-28]]),'#f8d8c6','#b5654d',3)+ov(0,0,12,10,'#8a64a8','#4b2f6b',1.6),{s});
 return P('src2',[760,150],[['Skin',150,'eey'],['Lung',500,'bep'],['Gut',850,'aabyf']].map(([n,x,k],i)=>ci(x,110,82,'#fff6e2',GN2,5)+comm(k,x-54,58,108,104,46,110+i,{ok:inC(x,110,54),s:.95})+C(x+(i===2?-104:104),118,'',{})).join('')+C(150,226,'Skin',{f:30,w:700,c:GN2})+C(500,226,'Lung',{f:30,w:700,c:GN2})+C(850,226,'Gut microbiome',{f:30,w:700,c:GN2}))
 +ln('M70 256H930',GN2,5)+ln('M60 560H940',DK,5)+st.map(([x,n])=>ci(x,560,11,DK)+C(x,610,n,{f:31,w:700})).join('')
 +ok2(100,480)+ok2(160,470)+ok2(130,424)
 +P('eti',[414,512],ar('M372 262L372 366',OR,8)+ok2(332,486)+ok2(408,480)+mv(372,430,cancer(1.15))+C(372,650,'etiology',{f:28,c:OR}))
 +P('pro',[672,512],ar('M620 262L620 366',OR,8)+[[588,480],[640,450],[600,416],[666,500]].map(([x,y],i)=>mv(x,y,cancer(.95))).join('')+C(620,650,'progression,|metastasis',{f:28,c:OR}))
 +P('trt',[914,520],ar('M868 262L868 356',OR,8)+mv(846,450,syr(1.05))+mv(906,480,cancer(.9),{o:.55})+C(868,650,'response|to drugs',{f:28,c:OR}))
 +C(500,750,'Studied in melanoma, breast and gastrointestinal cancer',{f:29,c:GR})},
 {src2:'Skin, lung and gut microbiomes',eti:'How a cancer begins',pro:'How it grows and spreads',trt:'How it responds to treatment'});
v('fus','One microbe or many causes','One bacterium among many factors',800,()=>{
 const hx=(c1,c2)=>ln('M-26 -13C-13 -13 -13 13 0 13C13 13 13 -13 26 -13',c1,5)+ln('M-26 13C-13 13 -13 -13 0 -13C13 -13 13 13 26 13',c2,5),F=[['Lifestyle',130,150,()=>bx(-30,-6,44,13,'#fff','#4d6468',3,3)+bx(14,-6,14,13,'#c98f5a','#4d6468',3,3)+ln('M30 -8C38 -16 26 -22 34 -30','#9fb5b7',4)],['Environment',130,400,()=>bx(-34,-2,68,26,'#b7c2c4','#4d6468',2,3)+bx(-26,-26,12,26,'#b7c2c4','#4d6468',1,3)+bx(4,-20,12,20,'#b7c2c4','#4d6468',1,3)+ln('M-20 -30C-30 -40 -8 -42 -16 -52M10 -24C2 -34 22 -36 14 -46','#9fb5b7',4)],['Diet',500,656,()=>p('M-24 -4C-28 22 -8 30 0 27C8 30 28 22 24 -4C18 -20 4 -16 0 -11C-4 -16 -18 -20 -24 -4Z','#e0503a','#7d1519',3)+ln('M0 -11C0 -22 4 -27 11 -31','#3d6b16',5)],['Genes',870,150,()=>hx('#c9473f','#5a8fd0')],['Gene expression',870,400,()=>mv(-22,0,hx('#c9473f','#5a8fd0'),{s:.8})+ar('M8 0L24 0',GR,4)+ln('M36 -14C44 -7 30 0 38 8C44 14 34 18 38 24',OR,5)],];
 return F.map(([n,x,y],i)=>{const a=Math.atan2(390-y,500-x);return ar(`M${R(x+100*Math.cos(a))} ${R(y+74*Math.sin(a))}L${R(500-176*Math.cos(a))} ${R(390-160*Math.sin(a))}`,'#9db3b1',7)}).join('')
 +P('fac',[196,436],F.map(([n,x,y])=>bx(x-112,y-66,224,132,'#fff',GR,20,4)+mv(x,y-18,F.find(q=>q[0]===n)[3]())+C(x,y+48,n,{f:28,w:700})).join(''))
 +P('tum',[552,424],mv(500,370,colon(.92))+mv(606,350,p(loop([[-20,-26],[14,-30],[28,-6],[24,22],[-4,32],[-26,14]]),'url(#tu)','#3a1230',3)))
 +P('fn',[690,330],[[640,318,-20],[652,366,24],[596,398,70]].map(([x,y,r],i)=>wob(i,M('f',x,y,{s:1.05,r}))).join('')+C(500,70,'Fusobacterium nucleatum',{f:33,w:700,c:'#a02456',i:1})+ln('M560 84L640 300','#a02456',3.4))
 +C(500,776,'Found with colon cancer. That does not prove it is the cause.',{f:31,w:700})},
 {fn:'Fusobacterium nucleatum',tum:'Colon cancer',fac:'Many factors act together'});
topic('can',['can','fus'],1,[
 ['b','{can:src2}Microbiome ของผิวหนัง ปอด และลำไส้ {can:eti}เกี่ยวข้องกับทั้งการเกิด {can:pro}และการลุกลามของมะเร็งเกือบทุกชนิดที่ศัลยแพทย์ดูแล เช่น melanoma, breast และ gastrointestinal cancer','{can:src2}The microbiomes of the skin, lung and gut {can:eti}are linked to how cancer starts {can:pro}and how it progresses, in nearly every cancer that surgeons treat, such as melanoma, breast and gastrointestinal cancer.'],
 ['b','{can:trt}ใน melanoma การตอบสนองต่อ chemotherapy ดูเหมือนได้รับอิทธิพลจากองค์ประกอบและหน้าที่ของ gut microbiota','{can:trt}In melanoma, the response to chemotherapy seems to be influenced by the composition and function of the gut microbiota.'],
 ['b','{fus:fn}เชื้อบางตัวถูกโยงกับมะเร็งบางชนิด เช่น Fusobacterium nucleatum กับมะเร็งลำไส้ใหญ่ {fus:fac}แต่นอกจากมะเร็งที่ถ่ายทอดทางพันธุกรรมอย่างชัดเจนแล้ว มะเร็งเกิดจากหลายปัจจัยร่วมกัน ทั้งวิถีชีวิต สิ่งแวดล้อม ยีน การแสดงออกของยีน และอาหาร','{fus:fn}Some species have been tied to certain cancers, such as Fusobacterium nucleatum to colon cancer. {fus:fac}But apart from strongly inherited forms, cancer grows from many things together: lifestyle, environment, genes, gene expression and diet.'],
 ['n','{fus:tum}การพบเชื้อในก้อนจึงยังไม่ใช่หลักฐานว่าเชื้อนั้นเป็นสาเหตุ และวงการนี้มี attribution bias อยู่มาก','{fus:tum}Finding a microbe in a tumor is therefore not proof that it caused it, and the field carries much attribution bias.']]);
v('swi','A gene that can be switched','The same commensal in two settings',800,()=>{
 const big=(c,k)=>bx(230,250,540,210,c,k,105,8)+ln('M300 278H620','#fff',7,'opacity=".6"');
 const off='all off mea cue',on='on',on2='on cue';
 return A(off,big('#a9dba6','#1d5c38'))+A(on,big('#f0a27c','#8a2b1a'))
 +P('off',[570,392],A(off,bx(400,330,200,64,'#fff','#1d5c38',32,5)+ci(434,362,24,'#1d5c38')+T(478,373,'OFF',{f:32,w:700,c:'#1d5c38'})))+P('on',[570,392],A(on,bx(400,330,200,64,'#fff','#8a2b1a',32,5)+ci(566,362,24,'#8a2b1a')+T(424,373,'ON',{f:32,w:700,c:'#8a2b1a'})+[[180,200],[150,360],[188,466],[820,200],[856,350],[812,466]].map(([x,y],i)=>`<g>${p(`M${x} ${y-18}L${x+14} ${y+12}H${x-14}Z`,'#8a2b1a',null)}${tf('translate',['0 0',`${x<500?-20:20} 0`,'0 0'],1.6+i*.1)}</g>`).join('')))
 +C(500,318,'one virulence gene',{f:27})
 +P('cue',[566,150],A('all off mea',run('M500 40L500 226',2,3.2,ci(0,0,12,'#62b7a8','#174f4b',3),{fade:1})+T(560,110,'Cue: normal gut, enough food',{f:29,c:GN2,w:700}))+A(on2,run('M500 40L500 226',5,2.2,p('M0 -14L13 10H-13Z','#ffd23f','#7a4b00',3),{fade:1})+T(560,110,'Cue: stress, starvation, drugs',{f:29,c:RD,w:700})))
 +T(40,110,'Signals from the setting',{f:29,c:GR})
 +A(off,C(500,560,'A harmless commensal',{f:42,w:700,c:GN2}))+A(on,C(500,560,'A pathogen, with the same genome',{f:42,w:700,c:RD}))
 +P('mea',[880,706],bx(60,626,880,120,'#fff',GR,16,4)+C(500,674,'Molecular Koch’s postulates: blame the gene',{f:30,w:700})+C(500,718,'that is switched on, not only the species',{f:30,w:700}))},
 {off:'Gene off: a commensal',on:'Gene on: a pathogen',cue:'The setting sends the cue',mea:'Molecular Koch’s postulates'},1);
topic('koch',['swi'],1,[
 ['b','{swi:off}จุลชีพที่อยู่กันดี ๆ ตามปกติ {swi:cue}อาจกลายเป็นเชื้อก่อโรคเมื่อได้รับสัญญาณจากสิ่งแวดล้อม {swi:on}แล้วเปิดยีนบางตัว','{swi:off}A microbe that normally lives in peace with us {swi:cue}can turn into a pathogen when cues from its setting {swi:on}switch on certain genes.'],
 ['b','{swi:mea}นี่อาจเป็นเหตุผลที่ Stanley Falkow และคณะร่าง molecular Koch’s postulates ขึ้นมา เพื่อรองรับว่าเชื้อ commensal บางตัวกลายเป็นเชื้อก่อโรคได้ เมื่อยีนของมันแสดงออกในบริบทหนึ่ง','{swi:mea}This may be why Stanley Falkow and colleagues drafted the molecular Koch’s postulates, which allow for commensals that become pathogenic when their genes are expressed in a certain context.'],
 ['n','{swi:all}การรู้ชื่อเชื้ออย่างเดียวจึงไม่พอ ต้องรู้ว่ามันกำลังทำอะไรในสภาพแวดล้อมนั้น','{swi:all}So a name is not enough. We need to know what the microbe is doing in that setting.'],
 ['n','{swi:cue}การวัดเองก็ยาก เพราะการวัดพฤติกรรมที่ซับซ้อนขนาดนี้จากตัวอย่างเดียวหรือหลายตัวอย่าง อาจคลาดเคลื่อนตั้งแต่ต้น ตัวอย่างสัญญาณในภาพเพิ่มเข้ามาเอง','{swi:cue}Even measuring is hard, because measuring such complex behavior in one sample, or in a series of samples, may itself be flawed. The cues named in the picture are added examples.']]);
v('shed','Past the anastomosis','Shed cancer cells pass a healing anastomosis',800,()=>
 bx(0,110,1000,56,'#e79a86',null,0)+bx(0,166,1000,16,'#f6cfc2',null,0)+bx(0,440,1000,16,'#f6cfc2',null,0)+bx(0,456,1000,56,'#e79a86',null,0)+bx(0,182,1000,258,'#fff6e2',null,0)+Array.from({length:40},(_,i)=>ln(`M${12+i*25} 166V182M${12+i*25} 440V456`,'#c9705c',3)).join('')
 +P('join',[610,488],ln('M600 104V184M600 438V518',BL,8,'stroke-dasharray="10 8"')+C(600,84,'healing anastomosis',{f:29,w:700,c:BL}))
 +P('cel',[300,340],run('M-40 300C200 290 380 330 540 400',2,9,cancer(.95),{fade:1})+run('M-40 250C300 260 700 280 1040 262',2,10,cancer(.8),{o:.4})+T(30,84,'shed cancer cells',{f:29,w:700,c:'#7d3b6d'}))
 +P('bug',[700,424],[[560,420,'e'],[640,416,'e'],[676,388,'p'],[540,212,'e'],[650,214,'e']].map(([x,y,k],i)=>wob(i,M(k,x,y,{s:1.05}))).join(''))
 +P('inv',[614,560],`<g>${mv(606,470,cancer(.9))}${tf('translate',['0 -34','0 26','0 26','0 -34'],6,{kt:'0;.4;.85;1'})}</g>`+T(300,586,'can become more mobile, invasive',{f:29,w:700,c:RD}))
 +P('use',[900,700],bx(40,620,920,140,'#e4f3e4',GN2,18,4)+T(76,672,'Open questions before surgery:',{f:30,w:700,c:GN2})+T(76,722,'which antibiotic, and whether to add dietary prehabilitation',{f:29})),
 {join:'The join that surgeons depend on',cel:'Cancer cells shed into the bowel',bug:'Bacteria that live at the join',inv:'The same bacteria act on cancer cells',use:'What could be changed'},4);
topic('shed',['shed'],1,[
 ['b','{shed:join}หลังตัดมะเร็งออก ศัลยแพทย์ต้องอาศัยให้รอยต่อลำไส้หายดี {shed:bug}และชุมชนจุลชีพที่อยู่ตรงนั้นมีผลต่อการหาย','{shed:join}After a cancer is removed, surgeons depend on the anastomosis to heal, {shed:bug}and the community of microbes at the site affects that healing.'],
 ['b','{shed:cel}แบคทีเรียชุดเดียวกันหลายชนิด {shed:inv}ยังเปลี่ยนพฤติกรรมของเซลล์มะเร็งที่หลุดลอยผ่านรอยต่อได้ด้วย','{shed:cel}Many of the same bacteria {shed:inv}can also change how shed cancer cells behave as they pass the healing join.'],
 ['n','{shed:inv}เอกสารที่ผู้เขียนอ้างรายงานว่า Enterococcus faecalis ทำให้เซลล์มะเร็งลำไส้เคลื่อนที่และรุกรานได้มากขึ้น','{shed:inv}A study cited by the authors reports that Enterococcus faecalis makes colon cancer cells migrate and invade more.'],
 ['b','{shed:use}จึงเป็นโอกาสให้ศึกษาว่าควรเลือก antibiotic ตัวใด และควรมีช่วงปรับอาหารก่อนผ่าตัดหรือไม่','{shed:use}This opens questions that can be studied: which antibiotic to use, and whether to add a period of dietary prehabilitation before surgery.']]);

// ---------- 11 Life history ----------
v('sdo','Roots','Life feeds the microbiome like roots feed a tree',860,()=>{
 const rt=[['Home and|its microbes',90,700],['Access to|health care',250,770],['Diet',410,800],['Social|stress',590,770],['Education',750,770],['Economic|stability',910,700]];
 return bx(0,520,1000,340,'#ead9c0',null,0)+ln('M0 520H1000','#b98f5a',5)
 +P('root',[446,706],rt.map(([n,x,y],i)=>`<path d="M${470+i*12} 516C${470+i*12} 590 ${x+(500-x)*.35} ${y-110} ${x} ${y-44}" fill="none" stroke="#7a4b22" stroke-width="${15-Math.abs(i-2.5)}" stroke-linecap="round"/>`).join('')+rt.map(([n,x,y])=>C(x,y,n,{f:28,w:700,c:'#5a3a16'})).join(''))
 +P('exp',[536,470],p('M456 524C470 440 470 400 462 340H538C530 400 530 440 544 524Z','#8a5a2e','#5a3a16',4)+T(592,470,'the “exposome”:|all exposures of a life',{f:28,w:700,c:'#7a4b22'}))
 +P('cro',[690,260],p(loop([[500,20],[640,40],[740,110],[760,210],[690,310],[560,350],[430,350],[300,310],[240,210],[260,110],[360,40]]),'#dff0d8','#2f8450',6)+comm('aabyaabaybaeybaap',290,70,420,240,74,121,{s:1.2,ok:(x,y)=>((x-500)/220)**2+((y-190)/140)**2<1})+T(20,60,'Your|microbiome',{f:32,w:700,c:GN2}))
 +P('rsk',[956,250],T(790,60,'Risk of|infection|after surgery',{f:29,w:700,c:RD})+ln('M772 206C830 214 852 194 862 170',RD,7,'stroke-dasharray="13 11"')+T(800,262,'associated',{f:28,c:RD}))},
 {root:'Social determinants of health',exp:'The exposome',cro:'The community they shape',rsk:'Associated with infection risk'});
v('chn','The missing link','The link from association to cause',580,()=>{
 const lk=(x,c)=>`<rect x="${x}" y="200" width="150" height="86" rx="43" fill="none" stroke="${c}" stroke-width="20"/>`;
 return P('two2',[180,274],lk(40,TE)+C(116,360,'Social|determinants',{f:29,w:700})+lk(810,TE)+C(884,360,'Infection|after surgery',{f:29,w:700}))+P('mis',[566,276],[160,290,420,550,680].map((x,i)=>`<rect x="${x}" y="200" width="150" height="86" rx="43" fill="none" stroke="${OR}" stroke-width="12" stroke-dasharray="16 14"/>`).join('')+C(320,360,'Microbiome',{f:29,w:700,c:OR})+C(500,360,'Immune|readouts',{f:29,w:700,c:OR})+C(690,360,'Interactome',{f:29,w:700,c:OR}))
 +C(500,120,'Highly associated',{f:36,w:700})+ar('M250 150L750 150',GR,6,{two:1})+C(500,520,'The mechanism in the middle still has to be shown',{f:33,w:700,c:OR})},
 {two2:'The two ends are associated',mis:'The mechanism still missing'});
topic('sdoh',['sdo','chn'],1,[
 ['b','{sdo:root}ที่อยู่อาศัยพร้อมจุลชีพในบ้าน การเข้าถึงบริการสุขภาพ อาหาร ความเครียดทางสังคม การศึกษา และความมั่นคงทางเศรษฐกิจ คือ social determinants of health {sdo:cro}สิ่งเหล่านี้เปลี่ยน microbiome ได้มาก','{sdo:root}The home and its microbes, access to health care, diet, social stress, education and economic stability are social determinants of health. {sdo:cro}They can deeply change the microbiome.'],
 ['b','{sdo:exp}ผลรวมของแรงคัดเลือกทุกอย่างที่คนหนึ่งเคยเจอมาทั้งชีวิตเรียกว่า exposome','{sdo:exp}The sum of all the selective pressures that a person has met is called the exposome.'],
 ['b','{sdo:rsk}ความเสี่ยงติดเชื้อหลังผ่าตัดสัมพันธ์กับปัจจัยเหล่านี้อย่างมาก {chn:two2}แต่ยังเป็นแค่ความสัมพันธ์','{sdo:rsk}The risk of infection after surgery is highly associated with many of these factors, {chn:two2}but that is still an association.'],
 ['n','{chn:mis}ต้องหาให้ได้ว่ากลไกตรงกลางคืออะไร โดยดู microbiome, ภูมิคุ้มกัน และ interactome ไปพร้อมกัน','{chn:mis}The mechanism in between has to be found, by looking at the microbiome, the immune readouts and their interactome together.']]);
const PRE=[['di','Better diet',()=>p('M-26 -4C-30 24 -8 34 0 30C8 34 30 24 26 -4C20 -22 4 -18 0 -12C-4 -18 -20 -22 -26 -4Z','#e0503a','#7d1519',3)+ln('M0 -12C0 -24 4 -30 12 -34','#3d6b16',5)],['sm','Less or no|tobacco, alcohol',()=>bx(-32,-6,50,14,'#fff','#4d6468',3,3)+bx(18,-6,14,14,'#c98f5a','#4d6468',3,3)+ln('M-30 24L30 -26',RD,7)],['ex','Exercise',()=>ln('M-24 0H24',DK,7)+[-24,24].map(x=>bx(x-7,-20,14,40,TE,null,4)).join('')+[-36,36].map(x=>bx(x-5,-12,10,24,TE,null,4)).join('')],['mi','Mindfulness',()=>ci(0,-20,10,'#f0c29b','#9b6a45',2.6)+p('M-34 26C-20 10 -14 -6 0 -8C14 -6 20 10 34 26C20 34 -20 34 -34 26Z','#9a74c4','#4b2f6b',3)]];
v('reg','Growing back','A short time can undo years of exposure',820,()=>{
 const q=spread(34,70,60,856,270,78,131),st=['all',...PRE.map(x=>x[0]),'day'],ks=q.map((_,i)=>i<5?'eapeb'[i]:'aabyaby'[i%7]);
 return bx(30,20,940,350,'#fff6e2','#c9a86a',22,4)+q.map(([x,y,r],i)=>{const m=wob(i,M(ks[i],x,y,{r:ks[i]==='y'?r*.3:r*.6,s:1.2}));if(i<5)return m;const from=1+Math.floor((i-5)/29*3.99);return A(st.slice(from).join(' '),m)}).join('')
 +PRE.map(([k,n,f],i)=>{const x=140+i*240;return P(k,[x+36,486],ci(x,478,66,'#fff',GN2,6)+mv(x,478,f(),{s:1.15})+C(x,582,n,{f:30,w:700}))}).join('')
 +P('day',[830,752],bx(60,670,880,110,'#e4f3e4',GN2,18,4)+C(500,738,'Diet alone can change the gut within several days',{f:32,w:700,c:GN2}))},
 {di:'Dietary modification',sm:'Limit cigarettes and alcohol',ex:'Exercise',mi:'Even mindfulness',day:'The gut responds fast'});
topic('rev',['reg'],1,[
 ['b','{reg:all}สิ่งที่น่าทึ่งที่สุดคือ แม้จะสะสมมาทั้งชีวิต ผลต่อ microbiome และการฟื้นตัวก็แก้กลับได้ในเวลาสั้น ๆ ด้วย prehabilitation','{reg:all}The most remarkable finding is that, even after a lifetime of exposure, the effect on the gut microbiome and on recovery can be reversed in a short time by prehabilitation.'],
 ['b','{reg:di}ได้แก่ การปรับอาหาร {reg:sm}ลดหรือเลิกบุหรี่และแอลกอฮอล์ {reg:ex}ออกกำลังกาย {reg:mi}และแม้แต่ mindfulness','{reg:di}It includes changing the diet, {reg:sm}cutting down or stopping cigarettes and alcohol, {reg:ex}exercise {reg:mi}and even mindfulness.'],
 ['b','{reg:day}การเปลี่ยนอาหารอย่างเดียวเปลี่ยน gut microbiome ได้ภายในไม่กี่วัน','{reg:day}A change of diet alone can modify the gut microbiome within several days.'],
 ['n','{reg:all}บางคนมองว่า prehabilitation ไม่คุ้มเพราะผลเล็กและการติดเชื้อต่ำอยู่แล้ว แต่อาจได้รับความสำคัญมากขึ้นเมื่อเป็นการผ่าตัดใหญ่ที่ติดเชื้อบ่อย','{reg:all}Prehabilitation may seem of little value when its effect is small and infection is rare. It may be taken more seriously before major surgery with a high infection rate.']]);
v('imp','Rare but severe','Low infection rate, heavy price',760,()=>{
 const it=(k,x,n,s)=>P(k,[x+62,226],ci(x,170,112,'#fff',TE,5)+s+C(x,330,n,{f:29,w:700}));
 return it('msh',170,'Hernia repair|with mesh',`<clipPath id="mesh"><circle cx="170" cy="170" r="80"/></clipPath><g clip-path="url(#mesh)">${bx(80,80,180,180,'#f7c7b6',null,0)}${Array.from({length:9},(_,i)=>ln(`M${88+i*20} 80V260M80 ${88+i*20}H260`,'#5a8fd0',4)).join('')}</g>`)
 +it('jnt',500,'Prosthetic|joint',p('M470 80H530L524 150C560 156 566 190 540 206C516 216 484 212 474 190C466 172 474 158 480 150Z','#f1e6cc','#b39a6a',4)+p('M464 176C470 214 540 220 552 182L556 206C540 236 474 234 460 204Z','#c9d2d8','#5d6f78',4)+p('M456 226H556L546 246H466Z','#dfe6ea','#5d6f78',4)+p('M472 246H540L532 268H480Z','#f1e6cc','#b39a6a',4))
 +it('grf',830,'Vascular prosthesis',p('M806 84H854V160L902 240L868 260L830 196L792 260L758 240L806 160Z','#fff','#5d6f78',5)+[100,118,136,154].map(y=>ln(`M808 ${y}H852`,'#9db3b1',4)).join('')+[0,1,2,3].map(i=>ln(`M${846+i*13} ${184+i*18}L${820+i*16+6} ${196+i*18}M${814-i*13} ${184+i*18}L${840-i*16-6} ${196+i*18}`,'#9db3b1',3.6)).join(''))
 +P('one1',[868,560],bx(40,430,920,140,'#fde8e6',RD,18,4)+C(500,484,'A single infection can be',{f:31,w:700})+C(500,534,'life-altering, disabling, costly, sometimes lethal',{f:33,w:700,c:RD}))
 +P('bun',[868,700],bx(40,600,920,148,'#fff',TE,18,4)+['Before','During','After'].map((t,i)=>ci(150+i*150,660,40,'#fff',GN2,5)+mv(150+i*150,660,ln('M-14 -16C-14 -4 14 4 14 16M14 -16C14 -4 -14 4 -14 16','#5a8fd0',5))+C(150+i*150,722,t,{f:24})).join('')+T(530,656,'Bundled care, one team,',{f:30,w:700})+T(530,698,'serial deep sequencing',{f:30,w:700,c:GN2}))},
 {msh:'Hernia mesh',jnt:'Prosthetic orthopedic surgery',grf:'Prosthetic vascular graft',one1:'One infection is enough',bun:'What getting to zero would take'});
topic('imp',['imp'],1,[
 ['b','{imp:msh}Hernia repair ที่ใช้ mesh {imp:jnt}การใส่ข้อเทียม {imp:grf}และหลอดเลือดเทียม มีอัตราติดเชื้อต่ำ','{imp:msh}Hernia repair with mesh, {imp:jnt}prosthetic orthopedic surgery {imp:grf}and prosthetic vascular grafts have low infection rates.'],
 ['b','{imp:one1}แต่ติดเชื้อเพียงครั้งเดียวอาจเปลี่ยนชีวิต ทำให้พิการ เสียค่าใช้จ่ายสูง และบางครั้งถึงตาย','{imp:one1}Yet a single infection can be life-altering, disabling, costly and occasionally lethal.'],
 ['n','{imp:bun}การทำให้เป็นศูนย์ดูไม่น่าเป็นไปได้ในตอนนี้ แต่ถ้าจะไปให้ถึง ผู้เขียนเห็นว่าต้องทำเป็นชุดและเป็นทีม พร้อม sequencing แบบละเอียดซ้ำ ๆ ทั้งก่อน ระหว่าง และหลังผ่าตัด','{imp:bun}Reaching zero seems unrealistic for now. To move toward it, the authors call for bundled care, teamwork, and serial, deep microbiome sequencing before, during and after surgery.'],
 ['n','{imp:all}ค่าเฉลี่ยที่ต่ำจึงไม่ได้แปลว่าไม่ต้องป้องกัน เพราะราคาที่ผู้ป่วยหนึ่งคนต้องจ่ายสูงมาก','{imp:all}A low average is no reason to relax, because the price paid by the one patient is so high.']]);

// ---------- 12 Next steps ----------
v('app','Appendicitis, two views','From a blocked tube to an infectious disease',800,()=>{
 const ax=(x,f)=>ci(x-150,160,78,f,'#a9523f',5)+ln(`M${x-120} 150C${x-40} 150 ${x-10} 170 ${x} 230C${x+10} 300 ${x-30} 360 ${x+30} 430`,'#a9523f',92)+ln(`M${x-120} 150C${x-40} 150 ${x-10} 170 ${x} 230C${x+10} 300 ${x-30} 360 ${x+30} 430`,f,82)+ln(`M${x-126} 150C${x-40} 150 ${x-10} 170 ${x} 230C${x+10} 300 ${x-30} 360 ${x+28} 424`,'#fff1cf',40)+ci(x-150,160,58,'#fff1cf')+C(x-152,170,'cecum',{f:25,c:'#7a4b22'});
 return C(250,50,'The old view',{f:34,w:700,c:GR})+C(750,50,'The newer view',{f:34,w:700,c:GN2})+ln('M500 80V640','#c9dedc',4)
 +P('old',[306,282],ax(250,'#eba896')+ov(252,240,22,28,'#8a5a2e','#4a2f16',4))+T(326,200,'a plug blocks|the lumen',{f:28})
 +P('cutA',[240,600],C(230,560,'needs surgery',{f:31,w:700})+mv(230,612,ln('M-34 22L6 -6',GR,8)+p('M4 -6L30 -34L36 -2L16 6Z','#dfe9eb','#4d6468',3)))
 +P('neu',[800,330],ax(750,'#e2705c')+[[676,150,'e'],[738,196,'p'],[752,262,'e'],[736,320,'f'],[752,376,'p'],[770,416,'e'],[772,296,'e'],[722,300,'p'],[784,396,'a']].map(([x,y,k],i)=>wob(i,M(k,x,y,{s:.72,r:i*50}))).join(''))+T(826,200,'an infectious|disease',{f:28,w:700,c:RD})
 +P('drgA',[790,612],C(750,560,'antibiotics, in select cases',{f:31,w:700,c:GN2})+mv(750,612,`<g transform="rotate(-20)">${bx(-42,-16,84,32,'#fff',GN2,16,4)}<path d="M0 -14H26A14 14 0 0 1 26 14H0Z" fill="${GN2}"/></g>`))
 +P('oth',[890,760],bx(40,670,920,110,'#fff1dc',OR,16,4)+C(500,714,'Perhaps the same for SSI, pneumonia, sepsis, leaks:',{f:28,w:700})+C(500,756,'look at microbes and immunity together',{f:29,c:OR,w:700}))},
 {old:'Obstruction of the lumen',cutA:'So the answer was surgery',neu:'Infection of the appendix',drgA:'Some cases respond to antibiotics',oth:'Other problems seen the same way'});
topic('app',['app'],1,[
 ['b','{app:old}เดิมมองว่า appendicitis คือรูไส้ติ่งอุดตัน {app:cutA}ซึ่งต้องผ่าตัด','{app:old}Appendicitis was traditionally seen as a mechanical obstruction of the lumen {app:cutA}that needed surgery.'],
 ['b','{app:neu}ปัจจุบันมีหลักฐานมากพอว่าเป็นโรคติดเชื้อ {app:drgA}ที่บางรายรักษาด้วย antibiotic ได้','{app:neu}There is now ample evidence that it is an infectious disease {app:drgA}that can be treated with antibiotics in select cases.'],
 ['b','{app:oth}SSI ก็เช่นกัน เดิมคิดว่ามาจากเทคนิคปลอดเชื้อที่บกพร่อง ตอนนี้อาจมีกลไกอื่นนอกเหนือจากการปนเปื้อนระหว่างผ่าตัด','{app:oth}The same may be true of SSI. It was put down to a breach in sterile technique, but it may involve mechanisms beyond contamination during surgery.'],
 ['n','{app:oth}Pneumonia, sepsis และ anastomotic leak หลังบาดเจ็บก็อาจมีปฏิสัมพันธ์ระหว่างจุลชีพกับภูมิคุ้มกันเป็นสาเหตุ และถ้าแก้ได้ด้วยการปรับอาหาร การเลือก antibiotic เฉพาะราย หรือการตรวจคัดกรอง ก็นำมาทดสอบได้จริง','{app:oth}Pneumonia, sepsis and anastomotic leaks after injury may also be caused in part by how microbes and immunity interact. If diet, individualized antibiotics or screening can change that, it can be tested.']]);
v('hyp','An idea to test','A hypothesis that can be tested',800,()=>{
 const n=(k,x,y,c,t,s,q)=>P(k,q,bx(x,y,270,210,'#fff',c,18,4)+mv(x+135,y+80,s)+C(x+135,y+162,t,{f:28,w:700,c,l:1.14}));
 return n('rec',30,40,TE,'Health record:|a life in data',bx(-40,-46,80,92,'#fff',TE,8,4)+ln('M-24 -24H24M-24 -4H24M-24 16H8',TE,6)+bx(-18,-56,36,18,TE,null,5),[218,122])+n('mic',30,300,GN2,'Full microbiome|analysis',ci(0,0,56,'#fff6e2',GN2,4)+comm('abyae',-36,-36,72,72,36,141,{s:.72}),[222,384])
 +ar('M310 150C350 160 360 210 382 236',GR,8)+ar('M310 400C350 390 360 340 382 312',GR,8)
 +n('pls',396,170,GD,'Metabolites rise|in the plasma',vess(0,32,{x0:-110,x1:110,rx:20,n:3,t:7})+run('M-96 0H96',3,4.5,ind(1.35),{fade:1}),[606,240])+ar('M674 276L716 276',GR,8)
 +n('out2',724,170,OR,'Recovery-directed|response',mac(2,.95),[930,240])
 +P('die2',[500,560],bx(60,556,880,90,'#e4f3e4',GN2,16,4)+C(500,612,'Lever: diet changes the gut within several days',{f:31,w:700,c:GN2})+ar('M200 552L186 520',GN2,8))
 +P('prd',[850,740],bx(60,672,880,90,'#fff1dc',OR,16,4)+C(500,728,'Then ask: does it predict who recovers well?',{f:31,w:700,c:OR}))},
 {rec:'Clinical data already collected',mic:'Comprehensive microbiome analysis',pls:'The proposed mechanism',out2:'The response we want',die2:'Easy to change by diet',prd:'Test its predictive value'},2);
topic('test',['hyp'],1,[
 ['b','{hyp:rec}ถ้าประวัติชีวิตฝังอยู่ใน microbiome จริง ก็จับคู่ข้อมูลคลินิกในระบบอิเล็กทรอนิกส์ {hyp:mic}กับการวิเคราะห์ microbiome แบบครบได้','{hyp:rec}If a life history is really written in the microbiome, electronic clinical data {hyp:mic}could be paired with a full microbiome analysis.'],
 ['b','{hyp:pls}สมมติฐานคือ metabolite จากจุลชีพเพิ่มขึ้นใน plasma {hyp:out2}แล้วขับเคลื่อน recovery-directed immune response','{hyp:pls}The hypothesis is that metabolites from microbes become enriched in the plasma {hyp:out2}and then drive a recovery-directed immune response.'],
 ['b','{hyp:die2}อาหารเปลี่ยน gut microbiome ได้ในไม่กี่วัน {hyp:prd}จึงทดสอบได้จริง และวัดได้ว่าทำนายผลลัพธ์ได้แค่ไหน','{hyp:die2}Because diet changes the gut microbiome within several days, {hyp:prd}the idea can be formally tested and its predictive value measured.'],
 ['n','{hyp:all}นี่เป็นสมมติฐานที่รอการพิสูจน์ ยังไม่ใช่สิ่งที่ทำกันใน practice','{hyp:all}This is a hypothesis waiting for proof, not yet a practice.']]);
v('amr','Screen for resistance','Looking for resistance before the operation',820,()=>{
 const sh=(x,y)=>mv(x,y,p('M0 -36C16 -26 28 -26 34 -28C36 4 20 28 0 38C-20 28 -36 4 -34 -28C-28 -26 -16 -26 0 -36Z','#fff',RD,5)+mv(0,-2,mic.e(),{s:.95}));
 return P('swb',[288,236],mv(150,206,body({f:'#f3d6c0',s:'#b98f74'}),{s:.45})+[[150,93,250,90,'mouth'],[203,184,262,196,'skin'],[150,234,262,306,'stool']].map(([a,b,x,y,n])=>ln(`M${a} ${b}L${x} ${y}`,GR,3)+ln(`M${x+14} ${y}L${x+64} ${y}`,'#b98a5a',7)+ov(x+10,y,16,9,'#fff','#8ba0a3',3)+T(x+76,y+10,n,{f:30,w:700})).join(''))
 +ar('M440 196L506 196',GR,9)+P('gen',[708,250],bx(524,70,250,250,'#fff',RD,18,4)+sh(596,170)+sh(700,170)+C(649,266,'AMR genes?',{f:31,w:700,c:RD}))+ar('M786 196L836 196',GR,9)+P('poc',[944,240],bx(850,90,120,210,'#e3eef0','#4d6468',14,5)+bx(866,110,88,70,'#11282b',null,6)+ln('M880 146L900 164L940 126','#7be0a5',7)+bx(882,214,56,40,'#fff','#4d6468',4,3)+C(910,342,'point of care',{f:26}))
 +[['tai',30,TE,'Prophylaxis chosen|for this patient',mv(0,0,syr(.85))],['rep',355,GN2,'Fecal replacement|in some cases',mv(0,4,tub('#8a5a2e',1.15))],['orl',680,OR,'Oral antibiotic|decontamination',`<g transform="rotate(-28)">${bx(-40,-16,80,32,'#fff',OR,16,4)}<path d="M0 -14H24A14 14 0 0 1 24 14H0Z" fill="${OR}"/></g>`]].map(([k,x,c,t,s])=>P(k,[x+186,498],bx(x,416,290,240,'#fff',c,18,4)+mv(x+145,496,s)+C(x+145,592,t,{f:28,w:700,c}))).join('')+ln('M649 324V370H175V412M649 370H500V412M649 370H825V412',GR,4.5)
 +P('bmt',[850,768],bx(30,690,940,100,'#fff1dc',OR,16,4)+C(500,752,'Being considered before bone marrow, stem cell transplant',{f:30,w:700}))},
 {swb:'Swabs before the procedure',gen:'Antimicrobial resistance genes',poc:'A fast test at the bedside',tai:'A more personal prophylaxis',rep:'Fecal replacement therapy',orl:'Oral decontamination',bmt:'Where it is being considered'});
topic('amr',['amr'],1,[
 ['b','{amr:swb}แนวโน้มใหม่คือ swab ปาก ผิวหนัง และอุจจาระก่อนทำหัตถการ {amr:gen}เพื่อหาเชื้อที่มียีนดื้อยา หรือ antimicrobial resistance','{amr:swb}A growing trend is to swab the mouth, skin and stool before a procedure {amr:gen}and look for pathogens that carry antimicrobial resistance genes.'],
 ['n','{amr:bmt}กำลังพิจารณาใช้ก่อนปลูกถ่าย bone marrow และ stem cell เพราะ gut microbiota มีบทบาทมากขึ้นเรื่อย ๆ ต่อการติดเชื้อหลังปลูกถ่าย','{amr:bmt}This is being considered before bone marrow and stem cell transplantation, where the gut microbiota plays a growing part in infection after transplant.'],
 ['b','{amr:rep}บางรายอาจใช้ fecal replacement therapy {amr:orl}หรือ oral antibiotic decontamination','{amr:rep}In some cases fecal replacement therapy {amr:orl}or oral antibiotic decontamination can be used.'],
 ['b','{amr:poc}ถ้ามีชุดตรวจข้างเตียง {amr:tai}ก็เลือก antibiotic prophylaxis ให้เหมาะกับแต่ละคนได้','{amr:poc}With a test at the point of care, {amr:tai}antibiotic prophylaxis could be fitted to each patient.']]);
v('fin','Two measurements','Two readings that could guide surgery',780,()=>{
 return P('mes',[356,300],bx(30,40,450,330,'#fff',GD,18,4)+T(60,92,'1  Is the plasma rich in',{f:30,w:700,c:GD})+T(60,130,'protective metabolites?',{f:30,w:700,c:GD})+mv(255,232,vess(0,44,{x0:-190,x1:190,rx:24,n:3,t:9})+run('M-170 0H170',4,6,i=>i%2?ind(1.7):fa(4,1.3),{fade:1}))+C(255,336,'more is better',{f:28,c:GN2}))
 +P('amr2',[846,300],bx(520,40,450,330,'#fff',RD,18,4)+T(550,92,'2  Where are the',{f:30,w:700,c:RD})+T(550,130,'resistant pathogens?',{f:30,w:700,c:RD})+['skin','mouth','lung','stool'].map((n,i)=>{const x=590+i*102;return ci(x,220,40,'#fff6e2',RD,4)+M(['e','e','p','p'][i],x-(i>1?8:0),220,{s:i>1?.72:.9})+C(x,300,n,{f:28})}).join('')+C(745,346,'fewer is better',{f:28,c:GN2}))
 +ar('M255 376C260 420 330 430 380 450',GR,9)+ar('M745 376C740 420 670 430 620 450',GR,9)
 +P('pre2',[738,540],['Before','During','After'].map((t,i)=>bx(170+i*230,464,210,80,[GN2,OR,TE][i],null,18)+C(275+i*230,516,t,{f:34,w:700,c:'#fff'})).join('')+C(500,590,'better preparation around surgery',{f:29}))
 +P('goal',[800,706],ln('M120 640V730H880',DK,4)+ln('M130 652C300 656 420 700 560 716C680 724 780 726 870 726',RD,9)+T(560,680,'infection after surgery',{f:29,w:700,c:RD}))+E(880,768,'a hope, not data',{f:25,c:GR})},
 {mes:'Immune-enhancing metabolites',amr2:'Pathogens that carry resistance',pre2:'Before, during and after surgery',goal:'Infection as a thing of the past'},2);
topic('sum',['fin'],1,[
 ['b','{fin:mes}ความก้าวหน้าตอนนี้ทำให้วัดได้สองอย่าง อย่างแรกคือ plasma มี metabolite ที่เสริมภูมิคุ้มกันจากจุลชีพในลำไส้มากแค่ไหน','{fin:mes}Two things can now be measured and may come to matter. The first is how rich the plasma is in immune-enhancing metabolites from the gut microbiota.'],
 ['b','{fin:amr2}อย่างที่สองคือ ผิวหนัง ปาก ปอด และอุจจาระ มีเชื้อที่พกยีนดื้อยามากแค่ไหน','{fin:amr2}The second is how many pathogens with resistance genes live on the skin and in the mouth, lung and feces.'],
 ['b','{fin:pre2}ทั้งสองอย่างอาจช่วยเตรียมผู้ป่วยก่อน ระหว่าง และหลังผ่าตัดได้ดีขึ้น และอาจลดภาวะแทรกซ้อนจากการติดเชื้อ','{fin:pre2}Together they could help to prepare patients better before, during and after surgery and may lower infection-related complications.'],
 ['n','{fin:goal}ผู้เขียนหวังว่าสักวันการติดเชื้อหลังผ่าตัดจะเหลือเพียงเรื่องในประวัติศาสตร์','{fin:goal}The authors hope that one day infection after surgery will be only a matter of history.']]);
// ---------- end of the chapter ----------
v('nts','Read with care','Six places where the book’s own text needs care',860,()=>{
 const t=(k,i,a,b,s)=>{const x=24+(i%2)*484,y=20+Math.floor(i/2)*278;return P(k,[x+424,y+222],bx(x,y,468,262,'#fff','#c9dedc',18,3.4)+ci(x+42,y+42,24,OR)+C(x+42,y+52,i+1,{f:29,c:'#fff',w:700})+T(x+80,y+53,a,{f:31,w:700})+mv(x+76,y+150,s)+T(x+144,y+112,b,{f:26,l:1.26}))};
 return t('a',0,'16% or 14%?','The glove trial gives|16%, then 14% for|the same group a few|lines later',mv(0,0,p('M-22 40V4L-32 -18C-34 -26 -24 -30 -20 -22L-12 -8V-40C-12 -48 -2 -48 -2 -40V-12V-46C-2 -54 9 -54 9 -46V-12V-40C9 -48 19 -48 19 -40V-6L22 -24C24 -32 33 -30 32 -22L24 40Z','#9fd3e0','#235a8e',3)))
 +t('b',1,'5 years or 4?','The text says 5 years.|The two oxygen trials|it cites are from 2000|and 2004',o2(2.6))
 +t('c',2,'Do wider drugs help?','A paper cited for “no|change” reports fewer|infections in its title',mv(0,0,`<g transform="rotate(-30)">${bx(-44,-17,88,34,'#fff',RD,17,4)}<path d="M0 -15H27A15 15 0 0 1 27 15H0Z" fill="${RD}"/></g>`))
 +t('d',3,'34 twins or pairs?','The original study|reports 34 pairs|(outside the book)',mv(-20,0,man(.72))+mv(24,0,man(.72)))
 +t('e',4,'Chemotherapy?','In melanoma most of|the evidence concerns|immunotherapy|(outside the book)',mv(0,0,syr(1)))
 +t('f',5,'Defined by whom?','The name of the 1988|author is missing. The|reference is Whipps',mv(0,0,ci(0,0,42,'#fff6e2',GN2,4)+comm('aby',-26,-26,52,52,32,151,{s:.6})))},
 {a:'The result of the glove trial',b:'The time between the oxygen trials',c:'Extended-spectrum antibiotics',d:'The twin study',e:'Melanoma and drug response',f:'The 1988 definition'});
topic('notes',['nts'],0,[
 ['b','{nts:a}บางจุดในเล่มต้องอ่านด้วยความระวัง ในบทเรียนคงตามเล่มไว้ เรื่องแรก trial เปลี่ยนถุงมือ เขียนว่า SSI ลดเหลือ 16% แต่ถัดมาเขียนว่ากลุ่มเดียวกันยังติดเชื้อ 14%','{nts:a}The lesson keeps to the book, but some points need care. First, the glove trial is said to lower SSI to 16%, yet a few lines later the same group is given as 14%.'],
 ['n','{nts:b}เรื่องที่สอง trial ของ oxygen เขียนว่าห่างกัน 5 ปี แต่รายการอ้างอิงคือปี 2000 และ 2004 {nts:c}เรื่องที่สาม ผู้เขียนบอกว่า extended-spectrum antibiotic ไม่เปลี่ยนอัตราติดเชื้อ แต่งานหนึ่งที่อ้างมีชื่อเรื่องว่าสัมพันธ์กับ SSI ที่ลดลง หลัง open pancreaticoduodenectomy ในผู้ป่วยที่ jaundice หรือมี biliary stent','{nts:b}Second, the two oxygen trials are said to be 5 years apart, but the references are dated 2000 and 2004. {nts:c}Third, the authors say that extended-spectrum antibiotics do not change infection rates, yet the title of one cited paper links them with fewer infections after open pancreaticoduodenectomy in patients with jaundice or a biliary stent.'],
 ['n','{nts:d}เรื่องที่สี่ เล่มเขียนว่าฝาแฝด 34 ราย ข้อมูลจากนอกเล่ม งานต้นฉบับรายงาน 34 คู่ {nts:e}เรื่องที่ห้า เล่มเขียนว่า melanoma ตอบสนองต่อ chemotherapy ตาม gut microbiota แต่ข้อมูลจากนอกเล่ม หลักฐานส่วนใหญ่เป็นเรื่อง immunotherapy {nts:f}เรื่องสุดท้าย ชื่อผู้ให้นิยามปี 1988 หายไปจากประโยค เอกสารอ้างอิงคือ Whipps และคณะ','{nts:d}Fourth, the book writes 34 monozygotic twins. From outside the book, the original study reports 34 pairs. {nts:e}Fifth, the book links the gut microbiota with the response of melanoma to chemotherapy. From outside the book, most of that evidence concerns immunotherapy. {nts:f}Last, the name of the author of the 1988 definition is missing from the sentence. The reference is Whipps and colleagues.'],
 ['n','{nts:all}เอกสารที่ผู้เขียนแนะนำมีห้าเรื่อง คือ Alverdy 2018 ภาพรวม, Berer 2017 เรื่อง multiple sclerosis, Shogan 2015 เรื่อง anastomotic leak, Toni 2021 ที่เสนอให้ทบทวนการให้อาหารเหลวสูตรเคมีซึ่งปลอดเชื้อและไม่มี fiber ในผู้ป่วยที่กินอาหารปกติมาทั้งชีวิต และ Walter 2020 เรื่องการพิสูจน์สาเหตุ ผู้เขียนคนหนึ่งเป็นผู้ก่อตั้งบริษัท Covira Surgical','{nts:all}The authors recommend five papers: Alverdy 2018 for an overview, Berer 2017 on multiple sclerosis, Shogan 2015 on anastomotic leak, Toni 2021 on chemically defined liquid diets, and Walter 2020 on proving cause. One of the authors is the founder of a company, Covira Surgical.']]);
topics.recall={recall:[
[BI('Structure, membership และ function ของ microbiome ต่างกันอย่างไร','How do the structure, membership and function of a microbiome differ?'),BI('Membership คือมี strain หรือ species ใด structure คือแต่ละกลุ่มมีมากแค่ไหนเมื่อเทียบกัน function คือสร้าง metabolite อะไร','Membership is which strains or species are present. Structure is how much there is of each compared with the others. Function is which metabolites they make.')],
[BI('Metagenomics, metatranscriptomics และ metabolomics บอกอะไรต่างกัน','What do metagenomics, metatranscriptomics and metabolomics each show?'),BI('ยีนทั้งหมดที่มี, ยีนที่กำลังแสดงออก และสารที่สร้างออกมาจริง มีแค่ metabolomics ที่วัดผลผลิตของชุมชน','All the genes present, the genes being expressed, and the molecules really made. Only metabolomics measures the functional output.')],
[BI('Ordination plot บอกอะไร และไม่บอกอะไร','What does an ordination plot show, and what does it not show?'),BI('บอกว่าตัวอย่างไหนคล้ายกันและสัมพันธ์กับโรคใด แต่ไม่บอกสาเหตุ','Which samples are alike and which disease they go with. It does not show cause.')],
[BI('หลักฐานใดทำให้พูดได้ว่า gut microbiota มีผลเชิงสาเหตุต่อการหายของ anastomosis','What allowed the claim that the gut microbiota causes changes in anastomotic healing?'),BI('การย้ายอุจจาระของผู้ป่วยที่ leak และผู้ป่วยที่หายดีไปให้หนู germ-free แล้วผลเดินตามผู้ให้','Stool from patients who leaked and from patients who healed was given to germ-free mice, and the result followed the donor.')],
[BI('แบคทีเรียทำให้ anastomosis รั่วได้อย่างไร','How can bacteria make an anastomosis leak?'),BI('จากการทดลองในหนู Enterococcus faecalis และ Pseudomonas aeruginosa สร้าง collagenase และ E. faecalis กระตุ้น MMP9 ด้วย จึงย่อย collagen ที่ยึดรอยต่อ','In mice, Enterococcus faecalis and Pseudomonas aeruginosa make collagenase, and E. faecalis also activates MMP9, so the collagen that holds the join is broken down.')],
[BI('จาก tryptophan ในอาหารไปถึง M2 macrophage ผ่านขั้นอะไรบ้าง','What are the steps from dietary tryptophan to an M2 macrophage?'),BI('จุลชีพเปลี่ยน tryptophan เป็น indole, indole จับ aryl hydrocarbon receptor, เกิด homeostatic gene expression แล้วเปลี่ยนจาก M1 เป็น M2 ผ่าน histone lactylation','Microbes turn tryptophan into indoles, indoles bind the aryl hydrocarbon receptor, homeostatic genes are expressed, and M1 becomes M2 through histone lactylation.')],
[BI('Resilience ต่างจาก resistance อย่างไร','How does resilience differ from resistance?'),BI('Resilience ตอบสนองอย่างพอดีแล้วกลับสู่ปกติ resistance แทบไม่ตอบสนองตั้งแต่แรก','Resilience is a measured response followed by recovery. Resistance is little or no response in the first place.')],
[BI('ทำไมให้ albumin ทดแทนแล้วผลลัพธ์ไม่ดีขึ้น','Why does infusing albumin not improve the outcome?'),BI('Albumin เป็น surrogate marker ของความผิดปกติ ไม่ใช่สาเหตุ','Albumin is a surrogate marker of the disorder, not its cause.')],
[BI('Elite survivor สอนอะไร','What do the elite survivors teach?'),BI('หนู 3 ใน 20 ตัวรอดจากรังสี เมื่อย้าย gut microbiome ของมันให้หนูตัวอื่น หนูตัวนั้นก็ทนรังสีได้ และพบ 1H-indole-3-carboxaldehyde กับ kynurenic acid สูงใน plasma ของหนูที่รอด','3 of 20 mice survived radiation. Their gut microbiome protected other mice when transferred, and 1H-indole-3-carboxaldehyde and kynurenic acid were high in the plasma.')],
[BI('หลังบาดเจ็บเฉียบพลัน short-chain fatty acid ในลำไส้เปลี่ยนอย่างไร และใครเป็นผู้สร้าง','What happens to gut short-chain fatty acids after a sudden injury, and who makes them?'),BI('หายไปเกือบ 90% ภายในหนึ่งชั่วโมง ผู้สร้างคือ obligate anaerobe ใน colon ที่มี oxygen 1 ถึง 5 torr','Nearly 90% are gone within an hour. They are made by obligate anaerobes in the colon, where the oxygen tension is 1 to 5 torr.')],
[BI('Between-group comparison fallacy คืออะไร','What is the between-group comparison fallacy?'),BI('เทียบแต่อัตราระหว่างกลุ่ม โดยไม่อธิบายว่าในกลุ่มเดียวกันทำไมบางคนเกิด SSI และบางคนไม่เกิด','Comparing only the rates of two groups, without explaining why some patients in the same group get an SSI and others do not.')],
[BI('ทำไม culture ก่อนปิดแผลจึงทำนาย SSI ได้ไม่ดี','Why does a culture before closure predict SSI poorly?'),BI('มันไม่บอก strain phenotype, virulence gene ที่แสดงออก, เชื้อที่เพาะไม่ขึ้น และภูมิคุ้มกันของเนื้อเยื่อ virulence เป็นผลของปฏิสัมพันธ์ระหว่างเชื้อกับ host','It misses strain phenotype, virulence gene expression, strains that cannot be grown and tissue immunity. Virulence comes from the interaction of pathogen and host.')],
[BI('ก่อนผ่าตัด ทำอะไรได้บ้างเพื่อให้ microbiome ฟื้น','What can be done before surgery to restore the microbiome?'),BI('ปรับอาหาร ลดหรือเลิกบุหรี่และแอลกอฮอล์ ออกกำลังกาย และ mindfulness อาหารอย่างเดียวเห็นผลในลำไส้ได้ภายในไม่กี่วัน','Change the diet, cut down or stop cigarettes and alcohol, exercise and practice mindfulness. Diet alone can change the gut within several days.')]]};
// arrow tips kept off the words
for(const q of `loop:heal 826 684;smf:fun 800 330;same:mem 700 486;same:out 404 690;same:no 772 634;pipe:smp 884 112;pipe:sta 930 722;pipe:dat 562 478;bact:s16 612 384;bact:mb 900 330;comp:pk2 926 688;f1:soc 214 118;f1:abx 600 82;f1:mem 642 288;f1:hos 772 764;thr:fnd 664 104;ms:sck 482 112;ms:stl 704 130;ms:mou 792 512;ms:dis 404 540;ms:mean 930 748;ana:wall 300 398;ana:bug 404 226;ana:mmp 738 400;gfm:lk 596 228;gfm:hl 596 588;gfm:lk2 868 226;net:one 292 376;crowd:tie 926 690;half:hind 872 678;zero:now 372 232;zero:tool 930 552;mice:gf 892 362;holo:dna 936 640;ord:near 752 250;ord:dis 890 498;trp:food 150 70;trp:ind 546 420;ahr:bind 342 330;m12:bad 930 690;lac:opn 604 590;q4:q3 906 214;res:cur 700 176;res:fla 640 700;orch:row 92 584;orch:hit 280 560;twop:b 900 480;syl:dog 350 232;alb:inf 124 200;alb:mark 640 352;flat:all2 712 262;more:few 436 352;o2t:why 846 632;o2m:hi 650 262;mets:s1 318 428;mets:s2 832 430;deal:giv 664 130;deal:ret 664 424;oxy:tor 966 64;oxy:in 676 186;abx:wor 934 690;try3:non 912 700;wit:in 930 700;par:a 584 222;par:b 944 440;par:why 930 700;much:big 940 300;spi:fac 912 462;vir:mic 250 270;vir:hst 812 276;can:src2 900 130;can:eti 408 500;can:pro 672 500;can:trt 912 500;fus:fac 222 440;fus:tum 628 372;shed:inv 626 486;sdo:root 300 640;sdo:exp 520 430;sdo:rsk 866 172;reg:day 930 740;imp:bun 880 690;app:cutA 262 610;hyp:die2 912 590;amr:swb 196 300;amr:gen 740 180;amr:bmt 920 760;fin:mes 440 240;fin:amr2 930 236;fin:pre2 826 530;fin:goal 850 700`.split(';')){const[k,x,y]=q.split(' ');if(GL[k])GL[k]=[GL[k][0],+x,+y];else console.error('no part '+k)}
const XP=BI('ภาพเสริม','Extra picture');
for(const k in topics)if(src[k])topics[k].src=[src[k]===1?XP:src[k].replace('+',' · '+XP)];
Book.add("ch24",{topics,views:GV,labels:GL,names:GN,titles:GT,new2:own});
}
// Arrow tips moved off the words, inside the picture and next to their part (measured on the finished pages, phone and desktop)
{const L=Book.data.ch24.labels,T={"loop:mac":[223,654],"loop:heal":[837,661],"loop:leak":[842,666],"sites:gut":[222,337],"sites:spec":[214,576],"same:no":[761,612],"five:can":[202,152],"five:inf":[915,152],"five:leak":[148,552],"five:heal":[915,562],"pipe:smp":[907,83],"pipe:lab":[262,496],"pipe:sta":[918,671],"ord:tab":[306,531],"f1:mem":[671,227],"f1:hos":[797,764],"ms:sck":[505,83],"ms:stl":[716,127],"ms:mou":[816,518],"ms:dis":[416,540],"gfm:lk":[620,234],"gfm:hl":[585,566],"zero:tool":[938,515],"mice:gf":[901,357],"trp:food":[167,37],"trp:ind":[494,420],"trp:mac":[315,724],"m12:m1":[216,302],"m12:m2":[843,302],"lac:opn":[599,545],"q4:q1":[437,438],"q4:q2":[587,324],"q4:q3":[931,214],"q4:q4":[339,486],"res:sil":[331,310],"orch:hit":[296,526],"syl:dog":[339,210],"alb:low":[305,485],"alb:same":[817,487],"flat:all2":[712,237],"more:ext":[754,418],"o2m:gut":[298,618],"mets:s1":[379,457],"mets:s2":[809,383],"sud:mi":[546,94],"sud:inj":[868,95],"oxy:tor":[934,105],"deal:giv":[689,130],"deal:ret":[648,390],"qs:many":[583,250],"try3:fmt":[613,243],"try3:sdd":[914,224],"ssi:hos":[504,266],"ssi:trk":[913,690],"glo:eff":[542,599],"wit:in":[936,676],"wit:g1":[401,333],"much:big":[930,292],"spi:fac":[904,426],"vir:mic":[275,270],"can:src2":[923,101],"can:eti":[402,476],"shed:join":[602,451],"shed:inv":[610,452],"sdo:exp":[525,441],"chn:mis":[555,259],"reg:di":[176,449],"reg:sm":[424,450],"reg:ex":[681,486],"reg:mi":[904,450],"imp:msh":[221,204],"imp:jnt":[564,236],"imp:grf":[875,196],"app:cutA":[360,532],"app:drgA":[894,612],"app:oth":[919,699],"hyp:rec":[270,122],"hyp:mic":[274,384],"hyp:pls":[644,240],"hyp:out2":[938,203],"amr:rep":[531,453],"amr:orl":[882,464],"amr:poc":[944,215],"amr:tai":[198,453],"fin:goal":[888,685],"sdo:rsk":[933,172]};for(const k in T)if(L[k])L[k]=[L[k][0],T[k][0],T[k][1],L[k][3]]}
