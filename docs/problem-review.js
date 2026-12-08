"use strict";
// Each sentence names a row. Each selected index refers to one complete form
// in that row, in reading order. Additional rows remain available for inspection.
const problemReviews = {
 "4.20":{sequence:"r r geom vol D V",focus:{1:"r",2:"R"},use:{geom:[],r:[0],vol:[1],D:[1,2],V:[2,4],q:[0],rho:[0,3],area:[2],eps:[1]}},
 "4.36":{sequence:"q q P rb sb",use:{q:[],P:[2,3],rb:[0,2],sb:[0],Qf:[0,1,2],coef:[2],delta:[0,1],eps:[1]}},
 "4.24":{sequence:"geom geom geom angle V E",focus:{1:"a",2:"b"},use:{geom:[],angle:[0],V:[2],E:[1,13,14],coef:[0,1],coeff:[0],sf:[1]}},
 "4.21":{sequence:"sig sig D V C",use:{sig:[1,2],D:[1,3],V:[2],C:[0,2],E:[6],area:[3],eps:[1]}},
 "4.22":{sequence:"E E P chi E",use:{E:[8,10],P:[0,3],chi:[0,1,2],sb:[0]}},
 "4.26":{sequence:"q q density U U",use:{q:[1],density:[1],U:[7,8],E:[3],D:[2],area:[2],eps:[1]}},
 "4.13":{sequence:"P P sb E E",use:{P:[0],sb:[0],E:[8,11],rb:[0],dir:[0]}},
 "4.15":{sequence:"geom geom geom sb rb Qf",focus:{1:"a",2:"b"},use:{geom:[],sb:[0,2],rb:[0,1],Qf:[1],kconst:[0],area:[2]}},
 "4.27":{sequence:"P P E density U",use:{P:[0],E:[9],density:[0],U:[9,10],sb:[0]}},
 "4.30":{sequence:"p p U U F",use:{p:[0],U:[1],F:[2,3],E:[1]}},
 "4.35":{sequence:"geom xyz geom D P rb",focus:{1:"x",2:"d"},use:{xyz:[],geom:[],D:[1,4],P:[2],rb:[0,3,4,5],V:[2],eps:[1],sb:[0]}},
 "4.38":{sequence:"p p angle V V coeff",focus:{1:"p",2:"θ"},use:{p:[0],V:[3,6,7],coeff:[1],angle:[0],sf:[1],eps:[1]}},
 "4.40":{sequence:"V geom V V E sf",focus:{1:"R",2:"V₀"},use:{geom:[],V:[5],E:[1],sf:[1,2],eps:[1],r:[0]}},
 "4.42":{sequence:"p p alpha P local",use:{p:[3],alpha:[0,1],P:[1,3],local:[0],num:[0],chi:[3]}},
 "5.14":{sequence:"r r geom I B B",focus:{1:"s",2:"a"},use:{geom:[],r:[1],I:[1],B:[4,9],J:[3],area:[1]}},
 "5.15":{sequence:"J J I B B",use:{J:[3],I:[1],B:[10],geom:[1]}},
 "5.18":{sequence:"sig sig v K B stress",focus:{1:"σ",2:"v"},use:{v:[],sig:[0],K:[0],B:[11],stress:[0,1,2],small:[0]}},
 "5.16":{sequence:"mass q mass rc period drift",focus:{1:"q",2:"m"},use:{q:[],mass:[0],rc:[0,1],period:[2],drift:[1],omega:[1],acc:[1],F:[0]}},
 "5.37":{sequence:"I I geom area moment B",focus:{1:"I",2:"R"},use:{geom:[],I:[0],area:[0,1],moment:[0],B:[3,5,8],r:[0,3],small:[1]}},
 "5.39":{sequence:"omega omega angle period I moment",focus:{1:"ω",2:"θ"},use:{omega:[0],period:[0],I:[0,4],moment:[0,3,4],area:[1],r:[2],sig:[0],angle:[0]}},
 "5.41":{sequence:"r r B ang wire",use:{r:[1],B:[4],ang:[0,1],wire:[0,1,2,3],pm:[0,1],F:[0],v:[0]}},
 "5.50":{sequence:"geom geom geom B geom geom",focus:{1:"R",2:"d"},use:{geom:[2],B:[5,12,13],I:[0],r:[3]}}
};
// Setup sketches are on pages 3–4. A part index selects one equation where
// a sketch covers several experiments or gives multiple equations on one line.
const reviewSetups = {
 "4.20":[[3,"Count the filled volume","sph",1],[4,"Apply Gauss’s law","sph",0],[5,"Add both voltage rises","sV"]],
 "4.36":[[1,"Count the free bead","centralQ",0],[2,"Convert displacement to field","centralQ",1],[3,"Count the central bound charge",String.raw`Q_{b,0}=-(1-1/k)q`],[4,"Balance it on the outer wall",String.raw`Q_{b,R}=(1-1/k)q`]],
 "4.24":[[3,"Choose the angular mode","shell"],[4,"Hold the metal at one voltage",String.raw`Aa+B/a^2=0`],[5,"Take both voltage slopes","comp"]],
 "4.21":[[1,"Enclose the line charge","coD",0],[3,"Split the radial integral","coV"],[4,"Divide charge per length by the drop","coD",1]],
 "4.22":[[1,"Add the two fields","pol",0],[2,"Apply the material response","pol",1],[4,"Eliminate polarization",String.raw`E_{\rm in}=\frac{2E_0}{2+\chi_e}=\frac{2E_0}{1+k}`]],
 "4.26":[[1,"Hold free charge fixed",String.raw`D_r=Q/(4\pi r^2)\quad(r>a)`],[2,"Weight each shell by its energy density",String.raw`dW=\tfrac12 E_rD_r\,4\pi r^2dr`],[3,"Check by charging the core","sW"]],
 "4.13":[[1,"Use uniform polarization","uniform",0],[2,"Project onto the wall normal","uniform",1],[4,"Sum the surface charge field","ucyl",0]],
 "4.15":[[1,"Set the radial polarization","source",0],[3,"Use each wall’s outward normal","sides"],[4,"Take the bulk divergence","source",1],[5,"Add both walls and the bulk",String.raw`Q_b=4\pi a^2\sigma_b(a)+4\pi b^2\sigma_b(b)+\int_a^b4\pi r^2\rho_b\,dr=0`]],
 "4.27":[[1,"Identify the exposed charge","uniform",1],[2,"Use the sphere’s internal field","uniform",2],[3,"Add energy inside and outside","uExtra",0]],
 "4.30":[[2,"Keep the fixed dipole’s orientation","potential",0],[3,"Use opposite directions",String.raw`U=+p|E|\quad(\mathbf p\uparrow,\ \mathbf E\downarrow)`],[4,"Differentiate toward the wider gap","potential",1]],
 "4.35":[[1,"Assign each slice its permittivity","grade",0],[3,"Convert constant displacement to local field","grade",1],[4,"Recover the local polarization",String.raw`P_x=D_x-\epsilon_0 E_x`],[5,"Find the bulk charge","gradeV",1]],
 "4.38":[[1,"Keep both interior terms","centralp",0],[3,"Allow an exterior dipole","centralp",1],[5,"Read off the effective moment",String.raw`p_{\rm eff}=4\pi\epsilon_0 C`]],
 "4.40":[[1,"Hold the metal at the given voltage","seam",0],[4,"Project the field onto the plane normal","seam",2],[5,"Use the local permittivity on each half","seamQ"]],
 "4.42":[[1,"Induce one atomic dipole",String.raw`p=\alpha E_{\rm loc}`],[3,"Sum the atomic moments","uExtra",1],[4,"Apply the cavity correction","ucyl",1]],
 "5.14":[[3,"Sum the current crossing the disk","wireI"],[4,"Integrate around its rim","wire"],[5,"Check a loop inside a surface current",String.raw`I_{\rm enc}=0\ \Rightarrow\ B_\phi=0\quad(s<a)`]],
 "5.15":[[1,"Use a rectangle centered on the midplane",String.raw`A_{\rm current}=2\ell\min(|z|,a)`],[2,"Count both long legs","slab"],[3,"Restore the sign on each side","slabdir"]],
 "5.18":[[3,"Convert moving charge into current","plate",0],[4,"Add the fields in the gap","plate",1],[5,"Use the other sheet for pressure","force",0]],
 "5.16":[[3,"Find the curvature radius","arc",1],[4,"Time one semicircle","drift",1],[5,"Divide advance by elapsed time","drift",2]],
 "5.37":[[3,"Use the loop area",String.raw`A=\pi R^2`],[4,"Set the moment with the current","coil",1],[5,"Compare the exact axial field","coil",0]],
 "5.39":[[1,"Locate a latitude ring","band",1],[3,"Find the period",String.raw`T=2\pi/|\omega|`],[4,"Convert band charge to current","ring",0],[5,"Weight by the orbit area","ring",1]],
 "5.41":[[1,"Choose distance from the wire",String.raw`s=\sqrt{x^2+y^2}`],[2,"Use the wire field","wB",0],[3,"Conserve axial angular momentum","const",0],[4,"Keep the radial and axial forces coupled",String.raw`F_s=-qv_z B_\phi,\quad F_z=qv_s B_\phi`]],
 "5.50":[[1,"Write one loop’s field","coil",0],[3,"Shift and add two copies","pair"],[4,"Cancel the midpoint curvature",String.raw`B_z''(0)=0\ \Rightarrow\ d=R`]]
};
function setupStepTex(ref,part){
 const tex=setupForms[ref] || ref;
 return part===undefined?tex:tex.split(/,\s*\\q(?:q)?uad\s*/)[part];
}
// A symbol can refer to a different physical quantity in another problem.
function variableRow(id,symbol){
 const special={
  "4.15":{k:"kconst"}, "4.26":{W:"U"}, "4.13":{φ:"angle"},
  "4.35":{"εᵣ":"chi"}, "4.42":{"εᵣ":"chi"},
  "5.14":{k:"J"}, "5.15":{h:"r"}, "5.16":{r:"rc","Δx":"drift","Δt":"period"},
  "5.37":{m:"moment"}, "5.39":{dq:"q",dI:"I",dm:"moment",A:"area"},
  "5.41":{"φ̇":"omega","ż":"v"}, "5.50":{"κ":"B"}
 };
 return special[id]?.[symbol] || ({
  a:"geom",b:"geom",c:"geom",d:"geom",L:"geom",R:"geom",r:"r",s:"r",z:"r",x:"xyz",δ:"r",θ:"angle",n:"dir",
  Q:"q",q:"q",ρ:"rho","σᵦ":"sb","ρᵦ":"rb",σ:"sig",λ:"sig","εᵣ":"chi",ε:"eps",χ:"chi",
  P:"P","Pₓ":"P",D:"D","Dₓ":"D","Dₙ":"D",E:"E","E₀":"E","Eᵦ":"E","Eᵢₙ":"E","Eθ":"E","Eₗ":"local",
  V:"V","ΔV":"V","V₀":"V",u:"density",U:"U","Fₓ":"F",p:"p","pₑ":"coeff",α:"alpha",N:"num",
  I:"I","Iₑ":"I",J:"J",K:"K",B:"B","Bφ":"B","Bᵧ":"B","B₊":"B","B₋":"B","Π":"stress",v:"v",m:"mass",Lz:"ang",ω:"omega"
 })[symbol];
}
for(const [id,review] of Object.entries(problemReviews)){
 lectureBoards[id].push(["Before the problem", "Read each quantity’s meaning and SI units. The chalk rings mark the forms used in this problem."]);
}
const reviewMacros = Object.fromEntries(Object.entries({E:"E",B:"B",D:"D",P:"P",M:"M",Hh:"H"}).map(([macro,v])=>["\\"+macro,"\\mathbf{"+v+"}"]));
const printedSymbols = {"pₑ":"p_eff","Eₗ":"E_local","Iₑ":"I_enc","Π":"F/A","κ":"B″(0)","n":"n̂","χ":"χₑ","Lz":"Lz"};
function symbolLabel(symbol){ return printedSymbols[symbol] || symbol; }
const mathSubscripts={
 E0:"E₀",Eb:"Eᵦ",Ein:"Eᵢₙ",Eloc:"Eₗ",Eθ:"Eθ",Dx:"Dₓ",Dn:"Dₙ",Px:"Pₓ",By:"Bᵧ",Bφ:"Bφ",
 "B+":"B₊","B−":"B₋",V0:"V₀",σb:"σᵦ",ρb:"ρᵦ",Lz:"Lz",Ienc:"Iₑ",peff:"pₑ",Fx:"Fₓ",εr:"εᵣ",χe:"χ"
};
const fieldInks={E:"#80dfc6",D:"#80dfc6",B:"#a5d2ff",I:"#c8e880",J:"#c8e880",K:"#c8e880",P:"#ffacc0",q:"#ffacc0",Q:"#ffacc0",σ:"#ffacc0",ρ:"#ffacc0",λ:"#ffacc0",V:"#e3baff",F:"#ffae96",ε:"#ffd184",μ:"#ffd184"};
function reviewMath(tex){
 const html=katex.renderToString("\\displaystyle "+tex,{macros:reviewMacros,output:"mathml",strict:"ignore",throwOnError:true,trust:false});
 const item=document.createElement("span");
 item.innerHTML=html;
 const symbols=Object.keys(lectureFigures[state.id].vars);
 const normal=node=>node?.textContent.normalize("NFKC").replaceAll("ϵ","ε") || "";
 function mark(node,key){
  node.setAttribute("data-variable",key);
  node.setAttribute("mathcolor",lectureInks[symbols.indexOf(key)]);
 }
 for(const node of item.querySelectorAll("mi")){
  if(node.closest("[data-variable]"))continue;
  const base=normal(node), parent=node.parentElement;
  // A subscript belongs to the main quantity, not to an independent coordinate.
  if(node.closest("msub") && node.closest("msub").firstElementChild!==node)continue;
  const next=node.nextElementSibling;
  const pair=base+normal(next);
  if(next?.localName==="mi" && ["Δ","d"].includes(base) && symbols.includes(pair)){
   mark(node,pair);mark(next,pair);continue;
  }
  if(base==="d" && next?.localName==="mi")continue;
  let key=base, target=node;
  if(parent.localName==="msub"){
   target=parent;
   const sub=normal(parent.lastElementChild);
   key=mathSubscripts[base+sub] || (["s","r","⊥"].includes(sub) ? base : null);
  }else if(parent.localName==="mover"){
   target=parent;
   if(normal(parent.lastElementChild)==="˙")key=({z:"ż",φ:"φ̇"})[base];
  }else if(parent.localName==="msup" && base==="B" && normal(parent.lastElementChild)==="′′"){
   target=parent;key="κ";
  }
  if(symbols.includes(key))mark(target,key);
  else if(fieldInks[base] || coordinateInks[base])node.setAttribute("mathcolor",fieldInks[base] || coordinateInks[base]);
 }
 // F/A denotes the pressure on the plate in the moving-capacitor lesson.
 if(symbols.includes("Π"))for(const row of item.querySelectorAll("mrow,mfrac")){
  if(["F/A","FA"].includes(normal(row)))mark(row,"Π");
 }
 return item;
}

