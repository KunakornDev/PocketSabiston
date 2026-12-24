// Chapter 1, Surgical Education: Past, Present, and Future. English in both languages of the site (en:1 in list.js).
// Text: ['b', ...] = core text, shown bold; ['n', ...] = explanation, shown smaller. {view:part} before words = where the arrow points while those words are spoken.
{
const {svg,fs,tx,shw}=Draw,{g,f,GV,GL,GN,GT}=Draw.set();
const TE='#0e5a60',OR='#c4560f',DK='#11282b',LT='#cfe4e2',PE='#ffd9ae',MID='#4b8f94';
const own=new Set();
const v=(id,n,t,fn,L)=>{GV[id]=fn;GN[id]=n;GT[id]=t;own.add(id);for(const k in L)GL[`${id}:${k}`]=[].concat(L[k])};
// table whose cells wrap by themselves, in the largest type (up to 22) that fits the height
const wrap=(t,w,s)=>{const n=Math.floor((w-18)/(s*.5)),o=[];for(const p of String(t).split('\n')){let l='';for(const q of p.split(' ')){if(l&&(l+' '+q).length>n){o.push(l);l=q}else l=l?l+' '+q:q}o.push(l)}return o.join('\n')};
const G=(id,n,t,o)=>{own.add(id);const lay=z=>{const c=(L,b)=>L.map((x,i)=>wrap(x,o.w[i],z*(b||!i?1.08:1))),R=o.rows.map(([k,L,nm])=>[k,c(L),nm||L[0]]),H=o.head&&c(o.head,1),all=[...R.map(r=>r[1]),...H?[H]:[]];
 return{fs:z,R,H,h:all.reduce((a,L)=>a+Math.max(...L.map(x=>x.split('\n').length))*z*1.26+12,0),wide:all.some(L=>L.some((x,i)=>x.split(/\s/).some(q=>q.length*z*.56>o.w[i]-14)))}};
 let b=lay(o.fs||16);for(let z=22;z>b.fs;z-=.5){const q=lay(z);if(q.h<=386&&!q.wide){b=q;break}}g(id,n,t,{...o,fs:b.fs,rows:b.R,head:b.H})};
// bars(id, button, title, {max, x, rows:[[part, label, value or [low, high], value text, colour, name]]})
const bars=(id,n,t,o)=>v(id,n,t,()=>{fs(30);const R=o.rows,h=Math.min(128,600/R.length),x0=o.x||360,W=850-x0;return svg(`0 0 1000 ${Math.max(440,h*R.length+80)}`,
 `<path d="M${x0} 26V${h*R.length+44}" stroke="${DK}" stroke-width="3"/>`+R.map(([k,l,val,s,c],i)=>{const y=36+i*h,b=Math.min(58,h*.6),[lo,hi]=[].concat(val,val),w=Math.max(8,lo/o.max*W),w2=Math.max(w,hi/o.max*W),q=l.split('|');return shw(k,[x0+Math.min(w,W)*.5,y+b*.6],`<rect x="0" y="${y-6}" width="1000" height="${b+12}" fill="#fff" fill-opacity="0"/><rect class="a-fade" x="${x0}" y="${y}" width="${w.toFixed(0)}" height="${b}" rx="6" fill="${c||TE}"/>${hi>lo?`<rect x="${x0+w}" y="${y}" width="${w2-w}" height="${b}" fill="${c||TE}" fill-opacity=".4"/>`:''}${q.map((z,j)=>`<text x="${x0-18}" y="${(y+b/2+10-(q.length-1)*16+j*33).toFixed(0)}" text-anchor="end" style="font-size:${j?25:29}px;${j?'font-weight:400':''}">${z}</text>`).join('')}<text x="${x0+w2+14}" y="${y+b/2+12}" style="font-size:31px;font-weight:700">${s}</text>`)}).join(''),`aria-label="${t}"`)},Object.fromEntries(o.rows.map(r=>[r[0],r[5]||r[1].replace('|',' ')])));
const man=(x,y,c,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-15" r="11" fill="${c}"/><path d="M-18 22a18 19 0 0 1 36 0z" fill="${c}"/></g>`;

// ---------- overview ----------
v('tray','The drawing','Instrument tray, Sabiston p. e1',()=>Fig.has('001/tray')?svg('0 0 1100 860','<rect width="1100" height="860" fill="#fff"/><image href="fig/001/tray.webp" x="60" y="40" width="980" height="780" preserveAspectRatio="xMidYMid meet"/>','class="fg" aria-label="Line drawing of a surgical instrument tray, Sabiston"')
 :svg('0 0 600 400',`<rect x="70" y="90" width="460" height="220" rx="18" fill="${LT}" stroke="${TE}" stroke-width="3"/><text x="300" y="190" text-anchor="middle" style="font-size:32px;font-weight:700">Instrument tray</text><text x="300" y="240" text-anchor="middle" style="font-size:24px">See the book, page e1</text>`,'aria-label="Instrument tray"'),{});
G('road','Map','The chapter in five parts',{w:[150,450],fs:17.5,rows:[
['past',['Past','Medical schools standardized first (1910), then residencies (1937, 1939, 1981)']],
['now',['Present','Competence is the fixed goal, time can vary: core competencies, Milestones, EPAs']],
['gap',['Unsolved','Assessment is still subjective and open to bias']],
['env',['Environment','Duty hours, well-being, teamwork, evidence, diversity']],
['fut',['Future','New technology supplements teachers; learning lasts a whole career']]]});

// ---------- past ----------
G('old','Timeline','Surgery before formal training',{w:[170,430],fs:17.5,rows:[
['tre',['About 4900 BCE','Trephination: holes drilled in the skull for migraine or “evil spirits”']],
['anc',['Ancient empires','Splinting, reduction of dislocations, wound care']],
['bar',['Middle Ages and Renaissance','Traveling barber-surgeons: teeth, bloodletting, wounds, some excisions']],
['ves',['1543','Vesalius publishes his anatomy, based on human dissection']],
['lis',['Late 1800s','Listerian antisepsis and anesthesia let surgery expand']]]});
G('sch','Timeline','How medical schools were standardized',{w:[120,480],fs:17.5,rows:[
['s65',['1765','First American medical school, Philadelphia']],
['s13',['By 1813','Four more: King’s College (Columbia), Yale, Harvard, Dartmouth']],
['s21',['1821','Connecticut: first state to require an exam before practice']],
['s93',['1893','Johns Hopkins: first to require a 4-year university degree for entry']],
['s10',['1910','Flexner grades schools into three tiers']]]});
v('flx','Flexner','Flexner report, 1910: 162 medical schools',()=>{fs(33);let a='',b='';for(let i=0;i<162;i++){const x=68+(i%18)*51,y=60+Math.floor(i/18)*51,s=`<circle cx="${x}" cy="${y}" r="17" fill="${i<120?OR:TE}"/>`;i<120?a+=s:b+=s}return svg('0 0 1000 640',shw('low',[500,200],a)+shw('oth',[700,480],b)+`<rect x="60" y="524" width="30" height="30" rx="6" fill="${OR}"/>${tx(104,551,'120 in the lowest tier: Flexner recommended closing them')}<rect x="60" y="576" width="30" height="30" rx="6" fill="${TE}"/>${tx(104,603,'The rest of the 162 schools in existence')}`,'aria-label="162 medical schools, 120 recommended to close"')},{low:'120 schools in the lowest tier',oth:'The other two tiers'});
f('hal','The route','How the residency came to America',{fs:17,n:{ber:[300,6,470,'Berlin, 1870s: first formal surgical training',LT,'Berlin, 1870s'],hst:[300,86,470,'William Halsted: intern at Bellevue,\nthen studies in Germany and Austria','#fff','William Halsted'],jhh:[300,190,470,'1889: first formal US program,\nJohns Hopkins Hospital',TE,'Johns Hopkins, 1889'],ten:[150,300,250,'10 residencies by the\nturn of the 20th century',PE,'10 by 1900'],thi:[450,300,250,'About 35 by the\nmid-1930s',PE,'About 35 by the mid-1930s']},e:[['ber','hst'],['hst','jhh'],['jhh','ten'],['ten','thi','','h']]});
const pyr=(ox,sh)=>[[1,120],[3,226],[5,332],[7,438]].map(([n,y],r)=>Array.from({length:sh?7:n},(_,i)=>man(ox+(i-((sh?7:n)-1)/2)*62,y,r?'#9cc3c1':TE,1.25)).join('')).join('');
v('shp','Two shapes','Pyramidal and rectangular residency',()=>{fs(31);return svg('0 0 1000 640',shw('pyr',[250,150],`<rect x="12" y="66" width="476" height="414" fill="#fff" fill-opacity="0"/>${pyr(250,0)}`)+shw('rec',[750,150],`<rect x="512" y="66" width="476" height="414" fill="#fff" fill-opacity="0"/>${pyr(750,1)}`)+tx(250,44,'Pyramid','middle')+tx(750,44,'Rectangle','middle')+tx(250,528,'Halsted, 1889','middle')+tx(750,528,'Churchill, 1939','middle')+tx(250,574,'Many enter, one graduates','middle',DK,.9)+tx(750,574,'All who enter can graduate','middle',DK,.9)+`<path d="M500 80V600" stroke="#9cb8b6" stroke-width="3" stroke-dasharray="10 10"/>`,'aria-label="Pyramidal and rectangular residency programs"')},{pyr:'Pyramid: one chief resident graduates',rec:'Rectangle: every resident can graduate'});
G('stA','1913–1941','Standards, 1913 to 1941',{w:[90,510],fs:17,rows:[
['a13',['1913','ACS founded by Franklin Martin. Standards for practice, none for training']],
['a37',['1937','ABS founded by Evarts Graham. 3 years of graded training after internship']],
['a38',['1938','ACS requires 2 postgraduate years after internship and starts site visits']],
['a39',['1939','Churchill’s rectangular residency']],
['a41',['1941','ACS sets the number and types of procedures; adopts the rectangle']]]});
G('stB','1945–1999','Standards, 1945 to 1999',{w:[110,490],fs:17,rows:[
['b45',['1945–50','G.I. Bill and VA programs: residencies almost double, quality falls']],
['b50',['1950','AMA, ACS and ABS form one conference committee']],
['b55',['1955','Residency Review Committee: accreditation separate from board exams']],
['b72',['1972','LCGME spans the specialties, but politics dissolves it']],
['b81',['1981','ACGME, the current accrediting body']],
['b99',['1999','From time-based training to core competencies']]]});

// ---------- competency-based education ----------
v('fix','The idea','What is fixed, and what can vary',()=>{fs(31);const row=(y,L,c)=>L.map((w,i)=>`${man(42,y+22+i*62,c,.9)}<rect x="86" y="${y+i*62}" width="${w}" height="36" rx="8" fill="${c}"/>`).join('');return svg('0 0 1000 690',
 tx(20,44,'Traditional: the time is fixed')+shw('tra',[640,120],`<rect x="10" y="66" width="980" height="200" fill="#fff" fill-opacity="0"/>${row(80,[620,620,620],MID)}<path d="M706 66V262" stroke="${DK}" stroke-width="6"/>`)+tx(724,152,'Same number|of years')
 +`<path d="M10 316H990" stroke="#9cb8b6" stroke-width="3" stroke-dasharray="10 10"/>`+tx(20,376,'Competency-based: the level is fixed')
 +shw('cbm',[560,440],`<rect x="10" y="400" width="980" height="200" fill="#fff" fill-opacity="0"/>${row(414,[430,620,520],TE)}${[430,620,520].map((w,i)=>`<path d="M${w+100} ${412+i*62}v42M${w+100} ${412+i*62}h44l-12 12l12 12h-44" fill="${OR}" stroke="${OR}" stroke-width="5" stroke-linejoin="round"/>`).join('')}`)+tx(20,650,'Flag: proficient and safe for independent practice','start',OR,.92),'aria-label="Time-based and competency-based training"')},{tra:'Traditional: everyone trains for the same time',cbm:'Competency-based: everyone reaches the same level'});
G('blk','Three tools','Three building blocks in the United States',{w:[178,422],fs:17,rows:[
['cor',['Core competencies 1999','What a physician must be able to do. Learnable, durable, measurable']],
['mil',['Milestones 2013','Observable steps from novice to expert, assessed every 6 months']],
['epa',['EPAs, general surgery 2023','A piece of professional work entrusted to a trainee once competence is shown']]]});
G('lim','Limits','What each tool left unsolved',{w:[178,422],fs:17,rows:[
['cor',['Core competencies','Not fully understood; outcomes varied; hard to align with curriculum and assessment']],
['mil',['Milestones 2.0 2018–20','Subcompetencies made more consistent; harmonized outside medical knowledge and patient care']],
['epa',['EPAs','Still depend on faculty feedback']]]});
G('six','ACGME','ACGME: six core competencies, 1999',{w:[90,510],fs:18.5,rows:[
['pc',['PC','Patient Care and Procedural Skills']],['mk',['MK','Medical Knowledge']],['sbp',['SBP','Systems-Based Practice']],['pbl',['PBLI','Practice-Based Learning and Improvement']],['pr',['PR','Professionalism']],['ics',['ICS','Interpersonal and Communication Skills']]]});
G('can','CanMEDS','CanMEDS: seven physician roles, 2005',{w:[600],fs:18.5,rows:[['exp',['Medical Expert']],['com',['Communicator']],['col',['Collaborator']],['adv',['Health Advocate']],['mgr',['Manager']],['sch',['Scholar']],['pro',['Professional']]]});
G('ewo','Results','EPAs in three countries',{w:[150,450],fs:17,rows:[
['nl',['Netherlands','Flexible national curriculum. Training 3 months shorter on average, care still safe']],
['ca',['Canada','In use; outcomes under review']],
['pil',['US pilot','28 general surgery programs, five EPAs: feasible, with meaningful data on PGY5 readiness']],
['us',['US, July 2023','Required in all general surgery programs']]]});
f('ume','Into residency','From medical school to residency',{fs:17,n:{ms:[300,8,470,'Medical school: core knowledge\nacross all specialties',LT,'Medical school'],gap:[300,120,470,'Gap: specialty-specific skills\nthat program directors expect',PE,'The gap'],aam:[150,240,270,'AAMC Core EPAs\nfor Entering Residency',TE,'AAMC Core EPAs'],gs:[450,240,270,'Extra requirements for\nseniors in general surgery',TE,'General surgery requirements'],pgy:[300,348,300,'Day 1 as a PGY1','#fff','Day 1 of residency']},e:[['ms','gap'],['gap','aam'],['gap','gs'],['aam','pgy'],['gs','pgy']]});

// ---------- assessment ----------
G('ath','Compared','Athletes and surgeons',{w:[120,240,240],fs:17,two:1,head:['','Athletes','Surgeons'],rows:[
['mea',['Measure','Explicit: time, goals, scores, compared with rivals and own past results','No equally explicit criteria']],
['pra',['Practice','Scheduled, intentional','Depends on which patients present']]]});
G('fbk','Feedback','Formative and summative feedback',{w:[110,270,220],fs:16.5,two:1,head:['','Formative','Summative'],rows:[
['rol',['Role','Nonevaluative: helps the learner progress','Assesses and evaluates the learner']],
['how',['How','End-of-rotation feedback, standardized patients, SIMPL, ABSITE, coaching','Still evolving, less objective than other fields']]]});
G('tlA','Tools 1','Assessment tools: in daily training',{w:[120,280,200],fs:16,head:['Tool','How it works','Limit'],rows:[
['ccc',['Milestones and CCC','Rated 1 to 5, target 4 at graduation. Faculty committee meets every 6 months','Subjective; may not show true skill'],'Milestones and the CCC'],
['epa',['EPAs','Observed “units of work,” operative and nonoperative','Rely on faculty feedback']],
['sim',['SIMPL','Phone app for real-time workplace assessment','Not discussed']],
['abs',['ABSITE','In-service exam; predicts passing the boards','Not discussed']]]});
G('tlB','Tools 2','Assessment tools: simulation, video, data',{w:[120,270,210],fs:16,head:['Tool','How it works','Limit'],rows:[
['sml',['Simulation, OSATS','Separate skills, no risk to patients','Transfer to the OR unclear; no agreed metrics']],
['fls',['FLS, FES','SAGES exams that many programs require','Grading is not public']],
['vid',['Video review','Objective and efficient; feedback after the case','Needs standards; bias if identity shows']],
['dat',['Patient data','Claims linked to each surgeon','New field of research']]]});
v('mus','Step by step','Learning surgery like learning an instrument',()=>{fs(30);const S=['Notes','Sight reading','Chords','Songs','Compositions'];return svg('0 0 1000 620',S.map((t,i)=>shw('m'+(i+1),[110+i*195,500-i*96],`<rect x="${12+i*195}" y="${470-i*96}" width="190" height="${130+i*96}" fill="${[LT,'#a9cfcc','#7fb3b1',MID,TE][i]}" stroke="${DK}" stroke-width="3"/>${tx(107+i*195,452-i*96,t,'middle',DK,i===4?.86:.95)}`)).join(''),'aria-label="Five steps from notes to compositions"')},{m1:'Notes',m2:'Sight reading',m3:'Chords',m4:'Songs',m5:'Advanced compositions'});
f('mout','The study','Do Milestone ratings predict patient outcomes?',{fs:17,n:{rat:[150,16,262,'Milestone ratings at\nthe end of training',LT,'Ratings at graduation'],pts:[450,16,262,'30-day mortality and\ncomplications in practice',LT,'Patient outcomes'],no:[300,136,430,'No significant association',OR,'No significant association'],wh1:[150,246,270,'Wrong measures: not the\nmost clinically relevant','#fff','Wrong measures?'],wh2:[450,246,270,'Ratings that do not\nreflect actual skill','#fff','Ratings without meaning?']},e:[['rat','no'],['pts','no'],['no','wh1'],['no','wh2']]});
G('tie','Programs','Three tiers for judging a program (Sellers)',{w:[90,510],fs:18,rows:[
['t1',['Tier 1','Credentialing, board certification, patient outcomes']],
['t2',['Tier 2','Time to train a surgeon; effect on physical and mental well-being']],
['t3',['Tier 3','Long-term effects: fertility, family planning, other opportunity costs']]]});

// ---------- environment ----------
f('dut','The reform','From one death to duty hour limits',{fs:17,n:{lib:[300,8,490,'Libby Zion dies of serotonin syndrome.\nErrors by overworked house staff are blamed',LT,'Libby Zion'],slp:[300,118,490,'The most tangible problem: sleep deprivation','#fff','Sleep deprivation'],lim:[300,204,490,'2003: ACGME limits resident work hours',TE,'Limits, 2003'],q1:[150,300,262,'Are patients safe with\nfewer resident hours?',PE,'Patient safety'],q2:[450,300,262,'Are residents still\ntrained well enough?',PE,'Adequate training']},e:[['lib','slp'],['slp','lim'],['lim','q1'],['lim','q2']]});
G('stu','Three studies','What the duty hour studies found',{w:[120,210,270],fs:16,head:['Study','Who','Result'],rows:[
['ico',['iCOMPARE','Internal medicine, randomized','Flexible hours did not worsen mortality or patient safety']],
['kel',['Kelz','Newly graduated general surgeons','Limits in training: no significant effect on patient mortality']],
['fir',['FIRST','Surgical residents, national randomized trial','No difference in mortality, serious complications or overall satisfaction']]]});
bars('wel','Survey','Follow-up survey of general surgery residents',{max:42,x:430,rows:[['bur','Daily burnout',39,'nearly 40%',OR],['gen','Gender discrimination',32,'nearly 1 in 3',TE],['abu','Verbal or physical abuse',30,'about 30%',TE],['rac','Racial discrimination',17,'17%',TE],['sex','Sexual harassment',10,'10%',TE],['sui','Suicidal thoughts|in the prior year',4.2,'more than 4%',OR,'Suicidal thoughts in the prior year']]});
f('sec','SECOND trial','The SECOND trial, still running',{fs:17.5,n:{ran:[300,30,430,'Surgical residency programs, randomized',LT,'Programs are randomized'],kit:[150,170,270,'Wellness Toolkit and\nyearly wellness report',TE,'Toolkit and report'],con:[450,170,270,'Control','#fff'],aim:[300,300,430,'Aim: less burnout, no mistreatment',PE,'The aim']},e:[['ran','kit'],['ran','con'],['kit','aim'],['con','aim']]});
v('nts','Four skills','Nontechnical skills (NTS)',()=>{fs(36);const B=[['dec','Decision-making'],['com','Team|communication'],['lea','Leadership'],['sit','Situational|awareness']];return svg('0 0 1000 640',B.map(([k,t],i)=>{const x=20+i%2*490,y=20+(i>>1)*305;return shw(k,[x+400,y+240],`<rect x="${x}" y="${y}" width="470" height="285" rx="20" fill="${[LT,'#e8f3f2','#e8f3f2',LT][i]}" stroke="${TE}" stroke-width="5"/>${[0,1,2].map(j=>man(x+150+j*85,y+92,k==='lea'&&j===1?OR:k==='com'?MID:TE,k==='lea'&&j===1?1.7:1.35)).join('')}${tx(x+235,y+(t.includes('|')?190:212),t,'middle')}`)}).join(''),'aria-label="Four nontechnical skills"')},{dec:'Decision-making',com:'Team communication',lea:'Leadership',sit:'Situational awareness'});
v('mal','Malpractice','Failures of NTS in malpractice claims',()=>{fs(33);let a='',b='';for(let i=0;i<100;i++){const s=`<rect x="${90+(i%20)*41}" y="${50+Math.floor(i/20)*82}" width="34" height="68" rx="7" fill="${i<80?OR:'#c9dedc'}"/>`;i<80?a+=s:b+=s}return svg('0 0 1000 600',shw('eig',[500,260],a)+b+tx(500,512,'Nearly 80 of every 100 claims','middle')+tx(500,560,'feature a failure of NTS, especially poor communication','middle',DK,.86),'aria-label="Nearly 80 percent of malpractice claims"')},{eig:'Nearly 80% of claims'});
f('ebm','Four steps','Evidence-based medicine, step by step',{fs:18,n:{def:[300,14,430,'1. Define the problem',LT,'Define the problem'],sea:[300,104,430,'2. Search and evaluate the data critically',LT,'Search and evaluate'],app:[300,194,430,'3. Apply the result to practice',TE,'Apply'],rea:[300,284,430,'4. Reassess outcomes',PE,'Reassess']},e:[['def','sea'],['sea','app'],['app','rea']]});
G('ebB','Barriers','What stops EBM, and what a curriculum needs',{w:[300,300],fs:17,head:['Barrier','What the curriculum does'],rows:[
['mea',['Not taught what EBM is','Teaches its meaning'],'Not taught what EBM is'],
['men',['Few mentors or leaders who use it','Shows leaders using it locally, regionally, nationally'],'Few mentors or leaders'],
['hel',['Helplessness, including lack of time','Practices it in real time in clinical scenarios'],'Helplessness, lack of time']]});
G('why','Why','Three reasons for a diverse workforce',{w:[170,430],fs:17.5,rows:[
['pat',['Patients','URiM patients more often seek, and value, care from a provider of similar race or ethnicity']],
['com',['Communities','URiM trainees more often care for the medically underserved']],
['tea',['Teams','More perspectives, patient-centered strategies, innovation']]]});
G('how','How','Recruitment and retention',{w:[140,460],fs:17.5,rows:[
['hol',['Recruitment','Holistic review: attributes, experiences, fit with the program’s values'],'Holistic review'],
['oth',['Also promising','Visiting clerkships for URiM students, situational judgment tests']],
['ret',['Retention','An inclusive environment; bias removed from opportunities, evaluations and operating']]]});

// ---------- ethics ----------
G('biA','Applying','Implicit bias in residency applications',{w:[130,470],fs:16.5,rows:[
['sco',['Test scores','USMLE, COMLEX: unequal resources to prepare, still heavily relied on']],
['msp',['MSPE','Over 6000 read: standout words more often for White than URiM applicants']],
['lor',['Letters','Men: longer, standout, achievement. Women: general, “grindstone,” doubt'],'Letters of recommendation'],
['itv',['Interviews','URiM applicants to general surgery less likely to be selected']]]});
G('biB','In training','Implicit bias during residency',{w:[150,450],fs:17.5,rows:[
['rot',['Rotation evaluations','More positive and standout words for men in surgical specialties']],
['mil',['Milestones','Emergency medicine: equal at the start, women 3 to 4 months behind at the end']],
['epa',['EPAs','No gender difference so far, but data from one center only']]]});
f('ind','Individuals','What one person can do about bias',{fs:18,n:{awa:[300,20,440,'1. Be aware: reflect, use online tools',LT,'Awareness'],und:[300,140,440,'2. Understand other judgments,\nwiden your circle',LT,'Understanding'],act:[300,284,440,'3. Act on solutions',TE,'Action']},e:[['awa','und'],['und','act']]});
G('prg','Programs','What a program can do about bias',{w:[160,440],fs:17,rows:[
['lor',['Standardized letters','Orthopedics: differences in standout words no longer significant']],
['sjt',['Situational judgment tests','Measure traits. About a third of those invited were below the Step 1 cutoff']],
['str',['Structured interviews','Same platform and questions, diverse trained panel, standard scoring']]]});
f('sup','Supervision','How EPAs might change supervision',{fs:17,n:{now:[300,8,470,'Now: supervision for every activity\nuntil graduation',LT,'Now'],epa:[150,130,276,'Practice-ready skills:\ndone independently',TE,'Practice-ready skills'],res:[450,130,276,'Skills still being learned:\nsupervised','#fff','Skills still being learned'],bal:[300,262,520,'Until EPAs are shown to be clinically reliable:\nbalance training with safety',PE,'Until reliability is shown']},e:[['now','epa','With EPAs'],['now','res'],['epa','bal'],['res','bal']]});

// ---------- specialties ----------
v('yrs','The path','The usual US training path, in years',()=>{fs(30);const k=58,B=[['bac',0,4,LT,'Bachelor’s degree','4 years'],['md',4,4,'#a9cfcc','Medical degree','4 years'],['res',8,6,TE,'Surgical residency','5 to 6 clinical years'],['fel',14,3,OR,'Fellowship','1 to 3 years, optional']];return svg('0 0 1000 620',B.map(([q,s,n,c,t,u],i)=>{const y=24+i*140,x=8+s*k,w=n*k;return shw(q,[x+w*.5,y+44],`<rect x="0" y="${y}" width="1000" height="122" fill="#fff" fill-opacity="0"/><rect x="${x}" y="${y}" width="${q==='res'?5*k:q==='fel'?k:w}" height="66" rx="8" fill="${c}"/>${q==='res'||q==='fel'?`<rect x="${x+(q==='res'?5*k:k)}" y="${y}" width="${q==='res'?k:2*k}" height="66" rx="8" fill="${c}" fill-opacity=".4"/>`:''}${i<2?tx(x+w+18,y+31,t+'|'+u):tx(x-18,y+31,t+'|'+u,'end')}`)}).join('')+tx(500,604,'Paler blocks show the range','middle','#4b686b',.86),'aria-label="Years of surgical training in the United States"')},{bac:'Bachelor’s degree: 4 years',md:'Medical degree: 4 years',res:'Residency: 5 to 6 clinical years',fel:'Fellowship: 1 to 3 years, optional'});
G('prs','Pressures','Four pressures on every specialty',{w:[190,410],fs:17,rows:[
['scr',['Outcomes under scrutiny','More supervision, less trainee autonomy']],
['mis',['Minimally invasive surgery','Has to be taught differently from open operations']],
['sho',['Shorter stays, outpatient surgery','Pre- and postoperative care must be taught on purpose']],
['sim',['Simulation','A new opportunity, not yet used to its best']]]});
G('fou','Four responses','How four specialties have adapted',{w:[160,440],fs:17,rows:[
['gs',['General surgery','Collaboration: ABS and SCORE unify the curriculum, move toward EPAs']],
['ort',['Orthopedics','CBME first: Toronto pilot in 2009, then national “Competence by Design”']],
['neu',['Neurosurgery','Surgeon-scientists: funding plus time, mentors and a personal plan']],
['car',['Cardiac surgery','Integrated 6-year pathway, open and minimally invasive']]]});
bars('cry','Cardiac','Years to become a cardiac surgeon',{max:11,x:330,rows:[['tra','Traditional|via general surgery',[7,10],'7 to 10 years',MID,'Traditional pathway'],['int','Integrated|pathway',6,'6 years',OR,'Integrated pathway']]});
G('rel','Four groups','How each field relates to general surgery',{w:[170,430],fs:16.5,rows:[
['ind',['Independent for decades','Orthopedics, neurosurgery, otolaryngology, ophthalmology. Own boards early']],
['btw',['In between','Plastic, vascular, cardiothoracic. Two pathways to certification']],
['sub',['Subspecialties','Colorectal, endocrine, breast, transplant, pediatric, complex surgical oncology']],
['gen',['Still general surgery','Acute care surgery, trauma. Broad practice, no board of their own']]]});

// ---------- COVID-19, technology, lifelong learning ----------
G('cov','What changed','COVID-19 and surgical training',{w:[150,450],fs:16.5,rows:[
['bur',['Well-being','Burnout rates of 10% to 86% across studies']],
['ope',['Operating','Fewer cases; ABS and others lowered case requirements']],
['non',['Nonoperative skills','Redeployment built communication, leadership, teamwork']],
['ana',['Anatomy','Virtual reality, video, 3D printing, plastination: test scores equivalent to dissection']],
['res',['Resources','E-textbooks, SCORE, video, home trainers, virtual and hybrid conferences']]]});
G('vir','Compared','Virtual recruitment, 2020 to 2021',{w:[300,300],fs:16.5,head:['Benefits','Drawbacks'],rows:[
['cos',['Cheaper: programs spent $61,000–129,000 a year, applicants $6300 on travel','Some faculty scores lower than in person'],'Cost, and faculty scores'],
['tim',['Less disruption to the last year of medical school or to residency','Fit, personality and communication are hard to judge'],'Time, and judging fit'],
['soc',['Virtual social hours, new ways to share information','Culture and the feel of the city are missed'],'Sharing information, and culture']]});
bars('fit','Fit','Plastic surgery directors less able to judge fit online',{max:100,x:330,rows:[['rsd','Residency|program directors',75,'75%',TE],['flw','Fellowship|program directors',63,'63%',MID]]});
G('teA','Practice','Technology for practice and teaching',{w:[170,430],fs:17,rows:[
['vr',['Virtual reality','3D simulation of anatomy and procedures, no risk']],
['ar',['Augmented reality','Digital guidance over the surgeon’s view in live surgery']],
['rob',['Robotic-assisted surgery','Hands-on simulation, but little expert feedback']],
['tel',['Telementoring','Mentors anywhere in real time; live-streamed operations']]]});
G('teB','Assessment','Technology for assessment',{w:[170,430],fs:17.5,rows:[
['dat',['Performance analytics','May tailor training to each learner']],
['ai',['Artificial intelligence','Feedback, telling skill levels apart, learning from real patient data']],
['vid',['Video review','Crowdsourced review is accurate; some boards may use it for certification']]]});
G('cme','CME and MOC','Two systems for lifelong learning',{w:[104,240,256],fs:16.5,two:1,head:['','CME','MOC'],rows:[
['pur',['Purpose','Ongoing learning; credits for licensing','Show competence periodically to keep certification']],
['con',['Content','Conferences, workshops, online courses, journals','Knowledge, self-assessment, practice performance, communication']]]});
G('hab','Five habits','Building learning into daily work',{w:[70,530],fs:18.5,rows:[
['h1',['1','Read regularly and review journals'],'Read'],['h2',['2','Collaborate with colleagues'],'Collaborate'],['h3',['3','Collaborate across disciplines'],'Across disciplines'],['h4',['4','Assess yourself: reflection and formal tools'],'Assess yourself'],['h5',['5','Commit to putting it into practice'],'Put it into practice']]});
G('src','Four points','Where the book’s own text needs care',{w:[80,520],fs:16.5,rows:[
['nas',['p. e3','Next Accreditation System dated 1999; ACGME documents say July 2013'],'Next Accreditation System'],
['ccc',['p. e4','CCC mandate dated 2019; ACGME material from 2013 already lists CCCs'],'Clinical competency committees'],
['pro',['p. e8','Cardiac trainees wanted “protracted” training, yet the new pathway is shorter'],'“Protracted” training'],
['ref',['Refs 80, 107','Point to papers that do not match the statements they support'],'References 80 and 107']]});
G('key','References','The five references the authors single out',{w:[190,410],fs:16.5,rows:[
['ban',['Bansal, JAMA Surg 2016','Where surgeons train affects later patient outcomes'],'Bansal 2016'],
['bar',['Barr, J Hist Med 2018','History of US surgical residencies'],'Barr 2018'],
['bil',['Bilimoria, NEJM 2016','The FIRST trial'],'Bilimoria 2016'],
['bra',['Brasel, Ann Surg 2023','First EPA pilot in general surgery'],'Brasel 2023'],
['ten',['Ten Cate, GMS 2017','Introduction to CBME'],'Ten Cate 2017']]});

const topics={
brief:{views:['tray','road'],text:[
['b','{tray:all}This chapter follows American surgical training from apprenticeship, to Halsted’s graded residency, to national accreditation, {road:all}and now to training based on competence.'],
['b','{road:past}Standards came in steps. Medical schools were first, with the Flexner report in 1910. Residencies followed: the American Board of Surgery in 1937, Churchill’s rectangular model in 1939, and the ACGME in 1981.'],
['b','{road:now}Today, competency-based medical education, or CBME, fixes the outcome and lets the time vary. Its tools in the United States are the core competencies, the Milestones, and entrustable professional activities, or EPAs.'],
['b','{road:gap}One problem is unsolved. Assessment still rests on subjective faculty judgment, which is open to bias.'],
['b','{road:env}Duty hours, well-being, mistreatment, teamwork, evidence-based practice and diversity all shape how surgeons are trained. {road:fut}New technology can supplement human teaching, and learning continues through a whole career.'],
['n','{road:all}The thread through the chapter is how to judge that a trainee is ready to practice independently. {tray:all}The instrument tray is the only picture in this chapter of the book. Every table and diagram here is drawn from the chapter’s text.']]},

early:{views:['old'],text:[
['b','{old:tre}The earliest evidence of surgery dates to about 4900 BCE. It is trephination: drilling holes in the skull, to treat migraine or release evil spirits.'],
['b','{old:anc}Over the roughly 6000 years that followed, ancient empires on many continents left evidence of splinting, reduction of dislocations, and wound care.'],
['b','{old:bar}In the Middle Ages and Renaissance, traveling barber-surgeons pulled teeth, let blood, cared for wounds, and occasionally excised lesions of the skin and soft tissue.'],
['b','{old:ves}In 1543 Andreas Vesalius published De Humani Corporis Fabrica. It moved the study of anatomy from animal experiments to human dissection.'],
['n','{old:lis}Better anatomy did not expand surgery by itself. Without antiseptic technique and pain control, practice stayed limited until Listerian antisepsis and anesthesia arrived in the late 1800s.']]},

school:{views:['sch','flx'],text:[
['b','{sch:s65}In the 18th-century colonies, the only medical education was apprenticeship on the English and European pattern. Shippen, Rush and Morgan founded the first American medical school in Philadelphia in 1765. It later became part of the University of Pennsylvania.'],
['n','{sch:s13}By 1813 there were four more. Numbers kept rising through the 1800s, but degrees had no common standard and few people had access to them.'],
['b','{sch:s21}In 1821 Connecticut’s medical society created a board examination. Connecticut became the first state to require passing an exam before practice.'],
['b','{sch:s93}In 1893 Johns Hopkins opened. It was the first medical school whose entrants needed a 4-year university degree.'],
['b','{sch:s10}In 1910 Abraham Flexner graded medical schools into three tiers, by curriculum, faculty, facilities, and entry requirements. {flx:low}He recommended closing the lowest tier: 120 of the 162 schools in existence.'],
['n','{flx:all}This was the first paradigm shift toward standardized undergraduate medical education in the United States.']]},

halsted:{views:['hal','shp'],text:[
['n','{hal:all}Training after medical school lagged behind. From the late 1800s to the early 1900s internships were rare, general practitioners did most operations, and surgical courses usually lasted only weeks.'],
['b','{hal:ber}Those who could afford it went to Europe, often Germany, where formal surgical training began in the 1870s. The first program was in Berlin. The university had state support and dedicated professors of surgery, and it combined basic science, research, independent autopsies and clinical work.'],
['b','{hal:hst}William Halsted trained at Bellevue, then studied in Germany and Austria. {hal:jhh}In 1889 he created the first formal US surgical program at Johns Hopkins Hospital, where William Osler was the first chief of medicine.'],
['b','{shp:pyr}His school of surgery had three features. First, graduated autonomy: responsibility for patients increased in steps. Second, a pyramid: several trainees started, but only one became chief resident and graduated. Third, no fixed length: a resident finished when Halsted judged that resident ready.'],
['b','{hal:ten}There were 10 US residencies on this model by the turn of the 20th century, {hal:thi}and about 35 by the mid-1930s.']]},

rect:{views:['shp'],text:[
['b','{shp:pyr}In a pyramid, most trainees who enter never graduate as surgeons.'],
['b','{shp:rec}Edward Churchill, at Massachusetts General Hospital, saw that the country needed many more surgeons, and soon. In 1939 he created the first surgical residency on a rectangular model. Every resident who entered was eligible to graduate.'],
['n','{shp:rec}As the number of surgical patients grew, the American College of Surgeons adopted the same model in 1941.']]},

std:{views:['stA','stB'],text:[
['b','{stA:a13}The American College of Surgeons, or ACS, was founded by Franklin Martin in 1913. It set some national standards for practice, but none for the training needed to reach them.'],
['b','{stA:a37}In 1937 Evarts Graham, chair of surgery at Washington University, founded the American Board of Surgery, or ABS. It required 3 years of graded training after internship. Graham also called for full-time faculty, who could teach and do research without supporting a private practice.'],
['b','{stA:a38}In 1938 the ACS began requiring 2 postgraduate years after internship for its members, and started site visits to residencies. The American Medical Association was already doing this across specialties.'],
['b','{stA:a39}Churchill’s residency opened in 1939. {stA:a41}In 1941 the ACS set stricter rules, with national standards for the number and types of procedures, and adopted the rectangular model.'],
['b','{stB:b45}After World War Two, the G.I. Bill funded residency training for veterans and created many programs through the VA, which preferred to hire board-certified surgeons. Residencies almost doubled between 1945 and 1950. Most were not inspected, and more graduates failed the board exams.'],
['b','{stB:b50}In response, the AMA, ACS and ABS formed one conference committee in 1950. {stB:b55}In 1955 it became the Residency Review Committee. Accrediting a program was now separate from certifying a graduate.'],
['n','{stB:b72}In 1972 the LCGME brought accreditation committees together across specialties. Politics and power struggles held it back, and it eventually dissolved. {stB:b81}Accreditation was reorganized under the ACGME, the current accrediting body, in 1981. It needed several more years to build its process.'],
['b','{stB:b99}Training had always been learned on the job, which was expensive and inefficient. In 1999 an overhaul began, from a time-based system to one centered on core competencies defined by expert consensus.']]},

cbme:{views:['fix','blk','lim'],text:[
['b','{fix:tra}Traditional training fixes the time. {fix:cbm}Competency-based medical education fixes the level of proficiency and allows the time to vary.'],
['b','{fix:cbm}Learners have different aptitudes, so they need different amounts of time to master the same goals. In graduate medical education, the goal is mastery of at least one specialty, so that the graduate is safe for independent practice.'],
['n','{fix:tra}The idea is not new. In the 1930s Churchill argued for flexibility, because a fixed five-year curriculum leaves no room for individual interests and strengths.'],
['b','{blk:cor}The core competencies say what a physician must be able to do. The abilities can be learned, they last, and they can be measured. {lim:cor}But trainees and faculty did not fully understand them, outcomes varied, and they were hard to align with curriculum and assessment.'],
['b','{blk:mil}Milestones came in 2013, from the ACGME with the ABMS boards. They describe observable skills, behaviors and knowledge, from novice to expert, assessed every 6 months. They show a resident’s ability, find gaps in the curriculum, and help to judge readiness for independent practice.'],
['n','{lim:mil}Milestones 2.0, revised from 2018 to 2020, made the subcompetencies more consistent, and harmonized the Milestones outside medical knowledge and patient care.'],
['b','{blk:epa}An EPA is a piece of professional work that a trainee can be fully trusted to do unsupervised, once competence has been shown. It is judged by direct observation, holistically, with a view to future practice. {lim:epa}EPAs still depend on faculty feedback.']]},

comp:{views:['six','can'],text:[
['b','{six:all}The ACGME introduced six core competencies in 1999, for all trainees in graduate medical education.'],
['b','{six:pc}Patient care and procedural skills. {six:mk}Medical knowledge. {six:sbp}Systems-based practice. {six:pbl}Practice-based learning and improvement. {six:pr}Professionalism. {six:ics}And interpersonal and communication skills.'],
['b','{can:all}Canada moved furthest toward competency-based education, when its Royal College introduced CanMEDS in 2005. It defines seven physician roles.'],
['b','{can:exp}Medical expert, {can:com}communicator, {can:col}collaborator, {can:adv}health advocate, {can:mgr}manager, {can:sch}scholar, {can:pro}and professional.'],
['n','{can:all}The aim was to define the competencies that physicians need to serve patients and support the desired outcomes. The program later added another type of milestone, built around EPAs. {six:all}The two lists are separate. Their rows do not match one to one.']]},

epa:{views:['ewo','ume'],text:[
['b','{ewo:nl}In the Netherlands, EPAs across disciplines allowed a flexible, time-variable national curriculum. Training was 3 months shorter on average, and patient care remained safe.'],
['b','{ewo:ca}Canada has implemented EPAs, and the outcomes are still under review.'],
['b','{ewo:pil}In the United States, a pilot in 28 general surgery programs tested five EPAs written by the ABS. They represented what residents log most often and what independent general surgeons do most. It was feasible, and gave meaningful data for entrusting graduating PGY5 residents as practice-ready. {ewo:us}Since July 2023, EPAs are required in all US general surgery programs.'],
['n','{ewo:all}Reported problems of competency-based education include the burden of assessment, performance-based strategies, and harm to the well-being of educators and trainees. The authors see repeated, transparent study of educational outcomes as critical.'],
['b','{ume:ms}Medical school faces the same question, because new residents arrive with uneven preparation. {ume:gap}Schools give everyone core knowledge, but it is hard to provide the specialty-specific skills that program directors expect.'],
['b','{ume:aam}The AAMC Core EPAs for Entering Residency list what an intern should do without direct supervision from the start. Their role is still being studied. {ume:gs}Extra general surgery requirements for senior students have also been published.']]},

feed:{views:['ath','fbk'],text:[
['b','{ath:mea}Athletes are judged by explicit measures, such as time in swimming or goals in soccer. {ath:mea2}Medicine and surgery have no equally explicit criteria.'],
['b','{ath:pra}Athletes also rehearse through scheduled, intentional practice. {ath:pra2}Surgical learning depends largely on chance, on which patients and diseases happen to present.'],
['b','{fbk:all}Competency-based training fits the idea of deliberate practice. Arrange the environment so that learners meet a range of experiences, progress gradually, and improve through immediate feedback. Feedback must be frequent and actionable.'],
['b','{fbk:rol}Formative feedback is nonevaluative and helps the learner progress. {fbk:how}The most established methods are end-of-rotation feedback and standardized patient encounters. The SIMPL app, in-service exams and coaching also serve this role.'],
['b','{fbk:rol2}Summative feedback assesses and evaluates the learner. {fbk:how2}How best to do this in surgery is still evolving, and it is less objective than in other fields.']]},

tools:{views:['mus','tlA','tlB'],text:[
['n','{tlA:all}In Halsted’s model, experts decided when someone could operate independently, but there were no criteria for that decision. The need to standardize it led to Milestones and the tools below.'],
['b','{tlA:ccc}Milestones are rated from 1 to 5, and 4 is the target for graduation. A faculty group, the clinical competency committee, meets every 6 months to discuss progress.'],
['b','{tlA:epa}EPAs are specific, measurable units of work, in operative and nonoperative care, that are directly observed. {tlA:sim}SIMPL is a smartphone app that has made real-time workplace assessment more frequent. {tlA:abs}The ABSITE gives formative feedback and predicts the likelihood of passing the boards.'],
['b','{tlB:sml}Simulation lets trainees practice separate skills without risk to patients. OSATS grades technical exercises on inanimate objects. But how this carries over to the operating room is unclear, there is no consensus on the best metrics, and it is not used for surgical credentialing in residency.'],
['n','{mus:m1}The authors compare simulation to learning an instrument: notes, {mus:m2}sight reading, {mus:m3}chords, {mus:m4}songs, {mus:m5}and finally advanced compositions. Each is practiced as a separate step.'],
['b','{tlB:fls}FLS and FES are SAGES exams that many programs require. Grading is not public, so improvement is hard to track. {tlB:vid}Video review is more objective, efficient, and shortens the operation because feedback comes afterward. It still needs standards, and bias is possible if the trainee can be identified.'],
['b','{tlB:dat}Patient data is a new area. Claims linked to surgeon identifiers can compare new with experienced surgeons, study education reform, and rate residencies by their graduates’ outcomes. It has the potential to be the most objective.']]},

outc:{views:['mout','tie'],text:[
['b','{mout:rat}A recent study compared residents’ Milestones at the end of training {mout:pts}with their patients’ outcomes in independent practice, including 30-day mortality and complications. {mout:no}It found no significant association.'],
['b','{mout:wh1}Either the current method does not examine the most clinically relevant measures, {mout:wh2}or the ratings do not give meaningful information about actual skill.'],
['b','{mout:rat}Assessment is also open to bias. Studies in surgery, emergency medicine and internal medicine show that women progress more slowly in Milestones than men. Data are lacking for trainees from groups underrepresented in medicine, or URiM.'],
['n','{mout:all}The authors conclude that faculty need significant development to standardize EPAs, and that training needs more objective measures, perhaps from the electronic health record.'],
['b','{tie:all}Programs can be benchmarked too. Sellers and colleagues proposed three tiers. {tie:t1}The first is credentialing, board certification and patient outcomes. {tie:t2}The second is the time needed to train, and the effect on physical and mental well-being. {tie:t3}The third is long-term effects, such as fertility and family planning.'],
['n','{tie:t1}Tier 1 is the easiest to focus on. {tie:t3}The authors argue that the other tiers also matter, to advance the field and allow long surgical careers.']]},

duty:{views:['dut','stu'],text:[
['b','{dut:lib}Libby Zion was a college freshman who died of serotonin syndrome in a New York hospital. Her death was attributed to errors by the overworked house staff caring for her, and it exposed entrenched problems in residency training.'],
['b','{dut:slp}The most tangible problem was sleep deprivation. {dut:lim}In 2003 the ACGME mandated limits on resident work hours. The exact limits have since been changed, without evidence to support the changes.'],
['b','{dut:q1}Two worries followed: whether patients would be safe, {dut:q2}and whether residents would be adequately trained.'],
['b','{stu:ico}iCOMPARE, a randomized trial in internal medicine, found that flexible hours did not worsen mortality or other secondary outcomes, including patient safety. {stu:kel}Kelz and coworkers studied newly graduated general surgeons. Work hour limits during training had no significant effect on patient mortality.'],
['b','{stu:fir}The FIRST trial was the first national, prospective, randomized trial of the reform in surgery. Flexible and restricted hours showed no significant difference in patient mortality, serious complications, or residents’ overall satisfaction with well-being and education.'],
['n','{stu:fir}The flexible group was more satisfied on several secondary outcomes, including professionalism, ability to do research, continuity of care, and perceived patient safety.']]},

well:{views:['wel','sec'],text:[
['b','{wel:all}In the FIRST trial, more than a third of trainees reported burnout symptoms every week. This led to a follow-up survey of general surgery residents, and the results were striking.'],
['b','{wel:bur}Nearly 40% reported daily burnout. {wel:gen}Nearly a third reported gender discrimination, {wel:abu}about 30% verbal or physical abuse, {wel:rac}17% racial discrimination, {wel:sex}and 10% sexual harassment. {wel:sui}More than 4% had suicidal thoughts in the prior year.'],
['b','{wel:gen}Discrimination, abuse and harassment were all reported more often by female residents. {wel:sui}LGBTQ+ trainees are at particularly high risk of mistreatment and suicidality.'],
['b','{sec:ran}One response is the SECOND trial, which is still running. It randomizes surgical residency programs. {sec:kit}One group receives a Wellness Toolkit and a yearly report on resident wellness. {sec:con}The other is the control.']]},

team:{views:['nts','mal'],text:[
['b','{nts:all}Competency also covers teams, including four nontechnical skills, or NTS: {nts:dec}decision-making, {nts:com}team communication, {nts:lea}leadership, {nts:sit}and situational awareness.'],
['b','{mal:eig}Failures of these skills, especially poor communication, feature in nearly 80% of malpractice claims.'],
['b','{nts:com}Interprofessional training consistently helps to build these skills, and improves patient safety and quality. It matters because complex care is now usually delivered by an interdisciplinary network.'],
['b','{nts:sit}Simulation supports both procedural and team learning. Learners can repeat an exercise without harm to patients and get an objective result to act on. It is most useful for high-risk, uncommon situations.'],
['n','{nts:lea}In one simulated crisis with teams of surgeons, anesthesiologists and nurses, better nontechnical skills led to faster resolution.']]},

ebm:{views:['ebm','ebB'],text:[
['b','{ebm:all}Lifelong learning in surgery rests on evidence-based medicine, or EBM. Residents also need it to progress through the Milestones, where it is linked to practice-based learning and improvement.'],
['b','{ebm:def}Define the problem. {ebm:sea}Search for the available data and evaluate them critically. {ebm:app}Apply the result to practice. {ebm:rea}Then reassess outcomes.'],
['b','{ebB:mea}Three barriers are common. The first is not being taught what EBM is. {ebB:men}The second is a real or perceived lack of mentors and leaders who use it. {ebB:hel}The third is a feeling of helplessness, including from lack of time.'],
['n','{ebB:all}A good curriculum teaches the meaning of EBM, practices it in real time in clinical scenarios, and shows leaders using it locally, regionally and nationally.']]},

dei:{views:['why','how'],text:[
['b','{why:pat}The authors give three reasons for a diverse surgical workforce. URiM patients are more likely to seek care, and to view it positively, when their provider is of a similar race or ethnicity. {why:com}URiM trainees are more likely to care for underserved communities. {why:tea}And diverse teams bring a wider range of perspectives.'],
['b','{why:all}Surgery has an even smaller share of residents and faculty from underrepresented backgrounds than other specialties do. Women make up about half of US medical students, but fewer enter academic medicine, are promoted, or reach leadership.'],
['b','{how:hol}The cornerstone of recruitment is holistic review. It considers an applicant’s unique attributes and experiences, and how they align with the program’s values. It has increased representation by gender, race and ethnicity. {how:oth}Visiting clerkships and situational judgment tests also look promising.'],
['b','{how:ret}Retention needs an inclusive environment, especially for trainees at higher risk or marginalized. One example is resolving implicit bias in opportunities, evaluations and operative experience.'],
['n','{how:all}Improvement requires action at every stage of the pipeline, and leaders who are committed allies. The American Surgical Association has published key performance goals.']]},

bias:{views:['biA','biB'],text:[
['b','{biA:all}Implicit bias develops through exposure to stereotypes and judgments about a group that may be untrue. They settle into the subconscious and influence behavior, often without the person knowing.'],
['b','{biA:sco}It appears at every stage. Programs screen by test scores, which put women and URiM applicants at a disadvantage, partly because of unequal resources for preparation. In one internal medicine cohort, for each incremental increase in Step 1 on the scoring rubric, African American applicants were threefold to sixfold less likely to get an interview.'],
['b','{biA:msp}In more than 6000 student performance evaluations, or MSPEs, standout words were more common for White than for URiM applicants. After controlling for Step 1, race and ethnicity were the only significant difference.'],
['b','{biA:lor}Letters for men tended to be longer, with standout adjectives and mentions of achievement, ability, leadership and scholarship. Letters for women more often used general terms, grindstone words, physical descriptions, or wording that raised doubt. {biA:itv}URiM applicants to general surgery were also less likely to be selected for interview.'],
['b','{biB:rot}During training, men in surgical specialties received more positive and standout words than women. {biB:mil}In emergency medicine, men and women started at similar Milestone levels, but women finished 3 to 4 months behind. {biB:epa}EPAs show no gender difference so far, but the data come from a single center.']]},

fixb:{views:['ind','prg'],text:[
['b','{ind:awa}Individuals start with awareness. They reflect on their own biases, helped by publicly available online tools. {ind:und}They then make an effort to understand other judgments, including by widening their circle, {ind:act}and act on solutions.'],
['b','{prg:lor}Programs can use standardized letters of recommendation, which may improve interrater reliability. With the standardized orthopedic letter, earlier differences by gender and by race and ethnicity were no longer significant.'],
['b','{prg:sjt}Situational judgment tests measure personal traits objectively and can be tailored to a program’s values. In several general surgery residencies, about a third of those invited for interview would have been excluded by the Step 1 cutoff. URiM applicants were also significantly more likely to be invited.'],
['b','{prg:str}Structured interviews use the same platform for every candidate, standardized questions, a diverse panel trained in implicit bias, and standardized scoring, such as a talent scorecard.']]},

duty2:{views:['sup'],text:[
['b','{sup:all}Educators also owe a clear commitment to patients. Trainees need a culture of safety, in which responsibility grows in steps while the highest standards of quality and safety are kept.'],
['b','{sup:all}Evidence suggests that where a surgeon trains determines how that surgeon later performs. Training practices differ between programs, so the education system must take ownership of that variation. This needs coordination with the bodies that oversee training, credentialing and privileging.'],
['b','{sup:now}At present, trainees need some form of supervision for every activity until graduation. {sup:epa}With EPAs, residents could perform practice-ready skills independently {sup:res}while they continue to learn the rest.'],
['n','{sup:epa}Nursing offers a precedent, in the argument that practitioners should use their skills to the full extent of their scope of practice.'],
['b','{sup:bal}Until there is evidence that EPAs are clinically reliable, educators must balance training with safety. The hope is that trainees will one day advance, or be held back, on skill rather than time.']]},

path:{views:['yrs','prs'],text:[
['b','{yrs:all}Until the 1900s surgery was a single field. General surgery, the broadest discipline, became the cornerstone. As expertise narrowed to particular diseases and organ systems, specialties emerged, and independent boards formalized them in the early 1900s.'],
['b','{yrs:bac}The usual US path is a 4-year bachelor’s degree, {yrs:md}a 4-year medical degree, {yrs:res}then 5 to 6 clinical years of residency, {yrs:fel}and an optional fellowship of 1 to 3 years.'],
['n','{yrs:res}Many specialties also encourage research, from 6 months to 2 or 3 years. Integrated programs now skip the common start in general surgery, which saves many specialties the time and expense of broad training.'],
['b','{prs:scr}Four pressures affect every specialty. Closer scrutiny of patient outcomes has brought more supervision and less autonomy. {prs:mis}Minimally invasive techniques have to be taught differently from open operations.'],
['b','{prs:sho}With shorter stays and outpatient surgery, trainees no longer see pre- and postoperative care as a matter of course. It has to be taught deliberately. {prs:sim}And simulation is an opportunity that has yet to be used to its best effect.']]},

four:{views:['fou','cry'],text:[
['b','{fou:gs}General surgery is the backbone of many fields, but it may innovate more slowly, because there is less urgency to evolve. More fellowships have shifted case volumes, and programs vary. One effort of the ABS to unify training is SCORE, the Surgical Council on Resident Education, meant to encourage dialogue among the six major organizations that oversee it.'],
['n','{fou:gs}SCORE kept training at 5 clinical years, defined by expert consensus the scope required for board certification, and now maintains the curriculum. With the ABS it is moving toward competency-based education through EPAs.'],
['b','{fou:ort}Orthopedic surgery separated early and is among the most adventurous in education. The University of Toronto piloted a competency-based curriculum in 2009, before any other surgical program in the world. Good results led to national implementation, called Competence by Design, with more actionable feedback and earlier identification of struggling residents.'],
['b','{fou:neu}Neurosurgery has greatly increased its number of surgeon-scientists, while other surgical specialties saw a steep decline. Many credit special funding, for example from the National Institutes of Health. Funding alone is not enough. Trainees need time, resources, mentors, training in science, and a development plan of their own.'],
['b','{fou:car}Cardiac surgery needs training in both open and minimally invasive approaches. {cry:int}Its integrated pathway takes 6 years {cry:tra}instead of 7 to 10.'],
['n','{fou:car}The integrated pathway cuts back on broad surgical training, including mastery of surgical intensive care, and adds cardiology, anesthesiology and radiology. Which path is better is disputed. Patient-level outcomes have not yet been compared.']]},

rel:{views:['rel'],text:[
['b','{rel:ind}Orthopedics, neurosurgery, otolaryngology and ophthalmology have been independent for decades. They formed their own certification boards early.'],
['b','{rel:btw}Plastic, vascular and cardiothoracic surgery are in between. They have two pathways to certification, one of them through general surgery.'],
['b','{rel:sub}Colorectal, endocrine, breast, transplant and pediatric surgery, and complex surgical oncology, are subspecialties of general surgery. Alternative training pathways are under consideration.'],
['b','{rel:gen}Acute care surgery and trauma surgery remain within general surgery, because the practice is broad and they have no independent board.']]},

covid:{views:['cov'],text:[
['b','{cov:all}From March 2020, US hospitals canceled elective operations, deployed staff to COVID-19 units, and furloughed nonessential personnel such as medical students.'],
['b','{cov:bur}Burnout increased. Across studies of surgeons and trainees, rates ranged from 10% to 86%. {cov:ope}Trainees worried about too few cases, and the ABS, the Royal College of Surgeons and others lowered case requirements.'],
['b','{cov:non}Redeployment helped some residents and attendings to build communication, leadership and teamwork with other specialties.'],
['b','{cov:ana}For anatomy, schools used virtual and augmented reality, videos, 3D printing, plastination and social media. In several studies, test scores were statistically equivalent to traditional dissection.'],
['n','{cov:res}Teaching and conferences went virtual, and many programs kept a hybrid option for people at satellite hospitals. This may help to standardize content for all trainees.']]},

virt:{views:['vir','fit'],text:[
['b','{vir:cos}In 2020 and 2021, interviews and site visits moved online. It was cheaper. Before the pandemic, recruitment cost each program 61,000 to 129,000 dollars a year, and applicants spent an average of 6300 dollars on travel. {vir:tim}It also disrupted medical school and residency less.'],
['b','{vir:cos}There were drawbacks. In some studies faculty scored virtual interviews lower than in-person ones, perhaps because eye contact and presence are harder over video.'],
['b','{fit:rsd}In a national plastic surgery survey, 75% of residency program directors {fit:flw}and 63% of fellowship program directors felt less able to assess an applicant’s fit.'],
['n','{vir:soc}Most interns from the first virtual cycle understood a program’s content, but not its culture or the feel of the city. The long-term effect on well-being and sense of belonging is not yet known.']]},

tech:{views:['teA','teB'],text:[
['b','{teA:all}Pressure to restructure training existed before the pandemic: the personal and professional costs to young surgeons, the consequences for competence, and a looming shortage of surgeons. Most new technology targets technical skills, and benchtop and screen-based simulation are the most common.'],
['b','{teA:vr}Virtual reality offers realistic 3D simulation without risk. {teA:ar}Augmented reality overlays digital information on the surgeon’s view during live surgery. {teA:rob}Robotic simulation is hands-on, but the lack of expert feedback limits its value. {teA:tel}Telementoring brings real-time guidance from anywhere in the world.'],
['b','{teB:dat}Performance data may help educators tailor training to each learner. {teB:ai}Artificial intelligence holds promise for feedback and for telling skill levels apart. With real-world patient data, it could become the ultimate arbiter of competence, supplementing current assessment.'],
['b','{teB:vid}Video review of real operations is increasingly popular in minimally invasive surgery. Crowdsourced reviewers can assess competence accurately. Some boards, such as Urology, are considering it for certification.'],
['n','{teA:all}The authors add two cautions. Efforts so far have focused on the individual learner, and progress would be faster if they also turned to the system and the needs of the population. And technology can only supplement the human role in teaching. Extending deliberate practice may be the way forward.']]},

life:{views:['cme','hab'],text:[
['b','{cme:all}Most of a surgeon’s professional life is spent in practice, after formal training ends. The chapter puts the doubling time of medical knowledge at about 73 days, so every surgeon has an obligation to stay current.'],
['b','{cme:pur}Continuing medical education, or CME, provides ongoing learning and credits for licensing. {cme:pur2}Maintenance of Certification, or MOC, goes a step further. Surgeons must show their competence periodically to keep board certification.'],
['n','{cme:con2}The ABS program has four components: medical knowledge, lifelong learning and self-assessment, practice performance assessment, and communication skills.'],
['b','{hab:h1}Five habits help. Read regularly and review journals. {hab:h2}Collaborate with colleagues, {hab:h3}and across disciplines. {hab:h4}Assess yourself, through reflection and formal tools. {hab:h5}And commit to putting what you learn into practice.'],
['b','{hab:all}The chapter concludes that surgical education is the foundation of safe and effective care. Competency-based education could improve quality and reduce the adverse effects of training. As the workforce becomes more diverse, assessment must be made unbiased.']]},

notes:{views:['src','key'],text:[
['n','{src:all}These four points were added while summarizing. They are not part of the chapter.'],
['b','{src:nas}The chapter dates the Next Accreditation System to 1999. ACGME documents date the six competencies to 1999, and the first phase of that system, with Milestones, to July 2013. The chapter’s own source for it was published in 2012.'],
['b','{src:ccc}Page e4 says that the ACGME mandated clinical competency committees in 2019. ACGME material from 2013 already lists them.'],
['b','{src:pro}Page e8 says that cardiac trainees demanded protracted training time, but the pathway it describes is shorter. The wording may be an error. {src:ref}References 80 and 107 do not match the statements they support.'],
['b','{key:ban}The authors single out five references. Bansal shows that where surgeons train affects later patient outcomes. {key:bar}Barr covers the history of US residencies. {key:bil}Bilimoria is the FIRST trial. {key:bra}Brasel is the first EPA pilot in general surgery. {key:ten}And Ten Cate introduces competency-based education.']]},

recall:{recall:[
['What did Flexner do in 1910, and how many schools did he recommend closing?','He graded medical schools into three tiers by curriculum, faculty, facilities and entry requirements, and recommended closing the lowest tier, 120 of 162.'],
['What were the three features of Halsted’s school of surgery?','Graduated autonomy, a pyramid with one chief resident who graduated, and no fixed length of training.'],
['How did Churchill’s 1939 residency differ from Halsted’s?','It was rectangular. Every resident who entered was eligible to graduate.'],
['Which change in 1955 separated two jobs that had been mixed together?','The Residency Review Committee. Accrediting a program became separate from certifying a graduate through the board exam.'],
['What does competency-based education fix, and what does it let vary?','It fixes the level of proficiency and lets the time vary.'],
['Name the six ACGME core competencies.','Patient care and procedural skills, medical knowledge, systems-based practice, practice-based learning and improvement, professionalism, and interpersonal and communication skills.'],
['How do Milestones differ from EPAs?','Milestones describe observable progress from novice to expert in each competency. An EPA is a piece of professional work that a trainee can be trusted to do unsupervised once competence is shown.'],
['What Milestone level is the target for graduation, and who reviews progress?','Level 4 of 5. The clinical competency committee, a faculty group, meets every 6 months.'],
['Did Milestone ratings at the end of training predict patient outcomes?','No. There was no significant association with outcomes including 30-day mortality and complications.'],
['What did the FIRST trial find?','No significant difference between flexible and restricted hours in patient mortality, serious complications, or overall satisfaction with well-being and education.'],
['What are the four nontechnical skills, and why do they matter?','Decision-making, team communication, leadership and situational awareness. Their failure features in nearly 80% of malpractice claims.'],
['Name three ways a program can reduce implicit bias in recruitment.','Standardized letters of recommendation, situational judgment tests, and structured interviews.'],
['How long is the integrated cardiac pathway, compared with the traditional one?','6 years instead of 7 to 10. Patient-level outcomes have not yet been compared.'],
['How does MOC go further than CME?','CME gives learning and credits for licensing. MOC requires surgeons to show their competence periodically to keep board certification.']]}
};

// without the book's drawing (public site) the chapter opens on its map
if(!Fig.has('001/tray')){const b=topics.brief;b.views=['road'];b.text=b.text.map(([k,t])=>[k,t.replace('{tray:all}The instrument tray is the only picture in this chapter of the book. ','').replaceAll('{tray:all}','{road:all}')])}

Book.add("ch1",{topics,views:GV,labels:GL,names:GN,titles:GT,new2:own});
}
