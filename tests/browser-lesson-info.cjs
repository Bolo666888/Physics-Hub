// Run against the local files or set PHYSICS_URL to a deployed index.html.
'use strict';
const assert = require('node:assert/strict');
const {existsSync, readFileSync} = require('node:fs');
const {resolve} = require('node:path');
const {pathToFileURL} = require('node:url');
const vm = require('node:vm');
const {chromium} = require('playwright');
const base = process.env.PHYSICS_URL || pathToFileURL(resolve('index.html')).href;
const mac = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const expected = vm.runInNewContext(readFileSync('lesson-data.js', 'utf8') + '\nLESSON_DATA');
const levels = ['Beginner', 'Intermediate', 'Advanced'];
function summary(key) {
  const [minutes, rank] = expected[key];
  return minutes + ' min · ' + levels[rank - 1];
}

async function check(browser, width) {
  const page = await browser.newPage({viewport: {width, height: 800}, reducedMotion: 'reduce'});
  page.setDefaultTimeout(base.startsWith('https:') ? 30000 : 8000);
  const errors = [], requests = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', req => requests.push(req.url()));
  const visit = hash => page.goto(base + hash);
  await visit('#home');
  await page.waitForSelector('#ap-courses a', {state: 'attached'});
  const urls = await page.evaluate(() => Object.fromEntries(Object.keys(LESSON_DATA).map(key =>
    [key, items.get(key).url])));
  assert.deepEqual(Object.keys(urls), Object.keys(expected));
  assert.equal(new Set(Object.values(urls)).size, Object.keys(expected).length);
  const meta = page.locator('[data-lesson] > .lesson-meta');
  async function lesson(key) {
    const current = page.locator('a[aria-current][href="' + urls[key] + '"] .lesson-preview');
    await current.waitFor({state: 'attached'});
    await meta.waitFor();
    const [minutes, rank] = expected[key];
    assert.equal(await current.textContent(), summary(key));
    assert.equal(await meta.locator('time').getAttribute('datetime'), 'PT' + minutes + 'M');
    assert.match(await meta.innerText(), new RegExp('\\b' + minutes + ' min read'));
    assert((await meta.innerText()).includes(levels[rank - 1]));
    const bars = await meta.locator('rect').evaluateAll(rects =>
      rects.filter(bar => getComputedStyle(bar).opacity === '1').length);
    assert.equal(bars, rank);
    assert(await meta.evaluate(row => row.scrollWidth <= row.clientWidth + 1 &&
      document.documentElement.scrollWidth <= innerWidth + 1));
    const menu = page.locator('.mobile-jump select, .fl-mobile-topic select');
    if (await menu.isVisible()) assert((await menu.locator('option:checked').textContent()).includes(summary(key)));
  }

  // Previews should be usable even before the chapter and its answers load.
  await page.click('.search-trigger');
  await page.fill('#query', 'Matter is atomic');
  const hit = page.locator('#results a[href="#feynman/1/1/lesson/2"]');
  assert.equal(await hit.locator('.lesson-preview').textContent(), summary('fl-1-01-2'));
  assert(!requests.some(url => /\/(?:fundamentals\/chapters|feynman\/courses)\//.test(url)));
  await hit.click();
  await lesson('fl-1-01-2');
  await page.click('.fl-topline .save');
  await page.click('.fl-mark');
  await lesson('fl-1-01-2');
  await page.click('.theme-toggle');
  await page.click('.reading-toggle');
  for (const key of ['fl-1-01', 'fl-1-06-deeper', 'fl-2-19-1', 'fl-3-21-review']) {
    await visit(urls[key]);
    await lesson(key);
  }
  await page.keyboard.press('Escape');
  await visit('#fundamentals/v1?q=1.1');
  const row = page.locator('.fo-hit a[href="#fundamentals/1/l1"]');
  assert((await row.innerText()).includes(summary('fo-1-l1')));
  await row.click();
  await lesson('fo-1-l1');
  await page.click('.fo-title .save');
  if (await page.locator('.fo-open').isVisible()) await page.click('.fo-open');
  await page.click('.fo-lesson-links a[href="#fundamentals/1/l2"]');
  await lesson('fo-1-l2');
  await page.click('.theme-toggle');
  for (const key of ['fo-38-l6', 'electricity/13/7', 'mechanics/2/6', 'physics-2/13/1', 'physics-1/1/1']) {
    await visit(urls[key]);
    await lesson(key);
  }
  await page.click('.lesson-info .save');
  await page.click('.example-actions [aria-controls=derivation]');
  await lesson('physics-1/1/1');
  if (width <= 900) await page.selectOption('.mobile-jump select', urls['physics-1/1/4']);
  else await page.click('.syllabus a[href="#ap-physics/physics-1/1/4"]');
  await lesson('physics-1/1/4');
  for (const [route, selector] of [
    ['#ap-physics/physics-1/1/practice/b1-1', '.problem .reveal'],
    ['#fundamentals/1/p1', '#fo-reveal'],
    ['#feynman/1/1/practice/MCQ-01', '.fl-question']
  ]) {
    await visit(route);
    await page.waitForSelector(selector);
    assert.equal(await page.locator('.lesson-meta').count(), 0);
  }
  await visit('#bookmarks');
  await page.reload();
  for (const key of ['physics-1/1/1', 'fo-1-l1', 'fl-1-01-2']) {
    const preview = page.locator('#saved a[href="' + urls[key] + '"] .lesson-preview');
    assert.equal(await preview.textContent(), summary(key));
  }
  assert.deepEqual(errors, []);
  await page.close();
  console.log(width, 'px · Catalog, previews, navigation, reading mode, practice and bookmarks passed');
}

(async () => {
  const executablePath = process.env.CHROME_PATH || (existsSync(mac) ? mac : undefined);
  const browser = await chromium.launch({executablePath});
  try {
    for (const width of [320, 901, 1280]) await check(browser, width);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
