'use strict';

// The catalog is enough for a numbered reference. Free text is added lazily,
// from the reading and the question side of each exercise only.
const PhysicsLookup = (() => {
  const book = PhysicsBook;
  const records = physicsVolumes.map((b,i) => {
    const n = i+1;
    const describe=(id,title='')=>({n,id,title,page:book.page(n,id),last:book.endPage(n,id),heading:fold(title),body:''});
    const lessons=b.lessons.map((title,i)=>describe('l'+(i+1),title));
    const practice=book.entries(n).map(id=>describe(id));
    return {n,volume:n>20?2:1,title:fold(b.title),rows:[...lessons,...practice]};
  });
  function fold(s) {
    return s.toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'')
      .replace(/['’]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  }
  function plain(s) {
    // Keep searchable numbers and symbols. Drop markup and diagram identifiers.
    return s.replace(/@table /g,'')
      .replace(/\[([^\]]+)\]\(https:\S+\)/g,'$1')
      .replace(/\\(?:left|right|vec|hat|mathrm|text|mathbf|frac|sqrt|begin|end|dfrac|big|Big)\b/g,' ');
  }
  function index(n,ch) {
    const chapter=records[n-1];
    if (chapter.ready) return;
    for (const row of chapter.rows) {
      const ex=ch.exercises.get(row.id);
      if (ex) {
        row.title=ex.title;
        row.heading=fold(ex.title);
        row.body=fold(ex.prompt.split(' // ').filter(isText).map(plain).join(' '));
      } else {
        const lines=ch.lessons.get(+row.id.slice(1)).filter(isText);
        row.sections=fold(lines.filter(line=>line.startsWith('## ')).map(plain).join(' '));
        row.body=fold(lines.map(plain).join(' '));
      }
    }
    chapter.ready=true;
  }
  function isText(line) { return !line.startsWith('@') || line.startsWith('@table '); }

  function parse(query,context=0) {
    const q=query.trim().toLowerCase().replace(/\s+/g,' ');
    const page=/^(?:(?:v|vol(?:ume)?\.?)\s*([12])\s*[,·-]?\s*)?(?:pdf\s*(?:page|p\.?)?|page|p\.)\s*#?(\d+)$/.exec(q);
    if (page) return {volume:+page[1]||0,page:+page[2]};
    // Lesson 4.2 and Problem 2 in Chapter 4 have deliberately different shortcuts.
    const lesson=/^(?:(?:lesson|module|l)\s*)?(\d+)\.(\d+)$/.exec(q);
    if (lesson) return {n:+lesson[1],id:'l'+(+lesson[2])};
    const triple=/^(\d+)\.(\d+)\.(\d+)$/.exec(q);
    if (triple) return {n:+triple[1],number:+triple[2]+'.'+(+triple[3])};
    const ch=/^(?:(?:chapter|ch)\.?\s*#?\s*)?(\d+)\s*[,·:#-]?\s*(.*)$/.exec(q);
    const rest=ch ? ch[2] : q;
    const tag=/^(problem|prob|p|question|q|checkpoint|cp|c|sample(?: problem)?|s|lesson|module|l)\.?\s*#?\s*(\d+(?:\.\d+){0,2})$/.exec(rest);
    if (tag) {
      const code=tag[1][0]==='m'?'l':tag[1][0];
      const digits=tag[2].split('.').map(Number);
      const expected=code==='s'||code==='c'?2:1;
      let n=ch ? +ch[1] : context;
      if(digits.length===expected+1) n=digits.shift();
      return {n:n || (ch ? 0 : undefined),id:code+digits.join('.')};
    }
    if (ch && !rest) return {n:+ch[1]};
    if (ch && /^(?:ch(?:apter)?\.?|[0-9]+\s)/.test(q)) return {n:+ch[1],text:fold(rest)};
    return {text:fold(q)};
  }
  function direct(spec) {
    const b=records[spec.n-1];
    if (!b || spec.text!==undefined) return;
    if (!spec.text && !spec.id && !spec.number) return {n:b.n,id:'ch'};
    if (b.rows.some(r=>r.id===spec.id)) return {n:b.n,id:spec.id};
  }
  function accepts(id,filter) {
    return !filter || (filter==='ex' ? id[0]!=='l' : filter===id[0]);
  }
  function eligible(spec) {
    return records.filter(b=>(spec.n===undefined || spec.n===b.n) &&
      (!spec.volume || spec.volume===b.volume) &&
      (spec.page===undefined || b.rows.some(row=>onPage(row,spec.page))) &&
      (!spec.id || b.rows.some(row=>spec.id===row.id)));
  }
  function needed(spec,filter) {
    if (spec.text!==undefined && (!spec.text || spec.text.length<2)) return [];
    return eligible(spec).filter(b=>!b.ready && (spec.text || b.rows.some(row=>
      row.id[0]!=='l' && accepts(row.id,filter) && matchesNumber(row,spec)))).map(b=>b.n);
  }
  function onPage({page,last},p) { return page<=p && p<=last; }
  function matchesNumber(row,spec) {
    return (!spec.id || row.id===spec.id) &&
      (spec.page===undefined || onPage(row,spec.page)) &&
      (!spec.number || row.id.slice(1)===spec.number);
  }
  function search(spec,filter='') {
    const chapters=[],hits=[];
    if (spec.text==='') return {chapters,hits};
    const words=spec.text?.split(' ')||[];
    const match=(s,w)=>w.length>2 ? s.includes(w) : (' '+s+' ').includes(' '+w+' ');
    const contains=s=>words.every(w=>match(s,w));
    for (const b of eligible(spec)) {
      if (!filter && !spec.id && !spec.number && spec.page===undefined && contains(b.title)) chapters.push(b.n);
      for (const row of b.rows) {
        if (!accepts(row.id,filter) || !matchesNumber(row,spec)) continue;
        let score=0;
        if (words.length) {
          if (row.heading===spec.text) score=12;
          else if (row.heading.includes(spec.text) && contains(row.heading)) score=10;
          else if (contains(row.heading)) score=8;
          else if (row.sections && contains(row.sections)) score=6;
          else if (row.body.includes(spec.text) && contains(row.body)) score=4;
          else if (words.every(w=>match(row.heading,w)||match(row.body,w))) score=2;
          else continue;
          if(row.id[0]==='l') score++;
        }
        hits.push({row,score});
      }
    }
    hits.sort((a,b)=>b.score-a.score);
    return {chapters,hits:hits.map(hit=>hit.row)};
  }
  return {index,parse,direct,needed,search};
})();
