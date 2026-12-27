'use strict';

// Keep the existing completion marks as the source of truth. A mark alone
// can't tell us when someone studied, or how a later attempt went.
const StudyProgress = (() => {
  const courses = new Map();
  const readings = new Map();
  const apUnits = new Map();
  const list = name => {
    const value = studyStore.read(name);
    return Array.isArray(value) ? value : [];
  };
  const apLesson = (slug, number) => slug + '/' + number.replace('.', '/');
  const dateOf = at => at ? new Date(at).toDateString() : 'undated';
  const isGrade = event => ['correct', 'incorrect', 'right', 'wrong'].includes(event.action);
  const isRight = event => ['correct', 'right'].includes(event.action);

  // Only the catalogs are needed here. In particular, opening the dashboard
  // must never fetch a question bank, solution or written answer.
  function indexCourses() {
    function course(id, name, url, image, start) {
      const entry = {id, name, url, image, start, total: 0};
      courses.set(id, entry);
      return entry;
    }
    function reading(course, key, title, number) {
      const {url} = items.get(key);
      readings.set(key, {course, key, url, title, number});
      if (number) course.total++;
    }
    for (const c of Object.values(AP_COURSES)) {
      const first = c.units[0];
      const entry = course(c.slug, c.title, c.url, 'cradle', first.url + '/practice/' + first.questions[0]);
      for (const unit of c.units) {
        for (const id of unit.questions) apUnits.set(id, unit);
        for (const lesson of unit.lessons) {
          reading(entry, apLesson(c.slug, lesson.number), lesson.title, lesson.number);
        }
      }
    }
    const book = course('fundamentals', 'Fundamentals of Physics', '#fundamentals', 'prism', '#fundamentals/1/p1');
    physicsVolumes.forEach((chapter, i) => {
      chapter.lessons.forEach((title, j) => reading(book, 'fo-' + (i + 1) + '-l' + (j + 1), title, (i + 1) + '.' + (j + 1)));
    });
    if (!window.Feynman) return;
    const lectures = course('feynman', 'The Feynman Lectures', '#feynman', 'atom', '#feynman/1/1/practice/MCQ-01');
    for (const [id, chapter] of Object.entries(FeynmanCatalog)) {
      const key = 'fl-' + id;
      const prefix = 'I'.repeat(+id[0]) + ' · ' + Number(id.slice(2));
      reading(lectures, key, chapter.title);
      for (const [section, title] of chapter.lessons) {
        reading(lectures, key + '-' + section, title, /^\d+$/.test(section) ? prefix + '.' + section : '');
      }
    }
  }

  function question(key) {
    const unit = apUnits.get(key);
    if (unit) {
      const q = APStudy.question(key);
      return {key, course: courses.get(unit.slug), auto: q.kind === 'MCQ', label: q.label, unit: unit.number,
        title: 'Unit ' + unit.number + ' · ' + q.label, url: unit.url + '/practice/' + key,
        topic: apLesson(unit.slug, q.topics[0])};
    }
    const exercise = /^fo-(\d+)-(.+)$/.exec(key);
    if (exercise && items.get(key)?.exercise) {
      const n = +exercise[1];
      const label = PhysicsBook.label(n, exercise[2]);
      return {key, course: courses.get('fundamentals'), chapter: 'fo-' + n + '-l', label,
        title: physicsVolumes[n - 1].title + ' · ' + label, url: items.get(key).url};
    }
    const match = /^fl-([123]-\d{2})-(.+)$/.exec(key);
    if (match && window.Feynman?.validQuestion(match[1], match[2])) {
      const chapter = readings.get('fl-' + match[1]);
      const label = match[2].replace('-', ' ');
      return {key, course: chapter.course, chapter: chapter.key + '-', auto: match[2].startsWith('MCQ'), label,
        title: chapter.title + ' · ' + label, url: chapter.url + '/practice/' + match[2]};
    }
  }

  // The key identifies the distinct question. For AP repeats, source keeps
  // the exact worksheet link and topic the student was working from.
  function record(key, action, topic, source) {
    const name = 'history:' + key;
    const events = readHistory(key);
    const at = Date.now();
    const previous = events.at(-1);
    if (previous && dateOf(previous.at) === dateOf(at) &&
        (action === 'opened' || action === 'reviewed')) return;
    const event = {at, action};
    if (topic) event.topic = topic;
    if (source && source !== key) event.source = source;
    events.push(event);
    studyStore.write(name, events);
  }

  function validEvent(item, event) {
    if (!item || !event || !Number.isSafeInteger(event.at) || event.at <= 0 || event.at > 253402300799999 ||
        Object.keys(event).some(k => !['at', 'action', 'topic', 'source'].includes(k))) return false;
    const {action, source, topic} = event;
    if (readings.has(item.key)) {
      return source === undefined && topic === undefined &&
        (action === 'opened' || (item.number && ['completed', 'reopened'].includes(action)));
    }
    if (source !== undefined && (!item.topic || apUnits.get(source)?.slug !== item.course.id ||
        question(source).auto !== item.auto)) return false;
    if (topic !== undefined) {
      if (!readings.get(topic)?.number) return false;
      if (item.topic) {
        if (!AP_TOPICS[source || item.key].some(t => apLesson(item.course.id, t) === topic)) return false;
      } else if (!topic.startsWith(item.chapter)) return false;
    }
    if (action === 'reviewed') return true;
    if (item.course.id === 'fundamentals' && ['completed', 'reopened'].includes(action)) return true;
    if (!topic) return false;
    return item.auto ? ['correct', 'incorrect'].includes(action) : ['right', 'wrong', 'cleared'].includes(action);
  }

  function readHistory(key) {
    const item = readings.get(key) || question(key);
    return list('history:' + key).filter(event => validEvent(item, event)).sort((a, b) => a.at - b.at);
  }

  const completable = key => readings.get(key)?.number && !key.startsWith('fl-');

  // These are reading positions, separate from grades and daily history.
  // Store catalog keys only, never arbitrary URLs, search terms or answers.
  const recentLimit = 3;
  function validPosition(position, lesson) {
    if (typeof position?.key !== 'string') return false;
    const {key, source, category, focused, section} = position;
    const item = lesson ? readings.get(key) : question(key);
    if (!item) return false;
    const fields = ['key'];
    if (item.unit) {
      fields.push('source', 'category');
      if (source !== undefined && (apUnits.get(source)?.slug !== item.course.id ||
          question(source).auto !== item.auto)) return false;
      if (category !== undefined && !AP_TOPICS[source || key].includes(category)) return false;
    } else if (item.course.id === 'fundamentals') {
      fields.push('focused');
      if (focused !== undefined && typeof focused !== 'boolean') return false;
      if (lesson) fields.push('section');
      if (section !== undefined && (typeof section !== 'string' || !/^\w{0,64}$/.test(section))) return false;
    }
    return Object.keys(position).every(field => fields.includes(field));
  }

  function validRecent(value) {
    return Array.isArray(value?.questions) && value.questions.length <= recentLimit &&
      Object.keys(value).every(key => key === 'lesson' || key === 'questions') &&
      (!Object.hasOwn(value, 'lesson') || validPosition(value.lesson, true)) &&
      value.questions.every(position => validPosition(position, false)) &&
      new Set(value.questions.map(q => q.key)).size === value.questions.length;
  }

  function positions() {
    const recent = studyStore.read('recent');
    // The tab-only store returns its original object. Work on a fresh list
    // so drawing the homepage never changes a stored reading position.
    return validRecent(recent) ? {...recent, questions: [...recent.questions]} : {questions: []};
  }

  // Older backups and work from before the homepage update can fill empty
  // slots. Never infer an order from undated completion marks.
  function recentWork() {
    const result = positions();
    if (result.lesson && result.questions.length === recentLimit) return result;
    const visits = [];
    for (const name of studyStore.names()) {
      if (!name.startsWith('history:')) continue;
      const key = name.slice(8);
      if (readings.has(key) ? result.lesson :
          result.questions.length === recentLimit || result.questions.some(q => q.key === key)) continue;
      const event = readHistory(key).at(-1);
      if (event) visits.push({key, ...event});
    }
    for (const {key, source, topic} of visits.sort((a, b) => b.at - a.at)) {
      if (readings.has(key)) result.lesson ??= {key};
      else if (result.questions.length < recentLimit) {
        const position = {key};
        if (source) position.source = source;
        const number = readings.get(topic)?.number;
        if (apUnits.get(source || key)?.number === parseInt(number, 10)) position.category = number;
        result.questions.push(position);
      }
      if (result.lesson && result.questions.length === recentLimit) break;
    }
    // Old reader positions can include an ungraded question or a diagram.
    const last = studyStore.read('fundamentals:last');
    if (last && Number.isInteger(last.n) && typeof last.id === 'string') {
      const key = 'fo-' + last.n + '-' + last.id;
      const position = {key, focused: last.focused};
      if (readings.has(key)) {
        position.section = last.at;
        if ((!result.lesson || result.lesson.key === key) && validPosition(position, true)) result.lesson = position;
      } else if (validPosition(position, false)) {
        const index = result.questions.findIndex(q => q.key === key);
        if (index >= 0) result.questions[index] = position;
        else if (result.questions.length < recentLimit) result.questions.push(position);
      }
    }
    const fl = studyStore.read('feynman:recent');
    if (typeof fl?.path === 'string' && typeof fl.key === 'string') {
      const chapter = 'fl-' + fl.key;
      const key = fl.path === readings.get(chapter)?.url ? chapter : chapter + '-' + fl.path.split('/').at(-1);
      if (readings.get(key)?.url === fl.path) result.lesson ??= {key};
      else if (result.questions.length < recentLimit && !result.questions.some(q => q.key === key) &&
          question(key)?.url === fl.path) result.questions.push({key});
    }
    return result;
  }

  function visit(key, options) {
    const recent = positions();
    const position = {key, ...options};
    if (readings.has(key)) recent.lesson = position;
    else recent.questions = [position, ...recent.questions.filter(q => q.key !== key)].slice(0, recentLimit);
    studyStore.write('recent', recent);
  }

  function category(name, value) {
    if (name === 'recent' && validRecent(value)) return 'positions';
    if (!Array.isArray(value)) return;
    if (name === 'lessons' && value.every(completable)) return 'lessons';
    if (!name.startsWith('history:') || !value.length) return;
    const key = name.slice(8);
    const item = readings.get(key) || question(key);
    if (value.every(event => validEvent(item, event))) return 'history';
  }

  // Backups may overlap. Importing a file twice must never duplicate a check
  // or replace a more recent result with an older one.
  function mergeHistory(current, incoming) {
    const seen = new Set();
    return [...current, ...incoming].filter(event => {
      if (!event) return false;
      const id = [event.at, event.action, event.topic, event.source].join(':');
      if (seen.has(id)) return false;
      seen.add(id);
      return true;
    }).sort((a, b) => a.at - b.at);
  }

  function lesson(key, before, options) {
    visit(key, options);
    record(key, 'opened');
    if (!before) return; // Feynman already has its own section controls.
    const controls = document.createElement('div');
    controls.className = 'lesson-progress';
    controls.innerHTML = '<button class="mark-lesson" type="button"></button><a href="#progress">View progress ' + icon('arrow') + '</a>';
    before.before(controls);
    const button = controls.querySelector('button');
    function refresh() {
      const complete = new Set(list('lessons').filter(completable));
      const checked = complete.has(key);
      button.setAttribute('aria-pressed', checked);
      button.innerHTML = icon('check') + (checked ? 'Lesson completed' : 'Mark lesson complete');
      const urls = new Set([...complete].map(id => readings.get(id)?.url));
      for (const link of all('.syllabus a, .fo-lesson-links a')) {
        const done = urls.has(link.hash);
        link.classList.toggle('lesson-done', done);
        if (done) link.setAttribute('aria-description', 'Lesson completed');
        else link.removeAttribute('aria-description');
      }
      for (const option of all('.mobile-jump option')) {
        option.textContent = option.textContent.replace(/ ✓$/, '') + (urls.has(option.value) ? ' ✓' : '');
      }
    }
    button.onclick = () => {
      const complete = new Set(list('lessons').filter(completable));
      const undo = button.getAttribute('aria-pressed') === 'true';
      if (undo) complete.delete(key);
      else complete.add(key);
      studyStore.write('lessons', [...complete]);
      record(key, undo ? 'reopened' : 'completed');
      refresh();
    };
    refresh();
  }

  function lastGrade(events) {
    const result = events.findLast(e => isGrade(e) || e.action === 'cleared');
    if (result && isGrade(result)) return result;
  }

  // A solution reveal or a completion mark doesn't imply a correct answer.
  // Written exercises can be explicitly self-graded after seeing the solution.
  function selfCheck(panel, key, topic) {
    const field = document.createElement('fieldset');
    field.className = 'progress-check';
    field.innerHTML = '<legend>How did you do?</legend>' +
      '<button type="button" value="right">' + icon('check') + 'Correct</button>' +
      '<button type="button" value="wrong">' + icon('cross') + 'Needs work</button>';
    panel.append(field);
    function refresh() {
      const score = lastGrade(readHistory(key));
      for (const button of field.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', score?.action === button.value);
      }
    }
    field.onclick = event => {
      const button = event.target.closest('button');
      if (!button) return;
      record(key, button.getAttribute('aria-pressed') === 'true' ? 'cleared' : button.value, topic);
      refresh();
    };
    refresh();
  }

  function completedLessons() {
    const complete = new Set(list('lessons').filter(completable));
    if (window.Feynman) {
      for (const chapter of Object.keys(FeynmanCatalog)) {
        for (const id of list('feynman:read-' + chapter)) {
          if (typeof id !== 'string') continue;
          const key = 'fl-' + chapter + '-' + id;
          if (readings.get(key)?.number) complete.add(key);
        }
      }
    }
    return complete;
  }

  // Imported work from before history was introduced has no reliable date.
  // Keep it accessible, without crediting it to the day it was imported.
  function savedWork() {
    const complete = completedLessons();
    const marks = new Map();
    const logs = new Map();
    for (const name of studyStore.names()) {
      if (name.startsWith('history:')) {
        const key = name.slice(8);
        const events = readHistory(key);
        if (events.length) logs.set(key, events);
      } else if (name.startsWith('practice:')) {
        const key = name.slice(9);
        const mark = studyStore.read(name);
        if (apUnits.has(key) && (mark === 'complete' || mark === 'retry')) marks.set(key, mark);
      } else {
        const book = /^fundamentals:completed-([1-9]\d?)$/.exec(name);
        const lectures = /^feynman:attempted-([123]-\d{2})$/.exec(name);
        if (book) {
          for (const id of list(name)) {
            if (typeof id !== 'string') continue;
            const key = 'fo-' + book[1] + '-' + id;
            if (items.get(key)?.exercise) marks.set(key, 'complete');
          }
        } else if (lectures) {
          for (const id of list(name)) {
            if (typeof id !== 'string') continue;
            if (window.Feynman?.validQuestion(lectures[1], id)) marks.set('fl-' + lectures[1] + '-' + id, 'reviewed');
          }
        }
      }
    }
    return {complete, marks, logs};
  }

  const groups = [
    {id: 'ap-physics', name: 'AP Physics', short: 'AP Physics', ids: Object.keys(AP_COURSES)},
    {id: 'fundamentals', name: 'Fundamentals of Physics', short: 'Fundamentals', ids: ['fundamentals']},
    {id: 'feynman', name: 'The Feynman Lectures', short: 'Feynman', ids: ['feynman']}
  ];

  function libraries(complete, filter) {
    const counts = new Map();
    for (const key of complete) {
      const {course} = readings.get(key);
      counts.set(course, (counts.get(course) || 0) + 1);
    }
    return groups.flatMap(group => {
      const entries = group.ids.filter(id => courses.has(id) && (!filter || filter === group.id || filter === id))
        .map(id => courses.get(id));
      if (!entries.length) return [];
      const single = entries.length === 1;
      return [{...group, entries, name: single ? entries[0].name : group.name,
        url: single ? entries[0].url : '#' + group.id, start: entries[0].start, image: entries[0].image,
        done: entries.reduce((sum, c) => sum + (counts.get(c) || 0), 0),
        total: entries.reduce((sum, c) => sum + c.total, 0)}];
    });
  }

  function summarize({complete, marks, logs}, filter) {
    const visible = libraries(complete, filter);
    const history = [];
    const days = new Map();
    const lessons = [];
    const topics = new Map();
    let practiced = 0, scored = 0, correct = 0, self = 0, legacy = 0;
    for (const key of new Set([...complete, ...marks.keys(), ...logs.keys()])) {
      const reading = readings.get(key);
      const item = reading || question(key);
      const group = visible.find(group => group.entries.includes(item.course));
      if (!group) continue;
      const events = logs.get(key) || [];
      const mark = marks.get(key);
      if (reading && complete.has(key)) {
        lessons.push({item, at: events.findLast(event => event.action === 'completed')?.at || 0});
      }
      if (!events.length) {
        const action = reading ? 'completed' : mark === 'retry' ? 'wrong' :
          mark === 'reviewed' ? 'reviewed' : item.auto ? 'correct' : 'completed';
        history.push({item, action, at: 0});
      }
      events.forEach((event, i) => {
        const day = dateOf(event.at);
        // Fold a visit into the more useful outcome logged later that day.
        if (['opened', 'reviewed'].includes(event.action) && events[i + 1] && day === dateOf(events[i + 1].at)) return;
        history.push({...event, item: event.source ? question(event.source) : item});
        days.set(day, (days.get(day) || 0) + 1);
      });
      if (reading) continue;
      practiced++;

      // A retry replaces the question's previous score. A legacy AP
      // multiple-choice mark is usable until we have an actual check.
      let score = lastGrade(events);
      if (!score && item.auto && item.topic && mark) {
        legacy++;
        score = {topic: item.topic, action: mark === 'complete' ? 'correct' : 'incorrect'};
      }
      const flagged = !score && mark === 'retry';
      if (!score && !flagged) continue;
      const topic = score?.topic || item.topic;
      if (!topics.has(topic)) topics.set(topic, {item: readings.get(topic), correct: 0, total: 0, retry: []});
      const row = topics.get(topic);
      if (score) {
        if (!item.auto) self++;
        scored++;
        row.total++;
      }
      if (score && isRight(score)) {
        row.correct++;
        correct++;
      } else {
        row.retry.push(score?.source ? question(score.source) : item);
      }
    }
    const byDate = (a, b) => b.at - a.at;
    const ranked = [...topics.values()].sort((a, b) =>
      a.correct / (a.total || 1) - b.correct / (b.total || 1) || b.retry.length - a.retry.length || b.total - a.total);
    return {groups: visible, practiced, scored, correct, self, legacy, lessons: lessons.sort(byDate),
      total: visible.reduce((sum, group) => sum + group.total, 0),
      topics: ranked.filter(row => row.total), weak: ranked.filter(row => row.retry.length),
      days, history: history.sort(byDate)};
  }

  const esc = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  const count = n => n.toLocaleString('en-US');
  const plural = (n, noun, many = noun + 's') => count(n) + ' ' + (n === 1 ? noun : many);
  function percent(right, total) {
    if (!total) return '—';
    const value = Math.round(100 * right / total);
    if (value === 100 && right < total) return '>99%';
    if (!value && right > 0) return '<1%';
    return value + '%';
  }
  const shortDate = new Intl.DateTimeFormat('en-US', {month: 'short', day: 'numeric'});
  const longDate = new Intl.DateTimeFormat('en-US', {month: 'short', day: 'numeric', year: 'numeric'});
  const time = new Intl.DateTimeFormat('en-US', {hour: 'numeric', minute: '2-digit'});
  const weekday = new Intl.DateTimeFormat('en-US', {weekday: 'short'});
  const pages = {};
  let data, selectedDay, week;

  function stats() {
    const {scored, correct, practiced, lessons, total, days} = data;
    const active = week.filter(d => days.has(dateOf(d))).length;
    const missed = data.weak.reduce((n, row) => n + row.retry.length, 0);
    function metric(key, target, symbol, label, value, detail) {
      return `<div data-stat="${key}"><dt><button type="button" data-jump="${target}"
          aria-controls="${target}" aria-describedby="stat-${key}">${icon(symbol)}${label}</button></dt>
        <dd id="stat-${key}"><strong>${esc(value)}</strong><span>${detail}</span></dd></div>`;
    }
    $('#progress .progress-stats').innerHTML =
      metric('accuracy', 'topic-accuracy', 'target', 'Accuracy', percent(correct, scored),
        scored ? count(correct) + ' of ' + count(scored) + ' correct' : 'No scores yet') +
      metric('lessons', 'completed-lessons', 'fo-book', 'Lessons completed', count(lessons.length), 'of ' + count(total) + ' lessons') +
      metric('practice', 'weak-areas', 'pencil', 'Questions practiced', count(practiced), count(missed) + ' to retry') +
      metric('days', 'study-history', 'calendar', 'Study days', count(days.size), active + ' in the last 7 days');
    $('#progress-warning').textContent = $('#storage-hint').textContent;
  }

  function pageOf(id, rows, size, render) {
    const last = Math.max(0, Math.ceil(rows.length / size) - 1);
    const page = pages[id] = Math.min(last, pages[id] || 0);
    const start = page * size;
    const end = Math.min(start + size, rows.length);
    const name = $('#' + id + ' h2').textContent.toLowerCase();
    const controls = last ? `<div class="progress-pages">
        <span>${count(start + 1)}–${count(end)} of ${count(rows.length)}</span>
        <button type="button" data-step="-1" aria-label="Previous page of ${name}" ${!page ? 'disabled' : ''}>${icon('arrow')}</button>
        <button type="button" data-step="1" aria-label="Next page of ${name}" ${page === last ? 'disabled' : ''}>${icon('arrow')}</button>
      </div>` : '';
    return '<ul class="progress-list">' + rows.slice(start, end).map(render).join('') + '</ul>' + controls;
  }

  function topicLabel(item) {
    return `<span class="progress-meta">${esc(item.course.name)} · ${esc(item.number)}</span><strong>${esc(item.title)}</strong>`;
  }

  function studyUrl(item, topic) {
    // An AP question can cover several topics, including a review from
    // another unit. Only the current unit's own topics are valid filters.
    return item.unit === parseInt(topic?.number, 10) ? item.url + '?category=' + topic.number : item.url;
  }

  function resumeUrl(item, position) {
    const params = new URLSearchParams();
    if (position.category) params.set('category', position.category);
    if (position.focused) params.set('set', 'lesson');
    if (position.section) params.set('at', position.section);
    return item.url + (params.size ? '?' + params : '');
  }

  function resumeLink(position) {
    if (!position) return '<p>Your last lesson will appear here.</p>';
    const lesson = readings.get(position.key);
    const item = lesson || question(position.source || position.key);
    let course = item.course.name;
    if (item.number) course += ' · ' + item.number;
    else if (lesson) course = items.get(item.key).group;
    return `<a class="${item.course.id}" href="${esc(resumeUrl(item, position))}">
        <span class="progress-meta">${esc(course)}</span>
        <strong>${esc(item.title)}</strong>
        <span class="cta">Resume ${lesson ? 'lesson' : 'question'} ${icon('arrow')}</span>
      </a>`;
  }

  function recentQuestion(position) {
    const item = question(position.source || position.key);
    const {course, key, label} = item;
    let name;
    if (item.unit) {
      const short = course.id === 'electricity' ? 'AP Physics C: E&M' : course.name;
      const prompt = label.replace('Question bank · ', '').replace('Progress check', 'Check').replace('Practice exam', 'Exam');
      name = short + ' · Unit ' + item.unit + ' · ' + prompt;
    } else if (course.id === 'fundamentals') {
      name = 'Fundamentals · Ch. ' + key.split('-')[1] + ' · ' + label;
    } else {
      const [, volume, chapter] = key.split('-');
      name = 'Feynman ' + 'I'.repeat(+volume) + ' · Ch. ' + Number(chapter) + ' · ' + label;
    }
    return `<li><a class="${course.id}" href="${esc(resumeUrl(item, position))}">
        <span>${esc(name)}</span>${icon('chevron')}</a></li>`;
  }

  function home() {
    const panel = $('#continue-studying');
    const {lesson, questions} = recentWork();
    const complete = completedLessons();
    panel.hidden = !lesson && !questions.length && !complete.size;
    if (panel.hidden) {
      for (const content of panel.querySelectorAll('.continue-lesson, ul')) content.replaceChildren();
      return;
    }
    const focused = panel.contains(document.activeElement) && document.activeElement.hash;
    const others = lesson ? questions : questions.slice(1);
    $('.continue-lesson').innerHTML = resumeLink(lesson || questions[0]);
    $('.continue-practice').hidden = !others.length;
    $('.continue-practice ul').innerHTML = others.map(recentQuestion).join('');
    $('.continue-progress ul').innerHTML = libraries(complete).map(group => `
      <li><a href="#progress/${group.id}" class="${group.id}"
          aria-label="${group.short} ${group.done} of ${group.total} lessons completed">
        <span>${group.short}</span>
        <span class="progress-track" aria-hidden="true">${group.done ? `<i style="width:${100 * group.done / group.total}%"></i>` : ''}</span>
        <span>${group.done} of ${group.total}</span>
      </a></li>`).join('');
    if (focused) {
      const link = [...panel.querySelectorAll('a')].find(a => a.hash === focused);
      (link || $('.continue-progress h3 a')).focus({preventScroll: true});
    }
  }

  function accuracy() {
    if (!data.topics.length) {
      return `<p>Check an answer or grade your work to see your first score.</p>
        <ul class="progress-start">${data.groups.map(group => `
          <li><a class="${group.id}" href="${group.start}">
            <img src="assets/${group.image}.webp" alt="" width="84" height="52">
            <span><strong>${esc(group.name)}</strong>Start practice</span>${icon('arrow')}
          </a></li>`).join('')}</ul>`;
    }
    const self = data.self ? ' You graded ' + count(data.self) + ' yourself.' : '';
    const legacy = data.legacy ? ' Earlier AP scores use saved marks.' : '';
    return `<p>Only your latest result for each question counts.${self}${legacy}</p>` +
      pageOf('topic-accuracy', data.topics, 5, ({item, correct, total}) => {
        const value = percent(correct, total);
        return `<li><a href="${item.url}" class="progress-topic">
            <span>${topicLabel(item)}</span>
            <span class="progress-score">
              <strong>${esc(value)}</strong>
              <span>${count(correct)} / ${count(total)}<span class="sr-only"> correct</span></span>
            </span>
            <span class="progress-track" aria-hidden="true"><i style="width:${100 * correct / total}%"></i></span>
          </a></li>`;
      });
  }

  function weakAreas() {
    if (!data.weak.length) {
      return data.scored ? `<p class="progress-clear">${icon('check')} No missed questions left to retry.</p>` :
        '<p>When you miss a question, you can review its lesson and retry it here.</p>';
    }
    function retryLink(q, item) {
      return `<div class="progress-miss"><span>${esc(q.label)}</span>
        <a href="${studyUrl(q, item)}" aria-label="Retry ${esc(q.title)} · ${esc(item.title)}">${icon('retry')}Retry</a></div>`;
    }
    return '<p>Review a lesson or retry a missed question.</p>' +
      pageOf('weak-areas', data.weak, 3, ({item, retry}) => {
        const options = retry.map(q => retryLink(q, item)).join('');
        return `<li class="progress-weak">
          <a href="${item.url}">${topicLabel(item)}</a>
          ${retry.length === 1 ? options : `<details>
            <summary>${count(retry.length)} questions to retry ${icon('chevron')}</summary>
            ${options}</details>`}</li>`;
      });
  }

  function completed() {
    const totals = data.groups.map(group => `<li><a class="${group.id}" href="${group.url}">
      <span>${esc(group.name)}</span><span>${count(group.done)} / ${count(group.total)}</span>
      <span class="progress-track" aria-hidden="true"><i style="width:${100 * group.done / group.total}%"></i></span>
    </a></li>`).join('');
    const rows = data.lessons.length ? pageOf('completed-lessons', data.lessons, 4, ({item}) =>
      `<li><a href="${item.url}" class="progress-done">${icon('check')}<span>${topicLabel(item)}</span></a></li>`) :
      '<p>Mark a lesson complete or a Feynman section as read to add it here.</p>';
    return '<ul class="progress-totals">' + totals + '</ul>' + rows;
  }

  const actions = {
    opened: 'Opened', completed: 'Completed', reopened: 'Unmarked', reviewed: 'Reviewed',
    correct: 'Correct', incorrect: 'Incorrect', right: 'Self-graded · Correct',
    wrong: 'Needs work', cleared: 'Grade cleared'
  };

  function historyView() {
    const max = Math.max(1, ...week.map(d => data.days.get(dateOf(d)) || 0));
    const bars = week.map((date, i) => {
      const day = dateOf(date);
      const n = data.days.get(day) || 0;
      const label = longDate.format(date) + ' · ' + plural(n, 'entry', 'entries');
      return `<li><button type="button" data-day="${i}" title="${label}" aria-label="${label}"
          aria-pressed="${day === selectedDay}" ${n ? '' : 'disabled'}>
          <span class="progress-bar">${n ? '<span>' + count(n) + '</span>' : ''}<i style="height:${100 * n / max}%"></i></span>
          <span>${i === 6 ? 'Today' : weekday.format(date)}</span>
        </button></li>`;
    }).join('');
    const rows = selectedDay ? data.history.filter(event => dateOf(event.at) === selectedDay) : data.history;
    let previous = '';
    const recent = pageOf('study-history', rows, 6, ({at, item, action, topic}) => {
      const day = !at ? 'Earlier work · Date unknown' : dateOf(at) === dateOf(week[6]) ? 'Today' :
        dateOf(at) === dateOf(week[5]) ? 'Yesterday' : longDate.format(at);
      const heading = previous === day ? '' : '<h3>' + day + '</h3>';
      previous = day;
      return `<li>${heading}<a href="${studyUrl(item, readings.get(topic))}" class="progress-event">
        <span><span class="progress-meta">${esc(item.course.name)}${item.number ? ' · ' + esc(item.number) : ''}</span>
        <strong>${esc(item.title)}</strong></span>
        <span class="progress-result" data-action="${action}">${actions[action]}
          ${at ? '<time datetime="' + new Date(at).toISOString() + '">' + time.format(at) + '</time>' : ''}</span>
        </a></li>`;
    });
    return `<div class="progress-period"><span>${shortDate.format(week[0])} – ${shortDate.format(week[6])}</span>
        ${selectedDay ? '<button type="button" data-all-days>Show all dates</button>' : '<span>Last 7 days</span>'}</div>
      <ul class="progress-week" aria-label="Study history entries by day">${bars}</ul>
      ${rows.length ? recent : '<p>Open a lesson or review a question to start your study history.</p>'}`;
  }

  const panels = {'topic-accuracy': accuracy, 'weak-areas': weakAreas, 'completed-lessons': completed, 'study-history': historyView};

  function paint(id) {
    const body = $('#' + id + ' .progress-body');
    body.innerHTML = panels[id]();
  }

  // Keep the current list and date on this history entry so Back from a
  // lesson or retry returns to the same place, even on a long mobile page.
  function rememberView(link) {
    const panel = link?.closest('.progress-panel')?.id;
    const progress = {pages, selectedDay, panel, href: link?.hash};
    try { history.replaceState({progress}, ''); } catch { /* Local file viewer. */ }
  }

  function selectDay(day) {
    selectedDay = day;
    pages['study-history'] = 0;
    const selector = $('#history-date');
    selector.value = day || '';
    paint('study-history');
    rememberView();
    $('#announcement').textContent = selector.selectedOptions[0].text;
  }

  function render(filter = '', refresh = false) {
    const selector = $('#progress-course');
    selector.value = courses.has(filter) || filter === 'ap-physics' ? filter : '';
    const view = !refresh && history.state?.progress;
    if (!refresh) {
      for (const id of Object.keys(panels)) pages[id] = view?.pages?.[id] || 0;
      selectedDay = view?.selectedDay || null;
    }
    const today = new Date();
    week = Array.from({length: 7}, (_, i) =>
      new Date(today.getFullYear(), today.getMonth(), today.getDate() - 6 + i));
    data = summarize(savedWork(), selector.value);
    const dates = new Map();
    for (const {at} of data.history) dates.set(dateOf(at), at);
    if (!dates.has(selectedDay)) selectedDay = null;
    const dateFilter = $('#history-date');
    dateFilter.replaceChildren(new Option('All dates', ''));
    for (const [day, at] of dates) dateFilter.add(new Option(at ? longDate.format(at) : 'Undated work', day));
    dateFilter.value = selectedDay || '';
    dateFilter.hidden = dates.size < 2;
    stats();
    for (const id of Object.keys(panels)) paint(id);
    if (view?.panel && Object.hasOwn(panels, view.panel)) {
      const panel = document.getElementById(view.panel);
      const link = [...panel.querySelectorAll('a')].find(a => a.hash === view.href);
      const details = link?.closest('details');
      if (details) details.open = true;
      link?.focus({preventScroll: true});
      (link || panel).scrollIntoView({block: 'center'});
    }
  }

  function init() {
    indexCourses();
    const selector = $('#progress-course');
    selector.add(new Option('AP Physics', 'ap-physics'));
    for (const {id, name} of courses.values()) {
      selector.add(new Option(id === 'electricity' ? 'AP Physics C: E&M' : name, id));
    }
    selector.onchange = () => {
      const route = '#progress' + (selector.value ? '/' + selector.value : '');
      try { history.replaceState(null, '', route); } catch { /* Local file viewer. */ }
      render(selector.value);
      $('#announcement').textContent = selector.selectedOptions[0].text + ' · ' +
        plural(data.lessons.length, 'completed lesson') + ' · ' + plural(data.scored, 'graded question');
    };
    $('#history-date').onchange = event => selectDay(event.target.value || null);
    $('#progress').addEventListener('click', event => {
      const link = event.target.closest('a');
      if (link && !event.metaKey && !event.ctrlKey) rememberView(link);
      const button = event.target.closest('button');
      if (!button) return;
      const {step, day, jump} = button.dataset;
      if (jump) {
        const target = document.getElementById(jump);
        const heading = target.querySelector('h2');
        heading.tabIndex = -1;
        heading.focus({preventScroll: true});
        target.scrollIntoView({block: 'start'});
        return;
      }
      const panel = button.closest('.progress-panel');
      const id = panel.id;
      if (step) {
        pages[id] += Number(step);
        paint(id);
        rememberView();
        const same = panel.querySelector('[data-step="' + step + '"]:enabled');
        (same || panel.querySelector('[data-step]:enabled')).focus({preventScroll: true});
        $('#announcement').textContent = panel.querySelector('h2').textContent + ' · ' +
          panel.querySelector('.progress-pages span').textContent;
        if (panel.getBoundingClientRect().top < 0) panel.scrollIntoView({block: 'start'});
      } else {
        const key = day !== undefined ? dateOf(week[+day]) : null;
        selectDay(key === selectedDay ? null : key);
        const next = day !== undefined ? panel.querySelector('[data-day="' + day + '"]') :
          panel.querySelector('#history-date:not([hidden]), [data-day]:enabled');
        next?.focus({preventScroll: true});
      }
    });
    window.addEventListener('focus', () => {
      if (!$('#progress').hidden && week && dateOf(week[6]) !== dateOf(Date.now())) render(selector.value, true);
    });
    let frame;
    window.addEventListener('storage', event => {
      if ($('#progress').hidden && $('#home').hidden) return;
      if ($('#home').hidden && event.key === 'physics-hub:recent') return;
      if (event.key && !/^physics-hub:(recent$|history:|practice:|lessons$|fundamentals:completed-|feynman:(read|attempted)-)/.test(event.key)) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!$('#home').hidden) home();
        if (!$('#progress').hidden) render(selector.value, true);
      });
    });
  }

  return {init, render, home, visit, record, lesson, selfCheck, category, mergeHistory};
})();
