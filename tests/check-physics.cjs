'use strict';
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const code = ['elements','models','nuclides','experiments'].map(id=>fs.readFileSync('fundamentals/'+id+'.js', 'utf8')).join('\n');
const model = vm.runInNewContext(code + '\nPhysicsModels');
const exportsList=Array.from(code.matchAll(/PhysicsModels\.(\w+)\s*=[^=]/g),m=>m[1]);
assert.equal(new Set(exportsList).size,exportsList.length,'Duplicate model export');
let checked = 0;
function close(x, y, tol = 1e-9) {
  assert(Math.abs(x - y) <= tol, `${x} differs from ${y} by more than ${tol}`);
  checked++;
}
const pi = Math.PI;
const turn = 2*pi;

// Compare the nonlinear pendulum integrator with a separate elliptic-integral
// calculation of the period and with the conserved mechanical energy.
for (const deg of [0, 2, 8, 15, 30, 60, 75, 89]) {
  const A = deg*pi/180;
  const u = model.pendulumPeriod(1, A, 1);
  if (!deg) close(u, turn);
  if (deg === 60) close(u / turn, 1.0731820071493644);
  for (let i = 0; i <= 20; i++) {
    const [q, v] = model.pendulumState(A, u*i/4);
    close(q, A*Math.cos(pi*i/2), 1e-8);
    close(.5*v*v - Math.cos(q), -Math.cos(A));
  }
  for (const L of [.4, 1, 2]) {
    close(model.pendulumPeriod(L,A), u*Math.sqrt(L/9.8));
  }
}

// Free response starts at rest. Test its differential equation in scaled
// time and the energy loss law, including critical and overdamped motion.
for (const z of [0, .01, .08, .25, .5, .99, 1, 1.01, 1.5, 2]) {
  const state = u => model.decay(z, u/turn);
  const energy = ([x, v]) => x*x + v*v;
  close(state(0)[0], 1);
  close(state(0)[1], 0);
  const h = 1e-5;
  let previous = 1;
  for (let i = 1; i <= 400; i++) {
    const u = i*turn/100;
    const [x, v] = state(u);
    const before = state(u-h), after = state(u+h);
    const E = energy([x,v]);
    close((after[0]-before[0])/(2*h), v);
    close((after[1]-before[1])/(2*h), -x-2*z*v);
    close((energy(after)-energy(before))/(2*h), -4*z*v*v);
    assert(E <= previous+1e-13);
    previous = E;
  }
}

// Match the two orthogonal force components and check both maxima.
for (const z of [.04, .07, .22, .5, Math.SQRT1_2, .8, 1]) {
  const maxX = model.response(z, Math.sqrt(Math.max(0,1-2*z*z)))[0];
  const maxV = model.response(z, 1)[1];
  close(maxV, 1/(2*z));
  for (let i = 0; i <= 500; i++) {
    const r = i/200;
    const [x,v,phase] = model.response(z,r);
    close(v,r*x);
    close(x*(1-r*r), Math.cos(phase));
    close(2*z*r*x, Math.sin(phase));
    assert(x <= maxX+1e-12 && v <= maxV+1e-12);
  }
}

// Traveling waves, two reflecting boundaries, and phasor addition.
for (let i=0; i<=100; i++) {
  const t=i/100;
  for (const dir of [-1,1]) {
    const wave=(x,u)=>model.stringWave(x,u,.04,pi,3*pi,dir,pi/7);
    const x=1.75,dt=1e-6,q=wave(x,t);
    close(q.u,-dir*3*q.slope);
    close(q.u,(wave(x,t+dt).y-wave(x,t-dt).y)/(2*dt));
    close(q.slope,(wave(x+dt,t).y-wave(x-dt,t).y)/(2*dt));
    close(q.ay,9*q.curvature);
    close(q.y,wave(x+dir*3*t,2*t).y);
  }
  const arrival=1+6*t;
  close(model.reflect(4,arrival,true)[2],0);
  close(model.reflect(4-.01,arrival,false)[2],model.reflect(4+.01,arrival,false)[2]);
  const pairs=[[4,0],[3,turn*t],[1,pi/6]];
  const sum=model.combine(pairs);
  close(sum.m*Math.sin(sum.phi+2*t),pairs.reduce((s,[A,a])=>s+A*Math.sin(a+2*t),0));
  for (let n=1; n<=8; n++) {
    const [left,right,y]=model.standing(n,.37,t);
    close(left+right,y);
    for (let j=0; j<=n; j++) close(model.standing(n,j/n,t)[2],0);
  }
}
assert.equal(model.combine([[1,0],[1,pi]]).phi,null);

// Pressure and displacement, intensity, resonance conditions and moving fronts.
for (let i=0; i<=100; i++) {
  const x=i/100, a=turn*x, rho=1.21,v=343;
  const {s,u,dp}=model.acoustic(a,1e-6,500,rho,v), omega=turn*500;
  close((1e6*s)**2+(u*1e6/omega)**2,1);
  close(dp,rho*v*u);
  const h=1e-5;
  close(dp,-rho*v*omega*(model.acoustic(a+h,1e-6,500,rho,v).s-
    model.acoustic(a-h,1e-6,500,rho,v).s)/(2*h));
  const power=1+x, r=.5+x, I=model.soundLevel(power,r);
  close(I.I*4*pi*r*r,power);
  close(model.soundLevel(power,2*r).dB-I.dB,-20*Math.log10(2));
  const field=model.acousticPaths(x*6-3,r,a);
  close(field.R,2*Math.abs(Math.cos(field.phase/2)));
  for(const closed of [0,1])for(let n=1;n<6;n++){
    const L=.2+x, pipe=model.airColumn(n,closed,L,v);
    close(pipe.f*pipe.lambda,v);
    close(pipe.dp(1),0); close(closed?pipe.s(0):pipe.dp(0),0);
    close(pipe.s(x)**2+pipe.dp(x)**2,1);
    close(pipe.dp(x),-(pipe.s(x+h)-pipe.s(x-h))/(2*h)*pipe.lambda/(turn*L),1e-7);
  }
  const z=model.beats(24,26,x);
  close(z.path,Math.cos(turn*24*x)+Math.cos(turn*26*x));
  close(model.doppler(v,101,x*150,x*150).freq,101);
  const M=1+x*3,cone=model.mach(M);
  close(cone.dx**2+cone.dy**2,1);
  close((cone.along-cone.dx)*cone.dx,cone.dy**2);
  close(Math.sin(cone.angle),1/M);
}

// Reconstruct enthalpy from the phases instead of tracing the heating branches.
function checkWater(state, mass, energy) {
  const {solid, liquid, vapor, t} = state;
  close(solid+liquid+vapor, mass);
  assert(Math.min(solid,liquid,vapor)>=-1e-10);
  close(solid*2.22*t + (liquid+vapor)*(333+4.187*t) + vapor*2256, energy, 1e-7);
  if (solid>0 && liquid>0) close(t,0);
  if (liquid>0 && vapor>0) close(t,100);
}
for (let i=0;i<=1000;i++) {
  const q=i*305.21-4440;
  checkWater(model.waterState(100,q),100,q);
  const m=i/2;
  for(const t of [0,-60])for(const w of [10,200,500]){
    checkWater(model.waterMix(m,t,w,25),m+w,2.22*m*t+w*(333+4.187*25));
  }
}
for (const [points,W] of [
  [[[1,300],[4,300],[4,100]],900],
  [[[1,300],[4,100]],600],
  [[[1,300],[1,100],[4,100]],300],
  [[[1,300],[4,300],[4,100],[1,100],[1,300]],600]
]) {
  const rev=points.slice().reverse();
  for(let i=0;i<=100;i++){
    const f=i/100;
    const a=model.pvState(points,f), b=model.pvState(rev,1-f);
    close(a.W-b.W,W);
    close(a.P,b.P);close(a.V,b.V);
    close(a.Q-b.Q,points.length===5?W:W+150);
  }
}
for(let j=0;j<=100;j++){
  const x=j/100,L=.01+.14*x,k=.02+.48*x;
  const {temperatures:t,P}=model.thermalLayers(25,-5,[[.05,.11],[L,k]],2);
  close(t[0],25);
  close(t[2],-5);
  close(2*.11*(25-t[1])/.05,P);
  close(2*k*(t[1]+5)/L,P);
  const T=200+x*250,B=450-x*250;
  const s=model.radiation(T,B,x);
  close(s.net,-model.radiation(B,T,x).net);
  close(s.net,x*5.6704e-8*(B-T)*(B+T)*(B*B+T*T));
}

// Kinetic theory. Check speed normalization and first two moments independently
// using a midpoint sum in the dimensionless variable v/v_peak.
{
  const {R,k,NA}=model.gasConstants;
  for(const M of [.002,.004,.016,.028,.032,.044])for(const T of [80,300,600]){
    const {peak,avg,rms,E}=model.molecularSpeeds(M,T);
    const dv=peak/2048;
    let p=0,v1=0,v2=0,window=0;
    for(let i=0;i<2048*8;i++){
      const v=dv*(i+.5),mass=model.speedDensity(v,M,T)*dv;
      p+=mass;v1+=v*mass;v2+=v*v*mass;
      if(v>=peak && v<2*peak)window+=mass;
    }
    close(p,1);close(v1/avg,1);close(v2/(rms*rms),1);
    close((.5*M/NA*v2)/E,1);
    close(window,model.simpson(v=>model.speedDensity(v,M,T),peak,2*peak),2e-8);
    const {density,area,lambda,rate}=model.collision(3e-10,101325,T,M);
    close(rate/(density*area*avg),Math.SQRT2);
    close(rate*lambda,avg);close(density*M/NA*rms*rms/3,101325);
  }
  for(let i=0;i<=100;i++){
    const L=100+i,u=200+2*i,dt=2*L/u;
    const a=model.bounce(0,u,.5*dt,L), b=model.bounce(0,u,dt,L);
    close(a.x,L);close(b.x,0);close(Math.abs(a.v),u);
    const s=model.wallStrike(u,L*1e-9);
    close(s.interval*1e9,dt);close(s.F*L*1e-9*NA,.028*u*u);
    const T=100+5*i;
    const {pts,left,right,E}=model.freeGas(3*i/100,T);
    close(left+right,120);close(E/(1.5*120*k*T),1);
    if(!i)close(left,120);
    for(const [x,y,z] of pts){
      assert(x.x>=0 && x.x<=400 && y.x>=0 && y.x<=200 && z.x>=0 && z.x<=200);
    }
    for(const f of [3,5,6,7])for(const mode of ['isothermal','pressure','volume','adiabatic','free']){
      const ratio=.5+i/40;
      const {cv,gamma,p0,V,Tf,pf,dU,W,Q}=model.gasProcess(mode,ratio,T,1,f);
      close(pf*V,R*Tf);
      close(dU,Q-W);
      close(dU,cv*(Tf-T));
      if(mode==='isothermal'){close(W,R*T*Math.log(V/20));close(dU,0);}
      if(mode==='pressure'){close(pf,p0);close(Q,(cv+R)*(Tf-T));}
      if(mode==='volume'){close(V,20);close(W,0);}
      if(mode==='adiabatic'){close(Q,0);close(pf/p0,(20/V)**gamma);close(W,(p0*20-pf*V)/(gamma-1));}
      if(mode==='free'){close(W,0);close(dU,0);close(pf,p0/ratio);}
    }
  }
}

// Compute work and reversible heat from path samples on both diagrams.
// Do not use the analytic accumulation in carnotState to integrate them.
{
  const R=model.gasConstants.R;
  for(const [h,l,r,v] of [[480,300,1.8,10],[500,250,2.5,30],[360,320,1.1,100]]){
    let before=0;
    for(let i=0;i<=100;i++){
      const f=i/100;
      const {T,U,hot,cold,Q,total}=model.entropyContact(h,l,f,570,340);
      close(570*(T-h)+340*(U-l),0);
      close(340*(U-l),Q);
      assert(total>=before);
      before=total;
      if(f>0)assert(hot<0&&cold>0);
      if(i===100)close(T,U);
      const {inQ,outQ,work,eff}=model.stirling(f,h,l,r);
      close(work,inQ-outQ);
      assert(eff<=1-l/h+1e-10);
      if(f===1)close(eff,1-l/h);
      if(f>0){
        const {ideal,K,W,QH,QL,S}=model.cooling(l,h,f);
        close(QL/K,W);close(QH/W,K+1);close(QH,QL+W);
        assert(S>=-1e-10 && K<=ideal);
        if(f===1)close(S,0);
      }
    }
    for(const back of [false,true]){
      let state=model.carnotState(0,back,h,l,r,v),work=0,heat=0;
      for(let j=0;j<4;j++){
        const start=state;
        for(let i=1;i<=1024;i++){
          const q=model.carnotState(j+i/1024,back,h,l,r,v);
          work+=(state.P+q.P)/2*(q.V-state.V);
          heat+=(state.T+q.T)/2*(q.S-state.S);
          close(q.P*q.V,R*q.T);
          close(q.S,R*Math.log(q.V/v)+1.5*R*Math.log(q.T/h));
          close(q.Q-q.W,q.dU);
          close(q.dU,1.5*R*(q.T-h));
          state=q;
        }
        close(work,state.W,.002);
        close(heat,state.Q,1e-7);
        if(start.S===state.S)close(start.Q,state.Q);
        else close(start.T,state.T);
      }
      close(state.S,0);close(state.dU,0);close(state.V,v);
      close(state.W,(back?-1:1)*R*(h-l)*Math.log(r));
    }
  }
  for(let n=1;n<=32;n++){
    let num=0,mean=0;
    for(let k=0;k<=n;k++){
      const c=model.choose(n,k);
      close(c,model.choose(n,n-k));num+=c;mean+=k*c;
      if(k>0&&k<n)close(c,model.choose(n-1,k-1)+model.choose(n-1,k));
    }
    close(num,2**n);close(mean/num,n/2);
  }
}


// Electrostatics. Test field components by differentiating potential,
// check charge and force balances, and integrate the surface charge.
{
  const {ke}=model.em;
  const src=[[-.2,0,2e-9],[.2,0,-2e-9]];
  assert.equal(model.field(-.2,0,src),null);
  for(let i=0;i<=100;i++){
    const x=i/250-.2,y=.15,dx=1e-6;
    const {X,Y}=model.field(x,y,src);
    const V=(u,v)=>model.field(u,v,src).V;
    close(X,(V(x-dx,y)-V(x+dx,y))/(2*dx),1e-6);
    close(Y,(V(x,y-dx)-V(x,y+dx))/(2*dx),1e-6);
    const F=model.electroForce(x,y,1e-9,src);
    close(F.x*1e9,X);close(F.y*1e9,Y);
    const r=.06+.0024*i;
    const a=model.electroForce(0,0,2e-9,[[r,0,-3e-9]]);
    const b=model.electroForce(r,0,-3e-9,[[0,0,2e-9]]);
    close(a.F*1e6,ke*6e-12/(r*r));close(1e6*(a.x+b.x),0);
    assert(a.x>0&&b.x<0);
    for(const t of [0,1]){
      const D=1.8+i*.017;
      const total=model.simpson(mu=>model.sphereInduction(mu,D,t),-1,1,1024)/2;
      close(total,t?-1/D:0,2e-9);
      const q=model.contacts([i,-2*i,0],[[t,2],[1-t,2]]);
      close(q[0]+q[1]+q[2],-i);
      close(q[1-t],q[2]);
    }
    const u=i/125;
    for(const theta of [0,pi/2,pi/6,pi*.93]){
      const q=model.shellRays(u,theta);
      for(const v of [q.forward,-q.back]){
        const x=u+v*Math.cos(theta),y=v*Math.sin(theta);
        close(x*x+y*y,1);
        close(Math.abs(x*Math.cos(theta)+y*Math.sin(theta)),q.cosine);
      }
    }
    for(const t of [0,1,2,3]){
      const q=model.daughter(150,i,t);
      close(q.A+(t===0?4:0),150);
      close(q.Z+q.emitted,i+q.input);
    }
  }
}


// Direct superposition of discrete charges versus analytic field integrals.
{
  const {ke,eps}=model.em;
  for(let i=0;i<=100;i++){
    const x=i/200-.25,y=.06+i*.002;
    const q=i%2?2e-9:-2e-9;
    const exact=model.lineRod(q,.4,x,y);
    const approx=model.field(x,y,model.linePieces(q,.4,4096));
    for(const k of ['X','Y','E'])close((exact[k]-approx[k])/exact.E,0,2e-7);
    const d=.02,z=d*(i/10-5.03);
    const dip=model.dipoleAxis(q,d,z),src=[[-d/2,0,-q],[d/2,0,q]];
    const fromCharges=model.field(z,0,src);
    close(dip.exact/fromCharges.X,1,1e-11);
    if(Math.abs(z)>d/2)close(1-dip.far/dip.exact,dip.error,1e-12);
    const R=.14,sg=i%2?1:-1;
    const sum=model.simpson(r=>model.diskWeight(r,sg*y),0,R,512);
    close(model.diskField(2*eps,R,sg*y),sum,1e-9);
    close(model.ringField(q,R,y),ke*q*y/Math.hypot(y,R)**3,1e-10);
    const P=7,E=11,t=i*turn/100,delta=1e-5;
    const u=t=>model.dipoleTurn(P,E,t).energy;
    const state=model.dipoleTurn(P,E,t);
    close((u(t-delta)-u(t+delta))/(2*delta),state.torque,1e-8);
    const L=.016,x0=i*.00032,m=1e-10;
    const droplet=model.plateMotion(q*.0001,m,-800000,20,L,x0);
    const edge=model.plateMotion(q*.0001,m,-800000,20,L,L);
    close(droplet.vy**2,-2*800000*q*.0001/m*(x0<=L?droplet.y:edge.y));
    if(x0>L)close(droplet.y,edge.y+edge.vy*(x0-L)/20);
  }
  const src=[[-.09,0,1e-9],[.09,0,-1e-9]];
  for(const [x,y] of [[-.05,.012],[-.09,.06],[-.12,-.04]]){
    const pts=model.fieldLine(x,y,src,1,.0005,120);
    for(let i=1;i<pts.length;i++){
      const [u,v]=pts[i-1],[w,z]=pts[i],a=model.field(u,v,src),b=model.field(w,z,src);
      assert(a.V>b.V);
      const center=model.field((u+w)/2,(v+z)/2,src);
      close(((w-u)*center.X+(z-v)*center.Y)/(.0005*center.E),1,2e-5);
    }
  }
}


// Flux of a displaced charge, induced surface charge and power-law volume distributions.
{
  const {eps}=model.em;
  for(let j=0;j<=30;j++){
    const d=j/10+(j>=10?.1:0),q=j%7-3;
    const flux=model.simpson(t=>model.fluxNormal(d,Math.cos(t))*Math.sin(t),0,pi,1024);
    close(flux,d<1?2:0,1e-7);
    if(d<=.8){
      const R=.2+j;
      const densityIntegral=model.simpson(t=>model.innerDensity(q,R,d,Math.cos(t))*2*pi*R*R*Math.sin(t),0,pi,1024);
      close(densityIntegral,-q,1e-8);
      const c=model.induced(q,5);
      close(c.inner,densityIntegral,1e-8);
      close(c.inner+c.outer,5);
    }
    close(model.flatFlux(q,d,pi/2),0);
    close(model.flatFlux(q,d,d+pi)+model.flatFlux(q,d,d),0);
    const E=x=>eps*model.sheetField(q,d,x);
    close(E(-2)+E(2),0);
    close(E(0)-E(-2),q);
    close(E(2)-E(0),d);
  }
  for(const n of [1,2,3])for(const m of [0,1,2]){
    for(let j=1;j<=150;j++){
      const r=j/100,G=model.gaussProfile(n,m,r);
      const enclosed=model.simpson(x=>x**(n-1)*x**m*(n+m),0,Math.min(1,r),192);
      close(G.enclosed,enclosed,1e-9);
      close(G.E*r**(n-1),enclosed,1e-9);
      close(model.gaussProfile(n,m,r,true).enclosed,r>=1?1:0);
    }
  }
}


// Differentiate the potential to recover fields and compare assembly in several orders.
{
  const {ke,eps}=model.em;
  const s=[[0,0,1e-9],[.12,.16,2e-9],[.08,-.09,-3e-9],[.13,-.08,5e-9]];
  const U=model.chargeAssembly(s).total;
  let a=0;
  for(let i=0;i<s.length;i++){
    const [x,y,q]=s[i];
    a+=q*model.field(x,y,s.filter((_,j)=>j!==i)).V/2;
  }
  close(U/a,1);
  const D=(V,x,h=1e-5)=>(8*(V(x-h)-V(x+h))-(V(x-2*h)-V(x+2*h)))/(12*h);
  for(let i=0;i<=140;i++){
    const t=i/140,x=t*.7-.35,z=.02+t*.22;
    const rod=(x,z)=>model.rodVoltage(2e-9,.4,x,z);
    const v=model.lineRod(2e-9,.4,x,z);
    close(D(u=>rod(u,z),x),v.X,2e-7);
    close(D(u=>rod(x,u),z),v.Y,2e-7);
    for(const y of [z,-z]){
      close(D(u=>model.diskVoltage(2*eps,.15,u),y),model.diskField(2*eps,.15,y),1e-8);
    }
    const p=model.voltProfile(5*t);
    close(D(u=>model.voltProfile(u).V,5*t),p.E,1e-8);
    close(model.simpson(u=>model.voltProfile(u).E,0,5*t),10-p.V);
    const s0=model.voltWork(3,10,p.V,11);
    close(s0.dK+s0.dU,11);
    close(s0.W,3*(10-p.V));
    const r=z+.07,d=.10,theta=2*pi*t;
    const dip=model.dipVoltage(1e-9,d,r,theta);
    close(dip.exact,model.field(r*Math.cos(theta),r*Math.sin(theta),[[d/2,0,1e-9],[-d/2,0,-1e-9]]).V);
    const R=.10;
    if(Math.abs(R-z)>1e-5){
      close(D(u=>model.shellVoltage(1e-9,R,u).V,z),model.shellVoltage(1e-9,R,z).E,1e-8);
    }
    s.push(s.shift());
    if(i%6===0)s.reverse();
    close(model.chargeAssembly(s).total/U,1,1e-10);
  }
}


// Count every unique chord directly as a cross-check on the symmetric ring sum.
{
  let threshold=0;
  for(let n=2;n<=22;n++){
    const pts=Array.from({length:n},(_,i)=>[Math.sin(2*pi*i/n),Math.cos(2*pi*i/n),-1]);
    const direct=model.chargeAssembly(pts).total/model.em.ke;
    close(direct,model.ringEnergy(n),1e-10);
    if(!threshold&&direct>model.ringEnergy(n-1)+n-1)threshold=n;
  }
  assert.equal(threshold,12);
}


// Compare nodal analysis with closed forms for reductions, a bridge and a
// floating precharged conductor. Check switching losses by energy balance.
{
  const {eps}=model.em;
  const series=(a,b)=>a*b/(a+b);
  for(let i=1;i<=128;i++){
    const a=.2+i*.1,b=15-.1*i,c=3+i/8,V=7+i/100,U=8-.2*i;
    const A=model.capNetwork([[1,2,a],[1,2,b],[2,0,c]],V);
    const B=model.capNetwork([[1,2,a],[2,0,b],[1,0,c]],V);
    const bridge=model.capNetwork([[1,2,a],[1,3,a],[2,3,c],[2,0,b],[3,0,b]],V);
    close(bridge.q[2],0);
    close(bridge.Q[1],V*2*series(a,b));
    close(A.Q[1],V*series(a+b,c));
    close(A.q[0]+A.q[1],A.q[2]);
    close(B.Q[1],V*(series(a,b)+c));
    close(B.q[0],B.q[1]);
    for(const z of [A,B,bridge]){
      close(z.Q.reduce((s,v)=>s+v,0),0);
      close(z.U,z.Q[1]*V/2);
    }
    const sh=model.capShare(a,V,b,U),floating=model.capNetwork([[2,0,a],[2,0,b]],0,[a*V+b*U]);
    close(sh.q1+sh.q2,a*V+b*U);
    close(floating.q[0],sh.q1);
    close(floating.q[1],sh.q2);
    close(sh.loss,(a*V*V+b*U*U)/2-floating.U);
    for(const source of [true,false]){
      const area=.008,d=.002,k=1+a,t=d*i/128;
      const z=model.capSlab(area,d,t,V,k,source);
      close(z.E0*(d-t)+z.E1*t,z.V);
      close((z.q-z.Qb)/(eps*area),z.E1);
      close((z.E0**2*(d-t)+k*z.E1**2*t)*eps*area/z.U,2);
      if(source)close(z.V,V);
      else close(z.q/z.C0,V);
    }
    const g=model.capGeo(.01,.002,a*.001,(a+b)*.001,.5);
    close(g.ball/g.lone,(a+b)/b);
    close((1/g.ball+1/(4*pi*eps*(a+b)*.001))*g.lone,1);
    close(g.coax*Math.log1p(b/a)/(pi*eps),1);
  }
}


// Local current and drift must reproduce the terminal current. Check the
// annular integration independently and test both signs of the driving field.
{
  const {e}=model.em;
  for(let i=0;i<=100;i++){
    const f=i/100,t=4*f,p=model.currentPulse(t);
    close(p.Q,model.simpson(u=>4-2*u,0,t));
    close(p.through,model.simpson(u=>4-2*u,0,Math.min(t,2))+(t<2?0:model.simpson(u=>2*u-4,2,t)));
    const I=(i-50)*.01,r=.0005+.0005*f,n=8.49e28;
    const z=model.wireValues(I,r,n);
    close(-n*e*z.vd*z.A,I);
    const s=model.conduct(2,2*r,20,z.E*2);
    close(s.I,I);close(s.P,I*I*s.R);
    const h=model.drude(n,(5+i*.45)*1e-15,z.E);
    close(h.J*h.rho,z.E);close(h.J/(-n*e),h.vd);
    for(const power of [0,1,2]){
      const J=2e5;
      close(model.currentRing(r,J,power,f),model.simpson(x=>2*pi*x*J*(x/r)**power,r*f,r));
    }
    const a=.3+.7*f,travel=model.tubeTime(a);
    close(travel.total,model.simpson(x=>model.wireProfile(x,a)**2,0,1),1e-7);
    for(const u of [.1,.2,.3,.4,.5,.6,.7,.8,.9]){
      close(model.simpson(x=>model.wireProfile(x,a)**2,0,travel.x(u))/travel.total,u,2e-5);
    }
  }
}


{
  // Compare node potentials and power with equivalent circuits and independent KCL checks.
  for(let a=1;a<=15;a++){
    for(let b=1;b<=15;b++){
      const edges=[[0,1,0,12],[1,2,3],[2,0,a],[1,3,6],[3,0,b],[2,3,5]];
      const {V,I,source,heat}=model.dc(edges);
      const sum=v=>v.reduce((x,y)=>x+y,0);
      close(sum(heat),sum(source));
      close(I[0],I[1]+I[3]);close(I[1],I[2]+I[5]);close(I[3]+I[5],I[4]);
      for(const [k,[i,j,r,E=0]] of edges.entries())close(V[j]-V[i]+I[k]*r,E);
      if(b===2*a)close(I[5],0);
      for(const r of [0,2,7]){
        const sol=model.dc([[0,1,r,12],[1,0,a],[1,0,b]]);
        close(sol.I[0],12/(r+a*b/(a+b)));close(sol.V[1],12-r*sol.I[0]);
      }
    }
  }
  for(let i=0;i<=100;i++){
    const t=i/10,R=10000,C=1e-4;
    for(const [E,V0] of [[10,0],[0,10],[3,-6]]){
      const x=model.rc(t,R,C,E,V0),y=model.rc(t+1e-5,R,C,E,V0),z=model.rc(t-1e-5,R,C,E,V0);
      close(x.I,(y.q-z.q)/2e-5);close(x.V+x.I*R,E);close(x.P,(y.heat-z.heat)/2e-5);
      close(E*(x.q-C*V0)+.5*C*V0**2,x.U+x.heat);
    }
  }
}


{
  // Circuit cube, loaded tap and three-source network from the circuit exercises.
  const links=model.cubeEdges.map(([i,j])=>[i-1,j-1,1]);
  const cube=model.dc([[0,1,0,1],...links]);
  close(1/cube.I[0],7/12);close(cube.V[3],cube.V[4]);close(cube.V[2],cube.V[5]);
  for(let i=0;i<=100;i++){
    const f=i/100;
    const s=model.dc([[0,1,0,50],[1,2,100*f],[2,0,100*(1-f)],[1,2,2000]]);
    close(model.trackPower(f),s.heat[3]);
  }
  const ex=model.dc([[1,2,0,20],[3,2,0,10],[0,1,0,5],[1,0,2],[1,0,2],[1,0,4],[2,3,2],[2,3,2],[3,0,3]]);
  close(ex.I[8],5);close(ex.source[0],100);close(ex.source[1],50);close(ex.source[2],56.25);
}


{
  const {e,mp,me}=model.em;
  for(const sign of [1,-1]){
    for(let j=0;j<=100;j++){
      const q=sign*e,B=.2,v=1e6,theta=j*pi/100;
      const a=model.magOrbit(q,mp,B,v,theta),t=a.T*j/70,h=a.T*1e-6;
      const s=a.at(t),s0=a.at(t-h),s1=a.at(t+h);
      const f=model.lorentz(q,[s.vx,s.vy,s.vz],[0,0,B]);
      close(f[0]*s.vx+f[1]*s.vy+f[2]*s.vz,0,1e-22);
      close(Math.hypot(s.vx,s.vy,s.vz),v,1e-7);close(a.at(a.T).z,a.pitch);
      for(let k=0;k<3;k++){
        const name=['x','y','z'][k];
        close((s1[name]-s0[name])/(2*h),s['v'+name],.002);
        close(mp*(s1['v'+name]-s0['v'+name])/(2*h),f[k],1e-22);
      }
      const a1=model.hall(j-50,B,8.47e28,.0001,q);
      close(q*a1.E+a1.force,0,1e-35);
      const m=1.66054e-27*(1+j),z=model.spectrum(m,e,1000,.3);
      close(z.m,m,1e-35);
      const u=1e-6,c=x=>model.magLoop(5,2,.03,.5,x);
      close((c(theta-u).U-c(theta+u).U)/(2*u),c(theta).T);
    }
    for(let j=0;j<=24;j++){
      const B=j*.00005,E=2000;
      for(let i=12;i<=32;i++){
        const v=i*1e5,q=sign*e,z=model.selection(v,E,B,q);
        close(z.hit?Math.abs(z.y):z.x,z.hit?.004:.014,1e-11);
        // Kinetic change plus potential change is zero.
        close(.5*me*(z.vx*z.vx+z.vy*z.vy-v*v)+q*E*z.y,0,1e-29);
        if(Math.abs(v*B-E)<1e-5)close(z.y,0);
      }
    }
  }
  for(let k=1;k<=16;k++){
    const h=model.cyclotron(k,5000,.4);
    close(h.last.K,k*5000*e,1e-25);
    close(h.time,k*h.period/2,1e-15);
    h.arcs.forEach((s,i)=>{
      close(.5*mp*s.v*s.v,s.K,1e-25);
      close(pi*s.r/s.v,h.period/2,1e-15);
      if(i){
        const u=h.arcs[i-1].pt(1),v=s.pt(0);
        close(u[0],v[0]);close(u[1],v[1]);
      }
    });
  }
}


