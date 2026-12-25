// Confirm that a look-up never opens an exercise solution or leaves the reader.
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
    for(const [width,height] of [[280,720],[320,640],[375,820],[731,880],[844,390],[1280,880]]){
      const page=await browser.newPage({viewport:{width,height}});
      page.setDefaultTimeout(4500);
      const errors=[];
      page.on('pageerror',err=>errors.push(err.message));
      page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
      const open=async()=>{
        await page.click('.fo-ref-trigger:visible');
        await page.waitForSelector('#fo-reference[open]');
      };
      const select=i=>page.click('#fo-reference [data-group="'+i+'"]');
      const fill=s=>page.fill('.fo-ref-find input',s);
      const active=page.locator('.fo-ref-body > div:visible');
      const check=async()=>{
        await page.evaluate(()=>document.fonts.ready);
        const bad=await page.evaluate(()=>Array.from(document.querySelectorAll('html,#fo-reference,#fo-reference :is(.fo-ref-tools,.fo-ref-body,.fo-ref-scroll,dd,.fo-rule,.fo-element-card,.fo-convert,output)'))
          .filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+2).map(e=>[e.tagName,e.className,e.scrollWidth,e.clientWidth]));
        assert.deepEqual(bad,[],width+'px '+JSON.stringify(bad));
        assert.equal(await page.locator('.katex-error').count(),0);
      };
      await page.goto(base+'#fundamentals');
      await open();await check();
      await fill('Planck');
      assert.match(await active.innerText(),/6.62607015/);
      await page.keyboard.press('Escape');
      await page.waitForSelector('#fo-reference:not([open])',{state:'attached'});
      await page.goto(base+'#fundamentals/18/p1');
      await page.waitForSelector('#fo-reveal');
      const url=page.url();
      await open();await select(1);await check();
      await fill('micro');assert.match(await active.innerText(),/µ/);
      await fill('M');assert.equal(await active.locator('dt').count(),1);
      assert.match(await active.innerText(),/mega/);
      await select(2);await check();
      const quantity=label=>page.selectOption('[name=dimension]',{label});
      const result=()=>page.locator('.fo-convert output').innerText();
      await quantity('Temperature');
      await page.selectOption('[name=from]',{label:'°F'});
      await page.fill('[name=amount]','32');
      assert.equal(await result(),'0 °C');
      await page.click('.fo-swap');assert.equal(await result(),'89.6 °F');
      await page.fill('[name=amount]','−300');assert.match(await result(),/absolute zero/);
      await quantity('Temperature difference');await page.selectOption('[name=to]',{label:'°F'});
      assert.equal(await result(),'−540 °F');
      await quantity('Energy');await page.selectOption('[name=to]',{label:'eV'});
      await page.fill('[name=amount]','−1.602176634e−19');assert.equal(await result(),'−1 eV');
      await page.fill('[name=amount]','1.e200');await check();
      await page.fill('[name=amount]','watts');
      assert.equal(await page.getAttribute('[name=amount]','aria-invalid'),'true');
      await select(3);await check();
      await fill('integral');assert.match(await active.innerText(),/Reciprocal/);
      await select(4);await check();await fill('Moon');assert.match(await active.innerText(),/3.82/);
      await select(5);await check();
      await fill('Cu');assert.match(await active.innerText(),/63.546/);
      await fill('118');assert.match(await active.innerText(),/Oganesson/);
      await fill('unknown');assert.match(await active.innerText(),/No matches/);
      await fill('');
      const options=page.locator('.fo-element-list');
      assert.equal(await options.locator('option').count(),118);
      await options.selectOption('13');
      assert.match(await active.innerText(),/Aluminum/);
      if(width>730){
        await page.click('.fo-periodic [data-z="24"]');
        await page.keyboard.press('ArrowRight');
        assert.equal(await options.inputValue(),'25');
        await page.keyboard.press('End');
        assert.equal(await options.inputValue(),'118');
        await page.keyboard.press('Home');
        assert.equal(await options.inputValue(),'1');
      }
      await check();
      await page.click('#fo-reference [data-close]');
      assert.equal(page.url(),url);
      assert.equal(await page.locator('#fo-solution').innerHTML(),'');
      assert.equal(await page.getAttribute('#fo-reveal','aria-expanded'),'false');
      await page.click('#fo-reveal');
      assert(await page.locator('.fo-answer').isVisible());
      await open();await page.goto(base+'#fundamentals/18/l1');
      await page.waitForSelector('.fo-prose');
      assert.equal(await page.locator('dialog[open],.fo-answer').count(),0);
      await open();await check();
      await page.keyboard.press('Escape');
      assert.deepEqual(errors,[]);
      console.log(width+' × '+height+' reference and hidden solutions passed.');
      await page.close();
    }
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
