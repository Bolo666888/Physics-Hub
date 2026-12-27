// Run from the website root with Playwright and Chrome. PHYSICS_URL can
// point at a served copy. Each scenario uses an isolated browser profile.
'use strict';
const assert = require('node:assert/strict');
const {existsSync} = require('node:fs');
const {resolve} = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium, webkit, firefox} = require('playwright');
const base = process.env.PHYSICS_URL || pathToFileURL(resolve('index.html')).href;
const mac = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const errors = [];
const resume = '.continue-lesson a';
const panel = '#continue-studying';
const questions = '.continue-practice a';

async function open(browser, width = 1280) {
  const page = await browser.newPage({viewport: {width, height: 820}, reducedMotion: 'reduce'});
  page.setDefaultTimeout(base.startsWith('https:') ? 30000 : 7500);
  page.on('pageerror', error => errors.push(error.message));
  return page;
}

async function visit(page, route, target) {
  await page.goto(base + '#' + route);
  await page.waitForSelector(target);
}

async function home(page) {
  await page.click('.brand');
  await page.waitForSelector('#home .cards');
}

async function links(page) {
  return page.locator(questions).evaluateAll(nodes => nodes.map(node => node.hash));
}

async function totals(page, ap, fundamentals, feynman) {
  const counts = await page.locator('.continue-progress li span:last-child').allTextContents();
  assert.deepEqual(counts, [ap + ' of 184', fundamentals + ' of 268', feynman + ' of 702']);
}

async function study(browser) {
  const page = await open(browser);
  const lesson = 'ap-physics/physics-1/1/1';
  const book = 'fundamentals/1/l1?set=lesson&at=scale';
  const lecture = 'feynman/1/1/lesson/2';
  const ap = 'ap-physics/physics-1/1/practice/b1-1?category=1.3';
  const fo = 'fundamentals/1/p13?set=lesson';
  const fl = 'feynman/1/1/practice/FRQ-01';
  await visit(page, 'home', '.cards');
  assert(await page.locator(panel).isHidden());
  await page.click('#home .card.ap .save');
  await page.reload();
  assert(await page.locator(panel).isHidden(), 'A bookmark alone is not a lesson visit');

  await visit(page, lesson, '.mark-lesson');
  await home(page);
  assert(await page.getByRole('region', {name: 'Continue studying'}).isVisible());
  assert.equal(await page.getAttribute(resume, 'href'), '#' + lesson);
  assert.match(await page.innerText(resume), /Scalars, vectors and measurements/);
  assert(await page.locator('.continue-practice').isHidden());
  await totals(page, 0, 0, 0);
  await page.press(resume, 'Enter');
  await page.click('.mark-lesson');
  await visit(page, lecture, '.fl-mark');
  await page.click('.fl-mark');
  await home(page);
  assert.equal(await page.getAttribute(resume, 'href'), '#' + lecture);
  await totals(page, 1, 0, 1);

  // Today's history already contains this AP lesson. Opening it again
  // should promote it without manufacturing another daily entry.
  await visit(page, lesson, '.mark-lesson');
  await home(page);
  assert.equal(await page.getAttribute(resume, 'href'), '#' + lesson);
  await visit(page, 'fundamentals/1/l1', '.fo-practice');
  await page.click('.mark-lesson');
  await visit(page, book, '[data-model="scale"]:focus');
  await visit(page, fo, '#fo-reveal');
  await visit(page, fl, '.fl-work textarea');
  await page.fill('.fl-work textarea', 'Personal draft');
  await visit(page, ap, '.answers');
  await home(page);
  await page.reload();
  await page.waitForSelector(resume);
  assert.equal(await page.getAttribute(resume, 'href'), '#' + book);
  assert.deepEqual(await links(page), ['#' + ap, '#' + fl, '#' + fo]);
  assert(!(await page.innerText(panel)).includes('Personal draft'));
  await totals(page, 1, 1, 1);

  // Merely opening practice must not claim a review or change a score.
  await page.click('.continue-progress h3 a');
  await page.waitForSelector('#progress .progress-stats dd');
  assert.deepEqual(await page.locator('.progress-stats strong').allTextContents(), ['—', '3', '0', '1']);
  assert.equal(await page.locator('.progress-event').count(), 3);
  for (const filter of ['ap-physics', 'fundamentals', 'feynman']) {
    await home(page);
    await page.click('.continue-progress [href="#progress/' + filter + '"]');
    await page.waitForSelector('#progress .progress-stats dd');
    assert.equal(await page.inputValue('#progress-course'), filter);
    assert.equal(await page.textContent('#stat-lessons strong'), '1');
  }
  await home(page);
  await page.click(resume);
  await page.waitForSelector('[data-model="scale"]:focus');
  await page.click('.mark-lesson');
  await home(page);
  await totals(page, 1, 0, 1);
  await page.click(panel + ' [href="#' + fl + '"]');
  assert.equal(await page.inputValue('.fl-work textarea'), 'Personal draft');
  assert.equal(await page.getAttribute('.fl-solution .fl-toggle', 'aria-expanded'), 'false');
  await home(page);
  assert.deepEqual(await links(page), ['#' + fl, '#' + ap, '#' + fo]);
  await page.click(panel + ' [href="#' + fo + '"]');
  assert.equal(await page.inputValue('#fo-picker select'), 'lesson');
  await page.click('#fo-reveal');
  await home(page);
  await page.click(panel + ' [href="#' + fo + '"]');
  assert.equal(await page.getAttribute('#fo-reveal', 'aria-expanded'), 'false');
  await home(page);
  await page.click(panel + ' [href="#' + ap + '"]');
  assert.equal(await page.inputValue('#filters [name="category"]'), '1.3');
  await page.click('.answers input[value="B"]');
  await page.click('.check-answer');
  await page.click('.reveal');
  await home(page);
  assert.deepEqual(await links(page), ['#' + ap, '#' + fo, '#' + fl]);
  await page.click(panel + ' [href="#' + ap + '"]');
  await page.waitForSelector('.answers');
  assert.equal(await page.locator('.answers :checked').count(), 0);
  assert(await page.locator('#explanation').isHidden());
  await page.close();
  console.log('All three libraries, lesson and question order, exact links, progress filters and hidden solutions passed');
}