{
  const {mu0,wireField,wireForce,finiteWire,arcB,loopB,pairB,loopMeridian,dipoleB,cylinderB,toroidB,solenoid,circulation}=model;
  for(let j=1;j<=151;j++){
    const R=.001*j,I=(j-75)/7,Q=-.3*j,N=1+j,z=1.2*Math.sin(j),A=[-.4*Math.cos(j),.6*Math.sin(j),I],B=[.5,.3,Q];
    const field=wireField(B[0],B[1],[A]),x=B[0]-A[0],y=B[1]-A[1],r=Math.hypot(x,y);
    close(x*field.x+y*field.y,0,1e-18);
    close(field.B,Math.abs(finiteWire(I,r,-Infinity,Infinity)),1e-17);
    close(field.B,Math.abs(finiteWire(I,r,0,Infinity))*2,1e-17);
    const f=wireForce(A[0],A[1],I,[B]),s=wireForce(B[0],B[1],Q,[A]);
    close(f.x+s.x,0,1e-17);close(f.y+s.y,0,1e-17);
    close(s.x*x+s.y*y,-mu0*I*Q/turn,1e-17);
    close(arcB(I,R,turn),loopB(N,I,R)/N,1e-17);
    const [ax,ay]=loopMeridian(z/R,0);
    close(loopB(N,I,R,z),ax*N*arcB(I,R),1e-15);
    close(ay,0,1e-14);
    close(loopMeridian(.4,z)[0],loopMeridian(-.4,z)[0],1e-14);
    close(loopMeridian(.4,z)[1],-loopMeridian(-.4,z)[1],1e-14);
    close(pairB(N,I,R,R,0,-1),0,1e-15);
    close(pairB(N,I,R,R,0),mu0*N*I/R*(4/5)**1.5,1e-14);
    close(dipoleB(N*I*pi*R*R,10*R),loopB(N,I,R,10*R)*1.01**1.5,1e-16);
    for(const n of [0,1,2]){
      close(cylinderB(I,R,0,0,n).B,0);
      close(cylinderB(I,R,R/2,0,n).I,I*.5**(n+2),1e-14);
      close(cylinderB(I,R,1.4*R,R/2,n).B,finiteWire(I,1.4*R,-Infinity,Infinity),1e-15);
      close(cylinderB(I,R,R/2,R/2,n).B,0);
    }
    close(toroidB(N,I,R,2*R,R*1.5)*turn*1.5*R,mu0*N*I,1e-17);
    close(toroidB(N,I,R,2*R,R*.2),0);close(toroidB(N,I,R,2*R,R*3),0);
    close(solenoid(1000,I,.2,R).B,mu0*I*1000*.1/Math.hypot(.1,R),1e-15);
  }
  // Independently integrate the local tangential field around each circle.
  for(let r=1;r<=7;r++)for(const J of [-10,-5,0,3,8]){
    const sources=[[.015,0,5],[-.021,.028,J],[0,-.055,3]];
    const R=r*.01,count=1400;
    let sum=0;
    for(let i=0;i<count;i++){
      const t=turn*i/count,c=Math.cos(t),s=Math.sin(t),B=wireField(R*c,R*s,sources);
      sum+=R*(c*B.y-s*B.x)*turn/count;
    }
    close(sum,circulation(sources,R).C,1e-16);
    close(-sum,circulation(sources,R,-1).C,1e-16);
  }
}

{
  const {mu0,generator,indPass,magDrag,inductionE,airL,rl,densityB,mutual}=model;
  for(let j=1;j<=150;j++){
    const r=j*.001,t=j*.02,N=50+j,L=.001*j,R=.1+j/5,V=12,B=.05*j,h=1e-6;
    const G=u=>generator(N,.002,B,4,u);
    close(G(t).emf,(G(t-h).link-G(t+h).link)/(2*h),5e-9);
    const u=indPass(r*4,t,B,R);
    close(-u.F*t,u.P);close(u.I*u.emf,u.P);
    if(Math.min(...[0,.16,.40,.56].map(x=>Math.abs(x-4*r)))>1e-4)
      close((indPass(4*r-h*t,t,B,R).flux-indPass(4*r+h*t,t,B,R).flux)/(2*h),u.emf);
    const b=magDrag(t,1.2,.02,B,.2,R);
    close(b.K+b.Q,.0144);close(-b.F*b.v,b.P);close(b.I*b.I*R,b.P);
    const e=inductionE(r,.06,B);
    close(e.E*r*turn,-pi*Math.min(.06,r)**2*B);
    const A=.0004,x=airL(N,A,.6,t);
    close(x.flux*N,x.link);close(.5*x.link*t,x.U);
    close(densityB(x.B,0,0,A*.6).U,x.U);
    close(densityB(B,B,pi).u,0);
    close(densityB(B,B,pi/2).u,B*B/mu0,2e-8);
    close(mutual(L,t,R,V).emf,((L-h*V)*(t-h*R)-(L+h*V)*(t+h*R))/(2*h));
    for(const I of [-2,0,1.5,4]){
      const f=rl(L/R*t,L,R,V,I);
      close(f.VR+f.VL,V);close(f.Pr+f.Pl,f.Ps);close(f.dI*L,f.VL);
      close(rl(0,L,R,V,I).I,I);close(rl(100*f.T,L,R,V,I).I,V/R);
      close(rl(f.T*Math.log(2),L,R,V,I).I,(I+V/R)/2);
      close(rl(f.T*Math.log(2),L,R,0,I).U,.125*L*I**2);
      close(rl(f.T*(1+t),L,R,V,I).I,rl(f.T,L,R,V,f.I).I);
    }
  }
}

{
  const {lc,rlcFree,seriesAC,resonanceAC,acPower,idealTransformer,acMatch,transmit}=model;
  for(let j=1;j<=121;j++){
    const L=j*.001,C=(j+2)*1e-6,Q=5*C,t=turn*j/61*Math.sqrt(L*C),V=j+.5,R=1+j/10;
    const m=lc(L,C,Q,t);
    close(m.UE+m.UB,m.U);
    close(m.q,rlcFree(L,C,0,Q,0,t).q,1e-15);
    close(m.i,rlcFree(L,C,0,Q,0,t).i,1e-13);
    close(lc(L,C,Q,m.T/4).i,-m.I);
    close(lc(L,C,Q,m.T/8).UE,m.U/2);
    const critical=2*Math.sqrt(L/C);
    for(const r of [0,.04,.4,.99,1,1.01,1.5,4]){
      const at=t=>rlcFree(L,C,critical*r,Q,.005,t);
      const h=m.T*1e-6,z=at(t),f=at(t+h),b=at(t-h);
      close(at(0).q,Q);close(at(0).i,.005);
      close((f.q-b.q)/(2*h),z.i);
      close(L*(f.i-b.i)/(2*h)+critical*r*z.i+z.q/C,0,2e-8);
      close((f.U-b.U)/(2*h),-z.P,2e-9);
      assert(z.U<=at(0).U+1e-15);
    }
    const k=resonanceAC(R,L,C),series=o=>seriesAC(o,R,L,C,V),s=series(k.omega);
    close(s.Z,R);close(s.phi,0);close(k.band,k.hi-k.lo);
    close(k.omega,Math.sqrt(k.hi*k.lo));
    close(series(k.hi).P,s.P/2);close(series(k.lo).P,s.P/2);
    const r=series(k.omega*(j+4)/65);
    close(Math.hypot(r.VR,r.VL-r.VC),V);
    close(Math.cos(r.phi),r.pf);
    let avg=0;
    for(let a=0;a<50;a++){
      const t=turn*a/50,h=acPower(t,V,r.I,r.phi),w=t-r.phi;
      close(h.v,r.VR*Math.sin(w)+(r.VL-r.VC)*Math.cos(w));
      avg+=h.p/50;
    }
    close(avg,r.P);
    const k0=idealTransformer(V,50,10+j,2*R);
    close(k0.P,k0.Ip*V);close(k0.P,k0.Is*k0.Vs);close(k0.Ip*k0.Rin,V);
    const a=acMatch(V,4,R,Math.sqrt(R/4));
    close(a.P,a.best);close(a.eff,.5);close(a.P+a.loss,a.Ip*V);
    const h=transmit(1e6,V*1000,R);
    close(h.Ps,h.Vs*h.I,1e-8);close(transmit(1e6,V*2000,R).loss,h.loss/4);
  }
}

// Closed flux, displacement current, magnetization and level splitting.
{
  const {mu0,em:{muB,kB,eps,e,me,hbar},boxB,maxwellB,displace,geomagnetic,zeeman,weakMagnet,curieSpin,rowland,hysteresis}=model;
  close(muB*1e24,9.27401,1e-5);
  for(let i=0;i<=200;i++){
    const t=i/200,A=.01,r=.12*t,R=.05,dE=5e11*Math.cos(turn*t),B=2*Math.sin(2*turn*t);
    const fl=boxB(B,A,turn*t);
    close(fl.reduce((z,v)=>z+v,0),0);
    close(Math.hypot(fl[0],fl[1]),Math.abs(B)*A);
    const v=maxwellB(r,R,dE),edge=maxwellB(R,R,dE),u=displace(1e-8,1e4,6,t*.0005);
    close(v.circ/mu0,v.Id);close(v.Id,eps*dE*pi*Math.min(r*r,R*R));
    close(v.B*1e9,edge.B*1e9*(r<=R?r/R:R/r));
    close(u.Id,u.I,1e-16);close(u.phi*eps,u.Q,1e-20);close(6-u.I*1e4,u.Q/1e-8);
    const f=geomagnetic(50,t*turn,t*pi-pi/2);
    close(Math.hypot(f.north,f.east,f.down),50);close(f.horizontal,Math.hypot(f.north,f.east));
    const m=zeeman(B,.5),n=zeeman(B,-.5);
    close((m.U-n.U)*1e24,m.gap*1e24);close((m.U+n.U)*1e24,0);
    for(let l=-3;l<=3;l++)close(zeeman(B,.5,l).U*1e24,(1+l)*B*e*hbar/(2*me)*1e24);
    const q=weakMagnet(1e-6,-1e-5,B,15),h=1e-6,U=x=>weakMagnet(1e-6,-1e-5,B+15*x,15).U;
    close(q.F,(U(-h)-U(h))/(2*h),1e-12);
    const st=curieSpin(B,1+5*t);
    close(st.M/st.sat,st.f);close(2*st.up-1,st.f);close(st.up/(1-st.up),Math.exp(st.gap/(kB*(1+5*t))));
    close(curieSpin(B,1+5*t).f,curieSpin(B*3,3+15*t).f);
    assert(Math.abs(st.f)<=1&&Math.abs(st.M)<=Math.abs(st.linear)+1e-9);
    const ring=rowland(100,.15,2*t,B);
    close(ring.M*mu0+ring.B0,B);
    for(const c of [0,.1,.24,.55,.65]){
      const h=hysteresis(t,c);
      close(h.m,-hysteresis((t+.5)%1,c).m);
      assert(Math.abs(h.m)<=1+1e-12);
      if(t<.5)assert(h.m>=hysteresis(1-t,c).m-1e-12);
    }
  }
}

// Traveling light, polarization, Snell and Fresnel laws, rays in a sphere.
{
  const {em:{c},optBand,emWave,pointLight,lightForce,malus,polarProject,snell,fiber,rainbow}=model;
  const r=pi/180;
  for(let i=0;i<=150;i++){
    const n=1.01+i/100,u=i*pi/301,band=optBand(10**(5+i/10));
    close(band.lambda*band.f/c,1);close(band.omega/band.k/c,1);
    for(const d of [-1,1]){
      const w=emWave(.43,32,i*.008,.3e-9,d);
      close(w.E,d*c*w.B);close(1e9*w.uB,1e9*w.uE,1e-7);close(w.S,2*d*c*w.uB);
      close(w.E,emWave(.43,32,i*.008+d*c*2e-10,.5e-9,d).E);
    }
    const l=pointLight(55,n,.3,u),ll=pointLight(55,2*n,.3,u);
    close(l.I*4*pi*n*n,55);close(l.receive,.3*l.I*Math.cos(u));
    close(ll.I*4,l.I);close(ll.E*2,l.E);close(ll.B*2,l.B,1e-18);
    const m=lightForce(540,n,Math.sin(u));close(m.F*c,540+m.back);close(m.absorbed+m.back,540);close(m.pressure*n,m.F);
    const p=polarProject(u,.73);
    close(p.x**2+p.y**2,p.I);close(p.I,malus(1,[.73],u).I);
    const res=malus(1,[0,u,pi/2]);
    close(res.I,.125*Math.sin(2*u)**2);
    const s=snell(1,n,u),b=snell(1,n,Math.atan(n));
    close(Math.sin(u),n*Math.sin(s.t));
    close(snell(n,1,s.t).t,u);close(b.Rp,0);close(b.t+b.brewster,pi/2);
    close(snell(1,n,0).R,((n-1)/(n+1))**2);
    assert(0<=s.Rs&&s.Rs<=1&&0<=s.Rp&&s.Rp<=1);
    assert(snell(n,1,Math.asin(1/n)+1e-4).tir);
    const g=fiber(1,1.50,1.40,u);
    close(g.wall+g.u,pi/2);assert.equal(g.guided,Math.sin(u)<Math.sqrt(1.5**2-1.4**2));
    for(const q of [1.331,1.343])for(const k of [1,2]){
      const a=rainbow(q,u,k),t=a.stationary;
      close(q*Math.sin(a.r),Math.sin(u));
      for(const [x,y] of a.points)close(x*x+y*y,1);
      for(let j=1;j<a.points.length;j++){
        const [x,y]=a.points[j],[x0,y0]=a.points[j-1];
        close(Math.hypot(x-x0,y-y0),2*Math.cos(a.r));
      }
      const [X,Y]=a.points.at(-1);
      close(X*Math.cos(a.phi)+Y*Math.sin(a.phi),Math.cos(u));
      close((k+1)*Math.cos(t),q*Math.cos(rainbow(q,t,k).r));
      const v=rainbow(q,t,k).mag;
      assert(k===1?v>=a.mag-1e-12:v<=a.mag+1e-12);
    }
  }
  close(malus(1,[pi/2,pi/4,0]).I,.125);close(malus(1,[pi/2,0]).I,0);
  close(snell(1,1.5,30*r).t/r,19.47122063449069);
  close(snell(1.5,1,0).critical/r,41.810314895778596);
}


// The angles in the rainbow solution graphs include the entire turn,
// even when the outgoing direction is equivalent modulo 2π.
{
  const {dropTurn,rainbow}=model;
  for(const k of [1,2,3])for(const n of [1.331,1.343]){
    const s=rainbow(n,0,k).stationary,d=dropTurn(n,s,k);
    close((dropTurn(n,s+1e-6,k)-dropTurn(n,s-1e-6,k))/(2e-6),0,2e-9);
    for(let j=0;j<=180;j++){
      const x=pi*j/360,q=rainbow(n,x,k),u=dropTurn(n,x,k);
      assert(u>=d-1e-11);
      close(Math.cos(u),Math.cos(q.phi));
      close(Math.sin(u),-Math.sin(q.phi));
      close(q.mag,Math.acos(-Math.cos(u)),1e-7);
    }
  }
}


// Gaussian optics. Independently propagate ray heights and slopes, including
// parallel pencils and cases where an intermediate object is virtual.
{
  const {gaussianImage,lensData,sphereImage,lensPair,sphericalHit,mirage,magnifier,scope,doubleSurface,unfold2D,reflect2D}=model;
  for(let j=1;j<=100;j++){
    const P=1+j*.5,f=10;
    for(const v of [-f,f,Infinity]){
      const a=gaussianImage(P,v);
      const u=(y,h=1)=>(y-h)/P-y/v;
      if(P===v){close(u(0),u(3));assert.equal(a.real,null);}
      else{
        close(P*a.m,-a.i);
        for(let y of [-1,.1,1.1,2])close(y+a.i*u(y),a.m);
      }
      if(!Number.isFinite(v))continue;
      const g=sphericalHit(2*v,12*j/100);
      close(Math.hypot(g.dx,g.dy),1);
      close(g.x-g.dx*(12*j/100)/g.dy,-g.i);
      close((2*v+g.x)*g.dy-(12*j/100)*g.dx,-12*j/100);
      const lens=lensData(1.5,v,-v);
      close(lens.f,v);
      for(const n1 of [1.0,1.5])for(const n2 of [1.0,1.5]){
        const q=sphereImage(n1,n2,P,v);
        close(n1/P+n2/q.i,(n2-n1)/v);
        for(const y of [-2,.5,1.5]){
          const slope=(n1*(y-1)/P-q.power*y)/n2;
          if(Number.isFinite(q.i))close(y+slope*q.i,q.m);
          else close(slope,-n1/(n2*P));
        }
      }
      for(const d of [3,15,20,40])for(const f2 of [-7,8,10]){
        const l=lensPair(P,v,d,f2);
        close(l.A*l.D-l.B*l.C,1);
        for(const slope of [-1,-.2,0,.3]){
          const y1=1+slope*P,k1=slope-y1/v,y2=y1+d*k1,k2=k1-y2/f2;
          close(y2,l.A+l.B*slope);close(k2,l.C+l.D*slope);
          if(Number.isFinite(l.i))close(y2+l.i*k2,l.M);
          else close(k2,l.C);
        }
        if(l.p2!==0&&Number.isFinite(l.p2)&&Number.isFinite(l.i)){
          const q=gaussianImage(l.p2,f2);
          close(l.i,q.i,1e-6);close(l.M,q.m*l.m1,1e-7);
        }
      }
    }
    const n=1.2+j/200;
    for(const d of [0,.5,4]){
      const a=doubleSurface(P,1,n,12,-15,d);
      const s=sphereImage(1,n,P,12);
      close(1/s.i,1/a.i1);
      const q=sphereImage(n,1,d-s.i,-15);
      close(1/q.i,1/a.i);
      if(!d)close(1/a.i,1/a.thin);
    }
    const mir=mirage(j,j*1e-6);
    close(mir.N/Math.hypot(1,mir.slope),1.0002);
    for(const near of [false,true]){
      const m=magnifier(6,25,near);
      close(1/m.p+1/m.i,1/6);close(m.M,25/6+Number(near));
    }
    for(const tube of [0,12,20]){
      const m=scope(1.3,4,tube);
      close(m.i+4,m.d);close(1/m.P+1/m.i,1/1.3);
      close(m.M,tube?-25*m.i/(m.P*4):-1.3/4);
    }
  }
  const H=Math.sqrt(3)/2,pt=[.5,0],walls=[[[.5,H],[1.5,H]],[[1,0],[2,0]],[[1.5,H],[2,0]],[[0,0],[.5,H]]];
  const [x,h]=unfold2D(pt,walls);
  close(x,.5+4.5/2);close(h,H*4.5);
  for(const wall of walls){
    const [s,t]=reflect2D(reflect2D(pt,...wall),...wall);
    close(s,.5);close(t,0);
  }
}

{
  const steps=model.imageMaze;
  close(steps.length,66);
  const H=Math.sqrt(3)/2;
  for(let j=0;j<steps.length;j++){
    const {from,to,cell}=steps[j];
    close(Math.hypot(to[0]-from[0],H*(to[1]-from[1])),.5);
    const prev=steps[(j+steps.length-1)%steps.length];
    close(from[0],prev.to[0]);close(from[1],prev.to[1]);
    for(const pt of [from,to]){
      const d=cell.tile.map(([x,h])=>Math.hypot(x-pt[0],H*(h-pt[1]))).sort();
      close(d[0],.5);close(d[1],.5);close(d[2],H);
    }
  }
  for(const [n,expect] of [['a',[56,57,58]],['b',[]],['c',[23,24,25]]]){
    let visits=steps.map((q,j)=>q.name===n?j+1:0).filter(Boolean);
    close(visits.length,expect.length);
    visits.forEach((v,j)=>close(v,expect[j]));
  }
}

{
  const {imMaterial,imPairs,lensData,gaussianImage,lensPair}=model;
  const images=[-62.8483,55.2632,-26.087,-18.1818,-15,-30.1961,-9.23077,-7.5,-9.72973,84];
  const magnifications=[2.16718,-.73684,4.34783,.75758,1.5,.86275,.92308,.75,.54054,-1.4];
  imMaterial.forEach(([P,n,r1,r2],j)=>{
    const {f}=lensData(n,r1,r2),{i,m}=gaussianImage(P,f);
    close(i,images[j],.00006);close(m,magnifications[j],.000006);
  });
  const secondResults=[[10,-.75],[24,6],[108/11,-3/11],[460/147,-15/49],[-70/3,-40/3],[-60/13,9/13],[-24/7,-8/7],[-280/51,2/17]];
  imPairs.forEach((args,j)=>{
    const {i,M}=lensPair(...args);
    close(i,secondResults[j][0]);close(M,secondResults[j][1]);
  });
}

{
  const {triple,imTriples}=model;
  const expected=[[60/7,18/7],[-4,-1.2],[7.5,-.75],[10,.75],[24.1732852,-.57761733],[-5.15372425,.28526149]];
  imTriples.forEach((data,j)=>{
    const m=triple(...data);
    close(m.i3,expected[j][0],1e-7);close(m.M3,expected[j][1],1e-7);
    close(m.A*m.D-m.B*m.C,1);
    for(let k=-8;k<=8;k++){
      let v=1,s=k/35;
      for(let t=0;t<6;t+=2){v+=s*data[t];s-=v/data[t+1]}
      close(v+s*m.i3,m.M3);
    }
    close(m.p3,m.gap-m.i);close(m.M3,-m.M*m.i3/m.p3);
  });
}

{
  for(const th of [45,60,90,120])for(let i=5;i<100;i+=5)for(let j=5;j<100;j+=5){
    const a=i*th/100,b=j*th/100,ms=model.wedgeImages(th,a,b);
    if(th<120){
      const opposite=(180/th)%2===0?i===j:i+j===100;
      close(ms.length,360/th-1-Number(opposite));
    }else{
      const f=Number(a+b<180)+Number(a+b>60);
      close(ms.length,f+Number(Math.abs(a-b)>60));
    }
    for(const {u,k,odd} of ms){
      // Fold the path from its final sector back into the original.
      let h=u;
      for(let z=Math.abs(k);z>0;z--)h=2*th*(k>0?z:1-z)-h;
      close(h,a);
      close(odd,Math.abs(k)%2);
    }
  }
}

{
  const {frontTriangles,lightPair,fieldSum,orderSlit,doubleSlit,opticalPath,fracTurn,em:{c}}=model;
  for(let k=0;k<=95;k++){
    const n=1+k/100,t=(k+1)*pi/200;
    const m=frontTriangles(t,1,n,5);
    close(Math.hypot(m.C[0]-m.B[0],-m.B[1]),m.u);
    close(Math.hypot(...m.D),m.v);close(m.u,n*m.v);
    close((5-m.D[0])*m.D[0]-m.D[1]**2,0);
    close(m.B[0]*(5-m.B[0])-m.B[1]**2,0);
    const delta=k/25-1.5,fs=[[1,0],[n,turn*delta]];
    const q=fieldSum(fs,3*t),w=lightPair(delta,1,n*n);
    close(q.I,w.I);
    close(q.h,Math.sin(3*t)+n*Math.sin(3*t+turn*delta));
    close(q.I,fieldSum(fs,0).I);
    close(w.hi,(1+n)**2);close(w.lo,(1-n)**2);
    close(lightPair(delta).ratio,Math.cos(pi*delta)**2);
    close(fracTurn(delta-8),fracTurn(delta));
    const op=opticalPath(5e-7,[[1,5e-7],[n,1e-6]],delta);
    close(op.time*c,op.length,1e-14);close(op.cycles,1+2*n+delta);
    for(let m=-5;m<=5;m+=.5){
      const r=orderSlit(m,.5,8,120,n,delta);
      const z=doubleSlit(.5,8,120,r.Y,n,delta);
      close(z.r1-z.r2,z.delta);close(m,z.m);close(z.theta,r.theta);
      close(z.I,Number(Number.isInteger(m)));
      close(z.spacing*(m+delta),r.small);
    }
  }
  assert.equal(orderSlit(2,3,5),null);assert(orderSlit(2,3,6).edge);
}

{
  const {filmOpt,filmOrders,linearWedge}=model;
  for(let n of [1,1.05,1.33,1.5,1.78])for(let a of [1,1.38,1.5])for(let b of [1,1.5,1.8]){
    const m=filmOpt(550,0,n,a,b),bare=((a-b)/(a+b))**2;
    close(m.R,bare);close(m.R+m.T,1);
    close(filmOpt(550,550/(4*n),n,a,b).R,((a*b-n*n)/(a*b+n*n))**2);
    for(let L=0;L<=1200;L+=20){
      const q=filmOpt(550,L,n,a,b);
      const x=turn*q.N,rl=(q.r1+q.r2*Math.cos(x))**2+(q.r2*Math.sin(x))**2;
      const dl=(1+q.r1*q.r2*Math.cos(x))**2+(q.r1*q.r2*Math.sin(x))**2;
      close(q.R,rl/dl);
      close(q.R,filmOpt(550,L+550/(2*n),n,a,b).R);
      close(q.R,filmOpt(550,L,n,b,a).R);
      for(let bright of [true,false]){
        for(const {l} of filmOrders(q,400,700,bright)){
          close(filmOpt(l,L,n,a,b).R,bright?q.hi:q.lo);
          assert(l>=399.999999&&l<=700.000001);
        }
      }
    }
  }
  for(let j=1;j<=55;j++){
    const a=j*pi/180,l=555,t=50+j*15;
    const m=filmOpt(l,t,1.4,1,1,a);
    close(m.path,2*t*1.4/Math.cos(m.angle)-2*t*Math.tan(m.angle)*Math.sin(a));
    for(let bright of [true,false])for(const v of filmOrders(m,400,700,bright)){
      close(filmOpt(v.l,t,1.4,1,1,a).R,bright?m.hi:m.lo);
    }
    const w=linearWedge(550,1,0,275*j,.5);
    close(w.span,j);close(w.dark,j+1);close(w.bright,j);
  }
}

{
  const {newtonRing,michelson,strainArms}=model;
  for(let j=0;j<=60;j++){
    const n=1+j/100,l=400+5*j;
    for(let k=0;k<=15;k++){
      const ring=r=>newtonRing(l,2e9,r,n);
      close(ring(ring(0).at(k)).I,0);close(ring(ring(0).at(k+.5)).I,1);
      close(ring(0).at(k)**2/2e9,k*l/n);
      const t=1.3*j+17,x=(k-3)*l/2;
      close(michelson(l,x).I,1);close(michelson(l,x+l/4).I,0);
      close(michelson(l,x,t,n-1).N,k-3+2*t*(n-1)/l);
      close(michelson(l,x,t,n-1).I,michelson(l,t*(n-1)).I);
      close(michelson(l,x,t,n-1,n).phase,2*turn*(n*(x+t)-t)/l);
      const s=strainArms((k+1)*1e-21,j*100,l*1e-9,j/60);
      close(s.x*1e18,-s.y*1e18);
      close(s.delta*1e18,j*(k+1)*.1*Math.cos(turn*j/60));
      close(s.phase*1e12,4*pi*s.delta*1e21/l);
    }
  }
}

{
  const {filmExamples,filmOpt,filmOrders}=model;
  const wanted=[161,608,560,329,478,528,509,339,273,248,409,455,608,273,528,509,455,161,248,409,339,560,329,478];
  for(const [i,n1,n,n3,bright,k,l] of filmExamples){
    const reflection=i<57?!!bright:!bright;
    const m=filmOpt(500,1,n,n1,n3);
    const t=l?(k-.5)*l/(2*n):k,q=filmOpt(500,t,n,n1,n3);
    const waves=filmOrders(q,400,700,reflection);
    if(!l)close(waves.length,1);
    const lambda=l||waves[0].l,c=filmOpt(lambda,t,n,n1,n3);
    close(c.R,reflection?m.hi:m.lo);
    close(Math.round(l?t:lambda),wanted.shift());
    close(c.R,filmOpt(lambda,t+lambda/(2*n),n,n1,n3).R);
  }
  assert.equal(wanted.length,0);
}

{
  const {leastTime,fermatPath,linearWedge}=model;
  for(let n1 of [1,1.22,1.50,1.75,2])for(let n2 of [1,1.1,1.5,1.9,2]){
    const m=leastTime(1.5,1.8,6,n1,n2);
    close(n1*m.s1,n2*m.s2);close(m.slope,0);
    close(m.x+leastTime(1.8,1.5,6,n2,n1).x,6);
    if(n1===n2)close(m.x,6*1.5/3.3);
    const f=x=>fermatPath(1.5,1.8,6,n1,n2,x);
    for(let k=0;k<=60;k++){
      const x=k/10,q=f(x),dt=.00001;
      close((f(x+dt).length-f(x-dt).length)/(2*dt),q.slope);
      close((f(x+dt).slope-f(x-dt).slope)/(2*dt),q.curvature);
      assert(q.curvature>0);assert(m.length<=q.length+1e-12);
    }
  }
  close(linearWedge(683,1,0,48000,0).bright,141);
  close(linearWedge(683,1,0,47980,0).bright,140);
  close(linearWedge(683,1,0,47981,0).bright,141);
}

{
  const {fresnelDisk,knifeEdge}=model;
  close(knifeEdge(0).I,.25);
  close(knifeEdge(1).C,.77989340037682);
  close(knifeEdge(1).S,.43825914739035);
  for(let k=0;k<=35;k++){
    const f=k/6,v=k/10;
    const r=fresnelDisk(f,0);close(r.I,1);close(r.re,Math.cos(f*pi));close(r.im,Math.sin(f*pi));
    const edge=knifeEdge(v,256),opp=knifeEdge(-v,256);
    close(edge.C,-opp.C);close(edge.S,-opp.S);
    close(edge.I+opp.I,.5+edge.C**2+edge.S**2);
  }
  // Independent direct integration of the aperture field by annuli, then subtract from the plane wave.
  for(const F of [.5,1.3,3,6])for(const v of [0,.2,.77,1,1.52,2]){
    const q=fresnelDisk(F,v);
    const W=1024,N=128,weights=Array.from({length:N},(_,j)=>Math.cos(pi*(j+.5)/N));
    let A=0,B=0;
    for(let k=1;k<=W;k++){
      const r=k/W,w=(k===W?1:k%2?4:2)*r;
      let sum=0;
      for(const ct of weights)sum+=Math.cos(turn*F*r*v*ct);
      const t=pi*F*(r*r+v*v);
      A+=w*sum*Math.cos(t);B+=w*sum*Math.sin(t);
    }
    const scale=turn*F/(3*W*N);
    close(1-scale*B,q.re,1e-7);close(scale*A,q.im,1e-7);
  }
}

{
  const {slitFraun,slitAt,slitPhasors,zonePair,diffMin,sideAlpha,halfAlpha,sinc}=model;
  close(sinc(0),1);close(sinc(halfAlpha)**2,.5);
  close(sideAlpha(1),4.49340945791);
  assert(!diffMin(0,3,5));assert(!diffMin(2,3,5));assert(diffMin(-2,3,6).edge);
  for(let i=1;i<=50;i++){
    const a=sideAlpha(i);
    close(a*Math.cos(a)-Math.sin(a),0);
    close(sinc(a)**2,1/(1+a*a));
    assert(a>i*pi&&a<(i+.5)*pi);
    const r=diffMin(i,.5,30,2.7);
    close(slitAt(.5,30,2.7,r.x).q,i);
    close(slitFraun(.5,30,-r.t).I,0);
    const z=zonePair(i%4+1);close(z.pair,0);close(z.I,0);
  }
  for(let j=-48;j<=48;j++){
    const q=j/12,alpha=q*pi;
    for(let n of [12,22,40,60,80]){
      const m=slitPhasors(q,n);
      close(m.I,(sinc(alpha)/sinc(alpha/n))**2);
      close(m.I*sinc(alpha/n)**2,m.limit);
      close(m.tip(1)[0],m.x*sinc(alpha/n));
      close(m.tip(1)[1],m.h*sinc(alpha/n));
      close(m.step*n,2*alpha);
      close(m.limit,slitFraun(1,6,Math.asin(q/6)).I);
    }
  }
}

{
  const {airyAmp,airyAt,airyZero,rayleigh,radialAiry,airyPair}=model;
  close(airyAmp(0),1);close(airyAmp(airyZero),0);
  close(airyAmp(7.015586669815619),0);close(airyAmp(10.17346813506272),0);
  close(airyAmp(1),.880101171489867);
  close(airyAmp(5.135622301840683)**2,.01749786278577499);
  close(airyPair(.5,1).I,1);close(airyPair(-.5,1).I,1);
  close(airyPair(0,1).I,.735,5e-4);
  for(let j=1;j<160;j++){
    const z=16*j/160;
    let v=1,t=1;
    for(let k=1;k<=75;k++){
      t*=-z*z/(4*k*(k+1));v+=t;
    }
    close(airyAmp(z),v);
    close(airyAmp(z),airyAmp(-z));
    close(radialAiry(z/airyZero),v*v,6e-6);
    const lx=350+j*2,d=5e4+j*1e4;
    const r=rayleigh(lx,d,2,3);
    close(airyAt(lx,d,r.t).I,0);
    close(airyAt(lx,d,Math.atan(r.r/2)).z,airyZero);
    close(r.sep/2,r.image/3);
    close(airyPair(j/100,.7).I,airyPair(-j/100,.7).I);
  }
}

