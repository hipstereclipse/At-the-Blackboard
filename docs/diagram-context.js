"use strict";

// Equations are grouped by the quantities they explain in this particular problem.
const variableRelations = {
 "4.20":[["R r Q ρ",String.raw`Q_{\rm enc}=\rho\,\tfrac{4\pi}{3}\min(r,R)^3`],["D E",String.raw`D_r=\frac{Q_{\rm enc}}{4\pi r^2},\quad E_r=\frac{D_r}{\varepsilon}`],["V",String.raw`V(r)-V(\infty)=-\int_\infty^r E_r\,dr`]],
 "4.36":[["δ q R E εᵣ",String.raw`4\pi\delta^2\varepsilon_0\varepsilon_r E_r=q\quad(0<\delta<R)`],["P σᵦ",String.raw`\sigma_b(R)=\mathbf P\cdot\hat{\mathbf n}`]],
 "4.24":[["a b r V",String.raw`V(a,\theta)=\mathrm{constant},\quad V(b^-,\theta)=V(b^+,\theta)`],["θ Eθ",String.raw`E_\theta=-\frac{1}{r}\frac{\partial V}{\partial\theta}`],["E₀",String.raw`V_{\rm far}\simeq -E_0 r\cos\theta`]],
 "4.21":[["λ s D",String.raw`D_s(2\pi sL)=\lambda L=Q_{\rm enc}`],["a b c ΔV ε",String.raw`V(a)-V(c)=\int_a^b\!\frac{D_s}{\varepsilon_1}ds+\int_b^c\!\frac{D_s}{\varepsilon_2}ds`]],
 "4.22":[["E₀ Eᵦ Eᵢₙ",String.raw`\mathbf E_{\rm in}=\mathbf E_0+\mathbf E_b`],["P χ",String.raw`\mathbf P=\varepsilon_0\chi_e\mathbf E_{\rm in}`]],
 "4.26":[["a b r u W",String.raw`W=\int_a^b u\,4\pi r^2dr+\int_b^\infty u\,4\pi r^2dr`],["E D Q",String.raw`D_r=\frac{Q}{4\pi r^2},\quad u=\tfrac12 E_rD_r`]],
 "4.13":[["P n φ σᵦ",String.raw`\sigma_b=\mathbf P\cdot\hat{\mathbf n}=P\cos\phi`],["Eᵢₙ",String.raw`\mathbf E_{\rm in}=-\mathbf P/(2\varepsilon_0)`]],
 "4.15":[["a b n σᵦ",String.raw`\sigma_b(a)=-P(a),\quad\sigma_b(b)=P(b)`],["r k P ρᵦ",String.raw`P_r=k/r,\quad \rho_b=-\frac{1}{r^2}\frac{d}{dr}(r^2P_r)`]],
 "4.27":[["P R E",String.raw`\mathbf E_{\rm in}=-\mathbf P/(3\varepsilon_0)\quad(r<R)`],["D",String.raw`\mathbf D=\varepsilon_0\mathbf E+\mathbf P`],["U",String.raw`U=\tfrac{\varepsilon_0}{2}\int_{\rm all\ space}|\mathbf E|^2\,d\tau`]],
 "4.30":[["p x E U Fₓ",String.raw`U=-\mathbf p\cdot\mathbf E(x),\quad F_x=-dU/dx`]],
 "4.35":[["d x εᵣ Dₓ",String.raw`E_x(x)=D_x/[\varepsilon_0\varepsilon_r(x)],\quad 0<x<d`],["Pₓ ρᵦ",String.raw`\rho_b=-dP_x/dx`]],
 "4.38":[["p εᵣ pₑ",String.raw`p_{\rm eff}=3p/(\varepsilon_r+2)`],["R r θ V",String.raw`V_{\rm out}=\frac{p_{\rm eff}\cos\theta}{4\pi\varepsilon_0 r^2}\quad(r>R)`]],
 "4.40":[["R V₀ r E",String.raw`V(r)=V_0R/r,\quad E_r=V_0R/r^2\quad(r>R)`],["ε Dₙ",String.raw`D_n=\varepsilon E_n=0\quad\text{on the plane outside the metal}`]],
 "4.42":[["E Eₗ P",String.raw`\mathbf E_{\rm loc}=\mathbf E+\mathbf P/(3\varepsilon_0)`],["α p N εᵣ",String.raw`P=Np,\quad p=\alpha E_{\rm loc},\quad P=\varepsilon_0(\varepsilon_r-1)E`]],
 "5.14":[["a s J I k",String.raw`J(s)=ks,\quad I=\int_0^a J(s)\,2\pi s\,ds`],["Iₑ B",String.raw`2\pi s B=\mu_0 I_{\rm enc}`]],
 "5.15":[["J z a Bᵧ",String.raw`B_y=-\mu_0Jz\quad(|z|\le a)`],["L h",String.raw`2L|B_y|=\mu_0J\,2L\min(h,a)`]],
 "5.18":[["σ v K",String.raw`\mathbf K=\sigma\mathbf v`],["B B₊ B₋",String.raw`\mathbf B=\mathbf B_++\mathbf B_-`],["Π",String.raw`F/A=|\mathbf K_+\times\mathbf B_-|`]],
 "5.16":[["q m v B r",String.raw`r=mv_\perp/(|q|B)`],["Δx Δt",String.raw`v_{\rm drift}=\Delta x/\Delta t`]],
 "5.37":[["I R m",String.raw`m=I\pi R^2`],["r z B",String.raw`B_z=\frac{\mu_0 I R^2}{2(R^2+z^2)^{3/2}},\quad r=|z|\ \text{on axis}`]],
 "5.39":[["R s θ A",String.raw`s=R\sin\theta,\quad A=\pi s^2`],["σ dq ω dI dm",String.raw`dq=\sigma\,dA_{\rm band},\quad dI=\frac{\omega\,dq}{2\pi},\quad dm=A\,dI`]],
 "5.41":[["I s Bφ",String.raw`B_\phi=\mu_0 I/(2\pi s)`],["m φ̇ Lz",String.raw`L_z=ms^2\dot\phi`],["q ż",String.raw`m\,d\dot z/dt=qv_sB_\phi`]],
 "5.50":[["I R d z B",String.raw`B(z)=\sum_{\pm}\frac{\mu_0 I R^2}{2[R^2+(z\pm d/2)^2]^{3/2}}`],["κ",String.raw`B''(0)=0\quad\text{when }d=R`]]
};

