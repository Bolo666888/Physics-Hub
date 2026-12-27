// Exercise the shared shell across AP, Fundamentals and the older example links.
'use strict';
const { chromium }=require('playwright');
const { existsSync }=require('node:fs');
const { resolve }=require('node:path');
const { pathToFileURL }=require('node:url');
const assert=require('node:assert/strict');
const mac='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const base=process.env.PHYSICS_URL || pathToFileURL(resolve('index.html')).href;

async function checkHomeWave(page,width) {
  const wave=page.locator('#home .wave');
  const box=await wave.boundingBox();
  if(width===375)return assert.equal(box,null);
  assert(box);
  const line=wave.locator('polyline').first();
  const rest=await line.getAttribute('points');
  const waitForRest=()=>page.waitForFunction(points=>
    document.querySelector('#home .wave polyline').getAttribute('points')===points,rest);
  const hover=async()=>{
    await page.mouse.move(box.x+box.width/2,box.y+box.height/2);
    await page.waitForFunction(points=>
      document.querySelector('#home .wave polyline').getAttribute('points')!==points,rest);
  };
  await page.emulateMedia({reducedMotion:'no-preference'});
  await hover();
  await page.mouse.move(1,1);
  await waitForRest();
  await hover();
  await page.emulateMedia({reducedMotion:'reduce'});
  await waitForRest();
  await page.mouse.move(box.x+box.width*.7,box.y+box.height*.3,{steps:5});
  assert.equal(await line.getAttribute('points'),rest);
  await page.emulateMedia({reducedMotion:'no-preference'});
}

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||(existsSync(mac)?mac:undefined)});
  try {
    for(const width of [375,1280]) {
      const page=await browser.newPage({viewport:{width,height:850}});
      page.setDefaultTimeout(14000);
      const errors=[],downloads=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('response',r=>{if(r.status()>=400)errors.push([r.url(),r.status()]);});
      page.on('request',r=>{
        if(/\/fundamentals\/(chapters\/|models\.|nuclides\.|experiments\.)/.test(r.url()))downloads.push(r.url());
      });
      const click=selector=>page.locator(selector).first().click();
      const show=selector=>page.locator(selector).first().waitFor({state:'visible'});
      const theme=async name=>assert.equal(await page.getAttribute('html','data-theme'),name);
      const closed=async()=>{
        await show('#fo-reveal');
        assert.equal(await page.getAttribute('#fo-reveal','aria-expanded'),'false');
        assert.equal(await page.textContent('#fo-solution'),'');
        assert.equal(await page.locator('.fo-answer,.fo-steps').count(),0);
      };
      const saved=async()=>{
        if(await page.locator('.menu-trigger').isVisible())await click('.menu-trigger');
        await click('#navigation [href="#bookmarks"]');
        await show('#saved a.ap');
      };
      await page.goto(base);
      await show('#home .card.fundamentals a');
      await theme('light');
      await checkHomeWave(page,width);
      assert.equal(await page.locator('script[src*="katex.min.js"]').count(),1);
      await click('a[href="#ap-physics"]');
      await click('#ap-courses [data-course="physics-1"] .save');
      await click('.brand');
      await click('#home .card.fundamentals a');
      await show('#fo-index .fo-chapter');
      assert.equal(await page.locator('.fo-chapter').count(),20);
      await click('#fo-index .fo-ref-trigger');
      await click('#fo-reference [data-group="5"]');
      assert.equal(await page.locator('.fo-periodic button').count(),118);
      await page.keyboard.press('Escape');
      assert.deepEqual(downloads,[]);
      await click('.search-trigger');
      await page.fill('#query','ch 1 p13');
      await page.press('#query','Enter');
      await closed();
      assert(page.url().endsWith('#fundamentals/1/p13'));
      await click('#fo-mark');
      await click('.fo-title .save');
      await click('.theme-toggle');
      await theme('dark');
      await closed();
      await click('#fo-reveal');
      await show('.fo-answer');
      await click('.theme-toggle');
      await theme('light');
      await show('.fo-answer');
      await saved();
      assert.equal(await page.locator('#saved .row').count(),2);
      assert.equal(await page.locator('#fo-solution').count(),0);
      await click('.theme-toggle');
      await page.reload();
      await theme('dark');
      const link=page.locator('#saved a.fundamentals');
      await page.getByText('Problem 13 · Three unsynchronized clocks',{exact:true}).waitFor();
      await link.click();
      await closed();
      assert.equal(await page.getAttribute('#fo-mark','aria-pressed'),'true');
      await saved();
      await click('#saved a.ap');
      await show('#ap-study .unit-link');
      await click('#ap-study .unit-link a');
      await show('.lesson .model-view');
      await click('.brand');
      await click('#home a[href="#fundamentals"]');
      await click('.fo-volumes a:last-child');
      await page.waitForFunction(()=>document.querySelectorAll('.fo-chapter').length===24);
      await click('.fo-ch-row > a');
      await show('.fo-article');
      assert(page.url().includes('#fundamentals/21/l1'));
      await click('.theme-toggle');
      await theme('light');
      await show('.fo-model .fo-indicators strong');
      await click('.fo-model:has(.fo-indicators) .fo-expand');
      await show('.fo-zoom-view svg');
      for (let i=0;i<2;i++){
        const result=await page.evaluate(()=>{
          const rgb=c=>c.match(/\d+/g).slice(0,3).map(Number);
          const luminance=c=>rgb(c).map(a=>a/255).map(a=>a<=.04045?a/12.92:((a+.055)/1.055)**2.4)
            .reduce((s,a,j)=>s+a*[.2126,.7152,.0722][j],0);
          const contrast=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
          const inks=[...document.querySelectorAll('#fo-zoom .fo-indicators strong')];
          const style=n=>getComputedStyle(n);
          return [luminance(style(document.querySelector('#fo-zoom svg')).backgroundColor),
            ...inks.map(n=>contrast(luminance(style(n).color),luminance(style(n.parentElement).backgroundColor)))];
        });
        assert(result[0]<.1 && result.length>1 && result.slice(1).every(c=>c>=4.5),JSON.stringify(result));
        await page.keyboard.press('Escape');
        await page.waitForSelector('#fo-zoom figure',{state:'detached'});
        if(!i){
          await click('.theme-toggle');
          await click('.fo-model:has(.fo-indicators) .fo-expand');
          await show('.fo-zoom-view svg');
        }
      }
      await page.goto(base+'#fundamentals/waves');
      await show('#slider-waves');
      await page.press('#slider-waves','End');
      assert.equal(await page.inputValue('#slider-waves'),'880');
      await click('.brand');
      await click('#home [href="#feynman"]');
      await show('#feynman h1');
      assert.deepEqual(errors,[]);
      console.log(width,'shared theme, navigation, lazy loading, bookmarks, progress, solution controls, diagrams and legacy links passed');
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
