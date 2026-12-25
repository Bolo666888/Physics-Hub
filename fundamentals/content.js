'use strict';

// Chapters are local and load on demand for reading, searching or saved exercises.
// The exercises use | between fields and steps, except inside $...$ mathematics.
const PhysicsBook = (() => {
  const chapters = new Map();
  const kinds = {c:'Checkpoint', s:'Sample problem', q:'Question', p:'Problem'};
  function at(changes, number) {
    let result;
    for (const [first, value] of changes) {
      if (number < first) break;
      result = value;
    }
    return result;
  }
  function entries(n) {
    const b = physicsVolumes[n-1];
    const ids = [];
    for (const [kind, records] of [['c',b.cp], ['s',b.samples], ['q',b.nq], ['p',b.np]]) {
      const numbers = typeof records === 'number' ? Array.from({length:records}, (_,i) => i+1) : Object.keys(records);
      for (const num of numbers) ids.push(kind + num);
    }
    return ids;
  }
  function label(n, id) {
    return kinds[id[0]] + ' ' + ('cs'.includes(id[0]) ? n+'.' : '') + id.slice(1);
  }
  function lesson(n, id) {
    const b = physicsVolumes[n-1];
    const a = id.slice(1);
    return id[0] === 'q' ? 0 : id[0] === 'p' ? at(b.modules, +a) : parseInt(a,10);
  }
  function page(n, id) {
    const b = physicsVolumes[n-1];
    const a = id.slice(1);
    switch (id[0]) {
      case 'c': return b.cp[a];
      case 's': return b.samples[a];
      case 'q': return at(b.qPages, +a);
      case 'p': return at(b.pPages, +a);
      case 'l': return b.starts[a-1];
    }
  }
  function endPage(n,id) {
    const b=physicsVolumes[n-1];
    return id[0]==='l' ? b.ends[+id.slice(1)-1] : page(n,id)+Number(b.continues.includes(id));
  }
  function pageLabel(n,id) {
    const start=page(n,id), last=endPage(n,id);
    return 'PDF\u00a0'+(last===start ? 'p.\u00a0'+start : 'pp.\u00a0'+start+'–'+last);
  }
  function parse(line) {
    const cols = [''];
    let math = false;
    for (const ch of line) {
      if (ch === '$') math = !math;
      if (ch === '|' && !math) cols.push('');
      else cols[cols.length-1] += ch;
    }
    if (math) throw Error('Missing math delimiter in '+line);
    const [tag, prompt, answer, ...steps] = cols.map(x => x.trim());
    const m = /^([scqp]?[\d.]+)(?:@(\d+))?\s+(.+)$/.exec(tag);
    if (!m || !prompt || !answer || !steps.length || steps.includes('')) throw Error('Incomplete exercise '+line);
    const [,code,topic,title] = m;
    const id = /^[0-9]/.test(code) ? 'p'+code : code;
    return {id, title, prompt, answer, steps, topic: Number(topic)};
  }
  function add(n, readings, practice) {
    const lessons = new Map(), exercises = new Map();
    let blocks;
    for (const raw of readings.trim().split('\n')) {
      const line = raw.trim();
      if (!line) continue;
      if (/^# \d+$/.test(line)) {
        const num = +line.slice(2);
        if (lessons.has(num)) throw Error('Duplicate lesson '+num);
        blocks = [];
        lessons.set(num, blocks);
      } else blocks.push(line);
    }
    for (const raw of practice.trim().split('\n')) {
      if (!raw.trim()) continue;
      const ex = parse(raw.trim());
      if (exercises.has(ex.id)) throw Error('Duplicate exercise '+ex.id);
      if (!ex.topic) ex.topic = lesson(n,ex.id);
      exercises.set(ex.id,ex);
    }
    chapters.set(n,{lessons,exercises});
  }
  return {chapters, entries, kinds, label, lesson, page, endPage, pageLabel, add, parse};
})();
