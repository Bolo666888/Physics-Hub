// Run with Node, Playwright and Chrome from the website root. Each profile
// belongs to the test, so none of these attempts enter the student's history.
'use strict';
const assert = require('node:assert/strict');
const {existsSync, readFileSync} = require('node:fs');
const {resolve} = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const base = process.env.PHYSICS_URL || pathToFileURL(resolve('index.html')).href;
const mac = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const errors = [];

async function open(browser, width = 1280) {
  const page = await browser.newPage({viewport: {width, height: 800}, timezoneId: 'America/Los_Angeles'});
  page.setDefaultTimeout(base.startsWith('https:') ? 30000 : 9000);
  page.on('pageerror', error => errors.push(error.message));
  return page;
}
async function visit(page, route, selector) {
  await page.goto(base + '#' + route);
  // On a same-document navigation WebKit can still show the previous
  // reader's controls until the hashchange handler has run.
  const [section, course, unit, mode, id] = route.split('?')[0].split('/');
  if (section === 'ap-physics' && mode === 'practice') {
    await page.waitForSelector('.sheet img[src$="/' + id + '-q.webp"]', {state:'attached'});
  }
  const root = section === 'ap-physics' && course && unit ? 'ap-study' : section;
  await page.waitForSelector('#' + root + ' ' + selector);
}
async function dashboard(page) {
  if (await page.locator('.menu-trigger').isVisible()) await page.click('.menu-trigger');
  await page.click('#navigation a[href="#progress"]');
  await page.waitForSelector('#progress .progress-stats dd');
}
async function stats(page, accuracy, completed, questions, days) {
  await page.waitForSelector('#progress .progress-stats strong');
  const values = await page.locator('.progress-stats strong').allTextContents();
  assert.deepEqual(values, [accuracy, completed, questions, days].map(String));
  assert(await page.locator('#navigation a[href="#progress"][aria-current="page"]').count());
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
}
async function apAnswer(page, letter) {
  await page.click('.answers input[value="' + letter + '"]');
  await page.click('.check-answer');
}
async function exportData(page) {
  await visit(page, 'bookmarks', '#export-backup');
  const [download] = await Promise.all([page.waitForEvent('download'), page.click('#export-backup')]);
  return JSON.parse(readFileSync(await download.path(), 'utf8'));
}
async function importData(page, data) {
  await page.setInputFiles('#backup-file', {name: 'backup.json', mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(data))});
}

