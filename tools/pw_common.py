import os
import os as _o; ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(__file__),'..'))
FONTCSS='''
@font-face{font-family:"Press Start 2P";src:url(http://test.local/_fonts/PressStart2P.ttf) format("truetype");}
@font-face{font-family:"Noto Sans KR";font-weight:400;src:local("Noto Sans CJK KR"),local("NotoSansCJKkr-Regular");}
@font-face{font-family:"Noto Sans KR";font-weight:700;src:local("Noto Sans CJK KR Bold"),local("NotoSansCJKkr-Bold");}
@font-face{font-family:"Noto Sans KR";font-weight:800;src:local("Noto Sans CJK KR Black"),local("NotoSansCJKkr-Black");}
@font-face{font-family:"Noto Sans KR";font-weight:900;src:local("Noto Sans CJK KR Black"),local("NotoSansCJKkr-Black");}
'''
def handler(route):
    url=route.request.url
    if 'fonts.googleapis.com' in url:
        return route.fulfill(status=200,body=FONTCSS,headers={'content-type':'text/css'})
    if '/_fonts/' in url:
        return route.fulfill(status=200,body=open(_o.path.join(ROOT,'tools','fonts','PressStart2P.ttf'),'rb').read(),headers={'content-type':'font/ttf'})
    if 'test.local/' not in url:
        return route.fulfill(status=404,body='')
    path=url.split('test.local/')[1].split('?')[0] or 'index.html'
    fp=os.path.join(ROOT,path)
    if os.path.isfile(fp):
        ct='text/html' if fp.endswith('.html') else 'audio/wav' if fp.endswith('.wav') else 'video/mp4' if fp.endswith('.mp4') else 'application/octet-stream'
        route.fulfill(status=200,body=open(fp,'rb').read(),headers={'content-type':ct})
    else: route.fulfill(status=404,body='no')
def open_page(p,w=1000,h=900):
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    pg=b.new_page(viewport={'width':w,'height':h})
    errs=[]
    pg.on('pageerror',lambda e:errs.append('PAGEERR '+str(e)))
    pg.on('console',lambda m: m.type in('error',) and errs.append(m.text))
    pg.route('**/*',handler)
    pg.goto('http://test.local/index.html')
    pg.evaluate("document.fonts.ready")
    pg.wait_for_timeout(500)
    return b,pg,errs
