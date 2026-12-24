const fs=require('fs');
const src=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
const code=src.slice(src.indexOf('// ===== SIM-START'),src.indexOf('// ===== SIM-END'));
const T=new Function(code+';return {mkS,step,C};')();
function run(ch,vs,route,dist){const S=T.mkS([ch,vs]);S.p[0].x=400;S.p[1].x=400+dist;S.p[1].face=-1;let k=0,prev=0,maxn=0,dmg=0;
 const atk=(S)=>{const f=S.p[0];if(k>=route.length)return{dx:0,dy:0,b:0};
  const ready=k===0?f.st==='idle':((f.st==='atk'&&f.lh&&f.t>f.su+1)||(f.st==='air'&&route[k][2]===1));
  if(ready){const r=route[k];if(prev&r[2]){prev=0;return{dx:0,dy:0,b:0};}k++;prev=r[2];return{dx:r[0],dy:r[1],b:r[2]};}prev=0;return{dx:0,dy:0,b:0};};
 for(let n=0;n<400;n++){T.step(S,[atk,()=>({dx:0,dy:0,b:0})]);for(const e of S.ev)if(e.k==='hit'&&e.i===0){maxn=Math.max(maxn,e.n);if(e.n>=1)dmg+=e.dmg;}}
 return {hits:maxn,dmg,pct:Math.round(dmg/S.p[1].hpM*100)};}
const R7=[[0,0,1],[0,1,1],[1,0,1],[0,-1,1],[0,0,8],[0,-1,1],[1,0,1],[0,0,1]];
for(const ch of ['std','ryu','sera','muh','haru','rian','muk','soya','gaon','byeo'])console.log(ch.padEnd(5),'vs 표준 7연타 경로',JSON.stringify(run(ch,'std',R7,70)), ' vs 무혁',JSON.stringify(run(ch,'muh',R7,70)));
const RH=[[0,0,1],[0,0,1],[0,1,1],[0,1,1],[1,0,1],[1,0,1],[0,-1,1],[0,0,8],[0,-1,1],[1,0,1],[0,0,1],[0,0,1]];
console.log('haru 재사용 경로',JSON.stringify(run('haru','std',RH,60)));
