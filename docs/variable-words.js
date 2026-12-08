"use strict";

// The same letter can mean different things in different problems. Only load terms
// for quantities in the current lesson, and match the most specific phrase first.
const variableWords=(()=>{
 const terms={
  R:"capital r|sphere radius|radius of the sphere",r:"little r|probe distance|radial distance",
  a:"little a|inner conductor radius",b:"little b|material boundary",c:"little c|outer conductor radius",
  d:"little d",s:"little s|counting radius|moving radius",x:"little x|position along x",z:"little z|signed height|axial coordinate",
  Q:"capital q|total free charge",q:"little q|signed particle charge",ρ:"rho|free charge density|charge per unit volume",
  D:"electric displacement field|radial electric displacement|electric displacement|radial displacement|outward displacement|displacement flux",
  E:"electric field|radial field|local electric field",V:"electric potential|probe potential|voltage at the probe|potential at the probe",
  P:"capital p|polarization|dipole moment per unit volume|dipole moment per volume",
  δ:"delta|test sphere radius",εᵣ:"epsilon r|relative permittivity|dielectric constant",ε:"epsilon|permittivity|local permittivity",
  σᵦ:"sigma bound|bound surface charge density|surface bound charge|bound surface charge",ρᵦ:"rho bound|bulk bound charge density|bulk bound charge|bound volume charge",
  "E₀":"e zero|applied electric field|applied field|external applied field",θ:"theta|polar angle",Eθ:"e theta|meridional field|field along the meridian",
  λ:"lambda|line charge density|free charge per length|charge per unit length",ΔV:"delta v|potential difference|voltage difference|voltage drop|voltage drops",
  Eᵦ:"bound-charge field|field of the bound charges|field of bound charge",Eᵢₙ:"e in|internal field|internal electric field|net internal field|field inside the cylinder",
  χ:"chi|susceptibility|electric susceptibility",W:"capital w|total stored energy|total work",u:"little u|energy density|energy per unit volume|energy per volume",
  n:"outward normal|unit normal|surface normal|local normal|the normal",φ:"phi|azimuthal angle",
  k:"little k|constant k",U:"dipole energy|field energy|total field energy",p:"little p|dipole moment",
  Fₓ:"force along x|force in the x direction",Dₓ:"d along x|displacement along x|normal displacement",
  Pₓ:"p along x|polarization along x",pₑ:"effective moment|effective dipole moment|effective exterior moment",
  "V₀":"v zero|metal potential|metal voltage",Dₙ:"normal displacement|normal component of displacement",
  Eₗ:"e local|local electric field|local field|field at one atom",α:"alpha|polarizability|atomic polarizability",
  N:"number density|atoms per unit volume|atoms per volume",J:"current density|current per unit area|current per area",
  I:"capital i|total current|wire current|loop current",Iₑ:"enclosed current|current enclosed",
  B:"magnetic field|field strength",Bᵧ:"b along y|signed magnetic field|field along y",
  L:"capital l|horizontal leg length|length of a horizontal leg",h:"little h|height of the upper leg",
  σ:"sigma|surface charge density|charge per unit area|charge per plate area",v:"little v|particle speed",
  K:"sheet current|surface current|current per unit width","B₊":"upper sheet’s field|upper sheet's field|field of the upper sheet",
  "B₋":"lower sheet’s field|lower sheet's field|field of the lower sheet|field from the lower one",
  Π:"pressure|force per square meter|force per unit area",Δx:"delta x|drift displacement|net displacement",
  Δt:"delta t|elapsed time|time between crossings",ω:"omega|angular speed",dq:"d q|band charge|band's charge",
  dI:"d i|band current|ring current",dm:"d m|band moment|band's magnetic moment",A:"flat orbit area|flat disk area|orbit area",
  Bφ:"azimuthal field|field around the wire",φ̇:"phi dot|angular speed",ż:"z dot|axial speed",Lz:"axial angular momentum|angular momentum about the wire",
  κ:"midpoint curvature|second derivative|curvature"
 };
 const local={
  "4.20":{r:"probe radius|radius of the chalk boundary",R:"ball radius|edge of the actual ball",Q:"total charge",ρ:"uniform charge density",D:"displacement",V:"voltage rise|voltage"},
  "4.36":{q:"free bead charge|free charge on the bead",R:"outer edge|material radius",δ:"shrinking test sphere"},
  "4.24":{a:"metal radius",b:"coating radius|coat's outer radius",Eθ:"meridian slope",V:"voltage"},
  "4.21":{D:"displacement|outward d",s:"radius of the counting cylinder",λ:"line charge",ΔV:"terminal voltage|voltage drops"},
  "4.22":{Eᵦ:"field of the exposed charges",Eᵢₙ:"field that remains inside"},
  "4.26":{Q:"charge we hold fixed",a:"metal radius",b:"coating radius",r:"shell radius",D:"displacement"},
  "4.13":{P:"frozen polarization",Eᵢₙ:"field inside"},
  "4.15":{a:"cavity radius",b:"outside radius|outer wall radius",r:"test radius"},
  "4.27":{D:"displacement",U:"energy in the field"},
  "4.30":{x:"position toward the wide end",U:"potential energy",Fₓ:"sideways force"},
  "4.35":{d:"plate spacing|whole spacing|full plate spacing",x:"slice position",ρᵦ:"negative polarization slope"},
  "4.38":{p:"source dipole|bare dipole|central dipole",pₑ:"exterior moment"},
  "4.40":{R:"metal radius","V₀":"voltage you hold it at",E:"radial electric field"},
  "4.42":{p:"induced dipole moment|moment of one atom",P:"bulk polarization",E:"averaged field|averaged electric field"},
  "5.14":{a:"wire radius",J:"traffic per unit area",Iₑ:"current caught by the loop"},
  "5.15":{a:"half thickness|half-thickness",h:"height of upper leg",z:"height above the middle"},
  "5.18":{v:"plate speed",B:"combined field|combined magnetic field","B₊":"upper sheet's contribution","B₋":"lower sheet's field"},
  "5.16":{m:"little m|mass|particle mass",v:"tangent velocity|speed along the curved track",r:"orbit radius|arc radius|radius of each arc",Δx:"displacement along the sheet"},
  "5.37":{m:"little m|magnetic moment|loop's moment",r:"observer distance",R:"loop radius",B:"axial field"},
  "5.39":{s:"orbit radius|distance from the spin axis",R:"globe radius|body radius",θ:"latitude angle"},
  "5.41":{m:"little m|mass|particle mass",s:"distance from the wire",Lz:"angular momentum about the wire's axis"},
  "5.50":{d:"coil separation|coil spacing|helmholtz spacing",z:"probe offset|axial position",R:"coil radius",I:"common current",B:"on-axis field"}
 };
 const notation={D:["Dᵣ","Dₛ","D_r","D_s"],E:["Eᵣ","Eₛ","E_r","E_s"],Eθ:["E_θ"],"E₀":["E_0"],Eᵢₙ:["E_in"],Eₗ:["E_loc"],"V₀":["V_0"],Dₓ:["D_x"],Pₓ:["P_x"],σᵦ:["σ_b"],ρᵦ:["ρ_b"],εᵣ:["ε_r"],Iₑ:["I_enc"],Fₓ:["F_x"],Bᵧ:["B_y"],Bφ:["B_φ"],Lz:["L_z"]};
 const contextual={
  field:"E E₀ Eᵦ Eᵢₙ Eₗ Eθ B Bφ Bᵧ B₊ B₋",fields:"E E₀ Eᵦ Eᵢₙ Eₗ B B₊ B₋",
  radius:"r R a b c δ s",radii:"r R a b c δ s",charge:"q Q dq",charges:"q Q",
  density:"ρ ρᵦ σ σᵦ J N u",displacement:"D Dₓ Dₙ Δx",polarization:"P Pₓ",
  current:"I Iₑ dI K",currents:"I Iₑ dI K",moment:"p pₑ m dm",energy:"U W",
  voltage:"V V₀ ΔV",potential:"V V₀",speed:"v ω φ̇ ż",angle:"θ φ",height:"h z",
  distance:"s r z x",spacing:"d",mass:"m",time:"Δt",area:"A",force:"Fₓ Π",curvature:"κ"
 };
 const cache=new Map();
 const quote=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
 function glossary(id){
  if(cache.has(id))return cache.get(id);
  const words=new Map(), tokens=new Map(),vars=Object.keys(lectureFigures[id].vars);
  for(const k of vars){
   for(const token of [k,symbolLabel(k),...(notation[k]||[])])tokens.set(token,k);
   const aliases=[lectureFigures[id].vars[k],...(terms[k]||"").split("|"),...(local[id]?.[k]||"").split("|")];
   for(const a of aliases)if(a)words.set(a.toLowerCase(),k);
  }
  const choices=[...new Set([...words.keys(),...tokens.keys(),...Object.keys(contextual)])].sort((a,b)=>b.length-a.length).map(quote);
  const pattern=new RegExp("(?<![\\p{L}\\p{N}\\p{M}_])(?:"+choices.join("|")+")(?![\\p{L}\\p{N}\\p{M}_])","giu");
  const result={words,tokens,vars,pattern};cache.set(id,result);return result;
 }
 function text(id,value,focus=[]){
  const {words,tokens,vars,pattern}=glossary(id);
  let html="",end=0;
  for(const m of value.matchAll(pattern)){
   const token=m[0],before=value.slice(0,m.index),after=value.slice(m.index+token.length);
   let key=words.get(token.toLowerCase()) || tokens.get(token);
   if(!key){
    const choices=contextual[token.toLowerCase()]?.split(" ").filter(k=>focus.includes(k)) || [];
    if(choices.length!==1)continue;
    key=choices[0];
   }
   if(token==="I" && !/^\s*(?:[=×·π/²]|is the (?:current|common)|by the|times|sets |and capital R)/.test(after) &&
    !/(?:current|total|multiply|given|fixed)\s+$/i.test(before))continue;
   if(["a","A"].includes(token) && !/(?:radius|radii|distance|area|[=()+/−])\s*$/i.test(before)
    && !/^\s*(?:[=,²)×/]|and [bc]\b|to [bc]\b|is the (?:radius|start|area))/.test(after))continue;
   if(["m","V","A","T","W","s"].includes(token) && /\d\s+$/.test(before))continue;
   html+=esc(value.slice(end,m.index))+'<button type="button" class="variable-word" data-term="'+esc(key)+'" style="--term-ink:'+lectureInks[vars.indexOf(key)]+'" aria-label="'+esc("Explain "+token+", "+lectureFigures[id].vars[key])+'">'+esc(token)+'</button>';
   end=m.index+token.length;
  }
  return html+esc(value.slice(end));
 }
 return text;
})();

function lectureTextFocus(id,stage,i){
 if(stage==="review"){
  const review=problemReviews[id],explicit=review.focus?.[i];
  if(explicit)return [explicit];
  const row=review.sequence.split(" ")[i];
  return Object.keys(lectureFigures[id].vars).filter(k=>variableRow(id,k)===row);
 }
 const slot=lectureStages.indexOf(stage);
 return lectureFigures[id].cues[slot].split(" ")[i].split("@")[0].split("+");
}
