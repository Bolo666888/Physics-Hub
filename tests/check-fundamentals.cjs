'use strict';
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const katex = require('../ap/katex/katex.min.js');
const file = name => fs.readFileSync('fundamentals/'+name+'.js','utf8');
const context = vm.createContext({});
const run = name => vm.runInContext(file(name),context,{filename:name+'.js'});
run('catalog');
run('content');
const [books,book] = vm.runInContext('[physicsVolumes,PhysicsBook]',context);
const partial = process.argv.includes('--partial');
const pick = +process.argv.find(v=>/^\d+$/.test(v));
const totals = {l:0,c:0,s:0,q:0,p:0,m:0,math:0};
const missing = [];
function check(line, n, id) {
  assert(!/^undefined$|\uFFFD|\x00|\u00ad|\bTODO\b/.test(line),'Bad content '+n+' '+id+' '+line);
  for(const t of line.split(' // ').filter(x=>x.startsWith('@table '))){
    const [caption,head,...rows]=t.slice(7).split(' ~ ');
    assert(caption&&head&&rows.length,'Empty table '+n+' '+id);
    const cols=head.split(' / ').length;
    assert(cols>1&&rows.every(r=>r.split(' / ').length===cols),'Invalid table '+n+' '+id);
  }
  const math = line.startsWith('= ') ? [line.slice(2)] : line.split('$').filter((s,i)=>i%2);
  assert.equal(line.split('$').length%2,1,'Missing $ at '+n+' '+id+' '+line);
  for (const tex of math) {
    assert(tex.trim(), 'Empty equation '+n+' '+id);
    try { katex.renderToString(tex,{strict:'error',throwOnError:true,trust:false}); }
    catch(e) { throw Error('Chapter '+n+' '+id+' '+tex+' '+e.message); }
    totals.math++;
  }
}
for (const [idx,b] of books.entries()) {
  const n = idx+1;
  if (pick && n!==pick) continue;
  const filename = 'chapters/'+String(n).padStart(2,'0');
  if (partial && !fs.existsSync('fundamentals/'+filename+'.js')) continue;
  run(filename);
  const ch = book.chapters.get(n);
  const want = new Set(book.entries(n));
  totals.m+=Object.keys(b.manual).length;
  const assignments=new Set();
  for(const [problem,page] of Object.entries(b.manual)) {
    assert(want.has('p'+problem),'Unknown manual reference '+n+' p'+problem);
    assert(Number.isInteger(page)&&page>0,'Invalid manual page '+n+' p'+problem);
  }
  for (const [i,title] of b.lessons.entries()) {
    const paragraphs = ch.lessons.get(i+1);
    if (!paragraphs) { missing.push(n+'-l'+(i+1)); continue; }
    assert(paragraphs.length>=5,'Short lesson '+n+' '+title);
    for(const token of ['## ', '= ', '> ']){
      assert(paragraphs.some(s=>s.startsWith(token)),'Missing '+token+' block in '+n+' '+title);
    }
    for (const line of paragraphs) check(line,n,'l'+(i+1));
    totals.l++;
  }
  assert.equal(ch.lessons.size,b.lessons.length-missing.filter(x=>x.startsWith(n+'-l')).length);
  for (const [id,ex] of ch.exercises) {
    assert(want.delete(id),'Unexpected ID '+n+' '+id);
    assert(book.page(n,id)>0,'Missing page '+n+' '+id);
    assert(Number.isInteger(ex.topic) && ex.topic>0 && ex.topic<=b.lessons.length,'Unknown topic '+n+' '+id);
    assignments.add(ex.topic);
    assert(!ex.prompt.includes(ex.answer),'Answer repeated in prompt '+n+' '+id);
    assert(ex.steps.filter(s=>!s.startsWith('@')).length>=2,'Missing worked steps '+n+' '+id);
    for (const field of [ex.title,ex.prompt,ex.answer,...ex.steps]) check(field,n,id);
    assert(ex.steps.join(' ').length>=36,'Short explanation '+n+' '+id);
    totals[id[0]]++;
  }
  for (const id of want) missing.push(n+'-'+id);
  if(!partial)assert.equal(assignments.size,b.lessons.length,'Lesson without practice in chapter '+n);
}
if (!partial) {
  assert(!missing.length,'Missing '+missing.slice(0,30));
  if (!pick) assert.deepEqual({...totals,math:0},{l:268,c:266,s:273,q:525,p:3997,m:558,math:0});
}
console.log(JSON.stringify(totals),missing.length?'Next '+missing.slice(0,5).join(' '):'Complete');
