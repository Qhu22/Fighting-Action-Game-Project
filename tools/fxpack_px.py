# pixelfx(MIT) 프레임을 명암 4단계 띠로 변환. 사용: python3 -I tools/fxpack_px.py <프레임 폴더> fx  (프레임 폴더 = 원본 렌더러를 돌려 저장한 RGBA .raw + 크기 .json)
import json,io,base64,sys,os
from PIL import Image
S=sys.argv[1].rstrip('/')+'/';O=sys.argv[2]
# 이름:(원본, 고를 장수, 앞에서 쓸 장수, 배율)
T={'blk':('impacts__shield-block',7,7,1),'pry':('impacts__parry',10,5,1),'crit':('impacts__crit-hit',9,5,1),'thun':('lightning__thunderclap',9,6,1),'smash':('melee__hammer-smash',9,7,1)}
J={};rows=[]
for k,(src,n,m,sc) in T.items():
    AT=215 if k in('crit','thun','pry') else 90;j=json.load(open(S+src+'.json'));w,h,N=j['w'],j['h'],j['n'];d=open(S+src+'.raw','rb').read()
    fr=[Image.frombytes('RGBA',(w,h),d[i*w*h*4:(i+1)*w*h*4]) for i in range(N)]
    ok=[i for i,f in enumerate(fr) if sum(f.getchannel('A').histogram()[90:])>40]
    ids=sorted({ok[min(len(ok)-1,int((q/(n-1))**1.35*(len(ok)-1)))] for q in range(n)})[:m];ids=ids[2:] if k=='smash' else ids[3:] if k=='blk' else ids;fr=[fr[i] for i in ids];u=None
    for f in fr:
        b=f.getchannel('A').point(lambda a:255 if a>=AT else 0).getbbox()
        u=b if not u else (min(u[0],b[0]),min(u[1],b[1]),max(u[2],b[2]),max(u[3],b[3]))
    fr=[f.crop(u) for f in fr];w,h=fr[0].size;V={}
    for i,f in enumerate(fr):
        px=f.load()
        for y in range(h):
            for x in range(w):
                r,g,b,a=px[x,y]
                if a>=AT:V[i*w+x,y]=r*.3+g*.59+b*.11
    q=sorted(V.values());c=[q[int(len(q)*z)] for z in(.22,.48,.72)];out=Image.new('LA',(w*len(fr),h))
    for p,L in V.items():out.putpixel(p,((255 if L>=250 else (85 if L>c[0] else 0) if L<=c[1] else 170 if L<=c[2] else 255),255))
    b=io.BytesIO();out.convert('RGBA').quantize(8).save(b,'PNG',optimize=True);open(f'{O}/{k}.png','wb').write(b.getvalue())
    J[k]=[w,len(fr),base64.b64encode(b.getvalue()).decode(),h];print(k,w,h,len(fr),ids,len(b.getvalue()));rows.append(out.convert('RGBA'))
json.dump(J,open(S+'../fx2.json','w'))
W=Image.new('RGB',(max(r.width for r in rows),sum(r.height+4 for r in rows)),(40,28,62));y=0
for r in rows:W.paste(r,(0,y),r);y+=r.height+4
W.save(S+'../fx2.png')