// Axes are local to each view. A field-versus-position graph has a separate physical frame.
const diagramFrames = {
 "4.20":["xy","Origin at each sphere’s center"],"4.36":["xy","Origin at the bead"],
 "4.24":["xz","Origin at core center; +z along applied field"],"4.21":["xy","Origin on cable axis; +z along wire"],
 "4.22":["xy","Cylinder cross section; +x along applied field"],"4.26":["xy","Origin at metal center"],
 "4.13":["xy","Cylinder cross section; +x along polarization"],"4.15":["xy","Origin at cavity center"],
 "4.27":["xy","Origin at sphere center; +x along polarization"],"4.30":["xy","+x toward the wider gap"],
 "4.35":["xy","x = 0 at left plate; +x across gap"],"4.38":["xz","Origin at dipole; +z along dipole"],
 "4.40":["xz","Origin at sphere center; z = 0 on interface"],"4.42":["xy","Origin at the atom; +x along bulk field"],
 "5.14":["xy","Origin on wire axis; +z along current"],"5.15":["yz","z = 0 at midplane; +x along current"],
 "5.18":["yz","+z toward upper plate; +x along its current"],"5.16":["xz","z = 0 at sheet; +x along drift"],
 "5.37":["xz","Origin at loop center; +z along loop axis"],"5.39":["xz","Origin at sphere center; +z along spin axis"],
 "5.41":["xy","Origin on wire axis; +z along wire"],"5.50":["zx","Coil frame; +z along the coil axis"]
};

const coordinateInks={x:"#ffca92",y:"#83e6c2",z:"#a5dfff"};

function diagramAxes(id){
 const [plane,caption]=diagramFrames[id], [right,up]=plane;
 const depth="xyz".split("").find(k=>!plane.includes(k));
 const out=plane!=="xz";
 const vars=Object.keys(lectureFigures[id].vars);
 const ink=k=>vars.includes(k)?lectureInks[vars.indexOf(k)]:coordinateInks[k];
 const axis=(k,content)=>'<g '+(vars.includes(k)?'data-variable="'+k+'" ':'')+'>'+content+'</g>';
 const at=(k,x,y,text)=>label(x,y,text,ink(k),14);
 return '<g class="coordinate-axes" stroke-width="1.6">'+
  axis(right,arrow(20,246,55,246,ink(right))+at(right,57,251,"+"+right))+
  axis(up,arrow(20,246,20,218,ink(up))+at(up,26,222,"+"+up))+
  axis(depth,circle(20,246,4.4,ink(depth),"#254336")+(out?circle(20,246,1.3,ink(depth),ink(depth)):line(17,243,23,249,ink(depth))+line(17,249,23,243,ink(depth)))+
   at(depth,84,249,"+"+depth+(out?" out of board":" into board")))+
  label(14,273,esc(caption),"#e4ebdd",13)+"</g>";
}

