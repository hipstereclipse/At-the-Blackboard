"use strict";
// Each construction uses the same ink for a quantity in the diagram, equation and key.
const lectureInks = ["#ffe099","#83e6c2","#ffaca7","#a5dfff","#e6b9ff","#ffca92","#b9ddff","#e0ec99","#f6bfe0"];
function lectureDrawing(id, stage, sentence, t, active, seconds) {
 const variables = Object.keys(lectureFigures[id].vars);
 const ink = key => key ? lectureInks[variables.indexOf(key)] : "#cfdbcf";
 let marks = "";
 const add = (key, svg) => { marks += '<g '+(key?'data-quantity="'+esc(key)+'" ':'')+'class="'+(active.includes(key) ? 'in-focus' : '')+'">'+svg+'</g>'; };
 const ring = (key,x,y,r,filled=false,dashed=false) => add(key,circle(x,y,r,ink(key),filled?ink(key)+"20":"none",dashed?dash:""));
 const dot = (key,x,y,r=4) => add(key,circle(x,y,r,ink(key),ink(key)));
 const path = (key,d,extra="") => add(key,curve(d,ink(key),"none",extra));
 const seg = (key,x,y,X,Y,dashed=false) => add(key,line(x,y,X,Y,ink(key),dashed?dash:""));
 const vec = (key,x,y,X,Y) => add(key,arrow(x,y,X,Y,ink(key)));
 const txt = (key,x,y,value=key,anchor="start") => {
  const text = label(x,y,esc(value===key?symbolLabel(key):value),ink(key),16,anchor);
  add(key,key ? text.replace("<text ", '<text data-variable="'+esc(key)+'" ') : text);
 };
 const oval = (key,x,y,rx,ry,filled=false) => add(key,ellipse(x,y,rx,ry,ink(key),filled?ink(key)+"22":"none"));
 const rect = (key,x,y,w,h) => add(key,`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${ink(key)}22" stroke="${ink(key)}"/>`);
 const rad = a => a*Math.PI/180;
 const limit = (x,min,max) => Math.max(min,Math.min(max,x));
 const round = n => Number(n.toFixed(2));
 const range = (key,x,X,y,name) => {
  seg(key,x,y,X,y); seg(key,x,y-4,x,y+4); seg(key,X,y-4,X,y+4);
  txt(key,(x+X)/2,y+18,name,"middle");
 };
 const dipoles = (key,x,y,n,spacing) => {
  for(let i=0;i<n;i++){const left=x+i*spacing;vec(key,left,y,left+spacing*.69,y);}
 };
 let equation;
 if(id==="4.20"){
  const radius=47, probe=radius*t, fraction=Math.min(1,t**3);
  for(const [i,x] of [82,236].entries()){
   ring("R",x,97,radius,true);
   const charged=stage!=="orientation" || sentence>=(i===0?1:2);
   const measuring=stage!=="orientation" || sentence>=3;
   if(charged && i===0) dot("Q",x,97,4);
   if(charged && i===1){
    add("ρ",circle(x,97,radius-1,"none",ink("ρ")+"36"));
    txt("ρ",x-radius*.68,101);
   }
   if(measuring){
    ring("r",x,97,probe,false,true);seg("r",x,97,x,97+probe);dot("r",x,97-probe);
    if(!i){seg("r",x-42,90-probe,x-3,97-probe);txt("r",x-43,89-probe,"probe","end");}
    const force=Math.min(36,13/(t*t))*(i?fraction:1);
    vec("E",x,96-probe,x,96-probe-force);txt("E",x+8,86-probe);
    txt("r",x+4,103+probe*.7,"r");
    if(active.includes("D")){
     vec("D",x+probe,97,x+probe+24,97);txt("D",x+probe+10,87);
    }
   }
   txt("R",x+radius*.76,135,"R");
   txt(null,x,170,i?"Uniform ball":"Central bead","middle");
   if(measuring)txt(i?"ρ":"Q",x,193,i?(t>=1?"Q enclosed":t<0.34?"Q/27 enclosed":Math.abs(t-.5)<.005?"Q/8 enclosed":round(fraction)+" Q enclosed"):"Q enclosed","middle");
  }
  equation=stage==="symbols"?"{D} = Q enclosed / 4π{r}²     {E} = {D} / ε":stage==="worked"?"{r} = {R}/3   ·   enclosed fraction = (1/3)³":"Uniform charge fraction inside = min[1, ({r}/{R})³]";
 } else if(id==="4.36"){
  const r=66*t;
  ring("R",147,109,66,true); ring("δ",147,109,r,false,true); dot("q",147,109);
  for(const a of [-90,-35,30,90,145,205]){
   const c=Math.cos(rad(a)),s=Math.sin(rad(a));
   const at=Math.min(r,56),length=Math.min(38,7/Math.max(.12,t*t));
   vec("P",147+at*c,109+at*s,147+(at+length)*c,109+(at+length)*s);
  }
  txt("q",134,128);txt("P",214,73);txt("σᵦ",218,123,"+σᵦ");txt("δ",115,102);
  equation=stage==="worked"?"Inside, ε₀ ∮{E} · da = {q}/2 for {εᵣ} = 2":"4π{δ}² Pᵣ stays constant inside the ball";
 } else if(id==="4.24"){
  const r=t<=1?39:58, a=rad(90*(t<=1?t:t-1)),x=146+r*Math.sin(a),y=113-r*Math.cos(a);
  ring("b",146,113,75,true);ring("a",146,113,39,true);seg(null,146,113,146,27,true);
  seg("r",146,113,x,y);dot("V",x,y,5);txt("V",x+7,y-6);
  path("θ",`M146 91 A22 22 0 0 1 ${146+22*Math.sin(a)} ${113-22*Math.cos(a)}`);txt("θ",151,88);
  txt("a",108,142);txt("b",202,166);vec("E₀",260,158,260,62);txt("E₀",270,103);
  equation=stage==="worked"?"{Eθ} ≈ −Δ{V} / ({r} Δ{θ}) = 2 V/m":"On the metal, Δ{V} = 0 along a walk at radius {a}";
 } else if(id==="4.21"||id==="4.26"){
  const cable=id==="4.21",x=131,y=108;
  const r=cable?22+t*66:stage==="worked"?53:t*66;
  if(cable)ring("c",x,y,88,true);
  ring("b",x,y,cable?44:66,!cable);
  if(cable)add("b",circle(x,y,43,ink("b"),"#233d33"));
  ring("a",x,y,cable?22:24,true);
  ring(cable?"s":"r",x,y,r,false,true);
  seg(cable?"s":"r",x,y,x+r,y);dot(cable?"s":"r",x+r,y);txt(cable?"s":"r",x+r+5,y-6);
  txt("a",112,132);txt("b",cable?92:73,151);if(cable)txt("c", 60,178);
  txt(cable?"λ":"Q",x-12,y-7);txt(null,239,80,cable?"Probe in":"Thin shell");
  txt(cable?"ε":"r",239,103,cable?(r<44?"vacuum":"dielectric"):(r<66?"in coating":"in vacuum"));
  if(active.includes("D") || (!cable && active.includes("E"))){
   const field=active.includes("D")?"D":"E";
   const length=cable?32*(22+.2*66)/r:20;
   vec(field,x+r,y,x+r+length,y);txt(field,x+r+length*.65,y+16);
   if(cable && stage==="foundation" && sentence>=4){
    const ratio=r/(22+.2*66);
    txt("s",229,142,"s / s₁ = "+round(ratio));
    txt("D",229,164,"Dₛ / D₁ = "+round(1/ratio));
   }
  }
  if(!cable && stage==="worked"){
   vec("E",x,y-r,x,y-r-12*t);txt("E",x+5,y-r-9);
   txt("Q",234,137,round(t)+" Q");txt("u",234,163,round(t*t)+" u");
  }
  equation=cable?(stage==="worked"?"{ΔV} = 6 V + 2 V = 8 V":"{D} = {λ}/(2π{s})     E = {D}/{ε}"):(stage==="worked"?"2{Q} → 2{D} and 2{E} → 4{u}":"d{W} = {u} · 4π{r}² dr");
 } else if(id==="4.22"||id==="4.13"){
  const cylinder=id==="4.22";
  ring(null,139,111,66,true);
  for(const y of [91,112,133])dipoles("P",95,y,3,27);
  txt("P",111,78);
  if(cylinder){
   vec("E₀",218,64,296,64);txt("E₀",240,53);
   vec("Eᵦ",290,109,290-40*t,109);txt("Eᵦ",241,98);
   vec("Eᵢₙ",218,155,296-40*t,155);txt("Eᵢₙ",236,145);
   txt("P",68,116,"−");txt("P",207,116,"+");
   equation="{Eᵢₙ} = {E₀} + {Eᵦ}     {P} = ε₀{χ}{Eᵢₙ}";
  }else{
   const c=Math.cos(rad(t)),s=Math.sin(rad(t)),x=139+66*c,y=111-66*s;
   dot("σᵦ",x,y);vec("n",x,y,x+26*c,y-26*s);txt("n",x+30*c+4,y-26*s+3,"n̂");
   txt("φ",230,113,"φ = "+Math.round(t)+"°");txt("σᵦ",224,139,"σᵦ/P = "+round(c));
   equation="{σᵦ} = {P} · n̂ = P cos {φ}";
  }
 } else if(id==="4.15"){
  const x=137,y=108,r=32+49*t;
  ring("b",x,y,81,true);ring("a",x,y,32,true);ring("r",x,y,r,false,true);
  vec("n",x+32,y,x+8,y);vec("n",x+81,y,x+105,y);txt("n",249,115,"n̂");
  vec("P",x+34,y+19,x+63,y+19);txt("P",200,149);txt("a",110,138);txt("b",79,173);
  dot("r",x,y-r);txt("r",x+6,y-r-3);
  equation=stage==="worked"?"4π{r}² Pᵣ = 4π{k}{r}":"{σᵦ} = {P} · n̂     {ρᵦ} = −∇ · {P}";
 } else if(id==="4.27"){
  ring("R",121,109,57,true);for(const y of [86,110,134])vec("P",93,y,93+30*(stage==="worked"?t:1),y);
  txt("P",109,76); txt("R",69,155);
  const x=207+(stage==="explain"?t*28:20);
  dot("E",x,109);vec("E",x,109,x+22*t,109);txt("E",x+4,97);
  if(stage==="worked")rect("U",x-8,93,60,34);
  txt(null,226,165,"vacuum","middle");equation="{U} = (ε₀/2) ∫ |{E}|² dτ";
 } else if(id==="4.30"){
  const parallel=stage==="worked"&&sentence<3;
  const slope=parallel?0:.16,x=75+178*t;
  seg(null,45,77,287,77-242*slope);seg(null,45,144,287,144+242*slope);
  const len=parallel?42:58/(1+1.5*t);
  vec("p",x,126,x,95);txt("p",x+6,112);
  const assigned=stage==="review" || stage==="symbols";
  vec("E",x-20,assigned?87:127,x-20,assigned?87+len:127-len);txt("E",x-38,113);
  if(!parallel){vec("Fₓ",x,140,x+(assigned?34:-34),140);txt("Fₓ",x+(assigned?16:-46),157);}
  vec("x",55,191,283,191);txt("x",290,195);
  equation="{U} = −{p} · {E}     {Fₓ} = −d{U}/d{x}";
 } else if(id==="4.35"){
  const x=65+t*178;
  for(let i=0;i<9;i++)add("εᵣ",`<rect x="${48+26*i}" y="65" width="26" height="85" fill="${ink("εᵣ")}" opacity="${.06+i*.035}"/>`);
  seg(null,48,56,48,158);seg(null,282,56,282,158);
  rect("x",x,73,28,68);vec("Pₓ",x-20,113,x,113);vec("Pₓ",x+28,113,x+64,113);
  txt("Pₓ",x-18,100);vec("Dₓ",90,47,147,47);txt("Dₓ",154,51);
  range("d",48,282,170,"d");txt("x",x+9,138);
  equation=stage==="worked"?"Bound charge / area = −(5 − 2) = −3 μC/m²":"{ρᵦ} = −d{Pₓ}/d{x}     Eₓ = {Dₓ}/(ε₀{εᵣ})";
 } else if(id==="4.38"){
  ring("R",132,117,64,true);seg(null,132,188,132,29,true);
  vec("p",132,128,132,102);txt("p",114,121);txt("R",75,160);
  const r=64*t,x=132+.82*r,y=117-.572*r;
  seg("r",132,117,x,y);dot("V",x,y);txt("r",x+7,y);txt("θ",138,92);
  txt(t>=1?"pₑ":"p",213,156,t>=1?"exterior probe":"interior probe");
  equation=stage==="worked"?"At {εᵣ} = 1, {pₑ} = {p}":"Outside, {V} ∝ {pₑ} cos {θ} / {r}²";
 } else if(id==="4.40"){
  rect("ε",37,112,255,65);seg(null,35,112,295,112);ring("R",115,112,47,true);
  txt("V₀",93,109);txt("R",84,149);txt("ε",260,159);txt(null,241,62,"vacuum");
  const x=166+t*66;dot("r",x,112);vec("E",x,112,x+37,112);txt("E",x+18,104);
  vec(null,x,110,x,76);txt(null,x+7,83,"n̂");
  equation="{V₀}{R}/{r} = V(r)     {Dₙ} = ε Eₙ = 0 on the plane";
 } else if(id==="4.42"){
  const removed=stage==="worked"?1:t;
  ring(null,148,108,59,true);
  add("P",`<g opacity="${1-removed}">${arrow(125,110,172,110,ink("P"))}</g>`);
  for(const y of [57,158])for(const x of [62,207])dipoles("P",x,y,2,19);
  dot("p",148,108);txt("p",139,133);
  vec("E",41,185,100,185);txt("E",108,191);
  vec("Eₗ",142,92,195+23*(stage==="worked"?t:removed),92);txt("Eₗ",216,98);
  if(stage==="explain"&&sentence===2){vec("P",169,119,117,119);txt(null,202,124,"sphere field");}
  if(stage==="worked")for(let i=0;i<Math.round(t*8);i++)dot("N",55+i*28,35,2.8);
  equation="{Eₗ} = {E} + {P}/(3ε₀)     {P} = {N}{p}";
 } else if(id==="5.14"){
  const r=68*t;
  ring("a",142,104,68,true);ring("s",142,104,r,false,true);
  for(const [x,y] of [[129,137],[118,80],[169,76],[172,138],[145,106],[87,97],[196,102]])dot("J",x,y,2.5);
  if(stage==="explain"){ring("J",142,104,26);ring("J",142,104,52);}
  seg("s",142,104,142+r,104);txt("s",150+r*.45,123);
  vec("B",142+r,104,142+r,76);txt("B",149+r,84);txt("a",80,153);
  txt("I",233,144,"⊙ I");equation=stage==="worked"?"Uniform {J}, {s} = {a}/2   →   {B}(s) = B(a)/2":"2π{s}{B} = μ₀ I enclosed     {J} = {k}s";
 } else if(id==="5.15"){
  const h=47*t;
  rect("J",52,61,217,94);for(let i=-2;i<=2;i++)seg("J",53,108+i*17,268,108+i*17);
  seg("z",38,108,280,108,true);txt("a",275,66,"+a");txt("a",275,161,"−a");
  rect("h",87,108-h,139,Math.max(.1,2*h));txt("h",231,108-h-3);
  const b=42*Math.min(1,t);vec("Bᵧ",165,108-h,165-b,108-h);vec("Bᵧ",165,108+h,165+b,108+h);
  txt("J",52,43,"⊙ J");txt("Bᵧ",173,98-h);range("L",87,226,181,"L");
  equation="|{Bᵧ}| = μ₀{J} min({h}, {a})     upper leg points toward −y";
 } else if(id==="5.18"){
  const removed=stage==="explain" && t>.97;
  const x=134,y=stage==="explain"?115:151-74*t,above=y<77;
  seg("σ",48,77,279,77);if(!removed)seg("σ",48,151,279,151);
  txt("K",51,64,"⊙ K₊");if(!removed)txt("K",51,175,"⊗ K₋");txt("σ",239,66,"+σ");if(!removed)txt("σ",239,173,"−σ");
  dot("B",x,y);vec("B₊",x,y-6,x+(above?-36:36),y-6);txt("B₊",188,y-5);
  if(!removed){vec("B₋",x,y+8,x+36,y+8);txt("B₋",188,y+17);}
  else txt("B₋",66,167,"Lower source removed");
  if(active.includes("Π") && !removed){vec("Π",245,77,245,38);txt("Π",254,46);}
  equation=stage==="worked"?"External field = (4 + 0)/2 = 2     upper self-field averages to zero":"{B} = {B₊} + {B₋}     {Π} = |K₊ × {B₋}|";
 } else if(id==="5.16"){
  const r=55,cross=t>=1,i=cross?1:0,a=Math.PI*(t-i);
  const x=52+r*(2*i+1-Math.cos(a)),y=107+(cross?1:-1)*r*Math.sin(a);
  seg(null,30,107,299,107);path("r","M52 107 A55 55 0 0 1 162 107 A55 55 0 0 0 272 107",dash);
  for(const u of [52,162,272])dot("Δx",u,107,3);
  seg("r",107,107,107,52,true);txt("r",113,84);
  dot("q",x,y);vec("v",x,y,x+25*Math.sin(a),y+(cross?1:-1)*25*Math.cos(a));txt("v",x+6,y-6);
  txt("B",49,43,"⊙ B (−y)");txt("B",49,156,"⊗ B (+y)");
  range("Δx",52,Math.max(52.1,x),180,"Δx");
  equation="{r} = {m}{v}/(|{q}|{B})     mean drift = {Δx}/{Δt}";
 } else if(id==="5.37"){
  if(stage==="worked"){
   const y=171-139*t;
   oval("I",145,171,8,3,true);
   seg("z",145,182,145,22,true);dot("r",145,y);
   vec("B",145,y,145,y-Math.min(29,3.6/Math.max(.08,t**3)));
   txt("r",157,y+4,"r ≈ "+Math.round((171-y)/8)+" R");
   txt("I",158,178,"small loop");txt("B",114,y-8);
   equation="Far from the loop, {B}(2r)/{B}(r) ≈ 1/8";
   return {marks,equation};
  }
  const y=146-100*t;
  oval("I",145,154,70,19,true);vec("I",133,173,156,173);txt("I",218,160);
  seg("R",145,154,215,154);txt("R",173,148);seg("z",145,181,145,24,true);
  vec("m",122,151,122,106);txt("m",101,111);dot("z",145,y);
  if(stage==="explain"||stage==="orientation"){
   seg("r",75,154,145,y,true);seg("r",215,154,145,y,true);
   const f=limit((154-y)*.25,8,26),h=23/(.65+t);
   vec("B",145,y,145-f,y-h);vec("B",145,y,145+f,y-h);
  }
  txt("z",153,y+4,"probe z");
  equation="{m} = {I}π{R}² n̂     on axis, {r} = |{z}|";
 } else if(id==="5.39"){
  const disk=(stage==="orientation" && sentence<3)||stage==="foundation",a=rad(t),r=disk?54:68*Math.sin(a);
  const y=disk?125:116-68*Math.cos(a);
  if(disk)oval("R",147,y,83,24,true);else ring("R",147,116,68,true);
  seg(null,147,184,147,27,true);
  oval("A",147,y,r,Math.max(3,r*.25),true);oval("dq",147,y-3,r,Math.max(3,r*.25));
  seg("s",147,y,147+r,y);txt("s",151+r*.4,y-5);
  if(!disk){seg("θ",147,116,147+r,y);txt("θ",227,86,"θ = "+Math.round(t)+"°");}
  const phase=seconds*1.9;
  dot("dq",147+r*Math.cos(phase),y+r*.25*Math.sin(phase),4);
  txt("dq",225,128,"dq on band");txt("A",223,159,"A orbit");
  equation=stage==="worked"?"{θ} = 30° → {s} = {R}/2 → {A} = πR²/4":"{dI} = {dq}/T     {dm} = {dI} × {A}";
 } else if(id==="5.41"){
  const r=87*t;
  ring("I",139,113,12,true);txt("I",120,149,"⊙ I");ring("Bφ",139,113,r,false,true);
  seg("s",139,113,139+r,113);txt("s",145+r*.4,131);dot("q",139+r,113);
  vec("Bφ",139+r,113,139+r,113-17/t);txt("Bφ",148+r,92);
  txt("ż",219,151,"⊙ +z");
  if(active.includes("ż"))txt("ż",207,176,"axial speed ż");
  if(active.includes("φ̇")){vec("φ̇",139+r+6,112,139+r+6,90);txt("φ̇",157+r,123,"φ̇");}
  equation=stage==="worked"?"{Lz} = {m}{s}²φ̇     2s → φ̇/4":"{Bφ} = μ₀{I}/(2π{s})     {Lz} = {m}{s}²φ̇";
 } else if(id==="5.50"){
  const worked=stage==="worked",cx=172,baseline=152,scale=70;
  const field=z=>[t/2,-t/2].reduce((sum,c)=>sum+(1+(z-c)**2)**-1.5,0);
  const value=z=>worked?1+z**4:field(z)/field(0);
  const y=z=>baseline-scale*value(z);
  vec("z",49,baseline,290,baseline);vec("B",cx,165,cx,33);
  txt("z",294,158,"z/R");txt("B",cx+8,36,worked?"relative value":"B/B(0)");
  let d="";for(let n=-60;n<=60;n++){const z=n/60*(worked?.82:1.42);d+=(n===-60?"M":" L")+(cx+n*1.8)+" "+y(z);}
  path("B",d);
  if(worked){
   const square=Array.from({length:101},(_,i)=>{const z=(i-50)*.82/50;return (i?"L":"M")+(cx+z/.82*108)+" "+(baseline-scale*(1+z*z));}).join(" ");
   path("κ",square,dash);txt("κ",40,45,"1 + (z/R)²");txt("B",211,65,"1 + (z/R)⁴");
  }
  const h=worked?.1:.38;
  for(const z of [-h,h])dot("z",cx+z/(worked?.82:1.42)*108,y(z));
  seg("κ",cx-24,y(0),cx+24,y(0),true);
  if(!worked){const offset=108*t/(2*1.42);for(const x of [cx-offset,cx+offset])oval("I",x,151,5,28);range("d",cx-offset,cx+offset,187,"d");}
  equation=worked?"At z/R = 0.1, (z/R)² = 0.01 and (z/R)⁴ = 0.0001":"{d}/{R} = "+round(t)+"     at d = R, B″(0) = 0";
 }
 return {marks,equation};
}
