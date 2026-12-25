'use strict';

(() => {
  const {place,plot,frame,line,arrow,dot,label,ink,gold,blue,mint,foreground,soft,grid,dash}=APSolutionFigures;
  const bare=[0,[1,'']];
  function graph(id,step,xs,ys,xlabel,ylabel,paint,alt,caption) {
    place(id,step,()=>{
      const tools=plot(xs,ys,xlabel,ylabel);
      return frame(tools.axes+paint(tools),alt,caption);
    });
  }
  const P='Pressure', V='Volume';
  // The small segment and arrowhead lie along the process itself.
  function segment({trace,vector},a,b,c=ink) {
    const at=f=>a.map((v,i)=>v+f*(b[i]-v));
    return trace([a,b],c)+vector(...at(.43),...at(.56),c);
  }
  function state({X,Y,pt},x,y,name,dx,dy) {
    return pt(x,y,3.4,foreground)+label(X(x)+dx,Y(y)+dy,name);
  }
  graph('f9.1-1',0,[0,[1,'V_{A}/4'],[4,'V_{A}'],[5,'']],[0,[1,'P_{A}/4'],[4,'P_{A}'],[5,'']],V,P,
    p=>segment(p,[4,4],[1,4])+p.curve(1,4,v=>4/v,gold)+p.vector(1.8,4/1.8,2.1,4/2.1,gold)
      +segment(p,[4,1],[4,4],mint)+state(p,4,4,'A',14,-5)+state(p,1,4,'B',-12,-8)+state(p,4,1,'C',14,6),
    'The path goes left at constant pressure, bends down and right along an isotherm, and rises vertically at constant volume.',
    'Check the products at B and C. Each is one quarter of the product at A.');

  graph('f9.1-2',0,bare,bare,'Absolute temperature (K)',P,
    p=>p.trace([[0,0],[.39,.39]],soft,dash,1.3)+segment(p,[.39,.39],[.88,.88])
      +p.pt(.39,.39)+p.pt(.88,.88)+p.tag(.33,.51,'Room','middle',soft)+p.tag(.88,.72,'Hot','middle',ink),
    'The heating segment slopes up and right and begins at room temperature. Its dashed extension reaches zero kelvin.',
    'Only the solid segment is the actual heating process. The dashed extension shows the direct proportionality.');
  function gasPaths(showBoth) {
    const p=plot(bare,bare,V,P);
    const iso=v=>.23/v, ad=v=>.92*(.25/v)**1.5;
    let s=p.axes+p.curve(.25,.93,iso)+p.vector(.58,iso(.58),.52,iso(.52))+p.pt(.25,.92,3.4,foreground)
      +p.tag(.60,.49,'C','middle',ink);
    if(showBoth)s+=p.curve(.25,.93,ad,gold)+p.vector(.54,ad(.54),.60,ad(.60),gold)+p.tag(.49,.18,'D','middle',gold);
    return frame(s,showBoth?'From the high-pressure end of compression C, adiabatic expansion D falls more steeply and runs below C.':
      'Compression C follows a constant-temperature hyperbola to the left and up.',
      showBoth?'Compare pressures at the same volume. Rapid expansion cools the gas, so D passes below C.':
        'Along C the product PV stays constant. Halving the volume doubles the pressure.');
  }
  place('f9.1-2',2,()=>gasPaths(false));
  place('f9.1-2',3,()=>gasPaths(true));

  graph('f9.1-4',3,[0,1,2,3,[3.5,'']],[0,100,200,300,[350,'']],'Volume (L)','Pressure (kPa)',
    p=>segment(p,[3,100],[1,300])+p.curve(1,3,v=>300/v,gold)+p.vector(1.86,300/1.86,2.06,300/2.06,gold)
      +state(p,1,300,'B',-14,-3)+state(p,3,100,'A',13,1)
      +p.tag(2.31,224,'1','middle',ink)+p.tag(1.81,109,'2','middle',gold),
    'The straight compression lies above the isothermal return between 1 liter at 300 kPa and 3 liters at 100 kPa.',
    'The compression path encloses more area with the horizontal axis. More work goes into the gas than comes back out.');

  function gasBalance(input) {
    const center=dot(177,88,50,'var(--fig-medium)',soft)+label(177,93,'Gas');
    const heat=input?arrow(24,88,126,88,gold):arrow(126,88,24,88,gold);
    const work=input?arrow(228,88,302,88,blue):arrow(302,88,228,88,blue);
    return frame(center+heat+work+label(73,70,input?'Heat in':'Heat out','middle',gold)
      +label(273,70,input?'Work out':'Work in','middle',blue)
      +label(178,167,input?'Internal energy rises':'Internal energy falls'),
      input?'Energy enters the gas as heat, and less energy leaves as expansion work.':
        'Energy enters the gas as compression work and more energy leaves as heat.',
      'Each arrow shows an energy transfer across the system boundary. Its direction is relative to the gas.',186);
  }
  place('f9.1-5',4,()=>gasBalance(true));
  place('f9.1-6',4,()=>gasBalance(false));
  for(const first of [true,false]) {
    graph(first?'f9.1-5':'f9.1-6',5,[0,1,2,3,4,5,6],[0,1,2,3,4,5,6],'Volume (grid units)','Pressure (grid units)',
      p=>{
        const a=[1,5],b=first?[3,5]:[2,2],c=first?[4,2]:[5,2];
        const area=(s,t,color)=>p.trace([[s[0],0],s,t,[t[0],0]],'none','fill-opacity=".13"',0,color)+segment(p,s,t,color);
        return area(a,b,ink)+area(b,c,gold)+state(p,...a,'X',-13,-4)+state(p,...c,'Y',13,0)
          +p.tag(first?2:1.5,1.13,first?'10M':'3.5M','middle',ink)
          +p.tag(3.5,1.13,first?'3.5M':'6M','middle',gold);
      },first?'The shaded region is a 10-square rectangle and a 3.5-square trapezoid.':
        'The shaded region is a 3.5-square trapezoid and a 6-square rectangle.',
      'Count the area between each leg and the volume axis. Every square represents M joules.');
  }
  graph('f9.1-7',1,[0,1,2,3,4,5],[0,25,50,75,100,125],'Volume (L)','Pressure (kPa)',
    p=>segment(p,[1,100],[4,100])+segment(p,[4,100],[4,25],mint)
      +p.curve(1,4,v=>100/v,gold)+p.vector(2.12,100/2.12,1.9,100/1.9,gold)
      +state(p,1,100,'1',-12,-7)+state(p,4,100,'2',12,-7)+state(p,4,25,'3',12,4),
    'Expansion occurs at 100 kPa. The compression curve returns from state 3 to 1 at lower pressures.',
    'The gas does more work during expansion than it receives during compression.');

  graph('f9.1-8',0,[0,[5,'']],[0,[1.7,'']],'Molecular speed','Particles per speed interval',
    p=>[[.68,'Z',blue],[1,'Y',mint],[1.57,'X',gold]].map(([v,name,color])=>{
      const f=s=>Math.exp(1-(s/v)**2)*(s/v)**2/v;
      return p.curve(0,5,f,color)+p.tag(v+(name==='Y'?.18:0),1/v+.1,name,'middle',color);
    }).join(''),
    'Three equal-area speed distributions. Z is the tall narrow one on the left, Y in the middle, and X the broadest on the right.',
    'Every sample has the same particle count. Spreading the speeds over a wider interval lowers the peak.');
  graph('f9.1-8',1,[0,[5,'']],[0,[6.5,'']],'Time','Mean translational kinetic energy',
    p=>p.curve(0,5,t=>3+2*Math.exp(-t)+Math.exp(-3*t),gold)
      +p.curve(0,5,t=>3-2*Math.exp(-t)+Math.exp(-3*t),mint)
      +p.curve(0,5,t=>3-2*Math.exp(-3*t),blue)+p.tag(.55,5.27,'X','middle',gold)
      +p.tag(.81,1.47,'Y','middle',mint)+p.tag(.6,3.17,'Z','middle',blue)
      +p.tag(3.8,3.61,'Equilibrium','middle',soft),
    'In a possible approach to thermal equilibrium, X cools and Z warms. Y first cools a little, then warms to the common final value.',
    'One possible history with equal thermal contacts. Y changes direction when Z becomes warmer than Y.');
  graph('f9.2-7',4,[0,3,6,9,[10,'']],[0,200,400,600,[700,'']],'Volume (m³)','Pressure (Pa)',
    p=>segment(p,[3,600],[9,600])+segment(p,[9,600],[9,200],mint)
      +p.curve(3,9,v=>1800/v,gold)+p.vector(6.4,1800/6.4,5.95,1800/5.95,gold)
      +state(p,3,600,'A',-13,-5)+state(p,9,600,'B',13,-5)+state(p,9,200,'C',13,2),
    'A horizontal expansion from A to B is followed by a vertical pressure drop to C and a curved constant-temperature return to A.',
    'B and C have the same volume. A and C have the same temperature.');
  function rigid(hot) {
    const end=hot?540/293:310/276;
    const p=plot(bare,[[.95,''],[1,'P_{i}'],[end,'P_{f}'],[end+.05,'']],V,P);
    return frame(p.axes+p.vector(.5,1,.5,end)+p.pt(.5,1,3,foreground)+p.tag(.56,(1+end)/2,'Heating','start',ink),
      'At one fixed volume the pressure rises vertically from its initial positive value.',
      'Volume stays fixed, so there is no area under the path and no expansion work. The pressure axis is magnified.');
  }
  place('f9.2-12',2,()=>rigid(true));
  place('f9.3-1',3,()=>rigid(false));
  graph('r9-1',0,[0,[1,'V₀'],[2,'2V₀'],[3,'3V₀'],[4,'']],[0,[1,'P₀'],[2,'2P₀'],[2.5,'']],V,P,
    p=>p.trace([[1,2],[3,1],[3,2],[1,2]],'none','fill-opacity=".10"',0,ink)
      +segment(p,[1,2],[3,1])+segment(p,[3,1],[3,2],gold)+segment(p,[3,2],[1,2],mint)
      +state(p,1,2,'A',-13,-4)+state(p,3,1,'B',14,4)+state(p,3,2,'C',14,-5),
    'The gas expands along a downward sloping segment, rises vertically, then returns left at twice the initial pressure scale.',
    'The cycle runs counterclockwise. The triangular area gives the net work done on the gas.');
  place('r9-2',0,()=>frame(arrow(177,128,177,19,mint)+arrow(172,128,172,166,gold)+arrow(182,128,182,199,blue)
    +dot(177,128,6,foreground)+label(192,24,'Gas pressure × area','start',mint)
    +label(155,169,'Weight','end',gold)+label(194,202,'Air pressure × area','start',blue),
    'The upward gas force balances the combined downward atmospheric force and piston weight.',
    'The difference between the two pressure forces supports the weight of the piston.',223));
  graph('r9-2',2,bare,bare,V,P,p=>p.trace([[.23,0],[.23,.38],[.78,.38],[.78,0]],'none','fill-opacity=".12"',0,ink)
    +segment(p,[.23,.38],[.78,.38])+segment(p,[.78,.38],[.78,.88],gold)+p.pt(.23,.38,3.5,foreground)
    +p.tag(.50,.48,'Process 1','middle',ink)+p.tag(.59,.68,'Process 2','middle',gold)+p.tag(.5,.15,'Work by gas'),
    'The path runs horizontally right, then vertically upward. Only the first segment has a nonzero area underneath it.',
    'The piston moves in process 1. The pins hold it in place throughout process 2.');
})();
