// Chapter 50, Regenerative Medicine and Its Applications to Surgery. Text: ['b', ...] = core text, shown bold; ['n', ...] = explanation, shown smaller.
// {view:part} before words = where the arrow points while those words are spoken. Words inside pictures are English in both languages.
// One recipe runs through the whole chapter and never changes its look: pink cells + a gold scaffold, trained in steel and glass, put back into a person.
// Violet = signals (growth factors, drugs), teal = the chapter's own arrows, grey = dead or missing.
{
const GV={},LB={},GN={},GT={},own=new Set(),topics={},src={};
const DK='#11282b',TE='#0e5a60',MID='#4b8f94',LT='#cfe4e2',PALE='#e8f3f2',RD='#c0182f',GN2='#2f8a4e',GR='#5b7072',OR='#d9600f',BL='#1f5fa8',VI='#6b4a94',W='#ffffff',GO='#94620a',CO='#b5432f',ST='#8195a0';
const R=n=>Math.round(n*10)/10,seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const lg=(a,b,h)=>i=>`<linearGradient id="${i}" x1="0" y1="0" x2="${h?1:0}" y2="${h?0:1}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const l3=(a,b,c,h)=>i=>`<linearGradient id="${i}" x1="0" y1="0" x2="${h?1:0}" y2="${h?0:1}"><stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
const rg=(a,b,o1=1,o2=1)=>i=>`<radialGradient id="${i}" cx=".38" cy=".34" r=".78"><stop offset="0" stop-color="${a}" stop-opacity="${o1}"/><stop offset="1" stop-color="${b}" stop-opacity="${o2}"/></radialGradient>`;
const DEF={cel:rg('#ffe3d8','#ee9079'),nuc:rg('#b79bdc','#5b3d8c'),dea:rg('#e4e1dc','#aaa6a0'),gol:lg('#ffe39a','#d8991c'),ste:l3('#fbfdfd','#dfe7ea','#a3b3ba'),steh:l3('#c4d0d5','#fbfdfd','#a3b3ba',1),kdn:rg('#d98370','#8b3127'),kdm:rg('#eec5b4','#c98f78'),pal:rg('#ffffff','#e9e0cb'),med:lg('#f9c9cb','#e58a93'),wat:lg('#e4f3fb','#a7d2ea'),bld:l3('#f08a7e','#d2433f','#a2222b'),ven:l3('#9db8e8','#5c80c8','#365a9f'),skn:rg('#fbe0c8','#e2ad86'),liv:rg('#b5604a','#6e2a1f'),lun:rg('#f8c6bf','#dc8579'),mus:l3('#e08a76','#c95f4d','#a5402f'),bla:rg('#f9d6c4','#de9a82'),sto:rg('#f9cdbf','#d98a76'),scr:lg('#1c3a42','#0d2127'),glo:rg('#fff3b8','#ffd75a',.95,0),brn:rg('#f6cfc6','#d88f84'),bon:rg('#fffaf0','#dccba6'),fat:lg('#fbe39a','#ecc25a'),hea:rg('#e8766a','#9c2a2c')};
const v=(id,n,t,h,fn,L,at=0)=>{for(const k in L)LB[`${id}:${k}`]=[].concat(L[k]);GV[id]=()=>{let s=fn();const d=Object.keys(DEF).filter(k=>s.includes(`url(#${k})`)).map(k=>DEF[k](k)).join('');s=(d?`<defs>${d}</defs>`:'')+s;s=s.replace(/ id="([^"]+)"/g,` id="${id}-$1"`).replace(/url\(#/g,`url(#${id}-`).replace(/data-k="([^" ]+)([^"]*)"/g,(m,a)=>{const q=LB[id+':'+a];return q?`${m} data-c="${q[1]} ${q[2]}"`:m});
 return`<svg class="sc" viewBox="0 0 1000 ${h}" role="img" aria-label="${String(t).replace(/"/g,'')}"${/<animate/.test(s)?` data-loop="${at}"`:''}>${s}</svg>`};GN[id]=n;GT[id]=t;if(own.has(id))console.error('two views named '+id);own.add(id)};
// parts: P always drawn, H only while pointed at, A only in the steps named
const P=(k,s)=>`<g data-k="${k}">${s}</g>`,H=(k,s)=>`<g data-k="${k}" class="g">${s}</g>`,A=(st,s)=>`<g data-at="${st}">${s}</g>`;
const g=(x,y,s,o={})=>`<g transform="translate(${R(x)} ${R(y)})${o.r?` rotate(${R(o.r)})`:''}${o.s||o.fx?` scale(${Math.round((o.fx?-1:1)*(o.s||1)*1000)/1000} ${Math.round((o.s||1)*1000)/1000})`:''}"${o.o!=null?` opacity="${o.o}"`:''}>${s}</g>`;
const T=(x,y,t,o={})=>String(t).split('|').map((q,i)=>`<text class="lt${o.h?'':' nw'}" x="${R(x)}" y="${R(y+i*(o.f||30)*(o.l||1.14))}" text-anchor="${{m:'middle',e:'end'}[o.a]||'start'}" style="font-size:${o.f||30}px;fill:${o.c||DK};font-weight:${o.w||600}">${q}</text>`).join('');
const C=(x,y,t,o={})=>T(x,y,t,{a:'m',...o}),E=(x,y,t,o={})=>T(x,y,t,{a:'e',...o});
const p=(d,f='none',s=DK,w=4,x='')=>`<path d="${d}" fill="${f}"${s?` stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`:''} ${x}/>`,ln=(d,c=DK,w=5,x='')=>p(d,'none',c,w,x);
const ov=(x,y,a,b,f,s,w=3,z='')=>`<ellipse cx="${R(x)}" cy="${R(y)}" rx="${R(a)}" ry="${R(b)}" fill="${f}"${s?` stroke="${s}" stroke-width="${w}"`:''} ${z}/>`,ci=(x,y,r,f,s,w=3,z='')=>ov(x,y,r,r,f,s,w,z);
const bx=(x,y,w,h,f,s,r=14,k=3,z='')=>`<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" rx="${r}" fill="${f}"${s?` stroke="${s}" stroke-width="${k}"`:''} ${z}/>`;
const u=k=>`url(#${k})`;
// arrow along points; fl = moving dashes, q = one curve
const ar=(pts,c=TE,w=8,o={})=>{const n=pts.length,[a,b]=[pts[n-2],pts[n-1]],t=Math.atan2(b[1]-a[1],b[0]-a[0]),z=w*2.1,e=[b[0]-Math.cos(t)*z*.8,b[1]-Math.sin(t)*z*.8],d=o.q&&n===3?`M${pts[0]}Q${pts[1]} ${e.map(R)}`:'M'+pts.slice(0,-1).map(q=>q.join(' ')).join('L')+'L'+e.map(R).join(' ');
 return ln(d,c,w,o.fl?`class="a-flow" stroke-dasharray="${w*1.6} ${w*1.9}" style="--d:${R(w*3.5)};--t:.9s"`:o.d?`stroke-dasharray="${w*1.5} ${w*1.7}"`:'')+p(`M${R(b[0])} ${R(b[1])}L${R(b[0]-Math.cos(t-.5)*z)} ${R(b[1]-Math.sin(t-.5)*z)}L${R(b[0]-Math.cos(t+.5)*z)} ${R(b[1]-Math.sin(t+.5)*z)}Z`,c,c,2)};
const go=(d,s,dur,del=0)=>`<g>${s}<animateMotion dur="${dur}s" begin="${-del}s" repeatCount="indefinite" path="${d}"/></g>`;
const spin=(x,y,s,t=3,rev)=>`<g transform="translate(${x} ${y})"><g>${s}<animateTransform attributeName="transform" type="rotate" from="0" to="${rev?-360:360}" dur="${t}s" repeatCount="indefinite"/></g></g>`;
const ok=(x,y,r=22,c=GN2)=>ci(x,y,r,c,W,3)+ln(`M${R(x-r*.45)} ${y}l${R(r*.32)} ${R(r*.36)}l${R(r*.6)} ${R(-r*.7)}`,W,r*.24),no=(x,y,r=22,c=RD)=>ci(x,y,r,c,W,3)+ln(`M${R(x-r*.38)} ${R(y-r*.38)}L${R(x+r*.38)} ${R(y+r*.38)}M${R(x+r*.38)} ${R(y-r*.38)}L${R(x-r*.38)} ${R(y+r*.38)}`,W,r*.24);
// tag: words in a soft box, width guessed from the letters
const tag=(x,y,t,o={})=>{const L=String(t).split('|'),f=o.f||28,w=o.w||Math.max(...L.map(q=>q.length))*f*.54+30,h=L.length*f*1.16+18;return bx(x-w/2,y,w,h,o.b||W,o.s||LT,12,3)+C(x,y+f+4,t,{f,c:o.c||DK,l:1.16})};
// ---------- cells ----------
const blob=(x,y,r,s=1,j=.09,n=9)=>{const q=rnd(s*97+11);q();const P2=Array.from({length:n},(_,i)=>{const a=i/n*2*Math.PI,k=r*(1-j+2*j*q());return[x+Math.cos(a)*k,y+Math.sin(a)*k]}),m=(a,b)=>`${R((a[0]+b[0])/2)} ${R((a[1]+b[1])/2)}`;return'M'+m(P2[n-1],P2[0])+P2.map((a,i)=>`Q${R(a[0])} ${R(a[1])} ${m(a,P2[(i+1)%n])}`).join('')+'Z'};
const cell=(x,y,r=26,o={})=>p(blob(x,y,r,o.s||Math.round(x+y*3)%50+1),o.f||(o.dead?u('dea'):u('cel')),o.c||(o.dead?'#8f8b85':'#b5493a'),o.w||Math.max(2,r*.1))+(o.dead?ov(x+r*.1,y+r*.05,r*.3,r*.24,'#8f8b85'):ov(x+r*.08,y+r*.06,r*.42,r*.38,u('nuc'))+ov(x-r*.34,y-r*.42,r*.2,r*.11,'#fff6f1',0,0,`transform="rotate(-35 ${R(x-r*.34)} ${R(y-r*.42)})"`));
// spindle cell (fibroblast, mesenchymal stem cell)
const spi=(x,y,s=1,r=0,c='#b5493a')=>g(x,y,p('M-62 3Q-28 -15 -4 -19Q26 -20 64 -6Q30 12 6 18Q-24 20 -62 3Z',u('cel'),c,3.5)+ov(2,0,16,10,u('nuc')),{s,r});
const sig=(x,y,r=8,c='#8a5fc0')=>p(`M${x} ${y-r}L${R(x+r*.9)} ${y}L${x} ${y+r}L${R(x-r*.9)} ${y}Z`,c,W,1.6);
// ---------- scaffold: a gold frame in three dimensions, x,y = front lower left ----------
const lat=(x,y,s,nx,ny,nz,o={})=>{const dx=s*.46,dy=-s*.34,w=o.w||s*.13,f=o.c||'#e2a62c',b=o.b||'#a86f0c',L=(d,k)=>ln(d,b,w+3.4)+ln(d,k,w);let t='';
 for(let k=nz;k>=0;k--){const X=x+k*dx,Y=y+k*dy;let d='';for(let i=0;i<=nx;i++)d+=`M${R(X+i*s)} ${R(Y)}V${R(Y-ny*s)}`;for(let j=0;j<=ny;j++)d+=`M${R(X)} ${R(Y-j*s)}H${R(X+nx*s)}`;t+=L(d,k?'#d6992a':f);if(o.cells)for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)if((i*3+j*5+k*2)%o.cells===0)t+=cell(X+i*s+s*.5,Y-j*s-s*.5,s*.34,{s:i*7+j*3+k+1});
  if(k){let e='';for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++)if(j===ny||i===nx)e+=`M${R(X+i*s)} ${R(Y-j*s)}l${R(-dx)} ${R(-dy)}`;t+=L(e,'#edba4e')}}return`<g${o.o!=null?` opacity="${o.o}"`:''}>${t}</g>`};
// random fibres in a box (electrospun mat); clip by its own frame
const fib=(x,y,w,h,n,o={})=>{const q=rnd(o.s||7);let d='';for(let i=0;i<n;i++){const a=q()*Math.PI,cx=x+q()*w,cy=y+q()*h,c=Math.cos(a),s=Math.sin(a);let t0=-1e4,t1=1e4;for(const[p0,v0,lo,hi]of[[cx,c,x,x+w],[cy,s,y,y+h]]){if(Math.abs(v0)<.001)continue;const a1=(lo-p0)/v0,b1=(hi-p0)/v0;t0=Math.max(t0,Math.min(a1,b1));t1=Math.min(t1,Math.max(a1,b1))}d+=`M${R(cx+c*t0)} ${R(cy+s*t0)}L${R(cx+c*t1)} ${R(cy+s*t1)}`}return ln(d,o.b||'#a86f0c',(o.w||6)+2.6)+ln(d,o.c||'#f0c765',o.w||6)};
// tube seen from the side with its near end open: c0 wall, c1 inside
const tub=(x,y,l,r,f=u('bld'),st='#8e1d26',inn='#7a1820')=>p(`M${x} ${y-r}H${x+l}A${r*.38} ${r} 0 0 1 ${x+l} ${y+r}H${x}Z`,f,st,3.5)+ov(x,y,r*.38,r,inn,st,3.5);
// ---------- organs ----------
const KID='M18 -84Q-48 -96 -58 -20Q-66 56 -14 82Q30 96 40 56Q46 30 22 16Q8 2 22 -18Q48 -40 44 -62Q38 -82 18 -84Z';
// kidney with its hilum toward the viewer's right: artery behind and above, vein in front, ureter running down
const kid=(f=u('kdn'),st='#6d221b',o={})=>(o.v===0?'':ln('M20 -12C50 -16 70 -26 104 -28','#8e1d26',17)+ln('M20 -12C50 -16 70 -26 104 -28','#d9524a',12)+ln('M22 8C44 16 50 40 48 126','#9a7a1c',12)+ln('M22 8C44 16 50 40 48 126','#ecd06a',8)+ln('M20 2C50 6 74 2 104 2','#27467f',19)+ln('M20 2C50 6 74 2 104 2','#6c8fd2',14))+p(KID,f,st,4)+p('M-30 -52Q-44 -26 -42 10','none','#ffffff',7,'opacity=".28"');
const LIV='M-150 -8Q-158 -70 -84 -84Q30 -98 152 -52Q122 -14 62 0Q30 38 -30 62Q-92 90 -130 66Q-152 40 -150 -8Z',liv=(f=u('liv'))=>ov(-16,58,20,30,'#5b8a3c','#33561f',3)+p(LIV,f,'#4d1a12',4)+ln('M34 -88Q22 -40 36 14','#4d1a12',3,'opacity=".6"');
const LR='M-16 -66Q-46 -112 -78 -52Q-106 18 -100 84Q-60 64 -18 82Q-8 10 -16 -66Z',LL='M16 -66Q46 -112 78 -52Q106 18 100 84Q74 66 52 80Q46 56 28 46Q12 34 17 4Z';
const lungs=(f=u('lun'),s='#9c463c',o={})=>ln('M0 -150V-70','#8fa5ad',26)+ln('M0 -150V-70','#dfe8eb',19)+seq(5,i=>ln(`M-9 ${-142+i*15}h18`,'#a9bcc3',4))+ln('M0 -74L-34 -34M0 -74L34 -34','#8fa5ad',17)+ln('M0 -74L-34 -34M0 -74L34 -34','#dfe8eb',11)+p(LR,o.fr||f,s,4)+p(LL,f,s,4)+ln('M-92 24Q-50 26 -17 58M-88 -6Q-50 0 -15 -6',s,2.6,'opacity=".6"')+ln('M88 -22Q60 34 40 54',s,2.6,'opacity=".6"');
const BLA='M0 -78Q72 -80 88 -18Q92 40 32 64Q13 72 13 100H-13Q-13 72 -32 64Q-92 40 -88 -18Q-72 -80 0 -78Z';
const HEA='M-8 -58Q-62 -70 -72 -14Q-76 40 8 92Q66 58 74 4Q76 -54 30 -58Q10 -60 -8 -58Z';
const STO='M-10 -96V-60Q-12 -40 14 -58Q60 -84 74 -30Q84 34 30 62Q-24 84 -62 58L-60 34Q-20 44 2 24Q-20 0 -28 -40L-28 -96Z';
// a standing person from the front, feet at 0,0, 300 high
const bod=(o={})=>{const f=o.f||u('skn'),s=o.st||'#a8714a';
 return p('M-11 -248V-236Q-14 -228 -38 -224Q-58 -219 -61 -196L-70 -126Q-71 -110 -63 -109Q-55 -109 -53 -126L-43 -184Q-38 -150 -40 -126Q-44 -96 -36 -58L-30 -6Q-28 3 -17 3Q-8 2 -8 -8L-3 -104H3L8 -8Q8 2 17 3Q28 3 30 -6L36 -58Q44 -96 40 -126Q38 -150 43 -184L53 -126Q55 -109 63 -109Q71 -110 70 -126L61 -196Q58 -219 38 -224Q14 -228 11 -236V-248Z',f,s,3)+(o.sh?p('M-38 -224Q-14 -228 0 -226Q14 -228 38 -224Q56 -219 58 -192L46 -186L43 -184Q38 -150 40 -128H-40Q-38 -150 -43 -184L-58 -192Q-56 -219 -38 -224Z',o.sh,s,2):'')+(o.pa?p('M-40 -130H40Q44 -96 36 -58L32 -22H7L2 -100H-2L-7 -22H-32L-36 -58Q-44 -96 -40 -130Z',o.pa,s,2):'')+ov(0,-272,23,28,f,s,3)+(o.hair===0?'':p('M-23 -270Q-28 -304 0 -305Q28 -304 23 -270Q18 -288 0 -289Q-18 -288 -23 -270Z',o.hair||'#4a3226',0))+(o.face===0?'':ci(-9,-272,2.6,DK)+ci(9,-272,2.6,DK)+ln(o.sad?'M-7 -256q7 -6 14 0':'M-7 -259q7 6 14 0','#7a3a2e',2.6))};
// ---------- equipment ----------
const pump=(x,y,s=1)=>g(x,y,bx(-70,-52,140,104,u('ste'),'#6d8089',14,4)+bx(-58,-42,38,22,u('scr'),'#6d8089',4,2)+ln('M-52 -31h24','#7fe0b0',4)+ci(-40,8,7,'#d9600f','#6d8089',2)+ci(-40,30,7,'#2f8a4e','#6d8089',2)+ci(26,2,38,'#eef3f5','#6d8089',4)+spin(26,2,ln('M-26 0H26M0 -26V26','#6d8089',7)+seq(4,i=>ci(26*Math.cos(i*Math.PI/2),26*Math.sin(i*Math.PI/2),9,'#40535b')),2.4),{s});
const jar=(x,y,w,h,o={})=>{const lv=h*(o.lv||.62);return p(`M${x} ${y}V${y+h-14}Q${x} ${y+h} ${x+14} ${y+h}H${x+w-14}Q${x+w} ${y+h} ${x+w} ${y+h-14}V${y}Z`,'#f4fafb','#7f979f',4)+p(`M${x+4} ${y+h-lv}V${y+h-16}Q${x+4} ${y+h-4} ${x+16} ${y+h-4}H${x+w-16}Q${x+w-4} ${y+h-4} ${x+w-4} ${y+h-16}V${y+h-lv}Z`,o.f||u('med'),0)+ov(x+w/2,y+h-lv,w/2-4,7,'#ffffff',0,0,'opacity=".45"')+(o.in||'')+bx(x-8,y-24,w+16,28,o.lid||'#2f6db0','#24476f',7,3)+p(`M${x+14} ${y+18}V${y+h-30}`,'none',W,7,'opacity=".6"')};
const dish=(x,y,a,o={})=>ov(x,y+a*.13,a,a*.36,'#dfeaed','#7f979f',4)+ov(x,y,a,a*.36,'#f7fbfc','#7f979f',4)+ov(x,y,a*.9,a*.3,o.f||'#fbd7d6',0)+(o.in||'');
const syr=(x,y,r=0,s=1,f='#f2a08c')=>g(x,y,ln('M-120 0h34','#7f979f',9)+ln('M-122 -20v40','#7f979f',9)+bx(-88,-19,120,38,'#f4fafb','#7f979f',5,4)+bx(-40,-15,70,30,f,0,3)+p('M-46 -17h8v34h-8z','#40535b',0)+p('M32 -9l16 5v8l-16 5z','#c4d0d5','#7f979f',3)+ln('M48 0h56','#8b9aa1',4),{r,s});
// ---------- the big idea ----------
v('recipe','The recipe','Cells, a scaffold, training, then a patient',560,()=>
 P('cell',dish(130,190,104,{in:seq(9,i=>cell(66+(i%5)*32,168+(i%3)*20,17,{s:i+2}))})+C(130,82,'cells',{f:36,c:CO}))
 +C(262,206,'+',{f:56,c:GR})
 +P('scaf',lat(306,250,38,3,3,2)+C(392,82,'scaffold',{f:36,c:GO}))
 +P('sig',seq(7,i=>go(`M${330+i*22} 128q${20-i*7} 60 ${10-i*3} 110`,sig(0,0,8),2.2,i*.32)))
 +ar([[482,206],[552,206]],TE,9)
 +P('train',jar(580,96,170,200,{in:lat(616,266,34,2,3,2,{cells:1})})+C(665,340,'trained in a|bioreactor',{f:30,c:GR}))
 +ar([[776,206],[836,206]],TE,9)
 +P('body',g(908,352,bod({sh:'#8fb8bd',pa:'#5b7685'}),{s:.98})+g(908,214,lat(-15,12,11,2,2,1,{cells:1,w:3}))+C(908,394,'the patient',{f:30}))
 +P('own',ar([[880,430],[520,560],[134,300]],CO,8,{q:1,fl:1})+C(500,540,'often the patient’s own cells',{f:32,c:CO})),
 {cell:['Cells: the living part',150,190],scaf:['Scaffold: a frame in three dimensions',400,190],sig:['Signals that guide the cells',400,150],train:['Training before surgery',665,220],body:['Put back into the patient',910,220],own:['The loop starts with the patient',300,440]},1);
v('three','Regrow, repair, replace','Three ways to deal with a damaged organ',500,()=>{
 const dam=p('M-60 -26Q-34 -40 -8 -34Q6 -10 -10 16Q-36 30 -62 22Z','#b8b2aa','#6d221b',3,'stroke-dasharray="8 7"');
 return P('dam',g(120,220,kid(u('kdn'),undefined,{})+dam)+C(120,390,'damaged',{f:34,c:GR}))+ar([[222,214],[288,214]],TE,8)
 +P('grow',g(390,220,kid()+seq(6,i=>cell(-46+(i%3)*18,-18+(i>2?1:0)*26,13,{s:i+3})))+C(390,70,'regrow',{f:36,c:CO})+C(390,390,'new cells|fill the gap',{f:29}))
 +P('fix',g(630,220,kid()+lat(-60,20,17,3,3,1,{w:3.4,cells:2}))+C(630,70,'repair',{f:36,c:GO})+C(630,390,'a patch of cells|and scaffold',{f:29}))
 +P('swap',g(868,220,kid('#e8a93a','#8a5a08')+seq(7,i=>cell(-32+(i%3)*20-(i>4?6:0),-58+Math.floor(i/2)*32,10,{s:i+9})))+C(868,70,'replace',{f:36,c:TE})+C(868,390,'a whole new|organ',{f:29}))},
 {dam:['Damaged or diseased tissue',90,216],grow:['Regrow',360,212],fix:['Repair',606,212],swap:['Replace',850,210]});
v('nest','What is inside what','Tissue engineering is one part of the field',560,()=>
 P('fld',ov(500,290,476,256,'#eef6f4',MID,5)+C(500,92,'Regenerative medicine',{f:38,c:TE}))
 +P('stem',dish(180,268,86,{in:seq(6,i=>cell(134+(i%3)*44,254+Math.floor(i/3)*20,15,{s:i+4}))})+C(182,356,'stem cells|as treatment',{f:29,c:CO}))
 +P('eng',ov(500,326,212,190,'#fff6df','#c98d1a',5)+C(500,214,'Tissue engineering',{f:33,c:GO})+cell(392,300,30,{s:4})+C(440,314,'+',{f:44,c:GR})+lat(466,328,22,2,2,2)+ar([[530,304],[566,304]],TE,7)+lat(580,328,22,2,2,2,{cells:1})+C(500,400,'cells + 3D scaffold|= tissue or organ',{f:29}))
 +P('art',g(818,262,g(0,0,p(HEA,u('ste'),'#6d8089',4)+ln('M-20 -56V-84M22 -56V-84','#8b9aa1',16)+ln('M-34 6h18l10 -26l14 46l10 -20h22',RD,5)))+C(818,384,'artificial|organs',{f:29,c:GR})),
 {fld:['The whole field',500,60],stem:['Therapeutic stem cells',176,260],eng:['Cells plus a 3D scaffold',500,300],art:['Artificial organs',818,262]});
v('venn','Three fields meet','Three kinds of science overlap in one field',700,()=>
 P('fld',ov(500,232,350,226,'#eef3f5','#9fb3b8',3)+C(500,428,'Regenerative medicine',{f:30,c:DK}))
 +P('bio',ci(500,140,118,'#f3a48f','#b5493a',4,'fill-opacity=".62"')+cell(500,84,28,{s:6})+C(500,148,'Cell biology',{f:29})+'')
 +P('mat',ci(420,274,118,'#f2c64d','#a86f0c',4,'fill-opacity=".62"')+lat(366,262,20,2,2,1,{w:3})+C(396,302,'Biomaterial|science',{f:26}))
 +P('eng',ci(580,274,118,'#7fa6d8','#2b568f',4,'fill-opacity=".62"')+spin(626,232,seq(8,i=>`<rect x="-6" y="-35" width="12" height="16" rx="3" fill="#33516e" transform="rotate(${i*45})"/>`)+ci(0,0,25,'#4d6f91','#22384e',3)+ci(0,0,9,W),9)+C(610,298,'Engineering|Surgery|Medicine',{f:25,l:1.08}))
 +P('mid',ci(500,228,15,W,TE,5))
 +P('bio',bx(20,462,300,196,'#fdeae4','#e0a190',16)+T(42,502,'Stem cells|Physiology|Pathophysiology|Pathology',{f:29,l:1.34}))
 +P('mat',bx(338,462,320,196,'#fff5d8','#dcb354',16)+T(358,502,'Synthetic|Natural|Surface-modified|Smart materials',{f:29,l:1.34}))
 +P('eng',bx(676,462,304,222,'#e6eff9','#93b2d6',16)+T(696,500,'Computer programs|Automation|Manufacturing|Clinical need|Clinical translation',{f:29,l:1.3})),
 {fld:['Regenerative medicine',310,240],bio:['Cell biology',470,90],mat:['Biomaterial science',350,250],eng:['Engineers, surgeons, physicians',660,240],mid:['Where all three overlap',500,228]});
v('hist','A short history','From one book to organs in patients',600,()=>{const X=[92,262,420,580,742,908],up=i=>i%2===0;
 const it=['1938|The Culture|of Organs','late 1960s|skin for|large burns','1980s|polymers|seeded with cells','by 1981|10 patients|treated','1999|first bladder|implanted','2006–2007|iPS cells|discovered'];
 const ic=[g(0,0,p('M-44 -30Q-22 -42 0 -28Q22 -42 44 -30V32Q22 20 0 34Q-22 20 -44 32Z','#fdf6e2','#8a6a2a',4)+ln('M0 -28V34','#8a6a2a',3)+ci(-22,-2,9,'#e58a76')+ci(22,-2,9,'#e58a76')),
  g(0,0,bx(-46,-12,92,42,u('skn'),'#b57a52',5,3)+bx(-46,-26,92,14,'#f0c765','#a86f0c',4,3)),
  lat(-32,24,22,2,2,2,{cells:2}),
  g(0,0,seq(10,i=>g(-44+(i%5)*22,(i>4?34:-6),bod({face:0,f:'#e58a76',st:'#b5493a',hair:'#b5493a'}),{s:.13}))),
  g(0,0,p(BLA,u('bla'),'#a85f45',5)+p('M-62 -58Q0 -110 62 -58Q0 -40 -62 -58Z','#edba4e','#a86f0c',4),{s:.5}),
  g(0,0,cell(0,0,34,{c:'#4a56b8',w:5,s:3})+ar([[34,-34],[0,-64],[-34,-34]],'#4a56b8',6,{q:1}))];
 const K=['book','burn','poly','ten','blad','ips'];
 return ln('M20 300C120 270 180 330 262 300S420 270 500 300S660 330 742 300S900 280 980 300','#d5e3e1',34)+ln('M20 300C120 270 180 330 262 300S420 270 500 300S660 330 742 300S900 280 980 300',W,3,'stroke-dasharray="16 14"')
 +K.map((k,i)=>P(k,ln(`M${X[i]} 300V${up(i)?250:350}`,MID,4)+ci(X[i],300,12,OR,W,4)+g(X[i],up(i)?196:400,ic[i])+(up(i)?C(X[i],[60,0,60,0,60][i],it[i],{f:28}):C(X[i],484,it[i],{f:28})))).join('')},
 {book:['Carrel and Lindbergh, 1938',92,210],burn:['Burke: temporary skin',262,400],poly:['Biodegradable polymers for cells',420,200],ten:['Dermal replacement reaches patients',580,410],blad:['A permanent engineered organ',742,210],ips:['Adult cells turned back',908,400]});
// ---------- why it matters ----------
v('cost','The money gap','Yearly cost against the market',620,()=>{const y=q=>520-q*1.42,B=(x,w,a,b,f,s)=>bx(x,y(b),w,y(a)-y(b),f,s,2,3);
 return seq(7,i=>ln(`M130 ${y(i*50)}H960`,'#dbe7e6',2)+E(118,y(i*50)+10,i*50,{f:28,c:GR}))+T(20,50,'billion US$ a year',{f:28,c:GR})+ln('M130 90V520H960',DK,4)
 +P('kid',B(210,170,0,215,u('kdn'),'#6d221b')+g(296,y(120),kid('#f2c3b4',W,{v:0}),{s:.55})+T(396,y(150),'kidney failure|$215 billion',{f:30,c:'#8b3127'}))
 +P('hea',B(210,170,215,296,u('bld'),'#8e1d26')+g(296,y(255),p(HEA,'#ffd9d2',W,5),{s:.5})+T(396,y(262),'heart failure|up to $81 billion',{f:30,c:RD}))
 +P('gut',B(210,170,296,298.5,'#e0a13a','#a86f0c')+T(210,y(309),'intestinal failure: a thin line',{f:28,c:GO}))
 +P('mkt',B(730,140,0,9.8,'#edba4e','#a86f0c')+C(800,572,'regenerative medicine|market, 2021: $9.8 billion',{f:28,c:GO}))
 +P('gap',ln(`M800 ${y(297.7)}H700M800 ${y(297.7)}V${y(12)}`,TE,5,'stroke-dasharray="12 10"')+ar([[800,y(200)],[800,y(14)]],TE,7)+C(888,y(196),'gap|$287.9|billion',{f:36,c:TE}))+C(296,558,'cost',{f:30})},
 {kid:['Kidney failure: $215 billion',240,360],hea:['Heart failure: up to $81 billion',240,150],gut:['Intestinal failure',300,96],mkt:['The market is tiny beside it',800,512],gap:['Untapped potential',800,300]});
v('grow','A growing market','Growing 16.2% a year',560,()=>{const y=q=>470-q*9.6;
 return ln('M80 470H960',DK,4)+seq(10,i=>{const q=9.8*Math.pow(37.92/9.8,i/9),s=bx(100+i*86,y(q),62,470-y(q),i===0||i===9?'#e2a62c':'#f3d58d','#a86f0c',5,3);return i===0?P('a',s+T(84,y(q)-46,'$9.8|billion',{f:28,c:GO,l:1.05})+C(131,510,'2021',{f:30})):i===9?P('b',s+E(960,y(q)-18,'$37.92 billion',{f:34,c:GO})+C(905,510,'2030',{f:30})):P('r',s)})
 +P('r',ar([[150,320],[480,330],[800,150]],TE,8,{q:1})+C(430,250,'+16.2% every year',{f:34,c:TE}))+T(80,548,'years between are worked out from the growth rate',{f:26,c:GR,w:400})},
 {a:['2021',131,430],r:['Compound growth',480,320],b:['Estimate for 2030',905,300]});
v('queue','Too few organs','Transplant works, but organs are scarce',520,()=>
 P('few',seq(2,i=>g(150,150+i*170,kid(),{s:.72}))+C(150,52,'donor organs',{f:33,c:'#8b3127'}))
 +P('wait',seq(12,i=>g(420+(i%6)*100,(i>5?456:240),bod({sad:i>1,sh:i<2?'#7dbb91':'#b9c4c8',pa:i<2?'#4d8a62':'#8d9ba1',f:i<2?undefined:'#eee6df',st:i<2?undefined:'#94897f',hair:i<2?undefined:'#8b8782'}),{s:.62}))+C(670,36,'patients waiting',{f:33}))
 +P('got',ar([[240,150],[360,150]],GN2,8)+ar([[240,320],[330,260],[478,250]],GN2,8,{q:1})),
 {few:['Organ shortage',150,150],got:['Transplant: the gold standard',310,150],wait:['The reason the field exists',720,340]});
v('self','Whose cells?','Your own cells need no lifelong drugs',560,()=>{
 const pil=(x,y,r)=>g(x,y,bx(-22,-10,44,20,'#fff',VI,10,3)+p('M0 -10H12Q22 -10 22 0Q22 10 12 10H0Z','#a98bd0',0),{r});
 return ln('M500 40V520','#cfe4e2',4)
 +P('don',C(250,56,'organ from another person',{f:32})+g(170,470,bod({sh:'#b9c4c8',pa:'#8d9ba1',sad:1}),{s:1.22})+g(158,276,kid('#5c86c9','#27467f',{v:0}),{s:.32}))
 +P('drug',seq(12,i=>pil(330+(i%3)*58,190+Math.floor(i/3)*50,(i*37)%50-25))+C(376,430,'immuno-|suppression|for life',{f:30,c:VI}))
 +P('own',C(750,56,'made from the patient’s own cells',{f:32,c:CO})+g(670,470,bod({sh:'#8fb8bd',pa:'#5b7685'}),{s:1.22})+g(658,276,kid('#ee9079','#b5493a',{v:0}),{s:.32}))
 +P('free',pil(860,250,-20)+no(860,250,44)+C(860,340,'may not be|needed',{f:30,c:GN2}))},
 {don:['A donor organ is foreign',160,280],drug:['Drugs for life',388,260],own:['Own cells or own DNA',660,280],free:['Drugs may not be needed',860,250]});
// ---------- cell sources: every cell is pink; the colour of its edge says where it came from ----------
const SRC={E:'#6b4a94',I:'#3f55b5',A:'#1c8a8a',M:'#2f8a4e',S:'#c4661a'};
const GL={ecto:'#4f7fc9',meso:'#c9483c',endo:'#d9a92c'};
const tum=(x,y,s=1)=>g(x,y,p(blob(0,0,56,5,.14,11),'#b98aa5','#5d2c4d',4)+p('M-30 -14q8 -14 16 0t16 0','none','#fff3d6',6)+bx(4,6,13,17,'#fffdf4','#8d7a52',4,2)+bx(20,10,11,14,'#fffdf4','#8d7a52',4,2)+ci(-20,22,10,'#e7c45a','#8d6a1c',2)+ln('M-2 -34q14 -8 20 6','#3a2a22',3),{s});
v('pot','Two powers','What makes a cell a stem cell',560,()=>
 P('self',C(250,52,'1. it copies itself',{f:34,c:CO})+cell(110,270,50,{c:SRC.E,w:6,s:3})+ar([[172,240],[262,170]],TE,7)+ar([[172,300],[262,372]],TE,7)+cell(326,150,46,{c:SRC.E,w:6,s:3})+cell(326,392,46,{c:SRC.E,w:6,s:3})+C(250,500,'self-renewal',{f:32,c:GR}))
 +ln('M480 60V500','#cfe4e2',4)
 +P('diff',C(740,52,'2. it becomes something else',{f:34,c:CO})+cell(560,270,50,{c:SRC.E,w:6,s:3})+C(740,540,'differentiation',{f:32,c:GR}))
 +P('ecto',ar([[616,240],[716,150]],GL.ecto,7)+g(800,134,ci(0,0,20,'#9db9e6',GL.ecto,4)+ci(0,0,8,u('nuc'))+ln('M-18 -8L-44 -26M-18 8L-46 22M-2 -20L-12 -46M20 0H92M92 0l16 -14M92 0l18 10',GL.ecto,6))+T(676,212,'ectoderm: nerve, skin',{f:28,c:'#2f5fa5'}))
 +P('meso',ar([[620,274],[716,290]],GL.meso,7)+g(806,276,p('M-80 -4Q0 -34 84 -4Q0 32 -80 -4Z','#e58a7c',GL.meso,4)+seq(5,i=>ln(`M${-44+i*22} -14v24`,'#a3352b',3)))+T(676,338,'mesoderm: muscle, bone',{f:28,c:'#a3352b'}))
 +P('endo',ar([[616,304],[716,418]],GL.endo,7)+g(806,408,seq(4,i=>bx(-70+i*36,-24,34,48,'#f3dc94','#a57d12',6,3)+ci(-53+i*36,8,7,u('nuc'))))+T(676,474,'endoderm: gut, liver',{f:28,c:'#7a5a08'})),
 {self:['Self-renewal: more of the same',326,150],diff:['Differentiation: new cell types',560,270],ecto:['Ectoderm',800,130],meso:['Mesoderm',800,276],endo:['Endoderm',800,408]});
