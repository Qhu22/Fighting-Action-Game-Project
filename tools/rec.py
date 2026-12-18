import sys,base64,os,subprocess,shutil,tempfile
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from pw_common import open_page
from playwright.sync_api import sync_playwright
ids=sys.argv[1:]
with sync_playwright() as p:
    b,pg,errs=open_page(p)
    pg.evaluate("document.getElementById('sndB').click();document.getElementById('sndB').click()")
    for i in range(40):
        if pg.evaluate("window.__rec.ready()")>=45: break
        pg.wait_for_timeout(200)
    for lid in ids:
        d=os.path.join(tempfile.gettempdir(),'vid',lid);shutil.rmtree(d,ignore_errors=True);os.makedirs(d)
        pg.evaluate(f"window.__rec.start('{lid}',30)")
        n=0
        while True:
            r=pg.evaluate("window.__rec.frame(.92)")
            open(f'{d}/{n:05d}.jpg','wb').write(base64.b64decode(r['img'].split(',')[1]));n+=1
            if r['done'] or n>4000: break
        wav=base64.b64decode(pg.evaluate("window.__rec.audio()"))
        open(f'{d}/a.wav','wb').write(wav)
        pg.evaluate("window.__rec.stop()")
        out=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','videos',f'{lid}.mp4');os.makedirs(os.path.dirname(out),exist_ok=True)
        cmd=['ffmpeg','-y','-loglevel','error','-framerate','30','-i',f'{d}/%05d.jpg','-i',f'{d}/a.wav','-c:v','libx264','-preset','veryfast','-crf','24','-pix_fmt','yuv420p','-tune','animation',
             '-c:a','aac','-b:a','128k','-shortest','-movflags','+faststart',out]
        subprocess.run(cmd,check=True)
        print(lid,'frames',n,'size',os.path.getsize(out)//1024,'KB',[e for e in errs if '404' not in e][:3],flush=True)
    b.close()
