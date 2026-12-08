"use strict";

const lectureFigurePlayer = (() => {
 let view = null, animation = 0, lastFrame = "", selected = -1;
 const localTime = () => voiceAudio?.readyState >= 1 ? voiceAudio.currentTime : idleVoiceTime;

 function clear() {
  variableAside.stop();
  cancelAnimationFrame(animation);
  animation = 0;
  view = null;
  $("figureGuide").hidden = true;
  $("boardFigure").closest(".board").classList.remove("narrated-figure","review-board","worked-board","introduction-board");
 }

 function open(stage) {
  clear();
  const id = state.id, index = lectureStages.indexOf(stage);
  const recording = recordedVoice[id + "/" + stage], figure = lectureFigures[id];
  const sentences = recording.text.split(/(?<=[.!?])\s+(?=\S)/u);
  let position = 0;
  const entries = stage==="review" ? problemReviews[id].sequence.split(" ").map(()=>"") : figure.cues[index].split(" ");
  const cues = entries.map((entry,i) => {
   const [symbols,target] = entry.split("@");
   if (target !== undefined) position = Number(target);
   return {symbols:symbols ? symbols.split("+") : [], position, start:recording.sentenceStarts[i], sentence:sentences[i]};
  });
  view = {id,stage,cues,vars:figure.vars};
  selected = -1;
  lastFrame = "";
  $("boardFigure").closest(".board").classList.add("narrated-figure");
  $("boardFigure").innerHTML = '<svg class="plate lecture-plate" viewBox="0 0 340 211" role="img"><g id="lectureMarks" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"></g></svg>';
  const board=$("boardFigure"), axes=diagramAxes(id);
  if(stage==="review"){
   reviewBoard.open();
   board.insertAdjacentHTML("afterbegin",'<div class="quantity-sketch"><svg class="plate lecture-plate" viewBox="0 0 340 283" role="img" aria-label="Problem diagram and coordinate axes"><g id="lectureMarks" stroke-width="1.8"></g>'+axes+'</svg><div id="diagramNote"></div></div>');
  } else {
   board.firstElementChild.setAttribute("viewBox","0 0 340 283");
   board.firstElementChild.insertAdjacentHTML("beforeend",axes);
  }
  if(stage==="symbols"){
   board.closest(".board").classList.add("introduction-board");
   board.insertAdjacentHTML("beforeend",'<div id="diagramNote"></div>');
  }
  if(stage==="worked"){
   $("boardFigure").closest(".board").classList.add("worked-board");
   $("boardFigure").insertAdjacentHTML("beforeend",'<ol id="workedSteps" aria-label="Worked calculation"></ol>');
  }
  $("figureGuide").hidden = false;
  $("figureVariables").innerHTML = Object.entries(figure.vars).map(([symbol,name],i) =>
   `<button type="button" class="figure-variable" data-symbol="${esc(symbol)}" data-variable="${esc(symbol)}" aria-label="Explain ${esc(symbolLabel(symbol))}, ${esc(name)}"><span class="variable-symbol" style="--ink:${lectureInks[i]}">${esc(symbolLabel(symbol))}</span><span class="variable-name">${esc(name)}</span></button>`).join("");
  $("figurePrev").onclick = () => jump(selected - 1);
  $("figureNext").onclick = () => jump(selected + 1);
  sync(localTime());
 }

 function jump(i) {
  if (!view?.cues[i]) return;
  const resume = variableAside.stop();
  const offset = view.cues[i].start;
  view.manualCue = voiceAudio?.paused !== false ? i : null;
  if (voiceAudio?.readyState >= 1) {
   voiceAudio.currentTime = offset;
   if (resume) resumeVoice();
   idleVoiceTime = offset;
   syncVoiceTimeline();
  } else {
   speak(view.id + "/" + view.stage, false, {autoplay:resume || (!!voiceAudio && !voiceAudio.paused),prepare:true,offset});
  }
 }

 function sync(seconds = localTime()) {
  if (!view) return;
  view.seconds=seconds;
  const {cues,id,stage,vars} = view;
  const i = Math.max(0,cues.findLastIndex(c => c.start <= seconds + .001));
  const cue = cues[i], prev = cues[Math.max(0,i-1)];
  const elapsed = Math.max(0,seconds - cue.start);
  // Stop exactly at the target before the next cue, even in a short sentence.
  const duration = Math.min(1.3,(cues[i+1]?.start - cue.start || 2)*.8);
  const progress = state.reduced || view.manualCue === i ? 1 : Math.min(1,elapsed/duration);
  const eased = progress*progress*(3-2*progress);
  const position = Number((prev.position+(cue.position-prev.position)*eased).toFixed(4));
  const orbitTime = id==="5.39" && stage!=="review" && !state.reduced ? Math.floor(seconds*24)/24 : 0;
  if (stage==="review") reviewBoard.sync(i,elapsed,state.reduced || view.manualCue===i);
  const aside=variableAside.symbol();
  const symbols=aside?[aside]:stage==="review"?reviewBoard.focus():cue.symbols;
  const frame = [i,position,orbitTime,...symbols].join("/");
  if (frame === lastFrame) return;
  lastFrame = frame;
  const contextual=stage==="review" || stage==="symbols";
  const focus=linkedQuantities(id,symbols);
  let drawingPosition=position;
  if(stage==="review" || (aside && stage==="symbols")){
   const entries=lectureFigures[id].cues[lectureStages.indexOf("symbols")].split(" ");
   let pose=0;
   drawingPosition=Number(entries[0].split("@")[1]);
   for(const entry of entries){
    const [keys,value]=entry.split("@");
    if(value!==undefined)pose=Number(value);
    if(keys.split("+").includes(symbols[0])){drawingPosition=pose;break;}
   }
  }
  if(contextual && id==="4.21" && symbols[0]==="D")drawingPosition=.55;
  const {marks,equation}=lectureDrawing(id,stage,i,drawingPosition,focus,orbitTime);
  $("lectureMarks").innerHTML=marks+(contextual?plotAxes(id):"");
  if(contextual && view.note!==symbols.join("/")){
   drawVariableNote(id,symbols);
   view.note=symbols.join("/");
  }
  if(stage!=="review"){
   const math = equation.replace(/\{([^}]+)\}/g,(_,symbol) =>
   `<b data-variable="${esc(symbol)}" style="color:${lectureInks[Object.keys(vars).indexOf(symbol)]}">${esc(symbolLabel(symbol))}</b>`);
   if(view.math !== math){ $("figureEquation").innerHTML = math; view.math = math; }
  }
  if(contextual)for(const mark of $("boardFigure").querySelectorAll("math [data-variable]")){
   mark.classList.toggle("spoken-quantity",symbols.includes(mark.dataset.variable));
  }
  variableAside.highlightBoard();
  if (selected !== i) {
   selected = i;
   if(stage==="worked") showWorkedSteps(id,i);
   $("figureCount").textContent = "Sentence "+(i+1)+" of "+cues.length;
   $("figurePrev").disabled = i===0;
   $("figureNext").disabled = i===cues.length-1;
   $("capText").innerHTML = variableWords(id,cue.sentence,lectureTextFocus(id,stage,i));
   if(stage!=="review") $("boardFigure").firstElementChild.setAttribute("aria-label",cue.sentence+" In focus: "+cue.symbols.map(k=>k+", "+vars[k]).join(". "));
   if(stage!=="review") for(const row of $("figureVariables").children) row.classList.toggle("selected",cue.symbols.includes(row.dataset.symbol));
   highlightTranscript();
  }
  if(contextual || stage==="worked"){
   const layout=[i,...symbols,stage==="review"?$("reviewChoice").value:""].join("/");
   if(view.layout!==layout){view.layout=layout;fitBoardMath();}
  }
 }

 function highlightTranscript() {
  const spans = document.querySelectorAll(".lecture-passage [data-sentence]");
  for(const span of spans) span.classList.toggle("current-sentence",+span.dataset.sentence===selected);
 }

 function animate() {
  animation = 0;
  if (!view || !voiceAudio || voiceAudio.paused || voiceAudio.ended || state.reduced || document.hidden) return;
  sync();
  animation = requestAnimationFrame(animate);
 }
 function wake() {
  sync();
  if (!animation) animate();
 }
 function refresh(){lastFrame="";sync(view?.seconds);}
 function context() {
  if (!view) return null;
  if(view.stage==="review")return reviewBoard.context();
  const cue = view.cues[selected];
  const calculation=view.stage==="worked" ? workedMath[view.id].filter(([start])=>start<=selected).map(([,step,equation])=>({step,equation})) : undefined;
  return {calculation,sentence:cue.sentence,variables:Object.fromEntries(cue.symbols.map(k=>[k,view.vars[k]])),equation:$("figureEquation").textContent};
 }
 document.addEventListener("visibilitychange",wake);
 return {open,clear,sync,wake,context,highlightTranscript,refresh};
})();
