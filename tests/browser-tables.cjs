'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const base=process.env.PHYSICS_URL||pathToFileURL(path.resolve('index.html')).href;
const mac='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const context=vm.createContext({});
const run=f=>vm.runInContext(fs.readFileSync('fundamentals/'+f+'.js','utf8'),context);
run('catalog');run('content');
const [book,catalog]=vm.runInContext('[PhysicsBook,physicsVolumes]',context);
const visits=[];
for(let n=1;n<=catalog.length;n++){
  run('chapters/'+String(n).padStart(2,'0'));
  const c=book.chapters.get(n);
  const tables=lines=>lines.filter(s=>s.startsWith('@table ')).length;
  for(const [t,lines] of c.lessons)if(tables(lines))visits.push([n,'l'+t,tables(lines),0]);
  for(const [id,ex] of c.exercises){
    const count=tables(ex.prompt.split(' // ')),steps=tables(ex.steps);
    if(count+steps>0)visits.push([n,id,count,steps]);
  }
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||(fs.existsSync(mac)?mac:undefined)});
  try{
    const page=await browser.newPage();
    const errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    await page.goto(base+'#fundamentals/v1');
    for(const width of [280,320,375,521,768,1280]){
      await page.setViewportSize({width,height:780});
      const {total,scrollable,issues}=await page.evaluate(async visits=>{
        let total=0;
        const scrollable=[],issues=[];
        for(const [n,id,count,steps] of visits){
          await Fundamentals.navigate(true,String(n),id);
          const active=document.querySelector('.fo-article');
          if(active.querySelectorAll('.fo-table').length!==count)issues.push('Early disclosure '+n+id);
          if(steps)active.querySelector('#fo-reveal').click();
          await document.fonts.ready;
          const tables=active.querySelectorAll('.fo-table');
          if(tables.length!==count+steps)issues.push('Missing table '+n+id);
          for(const v of tables){
            total++;
            const keys=v.previousElementSibling,[left,right]=keys.querySelectorAll('button');
            const label=n+id+' '+keys.previousElementSibling.textContent.slice(0,30);
            const diff=v.scrollWidth-v.clientWidth;
            if(diff>1){
              scrollable.push(label);
              if(keys.hidden || !left.disabled || right.disabled || v.tabIndex!==0)issues.push('Missing buttons '+label);
              for(let j=0;j<16&&!right.disabled;j++)right.click();
              if(v.scrollLeft<diff-1 || left.disabled || !right.disabled)issues.push('Stuck right '+label);
              for(let j=0;j<16&&!left.disabled;j++)left.click();
              if(v.scrollLeft>1 || right.disabled || !left.disabled)issues.push('Stuck left '+label);
            }else if(!keys.hidden)issues.push('Extra buttons '+label);
            if(v.closest('.fo-data').getBoundingClientRect().right>innerWidth+1)issues.push('Clipped table '+label);
          }
          if(steps){
            active.querySelector('#fo-reveal').click();
            if(active.querySelectorAll('.fo-table').length!==count)issues.push('Sticky answer '+n+id);
          }
        }
        return {total,scrollable,issues};
      },visits);
      console.log(width,total,'tables,',scrollable.length,'use horizontal scrolling.');
      if(width>=320)assert.deepEqual(scrollable,[]);
      assert.deepEqual(issues,[]);
    }
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
