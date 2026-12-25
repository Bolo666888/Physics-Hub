/* From the website root, run with Node + Playwright. Set CHROME_PATH to use an
   existing Chrome installation. This runs entirely on local website files. */
'use strict';
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const { resolve } = require('node:path');
const { existsSync } = require('node:fs');
const assert = require('node:assert/strict');
const mac = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const base = process.env.PHYSICS_URL || pathToFileURL(resolve('index.html')).href;
const executablePath=process.env.CHROME_PATH || (existsSync(mac) ? mac : undefined);
const quick = process.argv.includes('--quick');
const night = process.argv.includes('--night');

async function checkPracticeProgress(page,visit) {
  const jump = async path => {
    await visit('ap-physics/'+path);
    await page.waitForSelector('.problem .reveal');
  };
  const answer = letter => page.locator('.answers input[value="'+letter+'"]');
  const check = page.locator('.check-answer');
  const current = page.locator('.numbers a[aria-current]');
  const count = () => page.textContent('.progress-count');
  const mark = () => current.getAttribute('data-mark');
  const closed = async () => {
    assert(await page.locator('#explanation').isHidden());
    assert.equal(await page.locator('#explanation > *').count(),0);
  };
  const grade = async correct => {
    assert(await check.isEnabled());
    await check.press('Enter');
    const feedback = page.locator('.check-result');
    assert.match(await feedback.textContent(),correct ? /^Correct/ : /^Incorrect/);
    // Both day and night palettes give the selected letter, check button and
    // live message the same green or red, with a symbol as a second cue.
    const colors=await page.evaluate(()=>[
      getComputedStyle(document.querySelector('.check-result')).color,
      getComputedStyle(document.querySelector('.check-answer')).backgroundColor,
      getComputedStyle(document.querySelector('.answers input:checked + .letter')).backgroundColor
    ]);
    assert.equal(new Set(colors).size,1);
    const [r,g,b]=colors[0].match(/\d+/g).map(Number);
    assert(correct ? g>r && g>b : r>g && r>b);
    assert(await feedback.locator('svg').isVisible());
    await closed();
  };

  await page.setViewportSize({width:1280,height:900});
  const target='physics-2/14/practice/b14.1-4?category=14.1&unique=1';
  await jump(target);
  assert.equal(await count(),'0 of 22 complete');
  assert.equal(await current.textContent(),'2');
  assert(await check.isDisabled());
  await answer('D').click();
  assert.equal(await mark(),'');
  await page.click('.reveal');
  assert.equal(await mark(),'');
  await answer('A').click();
  await grade(false);
  assert.equal(await mark(),'retry');
  assert.match(await current.getAttribute('aria-label'),/Try again/);
  assert.equal(await count(),'0 of 22 complete');
  await page.reload();
  await page.waitForSelector('.answers');
  assert.equal(await mark(),'retry');
  assert.equal(await page.locator('.answers :checked').count(),0);
  await answer('D').click();
  await grade(true);
  assert.equal(await mark(),'complete');
  assert.match(await current.getAttribute('aria-label'),/Complete/);
  assert.equal(await count(),'1 of 22 complete');
  await page.click('.view-mode button:last-child');
  await grade(true);
  await page.click('.view-mode button:first-child');
  assert.equal(await count(),'1 of 22 complete');
  await page.click('.grid-controls button:last-child');
  assert.equal(await page.locator('.numbers a').count(),2);
  await answer('B').click();
  assert.equal(await page.textContent('.check-result'),'');
  await grade(false);
  assert.equal(await page.locator('.numbers a').first().textContent(),'21');
  await page.click('.grid-controls button:first-child');
  assert.equal(await mark(),'complete');
  await page.reload();
  await page.waitForSelector('.answers');
  assert.equal(await count(),'1 of 22 complete');
  assert.equal(await mark(),'complete');
  assert(await check.isDisabled());
  await closed();
  await page.uncheck('#filters [name=unique]');
  // Sets 14.1, 14.2 and 14.3 each include this exact question from 13.3.
  assert.equal(await count(),'3 of 44 complete');
  await page.check('#filters [name=unique]');
  assert.equal(await count(),'1 of 22 complete');
  await jump('physics-2/13/practice/b13.3-4');
  assert.equal(await mark(),'complete');

  await page.setViewportSize({width:320,height:720});
  await jump('physics-1/1/practice/b1-106');
  await answer('D').click();
  assert(await check.isDisabled());
  await answer('A').click();
  await grade(false);
  await answer('A').click();
  assert.equal(await page.textContent('.check-result'),'');
  assert(await check.isDisabled());
  await answer('B').click();
  await grade(true);
  assert.equal(await mark(),'complete');
  assert.match(await page.textContent('.compact-progress'),/^1\//);
  await page.click('.practice-menu summary');
  assert(await current.locator('svg').isVisible());
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await jump('physics-1/1/practice/b1-53');
  assert.equal(await check.count(),0);
  assert.equal(await page.locator('.self-grade').count(),0);
  await page.click('.reveal');
  assert.equal(await mark(),'');
  const self = page.locator('.self-grade [data-mark=complete]');
  await page.click('.self-grade [data-mark=retry]');
  assert.equal(await mark(),'retry');
  await self.click();
  assert.equal(await mark(),'complete');
  await page.click('.reveal');
  await page.reload();
  await page.waitForSelector('.reveal');
  await closed();
  assert.equal(await mark(),'complete');
  await page.click('.reveal');
  assert.equal(await self.getAttribute('aria-pressed'),'true');
  await self.click();
  assert.equal(await mark(),'');
  await page.setViewportSize({width:1280,height:900});
  await visit('ap-physics');
  await page.click('.search-trigger');
  await page.fill('#query','物理C电磁题库');
  await page.click('#results a[href="#ap-physics/electricity"]');
  await page.waitForSelector('.units');
  assert.equal(await page.locator('.unit-link').count(),6);
  await page.click('.unit-link a[href="#ap-physics/electricity/8"]');
  await page.click('.study-tabs a:nth-child(2)');
  await page.waitForSelector('.problem .reveal');
  assert.equal(await count(),'0 of 235 complete');
  await page.selectOption('#filters [name=part]','Part 2');
  assert.equal(await count(),'0 of 54 complete');
  await page.click('#filters button[type=reset]');
  await page.check('#filters [name=unique]');
  assert.equal(await count(),'0 of 222 complete');
  await page.selectOption('#filters [name=source]','Practice exam');
  assert.equal(await count(),'0 of 9 complete');
  await page.fill('#filters [name=words]','#6');
  assert.equal(await count(),'0 of 1 complete');
  assert.equal(await page.textContent('.problem h2'),'Practice exam · MCQ 6');
  await page.click('.question-head .save');
  await answer('C').click();
  await grade(true);
  await jump('electricity/8/practice/bem8a-108');
  assert.equal(await mark(),'complete');
  assert.equal(await count(),'2 of 235 complete');
  await jump('physics-1/8/practice/b8-1');
  assert.equal(await mark(),'');
  await page.click('#navigation a[href="#bookmarks"]');
  await page.click('#saved a[href="#ap-physics/electricity/8/practice/eem-6"]');
  await page.waitForSelector('.problem .reveal');
  await closed();
  assert.equal(await mark(),'complete');
  assert.equal(await page.locator('.answers :checked').count(),0);
  await jump('electricity/10/practice/bem10-43');
  await answer('A').click();
  await grade(false);
  await answer('B').click();
  await grade(true);
  await page.click('.reveal');
  await page.click('.source-guide summary');
  assert.match(await page.textContent('.source-guide .given-data'),/corrected result is B/);
  console.log('E&M search, part filters, shared exam marks, bookmarks and corrected key passed');

  await visit('ap-physics');
  assert.match(await page.textContent('[data-course=mechanics] .course-stats'),/985 questions/);
  await page.click('.search-trigger');
  await page.fill('#query','物理C力学题库');
  await page.click('#results a[href="#ap-physics/mechanics"]');
  await page.waitForSelector('.units');
  assert.equal(await page.locator('.unit-link').count(),7);
  await page.click('.unit-link a[href="#ap-physics/mechanics/6"]');
  await page.click('.study-tabs a:nth-child(2)');
  await page.waitForSelector('.problem .reveal');
  assert.equal(await count(),'0 of 106 complete');
  await page.selectOption('#filters [name=category]','local');
  assert.equal(await count(),'0 of 93 complete');
  await page.selectOption('#filters [name=category]','review');
  assert.equal(await count(),'0 of 13 complete');
  assert.equal(await page.textContent('.problem h2'),'Question bank · MCQ 8');
  assert.match(await page.getAttribute('.related-lesson','href'),/^#ap-physics\/mechanics\/5\//);
  await answer('D').click();
  await grade(true);
  await jump('mechanics/5/practice/bmc5-38');
  assert.equal(await mark(),'complete');
  await jump('physics-1/5/practice/b5-38');
  assert.equal(await mark(),'');
  await jump('mechanics/7/practice');
  await page.check('#filters [name=unique]');
  assert.equal(await count(),'0 of 97 complete');
  await page.selectOption('#filters [name=source]','Practice exam');
  await page.selectOption('#filters [name=kind]','FRQ');
  assert.equal(await count(),'0 of 2 complete');
  await page.fill('#filters [name=words]','#3');
  assert.equal(await page.textContent('.problem h2'),'Practice exam · FRQ 3');
  await page.click('.question-head .save');
  await page.click('.reveal');
  await page.click('.slope summary');
  assert.match(await page.textContent('.slope div'),/48\.84/);
  await self.click();
  await jump('mechanics/7/practice/bmc7-43');
  assert.equal(await mark(),'complete');
  await page.click('.reveal');
  assert.equal(await page.locator('.slope-triangle').count(),1);
  await page.click('#navigation a[href="#bookmarks"]');
  await page.click('#saved a[href="#ap-physics/mechanics/7/practice/wmc-3"]');
  await page.waitForSelector('.problem .reveal');
  await closed();
  assert.equal(await mark(),'complete');
  await jump('mechanics/7/practice/cmc7-18');
  await answer('A').click();
  await grade(false);
  await answer('B').click();
  await grade(true);
  await page.click('.reveal');
  await page.click('.source-guide summary');
  assert.match(await page.textContent('.source-guide .given-data'),/ratios of B to D/);
  console.log('Mechanics search, cross-unit reviews, shared exam marks and corrected key passed');
  console.log('Practice grading, retries, filtered progress, shared questions and self-assessment passed');
}

(async function verify() {
  const browser=await chromium.launch({executablePath,headless:true});
  // The site should start light even on a device that prefers a dark theme.
  const page=await browser.newPage({viewport:{width:1280,height:880},colorScheme:'dark'});
  await page.addInitScript(()=>{
    window.checkMath = (scope,where,bad)=>{
      for (const el of scope.querySelectorAll('msub,msup,msubsup')) {
        if (el.children.length !== (el.localName === 'msubsup' ? 3 : 2))
          bad.push(where+' invalid MathML '+el.outerHTML.slice(0,135));
      }
      // KaTeX overlays the slash in a not-equal sign using .inner. The
      // page container has the same class and must not displace that mark.
      for (const mark of scope.querySelectorAll('.katex .rlap > .inner')) {
        if (getComputedStyle(mark).paddingTop !== '0px') bad.push(where+' offset math symbol');
      }
      for (const el of scope.querySelectorAll('.math-line, p > .katex, .given-data > .katex, .reading-line > .katex, .math-phrase > .katex')) {
        if(el.scrollWidth > el.clientWidth+2)bad.push(where+' math overflow '+el.querySelector('annotation')?.textContent);
      }
    };
    window.checkDiagram = (svg,where,bad)=>{
      const all=svg.getBBox(), box=svg.viewBox.baseVal;
      if(/NaN|Infinity|undefined/.test(svg.innerHTML))bad.push(where+' non-finite SVG');
      for (const el of svg.querySelectorAll('line,circle,rect,text,ellipse')) {
        for(const name of ['x1','x2','y1','y2','x','y','cx','cy','r','rx','ry','height','width']) {
          const raw=el.getAttribute(name);
          if (raw!==null && (!raw.trim() || !Number.isFinite(Number(raw))))
            bad.push(where+' invalid SVG '+name+' attribute in '+el.outerHTML.slice(0,150));
        }
      }
      if(all.x<box.x-1 || all.y<box.y-1 || all.x+all.width>box.x+box.width+1 ||
         all.y+all.height>box.y+box.height+1)bad.push(where+' clipped SVG');
      const text=[...svg.querySelectorAll('text')];
      for(const [i,t] of text.entries()) {
        const b=t.getBoundingClientRect();
        for(const s of text.slice(0,i)) {
          const a=s.getBoundingClientRect();
          const scale=svg.clientWidth/box.width;
          if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>scale &&
             Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>3*scale) {
            bad.push(where+' overlapping labels '+s.textContent+' and '+t.textContent);
          }
        }
      }
    };
  });
  const errors = [], thirdParty = new Set();
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,250))});
  page.on('requestfailed',r=> {if (!r.failure()?.errorText.includes('ABORTED')) errors.push(r.url());});
  page.on('request',r=>{if(!r.url().startsWith('data:') && new URL(r.url()).origin!==new URL(base).origin)thirdParty.add(r.url())});
  page.setDefaultTimeout(6000);
  const visit=async slug=>{await page.goto(base+'#'+slug);await page.waitForFunction(s=>location.hash.slice(1)===s || location.hash.startsWith('#'+s+'/'),slug)};
  try {
    await visit('ap-physics');
    const toggle = page.locator('.theme-toggle');
    const checkTheme=async dark=>{
      assert.equal(await page.getAttribute('html','data-theme'),dark?'dark':'light');
      assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).colorScheme),dark?'dark':'light');
      assert.equal(await toggle.getAttribute('aria-label'),dark?'Switch to light mode':'Switch to night mode');
      assert(await toggle.locator(dark?'.icon.sun':'.icon.moon').isVisible());
      assert(await toggle.locator(dark?'.icon.moon':'.icon.sun').isHidden());
    };
    await checkTheme(false);
    await toggle.press('Enter');
    await checkTheme(true);
    await page.reload();
    await checkTheme(true);
    await page.setViewportSize({width:320,height:730});
    assert(await toggle.isVisible());
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await toggle.click();
    await checkTheme(false);
    await page.reload();
    await checkTheme(false);
    await page.setViewportSize({width:1280,height:880});
    if(night)await toggle.click();
    await checkTheme(night);
    console.log('Theme default, keyboard, mobile switch and persistence passed. Testing in',night?'night mode':'light mode');
    assert.equal(await page.locator('.course-card').count(),4);
    await page.click('.course-card[data-course=physics-1] > a');
    await page.waitForSelector('.units');
    await page.click('.unit-link a');
    await page.waitForSelector('.lesson');
    await page.click('.lesson .model-view');
    await page.waitForSelector('#reader[open] .model-stage svg');
    const modelWidth=()=>page.locator('#reader .model-stage svg').evaluate(svg=>svg.getBoundingClientRect().width);
    const initialWidth=await modelWidth();
    await page.click('#reader [data-zoom="1"]');
    assert(await modelWidth()>initialWidth);
    await page.locator('#reader input[type="range"]').press('End');
    assert.equal(await page.inputValue('#reader input'),'360');
    assert.equal(await page.textContent('#reader output'),await page.textContent('.lesson .explore output'));
    await page.keyboard.press('Escape');
    await page.waitForSelector('#reader .explore',{state:'detached'});
    assert.equal(await page.inputValue('.lesson .explore input'),'360');
    await page.click('.self-check summary');
    await page.waitForSelector('.self-check details[open] p');
    await page.click('.lesson-info .save');
    await page.click('.study-tabs a:nth-child(2)');
    await page.waitForSelector('.problem .question-text');
    await page.fill('#filters input[type=search]','zzznothinghere');
    await page.waitForSelector('.problem p');
    assert.match(await page.title(),/^No matching questions · Physics 1 Unit 1/);
    assert.equal(await page.locator('.problem .sheet').count(),0);
    await page.click('#filters button[type=reset]');
    await page.waitForSelector('.answers');
    await page.fill('#filters input[type=search]','#11');
    await page.waitForSelector('img[src$="/b1-11-q.webp"]',{state:'attached'});
    assert.match(await page.title(),/^MCQ 11 · Question bank · Physics 1 Unit 1/);
    await page.waitForFunction(()=>location.hash.endsWith('/b1-11?words=%2311'));
    // Rapid edits should preserve the final filter in the URL. Results and
    // links should update immediately, even before the address bar catches up.
    await page.evaluate(()=>{
      const input=document.querySelector('#filters input[type=search]');
      for (const value of ['#1','#12','#13','#14','#15','#16','#17','#18','#19','#2','#21']) {
        input.value=value;
        input.dispatchEvent(new Event('input',{bubbles:true}));
      }
    });
    assert.match(await page.getAttribute('.numbers a[aria-current]','href'),/b1-21\?words=%2321$/);
    await page.waitForFunction(()=>location.hash.endsWith('/b1-21?words=%2321'));
    await page.reload();
    await page.waitForSelector('img[src$="/b1-21-q.webp"]',{state:'attached'});
    assert.equal(await page.inputValue('#filters input[type=search]'),'#21');
    await page.fill('#filters input[type=search]','#11');
    await page.waitForFunction(()=>location.hash.endsWith('/b1-11?words=%2311'));
    await page.setViewportSize({width:390,height:800});
    await page.waitForSelector('.practice-menu:not([open])');
    await page.setViewportSize({width:1280,height:880});
    await page.waitForSelector('.practice-menu[open]');
    assert.equal(await page.inputValue('#filters input[type=search]'),'#11');
    await page.click('.question-head .save');
    await page.click('.answers input');
    assert.equal(await page.locator('#explanation').isHidden(),true);
    const attempt = await page.inputValue('.answers input:checked');
    const questionUrl = page.url();
    await toggle.click();
    await checkTheme(!night);
    assert.equal(page.url(),questionUrl);
    assert.equal(await page.inputValue('.answers input:checked'),attempt);
    assert(await page.locator('#explanation').isHidden());
    await page.click('.reveal');
    await page.waitForSelector('#explanation .reasoning');
    await toggle.click();
    await checkTheme(night);
    assert(await page.locator('#explanation .reasoning').isVisible());
    await page.click('.answers input[value="B"]');
    assert.equal(await page.locator('#explanation').isHidden(),true);
    await page.click('.view-mode button:last-child');
    assert(await page.locator('.answers input[value="B"]').isChecked());
    assert(await page.locator('#explanation').isHidden());
    await page.click('.sheet');
    await page.waitForSelector('#reader[open]');
    const zoomWidth=()=>page.locator('#reader img').evaluate(el=>el.getBoundingClientRect().width);
    const width=await zoomWidth();
    await page.click('[data-zoom="1"]');
    assert(await zoomWidth()>width);
    await page.keyboard.press('Escape');
    await page.waitForSelector('#reader',{state:'hidden'});
    await page.click('.view-mode button:first-child');
    assert(await page.locator('.answers input[value="B"]').isChecked());
    assert(await page.locator('#explanation').isHidden());
    assert(await page.locator('.choice-copy').first().isVisible());
    await page.click('#navigation a[href="#bookmarks"]');
    await page.waitForSelector('#saved .row');
    await page.reload();
    assert.equal(await page.locator('#saved .row').count(),2);
    await page.click('#saved .row:last-child a');
    await page.waitForSelector('.problem img[src$="/b1-11-q.webp"]',{state:'attached'});
    assert.equal(await page.locator('#explanation').isHidden(),true);
    await page.click('.grid-controls button:last-child');
    await page.waitForSelector('.numbers a[aria-label^="21 "]');
    await page.click('.numbers a');
    await page.waitForSelector('.numbers a[aria-current][aria-label^="21 "]');
    await page.click('.reveal');
    await page.click('.paging .cta');
    await page.waitForSelector('.numbers a[aria-current][aria-label^="22 "]');
    assert.equal(await page.locator('#explanation').isHidden(),true);
    await page.selectOption('#filters select[name="kind"]','FRQ');
    await page.waitForSelector('.problem:has(.reveal):not(:has(.answers))');
    await page.click('.reveal');
    await page.waitForSelector('#explanation .reasoning');
    assert(await page.locator('#explanation img').isHidden());
    await page.click('#explanation .source-guide summary');
    await page.waitForSelector('#explanation img');
    await page.click('#explanation .sheet');
    await page.waitForSelector('#reader[open]');
    await page.keyboard.press('Escape');
    await page.waitForSelector('#reader',{state:'hidden'});
    await page.click('.search-trigger');
    await page.fill('#query','kinematics');
    await page.waitForSelector('#results a[href^="#ap-physics/"]');
    await page.click('#results a[href^="#ap-physics/"]');
    await page.waitForSelector('#ap-study:visible');
    await visit('fundamentals/energy');
    await page.waitForSelector('#experiments details[open] output');
    await visit('feynman');
    await page.waitForSelector('#feynman a.resource:visible');
    await page.setViewportSize({width:375,height:815});
    await visit('ap-physics/physics-2/11/8');
    await page.waitForSelector('.mobile-jump select:visible');
    await page.click('.lesson-info .practice-link');
    await page.waitForSelector('.problem .reveal');
    assert.equal(await page.locator('#filters select[name=category]').inputValue(),'11.8');
    await page.click('.practice-menu summary');
    await page.selectOption('#filters select[name=kind]','MCQ');
    await page.click('.numbers a:nth-child(2)');
    await page.waitForSelector('.numbers a[aria-current][aria-label^="2 "]',{state:'attached'});
    assert.equal(await page.locator('.practice-menu').getAttribute('open'),null);
    await page.reload();
    await page.waitForSelector('.problem .reveal');
    assert.equal(await page.locator('#filters select[name=category]').inputValue(),'11.8');
    assert.equal(await page.locator('#filters select[name=kind]').inputValue(),'MCQ');
    assert(await page.locator('#filters [name=unique]').isChecked());
    const filteredCount=async()=>parseInt(await page.textContent('#filters [role=status]'));
    const distinct=await filteredCount();
    await page.click('.practice-menu summary');
    await page.uncheck('#filters [name=unique]');
    assert(await filteredCount()>distinct);
    await page.check('#filters [name=unique]');
    assert.equal(await filteredCount(),distinct);
    await page.click('.study-tabs a:first-child');
    await page.waitForSelector('.mobile-jump select');
    await page.selectOption('.mobile-jump select',{index:1});
    await page.waitForFunction(()=>location.hash.endsWith('/11/2'));
    await visit('ap-physics/physics-2/10/practice/b10.1-70');
    await page.waitForSelector('.review-note');
    assert.equal(await page.locator('.related-lesson').getAttribute('href'),'#ap-physics/physics-2/12/2');
    await page.click('.practice-menu summary');
    await page.selectOption('#filters [name=source]','Set 10.3');
    await page.selectOption('#filters [name=kind]','MCQ');
    await page.check('#filters [name=unique]');
    await page.fill('#filters [name=words]','#2');
    assert.equal(await filteredCount(),1);
    assert.equal(await page.textContent('.problem h2'),'Question bank · Set 10.3 · MCQ 2');
    await page.click('#filters [type=reset]');
    assert.equal(await filteredCount(),457);
    assert(!(await page.locator('#filters [name=unique]').isChecked()));
    await visit('ap-physics/physics-1/4/practice');
    await page.waitForSelector('.problem .reveal');
    assert.equal(await filteredCount(),104);
    await page.click('.practice-menu summary');
    await page.selectOption('#filters [name=category]','local');
    assert.equal(await filteredCount(),27);
    assert.equal(await page.locator('.review-note').count(),0);
    assert.match(await page.getAttribute('.related-lesson','href'),/^#ap-physics\/physics-1\/4\//);
    await page.selectOption('#filters [name=category]','review');
    assert.equal(await filteredCount(),77);
    assert.equal(await page.locator('.review-note').count(),1);
    assert.match(await page.getAttribute('.related-lesson','href'),/^#ap-physics\/physics-1\/3\//);
    await page.click('.numbers a:nth-child(2)');
    await page.waitForSelector('.review-note');
    assert.equal(await page.inputValue('#filters [name=category]'),'review');
    await page.reload();
    await page.waitForSelector('.review-note');
    assert.equal(await filteredCount(),77);
    await visit('ap-physics/physics-2/12/practice/b12.1-6');
    await page.waitForSelector('.question-text button.artwork');
    assert.equal(await page.locator('.zoom-choice').count(),5);
    for(const [i,button] of (await page.locator('.question-text button.artwork,.zoom-choice').all()).entries()) {
      const alt=await page.locator('.problem .crop img').nth(i).getAttribute('alt');
      await button.click();
      await page.waitForSelector('#reader[open] .crop img');
      assert.equal(await page.locator('#reader img').getAttribute('alt'),alt);
      const size=await zoomWidth();
      await page.click('[data-zoom="1"]');
      assert(await zoomWidth()>size);
      await page.keyboard.press('Escape');
      await page.waitForSelector('#reader',{state:'hidden'});
      assert.equal(await page.locator('.answers input:checked').count(),0);
      assert(await page.locator('#explanation').isHidden());
    }
    await visit('ap-physics/physics-1/1/practice/b1-53');
    await page.waitForSelector('img[src$="/b1-53-q.webp"]',{state:'attached'});
    assert.equal(await page.locator('.work-diagram').count(),0);
    await page.click('.reveal');
    await page.waitForSelector('.slope');
    await page.waitForSelector('.slope-triangle',{state:'hidden'});
    await page.click('.slope summary');
    await page.waitForSelector('.slope-triangle');
    await page.click('.work-diagram .expand-drawing');
    await page.waitForSelector('#reader[open] .drawing svg .slope-triangle');
    const graphSize=()=>page.locator('#reader .drawing svg').evaluate(el=>el.getBoundingClientRect().width);
    const graphWidth=await graphSize();
    await page.click('[data-zoom="1"]');
    assert(await graphSize()>graphWidth);
    await page.keyboard.press('Escape');
    await page.waitForSelector('#reader',{state:'hidden'});
    await page.click('.reveal');
    assert.equal(await page.locator('.work-diagram,#reader .slope-triangle').count(),0);
    console.log('Navigation, solution visibility, search, filters, zoom and saved items passed');
    await checkPracticeProgress(page,visit);
    const stats={lessons:0,questions:0,guides:0,figures:0,linked:0,crops:0,workedDiagrams:0};
    for (const width of quick ? [375] : [320,390,768,920,1366]) {
      await page.setViewportSize({width,height:845});
      const result=await page.evaluate(async sweep=>{
        const bad=[];
        let lessons=0, figures=0, states=0;
        await document.fonts.ready;
        const check = (ok,id)=>{if(!ok)bad.push(id)};
        const fits=id=>{
          const d=document.documentElement;
          check(d.scrollWidth<=innerWidth+1,id+' width '+d.scrollWidth);
          check(!document.querySelector('.katex-error'),id+' typesetting');
        };
        for (const c of Object.values(AP_COURSES)) {
          APStudy.render(c.slug);
          fits(c.slug);
          for (const u of c.units) {
            for (const l of u.lessons) {
              APStudy.render(c.slug,String(u.number),String(l.index));
              const p=document.querySelector('.lesson');
              check(p.querySelector('h2').textContent===l.title,l.url+' title');
              check(document.title===l.number+' '+l.title+' · '+c.title+' · Physics Hub',l.url+' tab title');
              const d=p.querySelector('.self-check details');
              check(!d.open && !d.querySelector('p').getClientRects().length,l.url+' hidden');
              {
                const help=p.querySelector('.math-help');
                check(!help.open && !help.querySelector('p').getClientRects().length,l.url+' early math help');
                help.querySelector('summary').click();
                check(help.open && help.querySelector('p').getClientRects().length && !d.open,l.url+' math help');
                checkMath(help,l.url+' math help',bad);
                fits(l.url+' math help');
                help.querySelector('summary').click();
                check(!help.open,l.url+' close math help');
              }
              check(!!l.example && p.querySelector('.example h3')?.textContent===l.example.title,l.url+' worked example');
              {
                const [hint,show]=p.querySelectorAll('.example-actions button');
                const clue=p.querySelector('#hint'), steps=p.querySelector('#derivation');
                check(clue.hidden && steps.hidden && !steps.childNodes.length,l.url+' early example');
                hint.click();
                check(!clue.hidden && clue.textContent && steps.hidden && !d.open,l.url+' hint');
                show.click();
                check(!steps.hidden && steps.childElementCount===l.example.steps.length && !d.open,l.url+' solution');
                fits(l.url+' example');
                checkMath(p,l.url,bad);
                hint.click();
                check(clue.hidden && !steps.hidden,l.url+' independent hint');
                show.click();
                check(steps.hidden && !steps.childNodes.length,l.url+' hidden example');
              }
              d.querySelector('summary').click();
              check(d.open && d.querySelector('p').getClientRects().length,l.url+' reveal');
              checkMath(d,l.url+' self-check',bad);
              for(const input of p.querySelectorAll('figure input')) {
                const el=input.closest('figure');
                const show=el.querySelector('.model-view');
                show.click();
                const preview=document.querySelector('#reader[open] .model-stage svg');
                check(preview && preview.innerHTML===el.querySelector('svg').innerHTML,l.url+' enlarged diagram');
                document.querySelector('#reader').close();
                const steps=Math.round((+input.max-Number(input.min))/Number(input.step));
                for(const v of sweep ? Array.from({length:steps+1},(_,i)=>Number(input.min)+i*Number(input.step)) : [input.min,input.max]) {
                  input.value=v;
                  input.dispatchEvent(new Event('input'));
                  check(el.querySelector('output').value.length>0 && !/undefined|NaN/.test(el.innerHTML),l.url+' figure');
                  checkDiagram(el.querySelector('svg'),l.url+' slider '+v,bad);
                  states++;
                  fits(l.url+' '+v);
                }
                figures++;
              }
              fits(l.url);
              lessons++;
            }
          }
        }
        return {bad,lessons,figures,states};
      },width===390||width===1366);
      stats.lessons=result.lessons;
      stats.figures=result.figures;
      console.log(width+'px',result.lessons+' lessons',result.states+' slider checks',result.bad.length+' layout problems');
      errors.push(...result.bad);
    }
    const widths=quick?[375]:[320,1190];
    const banks=await page.evaluate(()=>Object.values(AP_COURSES).flatMap(c=>
      c.units.filter(u=>u.questions.length).map(u=>({course:c.slug,unit:u.number}))));
    for(const width of widths)for(const {course,unit} of banks) {
      await page.setViewportSize({width,height:824});
      await visit('ap-physics/'+course+'/'+unit+'/practice');
      await page.waitForSelector('.problem .reveal');
      const result=await page.evaluate(async({unit,course,quick})=>{
        const bad=[];
        const u=AP_COURSES[course].units.find(u=>u.number===unit);
        const bank=apUnitData[u.bank];
        const ids=Object.keys(bank);
        let guides=0,questions=0,linked=0,crops=0,workedDiagrams=0;
        for(const l of u.lessons) {
          const full=ids.filter(id=>AP_TOPICS[id].includes(l.number));
          const unique=ids.some(id=>AP_REPEATS[id]);
          const head=(unique && full.find(id=>id.split('-')[0].slice(1)===l.number))||full[0];
          const distinct=new Set(full.map(id=>JSON.stringify(bank[id].reading))).size;
          APStudy.render(course,String(unit),String(l.index));
          const link=document.querySelector('.lesson-info .practice-link').hash;
          if(link!==u.url+'/practice/'+head+'?category='+l.number+(unique?'&unique=1':''))bad.push(l.url+' wrong practice link');
          APStudy.render(course,String(unit),'practice',link.split('/practice/')[1]);
          await Promise.resolve();
          if(document.querySelector('#filters [name=category]').value!==l.number ||
             document.querySelector('.related-lesson')?.hash!==l.url ||
             document.querySelector('.study-tabs a').hash!==l.url ||
             parseInt(document.querySelector('.filter-status [role=status]').textContent)!==distinct) {
            bad.push(l.url+' topic filter');
          }
          linked++;
        }
        const subset=quick?[...new Set([ids[0],ids.at(-1),ids.find(i=>bank[i].solution),ids.find(i=>bank[i].key.length===2),ids.find(i=>!bank[i].key)].filter(Boolean))]:ids;
        for(const id of subset) {
          const expect=(value,msg)=>{if(!value)bad.push(id+' '+msg)};
          APStudy.render(course,String(unit),'practice',id);
          await Promise.resolve();
          const q=bank[id], p=document.querySelector('.problem'), answer=p.querySelector('#explanation'), reveal=p.querySelector('.reveal');
          expect(document.title.startsWith((q.key?'MCQ ':'FRQ ')+id.split('-')[1]+' · ') &&
            document.title.endsWith(AP_COURSES[course].short+' Unit '+unit+' · Physics Hub'),'tab title');
          expect(p.querySelector('.sheet img').getAttribute('src').endsWith('/'+id+'-q.webp'),'question id');
          const pic=p.querySelector('.sheet img');
          try{await pic.decode()}catch{bad.push(id+' prompt decode')}
          expect(pic.naturalWidth===q.prompt[0] && pic.naturalHeight===q.prompt[1],'dimensions');
          expect(p.classList.contains('typeset') && p.querySelector('.question-text')?.offsetHeight>0 && !pic.getClientRects().length,'default reading view');
          expect(p.querySelectorAll('.choice-copy').length===q.options,'choice count');
          const art=[...p.querySelectorAll('.crop img')];
          const ordered=[...q.reading.parts.join('').matchAll(/§(\d+)§/g)].map(m=>q.reading.art[m[1]]);
          expect(art.length===ordered.length,'diagram count');
          expect(p.querySelectorAll('.zoom-choice').length===p.querySelectorAll('.choice .artwork').length,'zoom controls');
          for(const [j,img] of art.entries()) {
            try{await img.decode()}catch{bad.push(id+' crop decode')}
            const [x,y,r,b,alt]=ordered[j];
            const frame=img.closest('.crop').getBoundingClientRect();
            expect(img.alt===alt && img.naturalWidth===q.reading.sheet[2] && img.naturalHeight===q.reading.sheet[3],'diagram source');
            expect(frame.width>0 && Math.abs(frame.width*(b-y)/(r-x)-frame.height)<1,'diagram proportions');
            crops++;
          }
          for(const line of p.querySelectorAll('.reading-line'))expect(line.scrollWidth<=line.clientWidth+2,'text overflow');
          expect(answer.hidden && !answer.childNodes.length && !p.querySelector('img[src$="-a.webp"]'),'early answer');
          if(q.note)expect(p.querySelector('.given-data')?.textContent.length>0,'missing clarification');
          if(q.guideNote)expect(!p.textContent.includes(q.guideNote),'early key correction');
          const check=p.querySelector('.check-answer');
          const tile=document.querySelector('.numbers a[aria-current]');
          const feedback=p.querySelector('.check-result');
          expect(Boolean(check)===Boolean(q.key),'check control for question format');
          if (q.key) {
            const solved=tile.dataset.mark==='complete';
            const wrong=[...p.querySelectorAll('.answers input')].find(input=>!q.key.includes(input.value));
            expect(check.disabled && !feedback.textContent,'premature grading');
            wrong.click();
            if (q.key.length===2) {
              expect(check.disabled,'incomplete pair can be checked');
              p.querySelector('input[value="'+q.key[0]+'"]').click();
            }
            check.click();
            expect(feedback.textContent.startsWith('Incorrect'),'wrong choice accepted');
            expect(tile.dataset.mark===(solved?'complete':'retry'),'incorrect question mark');
            expect(answer.hidden && !answer.childNodes.length,'incorrect choice revealed solution');
            expect(document.documentElement.scrollWidth<=innerWidth+1,'retry message overflow');
            if (q.key.length===2) for(const input of p.querySelectorAll('.answers input:checked'))input.click();
          }
          for (const key of q.key) p.querySelector('input[value="'+key+'"]').click();
          if(q.key.length===2) {
            const off=p.querySelector('input:not(:checked)');
            expect(off.disabled,'third answer still allowed');
            const on=p.querySelector('input:checked');
            on.click();
            expect(!off.disabled,'choice remained disabled');
            on.click();
          }
          const selected=()=>[...p.querySelectorAll('input:checked')].map(n=>n.value).join('');
          const [reading,original]=p.querySelectorAll('.view-mode button');
          original.click();
          expect(pic.getClientRects().length && !p.querySelector('.question-text').offsetHeight && selected()===q.key,'sheet view');
          if (q.key) {
            expect(!check.disabled && !feedback.textContent,'stale result on changed selection');
            check.click();
            expect(feedback.textContent==='Correct' && tile.dataset.mark==='complete','correct choice rejected');
            expect(tile.getAttribute('aria-label').includes('Complete'),'inaccessible completion mark');
          }
          expect(document.documentElement.scrollWidth<=innerWidth+1,'sheet overflow');
          reading.click();
          expect(!pic.getClientRects().length && selected()===q.key,'lost selection');
          expect(answer.hidden && !answer.childNodes.length,'revealed by choice');
          reveal.click();
          expect(!answer.hidden && answer.childElementCount>=2 && reveal.getAttribute('aria-expanded')==='true','reveal');
          if(q.key)expect(answer.querySelector('h3').textContent.includes(q.key.split('').join(' and ')),'answer key');
          else {
            answer.querySelector('.self-grade [data-mark=retry]').click();
            expect(tile.dataset.mark==='retry','self-assessment retry');
            answer.querySelector('.self-grade [data-mark=complete]').click();
            expect(tile.dataset.mark==='complete','self-assessment complete');
          }
          if(q.solution)expect(answer.querySelector('.reasoning').innerText.length>30,'short answer');
          for(const diagram of answer.querySelectorAll('.work-diagram svg')) {
            expect(diagram.getAttribute('aria-label')?.length>5,'solution diagram description');
            const slope=diagram.closest('figure').querySelector('.slope');
            if(slope) {
              const triangle=diagram.querySelector('.slope-triangle');
              expect(getComputedStyle(triangle).visibility==='hidden','visible triangle');
              slope.querySelector('summary').click();
              expect(getComputedStyle(triangle).visibility==='visible','missing triangle');
            }
            checkDiagram(diagram,id,bad);
            workedDiagrams++;
          }
          if(q.guide) {
            const guide=answer.querySelector('img');
            if(q.solution) {
              expect(!guide.getClientRects().length,'guide open by default');
              answer.querySelector('.source-guide summary').click();
              expect(guide.getClientRects().length,'guide did not open');
              if(q.guideNote)expect(answer.querySelector('.source-guide .given-data')?.textContent.length>0,'missing guide note');
            }
            try{await guide.decode()}catch{bad.push(id+' guide decode')}
            expect(guide.naturalWidth===q.guide[0] && guide.naturalHeight===q.guide[1],'guide size');
            guides++;
          }
          expect(!p.querySelector('.katex-error'),'math');
          checkMath(p,id,bad);
          expect(document.documentElement.scrollWidth<=innerWidth+1,'page overflow');
          reveal.click();
          expect(answer.hidden && !answer.childNodes.length,'hide');
          questions++;
        }
        return {questions,guides,linked,crops,workedDiagrams,bad};
      },{unit,course,quick});
      for(const field of ['questions','guides','linked','crops','workedDiagrams'])stats[field]+=result[field];
      errors.push(...result.bad);
      console.log(width+'px',course,'unit',unit,'questions',result.questions,'guide sheets',result.guides,'issues',result.bad.length,...result.bad.slice(0,5));
    }
    assert.equal(thirdParty.size,0,'Off-site requests '+[...thirdParty]);
    assert.equal(stats.linked,184*widths.length);
    if(!quick)assert.equal(stats.questions,4813*widths.length);
    console.log('Inspected',stats,'errors',errors.length);
    if(errors.length)throw Error(errors.slice(0,60).join('\n'));
  } finally {
    await browser.close();
  }
})().catch(e=>{console.error(e);process.exitCode=1});
