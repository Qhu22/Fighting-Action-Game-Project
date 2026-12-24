const fs=require('fs');
const src=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
const code=src.slice(src.indexOf('// ===== SIM-START'),src.indexOf('// ===== SIM-END'));
const T=new Function(code+';return {mkS,step,C,KIT:kitOf};')();
const Z={dx:0,dy:0,b:0};
function scen(chs,x0,x1,seq0,seq1,frames,label){const S=T.mkS(chs);S.p[0].x=x0;S.p[1].x=x1;S.p[0].face=Math.sign(x1-x0);S.p[1].face=-S.p[0].face;
  const log=[];const mk=seq=>{const q=seq.slice();return(S,i)=>{const f=S.fr;for(const e of q)if(e[0]===f)return e[1];return Z;}};
  const a=mk(seq0),b=mk(seq1);for(let n=0;n<frames;n++){T.step(S,[a,b]);for(const e of S.ev)if(!['land','jump','skid','dash','dashEnd'].includes(e.k))log.push(S.fr+':'+e.k+(e.i!==undefined?'@'+e.i:'')+(e.dmg?'('+e.dmg+')':'')+(e.tip?'[TIP]':'')+(e.name?' '+e.name:''));}
  console.log(label.padEnd(30),'|',log.join(' · '),'| hp',S.p.map(f=>f.hp+'/'+f.hpM).join(' '));}
const F=(dx,dy,b)=>({dx,dy,b});
// 1 armor: 무혁 산붕격(→K) at f2, 류진 jab at f4
scen(['muh','ryu'],500,570,[[2,F(1,0,2)]],[[4,F(0,0,1)]],60,'1 무혁 아머 vs 약공격');
// 2 multi-hit breaks armor: 하루 영쇄 vs 무혁 산붕격
scen(['haru','muh'],500,600,[[2,F(1,0,2)]],[[2,F(-1,0,2)]],70,'2 하루 영쇄 vs 무혁 산붕격');
// 3 tip/dead zone
for(const d of [40,90,150,175])scen(['rian','std'],500,500+d,[[2,F(0,0,1)]],[],40,'3 리안 찌르기 거리 '+d);
// 4 stance counter / crush
scen(['sera','ryu'],500,590,[[2,F(0,0,2)]],[[6,F(-1,0,1)]],70,'4a 세라 태세 vs 옆베기');
const hold=[];for(let f=3;f<40;f++)hold.push([f,F(0,0,1)]);
scen(['sera','ryu'],500,590,[[38,F(0,0,2)]],hold,90,'4b 세라 태세 vs 강베기');
// 5 shadow parry: 하루 neutral parry vs 류진 jab
scen(['haru','ryu'],500,580,[[6,F(0,0,4)]],[[4,F(0,0,1)]],40,'5 하루 패링 → 그림자 흘리기');
{const S=T.mkS(['haru','ryu']);S.p[0].x=500;S.p[1].x=580;S.p[1].face=-1;for(let n=0;n<30;n++){T.step(S,[(S)=>S.fr===6?F(0,0,4):Z,(S)=>S.fr===4?F(0,0,1):Z]);}console.log('5x 흘리기 후 위치 하루',Math.round(S.p[0].x),'류진',Math.round(S.p[1].x),'하루 방향',S.p[0].face);}
// ===== v2.4 새 검객 넷 =====
const FAIL=[],ok=(n,c,x)=>{console.log((c?'  ok  ':' FAIL ')+n+(x!==undefined?' → '+x:''));if(!c)FAIL.push(n);};
// 대본: {프레임:입력}, 이벤트를 모아 돌려줌
function play(chs,x0,x1,s0,s1,n,init){const S=T.mkS(chs);S.p[0].x=S.p[0].px=x0;S.p[1].x=S.p[1].px=x1;S.p[0].face=Math.sign(x1-x0);S.p[1].face=-S.p[0].face;if(init)init(S);const ev=[],w=s=>typeof s==='function'?s:S=>s[S.fr]||Z;
  for(let k=0;k<n;k++){T.step(S,[w(s0),w(s1)]);for(const e of S.ev)ev.push(Object.assign({fr:S.fr},e));}return{S,ev,of:(k,i)=>ev.filter(e=>e.k===k&&(i==null||e.i===i))};}
