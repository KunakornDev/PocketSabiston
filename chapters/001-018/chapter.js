// Chapters 1-18 of the book (Section I) as one short, text-only chapter: one topic for each chapter of the book.
// Text: ['b', ...] = the core of the topic, shown bold; ['n', ...] = the rest. No pictures, so no {view:part} pointers.
{
const T=(core,...rest)=>({text:[['b',core],...rest.map(t=>['n',t])]});
const topics={
edu:T(
BI('การฝึกศัลยแพทย์ในสหรัฐฯ เปลี่ยนจากระบบลูกมือ มาเป็นระบบ residency ของ Halsted และตอนนี้เป็น competency-based คือกำหนดระดับความสามารถไว้ตายตัว แล้วให้เวลาฝึกยืดหยุ่นได้','Surgical training in the United States moved from apprenticeship to Halsted’s residency, and now to competency-based training: the level of ability is fixed and the time can vary.'),
BI('ลำดับสำคัญ: Halsted เปิด residency แบบพีระมิดปี 1889, Flexner report จัดมาตรฐานโรงเรียนแพทย์ปี 1910, ABS ก่อตั้งปี 1937, Churchill ทำแบบ rectangular ปี 1939 คือทุกคนที่เข้ามามีสิทธิ์จบ และ ACGME ปี 1981','Key steps: Halsted’s pyramidal residency in 1889, the Flexner report on medical schools in 1910, the ABS in 1937, Churchill’s rectangular model in 1939, in which everyone who enters can graduate, and the ACGME in 1981.'),
BI('ACGME มี 6 core competencies: patient care, medical knowledge, systems-based practice, practice-based learning, professionalism และ communication','The six ACGME core competencies are patient care, medical knowledge, systems-based practice, practice-based learning, professionalism, and communication.'),
BI('Milestones บอกพัฒนาการจาก novice ถึง expert ส่วน EPA คืองานหนึ่งชิ้นที่ไว้ใจให้ทำเองได้เมื่อพิสูจน์ความสามารถแล้ว','Milestones describe progress from novice to expert. An EPA is one piece of work that a trainee is trusted to do alone once competence is shown.'),
BI('FIRST trial: ชั่วโมงทำงานแบบยืดหยุ่นกับแบบจำกัด ไม่ต่างกันทั้ง mortality และ serious complications ของผู้ป่วย','The FIRST trial found no difference in patient mortality or serious complications between flexible and restricted duty hours.'),
BI('ปัญหาที่ยังแก้ไม่ได้คือการประเมินยังขึ้นกับความเห็นของอาจารย์ จึงมี bias ได้','The unsolved problem is that assessment still depends on faculty opinion, so it is open to bias.')),

sim:T(
BI('Simulation ให้ฝึกและพลาดได้โดยผู้ป่วยไม่เสี่ยง จะได้ผลต้องมีครบ 3 ช่วง: วางแผนก่อนฝึก, feedback และ debriefing หลังฝึก','Simulation lets people practice and make mistakes without risk to patients. It works when it has three parts: planning before, feedback, and debriefing after.'),
BI('Proficiency-based training คือฝึกจนถึงเกณฑ์ที่ตั้งจากผู้เชี่ยวชาญ ไม่ใช่ฝึกจนครบชั่วโมง เทียบกับการฝึกทั่วไปแล้วลด error 60% และลดเวลา 15%','Proficiency-based training continues until an expert-derived level is reached, not until the hours run out. Against standard training it cut errors by 60% and procedure time by 15%.'),
BI('Mastery learning ในการใส่ central line ลด CLABSI ได้ 85%','Mastery learning for central line insertion cut CLABSI by 85%.'),
BI('หลักสูตรของ SAGES: FLS สำหรับ laparoscopy, FES สำหรับ endoscopy และ FUSE สำหรับการใช้พลังงานในห้องผ่าตัด','The SAGES courses are FLS for laparoscopy, FES for endoscopy, and FUSE for surgical energy.'),
BI('เครื่องมือประเมิน: checklist ดูทีละขั้น, OSATS ให้คะแนนภาพรวม, GOALS สำหรับ laparoscopy, GEARS สำหรับ robot, NOTSS สำหรับ nontechnical skills และ Zwisch scale วัด autonomy','Assessment tools: checklists score each step, OSATS scores overall technique, GOALS is for laparoscopy, GEARS for robotics, NOTSS for nontechnical skills, and the Zwisch scale for autonomy.'),
BI('ต่อไปจะใช้วิดีโอ, อุปกรณ์สวมใส่ และ AI ช่วยให้ feedback มากขึ้น','Video review, wearable sensors, and AI will add to feedback in the future.')),

cert:T(
BI('Board certification ของ ABS ยืนยันความรู้และการตัดสินใจ โดยสอบ 2 ขั้น คือ QE เป็นข้อเขียน แล้วจึงสอบ CE เป็นปากเปล่า','ABS board certification confirms knowledge and judgment through two exams: the written QE, then the oral CE.'),
BI('ก่อนสอบต้องผ่าน ACLS, ATLS, FLS และ FES พร้อมส่องกล้อง upper GI อย่างน้อย 35 ครั้ง และ colonoscopy อย่างน้อย 50 ครั้ง','Before that, a resident needs ACLS, ATLS, FLS, and FES, with at least 35 upper endoscopies and 50 colonoscopies.'),
BI('ตั้งแต่ปี 2018 การรักษาวุฒิบัตรเปลี่ยนจากสอบใหญ่ทุก 10 ปี เป็น open-book assessment ทุก 2 ปี','Since 2018, a surgeon keeps certification through an open-book assessment every 2 years instead of a secure exam every 10 years.'),
BI('General surgery มี 18 EPAs เริ่มกับ resident ที่เข้าปี 2023','General surgery has 18 EPAs, starting with the residents who entered in 2023.'),
BI('Credentialing คือตรวจคุณสมบัติของแพทย์ ส่วน privileging คืออนุญาตให้ทำหัตถการแต่ละอย่างในโรงพยาบาลนั้น ถ้ายังไม่มีหลักฐานว่าทำได้ จะใช้ FPPE เช่น ให้มี proctor','Credentialing checks a doctor’s qualifications. Privileging allows specific procedures in that hospital. When there is no proof of competence yet, the hospital uses FPPE, such as proctoring.')),

risk:T(
BI('เป้าหมายคือหาผู้ป่วยเสี่ยงสูง ซึ่งมีราว 10% โดยเริ่มจากประวัติและตรวจร่างกาย ไม่ใช่ส่งตรวจทุกอย่าง และไม่ใช้อายุอย่างเดียวตัดสินว่าจะผ่าหรือไม่','The goal is to find the high-risk patients, about 10%. Start with history and examination, not with every test, and never decide on age alone.'),
BI('Functional capacity สำคัญ: ทำได้ไม่ถึง 4 METs คือขึ้นบันไดไม่ไหว ถือว่าเสี่ยง และถ้าเดินไม่เกิน 4 blocks หรือขึ้นบันไดไม่เกิน 2 ชั้น major complications เพิ่ม 2 เท่า','Functional capacity matters. Less than 4 METs, the level of climbing stairs, means higher risk. Patients who cannot walk more than 4 blocks or climb more than 2 flights have twice the major complications.'),
BI('ปัจจัยที่แก้ได้ก่อนผ่า: anemia, malnutrition, น้ำตาลสูงหรือต่ำเกินไป, บุหรี่ และ alcohol','Factors that can be corrected first are anemia, malnutrition, high or low glucose, smoking, and alcohol.'),
BI('ASA I–II ที่ผ่าตัด low-risk ไม่ต้องส่ง lab เป็น routine ส่วน ECG, CXR และ PFT ก็ไม่ใช่ routine ให้ส่งเมื่อมีข้อบ่งชี้','ASA I–II patients having low-risk surgery do not need routine labs. An ECG for low-risk surgery, a chest film, and PFTs are not routine either. Order them for a reason.'),
BI('RCRI ให้ข้อละ 1 คะแนน: high-risk surgery, ischemic heart disease, heart failure, cerebrovascular disease, เบาหวานที่ใช้ insulin และ creatinine >2 mg/dL ความเสี่ยงหัวใจที่ 0, 1, 2 และ 3 คะแนนขึ้นไป คือ 0.4%, 0.9%, 7% และ 11%','RCRI gives 1 point each for high-risk surgery, ischemic heart disease, heart failure, cerebrovascular disease, insulin-treated diabetes, and creatinine >2 mg/dL. Cardiac risk at 0, 1, 2, and 3 or more points is 0.4%, 0.9%, 7%, and 11%.'),
BI('เครื่องมืออื่น: ACS NSQIP calculator กับ SURPAS ดูความเสี่ยงรวม, ARISCAT ดูปอด, STOP-BANG ดู sleep apnea, และ RAI ดู frailty ส่วน Fried phenotype นับว่า frail เมื่อเข้าเกณฑ์ 3 จาก 5 ข้อ','Other tools: the ACS NSQIP calculator and SURPAS for overall risk, ARISCAT for the lungs, STOP-BANG for sleep apnea, and RAI for frailty. By the Fried phenotype, 3 of 5 criteria means frail.')),

sdoh:T(
BI('Social determinants of health คือสภาพที่คนเกิด เติบโต ทำงาน และใช้ชีวิต มีผลต่อผู้ป่วยศัลยกรรมตั้งแต่การเข้าถึงแพทย์จนถึงการพักฟื้น','Social determinants of health are the conditions in which people are born, grow, work, and live. They affect surgical patients from access to a doctor through to recovery.'),
BI('ฐานะและการศึกษาต่ำทำให้มาช้า เช่น เด็กมาด้วย complicated appendicitis มากกว่า และได้ cancer screening น้อยกว่า','Low income and education lead to late presentation, such as more complicated appendicitis in children, and to less cancer screening.'),
BI('Health literacy ต่ำทำให้เข้าใจ consent และคำแนะนำกลับบ้านได้ยาก หลังผ่าตัดตับและทางเดินน้ำดีพบว่านอนโรงพยาบาลนานกว่าและ complication มากกว่า','Low health literacy makes consent and discharge advice hard to follow. After hepatobiliary surgery it went with longer stays and more complications.'),
BI('แก้ได้โดยถามและบันทึกปัจจัยเหล่านี้อย่างเป็นระบบใน EHR, ส่งต่อบริการสังคม, ใช้ patient navigator และผลักดันนโยบายเพิ่มการเข้าถึง','The response is to ask about and record these factors routinely in the EHR, refer to social services, use patient navigators, and support policies that widen access.')),

evid:T(
BI('อ่านงานวิจัยให้ถามสองข้อ: ผลนี้เชื่อได้ไหม คือ internal validity และใช้กับผู้ป่วยของเราได้ไหม คือ external validity','Ask two questions of any study. Is the result true? That is internal validity. Does it apply to my patient? That is external validity.'),
BI('EBM มี 5 A: ask, acquire, appraise, apply, assess และตั้งคำถามด้วย PICOT','Evidence-based practice has five As: ask, acquire, appraise, apply, assess. Frame the question with PICOT.'),
BI('RCT ดีที่สุดในการหาเหตุและผล เพราะการสุ่มทำให้ confounder ทั้งที่รู้และไม่รู้สมดุลกัน แต่แพง ช้า และอาจ generalize ได้น้อย','An RCT is the best design for cause and effect, because randomization balances known and unknown confounders. It is expensive, slow, and may not generalize.'),
BI('Cohort เริ่มจาก exposure, case-control เริ่มจาก outcome จึงเหมาะกับโรคหายาก, cross-sectional ดู ณ เวลาเดียว และ case series ใช้ตั้งสมมติฐาน','A cohort study starts from the exposure. A case-control study starts from the outcome, so it suits rare outcomes. A cross-sectional study looks at one point in time, and a case series generates hypotheses.'),
BI('Type I error คือสรุปว่าต่างทั้งที่ไม่ต่าง ส่วน type II error คือสรุปว่าไม่ต่างทั้งที่ต่าง มักเพราะ sample น้อยเกินไป จึงต้องคำนวณ power ก่อนเริ่ม','A type I error finds a difference that is not there. A type II error misses a real one, often because the sample is too small, so calculate power before starting.'),
BI('CONSORT ใช้กับ RCT, STROBE ใช้กับ observational study และ GRADE ใช้ให้ระดับคุณภาพหลักฐานกับความแรงของคำแนะนำ','CONSORT is for reporting RCTs, STROBE for observational studies, and GRADE rates the quality of evidence and the strength of a recommendation.')),

qi:T(
BI('วัดคุณภาพตาม Donabedian 3 ด้าน: structure คือสถานที่และทรัพยากร, process คือสิ่งที่ทำกับผู้ป่วย และ outcome คือผลลัพธ์','Donabedian’s model measures quality in three ways: structure is the setting and resources, process is what is done, and outcome is the result.'),
BI('จะเทียบโรงพยาบาลกันได้ต้องมี risk adjustment เพราะผู้ป่วยแต่ละที่หนักไม่เท่ากัน และต้องมีจำนวนเคสพอให้ข้อมูล reliable','Comparing hospitals needs risk adjustment, because their patients differ, and enough cases for the result to be reliable.'),
BI('Clinical data เช่น ACS NSQIP แม่นกว่าแต่ใช้คนและเงินมาก ส่วน administrative data หาง่ายแต่เก็บมาเพื่อเบิกจ่าย','Clinical data such as ACS NSQIP are more accurate but costly to collect. Administrative data are easy to get but were gathered for billing.'),
BI('วิธีพัฒนาคุณภาพ: PDSA คือ plan, do, study, act วนเป็นรอบ และ DMAIC คือ define, measure, analyze, improve, control ซึ่งใช้ใน Lean และ Six Sigma','Improvement methods include PDSA, a repeating cycle of plan, do, study, act, and DMAIC, which is define, measure, analyze, improve, control, used in Lean and Six Sigma.'),
BI('ตัวอย่างที่ได้ผล: SSI bundle ของกลุ่ม ISQIC ลด SSI ได้ 30% และ ERAS ลด morbidity กับวันนอน','Examples that worked: the ISQIC bundle cut SSI by 30%, and ERAS lowers morbidity and length of stay.')),

pro:T(
BI('Patient-reported outcome คือสิ่งที่ผู้ป่วยบอกเองโดยไม่ผ่านการตีความของใคร เช่น pain และ quality of life เพราะผ่าตัดสำเร็จในสายตาแพทย์ ผู้ป่วยอาจไม่ได้รู้สึกดีขึ้น','A patient-reported outcome comes straight from the patient, with no one interpreting it, such as pain or quality of life. An operation can succeed on paper while the patient feels no better.'),
BI('เครื่องมือมี 3 แบบ: ทั่วไป เช่น EQ-5D, เฉพาะระบบ เช่น GIQLI และเฉพาะโรค เช่น DV-QOL','Instruments can be general, such as EQ-5D, system-specific, such as GIQLI, or disease-specific, such as DV-QOL.'),
BI('เครื่องมือที่ดีต้องมี content validity ก่อน แล้วจึงดู reliability และการจับความเปลี่ยนแปลง ส่วน MCID คือการเปลี่ยนแปลงที่น้อยที่สุดที่ผู้ป่วยเห็นว่าสำคัญ','A good instrument needs content validity first, then reliability and sensitivity to change. MCID is the smallest change that matters to patients.'),
BI('CODA trial วัดด้วย EQ-5D ที่ 30 วัน พบว่า antibiotics ไม่ด้อยกว่าผ่าตัดใน appendicitis แต่จากหลาย trial มี recurrence ได้ถึง 35% จึงต้องตัดสินใจร่วมกับผู้ป่วย','The CODA trial used EQ-5D at 30 days and found antibiotics noninferior to surgery for appendicitis. Across trials, recurrence reached 35%, so the choice should be shared with the patient.'),
BI('ข้อจำกัดคือผู้ตอบมักเป็นกลุ่มที่เข้าถึงบริการดีอยู่แล้ว ผลจึงอาจไม่แทนทุกคน','The main limit is that those who answer often already have good access, so results may not represent everyone.')),

safe:T(
BI('ความปลอดภัยขึ้นกับระบบและวัฒนธรรมที่รายงานความผิดพลาดได้โดยไม่ถูกลงโทษ และ 54% ของ surgical adverse events ป้องกันได้','Safety depends on systems and on a culture where errors can be reported without punishment. Of surgical adverse events, 54% were judged preventable.'),
BI('WHO Surgical Safety Checklist มี 3 จังหวะ: sign in ก่อนดมยา, time-out ก่อนลงมีด และ sign out ก่อนออกจากห้อง ลด complication จาก 11% เหลือ 7% และ mortality จาก 1.5% เหลือ 0.8%','The WHO Surgical Safety Checklist has three moments: sign in before anesthesia, time-out before incision, and sign out before leaving the room. It cut complications from 11% to 7% and deaths from 1.5% to 0.8%.'),
BI('Universal Protocol กันผ่าผิดคน ผิดข้าง ผิดหัตถการ: verify ก่อนผ่า, mark site และ time-out','The Universal Protocol prevents wrong-patient, wrong-site, and wrong-procedure surgery: verify beforehand, mark the site, and hold a time-out.'),
BI('ลด SSI: ใช้ clipper แทนมีดโกน, decolonization ในหัตถการเสี่ยงสูง, chlorhexidine-alcohol, อุณหภูมิ >36°C, glucose <150 mg/dL และ negative-pressure wound therapy','To reduce SSI: clippers instead of razors, decolonization for high-risk procedures, chlorhexidine-alcohol prep, temperature >36°C, glucose <150 mg/dL, and negative-pressure wound therapy.'),
BI('ไฟไหม้ใน OR ต้องมี fuel, oxygen และ ignition ครบ ตัวจุดไฟส่วนใหญ่คือ electrocautery','An OR fire needs fuel, oxygen, and an ignition source. The ignition is usually the electrocautery.'),
BI('ของค้างในตัวผู้ป่วยพบได้ถึง 1 ใน 700 ของหัตถการเสี่ยงสูง ส่วนการผ่าช่วงสำคัญของสองเคสพร้อมกันถือว่าไม่เหมาะสมเสมอ','Retained items occur in as many as 1 in 700 high-risk procedures. Doing the critical parts of two cases at the same time is always considered inappropriate.')),

robo:T(
BI('Robot ให้ภาพ 3D, เครื่องมือที่หักข้อได้ และ ergonomics ดีกว่า laparoscopy แต่แพงและมักใช้เวลานานกว่า และถึงปี 2024 ยังไม่มี trial ขนาดใหญ่ที่แสดงว่าผลระยะยาวดีกว่า','The robot offers 3D vision, wristed instruments, and better ergonomics than laparoscopy. It costs more and often takes longer, and by 2024 no large trial had shown a better long-term outcome.'),
BI('Inguinal hernia: ผลใกล้เคียงกันทุกวิธี แต่ robot ใช้เวลานานที่สุด','Inguinal hernia: results are similar for every approach, but the robot takes the longest.'),
BI('Gastric cancer: RCT จากเอเชียพบ complication น้อยกว่า laparoscopy แต่ยังไม่มีผลระยะยาว','Gastric cancer: Asian RCTs found fewer complications than laparoscopy, but long-term results are missing.'),
BI('Pancreas: minimally invasive distal pancreatectomy ไม่ด้อยกว่าแบบเปิด ส่วน pancreaticoduodenectomy แบบเปิดยังเป็นมาตรฐาน','Pancreas: minimally invasive distal pancreatectomy is noninferior to open. For pancreaticoduodenectomy, open surgery is still the standard.'),
BI('Rectal cancer: RCT จากจีนพบ positive margin น้อยกว่า laparoscopy คือ 4% เทียบกับ 7.2% ส่วน right colectomy ยังไม่เห็นประโยชน์ที่คุ้มราคา','Rectal cancer: a Chinese RCT found fewer positive margins than laparoscopy, 4% against 7.2%. For right colectomy, no benefit has justified the cost.'),
BI('การฝึกควรเป็นขั้น: virtual simulation, ฝึกกับหุ่น, ดูวิดีโอ แล้วจึงผ่าจริงด้วย dual console','Training should go in steps: virtual simulation, inanimate drills, video review, then real cases with a dual console.')),

lap:T(
BI('Laparoscopy ทำให้เจ็บน้อยและฟื้นตัวเร็ว แต่ห้ามทำในผู้ป่วยที่ hemodynamic ไม่คงที่จนทน pneumoperitoneum ไม่ได้ หรือท้องอืดมากจนใส่ gas ไม่ปลอดภัย','Laparoscopy means less pain and faster recovery. Do not use it in a patient too unstable to tolerate pneumoperitoneum, or so distended that insufflation is unsafe.'),
BI('ใช้ CO₂ เพราะละลายในเลือดเร็วและไม่ติดไฟ ความดัน 10–15 mm Hg ถ้าเกิน 25 mm Hg เสี่ยง gas embolism, acidosis และ venous return ลด','CO₂ is used because it dissolves quickly in blood and does not burn. Keep the pressure at 10–15 mm Hg. Above 25 mm Hg there is a risk of gas embolism, acidosis, and low venous return.'),
BI('เข้าช่องท้องได้ 2 วิธี: closed ใช้ Veress needle และ open หรือ Hasson คือเห็นทุกชั้นก่อนเข้า เดิมคิดมาสำหรับคนที่อาจมี adhesion','There are two ways in: closed, with a Veress needle, and open, or Hasson, in which every layer is seen first. Hasson was designed for patients who may have adhesions.'),
BI('Trendelenburg คือหัวต่ำ เปิดทางไป pelvis ส่วน reverse Trendelenburg คือเท้าต่ำ เปิดทางไป upper GI และทางเดินน้ำดี','Trendelenburg, head down, opens the pelvis. Reverse Trendelenburg, feet down, opens the upper GI tract and biliary tree.'),
BI('คนท้อง: นอนตะแคงซ้ายลดการกด IVC, ความดันไม่เกิน 15 mm Hg และใส่ sequential compression device','In pregnancy: left lateral position to take pressure off the IVC, pressure up to 15 mm Hg, and sequential compression devices.'),
BI('ถ้า adhesion มากหรือมีปัญหาระหว่างผ่า ให้ convert เป็น open เพราะความปลอดภัยมาก่อน','If adhesions are extensive or trouble arises, convert to open. Safety comes first.')),

endo:T(
BI('Endoscopy เป็นทักษะหลักของศัลยแพทย์ และตอนนี้ใช้รักษาแทนการผ่าตัดได้หลายโรค','Endoscopy is a core skill for surgeons, and it now replaces an operation for several diseases.'),
BI('POEM รักษา achalasia โดยตัด circular muscle ผ่านอุโมงค์ใต้ mucosa ผลไม่ด้อยกว่า Heller myotomy ที่ 2 ปี แต่ไม่ได้ทำ fundoplication จึงเกิด reflux 16–22%','POEM treats achalasia by cutting the circular muscle through a submucosal tunnel. It is noninferior to surgical myotomy at 2 years, but has no fundoplication, so reflux occurs in 16% to 22%.'),
BI('Z-POEM ตัด cricopharyngeus ใน Zenker diverticulum ส่วน G-POEM หรือ POP ตัด pylorus ใน gastroparesis ซึ่งวินิจฉัยเมื่ออาหารค้าง >60% ที่ 2 ชั่วโมง หรือ >10% ที่ 4 ชั่วโมง','Z-POEM cuts the cricopharyngeus for Zenker diverticulum. G-POEM, or POP, cuts the pylorus for gastroparesis, which is diagnosed when >60% of a meal remains at 2 hours or >10% at 4 hours.'),
BI('EMR ตัดรอยโรคตื้น มักออกเป็นชิ้น ๆ ส่วน ESD เลาะออกได้ทั้งชิ้น recurrence น้อยกว่า แต่ใช้เวลานานกว่าและ perforation ราว 2–3% เทียบกับ 1–2% ของ EMR','EMR removes superficial lesions, often in pieces. ESD takes them out in one piece, with less recurrence, but takes longer and perforates in about 2% to 3%, against 1% to 2% for EMR.'),
BI('Leak หรือ perforation รักษาได้ด้วย stent, EVAC, clip หรือ endoscopic suturing แต่ถ้าเกิน 90 วันจะปิดสำเร็จน้อยลง','Leaks and perforations can be treated with a stent, EVAC, clips, or endoscopic suturing. After 90 days closure is less likely.'),
BI('Bariatric: ESG ลดน้ำหนักตัวได้ 13.6% เทียบกับ 0.8% เมื่อปรับพฤติกรรมอย่างเดียว ส่วน intragastric balloon ลดได้ 6–9.5%','For obesity, ESG gave 13.6% total body weight loss against 0.8% with lifestyle change alone. An intragastric balloon gives 6% to 9.5%.')),

tele:T(
BI('Telehealth ใช้ได้ทุกช่วงของการผ่าตัด ที่มีหลักฐานมากที่สุดคือ follow-up หลังกลับบ้าน','Telehealth can be used in every phase of surgical care. The most studied use is follow-up after discharge.'),
BI('ก่อนผ่า: ประเมินผู้ป่วยทางไกลได้โดยไม่ทำให้ผ่าช้าหรือ complication เพิ่ม และผู้ป่วยไม่ต้องเดินทาง','Before surgery, remote assessment has not delayed operations or raised complications, and it saves the patient travel.'),
BI('ระหว่างผ่า: ใช้ telementoring และปรึกษาผู้เชี่ยวชาญ หลังผ่า: ใช้ virtual ICU และ Hospital at Home','During surgery it supports telementoring and expert advice. After surgery it supports virtual ICU care and Hospital at Home.'),
BI('ข้อจำกัดคือค่าตอบแทนที่กติกาต่างกันแต่ละที่ และความเหลื่อมล้ำ เพราะชาวอเมริกัน 21 ล้านคนไม่มี broadband ที่เชื่อถือได้ที่บ้าน','The limits are payment rules that vary from place to place, and inequity: 21 million Americans lack reliable broadband at home.')),

disp:T(
BI('Surgical disparities คือความต่างที่ป้องกันได้ในการเข้าถึงและคุณภาพของการผ่าตัด ทำให้ผลลัพธ์ต่างกันระหว่างกลุ่มคน','Surgical disparities are preventable differences in access to surgery and its quality, which give different groups different outcomes.'),
BI('ในสหรัฐฯ postoperative mortality ของผู้ป่วย Black สูงกว่า 42% และ Hispanic สูงกว่า 21% ผู้เขียนมองว่า race เป็นสิ่งที่สังคมสร้าง ไม่ใช่ความต่างทางชีววิทยา','In the United States, postoperative mortality is 42% higher in Black patients and 21% higher in Hispanic patients. The authors treat race as a social construct, not a biological difference.'),
BI('กลุ่มที่ได้รับผลกระทบยังมีผู้หญิง, LGBTQ+, คนชนบท, ผู้มีรายได้น้อย, ผู้อพยพ และผู้ต้องขัง โดยคนกว่า 30 ล้านคนเข้าถึง trauma care ไม่ได้ภายใน 1 ชั่วโมง','Other affected groups are women, LGBTQ+ people, rural and low-income patients, immigrants, and people in prison. More than 30 million Americans cannot reach trauma care within an hour.'),
BI('สาเหตุมี 3 ระดับ: ผู้ป่วยกับผู้ให้การรักษา, โรงพยาบาล และระบบ','Causes sit at three levels: patients and providers, institutions, and the system.'),
BI('กรอบแก้ไขของผู้เขียนมี 4 ขั้น: identify, reduce, eliminate และ heal','The authors’ framework has four parts: identify, reduce, eliminate, and heal.')),

glob:T(
BI('Global surgery มุ่งให้ทุกคนเข้าถึงการผ่าตัดที่ทันเวลา ปลอดภัย และจ่ายไหว โรคทางศัลยกรรมคิดเป็นราว 28% ของ global burden of disease','Global surgery aims for timely, safe, and affordable surgery for everyone. Surgical conditions make up about 28% of the global burden of disease.'),
BI('ความเหลื่อมล้ำ: ประเทศยากจนที่สุดมีประชากรหนึ่งในสามของโลก แต่ได้ผ่าตัดแค่ 6% ของ 313 ล้านครั้งต่อปี','The gap: the poorest countries hold one-third of the world’s people but receive only 6% of the 313 million operations each year.'),
BI('เป้าของ Lancet Commission คือ 5000 ครั้งต่อประชากร 100,000 คน แต่ LMIC ทำได้เฉลี่ยราว 877 และถ้าแพทย์ผ่าตัด ดมยา และสูติรวมกันน้อยกว่า 20 ต่อ 100,000 maternal survival จะต่ำ','The Lancet Commission target is 5000 operations per 100,000 people. LMICs average about 877. Fewer than 20 surgeons, anesthesiologists, and obstetricians per 100,000 goes with lower maternal survival.'),
BI('ปี 2015 เป็นจุดเปลี่ยน จาก Lancet Commission, WHA Resolution 68.15 และ DCP3','2015 was the turning point, with the Lancet Commission, WHA Resolution 68.15, and DCP3.'),
BI('แผนระดับชาติ คือ NSOAP มี 5 ด้าน: service delivery, infrastructure, workforce, information management และ financing','A national plan, or NSOAP, covers five areas: service delivery, infrastructure, workforce, information management, and financing.'),
BI('ความร่วมมือที่ยั่งยืนต้องมีข้อตกลงชัด เข้าใจวัฒนธรรมท้องถิ่น ได้ประโยชน์ทั้งสองฝ่าย และรักษามาตรฐานการผ่าตัด','A lasting partnership needs a formal agreement, respect for local culture, benefit to both sides, and unchanged surgical standards.')),

eth:T(
BI('จริยธรรมมี 4 หลัก: autonomy, beneficence, nonmaleficence และ justice ไม่มีข้อไหนใหญ่กว่าเสมอ ต้องชั่งตามเคส','Medical ethics has four principles: autonomy, beneficence, nonmaleficence, and justice. None always outranks the others. Weigh them in each case.'),
BI('Informed consent ผู้ป่วยต้องมี capacity และรู้ risks, benefits กับ alternatives ถ้าฉุกเฉินและไม่มีเวลาหาผู้แทน ให้ใช้ presumed consent','For informed consent, the patient needs capacity and must hear the risks, benefits, and alternatives. In an emergency with no time to find a surrogate, act on presumed consent.'),
BI('ถ้าเป็นหัตถการใหม่ หรือตัวศัลยแพทย์ยังมีประสบการณ์น้อย ต้องบอกผู้ป่วยตามจริง','If the operation is new, or the surgeon has little experience with it, tell the patient so.'),
BI('เด็กที่ยังเซ็นเองไม่ได้แต่เข้าใจแล้ว ควรได้ให้ assent ส่วนผู้ป่วยที่ตัดสินใจเองไม่ได้ ให้ surrogate ตัดสินตามสิ่งที่ผู้ป่วยน่าจะเลือก หรือตาม best interests ถ้าไม่เคยรู้ความต้องการของเขา','A child who understands but cannot sign should give assent. For a patient who cannot decide, a surrogate decides as the patient would have, or by best interests if those wishes were never known.'),
BI('อย่าใช้คำว่า futile ลอย ๆ ให้บอกว่าการรักษานี้ไม่น่าทำให้ถึงเป้าหมายที่ต้องการ จึงไม่แนะนำ','Avoid simply calling treatment futile. Say that it is unlikely to reach the goal, and so is not recommended.'),
BI('Professionalism ไม่ใช่แค่รายการพฤติกรรม แต่คือการหล่อหลอมตัวตน ผ่าน role model, ความตั้งใจ และการฝึกจนเป็นนิสัย','Professionalism is more than a list of behaviors. It is an identity formed through role models, commitment, and habit.')),

ergo:T(
BI('ศัลยแพทย์ 68% ปวดจากการผ่าตัด ที่พบบ่อยคือหลัง คอ และไหล่ ป้องกันได้ด้วยท่าที่เป็นกลางและจัดห้องให้ถูก','Pain from operating affects 68% of surgeons, mostly in the back, neck, and shoulders. Neutral posture and a good setup help to prevent it.'),
BI('Open: คอก้ม <30° และหมุน <15°, กางไหล่ <30°, ศอกงอ 90–120° และให้โต๊ะสูง 70–80% ของระดับศอก','Open surgery: neck flexion <30° and twisting <15°, shoulder abduction <30°, elbows at 90–120°, and the table at 70% to 80% of elbow height.'),
BI('Laparoscopy: ขอบบนจออยู่ระดับสายตา ห่างราวหนึ่งช่วงแขน และเครื่องมือทำมุมกัน 60°','Laparoscopy: the top of the screen at eye level, about an arm’s length away, with 60° between the instruments.'),
BI('Robot: นั่งให้ต้นขาขนานพื้น เข่างอราว 90° แต่คอยังล้าได้เพราะ console อยู่กับที่','Robotics: sit with the thighs parallel to the floor and the knees at about 90°. The neck can still tire because the console is fixed.'),
BI('วางแป้นเหยียบไว้หน้าเท้า, ใช้ antifatigue mat, พักสั้น ๆ ยืดเหยียดระหว่างผ่า และรายงานเมื่อบาดเจ็บ','Put the pedal in front of the foot, use an antifatigue mat, take short stretch breaks, and report injuries.')),

well:T(
BI('สุขภาพของศัลยแพทย์เป็นความรับผิดชอบร่วมกันของตัวเองและองค์กร มี 3 ส่วน: personal resilience, culture of wellness และ efficiency of practice','A surgeon’s health is shared work between the person and the organization. It has three parts: personal resilience, a culture of wellness, and efficiency of practice.'),
BI('Burnout มี 3 ด้าน: emotional exhaustion, depersonalization และรู้สึกว่าตัวเองทำงานไม่ได้ผล พบราว 40% ของศัลยแพทย์สหรัฐฯ และสัมพันธ์กับ medical error','Burnout has three dimensions: emotional exhaustion, depersonalization, and a low sense of accomplishment. It affects about 40% of US surgeons and is linked to medical error.'),
BI('Burnout ไม่ใช่ depression แต่เพิ่มความเสี่ยง ถ้ามีอาการทางจิตใจต้องได้รับการวินิจฉัยและรักษา ไม่ใช่แค่กิจกรรม wellness','Burnout is not depression, but it raises the risk. A mental health disorder needs diagnosis and treatment, not only wellness activities.'),
BI('ศัลยแพทย์มีอัตราการฆ่าตัวตายสูงกว่าแพทย์สาขาอื่น ต้องลด stigma และให้เข้าถึงความช่วยเหลือแบบเป็นความลับได้ง่าย','Surgeons have a higher suicide rate than other physicians. Stigma has to fall, and confidential help has to be easy to reach.'),
BI('สิ่งที่องค์กรทำได้: ลาแบบ opt-out, ดูแล second victim หลังเกิด adverse event, ทำงานเป็นทีม และใช้ scribe กับ EMR ที่ดีลดงานเอกสาร','Organizations can offer opt-out leave, support second victims after adverse events, build team-based care, and cut paperwork with scribes and a better EMR.'))
};
Book.add("ch1",{topics,views:{},labels:{},names:{},titles:{},new2:new Set()});
}
