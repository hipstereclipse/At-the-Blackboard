"use strict";
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shapes={map:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',book:'<path d="M12 5C9 3 5 3 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1v15"/>',settings:'<path d="M4 6h5m5 0h6M4 12h10m5 0h1M4 18h2m5 0h9"/><circle cx="11.5" cy="6" r="2.3"/><circle cx="16.5" cy="12" r="2.3"/><circle cx="8.5" cy="18" r="2.3"/>',replay:'<path d="M4 10a8 8 0 1 1 1 8M4 4v6h6"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',hint:'<path d="M8 15c0-2-3-3-3-7a7 7 0 0 1 14 0c0 4-3 5-3 7l-1 2H9zM10 21h4"/>'};
const ico=k=>`<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">${shapes[k]}</svg>`;
const key="blackboard.phy524.v1";
let state={id:"4.20",route:"sprint",lessons:{},lectures:{},queue:[],scores:[],completed:{},skills:{},session:null,sound:false,reduced:matchMedia("(prefers-reduced-motion: reduce)").matches,visits:0,routeDone:{}};
let persistent=true;
try{const saved=JSON.parse(localStorage.getItem(key));if(saved&&bank[saved.id])Object.assign(state,saved)}catch{persistent=false}
const params={radius:.5,theta:55,reverse:false,sheet:"both"};
const blank=(index=0,seed=0)=>({index,seed,answers:{},hint:0,help:"",assisted:false,attempts:0,done:false,feedback:"",checks:[],revealed:false,focus:false});
const routePlan=()=>state.route==="sprint"?sprint:state.route==="all"?circled:full;
const routeNames={sprint:"Spherical sprint",all:"All circled problems",full:"Full recommended bank"};
const routeTimes={sprint:"30–45 min",all:"85–125 min",full:"130–190 min"};
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{persistent=false}if($("saveStatus"))$("saveStatus").innerHTML='<i class="save-dot"></i>'+(persistent?"Saved on this device":"Saved for this session");}
function pos(){if(state.session)return state.session.pos;return state.lessons[state.id]??=blank()}
function lessonNow(){return bank[state.id]}
function taskNow(){const l=lessonNow(),p=pos();if(state.session)return state.session.skillIndex!=null?revisit(l.id,state.session.skillIndex,p.seed):l.transfer(p.seed);if(p.index<l.steps.length){
 if(l.id==="5.37"&&p.model?.reverse){
  if(p.index===0)return step("Orient the area","The loop now runs clockwise as viewed from +z. Curl your fingers with the reversed current.",[slot("Area vector","−πR² ẑ","πR² ẑ","2πR ẑ"),slot("m","−IπR² ẑ","IπR² ẑ","−IπR ẑ")],"Keep the +z label fixed and curl your fingers along the new current. Only your thumb has changed direction. The disk still has exactly the same area. Clockwise circulation gives −ẑ as its positive normal. The moment points down with magnitude IπR².","Point your fingers along the displayed current.");
  if(p.index===1)return step("Observe from two directions","For the reversed loop, m points along −z. Give the signed far B_z in units of μ₀|m|/(4πr³).",[slot("On axis","−2","+2","−1"),slot("At equator","+1","−1","0")],"Imagine putting a compass on the axis and a second one at the equator. Reverse the current without moving either instrument. Each current element makes the opposite field at each compass, so the sums must reverse too. Both fields reverse when m reverses. On axis B points along m, at the equator it points opposite.","Take +z as positive even after reversing the current.");
  if(p.index===2)return pick("Recover the axial limit","The current is clockwise from +z. Which signed B_z survives at large |z|, with I the positive magnitude?",["−μ₀IR²/(2|z|³)","μ₀IR²/(2|z|³)","−μ₀I/(2|z|)"],"Stand below the loop this time. The denominator of the exact field depends on the square of your axial coordinate, so stepping to the opposite side cannot change its sign. At large distance it tends to |z|³. The reversed current gives a negative axial component on either side.","Use the same axis before and after flipping the current.");
 }
 return l.steps[p.index];
}if(l.core&&p.index===l.steps.length)return l.check;if(l.core&&p.index===l.steps.length+1)return l.transfer(p.seed);return null}
function quiz(){return !!(state.session||(lessonNow().core&&pos().index>=lessonNow().steps.length))}
function shuffle(options,salt){let a=[...options],seed=Array.from(state.id+String(pos().index)+String(pos().seed)+salt).reduce((n,c)=>Math.imul(n,31)+c.charCodeAt(0)>>>0,7);for(let i=a.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const artPath=f=>"assets/"+f+".webp";
let anim = 0, settler = 0, voiceAudio = null;
const voicePlayer = new Audio();
let voiceTurn = 0;
let lastVoiceKey = "";
function still(){
 clearInterval(anim);
 clearTimeout(settler);
 $("mentor").src = artPath("speech0");
 $("pointerLine").innerHTML = "";
}
function stopTalk(){
 variableAside.stop();
 ++voiceTurn;
 scrub = null;
 idleVoiceTime = 0;
 const previous = voiceAudio;
 voiceAudio = null;
 if(previous){
  previous.pause();
  previous.removeAttribute("src");
  previous.load();
 }
 updateLecturePlay();
 still();
}
function clip(frames, fps, duration){
 still();
 $("mentor").src = artPath(frames[0]);
 if(!state.reduced){
  let frame = 0;
  anim = setInterval(() => { $("mentor").src = artPath(frames[++frame % frames.length]); }, 1000 / fps);
 }
 if(duration !== undefined) settler = setTimeout(still, duration);
}
const lectureStages = ["orientation", "foundation", "explain", "symbols", "worked", "review"];
function lectureStage(){
 if(quiz()) return null;
 const stage = state.lectures[state.id] || (taskNow() ? "orientation" : "practice");
 return stage === "practice" ? null : stage;
}
function setLectureStage(stage, focus = true, playback){
 stopTalk();
 state.lectures[state.id] = stage;
 lastVoiceKey = "";
 displayVoiceCaption("");
 render();
 if(focus) ($("qtitle") || $("continueRoute"))?.focus({preventScroll:true});
 if(taskNow() || lectureStage()) speak(currentVoiceKey(),false,playback);
}
function updateLecturePlay(){
 const button = $("lecturePlay");
 if(!button) return;
 const label = voiceAudio ? (voiceAudio.paused ? "Resume lecture" : "Pause lecture") : "Play lecture";
 button.textContent = label;
}
function resumeVoice(){
 variableAside.stop();
 const turn = voiceTurn;
 state.sound = true;
 save();
 voiceAudio.play().catch(()=>{ if(turn === voiceTurn) speak(lastVoiceKey || currentVoiceKey()); });
 voiceControls();
}
function toggleVoicePlayback(){
 if(voiceAudio){
  if(voiceAudio.paused) resumeVoice();
  else voiceAudio.pause();
  updateLecturePlay();
  syncVoiceTimeline();
  return;
 }
 state.sound = true;
 save();
 voiceControls();
 speak(lastVoiceKey || currentVoiceKey(),!!pos().feedback);
}
function renderLecture(stage){
 const index = lectureStages.indexOf(stage);
 const next = lectureStages[index + 1];
 const previous = lectureStages[index - 1];
 const [heading, working] = lectureBoards[state.id][index];
 const passage = recordedVoice[state.id + "/" + stage]?.text ?? lessonNow().concept;
 const handoff = pos().index || pos().done || pos().attempts ? "Return to practice" : "Try the problem";
 const nextLabel = ["Explore the concept", "See the picture", "Meet the variables", "Work an example", "Review the variables", handoff][index];
 $("task").innerHTML = `<div class="kicker">Blackboard lecture &nbsp;·&nbsp; ${index + 1} / ${lectureStages.length}</div>
  <h2 id="qtitle" tabindex="-1">${esc(heading)}</h2>
  <p class="lecture-passage">${passage.split(/(?<=[.!?])\s+(?=\S)/u).map((sentence,i)=>`<span data-sentence="${i}">${variableWords(state.id,sentence,lectureTextFocus(state.id,stage,i))}</span>`).join(" ")}</p>
  <p class="lecture-working">${variableWords(state.id,working)}</p>
  <div class="actions"><button id="lecturePlay" class="${state.sound ? "secondary" : "primary"}">Play lecture</button>
  <button id="lectureNext" class="${state.sound ? "primary" : "secondary"}">${nextLabel} ${ico("arrow")}</button></div>
  <div class="aux">${previous ? '<button id="lectureBack" class="quiet">Previous passage</button>' : ""}
  ${next && stage !== "worked" ? `<button id="lectureSkip" class="quiet">Go to pre-problem review</button>` : ""}</div>`;
 lectureFigurePlayer.highlightTranscript();
 $("lecturePlay").onclick = toggleVoicePlayback;
 $("lectureNext").onclick = () => setLectureStage(next || "practice");
 if(previous) $("lectureBack").onclick = () => setLectureStage(previous);
 if($("lectureSkip")) $("lectureSkip").onclick = () => setLectureStage("review");
}
function voiceLine(event = "prompt"){
 const l = lessonNow(), p = pos();
 if(event === "hint" || event === "help") return "shared/" + event;
 if(event === "feedback" && !p.done){
  if(p.feedback.startsWith("Enter each")) return "shared/incomplete";
  if(!quiz() && l.id === "4.20" && p.index < 2)
   return p.feedback.startsWith("Place the dashed") ? "shared/radius" : "shared/volume";
  if(!quiz() && l.id === "5.18" && p.index === 2) return "shared/self";
  if(!quiz() && l.id === "5.39" && p.index === 1 && p.feedback.includes("every latitude")) return "shared/band";
  return "shared/retry";
 }
 if(state.session || p.index >= l.steps.length){
  if(event === "feedback") return p.revealed ? "shared/solution" : "shared/checked";
  if(state.session?.skillIndex != null) return "shared/review";
  return l.id + (!state.session && p.index === l.steps.length ? "/check" : "/transfer");
 }
 const mode = l.id === "5.37" && p.model?.reverse ? "reverse" : "steps";
 return [l.id, mode, p.index, event === "feedback" ? 1 : 0].join("/");
}
function currentVoiceKey(){
 const stage = lectureStage();
 if(stage) return state.id + "/" + stage;
 const p = pos();
 if(p.feedback) return voiceLine("feedback");
 if(p.help && p.help !== "menu") return voiceLine("help");
 if(p.hint) return voiceLine("hint");
 return voiceLine();
}
function voiceControls(){
 $("muteVoice").hidden = !state.sound;
 $("replay").innerHTML = ico("replay") + (state.sound ? " Replay" : " Listen");
 $("replay").disabled = !taskNow() && !lectureStage();
 updateLecturePlay();
}
function displayVoiceCaption(text){
 $("voiceCaption").textContent = text;
 $("voiceCaption").hidden = !text;
}
function yieldToStudent(){
 if(voiceAudio) stopTalk();
}
function speak(key, gesture = false, playback = {}){
 stopTalk();
 lastVoiceKey = key;
 displayVoiceCaption("");
 const autoplay = playback.autoplay ?? state.sound;
 idleVoiceTime = playback.offset || 0;
 syncVoiceTimeline();
 if(!autoplay && !playback.prepare) return;
 const line = recordedVoice[key];
 if(!line){ displayVoiceCaption("The recorded line is unavailable. The exercise is shown in the question panel."); return; }
 const stage = lectureStage();
 if(!stage) displayVoiceCaption(line.text);
 const audio = voicePlayer;
 const turn = voiceTurn;
 audio.src = audio.canPlayType('audio/ogg; codecs="opus"') ? line.file : line.fallback;
 voiceAudio = audio;
 audio.defaultPlaybackRate = audio.playbackRate = state.voiceRate || 1;
 audio.preservesPitch = true;
 if(idleVoiceTime) audio.currentTime = idleVoiceTime;
 audio.onloadedmetadata = () => {
  if(voiceAudio !== audio || turn !== voiceTurn) return;
  if(playback.offset && Math.abs(audio.currentTime - playback.offset) > .12)
   audio.currentTime = Math.min(playback.offset,Math.max(0,audio.duration-.05));
  syncVoiceTimeline();
 };
 const pointing = gesture || stage === "explain";
 const frames = pointing
  ? (lessonNow().diagram === "shell" ? ["talk4","talk5","talk6","talk5","talk7","talk4"] : ["point0","point1","point2","point1","point3","point0"])
  : ["speech0","speech1","speech2","speech1","speech3","speech0"];
 function unavailable(error){
  if(voiceAudio !== audio || turn !== voiceTurn || (error?.name==="AbortError" && audio.paused)) return;
  stopTalk();
  const message = error?.name === "NotAllowedError" ? "Select Replay to listen." : "Audio playback is unavailable.";
  displayVoiceCaption(stage ? message : line.text + " " + message);
 }
 audio.onplaying = () => {
  if(voiceAudio !== audio || turn !== voiceTurn) return;
  updateLecturePlay();
  clip(frames, 7);
  reviewBoard.resume();
  lectureFigurePlayer.wake();
  if(!state.reduced && !stage && gesture && (key === "shared/hint" || key === "shared/help")) pointAt(diagramKind());
 };
 audio.onwaiting = audio.onpause = () => { if(voiceAudio === audio && turn === voiceTurn && (audio.paused || audio.readyState < 3)){still();updateLecturePlay();} };
 audio.onended = () => {
  if(voiceAudio !== audio || turn !== voiceTurn) return;
  voiceAudio = null;
  idleVoiceTime = line.duration || 0;
  syncVoiceTimeline();
  still();
  if(stage && lectureStage() === stage){
   const next = lectureStages[lectureStages.indexOf(stage) + 1];
   setLectureStage(next || "practice", $("task").contains(document.activeElement));
  }
 };
 audio.onerror = unavailable;
 if(autoplay) audio.play().catch(unavailable);
 else audio.load();
}
function mute(){
 state.sound = false;
 stopTalk();
 displayVoiceCaption("");
 voiceControls();
 save();
}
function teachingGesture(){const l=lessonNow(),p=pos();if(state.reduced)return;
 let pair=l.diagram==="shell"?[4,5]:l.diagram==="angular"?[2,3]:["sphere","pointSphere"].includes(l.diagram)?[0,1]:[6,7];
 clip(pair.map(i=>"gesture"+i),1.8,2800);pointAt(l.diagram);
}
function pointAt(kind){const model=diagramModel();let svg=$("pointerLine"),frame=$("mentor").getBoundingClientRect(),b=svg.getBoundingClientRect(),fig=document.querySelector("#boardFigure .plate");if(!fig||!b.width)return;
 let point=fig.createSVGPoint();const target=kind==="shell"?[164+84*Math.sin(model.theta*Math.PI/180),125-84*Math.cos(model.theta*Math.PI/180)]:kind==="angular"?[106,68]:kind==="sphere"||kind==="pointSphere"?[164-84*model.radius,125]:kind==="biot"?[241,151]:[98,120];[point.x,point.y]=target;let end=point.matrixTransform(fig.getScreenCTM()),x=end.x-b.left,y=end.y-b.top;svg.innerHTML=line(frame.left-b.left+frame.width*.80,frame.top-b.top+frame.height*.22,x,y,"#f3d9a8",'stroke-width="1.2" stroke-dasharray="3 5" opacity=".7"')+circle(x,y,4,gold);}
function syncParams(){const p=pos();Object.assign(params,{radius:state.id==="4.20"&&p.index===1 ? .7 : .5,theta:55,reverse:false,sheet:"both"},p.model||{})}
function diagramKind(){
 const stage=lectureStage(), l=lessonNow();
 if(l.id==="5.37" && stage==="explain") return "biot";
 if(l.id==="5.39" && (stage==="orientation" || stage==="foundation" || (!stage && pos().index===0 && !state.session))) return "disk";
 return l.diagram;
}
function diagramModel(){
 const stage=lectureStage();
 const model=stage ? {radius:.5,theta:55,reverse:false,sheet:"both"} : params;
 if(stage && state.id==="4.20"){
  model.showProbe=true;
  if(stage==="orientation") model.radius=1.15;
  if(stage==="worked") model.radius=1/3;
 }
 if((stage==="explain" || stage==="worked") && state.id==="5.39") model.theta=30;
 return model;
}
function updateDiagram(){
 const p=pos(), kind=diagramKind(), stage=lectureStage(), model=diagramModel();
 if(stage) lectureFigurePlayer.open(stage);
 else {
  lectureFigurePlayer.clear();
  $("boardFigure").innerHTML=plateSVG(kind,model,p.focus,p.index);
 }
 $("chalkTitle").textContent=({
 biot:"Pair opposite current elements",
 radialShell:"The inward cavity normal",permanent:"Uniform frozen polarization",disk:"A narrow strip on the disk",sphere:"A concentric Gaussian surface",pointSphere:"Flux through a shrinking sphere",angular:"The ℓ = 1 boundary problem",shell:"One latitude at a time",wire:!stage&&p.index===2?"Two current distributions":"A circular Ampèrian path",slab:"A rectangle in the yz plane",loop:model.reverse?"Clockwise from +z":"Counterclockwise from +z",sheets:"Two moving sheets",coax:"One charge, two media",energy:"Integrate one shell at a time",cylinder:"Transverse polarization",polar:"An axial dipole",pair:"Equal currents, common axis",half:"The equatorial interface",graded:"Permittivity varies across the gap",arcs:"A pair of cyclotron arcs",tilt:"Compare neighboring positions",cavity:"A spherical cavity"})[kind];
 if(stage) $("chalkTitle").textContent=lectureBoards[state.id][lectureStages.indexOf(stage)][0];
}
function setModel(k,v){yieldToStudent();params[k]=v;pos().model={...params};save();updateDiagram();tutorChat.refresh()}
function renderBoard(){
 const l=lessonNow(),p=pos(),t=taskNow(),stage=lectureStage(),guided=!stage&&!quiz()&&!!t;
 $("chapter").textContent="CHAPTER 0"+state.id[0];$("title").textContent=l.title;$("locator").innerHTML=(l.core?'<i></i> Red-circled':'Second pass')+' &nbsp;·&nbsp; Problem '+l.id+' · p. '+l.pg;
 $("figNo").textContent="FIG. "+l.id;$("figureLabel").textContent=l.id+"  /  "+({sphere:"Gaussian surface",shell:"Rotating charge",angular:"Dielectric interface",pointSphere:"Singular source"}[l.diagram]||l.skill);voiceControls();
 const kind=diagramKind();
 $("capText").textContent=stage==="orientation" && state.id==="4.20" ? "The probe is just outside the gold ball. The dashed sphere encloses all the charge in either arrangement." :
  stage && state.id==="4.20" && stage==="worked" ? "The dashed surface is at one third of the ball’s radius." :
  kind==="biot" ? "A current element on the rim and an observation point on the loop axis. The blue arrow joins source to observer." :
  kind==="shell" && stage ? "The highlighted ring lies thirty degrees down from the spin axis." :
  kind==="disk"?"A flat disk spins about +z. Charge on the narrow strip at radius s travels around the highlighted circular orbit.":l.caption;$("noteBody").innerHTML='<p>'+variableWords(state.id,l.concept)+'</p><button id="revisitLecture" class="textbtn">Revisit the lecture</button>'+(l.law!==l.concept?'<p>'+variableWords(state.id,l.law)+'</p>':'')+(mini[l.id]?'<details><summary>Work a tiny example</summary><p>'+variableWords(state.id,mini[l.id][0])+'</p><details><summary>Check that step</summary><p>'+variableWords(state.id,mini[l.id][1])+'</p></details></details>':'');$("notes").hidden=!!stage||quiz();if($("notes").hidden)$("notes").open=false;
 $("revisitLecture").onclick=()=>setLectureStage("orientation");
 let c="";if(guided&&l.id==="4.20"&&p.index===1)c='<label class="tool-line">Gaussian radius <input id="radius" type="range" min="0.1" max="1" step="0.05" value="'+params.radius+'"><output id="radiusOut">'+fmt(params.radius)+' R</output></label>';
 if(guided&&l.diagram==="shell"&&p.index>0)c='<label class="tool-line">Latitude θ <input type="range" id="theta" min="5" max="175" value="'+params.theta+'"><output id="thetaOut">'+params.theta+'°</output></label>';
 if(guided&&l.id==="5.37"&&!p.done)c='<div class="tool-line"><button class="chip" id="reverse">Reverse current ↺</button><span id="moment"></span></div>';
 if(guided&&l.id==="5.18"&&p.index===2)c='<div class="tool-line"><button class="chip" id="self">Isolate upper plate</button><button class="chip" id="other">Restore lower sheet</button><span id="sheetInfo"></span></div>';
 if(guided&&l.id==="4.20"&&p.index===4&&p.done)c='<div class="tiny">Voltage rise · example with εᵣ = 2</div><div class="split-drop"><span class="outside">∞ → R · 80%</span><span class="inside">R → 0 · 20%</span></div>';
 if(guided&&l.id==="4.36"&&p.index===2)c='<label class="tool-line">Test radius δ <input id="tinySphere" type="range" min="0.03" max="0.9" step="0.01" value="'+params.radius+'"><output id="tinyOut">δ = '+fmt(params.radius)+' R</output></label>';
 if(!stage)$("capText").innerHTML=variableWords(state.id,$("capText").textContent);
 $("experiment").innerHTML=c;updateDiagram();
 if($("tinySphere"))$("tinySphere").oninput=e=>{setModel("radius",+e.target.value);$("tinyOut").textContent="δ = "+fmt(params.radius)+" R · flux = ηq"};
 if($("radius"))$("radius").oninput=e=>{setModel("radius",+e.target.value);$("radiusOut").textContent=fmt(params.radius)+" R"};
 if($("theta"))$("theta").oninput=e=>{setModel("theta",+e.target.value);$("thetaOut").textContent=params.theta+"° · ring radius "+fmt(Math.sin(params.theta*Math.PI/180))+" R"};
 if($("reverse")){const display=()=>$("moment").textContent="m_z = "+(params.reverse?"−":"+")+"IπR²";display();$("reverse").onclick=()=>{setModel("reverse",!params.reverse);p.answers={};p.checks=[];p.feedback="";save();renderTask();display();speak(voiceLine())}}
 if($("self")){const info=()=>$("sheetInfo").textContent=params.sheet==="other"?"External field only":params.sheet==="self"?"Upper self-field hidden":"Both sheets";info();$("self").onclick=()=>{setModel("sheet","self");info()};$("other").onclick=()=>{setModel("sheet","other");info()}}
}
const normalize=x=>String(x).trim().replaceAll("−","-").replaceAll("µ","μ").replaceAll("²","2").replaceAll("·","").replace(/\s+/g,"");
const unitGroups=[{m:1,cm:.01,mm:.001},{m2:1,"m^2":1,cm2:.0001,"cm^2":.0001},{V:1,mV:1e-3,kV:1e3},{C:1,nC:1e-9,"μC":1e-6,uC:1e-6,pC:1e-12},{T:1,mT:1e-3,"μT":1e-6,uT:1e-6,nT:1e-9},{Pa:1,kPa:1e3,mPa:1e-3},{"V/m":1,"N/C":1,"kV/m":1e3,"mV/m":1e-3},{"Am2":1,"A*m^2":1,"Am^2":1,"A*m2":1,"J/T":1,"mAm2":.001,"Acm2":.0001}];
function numberAndUnit(raw){let s=normalize(raw);let m=s.match(/^([+-]?(?:(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?))(?:\/([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?))?(.*)$/i);if(!m)return null;return {n:+m[1]/(m[2]===undefined?1:+m[2]),u:m[3]}}
function numeric(raw,f){let n=numberAndUnit(raw);if(!n||!Number.isFinite(n.n))return false;let want=normalize(f.unit);if(n.u&&n.u!==want){let g=unitGroups.find(g=>Object.hasOwn(g,want)&&Object.hasOwn(g,n.u));if(!g)return false;n.n*=g[n.u]/g[want]}return Math.abs(n.n-f.correct)<=Math.max(1e-12,Math.abs(f.correct)*.016)}
function chargeCoef(raw){let s=normalize(raw).replaceAll("×","*").replaceAll("(","").replaceAll(")","");if(!/^[\dQq./*+-]+$/.test(s)||!(s.match(/q/ig)||[]).length||s.match(/q/ig).length!==1)return NaN;s=s.replace(/([\d.])\*?[Qq]/,"$1").replace(/[Qq]\*?/,"1");let n=numberAndUnit(s);return n&&!n.u?n.n:NaN}
const openingWrite=()=>state.id==="4.20"&&pos().index===1&&!state.session;
function assess(f,raw,i){if(openingWrite())return Math.abs(chargeCoef(raw)-(i===0?1:.125))<.0001;return f.options?raw===f.correct:numeric(raw,f)}
function queueReview(){let l=lessonNow();if(!l.core)return;let index=state.session?.skillIndex??(state.session?l.steps.length+1:pos().index);let entry=state.queue.find(item=>item.id===l.id&&item.index===index);if(entry)entry.ready=false;else state.queue.push({id:l.id,skill:l.skill,index,ready:false});state.skills[l.skill]=(state.skills[l.skill]||0)+1}
function choose(i,v){yieldToStudent();pos().answers[i]=v;save()}
function renderFields(t){const p=pos();return t.fields.map((f,i)=>{
 const msg=p.checks.length?`<small class="${p.checks[i]?"checked":""}">${p.checks[i]?"✓ Correct":"↻ Revisit this field"}</small>`:"";
 if(f.options&&t.fields.length===1&&!openingWrite())return `<div class="choices" role="group" aria-label="${esc(f.label)}">${shuffle(f.options,f.label).map((o,j)=>`<button class="choice" type="button" data-value="${esc(o)}" aria-pressed="${p.answers[i]===o}" ${p.done?"disabled":""}><span class="ballot">${String.fromCharCode(65+j)}</span>${esc(o)}</button>`).join("")}</div>`;
 const attrs=`id="field${i}" data-field="${i}" ${p.done?"disabled":""}`;
 let control=f.options&&!openingWrite()?`<select ${attrs}><option value="">Choose a term…</option>${shuffle(f.options,f.label).map(o=>`<option ${p.answers[i]===o?"selected":""}>${esc(o)}</option>`).join("")}</select>`:`<input ${attrs} type="text" autocomplete="off" spellcheck="false" placeholder="${openingWrite()?"Expression in Q":f.unit?"Answer in "+esc(f.unit):"Number or fraction"}" value="${esc(p.answers[i]||"")}">`;
 return `<div class="field"><label for="field${i}">${esc(f.label)}${f.unit?" ("+esc(f.unit)+")":""}</label>${control}${msg}</div>`;
 }).join("")}
function helpText(p,t,l){
 if(p.help==="law")return l.law;if(p.help==="factor")return l.factor;if(p.help==="algebra")return l.algebra;
 return p.hint===1?t.cue||l.concept:p.hint===2?l.law+" "+l.factor:p.hint===3?t.work:"";
}
function renderTask(){
 const stage=lectureStage();
 if(stage){renderLecture(stage);return}
 let l=lessonNow(),p=pos(),t=taskNow();if(!t){finishCard();return}
 let closed=quiz(),total=l.steps.length+(l.core?2:0),num=p.index+1;
 let labelText=state.session?(state.session.kind==="mixed"?"Mixed retrieval":"Fresh retrieval"):closed?"Closed-hint quiz":l.core?"Guided practice":"Second-pass practice";
 let d=state.session?state.session.index+1:num,den=state.session?state.session.ids.length:total;
 $("task").innerHTML=`<div class="kicker"><span>${labelText} &nbsp;·&nbsp; ${d} / ${den}</span><span class="stepmark" aria-hidden="true">${Array.from({length:den},(_,i)=>'<i class="'+(i<d?'filled':'')+'"></i>').join("")}</span></div><h2 tabindex="-1" id="qtitle">${esc(t.title)}</h2><p class="prompt">${variableWords(state.id,t.prompt)}</p><form id="answerForm">${renderFields(t)}${p.feedback?`<div id="response" role="status" class="feedback ${p.done&&!p.revealed?'good':''}"><strong>${p.done?(p.revealed?"Worked solution":"That’s right."):"Try that step again."}</strong>${variableWords(state.id,p.done ? t.work : p.feedback)}</div>`:""}
 <div class="actions">${p.done?`<button type="button" class="primary" id="next">Continue ${ico("arrow")}</button>`:`<button type="submit" class="primary">${p.attempts?"Check again":l.id==="4.20"&&p.index===0&&!state.session?"Check prediction":"Check answer"} ${ico("arrow")}</button>${!closed?'<button type="button" class="secondary" id="hint">'+ico("hint")+' Hint</button>':''}`}</div></form>
 ${!closed&&!p.done&&(p.hint||p.help)?`<div class="help-content" role="status">${variableWords(state.id,helpText(p,t,l))}</div>`:""}
 ${!p.done?`<div class="aux"><button class="quiet" id="unknown">I don’t know</button>${!closed?'<button class="quiet" id="ask">Ask a question</button>':''}<button class="quiet" id="skip">Move on →</button></div>`:""}
 ${p.help&&!closed&&!p.done?`<div class="help-tools">${[["law","Why this law?"],["factor","Where did that factor come from?"],["algebra","One more algebra step"]].map(([v,n])=>`<button data-help="${v}">${n}</button>`).join("")}</div>`:""}
 ${l.id==="4.20"&&p.index===1&&p.done&&!p.assisted&&!state.lessons[l.id]?.warmMiss?`<div class="help-tools"><button data-jump="4.36">Try the singularity · 4.36</button><button data-jump="4.24">Try angular matching · 4.24</button></div>`:""}`;
 document.querySelectorAll(".choice").forEach(b=>b.onclick=()=>{choose(0,b.dataset.value);document.querySelectorAll(".choice").forEach(x=>x.setAttribute("aria-pressed",x===b))});
 document.querySelectorAll("[data-field]").forEach(e=>e.oninput=()=>choose(+e.dataset.field,e.value));
 $("answerForm").onsubmit=e=>{e.preventDefault();if(!p.done)submit()};
 if($("next"))$("next").onclick=advance;
 if($("hint"))$("hint").onclick=()=>hint();if($("unknown"))$("unknown").onclick=()=>closed?reveal():hint();
 if($("ask"))$("ask").onclick=()=>{p.help=p.help?"":"menu";save();renderTask()};
 document.querySelectorAll("[data-help]").forEach(b=>b.onclick=()=>{p.help=b.dataset.help;p.assisted=true;queueReview();save();renderTask();speak(voiceLine("help"),true);if(!state.sound)teachingGesture()});
 document.querySelectorAll("[data-jump]").forEach(b=>b.onclick=()=>go(b.dataset.jump));
 if($("skip"))$("skip").onclick=()=>{p.assisted=true;queueReview();if(closed)score(false);advance()};
}
function score(pass){let p=pos();if(p.scored)return;p.scored=true;state.scores.push({id:state.id,skill:lessonNow().skill,stage:state.session?"retrieval":p.index===lessonNow().steps.length?"check":"transfer",seed:p.seed,pass,at:Date.now()})}
function submit(){let p=pos(),t=taskNow(),l=lessonNow(),closed=quiz();
 const checks=t.fields.map((f,i)=>assess(f,p.answers[i],i));p.checks=checks;const placement=!openingWrite()||Math.abs(params.radius-.5)<.001;
 if(t.fields.some((_,i)=>!String(p.answers[i]||"").trim())){p.feedback="Enter each requested part, then check your answer.";save();renderTask();speak(voiceLine("feedback"));return}
 state.queue.forEach(q=>{if(q.id!==l.id)q.ready=true});p.attempts++;if(closed)score(checks.every(Boolean)&&placement&&!p.assisted);
 if(checks.every(Boolean)&&placement){p.done=true;p.feedback=t.work;if(state.session&&!p.assisted&&p.attempts===1)state.queue=state.queue.filter(q=>q.id!==state.id||q.index!==state.session.skillIndex);if(!l.core)state.completed[l.id]=true}
 else{p.assisted=true;p.focus=true;queueReview();if(l.id==="4.20"&&p.index<2)p.warmMiss=true;
 const wrong=checks.findIndex(x=>!x),sel=p.answers[wrong];p.feedback=!placement?"Place the dashed surface at half the ball’s radius, then check the two charges.":t.errors?.[sel]||(openingWrite()&&wrong===1&&chargeCoef(sel)===1?"You counted the entire ball. Only the lit inner volume is enclosed. Scale each of its three dimensions by one half.":closed?"Check the sign, region and scale. Your first attempt is recorded. You can retry or reveal the calculation.":t.cue||l.law);
 if(l.id==="5.18"&&p.index===2){p.model={...params,sheet:"self"};syncParams()}
 }
 save();renderBoard();renderTask();speak(voiceLine("feedback"),p.done);
 if(!state.sound && p.done) clip(["teach2","teach3"],5,1100);

}
function hint(){let p=pos();p.assisted=true;p.help="";p.hint=Math.min(3,p.hint+1);queueReview();if(p.hint===3){reveal();return}save();renderTask();speak(voiceLine("hint"),true);if(!state.sound)teachingGesture()}
function reveal(){let p=pos(),t=taskNow();p.revealed=p.done=p.assisted=true;p.feedback=t.work;p.checks=[];queueReview();if(quiz())score(false);save();renderTask();speak(voiceLine("feedback"),true)}
function go(id,review=false){stopTalk();lastVoiceKey="";displayVoiceCaption("");if(state.session&&!review){state.session=null}if(id!==state.id)state.visits++;state.id=id;syncParams();if($("drawer").open)$("drawer").close();$("notes").open=false;render();window.scrollTo(0,0);if(taskNow())speak(currentVoiceKey())}
function advance(){const p=pos(),l=lessonNow();stopTalk();lastVoiceKey="";displayVoiceCaption("");
 if(state.session){let s=state.session;if(++s.index<s.ids.length){s.pos=blank(0,s.pos.seed+1);go(s.ids[s.index],true);return}const back=s.back;if(s.kind==="mixed")state.routeDone.sprint=true;state.session=null;go(back);return}
 const warm=p.warmMiss,seed=p.seed;state.lessons[l.id]=Object.assign(blank(p.index+1,seed),{warmMiss:warm},l.id==="5.37"&&p.index+1<l.steps.length?{model:p.model}:{});syncParams();if(!taskNow()){state.completed[l.id]=true}
 render();if(taskNow()){speak(currentVoiceKey());$("qtitle").focus({preventScroll:true})}
}
function startReview(ids,kind,skillIndex=null){const back=state.session?.back||state.id,seed=1+Math.max(0,...state.scores.map(s=>s.seed||0),...ids.map(id=>state.lessons[id]?.seed||0));state.session={ids,kind,back,skillIndex,index:0,pos:blank(0,seed)};go(ids[0],true)}
function nextLesson(){const q=state.queue.find(q=>q.id!==state.id&&q.ready);if(q){startReview([q.id],"review",q.index);return}const next=routePlan().find(id=>!state.completed[id]);if(next){go(next);return}if(state.route==="sprint"&&!state.routeDone.sprint){startReview(["4.36","5.39","4.24"],"mixed");return}openMap()}
function finishCard(){const l=lessonNow(),scores=state.scores.filter(s=>s.id===l.id&&s.stage!=="retrieval").slice(-2);
 $("task").innerHTML=`<div class="kicker">Practice complete</div><h2>${l.short}</h2><p>${l.core?esc(scores.filter(s=>s.pass).length+" / 2 quiz items correct on the first unaided attempt."):"Your worked practice is saved."}</p><p>${state.queue.some(q=>q.id===l.id)?"A fresh unaided problem is queued for a later return.":"You can revisit the setup or carry the idea into the next problem."}</p><div class="actions"><button class="primary" id="continueRoute">Continue route →</button>${l.core?'<button class="secondary" id="fresh">Fresh transfer</button>':''}<button class="secondary" id="restart">Rework setup</button></div>`;
 $("continueRoute").onclick=nextLesson;if($("fresh"))$("fresh").onclick=()=>startReview([l.id],"review");$("restart").onclick=()=>{state.lessons[l.id]=blank(0,pos().seed+1);state.lectures[l.id]="orientation";go(l.id)}
}
function renderRoute(){const plan=routePlan(),i=plan.indexOf(state.id),start=Math.min(Math.max(i-1,0),Math.max(plan.length-4,0));$("routeBox").innerHTML=`<div class="route-head"><div><h2>${routeNames[state.route]}</h2><p>${plan.length} problems${state.route==="sprint"?" + mixed retrieval":""} &nbsp;·&nbsp; ${routeTimes[state.route]} at a paper-and-pencil pace</p></div><button class="textbtn" id="routeChange">Change route ↗</button></div><div class="route-grid">${plan.slice(start,start+4).map(id=>`<button class="route-card ${id===state.id?'current':''}" data-route-id="${id}"><div class="r-type"><strong>${id}</strong> &nbsp; / &nbsp; ${id===state.id?"At the board":state.completed[id]?"Completed":bank[id].core?"Red-circled":bank[id].group}</div><div class="r-name">${bank[id].short}<span>${id===state.id?"●":"↗"}</span></div></button>`).join("")}</div>`;
 document.querySelectorAll("[data-route-id]").forEach(b=>b.onclick=()=>go(b.dataset.routeId));$("routeChange").onclick=openMap;
}
function render(){document.body.classList.toggle("reduced",state.reduced);renderBoard();renderTask();renderRoute();syncVoiceTimeline();tutorChat.sync();save()}
const mini={
 "4.20":["Try a ball with Q = 27 nC and examine r = R/3. First draw the inner sphere and label its radius.","Its volume fraction is (1/3)³. It encloses 1 nC. A bead carrying the same Q would put all 27 nC inside."],
 "4.21":["Let both intervals double the radius, b/a = c/b = 2. Sketch the same Dₛ curve through both layers.","Each drop contains ln 2. If εᵣ = 4, the outer drop is one quarter of the inner drop. Add the two before finding capacitance."],
 "4.22":["Suppose χₑ = 2. Write E_in + P/(2ε₀) = E₀; the two terms on the left have field units.","Now P/(2ε₀) = E_in. The applied field divides into two equal terms, so E_in = E₀/2."],
 "4.24":["Look at the metal’s north pole, then its equator. Both points must share a potential, although cosθ changes from 1 to 0.","If the potential there contains (Aa + B/a²) cosθ, its coefficient must vanish. Multiplying by a² gives B = −Aa³."],
 "4.26":["Draw an imaginary boundary at b = 2a in vacuum. Compare ∫ₐ²ᵃ dr/r² with ∫₂ₐ∞ dr/r².","Both give 1/(2a). Inserting a dielectric inside that boundary cuts the first energy contribution by εᵣ while the other stays fixed."],
 "4.36":["A bead has q = +4 nC and εᵣ = 2. The free D flux is +4 nC. The ε₀E flux inside is +2 nC.","The remaining +2 nC is the outward P flux. Bound charge enclosed by a tiny sphere is its negative, −2 nC."],
 "5.14":["Try a wire with total I = 8 A and J = ks. At half radius first compare the areas, then compare mean densities.","The area fraction is 1/4 and mean J is halved, so 1 A is enclosed. A surface-only distribution encloses zero at the same radius."],
 "5.15":["From the center, move the top and bottom legs to z = ±a/3. Compare the current they enclose with a loop reaching ±a.","Both have length L. Their enclosed areas are 2aL/3 and 2aL, so the inner field magnitude is one third of its edge value."],
 "5.18":["Imagine the lower sheet alone gives 2 μT just above it. Put the upper sheet back and look just below that sheet.","The gap field is now 4 μT. For the force on the upper sheet retain the original 2 μT from the lower source."],
 "5.37":["Let the loop’s oriented area be +0.03 m² ẑ and the current 2 A. Put the units beside the area before multiplying.","m = +0.06 A·m² ẑ. An equatorial observer far away sees B along −z. An axial observer sees it along +z."],
 "5.39":["Move a tiny charge in one circle of radius R/2. Write down its period, then picture the disk enclosed by the orbit.","The enclosed area is πR²/4. Compared with an equal charge at radius R turning at the same ω, it contributes one quarter as much moment."]
};
function dialog(title,html,preservePosition=false){if(preservePosition){variableAside.stop();voiceAudio?.pause();}else stopTalk();$("drawerTitle").textContent=title;$("drawerBody").innerHTML=html;if(!$("drawer").open)$("drawer").showModal();$("drawer").scrollTop=0}
function mapItems(filter=""){
 const term=filter.trim().toLowerCase(),groups=[["Electric fields in matter",["4.20","4.36","4.24","4.21","4.22","4.26"]],["Currents and magnetic moments",["5.14","5.15","5.18","5.37","5.39"]],["Chapter 4 · Basic",["4.13","4.15","4.27"]],["More advanced",["4.30","4.35","4.36","4.38","4.40","4.42"]],["Chapter 5 · Second pass",["5.16","5.41"]],["Quals 2023",["5.50"]]];
 let html="";for(const [name,ids] of groups){const found=ids.filter(id=>[id,name,bank[id].title,bank[id].short,bank[id].skill,bank[id].concept].join(" ").toLowerCase().includes(term));if(!found.length)continue;
 html+=`<h3>${name}</h3><div class="map-list">${found.map(id=>{const l=bank[id],s=state.scores.filter(s=>s.id===id&&s.stage==="transfer").at(-1);return `<button class="map-item" data-go="${id}"><span>${l.core?'<i class="redring"></i>':''}<b>${id}</b> ${l.title}</span><small>${id==="4.36"?"Advanced · ":""}${s?(s.pass?"Transfer ✓":"Transfer ↻"):state.completed[id]?"Completed":id===state.id?"At the board":"p. "+l.pg}</small></button>`}).join("")}</div>`;
 }
 $("mapList").innerHTML=html||"<p>No matching problems.</p>";document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));
}
function openMap(){
 dialog("Practice map",`<label for="routeSelect" class="tiny">Study route</label><div class="tool-line"><select id="routeSelect">${Object.keys(routeNames).map(k=>`<option value="${k}" ${state.route===k?"selected":""}>${routeNames[k]} · ${routeTimes[k]}</option>`).join("")}</select><button id="startRoute" class="primary">Resume route</button></div><div class="help-tools"><button id="mixed">Mixed spherical check</button></div>
 ${state.queue.length?`<h3>Revisit by skill</h3>${[...new Set(state.queue.map(q=>q.skill))].map(sk=>`<p>${esc(sk)}<br>${state.queue.filter(q=>q.skill===sk).map(q=>`<button class="chip" data-review="${q.id}" data-skill-index="${q.index}">${q.id} · ${esc(bank[q.id].steps[q.index]?.title||"Quiz retry")}</button>`).join(" ")}</p>`).join("")}`:""}
 <label for="search" class="tiny" style="display:block;margin-top:18px">Find a problem</label><input id="search" type="search" placeholder="Number, topic, or method…"><div id="mapList"></div>`);
 $("search").oninput=e=>mapItems(e.target.value);mapItems();
 $("startRoute").onclick=()=>{let r=$("routeSelect").value,old=state.route;state.route=r;const ids=routePlan();go(r===old&&ids.includes(state.id)&&!state.completed[state.id]?state.id:ids.find(id=>!state.completed[id])||ids[0])};
 $("mixed").onclick=()=>startReview(["4.20","5.39","4.24","4.36"],"mixed");document.querySelectorAll("[data-review]").forEach(b=>b.onclick=()=>startReview([b.dataset.review],"review",Number(b.dataset.skillIndex)));
}
function wedge(theta){const t=theta*Math.PI/180,x=153+71*Math.sin(t),y=103-71*Math.cos(t),px=153+34*Math.sin(t),py=103-34*Math.cos(t);
 return `<svg class="plate" viewBox="0 0 340 215" role="img" aria-label="Spherical wedge at ${theta} degrees measured down from positive z"><g stroke-width="1.5">${ellipse(153,103,74,23,gold,"none",dash)+circle(153,103,74,gold,"none",'opacity=".55"')+arrow(153,169,153,14)+label(160,24,"+z")+curve(`M153 103 L${x} ${y} l8 4 -5 8 Z`,mint,"#80cfac55")+arrow(153,103,x,y,mint)+curve(`M153 69 A34 34 0 0 1 ${px} ${py}`,blue)+label(239,75,"θ = "+theta+"°",blue)+label(198,183,"r sinθ = "+fmt(Math.sin(t))+" r",mint)}</g></svg>`;}
function openReference(){
 dialog("Quick reference",`<div class="reference"><details open><summary>Quantities and SI units</summary><table class="ref-table"><tbody>${[
 ["p · P","Electric dipole moment (C·m) · polarization, dipole moment per volume (C/m²)."],
 ["E · D","Electric field (V/m or N/C) · displacement (C/m²). D = ε₀E + P. In isotropic linear matter D = εE."],
 ["ε · εᵣ","Permittivity ε in F/m. Relative permittivity εᵣ = ε/ε₀ is dimensionless."],
 ["I · K · J","Current in A · sheet current per transverse width in A/m · volume current per transverse area in A/m²."],
 ["m · mass","Magnetic dipole moment in A·m². Particle mass in kg enters the equation of motion."],
 ["A · area","Vector potential A in T·m gives B = ∇ × A. An oriented geometric area has units m²."],
 ["B · μ₀","Magnetic flux density in T. μ₀ has units T·m/A."]].map(([a,b])=>`<tr><th>${a}</th><td>${b}</td></tr>`).join("")}</tbody></table></details>
 <details open><summary>Spherical coordinates and normals</summary><div class="refsvg" id="wedge"></div><label class="tool-line">Polar angle θ <input id="refTheta" type="range" min="2" max="178" value="55"><output id="refAngle">55°</output></label><p>θ sweeps down from +z. φ runs around z. The wedge edges have lengths dr, r dθ and r sinθ dφ. Their product is dτ = r² sinθ dr dθ dφ.</p><p>On a sphere d𝐚 = r̂ r² sinθ dθ dφ. Integrating gives 4πr². The material normal at an inner cavity points toward its center. A radial distance scales as r, an area as r² and a volume as r³.</p></details>
 <details><summary>Potential and dielectric interfaces</summary><p>E = −∇V points downhill. Eᵣ = −∂V/∂r and Eθ = −(1/r)∂V/∂θ. For an ordinary interface take n̂ from medium 1 to 2. Then (D₂−D₁)·n̂ = σ_free and tangential E is continuous in electrostatics.</p><p>In a charge-free homogeneous region, axisymmetry admits sums of (Aℓrˡ + Bℓ/rˡ⁺¹)Pℓ(cosθ). The applied uniform field drives ℓ = 1.</p></details>
 <details><summary>Build the Biot–Savart integrand</summary><div class="refsvg">${plateSVG("biot",params).replace(/aria-label="[^"]*"/,'aria-label="Loop source at R s-hat and observation point on positive z, linked by their displacement"')}</div><p>Source r′ = R ŝ(φ′), observation r = z ẑ, displacement r−r′ = z ẑ − R ŝ. For counterclockwise current, dℓ′ = R dφ′ φ̂.</p><p>dℓ′ × (r−r′) = R dφ′(z ŝ + R ẑ). Opposite azimuths cancel the ŝ parts. Multiply the surviving term by μ₀I/[4π(R²+z²)³ᐟ²] and integrate φ′ from 0 to 2π.</p></details>
 <details><summary>Permanent dipoles and cyclotron motion</summary><p>In an external field, τ = p × E and U = −p·E for a permanent electric dipole. For a permanent magnetic moment, τ = m × B and U = −m·B. Torque is about the dipole’s center. An aligned moment has the lowest energy.</p><p>In a uniform static B with no electric force, nonrelativistic v⊥ sets the radius m v⊥/(|q|B). The parallel speed stays constant and gives pitch v∥T, with T = 2πm/(|q|B). The charge sign sets the turning sense.</p></details>
 <details><summary>Chapter 4 refresher</summary><p>Identify free and bound charge. Try D flux only if symmetry determines direction and makes its normal magnitude constant on your surface. For angular problems match potentials across regions. Check P·n̂ at every surface and −∇·P in the bulk.</p></details>
 <details><summary>Chapter 5 refresher</summary><p>Label the source I, K or J. Use Ampère when a path makes the circulation simple, Biot–Savart when individual source elements must be added, and m = I𝐚 for a loop’s dipole moment. Compute interaction forces using the external field.</p></details></div>`);
 $("wedge").innerHTML=wedge(55);$("refTheta").oninput=e=>{$("wedge").innerHTML=wedge(+e.target.value);$("refAngle").textContent=e.target.value+"°"};
}
window.openTutorSettings = settings;
function settings(){
 dialog("Tutor settings", '<label class="switch"><input type="checkbox" id="sound"> Play recorded Feynman voice lines</label><label class="switch"><input type="checkbox" id="motion"> Reduce motion</label><p>The synthetic voice of this illustrated portrayal uses the Feroxworks Golden Flux cast. The recordings play offline.</p><p>Play lecture introduces the problem, explains what to watch for, and leads into the concept, physical picture, variables and worked example. Use the bottom slider to move through the explanation and Speed to set the narration rate. The example builds the math beside the diagram. A review of the variables and their circled formulas comes before the question. Pause to work on paper, or choose Go to pre-problem review to start sooner. Listen or Replay reads the current turn. Each explanation plays at its recorded speed. Choosing or entering an answer stops the voice. Mute stops playback immediately. Tab moves between controls and Escape closes this panel.</p>',true);
 tutorChat.settings($("drawerBody"));
 $("sound").checked = state.sound;
 $("motion").checked = state.reduced;
 $("sound").onchange = e => {
  if(!e.target.checked){ mute(); return; }
  state.sound = true;
  voiceControls();save();
  if(taskNow()) speak(lastVoiceKey || currentVoiceKey());
 };
 $("motion").onchange = e => {
  state.reduced = e.target.checked;still();
  document.body.classList.toggle("reduced",state.reduced);lectureFigurePlayer.wake();save();
 };
}
function credits(){dialog("Sources & credits",'<p><em>At the Blackboard with Richard Feynman</em> is an illustrated historical portrayal. The teaching dialogue and practice variants were written for this tutor.</p><h3>Physics and study priorities</h3><p>David J. Griffiths, <em>Introduction to Electrodynamics</em>, fifth edition, Chapters 4–5. Each board identifies the problem and printed page. The four-page PHY 524 final-review scan supplied the priority map, coordinate conventions and quantity reminders. The local fields–matter guide informed the staged constructions.</p><p>Current board · Problem '+state.id+' · printed p. '+lessonNow().pg+'.</p><h3>Recorded narration</h3><p>These original teaching lines are synthetic performances generated with the Feroxworks Golden Flux Feynman profile and the local Qwen3-TTS Base model. The casting reference comes from the 1964 Messenger Lectures.</p><h3>Classroom artwork</h3><p>New raster artwork made with native image generation: a blank oak-framed classroom board, eight exam gestures edited from the Golden Flux lecturer, and four mouth positions edited from its talking sheet. Requests specified tracing a Gaussian sphere, pointing at an interface, sweeping a latitude band and inviting an explanation, with fixed feet and a locked speech pose.</p><p>Reused from the supplied Feroxworks Golden Flux art: measured teaching, speaking and gesture-speaking frames for listening, thinking, writing and explanation. Diagram overlays are drawn locally.</p><h3>Local fonts</h3><p>Adwaita Sans and Liberation Serif. Font licenses accompany the offline assets.</p>')}
$("mapButton").innerHTML=ico("map")+"<span>Practice map</span>";$("mapButton").setAttribute("aria-label","Practice map");$("mapButton").onclick=openMap;
$("refButton").innerHTML=ico("book")+"<span>Quick reference</span>";$("refButton").setAttribute("aria-label","Quick reference");$("refButton").onclick=openReference;
$("settingsButton").innerHTML=ico("settings");$("settingsButton").onclick=settings;$("credits").onclick=credits;
$("closeDrawer").onclick=()=>$("drawer").close();$("drawer").onclick=e=>{if(e.target===$("drawer")&&e.clientX<$("drawer").getBoundingClientRect().left)$("drawer").close()};
$("muteVoice").onclick = mute;
$("replay").onclick = () => {
 state.sound = true; save(); voiceControls();
 speak(lastVoiceKey || currentVoiceKey(), !!pos().feedback);
};
for(const event of ["pointerdown","focusin"]){
 $("task").addEventListener(event,e=>{
  if(e.target.closest(".choice,[data-field]")) yieldToStudent();
 });
 $("experiment").addEventListener(event,e=>{
  if(e.target.closest("input,button")) yieldToStudent();
 });
}
window.addEventListener("pagehide", stopTalk);
bindBoardLayout();variableAside.bind();tutorChat.bind();bindVoiceTransport();syncParams();render();if(!tutorChat.restore()&&taskNow())speak(currentVoiceKey());
