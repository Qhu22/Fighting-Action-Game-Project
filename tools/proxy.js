const fs=require('fs');
const src=process.argv[2]||require('path').join(__dirname,'..','index.html');
const code=fs.readFileSync(src,'utf8');const c2=code.slice(code.indexOf('// ===== SIM-START'),code.indexOf('// ===== SIM-END'));
const T=new Function(c2+';return {mkS,step,C};')();
const lv=JSON.parse(process.argv[3]||'[["입문",0.05],["쉬움",0.15],["보통",0.3],["어려움",0.5],["고수",0.72]]');
for(const [nm,k] of lv){T.C.bot=k;let atk=0,par=0,hits=0,cmb=[],cur=0,rounds=0,pw=0,frames=0,dmgTaken=0;
 for(let seed=0;seed<6;seed++){const S=T.mkS(['ryu','ryu']);S.seed=100+seed;let cd=0,rs=1;
  const human=(S)=>{const f=S.p[0],o=S.p[1],d=o.x-f.x,ad=Math.abs(d),tw=Math.sign(d)||1;rs=(rs*1103515245+12345)&0x7fffffff;const q=rs/0x7fffffff;
    if(f.st!=='idle'&&f.st!=='run')return{dx:0,dy:0,b:0};
    if(cd>0){cd--;return{dx:ad>100?tw:0,dy:0,b:0};}
    if(ad<110){cd=35+(q*50|0);atk++;return{dx:q<.5?tw:0,dy:q>.8?1:0,b:q<.85?1:2};}
    return{dx:tw,dy:0,b:0};};
  for(let n=0;n<60000;n++){T.step(S,[human,null]);frames++;for(const e of S.ev){if(e.k==='parry'&&e.i===1)par++;if((e.k==='hit'||e.k==='counter')&&e.i===1){hits++;dmgTaken+=e.dmg;if(e.n===1){if(cur)cmb.push(cur);cur=1;}else cur=e.n;}if(e.k==='ko'){rounds++;if(e.i===0)pw++;}}}}
 if(cur)cmb.push(cur);const avg=cmb.reduce((a,b)=>a+b,0)/cmb.length;
 console.log(nm.padEnd(4),'패링',Math.round(par/atk*100)+'%','평균콤보',avg.toFixed(2),'최대',Math.max(...cmb),'4타+',Math.round(cmb.filter(x=>x>=4).length/cmb.length*100)+'%','분당 받은 피해',Math.round(dmgTaken/(frames/3600)),'프록시 승률',Math.round(pw/rounds*100)+'%');}
