// Run from the website root with Playwright. Optional chapter numbers restrict coverage.
'use strict';
const { chromium }=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const mac='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const base=process.env.PHYSICS_URL||pathToFileURL(path.resolve('index.html')).href;
const numbers=process.argv.slice(2).filter(x=>/^\d+$/.test(x)).map(Number);
const check=numbers.length?numbers:Array.from({length:44},(_,i)=>i+1);
const widths=process.env.WIDTHS?.split(',').map(Number)||[1280,320];
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||(fs.existsSync(mac)?mac:undefined)});
 try {
  for(const width of widths) {
   const page=await browser.newPage({viewport:{width,height:875}});
   page.setDefaultTimeout(5500);
   if(process.argv.includes('--night'))await page.addInitScript(()=>{
    localStorage.setItem('physics-hub:theme','dark');
   });
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('requestfailed',r=>errors.push([r.url(),r.failure()]));
   page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
   page.on('request',r=>{if(!r.url().startsWith('data:')&&new URL(r.url()).origin!==new URL(base).origin)errors.push(r.url())});
   await page.goto(base);
   const click=q=>page.locator(q).first().click();
   await click('a[href="#fundamentals"]');
   await page.waitForSelector('.fo-chapter');
   assert.equal(await page.locator('.fo-chapter').count(),20);
   await click('.fo-volumes a:last-child');
   await page.waitForFunction(()=>document.querySelectorAll('.fo-chapter').length===24);
   await page.fill('.fo-filter input','interference');
   assert(await page.locator('.fo-matches a').count()>0);
   await page.fill('.fo-filter input','1');
   assert.equal(await page.locator('.fo-chapter').count(),1);
   await click('.fo-ch-row > a');
   await page.waitForSelector('.fo-article');
   await click('.fo-mode a:last-child');
   await page.waitForSelector('#fo-reveal');
   if(width<=940) await click('.fo-open');
   await click('.fo-kind:last-child summary');
   await click('[data-num="p13"]');
   await page.waitForSelector('[data-num="p13"][aria-current]',{state:'attached'});
   await click('#fo-reveal');
   await page.waitForSelector('.fo-answer');
   await click('#fo-mark');
   await click('.fo-title .save');
   await click('.fo-review');
   await click('.fo-return');
   assert.equal(await page.locator('#fo-reveal').getAttribute('aria-expanded'),'false');
   await page.reload();
   await page.waitForSelector('#fo-mark[aria-pressed=true]');
   assert.equal(await page.locator('.fo-answer').count(),0);
   await page.evaluate(()=>{location.hash='bookmarks'});
   await click('#saved a[href="#fundamentals/1/p13"]');
   await page.waitForSelector('#fo-reveal');
   await page.evaluate(()=>{location.hash='fundamentals/waves'});
   await page.waitForSelector('#slider-waves');
   await page.evaluate(()=>{location.hash='fundamentals'});
   await click('.fo-resume');
   await page.waitForSelector('#fo-reveal');
   await click('#fo-reveal');
   await click('.fo-pager > a:last-child');
   await page.waitForFunction(()=>location.hash.endsWith('/p14')&&document.querySelector('.fo-article h1')?.textContent.includes('microcentury'));
   assert.equal(await page.locator('.fo-answer').count(),0);
   await page.evaluate(()=>document.fonts.ready);
   let total=0;
   for(const n of check) {
    const result=await page.evaluate(async n=>{
      const bad=[];
      let checked=0;
      const chapter=physicsVolumes[n-1];
      async function visit(id) {
        history.replaceState(null,'','#fundamentals/'+n+'/'+id);
        await Fundamentals.navigate(true,String(n),id);
        const scope=document.querySelector('.fo-article');
        if (!scope) throw Error('No reader '+id);
        if (!document.fonts.check('16px KaTeX_Main')) await document.fonts.ready;
        return scope;
      }
      function verify(scope,id) {
        const record=msg=>bad.push(n+'-'+id+' '+msg);
        if(document.documentElement.scrollWidth>innerWidth+1)record('page too wide');
        if(scope.querySelector('.katex-error'))record('math error');
        if(scope.querySelector('.fo-model:empty'))record('no model');
        for (const math of scope.querySelectorAll('p .fo-quantity, .fo-math, h2 .katex, h3 .katex')) {
          if (math.scrollWidth>math.clientWidth+2)record('overflow '+math.querySelector('annotation')?.textContent);
        }
        for (const svg of scope.querySelectorAll('figure svg')) {
          const labels=Array.from(svg.querySelectorAll('text'));
          const box=svg.viewBox.baseVal, a=svg.getBBox();
          if(a.x<box.x-1 || a.y<box.y-1 || a.x+a.width>box.width+1 || a.y+a.height>box.height+1) record('clipped model '+svg.parentElement.dataset.model);
          for(let i=0;i<labels.length;i++) for(let j=i+1;j<labels.length;j++){
            const p=labels[i].getBoundingClientRect(),q=labels[j].getBoundingClientRect();
            if(Math.min(p.right,q.right)-Math.max(p.left,q.left)>2&&Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top)>3)record('overlap '+labels[i].textContent+' '+labels[j].textContent);
          }
          // A PNG's base64 payload can coincidentally include "NaN". Check the SVG markup itself.
          const markup=svg.innerHTML.replace(/data:image\/png;base64,[A-Za-z0-9+/=]+/g,'');
          if(/NaN|Infinity|undefined/.test(markup)) record('invalid SVG '+svg.parentElement.dataset.model);
        }
      }
      function verifyControls(scope,id) {
        for(const input of scope.querySelectorAll('.fo-model input')){
          const old=input.value;
          for(const val of [input.min,input.max,old]){
            input.value=val;input.dispatchEvent(new Event('input',{bubbles:true}));
            verify(scope,id+'='+val);
          }
        }
      }
      for(let i=1;i<=chapter.lessons.length;i++){
        const scope=await visit('l'+i);
        verify(scope,'l'+i);
        verifyControls(scope,'l'+i);
      }
      for (const id of PhysicsBook.entries(n)){
        const scope=await visit(id);
        const button=scope.querySelector('#fo-reveal');
        const result=scope.querySelector('#fo-solution');
        const fail=msg=>bad.push(n+'-'+id+' '+msg);
        if(!result.hidden||result.textContent||button.getAttribute('aria-expanded')!=='false')fail('premature solution');
        if(!scope.querySelector('.fo-prompt')?.textContent.trim())fail('missing prompt');
        button.click();
        if(result.hidden||button.getAttribute('aria-expanded')!=='true'||!result.querySelector('.fo-answer p')?.textContent.trim()||!result.querySelector('li')?.textContent.trim())fail('missing solution');
        verify(scope,id);
        verifyControls(scope,id);
        button.click();
        if(!result.hidden||result.textContent)fail('failed to hide');
        checked++;
      }
      return {bad,checked};
    },n);
    total+=result.checked;
    errors.push(...result.bad);
    console.log('width',width,'chapter',n,'exercises',result.checked,'issues',JSON.stringify(result.bad));
   }
   await page.close();
   console.log(width,'total',total,'issues',errors.length);
   if (errors.length) { console.log(JSON.stringify(errors.slice(0,70))); process.exitCode=1; }
  }
 } finally { await browser.close(); }
})().catch(err=>{console.error(err);process.exitCode=1});
