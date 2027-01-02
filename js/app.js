// Book.list(chapters) comes from chapters/list.js; Book.add(id, content) comes from each chapter's own file, loaded when it is opened.
const Book={parts:[],chapters:[],data:{},list(p){this.data={};this.parts=p;this.chapters=p.flatMap(x=>x.chapters).filter(c=>c.sections);App.start()},add(id,d){this.data[id]=d}};
const App=(()=>{
const PDFEN=true; // a chapter with pdf:"pdf/NNN.pdf" gets a download button; its English copy is in pdf/en/. pdf:"pdf/en/NNN.pdf" is English for both languages
const $=s=>document.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,KEY='pocketsabiston:v1';
const ICON={play:'<path d="M8 5l11 7-11 7z"/>',pause:'<path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/>'},tick='<span class="dot"><svg viewBox="0 0 24 24"><path d="M5 13l4 4 10-10"/></svg></span>';
let mem={done:{},last:'',at:0,rate:1};try{mem={...mem,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(mem))}catch(e){}};
let route='',ch=null,sec=null,P=[],cur=-1,run=0,state='idle',own=false,sound=true,rate=mem.rate||1,mpc=Voice.MS()/rate,heard=0,sub=0,tm=[],query='',hold=false,keep=null,wait=0;
// ---------- routes: #home, #ch1, #ch1-wall ----------
const secs=c=>c.sections,key=(c,s)=>`${c.id}-${s[0]}`,isDone=k=>!!mem.done[k];
const find=r=>{const[a,b]=r.split('-'),c=Book.chapters.find(c=>c.id===a);if(!c){const n=+(/^ch(\d+)$/.exec(r)||[])[1],j=n&&Book.chapters.find(c=>c.n>=n);return j?{c:j,s:secs(j).find(s=>s[2].includes(`(Ch. ${n})`))||secs(j)[0]}:null}return{c,s:secs(c).find(s=>s[0]===b)||secs(c)[0]}};
const near=d=>{const L=Book.chapters.filter(c=>!c.read===!ch.read).flatMap(c=>secs(c).map(s=>({c,s}))),i=L.findIndex(x=>x.c===ch&&x.s===sec);return L[i+d]};
async function go(r,o={}){
 r=r||'home';const f=find(r);route=f?key(f.c,f.s):'home';
 const h=location.hash.slice(1);if(h!==route)(h||'home')===r?history.replaceState(null,'','#'+route):location.hash=route; // an address that stands for another (#ch94) is replaced, so the back button does not return to it
 halt();toc(false);if(!f){ch=sec=null;home();return}
 ch=f.c;sec=f.s;if(!Book.data[ch.id]){if(!hold)$('#main').innerHTML=`<p class="msg">${BI('กำลังเปิดบทเรียน','Opening the lesson')}</p>`;try{await load(ch)}catch(e){if(route===key(f.c,f.s)){$('#main').innerHTML=`<div class="msg"><p>${BI('เปิดบทนี้ไม่ได้ ตรวจอินเทอร์เน็ตแล้วลองอีกครั้ง','This chapter could not open. Check the connection and try again')}</p><button class="go" id="again">${BI('ลองอีกครั้ง','Try again')}</button></div>`;$('#again').onclick=()=>go(r,o)}return}if(route!==key(f.c,f.s))return}
 topic(o);
}
// a chapter with read:1 is a plain reading page (appendix): no voice, no pictures, and it is never the "continue" lesson
const nm=c=>c.read?`Appendix ${c.no}`:`${BI('บทที่',c.n?'Chapters':'Chapter')} ${c.no}`;
const load=c=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=c.file;s.onload=()=>Book.data[c.id]?ok():no();s.onerror=no;document.body.append(s)});
addEventListener('hashchange',()=>{const r=location.hash.slice(1)||'home';if(r!==route)go(r)});
// ---------- contents ----------
const item=c=>s=>{const k=key(c,s);return`<li><a href="#${k}" class="${isDone(k)?'done':''}" ${k===route?'aria-current="page"':''}>${tick}<span>${esc(s[1])}</span></a></li>`};
// words of the search box: each has to be in the name of the topic or of its chapter, in any order
const words=q=>q.split(/\s+/).filter(Boolean),low=c=>c._l??={t:`${c.no} ${c.title}`.toLowerCase(),s:secs(c).map(s=>String(s[1]).toLowerCase())};
const named=(c,q)=>words(q).every(w=>low(c).t.includes(w))||c.n>=+q,hits=(c,q)=>{if(named(c,q))return secs(c);const W=words(q),L=low(c),T=W.filter(w=>!L.t.includes(w));return q.length>1?secs(c).filter((s,i)=>T.every(w=>L.s[i].includes(w))):[]};
// the topics of a folded chapter are written only when it is unfolded (the whole book has more than 10,000)
const fill=d=>{const l=d.querySelector(':scope>.secs');if(!l||l.childElementCount)return;const c=Book.chapters.find(c=>c.id===d.dataset.ch);if(c)l.innerHTML=items(c,d.dataset.q||'')||items(c,'')};
document.addEventListener('toggle',e=>{if(e.target.open&&e.target.dataset?.ch)fill(e.target)},true);
// a long chapter can set groups:{first topic id:"group name"}; each group folds, and the one being studied is open
const items=(c,q)=>{const L=q?hits(c,q):secs(c);if(!c.groups||q)return L.map(item(c)).join('');
 const g=[];L.forEach(s=>{if(c.groups[s[0]]||!g.length)g.push({n:c.groups[s[0]]||'',s:[]});g.at(-1).s.push(s)});const now=Math.max(0,g.findIndex(x=>x.s.some(s=>key(c,s)===(route==='home'?mem.last:route))));
 return g.map((x,i)=>`<li class="grp"><details ${i===now?'open':''}><summary>${esc(x.n)}<small>${x.s.filter(s=>isDone(key(c,s))).length}/${x.s.length}</small></summary><ol class="secs">${x.s.map(item(c)).join('')}</ol></details></li>`).join('')};
