'use strict';

const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];

// Only the palette changes. The open lesson, scroll position and attempts stay put.
const themeToggle = $('.theme-toggle');
function labelThemeToggle() {
  const night = document.documentElement.dataset.theme === 'dark';
  themeToggle.title = night ? 'Switch to light mode' : 'Switch to night mode';
  themeToggle.setAttribute('aria-label', themeToggle.title);
}
labelThemeToggle();
themeToggle.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  labelThemeToggle();
  try { localStorage.setItem(themeKey, theme); } catch { storageWarning(); }
});
window.addEventListener('storage', event => {
  if (event.key !== themeKey && event.key !== null) return;
  applyTheme(event.newValue);
  labelThemeToggle();
});

// Only rendered lessons opt in. Changing the layout leaves live diagrams,
// expanded explanations and in-lesson links intact.
const readingKey = 'physics-hub:reading-mode';
const readingToggle = $('.reading-toggle');

// A lesson opened with its sidebar hidden couldn't scroll to the current link.
function revealLessonLink() {
  const rails = '.lesson-menu, #fo-picker, .fl-topic-links';
  const link = $(`:is(${rails}) [aria-current]`);
  if (!link?.offsetHeight) return;
  const rail = link.closest(rails);
  const y = link.getBoundingClientRect().top - rail.getBoundingClientRect().top;
  if (y < 0 || y + link.offsetHeight > rail.clientHeight) rail.scrollTop += y - rail.clientHeight / 2;
}

function applyReadingMode(enabled) {
  const lesson = $('[data-lesson]');
  // Keep the first visible passage in place as the column changes width.
  const blocks = 'h1, h2, h3, p, figure, li, .math-line, .fo-math, .fo-data, .fl-display';
  const anchor = lesson && scrollY > 0 && [...lesson.querySelectorAll(blocks)]
    .find(node => node.getBoundingClientRect().bottom > Math.min(120, innerHeight * .2));
  const top = anchor && anchor.getBoundingClientRect().top;

  document.documentElement.toggleAttribute('data-reading-mode', enabled);
  const label = enabled ? 'Exit reading mode' : 'Reading mode';
  readingToggle.querySelector('span').textContent = label;
  readingToggle.setAttribute('aria-label', label);
  readingToggle.title = enabled ? label + ' (Esc)' : label;
  if (enabled) readingToggle.setAttribute('aria-keyshortcuts', 'Escape');
  else readingToggle.removeAttribute('aria-keyshortcuts');

  if (lesson?.classList.contains('fo-article')) Fundamentals.fitEquations(lesson);
  if (lesson && !enabled) revealLessonLink();
  if (anchor) window.scrollBy(0, anchor.getBoundingClientRect().top - top);
}
try { if (localStorage.getItem(readingKey) === 'on') applyReadingMode(true); } catch { /* Storage may be disabled. */ }
readingToggle.addEventListener('click', () => {
  const enable = !document.documentElement.hasAttribute('data-reading-mode');
  applyReadingMode(enable);
  try { localStorage.setItem(readingKey, enable ? 'on' : 'off'); } catch { storageWarning(); }
});