async function lessons(browser) {
  const page = await open(browser);
  const loads = [];
  page.on('request', req => {
    if (/\/(?:ap\/bank\/(?:mc\/|em\/)?\d+|feynman\/courses|fundamentals\/chapters)\//.test(req.url())) loads.push(req.url());
  });
  await visit(page, 'home', '.cards');
  await page.click('.search-trigger');
  for (const query of ['progress', 'accuracy', 'completed lessons', 'weak areas', 'study history']) {
    await page.fill('#query', query);
    assert.equal(await page.getAttribute('#results a', 'href'), '#progress', query);
  }
  await page.press('#query', 'Enter');
  await page.waitForSelector('#progress .progress-stats dd');
  await stats(page, '—', 0, 0, 0);
  assert.equal(await page.locator('.progress-start a').count(), 3);
  assert.deepEqual(loads, []);
  for (const [route, button] of [
    ['ap-physics/physics-1/1/1', '.mark-lesson'],
    ['fundamentals/2/l4', '.mark-lesson'],
    ['feynman/1/1/lesson/2', '.fl-mark']
  ]) {
    await visit(page, route, button);
    assert.equal(await page.getAttribute(button, 'aria-pressed'), 'false');
    await page.click(button);
    assert.equal(await page.getAttribute(button, 'aria-pressed'), 'true');
    await page.reload();
    await page.waitForSelector(button + '[aria-pressed="true"]');
    if (button === '.mark-lesson') assert.equal(await page.locator('.lesson-done[aria-current]').count(), 1);
  }
  await page.click('.lesson-progress a');
  await stats(page, '—', 3, 0, 1);
  assert.equal(await page.locator('#completed-lessons .progress-done').count(), 3);
  assert.equal(await page.locator('.progress-event').count(), 3, 'Reloading should not inflate history');
  for (const [id, total] of [['ap-physics',184], ['physics-1',50], ['fundamentals',268], ['feynman',702]]) {
    await page.selectOption('#progress-course', id);
    await stats(page, '—', 1, 0, 1);
    assert.equal(await page.textContent('[data-stat="lessons"] dd span'), 'of ' + total + ' lessons');
    assert(page.url().endsWith('#progress/' + id));
  }
  await page.selectOption('#progress-course', 'fundamentals');
  await page.reload();
  assert.equal(await page.inputValue('#progress-course'), 'fundamentals');
  await page.click('.progress-done');
  await page.click('.mark-lesson');
  await dashboard(page);
  await stats(page, '—', 2, 0, 1);
  assert.equal(await page.locator('.progress-done[href="#fundamentals/2/l4"]').count(), 0);
  assert(await page.locator('.progress-event[href="#fundamentals/2/l4"]').first().isVisible());
  await page.close();
  console.log('Empty state, lazy loading, course filters and reversible lesson completion passed');
}

async function practice(browser) {
  const page = await open(browser);
  await visit(page, 'ap-physics/physics-1/1/practice/b1-1', '.answers');
  await apAnswer(page, 'B');
  await page.click('.check-answer');
  await page.click('.reveal');
  await dashboard(page);
  await stats(page, '0%', 0, 1, 1);
  assert.equal(await page.locator('.progress-event').count(), 1);
  assert.equal(await page.getAttribute('.progress-topic', 'href'), '#ap-physics/physics-1/1/2');
  await page.click('#weak-areas a[href*="/practice/"]');
  await page.waitForSelector('.answers');
  assert(page.url().includes('/practice/b1-1'));
  assert.equal(await page.locator('.answers input:checked').count(), 0);
  assert(await page.locator('#explanation').isHidden());
  await apAnswer(page, 'A');
  await dashboard(page);
  await stats(page, '100%', 0, 1, 1);
  assert.equal(await page.locator('.progress-weak').count(), 0);
  await visit(page, 'ap-physics/physics-1/1/practice/b1-1', '.answers');
  await apAnswer(page, 'C');
  assert.equal(await page.getAttribute('.question-mark', 'data-mark'), 'complete', 'AP preserves successful completions');
  await visit(page, 'ap-physics/physics-1/1/practice/b1-2', '.answers');
  await apAnswer(page, 'A');
  await dashboard(page);
  await stats(page, '50%', 0, 2, 1);
  assert.equal(await page.locator('.progress-topic').count(), 1);
  assert.match(await page.textContent('.progress-score'), /1 \/ 2/);
  await visit(page, 'ap-physics/electricity/8/practice/eem-6', '.answers');
  await apAnswer(page, 'A');
  await dashboard(page);
  await stats(page, '33%', 0, 3, 1);
  assert.equal(await page.locator('#weak-areas a[href*="/practice/eem-6"]').count(), 1);
  await visit(page, 'ap-physics/electricity/8/practice/bem8a-108', '.answers');
  await apAnswer(page, 'C');
  await dashboard(page);
  await stats(page, '67%', 0, 3, 1);
  await page.selectOption('#progress-course', 'electricity');
  await stats(page, '100%', 0, 1, 1);
  await visit(page, 'ap-physics/physics-1/1/practice/b1-53', '.reveal');
  await page.click('.reveal');
  await page.click('.self-grade [data-mark="retry"]');
  await dashboard(page);
  await stats(page, '50%', 0, 4, 1);
  await page.click('#weak-areas a[href*="/practice/b1-53"]');
  await page.click('.reveal');
  await page.click('.self-grade [data-mark="complete"]');
  await dashboard(page);
  await stats(page, '75%', 0, 4, 1);
  await visit(page, 'ap-physics/physics-1/1/practice/b1-53', '.reveal');
  await page.click('.reveal');
  await page.click('.self-grade [data-mark="complete"]');
  await dashboard(page);
  await stats(page, '67%', 0, 4, 1);
  await page.close();
  console.log('AP accuracy, topic counts, repeated questions, retries and self-assessment passed');
}

async function topicContext(browser) {
  const page = await open(browser);
  const route = 'ap-physics/physics-1/1/practice/b1-1?category=1.3';
  await visit(page, route, '.answers');
  await apAnswer(page, 'B');
  await dashboard(page);
  await stats(page, '0%', 0, 1, 1);
  assert.equal(await page.getAttribute('.progress-topic', 'href'), '#ap-physics/physics-1/1/3');
  assert.equal(await page.getAttribute('.progress-event', 'href'), '#' + route);
  assert.equal(await page.getAttribute('.progress-miss a', 'href'), '#' + route);
  await page.click('.progress-event');
  await page.waitForSelector('.answers');
  assert.equal(await page.inputValue('#filters [name="category"]'), '1.3');
  await apAnswer(page, 'A');
  // A unit 4 review of a unit 3 problem should open the right worksheet
  // without applying a filter that belongs to a different unit.
  await visit(page, 'ap-physics/physics-1/4/practice/b4-1', '.answers');
  await apAnswer(page, 'A');
  await dashboard(page);
  await stats(page, '50%', 0, 2, 1);
  assert.equal(await page.getAttribute('.progress-weak a', 'href'), '#ap-physics/physics-1/3/1');
  assert.equal(await page.getAttribute('.progress-miss a', 'href'), '#ap-physics/physics-1/4/practice/b4-1');
  await visit(page, 'ap-physics/physics-1/3/practice/b3-100', '.answers');
  await apAnswer(page, 'D');
  await dashboard(page);
  await stats(page, '100%', 0, 2, 1);
  assert.equal(await page.locator('.progress-weak').count(), 0);
  await page.close();
  console.log('AP topic selection and cross-unit review history passed');
}

async function writtenAndHistory(browser) {
  const page = await open(browser, 375);
  // Two local study days on the same UTC date, just minutes apart.
  await page.clock.setFixedTime(new Date('2026-03-08T07:58:00Z'));
  await visit(page, 'fundamentals/1/p13', '#fo-mark');
  await page.click('#fo-mark');
  await page.click('#fo-reveal');
  await dashboard(page);
  await stats(page, '—', 0, 1, 1);
  await visit(page, 'fundamentals/1/p13', '#fo-reveal');
  await page.click('#fo-reveal');
  await page.click('.progress-check button[value="wrong"]');
  await dashboard(page);
  await stats(page, '0%', 0, 1, 1);
  assert.equal(await page.getAttribute('.progress-topic', 'href'), '#fundamentals/1/l2');
  await page.click('#weak-areas a[href="#fundamentals/1/p13"]');
  await page.click('#fo-reveal');
  assert.equal(await page.getAttribute('.progress-check [value="wrong"]', 'aria-pressed'), 'true');
  await page.click('.progress-check button[value="right"]');
  await page.clock.setFixedTime(new Date('2026-03-08T08:02:00Z'));
  await visit(page, 'feynman/1/1/practice/MCQ-01', '.fl-question');
  await page.click('.fl-solution .fl-toggle');
  await page.waitForSelector('.fl-solution .fl-panel');
  await dashboard(page);
  await stats(page, '100%', 0, 2, 2);
  await visit(page, 'feynman/1/1/practice/MCQ-01', '.fl-question');
  await page.click('.fl-choices label:has(input[value="A"])');
  await page.click('.fl-solution .fl-toggle');
  await page.waitForSelector('.fl-feedback');
  await dashboard(page);
  await stats(page, '50%', 0, 2, 2);
  assert.equal(await page.getAttribute('.progress-weak a', 'href'), '#feynman/1/1/lesson/2');
  await page.click('#weak-areas a[href*="/practice/MCQ-01"]');
  await page.click('.fl-choices label:has(input[value="C"])');
  await page.click('.fl-solution .fl-toggle');
  await page.waitForSelector('.fl-feedback');
  await visit(page, 'feynman/1/1/practice/FRQ-01', '.fl-work');
  await page.fill('.fl-work textarea', 'Private draft');
  await page.click('.fl-solution .fl-toggle');
  await page.click('.progress-check [value="wrong"]');
  await dashboard(page);
  await stats(page, '67%', 0, 3, 2);
  assert(!(await page.textContent('#progress')).includes('Private draft'));
  assert.equal(await page.locator('.progress-week button:enabled').count(), 2);
  await page.click('.progress-week [data-day="5"]');
  assert.equal(await page.locator('.progress-event[href^="#feynman"]').count(), 0);
  assert.match(await page.textContent('#study-history'), /Yesterday/);
  await page.click('[data-all-days]');
  assert.match(await page.textContent('#study-history'), /Today/);
  await page.selectOption('#history-date', {label:'Mar 7, 2026'});
  assert.equal(await page.locator('.progress-event[href^="#feynman"]').count(), 0);
  assert.equal(await page.getAttribute('[data-day="5"]', 'aria-pressed'), 'true');
  await page.selectOption('#progress-course', 'feynman');
  await stats(page, '50%', 0, 2, 1);
  await page.click('.theme-toggle');
  await page.reload();
  await stats(page, '50%', 0, 2, 1);
  assert.equal(await page.getAttribute('html','data-theme'), 'dark');
  const file = await exportData(page);
  assert.equal(file.progress['history:fo-1-p13'].at(-1).action, 'right');
  assert.equal(file.progress['history:fl-1-01-MCQ-01'].at(-1).action, 'correct');
  await page.close();
  console.log('Fundamentals and Feynman, ungraded reviews, mobile, night mode and local calendar dates passed');
  return file;
}

async function backups(browser, file) {
  const page = await open(browser, 320);
  await visit(page, 'bookmarks', '#import-backup');
  const previous = {format: file.format, version: 1, exportedAt: file.exportedAt, bookmarks: [], progress: {
    'practice:b1-1': 'complete', 'practice:b1-2': 'retry', 'practice:b1-53': 'retry',
    'fundamentals:completed-1': ['p1'], 'feynman:read-1-01': ['2'], 'feynman:attempted-1-01': ['MCQ-02']
  }};
  await importData(page, previous);
  await page.click('#confirm-import');
  await dashboard(page);
  await stats(page, '50%', 1, 5, 0);
  assert.match(await page.textContent('#study-history'), /Date unknown/);
  assert.equal(await page.locator('.progress-event time').count(), 0);
  assert.equal(await page.locator('.progress-weak').count(), 2);
  await visit(page, 'bookmarks', '#import-backup');
  for (const invalid of [
    {lessons: ['fo-1-p1']}, {lessons: ['physics-1/1/99']},
    {'history:b1-1': [{at: 1, action: 'correct', topic: 'fo-1-l1'}]},
    {'history:fl-1-01-MCQ-99': [{at: 1, action: 'opened'}]},
    {'history:fo-1-p13': [{at: 1, action: 'right', topic: 'fo-2-l1'}]},
    {'history:fo-1-l1': [{at: -1, action: 'completed'}]},
    {'history:fo-1-l1': [{at: 1, action: 'completed', answer: 'text'}]}
  ]) {
    await importData(page, {...file, progress: invalid});
    await page.waitForSelector('#backup-status.error:not(:empty)');
    assert(await page.locator('#backup-preview').isHidden());
  }
  const key = 'history:fo-1-p13';
  const newer = {at: Date.parse('2026-03-10T12:00:00Z'), action: 'wrong', topic: 'fo-1-l2'};
  await page.evaluate(({key, newer}) => studyStore.write(key, [newer]), {key, newer});
  await importData(page, file);
  await page.waitForSelector('#backup-preview[open]');
  assert.match(await page.textContent('#backup-contents'), /Study history/);
  await page.click('#confirm-import');
  const merged = await exportData(page);
  assert.deepEqual(merged.progress[key], [...file.progress[key], newer]);
  await importData(page, file);
  await page.waitForSelector('#backup-status:has-text("already saved")');
  await dashboard(page);
  await stats(page, '40%', 1, 8, 3);
  await page.selectOption('#progress-course', 'fundamentals');
  await stats(page, '0%', 0, 2, 2);
  await page.close();
  console.log('Undated work, backup validation, duplicate imports and chronological merging passed');
}

async function navigation(browser) {
  const page = await open(browser, 390);
  await visit(page, 'home', '.cards');
  await page.evaluate(() => {
    const ids = ['b1-1', 'b1-2'];
    const topics = new Set(['1.2']);
    for (const unit of AP_COURSES['physics-1'].units) {
      for (const id of unit.questions) {
        const topic = AP_TOPICS[id][0];
        if (topics.size < 7 && !topics.has(topic) && APStudy.question(id).kind === 'MCQ') {
          ids.push(id);
          topics.add(topic);
        }
      }
    }
    ids.forEach((id, i) => {
      const at = new Date(2025, 0, i + 1, 14).getTime();
      const topic = 'physics-1/' + AP_TOPICS[id][0].replace('.', '/');
      studyStore.write('history:' + id, [{at, action:'incorrect', topic}]);
    });
    studyStore.write('lessons', [...topics].map(t => 'physics-1/' + t.replace('.', '/')));
  });
  await dashboard(page);
  await stats(page, '0%', 7, 8, 8);
  for (const id of ['completed-lessons','study-history','topic-accuracy','weak-areas']) {
    await page.click('[data-jump="' + id + '"]');
    assert(await page.locator('#' + id + ' h2:focus').count());
    const panel = page.locator('#' + id);
    const first = await panel.locator('.progress-list a').first().getAttribute('href');
    await panel.locator('[data-step="1"]').click();
    assert.notEqual(await panel.locator('.progress-list a').first().getAttribute('href'), first);
    await panel.locator('[data-step="-1"]').click();
    assert.equal(await panel.locator('.progress-list a').first().getAttribute('href'), first);
  }
  await page.selectOption('#history-date', {label:'Jan 2, 2025'});
  assert.equal(await page.locator('.progress-event').count(), 1);
  assert.match(await page.getAttribute('.progress-event', 'href'), /practice\/b1-2/);
  await page.click('#completed-lessons [data-step="1"]');
  await page.click('.progress-event');
  await page.waitForSelector('.answers');
  await page.goBack();
  await page.waitForSelector('#progress .progress-event:focus');
  assert.equal(await page.textContent('#history-date option:checked'), 'Jan 2, 2025');
  assert.equal(await page.locator('.progress-event').count(), 1);
  assert.equal(await page.textContent('#completed-lessons .progress-pages span'), '5–7 of 7');
  assert(await page.locator('.progress-event').evaluate(el => {
    const rect = el.getBoundingClientRect();
    return rect.top >= 0 && rect.bottom <= innerHeight;
  }));
  await page.selectOption('#history-date', {label:'Undated work'});
  assert.equal(await page.locator('.progress-event time').count(), 0);
  await page.click('.progress-weak summary');
  assert.equal(await page.locator('.progress-weak details[open] .progress-miss').count(), 2);
  await page.click('#weak-areas a[href*="/practice/b1-2"]');
  await page.waitForSelector('.answers');
  assert(page.url().endsWith('/b1-2?category=1.2'));
  assert(await page.locator('#explanation').isHidden());
  await page.goBack();
  await page.waitForSelector('.progress-weak details[open] a:focus');
  assert.equal(await page.textContent('#history-date option:checked'), 'Undated work');
  await page.close();
  console.log('Panel shortcuts, pagination, older dates, missed questions and Back navigation passed');
}

async function tabs(browser) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const reader = await context.newPage();
  page.setDefaultTimeout(6000);
  reader.setDefaultTimeout(6000);
  await visit(page, 'progress', '.progress-stats dd');
  await visit(reader, 'ap-physics/mechanics/1/1', '.mark-lesson');
  await reader.click('.mark-lesson');
  await page.waitForSelector('.progress-done');
  await stats(page, '—', 1, 0, 1);
  await reader.click('.mark-lesson');
  await page.waitForSelector('.progress-done', {state:'detached'});
  await stats(page, '—', 0, 0, 1);
  await context.close();

  const blocked = await open(browser, 320);
  await blocked.addInitScript(() => Object.defineProperty(window, 'localStorage', {
    get() { throw new DOMException('Storage unavailable', 'SecurityError'); }
  }));
  await visit(blocked, 'ap-physics/physics-1/1/2', '.mark-lesson');
  await blocked.click('.mark-lesson');
  await visit(blocked, 'ap-physics/physics-1/1/practice/b1-1', '.answers');
  await apAnswer(blocked, 'A');
  await dashboard(blocked);
  await stats(blocked, '100%', 1, 1, 1);
  assert.match(await blocked.textContent('#progress-warning'), /unavailable/);
  const file = await exportData(blocked);
  assert.deepEqual(file.progress.lessons, ['physics-1/1/2']);
  assert.equal(file.progress['history:b1-1'][0].action, 'correct');
  await blocked.close();
  console.log('Live updates from another tab and tab-only storage with export passed');
}

(async () => {
  const executablePath = process.env.CHROME_PATH || (existsSync(mac) ? mac : undefined);
  const browser = await chromium.launch({executablePath});
  try {
    await lessons(browser);
    await practice(browser);
    await topicContext(browser);
    const file = await writtenAndHistory(browser);
    await backups(browser, file);
    await navigation(browser);
    await tabs(browser);
    assert.deepEqual(errors, []);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