{
  const {lineFactor,ruling,orderList,sinc}=model;
  for(let n=1;n<=12;n++)for(let i=-400;i<=400;i++){
    const u=i*.025;
    let x=0,y=0;
    for(let j=0;j<n;j++){
      x+=Math.cos(turn*u*j)/n;
      y+=Math.sin(turn*u*j)/n;
    }
    close(lineFactor(u,n),x*x+y*y);
    close(ruling(n,1,u).I,sinc(n*pi*u)**2);
    if(n===2)close(lineFactor(u,n),Math.cos(pi*u)**2);
    close(ruling(n,.23,u).I,(x*x+y*y)*sinc(.23*pi*u)**2);
  }
  for(let i=20;i<=120;i++)for(let k=0;k<=4;k++){
    const r=i/20,list=orderList(i,20,k);
    close(list.length,Array.from({length:80},(_,j)=>j-40).filter(m=>m*20>(k?k:-1)*i&&m*20<(k+1)*i).length);
    for(let m of list)if(sinc(pi*m/r)**2<1e-18)throw Error('missing order included');
  }
  close(orderList(4,1,0,2).length,5);
  close(orderList(19.44,4.05,1).length,5);
}

{
  const {gratingLine,gratingBands,fineLines,lineFactor}=model;
  for(let d=1200;d<=4000;d+=80)for(let l=440;l<=660;l+=20)for(let m=-3;m<=3;m++){
    const q=gratingLine(l,d,12000,m);
    if(d<Math.abs(m*l)){if(q!==null)throw Error('order beyond horizon');continue}
    close(d*Math.sin(q.theta),m*l);
    if(q.edge)continue;
    close(lineFactor(d*Math.sin(q.t1)/l,12000),0);
    close(lineFactor(d*Math.sin(q.t2)/l,12000),0);
    close((q.t2-q.t1)/2,q.half,3e-10);
    const v=fineLines(l,.01,d,12000,m);
    close(v.separation,Math.abs(q.disp)*.01,1e-10);
    close(v.ratio,Math.abs(q.disp)*.01/q.half);
    close(v.values(v.left.theta)[0],1);
    close(v.values(v.right.theta)[1],1);
  }
  close(gratingBands(model.hydrogenLines,2000,4)[3].filter(v=>v.theta!==null).length,3);
}

{
  const {bragg,braggAt,cubicPlane}=model;
  for(let l=60;l<=200;l+=7)for(let d=75;d<=340;d+=5){
    const q=bragg(l,d);
    for(let j=1;j<=q.last;j++){
      const t=bragg(l,d,j).theta,v=braggAt(l,d,t);
      close(v.extra,j*l);
      close(v.u,j);close(v.I,1);
      if(j+1/12<=2*d/l)close(braggAt(l,d,bragg(l,d,j+1/12).theta).I,0);
    }
    if(bragg(l,d,q.last+1).theta!==null)throw Error('unphysical Bragg order');
  }
  close(cubicPlane(560,4,2)*5,Math.hypot(560,280));
  close(cubicPlane(1,1,1,1),1/Math.sqrt(3));
}

{
  const {obliqueLine,fiberForce}=model;
  const q=Math.asin(.2);
  close(obliqueLine(600,1500,1,q).deviation,2*q);
  for(let k=0;k<=900;k++){
    const a=k*pi/1800,v=obliqueLine(600,1500,1,a);
    close(1500*(Math.sin(v.t)+Math.sin(a)),600);
    if(v.deviation<2*q-1e-9)throw Error('incorrect angle of minimum deviation');
    close(obliqueLine(600,1500,0,a).deviation,0);
  }
  close(fiberForce(8),12);close(fiberForce(18),9);close(fiberForce(30),12);
  close(fiberForce(27),10);close(fiberForce(31),7.5);
}

{
  const {boostEvent,relInterval,gammaRel,gammaExcess,betaRel,flashPair,lightClock,relFlight,em:{c}}=model;
  close(gammaExcess(1e-10),.5e-20,1e-35);
  close(gammaExcess(1e-5),5.000000000375e-11,1e-24);
  for(let i=-99;i<=99;i++){
    const v=i/100,G=gammaRel(v);
    close(G-1,gammaExcess(v));
    close(betaRel(G),Math.abs(v));
    for(let j=-10;j<=10;j++){
      const x=j/3,t=2.2,r=boostEvent(v,x,t,1.2,1.7);
      const s=boostEvent(-v,r.x,r.t,r.h,r.z);
      close(s.x,x);close(s.t,t);close(s.h,1.2);close(s.z,1.7);
      close(relInterval(x,t,1.2,1.7).s2,relInterval(r.x,r.t,r.h,r.z).s2);
    }
    for(let j=0;j<=24;j++){
      const {tau,t,x,h}=lightClock(v,j/24,3);
      close(tau,t/G);
      if(j<=12)close(Math.hypot(x,h),t);
      else close(Math.hypot(x-3*v*G,3-h),t-3*G);
    }
    const f=flashPair(v,12);
    for(const z of f){
      close(z.ship-z.hit.t,Math.abs(z.hit.x));
      close(Math.abs(z.x-z.receive*v),z.receive);
      close(boostEvent(v,z.receive*v,z.receive).t,z.ship);
    }
    if(i>0){
      const r=relFlight(v,2.20e-6,10000);
      close(r.alive,Math.exp(-10000/r.range));
      close(r.short,r.ship*v*c);
      close(r.lab,r.ship*G);
    }
  }
  close(relInterval(1,1).s2,0);
  assert.equal(relInterval(1,1).kind,'Lightlike');
  assert.equal(relInterval(1,.2).kind,'Spacelike');
  assert.equal(relInterval(2,5).kind,'Timelike');
}

{
  const {rodRead,passTrip,tiltedRod,gammaRel,boostEvent}=model;
  for(let k=1;k<=99;k++)for(let j=0;j<=20;j++){
    const v=k/100,u=j/20,G=gammaRel(v),q=passTrip(v,300,u),m=boostEvent(v,q.x,q.t);
    close(q.L*G,q.L0);close(q.end-q.start,q.L);close(m.x,0);close(m.t,q.tau);
    close((q.L-q.end)/v,q.tau);
    const r=rodRead(v,12,u,3);
    close(r.L+r.shift,r.diff);
    close(boostEvent(v,r.diff,u).x,3);
    close(r.dtPrime,u/G-3*v);
    const z=tiltedRod(v,u*pi/2);
    close(Math.hypot(z.x*G,z.h),1);
    if(z.angle<u*pi/2-1e-9)throw Error('transverse length changed');
  }
}

{
  const {twinPath,boostEvent,gammaRel}=model;
  for(let j=1;j<=95;j++)for(let k=0;k<=100;k++){
    const v=j/100,u=k/100,T=5,q=twinPath(v,T,u),beta=u<.5?v:-v;
    close(boostEvent(beta,q.x,q.t-q.now).t,0);
    close(q.t/gammaRel(v),q.ship);
    if(k===50)close(q.back-q.out,q.jump);
    if(k===100){close(q.now,2*T);close(q.x,0);}
    if(Math.abs(q.x)>v*T+1e-9)throw Error('turn across target');
  }
}

{
  const {gammaRel,boostEvent,addSpeed,boostVelocity,approachShips}=model;
  for(let i=-95;i<=95;i+=5)for(let j=-100;j<=100;j++){
    const v=i/100,u=j/100,w=addSpeed(u,v);
    close(addSpeed(w,-v),u);
    close(1-w*w,(1-u*u)*(1-v*v)/(1+u*v)**2);
    const t=boostEvent(-v,u,1);
    close(t.x/t.t,w);
    const h=Math.sqrt(1-u*u);
    close(boostVelocity(v,u,h).speed,1);
    if(i>0&&j>0&&j<100){
      const q=approachShips(v,u,.04),t=v/(1+v*u),r=boostEvent(v,1-u*t,t);
      close(q.T/gammaRel(v),q.proper);
      close(r.x,q.restX);close(r.t,0);
    }
  }
}

{
  const {relShift,pulseTrip,relFlyby,gammaRel}=model;
  for(let j=-990;j<=990;j++){
    let v=j/1000,q=relShift(v);
    close(q.r,Math.sqrt((1+v)/(1-v)));
    close(q.inv,v);
    close(q.f,1/relShift(-v).f);
    close(q.echo,(1-v)/(1+v));
    let [u,d]=pulseTrip(v,10,.7);
    close(d.hit-u.hit,.7/q.f);
    for(let h=-6;h<=6;h++){
      const x=h/4,r=relFlyby(v,x),dt=.00001;
      const D=(Math.hypot(x+v*dt,1)-Math.hypot(x-v*dt,1))/(2*dt);
      close(r.radial,D);
      close(1/r.f,(1+D)*gammaRel(v));
      if(h===0)close(r.f,1/gammaRel(v));
    }
  }
}

{
  const {gammaRel,relKE,relFromK,relFromP,relStick,qValue}=model;
  for(const m of [1,.51099895,938.272089]){
    for(let j=-997;j<=997;j++){
      const v=j/1000,q=relKE(v,m),r=relFromK(q.K,m),s=relFromP(q.P,m);
      close(Math.abs(v),r.v);
      close(v,s.v);
      close(q.E,Math.hypot(q.P,m));
      close(q.ratio*q.N,q.K);
      close(q.K,s.K);
      close(q.P,r.P*Math.sign(v));
      const h=relStick(v,-v/2,m,m*1.8);
      close(h.rest.t,h.M);
      close(h.rest.x,0);
      close(h.after.E,h.E);
      close(h.after.P,h.P);
      close(h.after.K+h.gain,h.one.K+h.two.K);
      assert(h.gain>=-1e-11);
    }
    for(let j=-15;j<=15;j++) {
      const q=qValue(m,m+j/1e5,5);
      close(q.free-5,-q.delta*931.49410372);
      assert(Math.sign(q.Q)===Math.sign(-j));
    }
  }
  close(relFromP(1e-11).K,5e-23,1e-34);
  close(relFromK(1e-24).v,Math.sqrt(2)*1e-12,1e-25);
}

{
  const {eventPair37,em:{c}}=model;
  for(const D of [240,400]){
    const u=c*1e-6,ref=eventPair37(Math.min(u/D,D/u),D);
    if(D>u)close(ref.t,0);
    else close(ref.x,0);
    for(let j=0;j<10000;j++){
      const {x,t}=eventPair37(j/10000,D);
      close(x*x-(u*t)**2,D*D-u*u,1e-6);
      assert(D>u?x>=ref.x-1e-8:t>=ref.t-1e-8);
    }
  }
}

{
  const {gammaRel,boostEvent,relGarage,trainRelay,apparentJet,relSegments,relItinerary,relFastest}=model;
  for(let j=1;j<=999;j++){
    const v=j/1000,q=relGarage(v),r=boostEvent(v,6,q.T),t=trainRelay(v);
    close(r.x,30.5);close(r.t,q.U);
    const ff=boostEvent(v,200,t.gap),pulse=boostEvent(v,t.signal,t.signal);
    close(ff.x,200);close(ff.t,-t.gap);close(pulse.x,200);close(pulse.t,200);
    assert(t.delay>0);
    close(apparentJet(v,Math.acos(v)).apparent,gammaRel(v)*v,1e-8);
  }
  close(apparentJet(.98,pi/6).apparent,3.238703607069317);
  // Independently enumerate every simple route to E to check the shortest path.
  const routes=[];
  function walk(str,slow,fast) {
    const u=str.at(-1);
    if(u==='E'){routes.push({str,slow,fast});return;}
    for(const q of relSegments){
      const v=q.v===u?q.u:q.u===u?q.v:null;
      if(v&&!str.includes(v))walk(str+v,slow+q.D/q.G,fast+q.D/(q.G*Math.sqrt(1-q.G**-2)));
    }
  }
  walk('U',0,0);
  assert.equal(routes.length,345);
  for(const [key,name] of [['time','slow'],['exact','fast']]){
    const q=relFastest('U','E',key),r=routes.sort((a,b)=>a[name]-b[name])[0];
    assert.equal(q.route,'UVWNMGFABCDE');
    assert.equal(q.route,r.str);
    close(q.time,r[name]);
    close(q.time,relItinerary(q.route,key).total);
  }
  close(relFastest().time,.33);
}

{
  const {photonData,em:{h,c,e},arrivals,diskFraction}=model;
  for(let j=1;j<=1500;j++){
    const l=j+50,P=j*1e-9,q=photonData(l,P,.045);
    close(q.f*l*1e-9/c,1);
    close(q.mom*l*1e-9/h,1);
    close(q.E*e*q.N/(P*.045),1);
    const r=j*.005;
    close(diskFraction(2,r),(1-Math.cos(Math.atan(r/2)))/2);
  }
  close(diskFraction(1e10,1),2.5e-21,1e-32);
  let total=0,m=0;
  for(let j=1;j<=2000;j++){
    const a=arrivals(1500,.01,.4,j*139);
    total+=a.length;m+=a.filter(v=>v.hit).length;
    assert(a.every((v,n)=>v.t>0&&v.t<=.01&&(!n||a[n-1].t<v.t)));
  }
  close(total/2000,15,.3);close(m/total,.4,.015);
}

{
  const {photoelectric,photoFlight,em:{h,e,c}}=model;
  for(let l=200;l<800;l++){
    const q=photoelectric(l,3,.45),r=photoelectric(l,3,.45,2e-9);
    close(q.threshold*q.cut*1e-9/c,1);
    close(q.K+q.phi,h*c/(l*1e-9*e));
    close(q.K,r.K);
    close(r.I*1e12,2*q.I*1e12);
    if(q.K<=0){assert.equal(q.stop,null);close(q.I,0);}
    else{
      close(q.stop,q.K);
      close(photoelectric(l,3,q.K).I,0);
      for(const V of [0,.1,.5,q.K,4]){
        const s=photoFlight(q.K,V,1);
        close(s.x,s.collector?1:0);
        if(!s.collector)close(photoFlight(q.K,V,.5).x,q.K/V);
      }
    }
  }
}

{
  const {compton,qm:{lC},relFromK}=model;
  for(const l of [1,2,5,22,70,110,500000])for(let j=0;j<=180;j++){
    const t=j*pi/180,q=compton(l,t);
    close(q.dl,lC*(1-Math.cos(t)));
    close(q.Ep+q.K,q.E);
    close(q.Ep*Math.cos(t)+q.px,q.E);
    close(q.Ep*Math.sin(t)+q.py,0);
    close(relFromK(q.K,q.m).P,q.P);
    close(q.K/q.E,q.dl/q.lp);
    if(j)close(q.theta,Math.atan(1/Math.tan(t/2)/(1+q.E/q.m)));
  }
}

{
  const {qmFringe,qmSample,simpson,portWeights}=model;
  for(let j=-20;j<=20;j++)for(const V of [0,.25,.75,1]){
    const phase=j/32;
    const q=portWeights(phase,V);
    close(q.plus+q.minus,1);
    close(q.plus,qmFringe(0,V,phase));
    close(q.plus,(1-V)/2+V*Math.cos(pi*phase)**2);
    close(q.minus,portWeights(phase+.5,V).plus);
  }
  for(let V of [0,1]){
    const f=u=>qmFringe(u,V),int=simpson(f,-4,4,1024);
    const q=qmSample(12000,V);
    for(let j=0;j<8;j++){
      const prob=simpson(f,j-4,j-3,128)/int;
      close(q.bins.slice(j*10,j*10+10).reduce((a,b)=>a+b)/12000,prob,.01);
    }
    const p=qmSample(20,V);
    for(let j=0;j<20;j++)close(p.point[j].u,q.point[j].u);
  }
}

{
  const {thermalMode,thermalBand,planck,rayleighJeans,qm:{wienX,sigma,wien},em:{h,c,kB},simpson}=model;
  close(wien,2.897771955e-3,1e-12);
  close(sigma,5.670374419e-8,1e-17);
  close(5*(1-Math.exp(-wienX)),wienX);
  for(const T of [50,300,800,2000,5800,9800,1e6]){
    const peak=wien/T;
    assert(planck(peak*.999,T)<planck(peak,T)&&planck(peak*1.001,T)<planck(peak,T));
    const tot=simpson(z=>{let l=Math.exp(z)*peak;return l*planck(l,T);},-5,12,4096);
    close(tot/(sigma*T**4),1,1e-10);
    for(let j=1;j<=60;j++){
      const l=peak*j*.1,x=h*c/l/kB/T,q=thermalMode(x);
      close(planck(l,T)/rayleighJeans(l,T),q.ratio);
      let m=0,t=0;
      for(let k=0;k<=200;k++){m+=q.p(k);t+=q.p(k)*k;}
      close(m,1);close(t,q.n);
      const band=thermalBand(l*.99999,l*1.00001,T,.0002);
      close(band.mid/band.P,1,1e-7);
      close(band.P/band.rate/(h*c/l),1,1e-7);
    }
  }
  close(thermalBand(.995e-6,1.005e-6,3000,.0002).mid,6.235454040746071);
}

{
  const {deBroglie,fromMatterWave,matterYoung,matterRings,qm:{Me,Mp},em:{h,e,c}}=model;
  for(const m of [Me,Mp,1.67492750056e-27])for(let i=-2;i<=120;i++){
    const K=10**(i/10),q=deBroglie(K,m),r=fromMatterWave(q.l,m);
    close(q.p*q.l*1e-9/h,1);
    close(r.p/q.p,1);
    close(r.K/K,1);
    close(q.err,Math.sqrt(1+.5*K*e/(m*c*c))-1);
    close(q.beta,q.p*c/(K*e+m*c*c));
  }
  for(let x=-5;x<=5;x++){
    const K=120,l=deBroglie(K).l,s=x*l/150,m=matterYoung(K,150,1,1000*s/Math.sqrt(1-s*s));
    close(m.env,m.I);
    close(m.u,x);
    if(Math.abs(x)===5)close(m.I,0);
  }
  for(let i=10;i<=85;i++){
    const l=i*.001,q=matterRings(l);
    for(let j=0;j<3;j++)close(2*[.2,.165,.13][j]*Math.sin(.5*Math.atan(q.r[j])),l);
  }
}

{
  const {qComplex:{zc,pol,conj,add,mul,mag2,div,iz},qmK,wavePair,probSlice,pathPhase,em:{e,hbar},qm:{Me}}=model;
  for(let i=-40;i<=40;i++){
    const x=i/16,a=zc(x,1),b=pol(1.34,5*x),d=div(mul(a,b),a),k=qmK(x);
    close(mul(conj(a),a).i,0);
    close(mag2(iz(a)),mag2(a));
    close(d.r,b.r);close(d.i,b.i);
    close(2*Me*Math.abs(x)*e/(hbar*1e9)**2,k*k);
    for(let j=1;j<=50;j++){
      const f=wavePair(k,x,a,b,j/5);
      close(pathPhase(x/10,j),j*(Math.hypot(1,.2*x)-1));
      close(f.J,k*(mag2(a)-mag2(b)));
      close(f.rho,mag2(add(mul(a,pol(1,k*x)),mul(b,pol(1,-k*x)))));
    }
    for(let s of [.08,.5,1.2]){
      close(probSlice(x,s,x-s,x+s),.682689492137);
      close(probSlice(x,s,x-9*s,x+9*s),1);
    }
  }
}

{
  const {freeGaussian,simpson,qm:{Me,Mp},em:{hbar}}=model;
  for(let m of [Me,Mp])for(let s of [.1,.24,.5,.72,1.17])for(let b=-1.5;b<=1.5;b+=.25)for(let t of [0,2,3,12,54]){
    const q=freeGaussian(s,b,t,m,2.5);
    close(q.product**2-q.cov**2,.25);
    close(q.dp*1e-6/m,q.dv);
    close(q.x0,2.5e3*hbar/m*t);
    close(simpson(x=>q.rho(x),q.x0-9*q.dx,q.x0+9*q.dx,80),1);
    close(simpson(x=>q.dist(x)*(x-2.5)**2,2.5-9*q.dk,2.5+9*q.dk,80),q.dk*q.dk);
    if(!b)close(q.dx,Math.hypot(s,q.dv*t));
  }
}

{
  const {qmStep,qm:{Me,Mp}}=model;
  for(const m of [Me,Mp])for(let E=.5;E<=8;E+=.5)for(let U=-3;U<=8;U+=.25){
    const q=qmStep(E,U,m);
    close(q.R+q.T,1);
    const u=q.wave(0,.732,false),v=q.wave(0,.732,true);
    for(const p of ['psi','dx'])for(const c of ['r','i'])close(u[p][c],v[p][c]);
    if(E>U)close(q.T,4*q.k*q.q/(q.k+q.q)**2);
    else close(q.R,1);
    for(let x of [-1.2,-.8,-.2,0,.25,1.15])close(q.wave(x).J/q.k,q.T);
  }
}

{
  const {qmBarrier,stmLine,qm:{Me,Mp}}=model;
  for(const m of [Me,Mp])for(let E of [.2,.85,3,5.1,7.21])for(let G of [0,.001,.05,.25,1.7,6]){
    for(const L of [0,.0001,.01,.19,.27,.5,.75,3,17]){
      const q=qmBarrier(E,E+G,L,m),t2=q.t.r*q.t.r+q.t.i*q.t.i;
      close(t2,q.T);close(q.R+q.T,1);
      const exact=G?1/(1+(E+G)**2*Math.sinh(q.u)**2/(4*E*G)):1/(1+(q.k*L/2)**2);
      close(q.T,exact);
      for(const [x,side] of [[0,0],[L,2]]){
        const u=q.wave(x,.583,1),v=q.wave(x,.583,side);
        for(const p of ['psi','dx'])for(const c of ['r','i'])close(u[p][c],v[p][c]);
      }
      for(const x of [-1,0,.2*L,.8*L,L,L+1])close(q.wave(x).J/q.k,q.T);
    }
  }
  for(let x=0;x<=4;x+=.01)for(let d of [0,1,4,5]){
    const on=stmLine(x,.5,d,1),off=stmLine(x,.5,d,0);
    close(on.ratio,1);close(off.ratio,off.fixed);
    close(on.tip-off.tip,Math.log(off.fixed)/(2*on.k));
  }
}

{
  const q=model.lithiumFit();
  close(q.f0,5.59487555901478);
  close(q.h*1e34,6.62909006627889);
  close(q.y0,-2.314909180627298);
  for(let j of [0,1])close(q.data.reduce((s,[x,y])=>s+x**j*(q.slope*x+q.y0-y),0),0);
}

{
  const {boxMode,boxEnergy,boxLines,boxPaths,boxJump,em:{e,h,hbar},qm:{hc,Me,Mp},simpson}=model;
  close(boxEnergy(1),.3760301621048726);
  for(let n=1;n<=16;n++)for(let L of [.1,.2,.57,.75,1,2])for(let m of [Me,Mp]){
    const q=boxMode(n,L,m);
    close(q.p*q.l*1e-9/h,1);
    close(q.p*q.p/(2*m*e),q.E);
    close(q.f*h/e,q.E);
    close(q.P(-.1,L+.1),1);close(q.P(0,L/2),.5);
    close(simpson(q.rho,0,L,256),1);
    for(let i=0;i<n;i++){
      close(q.P(i*L/n,(i+1)*L/n),1/n);
      close(q.wave(i*L/n),0);
      close(q.rho((i+.5)*L/n),2/L);
      if(!i)continue;
      const j=boxJump(i,n,L,m);
      close(j.q+boxEnergy(i,L,m),q.E);
      close(j.q*j.l,hc);
    }
  }
  for(let n=2;n<=9;n++){
    const paths=boxPaths(n),lines=boxLines(.75,n),dip=boxLines(.75,n,true);
    close(lines.all.length,n*(n-1)/2);
    close(lines.fromGround.length,n-1);
    close(dip.all.length,Math.ceil(n/2)*Math.floor(n/2));
    close(paths.length,2**(n-2));
    for(const p of paths){
      close(p.slice(1).reduce((s,j,i)=>s+boxJump(p[i],j).q,0),boxJump(n,1).q);
    }
  }
}

{
  const {boxSuper,boxBins,boxMode,simpson}=model;
  for(let n=1;n<=50;n++)for(let bins=3;bins<=40;bins++){
    const q=boxBins(n,bins,200);
    close(q.count.reduce((x,y)=>x+y,0),200);
    close(q.mass.reduce((x,y)=>x+y,0),1);
    if(n%bins===0)close(q.tv,0);
    for(const v of q.mass)assert(Math.abs(v-1/bins)<=1/(n*pi)+1e-12);
  }
  for(let L of [.25,.75,1.5])for(let v=0;v<=1;v+=.125)for(let i=0;i<=24;i++){
    const q=boxSuper(L,v,i*pi/12);
    close(simpson(q.rho,0,L,252),1);
    close(simpson(x=>x*q.rho(x),0,L,512),q.avg);
    close((q.B.f-q.A.f)*q.T*1e-15,1);
  }
}

{
  const {finiteModes,wellEscape,simpson,boxEnergy}=model;
  const q=finiteModes(.1,450);
  close(q.count,4);
  q.modes.forEach((v,j)=>close(v.E,[26.73778666683,105.83591156892,232.91725068949,392.80888089286][j]));
  for(let L of [.06,.1,.135,.2,.25])for(let U=10;U<=600;U+=5){
    const d=finiteModes(L,U);
    let E=0;
    for(let v of d.modes){
      close(v.k*L+2*v.d,v.n*pi);
      close(v.q*v.q+v.k*v.k,d.K*d.K);
      assert(E<v.E&&v.E<boxEnergy(v.n,L)&&v.E<U);
      close(v.A*v.k*Math.cos(v.d),v.dx(0));
      close(v.A*v.k*Math.cos(v.k*L+v.d),v.dx(L));
      close(v.F(.5*L),.5);
      close(v.F(L)-v.F(0),v.inside);
      close(simpson(v.rho,0,L,320)+v.outside,1,4e-7);
      close(v.escape+v.E,U);
      close(wellEscape(d,v.n,v.escape).K,0);
      if(v.n>1)close(wellEscape(d,v.n-1,v.E-E).next.n,v.n);
      E=v.E;
    }
  }
}

{
  const {dotGap,jZero,corralMode,rectMode,rectLevels,boxEnergy,simpson,qm:{hc}}=model;
  for(let d=2.2;d<=9;d+=.05){
    const q=dotGap(d);
    close(q.E*q.l,hc);
    close((q.E-1.7)*d*d,6);
  }
  close(jZero(0),1);
  for(let j=1;j<=8;j++){
    const q=corralMode(j,7.13);
    close(q.amp(q.R),0);
    close(q.k*q.l,turn);
    if(j===1)close(q.zero,2.404825557695773);
    if(j===2)close(q.zero,5.520078110286311);
    for(let i=1;i<j;i++){
      const t=corralMode(i,q.R);
      close(simpson(r=>r*q.amp(r)*t.amp(r),0,q.R,1000),0);
    }
  }
  const square=rectLevels([1,1],7);
  const cube=rectLevels([1,1,1],7),v=boxEnergy(1,1);
  [2,5,8,10,13,17,18].forEach((j,i)=>close(square[i].E,j*v));
  [3,6,9,11,12,14,17].forEach((j,i)=>close(cube[i].E,j*v));
  [1,3,3,3,1,6,3].forEach((j,i)=>close(cube[i].states.length,j));
  for(let L of [.5,.9,1,1.25,1.65,2])for(let l of [.5,1,1.45,1.75,2])for(let d of [[1,L,l],[1,l]]){
    const small=rectLevels(d,7),large=rectLevels(d,11);
    for(let [j,grp] of small.entries()){
      close(large[j].E,grp.E);
      close(large[j].states.length,grp.states.length);
      for(let ns of grp.states){
        const q=rectMode(ns,d);
        close(q.P(d.map(x=>[0,x])),1);
        close(q.P(d.map(x=>[0,x/2])),.5**d.length);
        close(q.rho(d.map((x,i)=>x/(2*ns[i]))),2**d.length/q.volume);
        close(q.E,grp.E);
      }
    }
  }
}

{
  const {hydro,bohr,hydrogenSeries,hydrogenJump,hydrogenTrial,qm:{hc,Me,Mp},em:{h,c,e,hbar}}=model;
  close(hydro.R,10973731.568157,2e-6);
  for(let Z of [1,2,3,4,6])for(let n=1;n<=40;n++)for(let M of [Infinity,Mp,2*Mp]){
    const q=bohr(n,Z,M);
    close(q.p*q.r/q.L,1,4e-10);
    close(q.p*q.l/h,1);
    close(n*q.l/q.r,turn,1e-8);
    close(q.K+q.U,q.E);
    close(q.m*q.v*q.v/2/e/q.K,1,5e-10);
    close(q.T*q.f,1);
    close(hydrogenJump(n,Infinity,Z,M).E,q.K);
    const d=hydrogenJump(n+1,n,Z,M);
    close(d.E*d.l,hc);
    close(d.p*c/e,d.E);
    close(d.E,-d.d);
  }
  for(let n=1;n<=5;n++){
    const q=hydrogenSeries(n);
    close(q.edge.l,hc*n*n/hydro.Ry);
    for(let j=0;j<q.lines.length;j++){
      const d=q.lines[j];
      close(1e9/d.l,hydro.R*(1/n**2-1/d.i**2),1e-7);
      if(j)assert(q.lines[j-1].l>d.l&&d.l>q.edge.l);
    }
  }
  for(let i=1;i<=40;i++){
    const q=hydrogenTrial(i/10);
    close(q.E-q.K,q.U);
    assert(q.E>=-hydro.Ry);
  }
}

{
  const {orbital,hydroRadial,hydroCdf,hydroQuantile,circularCloud,simpson}=model;
  for(let j=1;j<1000;j++){
    const q=hydroQuantile(j/1000);
    close(hydroCdf(q),j/1000);
    close(simpson(hydroRadial,0,q,750),j/1000);
  }
  for(let n=1;n<=7;n++)for(let l=0;l<n;l++){
    const q=orbital(n,l),R=10*n*n+18;
    close(simpson(q.P,0,R,19000),1,1e-7);
    close(simpson(r=>r*q.P(r),0,R,19000),.5*(3*n*n-l*(l+1)),1e-7);
    for(let m=-l;m<=l;m++){
      const t=orbital(n,l,m);
      close(turn*simpson(u=>t.angle(u)**2,-1,1,2048),1,1e-7);
    }
    for(let x of [0,.1,.3,.7,1]){
      let y=0;
      for(let m=-l;m<=l;m++)y+=orbital(n,l,m).angle(x)**2;
      close(y,(2*l+1)/(4*pi));
    }
  }
  for(let i=0;i<=400;i++){
    const r=i/20;
    close(orbital(1,0).P(r),hydroRadial(r));
    close(orbital(2,0).P(r),r*r*(2-r)**2*Math.exp(-r)/8);
    close(orbital(2,1).P(r),r**4*Math.exp(-r)/24);
  }
  for(let n of [1,2,4,12,45]){
    const q=circularCloud(n,10000);
    const avg=f=>q.points.reduce((s,t)=>s+f(...t),0)/q.points.length;
    close(avg((x,y,z,r)=>r)/q.mean,1,.02);
    close(avg((x,y,z,r)=>z*z/r/r)*(2*n+1),1,.04);
    close(avg((x,y,z,r)=>(r-q.mean)**2)/q.sigma**2,1,.04);
  }
}

