#!/usr/bin/env python3
"""audit/status.md is written from audit/status.json: python3 tools/status.py            writes the page again
python3 tools/status.py 33 topics=116/116 pics=155/155 found=.. fixed=".." recheck=".." commit=abc1234 left=".."   changes one row"""
import json, os, re, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); J = R + '/audit/status.json'
def chapters():
    s = open(R + '/chapters/list.js', encoding='utf8').read(); o = []
    for m in re.finditer(r'\{id:"(ch\d+)",no:("?[\d-]+"?),(.*?)title:"([^"]+)".*?\n', s):
        i = m.start(); e = s.find(']]', i) if ']]' in s[i:] else len(s)
        nx = s.find('\n {id:"', i + 5); blk = s[i:nx if nx > 0 else len(s)]; n = len(re.findall(r'\n\s+\["', blk)); o.append((m[2].strip('"'), m[4], n))
    return o
D = json.load(open(J, encoding='utf8')) if os.path.exists(J) else {'rows': {}, 'top': ''}
if len(sys.argv) > 2:
    r = D['rows'].setdefault(sys.argv[1], {})
    for a in sys.argv[2:]: k, v = a.split('=', 1); r[k] = v
    json.dump(D, open(J, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
C = chapters(); W = {c: json.load(open(f)) for c, f in ()}
done = [c for c, *_ in C if D['rows'].get(c, {}).get('state') == 'เสร็จ']
o = ['# สถานะการตรวจ Pocket Sabiston', '', D['top'].strip(), '', f'## รอบที่ 2: ทีละบท (ตรวจเสร็จ {len(done)} จาก {len(C)} ไฟล์บท)', '', 'เลขหน้าคือหน้าในเล่ม "ยังไม่ตรวจ" แปลว่ายังไม่ได้เทียบเนื้อหากับเล่ม', '',
     '| บท | สถานะ | หัวข้อที่ตรวจ/ทั้งหมด | ภาพที่เปิดดู/ทั้งหมด | จุดที่เจอ | จุดที่แก้ (หน้าในเล่ม) | ผลตรวจซ้ำ | commit | เรื่องค้าง |', '|---|---|---|---|---|---|---|---|---|']
for c, t, n in C:
    r = D['rows'].get(c, {}); g = lambda k, d='': str(r.get(k, d)).replace('|', '/').replace('\n', '<br>')
    o.append(f"| {c} {t} | {g('state', 'ยังไม่ตรวจ')} | {g('topics', f'0/{n}')} | {g('pics', '0')} | {g('found')} | {g('fixed')} | {g('recheck')} | {g('commit')} | {g('left')} |")
open(R + '/audit/status.md', 'w', encoding='utf8').write('\n'.join(o) + '\n'); print('rows', len(C), 'topics', sum(x[2] for x in C), 'done', done)
