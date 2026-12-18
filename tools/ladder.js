const fs=require('fs');
const src=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
const code=src.slice(src.indexOf('// ===== SIM-START'),src.indexOf('// ===== SIM-END'));
const T=new Function(code+';return {mkS,step};')();
const lv=[['입문',.05],['쉬움',.15],['보통',.3],['어려움',.5],['고수',.72]];
// 각 난이도 봇 vs 옛 '보통'에 해당하는 고정 기준(0.3)… 대신 인접 단계끼리 승률
for(let a=0;a<lv.length;a++){let line=lv[a][0].padEnd(4)+' vs: ';for(let b=0;b<lv.length;b++){let wa=0,t=0;for(const sw of[0,1]){const S=T.mkS(['ryu','ryu']);S.bot[sw?1:0].sk=lv[a][1];S.bot[sw?0:1].sk=lv[b][1];S.seed=7+a*3+b+sw*11;
  for(let n=0;n<120000;n++){T.step(S,[null,null]);for(const e of S.ev)if(e.k==='ko'){t++;if((e.i===0)!==!!sw)wa++;}}}line+=lv[b][0]+' '+Math.round(wa/t*100)+'%  ';}console.log(line);}
