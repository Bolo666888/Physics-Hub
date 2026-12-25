// Run with node tests/feynman-browser.cjs after installing Playwright and Chrome.
// Optional argument is the site's index.html URL, e.g. http://127.0.0.1:8000/.
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { resolve } = require('node:path');
const { chromium } = require('playwright');
const base = process.argv[2] || pathToFileURL(resolve('index.html')).href;

async function testPractice(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 850 }, reducedMotion: 'reduce' });
  page.setDefaultTimeout(6000);
  const errors = [], requests = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', req => {
    if (req.url().endsWith('-answers.js')) requests.push(req.url().split('/').pop());
  });
  const open = async path => {
    await page.goto(base + '#feynman/' + path);
    await page.locator('.fl-stage[aria-busy=false] .fl-reader').waitFor();
  };
  const panel = page.locator('.fl-solution .fl-panel');
  const toggle = page.locator('.fl-solution .fl-toggle');
  const choose = i => page.locator('.fl-choices label').nth(i).click();
  const hidden = async () => {
    assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
    assert(await panel.isHidden());
    assert.equal(await panel.innerHTML(), '');
  };
  await open('1/1/practice/MCQ-01');
  await hidden();
  await choose(0);
  await hidden();
  assert.deepEqual(requests, []);
  await toggle.click();
  await panel.waitFor();
  assert.deepEqual(requests, ['1-01-answers.js']);
  assert.equal(await panel.locator('h3').first().textContent(), 'Answer C');
  assert.equal(await panel.locator('.fl-feedback').textContent(), 'You chose A');
  assert.equal(await page.locator('.fl-choices input:enabled').count(), 0);
  await toggle.click();
  await hidden();
  assert.equal(await page.locator('.fl-choices input:enabled').count(), 4);
  await choose(2);
  await hidden();
  await toggle.click();
  await panel.waitFor();
  assert.equal(await panel.locator('.fl-feedback').textContent(), 'You chose correctly');
  assert.equal(requests.length, 1);
  await toggle.click();
  await page.locator('.fl-clear').click();
  assert.equal(await page.locator('.fl-choices input:checked').count(), 0);
  await open('1/4/practice/FRQ-01');
  await hidden();
  const work = page.locator('.fl-work textarea');
  await work.fill('Keep track of energy crossing the boundary.');
  await page.reload();
  assert.equal(await work.inputValue(), 'Keep track of energy crossing the boundary.');
  await hidden();
  assert.equal(requests.length, 1);
  await toggle.click();
  await panel.waitFor();
  assert.equal(await panel.locator('h3').first().textContent(), 'Worked solution');
  assert(await panel.locator('.katex').count() > 0);
  assert.deepEqual(requests, ['1-01-answers.js', '1-04-answers.js']);
  await toggle.click();
  await hidden();
  await page.locator('.fl-clear').click();
  assert.equal(await work.inputValue(), '');
  await open('1/1/lesson/1');
  const check = page.locator('.fl-check').first();
  assert.equal(await check.locator('.fl-panel').innerHTML(), '');
  await check.locator('.fl-toggle').click();
  assert((await check.locator('.fl-panel').innerText()).length > 0);
  await check.locator('.fl-toggle').click();
  assert.equal(await check.locator('.fl-panel').innerHTML(), '');
  assert.equal(requests.length, 2);
  assert.deepEqual(errors, []);
  await page.close();
  console.log(width, 'px practice, answer disclosure, retry, drafts and self-checks passed.');
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    for (const width of [390, 1366]) await testPractice(browser, width);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
