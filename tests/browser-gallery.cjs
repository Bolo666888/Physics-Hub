'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const fs=require('node:fs');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const base=process.env.PHYSICS_URL||pathToFileURL(path.resolve('index.html')).href;
const mac='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||(fs.existsSync(mac)?mac:undefined)});
  try{
    for(const width of [320,768,1280]){
      const page=await browser.newPage({viewport:{width,height:760}});
      const errors=[],loads=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('request',req=>{if(/chapters\/\d+\.js/.test(req.url()))loads.push(req.url());});
      page.setDefaultTimeout(6500);
      await page.goto(base+'#fundamentals/v2');
      await page.click('#fo-index a[href="#fundamentals/lab"]');
      const input=page.locator('#fo-gallery input[type=search]'),chapter=page.locator('#fo-gallery select');
      const check=page.locator('#fo-gallery input[type=checkbox]'),links=page.locator('.fo-g-card a');
      const status=page.locator('.fo-g-summary [role=status]');
      await input.waitFor();
      const total=await page.evaluate(()=>physicsGallery.length);
      assert.match(await status.textContent(),new RegExp(total+' examples across 44 chapters'));
      assert.equal(await links.count(),12);
      async function verify(){
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
        assert.equal(await page.locator('.fo-answer,.fo-steps,#fo-reveal').count(),0);
      }
      async function opened(id){
        await page.waitForFunction(id=>document.activeElement.dataset.model===id,id);
        const y=await page.evaluate(()=>document.activeElement.getBoundingClientRect().top);
        assert(y>=-1&&y<60,'unexpected position '+y);
        await verify();
      }
      await page.waitForFunction(()=>document.querySelector('[data-preview]')?.shadowRoot?.querySelector('svg'));
      await verify();
      await input.fill('"><no-such-topic>');
      assert.equal(await links.count(),0);
      await page.click('.fo-g-clear');
      await chapter.selectOption('44');
      await page.click('.fo-g-more');
      assert((await links.count())>=22);
      await check.check();
      assert.equal(await page.locator('.fo-g-list em').count(),await links.count());
      await check.uncheck();
      await input.fill('44.2');
      assert.deepEqual(await links.locator('[data-preview]').evaluateAll(items=>items.map(item=>item.dataset.preview)),
        ['ptFlavor','ptBalance','ptMaps','ptFlow']);
      await page.locator('.fo-g-card:has([data-preview=ptBalance]) .save').click();
      assert.equal(loads.length,0);
      await page.locator('a:has([data-preview=ptBalance])').click();
      await opened('ptBalance');
      assert.equal(loads.length,1);
      assert.equal(await page.locator('[data-model=ptBalance] .fo-g-pin').getAttribute('aria-pressed'),'true');
      await page.goBack();
      await input.waitFor();
      assert.equal(await input.inputValue(),'44.2');
      assert.equal(await chapter.inputValue(),'44');
      await page.click('.fo-g-clear');
      await check.check();
      await page.click('.fo-g-more');
      const chosen=links.nth(19);
      await chosen.scrollIntoViewIfNeeded();
      const y=await page.evaluate(()=>scrollY);
      const href=await chosen.getAttribute('href');
      const id=href.split('at=')[1];
      await chosen.click();
      await opened(id);
      await page.click('.fo-model:focus .fo-g-pin');
      await page.goBack();
      await chosen.waitFor();
      assert.equal(await links.count(),24);
      assert(await check.isChecked());
      assert.equal(await chosen.getAttribute('href'),href);
      assert(Math.abs(y-await page.evaluate(()=>scrollY))<70,'Lost place on return');
      await page.goto(base+'#bookmarks');
      await page.reload();
      await page.click('#saved a[href="'+href+'"]');
      await opened(id);
      await page.click('.fo-model:focus .fo-g-pin');
      await page.goto(base+'#fundamentals/lab?q=orbital');
      await input.waitFor();
      assert.equal(await input.inputValue(),'orbital');
      await input.fill('periodic table');
      await input.press('Enter');
      await opened('atTable');
      await page.goto(base+'#fundamentals/energy');
      await page.waitForSelector('#slider-energy');
      await verify();
      await page.click('.fo-lab-views a:first-child');
      await input.waitFor();
      assert(!await page.locator('#slider-energy').isVisible());
      await page.click('.fo-lab-views a:last-child');
      await page.waitForSelector('#experiments .row');
      assert.equal(await page.locator('.fo-g-card').count(),0);
      assert.deepEqual(errors,[]);
      console.log(width,'gallery filters, bookmarks, previews, navigation and shortcuts passed.');
      await page.close();
    }
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
