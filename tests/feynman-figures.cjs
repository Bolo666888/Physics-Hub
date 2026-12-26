// Run with Playwright and Chrome. SITE_URL can point to a local server.
const assert = require('node:assert/strict');
const { readdirSync } = require('node:fs');
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const { resolve } = require('node:path');
const base = process.env.SITE_URL || pathToFileURL(resolve('index.html')).href;

// The filename identifies the chapter and question that owns each answer
// sketch. Drive its real route so a misplaced sketch also fails this test.
const answerRoutes = readdirSync('feynman/figures')
  .filter(name => name.startsWith('answer-'))
  .sort()
  .map(name => {
    const match = /^answer-([1-3])-(\d{2})-(\d{2})\.svg$/.exec(name);
    assert(match, 'Unexpected answer figure name ' + name);
    const [, volume, chapter, number] = match;
    return [volume + '/' + Number(chapter) + '/practice/FRQ-' + number, [name.slice(0, -4)], true];
  });
assert(answerRoutes.length >= 44, 'Missing worked answer diagrams');

async function checkViewer(browser, width, height) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.setDefaultTimeout(5000);
  const dialog = page.locator('#fl-image');
  const larger = dialog.getByRole('button', { name: 'Zoom in' });
  const smaller = dialog.getByRole('button', { name: 'Zoom out' });
  const pan = dialog.locator('.fl-pan');
  let count = 0;
  for (const [route, names, practice] of [
    ['2/2/lesson/1', ['rod']],
    ['2/2/lesson/3', ['contours']],
    ['2/2/lesson/4', ['nabla']],
    ['2/2/lesson/5', ['divergence', 'rotation']],
    ['2/2/lesson/6', ['curvature']],
    ['1/1/lesson/1', []],
    ...answerRoutes
  ]) {
    await page.goto(base + '#feynman/' + route);
    await page.locator('.fl-stage[aria-busy=false] .fl-reader').waitFor();
    const figures = page.locator(practice ? '.fl-solution .fl-figure' : '.fl-figure');
    const toggle = page.locator('.fl-solution .fl-toggle');
    if (practice) {
      assert.equal(await page.locator('img[src*="/answer-"]').count(), 0, route + ' shows answer early');
      await toggle.click();
      await figures.first().waitFor();
    }
    if (names.length) assert.equal(await figures.count(), names.length);
    else assert(await figures.count() > 0, route);
    for (let i = 0; i < (names.length || 1); i++) {
      const figure = figures.nth(i);
      const button = figure.locator('.fl-enlarge');
      const src = await button.locator('img').getAttribute('src');
      if (names.length) assert.equal(src, 'feynman/figures/' + (practice ? '' : 'ii02-') + names[i] + '.svg');
      const initialHeight = await button.evaluate(el => el.clientHeight);
      assert(initialHeight > 0, 'No space reserved before loading ' + src);
      await figure.evaluate(el => el.scrollIntoView({ block: 'center' }));
      await button.locator('img').evaluate(img => img.decode());
      assert(Math.abs(await button.evaluate(el => el.clientHeight) - initialHeight) <= 1, 'Layout shifted for ' + src);
      await button.click();
      await dialog.waitFor();
      await pan.locator('img').evaluate(img => img.decode());
      assert.equal(await pan.locator('img').getAttribute('src'), new URL(src, base).href);
      assert.equal(await pan.locator('img').getAttribute('alt'), await button.locator('img').getAttribute('alt'));
      assert.equal(await dialog.locator('p').innerHTML(), await figure.locator('figcaption').innerHTML(), route);
      assert(await smaller.isDisabled() && await larger.isEnabled());
      assert(await pan.evaluate(el => el.scrollLeft === 0 && el.scrollWidth === el.clientWidth));
      assert(await dialog.evaluate(el => el.scrollWidth === el.clientWidth), route + ' overflows viewer');
      for (let j = 0; j < 6; j++) await larger.click();
      assert(await larger.isDisabled());
      assert(await pan.evaluate(el => el.scrollWidth >= el.clientWidth * 3.99 && el.scrollLeft > 0));
      await pan.evaluate(el => el.scrollTo(el.scrollWidth, el.scrollHeight));
      await smaller.click();
      assert(await larger.isEnabled() && await smaller.isEnabled());
      if (count % 2) await page.keyboard.press('Escape');
      else await dialog.locator('[data-close]').click();
      await dialog.waitFor({ state: 'hidden' });
      await page.waitForFunction(() => {
        const viewer = document.querySelector('#fl-image');
        const image = viewer.querySelector('img');
        return !image.hasAttribute('src') && !image.alt && !viewer.querySelector('p').textContent;
      });
      assert(await button.evaluate(el => document.activeElement === el));
      count++;
    }
    if (practice) {
      await toggle.click();
      assert.equal(await page.locator('img[src*="/answer-"]').count(), 0, route + ' retains answer after hiding');
    }
  }
  assert.deepEqual(errors, []);
  await page.close();
  console.log(width, 'px', count, 'figures passed enlargement, captions, zoom, scrolling and keyboard return.');
}

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  });
  try {
    await checkViewer(browser, 320, 640);
    await checkViewer(browser, 1366, 840);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