const reviewBoard=(()=>{
 let shown="",stamp="",previousRow="",manual=false, cueIndex=-1;
 const selected=()=>problemReviews[state.id];
 function options(){
  const keys = new Set([...Object.keys(selected().use),...Object.keys(lectureFigures[state.id].vars).map(k=>variableRow(state.id,k))]);
  return [...keys].filter(k=>quantityRows[k]).map(k=>'<option value="'+k+'">'+esc(quantityRows[k].name)+'</option>').join("");
 }
 function open(){
  shown=stamp=previousRow="";manual=false;cueIndex=-1;
  $("boardFigure").closest(".board").classList.add("review-board");
  $("boardFigure").innerHTML='<div class="review-chalk"><div class="review-head"><span id="reviewSource"></span><label>Quantity <select id="reviewChoice">'+options()+'</select></label></div><h3 id="reviewName"></h3><p id="reviewMeaning"></p><div id="reviewForms" tabindex="0" aria-label="All forms from this review-sheet row"></div><div id="reviewSetup" hidden><span id="setupPage"></span><strong id="setupHeading"></strong><div id="setupMath"></div></div></div>';
  $("reviewChoice").onchange=e=>inspect(e.target.value);
 }
 function paint(key,circle,progress=1){
  $("reviewForms").style.setProperty("--chalk-offset",String(1-progress));
  const row=quantityRows[key], mark=key+"/"+circle;
  if(mark===stamp)return;
  const newRow=key!==shown;
  shown=key;stamp=mark;
  $("reviewChoice").value=key;
  $("reviewSource").textContent="Review sheet · p. "+row.page;
  $("reviewName").replaceChildren(reviewMath(row.symbol),document.createTextNode("  "+row.name));
  $("reviewMeaning").textContent=row.meaning+" · "+row.unit;
  const forms=$("reviewForms");
  if(newRow){
   forms.replaceChildren(...row.forms.map(tex=>{const form=reviewMath(tex);form.className="review-form";
    form.insertAdjacentHTML("beforeend",'<svg class="chalk-ring" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><ellipse cx="50" cy="50" rx="48" ry="46" pathLength="1" vector-effect="non-scaling-stroke"/></svg>');
    return form;}));
   forms.scrollTop=0;
  }
  const used=selected().use[key] || [];
  for(const [i,el] of Array.from(forms.children).entries()){
   el.classList.toggle("circled",circle && used.includes(i));
   if(circle && used.includes(i))el.setAttribute("aria-description","Circled form used in this problem");
   else el.removeAttribute("aria-description");
  }
  const first=forms.querySelector(".circled");
  if(first && (first.offsetTop<forms.scrollTop || first.offsetTop+first.offsetHeight>forms.scrollTop+forms.clientHeight))
   forms.scrollTop=Math.max(0,first.offsetTop-8);
 }
 function highlight(key,symbol){
  for(const chip of $("figureVariables").children){
   chip.classList.toggle("selected",symbol ? chip.dataset.symbol===symbol : variableRow(state.id,chip.dataset.symbol)===key);
  }
 }
 function sync(i,elapsed,preview){
  const row=selected().sequence.split(" ")[i];
  if(i!==cueIndex){
   manual=false;highlight(row,selected().focus?.[i]);previousRow=selected().sequence.split(" ")[i-1];cueIndex=i;
   const step=reviewSetups[state.id].filter(([start])=>start<=i).at(-1);
   $("reviewSetup").hidden=!step;
   if(step){
    $("setupHeading").textContent=step[1];
    $("setupPage").textContent="Problem setup · p. "+(["4.20","4.21","4.22","4.24","4.26","5.14","5.15","5.18","5.37","5.39","5.50"].includes(state.id)?3:4);
    $("setupMath").replaceChildren(reviewMath(setupStepTex(step[2],step[3])));
   }
  }
  if(manual)return;
  const circle=i>0 && (preview || elapsed>.85 || (previousRow===row && i>1));
  paint(row,circle,preview || (previousRow===row && i>1) ? 1 : Math.max(0,Math.min(1,(elapsed-.85)/.6)));
 }
 function preview(key){
  const previous=shown, wasManual=manual;
  manual=true;
  paint(key,true);
  return ()=>{
   manual=wasManual;
   if(previous)paint(previous,true);
   highlight(previous,wasManual ? null : selected().focus?.[cueIndex]);
  };
 }
 function inspect(key){
  if(!quantityRows[key])return;
  variableAside.stop();voiceAudio?.pause();manual=true;paint(key,true);highlight(key);lectureFigurePlayer.refresh();
 }
 function resume(){manual=false;}
 function focus(){
  const named=!manual && selected().focus?.[cueIndex];
  return named ? [named] : Object.keys(lectureFigures[state.id].vars).filter(k=>variableRow(state.id,k)===shown);
 }
 function context(){const row=quantityRows[shown];return row?{setup:$("reviewSetup").hidden?null:$("setupHeading").textContent+" "+$("setupMath").textContent,quantity:row.name,meaning:row.meaning,unit:row.unit,alternatives:row.forms,circled:row.forms.filter((_,i)=>$("reviewForms").children[i]?.classList.contains("circled"))}:null;}
 return {open,sync,resume,context,inspect,preview,focus};
})();