{
  const {amState,elInfo,configs,atomic,atomicLS,deHaas}=model;
  close(atomic.muB/1e-24,9.2740100657);
  close(atomic.muN/1e-27,5.0507837393);
  close(elInfo(2).IE,24.587);
  close(elInfo(8).IE,13.618);
  close(elInfo(85).IE,9.318);
  const seen=new Set(),nobles=new Set([2,10,18,36,54,86,118]);
  for(let Z=1;Z<=118;Z++){
    const el=elInfo(Z),key=[el.row,el.col].join(',');
    assert(!seen.has(key)&&el.col>=1&&el.col<=18&&el.name&&el.sym);
    seen.add(key);
    assert.equal(el.noble,nobles.has(Z));
    if(Z<=86)assert(el.IE>3&&el.IE<25);
    for(const real of [true,false]){
      const q=configs(Z,real);
      close(q.shells.reduce((s,c)=>s+c,0),Z);
      close(q.full.reduce((s,c)=>s+c.N,0),Z);
      close(q.active.reduce((s,c)=>s+c.N,q.core),Z);
      for(const {N,n,l,max} of q.list){
        assert(N>=0&&N<=max&&n>l);
        close(max,2*(2*l+1));
      }
      q.shells.forEach((m,j)=>assert(m<=2*(j+1)**2));
    }
  }
  for(const [Z,s] of [[2,'1s²'],[24,'[Ar]  3d⁵  4s¹'],[29,'[Ar]  3d¹⁰  4s¹'],[46,'[Kr]  4d¹⁰'],[47,'[Kr]  4d¹⁰  5s¹'],[58,'[Xe]  4f¹  5d¹  6s²'],[79,'[Xe]  4f¹⁴  5d¹⁰  6s¹'],[92,'[Rn]  5f³  6d¹  7s²'],[103,'[Rn]  5f¹⁴  7s²  7p¹']])assert.equal(configs(Z).short,s);
  for(let j=0;j<=8;j+=.5) {
    let sum=0,total=0;
    for(let m=-j;m<=j;m++){
      const q=amState(j,m,j===.5?2:1);
      close(q.perp**2+q.m**2,j*(j+1));
      if(j)close(q.L*Math.cos(q.angle),m);
      else assert.equal(q.angle,null);
      close(q.muz,-q.gs*m);
      sum+=q.muz;
      total+=m*m;
    }
    close(sum,0);
    close(total,(2*j+1)*j*(j+1)/3);
  }
  for(let l=0;l<=6;l++)for(let s=.5;s<=3;s+=.5)for(let j=Math.abs(l-s);j<=l+s;j++) {
    const q=atomicLS(l,s,j);
    if(j){
      close(q.lj+q.sj,q.J);
      close(Math.hypot(q.lj,q.u),q.L);
      close(Math.hypot(q.sj,q.u),q.S);
      close(q.gj,1+(q.J**2+q.S**2-q.L**2)/(2*q.J*q.J));
      close(q.mu**2,q.L**2+4*q.S**2+4*q.ls);
    }else close(q.eff,0);
  }
  for(let i=-8;i<=8;i++)for(const k of [0,1e-12,2e-9]){
    for(let j=0;j<=20;j++){
      const v=deHaas(1e-10,i*.001,2,k,j/20);
      close((v.dJ+v.I*v.omega0)*1e13,0);
      close((v.omega**2+v.angle**2*k/v.I)*1e6,v.omega0**2*1e6);
    }
  }
}

{
  const {sternGerlach,spinAnalyzers,magRes,nmrTrace,sgSignal,atomic,em:{h}}=model;
  close(sternGerlach(1400,750).d/1e-5,7.854285068,1e-8);
  for(let G=-2000;G<=2000;G+=100) for(const W of [.02,.035,.08])for(const D of [0,.01,.09]){
    const q=sternGerlach(G,300,W,D);
    close(q.z(W),q.d);
    close(q.z(W+D),q.final);
    close(q.split*300**2*1.8e-25/atomic.muB,Math.abs(G)*W*(W+2*D));
    for(const p of [true,false]){
      const sig=x=>sgSignal(x,q.final,22e-6,p);
      close(sig(-q.d),sig(q.d));
      if(p)assert(sig(0)>=sig(q.d)-1e-12);
    }
  }
  for(let v=0;v<=180;v++){
    const t=v*pi/180;
    for(const k of [-1,0,1]){
      const q=spinAnalyzers(t,1,k);
      close(q.up+q.down+q.lost,1);
      close(q.pos,Math.cos(t/2)**2);
      if(k===-1)close(q.up,Math.cos(t/2)**4);
      if(!k)close(q.down,.5*Math.sin(t)**2);
      if(k===1)close(q.down,.25*Math.sin(t)**2);
    }
  }
  close(magRes(1).f,42577478.46059,.001);
  close(magRes(.5,-atomic.muB).f/1e9,13.9962449,1e-6);
  for(let i=0;i<=100;i++){
    const q=magRes(i/10);
    close((1-q.ratio)/(1+q.ratio),q.polar);
    close(q.gap/h,q.f);
    const lines=nmrTrace(q.f,[[3e-6,2],[-2e-6,3]],.45e-6);
    close(lines.B0,q.B);
    for(const group of lines.groups){
      close(magRes(group.B+group.local).f,q.f,1e-5);
      close(lines.line(group.B,group),group.weight);
      close(lines.line(group.B-lines.width,group),group.weight/2,1e-8);
    }
  }
}

{
  const {fillLevels,atomChoose,exchangeDensity,boxCounts}=model;
  // Compare the recursion to an independent enumeration of all spin slots
  // for a small nonuniform spectrum, retaining every distinct total.
  for(const g of [[1,1,1,1],[1,3,1,2],[2,1,2,1]]){
    const levels=[1.25,3,4,6.25].map((E,i)=>({E,g:g[i]}));
    const e=levels.flatMap(q=>new Array(2*q.g).fill(q.E)),n=e.length;
    const counts=Array.from({length:n+1},()=>new Map());
    for(let mask=0;mask<2**n;mask++){
      let total=0,k=0;
      for(let i=0;i<n;i++)if(mask&(1<<i)){total+=e[i];k++;}
      counts[k].set(total,(counts[k].get(total)||0)+1);
    }
    for(let k=0;k<=n;k++){
      const q=fillLevels(levels,k,1000);
      close(q.states.length,counts[k].size);
      for(const s of q.states)close(s.ways,counts[k].get(s.E));
      close(q.states.reduce((u,v)=>u+v.ways,0),atomChoose(n,k));
    }
  }
  for(const [kind,N,E] of [[0,7,[44,51,53,56]],[1,7,[32,34,35,37]],[2,7,[17.25,18,18.25,19]],[3,8,[42,45,47,48]]]){
    const q=boxCounts(kind,N);
    q.states.forEach((v,i)=>close(v.E,E[i]));
  }
  for(let k=0;k<4;k++)for(let n=1;n<=12;n++){
    const q=boxCounts(k,n),r=boxCounts(k,n,7);
    for(let j=0;j<4;j++){
      close(q.states[j].E,r.states[j].E);
      close(q.states[j].ways,r.states[j].ways);
      for(const p of q.states[j].patterns){
        close(p.reduce((z,m)=>z+m,0),n);
        close(p.reduce((z,m,i)=>z+q.levels[i].E*m,0),q.states[j].E);
        p.forEach((v,i)=>assert(v>=0&&v<=2*q.levels[i].g));
      }
    }
  }
  for(let s of [-1,0,1]){
    let P=0;
    for(let i=0;i<55;i++){
      const x=(i+.5)/55;
      close(exchangeDensity(x,x,-1),0);
      for(let j=0;j<55;j++){
        const y=(j+.5)/55,d=exchangeDensity(x,y,s);
        close(d,exchangeDensity(y,x,s));
        assert(d>=-1e-14&&d<5.4);
        P+=d/55**2;
      }
    }
    close(P,1);
  }
}

{
  for(let l=0;l<=3;l++){
    const n=4*l+2;
    let s=0;
    for(let N=0;N<=n;N++){
      const q=model.subInfo(l,N);
      close(q.k,2*l+1);
      close(q.solo,model.subInfo(l,n-N).solo);
      close(q.open,n-N);
      close(q.solo+2*Math.max(0,N-q.k),N);
      s+=q.ways;
    }
    close(s,2**n);
  }
}

{
  const {mData,moseley,xreg,xray,xrayData}=model;
  for(let i=0;i<4;i++){
    const [,Z,edge,al,be]=xrayData[i];
    for(let k=5;k<=110;k+=.25){
      const q=xray(i,k);
      close(k*q.cut,1239.841984332,.00000001);
      close(q.continuum(.999*q.cut),0);
      close(q.continuum(1.5*q.cut),1);
      close(edge-q.L,al); close(edge-q.M,be);
      assert.ok(q.L>q.M&&q.M>0&&q.la>q.lb);
      assert.equal(q.on,k>edge); if(q.on)assert.ok(q.lb>q.cut);
    }
    close(xray(i,edge).on?1:0,0);
    close(moseley(Z).C,49672744,1.5);
  }
  const q=xray(1,35);
  close(q.la,70.932,.001);close(q.lb,63.230,.001);
  const t=xreg(); close(t.C/1e7,5.021223,1e-6);close(t.b/1e7,-6.048372,1e-6);
  for(const {Z,l,f} of mData){
    close(f/1e18,299.792458/l);
    for(let s=0;s<=2;s+=.025){
      const m=moseley(Z,s);
      close(m.E/(Z-s)**2,10.204270,1e-6);
      close(m.f*m.l/1e20,2.99792458);
    }
  }
}

{
  const {atomSupers,stim,boltzRatio,laserPump,laserCavity,laserLight}=model;
  assert.equal(atomSupers(-3),'⁻³');
  for(let l=400;l<=740;l++){
    for(let j=0;j<3;j++){
      const q=stim(j,l);
      close(q.n+q.u,q.m+q.v);
      close(q.dLight+q.dAtom,0);
      close(q.f*l/1e17,2.99792458);
    }
    const q=laserLight(l,1e-3,1e-3,1.7);
    close(q.I,4000/pi);
    close(q.N*q.J,.0017);
    close(q.flux*q.J,q.I);
  }
  for(let j=1;j<=25;j++){
    const q=boltzRatio(j*.1,300*j,2,3);
    close(Math.log(q.r),Math.log(2/3)-.1*1.602176634e-19/(1.380649e-23*300));
    assert.ok(q.net<0);close(q.x/(1-q.x),q.r);
    const k=boltzRatio(.01*j,1e6);
    assert.ok(k.x<.5&&k.x>0&&k.net<0);
  }
  for(let j=0;j<=30;j++){
    for(let u=1;u<=25;u++)for(let d=1;d<=10;d++)for(let k=0;k<=1;k++){
      const q=laserPump(j*.5,.02*u,.05*d,k);
      close(q.rest+q.upper+q.lower,1);
      close(q.upper/q.tu,q.flux);
      close((k?q.lower:q.rest)*q.W,q.flux);
      if(!k)close(q.lower/q.tl,q.flux);
      if(j&&u*2===d*5&&!k)close(q.inversion,0);
    }
    for(let r=70;r<=100;r++){
      const q=laserCavity(1.09,r*.01,j);
      let p=1;
      for(let t=0;t<j;t++)p=p*1.09*r*.01*1.09*.98;
      close(q.ratio,p);
      close(laserCavity(q.threshold,q.R,j).ratio,1);
    }
  }
}

{
  const {crystal,solidProject,solidChain,solidMotion}=model;
  for(let j=0;j<3;j++){
    const q=crystal(j);
    close(q.atoms,j?8:4);
    close(q.sites.length,j?18:14);
    close(q.bonds.length,j?16:36);
    close(q.edges.length,12);
    for(const [i,m] of q.bonds){
      const A=q.sites[i],B=q.sites[m];
      close(Math.hypot(A.x-B.x,A.y-B.y,A.z-B.z),j?Math.sqrt(3)/4:Math.SQRT1_2);
    }
    if(j)for(let i=14;i<18;i++){
      const near=q.bonds.filter(t=>t.includes(i)).map(t=>q.sites[t[0]===i?t[1]:t[0]]);
      close(near.length,4);
      const u=q.sites[i];
      for(let a=0;a<4;a++)for(let b=0;b<a;b++){
        close(['x','y','z'].reduce((d,k)=>d+(near[a][k]-u[k])*(near[b][k]-u[k]),0)*16/3,-1/3);
      }
    }
    for(let a=0;a<=360;a+=7)for(let d=-75;d<=75;d+=15){
      const f=solidProject(a,d,0,0,1);
      for(const t of q.sites){
        const r=f(t);
        close(Math.hypot(r.x,r.y,r.z),Math.hypot(t.x-.5,t.y-.5,t.z-.5));
      }
    }
  }
  for(let N=1;N<=48;N++)for(const t of [0,.5,.84,1])for(let z=1;z<=2;z++){
    const q=solidChain(N,t,-3,z),s=q.levels;
    close(q.width,4*t*Math.cos(pi/(N+1)));
    close(s.reduce((x,r)=>x+r.n,0),N*z);
    close(s.reduce((x,r)=>x+r.E,0),-3*N);
    close(s.reduce((x,r)=>x+(r.E+3)**2,0),2*(N-1)*t*t);
  }
  for(let i=0;i<=100;i+=5)for(let j=-90;j<=90;j+=3){
    const q=solidMotion(i/100,j);
    const sum=model.simpson(q.v,q.s-q.kF,q.s+q.kF,512)/turn;
    close(q.current,-sum);close(q.mean*q.fill,sum);
    if(i===100||j===0)close(q.current,0);
  }
}

{
  const {fd,dos,allowed,occupied,fdD,fermiConstants:{kev,Fcoef,Dcoef},solidCount,degas,metalGas,metalTemp}=model;
  close(Fcoef*1e19,3.646450059,1e-8);
  close(Dcoef*1e-27,6.81217591,1e-8);
  close(kev*1e5,8.61733326,1e-8);
  for(let i=1;i<=350;i++){
    const R=i/10;
    let n=0;
    for(let x=1;x<=R;x++)for(let y=1;y<=R;y++)for(let z=1;z<=R;z++)
      if(100*(x*x+y*y+z*z)<=i*i)n++;
    close(solidCount(R).spatial,n);
    close(solidCount(R).states,2*n);
  }
  close(metalGas(0).n*1e-28,8.492033555);
  close(metalGas(1).v*1e-6,1.390815116);
  close(metalGas(6).F,9.42583923);
  for(let i=0;i<8;i++)for(let j=1;j<=3;j++){
    const q=metalGas(i,j);
    close(allowed(0,q.F)/q.n,1);
    close(q.D/dos(q.F),1);
    close(q.F/(Fcoef*q.n**(2/3)),1);
    close(q.TF*kev,q.F);
    close(q.p*q.l*1e34,6.62607015);
    close(q.F/metalGas(i,1).F,j**(2/3));
  }
  for(let T of [0,1,100,300,800,1000,3000])for(let m of [1,5.5,7,10]){
    for(let j=-500;j<=500;j++){
      const x=j*.01,E=m+x;
      close(fd(E,m,T)+fd(m-x,m,T),1);
      close(fdD(E,m,T)*1e-27,fd(E,m,T)*dos(E)*1e-27);
      if(T>0&&Math.abs(x)<.03)close(fd(E,m,T),1/(1+Math.exp(x/(kev*T))));
    }
    const q=metalTemp(m,T,true);
    close(q.n/q.n0,1,1e-10);
    if(T)assert.ok(q.mu<m);
    close(q.frac+occupied(0,m,q.mu,T)/q.n,1,1e-7);
  }
  close(occupied(6.085,6.115,5,1500,5e-8)*1e-15,5.09413187415,1e-9);
  close(occupied(2.396739484592933,2.5964677749756775,2.4108464521702144,200,6e-6)*1e-21,1.29728025947,1e-9);
  close(metalTemp(7,300).frac,.003848169046,1e-9);
  close(metalTemp(7,1000).frac,.012889910908,1e-9);
  close(occupied(2,3,5,0)/allowed(2,3),1);
  close(occupied(3,4,2,0),0);
  close(occupied(0,5,3,0)/allowed(0,3),1);
  for(let F=1;F<=10;F++){
    const n=degas((F/Fcoef)**1.5).n;
    close(3*F/5,model.simpson(x=>2*x**3*dos(x*x)/n,0,Math.sqrt(F),512));
  }
}

{
  const {bandPhoton,holeWalk,carriers,siliconThermal,edgeProb}=model;
  for(let G of [.67,1.12,1.43,5.5]){
    const q=bandPhoton(G,400);
    close(q.edge*G,1239.84198433,1e-7);
    assert.ok(bandPhoton(G,q.edge*.99).ok&&!bandPhoton(G,q.edge*1.01).ok);
    for(let T=100;T<=800;T+=10){
      const v=edgeProb(G,G/2,T);close(v.pc/v.hole,1);
      close(v.pv+v.hole,1);
    }
  }
  for(let r of [-1,1]) for(let i=0;i<=400;i++){
    const t=i/50,s=holeWalk(t,r);
    close(s.occupied.length,8);
    close(s.occupied.reduce((a,b)=>a+b)+s.hole,36);
    close(s.hole-holeWalk(0,r).hole,r*t);
  }
  for(let i=12;i<=24;i+=.05){
    const N=10**i,q=carriers(1e16,N),v=carriers(1e16,0,N);
    close(q.n*q.p/1e32,1);
    close((q.n-q.p)/N,1,1e-10);
    close(q.n/v.p,1);
    close(v.n/q.p,1);
    close(siliconThermal(300,N).n/q.n,1);
  }
  for(let T=200;T<=800;T+=10){
    const q=siliconThermal(T);
    close(q.mu,.56);close(q.n/q.ni,1);close(q.p/q.ni,1);
    close(q.sigma*q.rho,1);
  }
}

{
  const {junction,diode,rectify,mosfet,linkDiodes,solidHeat,em:{eps,e}}=model;
  for(let N=1e18;N<=1e23;N*=10)for(let r of solidHeat(300,N).ratio)close(r,1);
  for(let j=0;j<=30;j++)for(let i=-40;i<=40;i++){
    const q=junction(i/100,1e22*(1+j*.1)),d=1e-14;
    close(q.xp*q.A/q.xn/q.D,1);
    close(q.peak*q.W/2,q.U);close(q.field(0)/q.peak,-1);
    close(q.phi(-q.xp),0);close(q.phi(q.xn),q.U);close(q.V0-q.U,q.V);
    close(q.W,q.xn+q.xp,1e-20);
    close((q.phi(d)-q.phi(-d))/(2*d*q.peak),1,2e-7);
    for(let s of [-.8,-.2,.1,.9]){
      const x=s*(s<0?q.xp:q.xn);
      close((q.phi(x-d)-q.phi(x+d))/(2*d*q.field(x)),1,2e-7);
      close((q.field(x+d)-q.field(x-d))*q.er*eps/(2*d*q.charge(x)),1,2e-7);
    }
  }
  assert.throws(()=>junction(1.3));
  for(let T=250;T<=400;T+=5)for(let v=1;v<=120;v++){
    const V=v/1000,q=diode(V,5e-9,T),r=diode(-V,5e-9,T);
    close((q.diff+q.drift)/q.I,1);
    close(-q.I/r.I,Math.exp(q.u));
    close((diode(V+1e-7,5e-9,T).I-diode(V-1e-7,5e-9,T).I)/(2e-7*q.G),1,1e-9);
  }
  close(diode(0).I,0); close(rectify(5).mean,5/pi);
  for(let Vp of [.5,1,3,6])for(let drop=0;drop<=1;drop+=.1){
    const q=rectify(Vp,drop);
    let sum=0;
    for(let k=0;k<5000;k++)sum+=Math.max(0,Vp*Math.sin(k*turn/5000)-drop);
    close(sum/5000,q.mean,4e-7);
  }
  for(let x=8;x<=36;x++)for(let y=8;y<=36;y++){
    const q=linkDiodes(x*.1,.01,.2,y*.1);
    close(q.power,q.I*q.G*q.eta);
    close(q.Ip/e/q.rate,x>=y?.08:0);
  }
  for(let th of [-1,1])for(let i=-40;i<=40;i++)for(let k=0;k<=40;k++){
    const G=i/20,D=k/20,q=mosfet(G,D,th);
    close(q.charge(0),Math.max(0,G-th));close(q.charge(1),Math.max(0,G-th-D),5e-8);
    close((mosfet(G+1e-7,D,th).I-mosfet(G-1e-7,D,th).I)/2e-7,q.gm);
    if(D===0||G<=th)close(q.I,0);
    if(G>th&&D>=G-th)close(q.I,.001*(G-th)**2);
  }
}

{
  const {coulombPass,rutherford}=model;
  for(let z of [1,2])for(let Z of [47,79,82])for(let K of [2,5.30,7])for(let d=0;d<=90;d+=3){
    const q=coulombPass(K,Z,z,d,z===1?1:4);
    close(q.near,q.event(0).r);close(q.event(0).K/q.K,(d/q.near)**2);
    close(rutherford(q.theta,K,Z,z).d,d);
    for(let k=-15;k<=15;k++){
      const u=k/6,v=q.event(u);
      close(Math.hypot(v.x,v.y),v.r);
      close(v.x*v.vy-v.y*v.vx,-d*q.speed);
      close(v.U+v.K,K);
      close((v.vx**2+v.vy**2)/q.speed**2,v.K/K);
      close(q.find(v.time).u,u);
    }
  }
  close(coulombPass(5.3,79,2,0).near,42.927245,.00001);
  for(let j=1;j<180;j++){
    const h=1e-6,t=j*pi/180,q=rutherford(t);
    const d=(rutherford(t-h).d-rutherford(t+h).d)/(2*h);
    close(q.d*d/Math.sin(t)/q.sigma,1,5e-9);
  }
}

{
  const {nuclearTable,nuclide,nuSet,nuChoice,nucleusSize,nuProbe,splitAlpha,em:{e}}=model;
  const T=nuclearTable();
  close(T.entries.length,3723);
  close(T.entries.filter(q=>q.stable).length,250);
  assert.equal(T.entries.filter(q=>q.stable).sort((a,b)=>b.b-a.b)[0].tag,'⁶²Ni');
  assert.equal(nuclide(33,57).t,'54.4 ms');assert.equal(nuclide(60,98).t,'810 ms');
  assert.equal(nuclide(9,23),undefined);
  for(let q of T.entries){
    close(q.Z+q.N,q.A);
    close((q.M-q.A)*931.4941,q.delta);
    close(q.B/q.A,q.b);
    const h=nuclide(1,0),n=nuclide(0,1);
    close(q.B,931.4941*(q.Z*h.M+q.N*n.M-q.M));
    assert.equal(nuclide(q.Z,q.N),q);
    assert(q.t&&!q.t.includes('#'));
  }
  for(let id=0;id<nuSet.length;id++){
    const a=nuChoice(id);assert(a.b>0&&a.b<9&&a.kind&&!a.projected);
    for(let i=100;i<=140;i++){
      const s=nucleusSize(a.A,a.Z,i/100),r=nucleusSize(1,1,i/100);
      close(s.rho/r.rho,1);
      close(s.dens/s.n/e,a.Z/a.A);
      close(s.V/r.V,a.A);
    }
  }
  for(let K=20;K<=600;K+=5){
    const v=nuProbe(K);close(v.E**2-v.pc**2,.510998951**2,2e-8);
    close(v.l*v.pc,1239.84198433,1e-7);
  }
  close(splitAlpha(3).D[3],28.3174,.002);
}

{
  const {decayLaw,decayTrial,detectorRate,decayFit,feedLaw,parentChild,simpson}=model;
  for(let T=1;T<=20;T++){
    const v=decayLaw(100,T,T);
    close(v.N,50); close(v.dN,50); close(v.R0,2*v.R);
    close(decayLaw(100,T,v.mean).f,1/Math.E);
    for(let t=0;t<=100;t++){
      const q=detectorRate(100,T,t,.5,.6,2);
      close(q.counts,simpson(x=>detectorRate(100,T,x,.5,.6,2).rate,t,t+.5,100),1e-8);
      const s=feedLaw(7,50,T,t);
      close(s.N-s.limit,(50-s.limit)*q.f);
      close((feedLaw(7,50,T,t+1e-4).N-feedLaw(7,50,T,t-1e-4).N)/2e-4,s.net,5e-8);
    }
    for(let D=1;D<=30;D++){
      const v=parentChild(100,T,D,0),p=parentChild(100,T,D,v.peak);
      close(v.M,0);close(v.S,0);
      close(p.R,p.S);
      for(let t=0;t<=120;t+=3){
        const q=parentChild(100,T,D,t);
        close(q.N+q.M+q.stable,100);
        close((parentChild(100,T,D,t+1e-5).M-parentChild(100,T,D,t-1e-5).M)/2e-5,q.R-q.S,5e-8);
      }
    }
  }
  close(decayFit().T,24.85445278154);
  for(let j=1;j<=40;j++){
    const a=decayTrial(256,1,1,j),b=decayTrial(256,1,2,j);
    assert.deepEqual(a.events,b.events);
    assert(a.left>=b.left); close(a.sd,8);
  }
}

{
  const {alphaData,alphaExamples,alphaBarrier,betaK,isobarSlices,betaSlice,simpson}=model;
  for(let i=0;i<alphaExamples.length;i++){
    const q=alphaData(i);
    close(q.child.Z+q.helium.Z,q.Z); close(q.child.A+q.helium.A,q.A);
    close(q.K1+q.K2,q.Q);
    close(q.pc**2,q.K2*(q.K2+2*q.M*931.49410372),.00001);
    assert(q.K1>q.K2&&q.K1<q.approx&&q.b1<.1&&q.b1>q.b2);
    close((q.parent.M-q.child.M-q.helium.M)*931.4941,q.Q);
  }
  close(alphaData(0).Q,5.40753,.00002);
  for(let i=300;i<=800;i++){
    const q=alphaBarrier(i*.01);
    close(q.log10(q.R),0);
    close(q.Q*q.out,q.C);
    close(q.log10(q.out),Math.log10(q.T));
    if(i>300)assert(q.T>alphaBarrier((i-1)*.01).T);
    if(i%10===0){
      const S=simpson(x=>{const r=q.out-x*x;return 2*x*Math.sqrt(2*q.m*Math.max(0,q.C/r-q.Q))/197.32698046;},0,Math.sqrt(q.out-q.R),2000);
      close(S,q.G,1e-7);
    }
  }
  for(let i=0;i<isobarSlices.length;i++)for(let j=-1;j<=1;j++){
    const v=betaSlice(i,j);
    close(v.capture-v.plus,1.021997902,1e-7);
    for(let q of v.items)assert(q.A===v.A&&Number.isFinite(q.delta));
    if(j<1)close(v.minus,-betaSlice(i,j+1).capture);
  }
  assert(betaSlice().plus>0&&betaSlice().minus>0);
  assert(betaSlice(4,1).plus<0&&betaSlice(4,1).capture>0);
  for(const [Q,A] of [[1.71,32],[.653,64],[.960,11]])for(let k=0;k<=100;k++)for(let j=0;j<=180;j++){
    const v=betaK(Q,A,k*.01,j);
    close(v.T+v.v+v.R,Q);close(v.pd**2,v.R*(v.R+2*v.M));
    close(v.pc**2,(v.m+v.T)**2-v.m*v.m);
    assert(v.v>=0&&v.weight(v.T)>=0&&v.R>=0);
    if(k===100)close(v.v,0);
  }
}

{
  const {radioDate,carbonMix,doseSum,neonChannels,nuclearPeak,gapData}=model;
  for(let t=0;t<100;t++)for(let u=1;u<=50;u++){
    const q=radioDate(100,t+3,1.25,u/50,3,.8);
    close(q.produced*.8+3,q.D);close(q.P/q.N,2**(-q.age/q.T));
    close((q.N-q.P)*q.B,q.produced);
    const v=carbonMix(600*t,u/1000);
    assert(v.error<=1e-8);close(v.F,2**(-v.m/v.T));
    close(v.f,2**(-v.t/v.T));
    const d=doseSum(u,[[t*1e-6,1],[u*.00005,4]]);
    close(d.J,d.D*u);close(d.H*u,t*1e-6+.0002*u);close(d.rad,d.D*100); close(d.rem,d.H*100);
  }
  for(let u=20;u<=300;u++)for(const q of neonChannels(u/10)){
    close(q.K+q.S,u/10);assert.equal(q.open,q.K>=0);
    close(q.a.A+(q.b?.A||0),20); close(q.a.Z+(q.b?.Z||0),10);
  }
  for(let x=2;x<=80;x++){
    const q=nuclearPeak(5.2,x/100);
    close(q.y,1);close(q.profile(q.left),.5);close(q.profile(q.right),.5);
    close(q.tau*q.G*1e15,.65821195695,1e-9);
  }
  for(let i=0;i<5;i++)for(let dn=-2;dn<=8;dn+=2){
    const v=gapData(i,dn);
    close(v.q.N,v.N+dn);
    for(let q of v.list){
      assert(q.S>0);
      close(q.S,q.a.B-q.b.B,1e-8);
    }
    assert(v.drop>4);
  }
}

{
  const {agPair,pigment}=model;
  for(let t=0;t<=10;t+=.025){
    const q=agPair(t);
    close(q.total,q.slow+q.fast);
    close(q.lam,(Math.log(agPair(t-1e-5).total)-Math.log(agPair(t+1e-5).total))/2e-5,1e-8);
    close(agPair(t+2.42).slow/q.slow,.5);
    close(agPair(t+.41).fast/q.fast,.5);
  }
  for(let j=1;j<=20;j++)for(let t=0;t<=350;t+=2)for(let k of [true,false]){
    const q=pigment(t,.005*j,k);
    assert(q.ratio>0&&q.ratio<1&&q.ratio<pigment(t+.01,q.r,k).ratio);
    close(q.Pb*q.ratio,q.Ra);
    close((pigment(t+.001,q.r,k).Pb-pigment(t-.001,q.r,k).Pb)/.002,Math.LN2/q.T*(q.Ra-q.Pb));
  }
  close(pigment(74.3876057779).ratio,.09);
}

{
  const {fisShape,fisBarrier,fisBranch,fisTrend,fisMassGuide,simpson}=model;
  for(let i=0;i<=200;i++){
    const s=i/100,q=fisShape(s);
    close(2*q.L*simpson(u=>q.radius(u)**2,0,1,1000)/q.R**3,4/3);
    if(s>=1)close(q.radius(0),0);
    close(q.radius(1),0);
    if(i===200)close(q.radius(.5),q.R/Math.cbrt(2));
    for(let k=0;k<=1;k++){
      const v=fisBarrier(s,k);
      close(v.climb(v.top),v.B);assert(v.climb(s)<=v.B);
      close(v.S,v.target.B-v.parent.B,1e-8);
      assert.equal(v.S>v.B,k===0);
    }
  }
  for(let i=0;i<=4;i++)for(let j=0;j<=2;j++){
    const q=fisBranch(i,j);
    close(q.a.A+q.d.A+2,q.u.A+1);close(q.a.Z+q.d.Z-i-j,q.u.Z);
    close((q.u.M-q.a.M-q.d.M-q.n.M)*931.4941,q.Q,1e-8);
    if(i)assert(q.Q>fisBranch(i-1,j).Q);
    if(j)assert(q.Q>fisBranch(i,j-1).Q);
    close(q.Q-q.start,q.extra);
  }
  for(const [A,y] of fisMassGuide)close(fisTrend(A),y);
  for(let A=74;A<=159;A+=.01)assert(fisTrend(A)>.00099&&fisTrend(A)<5.301);
}

{
  const {generationCurve,energyPerKilo,fuelRates,lightHours,slowHit,decayHeat,gasConstants:{NA},em:{e,c}}=model;
  for(let s=960;s<=1040;s++){
    let v=100;const k=s/1000;
    for(let n=0;n<=45;n++){
      const q=generationCurve(k,n,100);
      close(q.value,v);
      if(k!==1)close(generationCurve(k,n+q.half,100).value/q.value,k>1?2:.5);
      v*=k;
    }
  }
  for(let j=1;j<=40;j++){
    for(let i=20;i<=40;i++){
      const P=j*1e8,q=fuelRates(P,i/100);
      close(q.r*q.E/P,1);close((q.elec+q.waste)/P,1);
      close(q.converted*c*c/P,1);
      close(q.used*energyPerKilo(200,235)/P,1);
      close(q.used*NA/(.235*q.r),1);
      for(const v of lightHours(j/4,100,i/100)){
        close(v.t*100/v.J,i/100);close(v.dm*c*c/v.J,1);
      }
    }
    for(let k=0;k<=10;k++){
      const q=slowHit(j/2,k);
      close(q.ret+q.loss,1);close(q.v+q.r*q.V,1);
      close(q.V-q.v,1);close(slowHit(j/2,k+1).f,q.f*q.ret);
    }
  }
  for(let j=50;j<100;j++)for(let t=0;t<100;t+=.1){
    const q=decayHeat(t,j/100);
    close(q.cold*2**(t/.3),q.short);close(q.hot*2**(t/30),1-q.short);
    assert(q.heat>decayHeat(t+.01,j/100).heat);
  }
}

