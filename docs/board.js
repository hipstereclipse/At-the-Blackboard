"use strict";
const chalk="#eff4de", mint="#8bd9bf", gold="#f2c685", blue="#a5d7ed", pink="#f4a59a";
const line=(x,y,X,Y,color=chalk,extra="")=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${color}" ${extra}/>`;
const label=(x,y,t,color=chalk,size=15,anchor="start")=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${t}</text>`;
const curve=(d,color=chalk,fill="none",extra="")=>`<path d="${d}" fill="${fill}" stroke="${color}" ${extra}/>`;
const circle=(x,y,r,color=chalk,fill="none",extra="")=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${color}" fill="${fill}" ${extra}/>`;
const ellipse=(x,y,rx,ry,color,fill="none",extra="")=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" stroke="${color}" fill="${fill}" ${extra}/>`;
const arrow=(x,y,X,Y,color=chalk)=>{let a=Math.atan2(Y-y,X-x),l=Math.min(8,Math.hypot(X-x,Y-y)*.35);return line(x,y,X,Y,color)+curve(`M${X-l*Math.cos(a-.45)},${Y-l*Math.sin(a-.45)} L${X},${Y} L${X-l*Math.cos(a+.45)},${Y-l*Math.sin(a+.45)}`,color)};
const dash='stroke-dasharray="5 5"';
const fmt=x=>Number(x.toFixed(3)).toString();
function sphereDrawing(kind,p,focus){
 const cx=164,cy=125,R=84,r=p.radius*R;
 let s=circle(cx,cy,R,gold,"url(#ball)",'stroke-width="2"');
 // Project latitude circles and longitude ellipses onto the plane of the board.
 for(let j of [-.65,-.33,0,.33,.65])s+=ellipse(cx,cy+j*R*.95,R*Math.sqrt(1-j*j),R*.19*Math.sqrt(1-j*j),gold,"none",'opacity=".36" stroke-width="1"');
 for(let f of [.34,.72])s+=ellipse(cx,cy,R*f,R,gold,"none",'opacity=".34" stroke-width="1" transform="rotate(-12 164 125)"');
 s+=curve('M164 125 L228 71 A84 84 0 0 1 237 166 Z',gold,'#526950','stroke-linejoin="round"')+line(cx,cy,237,166,gold);
 if(kind==="sphere"||kind==="pointSphere"){
  if(kind==="sphere")for(let [x,y] of [[135,81],[157,64],[113,131],[125,165],[151,188],[189,170],[189,63],[100,108],[150,109],[187,138],[180,94]])s+=label(x,y,"+",gold,13);
  s+=`<g class="${focus?'volume-pulse':''}">`+circle(cx,cy,r,mint,"#82d4b52c",'stroke-width="2.3" stroke-dasharray="5 4"')+ellipse(cx,cy,r,r*.28,mint,"none",dash)+'</g>';
  s+=circle(cx,cy,3,chalk,chalk)+arrow(cx,cy,cx+r*.8,cy-r*.58,mint)+curve(`M${cx+r*.78} ${cy-r*.64} L245 61 L265 61`,mint)+label(267,65,"r",mint,20)+curve("M224 184 L246 196 L264 196",gold)+label(268,201,"R",gold,20);
  if(p.showProbe){
   s+=line(57,cy,cx-r,cy,chalk)+circle(cx-r,cy,3.5,chalk,chalk)+label(12,cy+4,"probe",chalk,14);
  }
  if(kind==="pointSphere")s+=label(150,146,"q",chalk,17);
 }else{
  const a=p.theta*Math.PI/180, rx=Math.sin(a)*R, y=cy-Math.cos(a)*R;
  s+=arrow(cx,cy,cx,19)+label(cx+6,24,"+z")+line(cx,cy,cx+rx,y,mint)+ellipse(cx,y,Math.max(.1,rx),Math.max(.1,rx*.19),mint,"#91d7b538",'stroke-width="3"');
  s+=label(248,65,"θ = "+p.theta+"°",mint,15)+curve(`M${cx+rx} ${y} L252 104 L277 104`,mint)+label(276,125,"band",mint,15);
 }
 return s;
}
function drawing(kind,p,focus=false,stage=0){
 let s="",cx=160,cy=124;
 if(kind==="disk")return arrow(cx,190,cx,30)+label(cx+7,36,"+z")+ellipse(cx,145,96,32,gold,"url(#ball)",'stroke-width="2"')+ellipse(cx,145,66,22,mint,"none",'stroke-width="5"')+line(cx,145,cx+66,145,mint)+label(cx+29,139,"s",mint)+arrow(183,166,202,162,mint)+label(258,150,"R",gold)+label(87,208,"strip width ds",mint);
 if(["sphere","pointSphere","shell"].includes(kind))return sphereDrawing(kind,p,focus);
 if(["coax","energy","angular","cylinder","wire","polar","cavity","half","radialShell","permanent"].includes(kind)){
  if(kind==="wire"&&stage===2){
   s=arrow(48,192,305,192)+arrow(48,192,48,39)+label(308,198,"s")+label(28,38,"Bφ")+label(168,212,"a");
   let pts=(type)=>Array.from({length:111},(_,i)=>{let x=i/55;return (i?'L':'M')+(48+120*x)+' '+(192-93*(x<1?(type==='surface'?0:x*x):1/x))}).join(' ');
   return s+curve(pts("bulk"),mint,"none",'stroke-width="3"')+curve(pts("surface"),gold,"none",dash)+label(193,53,"bulk",mint)+label(193,75,"skin",gold);
  }
  let outer=78,inner=kind==="coax"?26:40;
  s=circle(cx,cy,outer,gold,"url(#ball)",'stroke-width="2"');
  if(["coax","energy","angular","cavity"].includes(kind))s+=circle(cx,cy,inner,chalk,kind==="cavity"?"#253f39":"#65716a")+label(cx-7,cy+6,kind==="energy"?"+":kind==="angular"?"M":kind==="cavity"?"E":"+",chalk,18);
  if(kind==="coax")s+=circle(cx,cy,53,mint,"none",dash)+label(194,91,"b",mint)+label(170,109,"a")+label(221,84,"c",gold);
  if(["energy","angular"].includes(kind))s+=line(cx+12,cy+12,cx+inner*.8,cy+inner*.6,mint)+label(195,151,"a",mint)+label(225,172,"b",gold);
  if(kind==="radialShell"){
   s+=circle(cx,cy,38,mint,"#294535")+arrow(cx-37,cy,cx-13,cy,blue)+label(cx-35,cy-7,"n̂",blue)+arrow(cx+44,cy,cx+71,cy,mint)+label(cx+48,cy-8,"P",mint)+label(cx+18,cy+37,"a")+label(cx+59,cy+63,"b",gold);
  }
  if(kind==="permanent")for(let y of [cy-35,cy,cy+35])s+=arrow(cx-35,y,cx+35,y,mint);
  if(kind==="angular")for(let x of [49,269])s+=arrow(x,178,x,77,mint)+label(x-5,65,kind==="angular"?"E₀":"p",mint);
  if(kind==="wire")s+=circle(cx,cy,48,mint,"none",dash)+circle(cx,cy,7,chalk,chalk)+label(171,130,"+z")+arrow(cx,cy,cx+48,cy-4,mint)+label(208,117,"s",mint)+label(240,164,"a",gold);
  if(kind==="cylinder")s+=arrow(85,cy,221,cy,mint)+label(157,111,"P",mint,18)+label(224,128,"+",gold,21)+label(83,128,"−",blue,21);
  if(kind==="half")s+=line(33,cy,295,cy,mint)+circle(cx,cy,38,chalk,"#757970")+label(cx-13,cy+5,"V₀")+label(241,95,"ε₀")+label(243,158,"ε",mint);
  if(kind==="polar")s+=arrow(cx,cy+20,cx,cy-23,gold)+label(172,124,"p",gold);
  if(kind==="cavity")s+=arrow(234,cy,277,cy,mint)+label(252,111,"P",mint);
  return s;
 }
 if(["sheets","slab","graded","tilt","arcs"].includes(kind)){
  if(kind==="tilt")return line(45,103,290,49,gold)+line(45,143,290,197,gold)+arrow(163,145,163,94,mint)+label(174,124,"p",mint)+label(46,196,"narrow")+label(253,218,"wide");
  if(kind==="arcs")return line(20,129,329,129,gold)+curve("M48 129 A48 48 0 0 1 144 129 A48 48 0 0 0 240 129",mint,"none",'stroke-width="3"')+arrow(49,129,49,92,mint)+label(60,97,"v",mint)+label(254,145,"sheet",gold);
  if(kind==="slab")return curve("M42 67 H288 V172 H42 Z",gold,"#b3966438")+label(292,77,"+a",gold)+label(292,175,"−a",gold)+line(30,120,290,120,chalk,dash)+label(280,116,"0")+curve("M85 86 H244 V152 H85 Z",mint,"none",dash)+arrow(207,86,122,86,mint)+arrow(121,152,205,152,mint)+label(117,125,"⊙ J  (+x)",gold)+label(203,206,"+y →");
  if(kind==="graded")return curve("M48 65 H280 V181 H48 Z",mint,"url(#grad)")+line(46,65,283,65,gold)+line(46,181,283,181,gold)+arrow(163,163,163,89)+label(176,125,"D")+label(286,70,"d")+label(286,185,"0");
  let isolated=p.sheet==="self",external=p.sheet==="other",ghost=isolated?'opacity=".15"':'';
  s+=line(48,78,279,78,gold,'stroke-width="4"')+label(48,62,"+σ",gold)+label(155,62,"⊙ K₊   (+x)",gold,17);
  s+=`<g ${ghost}>`+line(48,174,279,174,blue,'stroke-width="4"')+label(48,199,"−σ",blue)+label(155,201,"⊗ K₋   (−x)",blue,17)+'</g>';
  if(!isolated)s+=arrow(122,124,external?167:212,124,mint)+label(102,149,external?"B lower only":"B gap",mint);
  if(isolated)s+=label(86,133,"self-field hidden",mint);
  return s+label(281,130,"+y →",chalk,13);
 }
 if(["loop","pair","biot"].includes(kind)){
  let sign=p.reverse?-1:1;
  s+=arrow(cx,201,cx,29)+label(cx+7,31,"+z");
  for(let y of kind==="pair"?[90,161]:[151]){
   s+=ellipse(cx,y,81,26,gold,"#d3bd7520",'stroke-width="2.5"')+arrow(cx-6*sign,y+26,cx+18*sign,y+26,gold)+label(249,y+5,"I",gold,17);
  }
  if(kind==="loop")s+=arrow(cx,151,cx,151-83*sign,mint)+label(cx+9,sign>0?82:224,"m",mint,18)+label(45,64,sign>0?"CCW":"CW",gold);
  if(kind==="pair")s+=line(263,90,263,161,mint)+label(272,131,"d",mint);
  if(kind==="biot")s+=circle(cx,52,3,mint,mint)+label(169,49,"observation",mint)+circle(cx+81,151,3,gold,gold)+arrow(cx+79,149,cx+3,55,blue)+label(215,99,"r − r′",blue)+label(222,181,"source",gold)+line(cx,151,cx+80,151,gold)+label(192,145,"R",gold);
  return s;
 }
 return s;
}
function plateSVG(kind,p,focus=false,stage=0){
 const description=kind==="disk"?"A flat spinning disk, with a narrow charge strip at cylindrical radius s.":kind==="loop"?(p.reverse?"Clockwise current gives moment along negative z.":"Counterclockwise current gives moment along positive z."):bank[state.id]?.caption||"Geometry construction";
 return `<svg class="plate" viewBox="0 0 344 246" role="img" aria-label="${description}"><defs><radialGradient id="ball" cx=".33" cy=".27" r=".86"><stop stop-color="#afb77d" stop-opacity=".47"/><stop offset=".68" stop-color="#687d5d" stop-opacity=".42"/><stop offset="1" stop-color="#233f38" stop-opacity=".8"/></radialGradient><linearGradient id="grad"><stop stop-color="#435f54"/><stop offset="1" stop-color="#9bc9ab"/></linearGradient></defs><g stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" font-family="BoardSerif,Georgia,serif" font-style="italic">${drawing(kind,p,focus,stage)}</g></svg>`;
}
