'use strict';

// A backup is plain JSON. Only recognized study records can cross the file
// boundary. Preferences and unrelated browser storage stay on this device.
(() => {
  const format = 'physics-hub-backup';
  const version = 1;
  const maxBytes = 16 * 1024 * 1024;
  const picker = $('#backup-file');
  const dialog = $('#backup-preview');
  const status = $('#backup-status');
  const useAnswers = $('#backup-answers');
  const usePositions = $('#backup-positions');
  const confirm = $('#confirm-import');
  let pending;

  const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const fields = (value, allowed) => object(value) && Object.keys(value).every(key => allowed.includes(key));
  const list = (value, valid) => Array.isArray(value) && value.every(id => typeof id === 'string' && valid(id));

  function knownBookmark(key) {
    if (typeof key !== 'string') return false;
    if (items.has(key)) return true;
    const match = /^fl-([123]-\d{2})-(.+)$/.exec(key);
    return match && window.Feynman?.validQuestion(match[1], match[2]);
  }

  function fundamentals(name, value) {
    if (name === 'last') {
      if (!fields(value, ['n', 'id', 'focused', 'at'])) return;
      const {n, id, focused, at} = value;
      if (!Number.isInteger(n) || typeof id !== 'string') return;
      const item = items.get('fo-' + n + '-' + id);
      if (!item || !(item.exercise || /^l\d+$/.test(id))) return;
      if (focused !== undefined && typeof focused !== 'boolean') return;
      if (at !== undefined && (typeof at !== 'string' || !/^\w{0,64}$/.test(at))) return;
      return 'positions';
    }
    const match = /^(completed|return)-([1-9]\d?)$/.exec(name);
    if (!match || !physicsVolumes[+match[2] - 1]) return;
    const exercise = id => items.get('fo-' + match[2] + '-' + id)?.exercise;
    if (match[1] === 'return') return typeof value === 'string' && exercise(value) && 'positions';
    if (list(value, exercise)) return 'exercises';
  }

  function feynman(name, value) {
    if (!window.Feynman) return;
    const match = /^(read|attempted|lesson|question|position|work)-([123]-\d{2})(?:-(.+))?$/.exec(name);
    const key = name === 'recent' ? value?.key : match?.[2];
    if (typeof key !== 'string' || !Object.hasOwn(FeynmanCatalog, key)) return;
    const chapter = FeynmanCatalog[key];
    const lesson = id => chapter.lessons.some(([slug]) => slug === id);
    const question = id => Feynman.validQuestion(key, id);
    const type = match?.[1];
    if (type === 'work') {
      const id = match[3];
      if (!question(id) || typeof value !== 'string' || !value.length || value.length > 24000) return;
      if (id.startsWith('MCQ') && !/^[A-D]$/.test(value)) return;
      return 'answers';
    }
    if (match?.[3]) return;
    if (type === 'read') return list(value, id => /^\d+$/.test(id) && lesson(id)) && 'sections';
    if (type === 'attempted') return list(value, question) && 'reviewed';
    if (type === 'lesson') return (value === 'start' || lesson(value)) && 'positions';
    if (type === 'question') return question(value) && 'positions';

    // Resume links must point to an actual lesson or question in this chapter.
    if (!fields(value, type === 'position' ? ['path', 'label'] : ['key', 'path', 'label'])) return;
    const {path, label} = value;
    if (typeof path !== 'string' || typeof label !== 'string' || label.length > 200) return;
    const root = '#feynman/' + key.split('-').map(Number).join('/');
    const lessons = root + '/lesson/';
    const questions = root + '/practice/';
    if (path === root || (path.startsWith(lessons) && lesson(path.slice(lessons.length))) ||
        (path.startsWith(questions) && question(path.slice(questions.length)))) return 'positions';
  }

  function category(name, value) {
    if (name === 'recent' || name === 'lessons' || name.startsWith('history:')) return StudyProgress.category(name, value);
    const [course, key, extra] = name.split(':');
    if (!key || extra !== undefined) return;
    if (course === 'practice' && Object.hasOwn(AP_TOPICS, key) &&
        (value === 'complete' || value === 'retry')) return 'practice';
    if (course === 'fundamentals') return fundamentals(key, value);
    if (course === 'feynman') return feynman(key, value);
  }

  function message(text, error = false) {
    status.classList.toggle('error', error);
    status.textContent = text;
  }

  $('#export-backup').addEventListener('click', () => {
    const bookmarks = [...readBookmarks()].filter(knownBookmark);
    const progress = {};
    for (const name of [...studyStore.names()].sort()) {
      if (name !== 'recent' && name !== 'lessons' && !/^(practice|fundamentals|feynman|history):/.test(name)) continue;
      const value = studyStore.read(name);
      if (category(name, value)) progress[name] = value;
    }
    const exportedAt = new Date().toISOString();
    const data = {format, version, exportedAt, bookmarks, progress};
    const file = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = 'physics-hub-' + exportedAt.slice(0, 10) + '.json';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    message('Backup download started. Keep the JSON file private, as it can include your written answers.');
  });

  const labels = {
    bookmarks: 'Bookmarks', lessons: 'AP and Fundamentals lessons completed',
    history: 'Study history entries', practice: 'AP practice results', exercises: 'Fundamentals exercises completed',
    sections: 'Feynman sections read', reviewed: 'Feynman questions reviewed', answers: 'Saved answers',
    positions: 'Study positions'
  };

  function inspect(data) {
    if (!object(data) || data.format !== format) throw new Error('Choose a Physics Hub backup exported from Bookmarks.');
    if (data.version !== version) throw new Error('This backup version is not supported by this copy of Physics Hub.');
    const invalid = 'This backup contains invalid study data. Choose another backup.';
    if (typeof data.exportedAt !== 'string' || !Number.isFinite(Date.parse(data.exportedAt)) ||
        !Array.isArray(data.bookmarks) || !data.bookmarks.every(knownBookmark) || !object(data.progress)) {
      throw new Error(invalid);
    }
    data.bookmarks = [...new Set(data.bookmarks)];
    const counts = {bookmarks: data.bookmarks.length};
    for (const [name, value] of Object.entries(data.progress)) {
      const group = category(name, value);
      if (!group) throw new Error(invalid);
      if (group === 'history') data.progress[name] = StudyProgress.mergeHistory([], value);
      else if (Array.isArray(value)) data.progress[name] = [...new Set(value)];
      counts[group] = (counts[group] || 0) + (Array.isArray(value) ? data.progress[name].length : 1);
    }
    return counts;
  }

  // Read current values again on confirmation, in case another tab changed
  // progress while the preview was open. Never downgrade a completed question.
  function planImport(data) {
    const changes = new Map();
    const conflicts = {answers: new Map(), positions: new Map()};
    const bookmarks = readBookmarks();
    const before = bookmarks.size;
    for (const key of data.bookmarks) bookmarks.add(key);
    if (bookmarks.size > before) changes.set('bookmarks', [...bookmarks]);
    for (const [name, value] of Object.entries(data.progress)) {
      const current = studyStore.read(name);
      if (name.startsWith('history:')) {
        const events = Array.isArray(current) ? current : [];
        const merged = StudyProgress.mergeHistory(events, value);
        if (merged.length > events.length) changes.set(name, merged);
      } else if (Array.isArray(value)) {
        const combined = new Set(Array.isArray(current) ? current : []);
        const size = combined.size;
        for (const id of value) combined.add(id);
        if (combined.size > size) changes.set(name, [...combined]);
      } else if (name.startsWith('practice:')) {
        if (current !== 'complete' && current !== value) changes.set(name, value);
      } else if (current === null) {
        changes.set(name, value);
      } else if (JSON.stringify(current) !== JSON.stringify(value)) {
        conflicts[category(name, value)].set(name, JSON.stringify(current));
      }
    }
    return {changes, conflicts};
  }

  function reviewOptions(data, {changes, conflicts}) {
    pending = {data, conflicts};
    useAnswers.checked = usePositions.checked = false;
    const adding = changes.size > 0;
    $('#backup-policy').textContent = adding ?
      'We’ll skip duplicate bookmarks and keep your completed work.' :
      'Everything else is already saved here. Choose what to replace.';
    const answers = conflicts.answers.size;
    useAnswers.parentElement.hidden = !answers;
    useAnswers.nextElementSibling.textContent = answers === 1 ?
      'Replace 1 saved answer with the one in this file' :
      'Replace ' + answers.toLocaleString() + ' saved answers with those in this file';
    usePositions.parentElement.hidden = !conflicts.positions.size;
    function update() {
      confirm.disabled = !adding && !useAnswers.checked && !usePositions.checked;
    }
    useAnswers.onchange = usePositions.onchange = update;
    update();
    dialog.querySelector('.backup-body').scrollTop = 0;
  }

  function preview(data, filename, counts) {
    const plan = planImport(data);
    if (!plan.changes.size && !plan.conflicts.answers.size && !plan.conflicts.positions.size) {
      message(Object.values(counts).some(Boolean) ? 'Everything in this backup is already saved here.' :
        'This backup has no bookmarks or progress to import.');
      return;
    }
    reviewOptions(data, plan);
    const date = new Date(data.exportedAt).toLocaleString(undefined, {dateStyle: 'medium', timeStyle: 'short'});
    $('#backup-source').textContent = filename + ' · ' + date;
    const contents = $('#backup-contents');
    contents.replaceChildren();
    for (const [key, label] of Object.entries(labels)) {
      if (!counts[key]) continue;
      const term = document.createElement('dt');
      const count = document.createElement('dd');
      term.textContent = label;
      count.textContent = key === 'positions' ? 'Yes' : counts[key].toLocaleString();
      contents.append(term, count);
    }
    $('#backup-error').textContent = '';
    openDialog(dialog);
  }

  $('#import-backup').addEventListener('click', () => picker.click());
  picker.addEventListener('change', async () => {
    const file = picker.files[0];
    if (!file) return;
    picker.value = '';
    message('');
    if (file.size > maxBytes) return message('This file is too large. Choose a backup smaller than 16 MB.', true);
    let data;
    try { data = JSON.parse(await file.text()); }
    catch { return message('Couldn’t read this file. Choose a valid Physics Hub JSON backup.', true); }
    if ($('#bookmarks').hidden || $('dialog[open]')) return;
    try { preview(data, file.name, inspect(data)); }
    catch (error) { message(error.message + ' No changes were made.', true); }
  });
  $('#cancel-import').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    pending = null;
    useAnswers.onchange = usePositions.onchange = null;
  });
  confirm.addEventListener('click', () => {
    if (!pending) return;
    const {data, conflicts} = pending;
    const plan = planImport(data);
    const replacements = [];
    // Replacements apply only to the exact versions reviewed in this dialog.
    for (const [group, control] of [['answers', useAnswers], ['positions', usePositions]]) {
      if (!control.checked) continue;
      for (const [name, current] of plan.conflicts[group]) {
        if (conflicts[group].get(name) !== current) {
          reviewOptions(data, plan);
          $('#backup-error').textContent = 'Saved work changed in another tab. Review your choices again.';
          return;
        }
        replacements.push(name);
      }
    }
    for (const name of replacements) plan.changes.set(name, data.progress[name]);
    let persisted;
    try { persisted = studyStore.importChanges(plan.changes); }
    catch {
      $('#backup-error').textContent = 'Couldn’t save the backup. Check available browser storage and try again.';
      return;
    }
    saved = readBookmarks();
    APStudy.refreshProgress();
    renderBookmarks();
    dialog.close();
    message(persisted ? 'Backup imported. Your bookmarks and progress are ready.' :
      'Imported for this tab only. Export your work before reloading or closing this tab.');
  });
})();
