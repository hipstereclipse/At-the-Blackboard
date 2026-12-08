"use strict";

function createTutorCall({ctx,history,instructions,boardSchema,request,local,archive,checkIn,resume,row,changed,preview,board,status,end,ask,transcript}){
 const controller=new AbortController(), users=new Map(), responses=new Map(), partial=new Map();
 const output=new Audio();output.autoplay=true;
 let stream,peer,channel,recorder,timer,latest,closed=false;
 let remoteStream, capturing, pendingAudio;
 const drained=new Set(), completedAudio=new Set();
 function finishCapture(responseId){
  if(capturing && (!responseId || capturing.responseId===responseId)){
   const active=capturing;capturing=null;
   if(active.recorder.state!=="inactive")active.recorder.stop();
  }
 }
 function capture(responseId,turn){
  if(!remoteStream){pendingAudio={responseId,turn};return;}
  finishCapture();pendingAudio=null;
  const recorder=new MediaRecorder(remoteStream),chunks=[],order=Date.now();
  recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
  recorder.onstop=()=>{if(chunks.length)void archive(turn,new Blob(chunks,{type:recorder.mimeType}),order).catch(()=>status("The browser could not save this voice recording."));};
  capturing={responseId,recorder};recorder.start(250);
 }
 function endOfAnswer(id,turn){
  if(drained.has(id) && completedAudio.has(id)){
   drained.delete(id);completedAudio.delete(id);checkIn(turn);
  }
 }
 function stop(){
  if(closed)return;
  closed=true;finishCapture();pendingAudio=null;controller.abort();clearTimeout(timer);
  if(recorder?.state==="recording")recorder.stop();
  stream?.getTracks().forEach(t=>t.stop());channel?.close();peer?.close();
  output.pause();output.srcObject=null;
 }
 function fail(message){if(!closed){end();status(message);}}
 function send(data){if(!closed && channel?.readyState==="open")channel.send(JSON.stringify(data));}
 function forUser(id){
  if(!users.has(id))users.set(id,row());
  return users.get(id);
 }
 function onEvent(event){
  if(closed)return;
  let e;try{e=JSON.parse(event.data);}catch{return;}
  if(e.type==="error"){fail("The voice session reported an error. Start a new conversation or type your question.");return;}
  if(e.type==="input_audio_buffer.speech_started"){status("Listening…");return;}
  if(e.type==="input_audio_buffer.committed"){latest=forUser(e.item_id);status("Working through your question…");return;}
  if(e.type==="conversation.item.input_audio_transcription.completed"){
   const turn=forUser(e.item_id);turn.question=e.transcript.trim() || "Voice question";if(turn.answer || turn.board)changed(turn);return;
  }
  if(e.type==="response.created"){latest??=row();responses.set(e.response.id,latest);return;}
  const turn=responses.get(e.response_id || e.response?.id);if(!turn)return;
  if(e.type==="output_audio_buffer.started"){capture(e.response_id,turn);return;}
  if(e.type==="output_audio_buffer.stopped" || e.type==="output_audio_buffer.cleared"){finishCapture(e.response_id);if(e.type==="output_audio_buffer.stopped"){drained.add(e.response_id);endOfAnswer(e.response_id,turn);}if(pendingAudio?.responseId===e.response_id)pendingAudio=null;return;}
  if(e.type==="response.output_audio_transcript.delta"){const text=(partial.get(e.item_id)||"")+e.delta;partial.set(e.item_id,text);preview(turn,text);return;}
  if(e.type==="response.output_audio_transcript.done"){
   partial.delete(e.item_id);turn.answer=[turn.answer,e.transcript].filter(Boolean).join("\n\n");changed(turn);return;
  }
  if(e.type==="response.done"){
   if(e.response.status==="failed"){fail("OpenAI could not finish the voice answer. Check your project access and try again.");return;}
   let tools=false;
   for(const item of e.response.output || []){
    if(item.type!=="function_call")continue;
    if(item.name==="resume_lecture"){resume();return;}
    let ok=false;
    if(item.name==="write_blackboard"){
     try{const data=board(JSON.parse(item.arguments));if(data){turn.board=data;changed(turn);ok=true;}}catch{}
    }
    send({type:"conversation.item.create",item:{type:"function_call_output",call_id:item.call_id,output:JSON.stringify({displayed:ok})}});tools=true;
   }
   if(tools && e.response.status==="completed"){send({type:"response.create"});}
   else {
    if(e.response.status==="completed" && e.response.output?.some(item=>item.type==="message")){
     completedAudio.add(e.response.id);endOfAnswer(e.response.id,turn);
    }
    status("Listening for your next question…");
   }

  }
 }
 async function start(){
  status("Opening microphone…");
  stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});
  if(closed){stream.getTracks().forEach(t=>t.stop());return;}
  if(local){
   if(!window.MediaRecorder)throw Error("This browser cannot record voice questions. You can still type.");
   const chunks=[];recorder=new MediaRecorder(stream);
   recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
   recorder.onstop=async()=>{
    stream.getTracks().forEach(t=>t.stop());if(closed)return;
    try{
     const type=recorder.mimeType,ext=type.includes("mp4")?"m4a":type.includes("ogg")?"ogg":"webm";
     const form=new FormData();form.append("file",new Blob(chunks,{type}),"question."+ext);form.append("model","gpt-4o-mini-transcribe");
     status("Transcribing your question…");const data=await(await request("audio/transcriptions",form,controller.signal)).json();
     if(closed)return;
     const question=data.text?.trim();end();if(!question){status("No speech was transcribed. Try again.");return;}
     transcript(question);void ask(question);
    }catch(e){fail(e.message);}
   };
   recorder.start();timer=setTimeout(finishRecording,90000);status("Recording. Select Send voice question when you finish.");return;
  }
  if(!window.MediaRecorder)throw Error("Voice recording is unavailable in this browser. Typed questions still support saved spoken answers.");
  peer=new RTCPeerConnection();stream.getTracks().forEach(t=>peer.addTrack(t,stream));
  peer.ontrack=e=>{remoteStream=e.streams[0] || new MediaStream([e.track]);output.srcObject=remoteStream;if(pendingAudio)capture(pendingAudio.responseId,pendingAudio.turn);output.play().catch(()=>fail("Audio playback was blocked. Start voice conversation again."));};
  peer.onconnectionstatechange=()=>{if(["failed","disconnected"].includes(peer.connectionState))fail("The voice connection was interrupted. Your completed answers are saved.");};
  channel=peer.createDataChannel("oai-events");channel.onmessage=onEvent;
  channel.onopen=()=>{clearTimeout(timer);status("Listening. Ask a question, or interrupt the explanation to follow up.");};
  channel.onclose=()=>fail("Voice conversation ended.");channel.onerror=()=>fail("The voice connection failed.");
  timer=setTimeout(()=>fail("Voice connection timed out. Please try again."),35000);
  const session={type:"realtime",model:"gpt-realtime",instructions:callInstructions(ctx),
   audio:{input:{transcription:{model:"gpt-4o-mini-transcribe"},turn_detection:{type:"server_vad",create_response:true,interrupt_response:true}},output:{voice:"cedar"}},
   tools:[{type:"function",name:"write_blackboard",description:"Show equations and an optional graph for the current explanation.",parameters:boardSchema},{type:"function",name:"resume_lecture",description:"Return to the bookmarked lecture only when the learner confirms they are satisfied and asks to continue.",parameters:{type:"object",properties:{},additionalProperties:false}}]};
  const {value}=await(await request("realtime/client_secrets",{session},controller.signal)).json();
  if(!value)throw Error("OpenAI did not return a voice session credential.");
  const offer=await peer.createOffer();await peer.setLocalDescription(offer);
  const result=await fetch("https://api.openai.com/v1/realtime/calls",{method:"POST",headers:{Authorization:"Bearer "+value,"Content-Type":"application/sdp"},
   body:offer.sdp,signal:controller.signal,credentials:"omit",redirect:"error",referrerPolicy:"no-referrer"});
  if(!result.ok)throw Error("OpenAI could not connect this voice call (HTTP "+result.status+").");
  await peer.setRemoteDescription({type:"answer",sdp:await result.text()});
 }
 function finishRecording(){if(recorder?.state==="recording"){clearTimeout(timer);recorder.stop();}}
 function callInstructions(classroom){return instructions+" You are in a spoken conversation. Pause to let ideas land. For every new question call write_blackboard once with a concise topic title for its saved button, then answer aloud. Include a visual when useful. After your final explanation, stop speaking. The app plays a local recording asking Are you satisfied? Do not say it yourself. Then wait for the learner. The learner can interrupt. Keep follow-ups in the same discussion. When the learner answers yes to Are you satisfied?, call resume_lecture. Classroom and earlier turns: "+JSON.stringify({classroom,history});}
 function update(classroom){send({type:"session.update",session:{type:"realtime",instructions:callInstructions(classroom)}});}
 function listening(enabled){stream?.getAudioTracks().forEach(t=>{t.enabled=enabled;});}
 return {start,stop,update,listening,finishRecording:local?finishRecording:null};
}