v('esc','Embryonic','The strongest cells, and the most debated',560,()=>
 P('egg',cell(100,180,58,{f:'#ffe9e0',c:SRC.E,w:7,s:4})+C(100,284,'fertilized|egg',{f:29}))+ar([[172,180],[232,180]],TE,7)
 +P('emb',ci(330,180,82,'#fdeee8','#b5493a',5)+seq(14,i=>cell(330+82*Math.cos(i*.4488),180+82*Math.sin(i*.4488),16,{s:i+2}))+seq(8,i=>cell(300+(i%4)*22-(i>3?4:0),212+(i>3?20:0)+(i%2)*4,14,{s:i+5,c:SRC.E,w:3.5}))+C(330,308,'early embryo',{f:29}))
 +P('ec',ar([[420,214],[486,190]],TE,7)+seq(7,i=>cell(520+(i%3)*46+(i>5?46:0),146+Math.floor(i/3)*42,23,{s:i+3,c:SRC.E,w:4.5}))+C(566,308,'ESCs',{f:32,c:SRC.E}))
 +P('any',ar([[668,170],[746,120]],GL.ecto,6)+ar([[668,186],[752,186]],GL.meso,6)+ar([[668,202],[746,252]],GL.endo,6)+T(764,128,'ectoderm',{f:29,c:'#2f5fa5'})+T(764,196,'mesoderm',{f:29,c:'#a3352b'})+T(764,264,'endoderm',{f:29,c:'#7a5a08'}))
 +P('ter',tum(110,430)+T(188,420,'teratoma:|a tumor of mixed tissues',{f:30,c:RD}))
 +P('eth',g(790,420,ln('M0 -44V44M-52 -30H52',DK,6)+ln('M-52 -30l-22 40h44zM52 -30l-22 40h44z',DK,3)+p('M-76 10h48q-6 20 -24 20t-24 -20zM28 10h48q-6 20 -24 20t-24 -20z','#cfe4e2',DK,3)+bx(-30,42,60,10,DK,0,3))+C(790,516,'ethical debate',{f:30,c:VI})),
 {egg:['Derived from fertilized eggs',100,180],emb:['Early embryo (extra drawing)',330,180],ec:['Embryonic stem cells',566,190],any:['Any of the three germ layers',790,186],ter:['Risk: teratoma in the body',110,430],eth:['Ongoing ethical debate',790,420]});
v('ips','Induced','Adult cells are turned back',560,()=>
 P('ad',spi(130,230,1.5,-14)+C(130,330,'adult body cell',{f:30}))
 +P('tf',['Oct-3/4','Sox2','Klf4','c-Myc'].map((q,i)=>g(250+i*140,72,p('M-60 -26H44L62 0L44 26H-60Q-70 0 -60 -26Z','#e4e8fa',SRC.I,4)+C(-6,10,q,{f:29,c:SRC.I}))).join('')+C(460,142,'four transcription factors',{f:30,c:SRC.I}))
 +P('back',ar([[240,240],[440,330],[640,240]],SRC.I,11,{q:1,fl:1})+g(440,236,ci(0,0,46,W,SRC.I,5)+ln('M0 0V-26',DK,5)+spin(0,0,ln('M0 0H24',DK,5),3,1)+ln('M-34 -46A58 58 0 0 1 34 -46',SRC.I,5)+p('M-46 -34l4 -20l16 12z',SRC.I,SRC.I,2))+C(440,366,'development runs backward',{f:29,c:SRC.I}))
 +P('ip',seq(5,i=>cell(700+(i%3)*52+(i>2?26:0),214+(i>2?48:0),27,{s:i+3,c:SRC.I,w:5}))+C(752,330,'iPSCs',{f:32,c:SRC.I}))
 +P('when',bx(60,410,270,112,W,LT,16,3)+T(84,456,'2006: mice',{f:32})+T(84,500,'2007: humans',{f:32}))
 +P('eth',ok(400,440,24)+T(436,450,'no embryo needed',{f:30,c:GN2}))
 +P('tum',tum(400,506,.42)+T(436,516,'still tends to form tumors',{f:30,c:RD})),
 {ad:['An adult somatic cell, such as a fibroblast',130,230],tf:['The factors put into the cell',460,72],back:['Reprogrammed toward the embryo',440,236],ip:['Induced pluripotent stem cells',752,240],when:['Yamanaka and Takahashi',190,460],eth:['No ethical controversy',400,440],tum:['The drawback: tumors',400,506]},1);
// fetus in its sac, seen from the side
const fet=()=>p('M0 -96Q58 -98 62 -44Q60 -12 34 0Q64 22 66 62Q62 108 8 110Q-46 106 -44 74Q-20 84 6 76Q-14 52 -12 20Q-40 6 -46 -24Q-54 -40 -44 -54Q-34 -96 0 -96Z',u('skn'),'#b57a52',4)+ci(-20,-44,4,DK)+ln('M-38 -22q8 4 14 0','#8a4a34',3)+ln('M8 18Q-24 30 -34 10','#e2ad86',15)+ln('M8 18Q-24 30 -34 10','#b57a52',2,'opacity=".5"')+ln('M30 -52q12 2 8 14','#b57a52',3);
v('afs','Before birth','Stem cells from the water and the placenta',600,()=>
 P('sac',p('M250 60Q470 60 474 300Q470 530 250 540Q50 520 44 300Q50 70 250 60Z',u('wat'),'#d88f84',12)+T(76,470,'amniotic fluid',{f:29,c:BL}))
 +P('pla',p('M452 170Q510 210 512 300Q510 390 452 430Q430 380 430 300Q430 220 452 170Z','#a23b3a','#6b1f22',5)+seq(6,i=>ln(`M456 ${206+i*36}q16 10 34 2`,'#d9736a',5))+C(520,150,'placenta',{f:29,c:'#8b2a2a'}))
 +g(232,270,fet())+ln('M238 300Q330 330 350 290T440 300','#8e6fb0',14)+ln('M238 300Q330 330 350 290T440 300','#d9c7ea',8)
 +P('sac',[[110,220],[130,370],[330,150],[350,420],[180,130],[290,470]].map(([x,y],i)=>cell(x,y,19,{c:SRC.A,w:4,s:i+3})).join(''))
 +P('all3',cell(600,250,34,{c:SRC.A,w:6,s:3})+ar([[642,234],[700,206]],GL.ecto,6)+ar([[644,250],[704,250]],GL.meso,6)+ar([[642,266],[700,294]],GL.endo,6)+T(716,214,'all three',{f:30})+T(716,250,'germ',{f:30})+T(716,286,'layers',{f:30}))
 +P('tel',g(620,400,bx(-34,-54,26,108,'#c9b4e6','#6b4a94',13,3)+bx(12,-54,26,108,'#c9b4e6','#6b4a94',13,3)+[[-21,-54],[-21,54],[25,-54],[25,54]].map(([x,y])=>bx(x-14,y-9,28,18,'#f0b51f','#94620a',8,3)).join(''))+T(690,392,'telomeres stay long,|so it keeps dividing',{f:29,c:GO}))
 +P('saf',ok(620,520,26)+T(664,530,'no tumor after|implantation',{f:30,c:GN2})),
 {sac:['Amniotic fluid holds stem cells',110,220],pla:['The placenta holds them too',480,300],all3:['Highly multipotent',600,250],tel:['Telomere length is preserved',620,400],saf:['Unlike ESCs and iPSCs',620,520]});
v('afm','The fast track','Young mesenchymal cells turn back more easily',460,()=>
 P('am',spi(140,120,1.1,-10,SRC.A)+C(140,196,'from amniotic fluid',{f:28,c:SRC.A}))+P('fb',spi(140,310,1.1,-10,'#8d8a86')+C(140,386,'adult fibroblast',{f:28,c:GR}))
 +P('am',ar([[250,120],[700,120]],SRC.A,16,{fl:1})+C(470,84,'faster',{f:32,c:SRC.A})+seq(6,i=>cell(760+(i%3)*58,92+Math.floor(i/3)*54,25,{c:SRC.I,w:5,s:i+2})))
 +P('fb',ar([[250,310],[700,310]],'#8d9ba1',6)+C(470,280,'slower',{f:32,c:GR})+seq(2,i=>cell(790+i*58,310,25,{c:SRC.I,w:5,s:i+2})))
 +C(820,212,'iPSCs',{f:30,c:SRC.I})+C(820,386,'fewer iPSCs',{f:28,c:GR}),
 {am:['AFMSCs: more, and faster',420,120],fb:['Fully adult cells: fewer, slower',420,310]});
v('msc','Mesenchymal','Why they are found in so many tissues',600,()=>
 P('cap',p('M30 210Q250 150 500 210T970 200V310Q740 270 500 318T30 316Z',u('bld'),'#8e1d26',5)+seq(6,i=>go('M20 262Q250 208 500 264T980 254',ov(0,0,20,12,'#b5202b','#7a1820',2)+ov(0,0,8,4,'#7a1820',0),9,i*1.5))+T(60,370,'smallest blood vessels',{f:30,c:RD}))
 +P('per',[[180,172,-8],[420,184,8],[660,198,6],[860,176,-6]].map(([x,y,r])=>g(x,y,p('M-78 12Q-44 -26 0 -28Q44 -26 78 14Q40 0 0 2Q-40 0 -78 12Z',u('cel'),SRC.M,5)+ov(0,-12,16,9,u('nuc')),{r})).join('')+C(420,120,'pericytes hug the vessel wall',{f:31,c:SRC.M}))
 +P('out',ar([[660,162],[690,96]],SRC.M,7)+spi(770,72,1.15,-6,SRC.M)+C(770,34,'MSC',{f:32,c:SRC.M}))
 +P('tis',[['bone marrow',g(0,0,p('M-34 -12a14 14 0 1 1 14 -14h40a14 14 0 1 1 14 14a14 14 0 1 1 -14 14h-40a14 14 0 1 1 -14 -14z',u('bon'),'#a08a55',3)+bx(-14,-20,28,16,'#c9483c',0,6))],['fat',seq(5,i=>ci(-24+(i%3)*24,-22+(i>2?22:0),13,'#fbe08a','#c79a2c',3))],['muscle',p('M-44 -10Q0 -42 44 -10Q0 22 -44 -10Z',u('mus'),'#7a2a20',3)],['skin',bx(-36,-30,72,16,u('skn'),'#b57a52',4,3)+bx(-36,-14,72,24,'#f6cdb9','#b57a52',2,3)],['periosteum',bx(-36,-22,72,26,u('bon'),'#a08a55',6,3)+ln('M-38 -26H38','#c4661a',6)],['tendon',seq(4,i=>ln(`M-36 ${-26+i*9}q18 6 36 0t36 0`,'#d8d2c2',7)+ln(`M-36 ${-26+i*9}q18 6 36 0t36 0`,'#a59c84',1.5))],['nerve',g(0,-10,ci(0,0,24,'#f6e4a4','#a5851c',3)+seq(5,i=>ci(12*Math.cos(i*1.257),12*Math.sin(i*1.257),5,'#fffbe6','#a5851c',2)))]].map(([n,s],i)=>g(78+i*141,470,s)+C(78+i*141,532,n,{f:27})).join('')),
 {cap:['A capillary, blood flowing through',500,264],per:['Pericytes, next to the vessel',420,170],out:['The likely parent of the MSC',770,72],tis:['Isolated from many tissues',500,470]},2);
v('hay','A limited life','Hayflick’s limit: about 40 doublings',560,()=>{const X=n=>110+n*17,Y=n=>450-n*7.2;let d=`M${X(0)} ${Y(0)}`;for(let n=1;n<=40;n++)d+=`L${X(n)} ${Y(n)}`;
 return ln('M110 90V450H940',DK,4)+T(24,60,'number of cells (each step up = doubled)',{f:28,c:GR})+C(520,540,'population doublings',{f:30,c:GR})+[0,10,20,30,40].map(n=>ln(`M${X(n)} 450v12`,DK,3)+C(X(n),492,n,{f:28})).join('')
 +P('start',spi(X(0)+34,Y(0)-32,.55,0,SRC.M)+T(X(5),Y(0)-10,'one cell',{f:28,c:SRC.M}))
 +P('up',ln(d,SRC.M,9)+seq(3,i=>g(X(8+i*9),Y(8+i*9)-44,seq(2+i*2,j=>spi((j%3)*38-34,-Math.floor(j/3)*26,.42,j*7,SRC.M)))))
 +P('stop',ln(`M${X(40)} ${Y(40)}H930`,'#8d8a86',9)+ln(`M${X(40)} 100V450`,RD,4,'stroke-dasharray="12 9"')+g(880,Y(40)-46,p('M-52 3Q-24 -13 -3 -16Q22 -17 54 -5Q26 10 5 15Q-20 17 -52 3Z',u('dea'),'#8f8b85',3))+C(864,Y(40)+56,'they stop|dividing',{f:30,c:RD}))},
 {start:['Start of the culture',144,418],up:['Every doubling uses up one',420,300],stop:['About 40, then no more',790,162]});
v('lin','What they become','Mesoderm only: muscle, bone, cartilage',470,()=>
 P('m',spi(170,230,1.7,-8,SRC.M)+C(170,330,'MSC',{f:36,c:SRC.M}))
 +P('mus',ar([[300,190],[440,100]],GL.meso,8)+g(600,92,p('M-130 0Q0 -58 130 0Q0 58 -130 0Z',u('mus'),'#7a2a20',4)+seq(9,i=>ln(`M${-76+i*19} -18v36`,'#8c2f24',3)))+T(760,102,'muscle',{f:34}))
 +P('bon',ar([[312,234],[440,234]],GL.meso,8)+g(600,236,p('M-92 -14a24 24 0 1 1 22 -26a24 24 0 0 1 20 22h100a24 24 0 0 1 20 -22a24 24 0 1 1 22 26a24 24 0 1 1 -22 28a24 24 0 0 1 -20 -20h-100a24 24 0 0 1 -20 20a24 24 0 1 1 -22 -28z',u('bon'),'#a08a55',4))+T(760,246,'bone',{f:34}))
 +P('car',ar([[300,280],[440,376]],GL.meso,8)+g(600,380,bx(-116,-48,232,96,'#cfe4ee','#6f9bb3',30,4)+seq(8,i=>ov(-84+(i%4)*56,i>3?20:-18,21,14,W,'#6f9bb3',2)+ci(-84+(i%4)*56-6,i>3?20:-18,6,u('nuc'))+ci(-84+(i%4)*56+7,i>3?20:-18,6,u('nuc'))))+T(760,390,'cartilage',{f:34})),
 {m:['Mesenchymal stem cell',170,230],mus:['Muscle',600,92],bon:['Bone',600,236],car:['Cartilage',600,380]});
v('sec','A living drugstore','They help mostly by what they release',560,()=>
 P('put',syr(150,110,38,1,'#ee9079')+T(200,72,'injected',{f:30,c:GR}))
 +P('rel',spi(330,290,2,-6,SRC.M)+seq(14,i=>{const a=i*.449;return go(`M330 290L${R(330+230*Math.cos(a))} ${R(290+150*Math.sin(a))}`,sig(0,0,11),3,i*.21)})+C(330,500,'secreted factors',{f:33,c:VI}))
 +P('calm',g(620,200,ci(0,0,44,'#f4b0a0',RD,5)+seq(8,i=>ln(`M${R(54*Math.cos(i*.785))} ${R(54*Math.sin(i*.785))}L${R(76*Math.cos(i*.785))} ${R(76*Math.sin(i*.785))}`,RD,6))+ln('M-16 -8l12 6M16 -8l-12 6M-14 20q14 -14 28 0','#7a1820',5))+ar([[708,200],[776,200]],TE,8)+g(858,200,ci(0,0,44,'#f7d3c6','#c98f78',5)+ci(-14,-6,5,DK)+ci(14,-6,5,DK)+ln('M-14 14q14 12 28 0','#7a3a2e',5))+C(740,300,'less inflammation,|tissue can heal',{f:30,c:TE}))
 +P('gone',seq(4,i=>g(600+i*110,430,p('M-52 3Q-24 -13 -3 -16Q22 -17 54 -5Q26 10 5 15Q-20 17 -52 3Z',i===3?'none':u('cel'),i===3?'#9aa7ab':SRC.M,4,i===3?'stroke-dasharray="8 7"':''),{s:.86,o:[1,.62,.32,.8][i]}))+C(764,506,'cleared within a few days',{f:30,c:GR})),
 {put:['Given by injection',150,110],rel:['Secretory factors leave the cell',330,290],calm:['Overall anti-inflammatory',740,200],gone:['The cells themselves disappear',760,430]},1.2);
v('asym','Repair crew','One stays a stem cell, one goes to work',560,()=>
 P('par',cell(170,150,60,{c:SRC.S,w:8,s:3})+C(170,254,'adult|progenitor cell',{f:29,c:SRC.S}))
 +P('stay',ar([[246,120],[380,96]],SRC.S,8)+cell(456,92,46,{c:SRC.S,w:7,s:3})+T(520,102,'stays a stem cell',{f:31,c:SRC.S}))
 +P('work',ar([[246,182],[380,224]],TE,8)+cell(456,238,46,{s:3})+T(520,248,'becomes a working cell',{f:31,c:TE}))
 +P('org',[['heart',p(HEA,u('hea'),'#6b1f22',5)],['brain',p('M-66 10Q-80 -30 -44 -44Q-20 -72 18 -58Q62 -58 68 -14Q78 22 40 30Q30 48 8 38Q-20 52 -36 36Q-62 36 -66 10Z',u('brn'),'#a35a52',5)+ln('M-44 -14q18 -18 34 0t34 -4t30 8M-30 20q20 -14 38 0M8 -44q-8 14 6 26','#a35a52',4)],['liver',g(0,0,liv(),{s:.5})],['pancreas',p('M-76 14Q-74 -34 -40 -26Q0 -2 72 -36Q86 -28 74 -12Q20 26 -30 24Q-44 48 -60 44Q-76 38 -76 14Z','#f0c78a','#a5762c',5)+seq(6,i=>ci(-50+i*21,8-i*6,6,'#e0ab60'))],['bladder',p(BLA,u('bla'),'#a85f45',5)]].map(([n,s],i)=>g(110+i*195,410,s,{s:.86})+C(110+i*195,530,n,{f:30})).join('')),
 {par:['An adult progenitor stem cell',170,150],stay:['Self-renewal keeps the supply',456,92],work:['Its sister replaces lost cells',456,238],org:['Each organ has its own crew',500,410]});
// ---------- Table 50.1 ----------
const TB=[['ethics','Ethical concerns',['Yes','No','No','No','No'],'bgggg'],['tumor','Forms tumors',['Yes','Yes','No','No','No'],'bbggg'],['mass','Mass production',['Difficult','Difficult','Easy','Easy','Moderate'],'bbggm'],['imm','Immunogenicity',['High','High','Extremely low','Extremely low','Low'],'bbggg'],['dif','Differentiation',['Very high','Very high','High','Low','Very low'],'ggmbb'],['exp','Expansion',['Very high','Very high','High','Low','Low'],'ggmbb'],['aut','Autologous use',['No','No','Yes','Yes','Yes'],'bbggg']];
const TI={ethics:ln('M0 -20V18M-24 -14H24M-24 -14l-9 17h18zM24 -14l-9 17h18z',DK,3),tumor:tum(0,0,.4),mass:seq(3,i=>dish(0,16-i*13,24)),imm:g(0,0,ln('M0 22V2L-16 -18M0 2L16 -18',VI,8)+ln('M-24 -10L-12 -22M24 -10L12 -22',VI,5)),dif:cell(-16,0,11,{s:3})+ln('M-3 0L12 -14M-3 0H14M-3 0L12 14',TE,4)+ci(20,-17,6,GL.ecto)+ci(22,0,6,GL.meso)+ci(20,17,6,GL.endo),exp:seq(7,i=>cell(-18+(i%3)*18-(i>5?-18:0),14-Math.floor(i/3)*15,8,{s:i+2})),aut:g(0,24,bod({sh:'#8fb8bd',pa:'#5b7685'}),{s:.17})};
v('tab','Side by side','Five cell sources compared',700,()=>{const X=i=>416+i*128,Y=j=>96+j*85,K={g:['#dcefe0','#2f8a4e'],m:['#fdf0cc','#c08a12'],b:['#fadbd6','#c0392b']};
 return ['ESC','iPSC','AFSC','MSC','ASC'].map((n,i)=>cell(X(i)-46,46,17,{c:Object.values(SRC)[i],w:5,s:3})+T(X(i)-24,56,n,{f:31,c:Object.values(SRC)[i]})).join('')
 +TB.map(([k,n,c,q],j)=>P(k,bx(6,Y(j)-6,988,78,W,LT,12,2)+g(44,Y(j)+33,TI[k])+T(84,Y(j)+43,n,{f:29})+c.map((t,i)=>bx(X(i)-62,Y(j),124,66,K[q[i]][0],K[q[i]][1],10,3)+(t.includes(' low')&&t.length>9?C(X(i),Y(j)+28,'Extremely|low',{f:25,l:1.08}):C(X(i),Y(j)+43,t,{f:t.length>8?25:t.length>7?25:27}))).join(''))).join('')},
 {ethics:['Ethical concerns',44,130],tumor:['Tumorigenesis',44,215],mass:['Mass production',44,300],imm:['Immunogenicity',44,385],dif:['Differentiation potential',44,470],exp:['Expansion potential',44,555],aut:['Can they be the patient’s own?',44,640]});
v('pick','Pick one','Power against safety: choose before you look',560,()=>{
 const m=(x,y,k,n,i)=>cell(x,y,34,{c:SRC[k],w:7,s:i+3})+C(x,y+74,n,{f:30,c:SRC[k]});
 return ln('M110 470H950M110 470V60',DK,5)+C(560,530,'safer: no tumors, low immunogenicity',{f:30,c:GN2})+`<g transform="translate(60 270) rotate(-90)">${C(0,0,'more powerful',{f:30,c:CO})}</g>`
 +P('pow',m(230,120,'E','ESC',0)+m(350,120,'I','iPSC',1))+P('mid',m(820,206,'A','AFSC',2))+P('saf',m(720,340,'M','MSC',3)+m(880,360,'S','ASC',4))
 +H('q1',bx(196,270,330,110,W,SRC.E,14,4)+C(361,316,'strong, but they|can form tumors',{f:30,c:SRC.E}))+H('q2',bx(480,60,250,118,W,SRC.A,14,4)+C(605,108,'the middle way:|strong and safe',{f:30,c:SRC.A}))+H('q3',bx(330,398,320,56,W,SRC.M,14,4)+C(490,436,'safe, but limited',{f:30,c:SRC.M}))},
 {pow:['Top left: ESC and iPSC',230,120],mid:['Top right: amniotic fluid',820,206],saf:['Bottom right: MSC and ASC',720,340],q1:['Answer: power with tumor risk',361,320],q2:['Answer: high power, no tumors',605,110],q3:['Answer: safe, low expansion',490,430]});
// ---------- biomaterials: always gold ----------
const xy=(x0,kx,y0,ky)=>[a=>x0+kx*Math.log10(a),a=>y0-ky*Math.log10(a)];
v('ideal','The ideal scaffold','It holds the shape until the cells can',640,()=>{
 const c=(d,col,w=9,x='')=>ln(d,col,w,x);
 return P('early',lat(70,232,42,3,3,2,{cells:4})+C(150,282,'scaffold carries',{f:29,c:GO}))
 +P('mid',lat(400,232,42,3,3,2,{cells:2,o:.55})+seq(9,i=>ln(`M${392+(i%3)*8} ${106+i*16}q46 ${i%2?-16:16} 92 0t92 0`,'#d98aa0',4))+C(480,282,'cells add their own',{f:29,c:'#a3456a'}))
 +P('late',bx(730,92,180,142,'#f3b9ae','#b5493a',26,4)+seq(7,i=>ln(`M738 ${112+i*17}q42 ${i%2?-14:14} 82 0t82 0`,'#d98aa0',5))+seq(12,i=>cell(760+(i%4)*40,120+Math.floor(i/4)*44,15,{s:i+3}))+C(820,282,'tissue stands alone',{f:29,c:CO}))
 +ar([[262,170],[372,170]],TE,7)+ar([[592,170],[702,170]],TE,7)
 +ln('M70 340V580H950',DK,4)+E(950,622,'time (sketch)',{f:28,c:GR})+T(84,336,'strength',{f:28,c:GR})
 +P('fall',c('M74 372C300 376 420 420 520 480S760 574 940 576','#d8991c'))+T(150,416,'scaffold',{f:30,c:GO})
 +P('rise',c('M74 576C300 570 420 540 520 480S760 376 940 372','#c4597c'))+E(944,352,'new matrix (ECM)',{f:30,c:'#a3456a'})
 +P('cross',ci(520,480,17,W,TE,6)+C(520,552,'the hand-over',{f:30,c:TE}))},
 {early:['Day one: the scaffold gives the shape',150,160],mid:['Cells lay down extracellular matrix',480,160],late:['The tissue holds itself',820,160],fall:['Scaffold strength falls',220,384],rise:['Matrix strength rises',800,390],cross:['Must meet at the right moment',520,480]});
v('deg','Too fast, too slow','How fast should it disappear?',560,()=>
 P('fast',C(170,56,'too fast',{f:34,c:RD})+g(170,300,lat(-70,40,34,3,1,2,{o:.9})+seq(6,i=>ln(`M${-80+i*32} ${-10-(i%3)*14}l${20+i*3} ${34-i*4}`,'#a86f0c',7)+ln(`M${-80+i*32} ${-10-(i%3)*14}l${20+i*3} ${34-i*4}`,'#e2a62c',4))+seq(5,i=>cell(-66+i*36,62-(i%2)*24,16,{dead:1})))+C(170,440,'the shape is lost|before cells take over',{f:29,c:RD}))
 +P('good',C(500,56,'just right',{f:34,c:GN2})+bx(410,190,180,150,'#f3b9ae','#b5493a',26,4)+seq(8,i=>ln(`M418 ${208+i*17}q42 ${i%2?-14:14} 82 0t82 0`,'#d98aa0',5))+seq(12,i=>cell(440+(i%4)*40,220+Math.floor(i/4)*44,15,{s:i+3}))+ok(590,190,26)+C(500,440,'gone when the tissue|is ready',{f:29,c:GN2}))
 +P('slow',C(830,56,'too slow',{f:34,c:RD})+lat(778,306,34,2,2,2,{c:'#c9b27c',b:'#6f5a22'})+seq(16,i=>{const a=i*.3927,x=838+112*Math.cos(a),y=262+100*Math.sin(a);return p(blob(x,y,21,i+3,.18),'#d9b3d4','#7b3f74',3)+ci(x-5,y-3,4,'#5b2d57')+ci(x+5,y+1,4,'#5b2d57')+ci(x,y+7,4,'#5b2d57')})+C(830,440,'the body walls it off:|foreign body reaction',{f:29,c:'#7b3f74'}))
 +P('bone',bx(190,508,620,46,'#fff8e4','#dcb354',14,3)+C(500,540,'exception on trial: permanent material for bone',{f:26,c:GO,w:600})),
 {fast:['Lost too early',170,300],good:['Matched to tissue growth',500,260],slow:['Chronic inflammation blocks regrowth',838,262],bone:['Permanent materials, tested for bone',300,530]});
v('prop','What to weigh','Five questions before choosing a material',620,()=>
 lat(424,350,50,3,3,2)
 +P('str',g(180,130,bx(-46,-60,92,62,u('ste'),'#6d8089',8,4)+C(0,-20,'kg',{f:32})+ar([[0,10],[0,52]],DK,8)+lat(-46,104,30,3,1,1))+C(180,276,'strong enough?',{f:30}))
 +P('top',g(820,120,ci(0,0,76,'#fff6df','#c98d1a',5)+p('M-66 26Q-54 -4 -42 26T-18 26T6 26T30 26T54 26L62 40Q0 90 -62 40Z','#e2a62c','#a86f0c',4)+cell(-4,-14,24,{s:4}))+C(820,236,'surface texture',{f:30}))
 +P('att',g(170,440,ci(0,0,76,'#fff6df','#c98d1a',5)+bx(-62,22,124,20,'#e2a62c','#a86f0c',4,4)+p('M-54 20Q-40 -30 0 -30Q40 -30 54 20L30 14L16 20L0 14L-16 20L-30 14Z',u('cel'),'#b5493a',4)+ov(2,-8,14,10,u('nuc')))+C(170,560,'can cells hold on|and grow?',{f:30}))
 +P('mech',g(500,470,seq(5,i=>bx(-96+i*40+(i>2?22:0),-12,32,24,'#e2a62c','#a86f0c',6,3))+ln('M14 -40L40 36',VI,6,'stroke-dasharray="9 8"')+ci(26,-52,11,'#7fb9dc',BL,3)+ci(44,-44,8,W,BL,3))+C(500,560,'how does it|break down?',{f:30}))
 +P('kin',g(830,440,ci(0,0,64,W,DK,6)+ln('M0 0V-40',DK,7)+spin(0,0,ln('M0 0H34',OR,6),5)+seq(12,i=>ln(`M${R(52*Math.cos(i*.5236))} ${R(52*Math.sin(i*.5236))}L${R(58*Math.cos(i*.5236))} ${R(58*Math.sin(i*.5236))}`,DK,4)))+C(830,560,'how fast does it|break down?',{f:30})),
 {str:['Mechanical strength',180,120],top:['Surface topography',820,120],att:['Cell attachment and growth',170,430],mech:['Degradation mechanism',480,470],kin:['Degradation kinetics',830,440]},.6);
// ---------- Figure 50.3 C: the same weight on eight materials ----------
v('press','Soft to stiff','The same weight on eight materials',660,()=>{const D=[['mucus',14,66,'#d9d68a','#8c8a3a'],['brain',90,54,'#f3c3bb','#a35a52'],['lung',600,43,'#f0a99f','#9c463c'],['liver',3500,32,'#b5604a','#4d1a12'],['muscle',26000,20,'#d4665a','#7a2a20'],['agarose',140000,9,'#bfe0e6','#4c8f9c'],['bone',0,1,'#f1e6c8','#a08a55'],['glass',0,0,'#cfe8f5','#5b93b5']];
 const X=(e,i)=>i<6?64+158*(Math.log10(e)-1):i===6?836:942,K=['soft','soft','soft','soft','mid','mid','hard','hard'];
 const I=[p(blob(0,0,36,4,.25,8),'#d9d68a','#8c8a3a',4)+ci(-8,-6,7,'#8c8a3a')+ci(12,8,5,'#8c8a3a'),p('M-44 8Q-54 -20 -30 -30Q-14 -48 12 -38Q42 -38 46 -10Q52 14 28 20Q20 32 6 26Q-14 34 -24 24Q-42 24 -44 8Z',u('brn'),'#a35a52',4)+ln('M-28 -8q12 -12 22 0t24 -4t18 6M-18 14q14 -10 26 0',"#a35a52",3)+ln('M10 26q2 12 8 20','#c98a5a',8),g(0,8,lungs(),{s:.38}),g(0,0,liv(),{s:.32}),p('M-40 34Q-46 6 -22 0L-10 -38Q-6 -50 8 -46L20 -34L6 -28L10 -6Q40 -14 42 18Q42 34 20 36Z',u('skn'),'#b57a52',4)+ln('M8 -2Q24 -8 32 6','#b57a52',3),p('M-40 6L-24 -20H40L24 6Z','#cfeaf0','#4c8f9c',4)+p('M-40 6H24V24H-40ZM24 6L40 -20V-2L24 24Z','#a9d3dc','#4c8f9c',4),g(0,0,p('M-92 -14a24 24 0 1 1 22 -26a24 24 0 0 1 20 22h100a24 24 0 0 1 20 -22a24 24 0 1 1 22 26a24 24 0 1 1 -22 28a24 24 0 0 1 -20 -20h-100a24 24 0 0 1 -20 20a24 24 0 1 1 -22 -28z',u('bon'),'#a08a55',8),{s:.42,r:30}),ov(0,8,42,17,'#e2f2fa','#5b93b5',4)+p('M-42 -8V8M42 -8V8','none','#5b93b5',4)+ov(0,-8,42,17,'#f4fbfe','#5b93b5',4)];
 return D.map(([n,e,d,f,s],i)=>{const x=X(e,i);return P(K[i],p(`M${x-54} 130H${x-30}Q${x-24} ${130+d*1.15} ${x} ${130+d*1.15}Q${x+24} ${130+d*1.15} ${x+30} 130H${x+54}V250H${x-54}Z`,f,s,4)+ci(x,102+d,26,u('ste'),'#6d8089',4)+g(x,470,I[i])+C(x,556,n,{f:28}))}).join('')
 +P('ax',ln('M44 330H776M806 330H980',DK,5)+ln('M776 316l-10 28M806 316l-10 28',DK,4)+[10,100,1000,10000,100000].map((n,i)=>ln(`M${64+158*i} 320v20`,DK,4)+C(64+158*i,376,n.toLocaleString('en-US'),{f:28})).join('')+ln('M836 320v20',DK,4)+C(870,376,'1 GPa and up',{f:27})+T(20,298,'elastic modulus (Pa)',{f:28,c:GR}))
 +P('dent',ln(`M64 214Q300 190 480 168T776 142`,OR,6,'stroke-dasharray="14 10"')+C(500,626,'softer material: the ball sinks deeper',{f:29,c:OR}))},
 {soft:['Mucus, brain, lung, liver: very soft',222,200],mid:['Muscle, then an agarose gel',604,170],hard:['Bone and glass hardly move',836,150],ax:['Each step is ten times stiffer',380,330],dent:['The dent shows the softness',420,176]});
// ---------- Figure 50.3 A and B: families of materials, redrawn as areas from the printed chart ----------
const fel=(k,n,xa,xb,ya,yb,[X,Y],f,s,lx,ly,o={})=>{const x0=X(xa),x1=X(xb),y0=Y(ya),y1=Y(yb),cx=(x0+x1)/2,cy=(y0+y1)/2,dx=(x1-x0)/2,dy=(y1-y0)/2,th=o.r==null?Math.atan2(dy,dx):o.r,L=Math.hypot(dx,dy),t=o.t||.42;return P(k,(o.r===0?ov(cx,cy,dx,Math.abs(dy),f,s,4,'fill-opacity=".72"'):`<ellipse cx="0" cy="0" rx="${R(L)}" ry="${R(L*t)}" fill="${f}" fill-opacity=".72" stroke="${s}" stroke-width="4" transform="translate(${R(cx)} ${R(cy)}) rotate(${R(th*57.3)})"/>`)+T(lx,ly,n,{f:28,c:s,h:1,l:1.02,a:o.a}))};
const axis=(X,Y,xs,ys,xl,yl,h)=>xs.map(n=>ln(`M${R(X(n))} ${Y(ys[0])}V${Y(ys[ys.length-1])}`,'#dbe7e6',2)+C(X(n),Y(ys[0])+38,n.toLocaleString('en-US'),{f:28,c:GR})).join('')+ys.map(n=>ln(`M${X(xs[0])} ${R(Y(n))}H${X(xs[xs.length-1])}`,'#dbe7e6',2)+E(X(xs[0])-12,Y(n)+10,n.toLocaleString('en-US'),{f:28,c:GR})).join('')+ln(`M${X(xs[0])} ${Y(ys[ys.length-1])}V${Y(ys[0])}H${X(xs[xs.length-1])}`,DK,4)+C((X(xs[0])+X(xs[xs.length-1]))/2,Y(ys[0])+78,xl,{f:29})+T(X(xs[0])+16,Y(ys[ys.length-1])-7,yl,{f:29});
v('ashA','Stiff, strong','Stiffness against strength',740,()=>{const Z=xy(300,208,392,118),[X,Y]=Z;
 return axis(X,Y,[.1,1,10,100,1000],[.01,.1,1,10,100,1000],'strength (MPa): stronger to the right','stiffness, Young’s modulus (GPa)')
 +fel('met','metals',12,1100,14,380,Z,'#f0a29a','#a3231f',X(8.6),Y(62),{t:.36})
 +fel('cer','technical|ceramics',32,800,62,640,Z,'#fdf0b0','#8a6d10',X(4),Y(260),{t:.34})
 +fel('com','composites',115,1150,16,170,Z,'#f7cdd2','#8d2440',X(270),Y(8.5),{t:.42})
 +fel('sto','stone, concrete',.95,19,6.6,40,Z,'#fdf6d0','#8a6d10',X(.13),Y(46),{r:0})
 +fel('foa','foams',.13,11,.012,1,Z,'#dbe48f','#5d7312',X(.3),Y(.52),{t:.34})
 +fel('woo','wood',28,68,6.5,20,Z,'#a9bf5e','#41560c',X(22),Y(8.5),{r:0,a:'end'})
 +fel('pol','polymers',11,95,.21,5.4,Z,'#9fd0f2','#1f5fa8',X(110),Y(1.1),{t:.44})
 +fel('ela','elastomers',2.3,80,.011,.055,Z,'#9fc3e6','#23528c',X(100),Y(.021),{r:0})},
 {met:['Metals: stiff and strong',560,170],cer:['Technical ceramics: the stiffest',620,130],com:['Composites',760,190],sto:['Stone and concrete',420,230],foa:['Foams: soft and weak',330,470],woo:['Wood: a natural material',660,270],pol:['Polymers: in the middle',620,390],ela:['Elastomers: rubbery',560,590]});
v('ashB','Tough, stiff','Toughness against stiffness',740,()=>{const Z=xy(536,141,392,118),[X,Y]=Z;
 return axis(X,Y,[.001,.01,.1,1,10,100,1000],[.01,.1,1,10,100],'stiffness, Young’s modulus (GPa)','fracture toughness (MPa·√m)')
 +ln(`M${X(3.6)} ${Y(.01)}L${X(1000)} ${Y(3)}`,'#9aa7ab',8)+E(988,Y(.03),'lower limit',{f:27,c:GR})
 +fel('met','metals',15,370,5.5,150,Z,'#f0a29a','#a3231f',X(9),Y(92),{t:.5,a:'end'})
 +fel('met','composites',12,160,5,28,Z,'#f7cdd2','#8d2440',X(9.5),Y(27),{r:0,a:'end'})
 +fel('nat','natural|materials',.5,17,.5,11,Z,'#a9bf5e','#41560c',X(1.1),Y(17),{t:.4,a:'end'})
 +fel('pol','polymers',.07,5,.25,7,Z,'#9fd0f2','#1f5fa8',X(.11),Y(4),{t:.4,a:'end'})
 +fel('cer','technical|ceramics',46,820,.5,6.5,Z,'#fdf0b0','#8a6d10',X(110),Y(.17),{t:.42})
 +fel('cer','stone,|concrete',6.5,36,.26,2.4,Z,'#fdf6d0','#8a6d10',X(5.5),Y(.15),{r:0})
 +fel('ela','elastomers',.0012,.07,.024,.75,Z,'#9fc3e6','#23528c',X(.0012),Y(.9),{t:.42})
 +fel('foa','foams',.0014,.5,.0115,.11,Z,'#dbe48f','#5d7312',X(.2),Y(.017),{r:0})},
 {met:['Metals: the toughest',890,190],nat:['Natural materials: wood, leather',700,340],pol:['Polymers',600,340],cer:['Ceramics: stiff but they crack',940,350],ela:['Elastomers',350,480],foa:['Foams',440,600]});
