"use strict";

// A separate player leaves the lecture's media element, time and passage intact.
const variableAside = (() => {
 let active = null;

 function highlightBoard(){
  if(!active)return;
  const board=document.querySelector(".board");
  for(const mark of board.querySelectorAll("[data-variable],[data-quantity]")){
   mark.classList.toggle("aside-focus",(mark.dataset.variable || mark.dataset.quantity)===active.symbol);
  }
 }

 function stop(){
  if(!active)return false;
  const {audio,button,restoreRow,playing}=active;
  active=null;
  audio.onended=audio.onerror=audio.onplaying=null;
  audio.pause();
  audio.removeAttribute("src");
  audio.load();
  still();
  restoreRow?.();
  $("variableAside").hidden=true;
  button?.removeAttribute("aria-current");
  for(const word of document.querySelectorAll(".variable-word.is-explaining"))word.classList.remove("is-explaining");
  $("figureVariables").classList.remove("explaining");
  const board=document.querySelector(".board");
  board.classList.remove("explaining-variable");
  for(const mark of board.querySelectorAll(".aside-focus"))mark.classList.remove("aside-focus");
  lectureFigurePlayer.refresh();
  return playing;
 }

 function finish(){
  const hadFocus=document.activeElement===$("endAside");
  const button=active?.trigger;
  const resume=stop();
  if(hadFocus)button?.focus({preventScroll:true});
  if(resume && voiceAudio)resumeVoice();
  syncVoiceTimeline();
 }

 function explain(symbol,trigger){
  const stage=lectureStage(), id=state.id;
  const line=recordedVoice[id+"/variables/"+symbol];
  const button=stage ? Array.from($("figureVariables").children).find(el=>el.dataset.symbol===symbol) : null;
  if(!line)return;
  if(trigger && $("variableAside").contains(trigger))trigger=active?.trigger;
  const playing=stop() || !!(voiceAudio && !voiceAudio.paused && !voiceAudio.ended);
  voiceAudio?.pause();
  tutorChat.cancel();
  $("chatBoard").hidden=true;
  const audio=new Audio();
  const restoreRow=stage==="review" ? reviewBoard.preview(variableRow(id,symbol)) : null;
  active={audio,playing,button,symbol,restoreRow,trigger:trigger || button};
  button?.setAttribute("aria-current","true");
  $("figureVariables").classList.add("explaining");
  document.querySelector(".board").classList.add("explaining-variable");
  lectureFigurePlayer.refresh();
  highlightBoard();
  $("variableAside").hidden=false;
  $("asideCaption").innerHTML=variableWords(id,symbolLabel(symbol)+" — "+line.text,[symbol]);
  for(const word of document.querySelectorAll(".variable-word")){
   if(word.dataset.term===symbol)word.classList.add("is-explaining");
  }
  $("endAside").textContent=stage?"Return to lecture":"Return to problem";
  $("endAside").onclick=finish;
  audio.src=audio.canPlayType('audio/ogg; codecs="opus"') ? line.file : line.fallback;
  audio.defaultPlaybackRate=audio.playbackRate=state.voiceRate || 1;
  audio.onended=finish;
  audio.onplaying=()=>{if(active?.audio===audio)clip(["speech0","speech1","speech2","speech3"],7);};
  function unavailable(){
   if(active?.audio!==audio)return;
   still();
   $("asideCaption").textContent=symbolLabel(symbol)+" — "+line.text+" (Audio unavailable.)";
  }
  audio.onerror=unavailable;
  audio.play().catch(unavailable);
  syncVoiceTimeline();
 }

 function bind(){
  const guide=$("figureVariables"),board=document.querySelector(".board");
  document.addEventListener("click",e=>{
   const word=e.target.closest("button.variable-word[data-term]");
   if(word)explain(word.dataset.term,word);
  });
  guide.onclick=e=>{const button=e.target.closest("button[data-symbol]");if(button)explain(button.dataset.symbol);};
  // Animated SVG labels can be redrawn between pointer down and click.
  let pressed=null;
  board.addEventListener("pointerdown",e=>{
   const label=e.target.closest("[data-variable]");
   pressed=label && e.isPrimary && e.button===0 ? {symbol:label.dataset.variable,x:e.clientX,y:e.clientY} : null;
  });
  board.addEventListener("pointercancel",()=>{pressed=null;});
  board.addEventListener("click",e=>{
   const symbol=e.target.closest("[data-variable]")?.dataset.variable ||
    (pressed && Math.hypot(e.clientX-pressed.x,e.clientY-pressed.y)<8 ? pressed.symbol : null);
   pressed=null;
   if(symbol)explain(symbol);
  });
 }

 function setRate(rate){if(active)active.audio.defaultPlaybackRate=active.audio.playbackRate=rate;}
 return {bind,stop,highlightBoard,setRate,symbol:()=>active?.symbol};
})();
