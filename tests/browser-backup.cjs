// Exercise real file downloads and imports between isolated browser profiles.
'use strict';
const assert = require('node:assert/strict');
const { existsSync, readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const base = process.env.PHYSICS_URL || pathToFileURL(resolve('index.html')).href;
const mac = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const errors = [];
const draft = 'Δx = v₀t + ½at²\nCheck <strong>units</strong> & signs. 速度';
const storage = page => page.evaluate(() => Object.fromEntries(Object.entries(localStorage)));

async function open(browser, width = 1280) {
  const page = await browser.newPage({ viewport: {width, height: 740}, acceptDownloads: true });
  page.setDefaultTimeout(base.startsWith('https:') ? 30000 : 7500);
  page.on('pageerror', err => errors.push(err.message));
  page.on('request', req => {
    const url = new URL(req.url());
    if (req.method() !== 'GET' || (url.protocol !== 'data:' && url.origin !== new URL(base).origin)) {
      errors.push(req.method() + ' ' + req.url());
    }
  });
  return page;
}
async function visit(page, hash, selector) {
  await page.goto(base + '#' + hash);
  await page.waitForSelector(selector);
}
async function download(page) {
  const [file] = await Promise.all([page.waitForEvent('download'), page.click('#export-backup')]);
  assert.match(file.suggestedFilename(), /^physics-hub-.*\.json$/);
  return JSON.parse(readFileSync(await file.path(), 'utf8'));
}
async function choose(page, data, name = 'backup.json') {
  const [picker] = await Promise.all([page.waitForEvent('filechooser'), page.click('#import-backup')]);
  const buffer = Buffer.from(typeof data === 'string' ? data : JSON.stringify(data));
  await picker.setFiles({ name, mimeType: 'application/json', buffer });
}
async function preview(page, data) {
  await choose(page, data);
  await page.waitForSelector('#backup-preview[open]');
  assert(await page.evaluate(() => {
    const dialog = document.querySelector('#backup-preview');
    return document.documentElement.scrollWidth <= innerWidth && dialog.scrollWidth <= dialog.clientWidth &&
      document.querySelector('#confirm-import').getBoundingClientRect().bottom <= innerHeight;
  }));
}
async function accept(page) {
  await page.click('#confirm-import');
  await page.waitForSelector('#backup-preview', {state: 'hidden'});
  assert.match(await page.textContent('#backup-status'), /imported/i);
}

async function makeBackup(browser) {
  const p = await open(browser);
  await visit(p, 'ap-physics/electricity/8/practice/eem-6', '.answers');
  await p.click('.answers input[value=C]');
  await p.click('.check-answer');
  await p.click('.question-head .save');
  await visit(p, 'ap-physics/physics-1/1/practice/b1-53', '.reveal');
  await p.click('.reveal');
  await p.click('.self-grade [data-mark=retry]');
  await visit(p, 'fundamentals/1/p13', '#fo-mark');
  await p.click('#fo-mark');
  await p.click('.fo-title .save');
  await visit(p, 'fundamentals/2/l5?set=lesson&at=fall', '[data-model=fall]:focus');
  await visit(p, 'feynman/1/1/lesson/1', '.fl-mark');
  await p.click('.fl-mark');
  await visit(p, 'feynman/2/2/practice/MCQ-01', '.fl-choices');
  await p.click('.fl-choices label:has(input[value=D])');
  await p.click('.fl-solution .fl-toggle');
  await p.waitForSelector('.fl-attempt');
  await visit(p, 'feynman/2/2/practice/FRQ-06', '.fl-work textarea');
  await p.fill('.fl-work textarea', draft);
  await p.click('.fl-question .save');
  await p.click('#navigation [href="#bookmarks"]');
  await p.waitForSelector('#saved .row');
  await p.evaluate(() => {
    localStorage.setItem('unrelated', 'not study data');
    localStorage.setItem('physics-hub:theme', 'dark');
    localStorage.setItem('physics-hub:reading-mode', 'on');
    localStorage.setItem('physics-hub:feynman:other', '"not study data"');
  });
  const raw = await storage(p);
  const file = await download(p);
  assert.equal(file.version, 1);
  assert.equal(file.bookmarks.length, 3);
  assert.equal(file.progress['practice:bem8a-108'], 'complete');
  assert.equal(file.progress['practice:b1-53'], 'retry');
  assert.deepEqual(file.progress['fundamentals:completed-1'], ['p13']);
  assert.equal(file.progress['fundamentals:last'].at, 'fall');
  assert.deepEqual(file.progress['feynman:read-1-01'], ['1']);
  assert.deepEqual(file.progress['feynman:attempted-2-02'], ['MCQ-01']);
  assert.equal(file.progress['feynman:work-2-02-FRQ-06'], draft);
  assert.deepEqual(file.progress.recent.lesson, {key: 'fl-1-01-1'});
  assert.deepEqual(file.progress.recent.questions.map(q => q.key), ['fl-2-02-FRQ-06', 'fl-2-02-MCQ-01', 'fo-1-p13']);
  assert(!/not study data|reading-mode|theme/.test(JSON.stringify(file)));
  const expected = Object.fromEntries(Object.entries(raw).filter(([k]) =>
    !['unrelated', 'physics-hub:theme', 'physics-hub:reading-mode', 'physics-hub:feynman:other'].includes(k)));
  await p.close();
  return {file, expected};
}

async function transfer(browser, {file, expected}) {
  const p = await open(browser, 320);
  // Prime the AP cache before importing a mark shared by two questions.
  await visit(p, 'ap-physics/electricity/8/practice/bem8a-108', '.problem .reveal');
  await p.click('.menu-trigger');
  await p.click('#navigation [href="#bookmarks"]');
  await p.click('.theme-toggle');
  const before = await storage(p);
  await preview(p, file);
  assert.deepEqual(await storage(p), before);
  await p.keyboard.press('Escape');
  await p.waitForSelector('#backup-preview', {state: 'hidden'});
  assert.deepEqual(await storage(p), before);
  await preview(p, file);
  // Priming the AP cache also opened a question on this device.
  assert(!await p.isChecked('#backup-positions'));
  await p.check('#backup-positions');
  await accept(p);
  assert.deepEqual(await storage(p), {...before, ...expected});
  assert.equal(await p.locator('#saved .row').count(), 3);
  await p.getByText('Problem 13 · Three unsynchronized clocks', {exact: true}).waitFor();
  assert(await p.locator('#saved a[href="#feynman/2/2/practice/FRQ-06"]').isVisible());
  await choose(p, file);
  await p.waitForSelector('#backup-status:has-text("already saved")');
  assert.deepEqual(await storage(p), {...before, ...expected});
  await visit(p, 'ap-physics/electricity/8/practice/bem8a-108', '.problem .reveal');
  assert.equal(await p.getAttribute('.question-mark', 'data-mark'), 'complete');
  assert(await p.locator('#explanation').isHidden());
  await p.reload();
  await visit(p, 'fundamentals', '.fo-resume');
  assert.equal(await p.getAttribute('.fo-resume', 'href'), '#fundamentals/2/l5?set=lesson&at=fall');
  await visit(p, 'fundamentals/1/p13', '#fo-mark');
  assert.equal(await p.getAttribute('#fo-mark', 'aria-pressed'), 'true');
  assert.equal(await p.textContent('#fo-solution'), '');
  await visit(p, 'feynman', '.fl-resume');
  await p.click('.fl-resume');
  await p.waitForSelector('.fl-work textarea');
  assert.equal(await p.inputValue('.fl-work textarea'), draft);
  assert.equal(await p.getAttribute('.fl-solution .fl-toggle', 'aria-expanded'), 'false');
  await visit(p, 'feynman/2/2/practice/MCQ-01', '.fl-choices');
  assert(await p.isChecked('.fl-choices input[value=D]'));
  assert.match(await p.textContent('.fl-attempt-count'), /^1 /);
  await visit(p, 'feynman/1/1/lesson/1', '.fl-mark');
  assert.equal(await p.getAttribute('.fl-mark', 'aria-pressed'), 'true');
  assert.equal(await p.getAttribute('html', 'data-theme'), 'dark');
  await p.close();
  console.log('Desktop to phone, all course records, cancellation, duplicate import and reload passed');
}

async function conflicts(browser, {file}) {
  const p = await open(browser, 375);
  await visit(p, 'bookmarks', '#import-backup');
  const initial = {
    'physics-hub:bookmarks': JSON.stringify(['physics-2', file.bookmarks[0]]),
    'physics-hub:practice:b1-53': 'complete',
    'physics-hub:practice:bem8a-108': 'retry',
    'physics-hub:fundamentals:completed-1': '["p1"]',
    'physics-hub:fundamentals:last': JSON.stringify({n: 1, id: 'l1', focused: false}),
    'physics-hub:recent': JSON.stringify({lesson: {key: 'fo-1-l1'}, questions: []}),
    'physics-hub:feynman:read-1-01': '["2"]',
    'physics-hub:feynman:attempted-2-02': '["FRQ-01"]',
    'physics-hub:feynman:work-2-02-FRQ-06': '"My newer draft"',
    'physics-hub:reading-mode': 'on',
    'unrelated': 'keep me'
  };
  await p.evaluate(data => Object.assign(localStorage, data), initial);
  await p.reload();
  await preview(p, file);
  assert(!await p.isChecked('#backup-answers'));
  assert(!await p.isChecked('#backup-positions'));
  await p.click('#cancel-import');
  assert.deepEqual(await storage(p), initial);
  await preview(p, file);
  await accept(p);
  const merged = await storage(p);
  assert.deepEqual(JSON.parse(merged['physics-hub:bookmarks']), ['physics-2', ...file.bookmarks]);
  for (const key of ['unrelated', 'physics-hub:reading-mode', 'physics-hub:feynman:work-2-02-FRQ-06',
    'physics-hub:fundamentals:last', 'physics-hub:recent', 'physics-hub:practice:b1-53']) assert.equal(merged[key], initial[key]);
  assert.equal(merged['physics-hub:practice:bem8a-108'], 'complete');
  assert.deepEqual(JSON.parse(merged['physics-hub:fundamentals:completed-1']), ['p1', 'p13']);
  assert.deepEqual(JSON.parse(merged['physics-hub:feynman:read-1-01']), ['2', '1']);
  assert.deepEqual(JSON.parse(merged['physics-hub:feynman:attempted-2-02']), ['FRQ-01', 'MCQ-01']);
  await preview(p, file);
  assert(await p.isDisabled('#confirm-import'));
  await p.check('#backup-answers');
  await accept(p);
  assert.deepEqual(await storage(p), {...merged, 'physics-hub:feynman:work-2-02-FRQ-06': JSON.stringify(draft)});
  await preview(p, file);
  assert(await p.locator('#backup-answers').isHidden());
  await p.check('#backup-positions');
  await accept(p);
  assert.deepEqual(JSON.parse((await storage(p))['physics-hub:fundamentals:last']), file.progress['fundamentals:last']);
  assert.deepEqual(JSON.parse((await storage(p))['physics-hub:recent']), file.progress.recent);
  await p.close();
  console.log('Non-destructive merging, progress upgrades and separate conflict choices passed');
}

async function rejectedFiles(browser, {file}) {
  const p = await open(browser);
  await visit(p, 'bookmarks', '#import-backup');
  await p.evaluate(() => localStorage.setItem('physics-hub:bookmarks', '["volume-1"]'));
  await p.reload();
  const original = await storage(p);
  const extra = records => ({...file, progress: {...file.progress, ...records}});
  for (const invalid of [
    'not json', {}, {...file, version: 20}, {...file, bookmarks: ['fl-1-01-FRQ-99']},
    extra({'theme': 'dark'}), extra({'practice:b1-1': 'unknown'}),
    extra({'fundamentals:completed-1': ['p13', 'p300']}),
    extra({recent: {lesson: {key: 'fo-1-l1', section: 'bad&at=1'}, questions: []}}),
    extra({recent: {lesson: {key: 'b1-1'}, questions: []}}),
    extra({recent: {questions: [{key: 'fl-1-01-MCQ-01', url: 'https://example.com'}]}}),
    extra({recent: {questions: [{key: 'b1-1', category: '9.1'}]}}),
    extra({recent: {questions: [{key: 'b1-1'}, {key: 'b1-1'}]}}),
    extra({'feynman:recent': {key: '1-01', path: 'https://example.com', label: 'Unknown'}}),
    extra({'feynman:work-1-01-MCQ-01': 'E'}), extra({'feynman:attempted-2-02': 'MCQ-01'})
  ]) {
    await choose(p, invalid);
    await p.waitForSelector('#backup-status.error:not(:empty)');
    assert(await p.locator('#backup-preview').isHidden());
    assert.deepEqual(await storage(p), original);
  }
  // Fail partway through a valid merge, after writing a bookmark and progress.
  await p.evaluate(() => {
    const save = Storage.prototype.setItem;
    let calls = 0;
    Storage.prototype.setItem = function (key, value) {
      if (++calls === 3) throw new DOMException('Storage full', 'QuotaExceededError');
      return save.call(this, key, value);
    };
  });
  await preview(p, file);
  await p.click('#confirm-import');
  await p.waitForSelector('#backup-error:not(:empty)');
  assert.deepEqual(await storage(p), original);
  assert.equal(await p.locator('#saved .row').count(), 1);
  await accept(p);
  assert.equal(await p.locator('#saved .row').count(), 4);
  await p.close();
  console.log('Invalid files, unrelated settings, storage failure, rollback and retry passed');
}

async function withoutStorage(browser, {file}) {
  const p = await open(browser);
  await p.addInitScript(() => Object.defineProperty(window, 'localStorage', {
    get() { throw new DOMException('Storage blocked', 'SecurityError'); }
  }));
  await visit(p, 'bookmarks', '#import-backup');
  await preview(p, file);
  await accept(p);
  assert.match(await p.textContent('#backup-status'), /tab only/);
  assert.deepEqual((await download(p)).progress, file.progress);
  await visit(p, 'fundamentals/1/p13', '#fo-mark');
  assert.equal(await p.getAttribute('#fo-mark', 'aria-pressed'), 'true');
  await p.click('#fo-mark');
  await visit(p, 'feynman/2/2/practice/FRQ-06', '.fl-work textarea');
  assert.equal(await p.inputValue('.fl-work textarea'), draft);
  await p.fill('.fl-work textarea', 'New draft in this tab');
  await visit(p, 'bookmarks', '#saved a');
  const next = await download(p);
  assert.deepEqual(next.bookmarks, file.bookmarks);
  assert.deepEqual(next.progress['fundamentals:completed-1'], []);
  assert.equal(next.progress['feynman:work-2-02-FRQ-06'], 'New draft in this tab');
  await p.close();
  console.log('Tab-only import, study and re-export with blocked storage passed');
}

async function otherTabs(browser, {file}) {
  const context = await browser.newContext();
  context.on('page', tab => tab.on('pageerror', err => errors.push(err.message)));
  const p = await context.newPage();
  const fo = await context.newPage();
  const fl = await context.newPage();
  await visit(fo, 'fundamentals/1/p1', '#fo-mark');
  await visit(fl, 'feynman/2/2/practice/MCQ-02', '.fl-solution .fl-toggle');
  await visit(p, 'bookmarks', '#import-backup');
  await preview(p, file);
  await fo.click('.fo-title .save');
  await accept(p);
  await fo.click('#fo-mark');
  await fl.click('.fl-solution .fl-toggle');
  await fl.waitForSelector('.fl-attempt');
  const state = await storage(p);
  assert.deepEqual(JSON.parse(state['physics-hub:bookmarks']), ['fo-1-p1', ...file.bookmarks]);
  assert.deepEqual(JSON.parse(state['physics-hub:fundamentals:completed-1']), ['p13', 'p1']);
  assert.deepEqual(JSON.parse(state['physics-hub:feynman:attempted-2-02']), ['MCQ-01', 'MCQ-02']);
  await visit(fl, 'feynman/2/2/practice/FRQ-06', '.fl-work textarea');
  await fl.fill('.fl-work textarea', 'First revision');
  await preview(p, file);
  await p.check('#backup-answers');
  await fl.fill('.fl-work textarea', 'Second revision');
  await p.click('#confirm-import');
  await p.waitForSelector('#backup-error:has-text("changed in another tab")');
  assert.equal(JSON.parse((await storage(p))['physics-hub:feynman:work-2-02-FRQ-06']), 'Second revision');
  assert(!await p.isChecked('#backup-answers'));
  await p.check('#backup-answers');
  await accept(p);
  assert.equal(JSON.parse((await storage(p))['physics-hub:feynman:work-2-02-FRQ-06']), draft);
  await context.close();
  console.log('Other open study tabs retain both existing and imported work');
}

(async () => {
  const executablePath = process.env.CHROME_PATH || (existsSync(mac) ? mac : undefined);
  const browser = await chromium.launch({executablePath});
  try {
    const backup = await makeBackup(browser);
    await transfer(browser, backup);
    await conflicts(browser, backup);
    await rejectedFiles(browser, backup);
    await withoutStorage(browser, backup);
    await otherTabs(browser, backup);
    assert.deepEqual(errors, []);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
