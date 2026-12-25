'use strict';
const fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright'),{pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const mac='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||(fs.existsSync(mac)?mac:undefined)});
  try{
    const base=process.env.PHYSICS_URL||pathToFileURL(path.resolve('index.html')).href;
    for(const width of [1280,320]){
      const p=await browser.newPage({viewport:{width,height:900},hasTouch:width<400});
      p.setDefaultTimeout(5000);
      const errors=[];
      p.on('pageerror',e=>errors.push(e.message));
      await p.goto(base+'#fundamentals/42/l2');
      const chart=p.locator('[data-model=nuChart]').first();
      await chart.waitFor();
      const tile=(Z,N)=>chart.locator('[data-protons="'+Z+'"][data-neutrons="'+N+'"]');
      const pick=async(Z,N)=>{
        const option=tile(Z,N);
        if(width<400)await option.tap();else await option.click();
      };
      const verify=async(Z,N)=>{
        assert.deepEqual(await chart.locator('input').evaluateAll(xs=>xs.map(x=>x.valueAsNumber)),[Z,N]);
        assert.equal(await tile(Z,N).locator('rect[stroke]').count(),1);
        const q=await chart.locator('.fo-indicators strong').allTextContents();
        assert.equal(+q[1],Z+N);assert.equal(+q[2],N-Z);
        return q;
      };
      assert.equal((await verify(79,118))[3],'Stable');
      await pick(77,119);assert.equal((await verify(77,119))[3],'52.0 s');
      await pick(78,118);assert.equal((await verify(78,118))[3],'Stable');
      for(const [Z,N] of [[33,57],[60,98],[1,0],[118,177],[26,30],[82,126],[98,130],[9,23]]){
        const svg=chart.locator('svg');
        await svg.evaluate(el=>window.scrollBy({top:el.getBoundingClientRect().top-125,behavior:'instant'}));
        const {x,y}=await svg.evaluate((el,[Z,N])=>{
          const point=el.createSVGPoint();point.x=57+N*2.27;point.y=329-Z*2.27;
          const t=point.matrixTransform(el.getScreenCTM());return {x:t.x,y:t.y};
        },[Z,N]);
        if(width<400)await p.touchscreen.tap(x,y);else await p.mouse.click(x,y);
        let coords=await chart.locator('input').evaluateAll(xs=>xs.map(x=>x.valueAsNumber));
        assert.ok(Math.abs(coords[0]-Z)<=1&&Math.abs(coords[1]-N)<=1,JSON.stringify({Z,N,coords}));
        await pick(Z,N);
        const fields=await verify(Z,N);
        if(Z===33)assert.equal(fields[3],'54.4 ms');
        if(Z===60)assert.equal(fields[3],'810 ms');
        if(Z===9)assert.equal(fields[0],'Unlisted');
      }
      await chart.locator('input').first().press('ArrowUp');
      await verify(10,23);
      assert.deepEqual(errors,[]);
      await p.close();
      console.log(width,'Nuclide selection, neighbors, historical examples, edges and keyboard passed');
    }
  } finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
