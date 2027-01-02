#!/usr/bin/env python3
"""Local copy of the site for the tests: python3 tools/serve.py [port]

Serves the repository as it is, and changes only what a test asks for in the address of the page:
  ?v=both|en|none|late|droid|deny|mute   voices of the device: Thai and English, English only, none, voices that arrive after 3 s,
                                    a phone whose pause() ends the sentence (Android), a browser that refuses to speak,
                                    a voice that ends every sentence at once without a sound
  ?slow=MS                          every chapter file and the contents list take MS longer
  ?fail=N                           the first N requests for a chapter file fail
FONTS=folder with @fontsource/sarabun and @fontsource/trirong: used in place of Google Fonts when the machine has no way there.
Nothing here is loaded by the public site.
"""
import http.server, os, re, sys, time, urllib.parse, threading
ROOT = os.environ.get('SITE') or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONTS = os.environ.get('FONTS', '')
FAILS, LOCK = {}, threading.Lock()

MOCK = r"""<script>
// the letters of Google Fonts may be out of reach on the machine that runs the test: the page then uses its own fallback, so that alone is not a fault
window.__err=[];addEventListener('error',e=>{const u=e.target&&(e.target.src||e.target.href||(e.target.href||{}).baseVal)||'';if(!e.message&&/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u))return;__err.push(e.message||('not loaded: '+u))},true);
addEventListener('unhandledrejection',e=>__err.push('rejected: '+(e.reason&&e.reason.message||JSON.stringify(e.reason))));
{const c=console.error;console.error=(...a)=>{__err.push('console: '+a.join(' '));c.apply(console,a)}}
{const m=(/[?&]v=(\w+)/.exec(location.search)||[])[1];if(m){
 const fast=+(/[?&]fast=([\d.]+)/.exec(location.search)||[0,4])[1]; // ms a character
 const V=(l,n)=>({lang:l,name:n,default:l==='en-US',localService:true,voiceURI:n}),th=V('th-TH','Kanya'),en=V('en-US','Samantha');
 let L={both:[en,th],en:[en],none:[],late:[],droid:[en,th],deny:[en,th],mute:[en,th]}[m],cur=null,q=[],held=false,tm=0,t0=0,left=0;const lis=[];
 window.__said=[];
 const end=()=>{const u=cur;cur=null;clearTimeout(tm);if(u){u.onend&&u.onend({});next()}};
 const next=()=>{if(cur||held||!q.length)return;cur=q.shift();const u=cur;
  if(m==='deny'){cur=null;setTimeout(()=>u.onerror&&u.onerror({error:'not-allowed'}),5);return}
  if(m==='mute'){setTimeout(()=>{cur=null;u.onend&&u.onend({});next()},20);return}
  __said.push([u.lang,u.text,u.rate,u.voice&&u.voice.name]);u.onstart&&u.onstart({});left=Math.max(30,u.text.length*fast/(u.rate||1));t0=performance.now();tm=setTimeout(end,left)};
 const S={getVoices:()=>L,speak(u){q.push(u);setTimeout(next,1)},
  cancel(){q=[];const u=cur;cur=null;clearTimeout(tm);if(u)setTimeout(()=>u.onerror&&u.onerror({error:'interrupted'}),1)},
  pause(){if(m==='droid'){end();return}held=true;if(cur){clearTimeout(tm);left-=performance.now()-t0}},
  resume(){held=false;if(cur){t0=performance.now();tm=setTimeout(end,Math.max(1,left))}else next()},
  get speaking(){return!!cur},get paused(){return held},get pending(){return!!q.length},addEventListener(n,f){lis.push(f)},removeEventListener(){}};
 if(m==='late')setTimeout(()=>{L=[en,th];lis.forEach(f=>f({}));S.onvoiceschanged&&S.onvoiceschanged({})},3000);
 Object.defineProperty(window,'speechSynthesis',{value:S,configurable:true});
 window.SpeechSynthesisUtterance=function(t){this.text=t;this.rate=1};
}}
</script>"""

def fontcss():
    o = ''
    for fam, d, ws in (('Sarabun', 'sarabun', (400, 600, 700)), ('Trirong', 'trirong', (600, 700))):
        for w in ws:
            for sub, ur in (('latin', 'U+0000-00FF,U+2010-2030,U+2190-22FF'), ('thai', 'U+0E00-0E7F'), ('latin-ext', 'U+0100-024F')):
                f = f'@fontsource/{d}/files/{d}-{sub}-{w}-normal.woff2'
                if os.path.exists(os.path.join(FONTS, f)):
                    o += f"@font-face{{font-family:{fam};font-weight:{w};src:url(/__f/{f}) format('woff2');unicode-range:{ur}}}\n"
    return o

class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(s, *a): pass
    def send(s, body, kind, code=200):
        b = body if isinstance(body, bytes) else body.encode()
        s.send_response(code); s.send_header('Content-Type', kind); s.send_header('Content-Length', str(len(b))); s.end_headers()
        if s.command != 'HEAD': s.wfile.write(b)
    def end_headers(s):
        s.send_header('Access-Control-Allow-Origin', '*'); s.send_header('Cache-Control', 'no-store'); super().end_headers()
    def do_GET(s):
        u = urllib.parse.urlparse(s.path); ref = urllib.parse.parse_qs(urllib.parse.urlparse(s.headers.get('Referer', '')).query)
        if u.path in ('/', '/index.html'):
            t = open(os.path.join(ROOT, 'index.html'), encoding='utf8').read().replace('<meta charset="utf-8">', '<meta charset="utf-8">' + MOCK, 1)
            if FONTS: t = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis[^>]*>', '<link rel="stylesheet" href="/__fonts.css">', t)
            return s.send(t, 'text/html; charset=utf-8')
        if u.path == '/__fonts.css': return s.send(fontcss(), 'text/css')
        if u.path.startswith('/__f/'):
            p = os.path.normpath(os.path.join(FONTS, u.path[5:]))
            return s.send(open(p, 'rb').read(), 'font/woff2') if p.startswith(os.path.normpath(FONTS)) and os.path.exists(p) else s.send('', 'text/plain', 404)
        if u.path == '/favicon.ico': return s.send('', 'image/x-icon')
        if u.path.startswith('/chapters/'):
            if 'slow' in ref: time.sleep(int(ref['slow'][0]) / 1000)
            if 'fail' in ref and u.path.endswith('chapter.js'):
                with LOCK:
                    k = s.headers.get('Referer'); n = FAILS[k] = FAILS.get(k, 0) + 1
                if n <= int(ref['fail'][0]): return s.send('', 'text/plain', 503)
        try: super().do_GET()
        except (BrokenPipeError, ConnectionResetError): pass

def start(port=0):
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', port), H); srv.daemon_threads = True
    threading.Thread(target=srv.serve_forever, daemon=True).start(); return srv, f'http://127.0.0.1:{srv.server_address[1]}/'
if __name__ == '__main__':
    srv, url = start(int(sys.argv[1]) if len(sys.argv) > 1 else 8757); print(url)
    try: threading.Event().wait()
    except KeyboardInterrupt: pass
