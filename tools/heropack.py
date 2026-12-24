# 검객 그림 변환: 외부 CC0 도트 시트 → index.html 의 HERO 표
# python3 -I tools/heropack.py <받은 저장소들이 있는 폴더> <player-5 의 player1 폴더> <결과 폴더>
#   결과: hero.json (HERO 표 내용) · pack.png (눈으로 확인하는 장면표, "새 번호/원본 번호")
# 원본·작가·라이선스는 docs/credits.md. M 표가 동작별 장면, SL 은 지울 흰 칼자국 색, CM 은 색 바꾸기
import sys,json,base64,io
from PIL import Image
G=sys.argv[1].rstrip('/')+'/';K=G+'khoitran3172_AFK_20sGames/public/assets/heroes/'
P=sys.argv[2].rstrip('/')+'/'
SRC={
'ryu':(G+'humbertodias_lutro-brawler/assets/images/warrior/Sprites/',162,162,['Idle','Run','Attack1','Attack2','Attack3','Jump','Fall','Take hit','Death']),
'sera':(G+'hbjorn37_fighting-game/images/kenji/',200,200,['Idle','Run','Attack1','Attack2','Jump','Fall','Take hit','Death']),
'muh':(G+'ShaunG219_Fight-N-Chill/img/martialFighter/Sprite/',126,126,['Idle','Run','Attack1','Attack2','Attack3','Going Up','Going Down','Take Hit','Death']),
'haru':(G+'ShaunG219_Fight-N-Chill/img/medievalFighter/Sprites/',135,135,['Idle','Run','Attack1','Attack2','Attack3','Jump','Fall','takeHit','Death']),
'rian':(K+'huntress/',150,150,['idle','run','attack','attack2',G+'alelthomas_2d-jungle-game/img/huntress/jump',G+'alelthomas_2d-jungle-game/img/huntress/fall','hit','death']),
'muk':(G+'hbjorn37_fighting-game/images/samuraiMack/',200,200,['Idle','Run','Attack1','Attack2','Jump','Fall','Take Hit','Death']),
'soya':(P,96,96,['idle-b-e','run-b-e','attack1','attack2','attack3','jump--','deth']),
'gaon':(K+'paladin/',180,180,['idle','run','attack','attack2',G+'D50000_Fighting-Game-2D/image/player1/Jump',G+'D50000_Fighting-Game-2D/image/player1/Fall','hit','death']),
'byeo':(K+'king/',160,111,['idle','run','attack','attack2','hit','death']),
}
def frames(id):
    d,w,h,ns=SRC[id];o=[]
    for n in ns:
        i=Image.open((n if n[0]=='/' else d+n)+'.png').convert('RGBA')
        cw=w
        if id=='soya' and i.height==64:cw=48
        for k in range(i.width//cw):
            c=i.crop((k*cw,0,k*cw+cw,i.height))
            if (cw,i.height)!=(w,h):
                q=Image.new('RGBA',(w,h));q.paste(c,((w-cw)//2,h-i.height));c=q
            if c.getbbox():o.append((n.split('/')[-1]+str(k),c))
    return o
import numpy as np
from PIL import ImageDraw
O=sys.argv[3].rstrip('/')+'/'
TM,TD='ff00f0','ff00e0'  # 실행할 때 팀 색으로 바뀌는 자리
h=lambda s:tuple(int(s[i:i+2],16) for i in(0,2,4))
R=lambda a,n:list(range(a,a+n))
# i 대기 r 달리기 j 오름 f 내림 h 맞음 d 쓰러짐 g 막기 p 패링 c 모으기 w 돌진 준비 D 돌진 · 기술 [준비, 판정, 마무리]
M={
'ryu':dict(i=R(0,10),r=R(10,8),j=R(40,3),f=R(43,3),h=R(46,3),d=R(51,5),g=34,p=33,c=25,w=25,D=39,T=[33,39,39],H=[34,37,39],R=[19,22,23],U=[20,22,23],L=[35,39,39],G=[32,36,39]),
'sera':dict(i=R(0,4),r=R(4,8),j=[20,21],f=[22,23],h=R(24,3),d=R(28,6),g=14,p=15,c=18,w=12,D=16,T=[12,16,16],H=[18,13,16],R=[16,17,18],U=[16,17,18],L=[12,16,16],G=[19,13,14],N=20),
'muh':dict(i=R(0,10),r=R(10,8),j=R(40,3),f=R(43,3),h=R(46,3),d=[57,55,53,51,50,49],g=18,p=19,c=30,w=34,D=24,T=[34,36,37],H=[21,22,24],R=[35,36,38],U=[26,28,30],L=[33,23,24],G=[20,22,24]),
'haru':dict(i=R(0,10),r=R(10,6),j=[29,30],f=[31,32],h=R(33,3),d=[37,39,41,42,43,44],g=20,p=21,c=26,w=24,D=28,T=[25,28,28],H=[16,18,19],R=[20,22,23],U=[21,22,23],L=[26,28,28],G=[26,27,28]),
'rian':dict(i=R(0,8),r=R(8,8),j=[26,27],f=[28,29],h=R(30,3),d=[34,36,37,39,40],g=22,p=20,c=21,w=21,D=9,T=[16,8,12],H=[21,24,25],R=[17,19,20],U=[17,19,20],L=[18,25,25],G=[23,24,25]),
'muk':dict(i=R(0,8),r=R(8,8),j=[28,29],f=[30,31],h=R(32,4),d=[37,38,39,40,41],g=19,p=24,c=22,w=17,D=20,T=[19,20,21],H=[23,20,21],R=[18,20,22],U=[18,20,22],L=[18,20,21],G=[25,20,21]),
'soya':dict(i=R(0,4),r=R(4,8),j=R(37,3),f=[40,41],h=[46,45],d=R(46,6),g=13,p=31,c=12,w=28,D=32,T=[31,33,35],H=[12,16,19],R=[20,24,27],U=[30,14,13],L=[29,18,19],G=[13,17,19]),
'gaon':dict(i=R(0,11),r=R(11,8),j=R(33,3),f=R(36,3),h=[39,41,42],d=[46,47,49,51,52,53],g=46,p=19,c=26,w=26,D=32,T=[28,32,32],H=[21,30,32],R=[31,23,25],U=[31,22,25],L=[28,32,32],G=[27,29,32]),
'byeo':dict(i=R(0,8),r=R(8,8),j=[10,11],f=[14,15],h=R(24,4),d=[29,30,31,32,33],g=16,p=17,c=16,w=20,D=18,T=[20,18,19],H=[17,18,19],R=[20,21,23],U=[21,23,23],L=[17,18,19],G=[16,18,19]),
}
SL={'ryu':'ffffff faffff 2dfff3 f0f7fd f4f7fd f1f7f5 f5f7f5','sera':'ffffff','muh':'fafaff','haru':'ffffff','rian':'f0f0f0 d2d2d2 d6dde1 f9f9f9','muk':'ffffff','soya':'','gaon':'ffffff f6f4f4','byeo':'ffffff'}
TH={'ryu':1,'sera':60,'muh':60,'haru':60,'rian':60,'muk':90,'gaon':190,'byeo':120}
CM={
'ryu':'34374c>TD 334f6c>TM 101511>1d2550 242f21>34458a 1b392b>4a60b0 0b1b16>171c40 112124>242e60 24463f>6480cc 341510>4a3038 411f22>644450 4c252c>7c5a64 2f1618>3a262e a5a69b>b9c6e3 d6dfd8>f4f8ff 8b7c5e>d6a68e 9e8f72>f4d8c6 bcb2c2>b9c6e3',
'sera':'333892>f4eef6 232774>c4b4d0 1d1d39>8a7a98 000334>TD 1f0d60>TM 323243>9a2c4c 1c1c27>6e1c38 08080d>3a1226 171723>4a1830 222232>7a2440',
'muh':'454225>TD 4d5131>TM 5e5a32>TM 56522d>TD b8b1cf>d4d9ea 1a1725>2c2f42 2f2b3a>474c66 181620>262838 181624>262838',
'haru':'313f6c>8a78d0 1f2740>5a4c98 131829>3a3068 4e4e52>54507a 68686c>7a76a8 120b0a>1a1428 040406>120e1e',
'rian':'595818>2f8a8c 554d20>28686a 504128>235658 7e7d4b>4fb4ae 716f17>38a09c 625b3e>3a7c7c 52523a>2f6e6e 18161d>3a3448 26241c>4c4456 34321a>1f5052 553f1a>6a4426',
'muk':'97828a>cfc7b2 beacb3>f4eede 331a19>2a2740 4d2d2c>413d5c 3c1e2b>232036 452432>332f4c 5c3747>565276 4f2a3a>3c3856 341a25>1f1c30 7c5969>7a769c ce2038>TM 8a0b41>TD 442b61>2f2a48 5f4181>5a5480 9e7688>b3aa96 745663>8f8776 9a7686>b3aa96 97828b>cfc7b2 8a767e>a69e8a',
'soya':'','gaon':'883636>TM 713030>TD','byeo':'0f4a7c>TD 17649f>TD 1f7ec1>TM 200f0f>3a1a18 14161f>2a2430 2a030d>5a1018 540015>8c1c24 252a32>463e4c 110d0d>241618'}
def comps(m):
    seen=np.zeros_like(m);out=[];H,W=m.shape
    for y,x in zip(*np.where(m)):
        if seen[y,x]:continue
        st=[(y,x)];seen[y,x]=1;q=[]
        while st:
            a,b=st.pop();q.append((a,b))
            for i in(-1,0,1):
                for j in(-1,0,1):
                    u,v=a+i,b+j
                    if 0<=u<H and 0<=v<W and m[u,v] and not seen[u,v]:seen[u,v]=1;st.append((u,v))
        out.append(q)
    return out
def clean(id,c,atk):
    a=np.asarray(c).copy();op=a[...,3]>99;rgb=a[...,:3].astype(int)
    if id=='ryu' or atk:
        s=np.zeros(op.shape,bool)
        for k in SL[id].split():s|=(np.abs(rgb-np.array(h(k))).sum(-1)<=6)&op
        if id=='ryu' and atk:s|=op&(rgb.min(-1)>=196)&~(np.abs(rgb-np.array(h('d2ddf7'))).sum(-1)<=6)&~(np.abs(rgb-np.array(h('d6dfd8'))).sum(-1)<=6)
        for q in comps(s):
            if len(q)<TH[id]:
                for y,x in q:s[y,x]=False
        a[s]=0;hole=s
        for _ in range(3):
            op=a[...,3]>0;todo=[]
            for y,x in zip(*np.where(hole&~op)):
                if not(0<y<op.shape[0]-1 and 0<x<op.shape[1]-1):continue
                nb=[tuple(p) for p in a[y-1:y+2,x-1:x+2].reshape(-1,4) if p[3]]
                if len(nb)>=5:todo.append((y,x,max(set(nb),key=nb.count)))
            for y,x,p in todo:a[y,x]=p
        cs=sorted(comps(a[...,3]>0),key=len)
        for q in cs[:-1]:
            if len(q)<30:
                for y,x in q:a[y,x]=0
    a[a[...,3]<=99]=0;a[a[...,3]>0,3]=255
    return a
def recol(id,a):
    m={}
    for s in CM[id].split():
        k,v=s.split('>');m[h(k)]=h({'TM':TM,'TD':TD}.get(v,v))
    out=a.copy();op=a[...,3]>0
    for p in {tuple(x) for x in a[op][:,:3]}:
        r,g,b=map(int,p);q=m.get((r,g,b))
        if q is None:
            q=(r,g,b)
            if id=='soya':
                mx=max(q)
                if g>r+25 and mx>90:q=(min(255,int(mx*1.08)),int(mx*.74),int(mx*.34))
                elif mx<120 and r<=g+12:v=mx/80;q=(int(38+52*v),int(44+78*v),int(40+44*v))
            elif id=='gaon' and max(q)-min(q)<40 and max(q)<240:q=(min(255,int(r*1.0)+8),min(255,int(g*1.12)+12),min(255,int(b*1.3)+22))
        out[op&(a[...,:3]==np.array(p)).all(-1)]=(*q,255)
    return out
meta={};prev=[]
for id in SRC:
    F=frames(id);m=M[id];used=[]
    for v in m.values():
        for k in(v if isinstance(v,list) else [v]):
            if k not in used:used.append(k)
    used.sort();b0=F[0][1].getbbox();cells=[]
    for k in used:
        n,c=F[k];at=n.lower().startswith('attack')
        if id=='sera':c=c.transpose(0)
        cells.append(recol(id,clean(id,c,at)))
    if id=='sera':b0=F[0][1].transpose(0).getbbox()
    foot=b0[3];leg=np.where(cells[0][foot-6:foot,:,3].any(0))[0];ax=int((leg.min()+leg.max())//2)
    U=np.any([c[...,3]>0 for c in cells],0);ys=np.where(U.any(1))[0];xs=np.where(U.any(0))[0];y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    w,hh=x1-x0,y1-y0;S=np.concatenate([c[y0:y1,x0:x1] for c in cells],1);im=Image.fromarray(S)
    cols=sorted({tuple(p) for p in S[S[...,3]>0][:,:3]});
    if len(cols)>255:raise SystemExit(id)
    ix={c:i+1 for i,c in enumerate(cols)};P=np.zeros(S.shape[:2],np.uint8)
    for c,i in ix.items():P[(S[...,3]>0)&(S[...,:3]==np.array(c)).all(-1)]=i
    p=Image.fromarray(P,'P');p.putpalette([0,0,0]+[v for c in cols for v in map(int,c)]);bio=io.BytesIO();p.save(bio,'PNG',optimize=True,transparency=0)
    ren={k:i for i,k in enumerate(used)};mm={k:([ren[x] for x in v] if isinstance(v,list) else ren[v]) for k,v in m.items()}
    meta[id]=dict(w=int(w),h=int(hh),x=int(ax-x0),y=int(foot-y0),m=mm,png=base64.b64encode(bio.getvalue()).decode())
    print(id,len(used),(w,hh),'anchor',ax-x0,foot-y0,'cols',len(cols),'bytes',len(bio.getvalue()),'body',b0[3]-b0[1])
    prev.append((id,cells,x0,y0,w,hh,used,ax,foot))
json.dump(meta,open(O+'hero.json','w'))
cw,ch,co=124,96,15;rows=sum((len(p[1])+co-1)//co for p in prev);S=Image.new('RGB',(co*cw,rows*ch),(34,24,58));d=ImageDraw.Draw(S);y=0
for id,cells,x0,y0,w,hh,used,ax,foot in prev:
    for k,c in enumerate(cells):
        a=c.copy();a[(a[...,:3]==np.array(h(TM))).all(-1),:3]=h('3fa8ff');a[(a[...,:3]==np.array(h(TD))).all(-1),:3]=h('1c4f9c')
        q=Image.fromarray(a).crop((ax-62,foot-88,ax+62,foot+8));X,Y=k%co*cw,y+k//co*ch;S.paste(q,(X,Y),q);d.text((X+2,Y),f'{k}/{used[k]}',fill=(255,255,0))
    y+=(len(cells)+co-1)//co*ch
S.save(O+'pack.png');print(S.size)