// ---------- PDF summary of a chapter (c.pdf in list.js) ----------
// Inside Claude a page saves files only through the downloads capability; on any other site the link itself downloads.
const DL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10.500l5 5 5-5M5 20h14"/></svg>',pdfOf=c=>Lang.en&&PDFEN&&!c.pdf.includes('/en/')?c.pdf.replace('pdf/','pdf/en/'):c.pdf,pdfName=c=>`Pocket Sabiston ${c.read?'Appendix ':''}${c.no} ${c.title}${pdfOf(c).includes('/en/')?' - English':''}.pdf`.replace(/–/g,'-').replace(/[^A-Za-z0-9ก-๙ ._-]/g,'');
const pdfBtn=(c,long)=>c.pdf?`<a class="pdf${long?' long':''}" href="${esc(pdfOf(c))}" download="${esc(pdfName(c))}" data-pdf="${c.id}" aria-label="${BI('ดาวน์โหลด PDF','Download PDF')} ${esc(c.title)}">${DL}<span>${long?BI('PDF สรุปบทนี้','PDF of this chapter'):'PDF'}</span></a>`:'';
const files=window.claude?.use?window.claude.use('downloads').catch(()=>null):null;
document.addEventListener('click',async e=>{const a=e.target.closest('a[data-pdf]');if(!a)return;if(!files)return;e.preventDefault();if(a.dataset.busy)return;
 const c=Book.chapters.find(c=>c.id===a.dataset.pdf),t=a.querySelector('span'),was=t.textContent,say=(m,ms)=>{t.textContent=m;setTimeout(()=>{t.textContent=was;delete a.dataset.busy;a.removeAttribute('aria-busy')},ms)};
 a.dataset.busy=1;a.setAttribute('aria-busy','true');t.textContent=BI('รอสักครู่','Please wait');
 try{const[d,r]=await Promise.all([files,fetch(pdfOf(c))]);if(!d||!r.ok)throw{code:d?'fetch':'unavailable'};await d.save({filename:pdfName(c),data:await r.blob()});say(BI('บันทึกแล้ว','Saved'),2500)}
 catch(x){x?.code==='declined'?say(was,0):say(x?.code==='host_unavailable'?BI('เปิดใน browser ก่อน','Open in a browser first'):BI('ลองใหม่','Try again'),3500)}});
