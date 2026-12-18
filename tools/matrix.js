const fs=require('fs');
const src=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
const code=src.slice(src.indexOf('// ===== SIM-START'),src.indexOf('// ===== SIM-END'));
const T=new Function(code+';return {mkS,step,C,AIS,CHS};')();
const ids=['ryu','sera','muh','haru','rian'],N=+process.argv[2]||60000,noai=process.argv[3]==='noai';
const PT=JSON.parse(process.env.PT||'{}'),PA=JSON.parse(process.env.PA||'{}');for(const k in PT){Object.assign(T.CHS[k],PT[k]);}for(const k in PA)Object.assign(T.AIS[k],PA[k]);
if(noai){for(const k in T.AIS)T.AIS[k]={rng:110,agg:1};}
const W={},tot={};for(const a of ids){tot[a]=[0,0];}
const ev={};
for(const a of ids)for(const b of ids){let wa=0,wb=0;
  for(const swap of [0,1]){const S=T.mkS(swap?[b,a]:[a,b]);S.seed=1234+ids.indexOf(a)*7+ids.indexOf(b)*13+swap;
    for(let n=0;n<N;n++){T.step(S,[null,null]);for(const e of S.ev){if(e.k==='ko'){const w=S.p[e.i].ch===a&&(swap?e.i===1:e.i===0)?0:1;if(a===b){(swap?e.i===1:e.i===0)?wa++:wb++;}else if(S.p[e.i].ch===a)wa++;else wb++;}
      if(['armor','armorBreak','stance','cntBreak','rparry'].includes(e.k)||(e.k==='hit'&&e.tip)||(e.k==='parry'&&e.shadow)){const key=(e.k==='hit'?'tip':e.k==='parry'?'shadow':e.k);ev[key]=(ev[key]||0)+1;}}}}
  W[a+'-'+b]=wa/(wa+wb||1);if(a!==b){tot[a][0]+=wa;tot[a][1]+=wa+wb;}}
let s='      '+ids.map(x=>x.padStart(6)).join('')+'\n';
for(const a of ids){s+=a.padEnd(6)+ids.map(b=>(a===b?'  -   ':(Math.round(W[a+'-'+b]*100)+'%').padStart(6))).join('')+'   avg '+Math.round(tot[a][0]/tot[a][1]*100)+'%  rounds '+tot[a][1]+'\n';}
console.log(s);console.log('events',JSON.stringify(ev));
