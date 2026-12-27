'use strict';

const Fundamentals = (() => {
  const book = PhysicsBook;
  const catalog = physicsVolumes;
  const root = '#fundamentals';
  const home = n => root+'/v'+(n>20 ? 2 : 1);
  const url = (n,id='l1') => root+'/'+n+'/'+id;
  const key = (n,id) => 'fo-'+n+'-'+id;
  const count = (n, id) => book.entries(n).filter(k=>!id || k[0]===id).length;
  const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const kinds = {c:'Checkpoints', s:'Sample problems', q:'Questions', p:'Problems'};
  const obtain = name => studyStore.read('fundamentals:' + name);
  const remember = (name, value) => studyStore.write('fundamentals:' + name, value);
  const pending = new Map();
  let epoch = 0;
  let trackSection = null;
  function init() {
    for (const [i,b] of catalog.entries()) {
      const n = i+1;
      function register(id, title, keywords, group, exercise=false) {
        const k = key(n,id);
        items.set(k,{key:k,group,title,keywords,theme:'fundamentals',url:url(n,id),external:false,exercise});
      }
      const group = 'Fundamentals · Chapter '+n;
      register('ch', n+'. '+b.title, 'volume '+(n>20?2:1),group);
      for (const [j,title] of b.lessons.entries()) {
        register('l'+(j+1), n+'.'+(j+1)+' '+title, b.title, group);
      }
      for (const id of book.entries(n)) {
        register(id,book.label(n,id),'',group+' · '+b.title,true);
      }
    }
    PhysicsGallery.register(items);
    window.addEventListener('scroll',()=>trackSection?.(),{passive:true});
    $('#fundamentals').addEventListener('click',event=>{
      if(event.target.closest('.fo-ref-trigger'))PhysicsReference.open();
    });
    // Do not preserve a revealed solution when the browser caches a whole page.
    window.addEventListener('pagehide', () => {
      closeFigure();
      $('#fo-reveal[aria-expanded="true"]')?.click();
    });
  }

  function referenceButton() {
    return `<button type="button" class="fo-ref-trigger" aria-haspopup="dialog" aria-controls="fo-reference" aria-label="Physics reference" title="Physics reference">${icon('fo-book')}<span>Reference</span></button>`;
  }
  function back(href,title) {
    return `<a class="back" href="${href}">${icon('arrow')}${esc(title)}</a>`;
  }
  // Keep a value with its short unit and closing punctuation. A formula can
  // still wrap internally or shrink to the available line on a narrow screen.
  const unit=String.raw`(?:[fpnμµmkMGTc]?(?:m|g|s|J|W|V|A|N|C|T|K|H|F|Hz|Pa|eV|Ω|Bq|Wb|Wh|L|Gy|Sv)|rad|rev|min|atm|dB|mol|torr|Mpc|G?ly|G?yr|ft|cal|h|u|y|d)[²³]?(?:[·/][a-zA-ZΩμµ]+[²³]?){0,2}`;
  const unitTail=new RegExp('^(?: '+unit+'|[°]?[CF]|[mTHW](?:/m)?|th|[%°])(?=[.,!?); ]|$)');
  const quantity=new RegExp('(\\d) ('+unit+')(?=[.,!?); ]|$)','g');
  function format(text) {
    const parts=text.split('$');
    return parts.map((s,i) => {
      if(i%2) {
        const math=formula(s);
        const next=parts[i+1];
        const units=next.match(unitTail)?.[0]||'';
        const end=next.slice(units.length).match(/^[,.)?!%]+/)?.[0]||'';
        parts[i+1]=next.slice(units.length+end.length);
        return '<span class="fo-quantity">'+math+esc(units+end).replace(' ','&nbsp;')+'</span>';
      }
      return esc(s)
        .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
        .replace(/\[([^\]]+)\]\((https:\/\/[^\s()]+)\)/g,'<a href="$2" rel="noreferrer">$1</a>')
        .replace(quantity,'$1&nbsp;$2');
    }).join('');
  }

  function formula(s,display=false) {
    return katex.renderToString(s,{displayMode:display,throwOnError:false,trust:false,strict:'ignore'});
  }
  let tableNumber=0;
  function block(line) {
    if (line.startsWith('## ')) return `<h2>${format(line.slice(3))}</h2>`;
    if (line.startsWith('= ')) return `<div class="fo-math">${formula(line.slice(2),true)}</div>`;
    if (line.startsWith('> ')) return `<p class="fo-aside">${format(line.slice(2))}</p>`;
    if (line.startsWith('@table ')) {
      const [caption,head,...rows]=line.slice(7).split(' ~ ');
      const row=(r,h=false)=>'<tr>'+r.split(' / ').map((s,i)=>{
        const value=format(s);
        if(h || !i) return '<th scope="'+(h?'col':'row')+'">'+value+'</th>';
        const words=/[a-zA-Z]{3}|, /.test(s.replace(/\$[^$]*\$/g,''));
        return (words?'<td class="fo-wrap-cell">':'<td>')+value+'</td>';
      }).join('')+'</tr>';
      const name='fo-data-'+(++tableNumber);
      return `<div class="fo-data">
        <div id="${name}" class="fo-caption">${format(caption)}</div>
        <div class="fo-scroll-keys" hidden>
          <button type="button" aria-label="Scroll table left" aria-controls="${name}-view">${icon('arrow')}</button>
          <span>Scroll across columns</span>
          <button type="button" aria-label="Scroll table right" aria-controls="${name}-view">${icon('arrow')}</button>
        </div>
        <div id="${name}-view" class="fo-table" role="region" aria-labelledby="${name}">
          <table aria-labelledby="${name}"><thead>${row(head,true)}</thead>
            <tbody>${rows.map(r=>row(r)).join('')}</tbody></table>
        </div>
      </div>`;
    }
    if (line.startsWith('@')) return `<figure class="fo-model" data-model="${esc(line.slice(1))}"></figure>`;
    return `<p>${format(line)}</p>`;
  }
  function bookmarks(el) {
    for (const holder of el.querySelectorAll('[data-fo-save]')) {
      holder.replaceChildren(bookmarkButton(items.get(holder.dataset.foSave)));
    }
    updateButtons();
  }
  function isValid(n,id) {
    const b=catalog[n-1];
    return b && (/^l[1-9]\d*$/.test(id) ? +id.slice(1)<=b.lessons.length : book.entries(n).includes(id));
  }

  const lookup=PhysicsLookup;
  const filterLabels={'':'All results', l:'Lessons', ex:'All exercises',...kinds};
  function resultsUrl(text, vol=1, filter='') {
    const q=new URLSearchParams();
    if(text) q.set('q',text);
    if(text && filter) q.set('show',filter);
    return root+'/v'+vol+(text?'?'+q:'');
  }
  function quickLink(text) {
    const chapter=+location.hash.match(/^#fundamentals\/(\d+)\//)?.[1]||0;
    const direct=lookup.direct(lookup.parse(text,chapter));
    if (direct) return items.get(key(direct.n,direct.id));
  }
  function completion(n) {
    const ids=obtain('completed-'+n);
    if (!Array.isArray(ids)) return new Set();
    const possible=new Set(book.entries(n));
    return new Set(ids.filter(id=>possible.has(id)));
  }
  function index(vol,params) {
    const el = $('#fo-index');
    const last = obtain('last');
    const validLast = last && Number.isInteger(last.n) && typeof last.id==='string' && isValid(last.n,last.id);
    const lastItem=validLast && items.get(key(last.n,last.id));
    const lastLabel=()=>last.id.startsWith('l') ? lastItem.title : last.n+' · '+lastItem.title;
    const locationInBook=new URLSearchParams();
    if(lastItem && last.focused)locationInBook.set('set','lesson');
    if(lastItem && last.id.startsWith('l') && typeof last.at==='string' && /^[a-zA-Z0-9_]+$/.test(last.at)){
      locationInBook.set('at',last.at);
    }
    const suffix=locationInBook.toString();
    const resume=lastItem ? `<a href="${lastItem.url}${suffix?'?'+esc(suffix):''}" class="fo-resume">Continue <span>${esc(lastLabel())}</span>${icon('arrow')}</a>` : '';
    el.innerHTML=`<div class="fo-trail">${back('#home','Home')}<div class="fo-shortcuts">${referenceButton()}<a href="${root}/lab">Interactive examples ${icon('arrow')}</a></div></div>
      <div class="fo-hero">
        <p class="fo-overline">Halliday, Resnick &amp; Walker · 12th edition</p>
        <h1>Fundamentals of <em>Physics</em></h1>
        <p>44 chapters <i></i> 268 lessons <i></i> 5,061&nbsp;exercises</p>
        ${resume}
      </div>
      <div class="fo-tools">
        <div class="fo-volumes" aria-label="Choose volume">
          ${[1,2].map(v=>`<a href="${root}/v${v}">Volume ${v}</a>`).join('')}
        </div>
        <label class="fo-filter">${icon('search')}<input type="search" maxlength="140" autocomplete="off" placeholder="Find a topic or try “14 p23”" aria-label="Search both volumes by topic, chapter or exercise" aria-describedby="fo-search-help"></label>
      </div>
      <div class="fo-result-tools">
        <p class="fo-desc" role="status"></p>
        <select aria-label="Filter search results" hidden>
          ${Object.entries(filterLabels).map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}
        </select>
      </div>
      <p id="fo-search-help">Try “interference”, “ch 3 q5”, “14 p23” or “vol 1 page 58”.</p>
      <div class="fo-contents"></div>
      <div class="fo-matches"></div>
      <button type="button" class="fo-more" hidden></button>`;
    const box=el.querySelector('input');
    const dest=el.querySelector('.fo-contents');
    const hits=el.querySelector('.fo-matches');
    const filter=el.querySelector('select');
    const more=el.querySelector('.fo-more');
    const desc=el.querySelector('.fo-desc');
    const initial=params.get('q')?.slice(0,140)||'';
    const pageSize=24;
    const done=catalog.map((_,i)=>completion(i+1));
    const generation=epoch;
    const previous=history.state?.foBrowse;
    let limit=previous?.limit||pageSize;
    let serial=0,timer,pendingSearch,showFirst=false;
    box.value=initial;
    if(Object.hasOwn(filterLabels,params.get('show')))filter.value=params.get('show');
    if (lastItem?.exercise && !book.chapters.has(last.n)) {
      const title=el.querySelector('.fo-resume span');
      loadChapter(last.n).then(()=>{title.textContent=lastLabel();}).catch(()=>{});
    }
    function chapterCard(n) {
      const b=catalog[n-1];
      const total=count(n),complete=done[n-1].size;
      const progress=complete?` · <span class="fo-progress-count">${complete} completed</span>`:'';
      return `<article class="fo-chapter">
          <div class="fo-ch-row">
            <a href="${url(n)}"><span class="fo-num">${String(n).padStart(2,'0')}</span>
              <span><strong>${esc(b.title)}</strong><small>${b.lessons.length} lessons · ${total} exercises${progress}</small></span>
            </a>
            <span data-fo-save="${key(n,'ch')}"></span>
          </div>
        </article>`;
    }
    function resultRow({n,id,title}) {
      const lesson=id[0]==='l';
      const label=lesson?'Lesson '+n+'.'+id.slice(1):book.label(n,id);
      const doneMark=done[n-1].has(id)?'<span class="fo-progress-count">✓ Completed</span>':'';
      return `<article class="fo-hit">
        <a href="${url(n,id)}">
          <span class="fo-hit-label">${esc(label)}${lessonSummary(key(n,id),' · ')} ${doneMark}</span>
          <strong>${esc(title || catalog[n-1].title)}</strong>
          <small>Ch. ${n} · ${esc(catalog[n-1].title)} · Vol.&nbsp;${n>20?2:1} · ${book.pageLabel(n,id)}</small>
        </a>
        <span data-fo-save="${key(n,id)}"></span>
      </article>`;
    }
    function savePosition() {
      const state={limit,y:window.scrollY};
      try { history.replaceState({foBrowse:state},''); } catch { /* file viewer */ }
    }
    el.onclick=e=>{ if(e.target.closest('.fo-chapter a,.fo-hit a,.fo-resume')) savePosition(); };
    function first() {
      const chapter=dest.querySelector('.fo-ch-row > a');
      const hit=hits.querySelector('a');
      const choice=chapter||hit;
      if(choice) choice.click();
      else if(pendingSearch)showFirst=true;
    }
    function fill({chapters,rows},loading,failed=0) {
      const active=box.value.trim();
      const oldFocus=el.contains(document.activeElement) && document.activeElement;
      const focusKey=oldFocus?.dataset?.save;
      const focusHref=oldFocus?.getAttribute?.('href');
      if (active) {
        const total=chapters.length+rows.length;
        desc.textContent=loading ? 'Searching both volumes…' :
          total ? total.toLocaleString('en-US')+' result'+(total===1?'':'s')+' across both volumes' :
            'No matches. Try a different term or filter.';
        if (failed) desc.textContent+=' '+failed+' chapter'+(failed===1?'':'s')+' unavailable. Search again to retry.';
      } else {
        desc.textContent=vol===1 ? 'Chapters 1–20 · Mechanics, waves and thermodynamics' :
          'Chapters 21–44 · Electromagnetism, optics and modern physics';
      }
      dest.innerHTML=chapters.map(chapterCard).join('');
      hits.innerHTML=rows.slice(0,limit).map(resultRow).join('');
      more.hidden=rows.length<=limit;
      more.textContent='Show '+Math.min(pageSize,Math.max(0,rows.length-limit))+' more';
      bookmarks(el);
      if (focusKey) el.querySelector('[data-save="'+CSS.escape(focusKey)+'"]')?.focus({preventScroll:true});
      if (focusHref) el.querySelector('a[href="'+CSS.escape(focusHref)+'"]')?.focus({preventScroll:true});
    }
    let current;
    function list(change=false) {
      clearTimeout(timer);
      const turn=++serial;
      const active=box.value.trim();
      pendingSearch=false;
      showFirst=false;
      if(change) {
        limit=pageSize;
        if (!active) filter.value='';
        try { history.replaceState(null,'',resultsUrl(active,vol,filter.value)); } catch { /* file viewer */ }
      }
      for (const [i,link] of [...el.querySelectorAll('.fo-volumes a')].entries()) {
        if(!active && i+1===vol)link.setAttribute('aria-current','page');
        else link.removeAttribute('aria-current');
      }
      filter.hidden=!active;
      el.classList.toggle('fo-searching',!!active);
      el.querySelector('#fo-search-help').hidden=!active;
      if(!active) {
        const chapters=catalog.map((_,i)=>i+1).filter(n=>(n>20)===(vol===2));
        fill({chapters,rows:[]},false);
      } else {
        const spec=lookup.parse(active);
        const todo=lookup.needed(spec,filter.value);
        function render(waiting,failed) {
          const {chapters,hits:rows}=lookup.search(spec,filter.value);
          current={chapters,rows};
          fill(current,waiting,failed);
        }
        pendingSearch=todo.length>0;
        render(pendingSearch,0);
        if(pendingSearch) timer=setTimeout(async()=>{
          let failed=0;
          const live=()=>generation===epoch && turn===serial;
          async function next() {
            while (live() && todo.length) {
              const n=todo.shift();
              try { lookup.index(n,await loadChapter(n)); }
              catch { failed++; }
            }
          }
          await Promise.all(Array.from({length:4},next));
          if (!live()) return;
          pendingSearch=false;
          render(false,failed);
          if (showFirst) first();
          else if(!change && previous?.y) window.scrollTo(0,previous.y);
        },spec.text && change ? 180 : 0);
      }
      if(!change && previous?.y) window.scrollTo(0,previous.y);
    }
    more.addEventListener('click',()=>{
      const start=limit;
      limit+=pageSize;
      fill(current,pendingSearch);
      hits.children[start]?.querySelector('a')?.focus();
    });
    box.addEventListener('input',()=>{
      list(true);
      if(box.value && innerWidth<=740 && box.getBoundingClientRect().top>innerHeight*.25)
        box.closest('.fo-filter').scrollIntoView({block:'start'});
    });
    filter.addEventListener('change',()=>list(true));
    box.addEventListener('keydown',event=>{
      if(event.key==='Enter' && !event.isComposing && box.value.trim()){
        event.preventDefault(); first();
      }
    });
    list();
    document.title='Fundamentals of Physics · Volume '+vol+' · Physics Hub';
  }

  // Leave the diagram library out of the home page, AP courses and search.
  // Classic scripts work both from Cloudflare Pages and local file URLs.
  const scripts=new Map();
  function loadScript(name) {
    if(!scripts.has(name)){
      const resource=new Promise((resolve,reject)=>{
        const script=document.createElement('script');
        script.async=false;
        script.src='fundamentals/'+name+'.js';
        script.onload=resolve;
        script.onerror=()=>{
          scripts.delete(name);
          script.remove();
          reject(new Error('Unable to load '+script.src));
        };
        document.head.append(script);
      });
      scripts.set(name,resource);
    }
    return scripts.get(name);
  }
  async function loadFigures() {
    await loadScript('models');
    await Promise.all([loadScript('nuclides'), loadScript('experiments')]);
  }

  function loadChapter(n) {
    if (book.chapters.has(n)) return Promise.resolve(book.chapters.get(n));
    if (pending.has(n)) return pending.get(n);
    const resource=loadScript('chapters/'+String(n).padStart(2,'0')).then(()=>{
      const ch=book.chapters.get(n);
      if (!ch) throw new Error('Chapter missing');
      for (const [id,ex] of ch.exercises) {
        const item=items.get(key(n,id));
        item.title=book.label(n,id)+' · '+ex.title;
      }
      return ch;
    }).finally(()=>pending.delete(n));
    pending.set(n,resource);
    return resource;
  }
  async function navigate(active,part,requested) {
    const tick=++epoch;
    trackSection=null;
    if(restoreFigure) closeFigure();
    if($('#fo-reference').open)$('#fo-reference').close();
    const reader=$('#fo-reader');
    const lab=$('#fo-labs');
    const main=$('#fo-index');
    reader.replaceChildren();
    PhysicsGallery.clear();
    if (!active) return;
    const [mode,params]=(part||'').split('?');
    part=mode;
    const n = /^[1-9]\d?$/.test(part) && catalog[+part-1] ? +part : 0;
    const labs = part==='lab'||part==='examples'||experiments.some(e=>e.id===part);
    reader.hidden=!n;
    main.hidden=!!n||labs;
    lab.hidden=!labs;
    $('#fundamentals').classList.toggle('fo-reading',!!n);
    if (labs) {
      document.title='Interactive examples · Physics Hub';
      if (part==='lab') {
        const gallery=$('#fo-gallery');
        gallery.hidden=false;
        $('#experiments').hidden=true;
        gallery.innerHTML='<p role="status" class="lead">Opening interactive examples…</p>';
        try { await loadFigures(); }
        catch {
          if (tick===epoch) gallery.innerHTML=`<p role="alert" class="lead">Couldn’t load the diagrams.</p>
            <a href="${esc(location.hash)}" class="fo-primary">Try again</a>`;
          return;
        }
        if (tick!==epoch) return;
      }
      PhysicsGallery.show(part!=='lab',new URLSearchParams(params));
      return;
    }
    if (!n) {
      index(part==='v2'?2:1,new URLSearchParams(params));
      return;
    }
    const [code,options]=(requested||'').split('?');
    const id=isValid(n,code) ? code : 'l1';
    const b=catalog[n-1];
    const current=items.get(key(n,id));
    document.title=current.title+' · '+b.title+' · Physics Hub';
    reader.innerHTML=`<p role="status" class="lead"${id.startsWith('l')?' data-lesson':''}>Opening chapter ${n}…</p>`;
    let ch;
    try { [ch]=await Promise.all([loadChapter(n),loadFigures()]); }
    catch (err) {
      if (tick!==epoch) return;
      reader.innerHTML=back(home(n),'All chapters')+`<h1>${esc(b.title)}</h1>
        <p class="lead" role="alert">Couldn’t load this chapter. Check that the chapter and diagram files are available and try again.</p>
        <a class="fo-primary" href="${esc(location.hash)}">Try again</a>`;
      return;
    }
    if (tick!==epoch) return;
    // The local chapter may add a descriptive title to a numbered exercise.
    document.title=current.title+' · '+b.title+' · Physics Hub';
    showChapter(reader,n,b,ch,id,new URLSearchParams(options));
  }

  function showChapter(el,n,b,ch,id,params) {
    const studying=id[0]==='l';
    const order=book.entries(n);
    const ids=b.lessons.map((_,i)=>'l'+(i+1));
    const topic=studying ? +id.slice(1) : ch.exercises.get(id).topic;
    const review=obtain('return-'+n);
    const canReturn=studying && order.includes(review) && ch.exercises.get(review).topic===topic;
    const fromLesson=order.filter(k=>ch.exercises.get(k).topic===topic);
    const target=studying ? (canReturn?review:fromLesson[0]||order[0]) : id;
    const activeLesson='l'+(topic||1);
    let done=completion(n);
    let focused=!!topic && params.get('set')==='lesson';
    let links=studying ? ids : focused ? fromLesson : order;
    const here=k=>url(n,k)+(focused?'?set=lesson':'');
    remember('last',{n,id,focused});
    const options=catalog.map((v,i)=>`<option value="${i+1}" ${n===i+1?'selected':''}>${i+1}. ${esc(v.title)}</option>`).join('');
    const lessonLinks=ids.map((k,i)=>`<a href="${url(n,k)}" ${k===id?'aria-current="page"':''}>
      <span>${n}.${i+1}</span><div>${esc(b.lessons[i])}${lessonPreview(key(n,k))}</div></a>`).join('');
    const ex=ch.exercises.get(id);
    const label = studying ? 'Lesson '+n+'.'+topic : book.label(n,id);
    const headline=studying ? b.lessons[topic-1] : ex.title;
    const ref=`Volume ${n>20?2:1} · ${book.pageLabel(n,id)}`;
    function buttons() {
      return Object.keys(kinds).map(k=>{
        const sub=links.filter(t=>t[0]===k);
        if(!sub.length)return '';
        return `<details class="fo-kind" ${id[0]===k?'open':''}>
          <summary><span>${kinds[k]}</span><small>${sub.length}</small>${icon('chevron')}</summary>
          <div class="fo-numbers">${sub.map(t=>`<a href="${here(t)}" data-num="${t}" ${t===id?'aria-current="page"':''}>${t.slice(1)}</a>`).join('')}</div>
        </details>`;
      }).join('');
    }
    function progress(set) {
      const complete=set.filter(k=>done.has(k)).length;
      return `<span>${complete} of ${set.length} completed</span>
        <progress aria-label="Exercises completed" value="${complete}" max="${set.length}"></progress>`;
    }
    const chapterNav = `<div class="fo-mode">
      <a href="${here(activeLesson)}" ${studying?'aria-current="page"':''}>Lessons</a>
      <a href="${here(target)}" ${studying?'':'aria-current="page"'}>Practice</a>
    </div>`;
    el.innerHTML=`<div class="fo-trail">
        ${back(home(n),'All chapters')}
        <label class="fo-switch">
          <span>Chapter ${n} · ${esc(b.title)}</span>${icon('chevron')}
          <select aria-label="Switch chapter">${options}</select>
        </label>
      </div>
      <div class="fo-grid">
        <aside class="fo-rail" aria-label="Chapter navigation">
          ${chapterNav}
          <button class="fo-open" aria-expanded="false" aria-controls="fo-picker" type="button">
            <span>Browse ${studying?'lessons':'exercises'}</span> ${icon('chevron')}
          </button>
          <div id="fo-picker">
            ${studying ? `<div class="fo-lesson-links">${lessonLinks}</div>
              <a class="fo-g-chapter" href="${root}/lab?ch=${n}">Chapter examples ${icon('arrow')}</a>` :
              `<label class="fo-scope">
                <select aria-label="Choose exercises">
                  <option value="chapter" ${focused?'':'selected'}>Whole chapter</option>
                  <option value="lesson" ${focused?'selected':''}>Lesson ${n}.${topic} only</option>
                </select>
              </label>
              <div class="fo-done"></div><div class="fo-groups">${buttons()}</div>`}
          </div>
        </aside>
        <article class="fo-article"${studying?' data-lesson':''}>
          <div class="fo-title">
            <div><span class="fo-overline">${esc(label)}</span><span class="fo-ref">${esc(ref)}</span></div>
            <div class="fo-shortcuts">${referenceButton()}<span data-fo-save="${key(n,id)}"></span></div>
          </div>
          <h1>${esc(headline)}</h1>
          ${studying ? lessonMeta(key(n,id)) : ''}
          ${studying ? lessonBody() : problemBody()}
          ${pager()}
        </article>
      </div>`;
    el.querySelector('.fo-switch select').addEventListener('change',e=>{location.hash=url(+e.target.value);});
    const open=el.querySelector('.fo-open');
    open.addEventListener('click',()=>open.setAttribute('aria-expanded',open.getAttribute('aria-expanded')!=='true'));
    const rail = el.querySelector('#fo-picker');
    function align() {
      const choice=rail.querySelector('[aria-current]');
      if (!choice || !rail.clientHeight) return;
      const d=choice.getBoundingClientRect().top-rail.getBoundingClientRect().top;
      rail.scrollTop+=d-rail.clientHeight/2;
    }
    align();
    open.addEventListener('click',align);
    bookmarks(el);
    setModels(el,studying?n:0);
    if (studying) {
      StudyProgress.lesson(key(n,id),el.querySelector('.fo-practice'),{focused});
    } else {
      StudyProgress.visit(key(n,id),{focused});
      remember('return-'+n,id);
      const mark=$('#fo-mark');
      const reveal=$('#fo-reveal');
      const result=$('#fo-solution');
      function refresh() {
        const checked=done.has(id);
        mark.setAttribute('aria-pressed',checked);
        mark.textContent=checked?'✓ Completed':'Mark complete';
        $('.fo-done').innerHTML=progress(links);
        open.querySelector('span').textContent=focused?'Browse lesson '+n+'.'+topic+' exercises':'Browse exercises';
        for (const a of rail.querySelectorAll('[data-num]')) {
          const k=a.dataset.num;
          a.classList.toggle('fo-checked',done.has(k));
          const name=book.label(n,k)+' · '+ch.exercises.get(k).title+(done.has(k)?' · Completed':'');
          a.setAttribute('aria-label',name);
          a.title=name;
        }
      }
      refresh();
      rail.querySelector('select').addEventListener('change',e=>{
        focused=e.target.value==='lesson';
        links=focused?fromLesson:order;
        rail.querySelector('.fo-groups').innerHTML=buttons();
        el.querySelector('.fo-pager').outerHTML=pager();
        el.querySelector('.fo-review').href=here(activeLesson);
        el.querySelector('.fo-mode a:first-child').href=here(activeLesson);
        el.querySelector('.fo-mode a:last-child').href=here(id);
        try { history.replaceState(null,'',here(id)); } catch { /* file viewer */ }
        remember('last',{n,id,focused});
        StudyProgress.visit(key(n,id),{focused});
        refresh();
        $('#announcement').textContent=links.length+' exercises in this set.';
      });
      mark.addEventListener('click',()=>{
        // Another tab may have imported more completed exercises since this opened.
        done=completion(n);
        if(mark.getAttribute('aria-pressed')==='true') done.delete(id);
        else done.add(id);
        remember('completed-'+n,[...done]);
        StudyProgress.record(key(n,id),done.has(id)?'completed':'reopened',key(n,activeLesson));
        refresh();
        $('#announcement').textContent=$('.fo-done').textContent;
      });
      reveal.addEventListener('click',()=>{
        const opening=result.hidden;
        result.hidden=!opening;
        reveal.setAttribute('aria-expanded',opening);
        reveal.innerHTML=(opening?'Hide solution':'Show answer and explanation')+icon('chevron');
        if (!opening) {
          if(restoreFigure)closeFigure();
          result.replaceChildren();
          $('#announcement').textContent='Answer and explanation hidden.';
          return;
        }
        // Keep all solution text, including the manual reference, out of the DOM before this click.
        const manual=id[0]==='p' && b.manual[id.slice(1)];
        result.innerHTML=`<div class="fo-answer">
            <h2>Answer</h2>${block(ex.answer)}
          </div>
          <h2>How to solve it</h2>
          <ol class="fo-steps">${ex.steps.map(step=>'<li>'+block(step)+'</li>').join('')}</ol>
          ${manual?`<p class="fo-note">Also worked in the Student Solutions Manual · PDF p. ${manual}</p>`:''}`;
        setModels(result);
        fitEquations(result);
        StudyProgress.record(key(n,id),'reviewed',key(n,activeLesson));
        StudyProgress.selfCheck(result,key(n,id),key(n,activeLesson));
        if(result.offsetHeight>innerHeight*.8) {
          result.insertAdjacentHTML('beforeend',`<button type="button" class="fo-collapse">Hide solution ${icon('chevron')}</button>`);
          result.querySelector('.fo-collapse').addEventListener('click',()=>{
            reveal.click();
            reveal.focus();
          });
        }
        $('#announcement').textContent='Answer and explanation shown below.';
        if (result.getBoundingClientRect().top>innerHeight-215) reveal.scrollIntoView({block:'start'});
      });
    }
    fitEquations(el);
    if(studying) sectionNavigation();
    function lessonBody() {
      const refs = n===1 ? `<p class="fo-note">Reference · BIPM <a href="https://www.bipm.org/en/measurement-units/si-base-units">SI base units</a> and <a href="https://www.bipm.org/en/measurement-units/si-prefixes">prefixes</a></p>` : '';
      const lines=ch.lessons.get(topic);
      const headings=lines.filter(s=>s.startsWith('## ')).map(s=>s.slice(3));
      const jump=(k)=>here(id)+(focused?'&amp;':'?')+'at='+k;
      const practice=k=>url(n,k)+'?set=lesson';
      function entry(t) {
        const completed=done.has(t);
        const text=book.label(n,t)+' · '+ch.exercises.get(t).title+(completed?' · Completed':'');
        return `<a href="${practice(t)}" class="${completed?'fo-checked':''}" title="${esc(text)}" aria-label="${esc(text)}">${t.slice(1)}</a>`;
      }
      const parts=Object.keys(kinds).map(k=>{
        const set=fromLesson.filter(t=>t[0]===k);
        if(!set.length)return '';
        return `<div class="fo-practice-group"><h3>${kinds[k]}</h3>
          <div>${set.map(entry).join('')}</div></div>`;
      }).join('');
      const next=fromLesson.find(t=>!done.has(t));
      const quick=next ? `<a class="fo-next-practice" href="${practice(next)}">${fromLesson.some(k=>done.has(k))?'Continue with':'Start with'} ${esc(book.label(n,next))} ${icon('arrow')}</a>` :
        `<span class="fo-progress-count">All exercises in this lesson complete</span>`;
      return `<div class="fo-jumps">
          <details class="fo-outline">
            <summary>In this lesson ${icon('chevron')}</summary>
            <ol>${headings.map((s,i)=>`<li><a href="${jump(i+1)}" data-at="${i+1}">${esc(s)}</a></li>`).join('')}</ol>
          </details>
          <a href="${jump('practice')}" data-at="practice">Practice (${fromLesson.length}) ${icon('arrow')}</a>
        </div>
        ${canReturn ? `<a href="${here(review)}" class="fo-return">Return to ${esc(book.label(n,review))} ${icon('arrow')}</a>` : ''}
        <div class="fo-prose">${lines.map(block).join('')}</div>
        ${refs}
        <section class="fo-practice">
          <h2>Practice this lesson</h2>
          <div class="fo-done">${progress(fromLesson)}</div>
          ${quick}
          ${parts}
        </section>`;
    }
    function sectionNavigation() {
      const list=el.querySelector('.fo-outline');
      const practice=el.querySelector('.fo-practice h2');
      // A named section or diagram survives changes in screen and font size.
      const stops=new Map();
      let section=0;
      for(const node of el.querySelectorAll('.fo-prose h2, .fo-prose [data-model]')){
        stops.set(node.dataset.model||String(++section),node);
      }
      stops.set('practice',practice);
      let previous='',lastY=scrollY;
      function note(at){
        if(previous===at)return;
        previous=at;
        remember('last',{n,id,focused,at});
        StudyProgress.visit(key(n,id),{focused,section:at});
      }
      trackSection=()=>{
        if(!list.isConnected || restoreFigure || scrollY===lastY)return;
        lastY=scrollY;
        let at='';
        if(lastY>0)for(const [name,node] of stops){
          if(node.getBoundingClientRect().top>Math.min(120,innerHeight*.2))break;
          at=name;
        }
        note(at);
      };
      function jump(at) {
        const node=stops.get(at);
        if(!node || !node.isConnected || !el.contains(node)) return;
        list.open=false;
        node.tabIndex=-1;
        node.focus({preventScroll:true});
        node.scrollIntoView({block:'start'});
        lastY=scrollY;
        note(at);
      }
      el.querySelector('.fo-jumps').addEventListener('click',e=>{
        const a=e.target.closest('a[data-at]');
        if(!a || e.button || e.metaKey || e.shiftKey || e.ctrlKey || e.altKey) return;
        e.preventDefault();
        // Avoid reloading live models when moving between sections of a lesson.
        try { history.replaceState(null,'',a.hash); } catch { /* file viewer */ }
        jump(a.dataset.at);
      });
      if(params.has('at')) {
        document.fonts.ready.then(()=>jump(params.get('at')));
      }
    }

    function problemBody() {
      return `<div class="fo-prompt">${ex.prompt.split(' // ').map(block).join('')}</div>
        <div class="fo-actions">
          <button class="fo-primary" id="fo-reveal" type="button" aria-expanded="false" aria-controls="fo-solution">Show answer and explanation ${icon('chevron')}</button>
          <button id="fo-mark" type="button"></button>
        </div>
        <section id="fo-solution" aria-label="Solution" hidden></section>
        ${topic ? `<a href="${here(activeLesson)}" class="fo-review">Review lesson ${n}.${topic} · ${esc(b.lessons[topic-1])} ${icon('arrow')}</a>` : ''}`;
    }
    function pager() {
      const i=links.indexOf(id);
      function side(dir) {
        const z=links[i+dir];
        const name=z && (studying?b.lessons[+z.slice(1)-1]:book.label(n,z));
        let href=z&&(studying?url(n,z):here(z));
        let title=name;
        if (!z && !studying && focused) {
          const nextTopic=topic+1;
          const next=dir===1 && b.lessons[nextTopic-1];
          title=next ? 'Lesson '+n+'.'+nextTopic+' · '+next : 'Lesson '+n+'.'+topic;
          href=next ? url(n,'l'+nextTopic) : here(activeLesson)+'&at=practice';
        } else if (!z) {
          const chapter = n+dir;
          const adjacent = catalog[chapter-1];
          title=adjacent ? 'Ch. '+chapter+' · '+adjacent.title : 'All chapters';
          href=adjacent ? url(chapter,studying ? 'l'+(dir===1?1:adjacent.lessons.length) : book.entries(chapter).at(dir===1?0:-1)) : home(n);
        }
        return `<a href="${href}"><small>${dir===1?'Next':'Previous'}</small>
          <span>${dir===-1?icon('arrow'):''}${esc(title)}${dir===1?icon('arrow'):''}</span>
        </a>`;
      }
      return `<div class="fo-pager">${side(-1)}
        ${!studying&&focused?`<small class="fo-position">Lesson ${n}.${topic} · ${i+1} of ${links.length}</small>`:''}
        ${side(1)}</div>`;
    }
  }
  // Move the live figure temporarily so playback, input and selection state
  // survive zooming. Never copy answer markup into a long-lived preview.
  let restoreFigure;
  function closeFigure() {
    const dialog=$('#fo-zoom');
    if(dialog.open)dialog.close();
    restoreFigure?.();
  }
  function enlarge(fig,opener) {
    if($('dialog[open]'))return;
    const dialog=$('#fo-zoom');
    const stage=dialog.querySelector('.fo-zoom-stage');
    const outline=dialog.querySelector('p');
    const minus=dialog.querySelector('[data-out]');
    const plus=dialog.querySelector('[data-in]');
    const amount=dialog.querySelector('output');
    const saved=document.createElement('div');
    saved.className='fo-model-slot';
    saved.style.height=fig.getBoundingClientRect().height+'px';
    fig.replaceWith(saved);
    stage.append(fig);
    const svg=fig.querySelector('svg');
    const view=document.createElement('div');
    view.className='fo-zoom-view';
    view.setAttribute('role','region');
    view.setAttribute('aria-label','Diagram. Use arrow keys to scroll.');
    svg.replaceWith(view);
    view.append(svg);
    let scale=1;
    function update() {
      minus.disabled=scale<=1;
      plus.disabled=scale>=4;
      amount.value=Math.round(scale*100)+'%';
      const crop=view.scrollWidth>view.clientWidth+1 || view.scrollHeight>view.clientHeight+1;
      outline.hidden=!crop;
      view.tabIndex=crop?0:-1;
    }
    function zoom(factor,center=true) {
      const x=view.scrollLeft+view.clientWidth/2;
      const y=view.scrollTop+view.clientHeight/2;
      const old=scale;
      scale=Math.max(1,Math.min(4,factor));
      svg.style.width=scale*100+'%';
      if(center) {
        view.scrollLeft=x*scale/old-view.clientWidth/2;
        view.scrollTop=y*scale/old-view.clientHeight/2;
      }
      update();
    }
    const buttons=new AbortController();
    const on=(target,name,fn)=>target.addEventListener(name,fn,{signal:buttons.signal});
    on(plus,'click',()=>zoom(scale+.25));
    on(minus,'click',()=>zoom(scale-.25));
    on(dialog.querySelector('[data-fit]'),'click',()=>zoom(1));
    on(window,'resize',update);
    restoreFigure=()=>{
      buttons.abort();
      svg.style.removeProperty('width');
      view.replaceWith(svg);
      saved.replaceWith(fig);
      restoreFigure=null;
      if(opener.isConnected)opener.focus({preventScroll:true});
    };
    on(dialog,'close',()=>{if(!dialog.open)restoreFigure?.();});
    dialog.showModal();
    dialog.scrollTop=0;
    // A phone starts close to the diagram's natural 500-unit width.
    zoom(Math.ceil(4*500/view.clientWidth)/4,false);
  }
  function setModels(el,n=0) {
    for (const fig of el.querySelectorAll('.fo-model')) {
      PhysicsModels.render(fig);
      const item=n && PhysicsGallery.get(n,fig.dataset.model);
      let bar;
      if(item){
        bar=document.createElement('div');
        bar.className='fo-g-heading';
        const title=document.createElement('strong');
        title.textContent=item.title;
        const pin=bookmarkButton(item);
        pin.className='fo-g-pin';
        pin.replaceChildren();
        pin.setAttribute('aria-pressed',saved.has(item.key));
        bar.append(title,pin);
        fig.prepend(bar);
        fig.setAttribute('aria-label',item.title);
      }
      const svg=fig.querySelector('svg');
      if(!svg)continue;
      const button=document.createElement('button');
      button.type='button';
      button.className='fo-expand';
      button.setAttribute('aria-haspopup','dialog');
      button.setAttribute('aria-label','Enlarge diagram');
      button.textContent='Enlarge';
      button.addEventListener('click',()=>enlarge(fig,button));
      if(bar)bar.append(button);
      else fig.prepend(button);
      if(!svg.querySelector('[data-element],[data-protons]')){
        svg.classList.add('fo-zoomable');
        svg.addEventListener('click',()=>enlarge(fig,button));
      }
    }
  }

  function fitTable(view) {
    const keys=view.previousElementSibling;
    const [left,right]=keys.querySelectorAll('button');
    const extent=view.scrollWidth-view.clientWidth;
    keys.hidden=extent<=1;
    if(keys.hidden)view.removeAttribute('tabindex');
    else view.tabIndex=0;
    const first=view.querySelector('th');
    view.classList.toggle('fo-freeze',!keys.hidden && first.offsetWidth<=.36*view.clientWidth);
    function update(){
      left.disabled=view.scrollLeft<=1;
      right.disabled=view.scrollLeft>=view.scrollWidth-view.clientWidth-1;
    }
    function move(dir){
      // Leave some overlap and allow for a pinned row heading.
      const pinned=view.classList.contains('fo-freeze')?first.offsetWidth:0;
      view.scrollLeft+=dir*.85*(view.clientWidth-pinned);
      update();
    }
    left.onclick=()=>move(-1);
    right.onclick=()=>move(1);
    view.onscroll=update;
    update();
  }
  function fitEquations(scope) {
    for(const table of scope.querySelectorAll('.fo-table'))fitTable(table);
    for(const node of scope.querySelectorAll('p .fo-quantity')) {
      node.style.removeProperty('font-size');
      const limit=node.clientWidth;
      if (limit && node.scrollWidth>limit+1) {
        const px=parseFloat(getComputedStyle(node).fontSize);
        node.style.fontSize=Math.max(13,px*(limit-4)/node.scrollWidth)+'px';
      }
      if(node.scrollWidth>node.clientWidth+2)node.tabIndex=0;
      else node.removeAttribute('tabindex');
    }
    for(const node of scope.querySelectorAll('.fo-math')) {
      node.style.removeProperty('font-size');
      const child=node.querySelector('.katex-display > .katex');
      if (child && node.clientWidth && child.scrollWidth>node.clientWidth) {
        const px=parseFloat(getComputedStyle(node).fontSize);
        node.style.fontSize=Math.max(13,px*(node.clientWidth-2)/child.scrollWidth)+'px';
      }
      node.tabIndex=node.scrollWidth>node.clientWidth+1?0:-1;
    }
  }
  window.addEventListener('resize',()=>fitEquations(document));
  document.fonts.addEventListener('loadingdone',()=>fitEquations(document));
  async function bookmarkTitles(keys) {
    const chapters=new Set();
    for (const name of keys) {
      if(items.get(name)?.exercise) chapters.add(+name.split('-')[1]);
    }
    await Promise.allSettled([...chapters].map(loadChapter));
  }
  return {init,navigate,quickLink,resultsUrl,bookmarkTitles,fitEquations};
})();
