'use strict';
const { chromium }=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const mac='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const base=process.env.PHYSICS_URL||pathToFileURL(path.resolve('index.html')).href;
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||(fs.existsSync(mac)?mac:undefined)});
  try {
    for(const width of [1280,320]){
      const touch=width<500,errors=[];
      const page=await browser.newPage({viewport:{width,height:875},hasTouch:touch});
      page.setDefaultTimeout(5000);
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto(base+'#fundamentals/40/l5');
      const table=page.locator('[data-model="atTable"]');
      await table.locator('[data-element="1"]').waitFor();
      await table.locator('svg').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
      const z=table.locator('input').first(),mode=table.locator('input').last();
      assert.equal(await table.locator('[data-element]').count(),118);
      const pick=async Z=>{
        const box=table.locator('[data-element="'+Z+'"] rect').last();
        if(touch)await box.tap();else await box.click();
        assert.equal(+await z.inputValue(),Z);
        assert.equal(await table.locator('svg text').first().evaluate(t=>t.textContent.split(' ')[0]),String(Z));
        assert.equal(await table.locator('.fo-indicators strong').first().textContent(),
            await table.locator('[data-element="'+Z+'"] text').textContent());
      };
      for(let Z=1;Z<=118;Z++)await pick(Z);
      await z.press('Home');
      assert.equal(await table.locator('.fo-indicators strong').first().textContent(),'H');
      await z.press('End');
      assert.equal(await table.locator('.fo-indicators strong').first().textContent(),'Og');
      assert.match(await table.innerText(),/Simple n/);
      await pick(29);
      assert.match(await table.innerText(),/3d¹⁰\s+4s¹/);
      await mode.press('ArrowLeft');
      assert.match(await table.innerText(),/3d⁹\s+4s²/);
      await mode.press('ArrowRight');
      assert.match(await table.innerText(),/3d¹⁰\s+4s¹/);
      assert.deepEqual(errors,[]);
      await page.close();
      console.log('Periodic table',width,touch?'touch':'mouse','all 118 selections, keyboard and configuration switch passed.');
    }
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
