# สถานะการตรวจ Pocket Sabiston

จุดย้อนกลับก่อนเริ่มตรวจ: commit `1e525cd` (ตั้งใจใช้ tag `before-audit` แต่ระบบ git ของแชทนี้ push ได้เฉพาะ branch ถ้าอยากมี tag ให้รันในเครื่องตัวเอง `git tag before-audit 1e525cd && git push origin before-audit`)

## รอบที่ 1: ตัวเว็บ

ทดสอบด้วย `tools/site_test.py` บน Chrome และ WebKit (WebKitGTK ตัวเดียวกับเครื่องยนต์ของ Safari) ที่ 390 และ 1280 px ทั้ง EN และไทย เสียงใช้ตัวจำลองใน `tools/serve.py` จึงยังไม่ได้ฟังเสียงไทยจากเครื่องจริง

จุดที่เจอและแก้:

1. ข้อความบอกว่าเสียงใช้ไม่ได้ไม่เคยขึ้น ปุ่มเล่นเงียบไปเฉย ๆ
2. Android: กดหยุดแล้วเสียงอ่านประโยคถัดไปต่อ
3. หยุดแล้วกดถัดไปหรือลากแถบ เสียงเงียบค้างใน browser ที่ทำตามมาตรฐาน
4. เสียงของเครื่องที่โหลดมาช้ากว่า 2 วินาทีไม่ถูกใช้เลย
5. โหลดบทไม่สำเร็จแล้วไม่มีปุ่มลองใหม่ และเปลี่ยนภาษาตอนเน็ตหลุดทำให้เนื้อหาบทหายจากหน่วยความจำ
6. เข้าเว็บจากลิงก์สั้นอย่าง `#ch94` แล้วปุ่ม back ติดอยู่ในเว็บ
7. สารบัญสร้างครบ 10,372 หัวข้อทุกครั้งที่เปลี่ยนหน้า (หน้าแรกมี 142,000 element เปลี่ยนหัวข้อบนมือถือช้าใช้ราว 0.8 วินาที) ตอนนี้เขียนเฉพาะบทที่กางอยู่
8. ค้นหาไม่เจอถ้าสลับลำดับคำ เช่น hernia inguinal และลิงก์ `#ch2` ถึง `#ch18` ไปหน้าแรก ไม่ไปหัวข้อในบทรวม
9. คีย์บอร์ด: เปิดสารบัญแล้ว focus ไม่เข้าไปข้างใน และจอกว้างต้องกด Tab ผ่าน 104 บทก่อนถึงเนื้อหา จึงเพิ่มปุ่มข้ามสารบัญ
10. บท 29 หัวข้อ degl ฉบับไทย: ลูกศร exp:crp อยู่ท้ายประโยคโดยไม่มีคำ

## รอบที่ 2: ทีละบท (ตรวจเสร็จ 19 จาก 104 ไฟล์บท)

เลขหน้าคือหน้าในเล่ม "ยังไม่ตรวจ" แปลว่ายังไม่ได้เทียบเนื้อหากับเล่ม

