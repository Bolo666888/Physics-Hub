'use strict';

const APStudy = (() => {
  const courses = Object.values(AP_COURSES);
  const root = () => $('#ap-study');
  const wide = matchMedia('(min-width: 901px)');
  const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  const count = n => n.toLocaleString('en-US');
  const saveSlot = key => `<span class="save-slot" data-for="${esc(key)}"></span>`;
  const itemKey = url => url.slice('#ap-physics/'.length);
  const back = (url, label) => `<a href="${url}" class="back">${icon('arrow')}${esc(label)}</a>`;
  const definitions = {
    b: 'Question bank', f: 'Question bank', c: 'Progress check',
    r: 'Progress check', e: 'Practice exam', w: 'Practice exam'
  };

  function typeset(text, displayMode = false) {
    // These subscripts are labels. KaTeX adds an extra function-application
    // operator to the MathML when it interprets them as functions.
    text = text.replace(/_\{\\(min|max)\}/g, '_{\\text{$1}}');
    return katex.renderToString(text, {displayMode, throwOnError: false, strict: 'ignore', trust: false});
  }

  // Common units written in the prose, outside of the typeset equations.
  const unitName = /(?:[kcmnμµM]?(?:m|s|g|V|A|J|C|N|W|T|K|Ω|F|H|Pa|Hz|eV)|rad|°C)(?:·m)?(?:\/[msC])?[²³]?(?=$|[\s.,?!:)])/u.source;
  const afterNumber = new RegExp('([0-9]) (?=' + unitName + ')', 'gu');
  const afterMath = new RegExp('^ ' + unitName, 'u');

  function prose(text) {
    const parts = text.split('$');
    return parts.map((part, i) => {
      if (i % 2 === 0) return esc(part).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(afterNumber, '$1&nbsp;');
      // Keep units and punctuation with their formula on narrow screens.
      const next = parts[i+1] || '';
      const unit = next.match(afterMath)?.[0] || '';
      const mark = next.slice(unit.length).match(/^[.,?!:)”]+/)?.[0] || '';
      const math = typeset(part);
      if (!unit && !mark) return math;
      parts[i+1] = next.slice(unit.length + mark.length);
      const suffix = esc(unit + mark).replace(/^ /,'&nbsp;');
      return '<span class="math-phrase">' + math + '<span>' + suffix + '</span></span>';
    }).join('');
  }

  function tabTitle(...parts) {
    document.title = [...parts.filter(Boolean), 'Physics Hub'].join(' · ');
  }

  function equation(text) {
    // Wrap between companion equations before breaking an individual calculation.
    const pieces = text.split(/\\q?quad(?![a-zA-Z]|\s*\\mathrm)\s*/);
    return '<div class="math-line">' + pieces.map(piece => typeset(piece, true)).join('') + '</div>';
  }

  function question(id) {
    const [group, n] = id.split('-');
    const source = definitions[id[0]];
    const set = group.includes('.') ? 'Set ' + group.slice(1) : '';
    const part = group.endsWith('a') ? 'Part 1' : group.endsWith('b') ? 'Part 2' : '';
    const frq = 'frw'.includes(id[0]) || AP_BANK_FRQ.has(id);
    const kind = frq ? 'FRQ' : 'MCQ';
    const label = [source, set || part, kind + ' ' + n].filter(Boolean).join(' · ');
    return {id, n, source, set, part, topics: AP_TOPICS[id], kind, label};
  }

  // Filter by the original source before merging repeated placements. A student
  // following a particular worksheet should still see that sheet's numbering.
  function skipRepeats(questions, topic) {
    const seen = new Set();
    const ordered = topic ? [...questions].sort((a, b) =>
      Number(b.set === 'Set ' + topic) - Number(a.set === 'Set ' + topic)) : questions;
    return ordered.filter(({id}) => {
      const key = AP_REPEATS[id] || id;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  // One entry per distinct problem lets different tabs save independently.
  // Keep only the result. Returning to a problem never gives away an answer.
  const progressPrefix = 'physics-hub:practice:';
  const progress = new Map();

  function progressOf(id) {
    if (!progress.has(id)) {
      const value = studyStore.read('practice:' + id);
      progress.set(id, value === 'complete' || value === 'retry' ? value : '');
    }
    return progress.get(id);
  }

  function updateMarks() {
    root().querySelector('.number-grid')?.dispatchEvent(new Event('progresschange'));
  }

  function saveProgress(id, state) {
    if (state === progressOf(id)) return;
    progress.set(id, state);
    studyStore.write('practice:' + id, state || null);
    updateMarks();
  }

  window.addEventListener('storage', event => {
    if (event.key === null) progress.clear();
    else if (event.key.startsWith(progressPrefix)) progress.delete(event.key.slice(progressPrefix.length));
    else return;
    updateMarks();
  });

  function fillBookmarks(scope) {
    for (const slot of scope.querySelectorAll('.save-slot')) {
      const item = items.get(slot.dataset.for);
      if (item) slot.replaceWith(bookmarkButton(item));
    }
    updateButtons();
  }

  // Small course diagrams share a coordinate grid with the interactive figures.
  function sketch(slug) {
    const drawings = {
      'physics-1': `<path d="M13 80H159M21 88V10" opacity=".35"/>
        <path d="M21 80Q82 -39 143 80" stroke-dasharray="4 4"/>
        <path d="M51 36l23-23m-10 1 10-1-1 10" stroke-width="2"/>
        <g fill="currentColor" stroke="none"><circle cx="21" cy="80" r="3"/><circle cx="51" cy="36" r="6"/><circle cx="82" cy="20.5" r="3"/><circle cx="113" cy="36" r="3"/><circle cx="143" cy="80" r="3"/></g>`,
      'physics-2': `<path d="M85 10V90M11 50H159" opacity=".35" stroke-dasharray="3 4"/>
        <path d="M85 7Q54 50 85 93Q116 50 85 7Z" fill="currentColor" fill-opacity=".1"/>
        <path d="M10 23H84L154 60M10 77H84L154 40M10 50H154"/>
        <path d="M36 18l7 5-7 5M36 72l7 5-7 5"/><circle cx="135" cy="50" r="4" fill="currentColor"/>`,
      mechanics: `<ellipse cx="85" cy="50" rx="72" ry="33" transform="rotate(-19 85 50)" stroke-dasharray="4 4"/>
        <circle cx="46" cy="64" r="11" fill="currentColor" fill-opacity=".14"/><circle cx="46" cy="64" r="4" fill="currentColor"/>
        <path d="M46 64L93 13L132 18Z" fill="currentColor" fill-opacity=".1"/>
        <path d="M46 64L140 47" opacity=".45"/><circle cx="132" cy="18" r="5" fill="currentColor"/>
        <path d="M132 18l22 10-8-10m8 10-12 1" stroke-width="2"/>`,
      electricity: `<g stroke-width="1.4"><path d="M45 49C3 -2 138 -2 123 49M45 50C30 12 121 12 123 50M45 50C30 88 121 88 123 50M45 51C3 102 138 102 123 51M45 50H123"/>
        <path d="M70 5Q22 -4 14 43Q10 82 48 92M115 5Q151 5 152 45Q157 82 122 95" opacity=".55"/>
        <path d="M81 45l7 5-7 5M79 17l6 4-6 4M79 75l6 4-6 4"/>
        <g fill="var(--panel)"><circle cx="45" cy="50" r="12"/><circle cx="123" cy="50" r="12"/></g>
        <path d="M39 50H51M45 44V56M117 50H129" stroke-width="2"/></g>`
    };
    return `<svg class="sketch" viewBox="0 0 170 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${drawings[slug]}</svg>`;
  }

  function init() {
    const grid = $('#ap-courses');
    wide.addEventListener('change', () => {
      const menu = root().querySelector('.practice-menu');
      if (menu) menu.open = wide.matches;
    });
    for (const c of courses) {
      const total = c.units.reduce((sum, u) => sum + u.questions.length, 0);
      const lessons = c.units.reduce((sum, u) => sum + u.lessons.length, 0);
      const stats = `${c.units.length} units · ${lessons} lessons` + (total ? ` · ${count(total)} questions` : '');
      items.set(c.slug, {key: c.slug, theme: 'ap', title: c.title, group: 'AP Physics', url: c.url,
        keywords: [c.short, c.level, c.intro, c.keywords, ...c.units.map(u => u.title)].join(' ')});
      grid.insertAdjacentHTML('beforeend', `
        <article class="course-card" data-course="${c.slug}">
          <a href="${c.url}">
            <div class="course-top">${sketch(c.slug)}<span class="eyebrow">${c.level}-based</span></div>
            <h2>${esc(c.title)}</h2>
            <div class="course-stats">${stats}${icon('arrow')}</div>
          </a>${saveSlot(c.slug)}
        </article>`);
      for (const u of c.units) {
        function index(url, title, group, keywords, bankQuestion = false) {
          const key = itemKey(url);
          items.set(key, {key, title, url, group, keywords, bankQuestion, theme: 'ap'});
        }
        const group = c.title + ' · Unit ' + u.number;
        index(u.url, 'Unit ' + u.number + ' · ' + u.title, c.title, u.intro + ' ' + c.short);
        for (const l of u.lessons) {
          const words = [c.short, u.title, ...l.lines, l.mathHelp?.title, l.example?.title, l.example?.prompt];
          index(l.url, l.number + ' · ' + l.title, group, words.join(' '));
        }
        for (const id of u.questions) {
          const q = question(id);
          index(u.url + '/practice/' + id, q.label, group + ' · ' + u.title, '', true);
        }
      }
    }
    fillBookmarks(grid);
    $('#reader').addEventListener('close', () => {
      if (!$('#reader').open) {
        $('.reader-viewport').replaceChildren();
        $('.reader-viewport').classList.remove('drawing', 'interactive');
      }
    });
    for (const button of all('#reader [data-zoom]')) {
      button.addEventListener('click', () => {
        const image = $('#reader .model-stage svg') || $('#reader .reader-viewport > :first-child');
        const width = image.getBoundingClientRect().width;
        image.style.width = Math.min(3200, Math.max(280, width * 1.3 ** Number(button.dataset.zoom))) + 'px';
      });
    }
  }

  function coursePage(c) {
    tabTitle(c.title);
    function questionCount(u) {
      if (!u.questions.length) return '';
      const main = u.questions.length - u.reviews.size;
      return '<span>' + main + ' questions</span>' +
        (u.reviews.size ? '<span>+ ' + u.reviews.size + ' for review</span>' : '');
    }
    root().innerHTML = `
      ${back('#ap-physics', 'All courses')}
      <div class="title-row"><h1>${esc(c.title)}</h1>${saveSlot(c.slug)}</div>
      <p class="lead">${esc(c.intro)}</p>
      <div class="units">${c.units.map(u => `
        <article class="unit-link">
          <a href="${u.url}">
            <span class="eyebrow">Unit ${u.number}</span>
            <div><h2>${esc(u.title)}</h2><p>${esc(u.intro)}</p></div>
            <div class="unit-count"><span>${u.lessons.length} lessons</span>${questionCount(u)}</div>
            ${icon('arrow')}
          </a>
        </article>`).join('')}</div>`;
  }

  function unitHeader(c, u, practice) {
    return `
      <div class="crumbs"><a href="#ap-physics">AP Physics</a><span>/</span><a href="${c.url}">${esc(c.short)}</a><span>/</span>Unit ${u.number}</div>
      <div class="title-row"><h1>${esc(u.title)}</h1>${saveSlot(itemKey(u.url))}</div>
      ${u.questions.length ? `<div class="study-tabs">
        <a href="${u.url}" ${practice ? '' : 'aria-current="page"'}>Lessons <span>${u.lessons.length}</span></a>
        <a href="${u.url}/practice" ${practice ? 'aria-current="page"' : ''}>Practice <span>${u.questions.length}</span></a>
      </div>` : '<hr class="study-line">'}`;
  }

  function lessonBlock(line) {
    if (line.startsWith('## ')) return '<h3>' + prose(line.slice(3)) + '</h3>';
    if (line.startsWith('= ')) return equation(line.slice(2));
    if (line.startsWith('~ ')) return APFigures.figure(line.slice(2));
    if (line.startsWith('> ')) return '<p class="aside-note">' + prose(line.slice(2)) + '</p>';
    if (line.startsWith('? ')) {
      const [prompt, answer] = line.slice(2).split(' | ');
      return `<section class="self-check"><h3>Check your understanding</h3><p>${prose(prompt)}</p>
        <details><summary><span class="show-label">Show explanation</span><span class="hide-label">Hide explanation</span>${icon('chevron')}</summary>
        <p>${prose(answer)}</p></details></section>`;
    }
    return '<p>' + prose(line) + '</p>';
  }

  function workedExample(example) {
    if (!example) return '';
    return `<section class="example" aria-labelledby="example-title">
      <span class="eyebrow">Worked example</span>
      <h3 id="example-title">${esc(example.title)}</h3>
      <p>${prose(example.prompt)}</p>
      <div class="example-actions">
        <button type="button" aria-expanded="false" aria-controls="hint">Show hint</button>
        <button type="button" aria-expanded="false" aria-controls="derivation">Show derivation ${icon('chevron')}</button>
      </div>
      <p id="hint" hidden></p>
      <div id="derivation" hidden></div>
    </section>`;
  }

  function mathRefresher(help) {
    if (!help) return '';
    return `<details class="math-help">
      <summary><span>Math help</span> ${esc(help.title)} ${icon('chevron')}</summary>
      <div>${help.steps.map(lessonBlock).join('')}</div>
    </details>`;
  }

  function setupExample(example) {
    for (const trigger of all('.example-actions button')) {
      const id = trigger.getAttribute('aria-controls');
      const target = document.getElementById(id);
      trigger.onclick = () => {
        const open = target.hidden;
        trigger.setAttribute('aria-expanded', String(open));
        trigger.firstChild.textContent = (open ? 'Hide ' : 'Show ') + id;
        target.hidden = !open;
        if (!open) target.replaceChildren();
        else target.innerHTML = id === 'hint' ? prose(example.hint) : example.steps.map(lessonBlock).join('');
      };
    }
  }

  function lessonPage(c, u, section) {
    const lesson = u.lessons.find(l => String(l.index) === section) || u.lessons[0];
    tabTitle(lesson.number + ' ' + lesson.title, c.title);
    const following = c.units[u.number - c.first + 1];
    const next = u.lessons[lesson.index] || following;
    const prev = u.lessons[lesson.index - 2];
    const single = u.questions.some(id => AP_REPEATS[id]);
    let matching = u.questions.filter(id => AP_TOPICS[id].includes(lesson.number)).map(question);
    if (single) matching = skipRepeats(matching, lesson.number);
    const practiceLink = matching.length ? `<a class="practice-link" href="${u.url}/practice/${matching[0].id}?category=${lesson.number}${single ? '&amp;unique=1' : ''}">Practice ${lesson.number} · ${matching.length} ${matching.length === 1 ? 'question' : 'questions'}</a>` :
      u.questions.length ? `<a class="practice-link" href="${u.url}/practice">Practice unit ${u.number}</a>` : '';
    const links = u.lessons.map(l => `
      <a href="${l.url}" ${l === lesson ? 'aria-current="page"' : ''}>
        <span>${l.number}</span><div>${esc(l.title)}${lessonPreview(itemKey(l.url))}</div></a>`).join('');
    root().innerHTML = `${unitHeader(c, u, false)}
      <div class="ap-layout">
        <aside class="lesson-menu"><a class="rail-title" href="${c.url}">${icon('arrow')} All units</a>
          <div class="syllabus">${links}</div>
          <label class="mobile-jump">Lesson
            <select>${u.lessons.map(l => `<option value="${l.url}" ${l === lesson ? 'selected' : ''}>${l.number} · ${esc(l.title)}${lessonSummary(itemKey(l.url), ' · ')}</option>`).join('')}</select>
          </label>
        </aside>
        <article class="lesson" data-lesson>
          <div class="lesson-info"><span class="eyebrow">Lesson ${lesson.number}</span>${practiceLink}${saveSlot(itemKey(lesson.url))}</div>
          <h2>${esc(lesson.title)}</h2>
          ${lessonMeta(itemKey(lesson.url))}
          ${lessonBlock(lesson.lines[0])}
          ${mathRefresher(lesson.mathHelp)}
          ${lesson.lines.slice(1, -1).map(lessonBlock).join('')}
          ${workedExample(lesson.example)}
          ${lessonBlock(lesson.lines.at(-1))}
          <div class="lesson-end">
            ${prev ? back(prev.url, 'Previous') : back(c.url, 'Units')}
            ${practiceLink}
            ${next ? `<a class="cta" href="${next.url}">${next === following ? 'Next unit' : 'Next lesson'} ${icon('arrow')}</a>` : `<a class="cta" href="${c.url}">Course overview ${icon('arrow')}</a>`}
          </div>
        </article>
      </div>`;
    const tab = root().querySelector('.study-tabs a');
    if (tab) tab.href = lesson.url;
    $('.mobile-jump select').onchange = event => location.hash = event.target.value;
    setupExample(lesson.example);
    APFigures.mount(root(), enlargeModel);
    StudyProgress.lesson(itemKey(lesson.url), $('.lesson-end'));
  }

  // A classic script per unit works both on a static server and when index.html
  // is opened directly from a folder. Solution images are requested on reveal.
  const loading = new Map();
  function loadUnit({bank, number}) {
    if (window.apUnitData[bank]) return Promise.resolve(window.apUnitData[bank]);
    if (!loading.has(bank)) {
      loading.set(bank, new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = `ap/bank/${bank}/index.js`;
        script.onload = () => resolve(window.apUnitData[bank]);
        script.onerror = () => {
          loading.delete(bank);
          reject(new Error('Unable to load the questions in unit ' + number));
        };
        document.head.append(script);
      }));
    }
    return loading.get(bank);
  }

  function practiceSheet(u, id, size, solution = false) {
    const label = (solution ? 'Worked solution' : 'Original question') + ' · ' + question(id).label;
    const file = `ap/bank/${u.bank}/${id}-${solution ? 'a' : 'q'}.webp`;
    return `<button type="button" class="sheet" aria-label="Enlarge ${esc(label)}" title="Enlarge">
      <img src="${file}" width="${size[0]}" height="${size[1]}" alt="${esc(label)}"
        style="max-width:${Math.ceil(size[0]/1.62)}px">
      <span class="zoom-mark">${icon('zoom')}</span>
    </button>`;
  }

  // Figures reference the original pixels. Positioning the sheet within a
  // clipped frame keeps fine graph ticks and labels sharp at every zoom.
  function figureCrop(view, index, interactive) {
    const [unit, id, w, h] = view.sheet;
    const [x, y, right, bottom, alt] = view.art[index];
    const width = right - x, height = bottom - y;
    const file = `ap/bank/${unit}/${id}-q.webp`;
    const frame = `<span class="crop" style="aspect-ratio:${width}/${height}">
      <img src="${file}" width="${w}" height="${h}" alt="${esc(alt)}"
        style="width:${100*w/width}%;left:${-100*x/width}%;top:${-100*y/height}%">
    </span>`;
    const max = Math.min(700, Math.max(Math.min(126, width), Math.ceil(width / 1.67))) + 36;
    return interactive ? `<button class="artwork" type="button" title="Enlarge diagram" style="max-width:${max}px">
      ${frame}<span class="sr-only">Enlarge diagram</span><span class="zoom-mark">${icon('zoom')}</span></button>`
      : `<span class="artwork" style="max-width:${max}px">${frame}</span>`;
  }

  function readingPart(view, i) {
    return view.parts[i].split(/§(\d+)§/).map((s, n) => n % 2 ? figureCrop(view, Number(s), !i) :
      s.split('¶').filter(p => p.trim()).map(p => '<span class="reading-line">' + prose(p.trim()) + '</span>').join('')).join('');
  }

  function enlarge(image) {
    const dialog = $('#reader');
    const viewport = $('.reader-viewport');
    viewport.classList.remove('drawing');
    const crop = image.closest('.crop');
    const copy = (crop || image).cloneNode(true);
    const width = crop ? Math.min(crop.clientWidth * 1.6, 920) : Math.min(image.width * 1.6, 1050);
    copy.style.width = '';
    copy.style.maxWidth = 'none';
    viewport.replaceChildren(copy);
    $('#reader h2').textContent = crop ? 'Question diagram' : image.alt;
    openDialog(dialog);
    const fit = viewport.clientWidth - 32;
    const heightFit = crop ? Math.max(85, (innerHeight - 135) * crop.clientWidth / crop.clientHeight) : fit;
    copy.style.width = (crop ? Math.min(fit, heightFit, Math.max(480, width)) : Math.max(fit, width)) + 'px';
    viewport.scrollTo(0, 0);
  }

  function enlargeDrawing(figure) {
    const viewport = $('.reader-viewport');
    const svg = figure.querySelector('svg');
    const copy = svg.cloneNode(true);
    if (!figure.querySelector('.slope[open]')) copy.querySelector('.slope-triangle')?.remove();
    copy.dataset.course = root().dataset.course;
    viewport.classList.add('drawing');
    viewport.replaceChildren(copy);
    $('#reader h2').textContent = 'Worked diagram';
    openDialog($('#reader'));
    const box = svg.viewBox.baseVal;
    const heightFit = (innerHeight - 140) * box.width / box.height;
    copy.style.width = Math.max(280,Math.min(viewport.clientWidth-32,heightFit,980)) + 'px';
    viewport.scrollTo(0, 0);
  }

  function enlargeModel(figure) {
    const viewport = $('.reader-viewport');
    const copy = figure.cloneNode(true);
    const input = figure.querySelector('input');
    const control = copy.querySelector('input');
    const stage = document.createElement('div');
    stage.className = 'model-stage';
    stage.tabIndex = 0;
    const svg = copy.querySelector('svg');
    stage.append(svg);
    copy.querySelector('.model-view').replaceWith(stage);
    copy.dataset.course = root().dataset.course;
    control.value = input.value;
    viewport.classList.add('interactive');
    viewport.replaceChildren(copy);
    APFigures.mount(viewport);
    control.addEventListener('input', () => {
      input.value = control.value;
      input.dispatchEvent(new Event('input'));
    });
    $('#reader h2').textContent = 'Interactive diagram';
    openDialog($('#reader'));
    const fitHeight = Math.max(330, (innerHeight - 300) * 620 / 324);
    svg.style.width = Math.min(stage.clientWidth, fitHeight, 1050) + 'px';
    viewport.scrollTo(0, 0);
  }

  let originalView = false;

  function answerOption(view, i, letter, multiple) {
    const content = view ? readingPart(view, i + 1) : '';
    const zoom = content.includes('class="crop"') ?
      `<button type="button" class="zoom-choice" aria-label="Enlarge diagram for choice ${letter}" title="Enlarge diagram">${icon('zoom')}</button>` : '';
    return `<div class="choice"><label>
      <input type="${multiple ? 'checkbox' : 'radio'}" name="guess" value="${letter}">
      <span class="letter">${letter}</span>
      ${content ? `<span class="choice-copy">${content}</span>` : ''}
    </label>${zoom}</div>`;
  }

  function repair(id) {
    if (id === 'b15.8-10') return '<div class="given-data">The sheet calls 2.2 µs the half-life. This value is the mean lifetime of a muon at rest. The distinction does not affect the decay products.</div>';
    if (id === 'b14.7-6' || id === 'b15.1-6') return '<div class="given-data">For this comparison, interpret the question as asking which beam spreads out most. The explanation checks when distinct bright fringes can be seen.</div>';
    if (id === 'b9.1-23' || id === 'b9.4-41') return '<div class="given-data">The volume scale in the graph disagrees with the cylinder dimensions. You can use the labeled pressures and the direction of each path without using the volume scale.</div>';
    if (id === 'f13.1-1') return '<div class="given-data">Part (c)(i) shows a diagram without instructions on this sheet. The reading view restores the drawing task from the companion version.</div>';
    if (id === 'b13.3-18') return '<div class="given-data">The original table prints two conflicting descriptions of wavelength in A. The reading view uses “increases” for that cell.</div>';
    if (id === 'r11-1') return '<div class="given-data">In Figure 4 the lower-right resistor is labeled Z. It is the resistor B described in the new circuit. Both A and B are 6 Ω.</div>';
    if (['f10.3-21', 'f12.2-13', 'f12.3-8'].includes(id)) return '<div class="given-data">Use the positions shown in the figure. R is a distance d to the right of Q. The printed text incorrectly describes them as vertically aligned.</div>';
    if (['b10.4-19', 'b10.7-24', 'b12.2-36'].includes(id)) return '<div class="given-data">The original sheet uses mJ in the question and µJ in the options. Read all five options in mJ to match the given kinetic energies.</div>';
    if (id === 'b2b-59') return '<div class="given-data">Read the second column as vertical velocity in m/s. The printed header shows m.</div>';
    if (id === 'b7-29') return '<div class="given-data">For the intended choice, take 3.5 s as one full oscillation. The explanation also checks what the vertical position graph implies for a real swing.</div>';
    if (id === 'b7-45' || id === 'e-39') return '<div class="given-data">Choose the expression for the signed acceleration toward the wall, taking left as positive. The explanation distinguishes this from its magnitude.</div>';
    if (id === 'b6-26') return '<div class="given-data">' + prose(String.raw`The missing symbol in the text and choices is $\ell_0$, the half-length marked on the drawing. The rod has length $2\ell_0$.`) + '</div>';
    if (id === 'b5-118') return '<div class="given-data">The position columns refer to centimeter marks on the meterstick. Read their units as cm.</div>';
    if (id === 'c4-17' || id === 'c4-18') return '<div class="given-data">Use 0.14 J for the cart’s initial kinetic energy, as specified in the worked guide. The shared prompt prints 0.1 J. Treat the energy values as rounded to the nearest 0.01 J.</div>';
    if (id === 'c4-7') return '<div class="given-data">Use the shore as the reference frame for the indicated walking velocity and the raft velocity.</div>';
    if (id === 'b2b-133') return '<div class="given-data">Choose the two direct methods. The explanation also examines an indirect method under ideal conditions.</div>';
    if (id === 'b3-75' || id === 'b4-61') return '<div class="given-data">Use the three side lengths labeled in the drawing as the distances between the centers of each pair of bodies.</div>';
    if (id === 'b15.2-6') return '<div class="given-data">No option is exactly correct as printed. Choose the one closest to the physical principle, then check the correction in the explanation.</div>';
    if (id === 'b10.5-51') return '<div class="given-data">The printed decimal places are inconsistent. For this problem, read the five contours from top to bottom as 0.016, 0.012, 0.008, 0.004 and 0 V.</div>';
    if (!['b2a-126', 'b2b-52'].includes(id)) return '';
    return `<div class="given-data">${prose(String.raw`Block $M$ is on an incline of angle $\theta$ divided into two equal lengths. Section 1 has static friction coefficient $\mu_{s1}$. The kinetic coefficients are $\mu_k$ on section 1 and $2\mu_k$ on section 2.`)}</div>`;
  }

  function showQuestion(panel, u, q, record, i, matches, href, topic) {
    tabTitle(q.kind + ' ' + q.n, q.set || q.part, q.source, AP_COURSES[u.slug].short + ' Unit ' + u.number);
    const letters = 'ABCDE'.slice(0, record.options).split('');
    const multiple = record.key.length > 1;
    const url = u.url + '/practice/' + q.id;
    const numbers = new Set([...(q.topics.includes(topic) ? [topic] : []), ...q.topics, ...(record.topics || [])]);
    const [related, ...connections] = [...numbers].map(number => AP_COURSES[u.slug].units
      .find(unit => unit.number === parseInt(number, 10))?.lessons.find(l => l.number === number)).filter(Boolean);
    const review = u.reviews.has(q.id);
    const prev = matches[i - 1], next = matches[i + 1];
    const view = record.reading;
    const select = letters.length ? `
      <fieldset class="answers">
        <legend>${multiple ? 'Choose two answers' : 'Choose an answer'}</legend>
        ${letters.map((letter, i) => answerOption(view, i, letter, multiple)).join('')}
      </fieldset>` : '';
    panel.innerHTML = `
      <div class="question-head">
        <div class="question-title"><h2>${esc(q.label)}</h2><span class="question-mark"></span></div>
        ${saveSlot(itemKey(url))}
      </div>
      ${review ? `<p class="review-note">This question also appears in Unit ${parseInt(related.number,10)}. Its number here follows the original Unit ${u.number} file.</p>` : ''}
      ${related ? `<a href="${related.url}" class="related-lesson">Review ${related.number} · ${esc(related.title)}</a>` : ''}
      ${view ? `<div class="view-mode" role="group" aria-label="Question display">
        <button type="button" aria-pressed="true">Reading view</button>
        <button type="button" aria-pressed="false">Original sheet</button>
      </div>` : ''}
      ${record.note ? `<div class="given-data">${prose(record.note)}</div>` : repair(q.id)}
      ${view ? `<div class="question-text">${readingPart(view, 0)}</div>` : ''}
      ${practiceSheet(u, q.id, record.prompt)}
      <div class="attempt">
        ${select}
        <div class="answer-actions">
          ${select ? `<button type="button" class="action check-answer" disabled>Check answer</button>
            <span class="check-result" role="status" aria-atomic="true"></span>` : ''}
          <button type="button" class="action reveal" aria-expanded="false" aria-controls="explanation">Show explanation ${icon('chevron')}</button>
        </div>
        ${select ? '' : '<p class="self-grade-hint">Compare your work with the solution, then mark your progress below it.</p>'}
        <p class="progress-note" hidden>Progress is only available until you reload this tab.</p>
      </div>
      <div id="explanation" hidden></div>
      ${connections.length ? `<div class="more-lessons">Also covered in ${connections.map(l =>
        `<a href="${l.url}">${l.number} · ${esc(l.title)}</a>`).join('')}</div>` : ''}
      <div class="paging">
        ${prev ? back(href(prev.id), 'Previous') : '<span></span>'}
        <span>${i+1} of ${matches.length}</span>
        ${next ? `<a class="cta" href="${href(next.id)}">Next ${icon('arrow')}</a>` : `<a class="cta" href="${related.url}">Lesson ${related.number} ${icon('arrow')}</a>`}
      </div>`;
    const modes = [...panel.querySelectorAll('.view-mode button')];
    function setMode() {
      panel.classList.toggle('typeset', Boolean(view && !originalView));
      modes.forEach((btn, j) => btn.setAttribute('aria-pressed', String(Boolean(j) === originalView)));
    }
    modes.forEach((btn, j) => btn.onclick = () => {
      originalView = Boolean(j);
      setMode();
    });
    setMode();
    fillBookmarks(panel);
    StudyProgress.visit(q.progressId, {
      source: q.id !== q.progressId ? q.id : undefined,
      category: q.topics.includes(topic) ? topic : undefined
    });
    const reveal = panel.querySelector('.reveal');
    const explanation = panel.querySelector('#explanation');
    const attempt = panel.querySelector('.attempt');
    const check = panel.querySelector('.check-answer');
    const feedback = panel.querySelector('.check-result');
    const inputs = [...panel.querySelectorAll('.answers input')];
    const chosen = () => inputs.filter(input => input.checked).map(input => input.value).join('');
    const log = action => StudyProgress.record(q.progressId, action, itemKey(related.url), q.id);
    let checked = '';
    if (check) check.onclick = () => {
      const guess = chosen();
      if (guess.length !== record.key.length) return;
      const correct = guess === record.key;
      attempt.dataset.result = correct ? 'correct' : 'incorrect';
      feedback.innerHTML = correct ? icon('check') + 'Correct' : icon('cross') + 'Incorrect. Try again.';
      // A later practice attempt can be wrong without losing a previous success.
      if (correct || progressOf(q.progressId) !== 'complete') {
        saveProgress(q.progressId, correct ? 'complete' : 'retry');
      }
      if (checked !== guess) log(correct ? 'correct' : 'incorrect');
      checked = guess;
    };
    function toggle(open) {
      reveal.setAttribute('aria-expanded', String(open));
      reveal.innerHTML = (open ? 'Hide' : 'Show') + ' explanation ' + icon('chevron');
      explanation.hidden = !open;
      if (!open) {
        explanation.replaceChildren();
        return;
      }
      const guess = chosen();
      const result = !guess ? '' : guess === record.key ? 'Correct · ' : 'Your choice ' + guess.split('').join(' and ') + ' · ';
      const heading = ['b15.2-6','b14.7-6','b7-29','b7-45','e-39'].includes(record.ref || q.id) ? 'Intended answer ' + record.key + ' · Wording correction'
        : record.key ? result + 'Answer ' + record.key.split('').join(' and ') : 'Worked solution';
      let guide = '';
      if (record.guide) {
        const sheet = practiceSheet(u, q.id, record.guide, true);
        const note = record.guideNote ? `<div class="given-data">${prose(record.guideNote)}</div>` : '';
        guide = record.solution ? `<details class="source-guide"><summary>Original ${record.key ? 'answer explanation' : 'scoring guide'} ${icon('chevron')}</summary>${note}${sheet}</details>` : sheet;
      }
      explanation.innerHTML = `
        <h3>${heading}</h3>
        ${record.solution ? `<div class="reasoning">${record.solution.split(' | ').map((step, index) =>
          '<p>' + prose(step) + '</p>' + APSolutionFigures.render(record.ref || q.id, index)).join('')}</div>` : ''}
        ${guide}
        ${record.key ? '' : `<fieldset class="self-grade">
          <legend>How did your work compare with the solution?</legend>
          <button type="button" data-mark="complete">${icon('check')} Correct · Mark complete</button>
          <button type="button" data-mark="retry">${icon('cross')} Needs more work</button>
        </fieldset>`}`;
      log('reviewed');
      if (!record.key) {
        for (const button of explanation.querySelectorAll('.self-grade button')) {
          button.onclick = () => {
            const mark = button.dataset.mark;
            const clear = progressOf(q.progressId) === mark;
            saveProgress(q.progressId, clear ? '' : mark);
            log(clear ? 'cleared' : mark === 'complete' ? 'right' : 'wrong');
          };
        }
        updateMarks();
      }
      for (const drawing of explanation.querySelectorAll('.work-diagram')) {
        const canvas = drawing.querySelector('svg');
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'expand-drawing';
        button.title = 'Enlarge worked diagram';
        button.setAttribute('aria-label',button.title + '. ' + canvas.getAttribute('aria-label'));
        button.onclick = () => enlargeDrawing(drawing);
        canvas.before(button);
        button.append(canvas);
      }
      if (explanation.getBoundingClientRect().top > innerHeight - 150) {
        reveal.scrollIntoView({block: 'start'});
      }
    }
    for (const input of inputs) input.onchange = () => {
      if (!explanation.hidden) toggle(false);
      delete attempt.dataset.result;
      feedback.replaceChildren();
      check.disabled = chosen().length !== record.key.length;
      if (multiple) {
        for (const field of inputs) field.disabled = !check.disabled && !field.checked;
      }
    };
    reveal.onclick = () => toggle(explanation.hidden);
    panel.onclick = event => {
      const sheet = event.target.closest('.sheet,button.artwork') ||
        event.target.closest('.zoom-choice')?.closest('.choice').querySelector('.artwork');
      if (sheet) enlarge(sheet.querySelector('img'));
    };
  }

  // Results and links change on every keystroke. Coalesce rapid address-bar
  // updates so long searches stay within WebKit's history update limit.
  let pendingUrl, lastUrlChange = -Infinity;
  function rememberFilters(form, url) {
    clearTimeout(pendingUrl);
    const previous = location.hash;
    if (url === previous) return;
    const apply = () => {
      if (!form.isConnected || location.hash !== previous) return;
      history.replaceState(null, '', url);
      lastUrlChange = performance.now();
    };
    const remaining = 140 - (performance.now() - lastUrlChange);
    if (remaining > 0) pendingUrl = setTimeout(apply, remaining);
    else apply();
  }

  function practicePage(c, u, ref = '') {
    tabTitle('Practice', c.short + ' Unit ' + u.number);
    const [wanted, raw] = ref.split('?');
    const query = new URLSearchParams(raw);
    if (u.number === 2 && query.get('category')?.startsWith('Part ')) {
      query.set('part', query.get('category'));
      query.delete('category');
    }
    const list = u.questions.map(question);
    const base = u.url + '/practice/';
    const formats = {MCQ: 'Multiple choice (MCQ)', FRQ: 'Free response (FRQ)'};
    const markup = (key, label, values) => `<label>${label}
      <select name="${key}"><option value="">All ${label.toLowerCase()}s</option>
      ${[...new Set(values)].map(s => `<option value="${esc(s)}" ${query.get(key) === s ? 'selected' : ''}>${esc(formats[s] || s)}</option>`).join('')}</select></label>`;
    const hasRepeats = list.some(q => AP_REPEATS[q.id]);
    const parts = list.map(q => q.part).filter(Boolean);
    const sets = list.map(q => q.set).filter(Boolean);
    const topicOptions = u.lessons.map(l => [l.number, l.number + ' · ' + l.title]);
    if (u.reviews.size) {
      const reviewUnits = new Set([...u.reviews].map(id => parseInt(AP_TOPICS[id][0],10)));
      const label = reviewUnits.size === 1 ? 'Also in Unit ' + [...reviewUnits][0] : 'Other units';
      topicOptions.unshift(['local', 'Unit ' + u.number + ' only']);
      topicOptions.push(['review', label]);
    }
    const topics = topicOptions.map(([value, label]) =>
      `<option value="${value}" ${query.get('category') === value ? 'selected' : ''}>${esc(label)}</option>`).join('');
    root().innerHTML = `${unitHeader(c, u, true)}
      <div class="ap-layout practice">
        <details class="practice-menu" ${wide.matches ? 'open' : ''}>
          <summary>Find a question <span class="compact-progress"></span>${icon('chevron')}</summary>
          <form id="filters">
            ${markup('source', 'Source', [...list.map(q => q.source), ...sets])}
            ${markup('kind', 'Format', ['MCQ','FRQ'])}
            <label>Topic<select name="category"><option value="">All topics</option>${topics}</select></label>
            ${parts.length ? markup('part', 'Part', parts) : ''}
            <label>Search this unit<input type="search" name="words" autocomplete="off" placeholder="Words or question #" value="${esc(query.get('words') || '')}"></label>
            ${hasRepeats ? `<label class="repeat-setting"><input type="checkbox" name="unique" value="1" ${query.get('unique') === '1' ? 'checked' : ''}>Skip repeated questions</label>` : ''}
            <div class="filter-status"><span role="status"></span><button type="reset">Clear filters</button></div>
          </form>
          <div class="number-grid"></div>
        </details>
        <article class="problem"><p role="status">Loading questions…</p></article>
      </div>`;
    const form = $('#filters');
    const panel = $('.problem');
    const menu = $('.practice-menu');
    const grid = $('.number-grid');
    const status = form.querySelector('[role=status]');
    const pageSize = 20;
    let matches = [];
    let current;
    let suffix = '';
    const href = id => base + id + esc(suffix);

    // Update the visible tiles in place so grading never moves the grid to
    // another page, resets a filter or takes focus away from the student's work.
    function paintProgress() {
      const compact = menu.querySelector('.compact-progress');
      compact.textContent = '';
      if (!matches.length) return;
      const completed = matches.filter(q => progressOf(q.progressId) === 'complete').length;
      const label = completed + ' of ' + matches.length + ' complete';
      if (completed) compact.textContent = completed + '/' + matches.length + ' complete';
      grid.querySelector('.progress-count').textContent = label;
      grid.querySelector('progress').value = completed;
      const names = {complete: 'Complete', retry: 'Try again'};
      const marks = {complete: icon('check'), retry: icon('cross')};
      for (const link of grid.querySelectorAll('.numbers a')) {
        const n = Number(link.dataset.number);
        const q = matches[n - 1];
        const mark = progressOf(q.progressId);
        if (link.dataset.mark === mark) continue;
        link.dataset.mark = mark;
        link.title = q.label + (mark ? ' · ' + names[mark] : '');
        link.setAttribute('aria-label', n + ' · ' + link.title);
        link.innerHTML = n + (marks[mark] || '');
      }
      const mark = progressOf(current.progressId);
      const badge = panel.querySelector('.question-mark');
      badge.dataset.mark = mark;
      badge.innerHTML = mark ? marks[mark] + names[mark] : '';
      for (const button of panel.querySelectorAll('.self-grade button')) {
        button.setAttribute('aria-pressed', String(button.dataset.mark === mark));
      }
      panel.querySelector('.progress-note').hidden = !(mark && studyStore.isTemporary('practice:' + current.progressId));
    }
    grid.addEventListener('progresschange', paintProgress);
    function paintGrid(start) {
      const end = Math.min(matches.length, start + pageSize);
      grid.innerHTML = matches.length ? `
        <div class="grid-progress">
          <span class="progress-count"></span>
          <progress value="0" max="${matches.length}" aria-label="Completed questions"></progress>
        </div>
        <div class="grid-controls">
          <button type="button" ${start ? '' : 'disabled'} aria-label="Previous question group">${icon('arrow')}</button>
          <span>${start + 1}–${end} of ${matches.length}</span>
          <button type="button" ${end === matches.length ? 'disabled' : ''} aria-label="Next question group">${icon('arrow')}</button>
        </div>
        <div class="numbers">${matches.slice(start,end).map((q,j) => `
          <a href="${href(q.id)}" data-number="${start+j+1}" ${q === current ? 'aria-current="page"' : ''}></a>`).join('')}</div>` : '';
      paintProgress();
      grid.querySelectorAll('button').forEach((btn,n) => {
        btn.onclick = () => {
          paintGrid(start + (n ? pageSize : -pageSize));
          grid.querySelector('a')?.focus({preventScroll: true});
        };
      });
    }
    function refresh(bank, id) {
      const fields = new FormData(form);
      const params = new URLSearchParams([...fields].filter(([,v]) => v.trim())).toString();
      suffix = params ? '?' + params : '';
      const {source, kind, category, part, words, unique} = Object.fromEntries(fields);
      const terms = words.toLowerCase().trim().split(/\s+/);
      function matchesTopic(q) {
        if (category === 'local') return !u.reviews.has(q.id);
        if (category === 'review') return u.reviews.has(q.id);
        return !category || q.topics.includes(category);
      }
      matches = list.filter(q => (!source || q.source === source || q.set === source) && (!kind || q.kind === kind) &&
        (!part || q.part === part) && matchesTopic(q) && terms.every(term =>
          /^#?\d+$/.test(term) ? q.n === term.replace('#','') : bank[q.id].terms.includes(term)));
      if (unique) matches = skipRepeats(matches, category);
      const i = Math.max(0, matches.findIndex(q => q.id === id));
      current = matches[i];
      status.textContent = matches.length + (matches.length === 1 ? ' question' : ' questions');
      panel.closest('#ap-study').querySelector('.study-tabs a').href =
        u.lessons.find(l => l.number === category)?.url || u.url;
      if (matches.length) {
        showQuestion(panel, u, current, bank[current.id], i, matches, href, category);
      } else {
        tabTitle('No matching questions', c.short + ' Unit ' + u.number);
        panel.innerHTML = '<p>No questions match these filters. Try another word or clear the filters.</p>';
      }
      paintGrid(Math.floor(i/pageSize)*pageSize);
      if (!id) rememberFilters(form, base + (matches[i]?.id || '') + suffix);
    }
    form.onsubmit = e => { e.preventDefault(); if (!wide.matches) menu.open = false; };
    loadUnit(u).then(bank => {
      if (!form.isConnected) return;
      // Share credit for identical prompts across worksheets and review units.
      for (const q of list) {
        const original = bank[q.id].ref || q.id;
        q.progressId = AP_REPEATS[original] || original;
      }
      refresh(bank, wanted);
      form.oninput = () => refresh(bank);
      form.onreset = () => {
        for (const field of form.elements) {
          if (field.type === 'checkbox') field.checked = false;
          else if (field.type !== 'reset') field.value = '';
        }
        refresh(bank);
        return false;
      };
    }, () => {
      panel.innerHTML = '<p>Could not load this unit. Check the question files and reopen the practice tab.</p>';
    });
  }

  function render(slug, number, section, ref) {
    const c = courses.find(course => course.slug === slug);
    if (!c) return false;
    const u = c.units.find(unit => String(unit.number) === number);
    root().dataset.course = slug;
    root().classList.toggle('reading', Boolean(u));
    if (!u || !u.lessons.length) coursePage(c);
    else if (section === 'practice' && u.questions.length) practicePage(c, u, ref);
    else lessonPage(c, u, section);
    fillBookmarks(root());
    return true;
  }

  return {init, render, question, refreshProgress() { progress.clear(); updateMarks(); }};
})();
