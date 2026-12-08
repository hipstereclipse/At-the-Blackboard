"use strict";

const lectureFigurePlayer = (() => {
 let view = null, animation = 0, lastFrame = "", selected = -1;
 const localTime = () => voiceAudio?.readyState >= 1 ? voiceAudio.currentTime : idleVoiceTime;

 function clear() {
  cancelAnimationFrame(animation);
  animation = 0;
  view = null;
  $("figureGuide").hidden = true;
  $("boardFigure").closest(".board").classList.remove("narrated-figure","review-board","worked-board");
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
  if(stage==="review") reviewBoard.open();
  if(stage==="worked"){
   $("boardFigure").closest(".board").classList.add("worked-board");
   $("boardFigure").insertAdjacentHTML("beforeend",'<ol id="workedSteps" aria-label="Worked calculation"></ol>');
  }
  $("figureGuide").hidden = false;
  $("figureVariables").innerHTML = Object.entries(figure.vars).map(([symbol,name],i) =>
   `<div class="figure-variable" data-symbol="${esc(symbol)}"><dt style="--ink:${lectureInks[i]}">${esc(symbolLabel(symbol))}</dt><dd>${esc(name)}</dd></div>`).join("");
  if(stage==="review"){
   for(const chip of $("figureVariables").children){
    const name=chip.querySelector("dd"),button=document.createElement("button");
    button.type="button";button.className="variable-link";button.textContent=name.textContent;
    button.setAttribute("aria-label","Show "+symbolLabel(chip.dataset.symbol)+" on the review board");
    button.onclick=()=>reviewBoard.inspect(variableRow(id,chip.dataset.symbol));name.replaceChildren(button);
   }
  }
  $("figurePrev").onclick = () => jump(selected - 1);
  $("figureNext").onclick = () => jump(selected + 1);
  sync(localTime());
 }

 function jump(i) {
  if (!view?.cues[i]) return;
  const offset = view.cues[i].start;
  view.manualCue = voiceAudio?.paused !== false ? i : null;
  if (voiceAudio?.readyState >= 1) {
   voiceAudio.currentTime = offset;
   idleVoiceTime = offset;
   syncVoiceTimeline();
  } else {
   speak(view.id + "/" + view.stage, false, {autoplay:!!voiceAudio && !voiceAudio.paused,prepare:true,offset});
  }
 }

 function sync(seconds = localTime()) {
  if (!view) return;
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
  const frame = [i,position,orbitTime].join("/");
  if (stage==="review") reviewBoard.sync(i,elapsed,state.reduced || view.manualCue===i);
  if (frame === lastFrame) return;
  lastFrame = frame;
  if (stage!=="review") {
   const {marks,equation} = lectureDrawing(id,stage,i,position,cue.symbols,orbitTime);
   $("lectureMarks").innerHTML = marks;
   const math = equation.replace(/\{([^}]+)\}/g,(_,symbol) =>
   `<b style="color:${lectureInks[Object.keys(vars).indexOf(symbol)]}">${esc(symbolLabel(symbol))}</b>`);
   if(view.math !== math){ $("figureEquation").innerHTML = math; view.math = math; }
  }
  if (selected !== i) {
   selected = i;
   if(stage==="worked") showWorkedSteps(id,i);
   $("figureCount").textContent = "Sentence "+(i+1)+" of "+cues.length;
   $("figurePrev").disabled = i===0;
   $("figureNext").disabled = i===cues.length-1;
   $("capText").textContent = cue.sentence;
   if(stage!=="review") $("boardFigure").firstElementChild.setAttribute("aria-label",cue.sentence+" In focus: "+cue.symbols.map(k=>k+", "+vars[k]).join(". "));
   if(stage!=="review") for(const row of $("figureVariables").children) row.classList.toggle("selected",cue.symbols.includes(row.dataset.symbol));
   highlightTranscript();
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
 function context() {
  if (!view) return null;
  if(view.stage==="review")return reviewBoard.context();
  const cue = view.cues[selected];
  const calculation=view.stage==="worked" ? workedMath[view.id].filter(([start])=>start<=selected).map(([,step,equation])=>({step,equation})) : undefined;
  return {calculation,sentence:cue.sentence,variables:Object.fromEntries(cue.symbols.map(k=>[k,view.vars[k]])),equation:$("figureEquation").textContent};
 }
 document.addEventListener("visibilitychange",wake);
 return {open,clear,sync,wake,context,highlightTranscript};
})();
