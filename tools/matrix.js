// 상성 매트릭스: node tools/matrix.js [프레임=200000] [noai]  · IDS=muk,soya 로 일부만 · PT/PA 로 키트/봇 값을 바꿔 실험. 대진을 코어 수만큼 나눠 동시에 돌림
const fs=require('fs'),os=require('os'),W=require('worker_threads'),path=require('path');
const ALL='ryu,sera,muh,haru,rian,muk,soya,gaon,byeo'.split(','),ids=(process.env.IDS||ALL.join()).split(','),N=+process.argv[2]||200000,noai=process.argv[3]==='noai';
if(W.isMainThread){
  const jobs=[];for(const a of ids)for(const b of ids)for(const sw of[0,1])jobs.push([a,b,sw]);
  const res={},ev={},tot={};let live=0;for(const a of ids)tot[a]=[0,0];
  const done=()=>{for(const a of ids)for(const b of ids)if(a!==b){const r=res[a+'-'+b];tot[a][0]+=r[0];tot[a][1]+=r[0]+r[1];}
    let s='      '+ids.map(x=>x.padStart(6)).join('')+'\n';
    for(const a of ids)s+=a.padEnd(6)+ids.map(b=>{const r=res[a+'-'+b];return a===b?'  -   ':(Math.round(r[0]/(r[0]+r[1]||1)*100)+'%').padStart(6);}).join('')+'   avg '+Math.round(tot[a][0]/tot[a][1]*100)+'%  rounds '+tot[a][1]+'\n';
    // 자리·시드가 다른 두 번(a-b, b-a)을 합친 값: 이쪽을 목표(45~56%)와 비교
    s+='\n합산  '+ids.map(x=>x.padStart(6)).join('')+'\n';for(const a of ids)s+=a.padEnd(6)+ids.map(b=>{const p=res[a+'-'+b],q=res[b+'-'+a];return a===b?'  -   ':(Math.round((p[0]+q[1])/(p[0]+p[1]+q[0]+q[1]||1)*100)+'%').padStart(6);}).join('')+'\n';
    console.log(s);console.log('events',JSON.stringify(ev));};
  for(let n=0;n<Math.min(os.cpus().length,jobs.length);n++){live++;const w=new W.Worker(__filename,{argv:process.argv.slice(2)});
    const next=()=>{const j=jobs.pop();w.postMessage(j||null);};
    w.on('message',m=>{const r=res[m.a+'-'+m.b]=res[m.a+'-'+m.b]||[0,0];r[0]+=m.wa;r[1]+=m.wb;for(const k in m.ev)ev[k]=(ev[k]||0)+m.ev[k];next();});
    w.on('error',e=>{throw e;});w.on('exit',()=>{if(--live===0)done();});next();}
}else{
  const src=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
  const T=new Function(src.slice(src.indexOf('// ===== SIM-START'),src.indexOf('// ===== SIM-END'))+';return {mkS,step,C,AIS,CHS};')();
  const PT=JSON.parse(process.env.PT||'{}'),PA=JSON.parse(process.env.PA||'{}');for(const k in PT)Object.assign(T.CHS[k],PT[k]);for(const k in PA)Object.assign(T.AIS[k],PA[k]);
  if(noai)for(const k in T.AIS)T.AIS[k]={rng:110,agg:1};
  const KEEP={armor:1,armorBreak:1,stance:1,cntBreak:1,rparry:1,trapCut:1,inkFade:1,trapParry:1,lampStep:1,lampOut:1,quench:1,volt:1,pay:1,chill:1,shatter:1,shotCut:1};
  W.parentPort.on('message',j=>{if(!j){process.exit(0);}
    const[a,b,sw]=j,S=T.mkS(sw?[b,a]:[a,b]),ev={};let wa=0,wb=0;S.seed=1234+ALL.indexOf(a)*7+ALL.indexOf(b)*13+sw;
    for(let n=0;n<N;n++){T.step(S,[null,null]);for(const e of S.ev){if(e.k==='ko')(sw?e.i===1:e.i===0)?wa++:wb++;
      const key=KEEP[e.k]?e.k:e.k==='hit'&&e.tip?'tip':e.k==='parry'&&e.shadow?'shadow':null;if(key)ev[key]=(ev[key]||0)+1;}}
    W.parentPort.postMessage({a,b,wa,wb,ev});});
}
