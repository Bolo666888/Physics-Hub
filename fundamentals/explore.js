'use strict';

// The catalog contains only adjustable lesson figures. No solution or exercise
// text, chapter download or pre-rendered screenshot is needed to browse it.
const PhysicsGallery = (() => {
  const fold=s=>s.normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'')
    .replace(/['’]/g,'').replace(/[^\p{N}\p{L}]+/gu,' ').trim();
  const key=(n,id)=>'fo-model-'+n+'-'+id;
  const catalog=physicsGallery.map(([n,t,id,title])=>{
    const b=physicsVolumes[n-1],lesson=b.lessons[t-1];
    return {n,t,id,title,lesson,key:key(n,id),get animated(){return !!PhysicsModels.motion[id];},
      group:`Interactive · Lesson ${n}.${t}`,keywords:lesson,theme:'fundamentals',external:false,
      url:`#fundamentals/${n}/l${t}?at=${id}`,text:fold(title+' '+lesson+' '+b.title)};
  });
  const index=new Map(catalog.map(item=>[item.key,item]));
  const highlights=['loopLimit','equalareas','lightdrop','hOrbital','waveadd','relGrid',
    'atTable','rollrace','indrotate','soCell','dfDouble','coFiras'];
  let observer;
  function register(items) {
    items.set('fo-gallery',{key:'fo-gallery',title:'Interactive examples',url:'#fundamentals/lab',
      group:'Fundamentals · Lesson gallery',theme:'fundamentals',keywords:'simulations diagrams animations'});
    for(const item of catalog)items.set(item.key,item);
  }
  function preview(target) {
    if(target.shadowRoot || !target.isConnected)return;
    const el=document.createElement('figure');
    el.dataset.model=target.dataset.preview;
    PhysicsModels.render(el);
    const root=target.attachShadow({mode:'open'});
    const svg=el.querySelector('svg');
    // The particle reaction checker uses a form and a table instead of SVG.
    if(!svg){
      const table=el.querySelector('table').cloneNode(true);
      // This thumbnail sits on the same dark field as the other previews.
      table.querySelectorAll('[style]').forEach(cell=>cell.style.removeProperty('color'));
      table.style.cssText='width:78%;font:500 12px/1.22 Inter,sans-serif;text-align:center;color:#d7ddef;';
      root.append(table);
      return;
    }
    // Keep the initial drawing alone, isolated from the live lesson controls.
    const copy=svg.cloneNode(true);
    copy.style.cssText='width:100%;height:100%;display:block;font:500 16px Inter,sans-serif;';
    root.append(copy);
  }
  function clear() {
    observer?.disconnect();
    observer=null;
    $('#fo-gallery').replaceChildren();
  }
  function show(quick,params) {
    const el=$('#fo-gallery'),basic=$('#experiments');
    el.hidden=quick;
    basic.hidden=!quick;
    $('#fo-lab-intro').textContent=quick ? 'Pick a question, make a prediction, then move the slider to test it.' :
      'Open a diagram in its lesson, adjust the controls and compare your prediction with the result.';
    [...document.querySelectorAll('.fo-lab-views a')].forEach((a,i)=>{
      if(i===Number(quick))a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    if(quick)return;
    el.innerHTML=`<div class="fo-g-filters">
      <label class="fo-g-input">${icon('search')}<input type="search" autocomplete="off"
        aria-label="Search interactive examples" maxlength="100" placeholder="Search examples"></label>
      <select aria-label="Filter by chapter"><option value="">All chapters</option></select>
      <label class="fo-g-toggle"><input type="checkbox">With playback</label>
    </div>
    <div class="fo-g-summary">
      <p role="status"></p><button class="fo-g-clear" type="button" hidden>Clear filters</button>
    </div>
    <div class="fo-g-list"></div>
    <button type="button" class="fo-g-more" hidden></button>`;
    const input=el.querySelector('input'),ch=el.querySelector('select'),play=el.querySelector('[type=checkbox]');
    const grid=el.querySelector('.fo-g-list'),desc=el.querySelector('[role=status]');
    const reset=el.querySelector('.fo-g-clear'),more=el.querySelector('.fo-g-more');
    physicsVolumes.forEach((b,i)=>ch.add(new Option((i+1)+'. '+b.title,i+1)));
    if(params.get('ch')&&[...ch.options].some(o=>o.value===params.get('ch')))ch.value=params.get('ch');
    input.value=(params.get('q')||'').slice(0,100);
    play.checked=params.get('play')==='1';
    const old=history.state?.foGallery;
    let results=[],limit=old?.limit||12;
    if('IntersectionObserver' in window){
      observer=new IntersectionObserver(changes=>{
        for(const {target,isIntersecting} of changes)if(isIntersecting){
          observer?.unobserve(target);
          preview(target);
        }
      },{rootMargin:'420px'});
    }
    function add(item) {
      const card=document.createElement('article');
      card.className='fo-g-card';
      card.innerHTML=`<a href="${item.url}">
        <span class="fo-g-thumb" data-preview="${item.id}" aria-hidden="true" inert></span>
        <span class="fo-g-info"><small>Lesson ${item.n}.${item.t}${item.animated?'<em>Playback</em>':''}</small>
          <strong></strong></span></a>`;
      card.querySelector('strong').textContent=item.title;
      card.append(bookmarkButton(item));
      grid.append(card);
      const target=card.querySelector('[data-preview]');
      if(observer)observer.observe(target);else preview(target);
    }
    function draw(from=0) {
      if(!from){observer?.disconnect();grid.replaceChildren();}
      results.slice(from,limit).forEach(add);
      updateButtons();
      more.hidden=results.length<=limit;
      more.textContent='Show '+Math.min(12,Math.max(0,results.length-limit))+' more';
    }
    function filter(change=true) {
      const q=input.value.trim(),scope=ch.value,animated=play.checked;
      const ref=q.match(/^(?:(?:chapter|ch|lesson)\.?\s*)?(\d+)(?:\.(\d+))?$/i);
      const words=fold(q).split(' ').filter(Boolean);
      results=catalog.filter(r=>(!scope||+scope===r.n)&&(!animated||r.animated)&&
        (ref?r.n===+ref[1]&&(!ref[2]||r.t===+ref[2]):words.every(s=>r.text.includes(s))));
      const filtered=!!(q||scope||animated);
      if(!filtered){
        const first=highlights.map(id=>catalog.find(item=>item.id===id)).filter(Boolean);
        results=[...first,...results.filter(item=>!first.includes(item))];
      }else if(words.length && !ref){
        const direct=r=>words.every(s=>fold(r.title).includes(s));
        results.sort((a,b)=>Number(direct(b))-Number(direct(a)));
      }
      const chapters=new Set(results.map(r=>r.n)).size;
      desc.textContent=results.length ? results.length+' example'+(results.length===1?'':'s')+
        (!scope?' across '+chapters+' chapter'+(chapters===1?'':'s'):' in Chapter '+scope)
        :'No examples match these filters.';
      reset.hidden=!filtered;
      if(change){
        limit=12;
        const s=new URLSearchParams();
        if(q)s.set('q',q);
        if(scope)s.set('ch',scope);
        if(animated)s.set('play','1');
        try{history.replaceState(null,'','#fundamentals/lab'+(s.size?'?'+s:''));}catch{/* file viewer */}
      }
      draw();
    }
    input.addEventListener('input',()=>filter());
    input.addEventListener('keydown',event=>{
      if(event.key==='Enter'&&!event.isComposing)grid.querySelector('a')?.click();
    });
    ch.addEventListener('change',()=>filter());
    play.addEventListener('change',()=>filter());
    more.addEventListener('click',()=>{
      const from=limit;limit+=12;draw(from);
      grid.children[from]?.querySelector('a')?.focus();
    });
    reset.addEventListener('click',()=>{
      input.value='';ch.value='';play.checked=false;
      filter();input.focus();
    });
    grid.addEventListener('click',event=>{
      if(!event.target.closest('a'))return;
      try{history.replaceState({foGallery:{limit,y:scrollY}},'');}catch{/* file viewer */}
    });
    filter(false);
    if(old?.y)window.scrollTo(0,old.y);
  }
  return {register,show,clear,get:(n,id)=>index.get(key(n,id))};
})();
