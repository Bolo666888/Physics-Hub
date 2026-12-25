'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const katex=require('../ap/katex/katex.min.js');
const ctx=vm.createContext({});
for(const id of ['elements','models','reference'])vm.runInContext(fs.readFileSync('fundamentals/'+id+'.js','utf8'),ctx);
const [model,{convert,dimensions,elements,math,prefixes,units}]=vm.runInContext('[PhysicsModels,PhysicsReference]',ctx);
let n=0;
const close=(x,y,t=1e-10)=>{
  assert(Number.isFinite(x)&&Math.abs(x-y)<=t*Math.max(Math.abs(y),1e-25),x+' disagrees with '+y);
  n++;
};
for(const [group,rows] of dimensions){
  assert.equal(rows.length,new Set(rows.map(r=>r[0])).size,group);
  for(const u of rows){
    for(const v of rows){
      assert(Number.isFinite(u[1])&&u[1]>0&&u[0].length>0);
      for(const x of [1,17.02,245.35,12000.4,-15.35]){
        const trial=convert(x,u,v);
        close(convert(trial,v,u),x);
        close(trial,(x+(u[2]||0))*u[1]/v[1]-(v[2]||0));
      }
    }
  }
}
const verify=(type,x,a,b,expected)=>{
  const unit=u=>dimensions.find(r=>r[0]===type)[1].find(r=>r[0]===u);
  close(convert(x,unit(a),unit(b)),expected);
};
verify('Length',1,'in','cm',2.54);
verify('Length',1,'Mpc','m',3.08567758149137e22);
verify('Length',1,'ly','m',9460730472580800);
verify('Area',1,'mm²','m²',1e-6);
verify('Volume',1,'US gal','L',3.785411784);
verify('Mass',1,'u','MeV/c²',931.49410372);
verify('Density',1,'g/cm³','kg/m³',1000);
verify('Speed',45,'mph','m/s',20.1168);
verify('Energy',1,'kWh','J',3600000);
verify('Energy',1,'eV','J',1.602176634e-19);
verify('Temperature',0,'K','°F',-459.67);
verify('Temperature',32,'°F','°C',0);
verify('Temperature',100,'°C','°F',212);
verify('Temperature difference',9,'°F','K',5);
verify('Rotation rate',60,'rev/min','rad/s',2*Math.PI);
verify('Pressure',760,'torr','Pa',101325);
verify('Charge',1,'A h','C',3600);
verify('Power',1,'hp','W',745.6998715822702);
assert.equal(elements.length,118);
const used=new Set();
elements.forEach(([symbol,name,weight,density,heat],i)=>{
  const {sym,row,col}=model.elInfo(i+1);
  assert.equal(symbol,sym);
  assert(!used.has(row*20+col));used.add(row*20+col);
  assert(name&&density&&heat);
  if(weight!=='—')assert(+weight>=i+1&&+weight<3*(i+1));
});
assert.equal(prefixes.length,24);
assert.equal(new Set(prefixes.map(p=>p[0])).size,24);
assert.equal(units[0][1].length,7);
for(const [,rows] of math)for(const [,,rule] of rows)katex.renderToString(rule,{throwOnError:true,strict:'error'});
console.log(n+' conversion checks across '+dimensions.length+' quantities, '+elements.length+' elements, all prefixes and math rules passed.');