function variableEquation(id,symbol){
 const relation=variableRelations[id].find(([keys])=>keys.split(" ").includes(symbol));
 return relation ? reviewMath(relation[1]) : null;
}

// Some quantities describe a region, a material or an integral rather than one arrow.
const diagramReadings = {
 "4.20":{ρ:["R","Charge fills the ball on the right. Count the part inside the dashed sphere."],V:["r E","Follow the probe inward. The voltage rise adds the field along that walk."]},
 "4.36":{εᵣ:["R","Use the material value inside the outer circle."],E:["δ","Read the radial field at the dashed test surface."]},
 "4.24":{Eθ:["V θ","At the probe, move tangentially along the meridian to measure this component."],r:["V","Measure from the common center to the probe."]},
 "4.21":{ΔV:["a b c","Walk from the inner conductor to the outer one, splitting the integral at the middle circle."],ε:["s","Use the material at the probe. Crossing the middle circle changes the conversion from D to E."]},
 "4.22":{χ:["P","The susceptibility sets the polarization response throughout the cylinder."]},
 "4.26":{u:["r","Count the energy inside one thin shell."],W:["b r","Add the shells in the coating and the vacuum beyond it."]},
 "4.13":{Eᵢₙ:["P","Inside this cylinder the field points back against the polarization arrows."]},
 "4.15":{k:["P","This constant sets the strength of every radial polarization arrow."],σᵦ:["a b n","Use the normal on each wall. The inner and outer normals point in opposite radial directions."],ρᵦ:["r P","Compare the polarization flux on two neighboring spheres inside the material."]},
 "4.27":{D:["R","Count the free charge inside a closed surface around the polarized sphere."],U:["R E","Include the field inside the circle and in the vacuum outside."]},
 "4.30":{U:["p E","Compare the two arrows at the dipole’s position to get its energy."]},
 "4.35":{ρᵦ:["Pₓ x","Compare the polarization entering and leaving the highlighted slice."]},
 "4.38":{εᵣ:["R","The dielectric fills the circle. Outside it the probe is in vacuum."],pₑ:["V","Infer the effective moment from the voltage measured outside."]},
 "4.40":{Dₙ:["ε","Use the component perpendicular to the flat interface, along the normal arrow."]},
 "4.42":{α:["p","Polarizability describes the response of the single atom at the center."],N:["P","Count the atoms in a small volume of the surrounding material."],εᵣ:["E P","A bulk measurement averages over many of the dipoles around the cavity."]},
 "5.14":{k:["J s","Compare the current density at two distances from the wire axis."],Iₑ:["s J","Count only the current dots inside the dashed circle."]},
 "5.15":{z:["h","Measure height vertically from the dashed midplane."]},
 "5.18":{v:["K","The positive plate moves out of the board, along its sheet current."]},
 "5.16":{m:["q","Mass belongs to the particle following the curved track."],Δt:["v Δx","Time the particle between the two crossings used for the drift displacement."]},
 "5.37":{r:["z","Here the probe sits on the axis, so its distance from the center is the magnitude of z."],B:["z","Measure the axial field at the probe above the loop."]},
 "5.39":{σ:["dq","Count charge on the curved band. Its area differs from the flat disk inside the orbit."],ω:["dq","Watch the charge marker complete one turn about the vertical axis."],dI:["dq","The band charge passes a fixed point once per revolution."],dm:["A","Multiply the band current by the area of the flat orbit disk."]},
 "5.41":{m:["q","Mass belongs to the particle on the dashed circle."],Lz:["s φ̇","Measure the lever arm from the wire and the angular speed around it."]},
 "5.50":{R:["I","The narrow ellipses locate the two coils. R measures from each coil’s center to its wire."],κ:["B","Compare the plotted field on either side of the midpoint to see its curvature."]}
};

function linkedQuantities(id,symbols){
 return [...new Set(symbols.flatMap(k=>[k,...(diagramReadings[id]?.[k]?.[0].split(" ") || [])]))];
}

