/* global FeynmanCatalog, FeynmanCovers, FeynmanModels, katex, $, icon, items, studyStore, StudyProgress,
          bookmarkButton, updateButtons, openDialog, lessonSummary, lessonPreview, lessonMeta */
'use strict';

// Only this controller touches the shared hub. Chapter scripts are regular
// deferred scripts so a local checkout works over file: as well as HTTP.
window.Feynman = (() => {
  // If a script is unavailable, keep the hub's original Caltech links usable.
  if (typeof FeynmanCatalog === 'undefined' || typeof FeynmanCovers === 'undefined' ||
      typeof FeynmanModels === 'undefined') return;
  const volumes = [
    {
      title: 'Mechanics, radiation and heat',
      intro: 'From the motion of atoms to the light from distant stars.',
      ranges: [[1, 'Atoms, measurement and chance'], [7, 'Motion, forces and energy'],
        [15, 'Relativity and rotation'], [21, 'Oscillations and linear systems'],
        [26, 'Light, radiation and vision'], [37, 'Quantum behavior and heat'],
        [47, 'Waves and symmetry']]
    },
    {
      title: 'Electromagnetism and matter',
      intro: 'Follow electric and magnetic fields through circuits, crystals and fluids.',
      ranges: [[1, 'Fields and vector calculus'], [4, 'Electrostatics and dielectrics'],
        [13, 'Magnetism and induction'], [18, 'Maxwell’s equations and waves'],
        [25, 'Relativity, fields and charges'], [30, 'The structure of matter'],
        [38, 'Elasticity, fluids and geometry']]
    },
    {
      title: 'Quantum mechanics',
      intro: 'Use amplitudes to explain interference, spin and the structure of matter.',
      ranges: [[1, 'Quantum rules and spin'], [7, 'Time evolution and two-state systems'],
        [13, 'Electrons in matter'], [16, 'Wavefunctions, symmetry and atoms']]
    }
  ];
  const base = 'https://www.feynmanlectures.caltech.edu/';
  const roman = v => 'I'.repeat(v);
  const pad = n => String(n).padStart(2, '0');
  const unaccent = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const normalize = s => unaccent(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const html = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const plain = s => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  let root, revision = 0;
  const loadCache = new Map();
  const requests = new Map();
  const chapters = Object.entries(FeynmanCatalog).map(([key, entry]) => {
    const [vol, num] = key.split('-').map(Number);
    const count = entry.mcq + entry.frq + Number(!!entry.bonus);
    const url = `#feynman/${vol}/${num}`;
    const topics = entry.lessons.filter(([id]) => /^\d+$/.test(id));
    return { ...entry, key, vol, num, count, topics, url, ref: `${base}${roman(vol)}_${pad(num)}.html` };
  });
  volumes.forEach((v, i) => {
    v.list = chapters.filter(c => c.vol === i + 1);
    v.problems = v.list.reduce((n, c) => n + c.count, 0);
  });
  const matchChapter = (v, n) => chapters.find(c => c.vol === +v && c.num === +n);
  const forChapter = c => `Volume ${roman(c.vol)} · Chapter ${c.num}`;
  const makeURL = (c, slug) => c.url + (slug === 'start' ? '' : '/lesson/' + slug);
  const questionURL = (c, id) => c.url + '/practice/' + id;
  const chapterId = c => 'fl-' + c.key;
  const keyOf = (c, slug) => chapterId(c) + (slug === 'start' ? '' : '-' + slug);
  const problemCount = chapters.reduce((n, c) => n + c.count, 0);
  const sectionCount = chapters.reduce((n, c) => n + c.topics.length, 0);
  const numbers = n => n.toLocaleString('en-US');

  const read = (name, fallback) => studyStore.read('feynman:' + name, fallback);
  const write = (name, value) => studyStore.write('feynman:' + name, value === '' ? null : value);
  const done = c => new Set(read('read-' + c.key, []));
  const attempted = c => new Set(read('attempted-' + c.key, []));
  function remember(c, path, label) {
    write('recent', { key: c.key, path, label });
    write('position-' + c.key, { path, label });
  }
  function lastLink(volume) {
    const last = read('recent');
    const c = chapters.find(ch => ch.key === last?.key);
    if (!c || (volume && c.vol !== volume) || !last.path?.startsWith(c.url)) return '';
    return `<a href="${html(last.path)}" class="fl-resume">
      <span>Continue studying</span><strong>${html(c.title)}${last.label ? ' · ' + html(last.label) : ''}</strong>${icon('arrow')}</a>`;
  }

  // Bundles have no page side effects. The route generation guards rapid back/
  // forward navigation, and answer files are requested only from a reveal button.
  function add(key, kind, payload) {
    loadCache.set(key + ':' + kind, payload);
  }
  function load(c, kind) {
    const id = c.key + ':' + kind;
    if (loadCache.has(id)) return Promise.resolve(loadCache.get(id));
    if (requests.has(id)) return requests.get(id);
    const result = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = `feynman/courses/${c.key}-${kind}.js`;
      function finish() {
        script.remove();
        requests.delete(id);
        if (loadCache.has(id)) resolve(loadCache.get(id));
        else reject(new Error('Unable to open ' + c.key + ' ' + kind));
      }
      script.onload = script.onerror = finish;
      document.head.append(script);
    });
    requests.set(id, result);
    return result;
  }

  function register(key, title, group, url, keywords, bankQuestion = false) {
    const item = { key, title, group, url, keywords, bankQuestion, theme: 'feynman', external: false };
    // Match both “Schrödinger” and “Schrodinger” in the shared finder.
    const text = [title, group, keywords].join(' ');
    const plainText = unaccent(text);
    if (plainText !== text) item.keywords += ' ' + plainText;
    items.set(key, item);
    return item;
  }
  function questionItem(c, id) {
    const label = id === 'Extension' ? 'Extension' : id.replace('-', ' ');
    return register(keyOf(c, id), c.title + ' · ' + label, forChapter(c), questionURL(c, id), '', true);
  }
  function validQuestion(key, id) {
    if (!Object.hasOwn(FeynmanCatalog, key) || typeof id !== 'string') return false;
    const chapter = FeynmanCatalog[key];
    if (id === 'Extension') return !!chapter.bonus;
    const m = /^(MCQ|FRQ)-(\d{2})$/.exec(id);
    return !!m && +m[2] >= 1 && +m[2] <= chapter[m[1].toLowerCase()];
  }
  // A question may arrive in a backup before its chapter has ever opened.
  function questionBookmark(key) {
    const m = typeof key === 'string' && /^fl-([123]-\d{2})-(.+)$/.exec(key);
    if (m && validQuestion(m[1], m[2])) return questionItem(chapters.find(c => c.key === m[1]), m[2]);
  }
  function init() {
    root = $('#feynman');
    volumes.forEach((v, index) => {
      const n = index + 1;
      register('volume-' + n, `Volume ${roman(n)} · ${v.title}`, 'The Feynman Lectures on Physics', '#feynman/' + n, v.intro);
    });
    for (const c of chapters) {
      const group = 'Feynman · ' + forChapter(c);
      register(chapterId(c), c.title, group, c.url, c.topics.map(t => t[1]).join(' '));
      for (const [id, title] of c.lessons) {
        const ref = /^\d+$/.test(id) ? c.num + '.' + id : '';
        register(keyOf(c, id), title, `${group} · ${c.title}`, makeURL(c, id), ref);
      }
    }
    setupDiagram();
  }
  function bookmarks() {
    for (const slot of root.querySelectorAll('[data-fl-save]')) {
      const item = items.get(slot.dataset.flSave);
      if (item) slot.replaceWith(bookmarkButton(item));
    }
    updateButtons();
  }
  const saveSlot = key => `<span data-fl-save="${key}"></span>`;
  const back = (url, name) => `<a class="back" href="${url}">${icon('arrow')}${html(name)}</a>`;
  const external = (url, title) => `<a class="fl-external resource" href="${url}" target="_blank" rel="noopener noreferrer">${title} ${icon('external')}</a>`;
  function directory() {
    root.innerHTML = `${back('#home', 'Home')}
      <div class="fl-intro">
        <h1>The Feynman Lectures <em>on Physics</em></h1>
        <p class="lead">Study ${sectionCount} sections across three volumes, then test your understanding with ${numbers(problemCount)} practice problems.</p>
      </div>
      ${lastLink()}
      <div class="fl-volumes">${volumes.map((vol, index) => {
        const v = index + 1;
        return `<article class="fl-volume fl-v${v}">
          <a href="#feynman/${v}">
            ${FeynmanCovers(v)}
            <div class="fl-vol-body">
              <span class="fl-kicker">Volume ${roman(v)}</span>
              <h2>${vol.title}</h2><p>${vol.intro}</p>
              <span class="fl-vol-count">${vol.list.length} chapters · ${numbers(vol.problems)} problems ${icon('arrow')}</span>
            </div>
          </a>
          ${saveSlot('volume-' + v)}
        </article>`;
      }).join('')}</div>
      <div class="fl-attribution"><p>Independent study guide to the lectures by Richard P. Feynman, Robert B. Leighton and Matthew Sands.</p>${external(base, 'Original lectures at Caltech')}</div>`;
    bookmarks();
  }

  function volume(v) {
    const vol = volumes[v - 1];
    root.innerHTML = `${back('#feynman', 'All volumes')}
      <div class="fl-volume-header">
        <div><div class="fl-kicker">Volume ${roman(v)} · ${vol.list.length} chapters</div>
        <h1>${vol.title}</h1></div>
        ${external(base + roman(v) + '_toc.html', 'Caltech contents')}
      </div>
      ${lastLink(v)}
      <label class="fl-filter">${icon('search')}<input type="search" placeholder="Find a chapter or topic in this volume" aria-label="Find a chapter or topic" autocomplete="off"></label>
      <div class="fl-directory"></div>`;
    const query = root.querySelector('.fl-filter input');
    const list = root.querySelector('.fl-directory');
    function refresh() {
      const terms = normalize(query.value).split(' ').filter(Boolean);
      function matches(s) {
        const full = normalize(s);
        return terms.every(t => full.includes(t));
      }
      list.innerHTML = vol.ranges.map(([start, name], i) => {
        const end = vol.ranges[i + 1]?.[0] || Infinity;
        const rows = vol.list.filter(c => c.num >= start && c.num < end).map(c => {
          const mainMatch = matches(`${pad(c.num)} Chapter ${c.num} ${name} ${c.title}`);
          const hits = mainMatch ? [] : c.topics.filter(([id, title]) => matches(`${c.num} ${id} ${c.title} ${title}`));
          if (!mainMatch && !hits.length) return '';
          const progress = done(c).size;
          return `<div class="fl-index-row">
            <a href="${c.url}" class="fl-index-chapter">
              <span class="fl-index-number">${pad(c.num)}</span>
              <div><strong>${html(c.title)}</strong>
                <span>${progress ? progress + ' of ' + c.topics.length + ' sections read' : c.topics.length + ' sections'}</span></div>
            </a>
            <a href="${c.url}/practice" class="fl-count">${c.count} problems ${icon('arrow')}</a>
            ${saveSlot(chapterId(c))}
            ${hits.length ? `<div class="fl-hits">${hits.map(([id, title]) =>
              `<a href="${makeURL(c, id)}">${c.num}.${id} · ${html(title)}${lessonPreview(keyOf(c, id))}</a>`).join('')}</div>` : ''}
          </div>`;
        }).join('');
        if (!rows) return '';
        return `<section class="fl-range"><h2>${name}</h2><div>${rows}</div></section>`;
      }).join('') || '<p class="fl-no-match" role="status">No matching chapters. Try a different topic or chapter number.</p>';
      bookmarks();
    }
    query.addEventListener('input', refresh);
    refresh();
  }

  function header(c, practice, slug) {
    const position = read('lesson-' + c.key, 'start');
    const last = c.lessons.find(([id]) => id === position);
    const inProgress = read('question-' + c.key, 'MCQ-01');
    const lessonLink = makeURL(c, last ? last[0] : 'start');
    return `<div class="fl-crumbs">
        ${back('#feynman/' + c.vol, 'Volume ' + roman(c.vol))}
        <span aria-hidden="true">/</span>
        <label class="fl-jump">Chapter ${pad(c.num)} ${icon('chevron')}
          <select aria-label="Change chapter">${volumes[c.vol - 1].list.map(ch =>
            `<option value="${ch.url}" ${ch === c ? 'selected' : ''}>${ch.num} · ${html(ch.title)}</option>`).join('')}</select>
        </label>
      </div>
      <div class="fl-heading"><h1>${html(c.title)}</h1>${saveSlot(chapterId(c))}</div>
      <div class="fl-tabs">
        <a href="${lessonLink}" ${practice ? '' : 'aria-current="page"'}>Lessons</a>
        <a href="${questionURL(c, inProgress)}" ${practice ? 'aria-current="page"' : ''}>Practice <span>${c.count}</span></a>
        ${external(c.ref + (/^\d+$/.test(slug) ? '#Ch' + c.num + '-S' + slug : ''), 'Read at Caltech')}
      </div>
      <div class="fl-stage" aria-busy="true">
        <p class="fl-wait" role="status"${practice ? '' : ' data-lesson'}>Opening ${practice ? 'practice' : 'lesson'}…</p>
      </div>`;
  }
  function entryList(c) {
    return [['start', 'Start here'], ...c.lessons];
  }
  function topicSelector(c, id) {
    const entries = entryList(c);
    const complete = done(c);
    const label = slug => /^\d+$/.test(slug) ? c.num + '.' + slug : '';
    return `<aside class="fl-toc" aria-label="Chapter contents">
      <div class="fl-toc-top"><h2>In this chapter</h2><span>${complete.size} / ${c.topics.length} read</span></div>
      <div class="fl-meter"><i style="width:${100 * complete.size / c.topics.length}%"></i></div>
      <div class="fl-topic-links">${entries.map(([slug, title]) =>
        `<a href="${makeURL(c, slug)}" ${slug === id ? 'aria-current="step"' : ''} class="${label(slug) ? 'fl-numbered' : 'fl-extra'}">
           ${label(slug) ? `<span>${label(slug)}</span>` : ''}
           <div>${html(title)}${lessonPreview(keyOf(c, slug))}</div>
           ${complete.has(slug) ? '<span class="fl-done" aria-label="Read">✓</span>' : ''}</a>`).join('')}</div>
      <label class="fl-mobile-topic">Section
        <select aria-label="Choose a lesson">${entries.map(([slug, title]) =>
          `<option value="${makeURL(c, slug)}" ${slug === id ? 'selected' : ''}>${label(slug)} ${html(title)}${complete.has(slug) ? ' ✓' : ''}${lessonSummary(keyOf(c, slug), ' · ')}</option>`).join('')}</select>
      </label>
      <a class="fl-toc-practice" href="${c.url}/practice">Practice this chapter ${icon('arrow')}</a>
    </aside>`;
  }

  // Let long calculations wrap at a new equation or step. Leave grouped
  // TeX, array alignment and inline math alone. Never split a power of ten
  // from the factor it multiplies in scientific notation.
  function wrapMath(source) {
    let depth = 0, seenRelation = false;
    // Keep a qualifier next to its formula on wide pages. Allow words
    // in longer qualifications to move to the next line independently.
    source = source.replace(/\\quad\s*\\text\{([^{}]{12,})\}/g, (_, words) =>
      '\\allowbreak\\quad\\text{' + words.replace(/ (?=\S)/g, ' }\\allowbreak\\text{') + '}');
    return source.replace(/\\[{}]|[{}]|\\times(?=\s*10\^)|,(?=\s*\\(?:q?quad\b| ))|=|\\approx(?![a-zA-Z])/g, (token, at) => {
      if (token === '{') depth++;
      if (token === '}') depth--;
      if (depth || /[{}]/.test(token) || source[at - 1] === '&') return token;
      if (token === '\\times') return '\\times\\nobreak ';
      if (token === ',') {
        seenRelation = false;
        return ',\\allowbreak ';
      }
      if (seenRelation) return '\\allowbreak ' + token + '\\nobreak ';
      seenRelation = true;
      return token;
    });
  }
  function typeset(scope) {
    for (const node of scope.querySelectorAll('.fl-display, .fl-inline')) {
      if (node.firstElementChild) continue;
      const displayMode = node.classList.contains('fl-display');
      const source = displayMode ? wrapMath(node.textContent) : node.textContent;
      katex.render(source, node, { displayMode, throwOnError: true, trust: false, strict: 'ignore' });
    }
  }
  function disclosure(label, render, className = '') {
    const holder = document.createElement('div');
    holder.className = 'fl-reveal ' + className;
    const id = 'fl-panel-' + (++disclosure.serial);
    holder.innerHTML = `<button class="fl-toggle" aria-expanded="false" aria-controls="${id}" type="button">${label} ${icon('chevron')}</button>
      <div class="fl-panel" id="${id}" hidden></div>`;
    const button = holder.firstElementChild;
    const panel = holder.lastElementChild;
    const original = button.innerHTML;
    button.addEventListener('click', async () => {
      if (!panel.hidden) {
        panel.hidden = true;
        panel.replaceChildren();
        button.setAttribute('aria-expanded', 'false');
        button.innerHTML = original;
        holder.oncollapse?.();
        return;
      }
      button.disabled = true;
      button.textContent = 'Opening…';
      try {
        await render(panel);
        if (!holder.isConnected) return;
        typeset(panel);
        panel.hidden = false;
        button.setAttribute('aria-expanded', 'true');
        button.innerHTML = original.replace('Show', 'Hide');
        holder.onexpand?.();
        if (button.getBoundingClientRect().bottom > window.innerHeight - 130)
          button.scrollIntoView({ block: 'start' });
      } catch (err) {
        console.error(err);
        panel.replaceChildren();
        button.textContent = 'Couldn’t open this answer. Try again';
      } finally { button.disabled = false; }
    });
    return holder;
  }
  disclosure.serial = 0;

  function articleBlocks(article, groups) {
    let ex = 0;
    for (const g of groups) {
      const part = document.createElement('section');
      part.className = 'fl-unit fl-' + (g.kind || 'text') + (g.major ? ' fl-major' : '');
      let title = g.heading || '';
      if (g.kind === 'example') {
        const found = title.match(/^(?:Worked |Sample )?Example\s*(\d+[a-z]?)?\s*[:.·–—-]*\s*(.*)$/i);
        ex++;
        if (found?.[2]) {
          part.innerHTML = `<div class="fl-kicker">Worked example ${found[1] || ex}</div>`;
          title = found[2];
        }
      }
      if (title) part.insertAdjacentHTML('beforeend', `<h3>${html(title)}</h3>`);
      part.insertAdjacentHTML('beforeend', g.body);
      if (g.answer) part.append(disclosure('Show answer and explanation', panel => { panel.innerHTML = g.answer; }));
      article.append(part);
    }
  }

  function wireToc(c, slug) {
    const toc = root.querySelector('.fl-toc');
    toc.querySelector('select').onchange = e => { location.hash = e.target.value; };
    const active = toc.querySelector('[aria-current]');
    if (active) {
      const box = toc.querySelector('.fl-topic-links');
      box.scrollTop = active.offsetTop - box.offsetTop - box.offsetHeight / 3;
    }
  }
  function lecture(c, slug, doc, stage) {
    const sections = entryList(c);
    const index = sections.findIndex(([id]) => id === slug);
    const prev = sections[index - 1], next = sections[index + 1];
    const ref = /^\d+$/.test(slug) ? c.num + '.' + slug : '';
    const heading = slug === 'start' ? 'Chapter introduction' : (ref ? 'Section ' + ref : 'Study guide');
    stage.innerHTML = `${topicSelector(c, slug)}
      <article class="fl-reader" data-lesson aria-labelledby="fl-lesson-title">
        <div class="fl-topline">
          <div class="fl-kicker">${heading}</div>
          ${slug !== 'start' ? saveSlot(keyOf(c, slug)) : ''}
        </div>
        <h2 id="fl-lesson-title">${html(doc.title)}</h2>
        ${lessonMeta(keyOf(c, slug))}
        <div class="fl-prose"></div>
        ${ref ? '<div class="lesson-progress"><button type="button" class="fl-mark"></button><a href="#progress">View progress ' + icon('arrow') + '</a></div>' : ''}
        <div class="fl-pager">
          ${prev ? `<a class="fl-prev" href="${makeURL(c, prev[0])}">${icon('arrow')}<span>Previous<strong>${html(prev[1])}</strong></span></a>` : ''}
          <a class="fl-next" href="${next ? makeURL(c, next[0]) : c.url + '/practice'}">
            <span>${next ? 'Next lesson' : 'Try it yourself'}<strong>${next ? html(next[1]) : 'Practice this chapter'}</strong></span>${icon('arrow')}</a>
        </div>
      </article>`;
    const article = stage.querySelector('.fl-prose');
    articleBlocks(article, doc.groups);
    if (doc.model) FeynmanModels.mount(article, c.key);
    typeset(article);
    wireToc(c, slug);
    const mark = stage.querySelector('.fl-mark');
    function update() {
      const read = done(c).has(slug);
      mark.setAttribute('aria-pressed', read);
      mark.textContent = read ? '✓ Section read' : 'Mark section as read';
    }
    if (mark) {
      update();
      mark.onclick = () => {
        const set = done(c);
        if (mark.getAttribute('aria-pressed') === 'true') set.delete(slug);
        else set.add(slug);
        write('read-' + c.key, [...set]);
        StudyProgress.record(keyOf(c, slug), set.has(slug) ? 'completed' : 'reopened');
        update();
        stage.querySelector('.fl-toc').outerHTML = topicSelector(c, slug);
        wireToc(c, slug);
      };
    }
    remember(c, makeURL(c, slug), ref ? 'Section ' + ref : slug === 'start' ? '' : doc.title);
    write('lesson-' + c.key, slug);
    StudyProgress.lesson(keyOf(c, slug));
  }

  function bank(c, packet, requested, stage) {
    const qs = packet.questions;
    const q = qs.find(x => x.id === requested) || qs[0];
    const idx = qs.indexOf(q), letter = 'ABCD', multiple = !!q.choices;
    const title = multiple ? 'Multiple choice' : 'Free response';
    const reference = (multiple ? packet.mcqReference : packet.frqReference) || packet.reference;
    const position = `${idx + 1} of ${qs.length}`;
    const item = questionItem(c, q.id);
    const choiceKey = 'work-' + c.key + '-' + q.id;
    let answerSet = attempted(c);
    const preferred = read(choiceKey, '');
    const sub = c.topics.find(([id]) => id === q.section);
    const previous = qs[idx - 1], next = qs[idx + 1];
    const related = sub ? `<a href="${makeURL(c, sub[0])}">Review ` + c.num + '.' + sub[0] + ' · ' + html(sub[1]) + '</a>' : '';
    function grid(questions) {
      return questions.map(row => {
        const name = row.id === 'Extension' ? 'Extra' : row.id.slice(-2);
        const tried = answerSet.has(row.id);
        return `<a href="${questionURL(c, row.id)}" data-num="${row.id}" aria-label="${row.id}${tried ? ', reviewed' : ''}"
          ${row === q ? 'aria-current="step"' : ''} class="${tried ? 'fl-attempt' : ''}">${name}</a>`;
      }).join('');
    }
    stage.innerHTML = `<aside class="fl-toc fl-bank" aria-label="Practice questions">
        <div class="fl-toc-top"><h2>Questions</h2><span class="fl-attempt-count"></span></div>
        <div class="fl-meter"><i></i></div>
        <div class="fl-bank-list">
          <h3>Multiple choice</h3>
          <div class="fl-numbers">${grid(qs.slice(0, c.mcq))}</div>
          <h3>Free response</h3>
          <div class="fl-numbers">${grid(qs.slice(c.mcq))}</div>
        </div>
        <label class="fl-mobile-topic">Question
          <select aria-label="Choose a question">${qs.map(row => `<option value="${questionURL(c, row.id)}" ${row === q ? 'selected' : ''}>${row.id} · ${html(row.title || plain(row.prompt).slice(0, 68))}</option>`).join('')}</select>
        </label>
      </aside>
      <article class="fl-reader fl-question" aria-labelledby="fl-question-id">
        <div class="fl-topline">
          <h2 class="fl-kicker" id="fl-question-id">${q.id} <span>·</span> ${title}</h2>${saveSlot(item.key)}
        </div>
        <div class="fl-browse">
          <a href="${questionURL(c, qs[0].id)}" ${multiple ? 'aria-current="true"' : ''}>Multiple choice</a>
          <a href="${questionURL(c, qs[c.mcq].id)}" ${!multiple ? 'aria-current="true"' : ''}>Free response</a>
        </div>
        ${q.title ? `<h3 class="fl-problem-name">${html(q.title)}</h3>` : ''}
        <div class="fl-prose fl-prompt" id="fl-stem">${q.prompt}</div>
        ${reference ? `<details class="fl-givens"><summary>Data and conventions ${icon('chevron')}</summary><div class="fl-prose">${reference}</div></details>` : ''}
        ${multiple ? `<fieldset class="fl-choices" aria-describedby="fl-stem">
          <legend class="sr-only">Choose one answer</legend>
          ${q.choices.map((option, i) => `<label>
            <input type="radio" name="fl-choice" value="${letter[i]}" ${preferred === letter[i] ? 'checked' : ''}>
            <span class="fl-letter">${letter[i]}</span><span>${option}</span>
          </label>`).join('')}
        </fieldset>` : `<label class="fl-work">Your working <span>Optional</span>
            <textarea rows="5" placeholder="Write your reasoning or check your work on paper." maxlength="24000"></textarea>
          </label>`}
        <div class="fl-work-row"><span class="fl-draft-note" role="status"></span>
          <button class="fl-clear" type="button" hidden>${multiple ? 'Clear choice' : 'Clear working'}</button>
        </div>
        <div class="fl-solution"></div>
        <div class="fl-question-nav">
          ${previous ? `<a href="${questionURL(c, previous.id)}">${icon('arrow')} Previous</a>` : '<span></span>'}
          <span>${position}</span>
          ${next ? `<a href="${questionURL(c, next.id)}">Next ${icon('arrow')}</a>` : `<a href="${c.url}">Lessons ${icon('arrow')}</a>`}
        </div>
        <div class="fl-source"><span>Workbook · p. ${q.page}</span></div>
      </article>`;
    const pane = stage.querySelector('.fl-question');
    const clear = pane.querySelector('.fl-clear');
    const note = pane.querySelector('.fl-draft-note');
    const textarea = pane.querySelector('textarea');
    const picker = stage.querySelector('select');
    const nlist = stage.querySelector('.fl-bank-list');

    function progress() {
      stage.querySelector('.fl-attempt-count').textContent = `${answerSet.size} / ${qs.length} reviewed`;
      stage.querySelector('.fl-meter i').style.width = 100 * answerSet.size / qs.length + '%';
    }
    progress();
    picker.onchange = () => { location.hash = picker.value; };
    const active = nlist.querySelector('[aria-current]');
    nlist.scrollTop = active.offsetTop - nlist.offsetTop - nlist.offsetHeight / 2;
    typeset(pane);
    const choices = pane.querySelector('.fl-choices');
    const controls = () => [...pane.querySelectorAll('.fl-choices input')];
    const selected = () => controls().find(input => input.checked)?.value || '';
    let checked = '';
    const toggle = disclosure('Show answer and explanation', async panel => {
      const answers = await load(c, 'answers');
      if (!toggle.isConnected) return;
      const solution = answers[q.id];
      const choice = selected();
      const others = Object.entries(solution.other || {});
      panel.innerHTML = `<div class="fl-topline"><h3>${multiple ? 'Answer ' + solution.answer : 'Worked solution'}</h3>
        ${multiple && choice ? `<span class="fl-feedback">${choice === solution.answer ? 'You chose correctly' : 'You chose ' + choice}</span>` : ''}</div>
        ${multiple ? `<p class="fl-key">${q.choices[letter.indexOf(solution.answer)]}</p>` : ''}
        <div class="fl-prose">
          ${solution.guide || ''}${solution.why}
          ${others.length ? `<details class="fl-more" ${choice && choice !== solution.answer ? 'open' : ''}>
            <summary>Why the other choices fall short ${icon('chevron')}</summary>
            ${others.map(([key, body]) => `<div class="fl-reason"><span class="fl-letter">${key}</span><div>${body}</div></div>`).join('')}
          </details>` : ''}
          ${solution.review ? `<details class="fl-more"><summary>Scoring and common mistakes ${icon('chevron')}</summary>${solution.review}</details>` : ''}
          ${related ? '<div class="fl-related">' + related + '</div>' : ''}
        </div>`;
      const topic = keyOf(c, q.section);
      if (!multiple) StudyProgress.selfCheck(panel, item.key, topic);
      toggle.onexpand = () => {
        // Retain reviews imported from another tab while this question was open.
        answerSet = attempted(c);
        answerSet.add(q.id);
        write('attempted-' + c.key, [...answerSet]);
        if (multiple && choice) {
          if (choice !== checked) StudyProgress.record(item.key, choice === solution.answer ? 'correct' : 'incorrect', topic);
          checked = choice;
        } else StudyProgress.record(item.key, 'reviewed', topic);
        active.classList.add('fl-attempt');
        active.setAttribute('aria-label', q.id + ', reviewed');
        progress();
        if (choices) {
          choices.disabled = true;
          clear.hidden = true;
          note.textContent = 'Hide the answer to try again.';
        }
      };
    }, 'fl-full');
    pane.querySelector('.fl-solution').append(toggle);
    let savedLocally = !studyStore.isTemporary('feynman:' + choiceKey);
    function status(value) {
      clear.hidden = !value;
      note.textContent = value ? (savedLocally ? 'Saved in this browser' : 'Saved for this tab') :
        (multiple ? 'Choose an option before checking, or reveal the solution.' : 'Your working stays in this browser.');
    }
    function record(value) {
      savedLocally = write(choiceKey, value);
      status(value);
    }
    if (multiple) {
      controls().forEach(input => input.onchange = () => record(input.value));
      toggle.oncollapse = () => {
        choices.disabled = false;
        status(selected());
      };
    } else {
      textarea.value = preferred;
      textarea.oninput = () => record(textarea.value);
    }
    status(preferred);
    clear.onclick = () => {
      if (textarea) {
        textarea.focus();
        textarea.select();
        textarea.setRangeText('');
      } else {
        controls().forEach(input => { input.checked = false; });
        controls()[0].focus();
      }
      record('');
    };
    write('question-' + c.key, q.id);
    remember(c, questionURL(c, q.id), q.id);
    StudyProgress.visit(item.key);
  }

  function setupDiagram() {
    const viewer = $('#fl-image');
    const img = viewer.querySelector('img');
    const pan = viewer.querySelector('.fl-pan');
    const caption = viewer.querySelector('p');
    viewer.addEventListener('close', () => {
      if (viewer.open) return;
      img.removeAttribute('src');
      img.alt = '';
      caption.replaceChildren();
    });
    let scale = 1;
    function zoom(level) {
      const cx = (pan.scrollLeft + pan.clientWidth / 2) / scale;
      const cy = (pan.scrollTop + pan.clientHeight / 2) / scale;
      scale = Math.min(4, Math.max(1, level));
      img.style.width = 100 * scale + '%';
      pan.scrollLeft = cx * scale - pan.clientWidth / 2;
      pan.scrollTop = cy * scale - pan.clientHeight / 2;
      viewer.querySelector('[data-scale="-1"]').disabled = scale === 1;
      viewer.querySelector('[data-scale="1"]').disabled = scale === 4;
    }
    viewer.querySelectorAll('[data-scale]').forEach(button => {
      button.onclick = () => zoom(scale + Number(button.dataset.scale) * .5);
    });
    root.addEventListener('click', e => {
      const button = e.target.closest('.fl-enlarge');
      if (!button) return;
      const thumbnail = button.querySelector('img');
      img.src = thumbnail.src;
      img.alt = thumbnail.alt;
      // A rendered formula contains both MathML and visual spans. Keep them
      // together so the viewer presents the same single formula as the lesson.
      const source = button.closest('figure').querySelector('figcaption');
      caption.replaceChildren(...Array.from(source?.childNodes || [], node => node.cloneNode(true)));
      openDialog(viewer);
      zoom(1);
    });
  }
  function leave() {
    revision++;
    if ($('#fl-image').open) $('#fl-image').close();
    root.replaceChildren();
  }
  async function render(v, n, mode, part) {
    leave();
    const session = revision;
    const vol = /^[123]$/.test(v) ? +v : 0;
    const c = matchChapter(vol, n);
    root.className = 'page inner feynman' + (c ? ' fl-study' : vol ? ' fl-contents' : ' fl-home');
    if (!vol) return directory();
    if (!c) return volume(vol);
    const practice = mode === 'practice';
    const desired = mode === 'lesson' ? part : mode;
    const slug = c.lessons.some(([s]) => s === desired) ? desired : 'start';
    root.innerHTML = header(c, practice, slug);
    root.querySelector('.fl-jump select').onchange = e => { location.hash = e.target.value; };
    const stage = root.querySelector('.fl-stage');
    bookmarks();
    try {
      const [data] = await Promise.all([
        load(c, practice ? 'practice' : slug === 'start' ? 'intro' : 'lessons'),
        !practice && slug === 'start' && FeynmanModels.ready(c.vol)
      ]);
      if (session !== revision) return;
      if (practice) bank(c, data, part || read('question-' + c.key), stage);
      else lecture(c, slug, slug === 'start' ? data : data.find(s => s.id === slug), stage);
      bookmarks();
      stage.setAttribute('aria-busy', 'false');
      document.title = (practice ? stage.querySelector('h2.fl-kicker').textContent : stage.querySelector('#fl-lesson-title').textContent) +
        ' · ' + c.title + ' · Physics Hub';
    } catch (err) {
      if (session !== revision) return;
      console.error(err);
      stage.setAttribute('aria-busy', 'false');
      stage.innerHTML = `<div class="fl-wait" role="alert"><p>This chapter could not load. Check that all site files are available.</p>
        <a class="cta" href="${html(location.hash)}">Try again ${icon('arrow')}</a></div>`;
    }
  }

  return { init, render, add, leave, validQuestion, questionBookmark };
})();
