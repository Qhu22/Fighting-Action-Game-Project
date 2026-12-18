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