function coordinateRelation(id,symbol){
 if(symbol==="s" && ["4.21","5.14","5.41"].includes(id))return String.raw`s^2=x^2+y^2`;
 if(symbol==="s" && id==="5.39")return String.raw`s^2=x^2+y^2=R^2\sin^2\theta`;
 if(symbol==="θ" && ["4.24","4.38","5.39"].includes(id))return id==="5.39"?String.raw`z=R\cos\theta`:String.raw`z=r\cos\theta`;
 if(symbol==="r" && ["4.20","4.24","4.26","4.15","4.38","4.40","5.37"].includes(id))return String.raw`r^2=x^2+y^2+z^2`;
 return null;
}

function drawVariableNote(id,symbols){
 const box=$("diagramNote");
 box.replaceChildren();
 const vars=lectureFigures[id].vars,keys=Object.keys(vars);
 for(const symbol of symbols){
  const heading=document.createElement("button");
  heading.type="button";heading.dataset.variable=symbol;heading.className="chalk-variable";
  heading.style.color=lectureInks[keys.indexOf(symbol)];
  heading.textContent=symbolLabel(symbol)+" · "+vars[symbol];
  box.append(heading);
 }
 if(!symbols.length)return;
 const primary=symbols[0], equation=variableEquation(id,primary);
 if(equation){equation.className="context-equation";box.append(equation);}
 const coordinate=coordinateRelation(id,primary);
 if(coordinate){const math=reviewMath(coordinate);math.className="context-equation";box.append(math);}
 const reading=diagramReadings[id]?.[primary]?.[1];
 if(reading){const p=document.createElement("p");p.textContent=reading;box.append(p);}
}

// Physical origins in the sketch. A split view can have more than one origin.
const plotOrigins={
 "4.20":[[82,97],[236,97]],"4.36":[[147,109]],"4.24":[[146,113]],"4.21":[[131,108]],"4.22":[[139,111]],"4.26":[[131,108]],
 "4.13":[[139,111]],"4.15":[[137,108]],"4.27":[[121,109]],"4.30":[[45,185]],"4.35":[[48,150]],
 "4.38":[[132,117]],"4.40":[[115,112]],"4.42":[[148,108]],"5.14":[[142,104]],"5.15":[[63,108]],"5.18":[[64,114]],
 "5.16":[[52,107]],"5.37":[[145,154]],"5.39":[[147,116]],"5.41":[[139,113]]
};

function plotAxes(id){
 const [right,up]=diagramFrames[id][0], vars=Object.keys(lectureFigures[id].vars);
 const ink=k=>vars.includes(k)?lectureInks[vars.indexOf(k)]:coordinateInks[k];
 return (plotOrigins[id] || []).map(([x,y])=>{
  // Use the negative halves of the axes, leaving radial lengths and field arrows visible.
  const length=id==="4.20"?25:33;
  return '<g class="plot-axes" stroke-width="1.3">'+
   line(x-length,y,x,y,ink(right),'stroke-dasharray="2 2"')+line(x,y,x,y+length,ink(up),'stroke-dasharray="2 2"')+
   label(x-length-2,y+4,"−"+right,ink(right),10,"end")+label(x+3,y+length+7,"−"+up,ink(up),10)+
   circle(x,y,2.2,"#eef2dd","#284838")+'</g>';
 }).join("");
}

// Measure native MathML after layout so a long fraction or integral stays within
// its column. The expression retains its original MathML and accessible text.
function fitBoardMath(){
 const board=document.getElementById("boardFigure");
 for(const math of board.querySelectorAll("math")){
  const formula=math.closest(".katex");
  const cell=math.closest(".review-form,.context-equation,#setupMath,#workedSteps li>span");
  if(!formula || !cell)continue;
  const parent=cell.classList.contains("review-form")?cell.parentElement:cell;
  const style=getComputedStyle(cell);
  let available=parent.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight);
  if(parent!==cell){
   const groupStyle=getComputedStyle(parent);
   available-=parseFloat(groupStyle.paddingLeft)+parseFloat(groupStyle.paddingRight)+parseFloat(style.borderLeftWidth)+parseFloat(style.borderRightWidth);
  }
  const natural=math.getBoundingClientRect().width/(Number(formula.style.zoom)||1);
  if(natural>0 && available>0){
   const zoom=String(Math.min(1,Math.floor((available-2)/natural*100)/100));
   if(formula.style.zoom!==zoom)formula.style.zoom=zoom;
  }
 }
}
function bindBoardLayout(){
 let writingWidth=0;
 new ResizeObserver(([entry])=>{
 if(entry.contentRect.width!==writingWidth){
  writingWidth=entry.contentRect.width;
  fitBoardMath();
 }
 }).observe(document.getElementById("boardFigure"));
}