function initHomeWave() {
  const intro = $('#home .intro');
  const wave = intro.querySelector('.wave');
  const group = wave.querySelector('g');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const radius = 140;
  const lines = Array.from({length: 23}, (_, i) => {
    const phase = (i - 11) / 11;
    const points = Array.from({length: 151}, (_, n) => {
      const x = n * 4;
      const envelope = Math.exp(-(((x - 325) / 198) ** 2));
      const y = 113 + 19 * phase + 91 * envelope * Math.sin(x / 51 - 1.3 + phase * 1.75);
      return {x, y, dx: 0, dy: 0};
    });
    const line = document.createElementNS(wave.namespaceURI, 'polyline');
    group.append(line);
    return {line, points};
  });

  let cursor = null;
  function draw(ease = 1) {
    let moving = false;
    for (const {line, points} of lines) {
      line.setAttribute('points', points.map(point => {
        const x = cursor ? cursor.x - point.x : 0;
        const y = cursor ? cursor.y - point.y : 0;
        // The pull peaks at about 8 SVG units and fades with distance.
        const pull = 0.13 * Math.exp(-(x * x + y * y) / (radius * radius));
        const dx = x * pull - point.dx;
        const dy = y * pull - point.dy;
        const step = dx * dx + dy * dy < 0.001 ? 1 : ease;
        if (step < 1) moving = true;
        point.dx += dx * step;
        point.dy += dy * step;
        return (point.x + point.dx).toFixed(1) + ',' + (point.y + point.dy).toFixed(1);
      }).join(' '));
    }
    return moving;
  }
  draw();

  let frame = 0;
  let lastTime = 0;
  function animate(time) {
    const elapsed = lastTime ? time - lastTime : 16;
    lastTime = time;
    const moving = draw(1 - Math.exp(-elapsed / 75));
    frame = moving ? requestAnimationFrame(animate) : 0;
  }
  function follow(position) {
    if (!position && !cursor) return;
    cursor = position;
    if (!frame) {
      lastTime = 0;
      frame = requestAnimationFrame(animate);
    }
  }
  function release() { follow(null); }
  function reset() {
    if (!cursor && !frame) return;
    cancelAnimationFrame(frame);
    frame = 0;
    cursor = null;
    draw();
  }
  intro.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
    const bounds = wave.getBoundingClientRect();
    if (!bounds.width) return;
    const scale = wave.viewBox.baseVal.width / bounds.width;
    const x = (event.clientX - bounds.left) * scale;
    if (x < -2 * radius) return release();
    follow({x, y: (event.clientY - bounds.top) * scale});
  });
  intro.addEventListener('pointerleave', release);
  intro.addEventListener('pointercancel', release);
  window.addEventListener('blur', release);
  reducedMotion.addEventListener('change', reset);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) reset();
    }).observe(wave);
  }
}
initHomeWave();

