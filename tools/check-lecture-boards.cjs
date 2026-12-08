// Keep hand-authored diagrams and formula selections aligned to the bundled audio.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const docs = path.resolve(__dirname, "../docs");
const katex = require(path.join(docs, "assets/katex/katex.min.js"));
const context = vm.createContext({});
for (const name of ["course", "lectures", "lecture-cues", "lecture-drawings", "review-rows", "problem-review", "worked-math", "diagram-context", "voice-bank"]) {
 vm.runInContext(fs.readFileSync(path.join(docs, name + ".js"), "utf8"), context);
}
const data = vm.runInContext("({bank,lectureBoards,lectureFigures,lectureInks,workedMath,problemReviews,reviewSetups,setupStepTex,quantityRows,variableRow,reviewMacros,recordedVoice,variableRelations,diagramFrames,plotOrigins})", context);
function checkMath(tex) {
 assert.equal(typeof tex, "string");
 katex.renderToString(tex, {output:"mathml", macros:data.reviewMacros, strict:"ignore"});
}
let sentences = 0;
for (const id of Object.keys(data.bank)) {
 const figure = data.lectureFigures[id], review = data.problemReviews[id];
 const stages = ["orientation", "foundation", "explain", "symbols", "worked", "review"];
 assert.equal(data.lectureBoards[id].length, stages.length, id);
 assert.ok(Object.keys(figure.vars).length <= data.lectureInks.length);
 assert.ok(["xy","xz","yz","zx"].includes(data.diagramFrames[id][0]), id + " view axes");
 assert.ok(data.plotOrigins[id] || id==="5.50", id + " spatial origin");
 for(const [keys,tex] of data.variableRelations[id]){
  checkMath(tex);
  for(const symbol of keys.split(" "))assert.ok(figure.vars[symbol], id + " unexpected diagram symbol " + symbol);
 }
 for (const symbol of Object.keys(figure.vars)) {
  assert.ok(data.variableRelations[id].some(([keys])=>keys.split(" ").includes(symbol)), id + " missing equation for " + symbol);
  const aside=data.recordedVoice[id + "/variables/" + symbol];
  assert.ok(aside?.text && aside.duration > 0, id + " missing explanation for " + symbol);
  for (const media of [aside.file,aside.fallback]) assert.ok(fs.existsSync(path.join(docs,media)), media);
  assert.ok(data.quantityRows[data.variableRow(id, symbol)], id + " has no quantity row for " + symbol);
 }
 for (const [index, stage] of stages.entries()) {
  const key = id + "/" + stage, line = data.recordedVoice[key];
  const cues = (stage === "review" ? review.sequence : figure.cues[index]).split(" ");
  assert.deepEqual(cues.length, line.text.split(/(?<=[.!?])\s+(?=\S)/u).length, key);
  assert.equal(cues.length, line.sentenceStarts.length, key);
  assert.equal(line.sentenceStarts[0], 0, key);
  for (const [i, token] of cues.entries()) {
   const time = line.sentenceStarts[i];
   assert.ok(time < line.duration && (!i || time > line.sentenceStarts[i-1]), key);
   if (stage === "review") {
    assert.ok(Object.hasOwn(review.use, token), key + " has no selection for " + token);
   } else {
    const [symbols, target] = token.split("@");
    if (i === 0 || target !== undefined) assert.ok(Number.isFinite(Number(target)), key);
    for (const symbol of symbols.split("+")) assert.ok(figure.vars[symbol], key + " uses unknown " + symbol);
   }
   sentences++;
  }
 }
 for (const [row, indices] of Object.entries(review.use)) {
  for (const i of indices) assert.ok(data.quantityRows[row].forms[i], id + " invalid form in " + row);
 }
 for (const [start, , tex] of data.workedMath[id]) {
  assert.ok(start < data.recordedVoice[id + "/worked"].sentenceStarts.length, id);
  checkMath(tex);
 }
 for (const [start, , ref, part] of data.reviewSetups[id]) {
  assert.ok(start < review.sequence.split(" ").length, id);
  checkMath(data.setupStepTex(ref, part));
 }
}
for (const row of Object.values(data.quantityRows)) {
 checkMath(row.symbol);
 row.forms.forEach(checkMath);
}
console.log("Verified " + sentences + " narrated board cues and their math across " + Object.keys(data.bank).length + " lessons.");
