'use strict';
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const mac='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||(fs.existsSync(mac)?mac:undefined)});
  try {
    const page=await browser.newPage({viewport:{width:370,height:815}});
    page.setDefaultTimeout(4000);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const base=process.env.PHYSICS_URL||pathToFileURL(path.resolve('index.html')).href;
    await page.goto(base+'#fundamentals/15/l1');
    await page.waitForSelector('.fo-run');
    const holder=page.locator('.fo-article figure').first();
    const ids=await page.evaluate(()=>Object.keys(PhysicsModels.motion));
    for (const id of ids) {
      const info=await holder.evaluate((el,id)=>{
        // A fresh figure discards all previous draw and playback listeners.
        const fresh=el.cloneNode(false);
        fresh.dataset.model=id;
        el.replaceWith(fresh);
        PhysicsModels.render(fresh);
        el=fresh;
        const [idx,seconds,loop]=PhysicsModels.motion[id];
        const slider=el.querySelectorAll('input')[idx];
        el.querySelector('.fo-rewind').click();
        const limit=Number(slider.min);
        if(slider.valueAsNumber!==limit)throw Error(id+' did not reset');
        el.querySelector('.fo-run').click();
        return {idx,seconds,loop,limit};
      },id);
      await page.waitForFunction(({idx,limit})=>
        document.querySelectorAll('.fo-article figure:first-of-type input')[idx].valueAsNumber>limit,info);
      const result=await holder.evaluate((el,{idx})=>{
        const slider=el.querySelectorAll('input')[idx];
        const toggle=el.querySelector('.fo-run');
        if(toggle.getAttribute('aria-pressed')!=='true')return 'not playing';
        toggle.click();
        if(toggle.getAttribute('aria-pressed')!=='false')return 'not paused';
        if(/NaN|undefined|Infinity/.test(el.querySelector('svg').innerHTML))return 'invalid SVG';
        if(el.scrollWidth>el.clientWidth+1)return 'overflow';
        el.querySelector('.fo-rewind').click();
        if(slider.valueAsNumber!==Number(slider.min))return 'not rewound';
        if(el.querySelector('.fo-run').textContent!=='Play')return 'wrong label';
        return 'ok';
      },info);
      assert.equal(result,'ok',id);
    }
    await page.reload();
    await holder.locator('.fo-rewind').click();
    await holder.locator('.fo-motion select').selectOption('.5');
    await holder.locator('.fo-run').click();
    await page.waitForFunction(()=>document.querySelector('.fo-article figure input').valueAsNumber>0);
    const time=holder.locator('input').first();
    await time.press('ArrowRight');
    assert.equal(await holder.locator('.fo-run').getAttribute('aria-pressed'),'false');
    await time.press('End');
    await holder.locator('.fo-run').click();
    assert(Number(await time.inputValue())<1);
    await page.evaluate(()=>{location.hash='fundamentals/7/l2';});
    await page.waitForSelector('[data-model=workangle]');
    assert(await page.locator('[data-model=workangle]').innerText().then(t=>t.includes('Parallel force')));
    assert.deepEqual(errors,[]);
    console.log(ids.length,'models played, paused and rewound. Keyboard, slider, restart and navigation verified.');
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