{
  const {okloU,ndMix}=model;
  for(let i=0;i<=300;i++){
    const q=okloU(i/100);
    close(q.x/(1-q.x),q.ratio);
    close(q.ratio*2**(-q.t/q.T)/2**(-q.t/q.L),q.r0);
    if(i)assert(q.x>okloU((i-1)/100).x);
    const w=ndMix(i/300);
    for(let s of [w.nat,w.fis,w.ore,w.mix])close(s.reduce((a,b)=>a+b,0),1);
    close(w.inferred,w.f);
  }
}

{
  const {contactEnergy,thermalPair,gamowWindow,simpson}=model;
  for(let i=1;i<=2;i++)for(let j=8;j<=30;j++)for(let k=1;k<=950;k+=13){
    const q=contactEnergy(j/10,k,i);
    close(q.turn*2*k,q.barrier*q.d);
    close(q.barrier*q.d/1e3,1.43996455*i*i,1e-6);
    assert.equal(q.reach,2*k>=q.barrier);
    if(q.reach)close(q.left+q.barrier,2*k);
  }
  for(let t=3;t<=300;t++){
    const u=thermalPair(t*1e6,t/120);
    close(simpson(u.speed,0,10),1);
    close(simpson(x=>x*x*u.speed(x),0,10),1.5);
    close(simpson(x=>2*x*u.energy(x*x),Math.sqrt(u.low),Math.sqrt(u.high)),u.fraction);
    close(u.kT*1000/t,86.17333262,1e-6);
    for(let j=0;j<4;j++){
      const q=gamowWindow(t*1e6,j);
      close(q.weight(q.peak),1);
      close(q.tunnel(q.peak),2*q.boltz(q.peak));
      close(q.phi(q.peak),q.cost);
      for(let i=0;i<=50;i++)assert(q.weight(q.peak*i/20)<=1+1e-10);
    }
  }
  close(gamowWindow(15e6).peak,5.91,.006);
}

{
  const {ppChain,solarFlux,starProfile}=model;
  for(let j=0;j<=4;j++){
    const q=ppChain(j);
    close(q.np+2*q.nd+3*q.nh+4*q.n4,6);
    close(q.np+q.nd+2*q.nh+2*q.n4+q.positrons-q.electrons,4);
    close(q.electrons-q.positrons+q.neutrinos,2);
    if(j)close(q.sum-ppChain(j-1).sum,q.delta);
  }
  close(ppChain().sum,ppChain().total);
  close(ppChain().total,26.731,.0005);
  for(let i=40;i<=300;i++){
    const q=solarFlux(i/100);
    close(q.neutrinos*q.area/q.rate,2);close(q.light*q.area/q.P,1);
    close(q.mass/1e11,6.216,.001);
  }
  for(let j=5;j<=50;j++)for(let i=0;i<=100;i++){
    const f=x=>starProfile(x,j*100,7e8),x=i/100,t=f(x);
    close(t.m/f(1).m,x**3);close(t.P/t.Pc,1-x*x);
    close((f(x+.001).P-f(x-.001).P)/(.002*7e8*t.Pc)*7e8,t.grad/t.Pc*7e8);
  }
}

{
  const {fusionTwo,lawsonCheck,energyGain,gyroOrbit}=model;
  for(let i=0;i<3;i++){
    const q=fusionTwo(i);
    close(q.Q,[3.269,4.033,17.589][i],.001);close(q.K1+q.K2,q.Q);
    close(q.b1*(q.K1+q.m*931.4941)/q.pc,1,1e-6);
    close(q.b2*(q.K2+q.M*931.4941)/q.pc,1,1e-6);
    assert(q.K1<q.K2&&q.b1<q.b2);
  }
  for(let i=180;i<=330;i++)for(let j=-140;j<=30;j++){
    const q=lawsonCheck(10**(i/10),10**(j/10));
    close(Math.log10(q.t/q.needed),(i+j)/10-20);
    close(Math.log10(q.ratio),(i+j)/10-20);
  }
  for(let i=2;i<=80;i++)for(let j=20;j<=60;j++){
    const q=energyGain(i*.8,i/100,j/100,j/10);
    close(q.net,(q.gain-q.threshold)*q.generator);
    close(energyGain(q.threshold,i/100,j/100,j/10).net,0);
  }
  for(let j=10;j<=50;j++)for(let i=2;i<=10;i++){
    const q=gyroOrbit(j/10,i*1e5,9e5);
    close(q.omega*q.T,turn);
    close(q.r*q.omega,i*1e5);
    close(q.pitch/q.T,9e5);
  }
}

{
  const {cnoStep,ppChain}=model;
  const mass=[12,13,13,14,15,15,12],Z=[6,7,6,7,8,7,6];
  for(let j=0;j<=6;j++){
    const q=cnoStep(j);
    close(q.protons+12,mass[j]+4*q.alpha);
    close(q.protons+6,Z[j]+q.nu+2*q.alpha);
    if(j)close(q.Q-cnoStep(j-1).Q,q.row[2]);
  }
  close(cnoStep(6).heat,ppChain(4).total,.005);
}

{
  const {lifetimeLab,spinSet,boseGas,trackR,fieldArc,decayPair,collisionEnergy}=model;
  for(let k=0;k<=2500;k+=10){
    const q=lifetimeLab(k,1e-6);
    close(lifetimeLab(k,q.half).keep,.5);
    close(lifetimeLab(k,q.T).keep,1/Math.E);
    close(q.G*q.G*(1-q.v*q.v),1);
    close(lifetimeLab(k,q.T).d,q.mean);
  }
  for(let j=0;j<6;j++){
    const q=spinSet(j/2);close(q.m.length,j+1);close(q.m.reduce((a,b)=>a+b),0);assert.equal(q.fermion,j%2===1);
  }
  for(let j=2;j<=30;j++)for(let i=20;i<=800;i+=10){
    const q=boseGas(i*1e-9,j*1e18);
    close(boseGas(q.Tc,q.n).phase,2.61237534868549);
    close((q.wave/q.spacing)**3,q.phase);
    close((1-q.fraction)*q.phase,Math.min(q.phase,2.61237534868549));
  }
  for(let i=100;i<=1200;i+=25)for(let j=5;j<=25;j++)for(const s of [-1,1]){
    const r=trackR(i,j/10,s),f=fieldArc(0,0,r,0,s);
    close(r*j*.1*299.792458,i);for(let m=0;m<60;m++)close(Math.hypot(f(m)[0],f(m)[1]+r*s),r);
  }
  for(const [m,x,y] of [[139.6,105.7,0],[135,0,0],[1115.7,938.3,139.6],[493.7,139.6,135],[775.3,139.6,139.6]]){
    for(let v=0;v<100;v+=2)for(let h=0;h<=180;h+=3){
      const q=decayPair(m,x,y,v*.01,h),a=q.one,b=q.two;
      close(a.E+b.E,q.E);close(a.x+b.x,q.P);close(a.y+b.y,0);
      close(a.k+x,a.E);close(b.k+y,b.E);
      close(q.K1+q.K2,q.Q);close(a.px+b.px,0);close(a.py+b.py,0);
      close(Math.hypot(a.R,x),a.E);close(Math.hypot(b.R,y),b.E);
    }
  }
  for(let A of [0,139.6,938.3])for(let B of [938.3,939.6])for(let F=2200;F<6000;F+=10){
    const T=collisionEnergy(A,B,0,F).threshold;
    const q=collisionEnergy(A,B,T,F);
    close(q.W,F);close(Math.sqrt((q.E-q.pc)*(q.E+q.pc)),q.W);
    assert(q.open);assert(!collisionEnergy(A,B,T*.9999,F).open);
  }
}

{
  const {particles,ptGroup,ptSum,ptExamples,ptBalance,neutrinoMix}=model;
  const outputs=ptExamples.map(([,l,r])=>ptBalance(l,r));
  assert(outputs.every(t=>t.u.q===t.v.q));
  assert.equal(outputs[0].different.length,0);
  assert.equal(outputs[1].different.join(','),'Le,Lm');
  assert.equal(outputs[3].half,false);
  assert.equal(outputs[4].change,0);assert.equal(outputs[5].change,1);
  close(outputs[9].Q,-605.2);close(outputs[9].change,-2);
  for(let q of Object.values(particles)){
    close(q.L,q.Le+q.Lm+q.Lt);
    if(!particles['a'+q.id])continue;
    const z=ptSum([q.id,'a'+q.id]);
    for(let k of ['B','q','L','Le','Lm','Lt','S','half'])close(z[k],0);
    close(z.M,2*q.M);
  }
  for(let j=0;j<3;j++){
    const xs=ptGroup(j);
    close(xs.length,8+j);close(xs.reduce((s,x)=>s+x.T,0),0);
    for(let q of xs){
      close(q.Y,q.B+q.S);close(q.T+q.Y/2,q.q);
    }
    close(new Set(xs.map(({T,Y})=>T+','+Y)).size,j===2?10:7);
  }
  for(let L=0;L<=2400;L+=4)for(let E=.3;E<=4;E+=.1){
    const q=neutrinoMix(L,E);
    close(q.same+q.other,1);
    close(neutrinoMix(L+q.period,E).same,q.same);
    close(neutrinoMix(q.period/2,E,45).other,1);
    close(neutrinoMix(L,E,0).other,0);
    close(neutrinoMix(L*2,E*2).other,q.other);
  }
}

{
  const {qTotals,combos,particles,ptGroup,emTransfer,rangeScale}=model;
  for(let q of [...Object.values(particles),...ptGroup(2)])if(q.codes){
    const h=qTotals(q.codes);
    close(h.q,q.q);close(h.B,q.B);close(h.S,q.S);
  }
  for(let j=0;j<3;j++)for(let u=0;u<6;u++)for(let v=0;v<6;v++)for(let w=0;w<6;w++){
    const q=combos(j,u,v,w);
    close(q.B,[1,-1,0][j]);close(q.q,Math.round(q.q));
    if(j===1){const t=combos(0,u,v,w);close(q.q,-t.q);close(q.S,-t.S);}
    if(j===2)close(q.rows.length,2);
    if(Math.max(u,v,j===2?0:w)<3)assert(q.names.length>0);
  }
  for(let j=1;j<=50;j++)for(let i=10;i<=170;i++){
    const q=emTransfer(j/10,i);
    close(q.q,2*q.P*Math.sin(q.phi/2));
    close(q.E**2-(q.X*q.X+q.Y*q.Y),.51099895**2,1e-6);
    close(q.invariant,-2*q.P**2*(1-Math.cos(q.phi)));
  }
  for(let m of [1,139.6,80400,91200]){
    const q=rangeScale(m,1);
    close(q.R*m,197.32698,1e-4);
    close(rangeScale(m,q.R).ratio,Math.exp(-1));
  }
  close(rangeScale(0,1000000).ratio,1);
}

// Late cosmology models. Check a(t), H(t) and radial light propagation
// against the governing equations and the exact pure matter solution.
{
 const {hubbleUnits,epoch,growth,flatDistances,photonHistory,coMix,coRotation,coBlack,coPeaks,shiftedLines,firas,recessionMap}=model;
 close(hubbleUnits().TGy,13.771721432,1e-8);
 close(hubbleUnits().critical*1e27,9.46872009,1e-7);
 for(let h of [55,67.4,71,85])for(let m of [.1,.315,.68,.995,1]){
   const T=hubbleUnits(h).TGy;
   const e=epoch(0,h,m);
   close(growth(e.now,h,m),1);
   close(growth(0,h,m),0);
   if(m===1)close(e.now,2*T/3);
   if(m===.315&&h===67.4)close(e.now,13.8,.04);
   for(let i=0;i<=120;i++){
     const x=.1+i/60,q=coMix(x,h,m),u=q.age,a=growth(u,h,m),dt=1e-5;
     close(q.baryons+q.dark+q.lambda,1);
     close(q.matter+q.lambda,1);
     close(a,x);
     const v=(growth(u+dt,h,m)-growth(u-dt,h,m))/(2*dt);
     close(v*T,x*q.ratio,2e-8);
     close(q.adot,x*q.ratio);
     close(x*x*q.acc,(1-m)*x*x-.5*m/x);
     if(m<1)close(coMix(q.transition,h,m).acc,0,2e-13);
     const z=i/18,d=flatDistances(z,h,m);
     if(m===1)close(d.dist/T,2*(1-1/Math.sqrt(z+1)),4e-8);
     close(d.lum,d.then*(1+z)**2);
     close((1+d.beta)/(1-d.beta),(1+z)**2);
     if(z>0)assert(d.linear>d.dist&&d.dist>d.look&&d.look>d.then);
     if(i%4===0&&i>0){
       const {q:l,rows}=photonHistory(z,h,m);
       close(rows[0].source,l.dist);
       close(rows.at(-1).source,l.then);
       close(rows.at(-1).photon,l.then,2e-7);
       for(let j=1;j<rows.length-1;j++){
         const u=rows[j].u,w=rows[j].photon;
         const speed=(rows[j+1].photon-rows[j-1].photon)/(rows[j+1].time-rows[j-1].time);
         close(speed,w*epoch(u,h,m).ratio/T-1,.002);
       }
     }
   }
 }
 for(let j=60;j<=120;j++){
   for(let observer=0;observer<3;observer++)for(let q of recessionMap(j/100,observer)){
     close(q.v,q.D*epoch(100/j-1).rate);
     if(q.j===observer)close(q.D,0);
   }
 }
 for(let j=-20;j<=200;j++){
   const z=j/200,ls=shiftedLines(z);
   for(let i=0;i<ls.length;i++)close(ls[i]/shiftedLines(0)[i],1+z);
 }
 for(let v of [0,100,185,240])for(let j=1;j<=350;j++){
   const q=coRotation(j/10,v),kpc=3.08567758149e19;
   close(q.v**2,6.6743e-11*q.total*1.98847e30/(q.r*kpc)/1e6,1e-7);
   close(q.total,q.visible+q.halo,1e-3);
   close(coRotation(q.r,v,q.period).angle,turn);
   if(!v)close(q.v,q.star);
 }
 assert.equal(firas.length,43);
 for(let [x,I,r,sigma] of firas){
   assert(sigma>0);
   // Modern constants differ slightly from those in the published table.
   close(1000*(I-coBlack(x*29.9792458)),r,8);
 }
 for(let i=2400;i<=3050;i++){
   const T=i/1000,q=coPeaks(T);
   close(q.lambda*T,.002897771955,1e-11);
   for(let d of [.999,1.001])assert(q.I>coBlack(d*q.f*1e-9,T));
 }
}

{
 const {toyData,insideOrbit,chamberTOF,toyExpansion}=model;
 // Verify the fictional additive charges at every vertex, including
 // uniqueness with the observed bend signs and the clue about track 8.
 const keys=Object.keys(toyData);
 let solutions=[];
 function puzzle(used){
   let i=used.length;
   if(i===9){solutions.push(used);return;}
   for(const k of keys){
     if(used.includes(k)||Math.sign(toyData[k][0])!==[1,1,0,1,-1,1,1,-1,-1][i])continue;
     if(i===7&&toyData[k][2]!==0)continue;
     const next=used+k,conserves=(a,...d)=>toyData[next[a-1]].every((n,j)=>d.reduce((s,b)=>s+toyData[next[b-1]][j],0)===n);
     if(i===3&&!conserves(4,2,3)||i===5&&!conserves(1,4,5,6)||i===8&&!conserves(6,7,8,9))continue;
     puzzle(next);
   }
 }
 puzzle('A');
 assert.deepEqual(solutions,['AJIFGCHDE']);
 for(let j=1;j<=100;j++){
   const A=insideOrbit(.01*j,1,1),B=insideOrbit(.005*j,1,1);
   close(A.T/B.T,1);
   close(A.v/B.v,2);
   const C=insideOrbit(.01*j,1,1,false),D=insideOrbit(.005*j,1,1,false);
   close(C.T/D.T,Math.sqrt(8));
   close(C.v/D.v,Math.sqrt(.5));
   const z=.002*j,q=toyExpansion(z);
   close(q.r/(1-q.r*q.H),q.t);
   close(q.r*(1+z),q.now);
   close(q.H*q.t,z);
 }
 const tau=chamberTOF(938.3),pion=chamberTOF(139.6);
 assert(!tau.c1&&!tau.c2&&pion.c1&&!pion.c2);
 close(tau.t,50.97385,1e-5);close(pion.t,40.30218,1e-5);
 for(let j=0;j<=120;j++){
   const q=chamberTOF(938.3,1190,12,j);
   assert.equal(q.c2,j>=17&&j<=96);
 }
}

// A clock's origin cancels in time differences. Hollow spheres retain
// their density under rescaling but lose the cavity's mass.
{
  for(const t of [0,.1,2,25,50])for(const b of [-20,-5,0,10,20])for(const g of [-20,0,2,20]) {
    const q=model.clockReading(t,b,g),q1=model.clockReading(t+25,b,g);
    close(q.display-q.elapsed,b);
    close(q.error,b+t*g/100);
    close(q1.display-q.display,25+g/4);
  }
  for(const r of [1,1.5,2.2,5])for(const f of [0,.1,.5,.75,.95])for(const d of [.5,1,2.7,10]){
    const q=model.hollowMass(r,f,d),q2=model.hollowMass(2*r,f,d);
    close(q.r,f*r);close(q.outside,4*pi*r**3/3);
    close(q.voidVolume,4*pi*q.r**3/3);close(q.solid+q.voidVolume,q.outside);
    close(q.mass,q.solid*d);close(q.mean,q.mass/q.outside);
    close(q2.mean,q.mean);close(q2.mass,8*q.mass);
  }
}

// Straight-line motion. Verify origin-independent displacement, changing
// signs, the area split at a turn, both flight roots and three Riemann sums.
{
  for(let stop=-80;stop<=20;stop++)for(let wait=0;wait<=6;wait+=.5){
    const T=10+wait,q=u=>model.stationTrip(stop,wait,u/T),z=q(T);
    close(q(0).x,-80);close(q(8).x,stop);close(q(8+wait).x,stop);close(z.x,-20);
    close(z.displacement,60);close(z.distance,60+2*Math.max(0,stop+20));
    close(z.velocity*T,60);close(z.speed*T,z.distance);
  }
  for(let j=0;j<=400;j++){
    const t=j/100,q=model.axisMotion(t),flip=model.axisMotion(t,-1);
    close(q.x,1+(t-2)**2);
    close(q.v,(model.axisMotion(t+.1).x-model.axisMotion(t-.1).x)/.2);
    close(q.v,2*(t-2));close(q.a,2);
    close(q.x,-flip.x);close(q.v,-flip.v);close(q.a,-flip.a);
  }
  for(let i=-4;i<=4;i+=.5)for(let a=-3;a<=3;a+=.25)for(let j=0;j<=40;j++){
    const t=j/10,q=model.linearTrip(i,a,t);
    close(q.dx,(q.v+i)*t/2);
    close(i*i+2*a*q.dx,q.v*q.v);
    const primitive=x=>x*Math.abs(x)/2;
    close(q.distance,a?(primitive(q.v)-primitive(i))/a:Math.abs(i)*t);
    if(q.turn!==null)close(i+a*q.turn,0);
  }
  for(let j=0;j<=240;j++){
    const h=j/10,q=model.flightRoots(19.6,h);
    close(q.peak,19.6);
    close(q.times.length,h<19.6?2:h===19.6?1:0);
    for(const t of q.times)close(h,4.9*(4-t)*t);
    if(h<19.6)close(q.times[0]+q.times[1],4);
  }
  for(let n=1;n<=60;n++){
    const left=model.sensorArea(n,0),middle=model.sensorArea(n,1),right=model.sensorArea(n,2);
    close(left.sum,9-13.5/n+4.5/n**2);
    close(middle.sum,9-2.25/n**2);
    close(right.sum,9+13.5/n+4.5/n**2);
    close(right.sum-left.sum,27/n);
    close((left.sum+4*middle.sum+right.sum)/6,9);
  }
}

// Vector geometry. Independent checks using the cosine rule, inverse
// rotations, and trigonometric invariants of directed areas.
{
  for(let d=-180;d<=180;d++)for(const [A,B] of [[0,0],[0,5],[4,0],[3,4],[4,4],[5,1]]){
    const t=d*pi/180;
    for(let i=0;i<4;i++){
      const q=model.vectorRoute(A,B,d,i),s=model.vectorRoute(A,B,d,i^1),flip=i<2?1:-1;
      close(q.r**2,A*A+B*B+flip*2*A*B*Math.cos(t));
      close(q.x,flip*s.x);close(q.y,flip*s.y);
      if(q.angle===null)close(q.r,0);
      else{
        close(q.r*Math.cos(q.angle*pi/180),q.x);
        close(q.r*Math.sin(q.angle*pi/180),q.y);
      }
    }
    const a=model.rotateBasis(A,B,t),z=model.rotateBasis(a.u,a.v,-t);
    close(a.u*a.u+a.v*a.v,A*A+B*B);
    close(z.u,A);close(z.v,B);
  }
  for(let angle=0;angle<=180;angle++)for(let tilt=-180;tilt<=180;tilt+=5){
    const {A,B,C,alignment,area}=model.normalPair(angle,tilt,false);
    const reverse=model.normalPair(angle,tilt,true);
    close(Math.hypot(...A),1);close(Math.hypot(...B),1);
    close(area,Math.sin(angle*pi/180));close(area**2+alignment**2,1);
    close(C[0],0);close(C[1],-B[2]);close(C[2],B[1]);
    close(C[1]*B[1]+C[2]*B[2],0);
    for(let j=0;j<3;j++)close(C[j],-reverse.C[j]);
  }
}

// Problem 4.124. A ray crosses the rectangle if the interval over
// which its forward coordinate is in [8,14] overlaps the two sides.
{
  const q=model.occlusionLimits(1.5,3,8,14,5.25);
  close(q.entry,49);close(q.exit,14);close(q.span/5,7);
  for(let j=1;j<=5500;j++){
    const Y=j/100;
    const near=Math.max(1.5,5.25*8/Y),far=Math.min(3,5.25*14/Y);
    assert.equal(near<=far,Y>=q.exit&&Y<=q.entry);
    checked++;
  }
}

// Check projections in every octant and limiting cases along the vertical.
{
  const {sphericalPosition,turnChange,turnTriangles,closestPath,roadFrames}=model;
  const rad=pi/180;
  for(let x=-5;x<=5;x++)for(let y=-5;y<=5;y++)for(let z=-12;z<=12;z++){
    const q=sphericalPosition(x,y,z);
    if(!x&&!y)assert.equal(q.az,null);
    if(!x&&!y&&!z)assert.equal(q.elevation,null);
    close(q.r*Math.sin(q.elevation*rad),z);
    close(q.r*Math.cos(q.elevation*rad)*Math.cos(q.az*rad),x);
    close(q.r*Math.cos(q.elevation*rad)*Math.sin(q.az*rad),y);
  }
  for(let d=-180;d<=180;d++)for(const i of [0,3,8])for(const v of [0,6,8]){
    const q=turnChange(i,v,d,2.5);
    close((2.5*q.acc)**2,i*i+v*v-2*i*v*Math.cos(d*rad));
    close(Math.hypot(i+2.5*q.ax,2.5*q.ay),v);
  }
  for(let d=0;d<=360;d+=.5){
    const q=turnTriangles(d),u=d*rad;
    close(q.dv,Math.hypot(q.v*Math.sin(u),q.v*(1-Math.cos(u))));
    close(q.dr,Math.hypot(3*(1-Math.cos(u)),3*Math.sin(u)));
    close(q.mean*q.dt,q.dv);close(q.instant,pi*pi/3);
    assert(q.mean<=q.instant+1e-10);
    const vx=2*Math.cos(u),vy=2*Math.sin(u),n=closestPath(6,8,vx,vy,2);
    if(n.when>0){
      close(n.near[0]*vx+n.near[1]*vy,0);
      close(n.least,Math.abs(6*vy-8*vx)/2);
    }else close(n.least,10);
    for(let j=0;j<=100;j++)assert(n.least<=Math.hypot(6+.06*j*vx,8+.06*j*vy)+1e-10);
  }
  close(closestPath(6,8,0,0,2).least,10);
  for(let P=14;P<=23;P+=.5)for(let B=18;B<=26;B+=.5){
    const q=roadFrames(5,P,B);
    close(q.gap,80+5*q.relative);
    if(P>=B)assert.equal(q.meeting,null);else close(roadFrames(q.meeting,P,B).gap,0);
  }
}

// Newton's laws in an accelerating train, at lift-off and for connected bodies.
{
  const {trainPuck,pullSurface,smoothPair,tableHanger}=model;
  for(let d=-20;d<=20;d++)for(let j=0;j<=30;j++){
    const A=d/10,t=j/10,q=trainPuck(A,t);
    close(q.puck-q.train,q.relative);
    close(q.velocity,(trainPuck(A,t+.001).relative-trainPuck(A,t-.001).relative)/.002);
    close(q.puck,8*t);
  }
  for(let d=-25;d<=90;d++)for(let j=0;j<=800;j++){
    const F=j/10,q=pullSurface(F,d);
    close(q.N*q.ay,0);
    assert(q.N>=0&&q.ay>=0);
    close(4*q.ay,q.N+q.fy-39.2);
    close(Math.hypot(q.fx,q.fy),F);
    if(F>q.threshold+1e-8)close(q.N,0);
    else close(q.ay,0);
  }
  for(let m=1;m<=8;m+=.5)for(let n=1;n<=8;n+=.5)for(const side of [0,1])for(const F of [0,.5,15,30]){
    const q=smoothPair(m,n,F,side);
    close(q.appliedA+q.onA,m*q.acc);close(q.appliedB+q.onB,n*q.acc);
    close(q.onA+q.onB,0);close(Math.abs(q.acc)*(m+n),F);
    assert(q.onA<=0&&q.onB>=0);
  }
  for(let M=1;M<=8;M+=.5)for(let m=.5;m<=6;m+=.5)for(let t=0;t<=.6;t+=.005){
    const q=tableHanger(M,m,t);
    close(q.T,M*q.acc);close(m*9.8-q.T,m*q.acc);
    close(m*9.8*q.s,.5*(M+m)*q.v**2);
    assert(q.acc<9.8&&q.s<1.52);
  }
}

{
  const {frictionPlane,slabFriction,dragDescent,dragSwitch,circleSupport}=model;
  for(let d=0;d<=60;d+=.5)for(let i=0;i<=20;i++)for(let dir=-1;dir<=1;dir++){
    const mu=i/20,q=frictionPlane(d,mu,dir);
    close(q.N*q.N+q.drive*q.drive,49**2);
    assert(Math.abs(q.f)<=q.limit+1e-8);
    if(q.sticks){
      close(q.acc,0);assert(!dir&&d<=q.critical+1e-8);
    }else{
      close(Math.abs(q.f),.7*q.limit);assert(q.f*dir<=0);
      if(!dir)assert(q.acc>0);
    }
  }
  for(let i=0;i<=20;i++)for(let F=0;F<=90;F++)for(let top=0;top<=1;top++){
    const q=slabFriction(4,8,F,i/20,top);
    close(4*q.aTop+8*q.aBase,F);
    if(q.stick){
      close(q.aTop,q.aBase);close(q.required,q.f);
    }else{
      assert(q.f*(q.aTop-q.aBase)<=0);
      close(Math.abs(q.f),.7*q.limit);
    }
  }
  // Differentiate both analytic curves from above and below terminal speed.
  for(let V=10;V<=30;V++)for(const v0 of [0,7,V,24,30])for(let j=1;j<=120;j++){
    const t=.1*j,dt=.00001;
    const q=dragDescent(t,V,v0),l=dragDescent(t-dt,V,v0),h=dragDescent(t+dt,V,v0);
    close((h.drop-l.drop)/(2*dt),q.v,3e-7);
    close((h.v-l.v)/(2*dt),q.acc,3e-7);
    assert((q.v-V)*(v0-V)>=-1e-10);
    if(v0===0)close(Math.exp(-2*q.drop*9.8/V**2),1-(q.v/V)**2);
    const r=dragSwitch(t,t,30,V),a=dragDescent(t,30);
    close(r.drop,a.drop);close(r.v,a.v);
    const s=dragSwitch(t,t/2,V,V),z=dragDescent(t,V);
    close(s.v,z.v);close(s.drop,z.drop);
  }
  for(let j=0;j<=180;j++)for(let R=5;R<=20;R+=.5){
    const q=circleSupport(j/10,R);
    close(q.base-q.W,q.inward);close(q.W-q.seat,q.inward);
    close(q.W+q.loop,q.inward);close(circleSupport(q.critical,R).seat,0);
  }
}

{
  for(let v=0;v<=100;v+=.5){
    const {theta,ratio}=model.bankGrip(v),s=Math.sin(theta),c=Math.cos(theta);
    const N=9.8/(c+ratio*s);
    close(N*(s-ratio*c),(v/3.6)**2/200);
  }
  for(const [F,f] of [[34,-12],[12,10],[48,-26],[62,-22.8],[-10,32],[-18,22.8]]){
    const q=model.wallTrial(F);close(q.f,f);
    close(q.net,F+f-22);
    assert(q.stick===(q.net===0));
  }
}

{
  const {energyObserver,cartWork,gravityRoute,signedSpring,workRoute,cartPower}=model;
  for(let i=-8;i<=32;i++)for(let j=0;j<=200;j++){
    const t=j/100,u=i/4,q=energyObserver(u,t),g=energyObserver(0,t);
    close(g.v-u,q.v);close(g.x-u*t,q.x);close(q.K-q.K0,q.W);
  }
  for(let d=0;d<=90;d++)for(let l=0;l<=120;l++){
    const x=l/10,q=cartWork(d,x);
    close(q.K,18+q.pull+q.resist);close(q.v*q.v,9+q.net*q.s/2);
    if(q.s<x)close(q.v,0,1e-7);
  }
  for(let i=0;i<=30;i++)for(let j=0;j<=100;j++){
    const b=i/10,t=j/100,q=gravityRoute(t,b);
    close(q.up+q.down,q.work);
    assert(q.up<=0&&q.down>=-1e-10);
    if(j===100)close(q.work,-78.4);
  }
  for(let i=-20;i<=20;i+=.5)for(let j=-20;j<=20;j+=.5){
    const q=signedSpring(i,j),r=signedSpring(j,i);
    close(q.total,-(i+j)*(j-i)/100);
    close(q.left,-r.left);close(q.right,-r.right);
  }
  for(let k=0;k<=3;k++){
    let last=workRoute(k,0),sum=0;
    for(let j=1;j<=1000;j++){
      const q=workRoute(k,j/1000);
      sum+=(q.y+last.y)*(q.x-last.x);
      close(sum,q.work,1e-6);last=q;
    }
    close(last.work,[0,4,2,4/3][k]);
  }
  for(let i=0;i<=500;i++)for(const k of [0,1]){
    const t=i/100,h=1e-5,q=cartPower(t,k),l=cartPower(t-h,k),r=cartPower(t+h,k);
    close((r.K-l.K)/(2*h),q.P,1e-7);close((r.x-l.x)/(2*h),q.v,1e-7);
    close((r.v-l.v)/h,q.F,1e-7);
  }
}

{
  const {twoStores,loopLimit,barrierTime,beltSlip,riverEnergy}=model;
  for(let j=0;j<=250;j++) {
    const x=j/1000,q=twoStores(x);
    close(q.U,49*(x-.1)**2-.49);
    close(q.F,(twoStores(x-1e-5).U-twoStores(x+1e-5).U)/2e-5,1e-8);
  }
  for(let j=2;j<=70;j++)for(let d=0;d<=180;d++) {
    const H=j/20,q=loopLimit(H,d);
    close(q.v2/2+q.height,H);
    close(q.N-Math.cos(q.t),q.v2);
    assert(q.v2>=0&&q.N>=0&&q.t<=d*pi/180+1e-10);
    if(q.reached) {
      if(H<=1)close(q.v2,0);
      else if(H<2.5)close(q.N,0);
      else {close(q.t,pi);close(q.N,2*H-5);}
    }else close(q.t,d*pi/180);
  }
  for(const E of [3.99,4,4.01])for(let j=0;j<=600;j++) {
    const q=barrierTime(E,j/100);
    close(q.U+q.K,E);
    const v=t=>barrierTime(E,t).v,h=1e-5;
    if(q.s+h<q.exit)close((v(q.s+h)-v(q.s-h))/(2*h),q.x,1e-7);
    if(j===600)close(q.x,E===4?-Math.exp(-6):Math.sign(E-4));
  }
  for(let j=10;j<=40;j++)for(let r=0;r<=250;r++) {
    const t=r/100,u=j/10,q=beltSlip(u,t);
    close(q.work,q.K+q.thermal);
    close(q.K,q.F*(q.xb-u*(t-q.s)));
    close(q.xf-q.xb,(u-q.v/2)*q.s);
  }
  for(const pct of [0,1,37,50,75,99,100]){
    let fromPower=0;
    for(let r=0;r<=240;r++){
      const s=riverEnergy(r/20,pct);
      if(r)fromPower+=riverEnergy((r-.5)/20,pct).rate/20;
      close(s.out,fromPower);
      close(s.out+s.rest,s.input);
    }
    close(fromPower,.64*pct);
  }
}

