"use strict";

// Store the actual received recording. Multipart turns keep each original audio container intact.
const chatAudio = (() => {
 const temporary = new Map();
 let opened;
 function database(){
  if(!opened)opened=new Promise((resolve,reject)=>{
   const r=indexedDB.open("blackboard-tutor-recordings",1);
   r.onupgradeneeded=()=>{const s=r.result.createObjectStore("clips",{keyPath:"id"});s.createIndex("answer","answer");};
   r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);
  });
  return opened;
 }
 async function save(answer,blob,order=Date.now()){
  const blobs=Array.isArray(blob)?blob:[blob];
  if(!blobs.length || blobs.some(b=>!b.size))throw Error("Empty voice recording");
  const clips=blobs.map((blob,i)=>({id:crypto.randomUUID(),answer,order:order+i/1000,blob}));
  try{
   const db=await database();
   await new Promise((resolve,reject)=>{
    const tx=db.transaction("clips","readwrite");for(const clip of clips)tx.objectStore("clips").add(clip);
    tx.oncomplete=resolve;tx.onerror=tx.onabort=()=>reject(tx.error);
   });
   return true;
  }catch{for(const clip of clips)temporary.set(clip.id,clip);return false;}
 }
 async function get(answer){
  let records=[];
  try{
   const db=await database();
   records=await new Promise((resolve,reject)=>{
    const r=db.transaction("clips").objectStore("clips").index("answer").getAll(answer);
    r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);
   });
  }catch{}
  records.push(...[...temporary.values()].filter(r=>r.answer===answer));
  return records.sort((a,b)=>a.order-b.order).map(r=>r.blob);
 }
 return {save,get};
})();
