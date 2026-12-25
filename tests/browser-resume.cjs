'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs');
const {chromium}=require('playwright');
const base=process.env.PHYSICS_URL||pathToFileURL(path.resolve('index.html')).href;
const entry=new URL('fundamentals/index.html',base).href;
const mac='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||(fs.existsSync(mac)?mac:undefined)});
  try {
    for(const width of [320,1280]){
      const page=await browser.newPage({viewport:{width,height:760}});
      page.setDefaultTimeout(7000);
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto(entry);
      await page.waitForSelector('.fo-chapter');
      assert.equal(page.url(),base+'#fundamentals');
      async function resume(href,focused){
        await page.goto(base+'#fundamentals');
        await page.waitForSelector('.fo-resume');
        assert.equal(await page.getAttribute('.fo-resume','href'),href);
        await page.click('.fo-resume');
        await page.waitForSelector(focused+':focus');
        assert.equal(await page.locator('.fo-answer').count(),0);
      }
      await page.goto(base+'#fundamentals/1/l1?set=lesson&at=2');
      await page.waitForSelector('.fo-prose h2:focus');
      const heading=await page.textContent('.fo-prose h2:focus');
      await resume('#fundamentals/1/l1?set=lesson&at=2','.fo-prose h2');
      assert.equal(await page.textContent('.fo-prose h2:focus'),heading);
      await page.locator('[data-model="scale"]').evaluate(node=>node.scrollIntoView({block:'start'}));
      await page.waitForFunction(()=>JSON.parse(localStorage.getItem('physics-hub:fundamentals:last')).at==='scale');
      await page.setViewportSize({width:width===320?1280:320,height:720});
      await resume('#fundamentals/1/l1?set=lesson&at=scale','[data-model="scale"]');
      const diagram=await page.locator('[data-model="scale"]').elementHandle();
      await page.click('.fo-jumps [data-at="practice"]');
      await page.waitForSelector('.fo-practice h2:focus');
      assert(await diagram.evaluate(el=>el.isConnected),'An in-lesson jump should preserve the live model');
      await diagram.dispose();
      await resume('#fundamentals/1/l1?set=lesson&at=practice','.fo-practice h2');
      await page.goto(base+'#fundamentals/17/p96');
      await page.click('#fo-reveal');
      await page.waitForSelector('#fo-solution [data-model=view17_96]');
      await page.goto(base+'#fundamentals');
      await page.click('.fo-resume');
      await page.waitForSelector('#fo-reveal');
      assert.equal(page.url(),base+'#fundamentals/17/p96');
      assert.equal(await page.locator('#fo-solution').textContent(),'');
      assert.equal(await page.locator('[data-model=view17_96]').count(),0);
      assert.deepEqual(errors,[]);
      console.log(width,'entry, section, resized diagram, practice and collapsed answer passed');
      await page.close();
    }
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
