'use strict';

(() => {
  const {place,frame,plot,line,path,arrow,dot,label,samples,ink,gold,blue,mint,foreground,soft,grid,dash}=APSolutionFigures;
  const {sqrt,sin,cos,hypot,PI}=Math;
  const source=(x,y,sign)=>dot(x,y,11,'var(--fig-object)',sign==='+'?gold:blue)+label(x,y+5,sign,'middle',sign==='+'?gold:blue,16);
  const origin=(x,y)=>dot(x,y,3.8,foreground);

  place('f10.1-1',0,()=>frame(
    line(72,25,72,195,grid,dash)+line(42,110,318,110,grid,dash)
      +line(72,35,204,110,soft,dash,1.25)+line(72,185,204,110,soft,dash,1.25)
      +source(72,35,'+')+source(72,185,'−')+label(44,40,'+Q')+label(44,190,'−Q')
      +arrow(204,110,297,162.84,gold)+arrow(204,110,111,162.84,blue)
      +label(306,153,'F₁','middle',gold)+label(105,146,'F₂','middle',blue)
      +origin(204,110)+label(212,96,'+q'),
    'The force from the positive source points down and right. The force from the negative source points down and left by the same angle.',
    'The two horizontal components cancel. Both vertical components point down.',213));
  place('f10.1-3',0,()=>{
    let s='';
    for(const y of [37,105]){
      s+='<rect x="45" y="'+(y-24)+'" width="270" height="48" rx="5" fill="var(--fig-object)" stroke="var(--fig-axis)"/>';
      for(let x=69;x<315;x+=37) s+=label(x,y-6,'+','middle',gold,16)+label(x,y+17,'−','middle',blue,16);
    }
    s+=line(44,170,316,170,gold,'',4)+label(180,197,'Positive disk','middle',gold);
    for(let x=69;x<315;x+=37)s+=label(x,162,'+','middle',gold,16);
    return frame(s,'Each metal plate has positive charge on its top surface and an equal negative charge on the lower surface. The positively charged plastic disk is below both.',
      'Count the signs on one plate. Electrons move within the plate, leaving its net charge zero.',213);
  });

  function resultant(dx,dy,lx,ly) {
    const x=dx<0?218:112,y=dy<0?62:159,s=125/Math.max(Math.abs(dx),Math.abs(dy));
    const r=x+s*dx,t=y-s*dy;
    let body=line(x,t,r,t,grid,dash)+line(r,y,r,t,grid,dash)
      +arrow(x,y,r,y,blue)+arrow(x,y,x,t,gold)+arrow(x,y,r,t,ink)
      +label((x+r)/2,y+(dy>0?23:-12),lx,'middle',blue)
      +label(x+(dx>0?-12:12),(y+t)/2+4,ly,dx>0?'end':'start',gold)
      +label(r+(dx>0?12:-12),t+(dy>0?-5:15),'E net',dx>0?'start':'end',ink)
      +label(x+(dx>0?-14:14),y+(dy>0?17:-10),'P')+origin(x,y);
    return frame(body,'At P the horizontal component is '+lx+(dx>0?' right':' left')+' and the vertical component is '+ly+(dy>0?' up.':' down.')+' The diagonal gives their resultant.',
      'Add the signed components. The diagonal runs from P to the opposite corner of the rectangle.',214);
  }
  place('f10.1-5',5,()=>resultant(1,5,'E_{M}','5E_{M}'));
  place('f10.1-6',5,()=>resultant(6,-1,'6E_{F}','E_{F}'));
  place('f10.1-7',0,()=>resultant(-1,2,'E','2E'));
  place('f10.1-8',0,()=>resultant(4,2,'4E','2E'));

  // Trace the positive equipotentials of an equal and opposite pair in
  // polar coordinates about the left charge. Distances use the separation.
  place('f10.2-1',3,()=>{
    const x=96,y=112,d=168,h=46;
    const V=(r,theta)=>1/r-1/hypot(r*cos(theta)-1,r*sin(theta));
    let body=line(15,y,321,y,grid,dash)+source(x,y,'+')+source(x+d,y,'−')
      +line(x+d/2,25,x+d/2,204,mint)+label(180,17,'V = 0','middle',mint)+origin(180,y);
    for(const distance of [18,52]){
      const potential=V(distance/d,0);
      const pts=samples(0,2*PI,t=>{
        let a=.00001,b=.9;
        for(let i=0;i<35;i++){
          const r=(a+b)/2;
          if(V(r,t)>potential)a=r;
          else b=r;
        }
        return [x+d*a*cos(t),y+d*a*sin(t)];
      },160);
      body+=path(pts,gold,'',1.8)+origin(x+distance,y);
    }
    const angle=h/d,ex=angle**2/(1+angle**2)**1.5,ey=1-angle*ex;
    body+=arrow(x+d,y-h,x+d+34*ex,y-h+34*ey,blue)
      +origin(x+d,y-h)+label(248,62,'P')+label(283,88,'E','middle',blue);
    return frame(body,'Two nested equipotential curves surround the positive charge. The vertical bisector has zero potential. Above the negative charge the field points mostly down and slightly right.',
      'The three dots between the charges lie on different equipotentials. At every point on the middle line, the two potentials cancel.',222);
  });
  function corner() {
    const a=81,b=279,t=25,h=223,x=180,y=124;
    let s=path([[a,t],[b,t],[b,h],[a,h],[a,t]],grid,dash,1.5)
      +source(a,t,'+')+source(b,h,'+')+source(a,h,'−')+source(b,t,'+')
      +label(a-19,t+5,'+2Q','end')+label(b+19,t+5,'+Q','start')
      +label(a-19,h+5,'−2Q','end')+label(b+19,h+5,'+2Q','start')
      +origin(x,y)+label(x-13,y-10,'P');
    s+=arrow(x,y,110,194,ink)+label(141,186,'E','middle',ink);
    return s;
  }
  place('f10.3-3',0,()=>frame(
    line(83,133,288,133,grid,dash)+line(168,22,168,215,grid,dash)
      +arrow(168,133,246,55)+source(168,133,'+')+label(153,116,'+Q','end')
      +label(256,50,'Net force','start',ink)+label(222,116,'45°','middle',soft),
    'The resultant force on the upper-right positive charge points diagonally up and right.',
    'Equal adjacent repulsions give equal positive components. The diagonal attraction reduces both by the same amount.',225));
  place('f10.3-3',1,()=>frame(corner(),
    'At the square center the net electric field points toward the lower-left negative charge.',
    'Two equal and opposite contributions cancel. The other two fields both point toward the lower left.',247));

  // Uniform-field tracks are exact circular arcs (magnetic) or a parabola
  // (electric). Continue along the tangent when the charge leaves the region.
  function track({electron=false,up=false,electric=false}) {
    const left=electron?60:120,right=left+180,iy=125,r=190;
    const dx=electron?-1:1,dy=up?-1:1,x0=electron?right:left;
    const point=(x,y)=>[x0+x*dx,iy+y*dy];
    const inPage=up;
    let body='<rect x="'+left+'" y="35" width="180" height="180" rx="4" stroke="var(--fig-axis)" fill="var(--fig-object)"/>';
    for(let x=left+15;x<right;x+=30)for(let y=50;y<210;y+=30){
      body+=electric?arrow(x,y-8,x,y+8,'var(--fig-axis)','',1.4):
        inPage?line(x-3,y-3,x+3,y+3,'var(--fig-axis)')+line(x-3,y+3,x+3,y-3,'var(--fig-axis)'):dot(x,y,2.1,'var(--fig-axis)');
    }
    const title=electric?'Electric field down':inPage?'Magnetic field into page':'Magnetic field out of page';
    body+=label((left+right)/2,up?240:21,title)+line(...point(-85,0),...point(0,0),foreground)
      +arrow(...point(-62,0),...point(-24,0),foreground)+label(x0-65*dx,110,electron?'Electron':'+Q');
    let f,theta,end;
    if(electric) {
      f=t=>point(t,t*t/360);
      end=180;
      theta=Math.atan(1);
    } else {
      f=t=>point(r*sin(t),r*(1-cos(t)));
      end=Math.acos(1-90/r);
      theta=end;
    }
    const [x,y]=f(end);
    body+=path(samples(0,end,f),gold,'',2.7)+arrow(...f(end*.46),...f(end*.54),gold)
      +line(x,y,x+dx*31*cos(theta),y+dy*31*sin(theta),gold,'',2.3);
    const alt=(electron?'The electron enters from the right':'The positive charge enters from the left')+
      ' and turns '+(up?'upward':'downward')+' along a '+(electric?'parabola.':'circular arc.');
    const note=electric?'Constant downward acceleration changes the vertical velocity, giving a parabola inside the field.':
      'The magnetic force stays perpendicular to the velocity. Once the particle leaves the field it travels along the tangent.';
    return frame(body,alt,note,257);
  }
  place('f10.3-13',0,()=>track({electric:true}));
  place('f10.3-13',1,()=>track({}));
  place('f10.3-14',4,()=>track({up:true}));
  place('f10.3-8',3,()=>track({electron:true,up:true}));
  place('f10.3-8',0,()=>{
    let body=label(38,22,'Energy (eV)','start')+arrow(46,228,46,35,soft);
    const y=n=>39-22*n;
    for(const [j,v] of [-8,-5,-2,-1].entries()){
      body+=label(35,y(v)+4,v,'end',soft)+line(63,y(v),264,y(v),ink)+label(281,y(v)+5,'n = '+(j+1),'start');
    }
    return frame(body,'Electron energy levels at minus 8, minus 5, minus 2 and minus 1 electronvolts for principal quantum numbers 1 through 4.',
      'The vertical separations are proportional to energy differences. The last gap is one third the size of each of the first two.',242);
  });
  place('f10.3-14',0,()=>frame(
    line(41,33,320,33,soft,'',3)+line(41,207,320,207,soft,'',3)
    +label(180,21,'−     −     −     −     −     −     −','middle',blue)
    +label(180,230,'+     +     +     +     +     +     +','middle',gold)
    +arrow(164,120,164,54,gold)+arrow(164,120,164,186,blue)+source(164,120,'+')
    +label(181,64,'qE','start',gold)+label(181,185,'qvB₁','start',blue)
    +arrow(182,120,274,120)+label(235,108,'v','middle',ink),
    'The positive particle moves right. The upward electric force equals the downward magnetic force at the selected speed.',
    'The rightward arrow shows velocity. The other two arrows represent forces.',248));

  place('f10.4-3',5,()=>{
    let s=line(29,105,328,105,soft);
    for (const [i,x] of [97,261].entries()){
      const h=i?25:50;
      s+=label(x,22,i?'After absorption':'Before absorption')
        +'<rect x="'+(x-40)+'" y="105" width="28" height="'+2*h+'" fill="'+gold+'" fill-opacity=".75"/>'
        +'<rect x="'+(x+12)+'" y="'+(105-h)+'" width="28" height="'+h+'" fill="'+ink+'" fill-opacity=".8"/>'
        +label(x-26,95,'U_{E}','middle',gold)+label(x+26,124,'K','middle',ink);
    }
    return frame(s,'The negative potential bar has twice the magnitude of the positive kinetic bar. Both magnitudes shrink after absorption.',
      'An illustrative doubling of the orbital radius halves both magnitudes. The total energy becomes less negative.',225);
  });
  place('r10-1',2,()=>frame(
    line(37,96,316,96,grid,dash)+line(120,28,120,173,grid,dash)
      +arrow(120,96,120,143,gold)+arrow(120,96,261,96)+origin(120,96)
      +label(100,144,'F_{A}','middle',gold)+label(258,80,'F_{B}','middle',ink),
    'A downward force from A is one third the length of the rightward force from B.',
    'Use the same force scale for both arrows. Both tails belong at the position of the test charge.',185));
  function fieldPair(shift) {
    const x=180,y=62,a=shift?144:36,b=shift?16:36;
    return frame(line(18,y,342,y,grid,dash)+arrow(x,y,x-a,y,gold)+arrow(x,y,x+b,y,blue)
      +label(x-a-1,y-14,'E₁','middle',gold)+label(x+b+2,y-14,'E₂','middle',blue)
      +origin(x,y)+label(x,92,shift?'x = −a/2':'x = 0'),
    shift?'At minus a over two the leftward field is nine times longer than the rightward field.':
      'The two electric fields at the origin are equal and opposite.',
    shift?'Compared with the center, the left arrow grows by four. The right arrow shrinks to four ninths.':
      'Equal distances and equal charges give the two vectors equal lengths.',113);
  }
  place('r10-2',0,()=>fieldPair(false));
  place('r10-2',1,()=>fieldPair(true));
  place('r10-2',3,()=>{
    const p=plot([[-1,'−a'],[-.5,'−a/2'],0,[.5,'a/2'],[1,'a']],[-12,-10,-8,-6,-4,-2,0],'Position x','Potential in units of kQ/a');
    const v=x=>-2/(1-x*x),s=sqrt(1-2/12);
    return frame(p.axes+p.curve(-s,s,v)+p.pt(0,-2,3.7,gold)+p.pt(-.5,v(-.5),3.7,foreground)
      +p.trace([[-.76,v(-.5)-.26*16/4.5],[-.24,v(-.5)+.26*16/4.5]],gold,dash,1.4),
    'The potential is everywhere negative with a maximum at the origin. It plunges near each negative charge.',
    'The short tangent at −a/2 has positive slope. The field points left there because it equals the negative slope.');
  });
})();