async function repeatsAndLayout(browser) {
  const page = await open(browser, 375);
  const first = 'ap-physics/electricity/8/practice/eem-6';
  const copy = 'ap-physics/electricity/8/practice/bem8a-108';
  const extra = 'feynman/3/21/practice/MCQ-01';
  const book = 'fundamentals/1/p13';
  const latest = 'ap-physics/physics-1/1/practice/b1-1';
  await visit(page, first, '.answers');
  await home(page);
  assert.equal(await page.getAttribute(resume, 'href'), '#' + first);
  assert.match(await page.textContent(resume), /Resume question/);
  await visit(page, 'feynman/2/32/lesson/7', '.fl-mark');
  await visit(page, extra, '.fl-question');
  await visit(page, copy, '.answers');
  await home(page);
  assert.deepEqual(await links(page), ['#' + copy, '#' + extra]);
  await visit(page, book, '#fo-reveal');
  await visit(page, latest, '.answers');
  await home(page);
  assert.deepEqual(await links(page), ['#' + latest, '#' + book, '#' + copy]);
  assert.match(await page.textContent(resume), /plasma frequency/);
  for (const theme of ['light', 'dark']) {
    if (theme === 'dark') await page.click('.theme-toggle');
    for (const width of [320, 365, 390, 740, 741, 900, 1011, 1280, 1600]) {
      await page.setViewportSize({width, height: 740});
      assert(await page.locator(panel).evaluate(el => {
        const fits = node => node.scrollWidth <= node.clientWidth + 1 && node.scrollHeight <= node.clientHeight + 1;
        return document.documentElement.scrollWidth <= innerWidth && fits(el) &&
          [...el.querySelectorAll('a')].every(a => fits(a) && a.offsetHeight > 0);
      }), theme + ' · ' + width);
    }
  }
  await page.close();
  console.log('Question-first visits, duplicate AP worksheets, three-item limit, light and night layouts passed');
}