const J=F(0,0,1),Kk=F(0,0,2),L=F(0,0,4),U=F(0,0,32);
{// 6 묵하: 먹자국은 늦게 베고, 주인이 맞으면 지워지고, 최대 둘
 let r=play(['muk','std'],400,518,{2:Kk},{},90);ok('6a 먹점 — 한 박자 늦게 벰',r.of('put',0).length===1&&r.of('hit',0).length===1&&r.of('hit',0)[0].fr-r.of('put',0)[0].fr>=40,r.of('put',0)[0].fr+'F에 걸고 '+r.of('hit',0)[0].fr+'F에 벰');
 r=play(['muk','std'],400,460,{2:Kk},{22:J},90);ok('6b 주인이 맞으면 지워짐',r.of('inkFade',0).length===1&&r.of('hit',0).length===0);
 r=play(['muk','std'],300,1100,{2:Kk,32:Kk,62:Kk},{},75);ok('6c 동시에 최대 둘',r.S.ent.length<=2,r.S.ent.length);
 r=play(['muk','std'],400,518,{2:Kk},{50:L,52:L},90);ok('6d 먹자국도 패링 가능',r.of('trapParry',1).length+r.of('guard',1).length>=1&&r.of('hit',0).length===0);}
{// 7 소야: 걸기 → 옮겨 타기 / 터뜨리기 / 상대가 베면 꺼짐
 let r=play(['soya','std'],400,640,{2:Kk,40:Kk},{},90);const st=r.of('lampStep',0)[0];ok('7a 등불로 옮겨 탐',st&&Math.abs(st.x-570)<8,st&&Math.round(st.x0)+' → '+Math.round(st.x));ok('7a 옮겨 타며 벰',r.of('hit',0).length===1);
 r=play(['soya','std'],400,600,{2:Kk,40:F(0,1,2)},{},90);ok('7b 심지 터뜨리기로 띄움',r.of('hit',0).length===1&&/파열/.test(r.of('hit',0)[0].name)&&r.S.p[0].lamp===0);
 r=play(['soya','std'],400,640,{2:Kk},{40:F(-1,0,1)},80);ok('7c 상대가 등불을 베어 끔',r.of('lampOut',0).some(e=>e.cut)&&r.S.p[0].lamp===0);
 r=play(['soya','std'],300,1100,{2:Kk},{},560);ok('7d 8초 뒤 저절로 꺼짐',r.of('lampOut',0).length===1);}
{// 8 가온: 서리 세 겹 → 파쇄, 겹마다 느려짐, 저절로 녹음
 const q=n=>play(['gaon','std'],500,580,{2:F(1,0,2)},{},60,S=>{S.p[1].cl=n;S.p[1].clT=240;}),h=[0,2,3].map(q),d=h.map(r=>(r.of('hit',0)[0]||{}).dmg);
 ok('8a 서리 기술이 한 겹 쌓음',h[0].S.p[1].cl===1&&h[1].S.p[1].cl===3);ok('8b 세 겹에서 맞히면 파쇄(1.5배, 서리 0)',h[2].of('shatter',0).length===1&&h[2].S.p[1].cl===0&&d[2]>d[0]*1.3,d.join(' · '));
 const w=n=>{const r=play(['gaon','std'],200,600,{},()=>F(1,0,0),40,S=>{S.p[1].cl=n;S.p[1].clT=900;});return r.S.p[1].x-600;};ok('8c 세 겹이면 걸음이 느려짐',w(3)<w(0)*.75,Math.round(w(0))+' → '+Math.round(w(3)));
 const m=play(['gaon','std'],200,1100,{},{},620,S=>{S.p[1].cl=3;S.p[1].clT=240;});ok('8d 저절로 녹음',m.S.p[1].cl===0);
 const t=play(['gaon','std'],400,538,{2:F(0,1,2)},{},60);ok('8e 얼음 가시는 늦게 솟음',t.of('hit',0).length===1&&t.of('hit',0)[0].fr-t.of('put',0)[0].fr>=13);}
{// 9 벼리: 불씨 셋 → 업화, 화상
 const r=play(['byeo','std'],300,1000,{2:Kk,50:Kk,100:Kk},{},140);ok('9a 불씨 셋',r.S.p[0].ht===3);
 const q=n=>play(['byeo','std'],500,580,{2:F(1,0,2)},{},60,S=>{S.p[0].ht=n;S.p[0].hT=400;}),h=[0,1,2,3].map(n=>q(n)),d=h.map(r=>(r.of('hit',0)[0]||{}).dmg);
 ok('9b 불씨가 많을수록 세짐',d[0]<d[1]&&d[1]<d[2]&&d[2]<d[3],d.join(' < '));ok('9c 맞히면 불씨를 다 쓰고 화상이 남음',h[3].S.p[0].ht===0&&h[3].S.p[1].bn>0,h[3].S.p[1].bn);
 const p=n=>play(['byeo','std'],500,580,{2:F(1,0,2)},{10:L},60,S=>{S.p[0].ht=n;S.p[0].hT=400;});ok('9d 업화는 패링을 깸, 불씨가 없으면 패링됨',p(3).of('crush',0).length===1&&p(0).of('parry',1).length===1);
 const b=play(['byeo','std'],200,1100,{},{},200,S=>{S.p[1].hp=3;S.p[1].bn=8;S.p[1].bnT=24;});ok('9e 화상으로는 쓰러지지 않음',b.S.p[1].hp===1&&b.of('ko').length===0);}
{// 11 기존 검객의 새 규칙
 let r=play(['ryu','std'],400,560,{2:F(1,0,16)},{},60);ok('11a 류진: 질풍참이 맞으면 축전',r.S.p[0].el===1);
 r=play(['ryu','std'],300,900,{2:Kk},{},80,S=>{S.p[0].el=3;});ok('11b 류진: 축전 셋이면 상대 자리에 낙뢰',r.of('hit',0).length===1&&r.S.p[0].el===0&&r.of('put',0)[0].x>880,(r.of('hit',0)[0]||{}).name);
 r=play(['ryu','std'],300,900,{2:Kk},S=>S.fr>4?F(-1,0,0):Z,80,S=>{S.p[0].el=3;});ok('11c 류진: 낙뢰는 걸어서 피할 수 있음',r.of('hit',0).length===0);
 r=play(['sera','std'],500,590,{2:Kk},{6:F(-1,0,1)},40);ok('11d 세라: 반격하면 달빛',r.S.p[0].mn>0,r.S.p[0].mn);
 r=play(['sera','std'],400,560,{2:F(1,0,2)},{},50,S=>{S.p[0].mn=100;});ok('11e 세라: 달빛 동안 →K = 발도',r.of('hit',0).length===1&&/월광/.test(r.of('hit',0)[0].name)&&r.S.p[0].mn===0);
 r=play(['muh','std'],500,570,{2:F(1,0,2)},{4:J},12);ok('11f 무혁: 버티면 되갚음',r.S.p[0].gi===1);
 r=play(['muh','std'],400,570,{2:F(0,1,2)},{},60);ok('11g 무혁: 지진파가 멀리 닿음',r.of('hit',0).some(e=>e.name==='지진파'));
 r=play(['haru','std'],500,545,{2:F(0,1,2)},{},80);ok('11h 하루: 그림자가 늦게 벰',r.of('hit',0).length===1&&r.of('hit',0)[0].name==='그림자 베기'&&r.S.p[0].x<490);
 r=play(['rian','std'],300,800,{2:Kk},{},80);ok('11i 리안: 멀면 투창',r.of('hit',0).length===1&&r.of('hit',0)[0].name==='투창');
 r=play(['rian','std'],300,800,{2:Kk},S=>S.ent.some(e=>e.k==='shot'&&S.p[1].x-e.x<250)?F(-1,0,1):Z,80);ok('11j 리안: 투창을 쳐 낼 수 있음',r.of('shotCut',0).length===1&&r.of('hit',0).length===0);
 r=play(['rian','std'],500,580,{2:Kk},{},60);ok('11k 리안: 가까우면 창막',r.of('put',0).length===0&&r.of('hit',0).length>=1);}
{// 10 필살 넷: 합계 35, 헛침·가드 정상
 for(const id of ['muk','soya','gaon','byeo']){const D=id==='soya'?300:240;
  const r=play([id,'std'],400,400+D,{2:U},{},420,S=>{S.p[0].um=100;});const hp=120-r.S.p[1].hp;ok('10 '+T.KIT(id).ULT.n+' 합계 35',hp===35&&r.of('ultFinal',0).length===1,hp+' · '+r.of('ultSlash',0).length+'타');
  const g=play([id,'std'],400,400+D,{2:U},S=>S.fr>30?L:Z,300,S=>{S.p[0].um=100;});ok('10 '+T.KIT(id).ULT.n+' 가드',g.of('ultHit',0).length===0&&g.S.p[1].hp>=100,120-g.S.p[1].hp);
  const m=play([id,'std'],200,1200,{2:U},{},300,S=>{S.p[0].um=100;});ok('10 '+T.KIT(id).ULT.n+' 헛침 뒤 복귀',m.of('ultMiss',0).length===1&&m.S.p[0].st==='idle');}}
console.log(FAIL.length?'FAIL '+FAIL.length+': '+FAIL.join(', '):'mech all ok');
