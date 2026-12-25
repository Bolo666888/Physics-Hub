'use strict';

(() => {
  const {place,frame,plot,line,path,arrow,dot,label,samples,ink,gold,blue,mint,foreground,soft,grid,dash}=APSolutionFigures;
  const wire=(...points)=>path(points,ink,'',2);
  const node=(x,y)=>dot(x,y,3.3,ink);
  const meter=(x,y,id)=>dot(x,y,17,'var(--inset)',gold)+label(x,y+5,id,'middle',gold,15);
  function battery(x,y,top,bottom) {
    return line(x,top,x,y-5)+line(x,y+5,x,bottom)+line(x-17,y-5,x+17,y-5,foreground,'',2.5)
      +line(x-9,y+5,x+9,y+5,foreground,'',2.5)+label(x+23,y-11,'+','middle',soft)
      +label(x+23,y+16,'−','middle',soft);
  }
  function resistor(x,y,name) {
    const ps=[[-24,0],[-20,-7],[-14,7],[-8,-7],[-2,7],[4,-7],[10,7],[16,-7],[22,7],[26,0]];
    return path(ps.map(([a,b])=>[x+a,y+b]),foreground,'',1.9)+label(x,y-18,name);
  }
  function changeable() {
    return frame(battery(41,113,55,189)+wire([41,55],[74,55])+resistor(98,55,'Known R')
      +wire([124,55],[137,55])+meter(154,55,'A')+wire([171,55],[221,55])+resistor(245,55,'R_{X}')
      +wire([271,55],[315,55],[315,189],[41,189])+wire([201,55],[201,123],[231,123])
      +meter(248,123,'V')+wire([265,123],[292,123],[292,55])+node(201,55)+node(292,55)
      +label(67,154,'Battery','start',soft),
      'The ammeter, known resistor and test resistor are in series. The voltmeter connects between the two ends of the test resistor.',
      'The ammeter samples the current through X. An ideal voltmeter draws no current from the two nodes it compares.',211);
  }
  place('f11.2-2',0,changeable);
  place('f11.3-7',2,changeable);
  place('f11.2-3',0,()=>frame(
    battery(33,112,47,180)+wire([33,47],[70,47])+resistor(94,47,'A')+wire([120,47],[149,47],[149,120],[165,120])
      +wire([149,47],[209,47])+resistor(233,47,'D')+wire([259,47],[324,47],[324,180],[33,180])
      +resistor(189,120,'C')+wire([215,120],[249,120])+resistor(273,120,'B')+wire([299,120],[324,120])
      +node(149,47)+node(324,120),
    'After resistor A, one branch crosses D and another crosses C then B. Both return to the battery.',
    'Look for the junctions marked with dots. Both branches share the same voltage between those junctions.',198));
  place('f11.3-1',0,()=>frame(
    wire([35,52],[81,52])+node(81,52)+'<path d="M81 52Q91 31 101 52T121 52" fill="none" stroke="var(--fig-gold)" stroke-width="2"/>'
      +node(121,52)+label(101,29,'Fuse','middle',gold)+wire([121,52],[178,52],[178,129],[211,129])
      +wire([178,52],[230,52])+wire([247,52],[319,52],[319,200],[35,200],[35,150])
      +wire([266,129],[319,129])+node(178,52)+node(319,129)
      +wire([35,52],[35,106])+'<rect x="13" y="106" width="44" height="44" fill="none" stroke="var(--text)" stroke-width="2"/>'
      +label(35,133,'P')+path([[211,34],[266,34],[247,52],[266,70],[211,70],[230,52],[211,34]],foreground,'',1.7)
      +label(239,56,'CM','middle',foreground,11)
      +'<path d="M211 146V121Q238 98 266 121V146Z" fill="none" stroke="var(--text)" stroke-width="1.7"/>'
      +label(239,136,'T'),
    'The fuse is common to both paths. Coffeemaker CM and toaster T are in parallel across the power supply.',
    'The two branch currents pass through the same fuse before the junction.',218));
  place('r11-2',0,()=>{
    let s=battery(43,104,44,180)+wire([43,44],[99,44],[99,119],[137,119])
      +wire([99,44],[137,44])+wire([311,44],[311,180],[43,180])+node(99,44)+node(311,119);
    for(const [i,y] of [44,119].entries()) {
      s+=node(137,y)+node(175,y)+line(137,y,175,i===0?y:y-20,gold)
        +wire([175,y],[212,y])+resistor(236,y,'Heater '+(i+1))+wire([262,y],[311,y])
        +label(157,y+24,'S'+(i+1),'middle',gold);
    }
    return frame(s,'Two parallel branches have one series switch each. Only the first switch is closed in this example.',
      'Here S1 is closed and S2 is open. Heater 1 has a complete path while heater 2 has an open branch.',201);
  });

  place('f11.2-1',3,()=>{
    let s='';
    const x=t=>57+272*t/5;
    for(const [i,title] of ['Resistor current','Capacitor voltage'].entries()){
      const y=i?289:132;
      s+=label(55,y-111,title,'start')+line(57,y,329,y,soft,'',1.1)+line(57,y,57,y-92,soft,'',1.1)
        +label(48,y-82,i?'ℰ':'ℰ/R','end',soft)+label(48,y+4,'0','end',soft)
        +label(329,y+18,'Time','end',soft)+line(57,y-86,329,y-86,grid,dash)
        +line(x(1),y-86,x(1),y,grid,dash)+label(x(1),y+18,'RC','middle',soft)
        +path(samples(0,5,t=>[x(t),y-86*(i?1-Math.exp(-t):Math.exp(-t))]),i?gold:ink);
    }
    return frame(s,'Resistor current falls exponentially from emf over resistance. Capacitor voltage rises exponentially from zero toward the emf.',
      'After one time constant the current is about 37% of its initial value. The capacitor has reached about 63% of its final voltage.',322);
  });
  place('r11-1',1,()=>{
    const p=plot([...'abcdefgha'].map((k,i)=>[i,k]),[0,[1,'18/7'],[1.26,'']],'Path around the branches','Potential (V)');
    return frame(p.axes+p.trace([[0,1],[2,1],[3,0],[6,0],[7,1],[8,1]])
      +p.tag(2.04,.43,'Z','middle',gold)+p.tag(7,.43,'Y','middle',gold),
    'Potential is high from a to c, falls to zero from c to d and remains zero through g. It rises again from g to h and stays high to a.',
    'The path crosses Z with the current and Y against the current. Returning to a restores the starting potential.');
  });
  place('r11-2',2,()=>{
    const p=plot([[1,'ΔV₀'],[2,'2ΔV₀'],[3,'3ΔV₀']],[0,[1,'R₀'],[4,'4R₀'],[9,'9R₀']],'Potential difference','Heater resistance');
    return frame(p.axes+p.curve(1,3,v=>v*v)+p.curve(1,3,v=>v*v/2,gold)
      +p.tag(2.17,6.4,'P₀','middle',ink)+p.tag(2.45,1.5,'Greater power','middle',gold),
      'Both curves rise quadratically. The one for greater power lies below the one for P₀.',
      'Here the second target power is twice P₀. At the same voltage that requires half as much resistance.');
  });


  const blank=[0,[1,'']];
  place('f11.3-10',0,()=>{
    const p=plot(blank,blank,'Supply potential difference','Current');
    return frame(p.axes+p.trace([[0,0],[1,.97]])+p.trace([[0,0],[1,.45]],gold)
      +p.tag(.65,.77,'1','middle',ink)+p.tag(.72,.18,'2','middle',gold),
      'Two straight current–voltage lines through the origin. Line 1 has the larger slope.',
      'The slope is the reciprocal of total resistance. The added resistance of meter 2 makes its line shallower.');
  });
  place('f11.3-8',1,()=>{
    const p=plot([0,[1,'t₁'],[2,'t₂'],[3,'t₃'],[4,'']],blank,'Time','Accumulated energy');
    const pulse=(y,c,style='')=>p.trace([[0,0],[1,0],[3,y],[4,y]],c,style);
    return frame(p.axes+pulse(.88,soft,dash)+pulse(.46,gold)
      +p.tag(3.48,.73,'Original','middle',soft)+p.tag(3.18,.28,'Higher R','middle',gold),
    'Two cumulative energy curves stay flat until t₁ and again after t₃. The curve for greater resistance rises at a lower rate.',
    'The interval of induction stays the same. With more resistance, the same induced voltage supplies less power.');
  });
  place('f11.3-8',2,()=>{
    const p=plot([0,[1,'t₁'],[2,'t₂'],[3,'t₃'],[4,'']],[0,[1,'U'],[4,'4U']],'Time','Accumulated energy');
    return frame(p.axes+p.trace([[0,0],[1,0],[3,4],[4,4]])+p.trace([[0,0],[1,0],[3,1],[4,1]],gold,dash)
      +p.tag(3.27,3.29,'Larger ΔB','middle',ink)+p.tag(3.44,.42,'Original','middle',gold),
      'Doubling the field change in the same interval quadruples the energy delivered to the same bulb.',
      'Power depends on the square of the induced voltage. A twofold voltage change gives a fourfold slope.');
  });
  function higherThreshold() {
    const p=plot([5,6,7,8],[0,.2,.4,.6,.8,1],'Frequency (10¹⁴ Hz)','Maximum kinetic energy (eV)');
    return frame(p.axes+p.trace([[5.97,0],[8,(8-5.97)*.4202]],ink)
      +p.trace([[6.67,0],[8,(8-6.67)*.4202]],gold)+p.tag(6.58,.58,'Original','middle',ink)
      +p.tag(7.48,.16,'Higher barrier','middle',gold),
    'A second line of the same slope begins at a higher threshold frequency and lies below the original.',
    'A larger work function raises the threshold frequency. Both slopes still measure Planck’s constant.');
  }
  place('f11.5-6',3,higherThreshold);
  function field(x,y,w,h,out=false) {
    let body='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="var(--fig-object)"/>';
    for(let a=x+13;a<x+w-6;a+=23)for(let b=y+13;b<y+h-6;b+=23){
      body+=out?dot(a,b,2,'var(--fig-axis)'):line(a-3,b-3,a+3,b+3,'var(--fig-axis)','',1.4)+line(a-3,b+3,a+3,b-3,'var(--fig-axis)','',1.4);
    }
    return body;
  }
  place('f11.4-5',2,()=>frame(
    field(27,32,152,169)+label(103,22,'B into page','middle',soft)
      +dot(179,116,66,'none',ink)+line(179,32,179,201,soft,dash,1.1)
      +arrow(114,105,114,127,ink)+arrow(190,51,168,51,ink)+arrow(244,127,244,105,ink)
      +arrow(179,116,277,116,gold)+label(295,120,'F','middle',gold)+label(259,89,'I','middle',ink),
    'Counterclockwise current runs down the left side of a circular loop. The net magnetic force points right toward the field-free region.',
    'The increasing field points inward. The induced current creates an outward field, opposing that increase.',215));
  place('r12-1',0,()=>frame(
    field(157,30,177,173)+label(241,21,'B into page','middle',soft)
      +wire([87,61],[232,61],[232,175],[87,175],[87,61])+arrow(232,130,232,100)
      +arrow(146,61,118,61)+arrow(118,175,146,175)+arrow(87,100,87,130)
      +arrow(157,117,61,117,gold)+arrow(157,117,253,117,blue)
      +label(67,102,'F_{mag}','middle',gold)+label(274,103,'F_{ext}','middle',blue)
      +label(52,147,'I','middle',ink),
    'A conducting rectangle enters an inward field from the left. The induced current is counterclockwise and the magnetic force points left.',
    'The force on the entering side opposes motion. An equal external force to the right maintains constant speed.',218));
  place('r12-1',1,()=>{
    const p=plot([0,[1,'W'],[2,'2W'],[3,'3W'],[4,'4W'],[5,'5W']],[0,[1,'BHW'],[1.2,'']],'Position of leading edge','Magnitude of flux');
    return frame(p.axes+p.trace([[0,0],[1,1],[3,1],[4,0],[5,0]])
      +p.tag(2,.79,'Fully inside','middle',soft)+p.tag(1.03,.30,'Entry','middle',soft)
      +p.tag(2.98,.30,'Exit','middle',soft),
    'Flux increases linearly through W, stays constant to 3W, decreases linearly to zero at 4W and then stays zero.',
    'The sloping parts have equal steepness and opposite signs. They give equal current magnitudes in opposite directions.');
  });
  place('r12-2',0,()=>{
    let body=field(14,31,84,202,true)+field(208,31,140,202,true)+label(277,20,'B out of page','middle',soft);
    for(const [x,sign,c] of [[98,'+',gold],[208,'−',blue]]){
      body+=line(x,31,x,121,c,'',3.5)+line(x,139,x,233,c,'',3.5)+label(x,24,sign,'middle',c,16);
    }
    return frame(body+dot(153,130,4,foreground)+label(152,113,'P')+arrow(153,130,200,130,foreground)
      +line(200,130,208,130,foreground)+path(samples(0,Math.PI,t=>[208+44*Math.sin(t),174-44*Math.cos(t)]),ink)
      +arrow(250,162,252,177,ink)+dot(208,218,3.4,gold),
    'The positive particle accelerates straight right from the midpoint. Beyond the hole it curves clockwise until it hits the right plate.',
    'One possible radius is shown. A wider orbit could reach the field boundary first.',249);
  });
  place('r12-2',3,()=>{
    const p=plot([[0,'t_{P}'],[1,'t_{H}'],[2,'']],[0,[1,'K_{H}'],[1.2,'']],'Time','Kinetic energy');
    return frame(p.axes+p.curve(0,1,t=>t*t)+p.trace([[1,1],[2,1]],gold)
      +p.tag(.47,.59,'Electric field','middle',ink)+p.tag(1.5,.78,'Magnetic field','middle',gold),
      'Kinetic energy grows quadratically as the particle accelerates from rest, then remains constant after the hole.',
      'At the hole the electric field has done work equal to half the charge times the full plate voltage.');
  });
  place('f12.3-9',2,()=>frame(
    [1,2,3].map((n,j)=>label(28,43+61*j,n)+line(46,39+61*j,315,39+61*j,soft)
      +arrow(n===2?167:110,39+61*j,n===2?110:167,39+61*j,ink)).join('')
      +arrow(245,161,245,119,gold)+arrow(245,161,245,203,blue)
      +label(258,123,'From 1','start',gold)+label(258,207,'From 2','start',blue),
    'Currents 1 and 3 go right. Current 2 goes left. On wire 3 the two forces are equal in length and opposite in direction.',
    'The middle wire is half as far away, so it needs only half as much current to balance the pull from wire 1.',226));
})();
