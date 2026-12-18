const fs=require('fs');
const src=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
const code=src.slice(src.indexOf('// ===== SIM-START'),src.indexOf('// ===== SIM-END'));
const T=new Function(code+';return {mkS,step,mkRun,runIn,LESSONS};')();
for(const L of T.LESSONS)L.phases.forEach((P,n)=>{
  const S=T.mkS();(P.setup||L.setup)(S);const caps=[];const R=[T.mkRun(P.p1||L.p1,0,c=>caps.push(c[0]+':'+c[1])),T.mkRun(P.p2||L.p2||[],1)];const out=[];let fr=0;
  for(;fr<900;fr++){T.step(S,[(S,i)=>T.runIn(R[0],S),(S,i)=>T.runIn(R[1],S)]);for(const e of S.ev){R[0].q.push(e);R[1].q.push(e);if(!['land','jump','skid','dashEnd','round','ultSlash'].includes(e.k))out.push(S.fr+':'+e.k+(e.name?'('+e.name+')':'')+(e.cause?'['+e.cause+']':''));}if(R[0].done)break;}
  console.log(L.id,n,P.lab,'frames',fr,'done',R[0].done,'|',out.join(' '));
});
