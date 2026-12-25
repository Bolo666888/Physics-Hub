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
      await page.goto(base+'#fundamentals/44/l2');
      const balance=page.locator('[data-model="ptBalance"]');
      const preset=balance.locator('[data-pt-preset]');
      await preset.waitFor();
      const read=()=>balance.locator('.fo-pt-work').innerText();
      const rows=await page.evaluate(()=>PhysicsModels.ptExamples);
      for(const [i,[,left,right]] of rows.entries()){
        await preset.selectOption(String(i));
        assert.deepEqual(await balance.locator('[data-pt="in"]').evaluateAll(els=>els.map(e=>e.value).filter(Boolean)),left);
        assert.deepEqual(await balance.locator('[data-pt="out"]').evaluateAll(els=>els.map(e=>e.value).filter(Boolean)),right);
        assert.doesNotMatch(await read(),/undefined|NaN|Choose at least/);
        assert.equal(await balance.locator('tbody tr').count(),8);
      }
      const first=balance.locator('[data-pt="in"]').first();
      await first.selectOption('');
      await balance.locator('[data-pt="in"]').last().selectOption('');
      assert.match(await read(),/Choose at least/);
      assert.equal(await preset.inputValue(),'custom');
      await balance.locator('[data-pt-reset]').click();
      assert.equal(await preset.inputValue(),String(rows.length-1));
      assert.match(await read(),/−605\.200 MeV/);
      await first.selectOption('pip');
      await balance.locator('[data-pt="out"]').first().selectOption('kp');
      assert.doesNotMatch(await read(),/Strangeness changes/);
      assert.match(await read(),/Extra collision energy/);
      const checked=await balance.evaluate(el=>{
        const option=el.querySelector('[data-pt="out"]');
        let n=0;
        for(const choice of option.options){
          option.value=choice.value;
          option.dispatchEvent(new Event('change'));
          if(el.scrollWidth>el.clientWidth+1||document.documentElement.scrollWidth>innerWidth+1)throw Error(choice.textContent+' caused page overflow.');
          n++;
        }
        return n;
      });
      await page.goto(base+'#fundamentals/44/l3');
      const builder=page.locator('[data-model="ptBuilder"]');
      const type=builder.locator('input').first(),third=builder.locator('input').last();
      await type.waitFor();
      assert.equal(await third.isVisible(),true);
      await type.press('End');
      assert.equal(await third.isVisible(),false);
      assert.match(await builder.innerText(),/Meson/);
      await type.press('Home');
      assert.equal(await third.isVisible(),true);
      const cases=await builder.evaluate(el=>{
        const inputs=el.querySelectorAll('input');
        let n=0;
        const set=(k,v)=>{inputs[k].value=v;inputs[k].dispatchEvent(new Event('input'));};
        for(let t=0;t<3;t++){
          set(0,t);
          for(let i=0;i<6;i++)for(let j=0;j<6;j++){
            set(1,i);set(2,j);
            for(let k=0;k<(t===2?1:6);k++){
              if(t!==2)set(3,k);
              const svg=el.querySelector('svg'),r=svg.getBBox();
              const preview=svg.querySelector('text:last-child').textContent;
              if(!preview||r.x<0||r.x+r.width>500)throw Error('Invalid quark label '+[t,i,j,k,preview]);
              n++;
            }
          }
        }
        return n;
      });
      assert.equal(cases,468);
      assert.deepEqual(errors,[]);
      await page.close();
      console.log(width,rows.length,'reaction presets,',checked,'product choices, reset, and',cases,'valence selections passed.');
    }
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
