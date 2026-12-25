// Run with "node tests/check-ap.cjs" from the website root. Uses only local files.
'use strict';

const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const katex = require('../ap/katex/katex.min.js');
const scope = vm.createContext({ window: {} });
const run = name => vm.runInContext(fs.readFileSync('ap/' + name + '.js','utf8'),scope,{filename:name});
run('figures');
run('mechanics-models');
run('matter-models');
run('electricity-models');
run('solution-figures');
run('lab-graphs');
run('mechanics-sketches');
run('mc-sketches');
run('thermo-sketches');
run('field-sketches');
run('circuit-sketches');
run('optics-sketches');
run('em-sketches');
run('bank/index');
run('catalog');
const courses = vm.runInContext('Object.values(AP_COURSES)',scope);
const topics = vm.runInContext('AP_TOPICS',scope);
const repeats = vm.runInContext('AP_REPEATS',scope);
const byCourse = {
  'physics-1': [8,50,1195], 'physics-2':[7,49,1692],
  mechanics:[7,46,985], electricity:[6,39,941]
};
const totals = {mcq:0,frq:0,two:0,guides:0};
const records = new Map(), locations = new Map();
assert.equal(courses.length,4);
const allUrls = new Set(), ids = new Set(), figures = new Set(), examples = new Set(), helpTopics = new Set();
function unique(url) {
  assert(!allUrls.has(url),'Duplicate page '+url);
  allUrls.add(url);
}
let expressions=0, problems=0, crops=0, copies=0;
function checkMath(math,where) {
  try {
    assert(math.length>0,'Empty equation');
    katex.renderToString(math,{throwOnError:true,strict:'ignore',trust:false});
    expressions++;
  } catch(e) {
    console.error(where,math,e.message);
    problems++;
  }
}
function checkLine(line,where) {
  if(line.startsWith('= ')) return checkMath(line.slice(2),where);
  const words=line.split('$');
  if(words.length%2!==1) {console.error('Unbalanced $',where,line); problems++;}
  words.forEach((s,i)=>{if(i%2)checkMath(s,where)});
}
function checkReading(id,q) {
  const {parts,art=[],sheet}=q.reading;
  assert.equal(parts.length,q.options+1,id+' prompt and options');
  const used=new Set();
  for(const [i,part] of parts.entries()) {
    assert(part.trim().length,id+' empty part '+i);
    assert(!/https?:|www\.|collegeboard\.org|\uFFFD|\bNaN\b|[@#]\d+|\*\*/i.test(part.replace(/\*\*[^$¶§*]+\*\*/g,'')),id+' stray text '+part);
    const clean=part.replace(/§(\d+)§/g,(_,n)=>{
      assert(art[n],id+' missing diagram '+n);
      used.add(n);
      return '';
    });
    assert(!clean.includes('§'),id+' invalid diagram marker');
    if(i)assert((part.match(/§/g)||[]).length<=2,id+' too many diagrams for one zoom control');
    for(const paragraph of clean.split('¶'))checkLine(paragraph,id+' part '+i);
  }
  assert.equal(used.size,art.length,id+' unreferenced diagram');
  if(!art.length)return;
  const [unit,source,width,height]=sheet;
  assert.equal(locations.get(source),String(unit),id+' diagram unit');
  // Some practice exam items share a higher-resolution figure with another
  // placement even though they have independently written solutions.
  assert.deepEqual(records.get(source).reading,q.reading,id+' diagram source');
  assert.equal(records.get(source).key,q.key,id+' matching source');
  assert.equal(records.get(source).prompt.join(','),[width,height].join(','),id+' source dimensions');
  for(const [x,y,right,bottom,alt] of art) {
    assert(x>=0 && y>=0 && right>x && bottom>y && right<=width && bottom<=height,id+' invalid crop');
    assert(alt.trim().length,id+' missing description');
    crops++;
  }
}
for(const c of courses) {
  run('courses/'+c.slug);
  const lessonNumbers = new Set(c.units.flatMap(u=>u.lessons.map(l=>l.number)));
  unique(c.url);
  let lessons=0, questions=0, missing=0;
  for(const u of c.units) {
    unique(u.url);
    const reviewCount = c.level === 'Algebra' ? {4:77,6:10,9:1,10:3,14:2}[u.number] || 0 :
      c.slug === 'mechanics' && u.number === 6 ? 13 : 0;
    assert.equal(u.reviews.size,reviewCount,u.url+' review count');
    assert(u.lessons.length>=4,u.url);
    for(const l of u.lessons) {
      unique(l.url);
      lessons++;
      assert(l.lines.at(-1).startsWith('? '),l.url+' missing final self-check');
      assert(l.example, l.url+' missing worked example');
      assert(l.mathHelp,l.url+' missing math help');
      {
        const {title,steps}=l.mathHelp;
        assert(!helpTopics.has(title),l.url+' repeated math help topic');
        helpTopics.add(title);
        assert(title.length>=6 && !title.includes('$') && steps.length>=3,l.url+' incomplete math help');
        for(const line of steps) {
          assert(!/^[@#?~^]/.test(line) && !/https?:|www\.|collegeboard\.org/i.test(line),l.url+' math help');
          checkLine(line,l.url+' math help');
        }
      }
      {
        const {title,prompt,hint,steps}=l.example;
        assert(title.length>=6 && prompt.length>30 && hint.length>20,l.url+' incomplete example');
        assert(!examples.has(prompt),l.url+' duplicate worked example');
        examples.add(prompt);
        assert(steps.length>=3 && steps.join(' ').split(/\s+/).length>=72,l.url+' incomplete derivation');
        for(const line of [title,prompt,hint,...steps]){
          assert(!/^[@#?~]/.test(line) && !/https?:|www\.|collegeboard\.org/i.test(line),l.url+' example');
          for(const part of line.split('$'))assert.equal(part.split('**').length%2,1,l.url+' stray bold markup');
          checkLine(line,l.url+' example');
        }
      }
      assert(l.lines.filter(line=>line.startsWith('## ')).length>=3,l.url+' missing subheadings');
      assert(l.lines.some(line=>line.startsWith('~ ')),l.url+' missing interactive diagram');
      assert(l.lines.join(' ').split(/\s+/).length>=340,l.url+' unexpectedly short lesson');
      assert.equal(l.lines.filter(line=>line.startsWith('? ')).length,1,l.url+' needs exactly one self-check');
      assert(!/https?:|www\.|collegeboard\.org|\uFFFD/i.test(l.lines.join(' ')),l.url+' invalid text');
      if(u.bank!==null)assert(u.questions.some(k=>topics[k]?.includes(l.number)),l.url+' has no practice');
      for(const line of l.lines) {
        if(line.startsWith('? '))assert.equal(line.split(' | ').length,2,l.url);
        if(line.startsWith('~ ')) {
          const id=line.slice(2);
          assert(vm.runInContext('APFigures.figure('+JSON.stringify(id)+')',scope).includes('input'));
          figures.add(id);
        }
        checkLine(line,l.url);
      }
    }
    if(u.bank===null){assert(!u.questions.length);continue;}
    run('bank/'+u.bank+'/index');
    const bank = scope.window.apUnitData[u.bank];
    assert.equal(Object.keys(bank).length,u.questions.length);
    for(const id of u.questions) {
      assert(!ids.has(id),'duplicate '+id);
      ids.add(id);
      questions++;
      const q=bank[id];
      assert(q,id);
      unique(u.url+'/practice/'+id);
      records.set(id,q);
      locations.set(id,u.bank);
      assert(topics[id]?.length,id+' missing topic');
      for(const number of [...topics[id],...(q.topics||[])]) assert(lessonNumbers.has(number),id+' invalid number '+number);
      const frq='frw'.includes(id[0])||vm.runInContext('AP_BANK_FRQ.has('+JSON.stringify(id)+')',scope);
      assert.equal(frq,!q.key,id);
      assert.equal(frq,!q.options,id);
      assert(q.key.length <= 2,id+' unsupported selection count');
      assert([...q.key].every(letter=>'ABCDE'.slice(0,q.options).includes(letter)),id);
      assert.equal(q.key,[...new Set(q.key)].sort().join(''),id+' key order');
      totals[frq?'frq':'mcq']++;
      if(q.key.length===2)totals.two++;
      if(q.guide)totals.guides++;
      if(q.note)checkLine(q.note,id+' clarification');
      if(q.guideNote) {
        assert(q.guide,id+' note without guide');
        checkLine(q.guideNote,id+' guide note');
      }
      if(!q.solution) { missing++; assert.fail('Missing written walkthrough '+id); }
      const steps=q.solution.split(' | ');
      assert(steps.length>=2 && steps.every(step=>step.trim().length),id+' incomplete walkthrough');
      if(!frq)assert(steps.every(step=>step.split(/\s+/).length>=15),id+' incomplete multiple-choice reasoning');
      assert(q.solution.split(/\s+/).length>=(frq?150:50),id+' unexpected short answer');
      assert(!/https?:|www\.|collegeboard\.org|\uFFFD|\bNaN\b/i.test(q.solution+' '+q.terms),id+' unexpected text');
      checkLine(q.solution,id);
      for(const [kind,dims] of [['q',q.prompt],['a',q.guide]]) {
        if(kind==='a'&&!dims) continue;
        const file='ap/bank/'+u.bank+'/'+id+'-'+kind+'.webp';
        const buf=fs.readFileSync(file);
        assert.equal(buf.toString('ascii',8,12),'WEBP',id);
        assert(dims[0]>0&&dims[1]>0,id);
        if (buf.toString('ascii',12,16)==='VP8L') {
          const dim=buf.readUInt32LE(21);
          assert.equal((dim&16383)+1,dims[0],id);
          assert.equal(((dim>>>14)&16383)+1,dims[1],id);
        }
      }
    }
  }
  assert.deepEqual([c.units.length,lessons,questions],byCourse[c.slug],c.title);
  console.log(c.title,c.units.length,'units',lessons,'lessons',questions,'bank questions',missing,'missing explanations');
}
assert.deepEqual(totals,{mcq:4363,frq:450,two:19,guides:2710});
assert.equal(Object.keys(topics).length,ids.size);
for(const [id,q] of records) {
  checkReading(id,q);
  // A review placement can be in a different source unit. The prompt
  // should still be reachable from each of its linked topic lessons.
  for(const lesson of [...topics[id],...(q.topics||[])]) {
    const number=parseInt(lesson,10);
    const prefix=locations.get(id).replace(/\d+$/,'');
    const entries=scope.window.apUnitData[prefix+number];
    assert(Object.keys(entries).some(k=>topics[k].includes(lesson) &&
      (entries[k].ref||k)===(q.ref||id)),id+' unreachable from lesson '+lesson);
  }
  if(q.ref) {
    copies++;
    assert.equal(q.solution,records.get(q.ref)?.solution,'Mismatched solution '+id);
    assert.equal(q.key,records.get(q.ref)?.key,'Mismatched key '+id);
    assert.deepEqual(q.reading,records.get(q.ref).reading,'Mismatched reading '+id);
  }
}
assert.equal(copies,766);
assert.equal(Object.keys(repeats).length,595);
// A mark follows the problem across lesson filters, duplicate worksheets
// and review units. Every shared mark must refer to the same task and key.
const progressId = id => {
  const original = records.get(id).ref || id;
  return repeats[original] || original;
};
for (const [id,q] of records) {
  const canonical = progressId(id);
  if (q.ref) assert.equal(canonical,progressId(q.ref),id+' separate review progress');
  if (repeats[id]) assert.equal(canonical,progressId(repeats[id]),id+' separate repeat progress');
  if (canonical === id) continue;
  assert.deepEqual(q.reading,records.get(canonical).reading,id+' shared mark for different tasks');
  assert.equal(q.key,records.get(canonical).key,id+' shared mark for different keys');
}
for(const [id,first] of Object.entries(repeats)) {
  assert(!repeats[first] && first!==id,id+' invalid repeat');
  assert.equal(locations.get(id),locations.get(first),id+' repeat in another unit');
  assert.deepEqual(records.get(id).reading,records.get(first).reading,id+' different prompt');
  assert.equal(records.get(id).key,records.get(first).key,id+' different answer');
  assert.deepEqual(topics[id],topics[first],id+' different lessons');
}
assert.deepEqual([...topics['b9.1-50']],['11.4']);
assert.deepEqual([...topics['b10.1-70']],['12.2','12.3']);
assert.deepEqual([...topics['b15.7-2']],['15.3']);
assert.equal(examples.size,184);
console.log(examples.size,'guided examples with hints,',helpTopics.size,'math refreshers');
console.log(records.size,'reading views,',crops,'diagram crops,',records.size-copies,'distinct worked solutions');
assert.equal(records.get('b15.8-4').key,'D');
// Mechanics has 13 cross-unit review placements. The exam repeats all
// 40 MCQs and its first three FRQs. Its final chain problem is unique.
const mechanics = [...records.keys()].filter(id => locations.get(id).startsWith('mc/'));
assert.equal(new Set(mechanics.map(progressId)).size,929);
assert.equal(mechanics.filter(id=>id.startsWith('bmc')).length,775);
assert.equal(mechanics.filter(id=>id.startsWith('cmc')).length,138);
assert.equal(mechanics.filter(id=>id.startsWith('rmc')).length,28);
assert.equal(mechanics.filter(id=>!records.get(id).key).length,68);
assert.equal(mechanics.filter(id=>records.get(id).guide).length,708);
for(let n=1;n<=40;n++)assert.match(progressId('emc-'+n),/^bmc/);
for(let n=1;n<=3;n++)assert.match(progressId('wmc-'+n),/^bmc/);
assert.equal(progressId('emc-32'),'bmc3-111');
assert.equal(progressId('wmc-4'),'wmc-4');
assert.equal(locations.get('wmc-4'),'mc/3');
assert.equal(records.get('bmc2-5').reading.art.length,6);
for(const [id,key] of Object.entries({'bmc2-3':'D','cmc7-18':'B'})) {
  assert.equal(records.get(id).key,key,id+' verified key');
  assert(records.get(id).guideNote,id+' missing explanation of source discrepancy');
}
// Keep numbered placements and progress identities separate. The supplied
// E&M exam draws from multiple units and repeats 40 bank questions.
const em = [...records.keys()].filter(id => locations.get(id).startsWith('em/'));
assert.equal(new Set(em.map(progressId)).size,897);
assert.equal(em.filter(id=>id.startsWith('cem')).length,120);
assert.equal(em.filter(id=>id.startsWith('rem')).length,12);
assert.equal(em.filter(id=>!records.get(id).key).length,56);
assert.equal(em.filter(id=>records.get(id).guide).length,613);
for(let n=1;n<=40;n++)assert.match(progressId('eem-'+n),/^bem/);
for(const [id,key] of Object.entries({'bem10-37':'E','bem10-43':'B','bem11-65':'E','bem13-90':'E'})) {
  assert.equal(records.get(id).key,key,id+' verified key');
  assert(records.get(id).guideNote,id+' missing explanation of source discrepancy');
}
assert.equal(records.get('bem11-88').reading.parts[1],'$V_0+QC-I^2R=0$');
const drawings=vm.runInContext('APSolutionFigures',scope);
let charts=0;
for(const key of drawings.keys()) {
  const [id,step]=key.split('/');
  const record=records.get(id);
  assert(record&&!record.ref,key+' should use the primary solution');
  assert(record.solution.split(' | ')[step],key+' missing paragraph for illustration');
  const markup=drawings.render(id,Number(step));
  assert(markup.includes('role="img"')&&markup.includes('aria-label="'),key+' inaccessible');
  assert(!/NaN|undefined|Infinity|https?:/.test(markup),key+' invalid markup');
  if(markup.includes('slope-triangle'))charts++;
}
assert.equal(charts,49);
console.log(drawings.keys().length,'illustrated solution steps, including',charts,'experimental fits');
console.log(totals);
assert.equal(ids.size,4813);
console.log(expressions,'math expressions,',figures.size,'interactive figures,',problems,'issues');
assert.equal(problems,0);