function icon(name) {
  return `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
}

// The same bookmark key identifies a lesson in the reader, menus and finder.
function lessonInfo(key) {
  const entry = typeof LESSON_DATA !== 'undefined' && LESSON_DATA[key];
  if (!entry) return;
  const [minutes, rank] = entry;
  return {minutes, rank, level: ['Beginner', 'Intermediate', 'Advanced'][rank - 1]};
}

function lessonSummary(key, prefix = '') {
  const info = lessonInfo(key);
  return info ? `${prefix}${info.minutes} min · ${info.level}` : '';
}

function lessonPreview(key, prefix) {
  const summary = lessonSummary(key, prefix);
  return summary ? `<small class="lesson-preview">${summary}</small>` : '';
}

function lessonMeta(key) {
  const info = lessonInfo(key);
  if (!info) return '';
  const {minutes, rank, level} = info;
  return `<div class="lesson-meta">
    <time datetime="PT${minutes}M" title="Estimated reading time, excluding practice">
      ${icon('clock')}<span class="sr-only">Estimated reading time </span>${minutes} min read
    </time>
    <span class="lesson-level" data-level="${rank}">
      <svg viewBox="0 0 18 18" aria-hidden="true">
        <rect x="1" y="10" width="4" height="6" rx="1"/>
        <rect x="7" y="6" width="4" height="10" rx="1"/>
        <rect x="13" y="2" width="4" height="14" rx="1"/>
      </svg>
      <span class="sr-only">Difficulty </span>${level}
    </span>
  </div>`;
}

// Each example changes one physical quantity and holds the others fixed.
const experiments = [
  {
    id: 'force', title: 'Force and acceleration',
    question: 'How fast will a 2 kg cart speed up?',
    explanation: 'The acceleration of the cart is the net force divided by its mass. Double the force and its velocity changes twice as quickly. With zero net force, a moving cart keeps its velocity.',
    formula: 'a = F / m', input: 'Net force', unit: 'N', min: 0, max: 24, start: 10,
    result: 'Acceleration', calculate: force => force / 2, resultUnit: 'm/s²'
  },
  {
    id: 'energy', title: 'Kinetic energy',
    question: 'What happens to a ball’s energy when you double its speed?',
    explanation: 'A 0.5 kg ball moving at 4 m/s has 4 joules of kinetic energy. Try 8 m/s. Because speed is squared, the ball now has four times as much kinetic energy.',
    formula: 'K = ½mv²', input: 'Speed', unit: 'm/s', min: 0, max: 20, start: 4,
    result: 'Kinetic energy', calculate: speed => 0.25 * speed ** 2, resultUnit: 'J'
  },
  {
    id: 'waves', title: 'Sound waves',
    question: 'Why do higher notes have shorter wavelengths?',
    explanation: 'In air where sound travels at 343 m/s, each cycle of a higher frequency sound takes less time. The wave travels a shorter distance during that cycle. Try doubling the frequency from 220 to 440 Hz.',
    formula: 'λ = v / f', input: 'Frequency', unit: 'Hz', min: 110, max: 880, step: 10, start: 220,
    result: 'Wavelength', calculate: frequency => 343 / frequency, resultUnit: 'm'
  },
  {
    id: 'optics', title: 'Refraction of light',
    question: 'How much does a ray bend as it enters glass from air?',
    explanation: 'Measure both angles from the line perpendicular to the surface. Light travels more slowly in glass, so the ray bends toward that line. Here the refractive indices are 1 for air and 1.5 for glass.',
    formula: 'n₁ sin θ₁ = n₂ sin θ₂', input: 'Incident angle', unit: '°', min: 0, max: 85, start: 45,
    result: 'Refracted angle', calculate: angle => Math.asin(Math.sin(angle * Math.PI / 180) / 1.5) * 180 / Math.PI,
    resultUnit: '°'
  },
  {
    id: 'circuits', title: 'Electric circuits',
    question: 'How does resistance affect current?',
    explanation: 'Connect a resistor across an ideal 6 V battery. More resistance means less charge flows each second. For an ohmic resistor at constant temperature, doubling the resistance halves the current.',
    formula: 'I = V / R', input: 'Resistance', unit: 'Ω', min: 2, max: 60, start: 12,
    result: 'Current', calculate: resistance => 6 / resistance, resultUnit: 'A'
  },
  {
    id: 'heat', title: 'Heat and temperature',
    question: 'How much energy does it take to warm a cup of water?',
    explanation: 'Start with 250 g of water at 20 °C. Each gram takes about 4.18 J to warm by one degree Celsius. Assume no heat escapes to the cup or the room.',
    formula: 'Q = mc ΔT', input: 'Final temperature', unit: '°C', min: 20, max: 95, start: 40,
    result: 'Heat added', calculate: temperature => 250 * 4.18 * (temperature - 20) / 1000, resultUnit: 'kJ'
  }
];

function quantity(n, unit) {
  return `${Number(n.toFixed(2))}${unit === '°' ? '' : ' '}${unit}`;
}

for (const example of experiments) {
  const details = document.createElement('details');
  details.name = 'topics';
  const id = `slider-${example.id}`;
  details.innerHTML = `
    <summary class="resource" data-key="${example.id}">
      <strong>${example.title}</strong>
      <span>${example.question}</span>
      ${icon('chevron')}
    </summary>
    <div class="lab">
      <p>${example.explanation}</p>
      <div class="experiment">
        <span class="equation">${example.formula}</span>
        <output for="${id}" aria-label="${example.result}"></output>
        <input type="range" id="${id}" min="${example.min}" max="${example.max}" step="${example.step || 1}" value="${example.start}">
        <label for="${id}">${example.input} <span aria-hidden="true"></span></label>
      </div>
    </div>`;
  const input = details.querySelector('input');
  function update() {
    const value = input.valueAsNumber;
    const display = quantity(value, example.unit);
    input.setAttribute('aria-valuetext', display);
    details.querySelector('label span').textContent = display;
    details.querySelector('output').value = quantity(example.calculate(value), example.resultUnit);
  }
  update();
  input.addEventListener('input', update);
  details.addEventListener('toggle', () => {
    if (details.open) details.scrollIntoView({block: 'nearest'});
  });
  $('#experiments').append(details);
}

// Cards and rows provide a single index for the search and bookmark lists.
const pages = all('.page');
const items = new Map();
function storageWarning() {
  const hint = $('#storage-hint');
  if (!hint.textContent) hint.textContent = 'Browser storage is unavailable. Export your work before reloading or closing this tab.';
}

// Keep the original storage keys and encodings. Readers and backups share the
// same fallback so work saved only in this tab can still be exported.
const studyStore = (() => {
  const prefix = 'physics-hub:';
  const temporary = new Map();
  function read(name, fallback = null) {
    if (temporary.has(name)) return temporary.get(name) ?? fallback;
    let raw;
    try { raw = localStorage.getItem(prefix + name); }
    catch { storageWarning(); return fallback; }
    if (raw === null) return fallback;
    if (name.startsWith('practice:')) return raw;
    try { return JSON.parse(raw); } catch { return fallback; }
  }
  function persist(name, value) {
    if (value === null) localStorage.removeItem(prefix + name);
    else localStorage.setItem(prefix + name, name.startsWith('practice:') ? value : JSON.stringify(value));
  }
  function write(name, value) {
    try {
      persist(name, value);
      temporary.delete(name);
      return true;
    } catch {
      temporary.set(name, value);
      storageWarning();
      return false;
    }
  }
  function names() {
    const keys = new Set(temporary.keys());
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key?.startsWith(prefix)) keys.add(key.slice(prefix.length));
      }
    } catch { storageWarning(); }
    return keys;
  }
  function importChanges(changes) {
    try { localStorage.getItem(prefix + 'bookmarks'); }
    catch {
      for (const [name, value] of changes) temporary.set(name, value);
      storageWarning();
      return false;
    }
    // Storage has no multi-key transaction. Keep exact old strings until
    // every write succeeds, including when a large draft hits the quota.
    const previous = new Map();
    try {
      for (const [name, value] of changes) {
        const key = prefix + name;
        const old = localStorage.getItem(key);
        persist(name, value);
        previous.set(key, old);
      }
    } catch (error) {
      for (const [key, old] of [...previous].reverse()) {
        if (old === null) localStorage.removeItem(key);
        else localStorage.setItem(key, old);
      }
      throw error;
    }
    for (const name of changes.keys()) temporary.delete(name);
    return true;
  }
  return {read, write, names, importChanges, isTemporary: name => temporary.has(name)};
})();

function readBookmarks() {
  const ids = studyStore.read('bookmarks');
  return new Set(Array.isArray(ids) ? ids : []);
}
let saved = readBookmarks();
window.addEventListener('storage', event => {
  if (event.key !== 'physics-hub:bookmarks' && event.key !== null) return;
  saved = readBookmarks();
  if ($('#bookmarks').hidden) updateButtons();
  else renderBookmarks();
});

function bookmarkButton(item) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'save';
  button.dataset.save = item.key;
  button.innerHTML = icon('bookmark');
  button.setAttribute('aria-label', `Bookmark ${item.title}`);
  button.addEventListener('click', () => {
    const removing = button.getAttribute('aria-pressed') === 'true';
    saved = readBookmarks();
    if (removing) saved.delete(item.key);
    else saved.add(item.key);
    studyStore.write('bookmarks', [...saved]);
    $('#announcement').textContent = item.title + (removing ? ' removed from bookmarks' : ' added to bookmarks');
    if (!$('#bookmarks').hidden) {
      const next = button.closest('.row').nextElementSibling || button.closest('.row').previousElementSibling;
      button.closest('.row').remove();
      (next?.querySelector('button') || $('.empty a')).focus();
    }
    updateButtons();
  });
  return button;
}

function updateButtons() {
  for (const button of all('[data-save]')) {
    const active = saved.has(button.dataset.save);
    button.setAttribute('aria-pressed', active);
    button.title = active ? 'Remove bookmark' : 'Add bookmark';
  }
}

for (const link of all('.card-link, .resource')) {
  const isCard = link.classList.contains('card-link');
  const section = isCard ? document.getElementById(link.hash.slice(1)) : link.closest('.page');
  const key = isCard ? section.id : link.dataset.key;
  const external = !isCard && link.tagName === 'A';
  const item = {
    key, external,
    title: link.querySelector('h2, strong').textContent,
    theme: [...section.classList].find(name => !['page', 'inner'].includes(name)),
    group: isCard ? 'Section' : section.querySelector('h1').textContent,
    url: isCard || external ? link.getAttribute('href') : '#fundamentals/' + key,
    keywords: link.querySelector('p, span').textContent
  };
  items.set(key, item);
  if (isCard) {
    link.parentElement.append(bookmarkButton(item));
  } else {
    if (external) link.insertAdjacentHTML('beforeend', icon('external'));
    const resource = external ? link : link.parentElement;
    const row = document.createElement('div');
    row.className = 'row';
    resource.replaceWith(row);
    row.append(resource, bookmarkButton(item));
  }
}
items.set('progress', {key: 'progress', title: 'Progress dashboard', url: '#progress',
  group: 'Physics Hub', theme: 'study-tool', keywords: 'accuracy topics completed lessons weak areas study history'});
APStudy.init();
Fundamentals.init();
window.Feynman?.init();
StudyProgress.init();
updateButtons();

function itemLink(item, className) {
  const link = document.createElement('a');
  link.className = className + ' ' + item.theme;
  link.href = item.url;
  link.innerHTML = `<strong></strong><span></span>${icon(item.external ? 'external' : 'arrow')}`;
  link.querySelector('strong').textContent = item.title;
  link.querySelector('span').textContent = item.group;
  // Feynman chapter bookmarks open just the introduction.
  const prefix = /^fl-\d-\d+$/.test(item.key) ? 'Introduction · ' : '';
  link.insertAdjacentHTML('beforeend', lessonPreview(item.key, prefix));
  return link;
}

function renderBookmarks() {
  const rows = [];
  for (const key of saved) {
    const item = items.get(key) || window.Feynman?.questionBookmark(key);
    if (!item) continue;
    const row = document.createElement('div');
    row.className = 'row ' + item.theme;
    row.append(itemLink(item, 'resource'), bookmarkButton(item));
    rows.push(row);
  }
  $('#saved').replaceChildren(...rows);
  updateButtons();
  // Exercise titles live in the local chapter files. Keep the list usable while they open.
  Fundamentals.bookmarkTitles(saved).then(()=>{
    for (const button of all('#saved [data-save]')) {
      const item=items.get(button.dataset.save);
      if(!item?.exercise)continue;
      button.closest('.row').querySelector('strong').textContent=item.title;
      button.setAttribute('aria-label','Bookmark '+item.title);
    }
  });
}

const menu = $('.menu-trigger');
function showMenu(open) {
  menu.setAttribute('aria-expanded', open);
  menu.innerHTML = icon(open ? 'cross' : 'menu');
  $('#navigation').classList.toggle('open', open);
  if (open) $('#navigation a').focus({preventScroll: true});
}
menu.addEventListener('click', () => showMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if ($('#navigation').classList.contains('open') && !event.composedPath().includes(menu)) showMenu(false);
});
document.addEventListener('focusin', event => {
  if ($('#navigation').classList.contains('open') && !event.target.closest('nav, .menu-trigger')) showMenu(false);
});

$('.skip').addEventListener('click', event => {
  event.preventDefault();
  $('#main').focus();
});

function navigate(focusPage) {
  $('#reader[open]')?.close();
  $('#about[open]')?.close();
  $('#backup-preview[open]')?.close();
  $('#backup-status').textContent = '';
  const [route, topic, ...path] = location.hash.slice(1).split('/');
  let page = pages.find(section => section.id === route && section.id !== 'ap-study') || $('#home');
  if (page.id === 'ap-physics' && APStudy.render(topic, ...path)) page = $('#ap-study');
  if (page.id !== 'ap-study') $('#ap-study').replaceChildren();
  for (const section of pages) section.hidden = section !== page;
  if (page.id === 'ap-study') revealLessonLink();
  for (const link of all('nav a')) {
    if (link.hash === '#' + page.id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (page.id === 'bookmarks') renderBookmarks();
  if (page.id === 'feynman') window.Feynman?.render(topic, ...path);
  else window.Feynman?.leave();
  updateButtons();
  if (page.id !== 'ap-study') {
    document.title = page.id === 'home' ? 'Physics Hub' : page.querySelector('h1').textContent + ' · Physics Hub';
  }
  $('.sky').classList.toggle('dim', page.id !== 'home');
  if (focusPage) $('#main').focus({preventScroll: true});
  window.scrollTo(0, 0);
  if (page.id === 'home') StudyProgress.home();
  if (page.id === 'progress') StudyProgress.render(topic);
  Fundamentals.navigate(page.id === 'fundamentals', topic, path[0]);
  if (page.id === 'fundamentals' && topic) {
    const summary = all('summary').find(element => element.dataset.key === topic);
    if (summary) {
      summary.parentElement.open = true;
      summary.focus({preventScroll: true});
      summary.parentElement.scrollIntoView({block: 'nearest'});
    }
  }
}
window.addEventListener('hashchange', () => navigate(true));
document.addEventListener('click', event => {
  // A lesson outline already moved the focus and updated the hash in place.
  if (event.defaultPrevented) return;
  const link = event.target.closest('a');
  if (link?.hash && link.hash === location.hash && !event.metaKey && !event.ctrlKey) {
    event.preventDefault();
    navigate(true);
  }
});
navigate(false);

const finder = $('#finder');
const query = $('#query');
const results = $('#results');
const normalize = text => text.toLowerCase().replace(/®/g, '').replace(/[^a-z0-9\p{Script=Han}]+/gu, ' ').trim();

function search() {
  const terms = normalize(query.value).split(' ');
  const matches = [...items.values()].filter(item => {
    if (!terms[0]) return item.group === 'Section';
    if (item.bankQuestion || item.exercise) return false;
    const content = item.terms ??= normalize([item.title, item.group, item.keywords].join(' '));
    return terms.every(term => content.includes(term));
  });
  // Prefer a topic named in the query to a passing mention in a course description.
  function titleMatch(item) {
    const title = normalize(item.title);
    return terms.filter(term => title.includes(term)).length;
  }
  matches.sort((a, b) => titleMatch(b) - titleMatch(a));
  const text=query.value.trim();
  const reference=Fundamentals.quickLink(text);
  if(reference && matches[0]!==reference) {
    const old=matches.indexOf(reference);
    if(old!==-1)matches.splice(old,1);
    matches.unshift(reference);
  }
  if(text.length>=2 && !reference) {
    const browse={title:'Search both volumes for “'+text+'”',theme:'fundamentals',
      url:Fundamentals.resultsUrl(text),group:'Fundamentals · Lessons and exercises'};
    const pos=location.hash.startsWith('#fundamentals')?1:4;
    matches.splice(pos,0,browse);
  }
  results.replaceChildren(...matches.map(item => itemLink(item, 'result')));
  $('#result-count').textContent = `${matches.length} results`;
  if (!matches.length) {
    const p = document.createElement('p');
    p.textContent = 'No matches. Try “energy”, “optics”, or “quantum”.';
    results.append(p);
  }
  results.scrollTop = 0;
}
function openDialog(dialog) {
  if ($('dialog[open]')) return;
  if ($('#navigation').classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
  if (dialog === finder) {
    query.value = '';
    search();
  }
  dialog.showModal();
  dialog.scrollTop = 0;
}

for (const button of all('[data-open]')) {
  button.addEventListener('click', () => openDialog(document.getElementById(button.dataset.open)));
}
for (const dialog of all('dialog')) {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}
query.addEventListener('input', search);
results.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link) return;
  finder.close();
});
finder.addEventListener('keydown', event => {
  if (event.key === 'Enter' && event.target === query && !event.isComposing) {
    event.preventDefault();
    results.querySelector('a')?.click();
    return;
  }
  if (!['ArrowUp', 'ArrowDown'].includes(event.key)) return;
  event.preventDefault();
  const choices = [query, ...all('#results a')];
  const i = choices.indexOf(document.activeElement);
  choices[(i + (event.key === 'ArrowUp' ? -1 : 1) + choices.length) % choices.length].focus();
});
if (!/Mac|iPhone|iPad/.test(navigator.platform)) $('kbd').textContent = 'Ctrl K';
document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    openDialog(finder);
  }
  if (event.key === 'Escape' && $('#navigation').classList.contains('open')) {
    showMenu(false);
    menu.focus();
  } else if (event.key === 'Escape' && !event.defaultPrevented && !event.isComposing &&
      !$('dialog[open]') && $('[data-reading-mode] [data-lesson]')) {
    readingToggle.click();
  }
});
