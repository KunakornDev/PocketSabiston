#!/usr/bin/env python3
"""Tests of the site itself (round 1 of the audit): home page, organs, search, contents, direct links, continue, PDF, player, language, voices, slow network, keyboard, reduced motion.

  python3 tools/site_test.py [chrome|webkit|both] [name ...]      e.g.  python3 tools/site_test.py both player voices
  python3 tools/site_test.py walk chrome 390 th [ch33 ch36 ...]   opens every topic and every picture of the chapters named (all when none is named)

Chrome runs through Playwright, WebKit through WebKitGTK's own driver (apt install webkit2gtk-driver xvfb; pip install selenium playwright).
Every page comes from tools/serve.py, so no voice, font or network of the machine is needed. URL=https://... tests that address instead (no mocks there).
"""
import json, os, subprocess, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import serve
SIZES = {390: 844, 1280: 900}

class Chrome:
    name = 'chrome'
    def __init__(s):
        from playwright.sync_api import sync_playwright
        s.pw = sync_playwright().start(); exe = os.environ.get('CHROME') or ('/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None)
        s.b = s.pw.chromium.launch(executable_path=exe, args=['--no-sandbox']); s.c = None
    def open(s, w, calm=False):
        if s.c: s.c.close()
        s.c = s.b.new_context(viewport={'width': w, 'height': SIZES[w]}, reduced_motion='reduce' if calm else 'no-preference', has_touch=w < 600); s.p = s.c.new_page(); s.w = w
    def goto(s, u): s.p.goto('about:blank'); s.p.goto(u, wait_until='load')
    def reload(s): s.p.reload(wait_until='load')
    def js(s, code, *a): return s.p.evaluate('async a=>{' + code + '}', list(a))
    def click(s, x, y): s.p.mouse.click(x, y)
    def key(s, k): s.p.keyboard.press(k)
    def type(s, t): s.p.keyboard.type(t)
    def shot(s, f): s.p.screenshot(path=f)
    def quit(s): s.b.close(); s.pw.stop()

class WebKit:
    """The window of WebKitGTK cannot be narrower than about 450 px, so the site stands in a frame of the wanted size."""
    name = 'webkit'
    def __init__(s):
        from selenium import webdriver
        from selenium.webdriver.webkitgtk.service import Service
        os.environ['WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS'] = '1'
        if not os.environ.get('DISPLAY'):
            s.x = subprocess.Popen(['Xvfb', ':78', '-screen', '0', '1500x1100x24'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1); os.environ['DISPLAY'] = ':78'
        o = webdriver.WebKitGTKOptions(); o.binary_location = os.environ.get('MINIBROWSER', '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser'); o.add_argument('--automation')
        s.d = webdriver.WebKitGTK(options=o, service=Service('/usr/bin/WebKitWebDriver')); s.d.set_window_rect(0, 0, 1400, 1060); s.d.set_script_timeout(900)
    def open(s, w, calm=False): s.w = w; s.calm = calm; s.fresh = True
    def goto(s, u):
        base = u.split('?')[0].split('#')[0]
        s.d.switch_to.default_content(); s.d.get(base + 'README.md')
        if s.fresh: s.d.execute_script('try{localStorage.clear()}catch(e){}'); s.fresh = False
        s.d.execute_script("document.documentElement.innerHTML='<body style=\"margin:0\"></body>';const f=document.createElement('iframe');f.style=`border:0;display:block;width:${arguments[1]}px;height:${arguments[2]}px`;f.src=arguments[0];document.body.append(f)", u, s.w, SIZES[s.w]); s.enter()
    def enter(s):
        from selenium.webdriver.common.by import By
        s.d.switch_to.default_content(); s.d.switch_to.frame(s.d.find_element(By.TAG_NAME, 'iframe'))
        for _ in range(200):
            if s.d.execute_script("return document.readyState==='complete'&&typeof Book!=='undefined'"): return
            time.sleep(.05)
    def reload(s): s.d.execute_script('location.reload()'); time.sleep(.6); s.enter()
    def js(s, code, *a): return s.d.execute_async_script('const done=arguments[arguments.length-1],a=arguments[0];(async()=>{' + code + '})().then(done,e=>done({__throw:String(e&&e.stack||e)}))', list(a))
    def click(s, x, y):
        from selenium.webdriver.common.action_chains import ActionBuilder
        from selenium.webdriver.common.actions.pointer_input import PointerInput
        from selenium.webdriver.common.actions import interaction
        m = ActionBuilder(s.d, mouse=PointerInput(interaction.POINTER_MOUSE, 'm')); m.pointer_action.move_to_location(int(x), int(y)).click(); m.perform()
    KEYS = {'Enter': '\ue007', 'Tab': '\ue004', 'Escape': '\ue00c', 'Space': ' ', 'ArrowRight': '\ue014'}
    def key(s, k):
        from selenium.webdriver import ActionChains
        ActionChains(s.d).send_keys(s.KEYS.get(k, k)).perform()
    def type(s, t):
        from selenium.webdriver import ActionChains
        ActionChains(s.d).send_keys(t).perform()
    def shot(s, f): s.d.save_screenshot(f)
    def quit(s):
        s.d.quit()
        if hasattr(s, 'x'): s.x.terminate()

BASE = ''; OUT = []
class T:
    """one browser at one size in one language"""
    def __init__(s, e, w, lang): s.e, s.w, s.lang = e, w, lang; s.tag = f'{e.name} {w} {lang}'
    def ok(s, name, cond, note=''): OUT.append((bool(cond), s.tag, name, note)); print(('ok   ' if cond else 'FAIL ') + s.tag, '|', name, '' if cond else f'| {note}', flush=True); return cond
    def wait(s, code, *a, t=8):
        end = time.time() + t
        while time.time() < end:
            try:
                r = s.e.js('return ' + code, *a)
                if r and not (isinstance(r, dict) and '__throw' in r): return r
            except Exception: pass
            time.sleep(.05)
        return False
    def go(s, hash_='home', q='v=both', fresh=True, calm=False):
        if fresh: s.e.open(s.w, calm)
        s.e.goto(f'{BASE}?{q}#{hash_}'); s.wait("document.querySelector('.hero,.topic,.msg')&&!/^$/.test(document.querySelector('#main').textContent)")
        if s.lang == 'th' and s.e.js('return Lang.en'): s.e.js("document.querySelector('#lg').click()"); s.wait("!Lang.en&&document.documentElement.lang==='th'&&document.querySelector('.hero,.topic')&&/[ก-๙]/.test((document.querySelector('.sub')||document.querySelector('.crumb')).textContent)")
        s.e.js("document.fonts&&await 0" if False else 'return 1')
    def press(s, sel, n=0):
        """a real press with the mouse in the middle of the element (it has to be the one that is hit)"""
        r = s.e.js('''const e=document.querySelectorAll(a[0])[a[1]];if(!e)return null;e.scrollIntoView({block:'center',behavior:'instant'});await0;const q=e.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,h=document.elementFromPoint(x,y);return{x,y,hit:!!h&&(h===e||e.contains(h)||h.contains(e)),what:h?h.tagName+'.'+(h.getAttribute('class')||''):''}'''.replace('await0;', ''), sel, n)
        if not r: return False
        s.e.click(r['x'], r['y']); time.sleep(.06); return r['hit']
    def clean(s, name):
        r = s.e.js("return{err:window.__err||[],o:document.documentElement.scrollWidth-innerWidth,sx:(scrollTo(9999,scrollY),scrollX)}")
        s.ok(name + ': no errors on the page', not r['err'], r['err'][:3]); s.ok(name + ': page does not scroll sideways', r['o'] <= 0 and r['sx'] == 0, r)

# ---------------------------------------------------------------- the tests
def t_home(t):
    t.go(); r = t.e.js("return{h:document.querySelector('h1').textContent,org:document.querySelectorAll('.org').length,rows:document.querySelectorAll('.cw').length,parts:document.querySelectorAll('.part').length,sub:document.querySelector('.sub').textContent,img:[...document.querySelectorAll('.field image')].length,small:[...document.querySelectorAll('button,a.go,select,input')].filter(e=>e.getClientRects().length).map(e=>[e.id||e.className,Math.round(e.getBoundingClientRect().height)]).filter(x=>x[1]<(x[0]==='seek'?20:40))}")
    t.ok('home: title, 11 sections, 104 rows', r['h'] == 'Pocket Sabiston' and r['parts'] == 11 and r['rows'] == t.e.js('return Book.chapters.length'), r)
    t.ok('home: words in the chosen language', any('ก' <= c <= '๙' for c in r['sub']) == (t.lang == 'th'), r['sub']); t.ok('home: buttons at least 40 px high', not r['small'], r['small']); t.clean('home')

def t_organs(t):
    t.go(); bad = []
    ids = t.e.js("return[...document.querySelectorAll('.org')].map(o=>[o.getAttribute('class').split('o-')[1],o.dataset.org||o.getAttribute('href'),o.getAttribute('aria-label')])")
    for name, goal, label in ids:
        if not t.e.js("return !!document.querySelector('.hero')"): t.e.js("location.hash='home'"); t.wait("document.querySelector('.hero')")
        p = t.e.js('''const o=document.querySelector('.o-'+a[0]);o.scrollIntoView({block:'center',behavior:'instant'});const q=o.querySelector('.hp,.sk').getBoundingClientRect();let hit=[];for(let i=1;i<24;i++)for(let j=1;j<24;j++){const x=q.left+q.width*i/24,y=q.top+q.height*j/24;if(x<0||y<56||x>innerWidth||y>innerHeight)continue;const e=document.elementFromPoint(x,y);if(e&&e.closest('.org')===o)hit.push([x,y])}if(!hit.length)return null;const in_=h=>{let n=0;for(let d=2;d<40;d+=2)for(const[x,y]of[[d,0],[-d,0],[0,d],[0,-d]]){const e=document.elementFromPoint(h[0]+x,h[1]+y);if(e&&e.closest('.org')===o)n++;else return n}return n};hit=hit.map(h=>[Math.round(h[0]),Math.round(h[1])]).map(h=>[...h,in_(h)]).sort((u,v)=>v[2]-u[2]);return hit[0]''', name)
        if not p: bad.append((name, 'cannot be pressed')); continue
        t.e.click(p[0], p[1])
        if goal.startswith('#'):
            if not t.wait("document.querySelector('.topic')&&location.hash.startsWith(a[0])", goal): bad.append((name, goal, t.e.js('return location.hash')))
        else:
            want = [int(x) for x in goal.split()]
            r = t.wait("document.querySelector('.picked')&&[...document.querySelectorAll('.cw .no')].map(e=>e.textContent)")
            if not r or sorted(int(str(x).split('-')[0]) for x in r) != sorted(want): bad.append((name, want, r))
            if r: t.press('#allch'); 
            if r and not t.wait("document.querySelectorAll('.cw').length===Book.chapters.length"): bad.append((name, 'full contents did not come back'))
    t.ok(f'organs: all {len(ids)} can be pressed and open their own chapters', not bad, bad); t.clean('organs')

def t_search(t):
    t.go(); S = lambda q: (t.e.js("const i=document.querySelector('#find');i.focus();i.value='';i.dispatchEvent(new Event('input',{bubbles:true}))"), t.e.js("const i=document.querySelector('#find');i.value=a[0];i.dispatchEvent(new Event('input',{bubbles:true}))", q), time.sleep(.35), t.e.js("return{no:[...document.querySelectorAll('#chaps .cw .no')].map(e=>e.textContent),li:document.querySelectorAll('#chaps .secs a').length,msg:document.querySelector('#chaps .msg')?.textContent||''}"))[-1]
    r = S('appendix'); t.ok('search: a word finds chapter 94', '94' in r['no'] and r['li'] > 0, r['no'][:20])
    r = S('94'); t.ok('search: a number finds that chapter', '94' in r['no'], r['no'][:20])
    r = S('  The LIVER '); t.ok('search: capitals and spaces do not matter', '89' in r['no'], r['no'][:20])
    r = S('inguinal hernia'); t.ok('search: words in any order (inguinal hernia / hernia inguinal)', '82' in r['no'] and S('hernia inguinal')['no'] == r['no'], [r['no'], S('hernia inguinal')['no']])
    r = S('zzqq'); t.ok('search: says when nothing is found', not r['no'] and r['msg'], r)
    if t.lang == 'th': r = S('ไส้เลื่อน'); t.ok('search: a Thai word finds topics', r['li'] > 0, r)
    r = S(''); t.ok('search: an empty box brings the whole list back', len(r['no']) == t.e.js('return Book.chapters.length'), len(r['no']))
    r = S('gallstone ileus'); a = t.e.js("const e=document.querySelector('#chaps .secs a');e&&e.scrollIntoView({block:'center',behavior:'instant'});return e&&e.getAttribute('href')")
    t.ok('search: a topic that was found can be pressed', a and t.press('#chaps .secs a') and t.wait("location.hash===a[0]&&document.querySelector('.topic')", a), a); t.clean('search')

def t_contents(t):
    t.go('ch94'); wide = t.w >= 1180
    if not wide:
        t.press('#menu'); t.ok('contents: the menu button opens it and the focus goes in', t.wait("document.querySelector('#toc').contains(document.activeElement)") and  t.wait("document.querySelector('#toc').classList.contains('open')&&document.querySelector('#menu').getAttribute('aria-expanded')==='true'")); time.sleep(.35)
    r = t.e.js("const d=[...document.querySelectorAll('#toc>details')];return{n:d.length,open:d.filter(x=>x.open).length,cur:document.querySelector('#toc [aria-current]')?.getAttribute('href'),vis:(r=>r&&r.top>=0&&r.bottom<=innerHeight&&r.left>=0)(document.querySelector('#toc [aria-current]')?.getBoundingClientRect())}")
    t.ok('contents: every chapter, the open one unfolded, the topic in view', r['n'] == t.e.js('return Book.chapters.length') and r['open'] == 1 and r['vis'] and r['cur'] == t.e.js('return location.hash'), r)
    n = t.e.js("const d=[...document.querySelectorAll('#toc>details')],i=d.findIndex(x=>/^98\\./.test(x.textContent));return i"); t.press('#toc>details>summary', n)
    r = t.wait("(d=>d.open&&d.querySelectorAll('.secs a').length)(document.querySelectorAll('#toc>details')[a[0]])", n); t.ok('contents: another chapter unfolds with its topics', r == t.e.js("return Book.chapters.find(c=>c.no===98).sections.length"), r)
    href = t.e.js("const d=document.querySelectorAll('#toc>details')[a[0]];for(const x of d.querySelectorAll('details'))x.open=true;const L=[...d.querySelectorAll('.secs a')];L[2].id='T_';return L[2].getAttribute('href')", n); t.press('#T_')
    t.ok('contents: pressing a topic opens it', t.wait("location.hash===a[0]&&document.querySelector('.topic h1')", href), href)
    if not wide:
        t.ok('contents: closes after a choice', t.wait("!document.querySelector('#toc').classList.contains('open')&&document.querySelector('#veil').hidden")); time.sleep(.35); t.press('#menu'); time.sleep(.3); t.e.key('Escape')
        t.ok('contents: Escape closes it and the button has the focus', t.wait("!document.querySelector('#toc').classList.contains('open')&&document.activeElement.id==='menu'"), t.e.js("return[document.querySelector('#toc').className,document.activeElement.outerHTML.slice(0,90)]"))
    t.clean('contents')

def t_links(t):
    t.go(); L = t.e.js("return Book.chapters.map(c=>[c.id,c.sections.map(s=>s[0])])"); bad = []
    for id_, S in L:
        for s in {S[0], S[len(S) // 2], S[-1]}:
            r = t.e.js('''location.hash=a[0]+'-'+a[1];for(let i=0;i<400;i++){await new Promise(r=>setTimeout(r,10));const h=document.querySelector('.topic h1');if(h&&Book.data[a[0]]&&h.textContent===String(Book.chapters.find(c=>c.id===a[0]).sections.find(s=>s[0]===a[1])[1]))return 1}return document.querySelector('#main').textContent.slice(0,80)''', id_, s)
            if r != 1: bad.append((id_, s, r))
    t.ok(f'links: first, middle and last topic of {len(L)} chapters', not bad, bad[:5])
    t.go('ch94-recall', fresh=False); t.ok('links: a topic opens straight from its address', t.wait("document.querySelector('.qa')&&location.hash==='#ch94-recall'"))
    t.go('ch94-nothere', fresh=False); t.ok('links: an unknown topic falls back to the first of the chapter', t.wait("document.querySelector('.topic')&&location.hash==='#'+App_first(a[0])".replace('App_first(a[0])', "('ch94-'+Book.chapters.find(c=>c.id==='ch94').sections[0][0])")), t.e.js('return location.hash'))
    for h in ('ch999', 'nothing', '%E0%B8'):
        t.go(h, fresh=False); t.ok(f'links: unknown address #{h} opens the first page', t.wait("document.querySelector('.hero')"), t.e.js('return location.hash'))
    t.go('ch7', fresh=False); t.ok('links: #ch7 opens the joined chapter 1-18', t.wait("document.querySelector('.topic')&&location.hash.startsWith('#ch1-')"), t.e.js('return location.hash'))
    t.e.js("location.hash='ch94-recall'"); t.wait("document.querySelector('.qa')"); t.e.js("location.hash='ch98'"); t.wait("location.hash.startsWith('#ch98-')&&document.querySelector('.topic')"); t.e.js('history.back()'); 
    t.ok('links: the back button of the browser', t.wait("document.querySelector('.qa')&&location.hash==='#ch94-recall'"), t.e.js('return location.hash')); t.clean('links')

def t_continue(t):
    t.go('ch98'); t.wait("document.querySelector('.lec span')")
    for _ in range(3): t.press('#next')
    at = t.e.js("return[location.hash,[...document.querySelectorAll('.topic h1,.lec span')].findIndex(e=>e.classList.contains('on'))]")
    t.e.js("document.querySelector('#brand').click()"); r = t.wait("document.querySelector('.hero')&&document.querySelector('.go').getAttribute('href')"); t.ok('continue: the first page offers the topic last read', r == at[0], [r, at])
    t.go(fresh=False); t.press('.go'); r = t.wait("location.hash===a[0]&&document.querySelector('.lec .on')&&[...document.querySelectorAll('.topic h1,.lec span')].findIndex(e=>e.classList.contains('on'))", at[0]); t.ok('continue: after a reload it goes on from the same sentence', r and r >= at[1] > 0, [r, at]); t.clean('continue')

def t_pdf(t):
    t.go(); r = t.e.js('''const o=[];for(const c of Book.chapters){const e=document.querySelector(`a[data-pdf="${c.id}"]`);if(!e){o.push([c.no,'no button']);continue}const q=await fetch(e.href),d=q.body.getReader(),b=new TextDecoder().decode((await d.read()).value.slice(0,5));d.cancel();if(!q.ok||b!=='%PDF-'||!e.download.endsWith('.pdf'))o.push([c.no,q.status,b,e.download])}return o''')
    t.ok('pdf: every chapter has a button and its file is a PDF', not r, r)
    t.go('ch98', fresh=False); r = t.wait("(a=>a&&[a.getAttribute('href'),a.download,a.textContent])(document.querySelector('.crumb .pdf'))"); t.ok('pdf: button on the topic page', r and r[0] == 'pdf/en/098.pdf', r)
    if t.e.name == 'chrome':
        with t.e.p.expect_download(timeout=15000) as d: t.press('.crumb .pdf')
        t.ok('pdf: pressing it saves the file under the name of the chapter', d.value.suggested_filename == r[1], d.value.suggested_filename)
    t.clean('pdf')

ON = "[...document.querySelectorAll('.topic h1,.lec span')].findIndex(e=>e.classList.contains('on'))"
def t_player(t):
    t.go('ch98', 'v=both&fast=14'); ids = t.e.js("return Book.chapters.find(c=>c.id==='ch98').sections.map(s=>s[0])"); n = t.wait("document.querySelectorAll('.topic h1,.lec span').length"); t.ok('player: bar is there', t.e.js("return !document.querySelector('#bar').hidden"))
    t.press('#pp'); t.ok('player: play speaks the title, then the sentences', t.wait(f"{ON}>=2", t=20)); said = t.e.js('return __said'); t.ok('player: in the language of the site', said and said[0][0].startswith(t.lang), said[:1])
    p = t.e.js("const s=document.querySelector('.lec .on');return[s.textContent.replace(/\\s+/g,' ').trim(),__said.at(-1)[1],document.querySelector('.ptr').style.opacity]"); t.ok('player: the sentence lit is the one spoken, with an arrow', p[0] == p[1], p)
    t.press('#pp'); a = t.e.js(f'return{ON}'.replace('return[', 'return [')); time.sleep(1.2); b = t.e.js(f'return {ON}'); t.ok('player: pause holds the sentence', a == b and t.e.js("return document.querySelector('#pp').getAttribute('aria-label')") in ('Play', 'เล่น'), [a, b])
    t.press('#pp'); t.ok('player: play goes on from there', t.wait(f'{ON}>a[0]', b, t=15))
    t.press('#pp'); i = t.e.js(f'return {ON}'); t.press('#next'); t.ok('player: next sentence', t.wait(f'{ON}===a[0]', i + 1), i); t.press('#pp'); i = t.e.js(f'return {ON}'); t.press('#prev'); t.ok('player: previous sentence', t.wait(f'{ON}===a[0]', i - 1), i)
    t.e.js("document.querySelector('#pp').getAttribute('aria-label').match(/Pause|หยุด/)&&document.querySelector('#pp').click()")
    t.e.js("const s=document.querySelector('#seek');s.value=a[0];s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new Event('change',{bubbles:true}))", n - 2); t.ok('player: the slider goes to a sentence', t.wait(f'{ON}===a[0]', n - 2), t.e.js(f'return [{ON},a[0]]', n))
    sp = []
    for _ in range(4): t.press('#sp'); sp.append(t.e.js("return document.querySelector('#sp').textContent"))
    t.ok('player: speed 1.2, 1.4, 0.8, 1', sp == ['1.2×', '1.4×', '0.8×', '1×'], sp)
    t.press('#sp')
    if not t.e.js("return /Pause|หยุด/.test(document.querySelector('#pp').getAttribute('aria-label'))"): t.press('#pp')
    t.e.js("__said.length=0;const s=document.querySelector('#seek');s.value=a[0];s.dispatchEvent(new Event('change',{bubbles:true}))", n - 2); t.ok('player: the voice uses the speed', t.wait("__said.length&&__said.at(-1)[2]===1.2", t=5), t.e.js('return __said'))
    t.ok('player: at the end the next topic starts by itself', t.wait(f"location.hash==='#ch98-'+a[0]&&{ON}>=1", ids[1], t=30), t.e.js('return location.hash')); t.ok('player: the finished topic is ticked', t.e.js("return !!document.querySelector('#toc a.done')"))
    t.go('ch98-recall', 'v=both&fast=1', fresh=False); t.clean('player')

def t_language(t):
    other = 'en' if t.lang == 'th' else 'th'; t.go('ch98', 'v=both&fast=10'); t.wait("document.querySelector('.lec span')")
    for _ in range(4): t.press('#next'); time.sleep(.05)
    i = t.e.js(f'return {ON}'); h = t.e.js('return location.hash'); t.press('#lg'); ok = t.wait(f"Lang.en===(a[0]==='en')&&location.hash===a[1]&&{ON}===a[2]&&/[ก-๙]/.test(document.querySelector('.lec').textContent)===(a[0]==='th')", other, h, i); t.ok('language: same topic and sentence in the other language', ok, [i, t.e.js(f'return [Lang.en,location.hash,{ON}]')])
    t.press('#pp'); t.wait('__said.length>=1'); t.press('#lg'); t.ok('language: changing it while the voice speaks stops the voice', t.wait("Lang.en===(a[0]==='en')&&/^(Play|เล่น)$/.test(document.querySelector('#pp').getAttribute('aria-label'))", t.lang)); time.sleep(.3)
    t.e.js('__said.length=0'); t.press('#pp'); r = t.wait('__said.length&&__said[0][0]'); t.ok('language: play then uses the voice of the new language', r and r.startswith(t.lang), r)
    t.e.js("document.querySelector('#pp').click()"); t.ok('language: words of the buttons follow', t.e.js("return [document.querySelector('#menu').getAttribute('aria-label'),document.querySelector('.turn small').textContent].every(x=>/[ก-๙]/.test(x)===(a[0]==='th'))", t.lang))
    for _ in range(5): t.e.js("document.querySelector('#lg').click()")
    t.ok('language: five quick changes end in one clean page', t.wait("Lang.en===(a[0]==='en')&&document.querySelector('.topic h1')&&/[ก-๙]/.test(document.querySelector('.lec').textContent)===(a[0]==='th')", other)); t.clean('language')

def t_language_home(t):
    other = 'en' if t.lang == 'th' else 'th'; t.go(); n = t.e.js("const d=[...document.querySelectorAll('.chap')].findIndex(x=>x.dataset.ch==='ch94');return d"); t.press('.chap>summary', n); t.wait("document.querySelectorAll('.chap')[a[0]].querySelectorAll('.secs a').length>50", n)
    t.e.js("document.querySelectorAll('.chap')[a[0]].scrollIntoView({block:'center',behavior:'instant'})", n); y = t.e.js("return document.querySelectorAll('.chap')[a[0]].getBoundingClientRect().top", n); t.e.js("document.querySelector('#lg').click()")
    ok = t.wait("Lang.en===(a[0]==='en')&&/[ก-๙]/.test(document.querySelector('.sub').textContent)===(a[0]==='th')", other); r = t.e.js("const d=document.querySelectorAll('.chap')[a[0]];return[d.open,d.querySelectorAll('.secs a').length,d.getBoundingClientRect().top]", n); t.ok('language: the first page keeps the unfolded chapter and its place', ok and r[0] and r[1] > 50 and abs(r[2] - y) < 60, [r, y]); t.clean('language on the first page')
def t_voices(t):
    t.go('ch98', 'v=en&fast=4'); t.wait("document.querySelector('.lec span')"); t.press('#pp')
    if t.lang == 'th':
        t.ok('voices: no Thai voice: the arrow still walks through the text', t.wait(f'{ON}>=1', t=25)); t.ok('voices: no Thai voice: nothing is read out with an English voice', not t.e.js('return __said.length')); t.ok('voices: no Thai voice: the bar says so', t.e.js("return /เสียง/.test(document.querySelector('#now').textContent)"), t.e.js("return document.querySelector('#now').textContent"))
        t.e.js("document.querySelector('#pp').click()"); t.press('#lg'); t.wait('Lang.en'); t.press('#pp'); t.ok('voices: after changing to English the voice is there', t.wait("__said.length&&__said[0][0]==='en-US'"))
    else: t.ok('voices: English voice alone is enough for English', t.wait("__said.length&&__said[0][0]==='en-US'"))
    t.go('ch98', 'v=none'); t.wait("document.querySelector('.lec span')"); t.press('#pp'); t.ok('voices: no voice at all: the arrow walks through the text', t.wait(f'{ON}>=1', t=25)); t.ok('voices: no voice at all: the bar says so', t.e.js("return /voice|เสียง/.test(document.querySelector('#now').textContent)"))
    t.press('#pp'); i = t.e.js(f'return {ON}'); time.sleep(1.5); t.ok('voices: no voice at all: pause works', i == t.e.js(f'return {ON}'))
    t.go('ch98', 'v=late&fast=4'); time.sleep(3.6); t.press('#pp'); t.ok('voices: voices that arrive late are used', t.wait('__said.length>0', t=6))
    t.go('ch98', 'v=droid&fast=25'); t.wait("document.querySelector('.lec span')"); t.press('#pp'); t.wait(f'{ON}>=1', t=12); t.press('#pp'); i = t.e.js(f'return {ON}'); n = t.e.js('return __said.length'); time.sleep(1.5); t.ok('voices: pause on Android stops the voice', t.e.js(f'return {ON}') == i and t.e.js('return __said.length') == n and not t.e.js('return speechSynthesis.speaking'), [i, t.e.js(f'return {ON}')])
    t.press('#pp'); t.ok('voices: play on Android reads that sentence again and goes on', t.wait('__said.length===a[0]+1&&__said.at(-1)[1]===__said.at(-2)[1]', n, t=5) and t.wait(f'{ON}===a[0]+1', i, t=20), t.e.js('return __said.slice(-3).map(x=>x[1].slice(0,30))'))
    t.go('ch98', 'v=mute'); t.wait("document.querySelector('.lec span')"); t.press('#pp'); time.sleep(1.5); t.ok('voices: a voice without sound does not run through the lesson', t.e.js(f'return {ON}') == 0 and '#ch98-' in t.e.js('return location.hash') and t.wait("document.querySelector('#now').textContent.length>35&&document.querySelector('#pp').getAttribute('aria-label')!=='Play'") and t.wait(f'{ON}===1', t=25), t.e.js(f"return [{ON},location.hash,document.querySelector('#now').textContent]")); t.press('#pp')
    t.go('ch98', 'v=deny'); t.wait("document.querySelector('.lec span')"); t.press('#pp'); t.ok('voices: a refused voice gives a message, and the button is ready again', t.wait("document.querySelector('#now').textContent!==document.querySelector('.topic h1').textContent&&/^(Play|เล่น)$/.test(document.querySelector('#pp').getAttribute('aria-label'))")); t.clean('voices')

def t_slow(t):
    t.go(q='v=both&slow=1500'); t.e.js("location.hash='ch98'"); t.ok('slow network: says that it is opening', t.wait("/Opening|กำลังเปิด/.test(document.querySelector('#main').textContent)", t=1)); t.ok('slow network: the lesson comes', t.wait("document.querySelector('.topic .stage')", t=6))
    t.e.js("location.hash='ch94'"); time.sleep(.2); t.e.js("location.hash='ch100'"); t.ok('slow network: the last choice wins', t.wait("document.querySelector('.topic')&&location.hash.startsWith('#ch100-')", t=6)); time.sleep(1.8); t.ok('slow network: and stays', t.e.js("return location.hash.startsWith('#ch100-')&&/100/.test(document.querySelector('#where').textContent)"))
    t.e.js("location.hash='ch97'"); time.sleep(.2); t.e.js("document.querySelector('#lg').click()"); t.ok('slow network: changing the language while a chapter is loading', t.wait("document.querySelector('.topic .lec')&&location.hash.startsWith('#ch97-')&&Lang.en===(a[0]!=='en')&&/[ก-๙]/.test(document.querySelector('.lec').textContent)===(a[0]==='en')", t.lang, t=10))
    if t.lang == 'en':
        t.go('ch98', f'v=both&fail=1&r={t.e.name}{t.w}{time.time()}'); t.ok('network failure: says so and offers to try again', t.wait("document.querySelector('.msg')&&document.querySelector('#main button')", t=5)); t.press('#main button'); t.ok('network failure: trying again opens the lesson', t.wait("document.querySelector('.topic .stage')", t=5))

def t_keyboard(t):
    t.go('ch98'); t.wait("document.querySelector('.lec span')"); t.e.js("document.querySelector('#pp').focus()"); t.e.key('Enter'); t.ok('keyboard: Enter on the play button plays', t.wait('__said.length>0')); t.e.key('Enter')
    r = t.e.js("return[...document.querySelectorAll('button,a,input,select,summary')].filter(e=>e.getClientRects().length&&!e.closest('#toc')&&!(e.getAttribute('aria-label')||e.textContent.trim())).map(e=>e.outerHTML.slice(0,80))"); t.ok('keyboard: every control has a name', not r, r)
    t.e.js("document.querySelector('#seek').focus()"); v = t.e.js("return +document.querySelector('#seek').value"); t.e.key('ArrowRight'); t.ok('keyboard: arrow keys move the slider and the lesson', t.wait(f"+document.querySelector('#seek').value===a[0]+1&&{ON}===a[0]+1", v), [v, t.e.js(f'return {ON}')])
    t.e.js("const b=document.querySelector('#pp');/Pause|หยุด/.test(b.getAttribute('aria-label'))&&b.click()")
    r = t.e.js("const b=document.querySelector('.tabs button:last-child');if(!b)return 1;b.focus();return 2"); 
    if r == 2: t.e.key('Enter'); t.ok('keyboard: picture buttons', t.wait("document.querySelector('.tabs button:last-child').getAttribute('aria-pressed')==='true'"))
    t.go(fresh=False); t.e.js("document.querySelector('.o-heart').focus()"); out = t.e.js("return document.activeElement.getAttribute('class')"); t.e.key('Enter'); t.ok('keyboard: Enter on an organ', out and t.wait("document.querySelector('.picked')||document.querySelector('.topic')"), out)
    if t.e.name == 'chrome':
        t.go(fresh=False); seen = []
        t.e.key('Tab'); t.e.key('Enter'); first = t.e.js('return document.activeElement.id')
        t.ok('keyboard: the first stop skips the contents', first == 'main', first)
        for _ in range(12): t.e.key('Tab'); seen.append(t.e.js("const e=document.activeElement,c=getComputedStyle(e);return[e.id||e.getAttribute('class')||e.tagName,c.outlineStyle!=='none'||!!e.querySelector('.gl')||e.id==='lg'||e.id==='lang']"))
        t.ok('keyboard: Tab walks the page and the place can be seen', len({x[0] for x in seen}) > 6 and all(x[1] for x in seen), seen)
    t.clean('keyboard')

def t_calm(t):
    if t.e.name != 'chrome': return
    t.go('ch98', calm=True); t.wait("document.querySelector('.stage')"); r = t.e.js('''const S=Book.chapters.find(c=>c.id==='ch98').sections,bad=[];for(const s of S){location.hash='ch98-'+s[0];await new Promise(r=>setTimeout(r,30));const m=document.getAnimations().filter(x=>x.playState==='running'&&(x.effect?.getTiming().duration||0)>1);if(m.length)bad.push(s[0]);for(const g of document.querySelectorAll('.view.show svg[data-loop]'))if(!g.animationsPaused())bad.push('loop '+s[0])}return bad'''); t.ok('reduced motion: nothing moves in chapter 98', not r, r[:8]); t.go(calm=True); r = t.e.js("return document.getAnimations().filter(x=>x.playState==='running'&&(x.effect?.getTiming().duration||0)>1).length"); t.ok('reduced motion: nothing moves on the first page', not r, r)

def t_speed(t):
    if t.e.name != 'chrome' or t.w > 600: return
    s = None; t.go(); s = t.e.c.new_cdp_session(t.e.p); s.send('Emulation.setCPUThrottlingRate', {'rate': 6})
    n = t.e.js("return document.querySelectorAll('*').length"); t.ok('speed: first page under 25,000 elements', n < 25000, n)
    t.e.js("location.hash='ch94'"); t.wait("document.querySelector('.stage')"); r = t.e.js('''const o=[];for(let i=0;i<5;i++){const x=document.querySelector('.turn .fw'),t=performance.now();x.click();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));o.push(Math.round(performance.now()-t))}return o.sort((p,q)=>p-q)'''); t.ok('speed: next topic under 400 ms on a slow phone (processor six times slower)', r[2] < 400, r)
    t.e.js("location.hash='home'"); t.wait("document.querySelector('#find')"); r = t.e.js('''const o=[],i=document.querySelector('#find');for(const q of['a','ap','app','hernia','']){i.value=q;const t=performance.now();i.dispatchEvent(new Event('input'));const d=performance.now()-t;o.push([q,Math.round(d)])}return o'''); t.ok('speed: typing in the search box is not held up (under 100 ms a key)', all(x[1] < 100 for x in r), r)

TESTS = {k[2:]: v for k, v in globals().items() if k.startswith('t_') and callable(v)}

# ---------------------------------------------------------------- every topic, every picture
WALK = '''const[id,lang]=a,C=Book.chapters.find(c=>c.id===id),bad=[];let n=0,pics=0;
const th=/[ก-๙]/,tick=()=>new Promise(r=>setTimeout(r,0));
for(const s of C.sections){const h=id+'-'+s[0];location.hash=h;for(let i=0;i<600;i++){await tick();const q=document.querySelector('.topic h1');if(q&&document.title.startsWith(String(s[1]))&&q.textContent===String(s[1])&&location.hash==='#'+h&&(document.querySelector('#toc [aria-current]')?.getAttribute('href')==='#'+h||document.querySelector('.read')))break;if(i===599)bad.push(s[0]+': did not open')}
 n++;const D=Book.data[id],T=D.topics[s[0]]||{},m=document.querySelector('#main');
 if(!(T.text||T.recall||T.refs||D.read))bad.push(s[0]+': empty');if((id==='ch58'?/\\[object|NaN/:/undefined|\\[object|NaN/).test(m.querySelector('.lec,.qa')?.textContent||''))bad.push(s[0]+': broken words');
 if(document.documentElement.scrollWidth>innerWidth)bad.push(s[0]+': wider than the screen');
 const st=document.querySelector('.stage');if(T.views&&!st){bad.push(s[0]+': no pictures')}
 if(st)for(const v of T.views){Stage.point(st,v+':all');const w=st.querySelector('.view.show'),g=w&&w.querySelector('svg');pics++;if(!w||w.dataset.n!==v||!g||g.getBoundingClientRect().height<40||g.querySelectorAll('path,rect,circle,text,ellipse,line,image').length<2)bad.push(s[0]+': picture '+v)}
 if(st)for(const x of T.text||[])for(const q of String(x[1]).matchAll(/\\{([^}]*)\\}/g))for(const c of q[1].split('|')){const[v,k]=c.split(':');if(!k||k==='all')continue;Stage.point(st,c);const w=st.querySelector('.view.show');if(!w||w.dataset.n!==v||!w.querySelector('.on')||st.querySelector('.ptr').style.opacity!=='1')bad.push(s[0]+': arrow '+c)}
 const lec=m.querySelector('.lec'),has=(T.text||[]).length;if(has&&!lec)bad.push(s[0]+': words missing');else if(has&&lang==='th'&&!th.test(lec.textContent)&&!C.en)bad.push(s[0]+': no Thai words')}
return{n,pics,bad,err:window.__err||[]}'''
def walk(engine, w, lang, chapters):
    e = {'chrome': Chrome, 'webkit': WebKit}[engine](); t = T(e, int(w), lang); t.go(); L = t.e.js('return Book.chapters.map(c=>c.id)'); N = P = 0; bad = []
    for i, c in enumerate(chapters or L):
        if i % 8 == 0 and i: t.go(c, calm=True)
        r = e.js(WALK, c, lang)
        if '__throw' in r: bad.append((c, r['__throw'])); continue
        N += r['n']; P += r['pics']
        for x in r['bad'] + [f'page error {y}' for y in r['err']]: bad.append((c, x)); print('FAIL', t.tag, c, x, flush=True)
        e.js('if(window.__err)__err.length=0')
    print(f'walk {t.tag}: chapters {len(chapters or L)}, topics {N}, pictures {P}, problems {len(bad)}', flush=True); e.quit(); return bad

if __name__ == '__main__':
    BASE = os.environ.get('URL') or serve.start()[1]; A = sys.argv[1:] or ['both']
    if A[0] == 'walk': sys.exit(1 if walk(A[1], A[2], A[3], A[4:]) else 0)
    eng = [Chrome, WebKit] if A[0] == 'both' else [{'chrome': Chrome, 'webkit': WebKit}[A[0]]]; names = A[1:] or list(TESTS); W = [int(x) for x in os.environ.get('W', '390,1280').split(',')]; LG = os.environ.get('LANGS', 'en,th').split(',')
    for E in eng:
        e = E()
        for w in W:
            for lang in LG:
                for n in names:
                    t = T(e, w, lang)
                    try: TESTS[n](t)
                    except Exception as x: t.ok(f'{n}: ran to the end', False, f'{type(x).__name__}: {str(x)[:300]}')
        e.quit()
    f = [o for o in OUT if not o[0]]; print(f'\n{len(OUT)} checks, {len(f)} failed'); [print('  ', *o[1:3], '|', o[3]) for o in f]; sys.exit(1 if f else 0)
