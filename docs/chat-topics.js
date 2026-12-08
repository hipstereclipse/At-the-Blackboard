"use strict";

// Rank against the actual 110 lecture passages. Rare course vocabulary carries more weight.
const chatTopics=(()=>{
 const stop=new Set(("about again also another answer are back because before being both can change could does down each example explain first from give goes have here into just keep know like look make more much must need only other over part physical picture problem question same shall should show since some take than that their them then there these they thing this those through turn two use using want what when where which while why will with would your").split(" "));
 const aliases={gauss:"gaussian",gausses:"gaussian",amperian:"ampere",amperes:"ampere",polarisation:"polarization",magnetisation:"magnetization",spherical:"sphere",radii:"radius",radial:"radius",densities:"density"};
 function words(text){
  const tokens=String(text||"").normalize("NFKD").toLowerCase().replace(/[\u0300-\u036f]/g,"").match(/[a-z]{3,}/g)||[];
  return new Set(tokens.filter(w=>!stop.has(w)).map(w=>aliases[w] || (w.length>4 && w.endsWith("s")&&!w.endsWith("ss")?w.slice(0,-1):w)));
 }
 let passages,weights;
 function build(){
  if(passages)return;
  passages=new Map();const frequency=new Map();
  for(const [id,boards] of Object.entries(lectureBoards))boards.forEach(([title,notes],i)=>{
   const key=id+"/"+lectureStages[i],terms=words([title,notes,recordedVoice[key]?.text].join(" "));
   passages.set(key,terms);for(const t of terms)frequency.set(t,(frequency.get(t)||0)+1);
  });
  weights=new Map([...frequency].map(([t,n])=>[t,Math.log((passages.size+1)/(n+1))]));
 }
 function tags(row){
  build();const supplied=(Array.isArray(row.tags)?row.tags:[]).filter(s=>typeof s==="string"&&s.trim()).map(s=>s.trim().slice(0,64)).slice(0,6);
  if(supplied.length)return supplied;
  return [...words([row.topic,row.question,row.board?.title].join(" "))].filter(t=>weights.has(t)).sort((a,b)=>weights.get(b)-weights.get(a)).slice(0,4);
 }
 function score(row,ctx){
  build();if(row.lesson===ctx.lesson && row.section===ctx.section)return 100;
  const passage=passages.get(ctx.lesson+"/"+ctx.phase)||words([ctx.problem,ctx.section,ctx.skill].join(" "));
  const keywords=words([row.topic,row.question,...tags(row)].join(" "));
  const matched=[...keywords].filter(t=>passage.has(t) && (weights.get(t)||0)>1.2);
  if(matched.length<2)return 0;
  return matched.reduce((n,t)=>n+weights.get(t),0)+(row.lesson===ctx.lesson?1:0);
 }
 return {tags,score};
})();
