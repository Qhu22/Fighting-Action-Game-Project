// index.html 에서 SIM 구간만 뽑아 봇 대 봇 통계 + 결정론 검사
const fs=require('fs');
const src=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
const a=src.indexOf('// ===== SIM-START'),b=src.indexOf('// ===== SIM-END');
const code=src.slice(a,b);
const N=+(process.argv[2]||200000);
const run=new Function(code+`
let S=mkS(),cnt={},cause={},dmgBy={},rounds=0,ultUse=0,ultHit=0,meterAt=[];
for(let n=0;n<${N};n++){step(S,[null,null]);
  for(const e of S.ev){cnt[e.k]=(cnt[e.k]||0)+1;
    if(e.k==='ko'){cause[e.cause]=(cause[e.cause]||0)+1;rounds++;}
    if(e.k==='hit'||e.k==='counter'||e.k==='crush')dmgBy[e.ds?'dash':'normal']=(dmgBy[e.ds?'dash':'normal']||0)+e.dmg;
    if(e.k==='ultFinal')dmgBy.ult=(dmgBy.ult||0)+35;
  }
  for(const f of S.p){if(!isFinite(f.x)||!isFinite(f.y)||!isFinite(f.um))throw 'nan '+n;}
}
const tot=Object.values(dmgBy).reduce((x,y)=>x+y,0);
const share={};for(const k in dmgBy)share[k]=(dmgBy[k]/tot*100).toFixed(1)+'%';
console.log(JSON.stringify(cnt));
console.log('rounds',rounds,'ko cause',JSON.stringify(cause),'wins',S.p.map(f=>f.wins));
console.log('dmg share',JSON.stringify(share));
console.log('ult per round',((cnt.ultStart||0)/rounds).toFixed(2),'ult hit rate',((cnt.ultHit||0)/(cnt.ultStart||1)*100).toFixed(0)+'%','blocked',cnt.ultStart-(cnt.ultHit||0)-(cnt.ultMiss||0));
let A=mkS(),B=mkS();for(let n=0;n<30000;n++){step(A,[null,null]);step(B,[null,null]);}
console.log('det',JSON.stringify(A)===JSON.stringify(B));
`);
run();