const pct=c=>Math.round(secs(c).filter(s=>isDone(key(c,s))).length/secs(c).length*100);
const drawToc=()=>{$('#toc').innerHTML=Book.chapters.map(c=>c.read?`<a class="allch" href="#${key(c,secs(c)[0])}" ${c===ch?'aria-current="page"':''}>${nm(c)}: ${esc(c.title)}</a>`:`<details data-ch="${c.id}" ${c===ch?'open':''}><summary>${c.no}. ${esc(c.title)}</summary><ol class="secs">${c===ch?items(c):''}</ol></details>`).join('')+`<a class="allch" href="#home">${BI('ดูบททั้งหมด','See all chapters')}</a>`;inToc()};
// the topic being studied is brought to the middle of the contents
const inToc=()=>{const t=$('#toc'),a=t.querySelector('[aria-current]');if(a){const r=a.getBoundingClientRect(),q=t.getBoundingClientRect();if(r.top<q.top+8||r.bottom>q.bottom-90)t.scrollTop+=r.top-q.top-q.height/2+r.height/2}};
const toc=o=>{const t=$('#toc'),was=t.classList.contains('open');t.classList.toggle('open',o);$('#veil').hidden=!o;$('#menu').setAttribute('aria-expanded',o);if(o){inToc();(t.querySelector('[aria-current]')||t.querySelector('summary'))?.focus({preventScroll:true})}else if(was)$('#menu').focus()};
$('#skip').onclick=()=>$('#main').focus();
$('#menu').onclick=()=>toc(!$('#toc').classList.contains('open'));$('#veil').onclick=()=>toc(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#toc').classList.contains('open')){e.preventDefault();toc(false)}});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();if(a.dataset.org)return pick(a.dataset.org);go(a.getAttribute('href').slice(1),{play:a.dataset.play!=null})});
// ---------- home ----------
let only=null;
const all=()=>Book.parts.flatMap(p=>p.chapters),byNo=n=>all().find(c=>c.no===n);
// left: how many topics a search may still unfold, so that one letter does not write the whole book at once
let left=0,only1=false;
const row=(c,q)=>{const meta=`${c.pg} ${BI('หน้า','pages')}${c.on?' · online only':''}${c.en&&!Lang.en?' · บทเรียนภาษาอังกฤษ':''}${only&&!c.sections?` · ${BI('ยังไม่เปิดเรียน','not open yet')}`:''}`;
 if(!c.sections)return q&&!`${c.no} ${c.title}`.toLowerCase().includes(q)?'':`<div class="wait" id="w${c.no}"><span class="no">${c.no}</span><span lang="en">${esc(c.title)}<small>${meta}</small></span></div>`;
 const n=q?hits(c,q).length:0;if(q&&!n&&!named(c,q))return'';const un=q&&!named(c,q)&&(left-=n)>=0||q&&only1;
 return`<div class="cw"><details class="chap" data-ch="${c.id}" ${q?`data-q="${esc(q)}"`:''} ${un?'open':''}><summary><span class="no${c.n?' rng':''}">${c.no}</span><span><b lang="en">${esc(c.title)}</b><small>${secs(c).length} ${BI('หัวข้อ','topics')} · ${meta}<span class="pct" role="img" aria-label="${BI('เรียนแล้ว','Completed')} ${pct(c)}%"><i style="width:${pct(c)}%"></i></span></small></span></summary><ol class="secs">${un?items(c,q)||items(c,''):''}</ol></details>${pdfBtn(c)}</div>`};
// the whole book in one long list, in the order of its contents; "only" holds the chapters of an organ that was pressed on the first picture
const chapList=q=>{left=120;only1=!!q&&Book.chapters.filter(c=>named(c,q)).length===1;return(only?`<p class="picked"><span>${BI(`${only.length} บทของอวัยวะที่เลือก`,`${only.length} ${only.length>1?'chapters':'chapter'} for this organ`)}</span><button id="allch">${BI('ดูสารบัญทั้งเล่ม','Show the full contents')}</button></p>`:'')+(Book.parts.map(p=>{const C=only?p.chapters.filter(c=>only.includes(c.no)):p.chapters,b=C.map(c=>row(c,only?'':q)).join('');
 return b&&`<section class="part"><header><img src="img/${p.pic}.webp" alt="" width="52" height="52" loading="lazy"><h3 lang="en">${p.no}. ${esc(p.part)}</h3></header><div class="rows2">${b}</div></section>`}).join('')||`<p class="msg">${BI('ไม่เจอบทหรือหัวข้อนี้ ลองคำอื่น','Nothing found. Try another word')}</p>`)};
const redraw=()=>{$('#chaps').innerHTML=chapList(query);const b=$('#allch');if(b)b.onclick=()=>{only=null;redraw()}};
// the language is chosen by the switch at the top of every page or by the box on the first screen: the contents and any open chapter are read again in the new one
const langBox=()=>`<label class="lang"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3.500 6 3.500 9s-.5 6-3.500 9c-3-3-3.500-6-3.500-9S9 6 12 3z"/></svg><span>${BI('ภาษา','Language')}</span><select id="lang"><option value="th" lang="th" ${Lang.en?'':'selected'}>ภาษาไทย</option><option value="en" lang="en" ${Lang.en?'selected':''}>English</option></select><svg class="dn" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.500l6 6 6-6"/></svg></label>`;
// the reader stays at the same sentence, with the same boxes open, when the language changes
const marks=()=>$$('#main h1,#main h2,#main summary,#main .wait,#main .lec span,#main .drug,#main .refs li'),seen=e=>e.getClientRects().length;
const place=()=>{const s=$('.stage'),low=s&&innerWidth<860?s.getBoundingClientRect().bottom:64,M=marks(),i=M.findIndex(e=>seen(e)&&e.getBoundingClientRect().top>=low-6);return{route,cur,y:scrollY,i,n:M.length,top:i<0?0:M[i].getBoundingClientRect().top,open:$$('#main details').map(d=>d.open),full:$$('#main details[data-ch]').filter(d=>d.querySelector('.secs a')).map(d=>d.dataset.ch),box:document.activeElement?.id==='lang'}};
const back=k=>{if(k.route!==route)return;k.full.forEach(c=>{const d=$(`#main details[data-ch="${c}"]`);if(d)fill(d)});const D=$$('#main details');if(D.length===k.open.length)D.forEach((d,i)=>d.open=k.open[i]);if(k.cur>0&&P[k.cur]){cur=k.cur;P[cur].classList.add('on');show(cur,0)}
 const M=marks(),e=M.length===k.n&&M[k.i];scrollTo(0,k.y<10?0:e&&seen(e)?scrollY+e.getBoundingClientRect().top-k.top:k.y);if(k.box)$('#lang')?.focus({preventScroll:true})};
$('#lg').onclick=()=>setLang(Lang.en?'th':'en');
function setLang(v){keep??=place();wait++;halt();Lang.set(v);Voice.relang();mpc=Voice.MS()/rate;query='';const s=document.createElement('script');s.src='chapters/list.js';s.onerror=()=>{wait=Math.max(0,wait-1);if(wait)return;keep=null;Lang.set(v==='en'?'th':'en');Voice.relang()};document.body.append(s)}
// the operative field on the first screen: every organ is its own picture and opens its chapters. No names are drawn; screen readers get them from aria-label.
const HOLE='M330 2C300 88 262 130 176 156C96 182 62 248 56 358C48 620 50 1010 54 1364C56 1476 118 1532 236 1534C400 1538 600 1538 764 1534C882 1532 944 1476 946 1364C950 1010 952 620 944 358C938 248 904 182 824 156C738 130 700 88 670 2C560 -4 440 -4 330 2Z';
const WALL={id:'wall',name:'Abdominal wall',ch:[37,79,80,81]},SKIN={id:'skin',name:'Skin and soft tissue',ch:[35,43,45,63,64]};
const link=(o,s,i=0)=>{const L=o.ch.map(byNo).filter(Boolean),c=L.length===1&&L[0].sections?L[0]:null;return`<a class="org o-${o.id}" href="#${c?(mem.last&&find(mem.last)?.c===c?mem.last:c.id):'home'}" ${c?'':`data-org="${o.ch.join(' ')}"`} style="--i:${i}" aria-label="${o.name}, ${BI('บทที่',o.ch.length>1?'chapters':'chapter')} ${o.ch.join(', ')}">${s}</a>`};
const organ=(o,i)=>link(o,`<g class="up"><g class="mv">${o.im.map(([f,x,y,w,h])=>`<image href="img/cover/${f}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`).join('')}</g><path class="gl" d="${o.d}"/></g><path class="hp" d="${o.d}"/>`,i);
const field=()=>{const top=['breast','groin'],off=['arm','hand','leg'],A=COVER.filter(o=>!top.includes(o.id)&&!off.includes(o.id)),B=COVER.filter(o=>top.includes(o.id)),Z=COVER.filter(o=>off.includes(o.id));
 return`<svg class="field" viewBox="-128 -124 1256 2264" role="group" aria-label="${BI('เลือกบทจากอวัยวะ','Choose chapters by organ')}"><defs><linearGradient id="fs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbdcc0"/><stop offset=".5" stop-color="#efbf9a"/><stop offset="1" stop-color="#cf9068"/></linearGradient><radialGradient id="fc" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#8a2f2b"/><stop offset=".6" stop-color="#5f1b1b"/><stop offset="1" stop-color="#360c0f"/></radialGradient><linearGradient id="fh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d8088"/><stop offset="1" stop-color="#0a474c"/></linearGradient><clipPath id="fw"><rect x="-44" y="-34" width="1088" height="1588" rx="54"/></clipPath></defs>
 ${Z.map((o,i)=>organ(o,27+i)).join('')}
 <path d="M-96 -92C240 -62 760 -100 1092 -88C1110 420 1088 1150 1106 1612C760 1592 240 1622 -104 1610C-86 1130 -112 400 -96 -92Z" fill="url(#fh)"/><path d="M10 -84C0 -62 -14 -46 -34 -36M990 -82C1000 -62 1016 -46 1034 -36M-34 1558C-60 1574 -80 1588 -98 1604M1034 1558C1060 1576 1084 1590 1100 1606M420 -80C428 -62 420 -52 432 -38M700 1602C706 1586 696 1574 704 1560" fill="none" stroke="#062f33" stroke-opacity=".55" stroke-width="8" stroke-linecap="round"/>
 <g clip-path="url(#fw)">${link(SKIN,'<rect class="sk" x="-44" y="-34" width="1088" height="1588" fill="url(#fs)"/><path class="gl sk" d="M-44 -34H1044V1554H-44Z"/>',26)}
 <g class="in"><path d="${HOLE}" fill="url(#fc)"/><path d="${HOLE}" fill="none" stroke="#1c0507" stroke-opacity=".5" stroke-width="70"/></g>
 ${A.map(organ).join('')}
 ${link(WALL,`<g class="up2"><path d="${HOLE}" fill="none" stroke="#a5653f" stroke-width="46"/><path d="${HOLE}" fill="none" stroke="#f3cd76" stroke-width="36"/><path d="${HOLE}" fill="none" stroke="#fbe6ac" stroke-width="11" stroke-dasharray="17 23" stroke-linecap="round"/><path d="${HOLE}" fill="none" stroke="#e0ad4c" stroke-width="6" stroke-dasharray="6 33" stroke-dashoffset="12" stroke-linecap="round" transform="translate(0 7)"/></g><path class="gl wl" d="${HOLE}"/><path class="hp wl" d="${HOLE}"/>`,24)}
 ${B.map((o,i)=>organ(o,22+i)).join('')}</g>
 <rect x="-44" y="-34" width="1088" height="1588" rx="54" fill="none" stroke="#0a3d42" stroke-width="26"/><rect x="-44" y="-34" width="1088" height="1588" rx="54" fill="none" stroke="#58b3b3" stroke-width="5" stroke-dasharray="22 14"/>
 ${[[-40,-30,45],[1040,-30,135],[1040,1550,225],[-40,1550,315]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r-45}) scale(2)"><path d="M-8 -8C10 -2 22 4 34 26M-8 -8C-2 10 4 22 26 34" fill="none" stroke="#5c6c72" stroke-width="9" stroke-linecap="round"/><path d="M-8 -8C10 -2 22 4 34 26M-8 -8C-2 10 4 22 26 34" fill="none" stroke="#e8eef0" stroke-width="5" stroke-linecap="round"/><circle cx="6" cy="6" r="6" fill="#c3ced2" stroke="#5c6c72" stroke-width="2.500"/></g>`).join('')}</svg>`};
const pick=v=>{only=v.split(' ').map(Number);query='';$('#find').value='';redraw();$('.list').scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})};
function home(){
 if(!hold)only=null;
 const f=mem.last&&find(mem.last),c0=Book.chapters[0],held=L=>L.reduce((n,c)=>n+(c.n||1),0),A=held(all()),O=held(Book.chapters);document.title='Pocket Sabiston';$('#where').textContent='';$('#bar').hidden=true;
 $('#main').innerHTML=`<section class="hero"><div class="ht"><h1>Pocket Sabiston</h1><p class="sub">${BI(`ศัลยศาสตร์ ${A} บท กดอวัยวะในภาพเพื่อเปิดบทนั้น หรือไล่ตามสารบัญ`,`${A} chapters of surgery. Press an organ to open its chapters, or follow the contents`)}</p><a class="go" data-play href="#${f?mem.last:key(c0,secs(c0)[0])}"><svg viewBox="0 0 24 24">${ICON.play}</svg><span><small>${f?BI('เรียนต่อ','Continue'):`${BI('เริ่มบทที่','Start chapter')} ${c0.no}`}</small> ${esc(f?f.s[1]:c0.title)}</span></a><div class="meta">${langBox()}<p class="prog"><b>${O}</b> ${BI(`จาก ${A} บทเปิดแล้ว`,`of ${A} chapters open`)}<span class="pct"><i style="width:${Math.max(1.500,O/A*100)}%"></i></span></p></div></div>${field()}</section>
 <section class="list"><h2>${BI('สารบัญทั้งเล่ม','Full contents')}</h2><input type="search" id="find" placeholder="${BI('ค้นหาชื่อบท เลขบท หรือหัวข้อ','Search by chapter name, number or topic')}" aria-label="${BI('ค้นหาชื่อบท เลขบท หรือหัวข้อ','Search by chapter name, number or topic')}"><div id="chaps"></div></section>
 <footer class="foot"><p>${BI('สรุปเพื่อการเรียนส่วนตัว เขียนใหม่โดยอ้างอิง Sabiston Textbook of Surgery ฉบับที่ 22 '+(Fig.any?'ภาพที่มีเลข Fig ครอปจากในเล่ม ลิขสิทธิ์เป็นของ Elsevier และเจ้าของภาพเดิม ':'')+'เลขหน้าในแต่ละหัวข้อคือหน้าในเล่ม ไม่ใช่เว็บของสำนักพิมพ์ และใช้แทนการตัดสินใจทางคลินิกไม่ได้','Personal study notes, rewritten with reference to the Sabiston Textbook of Surgery, 22nd edition. '+(Fig.any?'Pictures with a Fig number are cropped from the book and belong to Elsevier and the original owners. ':'')+'Page numbers refer to the book. This is not a site of the publisher and does not replace clinical judgment')}</p><p class="cred">${BI(`ภาพกายวิภาคสร้างจากโมเดล 3 มิติ <a href="https://www.z-anatomy.com">Z-Anatomy</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>) และ BodyParts3D © The Database Center for Life Science (<a href="https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en">CC BY-SA 2.1 Japan</a>) ปรับสี ตัดส่วน และเพิ่มเส้นกับป้ายแล้ว ใช้ต่อได้ตามสัญญาเดียวกัน`,`Anatomy pictures are made from the 3D models <a href="https://www.z-anatomy.com">Z-Anatomy</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>) and BodyParts3D © The Database Center for Life Science (<a href="https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en">CC BY-SA 2.1 Japan</a>), recolored and cut, with lines and labels added. They may be reused under the same license`)}</p></footer>`;
 const i=$('#find');i.value=query;i.oninput=()=>{query=i.value.trim().toLowerCase();only=null;redraw()};redraw();
 $('#lang').onchange=e=>setLang(e.target.value);
 drawToc();if(!hold)scrollTo(0,0);
}
// ---------- one topic ----------
// src of a topic: lines under the text that say where its pictures come from
// lecture text: "{view:part|view:part}words spoken while pointing there{view:part}next words"
const pieces=t=>t.split(/(?=\{)/).map(s=>{const m=s.match(/^\{([^}]*)\}([\s\S]*)$/);return`<span data-c="${m?m[1]:''}">${esc(m?m[2]:s)}</span>`}).join('');
const lines=t=>String(t||'').split('|').filter(Boolean).map(x=>`<span>${esc(x)}</span>`).join('');
function reading(){
 const D=Book.data[ch.id],pv=near(-1),nx=near(1),link=(x,w,cl)=>x?`<a href="#${key(x.c,x.s)}" class="${cl}"><small>${w}</small>${nm(x.c)}: ${esc(x.c.title)}</a>`:'';
 document.title=`${ch.title} | Pocket Sabiston`;$('#where').textContent=`${nm(ch)}  ${ch.title}`;P=[];cur=-1;$('#bar').hidden=true;
 $('#main').innerHTML=`<article class="topic read"><p class="crumb"><span>${nm(ch)}${sec[2]?` · ${BI('หน้า','page')} ${esc(sec[2])}`:''}</span>${pdfBtn(ch,1)}</p><h1>${esc(ch.title)}</h1><nav class="jump" aria-label="${BI('ไปที่กลุ่มยา','Go to a drug group')}">${D.read.map((g,i)=>`<button data-i="${i}">${esc(g.h)}</button>`).join('')}</nav>
 ${D.read.map(g=>`<section><h2 tabindex="-1">${esc(g.h)}</h2>${g.p?`<ul class="gen">${g.p.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}${(g.n||[]).map(t=>`<p class="nt">${esc(t)}</p>`).join('')}
 <div class="drugs ${/^(ขนาดยา|Dos)/.test(g.head[0])?"dose":""}"><div class="dh" aria-hidden="true"><span></span>${g.head.map(h=>`<span>${esc(h)}</span>`).join('')}</div>${g.rows.map(([a,b,c,d,n])=>`<div class="drug"><h3>${esc(a)}${b?`<small>${esc(b)}</small>`:''}</h3>${[c,d].map((t,i)=>t?`<div class="c${i}"><small>${esc(g.head[i])}</small>${lines(t)}${i===1&&n?`<p class="nt">${esc(n)}</p>`:''}</div>`:i&&n?`<div class="c1"><p class="nt">${esc(n)}</p></div>`:'').join('')}</div>`).join('')}</div></section>`).join('')}
 ${D.refs?`<h2 class="rf">${BI('อ่านเพิ่ม','Further reading')}</h2><ul class="refs">${D.refs.map(([t,u])=>`<li><a href="${esc(u)}">${esc(t)}</a></li>`).join('')}</ul>`:''}<nav class="turn" aria-label="${BI('เปลี่ยนหน้า','Change page')}">${link(pv,BI('ก่อนหน้า','Previous'),'bk')}${link(nx,BI('ถัดไป','Next'),'fw')||`<a href="#home" class="fw"><small>${BI('จบแล้ว','Finished')}</small>${BI('กลับหน้ารวมบท','Back to all chapters')}</a>`}</nav></article>`;
 $$('.jump button').forEach(b=>b.onclick=()=>{const h=$$('.read section h2')[+b.dataset.i];h.focus({preventScroll:true});h.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})});
 scrollTo(0,0);drawToc();
}
function topic(o){
 if(ch.read)return reading();
 const D=Book.data[ch.id],T=D.topics[sec[0]]||{},n=secs(ch).indexOf(sec),pv=near(-1),nx=near(1);
 document.title=`${sec[1]} | Pocket Sabiston`;$('#where').textContent=`${nm(ch)}  ${ch.title}`;
 const text=(T.text||[]).map(([k,t])=>`<p class="${k}">${pieces(t)}</p>`).join(''),cr=[...new Set([...(T.views||[]).map(v=>D.credits?.[v]).filter(Boolean),...T.src||[]])].map(c=>`<p class="cred">${esc(c)}</p>`).join('');
 const link=(x,w,cl)=>x?`<a href="#${key(x.c,x.s)}" class="${cl}"><small>${w}</small>${x.c!==ch?`${nm(x.c)} `:''}${esc(x.s[1])}</a>`:'';
 $('#main').innerHTML=`<article class="topic"><p class="crumb"><span>${BI(`หัวข้อ ${n+1} จาก ${secs(ch).length}`,`Topic ${n+1} of ${secs(ch).length}`)}${sec[2]?` · ${BI('หน้า','page')} ${esc(sec[2])}`:''}</span>${pdfBtn(ch,1)}</p><h1>${esc(sec[1])}</h1>
 ${T.views?`<div class="pics"><div class="stage" style="--r:${Draw.ratio(T,D)}"></div><div class="lec">${text}${cr}</div></div>`:text?`<div class="lec" style="margin-top:14px">${text}</div>`:''}
 ${T.recall?`<div class="qa">${T.recall.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`:''}${T.refs?`<h2 style="font-size:19px;margin-top:32px">${BI('อ่านเพิ่ม','Further reading')}</h2><ul class="refs" style="margin-top:8px">${T.refs.map(([t,u])=>`<li><a href="${esc(u)}">${esc(t)}</a></li>`).join('')}</ul>`:''}
 <nav class="turn" aria-label="${BI('เปลี่ยนหัวข้อ','Change topic')}">${link(pv,BI('ก่อนหน้า','Previous'),'bk')}${link(nx,BI('ถัดไป','Next'),'fw')||`<a href="#home" class="fw"><small>${BI('จบแล้ว','Finished')}</small>${BI('กลับหน้ารวมบท','Back to all chapters')}</a>`}</nav></article>`;
 if(T.views)Stage.build($('.stage'),T,D);
 P=text?[$('.topic h1'),...$$('.lec span')]:[];P.forEach((p,i)=>p.onclick=()=>state==='idle'?mark(i,true):play(i));
 const at=o.at??(route===mem.last?Math.min(mem.at||0,P.length-1):0);mem.last=route;if(!text)mem.done[route]=1;save();
 $('#bar').hidden=!P.length;$('#seek').max=Math.max(1,P.length-1);$('#seek').value=0;cur=-1;$$('.topic h1,.lec span').forEach(e=>e.classList.remove('on'));scrollTo(0,0);drawToc();
 if(P.length){if(at>0&&!o.play){cur=at;$('#seek').value=at}tell();if(o.play)play(Math.max(0,at))}
}
// ---------- player ----------
const say=i=>{if(i)return P[i].textContent.replace(/\s+/g,' ').trim();const n=secs(ch).indexOf(sec),BI=(t,e)=>Lang.en||ch.en?e:t;return n?BI(`ต่อไปหัวข้อเรื่อง ${sec[1]}`,`Next topic: ${sec[1]}`):BI(`บทที่ ${String(ch.no).replace('-',' ถึง ')} ${ch.title} เริ่มจากหัวข้อเรื่อง ${sec[1]}`,`Chapter${ch.n?'s':''} ${String(ch.no).replace('-',' to ')}. ${ch.title}. We start with: ${sec[1]}`)};
// a chapter with audio:"audio/NN" has recordings (NN/topic id.mp3) and their times (NN.json: {topic id:{h:hash of the words, t:[[start,end], ...]}}); if the words have changed since, the live voice reads the topic
const hash=t=>{let h=2166136261;for(const c of t){h=Math.imul(h^c.codePointAt(0),16777619)}return(h>>>0).toString(36)},times={};
const aud=()=>ch&&(Lang.en?ch.audioEn:ch.audio);
const recOf=async()=>{if(!aud())return null;const T=await(times[aud()]??=fetch(aud()+'.json').then(r=>r.ok?r.json():null).catch(()=>null)),r=T?.[sec[0]];return r&&r.t.length===P.length&&r.h===hash(P.map((p,i)=>say(i)).join('\n'))?r.t:null};
const cues=i=>(P[i].dataset.c||'').split('|'),stage=()=>$('.stage');
const show=(i,k)=>{sub=k;const s=stage();if(s)Stage.point(s,i?cues(i)[k]:'')};
const tell=m=>$('#now').textContent=(m&&String(m))||(aud()?sec?.[1]||'':own&&!sound?BI('แตะรูปลำโพงเพื่อเปิดเสียง','Tap the speaker to turn on sound'):Voice.kind==='silent'?BI('เครื่องนี้ไม่มีเสียงอ่านภาษาไทย กดเล่นเพื่อดูลูกศรเดินตามข้อความ','This device has no English voice. Press play to follow the arrow with the text'):sec?sec[1]:'');
function mark(i,quiet){
 tm.forEach(clearTimeout);tm=[];P.forEach((p,k)=>p.classList.toggle('on',k===i));cur=i;$('#seek').value=i;mem.at=i;mem.last=route;save();show(i,0);
 if(quiet)cues(i).forEach((c,k)=>k&&tm.push(setTimeout(()=>show(i,k),k*1300)));
 if(!i){scrollTo({top:0,behavior:calm?'auto':'smooth'});return}
 const s=stage(),wide=innerWidth>=860,off=s&&!wide?52+s.offsetHeight+10:70,r=P[i].getBoundingClientRect(),low=innerHeight-$('#bar').offsetHeight-8;
 if(r.top<off||r.bottom>low){let y=r.top-off-10;if(s&&wide)y=Math.min(y,s.parentElement.getBoundingClientRect().bottom-s.offsetHeight-66);scrollTo({top:scrollY+y,behavior:calm?'auto':'smooth'})}
}
const icon=()=>{const p=state==='speaking';$('#pp svg').innerHTML=p?ICON.pause:ICON.play;$('#pp').setAttribute('aria-label',p?BI('หยุดชั่วคราว','Pause'):BI('เล่น','Play'))};
function halt(){run++;tm.forEach(clearTimeout);if(state!=='idle')Voice.stop();state='idle';icon()}
const WHY={rate_limited:BI.l('ฟังไปเยอะแล้ว ระบบขอพักเสียงสักครู่ กดถัดไปเพื่อดูรูปต่อได้','The voice needs a short rest. Press next to keep looking at the pictures'),busy:BI.l('ไมค์กำลังใช้งานอยู่ ปิดก่อนแล้วกดเล่นใหม่','The microphone is in use. Close it and press play again'),no_gesture:BI.l('แตะเล่นอีกครั้ง','Tap play again'),unavailable:BI.l('ตอนนี้เสียงใช้ไม่ได้ กดถัดไปเพื่อดูรูปได้','The voice is not available now. Press next to see the pictures'),upstream_error:BI.l('เสียงสะดุด กดเล่นต่อได้','The voice was interrupted. Press play to go on')};
async function play(i){
 const my=++run,here=route,rec=await recOf();if(my!==run)return;if(!rec){if(Voice.kind==='wait')tell(BI('กำลังเตรียมเสียง','Preparing the voice'));await Voice.ready;if(my!==run)return}
 const L=P.slice(i).map((p,k)=>({text:say(i+k),id:String(i+k),gapBeforeMs:i+k===1?600:i+k&&!p.previousElementSibling?350:0,...(rec?{s:rec[i+k][0],e:rec[i+k][1]}:{})}));
 mark(i);tell();
 try{await Voice.speak(L,{rate,en:!!ch.en,src:rec?`${aud()}/${sec[0]}.mp3`:''});if(my!==run)return;mem.done[here]=1;mem.at=0;save();const n=near(1);if(n&&n.c===ch)await go(key(n.c,n.s),{play:!!Book.data[ch.id].topics[n.s[0]]?.text,at:0});else{drawToc();cur=-1;P.forEach(p=>p.classList.remove('on'));tell(BI('จบบทนี้แล้ว','End of the chapter'))}}
 catch(e){if(my!==run)return;state='idle';icon();const c=e?.code;if(c==='not_granted'){Voice.off();await Voice.ready;tell()}else tell(own&&!sound?'':WHY[c])}
}
const step=d=>{const i=Math.min(P.length-1,Math.max(0,cur<0?0:cur+d));state==='idle'?mark(i,true):play(i)};
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);
$('#pp').onclick=()=>state==='paused'?Voice.resume():state==='speaking'?Voice.pause():play(Math.max(0,cur));
$('#seek').onchange=e=>{const i=+e.target.value;state==='idle'?mark(i,true):play(i)};
$('#sp').textContent=rate+'×';$('#sp').onclick=()=>{const r=[1,1.2,1.4,.8],o=rate;rate=r[(r.indexOf(rate)+1)%4];mpc*=o/rate;mem.rate=rate;save();$('#sp').textContent=rate+'×';Voice.setRate(rate)};
Voice.on.state=s=>{state=s;icon()};
Voice.on.line=id=>{const i=+id;if(i>=P.length)return;if(cur>=0&&cur!==i&&heard>800)mpc=(mpc+heard/say(cur).length)/2;heard=0;mark(i)};
// a sentence that names several parts moves the arrow along by the time heard
Voice.on.position=(id,ms,part)=>{if(+id!==cur||!P[cur])return;heard=ms;const c=cues(cur);if(c.length>1){const k=Math.min(c.length-1,Math.floor((part??ms/(say(cur).length*mpc))*c.length));if(k>sub)show(cur,k)}};
Voice.on.voice=dumb=>{if(dumb)tell(BI('เสียงของเครื่องนี้ไม่ดัง ลูกศรจะเดินตามข้อความต่อ','The voice of this device made no sound. The arrow goes on with the text'));else if(sec&&state==='idle')tell()};
Voice.on.sound=v=>{sound=v;tell()};
Voice.ready.then(async()=>{const s=$('#slot');s.hidden=false;own=await Voice.button(s);s.hidden=!own;if(own)sound=false;if(sec&&state==='idle')tell()});
return{async start(){hold=!!route;await go(location.hash.slice(1)||'home');hold=false;wait=Math.max(0,wait-1);if(keep){back(keep);if(!wait)keep=null}}}
})();