{
  const {missingPlate,walkerBoat,movingPair,contactPulse,threePieces,headOnMeet,glancingDisks,massPackets}=model;
  for(let i=-40;i<=40;i++)for(let j=-30;j<=30;j++){
    const u=i/10,v=j/10,q=missingPlate(u,v);
    close(88*q.X+8*u,0);close(88*q.Y+8*v,0);
  }
  for(let j=0;j<=80;j++)for(let M=40;M<=180;M+=5){
    const s=j/20,q=walkerBoat(s,M);
    close(q.person-q.boat,s-2);
    close(q.person*60+M*q.boat,q.center*(60+M));
  }
  for(let i=-40;i<=40;i++)for(let u=0;u<=4;u+=.25)for(let v=-4;v<=0;v+=.25){
    const q=movingPair(i/10,u,v),lab=movingPair(0,u,v);
    close(q.K,q.shared+q.relative);close(q.P,lab.P-5*i/10);
    close(q.v1-q.v2,u-v);
  }
  for(const shape of [0,1,2])for(let T=5;T<=30;T++){
    let impulse=0;
    for(let k=0;k<1000;k++){
      impulse+=contactPulse(T*(k+.5)/1000,T,shape).F*T/1e6;
      close(contactPulse(T*(k+1)/1000,T,shape).p,impulse-1.2,1e-6);
    }
    close(impulse,2.1,1e-6);
  }
  for(let P=0;P<=6;P+=.5)for(let h=-3;h<=3;h+=.5)for(let k=-3;k<=5;k+=.5){
    const {A,B,C}=threePieces(P,h,k);close(A[0]+B[0]+C[0],P);close(A[1]+B[1]+C[1],0);
  }
  for(let e=0;e<=100;e++)for(let m=1;m<=6;m++)for(let n=1;n<=6;n++)for(const frame of [0,1]){
    const meet=t=>headOnMeet(m,n,5,-1,e/100,t,frame);
    const before=meet(-1),q=meet(1);
    close(before.P,q.P);close(before.K-q.K,q.loss);close(q.W-q.U,.06*e);
    close((m*q.x+n*q.y)/(m+n),q.c);
  }
  for(let i=-100;i<=100;i++){
    const f=i/100;
    for(let j=-80;j<=80;j++){
      const {A,B,u1,u2}=glancingDisks(f,j/100);
      close(u1[0]+u2[0],4);close(u1[1]+u2[1],0);
      close(Math.hypot(...u1,...u2),4);
      close(u1[0]*u2[0]+u1[1]*u2[1],0);
      assert(Math.hypot(A[0]-B[0],A[1]-B[1])>=1-1e-10);
      close(A[0]+B[0],-Math.sqrt(1-f*f)+4*j/100);close(A[1]+B[1],f);
    }
  }
  let last=0;
  for(let j=1;j<=80;j++){
    const q=massPackets(j);
    for(const {M,v,p} of q.states)close(M*v+p,0,1e-8);
    assert(q.v>last&&q.v<q.limit);last=q.v;
  }
  close(massPackets(1).v,150);
  close(massPackets(1e4).v,600*Math.log(4/3),.004);
}

// Fixed-axis stages, the four parts of an open belt, Riemann sums, and signed torques.
{
  const {orderedTurn,rotorStages,openBelt,diskRegion,ringSum,couplePivot,pulleyPair,springRotor}=model;
  const sub=(A,B)=>A.map((x,i)=>x-B[i]);
  const dot=(A,B)=>A.reduce((s,x,i)=>s+x*B[i],0);
  const z=[0,0,1];
  close(orderedTurn(z,2,false)[0],1);
  close(orderedTurn(z,2,true)[1],-1);
  for(let u=0;u<=200;u++)for(const reverse of [false,true]){
    const [A,B,C]=[[1,0,0],[0,1,0],z].map(q=>orderedTurn(q,u/100,reverse));
    close(dot(A,A),1);close(dot(B,B),1);close(dot(C,C),1);
    close(dot(A,B),0);close(dot(B,C),0);close(dot(C,A),0);
    close(A[0]*(B[1]*C[2]-B[2]*C[1])+A[1]*(B[2]*C[0]-B[0]*C[2])+A[2]*(B[0]*C[1]-B[1]*C[0]),1);
  }
  for(let T=0;T<=10;T+=.5){
    let area=0;
    for(let j=1;j<=300;j++){
      area+=.05*rotorStages((j-.5)*.05,T).omega;
      close(area,rotorStages(j*.05,T).theta);
    }
    close(area,15+6*T);
  }
  for(let R=4;R<=14;R+=.5){
    const q=openBelt(R);
    const {L,B,C,end,at}=q;
    const segment=sub(at(L),at(0)),bottom=sub(at(C),at(B));
    close(Math.hypot(...segment),L);close(Math.hypot(...bottom),L);
    close(dot(segment,at(0)),0);close(dot(bottom,at(C)),0);
    for(const join of [L,B,C,end])close(Math.hypot(...sub(at(join-1e-5),at(join+1e-5))),2e-5,1e-11);
    for(let i=0;i<300;i++){
      const s=i/300*end;
      const [x,h]=at(s);
      close(Math.hypot(...sub(at(s+1e-3),at(s-1e-3))),.002,1e-10);
      if(s>=L&&s<B)close(Math.hypot(x-34,h),R);
      if(s>=C)close(Math.hypot(x,h),4);
      if(s<L)close(dot(at(s),at(0)),16);
      if(s>=B&&s<C)close(dot(at(s),at(C)),16);
    }
  }
  for(let n=1;n<=40;n++)for(let j=0;j<=90;j++){
    const a=j/100,q=ringSum(n,a);
    close(q.rings.reduce((s,x)=>s+x.mass,0),1);
    // Each band has exact mean square radius (r_outer²+r_inner²)/2. Subtract the squared midpoint.
    close(q.error,q.dr**2/4);
    const {mass,I,K,energy}=diskRegion(a,5);
    close(I,mass*(a*.5)**2/2);close(K,12.5*I);close(K/energy,(mass/4)**2);
  }
  for(let x=-1;x<=1;x+=.01)for(let F=-10;F<=10;F+=.25){
    const q=couplePivot(x,F);
    close(q.T,couplePivot(0,F).T-x*q.net);
    if(F===5)close(q.T,4.5);
  }
  for(let L=1;L<=5;L+=.25)for(let R=1;R<=5;R+=.25)for(let M=0;M<=10;M+=.25){
    const {a,TL,TR,x,v,I,omega,alpha}=pulleyPair(L,R,M,.32);
    close(TR-TL,I*alpha/.2);close(L*a,TL-L*9.8);close(R*a,9.8*R-TR);
    close(.5*(L+R)*v*v+.5*I*omega*omega,(R-L)*9.8*x);
  }
  for(let j=0;j<=400;j++){
    const t=turn*j/400,{P,theta,torque,K}=springRotor(t);
    close(K,6*theta-theta**2);close(torque,6-2*theta);
    close(P,(springRotor(t+1e-5).K-springRotor(t-1e-5).K)/2e-5,2e-9);
  }
}

{
  const {gripOnSlope,spinCatch,dropYo,moveOrigin,ellipseSweep,airborneMoment,tallPair,lockPair,tiltedSpin}=model;
  const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0),g=9.8;
  for(const b of [.4,.5,2/3,1]){
    for(let angle=0;angle<=50;angle++)for(let j=0;j<=100;j++){
      const mu=j/100,q=gripOnSlope(angle,b,mu);
      close(q.N*q.N+q.S*q.S,g*g);close(q.a+q.f,q.S);close(q.rAlpha*b,q.f);
      close(q.threshold,b/(1+b)*Math.tan(angle*pi/180));
      if(q.rolls){close(q.a,q.rAlpha);assert(q.f<=mu*q.N+1e-12);}
      else {close(q.f/q.N,.75*mu);assert(q.a>q.rAlpha);}
    }
    for(let W=0;W<=9;W+=.25)for(let k=0;k<=200;k++){
      const q=spinCatch(k/100,b,6,W);
      close(q.v+b*q.U,6+b*W);
      close(q.loss,Math.abs(q.dist)*g*.24);
      if(k/100>=q.stop){
        close(q.v,q.U);
        close(q.v,(6+b*W)/(1+b));
        close(q.loss,b*(6-W)**2/(2*(1+b)));
      }else assert(Math.sign(q.slip)===Math.sign(6-W));
    }
  }
  for(let k=10;k<=80;k++)for(let j=0;j<=500;j++){
    const r=k*.0005,q=dropYo(j/500,r);
    close(q.U+q.K+q.rot,q.initial);close(q.q*r,q.h);close(q.v,q.omega*r);
    close(q.K,q.rot*2*r*r/.04**2);
  }
  for(let f=-4;f<=4;f+=.25)for(let i=-20;i<=20;i++){
    const {r,F,T}=moveOrigin(i/10,f);
    close(dot(r,T),0);close(dot(F,T),0);close(T[2],6);close(T[0],.3*i-f);
  }
  const delta=1e-5;
  for(let k=0;k<=360;k++){
    const t=k*pi/180;
    for(let j=5;j<=30;j++){
      const q=ellipseSweep(t,j/10),[x,y]=q.pos,[a,b]=q.v;
      close(x*b-y*a,q.L);close(q.rate,q.L/2);
      close(q.speed**2+q.r**2,9+(j/10)**2);
    }
    for(let j=-24;j<=24;j++){
      const h=j*.05,q=tallPair(t,h),u=tallPair(t-2*delta,h),v=tallPair(t+2*delta,h);
      close(q.L[2],4);close(dot(q.T,q.L),0);close(dot(q.r,q.L),0);close(Math.hypot(...q.T),8*Math.abs(h));
      for(let i=0;i<3;i++)close((v.L[i]-u.L[i])/(2*delta),q.T[i],2e-9);
    }
  }
  for(let O=-5;O<=5;O+=.25)for(let j=0;j<=250;j++){
    const f=t=>airborneMoment(t,O);
    const t=.01*j,q=f(t);
    close((f(t+delta).L-f(t-delta).L)/(2*delta),q.T,5e-9);
    close(q.L-f(0).L,.5*(q.T+f(0).T)*t);
  }
  for(let u=-4;u<=4;u+=.25)for(let j=0;j<=500;j++){
    const t=j/100,q=lockPair(t,u);
    close(q.L,6+3*u);close(q.loss,2.4*Math.abs(q.A-q.B));
    close(q.a-q.b,Math.sign(3-u)*Math.max(Math.abs(3-u)-2*t,0));
    if(t>=q.stop){close(q.a,q.b);close(q.loss,.6*(3-u)**2);}
  }
  for(const d of [0,1])for(let j=5;j<=90;j++)for(let t=0;t<=10;t+=.125){
    const f=t=>tiltedSpin(t,j*pi/180,d);
    const q=f(t),a=f(t+delta),b=f(t-delta);
    close(dot(q.T,q.L),0);close(Math.hypot(...q.L),2);
    for(let i=0;i<3;i++)close(q.T[i],(a.L[i]-b.L[i])/(2*delta));
  }
}

{
  const {catchAngle}=model;
  const I=4.05*.25**2;
  for(let j=0;j<=1000;j++){
    const q=catchAngle(j/1000);
    close(.5*I*q.omega**2+q.U,q.K);
    close(q.K,.5*.05*9*.05/4.05);
    if(j<1000)assert(q.omega>0);
  }
  close(I*catchAngle(0).omega,.05*3*.25);
  close(catchAngle(1).omega,0,2e-8);
  close(catchAngle(1).angle*180/pi,181.3,.01);
}

{
  const {loadedTable,levelShelf,crateLimits}=model;
  for(let P=200;P<=1400;P+=10)for(let j=0;j<=120;j++){
    const d=j/100,{AC,BD,z,gap}=loadedTable(P,d);
    close(2*(AC+BD),P);close(z[0]+z[2],z[1]+z[3]);
    close(AC,1000*(d-z[0]));close(AC,-1000*z[2]);
    close(BD,1000*(gap-z[1]));close(BD,1000*(gap-z[3]));
    close(gap*BD,0);assert(AC>=0&&BD>=0&&gap>=0);
  }
  for(let d=10;d<=75;d++)for(let j=0;j<=100;j++)for(const P of [0,45,90,200]){
    const x=j*.02,{T,X,Y,Tv,pin}=levelShelf(d,x,P);
    close(X,T*Math.cos(d*pi/180));close(Y+Tv,80+P);
    close(2*Tv,P*x+80);close(2*Y,80+P*(2-x));
    close(X**2+Y**2,pin**2,1e-8);
  }
  for(let k=20;k<=120;k++)for(let i=0;i<=100;i++)for(const mu of [.1,.35,.5,1]){
    const h=k/100,q=crateLimits(i/100,h,mu);
    close(q.F*h,q.x*q.W);
    close(q.tip*h,q.W*q.B/2);
    assert.equal(q.pass,q.x<=q.B/2+1e-12&&q.F<=mu*q.W+1e-12);
  }
}


{
  const {ringAxis,coreField,tidePair,tunnelState,binaryPlane,orbitTransfer}=model;
  const mu=6.67e-11*5.98e24;
  for(let i=0;i<=200;i++){
    const z=i*.03-3,f=i/200,h=1e-5;
    close(ringAxis(z).field,(1/ringAxis(z+h).gap-1/ringAxis(z-h).gap)/(2*h));
    for(const k of [1,2,4,8])for(const u of [.2,.6,.8]){
      const r=1.75*f,q=coreField(r,u,k);
      close(coreField(u,u,k).field,q.edge);
      if (r<=u)close(q.field,q.core*r/u**3);
      else if(r<=1)close(q.enclosed,q.core+(1-q.core)*(r**3-u**3)/(1-u**3));
      else close(q.field,r**-2);
    }
    for(const d of [0,.1,.35,.56,.95]){
      const Q=s=>tunnelState(s,d),q=Q(f);
      close(q.U+q.K,-1);
      close((Q(f+h).x-Q(f-h).x)/(2*h*turn),q.v);
      close((Q(f+h).v-Q(f-h).v)/(2*h*turn),q.acc);
      const l=f/4, r=1.4+4*d,a=x=>mu/((r*6370e3*x)**2),t=tidePair(l,r);
      close(t.near,a(1-l)-a(1));
      close(t.far,a(1)-a(1+l));
      close(Math.hypot(t.side,t.radial+a(1)),a(Math.hypot(1,l)));
    }
    for(const M of [.1,.9,1,1.5,3])for(const e of [0,.4,.75]){
      const Q=u=>binaryPlane(M,e,u),q=Q(f);
      for(const j of [0,1])close(q.A[j]+M*q.B[j],0);
      close(Math.hypot(q.A[0]-q.B[0],q.A[1]-q.B[1]),q.r);
      close(q.T**2*(1+M),1);
      const R=u=>{const b=Q(u);return b.B.map((x,j)=>x-b.A[j]);},[x,y]=R(f);
      const [vx,vy]=R(f+h).map((x,j)=>(x-R(f-h)[j])/(2*h*turn));
      close(x*vy-y*vx,Math.sqrt(1-e*e),2e-7);
      close((vx*vx+vy*vy)/2-1/q.r,-.5,1e-6);
    }
    for(const k of [1,1.05,2,3,4,5]){
      const q=orbitTransfer(k,f),lo=orbitTransfer(k,0),hi=orbitTransfer(k,1);
      close(q.x*q.x+q.y*q.y,q.r*q.r);
      close(q.v**2/2-1/q.r,-1/(k+1));
      close(hi.v*k,lo.v);
      close(hi.v+q.end,1/Math.sqrt(k));
      close(1+q.start,lo.v);
      close(q.T**2*4,q.A**3);
    }
  }
}


{
  const {pressureWedge,gateLoad,tubeLevels,springLift,supportedBlock,tapJet,emptyTank,throatPressure}=model;
  for(let j=0;j<=200;j++){
    const z=j/200,h=z*30,d=6*z,v=.3+1.7*z;
    const pl=pressureWedge(10+70*z,25+125*z);
    close(Math.hypot(pl.right,pl.up),pl.F);
    close(pl.F*pl.u,pl.up);
    close(pl.right/pl.v,pl.up/pl.u);
    for(const H of [1,2,3.5,5]){
      const width=1+3*z,q=gateLoad(d,H,width);
      // The linear pressure profile is exactly integrated by these two samples.
      const x1=H/2*(1-1/Math.sqrt(3)),x2=H-x1,F=x=>9.8*(x+d)*H*width/2;
      close(q.force,F(x1)+F(x2));
      close(q.cp*q.force,F(x1)*x1+F(x2)*x2);
      close(q.cp,H/2+H**2/12/(d+H/2));
      const jet=tapJet(v,5*H,z);
      close(jet.time*v+4.9*jet.time**2,z);
      close(jet.rate,jet.speed*pi*jet.width**2/4000);
      const f=throatPressure(.2+1.3*z,1+.75*(H-1));
      close(f.Q*(1+.75*(H-1)),10*f.speed);
      close(f.drop,9.8*f.h);
      close(f.drop+(f.Q/10)**2/2,f.speed**2/2);
    }
    for(const k of [1,4,10,19]){
      const r=.5+k/8,oil=550+k*20,q=tubeLevels(h,oil,r);
      close(q.drop,q.rise*r);
      close(q.drop+q.rise,q.sep);
      close(q.p,9.8*1000*.01*q.sep);
      close(q.p,9.8*oil*h/100);
      const R=2+k/3,L=20*z,spring=springLift(R,L,k*100);
      close(spring.input*L/200,spring.W);
      close(spring.input,spring.rate*L/100);
      close(spring.F*spring.x,2*spring.W);
      const depth=-5+35*z,rho=700+40*k,b=supportedBlock(depth,rho);
      close(b.T+b.B,19.6);
      close(b.T,(2-.005*rho*(Math.max(depth,0)-Math.max(0,depth-20))/100)*9.8);
      const A=k,H=.5+1.5*z,Q=t=>emptyTank(t,A,H),start=Q(0),t=z*start.drain,q1=Q(t);
      close(q1.Q,q1.v*A*.0001);
      close(start.volume-q1.volume,(start.Q+q1.Q)*t/2);
      close(start.drain*start.Q/2,start.volume);
    }
  }
}


{
  const {phaseClock,springNetwork,captureSpring,rotorTest,pivotStick,successivePeaks,driveStart}=model;
  for(let j=0;j<=200;j++){
    const f=j/200,x=5*Math.cos(10*f),v=8*Math.sin(8*f);
    for(const goal of [-100,-33,0,13,60,100]){
      const p=phaseClock(x,v,goal);
      close(p.r*Math.cos(p.phi),x);
      close(-2*p.r*Math.sin(p.phi),v);
      for(const t of [p.first,p.second]){
        close(x*Math.cos(2*t)+v*.5*Math.sin(2*t),p.goal);
        assert(t>0&&t<=pi);
      }
    }
    const k=5+75*f,other=80-75*f;
    close(springNetwork(k,other,false).k,85);
    const series=springNetwork(k,other,true);
    close(k*series.share,series.k);
    close(other*(1-series.share),series.k);
    const R=rotorTest(.02+.18*f,.15+.3*f,3*f);
    close(R.I0*((R.T/R.T0)**2-1),.5*(.02+.18*f)**2);
    const h=.05+.45*f,r=pivotStick(h);
    close(r.T,pivotStick(r.other).T);
    close(r.T**2*(9.8*h),turn*turn*(1/12+h*h));
    for(const m of [0,.1,.2,1,3,6]){
      const c=captureSpring(360*f,m);
      close(c.v*2,c.M*c.after);
      close(c.loss,1-c.E);
      close(c.E,.5*c.M*c.after*c.after+25*c.x*c.x);
    }
    for(let n=0;n<=8;n++){
      const z=f*.12,q=successivePeaks(z,n),[x,v]=model.decay(z,n*q.T);
      close(x,q.nth);close(v,0);close(q.energy,x*x+v*v);
    }
    for(const z of [0,.005,.08,.23,.4])for(const r of [.5,.99,1,1.01,1.5]){
      const u=turn*8*f,h=1e-5,Q=x=>driveStart(z,r,x/turn),q=Q(u),before=Q(u-h),after=Q(u+h);
      if(!j){close(q.x,0);close(q.v,0);}
      close((after.x-before.x)/(2*h),q.v,1e-7);
      close((after.v-before.v)/(2*h)+2*z*q.v+q.x,Math.cos(r*u),1e-7);
    }
  }
}


{
  const {readPulse,joinWave,powerBalance,splitProfile,phaseTrials,threeWaves,pluckSeries}=model;
  for(let j=0;j<=180;j++){
    const f=j/180,z=6*f,s=2*f-1;
    for(const v of [-1.5,-.5,.7,1.2]){
      const u=readPulse(0,z,v);
      close(u.y,readPulse(v*.1,z+.1,v).y);
      close(u.u,-v*u.slope);
    }
    for(const r of [.25,.45,.8,1,2,4]){
      const q=joinWave(r,4*f,0);
      close(1+q.R,q.T);
      close(q.v*(1-q.R),q.T);
      close(q.reflected+q.passed,1);
      close(q.y,q.incoming*q.T);
    }
    for(const x of [0,.088,.13,.25,.33,.5,.9]){
      const q=powerBalance(x,f,f);
      close(q.P,-q.slope*q.vertical);
      close(q.U+q.K,Math.cos(turn*(x-f))**2+(f*Math.cos(turn*(x+f)))**2);
      const avg=Array.from({length:8},(_,i)=>powerBalance(x,i/8,f).P).reduce((u,v)=>u+v,0)/8;
      close(avg,q.avg);
      const p=splitProfile(x,0,s),a=splitProfile(x,0,1);
      close(p.y,a.y);close(p.vy,s*a.vy);
    }
    const t=phaseTrials(1.5*f,z*60,360,20);
    close(t.mean,t.solo);
    const q=threeWaves(2*j,j,3*j),a=j*pi/180;
    close(q.y,3*Math.sin(3*a)+4*Math.sin(5*a)+2*Math.sin(4*a));
    close(q.y,q.R*Math.sin(3*a+q.offset));
    const pl=pluckSeries(.1+.8*f,24,f);
    close(pl.value(0),0);
    close(pl.value(1),0);
    assert(pl.energy>0&&pl.energy<1);
    const shifted=pluckSeries(.1+.8*f,24,f+1);
    close(pl.value(.6),shifted.value(.6));
  }
  for(const a of [.1,.2,.3,.5,.9]){
    const q=pluckSeries(a,24,0);
    const n=4000;
    for(const {m,A} of q.harmonics){
      let projection=0;
      for(let i=0;i<n;i++){
        const x=(i+.5)/n;
        projection+=2*Math.min(x/a,(1-x)/(1-a))*Math.sin(m*pi*x)/n;
      }
      close(projection,A,1e-7);
    }
  }
}

{
  const {beatTone,passTone,passSound}=model;
  for(let k=-20;k<=20;k++){
    const df=k/4;
    for(let i=0;i<=1600;i++){
      const t=i/400;
      close(beatTone(t,df,1),Math.cos(pi*df*t)*Math.cos(turn*(240+df/2)*t));
      close(beatTone(t,df,0),.5*Math.cos(turn*240*t));
    }
  }
  for(let u=10;u<=70;u+=5)for(let d=10;d<=80;d+=2){
    close(passSound(d/340,u,d).f,360);
    for(let j=-160;j<=160;j++){
      const t=j/80,z=passSound(t,u,d);
      assert(z.earlier<t);
      close((t-z.earlier)*340,Math.hypot(d,z.x));
      close(passTone(t,u,d),Math.cos(360*turn*(t-Math.hypot(d,z.x)/340)));
      const h=1e-6;
      close(z.f,(passSound(t+h,u,d).earlier-passSound(t-h,u,d).earlier)*360/(2*h),1e-6);
    }
  }
}

{
  const {pistonJump,incidentP,soundGaps,soundMix,pipeSweep,firstArrival}=model;
  for(let i=0;i<=1200;i++){
    const u=1+i/1000,B=120+i/12,rho=1+i/2000;
    const q=pistonJump(3,u,B,rho);
    close(q.P,1000*B*q.dx/q.front);
    const z=10**((i-600)/300),out=incidentP(z);
    close(out.r+1,out.t);close(1-out.r,out.t/z);close(out.R+out.T,1);
    const x=i/200-3,offset=i/1200;
    const {turns,R}=soundGaps(x,4,1,offset);
    close(turns,offset+Math.max(-4,Math.min(4,-2*x)));
    close(R,Math.hypot(1+Math.cos(turns*turn),Math.sin(turns*turn)));
    const n=i%21,b=30+i/20,mix=soundMix(60,b,n);
    close(mix.out,10*Math.log10(1e6+n*10**(b/10)));
    close(mix.share*10**((mix.out-60)/10),1);
    const L=.35+i/1500,v=310+i/20;
    for(const one of [true,false])for(let j=1;j<=6;j++){
      const k=turn*pipeSweep(L,v,one,j)/v;
      close(one?Math.cos(k*L):Math.sin(k*L),0);
    }
    const M=1.2+i*.0015,h=500+i*.8,r=firstArrival(M,h,v,0);
    close(r.T,h/v);close(r.first,h*Math.sqrt(1-1/M**2)/v);
    for(const e of [-.1,.1])assert(firstArrival(M,h,v,r.t0+e).T>r.first);
  }
}

{
  const {heatProbe,calibrationX,hotScale,heatIntegral,rectCycle,studs,iceGrow}=model;
  for(let i=1;i<=3000;i++){
    const C=i%100+1,H=.5+(i%50)/10,Ti=i%61,t=i/30,q=heatProbe(t,C,H,Ti);
    close(100*(60-q.sample),C*(q.sensor-Ti));
    close(q.sample-q.sensor,(60-Ti)*Math.exp(-H*(1/100+1/C)*t));
    const span=(i%2?-1:1)*(20+i%220),u=-30+i/20,F=z=>calibrationX(z,i%120-57,span);
    close((F(u)-F(0))/(F(100)-F(0)),u/100);
    const rod=i%31,rule=i%29,d=i/10-100,m=hotScale(d,rod,rule);
    close(m.reading*(1+d*rule/1e6),1000+rod*d/1000);
    close(hotScale(d,rod,rod).reading,1000);
    const n=i%40+1,v=heatIntegral(t,n);
    close(v.total-v.estimate,t**3/(240*n*n));
    const hi=125+i%276;
    for(const rev of [0,1]){
      const m=rectCycle(4,hi,rev);
      close(m.dU,0);close(m.W,3*(hi-100)*(rev?-1:1));close(m.Q,m.W);
      const z=rectCycle(i%201/50,hi,rev);
      close(z.Q-z.W,1.5*z.P*z.V-150);
    }
    const k=.02+(i%60)/1000,L=.05+(i%20)/100,wall=studs(i/3000,k,L);
    close(wall.frame+wall.fill,wall.effective*20/L);
    const h=i%15+1,temp=i%21,ice=iceGrow(t,h,2.2,temp);
    close(ice.flux,920*333000*ice.rate/360000);
    close(ice.rate,(iceGrow(t+1e-4,h,2.2,temp).depth-iceGrow(t-1e-4,h,2.2,temp).depth)/.0002,1e-5);
  }
}

{
  const {gasConstants:{R},gasMixtures,gaugeHeat,beamPressure,driftingGas,walkSteps,fastShare,
    heatSplit,heatMode,pistonLoad,speedDensity,simpson,molecularSpeeds}=model;
  for(let i=0;i<=600;i++){
    const x=i/600,m1=1+30*x,m2=64-50*x,V=25,T=220+380*x,z=gasMixtures(m1,m2,T,V);
    close(z.P*V/R/T,z.total);close(z.p1/z.p2,8*m1/m2);
    const p=300*x-50,heat=gaugeHeat(p,300,T,100);
    close((heat.relative+100)/(p+100),T/300);
    const theta=80*x,u=100+900*x,beam=beamPressure(theta,u,4.65e-26,1e21,1e-4);
    close(beam.n**2+beam.v**2,u*u,1e-8);
    close(beam.P,2*4.65e-26*beam.n*1e25);
    const shift=1000*x-500,d=driftingGas(shift,T);
    close(.5*.028*(3*d.sd**2+shift**2),d.bulk+d.thermal);
    if(i%10===0){
      const lo=shift-10*d.sd,hi=shift+10*d.sd;
      close(simpson(d.f,lo,hi),1);close(simpson(v=>v*d.f(v),lo,hi),shift);
    }
    const walk=walkSteps(1+(i%400),1+i%40);
    for(let j=1;j<walk.pts.length;j++){
      const [x,y]=walk.pts[j],[a,b]=walk.pts[j-1];
      close(Math.hypot(x-a,y-b),1);
    }
    if(i%4===0){
      const tail=fastShare(x*3),M=.028,peak=molecularSpeeds(M,T).peak,F=v=>speedDensity(v,M,T);
      close(tail.number,simpson(F,x*3*peak,10*peak,1200),1e-8);
      close(tail.energy,simpson(v=>v*v*F(v),x*3*peak,10*peak,1200)*M/(3*R*T),1e-8);
      assert(tail.energy>=tail.number-1e-8);
    }
    const Q=100+2000*x,n=1+x,h=heatSplit(Q,n,x);
    close(h.W+h.U,Q);close(h.V*n*R*(1.5+x),Q);close(h.P*h.cp*n,Q);
    const y=.05+2.95*x,f=heatMode(y);
    close(f.mean,1/(Math.exp(1/y)-1));
    close(f.cv,(heatMode(y+1e-5).mean-heatMode(y-1e-5).mean)/2e-5,1e-8);
    for(const dof of [3,5,6]){
      const ratio=1+4*x,q=pistonLoad(ratio,dof);
      close(ratio*q.vR**(1+2/dof),1);
      close(q.abrupt,ratio*q.vA);close((q.abrupt-1)*dof/2,ratio*(1-q.vA));
      assert(q.abrupt>=q.reversible-1e-10);
    }
  }
}

{
  const {hotSteps,testClaim,finiteCold,biasedCells}=model;
  for(let i=1;i<=900;i++){
    const T=300+i/3,n=1+i%50,q=hotSteps(n,300,T);
    close(q.Q,100*i/3);
    assert(q.made>0&&q.made>hotSteps(n*2,300,T).made);
    close(q.body,q.made-q.baths);
    const r=testClaim(600,250,600,250,350);
    close(r.entropy,0);close(r.energy,0);
    const C=1000,t=150+i/6,m=finiteCold(t,C);
    close(m.room-m.W,m.removed);
    close(m.room/300+C*Math.log(t/300),0);
    close((finiteCold(t-.001).W-finiteCold(t+.001).W)/.002,C*(300/t-1),1e-6);
    const z=biasedCells(20,.05+i*.001);
    for(let j=0;j<=2;j++){
      close(z.probabilities.reduce((s,p,k)=>s+(k-z.mean)**j*p,0),[1,0,z.sd**2][j]);
    }
  }
}

