"use strict";

// Render generated math as native MathML. Everything else enters the DOM as text.
function writeMath(element, source, display){
 const tex=source.trim().replace(/^\$\$([\s\S]*)\$\$$/,"$1");
 try{katex.render(tex,element,{output:"mathml",displayMode:display,trust:false,strict:"ignore",throwOnError:true,maxExpand:300,maxSize:8});}
 catch{element.textContent=source;}
}
function chatEquation(parent,source){
 if(typeof source!=="string" || !source.trim())return;
 const line=document.createElement("div");
 line.className="chalk-equation";writeMath(line,source.slice(0,500),true);parent.append(line);
}
function chatParagraph(parent,tag,text){
 if(typeof text!=="string" || !text.trim())return;
 const block=document.createElement(tag);
 for(const chunk of text.split(/(\$[^$\n]+\$|\*\*[^*\n]+\*\*)/)){
  if(chunk.startsWith("$") && chunk.endsWith("$") && chunk.length>2){
   const span=document.createElement("span");writeMath(span,chunk.slice(1,-1),false);block.append(span);
  }else if(chunk.startsWith("**") && chunk.endsWith("**") && chunk.length>4){
   const strong=document.createElement("strong");strong.textContent=chunk.slice(2,-2);block.append(strong);
  }else block.append(document.createTextNode(chunk));
 }
 parent.append(block);
}
function formatChatAnswer(box,row){
 box.replaceChildren();
 if(!row.lead || !Array.isArray(row.sections)){chatParagraph(box,"p",row.answer);return;}
 chatParagraph(box,"p",row.lead);
 for(const s of row.sections.slice(0,12)){
  if(!s || typeof s!=="object")continue;
  chatParagraph(box,"h4",s.heading);chatParagraph(box,"p",s.body);
  if(Array.isArray(s.equations))for(const eq of s.equations.slice(0,10))chatEquation(box,eq);
  if(Array.isArray(s.bullets)&&s.bullets.length){
   const list=document.createElement("ul");for(const v of s.bullets.slice(0,12))chatParagraph(list,"li",v);box.append(list);
  }
 }
}
