# 외부 CC0 이펙트를 게임용 띠 그림으로 변환: 도트 크기 축소 → 명암 4단계 → 가로 띠 PNG
# 원본 출처와 라이선스는 docs/credits.md. 사용: python3 tools/fxpack.py <원본 폴더> → fx/*.png, <원본 폴더>/fx.json(base64)
import sys,glob,re,json,base64,io,os
from PIL import Image
S=sys.argv[1].rstrip('/')+'/';O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','fx');os.makedirs(O,exist_ok=True)
nk=lambda p:[int(x) for x in re.findall(r'\d+',p)]
def grid(p,w,h):
    im=Image.open(p).convert('RGBA');return [im.crop((x,y,x+w,y+h)) for y in range(0,im.height-h+1,h) for x in range(0,im.width-w+1,w)]
def files(g):return [Image.open(p).convert('RGBA') for p in sorted(glob.glob(g),key=nk)]
def pick(f,n):
    f=[q for q in f if q.getchannel('A').point(lambda a:255 if a>40 else 0).getbbox()];n=min(n,len(f));return [f[int(j*len(f)/n)] for j in range(n)]
G=S+'cand/gothicvania-magic-pack-9/x/Magic Pack 9 files/sprites/'
sp=Image.open(S+'cand/spark-effect/spark_sprite_strip9_0.png').convert('RGBA')
fb=files(G+'FireBomb/*.png')
# 이름: (프레임들, 결과 크기, 원본에서 자를 가운데 정사각형)
T={'hit':(pick(grid(S+'cand/hit-animation-frame-by-frame/hit%20-%20yellow.png',1024,1024)[3:],10),88,640),
 'spk':([sp.crop((i*32,0,i*32+32,32)) for i in range(9)],32,32),
 'rad':(pick(grid(S+'cand/radial-lightning-effect/pixelated_tilesheet.png',64,64),8),64,64),
 'zap':(files(G+'spark/*.png')[:7],32,32),
 'blast':(fb[7:15],64,64),
 'spike':([q.crop((-16,32,80,128)) for q in files(G+'Lightning/*.png')[5:]],96,96),
 'wheel':(pick(grid(S+'pack/6.png',100,100),13),56,56),
 'fring':(pick(grid(S+'pack/7.png',100,100),10),48,48),
 'ring':(pick(grid(S+'pack/10.png',100,100),10),48,48)}
J={}
for k,(fr,z,cr) in T.items():
    out=Image.new('LA',(z*len(fr),z));V={}
    for i,f in enumerate(fr):
        x=(f.width-cr)//2;y=(f.height-cr)//2;f=f.crop((x,y,x+cr,y+cr))
        if cr!=z:f=f.resize((z,z),Image.BOX)
        for yy in range(z):
            for xx in range(z):
                r,g,b,a=f.getpixel((xx,yy))
                if a>=(70 if cr!=z else 90):V[i*z+xx,yy]=(r*.3+g*.59+b*.11)*(min(1,a/200) if cr!=z else 1)
    # 팩마다 색이 달라 밝기 분포(하위 22·48·72%)로 네 단계를 나눔
    q=sorted(V.values());c=[q[int(len(q)*u)] for u in(.22,.48,.72)];flat=q[-1]-q[0]<40
    for p,L in V.items():out.putpixel(p,(255 if flat or L>=250 else (85 if L>c[0] else 0) if L<=c[1] else 170 if L<=c[2] else 255,255))
    b=io.BytesIO();out.convert('RGBA').quantize(8).save(b,'PNG',optimize=True);d=b.getvalue();open(f'{O}/{k}.png','wb').write(d)
    J[k]=[z,len(fr),base64.b64encode(d).decode()];print(k,z,len(fr),len(d))
json.dump(J,open(S+'fx.json','w'))
W=Image.new('RGB',(1300,len(J)*100),(40,28,62))
for r,(k,(z,n,_)) in enumerate(J.items()):
    im=Image.open(f'{O}/{k}.png').convert('RGBA')
    for i in range(n):q=im.crop((i*z,0,i*z+z,z));W.paste(q,(i*98,r*100),q)
W.save(S+'fxsheet.png')
