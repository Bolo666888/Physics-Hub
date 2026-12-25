'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

const context=vm.createContext({});
function run(name){
  vm.runInContext(fs.readFileSync('fundamentals/'+name+'.js','utf8'),context,{filename:name+'.js'});
}
for(const name of ['catalog','content','elements','models','nuclides','experiments','gallery','explore'])run(name);
const [volumes,book,models,listing,gallery]=vm.runInContext('[physicsVolumes,PhysicsBook,PhysicsModels,physicsGallery,PhysicsGallery]',context);
const expected=[],items=new Map();
gallery.register(items);
const ids=new Set();
let playback=0;
for (const [i,b] of volumes.entries()){
  const n=i+1;
  run('chapters/'+String(n).padStart(2,'0'));
  const ch=book.chapters.get(n);
  for(const [t,lines] of ch.lessons){
    const examples=lines.filter(s=>s.startsWith('@')).map(s=>s.slice(1))
      .filter(id=>models.ids.has(id)&&!models.figures.has(id));
    assert(examples.length,'No adjustable figure in '+n+'.'+t);
    for(const id of examples){
      assert.match(id,/^[a-z][a-zA-Z0-9]+$/);
      ids.add(id);
      const item=gallery.get(n,id);
      assert(item,'Missing title for '+id);
      assert.equal(item.lesson,b.lessons[t-1]);
      assert.equal(item.url,`#fundamentals/${n}/l${t}?at=${id}`);
      assert.equal(items.get(item.key),item);
      assert(item.title.length>3&&item.title.length<80);
      assert.equal(item.animated,!!models.motion[id]);
      playback+=Number(item.animated);
      expected.push([n,t,id,item.title]);
    }
  }
}
assert.deepEqual(JSON.parse(JSON.stringify(listing)),expected);
assert.equal(items.size,listing.length+1);
console.log(`${expected.length} lesson links for ${ids.size} models, including ${playback} playback links. No exercise-only entries.`);
