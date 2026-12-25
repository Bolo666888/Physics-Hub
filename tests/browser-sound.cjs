'use strict';
const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const mac='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||(fs.existsSync(mac)?mac:undefined)});
  try{
    const page=await browser.newPage({viewport:{width:320,height:780}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.setDefaultTimeout(7000);
    const base=process.env.PHYSICS_URL||pathToFileURL(path.resolve('index.html')).href;
    await page.addInitScript(()=>{
      // Observe real Web Audio buffers even in a muted headless browser.
      window.audioLabs=[];
      const Native=window.AudioContext;
      window.AudioContext=class extends Native{
        constructor(){super();window.audioLabs.push(this);}
        createBuffer(...args){return this.audioData=super.createBuffer(...args);}
      };
    });
    const done=()=>page.waitForFunction(()=>audioLabs.every(context=>context.state==='closed'));
    for(const [i,id] of ['beatEar','passEar'].entries()){
      await page.goto(base+'#fundamentals/17/l'+(6+i)+'?at='+id);
      const model=page.locator('[data-model="'+id+'"]');
      const button=model.locator('.fo-hear button');
      await button.waitFor();
      assert.equal(await page.evaluate(()=>audioLabs.filter(c=>c.state!=='closed').length),0);
      assert.equal(await button.getAttribute('aria-pressed'),'false');
      await button.click();
      await page.waitForFunction(()=>audioLabs.at(-1)?.currentTime>.25);
      assert.equal(await button.getAttribute('aria-pressed'),'true');
      const data=await page.evaluate(()=>{
        const buf=audioLabs.at(-1).audioData;
        const signal=buf.getChannelData(0);
        function segment(lo,hi){
          let count=0,sum=0,n=0;
          for(let i=Math.round(lo*buf.sampleRate);i<hi*buf.sampleRate;i++){
            if(signal[i]<=0&&signal[i+1]>0)count++;
            sum+=signal[i]**2;n++;
          }
          return [count/(hi-lo),Math.sqrt(sum/n)];
        }
        return [buf.duration,segment(.5,.52),segment(.24,.26),segment(0,1),segment(3,4)];
      });
      assert.equal(data[0],4);
      if(!i)assert(data[1][1]>.65&&data[2][1]<.04);
      else assert(data[3][0]>410&&data[4][0]<320);
      await model.locator('.fo-hear select').selectOption('.05');
      if(i){
        await page.goto(base+'#fundamentals/17/l8');
        await done();
      }else{
        await button.click();
        await done();
        await button.click();
        await model.locator('input').nth(1).press('ArrowRight');
        await done();
        await button.click();
        await done();
        assert.equal(await model.locator('input').first().inputValue(),'4');
        assert.equal(await button.getAttribute('aria-pressed'),'false');
      }
    }
    assert.deepEqual(errors,[]);
    console.log('Two opt-in sound models passed. Envelope, Doppler frequencies, volume selection, manual stop, parameter change, completion and navigation checked.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