{
  const {chargeNull,chargeWindow,earthTransfer,em:{e,ke},chargeProduct,chargeMinimum,contactHistory}=model;
  for(let j=-50;j<=50;j++){
    const x=j/10,u=chargeNull(x,0,1),v=chargeNull(0,x,1);
    close(u.fx,ke*1e-12*(4/(.2+x/100)**2-1/(.1-x/100)**2));
    if(j)assert(x*u.fx<0&&x*v.fy>0);
    for(const dy of [-5,-2,0,2,5]){
      const r=chargeNull(x,dy,1),s=chargeNull(x,-dy,-1);
      close(r.fx,-s.fx);close(r.fy,s.fy);
    }
  }
  for(let n=-800;n<=800;n+=2)for(let k=0;k<=300;k+=5){
    const m=n/100,h=k/100,r=chargeWindow(m,h);
    const a=[];
    for(let j=-7;j<=7;j++)if(Math.abs(j*e*1e19-m)<=h+1e-13)a.push(j);
    close(r.count,a.length);
    if(r.count){close(r.lo,a[0]);close(r.hi,a.at(-1));}
  }
  for(const d of [2,2.5,3,3.5,4])for(const order of [0,1]){
    for(let j=0;j<=4;j++){
      const r=earthTransfer(j,d,order);
      close(r.net,[0,0,-12/d,order?0:-12/d,order?0:-12/d][j]);
      assert.equal(!!r.source,[false,true,true,!order,false][j]);
      assert.equal(!!r.ground,[false,false,true,!!order,false][j]);
    }
  }
  const K=4*ke*e*e*1e4;
  for(let j=0;j<=10000;j++){
    const x=j/10000;
    close(chargeProduct(x),1-(2*x-1)**2);
    const r=chargeMinimum(.1+x*7.8);
    assert((r.L+r.R)/K>=1-1e-12);
  }
  close((chargeMinimum(2).L+chargeMinimum(2).R)/K,1);
  for(const s of [1,-1])close(chargeProduct((1+s/Math.sqrt(2))/2),.5);
  const W=contactHistory([0,16,-32,48],[[0,1],[0,2],[0,3]]);
  for(let k=0;k<4;k++){close(W[k][0],[0,8,-12,18][k]);close(W[k].reduce((s,u)=>s+u),32);}
  const C=contactHistory([4,4,4],[[0,-1],[0,1],[1,2],[0,-1],[1,-1],[2,-1]]);
  for(let k=0;k<7;k++)close(C[k].reduce((s,u)=>s+u),[12,8,8,8,6,3,0][k]);
}

{
  const {probeOrbit,pairField,dipoleView,arcField,annulusField,oilDrop,freeDipole,dipoleGradient,em:{ke,e}}=model;
  for(let v=.7;v<=1.0001;v+=.03)for(let j=0;j<=400;j++){
    const q=probeOrbit(j/400,v);
    close(Math.hypot(q.x,q.h),q.r);
    close(q.x*q.vy-q.h*q.vx,v);
    close((q.vx*q.vx+q.vy*q.vy)/2-1/q.r,v*v/2-1);
    close(q.T**2,4*pi*pi*(q.A*.1)**3*2e-6/(ke*2e-18));
  }
  for(let x=-5;x<=5;x+=.25)for(let h=1;h<=6;h+=.25)for(const z of [-3,-1,0,1,3]){
    const q=pairField(x,h,z),r=Math.hypot(x+4,h),s=Math.hypot(x-4,h);
    close(q.x,ke*1e-5*(3*(x+4)/r**3+z*(x-4)/s**3));
    close(q.h,ke*1e-5*h*(3/r**3+z/s**3));
  }
  for(let j=0;j<360;j++)for(const r of [1,1.5,2,4,6]){
    const q=dipoleView(j,r),f=dipoleView(j,2*r),c=Math.cos(j*pi/180),s=Math.sin(j*pi/180);
    close(q.X*c+q.H*s,2*c);close(q.H*c-q.X*s,s);
    close(Math.hypot(q.X,q.H),Math.sqrt(1+3*c*c));
    assert(f.error<q.error);
    if(j%180===0)close(q.x,2/(1-.25/r**2)**2);
    if(j%180===90)close(q.x,-1/(1+.25/r**2)**1.5);
  }
  // Independently sum many small arc elements and compare to the two integrated parts.
  for(const a of [1,17,42,90,121,160,180])for(const k of [0,1,2])for(const d of [-110,-45,0,55,180]){
    const q=arcField(a,k,d);let x=0,h=0;
    const n=5000;
    for(let i=-n;i<n;i++){
      const angle=(d+a*(i+.5)/n)*pi/180,z=i<0?(k?-1:1):(k===2?-1:1);
      x-=z*Math.cos(angle);h-=z*Math.sin(angle);
    }
    close(x/(2*n),q.x,2e-8);close(h/(2*n),q.h,2e-8);
  }
  for(let i=0;i<=100;i++){
    const h=i/100,peak=annulusField(h,1).peak;
    for(let j=0;j<=200;j++){
      const z=j/100,q=annulusField(h,z);
      if(z)close(annulusField(h,-z).inside,-q.inside);
      if(h&&z)close(q.inside,q.disk-annulusField(0,z/h).disk);
      assert(q.inside>=0&&q.inside<=q.disk+1e-12);
      assert(q.inside<=annulusField(h,peak).inside+1e-12);
    }
  }
  for(let n=-8;n<=8;n++)for(let E=-200;E<=200;E++){
    const q=oilDrop(n,E);
    close((4*pi*q.r**3*860*9.81/3+6*pi*1.8e-5*q.r*q.v)/1e-15,n*e*E*1e18);
    if(n)close(oilDrop(n,q.hover).v,0);
  }
  for(const d of [1,20,58,90,112,150,175])for(const E of [2,4,6])for(let j=0;j<=100;j++){
    const q=freeDipole(d,j/100,E);
    close(q.K+q.U,-5*E*Math.cos(d*pi/180),5e-8);
    close(q.K,.25*q.omega*q.omega);
    if(j%25===0)close(q.theta,d*pi/180*Math.cos(j*pi/50),1e-7);
    assert(q.T>q.T0);
  }
  for(let d=0;d<=360;d++)for(let i=15;i<=100;i++){
    const s=i/100,q=dipoleGradient(d,s),u=Math.cos(d*pi/180);
    close(q.M,-q.fy);
    close(Math.hypot(q.P.fx,q.P.fy),1/(1+s*s/4+s*u));
    close(Math.hypot(q.N.fx,q.N.fy),1/(1+s*s/4-s*u));
    if(d%180===0)close(q.fx,-2*s*u/(1-s*s/4)**2);
  }
}

{
  const {brakingElectron,electronTube,em:{me,e,c}}=model;
  for(const [v,E] of [[5e6,1000],[4e4,50]]){
    const {T,X}=brakingElectron(v,E,0);
    let prev=0;
    for(let j=0;j<=200;j++){
      const t=j*T/100,q=brakingElectron(v,E,t);
      close(q.x/X,q.lost);
      close(q.lost,2*e*E*q.x/(me*v*v));
      assert(q.distance>=prev);prev=q.distance;
      if(j===100)close(q.V,0);
    }
    close(prev/X,2);
  }
  const v=3.9e7,F=e*1e6,px=me*v/Math.sqrt(1-(v/c)**2);
  for(let j=0;j<=600;j++){
    const x=.03*j/600,q=electronTube(x),p=Math.hypot(px,F*q.t);
    close(q.speed/c,p/Math.hypot(me*c,p));
    close(F*q.y/(me*c*c),Math.hypot(1,px/(me*c))-Math.hypot(1,p/(me*c)));
    close(q.Y,-F*q.T*q.T/(2*me));
    const step=1e-7,lo=electronTube(x-step),hi=electronTube(x+step);
    close((hi.y-lo.y)/(2*step),-F*q.t/px);
    close((hi.t-lo.t)*c/(2*step),Math.hypot(me*c,p)/px);
  }
}

{
  const {fluxStrips,fluxBox,cubeFlux,metalLayers,rodFlux,coaxCable,plateFaces,ballCavity,densityFromE,em:{eps}}=model;
  for(let n=1;n<=80;n++)for(const s of [-1,1])for(let j=0;j<=90;j++){
    const q=fluxStrips(n,j/10,s);
    close(q.error,-2*s/n**2);close(q.sum,s*(8-j/5-2/n**2));
  }
  for(let x=-5;x<=5;x+=.25)for(let y=-5;y<=5;y+=.25)for(let z=-5;z<=5;z+=.25){
    const q=fluxBox(x,y,z);
    close(q.flux,8*(x+y+z));close(q.Q,8*(x+y+z)*eps*1e12);
  }
  for(let j=-30;j<=30;j++)if(Math.abs(j)!==10){
    const x=j/10,q=cubeFlux(x,1),m=1e-9/eps;
    const cap=l=>Math.sign(l)*Math.asin(1/(1+l*l))/pi;
    close(q.L,cap(1+x)*m);close(q.R,cap(1-x)*m);
    // Solid angle of the top face from triangles split at a vertical line through the charge.
    const a=t=>Math.atan(t/Math.sqrt(t*t+2));
    close(q.side,(a(1+x)+a(1-x))*m/(2*pi));
    close(q.total,q.L+q.R+4*q.side);
  }
  for(let i=-5;i<=5;i++)for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(const g of [0,1])for(const r of [0,9,10,15,20,22,25,30,35,37,40,60]){
    const q=metalLayers(i,a,b,r,g),w=q.faces;
    close(w[1]+w[2],a);close(w[3]+w[4],b+q.transfer);
    close(w.reduce((s,u)=>s+u),g?0:i+a+b);
    close(q.E*4*pi*eps*(r/100)**2*1e9,w.filter((v,j)=>q.edges[j]<=r).reduce((s,u)=>s+u,0));
  }
  for(const a of [.1,.5,1])for(const r of [.1,.3,.5,.8,1,1.4,1.6])for(const h of [1.1,1.5,1.8,2.4]){
    const q=rodFlux(r,h,a),n=800;
    close(q.E(0)[1]*r/2,q.mid);
    // Simpson's rule on the side and cap, including circular area factors.
    let side=0,cap=0;
    for(let j=0;j<=n;j++){
      const f=j===0||j===n?1:j%2?4:2,t=r*j/n;
      side+=f*q.E(h*j/n)[1]*r;
      cap+=f*t*(1/Math.hypot(t,h-a)-1/Math.hypot(t,h+a));
    }
    close(side*h/(6*a*n),q.side);close(cap*r/(12*a*n),q.cap);
  }
  for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++)for(const r of [0,.8,1,2,3,3.5,4,5.8]){
    const q=coaxCable(i,j,r);
    close(q.s1*.06*pi+q.s2*.08*pi,j);close(q.inner,-i);
    close(q.E*(2*pi*eps*r*1e7),r<1?0:r<3?i:r<4?0:i+j);
  }
  for(let i=-50;i<=50;i+=2)for(let j=-50;j<=50;j+=2)for(let l=-120;l<=120;l+=10){
    const q=plateFaces(i/10,j/10,l);
    close(q.faces[0]+q.faces[1],i/10);close(q.faces[2]+q.faces[3],j/10);
    close(q.faces[1],-q.faces[2]);close(q.L+q.R,2*l);
    const field=j=>q.faces.reduce((s,t,k)=>s+(k<j?t:-t),0)/(2*eps*1e9)+l;
    close(field(1),0);close(field(2),q.G);close(field(3),0);
  }
  for(let d=-6;d<=6;d++)for(let r=0;r<=2.9;r+=.1)for(let k=0;k<360;k+=7){
    const q=ballCavity(d,r,k,26);
    close(q.A[0]+q.B[0],q.sum);close(q.A[1]+q.B[1],0);
    close(Math.hypot(q.x-d,q.z),r);
  }
  for(let n=1;n<=5;n++)for(let r=.1;r<=1;r+=.02)for(let i=1;i<=100;i++){
    const q=densityFromE(n,r,r*i/100);
    assert(q.layer>=q.average-1e-12&&q.layer<=q.local+1e-12);
    close(q.inside,q.average*r**3);close(q.local*3,q.average*(n+2));
    if(i===100)close(q.layer,q.average);
  }
}

{
  // Check the cloud field by numerically accumulating the volume charge from the center.
  for(const type of [0,1]){
    const h=.0001;
    let integral=0;
    for(let j=1;j<=50000;j++){
      const r=(j-.5)*h;
      integral+=h*r*r*(type?4*Math.exp(-2*r):r<1?3:0);
      if(j>=1000&&j%100===0){
        const q=model.shadowBall(j*h,type);
        close(-q.cloud,integral,3e-9);close(q.net,1-integral,3e-9);
        close(q.field*(j*h)**2,1-integral,3e-9);
      }
    }
  }
}

{
  const {barrier24,routeVoltage,zeroSphere,inducedEnergy,diskSlope,voltageStep,electricRecoil,voltWire,logWire,em:{ke,eps}}=model;
  const rad=pi/180;
  for(const z of [-1,1,2])for(let k=1;k<=26;k+=.25)for(let i=0;i<=100;i++){
    const x=i/25,q=barrier24(x,k,z);
    close(q.kinetic+q.potential,k);
    if(k<=12*z){close(q.U(q.limit),k);if(x>q.limit)close(q.kinetic,0);}
    else close(q.reach,x);
  }
  for(let mode=0;mode<4;mode++){
    let prev=routeVoltage(mode,0),work=0;
    for(let i=1;i<=400;i++){
      const q=routeVoltage(mode,i/400);
      work+=(q.Ex+prev.Ex)*(q.x-prev.x)/2+(q.Ey+prev.Ey)*(q.h-prev.h)/2;
      close(10-q.V,work);close(q.W1+q.W2,work);
      if(i===400){close(q.W1,[6,2,5.5,23][mode]);close(work,14);}
      prev=q;
    }
  }
  for(let s=15;s<=60;s++)for(let d=0;d<360;d++){
    const q=zeroSphere(s/10,d);
    close(q.q.V,0);close(q.q.X*Math.sin(d*rad),q.q.Y*Math.cos(d*rad));
    close(1/q.zero**2,(s/10)/(12-q.zero)**2);
  }
  for(let e=-6;e<=6;e+=.25)for(let x=-8;x<=8;x+=.25){
    const q=inducedEnergy(e,x);
    close(q.total-q.min,.5*(e-x)**2);
    close(q.force,(inducedEnergy(e,x-.5).total-inducedEnergy(e,x+.5).total));
  }
  for(let i=-150;i<=150;i++){
    const z=i*.01,q=diskSlope(z,.05);
    close(q.V,Math.hypot(1,z)-Math.abs(z));
    if(z)close(diskSlope(z,1e-5).average,q.E);
    else{assert.equal(q.E,null);close(q.average,0);}
  }
  for(let d=0;d<=360;d++){
    const q=voltageStep(d,.01),u=Math.cos(d*rad),v=Math.sin(d*rad);
    close(q.field,-12*u+v);
    close(q.diff-q.pred,(6*u*u+6*u*v)*1e-4+3*u*u*v*1e-6);
  }
  for(let i=5;i<=50;i++)for(let j=0;j<=200;j++){
    const M=i/10,f=j/200,q=electricRecoil(M,f);
    close(q.v1+M*q.v2,0);close(q.x1+M*q.x2,0);close(q.x2-q.x1,q.u*.05);
    close(q.K1/q.U0,.5e-6*q.v1*q.v1/q.U0);
    close(q.K2/q.U0,.5e-6*M*q.v2*q.v2/q.U0);
    close((q.K1+q.K2+q.U)/q.U0,1);
    if(j>0&&j<200){
      const lo=electricRecoil(M,f-1e-5),hi=electricRecoil(M,f+1e-5);
      close((hi.x1-lo.x1)/(hi.t-lo.t),q.v1,2e-8);
      close((hi.v2-lo.v2)/(hi.t-lo.t),ke*1e-18/(M*1e-6*(q.x2-q.x1)**2),2e-7);
    }
  }
  for(let A=1;A<=5;A+=.2)for(let B=1;B<=5;B+=.2)for(const Q of [1,2.5,6,10]){
    for(const f of [0,.2,.5,.8,1]){
      const q=voltWire(A,B,Q,f);
      close(q.q1+q.q2,Q);close(q.E1*A/100,q.V1);close(q.E2*B/100,q.V2);
      close(q.lost+q.U,.5*ke*Q*Q*1e-7/A);
      if(f===1){close(q.V1,q.V2);close(q.E1/q.E2,B/A);}
    }
  }
  for(let d=-4;d<=4;d+=.25)for(let b=2.5;b<=12;b+=.5)for(let r=0;r<=12;r+=.25){
    const q=logWire(r,b,d);
    close(q.V-logWire(4,b,d).V,2*ke*d*1e-9*Math.log(4/Math.max(r,2)));
    close(q.E*(r*.01)*2*pi*eps*1e9,r<2?0:d);
  }
}

{
  const {axialEnergy,em:{e,ke,me}}=model;
  for(let i=-400;i<=400;i++){
    const y=i/100,t=axialEnergy(y,false);
    close(t.K,1.2+2*ke*50e-6*15e-6*(1/Math.hypot(3,y)-1/5));
    close(axialEnergy(t.turn,false).K,0);
    for(const k of [80,99.5,100,100.5,120]){
      const q=axialEnergy(y*.01,true,k);
      close(q.H*1e26,.5*me*q.v0**2*1e26);
      close(q.U*1e26,2*ke*e*e*1e28/Math.hypot(1,y));
      close(.5*me*q.v*q.v*1e26,Math.max(0,q.H-q.U)*1e26);
      if(k<=100)close(axialEnergy(q.turn,true,k).K*1e26,0);
      else assert.equal(q.turn,null);
    }
  }
}

{
  const {capTransfer,curvedGap,capBridge,plateWork,pullSlab,mixSlab,polarizationPair,em:{eps,e}}=model;
  for(let i=0;i<=200;i++){
    const f=i/200,k=1+5*f,z=f*2-1;
    for(const shape of [0,1,2]){
      const r=5+45*f,d=10,x=curvedGap(shape,r,d,f),h=.00001;
      const u=t=>curvedGap(shape,r,d,t);
      close(u(0).drop,0); close(u(1).drop,12);
      close(x.E,(u(f+h).drop-u(f-h).drop)/(2*h*d),2e-8);
      close(x.E*(r+d*f)**shape,u(0).E*r**shape);
    }
    const t=capTransfer(k,-6,z*9);
    close(t.change,k*(z*9+6)); close(t.number*e*1e6,Math.abs(t.change));
    for(const c of [0,1,4,10]){
      const v=capBridge(k,c);
      close(v.Q[2],0); close(v.Q[3],0); close(v.Q[1]*6,v.U);
      close(v.u[2],(24*(k+6+c)+12*k*c)/((6+c)*(k+6+c)-c*c));
      close(capBridge(3,c).q[4],0);
      close(capBridge(3,c).Q[1],40);
      const m=mixSlab(f,k,1+c);
      close(f*m.E1+(1-f)*m.E2,1);
      close(m.D1*m.E1,m.D2*m.E2);
      close(f*m.D1+(1-f)*m.D2,m.parallel);
      assert(m.parallel>=m.series-1e-12);
    }
    for(const source of [0,1]){
      const d=.001+.004*f,h=1e-8,v=plateWork(d,source),F=x=>plateWork(x,source).pull;
      close(v.pull+v.battery,v.stored);
      close(v.F/(.005*eps*v.E**2),1);
      close((F(d+h)-F(d-h))/(2*h)/v.F,1,3e-9);
      for(const K of [1,1.5,3,6]){
        const a=pullSlab(f,K,source),W=x=>pullSlab(x,K,source).work;
        close((W(f+1e-5)-W(f-1e-5))/2e-6*1e6,a.force*1e6,4e-9);
        close((a.battery-a.work)*1e9,a.stored*1e9);
      }
      let X=0,Y=0;
      for(let i=0;i<28;i++){
        const [x,y]=polarizationPair((i+.5)*pi/14,z,source);
        close(Math.hypot(x,y),source?Math.abs(z):1);
        X+=x;Y+=y;
      }
      close(Y,0);if(!z)close(X,0);else assert(X*z>0);
    }
  }
}

{
  const {countStream,chargeJunction,cutWire,twoSections,spreadingR,localR,driftPulse,pulseHeat,mobilePair,em:{e,me}}=model;
  for(let j=0;j<=200;j++){
    const f=j/200,x=2*f,a=1+3*f,h=1e-5;
    for(let r=1;r<=6;r++)close(countStream(x,r),Array.from({length:r*2},(_,i)=>i).filter(k=>x>=(.5+k)/r-1e-12).length);
    const c=chargeJunction(a,5,-a,12);
    close(c.q,12*(a*2-5));close(c.c+5,a);
    for(const rev of [true,false]){
      const m=cutWire(2*f-1,3,a,rev);
      close(m.surface*m.Jn,m.I);close(m.I,(rev?-1:1)*3*a);
    }
    const t=twoSections(a,x+.5,2,1,1.5,10);
    close(1.5*(t.E1+t.E2),10);close(t.P1+t.P2,10*t.I);close(t.J1*a,t.J2*(x+.5));
    const u=spreadingR(.15,f);
    close(u.E,u.J*40);close(u.R*.02,u.V);
    close((spreadingR(.15,f+h).V-spreadingR(.15,f-h).V)/(2*h*.85),u.E,3e-8);
    const v=4*f+.5,w=localR(v);
    close(w.R,v/w.I);close(w.S,(localR(v+h).I-localR(v-h).I)/(2*h),2e-9);
    for(const T of [5,15,25,50]){
      const k=driftPulse(j,T);
      if(j)close(k.vd*8.49e28*e/k.J,-1);else close(k.J,0);close(k.scale,(1-Math.exp(-j/T))-(j<100?0:1-Math.exp(-(j-100)/T)));
      close((driftPulse(j+h,T).scale-k.scale)/h,k.slope,3e-7);
      close(k.slope,-k.vd*me/(-e*T*1e-15*T)+k.drive/T);
    }
    const q=t=>pulseHeat(t,3,a),b=q(2*x);
    close((q(2*x+h).H-q(2*x-h).H)/(2*h),b.P,2e-8);
    close((q(2*x+h).Q-q(2*x-h).Q)/(2*h),b.i,2e-9);
    close(q(2).H,b.mean*2);close(3*b.rms**2,b.mean);
    const s=mobilePair(x,a,j-100);
    close(s.J,1e19*e*(-x*s.ve+a*s.vh));close(s.sigma*(j-100),s.J);
  }
}

{
  const {cellsOppose,powerFraction,multiSource,batteryArray,meterRange,resistanceReading,rcWork,rcDivider,dc}=model;
  for(let i=0;i<=200;i++){
    const u=i/200,E=3+14*u,R=1+11*u;
    const m=cellsOppose(12,E,R);
    close(m.I,(12-E)/(2+R));close(m.V1-m.V2,R*m.I);close(m.U+m.V,m.heat);
    const p=powerFraction(8*u);
    close(p.P+p.heat,p.i*12);close(p.P/(12*p.i),p.eta);assert(p.P<=p.lim+1e-12);
    for(const state of [0,1]){
      const t=multiSource(E,R,state);
      close(t.V[1],(6+E/4)/(.75+(state?0:1/R)));close(t.I[0]+t.I[1],t.I[2]||0);
      close(t.heat.reduce((a,b)=>a+b),t.source.reduce((a,b)=>a+b));
      const j=meterRange(state,R+1,100*u);
      close(j.Ig,.001*u);close(j.Vs,j.Is*j.Rs);
      if(state){close(j.v,j.Ig*100+j.Vs);close(j.Rm,j.Rs+100);}
      else{close(j.v,j.Ig*100);close((R+1)*u*.001,j.Ig+j.Is);}
      const ra=3*u,rv=100+400*u,M=resistanceReading(state,R,ra,rv);
      const z=state?dc([[0,1,0,6],[1,2,ra],[2,0,R],[1,0,rv]]):dc([[0,1,0,6],[1,2,ra],[2,0,R],[2,0,rv]]);
      close(M.Iv,z.I[3]);close(M.Ir,z.I[2]);close(M.i,z.I[1]);close(M.v,z.V[state?1:2]);
      close(M.reading,state?R+ra:R*rv/(R+rv));
    }
    for(let n=1;n<=5;n++)for(let m=1;m<=4;m++){
      const v=batteryArray(n,m,R);close(v.V,n*(1.5-.5*v.cell));close(v.P+v.heat,1.5*n*m*v.cell);
    }
    for(const Vi of [-10,-4,0,6,10,12,15])for(const f of [0,.05,.5,1,2,4,6]){
      const h=1e-6,q=rcWork(f,Vi,E);
      close(q.delta+q.heat,q.W);close((rcWork(f+h,Vi,E).heat-rcWork(f-h,Vi,E).heat)/(2*h),q.P);
      const v=rcDivider(f,R,E,Vi);
      close(v.feed-v.load,v.I*1000);
      close((rcDivider(f+h,R,E,Vi).V-rcDivider(f-h,R,E,Vi).V)/(2*h)*.2,v.I*1000,2e-9);
    }
  }
}

{
  const {findField,driftOrbit,movingRod,magneticEdge,protonTiming,gradientLoop,motorTurn,magnetSwing,em:{mp,e,c}}=model;
  for(let j=0;j<=150;j++){
    const f=j/150,X=100*f-50,h=1e-6,s=4*f-1;
    for(const a of [-1,1]){
      const shots=findField(X,X/2,3,a<0);
      close(shots[0][2],a*e*1e18*X/2);close(shots[1][2],-a*e*1e18*X);close(shots[0][1],-shots[1][0]);
      const r=t=>driftOrbit(t,s,a),q=r(f);
      for(const [key,v] of [['x',q.vx],['h',q.vy],['vx',a*q.vy],['vy',a*(1-q.vx)]])close((r(f+h)[key]-r(f-h)[key])/(2*turn*h),v,4e-9);
      close(q.K-r(0).K,a*q.h);close(r(f+1).x-q.x,turn);
      const z=movingRod(360*f,X,.3*a);
      close(z.volts,-z.E*z.dy);
      for(const d of [.01,.03,.064,.10,.14]){
        const B=.1+f*.4,u=magneticEdge(1e6,B,d,a<0);
        close(u.x,u.passes?d:0);close(Math.hypot(u.vx,u.vy)/1e6,1);
        close(Math.hypot(u.x,u.h+a*u.r),u.r);close(u.dt*1e6,u.angle*u.r);
        close(u.vy/(1e6*u.x||1),-a/u.r,1e-7);
      }
    }
    const t=protonTiming(1+3999*f);
    close(t.beta*c/(t.r*turn*t.f),1);close(t.fr*turn*20/(t.beta*c),1);
    close(Math.hypot(t.p*c,mp*c*c)/(mp*c*c),t.gamma);close(t.B*e*20/t.p,1);
    const G=4*f-2,I=X/10,m=gradientLoop(G,I);
    close(m.net,.08*G*I);close(m.sideL+m.sideR,m.net);close(m.top+m.bottom,0);
    for(const C of [0,1]){
      const t=360*f,n=motorTurn(t,C);
      close(n.T,-n.dir*n.peak*Math.sin(t*pi/180));
      if(C)assert(n.T>=-1e-12);
      if(!j){
        let W=0;
        for(let k=0;k<36000;k++)W+=motorTurn(k*.01,C).T*turn/36000;
        close(W,n.mean*turn,2e-9);
      }
    }
    for(const A of [5,60,90,140,175]){
      const B=.1+.9*f,s=magnetSwing(f,A,B);
      close(s.K+s.U,s.E,2e-9);
      if(f>0){
        const m=magnetSwing(f-h,A,B),p=magnetSwing(f+h,A,B);
        close((p.theta-m.theta)/(2*h*s.T),s.omega,3e-6);
        close(.02*(p.omega-m.omega)/(2*h*s.T),s.torque,1e-6);
      }
    }
  }
}

// Closed and open current paths.
{
  const {mu0,polygonB,wireField,cancelWire,threePull,boreField,solSlices,uniformPair}=model;
  for(let n=3;n<=50;n++){
    const t=pi/n,q=polygonB(n,3,.6);
    close(q.B/q.circular,Math.sin(t)*Math.tan(t)/t**2,1e-13);
    assert(q.B>q.circular);
  }
  for(let j=-8;j<=8;j++){
    const x=cancelWire(4,j,.06);
    if(j===0||j===-4)assert.equal(x,null);
    else close(wireField(x,0,[[0,0,4],[.06,0,j]]).B,0,1e-18);
    for(let k=-8;k<=8;k++)for(let r=2;r<=6;r++){
      const q=threePull(j,3,k,r/100);
      close(q.x*1e6,15*j);
      close(q.y*1e6,60*k/r);
      close(q.F,Math.hypot(q.x,q.y),1e-18);
    }
  }
  for(let d=-19;d<=19;d++)for(let t=0;t<=360;t++){
    const {B}=boreField(1e4,d/1000,.009*Math.cos(t*pi/180),.009*Math.sin(t*pi/180));
    close(B[0],0,1e-17);close(B[1],mu0*d*5,1e-17);
  }
  for(let z=-.15;z<=.15;z+=.002){
    const q=solSlices(100,.05,.2,z,4096);
    close(q.total/q.exact,1,2e-7);
  }
  for(let k=5;k<=15;k++){
    const d=k/10,h=.001;
    close(uniformPair(d,h),uniformPair(d,-h));
    close(2*uniformPair(d,h)/h**2,3*(d*d-1)/(1+d*d/4)**2,7e-6);
  }
  close(uniformPair(1,.01)/1e-8,-144/125,.0002);
}

// Flux-rule and force-based emfs, RL transients and their energy accounting.
{
  const {frameEmf,sweptRod,arcWorks,ringBands,pulseI,switchedRL,coilBudget,shellEnergy,coupledSeries,mu0}=model;
  for(let j=-10;j<=10;j++)for(let i=1;i<=25;i++){
    const f=t=>frameEmf(.2+t*j/10,.2,j/10,i/25-.7*t,-.7),h=.001;
    close((f(-h).flux-f(h).flux)/(2*h),f(0).emf);
    const g=r=>sweptRod(.5,j,.4,r),r=i*.016;
    close((g(r+h).V-g(r-h).V)/(2*h),g(r).E);
    const q=arcWorks(r,.22,j,i/25);
    close(q.above-q.below,-Math.PI*Math.min(r,.22)**2*j);
    const k=ringBands(100,.02,.03,.03+i*.001,3000);
    close(k.estimate/k.exact,1,1e-8);
    assert(k.inner>k.exact&&k.exact>k.middle);
    const u=switchedRL(.04,i/10,6,j);
    close(u.VL+u.VR,j);
    if(j<0)close(switchedRL(u.cross,i/10,6,j).I,0);
    const shell=shellEnergy(10,.001,.001*(1+i),.001*Math.sqrt(i+1));
    close(shell.left/shell.total,.5);
    for(let s of [-1,1]){
      const p=coupledSeries(.009,i/1000,Math.abs(j/10),s,3);
      assert(p.field>=-1e-15);
      close(p.field,.5*p.base*9+p.mixed);
    }
  }
  for(let n=0;n<=100;n++)for(let V=-3;V<=3;V++){
    const q=pulseI(n,.3,60,V),f=t=>pulseI(t,.3,60,V);
    close(f(n+.01).i-q.i,.0001*q.v);
    close(q.U,.05*q.i*q.i);
  }
  for(let t=0;t<=.30;t+=.0002)for(let hold of [.02,.07,.16]){
    const f=u=>coilBudget(u,hold,.3,6,12,12),q=f(t);
    close(q.heat+q.later+q.U,q.work);
    if(Math.abs(t-hold)>1e-6){
      const a=f(t+1e-6),b=f(t-1e-6);
      close(((a.later-b.later)+(a.heat-b.heat))/2e-6,q.rate,5e-8);
      close((a.work-b.work)/2e-6,t<hold?12*q.I:0,5e-8);
    }
  }
}

// The LC state must agree with both initial data, including all four quadrants.
{
  const {lcStart,ringEstimate,rlSine}=model;
  for(let q=-20;q<=20;q++) for(let i=-100;i<=100;i+=5){
    const f=t=>lcStart(q/1e6,i/1e3,.01,4e-6,t);
    const a=f(0);
    close(a.q*1e6,q);close(a.i*1e3,i);
    for(let j=0;j<=20;j++){
      const u=f(j*a.T/20);
      close((u.UE+u.UB)*1e6,1e6*a.U);
      close(u.i/5000,-a.q*Math.sin(j*pi/10)+a.i/5000*Math.cos(j*pi/10),1e-15);
    }
  }
  for(let k=1;k<=6;k++)for(let r=0;r<20;r++){
    const a=ringEstimate(.01,4e-6,r/2,k);
    close(a.peak.i,0);close(a.R,r/2);
    close(a.peak.U/a.at(0).U,a.ratio**2);
  }
  for(let d=-180;d<=180;d+=5)for(let R=5;R<=50;R+=5){
    const f=t=>rlSine(t,10,R,.25,200,d*pi/180);
    close(f(0).i,0);
    for(let j=0;j<90;j++){
      const t=j*.001,h=1e-7,q=f(t);
      close(q.v,R*q.i+.25*(f(t+h).i-f(t-h).i)/(2*h),1e-8);
    }
  }
}