async function oldWork(browser) {
  const page = await open(browser);
  const requests = [];
  page.on('request', req => {
    if (/\/(?:ap\/bank\/(?:mc\/|em\/)?\d+|feynman\/courses|fundamentals\/chapters)\//.test(req.url())) requests.push(req.url());
  });
  await page.addInitScript(() => {
    const write = (key, value) => localStorage.setItem('physics-hub:' + key, JSON.stringify(value));
    write('history:fo-1-l1', [{at: 4, action: 'opened'}]);
    write('history:physics-1/1/1', [{at: 1, action: 'opened'}]);
    write('history:fl-1-01-MCQ-01', [{at: 5, action: 'reviewed'}]);
    write('history:b1-1', [{at: 2, action: 'incorrect', topic: 'physics-1/1/2'},
      {at: 7, action: 'correct', topic: 'physics-1/1/3'}]);
    write('history:fo-1-p13', [{at: 3, action: 'completed'}]);
    write('fundamentals:last', {n: 1, id: 'l1', focused: true, at: 'practice'});
    write('lessons', ['physics-1/1/1', 'physics-1/1/1', 'fo-1-l2', 'missing']);
    write('feynman:read-1-01', ['1', '1', 'review']);
    write('recent', {lesson: {key: 'missing'}, questions: [{key: 'missing'}]});
    write('history:unknown', [{at: 99, action: 'opened'}]);
  });
  await visit(page, 'home', resume);
  await totals(page, 1, 1, 1);
  assert.equal(await page.getAttribute(resume, 'href'), '#fundamentals/1/l1?set=lesson&at=practice');
  assert.deepEqual(await links(page), ['#ap-physics/physics-1/1/practice/b1-1?category=1.3',
    '#feynman/1/1/practice/MCQ-01', '#fundamentals/1/p13']);
  assert.deepEqual(requests, []);
  await page.close();
  console.log('Older study events, invalid records, deduplication and lazy loading passed');
}

async function storage(browser) {
  const context = await browser.newContext();
  context.setDefaultTimeout(base.startsWith('https:') ? 30000 : 7500);
  context.on('page', tab => tab.on('pageerror', error => errors.push(error.message)));
  const page = await context.newPage();
  const reader = await context.newPage();
  await visit(page, 'home', '.cards');
  await visit(reader, 'ap-physics/mechanics/1/1', '.mark-lesson');
  await reader.click('.mark-lesson');
  await page.waitForSelector('.continue-progress [aria-label*="1 of 184"]');
  await page.focus(resume);
  await visit(reader, 'fundamentals/2/p3', '#fo-reveal');
  await page.waitForSelector(panel + ' [href="#fundamentals/2/p3"]');
  assert(await page.locator(resume + ':focus').count());
  await reader.evaluate(() => localStorage.clear());
  await page.waitForSelector(panel, {state: 'hidden'});
  await context.close();

  const blocked = await open(browser, 320);
  await blocked.addInitScript(() => Object.defineProperty(window, 'localStorage', {
    get() { throw new DOMException('Storage unavailable', 'SecurityError'); }
  }));
  await visit(blocked, 'feynman/1/1/lesson/2', '.fl-mark');
  await blocked.click('.fl-mark');
  await visit(blocked, 'fundamentals/1/p1', '#fo-reveal');
  await home(blocked);
  await totals(blocked, 0, 0, 1);
  assert.equal(await blocked.getAttribute(resume, 'href'), '#feynman/1/1/lesson/2');
  assert.deepEqual(await links(blocked), ['#fundamentals/1/p1']);
  await blocked.close();
  console.log('Other tabs, focus, clearing storage and temporary study with blocked storage passed');
}

(async () => {
  const executablePath = process.env.CHROME_PATH || (existsSync(mac) ? mac : undefined);
  const engine = {webkit, firefox}[process.env.PHYSICS_BROWSER] || chromium;
  const browser = await engine.launch(engine === chromium ? {executablePath} : {});
  try {
    await study(browser);
    await repeatsAndLayout(browser);
    await oldWork(browser);
    await storage(browser);
    assert.deepEqual(errors, []);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
