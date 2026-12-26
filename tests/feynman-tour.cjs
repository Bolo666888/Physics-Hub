// Exercise every course bundle in the real reader. Use a fresh browser context so
// marking a question as reviewed never touches the student's browser profile.
// Usage: node tests/feynman-tour.cjs [width[,width]] [all|lessons|practice] [chapter regex]
// Set SITE_URL to test a served copy of this checkout. The default uses file URLs.
// Set SITE_THEME=dark to exercise the same sections with the hub's night palette.
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const { resolve } = require('node:path');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const base = process.env.SITE_URL || pathToFileURL(resolve('index.html')).href;
const chapters = vm.runInNewContext(fs.readFileSync('feynman/catalog.js', 'utf8') + '\nFeynmanCatalog');
const context = vm.createContext({ Feynman: { add: (_, __, data) => data } });
function data(key, type) {
  return vm.runInContext(fs.readFileSync('feynman/courses/' + key + '-' + type + '.js', 'utf8'), context);
}
async function visit({key, lessons, answers, mode}) {
  const [v,n] = key.split('-').map(Number);
  const root = document.getElementById('feynman');
  const count = { starts: 0, lessons: 0, numbered: 0, examples: 0, checks: 0, prompts: 0, reviews: 0, reasons: 0, guides: 0, references: 0, expressions: 0, images: 0, answerImages: 0 };
  const issues = [];
  let id = '';
  const requireTrue = (condition, message) => {
    if (!condition) throw new Error(key + '/' + id + ' ' + message);
  };
  const verifyMath = () => {
    const formulas = root.querySelectorAll('.fl-display, .fl-inline');
    for (const node of formulas) {
      requireTrue(node.querySelector('.katex .katex-mathml') && !node.querySelector('.katex-error'), 'unrendered math');
      if (node.classList.contains('fl-display') && node.scrollWidth - node.clientWidth > 3)
        issues.push([key,id,'equation',node.scrollWidth-node.clientWidth,node.querySelector('annotation')?.textContent]);
    }
    count.expressions += formulas.length;
    // The bookmark button sits 8 px into the reader margin by design.
    if (document.documentElement.scrollWidth > innerWidth + 2 || root.querySelector('.fl-reader').scrollWidth > root.querySelector('.fl-reader').clientWidth+8) {
      const bad = [...root.querySelectorAll('.fl-reader :is(p,section,li,label,h2,h3,summary,article,.fl-reason,.fl-results,.fl-question-nav)')].filter(x => x.scrollWidth > x.clientWidth+2).at(-1);
      issues.push([key,id,'page',document.documentElement.scrollWidth-innerWidth,bad?.className,bad?.textContent.slice(0,220)]);
    }
  };
  const verifyImages = async images => {
    await Promise.all(images.map(async image => {
      const reserved = image.clientHeight;
      image.loading = 'eager';
      await image.decode();
      requireTrue(image.alt.trim() && image.naturalWidth, 'missing diagram or description');
      requireTrue(image.closest('button.fl-enlarge'), 'diagram cannot be enlarged');
      const captions = image.closest('figure')?.querySelectorAll('figcaption');
      requireTrue(captions?.length === 1 && captions[0].textContent.trim(), 'wrong or missing diagram caption');
      requireTrue(reserved && Math.abs(image.clientHeight - reserved) <= 1, 'diagram shifts the page ' + image.src);
    }));
  };
  const reveal = async (toggle, expected) => {
    const panel = document.getElementById(toggle.getAttribute('aria-controls'));
    const closed = () => panel.hidden && !panel.innerHTML && toggle.getAttribute('aria-expanded') === 'false';
    requireTrue(closed(), 'answer visible before reveal');
    toggle.click();
    // Cached panels resolve in microtasks. The first solution in each
    // chapter also needs time to load the separate answer script.
    for (let i = 0; i < 5 && toggle.disabled; i++) await Promise.resolve();
    for (let i = 0; i < 600 && toggle.disabled; i++) await new Promise(done => setTimeout(done, 5));
    requireTrue(!panel.hidden && panel.innerText.trim() && toggle.getAttribute('aria-expanded') === 'true', 'answer did not open');
    if (expected) requireTrue(panel.querySelector('h3')?.textContent === expected, 'mismatched answer');
    return () => {
      toggle.click();
      requireTrue(closed(), 'answer remains after hiding');
    };
  };
  if (mode !== 'practice') for (const [slug, title, checks, exampleNumbers] of lessons) {
    id = slug;
    await Feynman.render(v, n, 'lesson', slug);
    requireTrue(root.querySelector('#fl-lesson-title')?.textContent === title, 'lesson load');
    const hides = [];
    if (slug === 'start') {
      count.starts++;
      const lab = root.querySelector('.fl-lab');
      const input = lab?.querySelector('input[type=range]');
      requireTrue(input && lab.querySelector('svg[aria-label]'), 'interactive missing');
      const initial = input.value;
      input.value = input.value === input.max ? input.min : input.max;
      input.dispatchEvent(new Event('input'));
      requireTrue(input.getAttribute('aria-valuetext') && !/NaN|undefined/.test(lab.innerHTML), 'invalid slider output');
      lab.querySelector('button').click();
      requireTrue(input.value === initial, 'reset failed');
    } else count.lessons++;
    const examples = [...root.querySelectorAll('.fl-example')];
    requireTrue(examples.length === exampleNumbers.length, 'wrong number of worked examples');
    const exampleLabels = examples.map(ex => ex.querySelector('.fl-kicker')?.textContent);
    requireTrue(new Set(exampleLabels).size === examples.length, 'repeated worked example label');
    for (const [i, example] of examples.entries()) {
      const label = exampleLabels[i];
      const heading = example.querySelector('h3')?.textContent;
      const number = exampleNumbers[i] || String(i + 1);
      requireTrue(label === 'Worked example ' + number, 'example identifier ' + number + ' rendered as ' + label);
      requireTrue(heading && !/^(?:[A-Z] )?[-.:·–—]/.test(heading), 'stray punctuation in example heading ' + heading);
      count.examples++;
    }
    for (const toggle of root.querySelectorAll('.fl-toggle')) {
      hides.push(await reveal(toggle));
      count.checks++;
    }
    requireTrue(hides.length === checks, 'wrong number of checks');
    if (/^\d+$/.test(id)) {
      count.numbered++;
      requireTrue(root.querySelector('.fl-example .fl-display .katex'), 'missing displayed example equation');
      requireTrue(root.querySelector('.fl-check .fl-panel:not([hidden]) .fl-display .katex'),
        'missing displayed equation in revealed self-check answers');
    }
    const images = root.querySelectorAll('.fl-reader img');
    await verifyImages([...images]);
    count.images += images.length;
    await document.fonts.ready;
    verifyMath();
    for (const hide of hides) hide();
  }
  if (mode !== 'lessons') for (const [slug, letter, reference, section, sketches] of answers) {
    id = slug;
    await Feynman.render(v, n, 'practice', id);
    requireTrue(root.querySelector('#fl-question-id')?.textContent.startsWith(id+' '), 'question not loaded');
    const toggle = root.querySelector('.fl-solution .fl-toggle');
    requireTrue(!root.querySelector('.fl-related'), 'lesson link visible before reveal');
    const givens = root.querySelector('.fl-givens');
    requireTrue(!!givens === !!reference, 'wrong data panel');
    if (givens) {
      requireTrue(!givens.open, 'data panel open on arrival');
      givens.querySelector('summary').click();
      requireTrue(givens.open && toggle.getAttribute('aria-expanded') === 'false', 'data triggered the solution');
      const expected = document.createElement('div');
      expected.innerHTML = reference;
      const rendered = givens.querySelector('.fl-prose').cloneNode(true);
      for (const math of rendered.querySelectorAll('.fl-inline, .fl-display')) {
        math.textContent = math.querySelector('annotation').textContent;
      }
      requireTrue(expected.textContent === rendered.textContent, 'wrong data for this question type');
      count.references++;
    }
    const choices = root.querySelectorAll('.fl-choices input');
    if (letter) {
      requireTrue(choices.length === 4, 'wrong choice count');
      choices[0].click();
    }
    const hide = await reveal(toggle, letter ? 'Answer '+letter : 'Worked solution');
    const images = [...root.querySelectorAll('.fl-solution img')];
    requireTrue(images.length === sketches.length && images.every((img, i) =>
      img.getAttribute('src') === sketches[i]), 'wrong answer diagram');
    if (images.length) {
      await verifyImages(images);
      count.answerImages += images.length;
    }
    const panels = root.querySelectorAll('.fl-solution details.fl-more');
    requireTrue(panels.length === 1, 'expected one feedback or scoring panel');
    const more = panels[0];
    if (letter) {
      requireTrue(!root.querySelector('.fl-choices input:enabled'), 'choices not locked');
      const chosen = choices[0].value;
      requireTrue(more.open === (chosen !== letter), 'wrong feedback disclosure state');
      const reasons = [...more.querySelectorAll('.fl-reason')];
      const labels = reasons.map(row => row.querySelector('.fl-letter')?.textContent).sort().join('');
      requireTrue(reasons.length === 3 && labels === 'ABCD'.replace(letter, ''), 'missing or incorrect feedback labels');
      requireTrue(reasons.every(row => row.querySelector('div')?.textContent.trim()), 'empty feedback');
      count.reasons += reasons.length;
    } else {
      requireTrue(!more.open && more.querySelector('summary')?.textContent.startsWith('Scoring'),
        'missing or prematurely disclosed scoring guide');
      requireTrue(more.querySelector('summary')?.nextElementSibling?.textContent.trim(), 'empty scoring guide');
      count.guides++;
    }
    const links = root.querySelectorAll('.fl-related a');
    requireTrue(links.length === 1, 'expected one lesson link');
    const topic = lessons.find(([id]) => id === section);
    const path = '#feynman/' + v + '/' + n + '/lesson/' + section;
    requireTrue(/^\d+$/.test(section) && topic, 'missing or invalid numbered lesson');
    requireTrue(links[0].getAttribute('href') === path, 'wrong lesson destination');
    requireTrue(links[0].textContent === 'Review ' + n + '.' + section + ' · ' + topic[1],
      'wrong lesson label');
    count.reviews++;
    root.querySelectorAll('details').forEach(el => { el.open = true; });
    verifyMath();
    hide();
    if (letter) requireTrue(root.querySelectorAll('.fl-choices input:enabled').length === 4, 'retry disabled');
    count.prompts++;
  }
  return { count, issues };
}
async function run(browser, width, mode, filter) {
  const page = await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
  const theme = process.env.SITE_THEME || 'light';
  if (theme === 'dark') await page.addInitScript(() => localStorage.setItem('physics-hub:theme', 'dark'));
  const errors = [], issues = [], totals = {};
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0,200)); });
  await page.goto(base + '#feynman');
  await page.locator('.fl-volumes').waitFor({timeout:6000});
  assert.equal(await page.getAttribute('html','data-theme'), theme);
  let done = 0;
  for (const key of Object.keys(chapters)) {
    if (filter && !new RegExp(filter).test(key)) continue;
    const docs = [data(key,'intro'), ...data(key,'lessons')];
    const lessons = docs.map(l => [
      l.id || 'start', l.title, l.groups.filter(g => g.answer).length,
      l.groups.filter(g => g.kind === 'example').map(g => g.heading.match(/^Worked example (\d+[A-Z]?)\b/i)?.[1])
    ]);
    const packet = data(key, 'practice');
    const solutions = data(key, 'answers');
    const answers = packet.questions.map(({ id, section }) => [
      id, solutions[id].answer,
      (id.startsWith('MCQ-') ? packet.mcqReference : packet.frqReference) || packet.reference,
      section, [...solutions[id].why.matchAll(/<img [^>]*src="([^"]+)"/g)].map(m => m[1])
    ]);
    const result = await page.evaluate(visit, { key, lessons, answers, mode });
    for (const [k,n] of Object.entries(result.count)) totals[k] = (totals[k] || 0)+n;
    issues.push(...result.issues);
    if (++done % 25 === 0) console.log(width, 'px, through', key, 'issues', issues.length, 'errors', errors.length);
  }
  await page.close();
  console.log({width, totals, issues:issues.length, errors:errors.length});
  assert.deepEqual(errors, []);
  assert(done > 0, 'No matching chapters');
  if (!filter) {
    if (mode !== 'practice') assert.deepEqual([totals.starts, totals.lessons, totals.numbered, totals.images], [115, 914, 702, 698]);
    if (mode !== 'lessons') {
      assert.deepEqual([totals.prompts, totals.reviews, totals.reasons, totals.guides], [8044, 8044, 5745 * 3, 2299]);
    }
  }
  assert.deepEqual(issues.slice(0,3), []);
}
(async () => {
  const mode = process.argv[3] || 'all';
  assert(['all', 'lessons', 'practice'].includes(mode), 'Expected all, lessons or practice');
  const browser = await chromium.launch({ channel: 'chrome', headless: true, timeout: 15000 });
  try {
    const widths = (process.argv[2] || '320,360,1366').split(',').map(Number);
    for (const width of widths) await run(browser, width, mode, process.argv[4]);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
