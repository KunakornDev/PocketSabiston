// One interface over four voices: a recorded sound file when the chapter has one, Claude's voice inside Claude, the device's own Thai or English voice on any other site, or silent timing.
// speak(lines,{rate,src}) resolves when the lines end; events: state(name), line(id), position(id, ms, share of the line heard).
// src: a sound file; each line then carries s and e, its start and end in seconds.
const Voice=(()=>{
let eng=false;const EN=()=>eng||Lang.en; // speak(...,{en:true}) reads an English-only lesson with an English voice, whatever the language of the site
const on={state(){},line(){},position(){},sound(){},voice(){}},MS=()=>EN()?62:78; // spoken milliseconds per character, a first guess
let impl=null,now=null,kind='wait',done;const ready=new Promise(r=>done=r);
const set=(k,i)=>{kind=k;impl=i;done()};
const local=(say)=>{let job=null,rate=1,tk=0,mute=false;
 const end=(why)=>{const j=job;job=null;clearInterval(tk);if(say){speechSynthesis.cancel();speechSynthesis.resume()}on.state('idle');if(j)why?j.no({code:why==='replaced'?'stopped':why,reason:why}):j.ok()};
 // on Android pause() ends the sentence: it is read again from its start when the reader goes on
 const next=()=>{const j=job;if(!j)return;const l=j.L[j.i++];if(!l)return end();j.ms=0;j.id=l.id;j.need=Math.max(900,l.text.length*MS());on.line(l.id);on.state(j.held?'paused':'speaking');
  if(say&&!mute){const t0=performance.now();let began=false;const u=new SpeechSynthesisUtterance(l.text);u.onstart=()=>began=true;const v=say();u.voice=v;u.lang=v?.lang||(EN()?'en-US':'th-TH');u.rate=rate;u.onend=()=>{if(job!==j||j.u!==u)return;if(j.held)j.again=true;else if(!began&&l.text.length>24&&performance.now()-t0<j.need/rate*.2)dumb();else next()};u.onerror=e=>{if(job!==j||j.u!==u)return;if(j.held)j.again=true;else if(e.error!=='interrupted'&&e.error!=='canceled')end(e.error==='not-allowed'?'no_gesture':'upstream_error')};j.u=u;speechSynthesis.speak(u)}};
 // a voice that ends a sentence at once without ever starting it makes no sound: the lesson goes on by timing, and the voice gets another try at the next topic
 const dumb=()=>{mute=true;on.voice(true)};
 return{speak(L,o){if(job)end('replaced');mute=false;rate=o.rate||1;return new Promise((ok,no)=>{const j=job={L,i:0,ok,no,held:false};tk=setInterval(()=>{if(j.held||job!==j)return;j.ms+=100*rate;on.position(j.id,j.ms/rate);if((!say||mute)&&j.ms>=j.need)next()},100);next()})},
  pause(){if(job){job.held=true;if(say&&!mute)speechSynthesis.pause();on.state('paused')}},resume(){if(job){job.held=false;if(say&&!mute){if(job.again){job.again=false;speechSynthesis.cancel();speechSynthesis.resume();job.i--;next();return}speechSynthesis.resume()}on.state('speaking')}},stop(){if(job)end('stopped')},setRate(r){rate=r}}};
const recorded=(()=>{let a=null,job=null,tk=0,rate=1,src='',url='';
 const end=why=>{const j=job;if(!j)return;job=null;clearInterval(tk);a.pause();on.state('idle');why?j.no({code:why==='replaced'?'stopped':why,reason:why}):j.ok()};
 const tick=()=>{const j=job;if(!j||a.seeking)return;const t=a.currentTime;while(j.i<j.L.length-1&&t>=j.L[j.i+1].s-.03){j.i++;on.line(j.L[j.i].id)}const l=j.L[j.i];on.position(l.id,Math.max(0,t-l.s)*1000/rate,Math.min(1,Math.max(0,(t-l.s)/(l.e-l.s))));if(t>=j.L[j.L.length-1].e||a.ended)end()};
 // the whole file is fetched first, so any sentence can be reached even where the server cannot send part of a file
 const load=async f=>{if(src===f)return;const b=await fetch(f).then(r=>{if(!r.ok)throw 0;return r.blob()}),u=URL.createObjectURL(b);await new Promise((ok,no)=>{a.onloadedmetadata=ok;a.onerror=no;a.src=u;a.load()});a.onerror=()=>end('upstream_error');if(url)URL.revokeObjectURL(url);url=u;src=f};
 return{speak(L,o){end('replaced');rate=o.rate||1;a??=new Audio();a.pause();return new Promise((ok,no)=>{const j=job={L,i:0,ok,no};
   load(o.src).then(()=>{if(job!==j)return;a.currentTime=L[0].s;a.playbackRate=rate;on.line(L[0].id);return a.play()}).then(()=>{if(job!==j)return;on.state('speaking');clearInterval(tk);tk=setInterval(tick,60)},e=>job===j&&end(e?.name==='NotAllowedError'?'no_gesture':'unavailable'))})},
  pause(){if(job){a.pause();on.state('paused')}},resume(){if(job){a.play().catch(()=>{});on.state('speaking')}},stop(){end('stopped')},setRate(r){rate=r;if(a)a.playbackRate=r}}})();
// the best voice of the device for the language in use
const pick=()=>{const re=EN()?/^en/i:/^th/i,V=(self.speechSynthesis?.getVoices()||[]).filter(v=>re.test(v.lang)),us=V.filter(v=>/en[-_]US/i.test(v.lang));return EN()?us.find(v=>/natural|premium|enhanced|google|samantha|aria|jenny/i.test(v.name))||us.find(v=>v.default)||us[0]||V[0]:V[0]};
const claudeVoice=t=>{t.onState(e=>on.state(e.state==='starting'?'speaking':e.state));t.onLine(e=>on.line(e.id));t.onPosition?.(e=>on.position(e.id,e.ms));
 const q=p=>p?.catch?.(()=>{});return{speak:(L,o)=>t.speak(L.map(l=>({...l,language:EN()?'en':'th'})),o),pause:()=>q(t.pause()),resume:()=>q(t.resume()),stop:()=>q(t.stop()),setRate:r=>q(t.setRate?.(r)),raw:t}};
(async()=>{
 if(self.claude?.use){const slow=setTimeout(()=>set('silent',local(null)),9000);let t=null;try{t=await claude.use('tts')}catch(e){}clearTimeout(slow);t?set('claude',claudeVoice(t)):kind==='wait'&&set('silent',local(null));return}
 if(self.speechSynthesis){for(let i=0;i<15&&!pick();i++)await new Promise(r=>setTimeout(r,120));if(pick())return set('device',local(pick))}
 set('silent',local(null))})();
const relang=()=>{if(kind==='device'||kind==='silent'&&!self.claude?.use){pick()?set('device',local(pick)):set('silent',local(null))}};
// some browsers hand over their voices only after the page is open
self.speechSynthesis?.addEventListener?.('voiceschanged',()=>{if(kind==='silent'&&!self.claude?.use&&pick()){relang();on.voice()}});
return{on,ready,MS,get kind(){return kind},relang,off(){impl?.stop();set('silent',local(null))},speak(L,{en,...o}){if(eng!==!!en){eng=!!en;relang()}return(now=o.src?recorded:impl).speak(L,o)},pause:()=>now?.pause(),resume:()=>now?.resume(),stop:()=>now?.stop(),setRate:r=>now?.setRate(r),
 async button(slot){const t=impl?.raw;if(!t?.soundButton)return false;try{const own=!!(await t.soundButton(slot,{tone:'dark'}));if(own)t.onSound?.(e=>on.sound(e.on));return own}catch(e){return false}}}})();
