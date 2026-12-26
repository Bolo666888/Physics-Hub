// Exercise the three readers together in an isolated profile. PHYSICS_URL can
// point to a served copy of the hub, including the public deployment.
'use strict';
const assert = require('node:assert/strict');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');
const base = process.env.PHYSICS_URL || pathToFileURL(resolve('index.html')).href;

async function checkHub(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 850 }, reducedMotion: 'reduce' });
  page.setDefaultTimeout(base.startsWith('https:') ? 60000 : 12000);
  // The original hub used these keys for the AP course and a Caltech volume.
  await page.addInitScript(() => {
    const key = 'physics-hub:bookmarks';
    if (localStorage.getItem(key) === null) localStorage.setItem(key, '["physics-1","volume-2"]');
  });
  const errors = [], downloads = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', r => { if (r.status() >= 400) errors.push([r.status(), r.url()]); });
  page.on('request', r => {
    if (/\/feynman\/(courses\/|figures\/|labs-)/.test(r.url())) downloads.push(r.url());
  });
  const show = selector => page.locator(selector).first().waitFor({ state: 'visible' });
  const click = selector => page.locator(selector).first().click();
  const visit = async (route, selector) => {
    await page.goto(base + '#' + route);
    await show(selector);
  };
  const theme = () => page.getAttribute('html', 'data-theme');
  await visit('home', '#home .card.ap .save');
  assert.deepEqual(await page.locator('.card-link').evaluateAll(links => links.map(a => a.hash)),
    ['#ap-physics', '#fundamentals', '#feynman']);
  assert.equal(await page.locator('script[src*="katex.min.js"]').count(), 1);
  await click('#home a[href="#ap-physics"]');
  await show('#ap-courses .course-card');
  assert.equal(await page.locator('#ap-courses .course-card').count(), 4);
  assert.equal(await page.getAttribute('#ap-courses [data-course="physics-1"] .save', 'aria-pressed'), 'true');
  await click('.brand');
  await click('#home a[href="#fundamentals"]');
  await show('#fo-index .fo-chapter');
  assert.equal(await page.locator('.fo-chapter').count(), 20);
  await click('.fo-volumes a[href="#fundamentals/v2"]');
  await show('a[href="#fundamentals/21/l1"]');
  assert.equal(await page.locator('.fo-chapter').count(), 24);
  await visit('fundamentals/1/p13', '#fo-reveal');
  await click('.fo-title .save');
  await click('#fo-mark');
  await click('.brand');
  await click('#home a[href="#feynman"]');
  await show('.fl-volumes');
  assert.equal(await page.locator('.fl-volume').count(), 3);
  assert.match(await page.innerText('#feynman .lead'), /702 sections.*8,044/);
  assert.deepEqual(downloads, [], 'Feynman chapter data must stay on demand');
  await click('.fl-volume a[href="#feynman/3"]');
  await page.reload();
  await show('.fl-index-row');
  assert.equal(await page.locator('.fl-index-row').count(), 21);
  await page.fill('.fl-filter input', 'Schrodinger');
  await show('.fl-index-chapter[href="#feynman/3/21"]');
  await click('.search-trigger');
  await page.fill('#query', 'Feynman Schrodinger');
  await click('#results a[href="#feynman/3/21"]');
  await show('.fl-lab input');
  assert(!downloads.some(url => url.endsWith('-answers.js')));
  const question = 'feynman/2/2/practice/FRQ-06';
  await visit(question, '.fl-work textarea');
  await page.fill('.fl-work textarea', 'Check each partial derivative.');
  await click('.fl-question .save');
  await click('.fl-solution .fl-toggle');
  await show('.fl-solution .fl-panel .fl-display .katex');
  await click('.theme-toggle');
  assert.equal(await theme(), 'dark');
  await show('.fl-solution .fl-panel .fl-display .katex');
  assert.equal(await page.inputValue('.fl-work textarea'), 'Check each partial derivative.');
  await visit('bookmarks', '#saved a.feynman');
  await page.reload();
  await show('#saved a.fundamentals');
  assert.equal(await theme(), 'dark');
  const links = await page.locator('#saved a').evaluateAll(nodes => nodes.map(a => a.hash));
  assert.deepEqual(links.sort(), ['#ap-physics/physics-1', '#feynman/2', '#fundamentals/1/p13', '#' + question].sort());
  await click('#saved a.fundamentals');
  await show('#fo-reveal');
  assert.equal(await page.getAttribute('#fo-mark', 'aria-pressed'), 'true');
  assert.equal(await page.getAttribute('#fo-reveal', 'aria-expanded'), 'false');
  await visit('bookmarks', '#saved a.ap');
  await click('#saved a.ap');
  await show('#ap-study .unit-link');
  await visit('feynman', '.fl-resume');
  assert.equal(await page.getAttribute('.fl-resume', 'href'), '#' + question);
  await click('.fl-resume');
  await show('.fl-work textarea');
  assert.equal(await page.inputValue('.fl-work textarea'), 'Check each partial derivative.');
  assert.equal(await page.getAttribute('.fl-solution .fl-toggle', 'aria-expanded'), 'false');
  assert.deepEqual(errors, []);
  await page.close();
  console.log(width, 'px · All three courses, existing bookmarks, search, themes, progress and resume passed.');
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    for (const width of [375, 1280]) await checkHub(browser, width);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
