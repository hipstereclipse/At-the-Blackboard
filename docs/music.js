"use strict";
(() => {
 const get = id => document.getElementById(id);
 const panel = get("studyMusic"), tracks = get("musicTrack"), play = get("musicPlay");
 const seek = get("musicSeek"), volume = get("musicVolume"), repeat = get("musicRepeat");
 const audio = get("musicAudio");
 let requested = false, request = 0;
 let volumeContext, volumeGain;
 const preferenceKey = "blackboard.music.v1";
 try {
  const saved = JSON.parse(localStorage.getItem(preferenceKey));
  if (saved && Number.isInteger(saved.volume) && saved.volume >= 0 && saved.volume <= 100) volume.value = saved.volume;
  if (saved && ["off", "one", "all"].includes(saved.repeat)) repeat.value = saved.repeat;
 } catch { /* Playback also works with storage disabled. */ }

 function savePreferences() {
  try { localStorage.setItem(preferenceKey, JSON.stringify({volume:Number(volume.value), repeat:repeat.value})); } catch {}
 }
 function setVolume() {
  const level = Number(volume.value) / 100;
  if (volumeGain) volumeGain.gain.value = level;
  else audio.volume = level;
  get("musicLevel").textContent = volume.value + "%";
 }
 function enableVolume() {
  // Some mobile players keep element volume at one. Control their gain after a user gesture.
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!volumeGain && Context && location.protocol !== "file:" && Math.abs(audio.volume - Number(volume.value)/100) > .001) {
   volumeContext = new Context();
   volumeGain = volumeContext.createGain();
   volumeContext.createMediaElementSource(audio).connect(volumeGain);
   volumeGain.connect(volumeContext.destination);
   setVolume();
  }
  if (volumeContext?.state === "suspended") volumeContext.resume().catch(()=>{});
 }
 function clock(seconds) {
  const whole = Math.floor(seconds);
  return Math.floor(whole/60) + ":" + String(whole%60).padStart(2,"0");
 }
 function updateTime() {
  const duration = audio.duration, ready = Number.isFinite(duration) && duration > 0;
  seek.disabled = !ready;
  seek.max = ready ? duration : 0;
  seek.value = ready ? audio.currentTime : 0;
  get("musicElapsed").textContent = clock(Number(seek.value));
  get("musicDuration").textContent = ready ? clock(duration) : "–:––";
  seek.setAttribute("aria-valuetext", ready ? clock(audio.currentTime) + " of " + clock(duration) : "Loading");
 }
 function showState() {
  play.textContent = requested ? "Pause music" : "Play music";
  get("musicNow").textContent = requested ? tracks.selectedOptions[0].textContent.split(" — ")[0] : "";
 }
 function showFailure() {
  requested = false;
  get("musicError").hidden = false;
  get("musicError").textContent = "This track could not play. Try Play music again or choose another track.";
  showState();
 }
 function start() {
  if (!audio.getAttribute("src") || audio.error) audio.src = tracks.value;
  const turn = ++request;
  requested = true;
  get("musicError").hidden = true;
  showState();
  audio.play().catch(() => { if (turn === request) showFailure(); });
 }
 function select(index, continuePlaying) {
  ++request;
  requested = false;
  audio.pause();
  tracks.selectedIndex = (index + tracks.length) % tracks.length;
  audio.src = tracks.value;
  get("musicError").hidden = true;
  updateTime();
  showState();
  if (continuePlaying) start();
 }
 panel.addEventListener("toggle", () => {
  if (panel.open && !audio.getAttribute("src")) audio.src = tracks.value;
 });
 play.onclick = () => {
  if (requested) {
   ++request;
   requested = false;
   audio.pause();
   showState();
  } else {
   enableVolume();
   start();
  }
 };
 tracks.onchange = () => select(tracks.selectedIndex, requested);
 get("musicPrev").onclick = () => select(tracks.selectedIndex - 1, requested);
 get("musicNext").onclick = () => select(tracks.selectedIndex + 1, requested);
 seek.oninput = () => { if (!seek.disabled) audio.currentTime = Number(seek.value); updateTime(); };
 volume.oninput = () => { setVolume(); enableVolume(); savePreferences(); };
 repeat.onchange = () => { audio.loop = repeat.value === "one"; savePreferences(); };
 audio.onended = () => {
  if (tracks.selectedIndex < tracks.length-1 || repeat.value === "all") select(tracks.selectedIndex+1, true);
  else { requested = false; showState(); }
 };
 audio.onerror = showFailure;
 for (const event of ["loadedmetadata","durationchange","timeupdate","seeked"]) audio.addEventListener(event,updateTime);
 window.addEventListener("pagehide", () => { ++request; requested = false; audio.pause(); showState(); });
 audio.loop = repeat.value === "one";
 setVolume();
})();