// ---------- Figure 50.4 ----------
const FI={poly:seq(3,i=>seq(5,j=>ci(-40+j*20,-20+i*20+(j%2)*7,8,'#edba4e','#a86f0c',2.5))),hyd:p(blob(0,0,40,9,.12),'#cdeaf2','#4c8f9c',4)+ln('M-26 -14L20 -22M-22 14L26 6M-14 -26L-4 28M14 -28L18 24','#4c8f9c',4),cer:p('M-40 14L-24 -26H22L42 6L20 32H-26Z','#f4efe2','#8a7c58',4)+seq(5,i=>ci(-20+i*11,(i%2)*14-6,4,'#c9bd9a')),met:g(0,0,p('M-12 -36h24l4 10l-10 6v42l-6 14l-6 -14v-42l-10 -6z',u('steh'),'#6d8089',4)+ln('M-7 -8h14M-7 4h14M-7 16h14','#6d8089',4)),ecm:seq(4,i=>ln(`M-42 ${-24+i*16}q21 ${i%2?-14:14} 42 0t42 0`,'#a3456a',10)+ln(`M-42 ${-24+i*16}q21 ${i%2?-14:14} 42 0t42 0`,'#e8a3b8',6)),non:p('M0 -34Q26 -20 22 10Q18 34 0 34Q-18 34 -22 10Q-26 -20 0 -34Z','#fbf4de','#8a7c4a',4)+ln('M-20 -8q20 10 40 0M-22 6q22 12 44 0M-18 20q18 10 36 0','#c9b36c',4)};
v('fam','Two families','Synthetic or natural',600,()=>{const B=[['poly','polymers',90],['hyd','hydrogels',250],['cer','ceramics',410],['met','metals',560],['ecm','ECM parts',735],['non','non-ECM|parts',910]],SY=325,NA=822;
 return P('top',bx(420,24,260,64,'#fff1c9','#c98d1a',16,5)+C(550,68,'Biomaterials',{f:36,c:GO}))
 +P('syn',ln(`M500 90V120H${SY}V152`,'#c98d1a',5)+bx(SY-110,154,220,60,'#eef3f5','#6d8089',14,4)+C(SY,195,'Synthetic',{f:33,c:'#40535b'}))
 +P('nat',ln(`M600 90V120H${NA}V152`,'#c98d1a',5)+bx(NA-100,154,200,60,'#fbe7ec','#a3456a',14,4)+C(NA,195,'Natural',{f:33,c:'#8a3355'}))
 +B.map(([k,n,x],i)=>P(k,ln(`M${i<4?SY:NA} 216V250H${x}V286`,i<4?'#6d8089':'#a3456a',4)+ci(x,346,58,W,i<4?'#6d8089':'#a3456a',4)+g(x,346,FI[k])+C(x,446,n,{f:29}))).join('')
 +P('blend',ar([[325,488],[560,560],[822,492]],TE,6,{q:1})+ar([[822,492],[560,560],[325,488]],TE,6,{q:1})+C(560,582,'or a blend of both',{f:30,c:TE}))},
 {top:['Biomaterials',550,56],syn:['Made in a factory',325,184],nat:['Taken from living things',822,184],poly:['Polymers',90,346],hyd:['Hydrogels',250,346],cer:['Ceramics: a border case',410,346],met:['Metals',560,346],ecm:['Extracellular matrix parts',735,346],non:['Other natural materials',910,346],blend:['Blended when compatible',560,524]});
v('synt','Synthetic','Synthetic materials by name',640,()=>{const L=(x,a)=>a.map((q,i)=>bx(x,160+i*62,Math.max(...a.map(z=>z.length*(/[a-z]{3}/.test(z)?15.5:20)))+34,52,W,'#c5cfd3',12,3)+T(x+17,195+i*62,q,{f:29})).join('');
 const H1=(x,k,n)=>ci(x+44,72,48,W,'#6d8089',4)+g(x+44,72,FI[k],{s:.82})+T(x+102,82,n,{f:30,c:'#40535b'});
 return P('poly',H1(14,'poly','polymers').replace(/x="116"/,'x="112"')+L(14,['PGA','PLA','PLGA','PDS','PGS','PCL']))
 +P('hyd',H1(262,'hyd','hydrogels')+L(262,['PEG','PVA','PEO','PHEMA','PAA','PAAm']))
 +P('cer',H1(512,'cer','ceramics')+L(512,['Bioactive glass','Hydroxyapatite','TCP','Ca silicates']))
 +P('met',H1(790,'met','metals')+bx(800,160,186,52,W,'#c5cfd3',12,3)+T(816,195,'Ti alloys',{f:29})+C(893,254,'nanoparticles',{f:27,c:GR})+[['Au','#f1cf5a'],['Ag','#e6ebee'],['Zr','#cfd8dc'],['Fe','#d99a7a'],['Al','#dfe6e9'],['Ni','#c9d3b8'],['Cu','#e8a06a']].map(([q,c],i)=>ci(832+(i%3)*61,302+Math.floor(i/3)*64,28,c,'#6d8089',3)+C(832+(i%3)*61,312+Math.floor(i/3)*64,q,{f:27})).join(''))},
 {poly:['Polymers',60,72],hyd:['Hydrogels hold water',306,72],cer:['Ceramics: bone-like minerals',556,72],met:['Titanium, or tiny metal particles',834,72]});
v('natu','Natural','Natural materials by name',640,()=>{const L=(x,a,s)=>a.map((q,i)=>bx(x+(i%2)*212,190+Math.floor(i/2)*80,200,64,W,s,14,3)+C(x+100+(i%2)*212,231+Math.floor(i/2)*80,q,{f:29})).join('');
 return P('ecm',ci(240,92,62,W,'#a3456a',5)+g(240,92,FI.ecm,{s:1.1})+C(240,34-10,'',{})+L(34,['Collagen','Gelatin','Fibronectin','Laminins','Elastin','GAGs'],'#e0a3b8')+T(320,82,'from the',{f:30,c:'#8a3355'})+T(320,116,'matrix',{f:30,c:'#8a3355'}))
 +P('dec',bx(34,436,412,150,'#fdf6ea','#b9a77c',16,4)+g(110,510,kid(u('pal'),'#b9a77c',{v:0}),{s:.62})+T(170,500,'whole organs|washed empty',{f:30,c:'#6f5a22'}))
 +ln('M494 60V590','#cfe4e2',4)
 +P('non',ci(740,92,62,W,'#8a7c4a',5)+g(740,92,FI.non,{s:1.1})+L(534,['Cellulose','Chitin','Chitosan','Alginate','Dextran','Silk fibroin'],'#cfc08a')+T(820,82,'from other',{f:30,c:'#6f5a22'})+T(820,116,'life forms',{f:30,c:'#6f5a22'})+C(740,480,'plants, seaweed, shells, silk',{f:28,c:GR}))},
 {ecm:['Proteins and sugars of our own matrix',240,92],dec:['Decellularized ECM',110,510],non:['Not from the matrix',740,92]});
v('sut','You know them','Two scaffold polymers you already use',520,()=>{const pk=(x,n,m,c)=>g(x,0,bx(0,70,300,190,W,c,14,5)+bx(0,70,300,58,c,0,14)+C(150,110,n,{f:34,c:W})+p('M64 200a50 38 0 1 1 100 0a42 30 0 1 1 -84 0a34 24 0 1 1 66 0','none',c,5)+p('M196 214Q226 142 262 208','none','#6d8089',7)+C(150,302,m,{f:29}));
 return P('vic',pk(40,'Vicryl','polyglactin (PLGA)','#7a4fa3'))+P('pds',pk(390,'PDS','polydioxanone','#2f6db0'))
 +P('scf',ar([[190,322],[300,410],[424,420]],TE,7,{q:1})+ar([[540,322],[530,350],[520,368]],TE,7,{q:1})+lat(446,470,30,3,2,2,{cells:3})+T(592,440,'same polymer, new job',{f:31,c:GO}))
 +P('safe',g(850,170,ci(0,0,86,u('skn'),'#b57a52',5)+ln('M-66 0H66','#8c2f24',5)+seq(5,i=>ln(`M${-48+i*24} -20l0 40`,'#7a4fa3',6)))+C(850,302,'both dissolve',{f:29,c:GN2}))},
 {vic:['Vicryl is polyglactin',190,170],pds:['PDS is polydioxanone',540,170],scf:['The same polymers build scaffolds',500,420],safe:['Biodegradable',850,170]});
v('forms','Four forms','One material can come in many forms',520,()=>
 P('sheet',g(120,170,p('M-90 30Q-40 -50 20 -20Q60 0 90 -40L100 20Q60 60 20 40Q-40 10 -80 90Z','#f6dfa6','#a86f0c',4))+C(120,300,'sheet',{f:32}))
 +P('solid',lat(290,226,38,3,3,2)+C(376,300,'solid',{f:32}))
 +P('powd',g(620,190,p('M-90 40Q-40 -50 0 -52Q46 -48 92 40Z','#f3d58d','#a86f0c',4)+seq(26,i=>ci(-66+(i*37)%134,34-((i*23)%60)*(1-Math.abs(((i*37)%134)-67)/80),4,'#c98d1a')))+C(620,300,'powder',{f:32}))
 +P('gel',g(860,170,p(blob(0,10,76,12,.1),'#cdeaf2','#4c8f9c',5)+ln('M-40 -24q14 -18 36 -18','#fff',8))+C(860,300,'gel',{f:32}))
 +P('ink',ar([[860,322],[860,352]],TE,7)+syr(800,400,0,1,'#e8a0b0')+seq(4,i=>cell(766+i*18,400,8,{s:i+3}))+T(560,466,'gels can become bioink',{f:31,c:'#8a3355'}))
 +P('src',[[60,'small bowel lining'],[60,'skin'],[60,'solid organs']].map(([x,q],i)=>ci(50,384+i*44,9,GO)+T(72,394+i*44,q,{f:29})).join('')+T(40,352,'washed matrix from:',{f:29,c:GO})),
 {sheet:['Sheets',120,180],solid:['Solid structures',370,180],powd:['Powders',620,200],gel:['Gels',860,180],ink:['Bioink for printing',800,400],src:['Decellularized tissues',50,428]});
v('smart','Loaded materials','A material that also carries a message',620,()=>
 P('fib',ln('M20 250Q260 190 500 250T980 250','#a86f0c',56)+ln('M20 250Q260 190 500 250T980 250','#edba4e',48)+ln('M20 238Q260 178 500 238T980 238','#fbe3a0',8)+T(196,316,'scaffold fiber',{f:30,c:GO}))
 +P('att',seq(12,i=>{const x=60+i*80,y=228-30*Math.sin((x-20)/480*Math.PI);return ln(`M${x} ${y}v-20`,VI,4)+sig(x,y-32,12)})+C(500,92,'signals attached to the surface, or released slowly',{f:30,c:VI}))
 +P('calm',ar([[160,360],[160,420]],VI,6)+seq(3,i=>go('M160 280V430',sig(0,0,9),2.4,i*.8))+g(160,486,ci(0,0,42,'#f7d3c6','#c98f78',5)+ci(-14,-6,5,DK)+ci(14,-6,5,DK)+ln('M-14 14q14 12 28 0','#7a3a2e',5))+C(160,576,'calm inflammation',{f:29}))
 +P('feed',ar([[500,360],[500,420]],VI,6)+seq(3,i=>go('M500 280V430',sig(0,0,9),2.4,i*.8+.3))+seq(3,i=>cell(448+i*52,482,25,{s:i+3}))+C(500,576,'feed the seeded cells',{f:29}))
 +P('call',ar([[840,360],[840,420]],VI,6)+seq(3,i=>go('M840 280V430',sig(0,0,9),2.4,i*.8+.5))+seq(3,i=>go(`M${980} ${450+i*30}H${800+i*20}`,spi(0,0,.55,0),3.4,i))+C(832,576,'call cells from the body',{f:29})),
 {fib:['The scaffold itself',300,214],att:['Drugs, proteins or chemicals',500,150],calm:['Modulate the inflammatory response',160,486],feed:['Growth factors for seeded cells',500,482],call:['Attract cells in the body',860,482]},1.2);
// ---------- making a construct ----------
const chip=()=>bx(-92,-46,184,92,'#e6f2f6','#6d8089',12,4)+ln('M-92 0H-40M40 0H92',RD,9)+bx(-40,-26,80,52,'#fff',MID,8,4)+seq(6,i=>cell(-24+(i%3)*24,-11+Math.floor(i/3)*24,11,{s:i+2}))+ln('M0 -46V-26M0 26V46',BL,7);
v('intent','Four reasons','Why build tissue at all?',560,()=>ln('M500 30V530M30 280H970','#cfe4e2',4)
 +P('chip',g(130,130,chip())+seq(4,i=>go(`M36 130H226`,ci(0,0,6,'#ffd0c8',RD,2),3,i*.75))+C(250,250,'organ-on-a-chip, body-on-a-chip',{f:29,c:TE})+T(252,112,'screen many|drugs quickly',{f:30}))
 +P('org',jar(560,74,120,120,{in:seq(9,i=>cell(596+(i%3)*24,128+Math.floor(i/3)*20,14,{s:i+4,f:'#b98aa5',c:'#5d2c4d'})),f:'#fbe1e3'})+T(712,112,'does this|chemotherapy|work here?',{f:30})+C(750,250,'organoid from the patient’s own tumor',{f:28,c:'#7b3f74'}))
 +P('dis',g(130,408,p(HEA,u('hea'),'#6b1f22',5)+lat(-34,14,18,2,2,1,{w:3.4,cells:2}))+T(252,386,'treat a|chronic disease',{f:30}))
 +P('tx',g(620,410,kid('#ee9079','#b5493a'))+T(752,386,'an organ|to transplant',{f:30})),
 {chip:['High-throughput drug screening',130,130],org:['Test drugs on the patient’s own cancer',620,140],dis:['Treat a chronic disease',130,400],tx:['Tissue or organ for transplant',620,400]});
v('fab','Seven ways','Common ways to shape a material',600,()=>{const X=i=>[130,376,624,870][i%4]+(i>3?123:0),Y=i=>i>3?410:120;
 const I=[p(blob(0,4,58,12,.1),'#cdeaf2','#4c8f9c',5)+ln('M-28 -20q12 -12 28 -12',W,8),
  bx(-66,-52,132,108,'#edba4e','#a86f0c',8,4)+seq(14,i=>bx(-54+(i*41)%104,-42+(i*29)%84,16,16,'#fff6df','#a86f0c',3,2)),
  bx(-74,-22,148,48,'#edba4e','#a86f0c',10,4)+seq(12,i=>ci(-60+(i*23)%124,-8+(i*13)%26,4+i%4*1.8,'#fff6df','#a86f0c',2)),
  bx(-58,-54,116,110,'#eaf6fb','#6f9bb3',8,4)+lat(-40,40,24,3,3,0,{w:4})+seq(3,i=>ln(`M${-34+i*34} -70v-22M${-44+i*34} -87l20 12M${-44+i*34} -75l20 -12`,BL,4)),
  fib(-68,-54,136,110,26,{w:4,s:5}),
  seq(6,i=>ln(`M${-62+i*25} -54V56`,'#a86f0c',11)+ln(`M${-62+i*25} -54V56`,'#edba4e',7))+seq(5,j=>ln(`M-72 ${-42+j*23}H72`,'#a86f0c',11)+ln(`M-72 ${-42+j*23}H72`,'#f3d58d',7)+seq(6,i=>(i+j)%2?ln(`M${-62+i*25} ${-51+j*23}v18`,'#a86f0c',11,'stroke-linecap="butt"')+ln(`M${-62+i*25} ${-52+j*23}v20`,'#edba4e',7,'stroke-linecap="butt"'):'')),
  p('M-74 -10V52H74V-10H46Q40 24 0 24Q-40 24 -46 -10Z',u('ste'),'#6d8089',4)+p('M-46 -44Q-40 -8 0 -8Q40 -8 46 -44Z','#edba4e','#a86f0c',4)];
 const N=['gel','solvent casting,|then leach pores','gas-foamed|sheet','phase separation,|freeze drying','nonwoven|fibers','woven mat','cast and|reverse mold'],K=['gel','leach','foam','dry','nonw','wov','mold'];
 return K.map((k,i)=>P(k,g(X(i),Y(i),I[i])+C(X(i),Y(i)+100,N[i],{f:29}))).join('')},
 {gel:['Gels',130,120],leach:['Porous material',376,120],foam:['Sheets by gas foaming',624,120],dry:['Porous blocks',870,120],nonw:['Nonwoven fibrous sheets',253,410],wov:['Woven fibrous mats',499,410],mold:['Many shapes and surfaces',747,410]});
v('pore','Making holes','How pore leaching leaves room for cells',480,()=>{const S=(x,m)=>bx(x-100,90,200,200,m===1?'#f3dc9a':'#edba4e','#a86f0c',10,5)+seq(20,i=>{const a=x-80+(i%5)*38,b=108+Math.floor(i/5)*46+(i%2)*6;return m===2?ci(a+4,b+12,16,'#fdf6e2','#a86f0c',3)+(i%3===0?cell(a+4,b+12,10,{s:i+2}):''):bx(a-8,b,24,24,W,'#7f979f',3,3)});
 return P('mix',S(150,1)+C(150,340,'polymer + salt|in a solvent',{f:30}))+ar([[266,190],[376,190]],GR,7)+C(320,166,'dries',{f:28,c:GR})
 +P('set',S(496,0)+C(496,340,'solid block,|salt inside',{f:30}))+ar([[612,190],[722,190]],BL,7)+C(666,166,'water',{f:28,c:BL})
 +P('hol',S(842,2)+C(842,340,'salt washed out:|pores for cells',{f:30}))+C(500,448,'extra example of solvent casting with pore leaching',{f:26,c:GR})},
 {mix:['Mixed with salt grains',150,190],set:['The solvent evaporates',496,190],hol:['Holes where the salt was',842,190]});
// ---------- Figure 50.6 E ----------
v('spin','Electrospinning','High voltage pulls a thread out of a drop',620,()=>{let j='M300 180Q330 178 352 184';for(let i=0;i<7;i++){const x=352+i*52,a=12+i*13;j+=`q13 ${-a*1.6} 26 0t26 0`}
 return P('syr',bx(30,206,200,90,u('ste'),'#6d8089',12,4)+bx(48,222,60,34,u('scr'),'#6d8089',5,3)+ln('M56 240h40','#7fe0b0',5)+ci(146,240,10,OR,'#6d8089',3)+ci(180,240,10,GN2,'#6d8089',3)+syr(160,180,0,1.15,'#f0c24f')+T(30,132,'syringe pump',{f:30,c:GR}))
 +P('volt',bx(60,400,190,96,u('ste'),'#6d8089',12,4)+bx(78,418,96,44,u('scr'),'#6d8089',5,3)+T(90,450,'kV',{f:32,c:'#ffd23f'})+ci(210,440,14,RD,'#6d8089',3)+ln('M155 400V340H268V188',RD,6)+p('M262 122l-16 26h12l-8 22l24 -30h-13l10 -18z','#ffd23f','#a86f0c',3)+T(30,536,'very high voltage',{f:30,c:RD}))
 +P('jet',ln(j,'#a86f0c',7)+ln(j,'#f7d878',4,'class="a-flow" stroke-dasharray="18 10" style="--d:28;--t:.5s"')+C(500,330,'the jet whips|and dries',{f:30,c:GO}))
 +P('rol',bx(716,40,52,300,u('steh'),'#40535b',10,4)+bx(734,14,16,30,'#8b9aa1','#40535b',4,3)+bx(734,336,16,34,'#8b9aa1','#40535b',4,3)+fib(722,80,40,210,60,{w:2.4,s:3})+ln('M716 380A30 11 0 1 0 776 376',VI,6)+p('M782 366l-2 22l-18 -10z',VI,VI,2)+ln('M742 370V420M718 420H766M726 432H758M734 444H750','#40535b',5)+C(742,482,'grounded,|turning mandrel',{f:29,c:GR}))
 +P('mat',ln('M768 150L826 96M768 180L826 262','#5b7072',3,'stroke-dasharray="7 6"')+ci(888,180,90,'#2b3338','#0d2127',5)+`<clipPath id="cp"><circle cx="888" cy="180" r="86"/></clipPath><g clip-path="url(#cp)">${fib(800,92,176,176,40,{w:4.5,c:'#e9eef0',b:'#5b6a70',s:11})}</g>`+C(886,308,'nanofiber mat',{f:30})+C(886,342,'(drawing)',{f:26,c:GR}))},
 {syr:['Polymer in a volatile solvent',150,180],volt:['Kilovolts on the needle',150,440],jet:['Electric force beats surface tension',500,190],rol:['Fibers collect on the mandrel',742,180],mat:['Magnified: fibers of nanometer size',888,180]},.4);
v('loom','A second life','A textile method that surgeons rescued',480,()=>
 ln('M40 300H960','#d5e3e1',22)
 +P('tex',g(150,170,bx(-70,-60,140,16,'#a5774a','#5d3d1c',4,4)+bx(-70,54,140,16,'#a5774a','#5d3d1c',4,4)+seq(9,i=>ln(`M${-56+i*14} -44V54`,'#d8b98a',4))+seq(4,j=>ln(`M-60 ${8+j*11}H60`,'#5c86c9',7)))+ci(150,300,13,OR,W,4)+C(150,362,'early 20th century|textile industry',{f:29}))
 +P('drop',g(500,170,ln('M-60 40Q-20 -60 10 10T70 -10','#b7bfc2',10)+no(40,-36,28))+ci(500,300,13,'#8d9ba1',W,4)+C(500,362,'abandoned:|not practical',{f:29,c:GR}))
 +P('back',g(850,170,ci(0,0,76,'#fff6df','#c98d1a',5)+`<clipPath id="cq"><circle r="72"/></clipPath><g clip-path="url(#cq)">${fib(-76,-76,152,152,30,{w:4,s:17})}</g>`+cell(-20,-16,24,{s:3})+cell(26,18,24,{s:8}))+ci(850,300,13,GN2,W,4)+C(850,362,'late 20th century on|tissue engineers|want nanofibers',{f:29,c:GN2})),
 {tex:['Invented for cloth',150,170],drop:['Given up as impractical',500,170],back:['Adopted because it makes nanofibers',850,170]});
// ---------- decellularization: one block of tissue around a vessel, four steps ----------
v('wash','Wash the cells out','Remove the cells, keep the house',620,()=>{
 const cs=[[120,130],[190,110],[270,104],[350,116],[430,108],[120,210],[430,206],[110,300],[440,296],[130,390],[210,410],[300,414],[380,404],[446,384]];
 const ecm=ln('M70 90Q160 60 280 80T490 84M66 170Q120 150 170 180M400 176Q450 150 496 168M62 260Q110 240 150 262M416 262Q460 240 498 256M66 350Q130 330 180 356M390 352Q450 326 496 344M70 440Q180 420 280 446T492 436','#d8a23a',8)+ln('M96 70Q80 180 100 270T92 460M230 66Q220 90 236 128M340 66Q352 96 336 132M472 70Q486 180 468 280T478 460M220 398Q216 430 224 460M344 398Q352 430 342 460','#e8bd62',6);
 return bx(50,50,460,424,'#fdf3ea','#c98f78',26,4)+P('ecm nat det new',ecm+ci(280,262,120,'none','#d8a23a',12)+ci(280,262,96,'#fff','#e8bd62',5))
 +A('all nat',cs.map(([x,y],i)=>cell(x,y,28,{s:i+2})).join('')+seq(10,i=>cell(280+107*Math.cos(i*.628),262+107*Math.sin(i*.628),18,{s:i+5,c:RD}))+ci(280,262,84,'#e2574f')+seq(5,i=>ov(240+(i%3)*40,236+(i>2?46:0),15,10,'#b5202b','#7a1820',2)))
 +A('det',cs.map(([x,y],i)=>i%2?cell(x,y,26,{dead:1,s:i+2}):seq(4,j=>ci(x-16+j*11,y-8+(j%2)*15,5,'#aaa6a0'))).join('')+ci(280,262,84,'#d9eef8')+seq(16,i=>go(`M${R(280+70*Math.cos(i*.3927))} ${R(262+70*Math.sin(i*.3927))}L${R(280+190*Math.cos(i*.3927))} ${R(262+180*Math.sin(i*.3927))}`,ci(0,0,7,'#bfe3f5',BL,2.5),2.4,i*.15))+C(280,272,'detergent',{f:29,c:BL}))
 +A('ecm',ci(280,262,84,'#f7fbfd')+C(280,272,'empty vessel',{f:27,c:GO}))
 +A('new',cs.map(([x,y],i)=>cell(x,y,28,{s:i+2,c:SRC.M,w:4.5})).join('')+seq(10,i=>cell(280+107*Math.cos(i*.628),262+107*Math.sin(i*.628),18,{s:i+5,c:SRC.M,w:4}))+ci(280,262,84,'#f9c9cb')+C(280,272,'perfused',{f:29,c:CO}))
 +[['nat','1','native tissue: cells + matrix'],['det','2','gentle detergent washes|carry off cells and DNA'],['ecm','3','3D anatomy and|microarchitecture remain'],['new','4','new cells move in']].map(([k,n,t],i)=>P(k,ci(580,96+i*116,28,[CO,BL,GO,GN2][i],W,4)+C(580,107+i*116,n,{f:32,c:W})+T(624,t.includes('|')?92+i*116:106+i*116,t,{f:29,c:[CO,BL,GO,GN2][i]}))).join('')+C(280,520,'tissue around a vessel, cut across (drawing)',{f:26,c:GR})+C(500,590,'',{})},
 {nat:['Native tissue',160,250],det:['Detergent runs through the vessels',280,190],ecm:['Only the matrix is left',420,150],new:['Repopulated with cells',420,300]},1.4);
v('rig','The washing rig','A rig that washes whole kidneys',700,()=>{const kd=(x,y,f,o)=>g(x,y,kid(f,o||'#8a7c58'),{s:.62});
 return P('wat',ln('M10 96H120V128','#5b93b5',14)+ln('M10 96H120V128','#bfe3f5',8,'class="a-flow" stroke-dasharray="14 12" style="--d:26"')+ci(80,96,17,W,BL,4)+ln('M80 96l10 -10',BL,4)+T(10,60,'water dilutes it',{f:28,c:BL}))
 +P('tank',jar(60,150,150,250,{f:'#d9d2ee',lid:'#d8c79a',lv:.72})+seq(5,i=>ln(`M66 ${222+i*36}h22`,'#7f979f',3))+C(135,440,'tank of|detergent',{f:29,c:VI}))
 +P('stop',ln('M196 350H330','#8f7cc4',12)+ln('M196 350H330','#d9d2ee',6,'class="a-flow" stroke-dasharray="14 12" style="--d:26"')+seq(3,i=>g(286,306+i*44,ci(0,0,17,W,'#40535b',4)+ln('M-26 0H26M0 0V-24','#40535b',7)+ci(0,0,8,OR)))+C(286,222,'three-way|stopcocks',{f:29}))
 +P('pump',pump(414,350,.9)+C(414,440,'peristaltic|pump',{f:29}))
 +P('art',ln('M480 350H540V200H756','#a2222b',11)+ln('M480 350H540V200H756','#f3a59c',5,'class="a-flow" stroke-dasharray="14 12" style="--d:26"')+T(400,166,'into the artery',{f:29,c:RD}))
 +P('cham',jar(610,112,250,330,{f:'#eef3f8',lid:'#c4d0d5',lv:.86})+kd(700,290,u('kdm'))+ln('M756 200V266L764 272','#a2222b',9)+C(736,492,'organ chamber',{f:30}))
 +P('out',ln('M764 292H806V404M730 368Q738 396 806 404','#7d72a8',8)+ln('M806 404H930',"#7d72a8",11)+T(872,340,'vein and|ureter',{f:29,c:VI}))
 +P('rec',ln('M930 404V562H250V376','#6b4a94',9,'stroke-dasharray="18 12"')+p('M250 372l-13 22h26z',VI,VI,2)+C(560,606,'used again',{f:30,c:VI}))
 +P('drn',ln('M930 562V604','#6b7a80',11)+p('M900 604h60v26l-22 18v28h-16v-28l-22 -18z',u('ste'),'#6d8089',4)+E(888,660,'or to the drain',{f:30,c:GR}))},
 {wat:['Water joins the detergent',60,96],tank:['Wash buffer tank',135,290],stop:['Send the flow to any chamber',286,350],pump:['Pump, after the stopcocks',414,350],art:['In through the renal artery',650,200],cham:['Any number of organ chambers',690,300],out:['Out through vein and ureter',806,404],rec:['Overflow is recirculated',600,562],drn:['Or discarded',930,630]});
v('kid5','36 hours','One kidney turns from red to white',460,()=>{const F=['#9c4336','#b0604f','#c98f86','#ece2d2','#fbf8f1'],S=['#5d1d17','#6d3329','#8c5f58','#a89a7e','#b3a88d'];
 return bx(10,60,980,270,'#1c2a30',0,18)+['0 h','6 h','12 h','24 h','36 h'].map((t,i)=>P('h'+[0,6,12,24,36][i],g(90+i*192,196,kid(F[i],S[i]),{s:.95})+C(90+i*192,42,t,{f:34})+C(90+i*192,372,['full of cells','','','','matrix only'][i],{f:29,c:i?GO:CO}))).join('')+C(500,430,'drawing, not a photograph',{f:26,c:GR})},
 {h0:['Start: a normal colored kidney',90,196],h6:['6 hours',286,196],h12:['12 hours: paler',482,196],h24:['24 hours: nearly white',678,196],h36:['36 hours: the scaffold is ready',874,196]});
v('corp','First solid organ','Where the idea was first shown to work',600,()=>
 P('cut',ci(230,270,196,u('skn'),'#b57a52',5)+ci(230,276,172,'#f7ddcb','#d8a582',3))
 +P('cc',[146,314].map((x,i)=>ov(x,240,80,86,'#c9b48a','#fdf8ea',10)+ov(x,240,82,88,'none','#8a7c58',3)+seq(18,j=>{const a=j*2.4,r=12+j*3.2;return ci(x+r*Math.cos(a),240+r*1.05*Math.sin(a),8+j%3*2,'#c9483c','#8e1d26',2)})+ci(x,240,11,'#e2574f','#fff',3)).join('')+C(230,506,'two corpora cavernosa',{f:31,c:'#8e1d26'}))
 +P('cut',ov(230,378,58,46,'#e2a79a','#a85f45',4)+ln('M206 378Q230 364 254 378','#7a2a20',7)+ci(230,112,9,'#5c80c8','#27467f',3)+ci(208,116,6,'#e2574f','#8e1d26',2)+ci(252,116,6,'#e2574f','#8e1d26',2))
 +C(230,548,'penis cut across (extra drawing)',{f:26,c:GR})
 +P('ani',ci(560,120,48,W,MID,5)+g(560,124,p('M-34 14Q-36 -14 -6 -16Q16 -18 28 4L36 10Q30 18 14 18H-26Q-34 18 -34 14Z','#d8d2c8','#6d665c',3)+ci(6,-18,8,'#e9c7bd','#6d665c',3)+ci(22,4,2.6,DK)+ln('M-34 12Q-46 6 -42 -10','#6d665c',3))+T(630,110,'first functional solid|organ in animals',{f:30}))+ar([[560,176],[560,226]],TE,7)
 +P('ph1',ci(560,284,48,W,MID,5)+C(560,296,'I',{f:42,c:TE})+T(630,276,'phase I trial|successful',{f:30}))+ar([[560,340],[560,390]],TE,7)
 +P('fda',ok(560,446,46)+T(630,440,'approved by the FDA,|as the book states it',{f:30,c:GN2})),
 {cut:['A cross-section, dorsal side up',230,440],cc:['Spongy tissue that fills with blood',146,240],ani:['Preclinical animal models',560,120],ph1:['Then in people',560,284],fda:['As stated in the book',560,446]});
// ---------- bioprinting, Figure 50.6 A-D ----------
const drop=(x,y,s=1)=>p(`M${x} ${y-13*s}Q${x+11*s} ${y} ${x+9*s} ${y+6*s}A9 9 0 0 1 ${x-9*s} ${y+6*s}Q${x-11*s} ${y} ${x} ${y-13*s}Z`,'#ee9aa8','#a3456a',2.5);
v('prn','Print an organ','From a computer model to living layers',560,()=>
 P('cad',bx(30,110,230,160,u('scr'),'#40535b',14,5)+g(140,190,p(KID,'none','#7fe0ff',4)+ln('M-56 -30H36M-60 0H20M-58 30H34M-40 -60H42M-40 60H38','#3f9fc4',2.4),{s:.78})+bx(118,270,54,24,'#8b9aa1','#40535b',2,3)+bx(84,292,122,14,'#8b9aa1','#40535b',5,3)+C(145,360,'computer|model',{f:30}))+ar([[280,190],[350,190]],TE,8)
 +P('ink',g(470,170,syr(0,0,90,1.35,'#f4b3bf')+seq(5,i=>cell((i%2?9:-9),-34+i*18,10,{s:i+3})))+T(520,72,'bioink:|cells in a gel',{f:30,c:'#a3456a'}))
 +P('lay',bx(360,424,300,16,'#8b9aa1','#40535b',4,3)+seq(5,i=>{const w=[210,232,220,196,150][i];return bx(500-w/2-26,398-i*27,w,25,i===4?'#ffd9de':'#f4b3bf','#a3456a',12,3)+seq(Math.floor(w/42),j=>cell(500-w/2-4+j*42,411-i*27,9,{s:i+j+2}))})+C(510,490,'printed layer by layer',{f:30}))
 +P('set',ar([[690,340],[760,340]],TE,8)+g(860,330,bx(-86,-80,172,160,'#f0a5b4','#a3456a',24,5)+seq(12,i=>cell(-54+(i%4)*36,-44+Math.floor(i/4)*44,14,{s:i+4})))+C(860,460,'liquid gel sets solid|after printing',{f:30,c:CO})),
 {cad:['Computer-aided design',145,190],ink:['The cells travel in bioink',470,150],lay:['Exact three-dimensional shape',474,360],set:['The gel becomes solid',860,330]});
v('jet','Jetting','Jetting: one droplet at a time',600,()=>
 P('ink',p('M250 40H430L360 250V330H320V250Z','#f7fbfc','#7f979f',5)+p('M262 60H418L356 246V322H324V246Z','#f4b3bf',0)+seq(7,i=>cell(300+(i%3)*38,90+Math.floor(i/3)*42,13,{s:i+2}))+E(236,96,'bioink',{f:32,c:'#a3456a'}))
 +P('act',[-1,1].map(q=>p(`M${340+q*30} 236L${340+q*62} 250V300L${340+q*30} 318Z`,OR,'#8a3d08',4)+ln(`M${340+q*76} 262v28M${340+q*90} 254v44`,OR,5)).join('')+E(228,250,'piezoelectric|crystal or|heater',{f:29,c:OR}))
 +P('drop',seq(4,i=>go('M340 336V500',drop(0,0,1.1),1.2,i*.3))+T(380,420,'droplets|with cells',{f:31,c:'#a3456a'}))+bx(200,512,280,16,'#8b9aa1','#40535b',4,3)
 +P('pie',ar([[520,300],[600,300]],TE,8)+ci(790,290,160,'#14191c','#40535b',6)+seq(150,i=>{const q=rnd(i*31+7);q();const a=q()*Math.PI,r=18+q()*128;return''})+(()=>{const q=rnd(77);let o='';for(let i=0;i<210;i++){const a=q()*2*Math.PI,r=Math.sqrt(q())*146,c=a<Math.PI?'#4fd06a':a<Math.PI*1.5?'#ff8a3c':'#6d86ff';o+=`<circle cx="${R(790+r*Math.cos(a))}" cy="${R(290+r*Math.sin(a))}" r="5" fill="${c}"/>`}return o})()+ln('M644 290H936M790 290V144','#14191c',8)+C(790,494,'three cell types printed|as a pie chart (drawing)',{f:29})),
 {ink:['Bioink with cells inside',340,120],act:['A pulse squeezes the nozzle',292,276],drop:['Cell-laden droplets fall',340,430],pie:['Each cell type in its own slice',790,230]},.1);
v('ext','Extrusion','Extrusion: a steady thread',600,()=>{const B=(x,s)=>bx(x-46,110,92,230,'#f7fbfc','#7f979f',6,5)+s+p(`M${x-46} 340H${x+46}L${x+10} 396H${x-10}Z`,u('ste'),'#6d8089',4)+ln(`M${x} 398Q${x} 440 ${x-40} 446T${x-96} 478`,'#a3456a',15)+ln(`M${x} 398Q${x} 440 ${x-40} 446T${x-96} 478`,'#f4b3bf',9,'class="a-flow" stroke-dasharray="26 6" style="--d:32;--t:1.6s"');
 return P('air',B(190,bx(148,190,84,148,'#f4b3bf',0,2)+ar([[172,60],[172,176]],BL,7,{fl:1})+ar([[208,60],[208,176]],BL,7,{fl:1}))+C(190,44,'air pressure',{f:32,c:BL}))
 +P('pis',B(510,bx(468,204,84,134,'#f4b3bf',0,2)+bx(466,176,88,28,'#8b9aa1','#40535b',4,3)+bx(500,64,20,114,'#8b9aa1','#40535b',4,3)+ar([[580,100],[580,176]],DK,7))+C(510,44,'piston',{f:32}))
 +P('scr',B(830,bx(788,150,84,188,'#f4b3bf',0,2)+bx(818,70,24,270,'#8b9aa1','#40535b',4,3)+seq(6,i=>ln(`M792 ${186+i*27}L868 ${168+i*27}`,'#40535b',9))+ln('M796 92A34 13 0 1 0 864 90',VI,6)+p('M872 78l-2 22l-18 -10z',VI,VI,2)+bx(872,150,76,34,'#f4b3bf','#a3456a',4,4))+C(830,44,'turning screw',{f:32,c:VI})+T(886,222,'ink',{f:29,c:'#a3456a'})+T(886,254,'enters',{f:29,c:'#a3456a'}))
 +C(500,556,'three ways to push the same ink through the nozzle',{f:30,c:GR})},
 {air:['Pneumatic: air pushes',190,260],pis:['A piston pushes',510,260],scr:['A screw pushes',830,260]});
