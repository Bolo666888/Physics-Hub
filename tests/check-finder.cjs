'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const ctx=vm.createContext({});
function run(name) {
  return vm.runInContext(fs.readFileSync('fundamentals/'+name+'.js','utf8'),ctx,{filename:name+'.js'});
}
run('catalog');
run('content');
run('search');
const [catalog,book,lookup]=vm.runInContext('[physicsVolumes,PhysicsBook,PhysicsLookup]',ctx);
let total=0;
function target(q,n,id,context) {
  assert.deepEqual({...lookup.direct(lookup.parse(q,context))},{n,id},q);
  total++;
}
const first=(q,filter)=>lookup.search(lookup.parse(q),filter).hits[0];
for (const [i,b] of catalog.entries()) {
  const n=i+1;
  target('Chapter '+n,n,'ch');
  for (const j of b.lessons.keys()) {
    target(n+'.'+(j+1),n,'l'+(j+1));
    target('lesson '+n+'.'+(j+1),n,'l'+(j+1));
  }
  for (const id of book.entries(n)) {
    target('ch '+n+' '+id,n,id);
    target('ch. '+n+', '+book.label(n,id),n,id);
    target(book.label(n,id),n,id,n);
    target(n+id,n,id);
  }
}
assert.equal(lookup.direct(lookup.parse('0')),undefined);
assert.equal(lookup.direct(lookup.parse('2 p995')),undefined);
assert.equal(lookup.direct(lookup.parse('3.92')),undefined);
assert.equal(lookup.direct(lookup.parse('44 p1000')),undefined);
assert.equal(lookup.direct(lookup.parse('22 nonexistent')),undefined);
target('CH 2 P. 23',2,'p23');
target('cp 2.2.1',2,'c2.1');
target('q#2',4,'q2',4);
assert.equal(first('1.2').title,'Time');
assert.equal(first('14 p23').title,'');
assert.deepEqual(Array.from(lookup.needed(lookup.parse('14p23'))),[14]);
assert.deepEqual(Array.from(lookup.needed(lookup.parse('14.2'))),[]);
assert.deepEqual(Array.from(lookup.needed(lookup.parse('vol 1 page 58'))),[2]);
const split=lookup.search(lookup.parse('vol 1 pdf p. 58')).hits;
assert.equal(split.length,10);
assert.equal(split[0].id,'p34');
assert.equal(split[0].page,57);
assert.equal(split[0].last,58);
assert.equal(first('vol 1 page 36').id,'l1');
assert.equal(first('vol 1 page 36').n,2);
assert(lookup.search(lookup.parse('vol 2 page 490')).hits.some(row=>row.id==='p59' && row.n===34));
assert(lookup.search(lookup.parse('vol 2 page 528')).hits.some(row=>row.id==='p65' && row.n===35));
assert.equal(lookup.search(lookup.parse('2.4.1')).hits.length,2);
assert.equal(lookup.search(lookup.parse('chapter 3'),'q').hits.length,13);
for(const i of catalog.keys()) {
  const n=i+1;
  run('chapters/'+String(n).padStart(2,'0'));
  const ch=book.chapters.get(n);
  // An answer, explanation or illustration identifier must never affect indexing.
  for(const ex of ch.exercises.values()) {
    Object.defineProperties(ex,{
      answer:{get(){throw Error('Answer read by search');}},
      steps:{get(){throw Error('Steps read by search');}}
    });
  }
  lookup.index(n,ch);
  const found=lookup.search(lookup.parse('chapter '+n)).hits;
  assert.equal(found.length,catalog[i].lessons.length+book.entries(n).length);
  assert(found.every(row=>row.heading && row.title && row.page && row.n===n));
}
assert.equal(lookup.needed(lookup.parse('thermal energy')).length,0);
assert.equal(first('Ch 14 p23').title,'Roots of a mountain');
assert.equal(first('Schrodinger').n,38);
assert.equal(first('unsynchronized clocks','p').id,'p13');
assert.equal(first('simultaneous readings','ex').id,'p13');
assert.equal(first('kinetic energy','l').title,'Kinetic Energy');
assert.equal(first('im102a'),undefined);
assert.equal(first('nonsensezzzzz'),undefined);
for (const [i,b] of catalog.entries()) {
  assert.equal(b.starts.length,b.ends.length);
  const ids=new Set(book.entries(i+1));
  for(const id of b.continues) assert(ids.has(id));
  for (const [j,end] of b.ends.entries()) {
    const begin=b.starts[j];
    assert(end>=begin);
    if(b.starts[j+1]) assert([0,1].includes(b.starts[j+1]-end));
    for(const p of [begin,end]) {
      const spec=lookup.parse('vol '+(i<20?1:2)+' page '+p);
      assert(lookup.search(spec,'l').hits.some(r=>r.n===i+1&&r.id==='l'+(j+1)));
    }
  }
}
for(const q of ['3 p2','29q9','sample 2.4.1','checkpoint 3.1.1','Chapter 44','lesson 34.4']) {
  assert.equal(lookup.search(lookup.parse(q)).hits.length>0,true,q);
}
console.log(total,'numbered references checked plus prompt-only indexing, PDF pages, titles and filters.');
