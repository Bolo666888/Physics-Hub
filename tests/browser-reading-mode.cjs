// Reading mode uses the same live lesson on all three courses.
'use strict';
const assert = require('node:assert/strict');
const { existsSync } = require('node:fs');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');
const mac = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const base = process.env.PHYSICS_URL || pathToFileURL(resolve('index.html')).href;

async function check(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 780 }, hasTouch: width < 500 });
  page.setDefaultTimeout(7000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const visit = async (hash, selector) => {
    await page.goto(base + '#' + hash);
    await page.waitForSelector(selector);
  };
  const enter = page.getByRole('button', { name: 'Reading mode', exact: true });
  const exit = page.getByRole('button', { name: 'Exit reading mode', exact: true });
  const escape = () => page.keyboard.press('Escape');
  async function reading(article, sidebar) {
    await exit.waitFor();
    assert(await page.locator(article).isVisible());
    assert(await page.locator(sidebar).isHidden());
    for (const selector of ['.brand', '#navigation', '.menu-trigger', '.search-trigger', 'footer']) {
      assert(await page.locator(selector).isHidden(), selector);
    }
    const box = await page.locator(article).boundingBox();
    assert(box.width <= 700 && Math.abs(box.x * 2 + box.width - width) < 2);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  async function standard() {
    assert(await page.locator('.brand').isVisible());
    assert(await page.locator('footer').isVisible());
    assert(await page.locator('.reading-toggle').isHidden());
  }

  await visit('home', '.cards');
  await standard();
  await visit('ap-physics/physics-1/1/1', '.lesson');
  assert(await page.locator('.lesson-menu').isVisible());
  const url = page.url();
  await page.click('.example-actions [aria-controls=derivation]');
  const slider = page.locator('.lesson .explore input').first();
  await slider.press('End');
  if (width < 500) await enter.tap();
  else await enter.press('Enter');
  await reading('.lesson', '.lesson-menu');
  assert.equal(page.url(), url);
  assert(await page.locator('#derivation').isVisible());
  assert.equal(await slider.inputValue(), '360');
  await page.click('.theme-toggle');
  await page.click('.lesson .model-view');
  await page.waitForSelector('#reader[open]');
  await escape();
  await page.waitForSelector('#reader', { state: 'hidden' });
  assert(await exit.isVisible());
  assert.equal(await slider.inputValue(), '360');
  await page.click('.lesson-end .cta');
  await page.waitForSelector('.lesson-info .eyebrow:has-text("1.2")');
  await reading('.lesson', '.lesson-menu');
  await page.reload();
  await reading('.lesson', '.lesson-menu');
  assert.equal(await page.getAttribute('html', 'data-theme'), 'dark');
  await page.click('.lesson-end .practice-link');
  await page.waitForSelector('.problem .reveal');
  await standard();

  await visit('fundamentals/2/l5?at=fall', '[data-model=fall]:focus');
  await reading('.fo-article', '.fo-rail');
  assert(await page.locator('.fo-practice-group').first().isHidden());
  assert(await page.locator('.fo-next-practice').isVisible());
  const figure = page.locator('[data-model=fall]');
  const top = (await figure.boundingBox()).y;
  assert(top >= (await page.locator('.header').boundingBox()).height && top < 160);
  const controls = await exit.boundingBox();
  assert(controls.y >= 0 && controls.y < top);
  await exit.click();
  assert(await page.locator('.fo-rail').isVisible());
  assert(await page.locator('.fo-practice-group').first().isVisible());
  assert(Math.abs((await figure.boundingBox()).y - top) < 2, 'Lost the current diagram');
  await enter.click();
  await page.click('.fo-article .fo-ref-trigger');
  await page.focus('#fo-reference input[type=search]');
  await escape();
  await page.waitForSelector('#fo-reference', { state: 'hidden' });
  assert(await exit.isVisible());
  await page.keyboard.press('Control+k');
  await page.waitForSelector('#finder[open]');
  await escape();
  await page.waitForSelector('#finder', { state: 'hidden' });
  assert(await exit.isVisible());
  await visit('fundamentals/2/p3', '#fo-reveal');
  await standard();
  assert.equal(await page.textContent('#fo-solution'), '');

  await visit('feynman/1/1/practice/MCQ-01', '.fl-question');
  await standard();
  await visit('feynman/1/1', '.fl-lab');
  await reading('.fl-reader', '.fl-toc');
  await page.click('.fl-next');
  await page.waitForSelector('.fl-mark');
  await reading('.fl-reader', '.fl-toc');
  await page.locator('.fl-check .fl-toggle').first().click();
  await page.click('.fl-mark');
  await escape();
  assert(await enter.isVisible());
  assert(await page.locator('.fl-toc').isVisible());
  assert(await page.locator('.fl-check .fl-panel').first().isVisible());
  assert.equal(await page.getAttribute('.fl-mark', 'aria-pressed'), 'true');
  await page.reload();
  await page.waitForSelector('.fl-toc');
  await enter.waitFor();
  assert.deepEqual(errors, []);
  await page.close();
  console.log(width, 'px · Reading mode, lesson navigation, state, dialogs and scroll position passed');
}

async function withoutStorage(browser) {
  const page = await browser.newPage();
  page.setDefaultTimeout(7000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('Storage unavailable'); } });
  });
  await page.goto(base + '#fundamentals/2/l4');
  await page.click('.reading-toggle');
  await page.click('.fo-pager a:last-child');
  await page.waitForSelector('[data-model=fall]');
  assert(await page.locator('.fo-rail').isHidden());
  await page.keyboard.press('Escape');
  assert(await page.locator('.fo-rail').isVisible());
  assert.deepEqual(errors, []);
  await page.close();
  console.log('Reading mode works without browser storage');
}

(async () => {
  const executablePath = process.env.CHROME_PATH || (existsSync(mac) ? mac : undefined);
  const browser = await chromium.launch({ executablePath });
  try {
    for (const width of [320, 768, 1280]) await check(browser, width);
    await withoutStorage(browser);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
