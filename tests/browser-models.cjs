// Browser tests for combined slider settings. Pass model IDs to limit the run.
// SAMPLES sets the seeded extra trials per model. REPORT can name a diagnostic JSON file.
'use strict';
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const mac='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const base=process.env.PHYSICS_URL||pathToFileURL(path.resolve('index.html')).href;
const filters=process.argv.slice(2), count=Number(process.env.SAMPLES||20);
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||(fs.existsSync(mac)?mac:undefined)});
 const errors=[];
 try {
  const page=await browser.newPage({viewport:{width:1140,height:820}});
  page.setDefaultTimeout(4500);
  page.on('pageerror',e=>errors.push(e.stack.slice(0,380)));
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,400))});
  await page.goto(base+'#fundamentals/1/l1');
  await page.waitForSelector('.fo-article figure');
  const ids=await page.evaluate(async()=>{
   await document.fonts.ready;
   const host=document.querySelector('.fo-article');
   host.style.width='560px';
   host.replaceChildren();
   // The particle reaction builder has no SVG or sliders and has a separate suite.
   return [...PhysicsModels.ids].filter(id=>id!=='ptBalance');
  });
  const reports=[];
  for(const id of filters.length?filters:ids){
   const result=await page.evaluate(({id,count})=>{
    const scope=document.querySelector('.fo-article');
    const el=document.createElement('figure');
    el.className='fo-model';el.dataset.model=id;scope.replaceChildren(el);
    PhysicsModels.render(el);
    const inputs=Array.from(el.querySelectorAll('input[type=range]'));
    const actual=()=>inputs.map(i=>i.valueAsNumber);
    const data=inputs.map(i=>[i.ariaLabel,+i.min,+i.max,+i.step,+i.defaultValue]);
    const bad=[];
    let states=0;
    let seed=42;
    for(const v of id)seed=(seed*781+v.charCodeAt(0))%2147483647;
    const rand=()=>((seed=seed*48271%2147483647)/2147483647);
    const defaults=actual();
    function record(msg,detail='') {
      if(!bad.some(x=>x.msg===msg))bad.push({msg,values:actual(),detail});
    }
    const testColor=color=>!color||color==='none'||color.startsWith('url(')||CSS.supports('color',color);
    const cases=new Set();
    function verify() {
      const key=actual().join(' ');
      if(cases.has(key))return;
      cases.add(key);states++;
      const svg=el.querySelector('svg');
      const view=svg.viewBox.baseVal, bb=svg.getBBox();
      const xs=[bb.x,bb.y,bb.x+bb.width,bb.y+bb.height];
      if (xs[0]<-1||xs[1]<-1||xs[2]>view.width+1||xs[3]>view.height+1)record('clipped',xs.map(x=>+x.toFixed(1)).concat([view.width,view.height]));
      if(el.scrollWidth>el.clientWidth+2)record('overflow');
      const markup=svg.innerHTML.replace(/data:image\/png;base64,[A-Za-z0-9+/=]+/g,'');
      const invalid=markup.match(/.{0,36}(?:NaN|Infinity|undefined|\[object Object\]).{0,36}/);
      if (invalid)record('invalid svg',invalid[0]);
      const txt=el.innerText.match(/.{0,36}(?:NaN|Infinity|undefined|\[object Object\]).{0,36}/);
      if (txt)record('invalid readout',txt[0]);
      const colors=new Set(Array.from(markup.matchAll(/(?:stroke|fill)="([^"]+)"/g),x=>x[1]));
      for(const color of colors)if(!testColor(color))record('invalid color',color);
      const labels=Array.from(svg.querySelectorAll('text'),t=>[t,t.getBoundingClientRect()]);
      for (let i=0;i<labels.length;i++) for(let j=i+1;j<labels.length;j++) {
        const [a,p]=labels[i],[b,q]=labels[j];
        const dx=Math.min(p.right,q.right)-Math.max(p.left,q.left),dy=Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top);
        if(dx>2&&dy>3)record('overlap '+i+','+j,[a.textContent,b.textContent,+dx.toFixed(2),+dy.toFixed(2)]);
      }
    }
    for (const [i,[name,min,max,step,val]] of data.entries()) {
      if(Math.abs(val-defaults[i])>1e-10)record('initial '+name,[val,defaults[i]]);
      if(Math.abs((max-min)/step-Math.round((max-min)/step))>1e-7)record('max '+name,[min,max,step]);
    }
    verify();
    const run=values=>{
      inputs.forEach((input,i)=>input.value=String(values[i]));
      if(cases.has(actual().join(' ')))return;
      inputs[0].dispatchEvent(new Event('input',{bubbles:true}));
      verify();
    };
    if(inputs.length){
      for(let c=0;c<2**Math.min(5,inputs.length);c++)run(data.map(([,lo,hi],i)=>c>>i&1?hi:lo));
      for (const t of [.25,.5,.75])run(data.map(([,lo,hi])=>lo+(hi-lo)*t));
      for(const [i,[,lo,hi,step]] of data.entries()){
       const steps=Math.round((hi-lo)/step);
       const ticks=steps<15?Array.from({length:steps+1},(_,j)=>lo+j*step):[lo,lo+step,(lo+hi)/2,hi-step,hi];
       for (const val of ticks) {const p=defaults.slice();p[i]=val;run(p)}
      }
      for(let j=0;j<count;j++)run(data.map(([,lo,hi])=>lo+(hi-lo)*rand()));
    }
    return {id,data,states,bad};
   },{id,count});
   if(errors.length)result.errors=errors.splice(0);
   reports.push(result);
   if(result.bad.length||result.errors)console.log(id,JSON.stringify(result.bad.slice(0,5)),result.errors||'');

  }
  const bad=reports.filter(r=>r.bad.length||r.errors);
  if(process.env.REPORT) fs.writeFileSync(process.env.REPORT,JSON.stringify(reports,null,1));
  console.log(reports.length,'diagrams,',reports.filter(r=>r.data.length).length,'adjustable,',reports.reduce((s,r)=>s+r.states,0),'states,',bad.length,'flagged');
  if(bad.length) process.exitCode=1;
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
