'use strict';
// Source checks for exercises with easy-to-miss digits or units. Use the
// printed inputs and independent calculations to check the displayed results.
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const ctx=vm.createContext({});
const run=name=>vm.runInContext(fs.readFileSync('fundamentals/'+name+'.js','utf8'),ctx);
run('catalog');run('content');
const book=vm.runInContext('PhysicsBook',ctx);
let checked=0;
function exercise(n,j,...inputs) {
  if (!book.chapters.has(n)) run('chapters/'+String(n).padStart(2,'0'));
  const d=book.chapters.get(n).exercises.get('p'+j);
  const verify=(s,key)=>assert(s.includes(key),'Missing '+key+' in '+n+'.'+j+' → '+s);
  for(const v of inputs) verify(d.prompt,v);
  return (...results)=>{
    for(const v of results) verify(d.answer,v);
    checked++;
  };
}
// PSR 1937+21. Work with scaled integers to retain all 14 decimal places.
{
  const milli=155780644887275n,period=Number(milli)/1e17;
  const seconds=String(milli).slice(0,4)+'.'+String(milli).slice(4);
  const turns=7*86400/period;
  exercise(1,16,'1.55780644887275 ms')((turns/1e8).toFixed(2),seconds,'3\\times10^{-11}');
}
// A uniform circle viewed from above. Compute its angular speed first.
{
  const omega=Math.sqrt(7.0*9.80/5.0);
  exercise(4,92,'$7.0g$','5.0 m')((5*omega).toFixed(1),(30*omega/Math.PI).toFixed(1),(2*Math.PI/omega).toFixed(2));
}
// Opposite initial senses, with the running speed given in the laboratory.
{
  const m=.17,r=.15,J=.005;
  const final=(m*r*2-J*2.8)/(J+m*r*r);
  assert(final>0);
  exercise(11,44,'0.17$ kg')(final.toFixed(1),'counterclockwise','No.');
}
// Charge on a coaxial neutral metal tube.
{
  const q=2e-9,C=2*Math.PI;
  const E=q/(C*.15*8.8541878128e-12);
  const inner=-q/(C*.05),outer=q/(C*.10);
  const sci=v=>v.toExponential(1).replace(/e\+?(-?\d+)/,(_,e)=>'\\times10^'+(e.length===1?e:'{'+e+'}'));
  exercise(23,28,'+2.0$ nC/m')(sci(E),sci(inner),sci(outer));
}
// Compare the exact coil field with the printed dipole approximation.
{
  const R=.05,z=.04;
  const K=2*Math.PI*1e-7*14*4000*R**2;
  exercise(29,83,'4000','4.0')((K/Math.hypot(R,z)**3).toFixed(2),(K/z**3).toFixed(1));
}
// Substitute the displayed R into the slope at the actual measurement time.
{
  const slope=280,V=12,L=.023,t=.00015;
  const R=L/t*Math.log(V/(slope*L));
  exercise(30,78,'280$ A/s','0.150','23.0')(R.toFixed(1));
  assert(Math.abs(V/L*Math.exp(-Number(R.toFixed(1))*t/L)-slope)<.1);
}
console.log(checked,'source-sensitive exercises verified');
