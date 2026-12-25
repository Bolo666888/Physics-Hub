// Run in Chrome with Playwright from the website root. The default tests offline file:// access.
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const base=process.env.PHYSICS_URL||pathToFileURL(path.resolve('index.html')).href;
const mac='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||(fs.existsSync(mac)?mac:undefined)});
  try{
    for (const width of [320,768,1280]){
      const page=await browser.newPage({viewport:{width,height:790}});
      const errors=[],loaded=new Set();
      page.setDefaultTimeout(6000);
      page.on('pageerror',err=>errors.push(err.message));
      page.on('requestfailed',r=>errors.push(r.url()));
      page.on('request',r=>{
        const chapter=r.url().match(/\/chapters\/(\d+)\.js/);
        if (chapter) loaded.add(+chapter[1]);
        if(!r.url().startsWith('data:') && new URL(r.url()).origin!==new URL(base).origin)errors.push(r.url());
      });
      const box=page.locator('.fo-filter input');
      const filter=page.locator('.fo-result-tools select');
      const rows=page.locator('.fo-hit a');
      async function checkPage() {
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
        assert.equal(await page.locator('.fo-answer,.fo-steps').count(),0);
      }
      async function search(q) {
        await box.fill(q);
        await page.waitForFunction(()=>!document.querySelector('.fo-desc').textContent.includes('Searching'));
        await checkPage();
      }
      await page.goto(base+'#fundamentals/v2');
      await box.waitFor();
      assert.equal(loaded.size,0);
      await search('ch. 14, problem 23');
      assert.deepEqual([...loaded],[14]);
      assert.equal(await rows.count(),1);
      assert.equal(await rows.first().getAttribute('href'),'#fundamentals/14/p23');
      await box.press('Enter');
      await page.waitForSelector('#fo-reveal');
      await checkPage();
      await page.click('#fo-reveal');
      await page.waitForSelector('.fo-answer');
      await page.goBack();
      await rows.first().waitFor();
      assert.equal(await box.inputValue(),'ch. 14, problem 23');
      await checkPage();
      await search('vol 1 page 58');
      assert.equal(await rows.count(),10);
      assert.match(await rows.first().textContent(),/Problem 34/);
      assert.match(await rows.nth(1).textContent(),/Meeting a moving car/);
      await search('2.4.1');
      assert.equal(await rows.count(),2);
      await filter.selectOption('s');
      assert.equal(await rows.count(),1);
      assert.equal(await rows.first().getAttribute('href'),'#fundamentals/2/s4.1');
      await filter.selectOption('');
      await box.fill('energy');
      await box.fill('3 q5');
      await rows.first().waitFor();
      assert.equal(await rows.first().getAttribute('href'),'#fundamentals/3/q5');
      await search('unsynchronized clocks');
      assert.equal(loaded.size,44);
      assert.equal(await rows.count(),1);
      assert.match(await rows.first().textContent(),/Three unsynchronized clocks/);
      await page.click('.fo-hit .save');
      await search('energy');
      await filter.selectOption('p');
      assert.equal(await rows.count(),24);
      await page.click('.fo-more');
      assert.equal(await rows.count(),48);
      const chosen=rows.nth(27);
      await chosen.scrollIntoViewIfNeeded();
      const y=await page.evaluate(()=>scrollY);
      await chosen.click();
      await page.waitForSelector('#fo-mark');
      await page.click('#fo-mark');
      await page.goBack();
      await chosen.waitFor();
      assert.equal(await box.inputValue(),'energy');
      assert.equal(await filter.inputValue(),'p');
      assert.equal(await rows.count(),48);
      assert.match(await chosen.textContent(),/Completed/);
      assert(Math.abs(y-await page.evaluate(()=>scrollY))<90);
      await search('');
      assert.equal(await page.locator('.fo-chapter').count(),24);
      await search('"><p>zzz&lt;');
      assert.equal(await rows.count(),0);
      assert.equal(await page.locator('.fo-matches *').count(),0);
      await page.goto(base+'#bookmarks');
      await page.reload();
      await page.waitForSelector('#saved strong:has-text("Three unsynchronized clocks")');
      await page.click('#saved a');
      await page.waitForSelector('#fo-reveal');
      await checkPage();
      await page.click('.search-trigger');
      await page.fill('#query','p14');
      assert.equal(await page.locator('#results a').first().getAttribute('href'),'#fundamentals/1/p14');
      await page.press('#query','Enter');
      await page.waitForSelector('h1:has-text("microcentury")');
      await checkPage();
      await page.click('.search-trigger');
      await page.fill('#query','simultaneous readings');
      await page.locator('#results a[href*="?q="]').first().click();
      await page.waitForSelector('.fo-hit a[href="#fundamentals/1/p13"]');
      assert.equal(await box.inputValue(),'simultaneous readings');
      await checkPage();
      assert.deepEqual(errors,[]);
      console.log(width,'search, lazy chapters, history, bookmarks and solution isolation passed');
      await page.close();
    }
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