{
  const {loopTrace,componentPeaks,waveRms}=model;
  for(let u=.2;u<=5;u+=.025)for(let R=5;R<=101;R+=5){
    const v=loopTrace(0,u,R),r=componentPeaks(50/R).response(u);
    close(r.c,v.VC/10);close(r.r,v.VR/10);close(r.l,v.VL/10);
    for(let k=0;k<=72;k++){
      const q=loopTrace(k*pi/36,u,R);
      close(q.r+q.l+q.c,q.source);
      close(q.r,R*q.i);
    }
  }
  for(let i=10;i<=100;i++){
    const f=componentPeaks(i/20);
    for(let u=.1;u<15;u+=.01){
      const q=f.response(u);
      assert(q.r<=1+1e-12);
      assert(q.c<=(f.c?f.response(f.c).c:1)+1e-12);
      assert(q.l<=(f.l?f.response(f.l).l:1)+1e-12);
    }
  }
  for(let j=0;j<=3;j++)for(let dc=-1;dc<=1;dc+=.25)for(let k=1;k<=19;k++){
    const q=waveRms(j,2,dc,k/20),N=8000;
    let mean=0,sq=0;
    for(let m=0;m<N;m++){const v=q.at((m+.5)/N);mean+=v/N;sq+=v*v/N;}
    close(q.mean,mean);close(q.rms**2,sq,1e-7);
  }
}

{
  const {shuntPF,fluxDemand}=model;
  for(let i=0;i<=60;i++){
    const lag=i/10,k=shuntPF(0,lag),m=shuntPF(k.C0,lag);
    close(m.phi,0);close(m.I,4);close(k.I,k.load);
    for(let j=0;j<=150;j++){
      const q=shuntPF(j*1e-6,lag);
      close(120*q.I*q.pf,q.watts);close(q.I*Math.sin(q.phi),lag-q.cap);
      assert(q.I>=m.I);
    }
  }
  for(let V=30;V<=150;V+=10)for(let f=30;f<=120;f+=5)for(let N=200;N<=800;N+=20){
    const A=.001,h=1e-5,F=u=>fluxDemand(V,f,N,A,u);
    for(let j=0;j<=10;j++){
      const d=j*pi/5;
      close(F(d).v,(F(d+h).B-F(d-h).B)/(2*h)*A*N*turn*f,3e-8);
    }
  }
}

{
  for(let i=0;i<=2094;i++){
    const q=model.cycleWatt(i*1e-6);
    close(q.input,q.r+q.c+q.l);
    assert(q.r>=0);
    assert(Math.min(q.c,q.l,q.input)>=-60&&Math.max(q.c,q.l,q.r,q.input)<=80);
  }
  close(model.cycleWatt(.000442).input,41.394,.0005);
}

{
  const {fluxTube,diskRate,gapFlow,planetDip,em:{eps},mu0}=model;
  for(let n=-30;n<=30;n++)for(let r=1;r<=5;r+=.25)for(let h=3;h<=10;h+=.5){
    const u=fluxTube(r*.01,h*.01,.004,n/1000);
    close(u.top+u.bottom+u.wall,0,1e-17);close(u.at(.01*r,.02)[0],u.radial);
    const dx=1e-4;
    close(2*(u.at(dx,0)[0]-u.at(-dx,0)[0])/(2*dx)+(u.at(0,dx)[1]-u.at(0,-dx)[1])/(2*dx),0);
  }
  for(let j=0;j<=100;j++){
    const F=r=>diskRate(r,.05,2e11,j/100),peak=F(F(0).rmax).B;
    for(let m=0;m<=200;m++){
      const r=m/2000,a=Math.min(.05,r),q=F(r),W=x=>F(x).local*turn*x;
      close(q.Id,eps*a/6*(W(0)+4*W(a/2)+W(a)));
      close(q.B*turn*r,mu0*q.Id,1e-18);
      assert(q.B<=peak+1e-20);
    }
  }
  for(let j=10;j<=50;j++)for(let n=0;n<=40;n++){
    let P=0;
    for(let m=0;m<100;m++){
      const q=gapFlow(turn*m/100,j/10,n*5e-6);
      close(q.dis,q.slope*j*1e-10);close(q.wire,q.free+q.pol+q.vac);
      assert(Math.abs(q.wire)<=q.peak+1e-15);P+=q.v*q.wire/100;
    }
    close(P,gapFlow(0,j/10,n*5e-6).avg);
  }
  for(let lat=-90;lat<=90;lat++)for(let h=0;h<=3000;h+=50){
    const t=lat*pi/180,q=planetDip(t,(6370+h)*1000);
    close(q.B/q.A,Math.sqrt(1+3*Math.sin(t)**2));close(Math.cos(q.dip),q.horiz/q.B);
    close(Math.sin(q.dip),q.down/q.B);close(q.A/planetDip(0).A,(6370/(6370+h))**3);
  }
}

{
  const {levelPair,liftField,multiMoment,hysteresisWork,em:{muB}}=model;
  for(let j=0;j<=200;j++)for(let m=-2;m<=2;m++)for(const s of [-.5,.5]){
    const q=levelPair(j/100,m,s);
    close(q.U/muB,(m+2*s)*j/100);
    close((q.orbU+q.spinU)/muB,q.U/muB);
    assert.equal(q.states.length,j?(Math.abs(m+2*s)<=1?2:1):10);
  }
  for(let i=100;i<=150;i++)for(let G=80;G<=120;G++){
    const f=z=>liftField(z,i/10,G),b=f(0).balance;
    close(f(b).a,0);assert(f(b-.0001).a>0&&f(b+.0001).a<0);
    for(let z=-.02;z<=.02;z+=.0005){
      const h=1e-5;
      close((f(z-h).energy-f(z+h).energy)/(2*h),f(z).a);
      assert(f(z).energy>=f(b).energy-1e-13);
    }
  }
  for(let n=2;n<=7;n++){
    const F=x=>multiMoment(n,x),h=1e-5;
    close(F(0).slope,(F(h).mean-F(-h).mean)/(2*h));
    let last=-1;
    for(let j=-400;j<=400;j++){
      const x=j/100,v=F(x);close(v.probs.reduce((a,b)=>a+b),1);
      close(v.mean,-F(-x).mean);assert(v.mean>=last&&v.mean<=1);last=v.mean;
      if(n===2)close(v.mean,Math.tanh(x));
      if(n===3)close(v.mean,2*Math.sinh(x)/(2*Math.cosh(x)+1));
    }
  }
  let last=-1;
  for(let j=0;j<=65;j++){
    const {at,loss}=hysteresisWork(.01*j);
    assert(loss>=0&&loss>last);last=loss;
    let u=at(0),J=0;
    for(let k=1;k<=8192;k++){
      const v=at(k/8192);J+=(u.H+v.H)/2*(v.B-u.B);u=v;
    }
    close(loss,J,.00016);close(at(0).B,at(1).B);close(at(0).H,at(1).H);
  }
}

{
  const {rimFraction,simpson}=model;
  for(let k=0;k<3;k++)for(let i=0;i<=300;i++){
    const u=i/100;
    const val=simpson(x=>[2*x,1,6*x*(1-x)][k],0,Math.min(u,1),12);
    close(rimFraction(u,k),val);
    if(u>1)close(rimFraction(u,k)/u,1/u);
  }
}

{
  const {waveStrip,waveReturn,em:{c},mu0,lightSlant,polEllipse}=model;
  for(let i=1;i<=100;i++)for(let n=0;n<150;n++){
    const x=i/100,t=n/150,F=u=>waveStrip(u,x),v=F(t),h=1e-6;
    close(v.circ,-v.dFlux);close(v.circ/v.area,v.average);
    close((F(t-h).flux-F(t+h).flux)*c/(2*h*1.2),v.circ,1e-8);
  }
  for(let j=0;j<=10;j++)for(let n=0;n<=100;n++){
    const r=j/10,x=n/100;
    let S=0;
    for(let m=0;m<128;m++){
      const t=m/128,q=waveReturn(x,t,r),F=(x,t)=>waveReturn(x,t,r),h=1e-5,U=q=>c*(q.electric+q.magnetic);
      S+=q.S/128;
      close((q.forward*q.forward-q.backward*q.backward)/(mu0*c),q.S);
      close((F(x+h,t).S-F(x-h,t).S)/(2*h),(U(F(x,t-h))-U(F(x,t+h)))/(2*h),3e-8);
    }
    close(S,waveReturn(x,0,r).mean);
  }
  for(let d=0;d<90;d++)for(let m=0;m<=100;m++){
    const t=d*pi/180,r=m/100,q=lightSlant(t,r);
    close(c*q.Fx+q.P*r*(-Math.cos(t)),q.P*Math.cos(t));
    close(c*q.Fy+q.P*r*Math.sin(t),q.P*Math.sin(t));
    close(q.p*.01,q.Fx,1e-18);
  }
  for(let n=0;n<=10;n++)for(let j=-12;j<=12;j++)for(let l=0;l<=18;l++){
    const F=t=>polEllipse(t,n/10,j*pi/12,l*pi/18);let U=0,V=0;
    for(let k=0;k<64;k++){
      const q=F(k*turn/64);
      U+=q.x**2+q.y**2;V+=q.projection**2;
    }
    close(V/U,F(0).ratio);
  }
}

{
  const {prismTurn,windowRay,evanescent,glarePass}=model;
  for(let d=45;d<=65;d+=.5)for(let m=135;m<=168;m++){
    const A=d*pi/180,n=m/100,F=t=>prismTurn(n,A,t),s=F(0).symmetric,mid=F(s);
    close(mid.r1,A/2);close(mid.e,s);close(mid.dev,mid.minimum);
    for(let j=0;j<=170;j++){
      const i=j*pi/360,q=F(i);
      close(n*Math.sin(q.r1),Math.sin(i));close(q.r1+q.r2,A);
      if(q.tir){assert(i<=q.limit);continue;}
      close(n*Math.sin(q.r2),Math.sin(q.e));
      assert(q.dev+1e-12>=q.minimum);
      close(F(q.e).e,i,1e-7);
    }
  }
  for(let m=120;m<=200;m++)for(let j=0;j<=890;j++){
    const n=m/100,d=j*pi/1800,q=windowRay(2,n,d),g=glarePass(d,n,.36);
    close(q.reach,2/Math.sqrt(n*n-1));close(q.distance,Math.hypot(2,q.x),1e-8);
    if(Math.abs(q.x-q.reach)>1e-7)assert.equal(q.x>q.reach,q.tir);
    close(g.pass+glarePass(d,n,.36+pi/2).pass,g.R);
    close(glarePass(Math.atan(n),n,pi/2).pass,0,1e-13);
    assert(g.degree>=-1e-12&&g.degree<=1);
  }
  for(let j=419;j<=800;j++)for(let l=400;l<=750;l+=5){
    const F=z=>evanescent(1.5,1,j*pi/1800,l,z),q=F(0);
    close(q.k*q.k-q.decay**2,(turn/l)**2,1e-15);
    close(F(q.depth).amplitude,1/Math.E);
  }
}

{for(let n=1;n<=12;n++)close(model.chainTurn(n).I,Math.cos(pi/(2*n))**(2*n)); const fit=model.ptolemy(); close(fit.n,1.3133,5e-5);close(fit.avg,1.304,.0005);close(fit.xy,3.045,5e-5);close(fit.xx,2.3186,5e-5);}

// Finite mirrors, refracted rays, focusing, and pupil clipping.
{
  for(let e=160;e<=175;e++)for(let s=50;s<120;s+=5)for(let d=10;d<=100;d+=5){
    let visible=0;
    for(let z=.5;z<180;z++)if(s<(e+z)/2&&(e+z)/2<s+d)visible++;
    close(model.mirrorReach(e,s,d).length,visible);
  }
  for(let k=4;k<=40;k++)for(let f=6;f<=20;f++){
    if(k===f)continue;
    const h=1e-5;
    close(model.mirrorDrift(k,f).slope,(model.gaussianImage(k+h,f).i-model.gaussianImage(k-h,f).i)/(2*h),5e-7);
  }
  for(let n of [1,1.2,1.33,1.7,1.8])for(let u=1;u<=58;u++){
    const a=u*pi/180,r=model.apparentRay(n,u);
    if(r.tir)assert(n*Math.sin(a)>1);
    else {close(n*Math.sin(a),Math.sin(r.v));close(100*Math.tan(a)/Math.tan(r.v),r.A);}
  }
  for(let D=60;D<=100;D++)for(let f=10;f<=25;f+=.5){
    const roots=model.screenBlur(20,D,f,1).roots;
    close(roots.length,D<4*f?0:D===4*f?1:2);
    for(let t of roots){close(model.gaussianImage(t,f).i,D-t);close(model.screenBlur(t,D,f,1.6).blur,0);}
  }
  for(let F=40;F<=120;F++)for(let E=1;E<=6;E++){
    const q=model.exitPupil(F,E,90,5),r=model.gaussianImage(F+E,E);
    close(q.eye,r.i);close(q.De,-r.m*90);close(q.effective,Math.min(90,5*F/E));
  }
  for(let d=0;d<=.061;d+=.001)for(let A=-5;A<=10;A++)for(let B=-5;B<=10;B++){
    const q=model.twoPowers(A,B,d);
    const r=model.doubleSurface(Infinity,1,1.5,.5/A,-.5/B,d);
    if(Number.isFinite(q.back))close(q.back,r.i,1e-6);
    else assert(!Number.isFinite(r.i));
  }
}

// Interference, phasor sums, detector integration and dispersion.
{
  for(let i=0;i<=20;i++){
    const n=1.33+.001*i;
    const q=model.rainbowArc(.8,n),best=model.rainbowArc(q.peak,n).alpha;
    for(let k=0;k<=100;k++) {
      const {A,B,C,alpha,j}=model.rainbowArc(k/100,n);
      assert(alpha<=best+1e-10);
      close(Math.hypot(Math.cos(B)-Math.cos(A),Math.sin(B)-Math.sin(A)),2*Math.cos(j));
      close(Math.hypot(Math.cos(C)-Math.cos(B),Math.sin(C)-Math.sin(B)),2*Math.cos(j));
      close(n*Math.sin(j),k/100);
    }
  }
  close(model.fringeDelay(500,1.55,550,.2,1).I,0);
  close(model.fringeDelay(1000,1.55,550,.2,1).shift,2.75);
  for(let i=0;i<=30;i++)for(let p=0;p<=10;p++){
    const r=i/10,k=p/10,q=model.shutterFringe(r,k);
    let sum=0;
    for(let l=0;l<4000;l++)sum+=Math.cos(pi*(k+r*(l+.5)/4000))**2;
    close(q.I,sum/4000,1e-7);
  }
  for(let n=4;n<=28;n++)for(let R=0;R<=2;R+=.25){
    let mean=0;
    for(let i=0;i<100;i++)mean+=model.grainField(n,R,i/100).I/100;
    close(mean,1);close(model.grainField(n,0,0).I,n);
  }
  for(let n=1.1;n<=3;n+=.1)for(let i=0;i<=100;i++){
    const z=i/100,q=model.filmSum(n,z,24);
    close(q.finite,q.R);close(q.R,model.filmOpt(2*n,z,n).R);
  }
  for(let i=0;i<=600;i++) {
    const q=model.doubleLine(i,.589,.5896);
    close(q.I,(Math.cos(pi*i*2/.589)**2+Math.cos(pi*i*2/.5896)**2)/2);
    close(model.doubleLine(q.K/2,.589,.5896).V,0);
  }
}

// Diffraction curves, aperture power, detector readings and order ranges.
{
  for(let k=0;k<=100;k++){
    const x=k/10-5,fs=model.fresnelSlit(x,0,240);
    close(fs.I,fs.far,3e-8);
    for(let F of [1,5,10,15]){
      const f=model.fresnelSlit(x,F);
      close(f.I,model.fresnelSlit(-x,F).I);close(f.I,model.fresnelSlit(x,F,384).I,1e-5);
    }
    for(let r of [1,2,3,4,6]){
      close(model.unequalAperture(x,r,1).I,Math.cos(pi*x)**2*model.sinc(pi*x/r)**2);
      close(model.unequalAperture(x,r,0).I,model.sinc(pi*x/r)**2);
    }
  }
  for(let d of [.4,.5,1,1.7,2]){
    const k=model.slitPower(d,1/d);close(k.inWindow/k.total,.90282333358028,1e-8);
    close(model.slitPower(d,0).I,d*d);
  }
  for(let x of [0,.25,.5,1,1.75,2.5,3]){
    const cells=model.scanPixels(x,.3,.5);
    for(let j=0;j<cells.length;j++)close(cells[j].I,cells[cells.length-1-j].I);
  }
  const lines=model.orderOverlap(2000,Math.asin(.6)*180/pi);
  close(lines[0][1],600);close(lines[1][1],400);
  for(let [d,W,m] of [[600,8.3,3],[600,8.4,2],[700,8.3,2]]){
    const f=model.gratingDesign(d,W,500,.05);close(f.info.find(k=>k.works).m,m);
  }
  for(let d of [.12,.16,.2,.25,.32])for(let l of [.1,.118,.154,.192,.2]){
    for(let peak of model.planesTrace(l,d,20,0).peaks){
      const q=model.planesTrace(l,d,20,peak.turn);close(q.u,peak.m);close(q.I,1);
    }
  }
}

// Compare independent spacetime measurements, rapidity and photon invariants.
{
  for(let i=-90;i<=90;i+=1){
    const v=i/100,k=model.passingClocks(v,3.4);
    close(model.boostEvent(v,k.front,3.4).t,k.F);close(model.boostEvent(v,k.back,3.4).t,k.R);
    for(let t=0;t<=2;t++){
      const q=model.echoTimes(v,t);
      close(q.x,2+v*q.hit);close(q.back-q.hit,q.hit-t);
    }
    close((model.echoTimes(v,1).back-model.echoTimes(v,0).back)*model.relShift(v).echo,1);
    for(let h=-7;h<=7;h++){
      const u=h/10;
      let last=v;
      for(let j=0;j<=8;j++){
        const z=model.boostChain(v,u,j);close(z.beta,last);
        close(z.p/z.gamma,z.beta);last=model.addSpeed(last,u);
      }
    }
    if(v<=0)continue;
    for(let L of [2,3,4,5,6])for(let A of [2,3,4,5,6]){
      const r=model.gatePair(v,L,A);
      close(r.T,(r.Lship-L)/v);close(r.X,L);
    }
    for(let j=0;j<=80;j++){
      const s=j/10,q=model.pathClock(v,s),z=model.boostEvent(s<=4?v:-v,q.x,s-q.earth);
      close(z.t,0);close(s-q.send,q.x);
    }
  }
  for(let i=0;i<=180;i++)for(let E of [.2,.5,1,2.4,3])for(let F of [.2,.5,1,2.4,3]){
    const q=model.lightSystem(E,F,i);close(q.M*q.M+q.P*q.P,q.E*q.E);
  }
}

// Check photon statistics, spectral densities, transport and threshold limits.
{
  for(let d=0;d<=120;d++){
    const mu=d/10,{p,any,sigma}=model.countLaw(mu,96);
    close(p.reduce((a,b)=>a+b,0),1);close(p.reduce((a,b,j)=>a+b*j,0),mu);
    close(p.reduce((a,b,j)=>a+b*(j-mu)**2,0),sigma*sigma);close(any,1-p[0]);
  }
  for(let u=1;u<=10;u+=.25){
    const q=model.stopFit(u,0,0);close(q.h/model.em.h,1);close(q.phi,2.3);
    for(const z of [-50,-30,0,10,40])close(model.stopFit(u,z,z).phi,2.3-z/1000);
  }
  for(let T of [300,5800,9000])for(let z=.4;z<3.5;z+=.1){
    const q=model.planckAxis(T,z);
    const freq=2*pi*model.em.h*q.f**3/model.em.c**2/Math.expm1(model.em.h*q.f/(model.em.kB*T));
    close(q.q/freq,1);
    close(model.planckAxis(T,1).L,1);
    close(model.planckAxis(T,model.em.c/q.fPeak/q.peak).F,1);
  }
  for(let k of [3,5,8])for(let d of [.3,.8,1])for(let t=0;t<=8;t+=.08)for(let x=-4;x<=8;x+=.4){
    const q=model.groupPair(k,d,x,t),phase=z=>z*x-model.em.hbar*1e3*z*z*t/(2*model.qm.Me);
    const re=(Math.cos(phase(k+d))+Math.cos(phase(k-d)))/2,im=(Math.sin(phase(k+d))+Math.sin(phase(k-d)))/2;
    close(q.real,re);close(q.rho,re*re+im*im);
  }
  for(let t=0;t<=12;t+=.05)for(const u of [.25,.55,.8]){
    const h=1e-4,q=model.packetFlow(t,u);
    close(q.slope,(model.packetFlow(t+h,u).mass-model.packetFlow(t-h,u).mass)/(2*h),5e-9);
  }
  for(let b=-2;b<=2;b+=.125)for(let z=0;z<2;z+=.04){
    const q=model.focusPacket(b,z),r=model.freeGaussian(.6,b,model.freeGaussian(.6).tau0*z);
    close(q.width,r.dx/.6);close(q.product,r.product);close(q.product**2-q.cov**2,.25);
    close(model.focusPacket(b,q.where).product,.5);
  }
  for(let u=-200;u<=200;u++)close(model.stepBudget(u/100).flow,model.qmStep(1,u/100).T);
  for(let L=.1;L<1.6;L+=.1)for(let U=.5;U<=3;U+=.1){
    close(model.barrierFull(U,U,L),model.qmBarrier(U,U,L).T);
    for(const s of [-1,1])close(model.barrierFull(U+s*1e-10,U,L),model.barrierFull(U,U,L),1e-8);
    for(let m=1;m<=3;m++)close(model.barrierFull(U+(m*pi/(model.qmK(1)*L))**2,U,L),1);
  }
}

{
  const {dipoleBox,boxPressure,boxMode,boxSpread,simpson,wallLevel,boxPair,isotopeLine,em:{e},qm:{Me,Mp}}=model;
  for(let n=1;n<=12;n++){
    const q=boxMode(n),v=boxSpread(n);
    close(simpson(t=>(t-.5)**2*q.rho(t),0,1,8192),v.dx**2);
    assert(v.product>.5);
    for(let d=1;d<=6;d++){
      const r=dipoleBox(n,n+d);
      close(r.F(1),r.total);
      close(simpson(r.f,0,1,4096),r.total);
      for(let j=0;j<=1000;j++)assert(Math.abs(r.F(j/1000))<=.3);
    }
    for(const L of [.5,.66,1,1.5,2.5]){
      const q=boxPressure(n,L),d=.00001;
      close((boxPressure(n,L-d).E-boxPressure(n,L+d).E)*e*1e18/(2*d)/q.F,1,1e-8);
    }
  }
  for(let j=1;j<=200;j++){
    const U=j/10,d=1e-5,q=wallLevel(U);
    close((wallLevel(U+d).E-wallLevel(U-d).E)/(2*d),q.outside,1e-8);
  }
  for(let i=0;i<=10;i++)for(let j=0;j<8;j++){
    let p=0,p0=0;
    for(let m=0;m<64;m++)for(let n=0;n<64;n++){
      const r=boxPair(m/64,n/64,.1*i,pi*j/4);
      assert(r.rho>=0&&r.rho<5);
      p+=r.rho;
      p0+=r.diag;
    }
    close(p/4096,1);
    close(p0/4096,1);
  }
  for(let j=1;j<=4;j++)for(let d=1;d<=8;d++)for(const r of [1,1.5,2,3,4]){
    const q=isotopeLine(j+d,j,r);
    close(q.shift/(1000*q.fixed.l),Me/Mp*(1/r-1));
  }
}

{
  const {atomic:{muB,mup},em:{e,h},orbitalSplit,silverProfile,rotatingSpin,spinPartitions,coreWeights,hydroCdf,braggPair,xray,gainComb}=model;
  for(let l=1;l<=4;l++)for(let m=-l;m<l;m++){
    const E=orbitalSplit(l,m,1.5);
    close(E.E,muB*m*1.5/e*1e6);
    close(orbitalSplit(l,m+1,1.5).E-E.E,E.gap);
  }
  for(const G of [0,550,1500])for(const f of [0,.2,.3]){
    const q=silverProfile(G,470,f,.1);
    for(let j=0;j<40;j++)close(q.F(j/20),q.F(-j/20));
    close(q.parts[0].d*(1-f)**2,q.d);
  }
  for(const B of [3,11.5,40]){
    const r=rotatingSpin(B,0,0);
    close(r.f,2*mup*B*1e-6/h);
    close(rotatingSpin(B,0,r.tpi).P,1);
    close(rotatingSpin(B,0,r.tpi*2).P,0);
    for(let j=0;j<201;j++){
      const q=rotatingSpin(B,j*13-1400,j/40);
      close(q.x**2+q.y**2+q.z**2,1);
      close((1-q.z)/2,q.P);
      assert(q.P<=q.maxP+1e-12);
    }
  }
  for(let k=1;k<=7;k+=2)for(let n=0;n<=2*k;n++){
    const q=spinPartitions(k,n);
    close(q.terms.reduce((s,t)=>s+t.count,0),q.count);
    close(q.terms.reduce((s,t)=>s+t.z*t.count,0),0);
  }
  for(const R of [.01,.5,1,2,4])close(coreWeights(1,0,R),hydroCdf(R),2e-7);
  for(let j=0;j<4;j++)for(let d=60;d<=360;d+=3)for(let m=1;m<=4;m++){
    const r=braggPair(j,d,m),q=xray(j,95);
    for(const [u,l] of [[r.A,q.la],[r.B,q.lb]])if(u===null)assert(m*l>2*d);else close(2*d*Math.sin(u*pi/180),m*l);
  }
  for(const L of [3,10,25,50])for(const n of [1,1.5,2])for(const B of [.5,2,6])for(let j=0;j<25;j++){
    const off=j/25-.5,t=.15+j/32,q=gainComb(L,n,B,t,off),span=.5*B*Math.sqrt(-Math.log(t)/Math.LN2);
    close(q.count,Math.ceil(span/q.spacing-off)+Math.ceil(span/q.spacing+off)-1);
  }
}

{
  const {fermiPressure,edgeBalance,pairedHall,barrierCap,photoLoad,em:{e}}=model;
  for(let j=0;j<50;j++){
    const v=.5+j*.03,n=1e28+j*1e27,q=fermiPressure(v,n),h=1e-5;
    close((fermiPressure(v-h,n).U-fermiPressure(v+h,n).U)/(2*h*q.P),1,1e-8);
    for(const r of [.25,1,2,4]){
      const z=edgeBalance(.4+.02*j,200+j*16,r),t=edgeBalance(.4+.02*j,200+j*16,1/r);
      close(z.n(z.mu)/z.p(z.mu),1);
      close(z.mu+t.mu,.4+.02*j);
    }
  }
  for(const n of [1e18,1e20,1e22]){
    close(pairedHall(n,0,.14,.06).h*e*n,-1);
    close(pairedHall(0,n,.14,.06).h*e*n,1);
    close(pairedHall(n,n,.04,.04).h,0);
  }
  for(const A of [1e21,4e21,1e22])for(const D of [1e21,4e21,1e22])for(let j=0;j<=30;j++){
    const v=j/10,{q,C}=barrierCap(v,A,D),h=1e-5;
    close((barrierCap(v+h,A,D).q.Q-barrierCap(v-h,A,D).q.Q)/(2*h*C),1,2e-8);
    close((barrierCap(0,A,D).C/C)**2,1+v/q.V0);
  }
  for(const i of [.001,.005,.02])for(const j of [1e-9,1e-8,2e-8])for(let R=5;R<=500;R+=5){
    const q=photoLoad(i,j,300,R);
    close(q.I(q.V)*R,q.V);
    close(q.I(q.oc),0);
    assert(q.P<=q.best+1e-14);
    close(photoLoad(i,j,300,q.Ropt).P,q.best);
  }
}

{
  const {rutherford,simpson,scatteringRing,isotopeMix,countingNoise,excitedAlpha,kurie,isochron,materialMean,coreModes}=model;
  for(let a=15;a<=165;a+=5)for(const w of [1,5,10,20,25]){
    const q=scatteringRing(pi*a/180,pi*w/180);
    close(simpson(u=>2*pi*Math.sin(u)*rutherford(u).sigma,q.l,q.h,2048)/q.area,1,2e-9);
    close(q.solid,simpson(u=>2*pi*Math.sin(u),q.l,q.h,50));
  }
  for(let j=0;j<=100;j++){
    const q=isotopeMix(j/100);
    close(1/(q.weight/22+(1-q.weight)/20),q.mean);
    const c=countingNoise(10,1+j,150,.25);
    close(c.best**2,(Math.sqrt(11+j)+Math.sqrt(1+j))**2/150);
    assert(c.best<=c.err);
    const u=excitedAlpha(150,6,1+j/100);
    close(u.high.K1+u.high.K2,6);
    close(u.low.K1+u.low.K2,5-j/100);
    close(kurie(j/100,1,0).F,1-j/100);
    for(const b of [.1,.5,1]){
      const t=.1+j*.02,v=isochron(t,.23,b,0);
      close(v.fitAge,t);close(v.intercept,.23);
      close(v.slope,v.m);
    }
    const f=.05+.009*j,d=materialMean(60,f,.4);
    close(f*d.a+(1-f)*d.b,60);
  }
  for(let j=2;j<=8;j+=2){
    const a=coreModes(j,.3);
    close(a.rot-coreModes(j-2,.3).rot,a.gap);
  }
}

{
  const {weightedBinding,integratedHeat,decayHeat,isotopeFit,pairK,starWalk,energyStore,simpson}=model;
  for(let j=0;j<=100;j++){
    const u=j/100,q=weightedBinding(u,8.3,7.9);
    close(q.Q,2*(j*8.3+(100-j)*7.9)-200*7.7);
    const t=3.4*u,z=integratedHeat(t,u);
    close(z.a.E+z.b.E,simpson(v=>decayHeat(v,u).heat,0,t,512));
    const y=isotopeFit(u,0);
    close(y.fit,u);close(y.agreement,0);
    const v=isotopeFit(u,.02);
    close(v.d.reduce((s,t,i)=>s+t*v.res[i],0),0);
    const p=pairK(u,.67,j);
    close(p.cm+p.rel,p.total);
    for(const d of [.75,1.25,3.75]){
      const t=j*.08,P=2.3,h=1e-6,q=energyStore(P,d,1.4,t);
      close(q.U+q.escaped,P*Math.min(t,d));
      if(t>0&&Math.abs(t-d)>1e-6)close((energyStore(P,d,1.4,t+h).U-energyStore(P,d,1.4,t-h).U)/(2*h),q.Pin-q.loss,1e-8);
    }
  }
  let r2=0;
  for(let j=1;j<=2000;j++){
    const {points,r}=starWalk(100,j);
    for(let k=0;k<100;k++)close(Math.hypot(...points[k+1].map((x,i)=>x-points[k][i])),1);
    r2+=r*r;
  }
  close(r2/2000,100,7);
}

{
  for(let a=10;a<=180;a+=5)for(let b=10;b<=180;b+=5)for(let d=0;d<=180;d++){
    const q=model.photonPair(a,b,d);
    close(q.W*q.W-q.x*q.x-q.z*q.z,q.M*q.M);
    close(q.K+q.M,a+b);
    close(q.beta**2+(q.M/q.W)**2,1);
    assert(q.K>=-1e-10&&q.beta<=1+1e-10&&q.M>=0);
  }
  close(model.photonPair(90,67.5,120).M,135);
  for(let i=0;i<3;i++)for(let a=0;a<2;a++){
    const {rows,totals}=model.leptonCascade(i,a);
    assert.equal(rows.length,2**i);
    close(totals[0],a?-1:1);close(totals[1],0);close(totals[2],0);
  }
  for(let i=0;i<4;i++){
    const terms=model.colorTerms(i);
    close(new Set(terms.map(r=>r.end)).size,6);
    for(const {start,end,from,to} of terms){
      close(to,i?-from:from);close([...start].filter((x,j)=>x!==end[j]).length,i?2:0);
    }
  }
  for(let k=-1;k<=1;k++)for(let n=0;n<=160;n++){
    const x=n/100, S=t=>model.transverseScale(t,k),h=.0002;
    close((S(x+h)+S(x-h)-2*S(x))/h**2,-k*S(x),5e-8);
    close(S(0),0);close(S(1e-5)*1e5,1);
  }
}

console.log(checked, 'numerical comparisons passed');
