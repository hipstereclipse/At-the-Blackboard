"use strict";

let scrub = null;
let idleVoiceTime = 0;
const narrationRates = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

function narrationTime(seconds) {
 const s = Math.max(0, Math.floor(seconds));
 return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}

function narrationTimeline() {
 const stage = lectureStage();
 const keys = stage ? lectureStages.map(s => state.id + "/" + s)
                    : taskNow() ? [lastVoiceKey || currentVoiceKey()] : [];
 let total = 0;
 const passages = [];
 for (const [index, key] of keys.entries()) {
  const length = recordedVoice[key]?.duration;
  if (!Number.isFinite(length) || length <= 0) return null;
  const name = stage ? lectureBoards[state.id][index][0] : pos().feedback ? "Answer feedback" : taskNow().title;
  passages.push({key, name, length, start:total, stage:stage ? lectureStages[index] : null});
  total += length;
 }
 return passages.length ? {passages,total} : null;
}

function passageAt(timeline, seconds) {
 return timeline.passages.find(p => seconds < p.start + p.length) || timeline.passages.at(-1);
}

function showNarrationPosition(timeline, passage, seconds) {
 $("voicePart").textContent = passage.name;
 $("voiceClock").textContent = narrationTime(seconds) + " / " + narrationTime(timeline.total);
 $("voiceSeek").setAttribute("aria-valuetext", narrationTime(seconds) + " of " + narrationTime(timeline.total) + ", " + passage.name);
}

function syncVoiceTimeline() {
 if (scrub) return;
 const timeline = narrationTimeline();
 $("voiceTransport").hidden = !timeline;
 document.body.classList.toggle("with-transport", !!timeline);
 if (!timeline) return;
 const passage = timeline.passages.find(p => p.stage === lectureStage()) || timeline.passages[0];
 const localTime = voiceAudio && voiceAudio.readyState >= 1 ? voiceAudio.currentTime : idleVoiceTime;
 if (passage.stage) lectureFigurePlayer.sync(localTime);
 const seconds = passage.start + Math.min(localTime,passage.length);
 $("voiceSeek").max = timeline.total;
 $("voiceSeek").value = seconds;
 showNarrationPosition(timeline,passage,seconds);
 $("transportPlay").textContent = voiceAudio && !voiceAudio.paused ? "Pause" : "Play";
 $("transportPlay").setAttribute("aria-label",$("transportPlay").textContent + " narration");
}

function bindVoiceTransport() {
 const seek = $("voiceSeek"), speed = $("voiceSpeed");
 function begin() {
  if (scrub) return;
  const timeline = narrationTimeline();
  if (!timeline) return;
  scrub = {timeline, playing:variableAside.stop() || (!!voiceAudio && !voiceAudio.paused)};
  if (scrub.playing) voiceAudio.pause();
 }
 function finish() {
  if (!scrub) return;
  const {timeline,playing} = scrub;
  const seconds = Number(seek.value);
  const passage = passageAt(timeline,seconds);
  const offset = Math.max(0,Math.min(seconds - passage.start,passage.length - .05));
  scrub = null;
  const playback = {offset,autoplay:playing,prepare:true};
  if (passage.stage && passage.stage !== lectureStage()) {
   setLectureStage(passage.stage,false,playback);
  } else if (voiceAudio?.readyState >= 1 && lastVoiceKey === passage.key) {
   idleVoiceTime = offset;
   voiceAudio.currentTime = offset;
   if (playing) resumeVoice();
   syncVoiceTimeline();
  } else {
   speak(passage.key,!!pos().feedback,playback);
  }
 }
 seek.onpointerdown = begin;
 seek.oninput = () => {
  begin();
  if (scrub) showNarrationPosition(scrub.timeline,passageAt(scrub.timeline,+seek.value),+seek.value);
 };
 seek.onchange = finish;
 seek.onpointerup = finish;
 seek.onpointercancel = () => {
  if (!scrub) return;
  const resume = scrub.playing;
  scrub = null;
  if (resume && voiceAudio) resumeVoice();
  syncVoiceTimeline();
 };
 seek.onblur = finish;
 seek.onkeydown = e => {
  if (!["ArrowLeft","ArrowRight"].includes(e.key)) return;
  e.preventDefault();
  begin();
  seek.value = Math.max(0,Math.min(+seek.max,+seek.value + (e.key === "ArrowRight" ? 5 : -5)));
  finish();
 };
 $("transportPlay").onclick = toggleVoicePlayback;
 if (!narrationRates.includes(state.voiceRate)) state.voiceRate = 1;
 speed.value = state.voiceRate;
 speed.onchange = () => {
  state.voiceRate = Number(speed.value);
  voicePlayer.defaultPlaybackRate = voicePlayer.playbackRate = state.voiceRate;
  variableAside.setRate(state.voiceRate);
  save();
 };
 for (const event of ["timeupdate","play","pause","seeked","durationchange"]) {
  voicePlayer.addEventListener(event,syncVoiceTimeline);
 }
}
