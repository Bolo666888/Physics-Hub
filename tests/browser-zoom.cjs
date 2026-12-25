'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const base=process.env.PHYSICS_URL||pathToFileURL(path.resolve('index.html')).href;
const mac='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||(fs.existsSync(mac)?mac:undefined)});
  try{
    for (const width of [320,768,1280]) {
      const page=await browser.newPage({viewport:{width,height:768},hasTouch:width<500});
      page.setDefaultTimeout(5500);
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      const visit=path=>page.goto(base+'#fundamentals/'+path);
      const tap=selector=>width<500?page.tap(selector):page.click(selector);
      const dialog=page.locator('#fo-zoom');
      const figure=dialog.locator('figure');
      const chart=dialog.locator('svg[role=img]');
      const slider=figure.locator('input').first();
      async function open(selector) {
        await tap(selector+' .fo-expand');
        await dialog.waitFor({state:'visible'});
        assert.equal(await figure.count(),1);
        assert(await dialog.evaluate(d=>d.clientWidth+1>=d.scrollWidth));
        assert(await chart.evaluate(s=>s.clientWidth>=497));
      }
      async function close() {
        await tap('#fo-zoom [data-close]');
        await page.waitForSelector('#fo-zoom figure',{state:'detached'});
        assert.equal(await page.locator('#fo-reader .fo-expand:focus').count(),1);
        assert.equal(await page.locator('.fo-model-slot').count(),0);
      }
      await visit('2/l5');
      await open('[data-model=fall]');
      const size=await chart.evaluate(s=>s.clientWidth);
      await tap('#fo-zoom [data-in]');
      assert(await chart.evaluate(s=>s.clientWidth)>size);
      await tap('#fo-zoom [data-fit]');
      assert(await chart.evaluate(s=>s.clientWidth<=s.parentElement.clientWidth));
      await slider.press('End');
      assert.equal(await slider.inputValue(),'4');
      await close();
      assert.equal(await page.locator('[data-model=fall] input').inputValue(),'4');
      await tap('[data-model=fall] svg');
      await dialog.waitFor({state:'visible'});
      await tap('#fo-zoom .fo-run');
      await page.waitForFunction(()=>document.querySelector('#fo-zoom input').valueAsNumber<3);
      await tap('#fo-zoom .fo-run');
      const current=await slider.inputValue();
      await page.keyboard.press('Escape');
      await page.waitForSelector('#fo-zoom figure',{state:'detached'});
      assert.equal(await page.locator('[data-model=fall] input').inputValue(),current);

      await visit('40/l5');
      await open('[data-model=atTable]');
      await tap('#fo-zoom [data-element="75"] rect:last-of-type');
      assert.equal(await slider.inputValue(),'75');
      await close();
      assert.equal(await page.locator('[data-model=atTable] input').first().inputValue(),'75');
      await visit('42/l2');
      await open('[data-model=nuChart]');
      await tap('#fo-zoom [data-protons="77"][data-neutrons="119"]');
      assert.equal(await slider.inputValue(),'77');
      await close();
      await visit('2/p3');
      await page.waitForSelector('#fo-reveal');
      assert.equal(await page.locator('#fo-solution figure').count(),0);
      await tap('#fo-reveal');
      await open('#fo-solution');
      await close();
      await tap('#fo-reveal');
      assert.equal(await page.locator('#fo-solution figure,#fo-zoom figure').count(),0);
      await tap('#fo-reveal');
      await open('#fo-solution');
      await page.goBack();
      await page.waitForSelector('[data-model=nuChart]');
      assert.equal(await figure.count(),0);
      assert.equal(await dialog.isVisible(),false);
      await page.goForward();
      await page.waitForSelector('#fo-reveal');
      assert.equal(await page.locator('#fo-solution').textContent(),'');
      assert.deepEqual(errors,[]);
      console.log(width,'zoom, playback, chart selections, keyboard and hidden solution history passed');
      await page.close();
    }
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