const EAR='M10 -150Q-76 -158 -98 -78Q-112 -10 -76 44Q-58 80 -48 116Q-30 158 8 140Q34 122 28 84Q30 60 56 34Q92 -20 80 -78Q62 -146 10 -150Z';
const ear=(f,s)=>p(EAR,f,s,5)+ln('M58 -60Q40 -122 -14 -114Q-66 -96 -64 -40Q-60 8 -34 30',s,8,'opacity=".7"')+ln('M30 -70Q-10 -92 -28 -50Q-34 -20 -10 0M44 -8Q18 -26 -6 -6Q-26 16 -8 44Q10 62 26 44',s,7,'opacity=".7"');
v('ear','An ear','Printing an ear, then washing the support away',560,()=>
 P('sup',bx(70,70,300,370,'#dfe9ed','#7f979f',10,5)+seq(72,i=>bx(82+(i%8)*36,82+Math.floor(i/8)*40,26,30,'#f3f8fa','#b9c9cf',4,2))+C(220,490,'support material',{f:31,c:GR})+C(220,526,'(dissolves in water)',{f:28,c:GR}))
 +P('two',g(226,256,ear('#f0a5b4','#a3456a'))+T(388,150,'scaffold|and cells',{f:30,c:'#a3456a'}))
 +P('wash',ar([[440,270],[570,270]],BL,10,{fl:1})+C(504,330,'wash',{f:32,c:BL})+drop(480,220,1.1).replace(/#ee9aa8/,'#bfe3f5').replace(/#a3456a/,BL)+drop(526,210,1.1).replace(/#ee9aa8/,'#bfe3f5').replace(/#a3456a/,BL))
 +P('done',g(770,256,ear(u('skn'),'#b5704c'))+C(770,490,'the ear holds its shape',{f:31,c:CO})),
 {sup:['Water-soluble support',110,110],two:['Printed scaffold and cells',226,256],wash:['Support washed out',504,270],done:['Only the ear remains',770,256]});
v('las','Laser','Laser-assisted: a pulse knocks cells down',600,()=>
 P('pul',ar([[300,30],[300,136]],RD,20)+T(340,72,'laser pulse',{f:32,c:RD}))
 +P('abs',p('M70 170L110 140H550L510 170Z','#eef2f4','#7f979f',4)+bx(70,170,440,34,'#cfd9de','#7f979f',0,4)+T(568,176,'energy-absorbing layer',{f:30,c:GR}))
 +P('don',bx(70,204,440,54,'#f4b3bf','#a3456a',0,4)+seq(10,i=>cell(96+i*43,231,14,{s:i+3}))+T(568,240,'donor layer with cells',{f:30,c:'#a3456a'}))
 +P('fall',seq(3,i=>go('M300 262V430',drop(0,0,1.1),1.2,i*.4))+seq(5,i=>drop(110+i*48,448)))+bx(60,470,470,16,'#8b9aa1','#40535b',4,3)
 +P('dots',ar([[560,400],[624,400]],TE,8)+bx(650,300,310,210,'#14191c','#40535b',8,5)+seq(35,i=>seq(3,j=>ci(684+(i%7)*41+[0,6,-5][j],326+Math.floor(i/7)*39+[-5,4,6][j],5,'#ff4b5c')))+C(805,552,'endothelial cells in|straight lines (drawing)',{f:29})),
 {pul:['A short laser pulse',300,80],abs:['Absorbs the energy',160,186],don:['Cells wait in the donor layer',160,231],fall:['A tiny drop is pushed down',300,360],dots:['Dots of cells in lines',805,400]},.5);
v('ink','A good bioink','What decides whether an ink prints well',760,()=>{const bxx=(k,x,y,w,h,t,L,ic)=>P(k,bx(x,y,w,h,W,'#a3456a',18,4)+g(x+58,y+h/2,ic)+T(x+116,y+44,t,{f:31,c:'#8a3355'})+T(x+116,y+82,L,{f:27,l:1.2,w:500}));
 return bxx('gel',150,14,700,112,'hydrogel-based bioink','structure, weight, concentration',p(blob(0,0,34,12,.1),'#f4b3bf','#a3456a',4)+cell(-8,-6,11)+cell(12,10,11,{s:7}))
 +ar([[380,130],[270,172]],'#a3456a',6)+ar([[620,130],[730,172]],'#a3456a',6)
 +bxx('vis',14,178,478,178,'how it flows','viscosity|dynamic moduli|thins when sheared',ln('M-24 -40h48M-14 -40v26q0 14 14 14t14 14v24',"#a3456a",10)+ln('M-14 38q14 -10 28 0',"#a3456a",10))
 +bxx('set',508,178,478,178,'how it sets','physical: pH, ionic, thermal,|stereocomplex|chemical: light, wet chemistry',g(0,0,ln('M-28 -28L28 28M28 -28L-28 28M-34 0H34','#4c8f9c',6)+ci(-28,-28,8,OR)+ci(28,28,8,OR)+ci(28,-28,8,OR)+ci(-28,28,8,OR))).replace('x="624" y="260"','x="624" y="260"')
 +ar([[270,362],[380,404]],'#a3456a',6)+ar([[730,362],[620,404]],'#a3456a',6)
 +bxx('par',150,410,700,146,'printer settings','method, speed, pressure, heating|nozzle, temperature, humidity',bx(-30,-30,60,24,u('ste'),'#6d8089',4,4)+p('M-18 -6H18L6 22H-6Z','#f4b3bf','#a3456a',4)+ln('M0 24v14','#a3456a',7))+ar([[500,560],[500,596]],'#a3456a',6)
 +bxx('ok',90,602,820,146,'does it print well?','keeps its shape, flows with little force,|and the cells stay alive',ok(0,0,34))},
 {gel:['Chemistry comes first',208,70],vis:['Viscoelastic properties',72,266],set:['Gelation mechanism',566,266],par:['Printing parameters',208,482],ok:['Printability',148,674]});
v('gain','Why the excitement','Four gifts of bioprinting',500,()=>
 P('per',g(130,250,bod({sh:'#8fb8bd',pa:'#5b7685'}),{s:.72})+ci(196,120,46,W,'#a3456a',5)+g(196,120,ear('#f0a5b4','#a3456a'),{s:.22})+C(150,330,'made for|one person',{f:31}))
 +P('sha',g(390,160,p('M-60 60V10Q-60 -30 -20 -34T20 -70M-20 -34Q30 -20 24 20T70 60M24 20Q0 40 4 70','none','#a3456a',20)+p('M-60 60V10Q-60 -30 -20 -34T20 -70M-20 -34Q30 -20 24 20T70 60M24 20Q0 40 4 70','none','#f4b3bf',12))+C(390,330,'shapes hard|to make',{f:31}))
 +P('con',seq(6,i=>g(570+(i%3)*66,110+Math.floor(i/3)*92,p(KID,'#f4b3bf','#a3456a',8),{s:.36}))+C(634,330,'every copy|the same',{f:31}))
 +P('thr',g(870,150,spin(-30,-10,seq(8,i=>`<rect x="-7" y="-46" width="14" height="18" rx="3" fill="#6d8089" transform="rotate(${i*45})"/>`)+ci(0,0,34,u('ste'),'#6d8089',4)+ci(0,0,11,W,'#6d8089',3),6)+spin(38,34,seq(8,i=>`<rect x="-5" y="-33" width="10" height="13" rx="2" fill="#8b9aa1" transform="rotate(${i*45})"/>`)+ci(0,0,24,u('ste'),'#6d8089',4),4.5,1))+C(870,330,'automatic,|so it scales up',{f:31}))+C(500,452,'exactly what the field needs to reach the clinic',{f:30,c:TE}),
 {per:['Personalized constructs',196,120],sha:['Dimensions once too difficult',390,160],con:['Consistent fabrication',634,150],thr:['Automation and high throughput',860,150]});
v('seed','Putting cells on','Dripping cells against printing them',540,()=>
 P('drip',C(250,50,'static seeding',{f:34})+g(250,110,p('M-14 -30h28v34l-8 22h-12l-8 -22z','#f4fafb','#7f979f',4)+p('M-10 -8h20v12l-6 18h-8l-6 -18z','#f4b3bf',0))+seq(4,i=>go('M250 146V250',cell(0,0,13,{s:i+2}),1.5,i*.37))+lat(150,404,42,4,3,1)+[[170,270],[216,262],[256,272],[300,264],[190,300],[330,280],[240,296],[352,262]].map(([x,y],i)=>cell(x,y,14,{s:i+4})).join('')+C(250,464,'cells pile up on top',{f:30,c:GR}))
 +ln('M500 40V500','#cfe4e2',4)
 +P('prt',C(750,50,'bioprinting',{f:34,c:'#a3456a'})+g(750,160,syr(0,0,90,.72,'#f4b3bf'))+lat(650,404,42,4,3,1,{cells:1})+C(750,464,'automatic, even everywhere',{f:30,c:'#a3456a'})),
 {drip:['The old way: drip and wait',250,200],prt:['The same dose at every point',750,340]},.6);
// ---------- bioreactors, Figure 50.7 ----------
v('pulse','Training','An engineered vessel needs exercise',560,()=>{
 const ves=(y,good)=>good?`<g>${bx(60,y-62,440,124,'#e98f80','#8e1d26',14,5)}${seq(9,i=>ln(`M${84+i*50} ${y-52}q10 8 0 16M${84+i*50} ${y+36}q10 8 0 16`,'#8c2f24',5))}${bx(60,y-34,440,68,u('bld'),'#8e1d26',4,3)}${seq(10,i=>ov(84+i*44,y-30,18,5,'#f6c9b8','#b5493a',2))}<animateTransform attributeName="transform" type="translate" values="0 0;0 0" dur="1s" repeatCount="indefinite"/></g>`:bx(60,y-46,440,92,'#f1d2c6','#b57a72',10,4)+bx(60,y-34,440,68,'#f9e3e0','#b57a72',3,3)+seq(4,i=>cell(110+i*108,y+(i%2?39:-39),11,{s:i+2}));
 return P('still',C(280,56,'no flow',{f:33,c:GR})+ves(150,0)+T(530,142,'thin wall,|few cells',{f:30,c:GR}))
 +P('flow',C(280,276,'pulsing flow',{f:33,c:RD})+ves(372,1)+seq(5,i=>go('M70 372H500',ov(0,0,15,9,'#8e1019','#5d0b12',2),2,i*.4))+ln('M96 494h50l14 -34l20 62l16 -28h60l14 -34l20 62l16 -28h60l14 -34l20 62l16 -28h40',RD,6))
 +P('like',T(530,350,'close to a|native vessel',{f:32,c:GN2})+tub(800,372,150,66)+ci(800,372,1,'none')+ok(900,280,26)+C(880,484,'native artery',{f:29,c:GR}))},
 {still:['Control: never exposed to flow',280,112],flow:['Pulsatile bioreactor',280,320],like:['Resembles a native vessel',860,340]},.3);
v('loop','The blood vessel loop','A heartbeat made by machines',680,()=>{const pipe='M430 96H170V330H880V110H600';
 return bx(20,20,960,460,'#f2f6f7','#8fa5ad',34,5,'stroke-dasharray="16 11"')+T(230,64,'incubator',{f:30,c:GR})
 +ln(pipe,'#b0616a',16)+ln(pipe,'#f7c3c8',9,'class="a-flow" stroke-dasharray="16 14" style="--d:30;--t:.9s"')
 +P('res',jar(440,90,150,140,{f:u('med'),lid:'#8b9aa1',lv:.6})+ln('M515 66V34','#7f979f',8)+ci(515,36,15,W,'#40535b',4)+ln('M505 26l20 20M525 26l-20 20','#40535b',3)+C(515,204,'reservoir',{f:29}))
 +P('pump',pump(170,190,.88)+T(26,206,'pump',{f:30}))
 +P('rate',bx(222,306,96,48,W,'#40535b',10,4)+ci(252,330,13,'#ffd23f','#40535b',3)+ln('M276 330h30','#40535b',5)+C(270,396,'flow rate|controller',{f:28}))
 +P('osc',bx(400,292,150,76,u('scr'),'#40535b',10,4)+ln('M414 332h24l10 -24l14 44l12 -20h62','#7fe0b0',5)+C(475,270,'Hertz oscillator',{f:29,c:RD}))
 +P('cham',bx(640,270,190,120,u('ste'),'#6d8089',12,5)+bx(662,292,146,76,'#fbe3c4','#6d8089',6,4)+p('M656 330q16 -26 36 -22h86q20 -4 36 22q-16 26 -36 22h-86q-20 4 -36 -22z',u('bld'),'#8e1d26',4)+C(735,430,'chamber with aorta',{f:29,c:RD}))
 +P('comp',ln('M130 236V560H420M475 368V540','#40535b',5)+bx(420,520,150,104,u('scr'),'#40535b',10,5)+ln('M440 590l24 -30l22 18l26 -34l34 30','#7fe0b0',5)+bx(404,628,182,16,'#8b9aa1','#40535b',5,3)+T(610,588,'a computer sets the pump|and the beat',{f:29,c:GR}))},
 {res:['Culture medium, with a filter',515,170],pump:['The pump drives the loop',170,190],rate:['Sets how much flows',270,330],osc:['Turns flow into pulses',475,330],cham:['The vessel is mounted here',735,330],comp:['Computer control',495,570]});
v('cham','In the chamber','The aorta feels every beat',480,()=>
 bx(150,60,700,300,u('ste'),'#6d8089',26,6)+[[190,100],[810,100],[190,320],[810,320]].map(([x,y])=>ci(x,y,20,'#dfe7ea','#6d8089',4)+ln(`M${x-10} ${y}h20`,'#6d8089',4)).join('')
 +P('bath',bx(230,104,540,222,'#f7c88e','#6d8089',16,5)+T(250,314,'warm medium outside',{f:28,c:'#7a4a10'}))
 +P('can',bx(20,188,250,44,u('steh').replace('steh','ste'),'#6d8089',6,4)+bx(730,188,250,44,u('ste'),'#6d8089',6,4)+T(30,264,'metal|tube',{f:28,c:GR}))
 +P('aor',`<path d="M262 178Q300 158 340 160H660Q700 158 738 178V242Q700 262 660 260H340Q300 262 262 242Z" fill="url(#bld)" stroke="#8e1d26" stroke-width="5"><animate attributeName="d" values="M262 178Q300 158 340 160H660Q700 158 738 178V242Q700 262 660 260H340Q300 262 262 242Z;M262 178Q300 140 340 138H660Q700 140 738 178V242Q700 280 660 282H340Q300 280 262 242Z;M262 178Q300 158 340 160H660Q700 158 738 178V242Q700 262 660 260H340Q300 262 262 242Z" keyTimes="0;.35;1" dur="1.1s" repeatCount="indefinite"/></path>`+ln('M250 176V244M264 174V246M736 174V246M750 176V244','#2b3338',5)+C(500,186,'abdominal aorta',{f:31,c:W}))
 +P('beat',seq(4,i=>go('M40 210H960',ov(0,0,20,12,'#8e1019','#5d0b12',2),2.2,i*.55))+C(500,420,'each pulse stretches the wall, as in the body',{f:31,c:RD})),
 {bath:['Bathed from outside',270,150],can:['Tied onto metal tubes',90,210],aor:['The vessel, mounted at both ends',420,170],beat:['Pulsatile flow inside',560,210]},.38);
v('lung1','Lung, step by step','From a native lung to an engineered one',700,()=>{const L=(f,s)=>lungs(f,s);
 return P('nat',g(130,150,L(u('lun'),'#9c463c'),{s:.92})+C(130,282,'native lung',{f:30}))+ar([[130,300],[130,364]],BL,8)+T(150,342,'wash',{f:29,c:BL})
 +P('dec',g(130,524,L(u('pal'),'#b3a88d'),{s:.92})+C(130,656,'empty matrix',{f:30,c:GO}))+ar([[250,500],[330,500]],TE,8)
 +P('bio',jar(360,330,250,300,{f:u('med'),lid:'#c94f5e',lv:.8,in:g(486,526,L('#f3b1ab','#9c463c'),{s:.72})})+C(486,676,'bioreactor',{f:30}))
 +P('endo',ln('M430 306Q420 200 350 170','#5c86c9',12)+ci(338,110,64,W,'#5c86c9',5)+seq(5,i=>g(338+[-26,20,0,-22,24][i],110+[-24,-22,2,26,26][i],p('M-26 0Q0 -14 26 0Q0 14 -26 0Z','#e58a7c','#8e1d26',2.5)+ci(0,0,5,u('nuc'))))+C(338,34,'endothelium',{f:29,c:'#2f5fa5'})+T(412,96,'into the|vessels',{f:28,c:'#2f5fa5'}))
 +P('epi',ln('M486 306V230Q500 170 590 176','#4f9f86',12)+ci(648,110,64,W,'#4f9f86',5)+seq(4,i=>bx(604+i*23,84,20,46,'#f6d7a0','#a86f0c',4,2.5)+ci(614+i*23,116,5,u('nuc'))+ln(`M${608+i*23} 80v-9M${614+i*23} 80v-9M${620+i*23} 80v-9`,'#a86f0c',2.5))+C(648,34,'epithelium',{f:29,c:'#2c7a62'})+T(722,56,'into the|airway',{f:28,c:'#2c7a62'}))
 +P('brea',ln('M556 306V270Q640 250 700 306','#7f979f',12)+jar(666,340,96,130,{f:u('med'),lid:OR})+C(664,240,'“breathing” loop',{f:28,c:TE})+C(714,508,'trachea',{f:28})+C(714,540,'reservoir',{f:28}))
 +P('new',ar([[624,580],[770,580]],TE,8)+g(880,560,L('#e2574f','#8e1d26'),{s:.88})+C(880,680,'new lung',{f:30,c:RD}))
 +P('rat',ar([[880,420],[880,336]],TE,8)+g(884,216,p('M-80 40Q-84 -30 -10 -36Q44 -40 66 0L88 16Q76 40 40 42H-56Q-78 44 -80 40Z','#a79d90','#5d564c',4)+ci(26,-34,17,'#d9b9ae','#5d564c',4)+ci(56,2,4.5,DK)+ln('M-80 34Q-120 20 -108 -14','#5d564c',5)+ln('M88 16l16 -4M86 20l16 6','#5d564c',2.5)+bx(-26,-12,42,34,'#e2574f','#8e1d26',12,3))+C(870,312,'implanted in a rat',{f:29}))},
 {nat:['A lung is taken out',130,160],dec:['Decellularized scaffold',130,530],bio:['Recellularized and matured',420,500],endo:['Vascular endothelium',338,110],epi:['Pulmonary epithelium',648,110],brea:['Fluid moves in and out like breath',714,410],new:['The engineered lung',880,560],rat:['Put back into an animal',870,216]});
v('bott','Two sets of bottles','First wash, then feed',500,()=>{const B=(x,f,L,s,lid,k)=>jar(x,120,130,200,{f,lid,lv:.72,in:g(x+65,242,lungs(L,s),{s:.48})})+ln(`M${x+42} 94V60M${x+88} 94V60`,'#7f979f',8);
 return P('dec',B(40,'#e6f2f8','#e7c9bd','#a8897c','#2f6db0')+B(196,'#e6f2f8','#f3e6da','#b3a88d','#2f6db0')+B(352,'#e6f2f8','#fdfaf2','#b3a88d','#2f6db0')+ln('M82 60H438','#7f979f',8)+C(261,384,'decellularization',{f:32,c:BL})+C(261,424,'clear fluid, cells leave',{f:29,c:GR}))
 +ar([[494,220],[534,220]],TE,8)
 +P('rec',B(556,u('med'),'#fdeae4','#b3a88d','#d9a21c')+B(706,u('med'),'#f3b1ab','#9c463c','#d9a21c')+B(856,u('med'),'#e2766c','#8e1d26','#d9a21c')+ln('M598 60H942','#7f979f',8)+C(770,384,'recellularization',{f:32,c:CO})+C(770,424,'red medium, cells arrive',{f:29,c:GR}))},
 {dec:['Decellularization bioreactors',261,240],rec:['Recellularization bioreactors',770,240]});
v('half','Change only one part','Swap the lining of one lung, keep the rest',640,()=>
 P('box',bx(300,150,620,460,'#fdf1f1','#8fa5ad',34,5,'stroke-dasharray="16 11"')+E(896,196,'37°C',{f:31,c:RD}))
 +P('vent',bx(500,14,130,84,u('ste'),'#6d8089',10,4)+bx(514,28,62,42,u('scr'),'#6d8089',5,3)+ci(600,40,7,GN2)+ci(600,62,7,OR)+T(646,66,'ventilator',{f:30})+ln('M565 98V190','#8fa5ad',22)+ln('M565 98V190','#e6f2f8',14,'class="a-flow" stroke-dasharray="14 12" style="--d:26"'))
 +P('nat',g(565,330,ln('M0 -140V-70M0 -74L-34 -34M0 -74L34 -34','#8fa5ad',17)+ln('M0 -140V-70M0 -74L-34 -34M0 -74L34 -34','#dfe8eb',11)+p(LR,u('lun'),'#9c463c',4),{s:1.35})+E(424,420,'native',{f:31,c:'#9c463c'}))
 +P('dee',g(565,330,p(LL,'#fbf1e8','#a8897c',4)+[[44,-50],[62,-10],[40,-10],[72,30],[48,24],[82,62],[60,60]].map(([x,y])=>ci(x,y,7,'#58b368','#1f7a44',2)).join(''),{s:1.35})+T(712,360,'old lining|removed,|new cells|added',{f:28,c:GN2}))
 +P('med',ln('M446 540A120 28 0 1 0 684 536','#e2707a',9)+p('M692 520l4 26l-24 -8z','#e2707a','#e2707a',2)+C(566,552,'medium',{f:30,c:'#a3323e'}))
 +P('pump',pump(110,330,.95)+T(14,262,'pump',{f:31})+ln('M110 268Q130 150 330 200T528 300','#5c86c9',12)+p('M536 306l-24 -4l12 -18z','#5c86c9','#5c86c9',2)+ln('M520 370Q400 500 250 470T110 400','#a2222b',12)+ln('M110 268Q130 150 330 200T528 300','#d3e0f5',5,'class="a-flow" stroke-dasharray="14 12" style="--d:26"')+ln('M520 370Q400 500 250 470T110 400','#f3b9b3',5,'class="a-flow" stroke-dasharray="14 12" style="--d:26"')+T(20,60,'perfusion through|the blood vessels',{f:29,c:'#2f5fa5'})),
 {box:['A warm bioreactor',330,580],vent:['Keeps the lungs breathing',560,60],nat:['Left untouched',500,340],dee:['De-epithelialized, then reseeded',650,330],med:['Culture medium',566,570],pump:['Perfusion pump',110,330]});
// ---------- in patients ----------
// where each engineered tissue stands on the same road, from the laboratory to everyday use
const STG=['animal studies','early human trials','late trial (phase III)','lasting implants','on the market'];
const ORG={col:g(0,0,ln('M-26 28V-22Q-26 -30 -18 -28T18 -28Q26 -30 26 -22V18Q24 30 10 24T2 34','#a85f45',18)+ln('M-26 28V-22Q-26 -30 -18 -28T18 -28Q26 -30 26 -22V18Q24 30 10 24T2 34','#f0b7a6',12)+ln('M-32 14h12M-32 0h12M-32 -14h12M-10 -34v12M4 -34v12M20 -14h12M20 0h12','#a85f45',3)),gut:g(0,0,ln('M-34 -14Q-34 -32 -14 -30T20 -26T26 -2T-10 6T-26 26T14 32','#a85f45',17)+ln('M-34 -14Q-34 -32 -14 -30T20 -26T26 -2T-10 6T-26 26T14 32','#f0b7a6',11)),eso:g(0,0,ln('M-4 -44V10','#a85f45',18)+ln('M-4 -44V10','#f0b7a6',12)+ln('M-4 -26V-6','#edba4e',12)+p('M-13 8H6Q30 4 34 22Q34 44 4 42Q-18 40 -13 8Z',u('sto'),'#a85f45',4)),pen:g(0,0,ci(0,0,38,u('skn'),'#b57a52',4)+ci(-15,-6,14,'#c9483c','#fdf8ea',4)+ci(15,-6,14,'#c9483c','#fdf8ea',4)+ci(0,19,9,'#e2a79a','#a85f45',3)),liv:g(0,0,liv(),{s:.3}),kid:g(-8,0,kid(),{s:.44}),bla:g(0,-2,p(BLA,u('bla'),'#a85f45',7)+p('M-62 -58Q0 -110 62 -58Q0 -40 -62 -58Z','#edba4e','#a86f0c',5),{s:.46}),ure:g(0,0,bx(-40,-13,80,26,u('bla'),'#a85f45',10,4)+bx(-18,-15,36,30,'#edba4e','#a86f0c',3,4)),vag:g(0,0,p('M-20 40Q-26 -10 -14 -34Q0 -46 14 -34Q26 -10 20 40Z','#f0a9a0','#a3456a',4)+p('M-8 40Q-12 -4 -4 -24Q0 -28 4 -24Q12 -4 8 40Z','#edba4e','#a86f0c',3)),ves:g(0,0,tub(-34,0,60,20,u('gol'),'#a86f0c','#a2222b')),ski:g(0,0,bx(-40,-8,80,34,'#f6cdb9','#b57a52',4,3)+bx(-40,-24,80,16,'#edba4e','#a86f0c',4,3)),chi:g(0,0,chip(),{s:.42})};
v('road','How far is each?','One road from the laboratory to the patient',760,()=>{const X=[100,300,500,700,900],B=(i,j,k,ic,n)=>P(k,ci(X[i],176+j*142,50,W,[GR,BL,VI,GN2,GO][i],4)+g(X[i],176+j*142,ic)+C(X[i],254+j*142,n,{f:27}));
 return X.map((x,i)=>bx(x-96,14,192,730,['#eef1f2','#e6eff9','#efe9f6','#e4f3e8','#fdf3d6'][i],0,18)+C(x,52,['animal','early','late','lasting','on the'][i],{f:30,c:[GR,BL,VI,GN2,GO][i]})+C(x,86,['studies','trials','trial','implants','market'][i],{f:30,c:[GR,BL,VI,GN2,GO][i]})).join('')
 +B(0,0,'gut',ORG.gut,'small bowel')+B(0,1,'gut',ORG.col,'colon')
 +B(1,0,'eso',ORG.eso,'esophagus')+B(1,1,'eso',ORG.pen,'penile tissue')+B(1,2,'eso',ORG.liv,'liver MSCs')
 +B(2,0,'kid',ORG.kid,'kidney cells')
 +B(3,0,'imp',ORG.bla,'bladder')+B(3,1,'imp',ORG.ure,'urethra')+B(3,2,'imp',ORG.vag,'vagina')+B(3,3,'imp',ORG.ves,'vascular graft')
 +B(4,0,'ski',ORG.ski,'skin')},
 {gut:['Bowel: still preclinical',100,176],eso:['First patients, first trials',300,176],kid:['Kidney cells: phase III',500,176],imp:['Hollow organs, followed for years',700,176],ski:['Skin products came first',900,176]});
// skin block: epidermis, dermis, fat; o.w = wound from x1 to x2, depth to y
const sk=(o={})=>{const ep=o.ep!==false;return bx(40,300,920,80,u('fat'),'#c79a2c',0,3)+seq(23,i=>ov(62+i*40,322+(i%2)*36,18,14,'#fbe9a8','#d9a92c',1.5))+bx(40,170,920,130,'#f6cdb9','#c98f78',0,3)+seq(18,i=>ln(`M${64+i*52} ${200+(i%3)*32}q14 -10 28 0`,'#e3a78f',4))+[110,890].map(x=>ln(`M${x} 370V200Q${x+8} 188 ${x+16} 200V370`,'#c9483c',5)).join('')+(ep?p('M40 134H960V170Q940 184 920 170T880 170T840 170T800 170T760 170T720 170T680 170T640 170T600 170T560 170T520 170T480 170T440 170T400 170T360 170T320 170T280 170T240 170T200 170T160 170T120 170T80 170T40 170Z',u('skn'),'#b57a52',3):'')};
v('burn','Why skin came first','A cover until the patient’s own skin is ready',620,()=>
 sk()+p('M220 130H780V300H220Z','#5b2a22',0)+p('M220 130L240 300H760L780 130Z','#8e3a30','#5b2018',4)
 +P('loss',seq(4,i=>ar([[330+i*120,210],[330+i*120,64]],BL,7,{d:1}))+C(500,280,'large burn: barrier lost',{f:31,c:W}))
 +P('cov',H('cov',bx(214,104,572,34,'#edba4e','#a86f0c',10,5)+C(500,92,'',{}))+T(60,440,'temporary biologic cover',{f:31,c:GO})+bx(60,456,340,26,'#edba4e','#a86f0c',8,4))
 +P('don',g(560,600,bod({pa:'#5b7685'}),{s:.62})+bx(548,474,24,32,'#f7b6a4',RD,4,3)+T(626,480,'meanwhile, own skin grows|elsewhere for the|permanent graft',{f:29,c:CO})),
 {loss:['Water leaks out, germs come in',500,190],cov:['A temporary engineered cover',300,468],don:['The final graft is the patient’s skin',560,490]});
v('prod','Three pioneers','Three skin products, three designs',640,()=>{const base=(x)=>bx(x,250,290,56,'#8e3a30','#5b2018',0,3)+bx(x,306,290,40,u('fat'),'#c79a2c',0,3);
 return P('int',C(170,46,'Integra',{f:36,c:GO})+C(170,82,'Burke and Yannas',{f:28,c:GR})+base(25)+bx(25,190,290,60,'#f3d58d','#a86f0c',4,4)+fib(30,196,280,48,26,{w:4,s:21})+C(170,392,'a dermal scaffold,|no cells',{f:30}))
 +P('epi',C(500,46,'Epicel',{f:36,c:CO})+C(500,82,'Howard Green',{f:28,c:GR})+base(355)+seq(2,j=>seq(9,i=>cell(372+i*32+(j%2)*4,212+j*24,15,{s:i+j*3+2})))+C(500,392,'a sheet of the|patient’s keratinocytes',{f:30}))
 +P('apl',C(830,46,'Apligraf',{f:36,c:TE})+C(830,82,'Eugene Bell',{f:28,c:GR})+base(685)+bx(685,182,290,68,'#f3d58d','#a86f0c',4,4)+seq(5,i=>spi(716+i*57,218+(i%2)*10,.42,i*9))+seq(9,i=>cell(702+i*32,164,15,{s:i+2}))+C(830,392,'two layers: scaffold|with seeded cells',{f:30}))
 +P('int',bx(25,462,290,144,W,'#dcb354',14,3)+C(170,506,'10 patients by|1981; still in use',{f:28,l:1.3}))
 +P('epi',bx(355,462,290,144,W,'#e0a190',14,3)+C(500,500,'humanitarian|device: burns over|30% of body surface',{f:28,l:1.22}))
 +P('apl',bx(685,462,290,144,W,'#8cc3c4',14,3)+C(830,506,'chronic venous and|diabetic ulcers',{f:28,l:1.3}))},
 {int:['A replacement for the dermis',170,216],epi:['Cells without a scaffold',500,222],apl:['Scaffold plus living cells',830,190]});
v('rec','Spray-on skin','A suspension of the patient’s own cells',560,()=>
 P('take',g(130,150,bx(-80,-34,160,60,u('skn'),'#b57a52',10,4)+bx(-22,-34,44,18,'#fff3ee',RD,2,3))+C(130,226,'a small piece|of own skin',{f:29}))+ar([[230,140],[306,140]],TE,7)
 +P('susp',g(380,150,p('M-24 -76H24V44Q0 76 -24 44Z','#f4fafb','#7f979f',4)+p('M-20 -26H20V42Q0 68 -20 42Z','#fbd7d6',0)+seq(9,i=>cell(-10+(i%3)*10,-12+Math.floor(i/3)*20,7,{s:i+2})))+C(380,256,'cells set free|in fluid',{f:29}))+ar([[430,140],[506,140]],TE,7)
 +P('spr',g(640,120,bx(-90,-20,110,40,'#dfe7ea','#6d8089',8,4)+bx(20,-10,26,20,'#8b9aa1','#40535b',3,3))+seq(16,i=>go(`M690 120L${730+(i%8)*28} ${330+(i%3)*8}`,ci(0,0,6,'#ee9079','#b5493a',2),1.5,i*.095))+T(760,110,'sprayed over|the burn',{f:31,c:CO}))
 +bx(480,350,500,60,'#a5483c','#5b2018',0,4)+bx(480,410,500,40,u('fat'),'#c79a2c',0,3)+P('grow',seq(15,i=>cell(500+i*33,340,13,{s:i+3}))+C(730,496,'islands of cells spread and close it',{f:29}))
 +P('who',bx(30,370,400,130,W,LT,16,4)+C(230,420,'Recell, by Fiona Wood',{f:31})+C(230,464,'several FDA indications',{f:29,c:GN2})),
 {take:['Autologous: from the same patient',130,140],susp:['An epithelial cell suspension',380,150],spr:['Sprayed on the wound',730,220],grow:['The cells cover the burn',730,340],who:['Becoming widely adopted',230,430]},.7);
// five steps used for bladder, urethra and vagina
v('five','Five steps','The same five steps built three organs',560,()=>{const X=[98,298,500,704,900];
 return P('bio',ci(X[0],170,78,W,CO,5)+g(X[0],166,p(BLA,u('bla'),'#a85f45',5)+ci(20,-10,13,'#7a2a20',RD,4),{s:.6})+C(X[0],296,'1. biopsy',{f:32,c:CO}))
 +P('exp',ci(X[1],170,78,W,CO,5)+dish(X[1],176,58,{in:seq(12,i=>cell(X[1]-36+(i%4)*24,160+Math.floor(i/4)*15,9,{s:i+2}))})+C(X[1],296,'2. grow',{f:32,c:CO}))
 +P('see',ci(X[2],170,78,W,GO,5)+lat(X[2]-46,204,24,3,3,2,{cells:2})+C(X[2],296,'3. seed',{f:32,c:GO}))
 +P('rea',ci(X[3],170,78,W,MID,5)+jar(X[3]-34,136,68,84,{in:lat(X[3]-22,206,13,2,3,1,{cells:1,w:2.4}),lv:.8})+C(X[3],296,'4. train',{f:32,c:TE}))
 +P('imp',ci(X[4],170,78,W,GN2,5)+g(X[4],240,bod({sh:'#8fb8bd',pa:'#5b7685'}),{s:.46})+lat(X[4]-9,180,8,2,2,1,{w:2.2})+C(X[4],296,'5. implant',{f:32,c:GN2}))
 +[0,1,2,3].map(i=>ar([[X[i]+84,170],[X[i+1]-84,170]],TE,7)).join('')
 +P('own',ar([[900,330],[500,520],[110,330]],CO,8,{q:1,fl:1})+C(500,530,'autologous: the same patient at both ends',{f:30,c:CO,h:1}))},
 {bio:['A small piece of the patient’s tissue',98,160],exp:['Cells are expanded in culture',298,170],see:['On a biodegradable scaffold',500,170],rea:['Preconditioned in a bioreactor',704,170],imp:['Back into the same patient',900,170],own:['Autologous from start to finish',500,424]});
v('blad','Bladder','Making a tight bladder roomy',600,()=>{
 const ur=(x)=>ln(`M${x-120} 90Q${x-110} 210 ${x-60} 306M${x+120} 90Q${x+110} 210 ${x+60} 306`,'#a5851c',12)+ln(`M${x-120} 90Q${x-110} 210 ${x-60} 306M${x+120} 90Q${x+110} 210 ${x+60} 306`,'#ecd06a',7);
 const ma=(x,y,v2,c)=>g(x,y,ci(0,0,50,W,c,6)+ln('M-34 18A38 38 0 1 1 34 18','#cfd9dc',7)+ln('M0 0V-34',c,7,`transform="rotate(${v2})"`)+ci(0,0,7,c));
 return P('tight',C(230,46,'spina bifida: stiff bladder',{f:31,c:RD})+ur(230)+p('M230 214Q292 214 300 270Q304 326 252 346V392H208V346Q156 326 160 270Q168 214 230 214Z',u('bla'),'#8a4632',14)+p('M230 236Q276 238 282 274Q282 318 230 330Q178 318 178 274Q184 238 230 236Z','#f7e8a6','#c9a92c',3)+ma(90,440,58,RD)+T(156,430,'little room,|high pressure',{f:30,c:RD}))
 +ln('M490 60V540','#cfe4e2',4)+ar([[424,280],[556,280]],TE,9)
 +P('patch',C(760,46,'after augmentation',{f:31,c:GN2})+ur(760)+p('M640 232Q630 130 760 126Q890 130 880 232Z',u('gol'),'#a86f0c',5)+seq(9,i=>cell(662+i*24.5,196-Math.sin((i+.6)/9.4*Math.PI)*38,12,{s:i+3}))+ln('M640 232H880','#7a4fa3',5,'stroke-dasharray="4 12"'))
 +P('roomy',p('M640 232H880Q882 320 784 346V392H736V346Q638 320 640 232Z',u('bla'),'#8a4632',6)+p('M652 240H868Q866 308 760 332Q654 308 652 240Z','#f7e8a6','#c9a92c',3)+ma(620,440,-40,GN2)+T(686,430,'normal pressure',{f:30,c:GN2}))
 +P('patch',C(760,106,'engineered dome',{f:28,c:GO}))
 +P('when',T(566,514,'first implanted in 1999,|followed for over 5 years',{f:28,c:GR}))},
 {tight:['A small, stiff, high-pressure bladder',230,280],patch:['Cystoplasty with an engineered dome',760,170],roomy:['Holds more at normal pressure',760,290],when:['Long follow-up',700,524]});
v('ureth','Urethra','A new tube for a long stricture',560,()=>
 P('str',T(30,46,'long-segment stricture',{f:32,c:RD})+p('M30 90H970V210H30Z',u('bla'),'#a85f45',4)+p('M30 120H330Q360 120 390 143H610Q640 120 670 120H970V180H670Q640 180 610 157H390Q360 180 330 180H30Z','#f7e8a6','#c9a92c',3)+p('M340 92H660V118Q630 122 606 141H394Q370 122 340 118ZM340 208H660V182Q630 178 606 159H394Q370 178 340 182Z','#e6ddd2','#a59685',2)+seq(3,i=>go('M40 150H350',ci(0,0,8,'#e3b91e'),2,i*.65))+C(500,248,'scar',{f:28,c:GR}))
 +P('tube',T(30,322,'5-cm engineered tube',{f:32,c:GO})+p('M30 360H970V480H30Z',u('bla'),'#a85f45',4)+bx(350,360,300,120,u('gol'),'#a86f0c',0,4)+seq(8,i=>cell(374+i*36,374,11,{s:i+2})+cell(374+i*36,466,11,{s:i+5}))+ln('M350 364V390M350 450V476M650 364V390M650 450V476','#7a4fa3',6))
 +P('flow',p('M30 390H970V450H30Z','#f7e8a6','#c9a92c',3)+seq(6,i=>go('M40 420H960',ci(0,0,8,'#e3b91e'),3,i*.5))+T(690,322,'normal flow rate',{f:30,c:GN2}))+C(500,532,'5 children, 6 years of follow-up',{f:31}),
 {str:['Scar narrows the channel',500,150],tube:['Seeded with the patient’s own cells',500,372],flow:['Same caliber, normal flow',500,420]},.4);
v('vag','Vagina','Vaginal agenesis: building the missing canal',640,()=>{
 // sagittal pelvis, front of the body to the left
 const S=(x,done)=>g(x,0,p('M20 130Q0 260 30 380Q60 470 150 500H330Q430 470 440 330Q446 210 400 120Z','#f7d9c6','#b57a52',5)+p('M44 280Q30 330 66 356Q92 360 96 320Q92 280 66 272Z',u('bon'),'#a08a55',4)+p('M110 300Q100 220 170 214Q236 218 226 286Q214 340 160 344Q118 342 110 300Z','#f7e8a6','#c98a5a',9)+ln('M156 344Q150 400 138 470','#c98a5a',14)+ln('M156 344Q150 400 138 470','#f7e8a6',6)+p('M300 130Q352 190 340 270Q326 330 316 380Q310 430 300 486H336Q344 430 352 386Q392 300 384 210Q372 160 350 124Z','#e9b39f','#a85f45',5)
  +(done?p('M206 484Q210 420 232 372Q246 330 262 326Q284 330 274 372Q256 424 242 486Z',u('gol'),'#a86f0c',5)+p('M218 484Q222 424 240 378Q250 346 258 346Q266 350 260 376Q244 424 231 485Z','#fff3ee','#c98a5a',2)+seq(5,i=>cell(214+i*9.5,462-i*27,8,{s:i+3})):p('M206 484Q210 420 232 372Q246 330 262 326Q284 330 274 372Q256 424 242 486Z','none',RD,4,'stroke-dasharray="10 9"')));
 return P('no',S(10,0)+C(240,56,'before',{f:33,c:RD})+C(240,560,'canal missing',{f:31,c:RD}))+P('lab',T(24,108,'bladder',{f:28,c:'#8a6d10'})+ln('M86 118L146 224','#8a6d10',3)+E(486,108,'rectum',{f:28,c:'#8a4632'})+ln('M436 118L374 210','#8a4632',3))
 +ar([[464,330],[540,330]],TE,9)
 +P('yes',S(540,1)+C(770,56,'after',{f:33,c:GN2})+C(770,560,'engineered vagina',{f:31,c:GO}))
 +P('res',C(500,618,'4 patients aged 13 to 18; 8 years later normal structure and function',{f:27,c:GN2}))},
 {no:['The vaginal canal did not form',246,400],lab:['Bladder in front, rectum behind',180,280],yes:['Seeded from a vulvar biopsy',776,400],res:['Long follow-up in four patients',500,606]});
// ---------- vascular grafts ----------
v('tcpc','A graft in the heart','Total cavopulmonary connection',700,()=>{
 const V=(d,w)=>ln(d,'#27467f',w+7)+ln(d,'#6c8fd2',w);
 return g(245,330,p(LR,u('lun'),'#9c463c',3),{s:1.9})+g(530,330,p(LL,u('lun'),'#9c463c',3),{s:1.9})
 +P('pa',V('M150 270H600',34)+T(746,256,'pulmonary|arteries',{f:29,c:'#27467f'}))
 +P('svc',V('M340 50V262',36)+T(376,78,'superior vena cava',{f:29,c:'#27467f'}))
 +P('hrt',g(410,420,p(HEA,u('hea'),'#6b1f22',3.5),{s:1.5})+ln('M430 336V250Q430 200 480 196','#8e1d26',40)+ln('M430 336V250Q430 200 480 196','#d9524a',32)+C(424,446,'heart',{f:30,c:W}))
 +P('ivc',V('M306 690V560',40)+T(346,684,'inferior vena cava',{f:29,c:'#27467f'}))
 +P('graft',ln('M306 566V290','#a86f0c',52)+ln('M306 566V290','#edba4e',44)+ln('M294 560V296','#fbe3a0',7)+ln('M282 566H330M282 292H330','#7a4fa3',5)+E(268,540,'engineered|graft',{f:30,c:GO}))
 +P('flo',seq(4,i=>go('M306 690V300Q306 270 270 270H170',ci(0,0,8,'#1f3a75',W,2),3.2,i*.8))+seq(3,i=>go('M340 50V250Q340 270 380 270H580',ci(0,0,8,'#1f3a75',W,2),3,i))+T(746,400,'body blood flows|straight into the|lungs, no pump',{f:28,c:BL}))},
 {svc:['Upper body blood',340,130],ivc:['Lower body blood',306,650],graft:['Tissue-engineered vascular graft',306,430],pa:['Joined to the pulmonary arteries',480,270],hrt:['The heart pumps only to the body',420,420],flo:['Direct flow to both lungs',240,270]},.5);
v('tevr','Twenty-five patients','What happened to 25 patients',610,()=>{const Q=(i,c,st)=>g(70+(i%9)*108,170+Math.floor(i/9)*150,bod({sh:c,pa:'#5b7685',sad:st}),{s:.44});
 return P('ok',seq(20,i=>Q(i,'#8fc7a0'))+T(20,508,'others: no event',{f:29,c:GN2}))+P('ste',seq(4,i=>Q(20+i,'#f0b04a')+ci(70+((20+i)%9)*108+26,350,15,OR,W,3))+T(340,508,'4: stenosis → angioplasty',{f:29,c:OR}))+P('thr',Q(24,'#d9524a',1)+no(70+(24%9)*108+26,350,17)+T(724,508,'1: clot → drugs',{f:29,c:RD}))
 +P('zero',T(20,556,'no deaths, rupture, infection or ectopic calcification|mean follow-up 5.5 years',{f:29}))},
 {ok:['No event in the graft',300,130],ste:['Treated by balloon angioplasty',400,430],thr:['Treated with anticoagulants',720,430],zero:['No deaths, rupture or infection',400,560]});
v('hda','Dialysis access','A graft for the dialysis needle',560,()=>
 p('M20 150Q240 120 460 150Q640 170 760 160Q800 120 850 130Q960 150 984 190Q980 250 880 262Q800 300 740 280Q600 290 460 300Q240 330 20 320Z',u('skn'),'#b57a52',5)+ln('M770 176l70 -26M790 200h110M786 226h96','#b57a52',3,'opacity=".5"')
 +P('av',ln('M20 200Q300 190 700 220','#8e1d26',17)+ln('M20 200Q300 190 700 220','#d9524a',11)+ln('M20 280Q300 272 700 252','#27467f',19)+ln('M20 280Q300 272 700 252','#6c8fd2',13)+T(30,110,'artery',{f:29,c:RD})+T(30,370,'vein',{f:29,c:BL}))
 +P('gra',ln('M560 212Q420 130 330 196T220 274','#a86f0c',26)+ln('M560 212Q420 130 330 196T220 274','#edba4e',18)+T(440,96,'engineered graft joins them',{f:30,c:GO}))
 +P('ned',ln('M396 60L416 156','#6d8089',7)+ln('M300 60L312 196','#6d8089',7)+ln('M396 60V20M300 60V20','#a2222b',10)+T(150,46,'dialysis',{f:29,c:GR}))
 +P('sheet',g(170,470,p('M-110 20Q-50 -40 10 -10T110 -20V20Q50 50 -10 30T-110 60Z','#f3b1ab','#b5493a',4)+seq(5,i=>cell(-76+i*38,12-(i%2)*8,11,{s:i+3})))+T(296,456,'rolled cell sheets,|no scaffold',{f:29,c:CO}))
 +P('allo',g(660,470,tub(-40,0,90,32,u('gol'),'#a86f0c','#fff6df'))+T(740,456,'matrix made by|donor fibroblasts',{f:29,c:GO})),
 {av:['Artery and vein in the forearm',640,218],gra:['Lies under the skin',400,166],ned:['Punctured for hemodialysis',396,90],sheet:['Scaffold-free cell sheets',170,470],allo:['Allogeneic matrix grafts',660,470]});
// ---------- in patients, continued ----------
v('eso','Esophagus','Replacing a long piece of the esophagus',640,()=>{
 const E1=(x,o)=>g(x,0,p('M-150 372Q-80 330 0 356Q80 330 160 372Q80 356 24 372L-24 372Q-80 356 -150 372Z','#c95f4d','#7a2a20',4)+p('M-24 356V376Q-26 400 6 390Q92 356 116 420Q130 512 40 548Q-40 572 -96 540L-92 508Q-34 520 0 490Q-34 440 -24 356Z',u('sto'),'#a85f45',5)+bx(-24,60,48,316,u('sto'),'#a85f45',10,5)+(o||''));
 return P('tum',C(200,42,'cancer',{f:33,c:RD})+E1(200,p('M-34 170Q-10 150 26 168Q44 200 30 250Q0 276 -30 252Q-46 210 -34 170Z','#7b3f4d','#3e1a24',4))+T(20,110,'esophagus',{f:28,c:'#a85f45'})+C(214,604,'stomach',{f:28,c:'#a85f45'}))
 +ar([[372,210],[450,210]],TE,9)
 +P('cei',C(640,42,'implant',{f:33,c:GO})+E1(640,bx(-30,130,60,170,u('gol'),'#a86f0c',8,5)+seq(12,i=>cell(-14+(i%3)*14,148+Math.floor(i/3)*40,8,{s:i+2}))+ln('M-34 130H34M-34 300H34','#7a4fa3',6)))
 +P('fat',T(730,130,'polyurethane tube',{f:29,c:GO})+T(730,166,'+ stem cells from fat',{f:29,c:CO})+seq(5,i=>ci(752+(i%3)*30,200+(i>2?28:0),17,'#fbe08a','#c79a2c',3))+ar([[850,214],[890,214]],CO,6)+spi(936,214,.7,-8,SRC.M))
 +P('one',g(830,560,bod({sh:'#8fb8bd',pa:'#5b7685'}),{s:.6})+T(884,440,'first|patient',{f:29}))+P('ph',T(776,610,'phase I in the US',{f:29,c:BL}))},
 {tum:['Long-segment cancer of the esophagus',200,210],cei:['Cellspan esophageal implant',640,210],fat:['Adipose-derived mesenchymal cells',840,200],one:['One patient so far',830,460],ph:['A phase I trial is underway',870,600]});
v('gut','Why bowel is hard','A hollow tube, but not a simple one',560,()=>
 P('tube',g(170,250,ci(0,0,140,'#d4665a','#7a2a20',5)+seq(28,i=>ln(`M${R(128*Math.cos(i*.2244))} ${R(128*Math.sin(i*.2244))}L${R(138*Math.cos(i*.2244))} ${R(138*Math.sin(i*.2244))}`,'#8c2f24',4))+ci(0,0,112,'#e58a7c','#7a2a20',3)+ci(0,0,96,'#f6cdb9','#c98f78',3)+seq(20,i=>{const a=i*.314;return p(`M${R(94*Math.cos(a-.12))} ${R(94*Math.sin(a-.12))}Q${R(36*Math.cos(a))} ${R(36*Math.sin(a))} ${R(94*Math.cos(a+.12))} ${R(94*Math.sin(a+.12))}Z`,'#f3b1ab','#b5493a',2.5)}))+C(170,440,'bowel, cut across',{f:29}))
 +P('ner',g(420,150,seq(4,i=>ci(-48+i*32,(i%2)*14,12,'#f6e08a','#a5851c',3)+ln(`M${-48+i*32} ${(i%2)*14}l32 ${i%2?-14:14}`,'#a5851c',4))+ln('M-70 6h140','#a5851c',3))+T(510,146,'nerves that|make it move',{f:30,c:'#7a5a08'}))
 +P('mus',g(420,270,seq(3,i=>p(`M-66 ${-16+i*20}Q0 ${-40+i*20} 66 ${-16+i*20}Q0 ${8+i*20} -66 ${-16+i*20}Z`,u('mus'),'#7a2a20',3)))+T(510,266,'two layers|of muscle',{f:30,c:'#8c2f24'}))
 +P('vil',g(420,396,seq(4,i=>p(`M${-66+i*34} 34Q${-64+i*34} -44 ${-50+i*34} -44Q${-36+i*34} -44 ${-34+i*34} 34Z`,'#f3b1ab','#b5493a',4)))+T(510,386,'a lining that|absorbs',{f:30,c:CO}))
 +P('need',bx(724,96,262,118,W,'#a85f45',14,4)+C(855,142,'short bowel',{f:30})+C(855,180,'syndrome',{f:30})+bx(724,240,262,118,W,'#a85f45',14,4)+C(855,286,'Hirschsprung',{f:30})+C(855,324,'disease',{f:30}))
 +P('pre',g(780,440,p('M-34 14Q-36 -14 -6 -16Q16 -18 28 4L36 10Q30 18 14 18H-26Q-34 18 -34 14Z','#d8d2c8','#6d665c',3)+ci(6,-18,8,'#e9c7bd','#6d665c',3)+ci(22,4,2.6,DK),{s:1.3})+C(855,510,'still preclinical',{f:30,c:GR}))+C(430,520,'extra picture: the layers are not described in the book',{f:25,c:GR}),
 {tube:['Many layers in one wall',170,250],ner:['Nerve cells in the wall',420,150],mus:['Muscle in two directions',420,270],vil:['Absorbing lining',420,396],need:['Who is waiting for it',855,150],pre:['No engineered bowel in patients yet',780,440]});
v('solid','Hollow or solid','Why solid organs are harder',560,()=>
 P('hol',C(250,50,'hollow organ',{f:34,c:GN2})+ov(250,250,170,140,'#edba4e','#a86f0c',5)+ov(250,250,128,100,'#f7e8a6','#c9a92c',4)+seq(22,i=>cell(250+149*Math.cos(i*.2856),250+120*Math.sin(i*.2856),13,{s:i+2}))+seq(6,i=>{const a=i*1.047+.3;return ar([[250+214*Math.cos(a),250+184*Math.sin(a)],[250+176*Math.cos(a),250+148*Math.sin(a)]],RD,6)})+C(250,494,'a thin wall: blood is near|every cell',{f:30}))
 +ln('M500 40V520','#cfe4e2',4)
 +P('sol',C(750,50,'solid organ',{f:34,c:RD})+ov(750,250,170,140,'#c98f78','#6d221b',5)+(()=>{let o='';for(let i=0;i<60;i++){const a=i*2.4,r=Math.sqrt(i/60)*.92,x=750+r*158*Math.cos(a),y=250+r*128*Math.sin(a);o+=cell(x,y,13,{s:i%40+2,dead:r<.62})}return o})()+seq(6,i=>{const a=i*1.047+.3;return ar([[750+214*Math.cos(a),250+184*Math.sin(a)],[750+176*Math.cos(a),250+148*Math.sin(a)]],RD,6)})+C(750,494,'thick and full of cells:|the center starves',{f:30})),
 {hol:['A wall only a few cells thick',250,122],sol:['Needs its own network of vessels',750,250]});

v('kmsc','Stem cells for the kidney','Three tries with mesenchymal stem cells',640,()=>{
 const pt=(x,sad)=>g(x,470,bod({sad,sh:'#b9c4c8',pa:'#8d9ba1'}),{s:1.05});
 return [340,664].map(x=>ln(`M${x} 30V590`,'#cfe4e2',4)).join('')
 +P('aki',pt(120,1)+g(126,262,p(HEA,u('hea'),'#6b1f22',7),{s:.28})+g(99,314,kid('#8d8a86','#5d5a56',{v:0}),{s:.22})+g(141,314,kid('#8d8a86','#5d5a56',{v:0}),{s:.22,fx:1})+syr(250,200,150,.6,'#ee9079')+T(16,60,'injected after|heart surgery',{f:30,c:CO})+no(268,330,30)+C(168,530,'no difference',{f:30,c:RD})+C(168,566,'stopped for futility',{f:29,c:RD}))
 +P('fil',pt(424,0)+T(362,60,'cells held inside|the dialysis filter',{f:30,c:CO})+bx(540,150,82,250,'#eef6fa','#5b93b5',18,5)+seq(4,i=>ln(`M${556+i*17} 170V380`,'#a2222b',8)+ln(`M${556+i*17} 170V380`,'#f7c3c8',4))+seq(10,i=>cell(556+(i%4)*17,190+i*20,8,{s:i+2,c:SRC.M,w:2.4}))+ln('M462 280Q500 130 580 130V150M580 400V430Q500 440 466 320','#a2222b',8)+seq(5,i=>go('M580 400V430Q500 440 466 320',sig(0,0,8),2.6,i*.52))+C(502,530,'only their factors',{f:30,c:VI})+C(502,566,'reach the patient',{f:30,c:VI}))
 +P('gel',T(690,60,'carried in|a hydrogel',{f:30,c:CO})+g(790,290,kid())+p(blob(744,300,42,7,.14),'#cdeaf2','#4c8f9c',4,'fill-opacity=".9"')+seq(4,i=>spi(730+(i%2)*26,288+Math.floor(i/2)*24,.34,i*20,SRC.M))+C(832,530,'no clinically|important gain yet',{f:30,c:GR}))},
 {aki:['Acute kidney injury after cardiac surgery',120,314],fil:['Phase I: is it safe?',580,270],gel:['Hydrogel as a delivery vehicle',744,300]},1.1);
v('kown','The one that works','The patient’s own kidney cells',560,()=>
 P('tak',g(130,190,kid())+ln('M20 90L96 160','#6d8089',9)+ln('M20 90L96 160','#dfe7ea',4)+C(130,370,'1. take a few|kidney cells',{f:30,c:CO}))+ar([[250,190],[320,190]],TE,8)
 +P('exp',dish(420,190,84,{in:seq(15,i=>cell(366+(i%5)*27,168+Math.floor(i/5)*20,11,{s:i+2}))})+C(420,370,'2. grow them',{f:30,c:CO}))+ar([[522,190],[592,190]],TE,8)
 +P('mix',syr(670,190,0,.78,'#e8b85a')+seq(3,i=>cell(646+i*14,190,6,{s:i+3}))+C(668,370,'3. mix with|collagen gel',{f:30,c:GO}))+ar([[764,190],[812,190]],TE,8)
 +P('put',g(876,190,kid())+p(blob(846,170,24,7,.14),'#f3d58d','#a86f0c',3)+cell(840,166,8)+cell(854,176,8,{s:7})+C(876,370,'4. put them|back',{f:30,c:GN2}))
 +P('res',bx(130,440,740,84,W,GN2,16,4)+ok(180,482,24)+T(222,493,'kidney function stabilized; now in phase III',{f:30,c:GN2})),
 {tak:['Primary cells from the same patient',130,190],exp:['Expanded',420,190],mix:['Collagen hydrogel',670,190],put:['Inserted back',860,190],res:['The furthest along for the kidney',500,482]});
v('livd','Liver assist','Like dialysis, but for the liver',620,()=>
 P('pt',g(120,560,bod({sh:'#e6d49a',pa:'#8d9ba1',f:'#f3dc94',st:'#a5851c',sad:1}),{s:1.5})+g(112,316,liv('#8a7a5a'),{s:.36})+C(120,606,'liver failure',{f:29,c:'#7a5a08'}))
 +P('dev',bx(420,130,300,190,'#eef6fa','#5b93b5',30,6)+seq(5,i=>ln(`M440 ${160+i*32}H700`,'#a2222b',11)+ln(`M440 ${160+i*32}H700`,'#f7c3c8',6,'class="a-flow" stroke-dasharray="14 12" style="--d:26"'))+seq(20,i=>cell(462+(i%5)*54,176+Math.floor(i/5)*32,10,{s:i+2,c:'#8a5a2a'}))+C(570,100,'extracorporeal device',{f:31,c:BL}))
 +P('loop',ln('M196 270Q260 170 420 200','#27467f',12)+ln('M196 270Q260 170 420 200','#8fb0e6',6,'class="a-flow" stroke-dasharray="14 12" style="--d:26"')+ln('M570 320V400Q560 440 200 330','#a2222b',12)+ln('M570 320V400Q560 440 200 330','#f3a59c',6,'class="a-flow" stroke-dasharray="14 12" style="--d:26"')+T(330,470,'cleaned blood returns',{f:29,c:RD}))
 +P('pig',g(860,210,ov(0,0,74,48,'#f3b9ae','#b5705f',4)+ci(74,-14,32,'#f3b9ae','#b5705f',4)+ov(100,-8,10,13,'#e79a8c','#b5705f',3)+p('M56 -40l6 -20l18 14z','#f3b9ae','#b5705f',3)+ci(78,-22,3.4,DK)+ln('M-44 40v28M-18 46v26M20 46v26M44 40v28','#b5705f',10)+ln('M-74 -8q-18 -10 -8 -22','#b5705f',5))+C(860,320,'cells often|from pigs',{f:29,c:'#8a5a2a'})+ar([[784,210],[728,216]],'#8a5a2a',7))
 +P('res',bx(330,508,656,94,W,RD,16,4)+T(356,546,'animals: some benefit',{f:29,c:GN2})+T(356,584,'humans: no clear benefit in a meta-analysis',{f:29,c:RD})),
 {pt:['A patient in liver failure',112,320],loop:['Blood leaves and comes back',300,200],dev:['Living hepatocytes do the work',570,220],pig:['Often porcine hepatocytes',860,210],res:['The evidence so far',640,560]});
v('mscb','Tried everywhere','Where mesenchymal stem cells have been tried',760,()=>{
 const D=(k,x,y,lx,ly,t,e)=>P(k,ln(`M${x} ${y}L${lx} ${ly}`,MID,3)+ci(x,y,10,OR,W,3)+T(lx+(e?-10:10),ly-(t.split('|').length-1)*16+9,t,{f:28,a:e?'e':undefined}));
 return g(500,740,bod({st:'#a8714a'}),{s:2.38})+ln('M500 178V420','#f1e6c8',7)+g(512,272,p(HEA,u('hea'),'#6b1f22',7),{s:.42})+g(474,344,liv(),{s:.3})+g(470,392,kid(u('kdn'),undefined,{v:0}),{s:.24})+g(532,392,kid(u('kdn'),undefined,{v:0}),{s:.24,fx:1})+p('M476 76Q474 48 500 46Q528 48 526 76Q516 88 500 86Q484 88 476 76Z',u('brn'),'#a35a52',3)
 +D('ner',508,60,640,50,'Parkinson disease|stroke')+D('ner',500,214,700,170,'ALS|spinal cord injury')
 +D('voi',496,174,330,130,'vocal fold injury',1)
 +D('org',516,284,700,262,'heart attack, ischemia|heart failure')+D('org',462,344,330,300,'primary biliary cirrhosis|liver failure',1)+D('org',532,394,700,380,'renal failure')+D('org',500,440,330,420,'uterine injury',1)
 +D('bon',560,590,700,560,'osteoarthritis')+D('bon',454,540,330,540,'fractures',1)
 +D('ski',606,430,730,470,'wound healing')+D('ski',452,736,330,690,'diabetic foot ulcers',1)},
 {ner:['Brain and spinal cord',500,214],voi:['Larynx',496,174],org:['Heart, liver, kidney, uterus',462,344],bon:['Bones and joints',454,540],ski:['Skin and wounds',452,730]});
v('mway','Many routes','Three ways to give them',440,()=>
 P('src',seq(3,i=>g(90,86+i*120,[seq(5,j=>ci(-22+(j%3)*22,-10+(j>2?20:0),13,'#fbe08a','#c79a2c',3)),p('M-34 -8a14 14 0 1 1 14 -14h40a14 14 0 1 1 14 14a14 14 0 1 1 -14 14h-40a14 14 0 1 1 -14 -14z',u('bon'),'#a08a55',3)+bx(-14,-16,28,16,'#c9483c',0,6),p('M0 -34Q24 0 22 12A22 22 0 0 1 -22 12Q-24 0 0 -34Z','#d2433f','#8e1d26',3)][i])+T(150,96+i*120,['fat','bone marrow','blood forming'][i],{f:29}))+T(20,428,'own or donor cells',{f:29,c:GR}))
 +ar([[356,200],[424,200]],TE,8)+spi(500,200,1.1,-8,SRC.M)
 +P('sca',ar([[580,170],[660,100]],TE,7)+lat(680,116,24,3,2,2,{cells:2})+T(800,96,'on a scaffold',{f:29}))
 +P('iv',ar([[584,200],[660,200]],TE,7)+syr(740,204,0,.62,'#ee9079')+T(824,212,'into a vein',{f:29}))
 +P('loc',ar([[580,232],[660,310]],TE,7)+syr(720,300,40,.55,'#ee9079')+p(blob(780,356,34,6,.12),'#e9b39f','#a85f45',4)+T(830,346,'into the|organ',{f:29})),
 {src:['Autologous or allogeneic sources',90,200],sca:['Seeded on scaffolds',716,96],iv:['Injected intravenously',740,204],loc:['Into the compartment or organ',780,356]});
// ---------- challenges ----------
const deep=(x,y,s,rim)=>{const n=Math.max(2,Math.round(s/26)),d=s/n;return bx(x-s/2,y-s/2,s,s,'#fbe6dd','#b5493a',8,4)+seq(n*n,i=>{const a=i%n,b=Math.floor(i/n),m=Math.min(a+.5,b+.5,n-a-.5,n-b-.5)*d;return cell(x-s/2+(a+.5)*d,y-s/2+(b+.5)*d,d*.44,{s:i%37+2,dead:m>rim})})+(s/2>rim+14?bx(x-s/2+rim,y-s/2+rim,s-2*rim,s-2*rim,'none',RD,4,4,'stroke-dasharray="10 8"'):'')};
v('diff','The oxygen limit','Oxygen can walk only a short way',640,()=>
 P('sm',deep(110,280,60,58)+seq(8,i=>{const a=i*.785;return go(`M${R(110+92*Math.cos(a))} ${R(280+92*Math.sin(a))}L${R(110+30*Math.cos(a))} ${R(280+30*Math.sin(a))}`,ci(0,0,7,'#d9f0fb',BL,2.5),1.8,i*.22)})+C(110,520,'tiny:|all alive',{f:30,c:GN2}))
 +P('mid',deep(360,280,116,58)+C(360,520,'at the limit',{f:30,c:OR}))
 +P('big',deep(750,280,330,58)+C(750,520,'thicker and dense:|the core dies',{f:30,c:RD}))
 +P('rim',ln('M585 470H643M585 456V484M643 456V484',TE,5)+T(500,480,'same',{f:28,c:TE})+T(500,60,'the living rim is equally thick every time',{f:29,c:TE,a:'m'}).replace('text-anchor="start"','text-anchor="middle"'))
 +P('num',T(24,620,'diffusion alone: about 0.5 mm³ at most',{f:30,c:RD})),
 {sm:['Oxygen reaches every cell',110,280],mid:['Just enough',360,280],big:['No oxygen in the middle',750,280],rim:['Diffusion depth does not change',614,470],num:['The practical limit',250,612]},.9);
v('por','Why it still works','Porous, not dense, at the start',500,()=>
 P('por',lat(70,340,62,4,3,2,{cells:3})+seq(6,i=>go(`M20 ${190+(i%3)*62}H420`,ci(0,0,8,'#d9f0fb',BL,2.5),2.6,i*.43))+C(230,410,'day one: open pores,|fluid gets in',{f:30,c:GN2}))
 +ar([[450,240],[540,240]],TE,9)+C(495,210,'fills up',{f:28,c:GR})
 +P('den',deep(750,230,290,54)+C(750,430,'later: dense tissue|needs blood vessels',{f:30,c:RD})),
 {por:['A porous scaffold with few cells',200,240],den:['The problem comes back',750,230]},.8);
v('ves','Three solutions','Three ways to bring in blood vessels',600,()=>{const B=(x)=>bx(x-110,200,220,170,'#f3d0c2','#b5493a',18,4)+seq(12,i=>cell(x-78+(i%4)*52,230+Math.floor(i/4)*54,14,{s:i+3}));
 return P('fac',C(165,50,'1. call vessels',{f:33,c:VI})+B(165)+seq(10,i=>sig(80+(i*37)%170,216+(i*53)%140,10))+[[90,470],[165,470],[240,470]].map(([x,y],i)=>ln(`M${x} ${y}Q${x+(i-1)*-10} 420 ${x+[14,0,-14][i]} ${i===1?330:350}`,'#c9483c',9,'pathLength="1" class="a-draw" style="--t:1.8s"')).join('')+ln('M30 474H300','#c9483c',14)+C(165,530,'angiogenic factors',{f:30,c:VI}))
 +P('bed',C(500,50,'2. park it in the body',{f:33,c:GO})+p('M380 210Q420 150 500 170Q590 150 622 220Q636 330 600 420Q500 460 400 420Q366 320 380 210Z','#fbe39a','#c79a2c',5)+B(500).replace(/width="220" height="170"/,'width="220" height="170"')+ln('M392 400Q440 440 500 400T612 392M404 190Q450 210 500 180T604 200','#c9483c',7)+C(500,500,'under the skin or|in the omentum',{f:30,c:GO}))
 +P('pri',C(835,50,'3. print channels',{f:33,c:RD})+B(835)+ln('M700 250H970M700 320H970M790 250V320M880 250V320','#8e1d26',17)+ln('M700 250H970M700 320H970M790 250V320M880 250V320','#e2574f',11)+seq(5,i=>go('M700 250H970',ci(0,0,5,'#8e1019'),1.8,i*.36))+seq(5,i=>go('M700 320H970',ci(0,0,5,'#8e1019'),1.8,i*.36))+C(835,430,'capillary conduits|built in',{f:30,c:RD}))},
 {fac:['New vessels grow in afterward',165,300],bed:['A bed that is rich in vessels',500,300],pri:['Ready-made vessels',835,250]},.6);
v('nasa','The NASA challenge','A prize for living, perfused tissue',500,()=>
 P('ask',g(120,170,p('M0 -110Q46 -60 40 20V60H-40V20Q-46 -60 0 -110Z','#f4f8f9','#6d8089',5)+ci(0,-30,16,'#8fbfdc','#40535b',4)+p('M-40 20L-72 74H-40ZM40 20L72 74H40Z',RD,'#7a1820',4)+p('M-20 60H20L0 120Z','#ffb52e','#d9600f',3))+C(120,360,'NASA: make tissue|with vessels',{f:29}))+ar([[230,180],[310,180]],TE,8)
 +P('win',bx(360,80,250,200,'#8a4a36','#4d1a12',22,5)+seq(20,i=>cell(388+(i%5)*49,106+Math.floor(i/5)*49,15,{s:i+2,c:'#8a5a2a'}))+[130,180,230].map(y=>ln(`M330 ${y}H640`,'#8e1d26',14)+ln(`M330 ${y}H640`,'#e2574f',9,'class="a-flow" stroke-dasharray="16 12" style="--d:28"')).join('')+C(485,360,'bioprinted, perfused|human liver cells',{f:29,c:CO}))+ar([[660,180],[730,180]],TE,8)
 +P('day',bx(760,84,200,190,W,RD,16,5)+bx(760,84,200,50,RD,0,14)+C(860,122,'days alive',{f:28,c:W})+C(860,228,'30',{f:88,c:DK})+C(860,360,'first and second|place',{f:29})),
 {ask:['A public challenge',120,170],win:['Both winners used bioprinting',485,180],day:['Kept alive for 30 days',860,200]});
v('fda','No box fits','Which rules apply?',520,()=>{const bxs=[['pharmaceutical',BL,g(0,0,bx(-34,-15,68,30,W,BL,15,4)+p('M0 -15H19Q34 -15 34 0Q34 15 19 15H0Z','#8fb0e6',0))],['device','#6d8089',g(0,0,ci(0,0,30,u('ste'),'#6d8089',4)+ln('M-14 0h28M0 -14v28','#6d8089',5))],['biologic',GN2,g(0,0,ln('M0 28V4L-20 -22M0 4L20 -22',GN2,9)+ln('M-30 -12L-14 -28M30 -12L14 -28',GN2,6))]];
 return P('it',C(190,60,'one product',{f:33})+lat(110,270,48,3,3,2,{cells:2})+seq(6,i=>sig(130+i*24,130+(i%3)*50,11)))
 +P('three',C(190,330,'material + cells',{f:30,c:GO})+C(190,368,'+ growth factors',{f:30,c:VI}))
 +P('box',bxs.map(([n,c,ic],i)=>ar([[330,220],[540,96+i*150]],'#9aa7ab',5,{d:1})+p(`M560 ${46+i*150}H960V${148+i*150}H560Z`,W,c,5)+g(620,97+i*150,ic)+T(676,108+i*150,n,{f:32,c})+no(536,97+i*150,24)).join(''))
 +P('new',C(500,498,'new standards and approval pathways are needed',{f:30,c:TE}))},
 {it:['A regenerative product',190,200],three:['It is three things at once',190,340],box:['None of the three categories fits',620,250],new:['A regulatory conundrum',500,490]});
v('short','What is missing','Seven gaps between the bench and the factory',640,()=>{const S=[['exp','hard to grow|enough cells',seq(6,i=>cell(-22+(i%3)*22,-12+Math.floor(i/3)*24,12,{s:i+2}))],['mon','no automatic|monitoring',bx(-40,-28,80,54,u('scr'),'#40535b',6,4)+ln('M-28 2h14l8 -14l10 26l8 -12h16','#7fe0b0',4)],['cost','high cost',seq(4,i=>ov(0,20-i*12,32,11,'#f1cf5a','#94620a',3))],['qc','weak quality|control',ci(-6,-6,24,'#e6f2f8','#40535b',6)+ln('M12 12L34 34','#40535b',9)],['aut','little|automation',ln('M-30 30H0M-16 30V4L10 -20L30 -4','#d9600f',11)+ci(-16,4,7,W,'#8a3d08',3)+ci(10,-20,7,W,'#8a3d08',3)+ln('M30 -4l12 -2M30 -4l2 12','#8a3d08',5)],['open','no closed,|modular systems',bx(-34,-16,68,44,'#e6f2f8','#6d8089',6,4)+ln('M-34 -16L-10 -40H52','#6d8089',5)+ci(4,6,9,'#8fc46a','#33561f',3)],['std','no standards',bx(-42,-14,84,28,'#f3d58d','#a86f0c',4,4)+ln('M-28 -14v12M-14 -14v8M0 -14v12M14 -14v8M28 -14v12','#a86f0c',3)]];
 return S.map(([k,t,ic],i)=>{const x=i<4?130+i*247:252+(i-4)*248,y=i<4?120:400;return P(k,ci(x,y,66,W,'#c98f78',5)+g(x,y,ic)+C(x,y+106,t,{f:30}))}).join('')},
 {exp:['Cell expansion',130,120],mon:['Biosensors are missing',377,120],cost:['Expensive',624,120],qc:['Quality control',871,120],aut:['Automation',252,400],open:['Systems are open to the air',500,400],std:['Everyone does it differently',748,400]});
// ---------- Table 50.2: a factory line ----------
const belt=(y)=>bx(20,y,960,20,'#40535b','#1f2b30',10,3)+seq(16,i=>ci(50+i*60,y+10,7,'#8b9aa1'));
v('line','The future factory','Seven parts of one closed factory',700,()=>{const S=[['sys','whole system',jar(-40,-34,80,76,{lv:.7,in:seq(4,i=>cell(-16+(i%2)*30,8+Math.floor(i/2)*18,8,{s:i+2}))})],['med','defined media',p('M-14 -44H14V-18L36 34Q38 44 28 44H-28Q-38 44 -36 34L-14 -18Z','#f4fafb','#7f979f',4)+p('M-22 6H22L33 34Q34 41 27 41H-27Q-34 41 -33 34Z','#e6a4c4',0)],['sup','supply chain',bx(-44,-24,54,44,'#dcebf6','#40535b',4,4)+p('M10 -10H32L44 6V20H10Z','#8fb0e6','#40535b',4)+ci(-26,24,10,DK,W,3)+ci(26,24,10,DK,W,3)+ln('M-17 -14v24M-27 -8l20 12M-7 -8l-20 12',BL,3)],['sen','biosensing',ln('M0 -44V10','#6d8089',9)+ci(0,20,13,'#e2574f','#6d8089',4)+[20,32,44].map(r=>ln(`M${-r*.8} ${20-r*.6}A${r} ${r} 0 0 0 ${-r*.8} ${20+r*.6}M${r*.8} ${20-r*.6}A${r} ${r} 0 0 1 ${r*.8} ${20+r*.6}`,TE,4)).join('')],['qc','quality control',ci(-8,-8,28,'#e6f2f8','#40535b',6)+cell(-8,-8,14,{s:4})+ln('M14 14L38 38','#40535b',10)],['pat','patient-specific',g(0,46,bod({sh:'#8fb8bd',pa:'#5b7685'}),{s:.32})],['cel','cell expansion',seq(12,i=>cell(-33+(i%4)*22,-24+Math.floor(i/4)*24,11,{s:i+2}))]];
 return S.map(([k,n,ic],i)=>{const x=i<4?130+i*247:252+(i-4)*248,y=i<4?130:440;return P(k,bx(x-84,y-76,168,140,W,MID,18,4)+g(x,y-6,ic)+C(x,y+112,n,{f:30}))}).join('')+belt(272)+belt(582)+C(500,672,'the areas that need work, on one production line',{f:28,c:GR})},
 {sys:['Fully integrated manufacturing',130,130],med:['Xeno-free defined media',377,130],sup:['Shipping and storage',624,130],sen:['Biosensing systems',871,130],qc:['Checks that destroy nothing',252,440],pat:['Automated, for one patient',500,440],cel:['Cell and tissue expansion',748,440]});
v('sysm','One closed box','From cells to vial without opening the lid',560,()=>
 bx(24,70,952,330,'#eef6f8',TE,30,7)+C(500,50,'closed, sterile, automated',{f:32,c:TE})
 +P('mod',jar(70,170,130,160,{in:seq(8,i=>cell(100+(i%4)*24,268+Math.floor(i/4)*26,10,{s:i+2}))})+C(135,376,'expand',{f:29}))+ar([[218,250],[268,250]],TE,7)
 +P('pas',seq(3,j=>bx(292,180+j*46,150,38,['#f7d3c6','#e4e8fa','#dcefe0'][j],['#b5493a',SRC.I,GN2][j],8,3)+seq(4,i=>cell(316+i*34,199+j*46,11,{s:i+j+2,c:['#b5493a',SRC.I,GN2][j]})))+C(368,376,'layer cell types',{f:29}))+ar([[458,250],[506,250]],TE,7)
 +P('feed',bx(530,166,170,110,u('scr'),'#40535b',12,5)+ln('M548 240Q580 180 610 216T684 196','#ffd23f',6)+T(546,204,'glucose',{f:26,c:'#ffd23f'})+ar([[616,340],[616,292]],OR,8)+C(616,376,'feed on demand',{f:29}))+ar([[716,250],[760,250]],TE,7)
 +P('fill',seq(3,i=>g(806+i*58,250,p('M-13 -44H13V-30H22V46H-22V-30H-13Z','#f4fafb','#7f979f',4)+bx(-19,-6,38,48,'#f4b3bf',0,3)+bx(-15,-54,30,14,'#8b9aa1','#40535b',3,3)))+C(864,376,'purify and fill',{f:29}))
 +P('big',ar([[120,440],[880,440]],OR,9)+C(500,490,'the same line, scaled up from small to mass production',{f:30,c:OR})),
 {mod:['Modules for expansion and retrieval',135,260],pas:['Several cell types in one system',368,250],feed:['Glucose is measured, food is adjusted',616,220],fill:['Purification, formulation, vial fill',864,250],big:['Off the shelf and easy to upscale',500,440]});
v('medm','Food and travel','Media without animals, cells that travel',560,()=>
 P('xeno',g(120,150,ov(0,0,62,42,'#efe6da','#6d665c',4)+ci(-62,-20,26,'#efe6da','#6d665c',4)+ci(-70,-26,3.4,DK)+ln('M-40 34v34M-14 40v30M18 40v30M42 34v34','#6d665c',9)+ov(12,-8,18,12,'#6d665c'))+no(180,86,30)+C(130,280,'no animal|serum',{f:30,c:RD}))+ar([[230,150],[300,150]],TE,8)
 +P('syn',g(390,150,p('M-24 -76H24V-34L66 56Q70 74 52 74H-52Q-70 74 -66 56L-24 -34Z','#f4fafb','#7f979f',5)+p('M-40 10H40L61 57Q63 69 51 69H-51Q-63 69 -61 57Z','#e6a4c4',0)+seq(6,i=>sig(-32+(i%3)*32,32+Math.floor(i/3)*22,8)))+C(390,280,'synthetic, defined|“basal” medium',{f:30,c:'#a3456a'}))
 +ln('M560 60V500','#cfe4e2',4)
 +P('liq',g(690,150,p('M-18 -70H18V-50H34V66H-34V-50H-18Z','#f4fafb','#7f979f',5)+bx(-30,-14,60,76,'#f4b3bf',0,3)+ci(44,-40,28,W,DK,5)+ln('M44 -40V-58M44 -40H58',DK,4))+C(690,280,'keeps longer|as a liquid',{f:30}))
 +P('frz',g(880,150,p('M-18 -70H18V-50H34V66H-34V-50H-18Z','#eaf6fb','#6f9bb3',5)+seq(3,i=>g(0,-24+i*32,ln('M0 -14V14M-12 -7L12 7M12 -7L-12 7',BL,4))))+C(880,280,'freeze-dried',{f:30,c:BL}))
 +P('shp',g(784,420,bx(-110,-54,130,90,'#dcebf6','#40535b',6,5)+p('M20 -26H70L100 8V36H20Z','#8fb0e6','#40535b',5)+ci(-64,44,20,DK,W,5)+ci(62,44,20,DK,W,5)+spi(-46,-10,.9,-6,SRC.M))+C(784,520,'ship living stem cells',{f:30})),
 {xeno:['Xeno-free',120,150],syn:['Universal, synthetic serum substitutes',390,170],liq:['Liquid storage stability',690,150],frz:['Better freeze drying',880,150],shp:['Platform technologies for shipping',740,410]});
v('senm','Eyes on the culture','See everything, destroy nothing',620,()=>
 jar(360,130,280,330,{lv:.78,in:seq(28,i=>cell(398+(i%7)*34,270+Math.floor(i/7)*42,14,{s:i+2}))})+ln('M430 106V330M570 106V360','#6d8089',9)+ci(430,336,12,'#5b93b5','#40535b',3)+ci(570,366,12,OR,'#40535b',3)
 +P('gas',ln('M430 336H310','#5b93b5',4)+bx(20,276,290,120,W,'#5b93b5',14,4)+T(40,322,'O₂, CO₂, pH,',{f:30,c:BL})+T(40,360,'osmolarity, K⁺',{f:30,c:BL}))
 +P('met',ln('M570 366H690',OR,4)+bx(690,306,292,120,W,OR,14,4)+T(708,352,'glucose, lactate,',{f:30,c:OR})+T(708,390,'ammonia',{f:30,c:OR}))
 +P('gf',ln('M400 210L310 150',VI,4)+bx(20,90,290,110,W,VI,14,4)+T(40,134,'growth factors',{f:30,c:VI})+seq(5,i=>sig(56+i*34,168,11)))
 +P('state',ln('M610 230L690 160',GN2,4)+bx(690,90,292,150,W,GN2,14,4)+T(708,132,'cell density',{f:30,c:GN2})+T(708,170,'phenotype, live',{f:30,c:GN2})+cell(730,206,13,{c:SRC.M})+cell(764,206,13,{s:7,c:SRC.M})+ok(810,206,14))
 +P('soft',g(500,540,bx(-90,-46,180,80,u('scr'),'#40535b',10,5)+seq(5,i=>cell(-60+i*30,-6,12,{s:i+3})+bx(-74+i*30,-20,28,28,'none','#7fe0b0',2,2.5)))+T(610,540,'software counts and|recognizes cells',{f:29,c:GR}))
 +P('one',T(20,470,'no single check|suits every therapy',{f:29,c:RD})),
 {gas:['Better oxygen sensors',430,336],met:['Glucose, lactate and ammonia',570,366],gf:['Growth factor sensors',160,160],state:['Density and phenotype in real time',830,160],soft:['Microscope with software',500,530],one:['Too divergent for one solution',150,470]});
v('patm','One patient or thousands','Scale out or scale up',560,()=>
 P('pat',C(250,50,'scale out: one line each',{f:32,c:TE})+seq(3,i=>g(80,190+i*120,bod({sh:['#8fb8bd','#f0b04a','#b9a3d9'][i],pa:'#5b7685'}),{s:.34})+ar([[130,150+i*120],[196,150+i*120]],TE,6)+jar(220,120+i*120,70,72,{lv:.7,in:seq(3,j=>cell(238+j*17,166+i*120,8,{s:j+2}))})+ar([[310,150+i*120],[370,150+i*120]],TE,6)+lat(384,178+i*120,18,3,2,1,{cells:1,w:2.6})))
 +P('disp',C(250,480,'single-use, standard parts',{f:30,c:GR})+C(250,518,'sensors that spot contamination',{f:29,c:GR}))
 +ln('M500 40V530','#cfe4e2',4)
 +P('big',C(750,50,'scale up: one big batch',{f:32,c:OR})+jar(600,130,300,250,{lv:.76,in:seq(40,i=>cell(626+(i%10)*28,214+Math.floor(i/10)*40,12,{s:i%37+2}))})+C(750,440,'high-density culture,|cells floating or attached',{f:30,c:OR})),
 {pat:['Autologous therapy',250,280],disp:['Disposable bioreactors and sensors',250,490],big:['One system for small and large needs',750,300]});
v('end','A long road','Where the field stands',560,()=>
 p('M0 470Q200 380 420 400Q640 420 760 290Q860 190 1000 160V560H0Z','#dfeee6',0)+ln('M40 500Q230 420 430 440Q650 450 780 330Q860 250 960 220','#b9c4c0',44)+ln('M40 500Q230 420 430 440Q650 450 780 330Q860 250 960 220',W,4,'stroke-dasharray="20 16"')
 +P('done',g(130,440,bod({sh:'#8fb8bd',pa:'#5b7685'}),{s:.5})+ci(230,330,42,W,GO,4)+g(230,330,ORG.ski,{s:.8})+ci(330,310,42,W,GN2,4)+g(330,310,ORG.bla,{s:.8})+ci(430,316,42,W,GN2,4)+g(430,316,ORG.ves,{s:.8})+C(300,244,'already in patients',{f:30,c:GN2}))
 +P('now',g(600,436,bod({sh:'#2f8f86',pa:'#2f8f86',hair:'#1f6f68'}),{s:.62})+C(606,184,'the surgeon,|there from the start',{f:30,c:TE}))
 +P('goal',bx(800,40,180,150,W,TE,12,5)+[0,1].map(i=>ln(`M810 ${106+i*70}H970`,'#8b9aa1',5)).join('')+g(840,74,kid(u('kdn'),undefined,{v:0}),{s:.32})+g(892,76,liv(),{s:.17})+g(944,76,p(HEA,u('hea'),'#6b1f22',7),{s:.3})+g(846,144,p(BLA,u('bla'),'#a85f45',7),{s:.3})+g(906,144,lungs(),{s:.2})+E(990,232,'off-the-shelf organs',{f:28})),
 {done:['Therapies already in use',330,310],now:['Surgeons stay critical',600,330],goal:['Still a long way off',890,110]});
// ---------- lessons ----------
topics.one={views:["recipe"],text:[
 ['b',BI('{recipe:cell}เอาเซลล์ที่มีชีวิต {recipe:scaf}ให้โครงสำหรับเกาะและโต {recipe:sig}แล้วใช้สัญญาณนำทาง นี่คือสูตรพื้นฐานของทั้งบท','{recipe:cell}Take living cells, {recipe:scaf}give them a frame to grow on, {recipe:sig}and guide them with signals. That is the basic recipe of this chapter.')],
 ['n',BI('{recipe:train}หลายชิ้นต้องฝึกใน bioreactor ซึ่งเป็นเครื่องที่เลียนแบบร่างกายก่อน {recipe:body}แล้วจึงผ่าตัดใส่ผู้ป่วย','{recipe:train}Many constructs are first trained in a bioreactor, a machine that imitates the body, {recipe:body}and only then are they implanted.')],
 ['n',BI('{recipe:own}เซลล์มักมาจากผู้ป่วยคนเดิม วงจรจึงเริ่มและจบที่คนคนเดียว','{recipe:own}The cells often come from the same patient, so the loop begins and ends with one person.')]]};src.one=1;
topics.def={views:["three", "nest"],text:[
 ['b',BI('{three:dam}Regenerative medicine พัฒนาวิธีช่วยเนื้อเยื่อที่เสียหายหรือเป็นโรค {three:grow}ให้งอกใหม่ {three:fix}ซ่อมแซม {three:swap}หรือแทนที่','{three:dam}Regenerative medicine develops ways to help damaged or diseased tissue: {three:grow}regrow it, {three:fix}repair it, {three:swap}or replace it.')],
 ['n',BI('{nest:fld}สาขานี้รวม {nest:stem}stem cell ที่ใช้รักษา {nest:eng}tissue engineering {nest:art}และการสร้างอวัยวะเทียม','{nest:fld}The field includes {nest:stem}therapeutic stem cells, {nest:eng}tissue engineering, {nest:art}and the production of artificial organs.')],
 ['b',BI('{nest:eng}ดังนั้น tissue engineering เป็นเพียงส่วนหนึ่ง โดยทั่วไปคือการรวมแหล่งเซลล์กับ scaffold สามมิติ เพื่อสร้างเนื้อเยื่อหรืออวัยวะ','{nest:eng}So tissue engineering is only one part of it. It typically combines a cell source with a three-dimensional scaffold to build a tissue or an organ.')]]};src.def=1;
topics.field={views:["venn"],text:[
 ['b',BI('{venn:fld}สาขานี้มีรากมาจากศัลยศาสตร์ แต่ต้องใช้คนหลายสาขา','{venn:fld}The field has its roots in surgery, but it needs many kinds of people.')],
 ['n',BI('{venn:bio}นักชีววิทยาเซลล์นำความรู้เรื่อง stem cell สรีรวิทยา และพยาธิวิทยา {venn:mat}นักวัสดุศาสตร์นำวัสดุสังเคราะห์ วัสดุธรรมชาติ วัสดุปรับผิว และ smart material','{venn:bio}Cell biologists bring stem cells, physiology and pathology. {venn:mat}Material scientists bring synthetic, natural, surface-modified and smart materials.')],
 ['n',BI('{venn:eng}วิศวกร ศัลยแพทย์ และอายุรแพทย์นำการเขียนโปรแกรม ระบบอัตโนมัติ การผลิต และรู้ว่าผู้ป่วยต้องการอะไร','{venn:eng}Engineers, surgeons and physicians bring computer programming, automation and manufacturing, and they know what patients need.')],
 ['b',BI('{venn:mid}การรักษาที่ใช้ได้จริงเกิดตรงที่ทั้งสามวงซ้อนกัน','{venn:mid}A usable treatment appears only where all three overlap.')],
 ['n',BI('{venn:fld}สรีรวิทยา พันธุศาสตร์ ชีวเคมี สัตวแพทยศาสตร์ และวิทยาการคอมพิวเตอร์ก็มีส่วนร่วม','{venn:fld}Physiology, genetics, biochemistry, veterinary medicine and computer science also contribute.')]]};src.field='Figure 50.1';
topics.hist={views:["hist"],text:[
 ['b',BI('{hist:book}เรื่องฝั่งศัลยกรรมเริ่มในปี 1938 เมื่อ Alexis Carrel กับ Charles Lindbergh ตีพิมพ์ The Culture of Organs','{hist:book}The surgical story starts in 1938, when Alexis Carrel and Charles Lindbergh published The Culture of Organs.')],
 ['n',BI('{hist:burn}ปลายทศวรรษ 1960s ศัลยแพทย์ John Burke ทำงานกับวิศวกรและนักชีววิทยาเซลล์ เพื่อสร้างผิวหนังชั่วคราวสำหรับแผลไหม้ขนาดใหญ่','{hist:burn}In the late 1960s the surgeon John Burke worked with engineers and cell biologists on temporary skin for large burns.')],
 ['n',BI('{hist:poly}ในทศวรรษ 1980s เริ่มใช้ polymer ที่ย่อยสลายได้มาหยอดเซลล์ {hist:ten}ภายในปี 1981 Burke รักษาผู้ป่วยด้วยหนังแท้ทดแทนไปแล้ว 10 คน','{hist:poly}In the 1980s biodegradable polymers were introduced for seeding cells. {hist:ten}By 1981 Burke had treated 10 patients with his dermal replacement.')],
 ['n',BI('{hist:blad}ปี 1999 ฝังกระเพาะปัสสาวะที่สร้างขึ้นเป็นครั้งแรก {hist:ips}ปี 2006 และ 2007 พบว่าเซลล์ผู้ใหญ่ย้อนกลับเป็น stem cell ได้','{hist:blad}In 1999 the first engineered bladders were implanted. {hist:ips}In 2006 and 2007 came the discovery that adult cells can be turned back into stem cells.')]]};src.hist=1;
topics.cost={views:["cost"],text:[
 ['b',BI('{cost:kid}อวัยวะล้มเหลวเรื้อรังใช้เงินมาก ในสหรัฐ ไตวายใช้ $215 billion ต่อปี {cost:hea}และหัวใจล้มเหลวใช้ถึง $81 billion','{cost:kid}Chronic organ failure is expensive. In the United States kidney failure costs $215 billion a year {cost:hea}and heart failure up to $81 billion.')],
 ['n',BI('{cost:kid}ทั้งสองโรคพบบ่อย ในเล่มพิมพ์ความชุกของไตวายไว้ 6.9 ล้านคน {cost:hea}และหัวใจล้มเหลว 807,920 คน แต่ตัวเลขสองตัวนี้น่าจะสลับกัน','{cost:kid}Both are common. The book prints a prevalence of 6.9 million for kidney failure {cost:hea}and 807,920 for heart failure, but these two numbers are probably exchanged.')],
 ['n',BI('{cost:gut}Intestinal failure เพิ่มขึ้นมาเป็นเพียงเส้นบาง ๆ ในสเกลนี้','{cost:gut}Intestinal failure adds only a thin line at this scale.')],
 ['n',BI('{cost:mkt}ตลาด regenerative medicine ทั้งหมดมีมูลค่าราว $9.8 billion ในปี 2021 {cost:gap}ช่องว่างจึงเท่ากับ $287.9 billion','{cost:mkt}The whole regenerative medicine market was worth about $9.8 billion in 2021. {cost:gap}The gap is $287.9 billion.')],
 ['b',BI('{cost:gap}ช่องว่างนี้คือโอกาสที่ยังไม่ได้ใช้ ทั้งเรื่องประหยัดเงินและเรื่องตลาด','{cost:gap}That gap is the untapped potential, both to save money and to build a market.')]]};src.cost='Figure 50.2';
topics.market={views:["grow"],text:[
 ['b',BI('{grow:a}ประเมินว่าตลาดมีมูลค่า $9.8 billion ในปี 2021 {grow:b}และคาดว่าจะถึง $37.92 billion ภายในปี 2030','{grow:a}The market was estimated at $9.8 billion in 2021 {grow:b}and is expected to reach $37.92 billion by 2030.')],
 ['n',BI('{grow:r}คิดเป็นการโตแบบทบต้น 16.2% ต่อปี แต่ละปีโตต่อจากปีก่อน แท่งจึงสูงขึ้นเร็วขึ้นเรื่อย ๆ','{grow:r}That is a compound growth of 16.2% a year: each year grows on top of the year before, so the bars rise faster and faster.')]]};src.market=1;
topics.need={views:["queue", "self"],text:[
 ['b',BI('{queue:got}เมื่ออวัยวะล้มเหลว การปลูกถ่ายเป็น gold standard ในกรณีส่วนใหญ่ {queue:few}แต่อวัยวะมีไม่พอ','{queue:got}For organ failure, transplant has in most cases become the gold standard. {queue:few}But there are not enough organs.')],
 ['n',BI('{queue:wait}ความขาดแคลนนี้คือแรงผลักดันหลักของการพัฒนา regenerative medicine','{queue:wait}This shortage is the main reason regenerative medicine was developed.')],
 ['n',BI('{self:don}อวัยวะของคนอื่นเป็นสิ่งแปลกปลอม {self:drug}ผู้ป่วยจึงต้องกินยากดภูมิคุ้มกันตลอดชีวิต','{self:don}A donor organ is foreign to the body, {self:drug}so the patient takes immunosuppression for life.')],
 ['b',BI('{self:own}ถ้าเนื้อเยื่อใหม่ทำจากเซลล์หรือ DNA ของผู้ป่วยเอง {self:free}อาจไม่ต้องใช้ยาเหล่านี้ และค่าใช้จ่ายระยะยาวก็ลดลง','{self:own}If the new tissue is made from the patient’s own cells or DNA, {self:free}those drugs may not be needed, which lowers long-term cost.')],
 ['n',BI('{self:own}ดังนั้นแม้การรักษาจะแพง แต่ถ้าคุมโรคเรื้อรังได้ ค่าใช้จ่ายรวมอาจลดลง','{self:own}So even an expensive treatment may cost less overall, if it controls a chronic disease.')]]};src.need=1;
topics.pot={views:["pot"],text:[
 ['b',BI('{pot:self}Stem cell ทำได้สองอย่าง คือเพิ่มจำนวนตัวเอง {pot:diff}และเปลี่ยนเป็นเซลล์ชนิดอื่น','{pot:self}A stem cell can do two things. It can copy itself, {pot:diff}and it can turn into another kind of cell.')],
 ['n',BI('{pot:diff}เนื้อเยื่อทั้งร่างกายมาจาก germ layer สามชั้น ได้แก่ {pot:ecto}ectoderm {pot:meso}mesoderm {pot:endo}และ endoderm','{pot:diff}All tissues of the body come from three germ layers: {pot:ecto}ectoderm, {pot:meso}mesoderm {pot:endo}and endoderm.')],
 ['b',BI('{pot:diff}ยิ่งไปได้หลายชั้น เซลล์ยิ่งมีศักยภาพสูง {pot:self}ยิ่งเพิ่มจำนวนตัวเองได้นาน ก็ยิ่งเลี้ยงให้ได้จำนวนพอได้ง่าย','{pot:diff}The more layers a cell can still reach, the more powerful it is. {pot:self}The longer it can copy itself, the easier it is to grow enough cells.')]]};src.pot=1;
topics.esc={views:["esc"],text:[
 ['b',BI('{esc:egg}Embryonic stem cells หรือ ESCs มาจากไข่ที่ปฏิสนธิแล้ว {esc:any}เพิ่มจำนวนตัวเองได้ และเป็นได้ทั้งสาม germ layer','{esc:egg}Embryonic stem cells, or ESCs, are derived from fertilized eggs. {esc:any}They renew themselves and can become any of the three germ layers.')],
 ['n',BI('{esc:emb}ไข่ที่ปฏิสนธิแบ่งตัวเป็น embryo ระยะแรก {esc:ec}แล้วเลี้ยง stem cell จากตรงนั้น','{esc:emb}The fertilized egg divides into an early embryo, {esc:ec}and the stem cells are grown from it.')],
 ['b',BI('{esc:ter}ศักยภาพเดียวกันนี้ก็เป็นอันตราย ในร่างกายมักเกิด teratoma {esc:eth}และที่มาของเซลล์ทำให้ยังมีข้อถกเถียงทางจริยธรรม','{esc:ter}The same power is also the danger. In the body they tend to form teratomas, {esc:eth}and their origin keeps an ethical debate alive.')]]};src.esc=1;
topics.ips={views:["ips"],text:[
 ['b',BI('{ips:ad}เริ่มจากเซลล์ผู้ใหญ่ธรรมดา {ips:tf}ใส่ transcription factor ไม่กี่ตัว เช่น Oct-3/4, Sox2, Klf4 และ c-Myc {ips:back}เซลล์จะย้อนกลับไปอยู่ในสภาพ embryonic','{ips:ad}Start with an ordinary adult cell, {ips:tf}add a few transcription factors such as Oct-3/4, Sox2, Klf4 and c-Myc, {ips:back}and the cell goes back to an embryonic state.')],
 ['n',BI('{ips:when}Yamanaka กับ Takahashi ทำได้ในหนูปี 2006 และในคนปี 2007','{ips:when}Yamanaka and Takahashi showed this in mice in 2006 and in humans in 2007.')],
 ['b',BI('{ips:ip}iPSCs มีพฤติกรรมคล้าย ESCs {ips:eth}โดยไม่มีข้อถกเถียงทางจริยธรรม {ips:tum}แต่ยังมีแนวโน้มเกิดเนื้องอกในร่างกาย','{ips:ip}iPSCs behave much like ESCs, {ips:eth}without the ethical controversy. {ips:tum}Unfortunately they still tend to form tumors in the body.')]]};src.ips=1;
topics.afs={views:["afs", "afm"],text:[
 ['b',BI('{afs:sac}น้ำคร่ำ {afs:pla}และรกมี stem cell {afs:all3}ที่ยังเป็นได้ทั้งสาม germ layer เรียกว่า highly multipotent','{afs:sac}Amniotic fluid {afs:pla}and the placenta contain stem cells {afs:all3}that can still reach all three germ layers. They are called highly multipotent.')],
 ['n',BI('{afs:tel}เซลล์เหล่านี้รักษาความยาว telomere ซึ่งเป็นปลอกปลายโครโมโซมไว้ได้ จึงเพิ่มจำนวนตัวเองต่อไปได้','{afs:tel}They keep the length of their telomeres, the caps at the ends of the chromosomes, so they can go on renewing themselves.')],
 ['b',BI('{afs:saf}ต่างจาก ESCs และ iPSCs ตรงที่ไม่เกิดเนื้องอกหลังฝังในร่างกาย','{afs:saf}Unlike ESCs and iPSCs, they do not form tumors after implantation.')],
 ['n',BI('{afm:am}ในน้ำคร่ำยังมี mesenchymal stem cell ด้วย เป็นเนื้อเยื่อสาย mesoderm ได้ และ reprogram เป็น iPSCs ได้มากกว่าและเร็วกว่า {afm:fb}เซลล์ผู้ใหญ่เต็มที่ เช่น fibroblast','{afm:am}The fluid also holds mesenchymal stem cells. They form mesodermal tissues, and they can be reprogrammed into iPSCs with a higher capacity and faster {afm:fb}than fully adult cells such as fibroblasts.')]]};src.afs=1;
topics.msc={views:["msc"],text:[
 ['b',BI('{msc:tis}Mesenchymal stem cells หรือ MSCs แยกได้จากไขกระดูก ไขมัน กล้ามเนื้อ ผิวหนัง periosteum เอ็น และเนื้อเยื่อประสาท','{msc:tis}Mesenchymal stem cells, or MSCs, can be isolated from bone marrow, fat, muscle, skin, periosteum, tendon and neural tissue.')],
 ['n',BI('{msc:per}ทำไมพบได้หลายที่ เชื่อว่ามาจาก pericyte {msc:cap}ซึ่งเป็นเซลล์ที่อยู่ชิดหลอดเลือดขนาดเล็กที่สุด','{msc:per}Why so many places? They are thought to come from pericytes, {msc:cap}cells that sit close to the smallest blood vessels.')],
 ['b',BI('{msc:cap}เนื้อเยื่อที่มีหลอดเลือดเล็กย่อมมี pericyte {msc:out}เนื้อเยื่อเกือบทุกชนิดจึงให้ MSCs ได้','{msc:cap}Every tissue with small vessels has pericytes, {msc:out}so almost every tissue can give MSCs.')],
 ['n',BI('{msc:out}มักเรียกง่าย ๆ ว่า adult stem cells','{msc:out}They are often simply called adult stem cells.')]]};src.msc=1;
topics.mlim={views:["lin", "hay"],text:[
 ['b',BI('{lin:m}MSCs อยู่ใน germ layer เดียวคือ mesoderm {lin:mus}เป็นกล้ามเนื้อ {lin:bon}กระดูก {lin:car}และกระดูกอ่อนได้','{lin:m}MSCs stay within one germ layer, the mesoderm. {lin:mus}They can become muscle, {lin:bon}bone {lin:car}and cartilage.')],
 ['b',BI('{hay:up}และแบ่งตัวไปตลอดไม่ได้ {hay:stop}เพราะอยู่ใต้ Hayflick’s limit คือเพิ่มจำนวนได้เพียงราว 40 รอบ','{hay:up}They also cannot divide forever. {hay:stop}They obey Hayflick’s limit of only about 40 population doublings.')],
 ['n',BI('{hay:start}การเพิ่มจำนวนในห้องแล็บแต่ละรอบใช้โควตานี้ไป {hay:stop}การเลี้ยงให้ได้จำนวนมากจึงมีเพดาน','{hay:start}Each doubling in the laboratory uses up part of this allowance, {hay:stop}so growing large numbers has a ceiling.')]]};src.mlim=1;
topics.msec={views:["sec"],text:[
 ['b',BI('{sec:rel}MSCs ทำงานเหมือนร้านยาเล็ก ๆ คือหลั่งสาร {sec:calm}ที่โดยรวมต้านการอักเสบ และสร้างสภาพแวดล้อมที่ดีต่อการหาย','{sec:rel}MSCs also work like a small drugstore. They release factors {sec:calm}that are overall anti-inflammatory and create a good environment for healing.')],
 ['n',BI('{sec:put}หลังฉีด {sec:gone}เซลล์ถูกกำจัดออกจากร่างกายภายในไม่กี่วัน จึงไม่ได้อยู่เป็นเนื้อเยื่อใหม่','{sec:put}After injection {sec:gone}the cells are cleared from the body within a few days, so they do not stay as new tissue.')],
 ['n',BI('{sec:rel}มีการใช้ในงานวิจัยทางคลินิกจำนวนมาก ส่วนใหญ่ทำนอกสหรัฐ','{sec:rel}They have been used in many clinical trials, most of them outside the United States.')]]};src.msec=1;
topics.asc={views:["asym"],text:[
 ['b',BI('{asym:par}Adult progenitor cell เดินทางไปไกลกว่าแล้ว หน้าที่คือดูแลการหมุนเวียนเซลล์และซ่อมเนื้อเยื่อที่ตัวเองอยู่','{asym:par}Adult progenitor cells are further along the path. Their job is to maintain and repair the tissue in which they live.')],
 ['n',BI('{asym:stay}เมื่อแบ่งตัว ลูกอย่างน้อยหนึ่งเซลล์ยังเป็น stem cell จึงมีสำรองไว้เสมอ {asym:work}อีกเซลล์กลายเป็นเซลล์ทำงานของเนื้อเยื่อนั้น','{asym:stay}When one divides, at least one daughter stays a stem cell, so the supply lasts. {asym:work}The other becomes a working cell of that tissue.')],
 ['b',BI('{asym:org}พบได้แม้ในอวัยวะที่เคยเชื่อว่าไม่มี ได้แก่ หัวใจ สมอง ตับ ตับอ่อน และกระเพาะปัสสาวะ','{asym:org}They have been found even in organs once thought to have none: the heart, brain, liver, pancreas and bladder.')],
 ['n',BI('{asym:org}แต่ละชนิดถูกนำมาทดลองสร้างเนื้อเยื่อที่เป็นต้นกำเนิดของมัน','{asym:org}Each kind has been tested to regrow the tissue it came from.')]]};src.asc=1;
topics.tab={views:["tab", "pick"],text:[
 ['b',BI('{tab:dif}ESCs กับ iPSCs ชนะเรื่องการเปลี่ยนเป็นเซลล์อื่น {tab:exp}และการเพิ่มจำนวน ทั้งสองอย่างสูงมาก','{tab:dif}ESCs and iPSCs win on differentiation {tab:exp}and expansion: both are very high.')],
 ['n',BI('{tab:tumor}แต่แลกมาด้วยเนื้องอก {tab:mass}ผลิตจำนวนมากได้ยาก {tab:imm}immunogenicity สูง {tab:aut}และในตารางนี้ใช้แบบ autologous ไม่ได้ {tab:ethics}มีแค่ ESCs ที่มีปัญหาจริยธรรม','{tab:tumor}The price is tumors, {tab:mass}difficult mass production, {tab:imm}high immunogenicity, {tab:aut}and no autologous use in this table. {tab:ethics}Only ESCs raise ethical concerns.')],
 ['b',BI('{tab:imm}อีกสามชนิดมี immunogenicity ต่ำถึงต่ำมาก {tab:tumor}ไม่เกิดเนื้องอก {tab:aut}และเอามาจากผู้ป่วยเองได้','{tab:imm}The other three have low or extremely low immunogenicity, {tab:tumor}form no tumors, {tab:aut}and can come from the patient.')],
 ['n',BI('{pick:pow}ลองตอบก่อนดูเฉลย สองชนิดนี้แลกอะไรกับอะไร {pick:q1}ศักยภาพสูง แต่เสี่ยงเนื้องอก','{pick:pow}Now cover the answers. What is the trade-off of these two? {pick:q1}Great power, with a risk of tumors.')],
 ['n',BI('{pick:mid}แล้วชนิดนี้ {pick:q2}เซลล์จากน้ำคร่ำมีศักยภาพสูงและไม่เกิดเนื้องอก {pick:saf}สองชนิดนี้ล่ะ {pick:q3}ปลอดภัย แต่จำกัดทั้งชนิดที่เป็นได้และจำนวนที่เพิ่มได้','{pick:mid}And this one? {pick:q2}Amniotic fluid cells combine high potential with no tumors. {pick:saf}These two? {pick:q3}Safe, but limited in what they become and how far they expand.')]]};src.tab='Table 50.1+';
topics.ideal={views:["ideal", "deg"],text:[
 ['b',BI('{ideal:early}Scaffold ให้รูปทรงสามมิติและความแข็งแรง {ideal:mid}จนกว่าเซลล์จะสร้าง extracellular matrix หรือ ECM ของตัวเอง','{ideal:early}The scaffold gives the tissue its three-dimensional shape and strength {ideal:mid}until the cells have laid down their own extracellular matrix, or ECM.')],
 ['n',BI('{ideal:fall}ความแข็งแรงของมันควรลดลง {ideal:rise}ขณะที่ matrix ใหม่แข็งแรงขึ้น {ideal:cross}สองเส้นต้องตัดกันในจังหวะที่พอดี {ideal:late}เนื้อเยื่อจึงอยู่ได้ด้วยตัวเอง','{ideal:fall}Its strength should fade {ideal:rise}while the new matrix gets stronger. {ideal:cross}The two must cross at the right moment, {ideal:late}so that the tissue can stand on its own.')],
 ['b',BI('{deg:good}วิศวกรจึงมักเลือก scaffold ที่ย่อยสลายได้ {deg:slow}ถ้าค้างอยู่หรือสลายไม่ดี จะเกิดการอักเสบเรื้อรังและ foreign body reaction ซึ่งรบกวนการงอกใหม่','{deg:good}So engineers usually prefer a biodegradable scaffold. {deg:slow}One that stays, or breaks down badly, can cause chronic inflammation and a foreign body reaction, which disturbs regrowth.')],
 ['n',BI('{deg:fast}ถ้าหายไปเร็วเกิน เซลล์จะไม่มีโครงให้เกาะ {deg:bone}ยังมีวัสดุถาวรบางชนิดที่กำลังทดลองใช้กับกระดูก','{deg:fast}One that vanishes too early leaves the cells without a frame. {deg:bone}A few permanent materials are still being tested, for bone.')]]};src.ideal=1;
topics.prop={views:["prop"],text:[
 ['b',BI('{prop:str}ไม่มีวัสดุใดดีที่สุด ขึ้นกับเนื้อเยื่อที่จะสร้าง ข้อแรกถามว่าแข็งแรงพอหรือไม่','{prop:str}There is no single best material. It depends on the tissue. First ask whether it is strong enough.')],
 ['n',BI('{prop:top}ต่อมาดูลักษณะพื้นผิว {prop:att}และดูว่าเซลล์เกาะและโตบนนั้นได้หรือไม่','{prop:top}Then look at the surface texture {prop:att}and whether cells can attach and grow on it.')],
 ['n',BI('{prop:mech}สุดท้ายถามว่ามันสลายด้วยวิธีใด {prop:kin}และเร็วแค่ไหน','{prop:mech}Finally ask how it breaks down {prop:kin}and how fast.')]]};src.prop=1;
topics.press={views:["press"],text:[
 ['b',BI('{press:dent}วางน้ำหนักเท่ากันบนวัสดุแปดชนิด ยิ่งนิ่มก็ยิ่งยุบลึก','{press:dent}Put the same weight on eight materials. The softer the material, the deeper it sinks.')],
 ['n',BI('{press:ax}ความแข็งวัดเป็น elastic modulus หน่วย pascal แต่ละขีดบนสเกลนี้แข็งกว่าขีดก่อนสิบเท่า','{press:ax}Stiffness is measured as elastic modulus, in pascals. Each step on this scale is ten times stiffer than the last.')],
 ['b',BI('{press:soft}Mucus สมอง ปอด และตับนิ่มมาก {press:mid}กล้ามเนื้อแน่นกว่า และ agarose gel 2.5% แน่นขึ้นไปอีก {press:hard}กระดูกเกิน 1 gigapascal ใกล้กับแก้ว','{press:soft}Mucus, brain, lung and liver are very soft. {press:mid}Muscle is firmer, and a 2.5% agarose gel firmer still. {press:hard}Bone is above 1 gigapascal, close to glass.')],
 ['n',BI('{press:mid}วิศวกรพยายามเลียนแบบเนื้อเยื่อ ใช้วัสดุนิ่มยืดหยุ่นกับกล้ามเนื้อ {press:hard}และวัสดุที่แข็ง แกร่ง และเหนียวกว่ามากกับกระดูก','{press:mid}Engineers try to copy the tissue: a soft, elastic material for muscle, {press:hard}and a much stiffer, harder and tougher one for bone.')]]};src.press='Figure 50.3C';
topics.ash={views:["ashA", "ashB"],text:[
 ['b',BI('{ashA:foa}Ashby chart คือแผนที่ของวัสดุ แต่ละตระกูลกินพื้นที่หนึ่งบริเวณ ภาพนี้ยิ่งสูงยิ่งแข็ง ยิ่งไปทางขวายิ่งแข็งแรง โฟมนิ่มและอ่อนแอ','{ashA:foa}An Ashby chart is a map of materials. Every family fills one area. Here, higher means stiffer and further right means stronger. Foams are soft and weak.')],
 ['n',BI('{ashA:ela}Elastomer ยืดหยุ่นเหมือนยาง {ashA:pol}Polymer อยู่ตรงกลาง {ashA:woo}มีไม้ {ashA:sto}กับหินอยู่เหนือขึ้นไป {ashA:met}โลหะ {ashA:cer}และ technical ceramic อยู่บนสุด','{ashA:ela}Elastomers are rubbery. {ashA:pol}Polymers sit in the middle, {ashA:woo}with wood {ashA:sto}and stone above them. {ashA:met}Metals {ashA:cer}and technical ceramics are at the top.')],
 ['b',BI('{ashB:cer}แผนที่ที่สองเพิ่มความเหนียว คือความทนต่อการแตกร้าว เซรามิกแข็งแต่แตกง่าย','{ashB:cer}The second map adds toughness, the resistance to cracking. Ceramics are stiff, but they crack easily.')],
 ['n',BI('{ashB:met}โลหะทั้งแข็งและเหนียว {ashB:nat}วัสดุธรรมชาติ เช่น ไม้และหนัง อยู่ระหว่างกลาง {ashB:pol}และซ้อนกับ polymer {ashB:ela}Elastomer {ashB:foa}และโฟมต่ำทั้งสองสเกล','{ashB:met}Metals are both stiff and tough. {ashB:nat}Natural materials such as wood and leather lie in between, {ashB:pol}and they overlap with the polymers. {ashB:ela}Elastomers {ashB:foa}and foams are low on both scales.')],
 ['n',BI('{ashA:com}ค่าเดียวจึงไม่พอ ต้องเลือกตำแหน่งบนแผนที่ ไม่ใช่เลือกคุณสมบัติเดียว','{ashA:com}So one number is never enough. You choose a place on the map, not a single property.')]]};src.ash='Figure 50.3A–B';
topics.fam={views:["fam"],text:[
 ['b',BI('{fam:top}Biomaterial แบ่งเป็น {fam:syn}สังเคราะห์ {fam:nat}หรือธรรมชาติ','{fam:top}Biomaterials are either {fam:syn}synthetic {fam:nat}or natural.')],
 ['n',BI('{fam:poly}ฝั่งสังเคราะห์มี polymer {fam:hyd}hydrogel {fam:cer}ceramic {fam:met}และโลหะ','{fam:poly}The synthetic side has polymers, {fam:hyd}hydrogels, {fam:cer}ceramics {fam:met}and metals.')],
 ['n',BI('{fam:ecm}ฝั่งธรรมชาติมีส่วนประกอบของ extracellular matrix {fam:non}และวัสดุจากสิ่งมีชีวิตอื่น','{fam:ecm}The natural side has parts of the extracellular matrix {fam:non}and materials from other living things.')],
 ['b',BI('{fam:blend}Polymer ธรรมชาติกับสังเคราะห์ผสมกันได้ ถ้าเข้ากันได้','{fam:blend}Natural and synthetic polymers can also be blended, if they are compatible.')]]};src.fam='Figure 50.4';
topics.synt={views:["synt"],text:[
 ['b',BI('{synt:poly}Polymer มี polyglycolic acid, polylactic acid, PLGA ซึ่งเป็นส่วนผสมของสองตัวนี้, polydioxanone, polyglycerol sebacate และ polycaprolactone','{synt:poly}The polymers include polyglycolic acid, polylactic acid, their mixture PLGA, polydioxanone, polyglycerol sebacate and polycaprolactone.')],
 ['n',BI('{synt:hyd}Hydrogel เป็นโครงข่ายที่อุ้มน้ำมาก เช่น polyethylene glycol และ polyvinyl alcohol','{synt:hyd}Hydrogels are water-rich networks, such as polyethylene glycol and polyvinyl alcohol.')],
 ['n',BI('{synt:cer}Ceramic เป็นกรณีก้ำกึ่ง Bioactive glass กับ calcium silicate เป็นสังเคราะห์ แต่ hydroxyapatite กับ tricalcium phosphate หรือส่วนประกอบของมัน พบได้ในกระดูกตามธรรมชาติ','{synt:cer}Ceramics are a border case. Bioactive glass and calcium silicate are synthetic, but hydroxyapatite and tricalcium phosphate, or their constituents, occur naturally in bone.')],
 ['b',BI('{synt:met}นอกจาก titanium alloy ในกระดูก แทบไม่มี scaffold ที่ทำจากโลหะ ส่วนใหญ่ใส่เป็น nanoparticle เช่น เงินทำให้ scaffold ต้านเชื้อได้','{synt:met}Apart from titanium alloys in bone, few scaffolds are made of metal. Metal is mostly added as nanoparticles. Silver, for example, makes a scaffold antimicrobial.')]]};src.synt='Figure 50.4';
topics.natu={views:["natu", "forms"],text:[
 ['b',BI('{natu:ecm}Collagen, gelatin, fibronectin, laminin, elastin และ glycosaminoglycan มาจาก extracellular matrix','{natu:ecm}Collagen, gelatin, fibronectin, laminins, elastin and glycosaminoglycans come from the extracellular matrix.')],
 ['n',BI('{natu:dec}เนื้อเยื่อทั้งชิ้นล้างเซลล์ออกจนเหลือแต่ matrix ได้ {forms:src}ใช้กับ small intestinal submucosa ผิวหนัง และอวัยวะตัน','{natu:dec}A whole tissue can also be washed free of cells, so that only its matrix is left. {forms:src}Small intestinal submucosa, skin and solid organs are used this way.')],
 ['n',BI('{natu:non}Cellulose, chitin, chitosan, alginate, dextran และ silk fibroin มาจากสิ่งมีชีวิตอื่น','{natu:non}Cellulose, chitin, chitosan, alginate, dextran and silk fibroin come from other forms of life.')],
 ['b',BI('{forms:sheet}วัสดุเหล่านี้มีทั้งแบบแผ่น {forms:solid}แบบก้อน {forms:powd}แบบผง {forms:gel}และแบบเจล {forms:ink}เจลหลายชนิดใช้เป็น bioink สำหรับพิมพ์ได้','{forms:sheet}These materials come as sheets, {forms:solid}solid structures, {forms:powd}powders {forms:gel}and gels. {forms:ink}Many of the gels can serve as bioink for printing.')]]};src.natu='Figure 50.4+';
topics.sut={views:["sut"],text:[
 ['b',BI('{sut:vic}Polymer สองตัวอยู่ในมือคุณอยู่แล้ว Polyglactin ซึ่งก็คือ PLGA คือไหม Vicryl {sut:pds}และ polydioxanone คือไหม PDS','{sut:vic}Two scaffold polymers are already in your hands. Polyglactin, which is PLGA, is Vicryl suture, {sut:pds}and polydioxanone is PDS suture.')],
 ['n',BI('{sut:safe}ไหมต้องยึดแผลไว้แล้วค่อยละลาย {sut:scf}Scaffold ก็ทำงานเดียวกัน แต่เป็นสามมิติ','{sut:safe}A suture must hold the wound and then dissolve. {sut:scf}A scaffold has the same job in three dimensions.')]]};src.sut=1;
topics.smart={views:["smart"],text:[
 ['b',BI('{smart:fib}Scaffold ทำได้มากกว่ายึดเซลล์ {smart:att}ติดสารเคมี โปรตีน หรือยาไว้ที่ผิว หรือให้ปล่อยออกมาได้','{smart:fib}A scaffold can do more than hold cells. {smart:att}Chemicals, proteins or drugs can be fixed to its surface or released from it.')],
 ['n',BI('{smart:calm}สัญญาณเหล่านี้ช่วยลดการอักเสบ {smart:feed}ให้ growth factor แก่เซลล์ที่หยอดไว้ {smart:call}หรือดึงดูดเซลล์ที่มีอยู่แล้วในร่างกาย','{smart:calm}The signals can calm inflammation, {smart:feed}give growth factors to the seeded cells, {smart:call}or attract cells that are already in the body.')]]};src.smart=1;
topics.intent={views:["intent"],text:[
 ['b',BI('{intent:tx}เป้าหมายที่รู้จักกันดีคืออวัยวะสำหรับปลูกถ่าย {intent:dis}หรือชิ้นเนื้อเยื่อที่ใช้รักษาโรคเรื้อรัง','{intent:tx}The famous goal is an organ to transplant, {intent:dis}or a construct that treats a chronic disease.')],
 ['n',BI('{intent:chip}แต่ชิ้นเล็ก ๆ ก็มีประโยชน์ Organ-on-a-chip หรือแม้แต่ body-on-a-chip ใช้ทดสอบยาหลายตัวได้เร็ว','{intent:chip}But small constructs are useful too. An organ-on-a-chip, or even a body-on-a-chip, can test many drugs quickly.')],
 ['n',BI('{intent:org}Organoid ที่เลี้ยงจากมะเร็งของผู้ป่วยเอง บอกได้ว่ายาเคมีบำบัดตัวไหนได้ผลกับมะเร็งนั้น','{intent:org}An organoid grown from a patient’s own cancer shows which chemotherapy works on that cancer.')]]};src.intent=1;
topics.fab={views:["fab", "pore"],text:[
 ['b',BI('{fab:gel}Biomaterial เดียวกันทำเป็นเจล {fab:leach}วัสดุพรุน {fab:foam}แผ่นโฟม {fab:dry}ก้อนพรุนจาก freeze drying {fab:nonw}แผ่นใยไม่ทอ {fab:wov}แผ่นใยทอ {fab:mold}หรือหล่อเป็นรูปต่าง ๆ ได้','{fab:gel}The same biomaterial can become a gel, {fab:leach}a porous material, {fab:foam}a foamed sheet, {fab:dry}a freeze-dried porous block, {fab:nonw}a nonwoven sheet, {fab:wov}a woven mat, {fab:mold}or a molded shape.')],
 ['n',BI('{pore:mix}รูพรุนสำคัญเพราะเซลล์ต้องเข้าไปข้างในได้ วิธีหนึ่งคือผสม polymer กับเม็ดอย่างเกลือ {pore:set}ปล่อยให้ตัวทำละลายแห้ง {pore:hol}แล้วล้างเม็ดเกลือออก','{pore:mix}Pores matter because cells must get inside. One way is to mix the polymer with grains such as salt, {pore:set}let the solvent dry, {pore:hol}and wash the grains out.')],
 ['b',BI('{fab:nonw}มีสามวิธีที่ควรดูให้ละเอียด คือ electrospinning, decellularization และ bioprinting','{fab:nonw}Three methods deserve a closer look: electrospinning, decellularization and bioprinting.')]]};src.fab=1;
topics.spin={views:["spin", "loom"],text:[
 ['b',BI('{spin:syr}ละลาย polymer ในตัวทำละลายที่ระเหยง่ายมาก แล้วดันช้า ๆ ผ่านเข็มปลายทู่ {spin:volt}ให้กระแสระดับ kilovolt ที่เข็ม','{spin:syr}A polymer is dissolved in a very volatile solvent and pushed slowly through a blunt needle. {spin:volt}Kilovolts are applied to the needle.')],
 ['b',BI('{spin:jet}แรงไฟฟ้าชนะแรงตึงผิว polymer แข็งตัวและสะบัดผ่านอากาศ {spin:rol}ไปหาแกนหมุนที่ต่อสายดิน {spin:mat}แล้วลงเป็นแผ่นใยขนาดนาโน','{spin:jet}The electric force overcomes surface tension. The polymer precipitates and whips through the air {spin:rol}toward a grounded mandrel, {spin:mat}where it lands as a mat of nanofibers.')],
 ['n',BI('{loom:tex}อุตสาหกรรมสิ่งทอคิดวิธีนี้ขึ้นช่วงต้นศตวรรษที่ 20 {loom:drop}แล้วเลิกใช้เพราะไม่คุ้ม {loom:back}วิศวกรเนื้อเยื่อนำกลับมาใช้เพราะทำใยขนาดนาโนได้','{loom:tex}The textile industry invented this in the early 20th century {loom:drop}and gave it up as impractical. {loom:back}Tissue engineers brought it back because it can make nanofibers.')],
 ['n',BI('{loom:back}เป็นวิธีที่เก่าที่สุดในสามวิธี','{loom:back}It is the oldest of the three methods.')]]};src.spin='Figure 50.6E+';
topics.wash={views:["wash"],text:[
 ['b',BI('{wash:nat}ทำไมต้องสร้างโครงซับซ้อนเอง ในเมื่อธรรมชาติมีอยู่แล้ว เอาเนื้อเยื่อผู้บริจาคมา {wash:det}แล้วไหลน้ำยา detergent อ่อน ๆ หลายรอบจนเซลล์และ DNA หมดไป','{wash:nat}Why build a complicated scaffold when nature already has one? Take a donor tissue, {wash:det}and perfuse it with a series of gentle detergents until all cells and DNA are gone.')],
 ['b',BI('{wash:ecm}สิ่งที่เหลือคือ anatomy สามมิติและโครงสร้างระดับจุลภาค รวมถึงทางเดินหลอดเลือด','{wash:ecm}What stays is the three-dimensional anatomy and the microarchitecture, including the paths of the vessels.')],
 ['n',BI('{wash:new}จากนั้นใส่เซลล์ใหม่ {wash:det}หลอดเลือดเป็นเส้นทางทั้งตอนล้างเซลล์ออก {wash:new}และตอนนำเซลล์ใหม่เข้า','{wash:new}Then new cells are put in. {wash:det}The blood vessels serve as the road both for washing cells out {wash:new}and for bringing new cells in.')]]};src.wash=1;
topics.rig={views:["rig", "kid5"],text:[
 ['b',BI('{rig:tank}น้ำยา detergent อยู่ในถัง {rig:wat}เจือจางด้วยน้ำ {rig:stop}stopcock เลือกว่าจะไปช่องไหน {rig:pump}และ peristaltic pump ดันน้ำยาไป','{rig:tank}Detergent waits in a tank {rig:wat}and is diluted with water. {rig:stop}Stopcocks choose the chamber, {rig:pump}and a peristaltic pump moves the fluid.')],
 ['b',BI('{rig:art}น้ำยาเข้าทาง renal artery {rig:cham}ผ่านไต {rig:out}แล้วเก็บออกจาก renal vein และ ureter','{rig:art}It enters the renal artery, {rig:cham}passes through the kidney, {rig:out}and is collected from the renal vein and the ureter.')],
 ['n',BI('{rig:rec}ส่วนที่ล้นนำกลับมาใช้ {rig:drn}หรือทิ้ง','{rig:rec}The overflow is used again {rig:drn}or thrown away.')],
 ['b',BI('{kid5:h0}ดูที่สี ตอนเริ่มไตเป็นสีน้ำตาลแดง {kid5:h6}ที่ 6 ชั่วโมงเปลี่ยนเล็กน้อย {kid5:h12}ที่ 12 ชั่วโมงซีดลง {kid5:h24}ที่ 24 ชั่วโมงเกือบขาว {kid5:h36}และที่ 36 ชั่วโมงเหลือแต่ matrix','{kid5:h0}Watch the color. At the start the kidney is red-brown. {kid5:h6}At 6 hours little has changed. {kid5:h12}At 12 hours it is pale, {kid5:h24}at 24 hours almost white, {kid5:h36}and at 36 hours only the matrix is left.')]]};src.rig='Figure 50.5';
topics.corp={views:["corp"],text:[
 ['b',BI('{corp:cut}เนื้อเยื่อ decellularized ถูกใช้ครั้งแรกกับองคชาต {corp:cc}ในส่วน corpora cavernosa ซึ่งเป็นเนื้อฟองน้ำสองแท่งที่เลือดเข้าไปเติม','{corp:cut}Decellularized tissue was first used in the penis, {corp:cc}for the corpora cavernosa, the two spongy bodies that fill with blood.')],
 ['n',BI('{corp:ani}ในสัตว์ทดลอง นี่คืออวัยวะตันที่ทำงานได้ชิ้นแรกที่สร้างขึ้นจากการทดลอง','{corp:ani}In animals this was the first functional solid organ ever created by experiment.')],
 ['n',BI('{corp:ph1}ต่อมาเนื้อเยื่อองคชาตที่สร้างขึ้นประสบผลสำเร็จใน phase I trial {corp:fda}และในเล่มระบุว่า FDA อนุมัติแล้ว','{corp:ph1}Engineered penile tissue has since been successful in a phase I trial, {corp:fda}and the book states that the FDA has approved it.')]]};src.corp=1;
topics.print={views:["prn", "gain"],text:[
 ['b',BI('{prn:ink}Bioprinting ทุกวิธีใส่เซลล์มีชีวิตไว้ใน bioink ซึ่งมักเป็นเจลที่เหลวตอนพิมพ์ {prn:set}แล้วแข็งตัวหลังพิมพ์','{prn:ink}Every bioprinting method puts living cells in a bioink, usually a gel that is liquid while printing {prn:set}and solid afterward.')],
 ['n',BI('{prn:cad}แบบจำลองในคอมพิวเตอร์บอกเครื่องพิมพ์ {prn:lay}ว่าจะวางเซลล์และโครงตรงไหนในสามมิติ','{prn:cad}A computer model tells the printer {prn:lay}where to place cells and scaffold in three dimensions.')],
 ['b',BI('{gain:per}จุดเด่นคือทำเฉพาะบุคคลได้ {gain:sha}ทำรูปทรงที่เคยทำยากได้ {gain:con}ทุกชิ้นเหมือนกัน {gain:thr}และผลิตอัตโนมัติจำนวนมากได้','{gain:per}It promises constructs made for one person, {gain:sha}in shapes that were hard to make, {gain:con}each copy the same, {gain:thr}and produced automatically in large numbers.')]]};src.print=1;
topics.jet={views:["jet", "las"],text:[
 ['b',BI('{jet:ink}วิธี jetting มี bioink อยู่ในหัวพ่น {jet:act}ผลึก piezoelectric หรือตัวทำความร้อนให้แรงกระตุ้น {jet:drop}แล้วหยดที่มีเซลล์ตกลงมาทีละหยด','{jet:ink}In jetting the bioink sits in a nozzle. {jet:act}A piezoelectric crystal or a heater gives a pulse, {jet:drop}and one droplet with cells falls.')],
 ['n',BI('{jet:pie}วางตำแหน่งได้แม่นพอที่จะพิมพ์เซลล์สามชนิดเป็นเหมือนชิ้นพาย','{jet:pie}The placement is exact enough to print three cell types like the slices of a pie.')],
 ['b',BI('{las:pul}วิธี laser ไม่มีหัวพ่น ลำแสงกระทบ {las:abs}ชั้นที่ดูดพลังงาน {las:don}ชั้นที่มีเซลล์อยู่ข้างใต้ {las:fall}จึงปล่อยหยดเซลล์เล็ก ๆ ลงมา','{las:pul}In laser-assisted printing there is no nozzle. A laser pulse hits {las:abs}an energy-absorbing layer, {las:don}and the donor layer under it {las:fall}lets go of a tiny drop of cells.')],
 ['n',BI('{las:dots}มีการพิมพ์ endothelial cell ด้วยวิธีนี้เป็นจุดเรียงเส้นตรง','{las:dots}Endothelial cells have been printed this way as dots in straight lines.')]]};src.jet='Figure 50.6A, C';
topics.ext={views:["ext", "ear"],text:[
 ['b',BI('{ext:air}Extrusion ดัน bioink ออกมาเป็นเส้นต่อเนื่อง แรงดันมาจากลม {ext:pis}ลูกสูบ {ext:scr}หรือเกลียวหมุน','{ext:air}Extrusion pushes out a steady thread of bioink. The push can come from air pressure, {ext:pis}a piston {ext:scr}or a turning screw.')],
 ['n',BI('{ear:sup}รูปทรงนิ่มต้องมีตัวพยุงระหว่างพิมพ์ จึงพิมพ์วัสดุพยุงที่ละลายน้ำไปพร้อมกับ {ear:two}โครงและเซลล์','{ear:sup}Soft shapes need help while they are printed. So a water-soluble support is printed together {ear:two}with the scaffold and the cells.')],
 ['b',BI('{ear:wash}เสร็จแล้วล้างตัวพยุงออก {ear:done}หูยังคงรูปอยู่ได้','{ear:wash}Afterward the support is washed out, {ear:done}and the ear keeps its shape.')]]};src.ext='Figure 50.6B';
topics.ink={views:["ink"],text:[
 ['b',BI('{ink:gel}เริ่มที่เคมีของ hydrogel คือโครงสร้าง น้ำหนักโมเลกุล และความเข้มข้น','{ink:gel}It starts with the chemistry of the hydrogel: its structure, molecular weight and concentration.')],
 ['n',BI('{ink:vis}สิ่งเหล่านี้กำหนดว่าไหลอย่างไร หมึกที่ดีจะเหลวลงเมื่อถูกดันผ่านหัวพิมพ์ {ink:set}และกำหนดว่าแข็งตัวอย่างไร ด้วยตัวกระตุ้นทางกายภาพ เช่น pH หรืออุณหภูมิ หรือทางเคมี เช่น แสง','{ink:vis}These decide how it flows. A good ink gets thinner when it is pushed through the nozzle. {ink:set}They also decide how it sets, by a physical trigger such as pH or temperature, or by a chemical one such as light.')],
 ['n',BI('{ink:par}จากนั้นตั้งเครื่องพิมพ์ให้เข้ากัน ทั้งวิธี ความเร็ว แรงดัน หัวพิมพ์ อุณหภูมิ และความชื้น','{ink:par}Then the printer is set to match: method, speed, pressure, nozzle, temperature and humidity.')],
 ['b',BI('{ink:ok}การทดสอบสุดท้ายมีสามข้อ คงรูปได้ ไหลได้โดยใช้แรงน้อย และเซลล์รอด','{ink:ok}The test at the end has three parts: it keeps its shape, it flows with little force, and the cells survive.')]]};src.ink='Figure 50.6D';
topics.seed={views:["seed"],text:[
 ['b',BI('{seed:drip}วิธีเดิมคือ static seeding หยดเซลล์เข้มข้นลงบนโครงแล้วรอให้เกาะ','{seed:drip}The old way is static seeding. A dense drop of cells is dripped onto the scaffold and left to attach.')],
 ['b',BI('{seed:prt}Bioprinting เป็นอัตโนมัติและสม่ำเสมอ เซลล์จึงไปอยู่ตรงที่วางแผนไว้','{seed:prt}Bioprinting is automated and consistent, so cells arrive where they are planned.')]]};src.seed=1;
topics.reac={views:["pulse"],text:[
 ['b',BI('{pulse:flow}Bioreactor สร้างสภาพแวดล้อมเหมือนในร่างกาย ชิ้นงานจึงโตเต็มที่ก่อนนำไปฝัง','{pulse:flow}A bioreactor re-creates the environment of the body, so that a construct matures before it is implanted.')],
 ['n',BI('{pulse:still}หลอดเลือดเป็นตัวอย่างแรก ๆ เส้นที่เลี้ยงโดยไม่มีการไหลเป็นจังหวะ {pulse:like}คล้ายหลอดเลือดจริงน้อยกว่าเส้นที่ผ่านการฝึก','{pulse:still}Blood vessels were one of the first examples. Vessels grown without pulsing flow {pulse:like}resembled native vessels less than those that had been trained by it.')],
 ['n',BI('{pulse:flow}ปัจจุบันมี bioreactor สำหรับเนื้อเยื่อหลายชนิด ส่วนใหญ่ใช้ช่วยให้เซลล์รอด โดยให้ของเหลวไหลผ่านช่องคล้ายหลอดเลือด','{pulse:flow}Today bioreactors exist for many tissues. Most often they keep cells alive by sending flow through vessel-like channels.')]]};src.reac=1;
topics.loop={views:["loop", "cham"],text:[
 ['b',BI('{loop:res}น้ำเลี้ยงออกจาก reservoir {loop:pump}ผ่าน pump {loop:rate}และ flow rate controller {loop:osc}แล้ว Hertz oscillator เปลี่ยนให้เป็นจังหวะ','{loop:res}Medium leaves the reservoir, {loop:pump}passes the pump {loop:rate}and the flow rate controller, {loop:osc}and the Hertz oscillator turns it into pulses.')],
 ['n',BI('{loop:cham}จากนั้นไหลผ่านหลอดเลือดใน chamber แล้วกลับสู่ reservoir {loop:comp}คอมพิวเตอร์คุม pump และจังหวะ','{loop:cham}It then flows through the vessel in the chamber and back to the reservoir. {loop:comp}A computer controls the pump and the beat.')],
 ['b',BI('{cham:aor}ใน chamber มี abdominal aorta ยึดไว้สองปลาย {cham:beat}ทุกจังหวะยืดผนังออก เหมือนที่หัวใจทำ','{cham:aor}Inside the chamber an abdominal aorta is fixed at both ends. {cham:beat}Every pulse stretches its wall, just as the heart would.')],
 ['n',BI('{cham:can}ท่อโลหะยึดหลอดเลือดไว้ {cham:bath}และมีน้ำเลี้ยงอยู่รอบ ๆ','{cham:can}Metal tubes hold the vessel, {cham:bath}and medium surrounds it.')]]};src.loop='Figure 50.7(I)';
topics.lung={views:["lung1", "bott", "half"],text:[
 ['b',BI('{lung1:nat}เริ่มจากปอดจริง {lung1:dec}ล้างจนเหลือแต่ matrix','{lung1:nat}Start with a native lung {lung1:dec}and wash it until only the matrix is left.')],
 ['b',BI('{lung1:endo}ใน bioreactor ใส่ endothelial cell เข้าทางหลอดเลือด {lung1:epi}ใส่ epithelial cell เข้าทางหลอดลม {lung1:brea}แล้ว breathing loop ขยับของเหลวเข้าออก','{lung1:endo}In the bioreactor endothelial cells go in through the blood vessels, {lung1:epi}and epithelial cells go in through the airway. {lung1:brea}A breathing loop moves fluid in and out.')],
 ['n',BI('{lung1:bio}ปอดโตเต็มที่ {lung1:new}กลับมาแดงอีกครั้ง {lung1:rat}และเคยนำไปฝังในหนู','{lung1:bio}The lung matures {lung1:new}and turns red again, {lung1:rat}and it has been implanted in a rat.')],
 ['n',BI('{bott:dec}สองขั้นนี้ใช้ขวดคนละชุด ชุดหนึ่งล้างเซลล์ออก {bott:rec}อีกชุดนำเซลล์เข้า','{bott:dec}The two stages use separate bottles: one set to wash cells out, {bott:rec}another to bring cells in.')],
 ['b',BI('{half:dee}แนวคิดที่ใหม่กว่าคือเปลี่ยนแค่บางส่วน ลอกเยื่อบุปอดข้างหนึ่งออกแล้วใส่เซลล์ใหม่ {half:nat}ขณะที่อีกข้างยังเป็นของเดิม','{half:dee}A newer idea replaces only part of the organ. The lining of one lung is removed and new cells are added, {half:nat}while the other lung stays native.')],
 ['n',BI('{half:vent}มีเครื่องช่วยหายใจ {half:pump}pump {half:med}น้ำเลี้ยง {half:box}และอุณหภูมิเท่าร่างกาย ช่วยให้อยู่รอด','{half:vent}A ventilator, {half:pump}a pump, {half:med}medium {half:box}and body temperature keep it alive.')]]};src.lung='Figure 50.7(II)';
topics.road={views:["road"],text:[
 ['b',BI('{road:ski}Regenerative medicine ไม่ใช่แค่แนวคิดแล้ว ผลิตภัณฑ์ผิวหนังมาก่อนและวางขายแล้ว','{road:ski}Regenerative medicine is no longer only an idea. Skin products came first and are on the market.')],
 ['n',BI('{road:imp}กระเพาะปัสสาวะ ท่อปัสสาวะ ช่องคลอด และ vascular graft ฝังในผู้ป่วยและติดตามมาหลายปีแล้ว {road:kid}การรักษาด้วยเซลล์ไตไปถึง phase III','{road:imp}Bladders, urethras, vaginas and vascular grafts have been implanted and followed for years. {road:kid}Kidney cell therapy has reached phase III.')],
 ['n',BI('{road:eso}หลอดอาหาร เนื้อเยื่อองคชาต และเซลล์จากตับอยู่ในงานวิจัยระยะแรกในคน {road:gut}ลำไส้เล็กและลำไส้ใหญ่ยังอยู่ในสัตว์ทดลอง','{road:eso}The esophagus, penile tissue and liver-derived cells are in early human trials. {road:gut}Small bowel and colon are still in animal studies.')],
 ['b',BI('{road:imp}สังเกตแบบแผน เนื้อเยื่อบางและกลวงไปก่อน {road:kid}อวัยวะตันที่หนาตามหลัง','{road:imp}Notice the pattern: thin and hollow tissues are ahead, {road:kid}and thick solid organs are behind.')]]};src.road=1;
topics.skin={views:["burn", "prod"],text:[
 ['b',BI('{burn:loss}แผลไหม้ขนาดใหญ่ทำให้ร่างกายเสียเกราะป้องกัน {burn:cov}ผิวหนังที่สร้างขึ้นใช้ครั้งแรกเป็นวัสดุปิดแผลชั่วคราว {burn:don}รอจนผิวหนังส่วนอื่นของผู้ป่วยงอกพอที่จะนำมาทำ graft ถาวร','{burn:loss}A large burn removes the barrier of the body. {burn:cov}Engineered skin was first used as a temporary biologic dressing, {burn:don}until enough of the patient’s own skin had grown back elsewhere to be harvested as a permanent graft.')],
 ['n',BI('{prod:int}Burke กับ Yannas สร้าง Integra ซึ่งเป็นหนังแท้ทดแทน รักษาผู้ป่วยไป 10 คนภายในปี 1981 และยังใช้อยู่จนถึงตอนนี้','{prod:int}Burke and Yannas made Integra, a dermal replacement. By 1981, 10 patients had been treated, and it is still in use.')],
 ['n',BI('{prod:epi}Howard Green เลี้ยง keratinocyte เป็นแผ่น ต่อมาขายในชื่อ Epicel เป็น humanitarian device สำหรับแผลไหม้เกิน 30% ของพื้นที่ผิวกาย','{prod:epi}Howard Green grew sheets of keratinocytes, later sold as Epicel. It is a humanitarian device for burns over more than 30% of the body surface.')],
 ['b',BI('{prod:apl}Apligraf ของ Eugene Bell มีสองชั้น เป็นโครงที่หยอดเซลล์ไว้ จึงเป็นตัวอย่าง tissue engineering ที่ชัดที่สุด ใช้กับ chronic venous ulcer และ diabetic ulcer เป็นหลัก','{prod:apl}Eugene Bell’s Apligraf has two layers, a scaffold with seeded cells, so it is the clearest example of tissue engineering. It is used mainly for chronic venous and diabetic ulcers.')]]};src.skin=1;
topics.recell={views:["rec"],text:[
 ['b',BI('{rec:take}แนวคิดที่ใหม่กว่าไม่ต้องใช้โครง นำเซลล์จากผิวหนังผู้ป่วยเอง {rec:susp}มาทำเป็นสารแขวนลอย {rec:spr}แล้วพ่นคลุมแผลไหม้','{rec:take}A newer idea needs no scaffold. Cells from the patient’s own skin {rec:susp}are put into a suspension {rec:spr}and applied over the burn.')],
 ['n',BI('{rec:who}Fiona Wood พัฒนาวิธีนี้ ขายในชื่อ Recell มีหลายข้อบ่งใช้ที่ FDA อนุมัติ และศัลยแพทย์แผลไหม้ใช้กันมากขึ้นเรื่อย ๆ','{rec:who}Fiona Wood developed this cell therapy, sold as Recell. It has several FDA-approved indications and is becoming widely used by burn surgeons.')],
 ['b',BI('{rec:grow}เซลล์คลุมแผลเป็นเยื่อบุผิวใหม่','{rec:grow}The cells cover the wound as a new epithelium.')]]};src.recell=1;
topics.five={views:["five"],text:[
 ['b',BI('{five:bio}อวัยวะสามอย่างสร้างด้วยแผนเดียว ตัดชิ้นเนื้อเล็ก ๆ จากผู้ป่วย {five:exp}เพิ่มจำนวนเซลล์ {five:see}แล้วหยอดลงบนโครงที่ย่อยสลายได้','{five:bio}Three organs were built with one plan. Take a small biopsy from the patient, {five:exp}expand the cells, {five:see}and seed them onto a biodegradable scaffold.')],
 ['n',BI('{five:rea}กรณีกระเพาะปัสสาวะ นำไปฝึกใน bioreactor ต่อ {five:imp}สุดท้ายฝังกลับในผู้ป่วยคนเดิม','{five:rea}The bladder construct was then preconditioned in a bioreactor. {five:imp}Finally it was implanted into the same patient.')],
 ['b',BI('{five:own}เพราะเป็นเซลล์ autologous อวัยวะใหม่จึงเป็นของผู้ป่วยเอง','{five:own}Because the cells are autologous, the new organ belongs to the patient.')]]};src.five=1;
topics.blad={views:["blad"],text:[
 ['b',BI('{blad:tight}กระเพาะปัสสาวะเป็นอวัยวะแรกที่ไปจากห้องแล็บถึงผู้ป่วยแบบฝังถาวร ผู้ป่วยเป็น spina bifida ที่ต้องทำ augmentation cystoplasty','{blad:tight}The bladder was the first engineered organ to go from bench to bedside as a permanent implant. The patients had spina bifida and needed augmentation cystoplasty.')],
 ['n',BI('{blad:tight}กระเพาะปัสสาวะแบบนี้เล็กและแข็ง ความดันจึงสูง {blad:patch}โดมที่สร้างจากเซลล์ผู้ป่วยเองทำให้มันใหญ่ขึ้น','{blad:tight}Such a bladder is small and stiff, so its pressure is high. {blad:patch}A dome made from the patient’s own cells enlarges it.')],
 ['b',BI('{blad:roomy}ความดันในกระเพาะปัสสาวะกลับมาปกติ {blad:when}งานเริ่มต้นทศวรรษ 1990s ฝังครั้งแรกปี 1999 และรายงานแรกติดตามผู้ป่วยนานกว่า 5 ปี','{blad:roomy}Bladder pressures became normal. {blad:when}The work began in the early 1990s, the first implants were in 1999, and the first report followed patients for over 5 years.')]]};src.blad=1;
topics.ureth={views:["ureth"],text:[
 ['b',BI('{ureth:str}เด็กห้าคนมีท่อปัสสาวะตีบเป็นช่วงยาว {ureth:tube}แต่ละคนได้ท่อที่ย่อยสลายได้ยาว 5 cm ซึ่งหยอดเซลล์ของตัวเองไว้','{ureth:str}Five children had long urethral strictures. {ureth:tube}Each received a 5-cm biodegradable tube seeded with their own cells.')],
 ['b',BI('{ureth:flow}หลังผ่านไป 6 ปี อัตราการไหล ขนาดท่อ และโครงสร้างเป็นปกติ','{ureth:flow}After 6 years the flow rate, the caliber and the architecture were normal.')]]};src.ureth=1;
topics.vag={views:["vag"],text:[
 ['b',BI('{vag:no}ผู้ป่วยหญิงสี่คนอายุ 13 ถึง 18 ปีเป็น vaginal agenesis คือไม่มีช่องคลอด {vag:lab}ระหว่างกระเพาะปัสสาวะกับทวารหนัก','{vag:no}Four girls and young women aged 13 to 18 years had vaginal agenesis: the canal had not formed {vag:lab}between the bladder and the rectum.')],
 ['n',BI('{vag:yes}นำเซลล์จาก vulvar biopsy มาเพิ่มจำนวน หยอดลงบนโครงที่ย่อยสลายได้ แล้วฝัง','{vag:yes}Cells from a vulvar biopsy were expanded, seeded onto a biodegradable scaffold and implanted.')],
 ['b',BI('{vag:res}ติดตาม 8 ปี โครงสร้างและการทำงานเป็นปกติ','{vag:res}At 8 years of follow-up the structure and the function were normal.')]]};src.vag=1;
topics.tevg={views:["tcpc", "tevr"],text:[
 ['b',BI('{tcpc:graft}Tissue-engineered vascular graft ใช้มากที่สุดในเด็กที่เป็นโรคหัวใจแต่กำเนิด สำหรับทำ total cavopulmonary connection','{tcpc:graft}Tissue-engineered vascular grafts have been used mostly in children with congenital heart disease, for a total cavopulmonary connection.')],
 ['n',BI('{tcpc:svc}การผ่าตัดนี้ให้เลือดจากร่างกายส่วนบน {tcpc:ivc}และส่วนล่าง {tcpc:pa}เข้า pulmonary artery โดยตรง {tcpc:flo}โดยไม่ผ่านปั๊ม','{tcpc:svc}In this operation blood from the upper body {tcpc:ivc}and the lower body {tcpc:pa}goes directly into the pulmonary arteries, {tcpc:flo}without passing through a pump.')],
 ['n',BI('{tcpc:hrt}ventricle ที่ทำงานอยู่จึงปั๊มเลือดไปเลี้ยงร่างกายอย่างเดียว','{tcpc:hrt}The working ventricle is then free to pump only to the body.')],
 ['b',BI('{tevr:zero}ผู้ป่วย 25 คน ติดตามเฉลี่ย 5.5 ปี ไม่มีการเสียชีวิต ไม่แตก ไม่ติดเชื้อ และไม่มี ectopic calcification','{tevr:zero}In 25 patients followed for a mean of 5.5 years there were no deaths, no rupture, no graft infection and no ectopic calcification.')],
 ['n',BI('{tevr:thr}หนึ่งคนเกิด thrombosis รักษาด้วยยาต้านการแข็งตัวของเลือด {tevr:ste}สี่คนเกิด stenosis รักษาด้วย percutaneous angioplasty','{tevr:thr}One patient had a thrombosis, treated with anticoagulants. {tevr:ste}Four had a stenosis, treated by percutaneous angioplasty.')],
 ['n',BI('{tevr:ok}graft แบบนี้เส้นแรกใช้แทน pulmonary artery ที่มีลิ่มเลือดอุดตัน','{tevr:ok}The very first graft of this kind replaced a thrombosed pulmonary artery.')]]};src.tevg=1;
topics.hda={views:["hda"],text:[
 ['b',BI('{hda:av}ผู้ป่วยไตวายระยะสุดท้ายต้องมีเส้นเลือดสำหรับฟอก {hda:gra}graft ที่สร้างขึ้นเชื่อม artery กับ vein ได้ {hda:ned}แล้วใช้แทงเข็มฟอกไต','{hda:av}Patients with end-stage renal disease need a vessel for hemodialysis. {hda:gra}An engineered graft can connect artery and vein {hda:ned}and be punctured for dialysis.')],
 ['n',BI('{hda:sheet}ลองมาแล้วสองแบบ คือแผ่นเซลล์ที่ไม่ใช้โครง {hda:allo}และ matrix ที่สร้างจาก fibroblast ของผู้บริจาค','{hda:sheet}Two kinds have been tried: cell sheets without any scaffold, {hda:allo}and matrix made by donor fibroblasts.')],
 ['b',BI('{hda:gra}ผลใน phase I และ II สำเร็จปานกลาง วิธีนี้ยังไม่ได้รับอนุมัติในสหรัฐ','{hda:gra}Phase I and II trials had moderate success. The method is not approved in the United States.')]]};src.hda=1;
topics.eso={views:["eso", "gut"],text:[
 ['b',BI('{eso:tum}ผู้ป่วยคนหนึ่งต้องตัดหลอดอาหารช่วงยาวเพราะมะเร็ง {eso:cei}แทนด้วยท่อ polyurethane {eso:fat}ที่หยอด stem cell จากไขมันไว้ เรียกว่า Cellspan esophageal implant','{eso:tum}A patient needed a long piece of the esophagus removed for cancer. {eso:cei}It was replaced by a polyurethane tube {eso:fat}seeded with the stem cells of fat tissue, the Cellspan esophageal implant.')],
 ['n',BI('{eso:one}นี่เป็นการแทนที่แบบนี้ครั้งแรก {eso:ph}และกำลังทำ phase I trial ในสหรัฐ','{eso:one}This was the first such replacement, {eso:ph}and a phase I trial is underway in the United States.')],
 ['b',BI('{gut:tube}ทางเดินอาหารเป็นอวัยวะกลวง แต่ซับซ้อน {gut:mus}ต้องบีบตัว {gut:ner}ประสานงานกัน {gut:vil}และดูดซึม','{gut:tube}The gut is a hollow organ, but a complex one. {gut:mus}It must move, {gut:ner}coordinate {gut:vil}and absorb.')],
 ['n',BI('{gut:need}ลำไส้เล็กสำหรับ short bowel syndrome และลำไส้ใหญ่สำหรับ Hirschsprung disease {gut:pre}ยังไม่พ้นขั้น preclinical','{gut:need}Small bowel for short bowel syndrome and colon for Hirschsprung disease {gut:pre}have not moved beyond preclinical studies.')]]};src.eso=1;
topics.solid={views:["solid", "kmsc"],text:[
 ['b',BI('{solid:hol}ผนังบางอยู่ได้ด้วยเลือดที่อยู่ใกล้ ๆ {solid:sol}อวัยวะตันหนา จึงสร้างยากกว่าและสำเร็จน้อยกว่า','{solid:hol}A thin wall can live on nearby blood. {solid:sol}A solid organ is thick, so solid organs are harder to engineer and have had less success.')],
 ['n',BI('{kmsc:aki}งานวิจัยหนึ่งให้ mesenchymal stem cell กับ acute kidney injury หลังผ่าตัดหัวใจ ผลไม่ต่างกัน และหยุดงานวิจัยเพราะ futility','{kmsc:aki}In one trial, mesenchymal stem cells were given for acute kidney injury after cardiac surgery. There was no difference, and the trial was stopped for futility.')],
 ['n',BI('{kmsc:fil}งานวิจัยที่สองเก็บเซลล์ไว้ใน hollow fiber ของตัวกรองฟอกไต เซลล์อยู่นอกร่างกาย มีแค่สารที่หลั่งไปถึงผู้ป่วย งาน phase I นี้ดูความปลอดภัยเป็นหลักก่อน','{kmsc:fil}A second trial keeps the cells inside the hollow fibers of a dialysis filter. The cells stay outside the body, and only their factors reach the patient. This phase I trial looks first at safety.')],
 ['n',BI('{kmsc:gel}ยังมีการใช้ hydrogel พา stem cell และ endothelial progenitor เข้าไต แต่จนถึงตอนนี้ยังไม่ได้ผลที่มีนัยสำคัญทางคลินิก','{kmsc:gel}Hydrogels have also carried stem cells and endothelial progenitors into the kidney, so far without a clinically significant gain.')]]};src.solid=1;
topics.kown={views:["kown"],text:[
 ['b',BI('{kown:tak}วิธีนี้ใช้เซลล์ไตของผู้ป่วยเอง ไม่ใช่ stem cell แยกเซลล์ออกมา {kown:exp}เพิ่มจำนวน {kown:mix}ผสมกับ collagen hydrogel {kown:put}แล้วใส่กลับ','{kown:tak}Here the doctors use the patient’s own kidney cells, not stem cells. They are isolated, {kown:exp}expanded, {kown:mix}mixed with a collagen hydrogel {kown:put}and put back.')],
 ['b',BI('{kown:res}งานวิจัยในคนพบว่าทำให้การทำงานของไตคงที่ และตอนนี้อยู่ใน phase III','{kown:res}In human trials it stabilized kidney function, and it is now in phase III.')],
 ['n',BI('{kown:put}วิธีนี้ไม่ได้สร้างไตใหม่ แต่ช่วยพยุงไตที่มีอยู่','{kown:put}It does not build a new kidney. It supports the one that is there.')]]};src.kown=1;
topics.liv={views:["livd"],text:[
 ['b',BI('{livd:pt}ยังไม่มีตับที่สร้างขึ้นพร้อมปลูกถ่าย {livd:dev}สิ่งที่ลองแล้วคือ extracorporeal liver-assist device ซึ่งทำงานเหมือนการฟอกไตแต่เป็นของตับ','{livd:pt}No engineered liver is ready for transplant. {livd:dev}What has been tried is an extracorporeal liver-assist device, which works like dialysis for the liver.')],
 ['n',BI('{livd:loop}เลือดออกจากผู้ป่วย ผ่าน hepatocyte ที่มีชีวิต แล้วกลับเข้าตัว {livd:pig}hepatocyte มักมาจากหมู','{livd:loop}Blood leaves the patient, passes living hepatocytes and returns. {livd:pig}The hepatocytes often come from pigs.')],
 ['b',BI('{livd:res}Meta-analysis ไม่พบประโยชน์ชัดเจนในคน พบบ้างในการทดลอง preclinical งานวิจัยในคนหลายชิ้นเก่ามาก เทคนิคเลี้ยงเซลล์ใหม่ ๆ อาจได้ผลดีกว่า','{livd:res}A meta-analysis found no clear benefit in humans, only some benefit in preclinical models. Several human trials were old, so newer cell culture might do better.')],
 ['n',BI('{livd:pt}บางกลุ่มให้ mesenchymal stem cell จากตับแก่ตับที่กำลังล้มเหลว งาน phase I/IIa ในยุโรปกำลังทดสอบความปลอดภัย','{livd:pt}Others give liver-derived mesenchymal stem cells to a failing liver. A phase I/IIa trial in Europe is testing safety.')]]};src.liv=1;
topics.mscs={views:["mway", "mscb"],text:[
 ['b',BI('{mway:src}Mesenchymal stem cell มาจากผู้ป่วยเองหรือผู้บริจาค จากไขมัน ไขกระดูก หรือเนื้อเยื่อสร้างเลือด','{mway:src}Mesenchymal stem cells come from the patient or a donor, from fat, bone marrow or blood-forming tissue.')],
 ['n',BI('{mway:sca}หยอดบนโครง {mway:iv}ฉีดเข้าหลอดเลือดดำ {mway:loc}หรือใส่ตรงเข้าอวัยวะหรือช่องในร่างกาย','{mway:sca}They are seeded on scaffolds, {mway:iv}injected into a vein {mway:loc}or placed straight into the organ or body compartment.')],
 ['n',BI('{mscb:ner}ลองใช้กับ Parkinson disease, stroke, ALS และ spinal cord injury {mscb:org}โรคตับ ไต หัวใจ และมดลูก {mscb:bon}osteoarthritis และกระดูกหัก {mscb:ski}แผลและ diabetic foot ulcer {mscb:voi}และ vocal fold injury','{mscb:ner}They have been tried in Parkinson disease, stroke, ALS and spinal cord injury, {mscb:org}in liver, kidney, heart and uterine disease, {mscb:bon}in osteoarthritis and fractures, {mscb:ski}in wounds and diabetic foot ulcers, {mscb:voi}and in vocal fold injury.')],
 ['b',BI('{mscb:org}ผลสำเร็จต่างกันไปในแต่ละโรค','{mscb:org}The success has varied from one disease to another.')]]};src.mscs=1;
topics.vasc={views:["diff", "por"],text:[
 ['b',BI('{diff:sm}เมื่อไม่มีหลอดเลือด เซลล์อยู่ได้ด้วยออกซิเจนและสารอาหารที่ซึมจากผิวเท่านั้น {diff:rim}การซึมไปได้ระยะสั้น ไม่ว่าชิ้นจะใหญ่แค่ไหน','{diff:sm}Without blood vessels, cells live only on oxygen and nutrients that diffuse in from the surface. {diff:rim}Diffusion reaches only a short way, whatever the size of the piece.')],
 ['b',BI('{diff:num}ชิ้นที่แน่นและใหญ่กว่าราว 0.5 ลูกบาศก์มิลลิเมตรจึงเลี้ยงให้รอดได้ยาก {diff:mid}ที่ขนาดนั้นเซลล์ทุกตัวยังรอด {diff:big}ถ้าใหญ่กว่านั้นแกนกลางจะตาย','{diff:num}So a dense piece larger than about 0.5 cubic millimeters is hard to keep alive. {diff:mid}At that size every cell still lives. {diff:big}In a bigger one the core dies.')],
 ['n',BI('{por:por}ยังทำชิ้นใหญ่กว่านี้ได้ เพราะโครงมีรูพรุนและยังไม่แน่นในตอนแรก {por:den}แต่เนื้อเยื่อจริงที่สร้างในห้องแล็บจะแน่น จึงต้องเอาชนะข้อจำกัดนี้ให้ได้','{por:por}Larger constructs can still be made, because the scaffold is porous and not dense at the beginning. {por:den}But a real tissue made in the laboratory is dense, so the limit has to be overcome.')]]};src.vasc=1;
topics.ves={views:["ves", "nasa"],text:[
 ['b',BI('{ves:fac}มีสามวิธี ใส่ angiogenic factor เพื่อเรียกหลอดเลือดใหม่เข้ามาหลังฝัง {ves:bed}นำชิ้นงานไปฝังใต้ผิวหนังหรือใน omentum ให้ได้หลอดเลือด {ves:pri}หรือสร้างช่องหลอดเลือดฝอยไว้ข้างใน เช่น ด้วย bioprinting','{ves:fac}There are three strategies. Angiogenic factors call new vessels in after implantation. {ves:bed}The construct can be placed under the skin or in the omentum to gain vessels. {ves:pri}Or capillary channels are built in, for example by bioprinting.')],
 ['n',BI('{nasa:ask}ปัญหานี้สำคัญจน NASA จัดแข่งขัน {nasa:win}ทั้งที่หนึ่งและที่สองใช้ bioprinting สร้างเนื้อเยื่อตับมนุษย์ที่มีของเหลวไหลผ่าน {nasa:day}และเลี้ยงให้มีชีวิตได้ 30 วัน','{nasa:ask}The problem matters so much that NASA set a public challenge. {nasa:win}Both the first and the second winner used bioprinting to make perfused human liver tissue, {nasa:day}and it stayed alive for 30 days.')]]};src.ves=1;
topics.fda={views:["fda"],text:[
 ['b',BI('{fda:it}ผลิตภัณฑ์ชิ้นเดียวอาจมี {fda:three}ทั้งวัสดุ เซลล์มีชีวิต และ growth factor พร้อมกัน','{fda:it}One product can contain {fda:three}a material, living cells and growth factors at the same time.')],
 ['b',BI('{fda:box}มันไม่ใช่แค่ยา อุปกรณ์ หรือ biologic เส้นทางปกติของ FDA จึงใช้ไม่พอดี','{fda:box}It is not simply a drug, a device or a biologic, so the usual FDA routes do not fit.')],
 ['n',BI('{fda:new}ยังต้องพัฒนามาตรฐานและเส้นทางการอนุมัติที่เหมาะสม','{fda:new}Suitable standards and approval pathways still have to be developed.')]]};src.fda=1;
topics.mfg={views:["short"],text:[
 ['b',BI('{short:exp}รองจากเรื่องหลอดเลือด ความท้าทายใหญ่ที่สุดคือการผลิต เพิ่มจำนวนเซลล์ให้พอทำได้ยาก {short:cost}และค่าใช้จ่ายสูง','{short:exp}After vessels, the greatest challenge is manufacturing. It is hard to expand enough cells, {short:cost}and costs are high.')],
 ['n',BI('{short:mon}ขาดระบบติดตามอัตโนมัติและ biosensor ที่ดูการเติบโตและ phenotype ของเซลล์ {short:qc}และ quality control ยังไม่เพียงพอ','{short:mon}There are too few automated monitors and biosensors to follow the growth and the phenotype of the cells, {short:qc}and quality control is not sufficient.')],
 ['n',BI('{short:aut}ยังขาดระบบอัตโนมัติ {short:open}ระบบปิดแบบ modular {short:std}และมาตรฐานร่วมกัน','{short:aut}Automation, {short:open}closed and modular systems {short:std}and common standards are missing.')],
 ['b',BI('{short:cost}ทั้งหมดนี้ต้องลงทุนอีกมาก กว่าผู้ป่วยจะได้ประโยชน์ในวงกว้าง','{short:cost}All of this needs major investment before patients can benefit widely.')]]};src.mfg=1;
topics.line={views:["line", "sysm"],text:[
 ['b',BI('{line:sys}มีเจ็ดด้านที่ต้องพัฒนา ระบบรวม {line:med}น้ำเลี้ยง {line:sup}supply chain, {line:sen}biosensing, {line:qc}quality control {line:pat}ระบบเฉพาะผู้ป่วย {line:cel}และการเพิ่มจำนวนเซลล์','{line:sys}Seven areas need work: the integrated system, {line:med}the media, {line:sup}the supply chain, {line:sen}biosensing, {line:qc}quality control, {line:pat}patient-specific systems {line:cel}and cell expansion.')],
 ['n',BI('{sysm:mod}ระบบในอุดมคติให้น้ำเลี้ยงไหลเข้า bioreactor โดยตรง และเปลี่ยน module สำหรับเลี้ยงและเก็บเซลล์ได้ {sysm:pas}เลี้ยงและวางชั้นเซลล์หลายชนิดได้ในระบบปิดเดียว','{sysm:mod}In the ideal system media flow straight into the bioreactor, and modules for growing and collecting cells can be exchanged. {sysm:pas}Several cell types are passaged and layered in one closed system.')],
 ['n',BI('{sysm:feed}วัดการใช้ glucose อัตโนมัติแล้วปรับอาหารตาม {sysm:fill}มีวิธีมาตรฐานกำหนดความเข้มข้นเซลล์เพื่อรักษา viability และ potency ส่วนการทำให้บริสุทธิ์ ปรับสูตร และบรรจุขวดก็เป็นระบบปิด','{sysm:feed}Glucose use is measured automatically, and the feed is adjusted. {sysm:fill}A standard method sets the cell concentration so that cells stay alive and potent, and purification, formulation and vial filling are closed too.')],
 ['b',BI('{sysm:big}ระบบแบบนี้ควรซื้อมาใช้ได้เลย และขยายเป็นการผลิตจำนวนมากได้ง่าย','{sysm:big}Such systems should be available off the shelf and easy to scale up for mass production.')]]};src.line='Table 50.2+';
topics.media={views:["medm"],text:[
 ['b',BI('{medm:xeno}น้ำเลี้ยงควรเป็นแบบ xeno-free คือไม่มีส่วนประกอบจากสัตว์ {medm:syn}เป้าหมายคือ basal medium ที่ใช้ได้ทั่วไป และชุด serum สังเคราะห์ที่รู้ส่วนประกอบแน่ชัด','{medm:xeno}Culture media should be xeno-free, that is, without animal products. {medm:syn}The goal is a universal basal medium and a panel of synthetic, defined serum substitutes.')],
 ['n',BI('{medm:syn}เริ่มจาก immune cell และ mesenchymal stem cell ของมนุษย์ แล้วขยายไปเนื้อเยื่ออื่น','{medm:syn}Start with human immune cells and mesenchymal stem cells, then extend to other tissues.')],
 ['n',BI('{medm:shp}ระบบขนส่งควรทดสอบกับ stem cell ของมนุษย์ก่อน {medm:liq}สูตรที่ดีขึ้นควรช่วยให้เก็บในรูปของเหลวได้นานขึ้น {medm:frz}และทำ freeze drying ได้ดีขึ้น','{medm:shp}Shipping platforms should first be tested with human stem cells. {medm:liq}Better formulas should lengthen storage as a liquid {medm:frz}and improve freeze drying.')]]};src.media='Table 50.2';
topics.sense={views:["senm"],text:[
 ['b',BI('{senm:gas}เซนเซอร์ที่ดีขึ้นและทำด้วย microfabrication ควรติดตามออกซิเจน คาร์บอนไดออกไซด์ pH osmolarity และ potassium {senm:met}glucose, lactate และ ammonia {senm:gf}รวมถึง growth factor','{senm:gas}Better, microfabricated sensors should follow oxygen, carbon dioxide, pH, osmolarity and potassium, {senm:met}glucose, lactate and ammonia, {senm:gf}and growth factors.')],
 ['n',BI('{senm:state}การตรวจคุณภาพต้องไม่ทำลายผลิตภัณฑ์ วัดความหนาแน่นเซลล์ในสายการผลิต และดูสภาพเซลล์แบบ real time {senm:soft}ซอฟต์แวร์ของกล้องจุลทรรศน์นับและจำแนกโครงสร้าง แล้วนำข้อมูลไปวิเคราะห์หาแบบแผน','{senm:state}Quality control must not destroy the product. Cell density is measured in line, and the state of the cells is watched in real time. {senm:soft}Microscope software counts and recognizes structures, and the data are mined for patterns.')],
 ['b',BI('{senm:one}ไม่มีวิธีเดียวที่เหมาะกับทุกการรักษา ให้เลือกการตรวจที่ใช้ได้กว้างที่สุด หรือการรักษาที่มีผลกระทบสูงที่สุด แล้วทำต้นแบบขึ้นมา','{senm:one}One solution will not fit every therapy. Choose the most universal test, or the therapy with the highest impact, and build a prototype for it.')],
 ['n',BI('{senm:gas}รายการเดียวกันนี้ยังต้องการเครื่องพิมพ์เนื้อเยื่อ และวัสดุที่ดีขึ้นสำหรับเซลล์ที่ต้องเกาะพื้นผิว','{senm:gas}The same list asks for printers for engineered tissues and for better materials for cells that must attach.')]]};src.sense='Table 50.2';
topics.scale={views:["patm"],text:[
 ['b',BI('{patm:pat}การรักษาแบบ autologous ทำให้คนเดียว โรงงานจึงขยายแบบ scale out คือมีสายการผลิตเล็ก ๆ เหมือนกันหลายสาย กระบวนการอาจรวมการสร้างแบบจำลอง anatomy ของผู้ป่วย','{patm:pat}An autologous therapy is made for one person, so the factory scales out: many small, identical lines. The process may include a model of the patient’s anatomy.')],
 ['n',BI('{patm:disp}สายแบบนี้ต้องมีระบบอัตโนมัติกึ่งสากล อุปกรณ์ใช้แล้วทิ้งแบบมาตรฐาน เครื่องฉีดอัตโนมัติ bioreactor ใช้ครั้งเดียวตั้งแต่หยอดเซลล์จนเก็บเกี่ยว และเซนเซอร์ที่ตรวจการปนเปื้อนได้โดยไม่ต้องเปิดระบบ','{patm:disp}Such lines need semi-universal automation, standard disposables, automated injectors, single-use bioreactors from seeding to harvest, and sensors that detect contamination without opening anything.')],
 ['n',BI('{patm:disp}เครื่องที่คุมคาร์บอนไดออกไซด์และอุณหภูมิได้เองอาจมาแทนตู้ incubator แบบเดิม','{patm:disp}Instruments that control carbon dioxide and temperature could even replace the traditional incubator.')],
 ['b',BI('{patm:big}ผลิตภัณฑ์อื่นขยายแบบ scale up คือเลี้ยงชุดใหญ่ใน bioreactor ที่ขยายขนาดได้และเซลล์หนาแน่น คำถามที่ยังเปิดอยู่คือระบบเดียวจะรองรับทั้งความต้องการเล็กและใหญ่ได้หรือไม่','{patm:big}Other products scale up: one large batch in a scalable bioreactor at high cell density. The open question is whether one system can serve both small and large needs.')]]};src.scale='Table 50.2';
topics.end={views:["end"],text:[
 ['b',BI('{end:done}ใน 20 ปีที่ผ่านมา การรักษาแนว regenerative หลายอย่างไปถึงผู้ป่วยแล้ว','{end:done}Many regenerative therapies have reached patients in the past 20 years.')],
 ['b',BI('{end:goal}แต่อวัยวะที่หยิบจากชั้นมาใช้ได้เลย และคำตอบสำหรับโรคเรื้อรังทุกโรค ยังอยู่อีกไกล','{end:goal}Off-the-shelf organs, and regenerative answers for every chronic disease, are still a long way off.')],
 ['n',BI('{end:now}ศัลยแพทย์อยู่ในสาขานี้มาตั้งแต่ต้น และบทบาทยังสำคัญมาก','{end:now}Surgeons have been part of this field from its beginning, and their role remains critical.')]]};src.end=1;
topics.notes={text:[
 ['b',BI('บทเรียนนี้คงเนื้อหาตามที่เล่มพิมพ์ไว้ จุดต่อไปนี้อาจทำให้สับสนถ้าเปิดเทียบกัน','This lesson keeps what the book prints. The points below may confuse you if you compare the two.')],
 ['n',BI('ในเล่มให้ความชุกในสหรัฐ 6.9 ล้านคนกับ 807,920 คน สำหรับไตวายและหัวใจล้มเหลวตามลำดับ ตัวเลขสองตัวนี้น่าจะสลับกัน เพราะรายงานโรคไตที่อ้างถึงนับผู้ป่วยไตวายระยะสุดท้ายราว 808,000 คน การเทียบนี้ไม่ได้มาจากในบท','The book gives a United States prevalence of 6.9 million and 807,920 for kidney failure and heart failure, in that order. The two numbers are probably exchanged, because the cited kidney report counts about 808,000 people with end-stage kidney disease. That comparison does not come from the chapter.')],
 ['n',BI('กราฟค่าใช้จ่ายในเล่มใช้สีของหัวใจล้มเหลวกับไตวายไม่ตรงกับเนื้อหา ในบทเรียนนี้แท่งเป็นไปตามเนื้อหา คือไต 215 และหัวใจ 81','In the printed cost chart the colors for heart failure and kidney failure do not match the text. Here the bars follow the text: 215 for the kidney and 81 for the heart.')],
 ['n',BI('คำอธิบายตัวย่อของแผนที่วัสดุน่าจะผิดบางตัว PA, PC, PE และ PS ในภาพเป็นพลาสติก ไม่ใช่ phospholipid และ WC คือ tungsten carbide','The legend of the materials map explains some letters wrongly. PA, PC, PE and PS are plastics there, not phospholipids, and WC is tungsten carbide.')],
 ['n',BI('ตารางแหล่งเซลล์บอกว่า iPSCs ใช้แบบ autologous ไม่ได้ ทั้งที่เนื้อหาบอกว่าทำจากเซลล์ร่างกายผู้ใหญ่ บทเรียนนี้คงตามตาราง','The table of cell sources says that iPSCs have no autologous use, although the text says they are made from adult body cells. The lesson keeps the table as printed.')],
 ['n',BI('ในตารางเรื่องการผลิต คำว่า dosed น่าจะเป็น closed และ lactose production น่าจะเป็น lactate production','In the manufacturing table the word dosed should probably be closed, and lactose production should probably be lactate production.')],
 ['n',BI('ในเล่มบอกว่าเนื้อเยื่อองคชาตที่สร้างขึ้นได้รับอนุมัติจาก FDA แล้ว แต่แหล่งอ้างอิงเป็นการลงทะเบียนงานวิจัย สถานะของผลิตภัณฑ์เปลี่ยนได้ ควรเช็กก่อนนำไปอ้าง','The book says that engineered penile tissue has been approved by the FDA, but the source it cites is a trial registration. The status of a product can change, so check it before you quote it.')],
 ['n',BI('ในเล่มเขียนว่า total cavopulmonary connection เป็นส่วนหนึ่งของ Glenn procedure แต่ Glenn ต่อเฉพาะ superior vena cava การต่อ inferior vena cava ด้วยมักเรียกว่า Fontan completion การเทียบนี้ไม่ได้มาจากในบท','The book describes the total cavopulmonary connection as part of a Glenn procedure. The Glenn joins only the superior vena cava. Joining the inferior vena cava as well is usually called the Fontan completion. That comparison does not come from the chapter.')],
 ['n',BI('คำอธิบายสั้น ๆ ของคำพื้นฐานและสรีรวิทยา เช่น germ layer, telomere หรือความดันในกระเพาะปัสสาวะ รวมถึงภาพ anatomy เพิ่มเข้ามาเพื่อช่วยให้เข้าใจ ไม่ได้มาจากในบท','Short explanations of basic words and physiology, such as germ layer, telomere or bladder pressure, and the drawings of anatomy were added to help you. They are not from the chapter.')]]};src.notes='Notes';
topics.recall={recall:[
[BI('Tissue engineering ต่างจาก regenerative medicine อย่างไร','How does tissue engineering differ from regenerative medicine?'),BI('เป็นส่วนหนึ่งของ regenerative medicine โดยทั่วไปคือรวมแหล่งเซลล์กับ scaffold สามมิติ เพื่อสร้างเนื้อเยื่อหรืออวัยวะ','It is one part of regenerative medicine. It typically combines a cell source with a three-dimensional scaffold to build a tissue or organ.')],
[BI('ESCs กับ iPSCs เหมือนและต่างกันตรงไหน','What do ESCs and iPSCs share, and how do they differ?'),BI('ทั้งคู่เป็นได้ทุก germ layer และมีแนวโน้มเกิดเนื้องอก แต่ iPSCs ทำจากเซลล์ผู้ใหญ่ที่ถูก reprogram จึงไม่มีข้อถกเถียงทางจริยธรรม','Both can form all germ layers and tend to form tumors. iPSCs are made by reprogramming adult cells, so they lack the ethical controversy.')],
[BI('ทำไมเซลล์จากน้ำคร่ำจึงน่าสนใจ','Why are amniotic fluid stem cells attractive?'),BI('ยังเป็นได้ทั้งสาม germ layer และเพิ่มจำนวนตัวเองได้ แต่ไม่เกิดเนื้องอกหลังฝัง','They still reach all three germ layers and renew themselves, yet they form no tumors after implantation.')],
[BI('Hayflick’s limit ของ MSCs คือเท่าไร','What is Hayflick’s limit for MSCs?'),BI('เพิ่มจำนวนได้ราว 40 รอบ','About 40 population doublings.')],
[BI('ถ้า MSCs หายไปจากร่างกายในไม่กี่วัน มันช่วยได้อย่างไร','If MSCs are cleared within days, how can they help?'),BI('ช่วยด้วยสารที่หลั่ง ซึ่งโดยรวมต้านการอักเสบและทำให้สภาพแวดล้อมเอื้อต่อการหาย','By the factors they secrete, which are overall anti-inflammatory and create a regenerative environment.')],
[BI('Scaffold ในอุดมคติควรสลายเมื่อไร','When should the ideal scaffold disappear?'),BI('เมื่อเซลล์สร้าง ECM ของตัวเองพอที่จะรับแรงได้ โดยไม่ทำให้เกิดการอักเสบเรื้อรังหรือ foreign body reaction','When the cells have laid down enough ECM of their own, and without chronic inflammation or a foreign body reaction.')],
[BI('ไหมเย็บสองชนิดใดทำจาก polymer ที่ใช้เป็น scaffold','Which two sutures are made of scaffold polymers?'),BI('Vicryl (polyglactin หรือ PLGA) และ PDS (polydioxanone)','Vicryl (polyglactin, PLGA) and PDS (polydioxanone).')],
[BI('ในการล้างไตทั้งลูก น้ำยาเข้าและออกทางไหน','In whole-kidney decellularization, where does the fluid enter and leave?'),BI('เข้าทาง renal artery ออกทาง renal vein และ ureter ใช้เวลา 36 ชั่วโมง','It enters the renal artery and leaves by the renal vein and ureter. The process takes 36 hours.')],
[BI('หลักของ bioprinting สามแบบต่างกันอย่างไร','How do the three kinds of bioprinting differ?'),BI('Jetting: หยดทีละหยดจากหัวพ่น Extrusion: ดันเป็นเส้นต่อเนื่องด้วยลม ลูกสูบ หรือเกลียว Laser: แสงกระทบชั้นดูดพลังงานแล้วเซลล์หลุดลงมา','Jetting: single droplets from a nozzle. Extrusion: a steady thread pushed by air, a piston or a screw. Laser: a pulse hits an absorbing layer and cells drop off.')],
[BI('ทำไมหลอดเลือดที่สร้างขึ้นต้องได้รับ pulsatile flow','Why does an engineered vessel need pulsatile flow?'),BI('จังหวะการไหลเลียนแบบร่างกาย ทำให้คล้ายหลอดเลือดจริงมากกว่าเส้นที่ไม่ได้รับการฝึก','It copies the body, and trained vessels resemble native ones more closely than untrained controls.')],
[BI('ห้าขั้นที่ใช้สร้างกระเพาะปัสสาวะคืออะไร','What are the five steps used for the bladder?'),BI('ตัดชิ้นเนื้อ เพิ่มจำนวนเซลล์ หยอดลง scaffold ฝึกใน bioreactor แล้วฝังกลับในคนเดิม','Biopsy, expand the cells, seed the scaffold, precondition in a bioreactor, implant into the same patient.')],
[BI('ผลของ vascular graft ใน 25 คนเป็นอย่างไร','What happened to the 25 patients with vascular grafts?'),BI('ไม่มีการเสียชีวิต แตก หรือติดเชื้อ ติดตามเฉลี่ย 5.5 ปี มี thrombosis หนึ่งคน และ stenosis สี่คน','No deaths, rupture or infection over a mean of 5.5 years. One had a thrombosis and four had a stenosis.')],
[BI('อะไรคืออุปสรรคอันดับแรกของเนื้อเยื่อชิ้นใหญ่','What is the first obstacle to large tissues?'),BI('Vascularization ถ้าพึ่ง diffusion อย่างเดียว ชิ้นที่แน่นใหญ่กว่าราว 0.5 mm³ จะเลี้ยงให้รอดได้ยาก','Vascularization. By diffusion alone, dense pieces larger than about 0.5 mm³ are hard to keep alive.')],
[BI('ทำไม FDA จัดประเภทผลิตภัณฑ์เหล่านี้ได้ยาก','Why are these products hard for the FDA to classify?'),BI('เพราะรวมวัสดุ เซลล์ และ growth factor ไว้ด้วยกัน จึงไม่ใช่แค่ยา อุปกรณ์ หรือ biologic','They combine materials, cells and growth factors, so they are not simply drugs, devices or biologics.')]
]};
// arrow tips moved off the words, found by place.py
const TP={"recipe:sig":[409,145],"recipe:train":[665,201],"recipe:own":[299,402],"nest:fld":[657,109],"nest:stem":[259,249],"nest:eng":[498,265],"nest:art":[821,244],"venn:fld":[306,168],"venn:bio":[455,169],"venn:mat":[350,168],"venn:eng":[690,240],"venn:mid":[479,216],"hist:burn":[249,318],"hist:ten":[584,345],"hist:ips":[904,345],"cost:mkt":[949,509],"cost:gap":[802,343],"grow:a":[132,375],"queue:got":[342,154],"self:free":[861,200],"pot:ecto":[799,82],"pot:meso":[614,278],"pot:endo":[610,343],"esc:egg":[98,148],"esc:emb":[326,169],"esc:ec":[567,171],"esc:any":[671,199],"esc:eth":[787,379],"ips:ad":[133,191],"ips:tf":[647,103],"ips:ip":[751,190],"ips:eth":[370,464],"ips:tum":[371,522],"afs:tel":[597,394],"afs:saf":[588,551],"afm:am":[662,116],"afm:fb":[218,267],"msc:tis":[411,469],"hay:start":[131,438],"hay:stop":[937,139],"lin:m":[172,186],"sec:calm":[682,163],"sec:gone":[945,428],"asym:par":[167,118],"asym:stay":[429,91],"asym:work":[429,239],"asym:org":[501,391],"tab:ethics":[6,156],"tab:tumor":[6,241],"tab:mass":[6,326],"tab:imm":[6,411],"tab:dif":[6,496],"tab:exp":[6,581],"tab:aut":[42,666],"pick:pow":[392,119],"pick:mid":[860,184],"pick:saf":[761,337],"pick:q2":[699,171],"pick:q3":[612,392],"ideal:early":[154,143],"ideal:mid":[479,143],"ideal:late":[817,140],"ideal:fall":[221,429],"ideal:cross":[546,457],"deg:bone":[796,520],"prop:top":[820,101],"prop:att":[170,421],"prop:mech":[506,419],"prop:kin":[827,424],"press:soft":[225,165],"press:ax":[761,388],"ashA:met":[596,143],"ashA:com":[715,187],"ashA:ela":[558,571],"ashB:foa":[344,526],"fam:top":[549,81],"fam:syn":[326,210],"fam:nat":[819,210],"fam:poly":[88,309],"fam:hyd":[253,309],"fam:cer":[409,309],"fam:met":[562,309],"fam:ecm":[735,309],"fam:non":[906,309],"fam:blend":[697,525],"synt:poly":[24,54],"synt:hyd":[270,54],"synt:cer":[520,54],"synt:met":[798,54],"natu:dec":[82,511],"forms:sheet":[123,160],"forms:solid":[374,161],"forms:powd":[623,159],"forms:gel":[858,159],"forms:ink":[869,334],"forms:src":[34,486],"smart:fib":[383,202],"smart:att":[475,171],"smart:calm":[158,434],"smart:feed":[502,435],"smart:call":[873,442],"intent:chip":[132,110],"intent:org":[617,116],"fab:gel":[162,119],"fab:leach":[380,80],"fab:foam":[669,92],"fab:dry":[866,85],"fab:nonw":[251,368],"fab:wov":[502,368],"fab:mold":[747,369],"spin:volt":[150,395],"spin:mat":[888,165],"loom:tex":[151,131],"wash:det":[281,132],"rig:stop":[262,347],"rig:pump":[414,306],"rig:out":[778,349],"rig:rec":[645,519],"corp:cut":[226,365],"corp:ani":[542,120],"corp:ph1":[542,311],"corp:fda":[544,448],"prn:lay":[478,347],"prn:set":[864,325],"jet:drop":[342,473],"ear:wash":[551,271],"las:pul":[301,96],"ink:gel":[180,71],"ink:vis":[44,262],"ink:set":[538,262],"ink:par":[180,485],"ink:ok":[120,677],"seed:prt":[754,323],"loop:res":[588,168],"loop:rate":[328,300],"loop:cham":[738,291],"cham:can":[122,209],"cham:aor":[298,168],"cham:beat":[632,210],"lung1:nat":[121,141],"lung1:dec":[121,515],"lung1:brea":[712,375],"lung1:new":[879,539],"lung1:rat":[866,177],"half:dee":[625,334],"road:gut":[104,120],"road:eso":[300,120],"road:kid":[496,120],"road:imp":[701,120],"road:ski":[943,174],"burn:loss":[461,85],"burn:don":[538,486],"rec:take":[220,119],"rec:susp":[381,122],"five:exp":[295,158],"five:see":[497,158],"five:rea":[701,158],"five:imp":[897,158],"five:own":[509,395],"ureth:str":[501,114],"ureth:flow":[501,392],"vag:lab":[144,234],"vag:res":[919,601],"tcpc:hrt":[422,460],"tcpc:ivc":[300,554],"tevr:ste":[402,374],"tevr:thr":[717,372],"tevr:zero":[401,573],"hda:ned":[396,117],"eso:one":[791,461],"eso:ph":[959,609],"gut:vil":[420,382],"gut:need":[943,153],"gut:pre":[739,409],"kown:res":[502,515],"livd:pig":[857,180],"livd:res":[927,556],"mscb:ski":[451,720],"mway:src":[59,201],"mway:loc":[781,397],"diff:rim":[570,491],"diff:num":[558,600],"nasa:day":[922,204],"fda:it":[194,190],"fda:three":[83,382],"fda:box":[585,247],"fda:new":[839,478],"short:exp":[130,84],"short:mon":[381,84],"short:cost":[624,84],"short:qc":[871,84],"short:aut":[249,364],"short:open":[498,364],"short:std":[746,364],"line:sys":[133,102],"line:med":[376,102],"line:sup":[624,102],"line:sen":[871,102],"line:qc":[255,412],"line:pat":[498,412],"line:cel":[746,412],"sysm:mod":[137,239],"sysm:pas":[372,237],"sysm:fill":[862,235],"sysm:big":[879,443],"medm:xeno":[116,140],"medm:syn":[390,140],"medm:liq":[689,137],"medm:frz":[882,137],"medm:shp":[739,378],"senm:gas":[320,333],"senm:met":[681,408],"senm:one":[149,523],"patm:disp":[475,487],"end:goal":[887,97]};
for(const k in TP)LB[k]=[LB[k][0],...TP[k]];
// spots set by hand after looking at every pointer on the finished page
for(const[k,x,y]of[['pick:q1',516,372],['pick:q2',720,170],['ips:when',322,500],['burn:cov',500,122],['five:own',506,424],['tcpc:ivc',304,588],['hist:burn',240,384],['rec:who',418,480],['blad:when',850,560],['senm:state',900,214],['senm:gf',246,168]])LB[k]=[LB[k][0],x,y];
const XP=BI('ภาพเสริม','Extra picture');
for(const k in topics)if(src[k])topics[k].src=[src[k]===1?XP:src[k].replace('+',' · '+XP)];
Book.add("ch50",{topics,views:GV,labels:LB,names:GN,titles:GT,new2:own});
}
// Arrow tips moved off the words, inside the picture and next to their part (measured on the finished pages, phone and desktop)
{const L=Book.data.ch50.labels,T={"nest:fld":[663,133],"venn:bio":[471,189],"hist:burn":[224,351],"cost:gut":[306,120],"cost:mkt":[960,514],"grow:a":[165,391],"pot:ecto":[923,82],"ips:tf":[676,126],"ips:back":[445,232],"tab:aut":[31,605],"ideal:fall":[244,458],"ideal:cross":[620,493],"deg:bone":[807,515],"press:ax":[769,378],"fam:top":[572,110],"fam:syn":[331,234],"fam:nat":[825,234],"sut:safe":[842,167],"lung1:brea":[724,375],"half:med":[649,570],"five:own":[483,395],"blad:when":[903,518],"vag:res":[927,565],"tcpc:ivc":[270,604],"tcpc:hrt":[428,485],"tevr:zero":[407,597],"eso:ph":[717,554],"gut:need":[943,220],"gut:pre":[755,375],"kown:res":[517,534],"mscb:ski":[422,659],"diff:num":[547,550],"nasa:day":[938,238],"fda:three":[77,406],"fda:new":[859,462],"sysm:feed":[649,236],"senm:one":[160,545]};for(const k in T)if(L[k])L[k]=[L[k][0],T[k][0],T[k][1],L[k][3]]}