| บท | สถานะ | หัวข้อที่ตรวจ/ทั้งหมด | ภาพที่เปิดดู/ทั้งหมด | จุดที่เจอ | จุดที่แก้ (หน้าในเล่ม) | ผลตรวจซ้ำ | commit | เรื่องค้าง |
|---|---|---|---|---|---|---|---|---|
| 1-18 Surgical Training and Quality Control in Brief | ยังไม่ตรวจ | 0/18 | 0 |  |  |  |  |  |
| 19 Principles of Preoperative and Operative Surgery | เสร็จ | 90/90 | 200/200 | จุดผิดจริง 27 จุด (รอบแรก 27, รอบสอง 0) และถ้อยคำราว 90 จุด; PDF เลขหน้าใต้ภาพผิด 18 จุด | ผัง ACC/AHA ขั้น 6 เพิ่มทางไม่ (10); แพ้ β-lactam ผ่าตัดไส้ติ่งหรือ colon ใช้ clindamycin หรือ metronidazole คู่ยาคลุม gram-negative ไม่ใช่ vancomycin (25); fluconazole เฉพาะ pancreas transplant (26); alpha และ beta blockade เฉพาะเนื้องอกที่สร้าง catecholamine (21); hydrocortisone ผ่าตัดใหญ่ 25 แล้ว 15 mg ทุก 6 ชม. จนคงที่และกินได้ (21); ผล BRIDGE ในภาพ (18); ผู้ที่เริ่ม beta blocker ได้ (11); desmopressin ระวังน้ำคั่ง (17); ภาพซึมเศร้า, ตำแหน่งอวัยวะในภาพผ่าตัดเสี่ยงสูง, กะบังลม, stapler, supraceliac aorta วาดใหม่; PDF จัดหน้าใหม่ 59 หน้า | ผู้ตรวจอิสระอ่านทั้งบทซ้ำ 1 รอบ: 90 หัวข้อ 817 ประโยค 200 ภาพ ไม่พบจุดผิดจริง; เปิดดู PDF ครบ 59 หน้า | 383491f | ไม่มี (ข้อสังเกตเรื่องเล่ม 17 ข้ออยู่ใน Source notes) |
| 20 Anesthesiology Principles, Pain Management, and Sedation | เสร็จ | 83/83 | 205/205 | จุดผิดจริง 45 จุด (รอบแรก 41, รอบสอง 4, รอบสาม 0) และถ้อยคำราว 95 จุด; PDF เลขหน้าใต้ภาพผิด 13 จุด | ECG ไม่ต้องทำก่อนผ่าตัดเสี่ยงต่ำ (49); ข้อบ่งชี้ beta blocker ใหม่ (51); IE prophylaxis ครบทั้งฟัน ทางเดินหายใจ ผิวหนัง และ CHD สามแบบ (51-52); ยาเมื่อแพ้ penicillin และกินไม่ได้ (52); balloon angioplasty รอ 14 วัน (51); anticoagulant ขนาดรักษาเป็นข้อห้าม (58); caption capnography ที่บอกกลับกัน (45); Mallampati IV, ผังใส่ท่อไม่สำเร็จ, epidural hematoma, rectus sheath, หลอดเลือดสมอง, pulmonary artery catheter, จุดวัดอุณหภูมิและ arterial line วาดใหม่; PDF จัดหน้าใหม่ 64 หน้า | ผู้ตรวจอิสระอ่านทั้งบทซ้ำ 2 รอบ: รอบสองพบ 4 จุด (ภาพ 3, caption 1) แก้แล้ว รอบสาม 83 หัวข้อ 205 ภาพ ไม่พบจุดผิดจริง; เปิดดู PDF ครบ 64 หน้า | d323e5d | ไม่มี (ข้อสังเกตเรื่องเล่ม 20 ข้ออยู่ใน Source notes) |
| 21 Optimizing Surgical Outcomes: Prehabilitation and Rehabilitation | เสร็จ | 40/40 | 82/82 | ผิดจริง 11 จุด (รอบแรก 10, รอบสอง 1) และถ้อยคำหรือภาพอีกราว 60 จุด | ผลของการช่วยเหลือก่อนผ่าตัดใช้กับ alcohol และสารอื่น ไม่ใช่บุหรี่ (72); ทางออกของยา: aspirin, ACE inhibitor, ARB แยกจากยาความดันตัวอื่น และ beta blocker สำหรับ noncardiac surgery (70); HIIT กับ MICT (71); iron ทางหลอดเลือดดำ (71); การเลื่อนผ่าตัดในคนไข้มะเร็ง (72); ความดัน 180/110 เป็นเรื่องที่สมเหตุสมผลจะเลื่อน (70); ภาพ logroll ย้ายแผลไปหน้าท้อง | อ่านใหม่ทั้งบทโดย agent แยก 2 รอบ: รอบแรกเจอ 1 รอบสุดท้าย 0 | fba52b4 | ไม่มี |
| 22 Enhanced Recovery After Surgery (ERAS) | เสร็จ | 58/58 | 94/94 | ผิดจริง 12 จุด (รอบแรก 9, รอบสอง 3, รอบสาม 0) และถ้อยคำอีกราว 45 จุด | ความดันต่ำให้ใช้ยากระตุ้นหลอดเลือดแทนน้ำ (80); NG tube ในผ่าตัดกระเพาะเป็นเรื่องไม่ใส่ประจำ (82); sugammadex กับอาการปวดและ morbidity (81); เริ่มอาหารและลุกตั้งแต่วันผ่าตัด (83-84); cefazolin กับ metronidazole ระบุ IV (79); ผลของการไม่ใส่ NG: วันนอนสั้นลง ส่วนแผลติดเชื้อและไส้เลื่อนเป็นแนวโน้ม (82); ดื้อ insulin คือรับน้ำตาลได้น้อยลง (78); การ์ดยาเป็นหลายกลไก ไม่ใช่ขนาดน้อยหลายตัว (81) | ผู้ตรวจแยกอ่านทั้งบทสองรอบ: 3 แล้ว 0 จุดผิด | afa4844 | - |
| 23 Wound Healing | เสร็จ | 77/77 | 115/115 | ผิดจริงราว 24 จุด (รอบแรก 18, รอบสอง 3, รอบสาม 1, รอบสี่ 2, รอบห้า 0) และถ้อยคำกับภาพอีกราว 160 จุด | keloid: triamcinolone และตาราง 23.1 ครบทุกแถวพร้อมคำอธิบายสี (100-101); hemostasis และ integrin αIIbβ3 (88-89); ลำดับเซลล์ lymphocyte (89, 93); VEGF กับ HIF-1 (92-93); propeptide ถูกตัดนอกเซลล์ (96); vitamin K กับ factor VII, IX, X (105); HBO: tcpO₂ 35 และ 200 mm Hg ข้อห้ามสามข้อ (109); NPWT เครื่องพกพากับแบบใช้ครั้งเดียว และผล 40 คนเทียบสองกลุ่ม (110); dressing ตาราง 23.3 (107-108); การสลับ M1/M2 ในเบาหวาน (106) | ผู้ตรวจแยกอ่านทั้งบทสี่รอบ: 3, 1, 2 แล้ว 0 จุดผิด | eca7dbd | - |
| 24 The Evolving Role of the Microbiome in Surgical Practice | เสร็จ | 53/53 | 72/72 | ผิดจริง 14 จุด (รอบแรก 11, รอบสอง 2, รอบสาม 1 จุดในภาพ, รอบสี่ 0) และถ้อยคำกับภาพอีกราว 60 จุด | อุจจาระคนใส่ในหนูปลอดเชื้อ (117.e4); macrophage ค้างที่ M1 เมื่อไม่มี indole กำกับว่าเพิ่มเอง (e5); มาตรการเพิ่มไม่ได้ลดอัตราติดเชื้อ (e5-e6); antibiotic อาจทำให้จุลชีพที่ดีหายไปด้วย (e6); superficial SSI วินิจฉัยด้วยตาได้ตามเกณฑ์ CDC และภาพ culture (e7); contamination ระหว่างผ่าตัดไม่ใช่คำอธิบายทั้งหมด (e7); ยกเว้นมะเร็งที่ถ่ายทอดทางพันธุกรรมชัดเจน (e8); จำนวนจุลชีพในภาพตรงกับกราฟ | ผ่าน: agent แยกอ่านทั้งบทรอบที่ 4 ผิดจริง 0 | 29f3dfc | ไม่มี |
| 25 Surgical Site Infections | เสร็จ | 60/60 | 80/80 | ผิดจริง 14 จุด (รอบแรก 12, รอบสอง 1, รอบสาม 1, รอบสี่ 0) และถ้อยคำกับภาพอีกราว 75 จุด | คำถามทบทวนเรื่อง mechanical bowel prep ภาษาไทยอ่านกลับความหมายได้ (122); ตรวจทั้งขาไม่ใช่แค่ขาส่วนล่าง พร้อมวาดขาใหม่ (124); เกณฑ์ deep และ organ/space ครบหลักฐานอื่นและการตรวจดูโดยตรง (119-120); ข้อเปิดแผลของ deep ต้องพบเชื้อ (119); clean wound ครบสี่ข้อ (121); ล้างแผลเป็น standard of care (122); ภาพแผล contaminated ไม่มีรูทะลุลำไส้ (121); hyperoxia และเชื้อจากเหงือกเป็นเรื่องที่ยังไม่ยืนยัน (122, 124) | ผู้ตรวจแยกอ่านทั้งบทสามรอบ: 1, 1 แล้ว 0 จุดผิด | 3ae8982 | - |
| 26 Surgical Complications: Overview and Grading | ยังไม่ตรวจ | 0/101 | 0 |  |  |  |  |  |
| 27 Surgery in the Geriatric Patient | เสร็จ | 70/70 | 121/121 | ผิดจริง 17 จุด (รอบแรก 13, รอบสอง 4, รอบสาม 0) และถ้อยคำกับภาพอีกราว 70 จุด | ให้อาหารเสริมก่อนผ่าตัด may be reasonable (153); drug phase I/II และ warfarin อาจเปลี่ยน ไม่ใช่เปลี่ยนแน่ (148); delirium แบบซึมอาจถูกมองข้าม (153); วงจร frailty และ 5 ข้อของ Fried (146-147); ความสามารถ 4 ข้อของการให้ consent ในฉบับไทย (151); silent ischemia ในฉบับไทย (147); การเสียความเป็นอิสระในฉบับไทย (148); ปวดที่รักษาไม่พอ (154); 3-ounce test (154); เพิ่ม deconditioning (154); อัตราตายผู้ป่วยบ้านพักคนชราในรายการอ้างอิง (155); เป้า glucose ยังถกเถียงกัน (148); ความสัมพันธ์ของ DNR (149) | ตรวจซ้ำทั้งบท 3 รอบโดย agent แยก รอบสุดท้าย 0 จุด | d02e828 | - |
| 28 Surgery in the Pregnant Patient | ยังไม่ตรวจ | 0/82 | 0 |  |  |  |  |  |
| 29 Surgical Considerations in the Transgender Patient | เสร็จ | 67/67 | 98/98 | จุดผิดจริง 5 จุดจากผู้ตรวจอิสระ นอกเหนือจากที่ผมเจอเองตอนอ่านรอบแรก | ลูกศร exp:crp ฉบับไทย; ลำดับ degloving: เลาะ urethra กับ spongiosum ก่อนตัด corpora (186); SOC 7 (177); รูป zygoma, nasolabial angle, ซี่โครง และชั้นใต้เต้านม; เหตุผลของ urethrogram (185); หมายเหตุใหม่กว่าเล่ม 2 ข้อ (USPSTF 2024, FDA 2020) | อ่านทั้งบท 3 รอบโดยผู้ตรวจอิสระ: 4 → 1 → 0 | 10203df | ไม่มี |
| 30 Surgical Palliative Care | ยังไม่ตรวจ | 0/49 | 0 |  |  |  |  |  |
| 31 Advanced Analytics and Artificial Intelligence Applications in Surgery | ยังไม่ตรวจ | 0/75 | 0 |  |  |  |  |  |
| 32 The Inflammatory Response | ยังไม่ตรวจ | 0/62 | 0 |  |  |  |  |  |
| 33 Shock, Electrolytes, and Fluid | เสร็จ | 116/116 | 155/155 | 123 บรรทัดที่ต้องแก้ในบทเรียนและคำในภาพ (ผิดจริงที่มีผลต่อการรักษา 13 จุดจากผู้อ่านซ้ำ ที่เหลือเป็นประโยคเกินหรือขาดจากเล่ม คำในภาพ และไทยแปลแข็ง) | calcium infusion 0.5–1.5 mg/kg/h คิดเป็นเนื้อ calcium ไม่ใช่ gluconate (263); ROC trial ตายมากขึ้นเฉพาะกลุ่มที่ไม่ได้ red cell ใน 24 ชม. (249); balanced fluid ลด composite ไม่ใช่ลดการตายอย่างเดียว (249); hypercalcemia มีอาการตามระยะเวลา (263–264); hypernatremia ไม่เกิน 8 mEq/วันทุกราย (260); HTS, albumin 5% กับ 25%, dried plasma (249–254); ข้อบ่งชี้ THAM (232); permissive hypotension และ ATLS (240–241); เพิ่มที่ขาด: NEWS/MEWS, acetazolamide กับ phosphate binder (267), phosphate แบบกิน (267), magnesium ใน preeclampsia (265–266), Plasma-Lyte เป็นน้ำประจำวัน (257); หมายเหตุท้ายบทเพิ่ม 3 ข้อ; PDF ใหม่ 53 หน้าจากภาพชุดเดียวกับเว็บ | ผู้อ่านแยกอ่านทั้งบท 3 รอบ: รอบ 1 เจอผิด 9, รอบ 2 เจอผิด 4, รอบ 3 (116 หัวข้อ 883 ประโยค) ไม่เจอผิด | a9893ee | ไม่มี |
| 34 Metabolism and Nutrition in Surgical Patients | ยังไม่ตรวจ | 0/98 | 0 |  |  |  |  |  |
| 35 Primary Soft Tissue Infections | ยังไม่ตรวจ | 0/92 | 0 |  |  |  |  |  |
| 36 Management of Acute Trauma | เสร็จ | 95/95 | 173/173 | 147 บรรทัดในบทเรียนและคำในภาพ (ผิดจริง 9 จุดจากผู้อ่านซ้ำ ที่เหลือเป็นเงื่อนไขที่หายไป คำในภาพ และไทยแปลแข็ง) | open pneumothorax ใส่ chest tube ก่อนปิดแผล (321); subxiphoid window เฉพาะเมื่อ ultrasound ไม่ชัดและไปทำ CT ไม่ได้ (338); ข้อบ่งชี้ thoracotomy ต้องยังต้องให้เลือดอยู่ (335); binder ทั้ง open-book และ displaced (322); rectal injury นึกถึงเมื่อแนวกระสุนผ่าน pelvis ด้วย (352); zone 3 retroperitoneum ยกเว้นเมื่อกำลังเสียเลือดจนตาย (352); BCVI ให้ aspirin 81 mg ตลอดชีวิตตั้งแต่ grade IIb ตาม protocol (333); PTX ไม่เกิน 35 mm เฝ้าดูได้เมื่อหายใจสบาย (335); laparoscopy เมื่อไม่มี peritonitis (340); resect colon แล้วต่อทันทีหรือทำ diversion ดูทั้งเลือดเกิน 6 units และโรคเดิม (352); เอาภาพเลียนแบบ ultrasound M-mode ออก (320) | ผู้อ่านอิสระ 5 รอบ อ่านทั้งบททุกรอบ รอบที่ 5 ไม่พบจุดผิดจริง; PDF 72 หน้าเปิดดูครบ | d622ce3 | ไม่มี |
| 37 The Difficult Abdominal Wall | ยังไม่ตรวจ | 0/74 | 0 |  |  |  |  |  |
| 38 Management of Vascular Trauma | ยังไม่ตรวจ | 0/69 | 0 |  |  |  |  |  |
| 39 Management of Urologic Trauma | ยังไม่ตรวจ | 0/56 | 0 |  |  |  |  |  |
| 40 Emergency Care of Musculoskeletal Injuries | ยังไม่ตรวจ | 0/100 | 0 |  |  |  |  |  |
| 41 Emergency Care of Neurologic Injuries | เสร็จ | 113/113 | 148/148 | 84 บรรทัดในบทเรียนและคำในภาพ (ผิดจริง 20 จุดจากผู้อ่านซ้ำ ส่วนใหญ่เป็นเงื่อนไขที่หายไป ที่เหลือเป็นคำในภาพและไทยแปลแข็ง) | tracheostomy ใน 5–7 วันถ้ายังใช้เครื่องช่วยหายใจ (442); propofol/fentanyl เฉพาะผู้ที่ใส่ท่อ (441); MAP +10 เฉพาะผู้ที่มีความดันสูงเดิมที่คุมไม่ได้ (451); ETCO2 30–35 เฉพาะก่อนถึง ICU (439); radial nerve ฟื้นเอง 60–92% (446); ASIA A ดีขึ้นถึง 20% หลังผ่าตัด (453); fasciotomy เมื่อกังวล compartment syndrome ด้วย (447); digital nerve 95% มาจากงานที่รวมทุกแบบ (448); Chance และ burst fracture ข้อบ่งชี้ผ่า (457); cauda equina นับเวลาจากอาการแรก (458); Monro-Kellie สมองกับ CSF ถูกเบียด (438); หมายเหตุ RESCUEicp (N Engl J Med 2016) | ผู้อ่านอิสระ 3 รอบ อ่านทั้งบททุกรอบ รอบที่ 3 ไม่พบจุดผิดจริง; PDF 52 หน้าเปิดดูครบ | 21bbe56 | ไม่มี |
| 42 Management of Pediatric Trauma | เสร็จ | 90/90 | 115/115 | 13 จุดผิดจริงจากผู้อ่านอิสระ + จุดที่เจอเองระหว่างเทียบเล่ม (ข้อบ่งชี้กว้าง/แคบกว่าเล่ม, เนื้อหาที่ขาด, ไทยไม่ตรง EN) + ถ้อยคำ | head CT และ ICP monitor ตามเกณฑ์ในเล่ม (467), 3% saline เพื่อลด ICP (465) พร้อมเพดาน 500 mL, MRI ในเด็กที่ตรวจไม่ได้ (469), needle insufflation อายุต่ำกว่า 12 ปี (464), ใส่ท่อในห้องผ่าตัดเมื่อ compensated shock (463), head CT อายุต่ำกว่า 6 เดือนเมื่อสงสัย abuse (474), ตัวพยากรณ์ผลไม่ดีอายุต่ำกว่า 4 ปี (466); เพิ่ม carotid CTA, concussion, splenorrhaphy, urethrogram, hand injury (466-476) | ผู้อ่านอิสระอ่านทั้งบท 3 รอบ: 11 → 2 → 0 จุดผิดจริง; PDF 46 หน้าเปิดดูครบ | e815f94 | ไม่มี |
| 43 Burns | เสร็จ | 81/81 | 122/122 | 7 จุดผิดจริงจากผู้อ่านอิสระ + จุดที่เจอเอง (ภาพ glycocalyx, บันไดภาพใน PDF, ข้อที่ขาด) + ถ้อยคำ | แผลไฟฟ้าแรงสูง (500), ให้ตาม attending เมื่อ resuscitation ล้มเหลว (488), calcium gluconate ให้ได้ทั้งเข้าผิวหนังและทาง artery (502), finger escharotomy ฉบับไทย (490), fluid น้อยกว่า insensible loss เฉพาะเมื่อน้ำเกิน (498), ผลทดลอง cell spray เทียบกับ graft อย่างเดียว (496), ยา anabolic (499); หมายเหตุใหม่กว่าเล่ม 3 ข้อ (ABA 2024, ABA 2022, FDA 2026) | ผู้อ่านอิสระอ่านทั้งบท 4 รอบ: 4 → 1 → 2 → 0 จุดผิดจริง; PDF 45 หน้าเปิดดูครบ | 92e8f15 | ไม่มี |
| 44 The Outdoors: Venomous Bites and Stings and Environmental Exposure | ยังไม่ตรวจ | 0/99 | 0 |  |  |  |  |  |
| 45 Management of Chronic Wounds | ยังไม่ตรวจ | 0/86 | 0 |  |  |  |  |  |
| 46 Surgical Critical Care | เสร็จ | 100/100 | 136/136 | 6 จุดผิดจริงจากผู้อ่านอิสระ + จุดที่เจอเอง (กลไก acetaminophen, HFNC, ข้อควรระวังที่ขาด) + ถ้อยคำ | หมายเหตุ oxygen delivery ที่กล่าวหาเล่มผิด แก้แล้ว (531), ผล HFNC ย้ายมาใต้กลุ่ม high flow (537), peak pressure สูงต้องตัด tension pneumothorax ก่อนเสมอ (538), CRRT แต่ละเครื่องใช้แรงไม่เหมือนกัน (545), เก็บ central line ที่ติดเชื้อได้เมื่อเป็นสายระยะยาวหรือ access จำกัดมาก (548), restraint (530), norepinephrine ใน neurogenic shock ฉบับไทย (534); เพิ่ม terlipressin 14 วัน, vasopressin ขนาดสูง, APRV, C. difficile; หมายเหตุใหม่กว่าเล่ม 3 ข้อ (SSC 2026, ATS 2024, SCCM/ASHP 2024) | ผู้อ่านอิสระอ่านทั้งบท 3 รอบ: 5 → 2 → 0 จุดผิดจริง; PDF 47 หน้าเปิดดูครบ | 097b926 | ไม่มี |
| 47 Moving Operating Room Procedures to the Intensive Care Unit | ยังไม่ตรวจ | 0/61 | 0 |  |  |  |  |  |
| 48 The Surgeon’s Role in Disaster Management | ยังไม่ตรวจ | 0/70 | 0 |  |  |  |  |  |
| 49 Transplantation Immunobiology and Immunosuppression | ยังไม่ตรวจ | 0/108 | 0 |  |  |  |  |  |
| 50 Regenerative Medicine and Its Applications to Surgery | ยังไม่ตรวจ | 0/64 | 0 |  |  |  |  |  |
| 51 Transplant Patients Undergoing Nontransplant Procedures and Portal Hypertension | ยังไม่ตรวจ | 0/72 | 0 |  |  |  |  |  |
| 52 Kidney Transplantation | ยังไม่ตรวจ | 0/93 | 0 |  |  |  |  |  |
| 53 Liver Transplantation | ยังไม่ตรวจ | 0/96 | 0 |  |  |  |  |  |
| 54 Pancreas Transplantation | ยังไม่ตรวจ | 0/92 | 0 |  |  |  |  |  |
| 55 Islet Transplantation | ยังไม่ตรวจ | 0/55 | 0 |  |  |  |  |  |
| 56 Small Bowel Transplantation | ยังไม่ตรวจ | 0/72 | 0 |  |  |  |  |  |
| 57 Heart Transplantation | ยังไม่ตรวจ | 0/102 | 0 |  |  |  |  |  |
| 58 Lung Transplantation | ยังไม่ตรวจ | 0/90 | 0 |  |  |  |  |  |
| 59 Soft Tissue Transplantation | ยังไม่ตรวจ | 0/92 | 0 |  |  |  |  |  |
| 60 Tumor Biology and Tumor Markers | ยังไม่ตรวจ | 0/132 | 0 |  |  |  |  |  |
| 61 Tumor Immunology and Immunotherapy | ยังไม่ตรวจ | 0/108 | 0 |  |  |  |  |  |
| 62 Surgical Considerations in Cancer Patients | ยังไม่ตรวจ | 0/53 | 0 |  |  |  |  |  |
| 63 Melanoma and Cutaneous Malignancies | ยังไม่ตรวจ | 0/118 | 0 |  |  |  |  |  |
| 64 Sarcomas of the Soft Tissues, Retroperitoneum, and Bone | ยังไม่ตรวจ | 0/123 | 0 |  |  |  |  |  |
| 65 Gastrointestinal Stromal Tumors | ยังไม่ตรวจ | 0/78 | 0 |  |  |  |  |  |
| 66 Benign Diseases of Head and Neck | ยังไม่ตรวจ | 0/79 | 0 |  |  |  |  |  |
| 67 Head and Neck Cancer | ยังไม่ตรวจ | 0/109 | 0 |  |  |  |  |  |
| 68 Diseases of the Breast | ยังไม่ตรวจ | 0/139 | 0 |  |  |  |  |  |
| 69 Plastic Surgical Considerations in Cancer Surgery | ยังไม่ตรวจ | 0/119 | 0 |  |  |  |  |  |
| 70 Peritoneal Malignancy and HIPEC | ยังไม่ตรวจ | 0/78 | 0 |  |  |  |  |  |
| 71 Surgeon’s Approach to Lymphadenopathy | ยังไม่ตรวจ | 0/100 | 0 |  |  |  |  |  |
| 72 The Spleen | ยังไม่ตรวจ | 0/97 | 0 |  |  |  |  |  |
| 73 The Thyroid | ยังไม่ตรวจ | 0/149 | 0 |  |  |  |  |  |
| 74 Parathyroid | ยังไม่ตรวจ | 0/121 | 0 |  |  |  |  |  |
| 75 The Adrenal Glands | ยังไม่ตรวจ | 0/108 | 0 |  |  |  |  |  |
| 76 Pancreatic Neuroendocrine Tumors | ยังไม่ตรวจ | 0/132 | 0 |  |  |  |  |  |
| 77 Neuroendocrine Neoplasms (Carcinoid Tumors) | ยังไม่ตรวจ | 0/71 | 0 |  |  |  |  |  |
| 78 The Multiple Endocrine Neoplasia Syndromes | ยังไม่ตรวจ | 0/93 | 0 |  |  |  |  |  |
| 79 Preoperative Management of the Hernia Patient | ยังไม่ตรวจ | 0/67 | 0 |  |  |  |  |  |
| 80 Ventral Hernias | ยังไม่ตรวจ | 0/115 | 0 |  |  |  |  |  |
| 81 Hernias of the Abdominal Wall: Atypical Locations | ยังไม่ตรวจ | 0/84 | 0 |  |  |  |  |  |
| 82 Inguinal Hernias | ยังไม่ตรวจ | 0/104 | 0 |  |  |  |  |  |
| 83 Benign Esophageal Disorders | ยังไม่ตรวจ | 0/103 | 0 |  |  |  |  |  |
| 84 Esophageal Cancer | ยังไม่ตรวจ | 0/100 | 0 |  |  |  |  |  |
| 85 The Acute Abdomen | เสร็จ | 95/95 | 137/137 | จุดผิดจริง 10 จุด (รอบแรก 9, รอบสอง 1) และถ้อยคำราว 45 จุด | acute pancreatitis ไม่ได้อยู่ใน Table 85.3 (1156–1157); ลำไส้ขาดเลือดสว่างน้อยลง ไม่ใช่ไม่สว่าง (1162); compartment syndrome คือ organ dysfunction (1163); contained perforation อยู่ที่ sigmoid (1164); ป้าย common iliac, สาเหตุ ischemia จาก vasopressor, transducer ที่ระดับ iliac crest; เอาภาพเลียน ultrasound และฟิล์มออก | อ่านทั้งบท 3 รอบโดยผู้ตรวจอิสระ: 9 → 1 → 0 | 20793be | ไม่มี |
| 86 Stomach | ยังไม่ตรวจ | 0/156 | 0 |  |  |  |  |  |
| 87 Gastric Cancer | ยังไม่ตรวจ | 0/101 | 0 |  |  |  |  |  |
| 88 Biliary System | ยังไม่ตรวจ | 0/137 | 0 |  |  |  |  |  |
| 89 The Liver | ยังไม่ตรวจ | 0/130 | 0 |  |  |  |  |  |
| 90 Secondary Tumors of the Liver | ยังไม่ตรวจ | 0/91 | 0 |  |  |  |  |  |
| 91 Small Intestine | ยังไม่ตรวจ | 0/160 | 0 |  |  |  |  |  |
| 92 Exocrine Pancreas | ยังไม่ตรวจ | 0/138 | 0 |  |  |  |  |  |
| 93 Pancreatic Cancer | ยังไม่ตรวจ | 0/89 | 0 |  |  |  |  |  |
| 94 The Appendix | เสร็จ | 103/103 | 148/148 | จุดผิดจริง 12 จุด (รอบแรก 11, รอบสอง 1) และถ้อยคำราว 50 จุด | เงื่อนไข colonoscopy+CT ตั้งแต่อายุ 40 ใช้เฉพาะหลัง complicated appendicitis (1421); ขนาด NET วาดผิดสเกล 2 เท่า (1427); obturator sign เป็นมุมมองจากด้านล่าง (1417); rhc เป็น interval หลังตัดไส้ติ่งแล้ว (1427); ตำแหน่งยืนและผลการผ่าทันทีฉบับไทย (1420, 1422); sensitivity ของ ultrasound ในคนท้อง (1422) | อ่านทั้งบท 3 รอบโดยผู้ตรวจอิสระ: 11 → 1 → 0 | 094e0c2 | ไม่มี |
| 95 Colon and Rectum | ยังไม่ตรวจ | 0/150 | 0 |  |  |  |  |  |
| 96 Cancers of the Colon, Rectum, and Anus | ยังไม่ตรวจ | 0/119 | 0 |  |  |  |  |  |
| 97 Benign Anorectal Disorders | ยังไม่ตรวจ | 0/126 | 0 |  |  |  |  |  |
| 98 Acute Gastrointestinal Hemorrhage | เสร็จ | 68/68 | 109/109 | จุดผิดจริง 13 จุด (รอบแรก 12, รอบสอง 1) และถ้อยคำราว 50 จุด | ผ่าตัดขั้นเดียวคือตัด colon แล้วต่อ ileum กับ rectum ทันที (1551); ยา PPI ทั้งสาม dose ให้ทาง IV (1547); ภาวะแทรกซ้อน 4.6% ของ embolization (1550); mortality 2–4% เป็นของผู้ป่วยทั้งหมด (1545); ใส่สายสวนใน 90 นาทีเมื่อ CT เป็นบวก (1550); 1:1:1 ใช้กับเลือดออกรุนแรงที่ยังไม่หยุด (1547); เส้นเลือดจากกระเพาะไปม้ามในภาพ distal splenorenal shunt | อ่านทั้งบท 3 รอบโดยผู้ตรวจอิสระ: 12 → 1 → 0 | 569dd47 | ไม่มี |
| 99 Morbid Obesity | ยังไม่ตรวจ | 0/121 | 0 |  |  |  |  |  |
| 100 Hemostasis and Thrombosis | เสร็จ | 122/122 | 144/144 | จุดผิดจริง 14 จุด (รอบแรก 8, รอบสอง 3, รอบสาม 3, รอบสี่ 0) และถ้อยคำราว 70 จุด | ลูกศร IXa ไป Xa ไป IIa ในภาพ old2 (1580–1582); protein C ตื่นใน early trauma (1584); TXA จับ plasminogen (1589); ห้ามใช้ fibrin sealant ในเลือดออกแรง เฉพาะตัวนี้ (1590); เส้น TEG ของ DIC stage 1 (1588); splanchnic vein ต้องไม่มี cirrhosis (1597); เพิ่ม Caprini 30 และ 60 วัน, heparin/LMWH, ตำแหน่งก้อนเลือดใน antithrombin deficiency (1593, 1599) | อ่านทั้งบท 4 รอบโดยผู้ตรวจอิสระ: 8 → 3 → 3 → 0 | 4663df6 | ไม่มี |
| 101 Contemporary Management of Carotid Disease | ยังไม่ตรวจ | 0/89 | 0 |  |  |  |  |  |
| 102 Aortic Disease | ยังไม่ตรวจ | 0/173 | 0 |  |  |  |  |  |
| 103 Peripheral Occlusive Disease | ยังไม่ตรวจ | 0/138 | 0 |  |  |  |  |  |
| 104 Extremity Amputations in the Modern Era | ยังไม่ตรวจ | 0/86 | 0 |  |  |  |  |  |
| 105 Peripheral Aneurysmal Disease | ยังไม่ตรวจ | 0/99 | 0 |  |  |  |  |  |
| 106 Visceral Ischemic Syndromes: Acute and Chronic Mesenteric Ischemia | ยังไม่ตรวจ | 0/97 | 0 |  |  |  |  |  |
| 107 Dialysis Access | ยังไม่ตรวจ | 0/80 | 0 |  |  |  |  |  |
| 108 Venous Disease | ยังไม่ตรวจ | 0/124 | 0 |  |  |  |  |  |
| 109 The Lymphatics | ยังไม่ตรวจ | 0/82 | 0 |  |  |  |  |  |
| 110 Lung, Chest Wall, Pleura, and Mediastinum | ยังไม่ตรวจ | 0/149 | 0 |  |  |  |  |  |
| 111 Acquired Heart Disease: Coronary Artery Disease | ยังไม่ตรวจ | 0/128 | 0 |  |  |  |  |  |
| 112 Acquired Heart Disease: Valvular | ยังไม่ตรวจ | 0/127 | 0 |  |  |  |  |  |
| 113 Congenital Heart Disease | ยังไม่ตรวจ | 0/141 | 0 |  |  |  |  |  |
| 114 Pulmonary Embolism: Acute and Chronic | ยังไม่ตรวจ | 0/132 | 0 |  |  |  |  |  |
| 115 Percutaneous Heart Procedures | ยังไม่ตรวจ | 0/89 | 0 |  |  |  |  |  |
| 116 Advances in Extracorporeal Membrane Oxygenation | ยังไม่ตรวจ | 0/127 | 0 |  |  |  |  |  |
| 117 Pediatric Surgery | ยังไม่ตรวจ | 0/137 | 0 |  |  |  |  |  |
| 118 Maternal-Fetal Surgery | ยังไม่ตรวจ | 0/95 | 0 |  |  |  |  |  |
| 119 Hand Surgery | ยังไม่ตรวจ | 0/211 | 0 |  |  |  |  |  |
| 120 Gynecologic Surgery | ยังไม่ตรวจ | 0/124 | 0 |  |  |  |  |  |
| 121 Urologic Surgery | ยังไม่ตรวจ | 0/137 | 0 |  |  |  |  |  |
