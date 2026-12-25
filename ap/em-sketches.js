'use strict';

// Physics C E&M. Use the same signed coordinates and event labels as the
// question. No drawing is constructed until its worked step is visible.
(() => {
  const {place,frame,plot,line,path,arrow,dot,label,samples,ink,gold,blue,soft,grid,dash}=APSolutionFigures;
  function graph(xs,ys,xlabel,ylabel,draw,alt,caption) {
    const p=plot(xs,ys,xlabel,ylabel);
    return frame(p.axes+draw(p),alt,caption);
  }
  const jump=(p,x,y1,y2)=>p.trace([[x,y1],[x,y2]],soft,dash,1.4)
    +p.pt(x,y1,3,'var(--inset)',ink)+p.pt(x,y2,3,'var(--inset)',ink);
  const outOfPage=(x,y)=>dot(x,y,8,'var(--inset)',ink)+dot(x,y,2.5);
  const intoPage=(x,y)=>dot(x,y,8,'var(--inset)',ink)+line(x-4,y-4,x+4,y+4)+line(x+4,y-4,x-4,y+4);

  function cylinder(magnetic) {
    const guides=dot(165,134,59,'none',soft)+line(165,134,165,23,grid,dash)
      +line(165,134,191,160,grid,dash)+dot(165,23)+dot(191,160)
      +label(183,27,'P_{1}')+label(230,174,'P_{2}')+label(144,139,'C');
    const vectors=magnetic
      ?outOfPage(165,134)+arrow(165,23,107,23,blue)+arrow(191,160,232,119,blue)
      :dot(165,134)+arrow(165,23,165,69,blue)+arrow(191,160,171,140,blue);
    return frame(guides+vectors,magnetic
      ?'The magnetic field points left above the center and up and right at the lower interior point.'
      :'The electric field points down above the cylinder and up and left inside it.',
    magnetic?'The current points out of the page. Both magnetic field vectors are tangent to counterclockwise circles.'
      :'The electric field points toward the axis from both sides. Only directions are shown.',210);
  }
  place('fem8-4',0,()=>cylinder(false));
  place('fem8-4',3,()=>cylinder(true));

  const radial=[0,.1,.2,.3,.4];
  place('fem8-6',3,()=>graph(radial,[-4000,-3000,-2000,-1000,0,500],
    'Radius r (m)','Radial field (N/C)',
    p=>p.trace([[0,0],[.1,0]])+p.curve(.1,.2,r=>-40/(r*r))+p.curve(.2,.4,r=>20/(r*r))
      +jump(p,.1,0,-4000)+jump(p,.2,-1000,500),
    'The field vanishes inside, points inward between shells, and points outward beyond the outer shell.',
    'Open circles show the two limiting fields at each charged surface. Positive means outward.'));
  place('fem8-6',4,()=>graph(radial,[-100,-50,0,50,100],
    'Radius r (m)','Potential (V)',
    p=>p.trace([[0,-100],[.1,-100]])+p.curve(.1,.2,r=>300-40/r)+p.curve(.2,.4,r=>20/r)
      +p.pt(.2,100,3,gold)+p.pt(.1,-100,3,gold),
    'Potential starts at −100 V, rises to +100 V at 0.20 m and decreases toward zero outside.',
    'Potential stays continuous across each shell. The field jumps where the slope changes abruptly.'));

  const radii=[0,1,2,3,4,5,6];
  place('fem8-8',4,()=>graph(radii,[-8,-6,-4,-2,0,1],
    'Radius r / R','Radial field (N/C)',
    p=>p.trace([[0,0],[1,-8]])+p.curve(1,4,u=>-8/(u*u))+p.curve(4,6,u=>16/(u*u))
      +jump(p,4,-.5,1)+p.pt(2,-2,3,gold),
    'Radial field reaches −8 at R, climbs to −0.5 at 4R and jumps to +1 outside the shell.',
    'The field points inward until the Gaussian surface encloses the positively charged shell.')
    +graph(radii,[-.75,-.5,-.25,0,.25,.5],'Radius r / R','Potential in units of kQ / R',
      p=>p.curve(0,1,u=>u*u/2-.75)+p.curve(1,4,u=>.75-1/u)+p.curve(4,6,u=>2/u)+p.pt(4,.5,3,gold),
      'Potential rises from a negative minimum at the center to a positive peak at the shell, then falls.',
      'With zero potential at infinity, the maximum occurs at 4R where the field reverses.'));

  place('fem8-9',4,()=>graph(radii,[0,4,8,12,16,20],
    'Radius r / R','Radial field (N/C)',
    p=>p.trace([[0,0],[1,12]])+p.curve(1,3,u=>12/u)+p.curve(3,6,u=>60/u)
      +jump(p,3,4,20)+p.pt(2,6,3,gold),
    'The field rises to 12 at R, decreases to 4 at 3R, then jumps to 20 and falls again.',
    'The cylinder gives a 1/r field outside the core. The charge on the shell increases the enclosed charge at 3R.')
    +graph(radii,[-4,-3,-2,-1,0,1,2],'Radius r / R','Potential in units of E(R) R',
      p=>p.curve(0,1,u=>Math.log(3)+(1-u*u)/2)+p.curve(1,3,u=>Math.log(3/u))
        +p.curve(3,6,u=>-5*Math.log(u/3))+p.pt(3,0,3,gold),
      'Potential has a horizontal tangent at the center and decreases continuously, with a sharper descent outside 3R.',
      'Here the reference potential is zero at the shell. Changing the reference shifts the whole curve vertically.'));

  const rod=short=>frame(
    line(24,138,333,138,grid,dash)+line(181,152,181,16,grid,dash)
    +line(short?54:24,138,short?234:338,138,ink,'',5)+label(64,124,'+λ')
    +dot(181,83)+label(165,87,'P')+arrow(181,83,short?196:181,32,blue)
    +label(short?211:196,31,'E','start',blue),
    short?'The asymmetric rod extends farther left. At P the field points up and to the right.'
      :'The electric field at P is perpendicular to the centered rod and points upward.',
    short?'Matching lengths on either side give a vertical field. The unmatched length on the left adds a rightward component.'
      :'Contributions from symmetrically placed charges cancel horizontally and add vertically.',161);
  place('fem8-11',0,()=>rod(false));
  place('fem8-11',2,()=>rod(true));
  place('fem8-11',1,()=>graph([0,[1,'c'],[2,'2c'],[3,'3c'],[4,'4c']],[0,.5,1,1.5,2],
    'Position y','Speed v / √A',
    p=>p.trace(samples(0,Math.sqrt(3),w=>[1+w*w,Math.sqrt(2*Math.log1p(w*w))]))+p.pt(1,0),
    'The speed starts at zero at c and grows with decreasing slope to the right.',
    'The proton starts at y = c. The part of the axis to the left of c is outside this motion.')
    +graph([0,[1,'c'],[2,'2c'],[3,'3c'],[4,'4c']],[0,.25,.5,.75,1],
      'Position y','Acceleration a / a(c)',
      p=>p.curve(1,4,u=>1/u)+p.pt(1,1),
      'Acceleration falls to one half at twice the starting distance, then to one quarter at four times the distance.',
      'Acceleration stays positive while the repulsion weakens. These curves use the long-line approximation.'));

  place('fem8-13',2,()=>graph([0,.03,.05,.08,.1],[0,1,2,3,4,5,6],
    'Radius r (m)','Field magnitude (10⁴ N/C)',
    p=>p.trace([[0,0],[.03,0]])+p.curve(.03,.05,r=>5.78*(1-(.03/r)**2)/.64)
      +p.curve(.05,.1,r=>5.78*(.05/r)**2)+p.pt(.05,5.78,3,gold),
    'Field is zero in the cavity, rises to a maximum at 5 cm and decreases with inverse square distance outside.',
    'Charge occupies a volume. Both surfaces have continuous fields, with a change in slope at each radius.'));

  place('fem8-15',3,()=>{
    const peak=1/Math.sqrt(2);
    return graph([-2,-1,0,1,2],[-1,-.5,0,.5,1],'Position x / R','Axial field E_{x} / E_{max}',
      p=>p.curve(-2,2,u=>1.5*Math.sqrt(3)*u/(1+u*u)**1.5)
        +p.pt(peak,1,3,gold)+p.pt(-peak,-1,3,gold),
      'The field is odd, with extrema at x equal to plus and minus R over the square root of two.',
      'The ring repels a positive charge on either side of its center. The field vanishes at the center by symmetry.');
  });

  place('fem8-16',1,()=>{
    // Components in units of kQ/ℓ² at the two zeros on the symmetry axis.
    const vectors=(x,point,h,v)=>label(x,22,point)
      +arrow(x,78,x,78+2*v,ink)+arrow(x,78,x+h,78-v,blue)+arrow(x,78,x-h,78-v,gold)
      +dot(x,78)+label(x+12,83+2*v,'A')+label(x+h,67-v,'B')+label(x-h,67-v,'C');
    return frame(vectors(91,'P_{1}',25.5*Math.sqrt(3),25.5)+line(180,9,180,145,grid)
      +vectors(269,'P_{2}',17*3.65594,17*.908815),
      'At P1 three equal vectors meet at 120 degrees. At P2 the downward field is shorter and the two upward fields are longer and closer to horizontal.',
      'The letters identify the source charges. Both diagrams use the same scale. At each point the vertical components of B and C cancel A.',150);
  });
  place('rem8-4',0,()=>frame(
    line(74,138,256,138,grid,dash)+line(74,138,256,47,grid,dash)+line(256,47,256,138,grid,dash)
      +dot(74,138)+dot(256,138)+label(74,159,'−Q')+label(256,159,'−Q')
      +arrow(256,47,256,108,soft,dash)+arrow(256,47,245.09,52.46,soft)
      +arrow(256,47,245.09,113.46,blue,'',2.6)+dot(256,47)+label(269,42,'P')
      +label(226,105,'F','end',blue),
    'The resultant on the positive charge at P points downward and slightly to the left.',
    'The left sphere is √5 times farther from P, so its contribution has one fifth the magnitude of the vertical attraction.',167));

  place('bem9-61',2,()=>graph([0,5,10,15,20],[0,4,8,12,16],
    'Position x (m)','Acceleration (10¹² m/s²)',
    p=>p.curve(0,20,x=>.17588*(4*x+7))+p.pt(0,.17588*7),
    'Electron acceleration is a straight line with a positive intercept and positive slope.',
    'The constant term in the electric field gives the electron a nonzero acceleration at release.')
    +graph([0,5,10,15,20],[0,200,400,600,800,1000],
      'Position x (m)','Kinetic energy (eV)',
      p=>p.curve(0,20,x=>2*x*x+7*x)+p.pt(20,940,3,gold),
      'Kinetic energy starts at zero and rises along a parabola to 940 eV at 20 meters.',
      'The curve starts with positive slope. Its slope at any position gives the force in eV per meter.'));

  place('rem9-1',2,()=>frame(
    dot(170,106,87,'none',soft)+dot(170,106,47,'none',ink)+dot(170,106)
    +line(170,106,203.23,72.77,grid,dash)+arrow(203.23,72.77,246,30,blue)
    +dot(203.23,72.77)+label(222,84,'P')+label(258,31,'E','start',blue),
    'A circular equipotential passes through P. The field arrow leaves P radially outward.',
    'The inner circle is a cross section of the equipotential. The field is perpendicular to it at P.',209));
  place('rem9-2',0,()=>frame(
    path([[43,39],[179,39],[179,175],[43,175],[43,39]],soft,dash,1.2)
    +[39,175].map(y=>dot(43,y)+dot(179,y)+label(43,y===39?24:199,'+Q')+label(179,y===39?24:199,'−2Q')).join('')
    +[[111,39,157,41.5],[111,107,157,107],[111,175,157,172.5],[179,107,225,107],[323,107,277,107]]
      .map(([x,y,a,b])=>dot(x,y)+arrow(x,y,a,b,blue)).join(''),
    'Field vectors point to the right at the four points on the square, tilted slightly inward at the top and bottom. The distant vector points left.',
    'Directions only. The distant point is shown closer to the square to keep the five arrows legible.',213));
  place('rem9-2',2,()=>graph([0,.5,1,2,3,4,5,6],[-14,-12,-10,-8,-6,-4,-2,0],
    'Position x / s','Potential energy in units of kQ² / s',
    p=>p.curve(0,6,x=>4/Math.hypot(x+.5,.5)-8/Math.hypot(x-.5,.5))+p.pt(0,-4*Math.SQRT2),
    'The potential energy starts below zero, reaches its minimum just past the right side and rises toward zero from below.',
    'The square is centered at x = 0. The approaching negative charges make the first part of the curve fall.'));

  place('bem10-62',1,()=>frame(
    line(37,22,298,22,ink,'',4)+line(37,178,298,178,ink,'',4)
    +label(322,27,'+σ')+label(322,183,'−σ')
    +path([[37,82],[298,82],[298,118],[37,118],[37,82]],soft,'',1.6)+label(167,105,'E = 0')
    +[65,114,167,220,269].map(x=>arrow(x,33,x,72,blue)+arrow(x,128,x,167,blue)).join('')
    +label(319,89,'−σ')+label(319,120,'+σ'),
    'The field is downward in both gaps and zero inside the slab. Induced negative charge is on top of the slab and positive charge is on the bottom.',
    'The equal arrows show the same field strength in both gaps. The charges induced on the slab sum to zero.',203));
  place('rem10-1',0,()=>frame(
    [71,160,250].map((x,i)=>path(samples(-1,1,t=>[x+8*(1-t*t),70+39*t]),soft,'',1.6)
      +label(x,19,['−3Q','+5Q','−Q'][i])).join('')
    +[37,138,186,277].map((x,i)=>dot(x,70)+label(x,94,'ABCD'[i])).join('')
    +label(37,56,'E = 0')+arrow(138,70,96,70,blue)+arrow(186,70,228,70,blue)+arrow(277,70,319,70,blue),
    'No field at A. The field points left at B and right at C and D.',
    'The sign of the enclosed charge gives the direction at each point to the right of the center. Arrow lengths are schematic.',123));
  place('rem10-2',0,()=>frame(
    line(33,17,33,115,soft,'',6)+line(176,17,176,115,grid,'',28)+line(326,17,326,115,soft,'',3)
    +[119,176,285].map((x,i)=>dot(x,70)+label(x,98,'ABC'[i])).join('')
    +label(176,47,'E = 0')+arrow(119,70,68,70,blue)+arrow(285,70,234,70,blue)
    +[33,176,326].map((x,i)=>label(x,139,'Plate '+(i+2))).join(''),
    'At points A and C equal field vectors point left. At B in plate 3 the field vanishes.',
    'The neutral conductor has opposite surface charges on its two faces. The adjacent gaps have equal field magnitudes.',154));
  place('rem10-2',2,()=>graph([0,[1,'D'],[2,'2D'],[3,'3D'],[4,'4D']],[0,.25,.5,.75,1],
    'Distance from release','Speed / final speed',
    p=>p.trace(samples(0,1,v=>[3*v*v,v]))+p.trace([[3,1],[4,1]])+p.pt(3,1,3,gold),
    'Speed grows as the square root of distance and becomes constant at 3D.',
    'The particle enters the hole at 3D. In the stated approximation the electric field there is zero.'));

  place('bem11-89',0,()=>frame(
    path([[50,107],[50,45],[122,45]])+line(33,107,67,107)+line(41,118,59,118)
    +path([[50,118],[50,174],[303,174],[303,118]])+line(158,118,158,174)+dot(158,174)
    +line(158,68,158,107)+line(158,68,122,45,blue,'',2.7)+line(158,68,194,45,soft,dash)
    +dot(122,45,3.5)+dot(158,68,3.5)+dot(194,45,3.5)
    +path([[194,45],[214,45],[219,37],[229,53],[239,37],[249,53],[259,37],[269,53],[274,45],[303,45],[303,107]])
    +[158,303].map(x=>line(x-19,107,x+19,107)+line(x-19,118,x+19,118)).join('')
    +label(25,117,'ε')+label(76,100,'+')+label(76,132,'−')+label(158,42,'S')
    +label(119,30,'1')+label(196,30,'2')+label(244,24,'R')
    +label(122,117,'C_{1}')+label(267,117,'C_{2}'),
    'The negative terminal and lower capacitor plates share a wire. A two-way switch connects the top of C1 to the battery or to C2 through the resistor.',
    'Position 1 charges C₁. Moving the switch to position 2 closes the charge-sharing loop through R.',192));
  place('bem11-89',2,()=>graph([0,1.5,3,4.5,6,7.5],[0,6,12,18,24],
    'Time (ms)','Charge (μC)',
    p=>p.curve(0,7.5,t=>6+18*Math.exp(-t/1.5))+p.curve(0,7.5,t=>18*(1-Math.exp(-t/1.5)),blue,dash)
      +p.tag(7.1,8,'C_{1}','end',ink)+p.tag(7.1,19.8,'C_{2}','end',blue),
    'C1 starts at 24 microcoulombs and approaches 6. C2 starts at zero and approaches 18.',
    'At each instant the two charges add to 24 μC. They become equal only at the crossing.'));

  place('bem11-93',5,()=>graph([0,.5,1,1.5,2,2.5],[0,.2,.4,[2/3,'⅔']],
    'Time after opening (ms)','Voltage across C_{2} (V)',
    p=>p.curve(0,2.5,t=>(2/3)*Math.exp(-t/.52))+p.curve(0,2.5,t=>(2/3)*Math.exp(-t/.22),blue,dash)
      +p.pt(0,2/3,3,gold),
    'Both voltages start at two thirds of a volt. The replacement decays more rapidly.',
    'The solid curve uses 26 μF. The dashed curve uses 11 μF and drops to 1/e of its starting value in 0.22 ms.'));
  place('bem11-110',3,()=>graph([0,2,4,6,8,10],[-20,-10,0,10,20],
    'Time (s)','Net charge through battery (C)',
    p=>p.curve(0,10,t=>20*(1-Math.exp(-t/2)),soft,dash)+p.curve(0,10,t=>-20*(1-Math.exp(-t/2)))+p.pt(0,0),
    'The new curve falls toward negative 20 coulombs, a reflection of the original curve across the time axis.',
    'The dashed curve starts with an uncharged capacitor. With twice the battery voltage initially on the capacitor, the current reverses.'));
  place('bem11-121',3,()=>graph([0,27,54,81,108,135],[0,1,2,3,4,5,6],
    'Time (μs)','Voltage across capacitor (V)',
    p=>p.trace([[0,6],[135,6]],blue,dash,1.5)+p.curve(0,135,t=>6*(1-Math.exp(-t/27)))
      +p.pt(0,0)+p.pt(27,6*(1-Math.exp(-1)),3,gold),
    'The capacitor voltage starts at zero, rises through 3.79 volts at 27 microseconds and approaches 6 volts.',
    'The dashed line marks the final voltage. After one time constant, the capacitor has reached about 63% of that voltage.'));
  place('bem11-123',4,()=>{
    // Read from the supplied plot. Its time scale disagrees with the printed RC values.
    const readings=[[0,0],[.5,3.3],[1,5.6],[2,8.2],[3,9.8],[4,10.8],[5,11.4],[6,11.75],[7,11.95],[8,12],[15,12]];
    const current=readings.map(([t,v])=>[t,(20-v)/10]);
    return graph([0,3,6,9,12,15],[0,.4,.8,1.2,1.6,2],
      'Time (s)','Current in R_{2} (mA)',
      p=>p.trace(current)+current.map(([t,i])=>p.pt(t,i,2.5,blue)).join(''),
      'The current falls from 2 to 0.8 milliamperes, leveling out as the capacitor reaches 12 volts.',
      'Points are approximate readings from the supplied voltage graph, converted to current with Ohm’s law.');
  });

  place('bem12-80',2,()=>graph([0,1,2,3,4,5],[0,2,4,6,8],
    'Speed (10⁶ m/s)','Acceleration (10¹³ m/s²)',
    p=>p.trace([[0,0],[5,1.312*5]])+p.pt(0,0),
    'Acceleration magnitude is proportional to speed and vanishes at rest.',
    'Speed is perpendicular to the field at P. The slope is eB/m, about 1.31 × 10⁷ per second.')
    +frame(line(32,139,328,139)+arrow(126,139,236,139)+label(217,128,'I','start')+
      outOfPage(61,65)+label(61,95,'B')+arrow(140,92,140,28,blue)+label(156,34,'a','start',blue)
      +arrow(140,92,255,92,gold)+label(265,96,'v','start',gold)+dot(140,92,4)+label(120,103,'P'),
      'An electron at P moves to the right above the wire. The magnetic field points out of the page. The acceleration points up.',
      'The electron’s charge reverses the direction of the cross product.',164));
  place('bem12-80',5,()=>frame(
    [40,142].map((y,i)=>line(52,y,332,y)+arrow(211,y,278,y)+label(25,y+5,i+1)+label(246,y-12,'I')).join('')
    +outOfPage(96,40)+label(96,68,'B_{1}')+arrow(162,40,162,110,blue,'',2.5)+label(178,98,'F_{2}','start',blue),
    'Both currents point right. The force on conductor 2 points down toward conductor 1.',
    'At the upper conductor the outward field of the lower wire pulls the two currents together.',166));

  place('bem12-91',1,()=>frame(
    dot(92,92,58,'none',soft)+arrow(92,166,92,15,grid)+arrow(164,92,16,92,grid)
    +label(108,20,'+z')+label(18,80,'+x')+intoPage(92,92)+label(80,114,'P')
    +intoPage(113,71)+label(127,63,'Q')+dot(324,92)+label(325,114,'R')+label(317,76,'B = 0','end'),
    'End view of the long solenoid with crosses at P and Q. At R the field is effectively zero.',
    'Each cross represents a field into the page, along −y. The exterior field vanishes in the ideal long-solenoid model.',180));
  place('bem12-91',2,()=>{
    const turns=Array.from({length:12},(_,i)=>46+24*i);
    return frame(turns.map(x=>intoPage(x,78)+outOfPage(x,160)).join('')
      +path([[106,116],[106,31],[250,31],[250,116],[106,116]],blue,'',2.4)
      +arrow(229,116,131,116,blue)+label(178,138,'B','middle',blue)
      +label(178,21,'ℓ')+label(269,47,'B ≈ 0','start',soft)
      +arrow(265,119,326,119,soft)+label(301,109,'+y'),
      'A rectangular Amperian loop runs along the field inside the solenoid and returns outside. It encloses the upper row of wire crossings over a length ell.',
      'Only the interior long side contributes to the circulation. The rectangle encloses Nℓ/L turns.',186);
  });

  place('bem13-4',1,()=>graph([0,2.5,5,7.5,10],[-.08,-.04,0,.04,.08],
    'Time (s)','Magnetic flux (Wb)',
    p=>p.curve(0,10,t=>.02*Math.PI*(1-.2*t))+p.pt(5,0,3,gold),
    'The signed flux falls linearly from 0.0628 to −0.0628 weber, passing through zero at 5 seconds.',
    'The upward normal defines positive flux. The constant slope gives a constant emf even as the field passes through zero.'));
  place('bem13-4',3,()=>frame(
    dot(180,94,69,'none',ink)+outOfPage(180,94)+label(198,99,'B_{ind}','start')
    +arrow(189,25.6,171,25.6,blue,'',2.5)+arrow(171,162.4,189,162.4,blue,'',2.5)
    +arrow(248.4,103,248.4,85,blue,'',2.5)+arrow(111.6,85,111.6,103,blue,'',2.5)+label(264,88,'I','start',blue),
    'Viewed from above, the current goes counterclockwise and the induced field points toward the viewer.',
    'Top view. On the near edge at the bottom of the drawing, the current flows to the right.',189));
  place('bem13-16',1,()=>frame(
    path([[74,18],[74,158],[272,158],[272,18]],ink)
    +line(74,56,272,56,soft,'',7)+arrow(122,39,218,39,blue,'',2.8)+label(170,28,'I','middle',blue)
    +arrow(298,56,298,117,gold)+label(314,92,'v','start',gold)
    +[114,173,232].map(x=>intoPage(x,90)+intoPage(x,131)).join(''),
    'The crossbar moves down through an inward field. Current in the bar flows right.',
    'The moving bar is the upper edge of the shrinking loop. Rightward current there produces a clockwise circulation.',178));
  place('bem13-26',0,()=>graph([0,.15,.3,.45,.6,.75],[0,2,4,6,8],
    'Time (ms)','Inductor voltage (V)',
    p=>p.curve(0,.75,t=>8*Math.exp(-t/.15))+p.pt(0,8,3,gold),
    'The voltage starts at 8 volts and falls exponentially toward zero.',
    'In steady state the current is constant and the inductor voltage vanishes.'));
  for(const [step,point] of [[4,'A'],[5,'B']]) {
    const atA=point==='A', xs=[0,20,40,60,80,100], axis='Added resistance R_{'+point+'} (Ω)';
    place('bem13-26',step,()=>graph(xs,[0,.15,.3,.45,.6],axis,'Maximum current (A)',
      p=>p.curve(0,100,r=>atA?12/(20+r):8/(40/3+r))+p.pt(0,.6,3,gold),
      'Maximum inductor current starts at 0.60 ampere and decreases as resistance at '+point+' increases.',
      atA?'At A the added resistance limits the current supplied by the battery.'
        :'At B the added resistor is in series with the inductor even before the switch opens.')
      +graph(xs,[0,5,10,15,20,25],axis,'Time to reach 67% (μs)',
        p=>p.curve(0,100,r=>-2000*Math.log(.67)/(40+(atA?0:r)))+p.pt(0,-50*Math.log(.67),3,gold),
        atA?'The time stays at 20 microseconds.':'The time declines from 20 microseconds toward zero.',
        atA?'Opening the switch removes the resistor at A from the decay loop.'
          :'The resistor at B remains in the loop. A larger resistance makes the current decay faster.'));
  }
  place('bem13-64',2,()=>graph([[0,''],[1,'t₁'],[2,'t₂'],[3,'t₃'],[4,'t₄'],[5,'']],
    [[-1.3,''],[-1,'−I₀'],0,[1,'+I₀'],[1.3,'']],'Time','Induced current',
    p=>[0,-1,0,1,0].map((i,x)=>p.trace([[x,i],[x+1,i]])).join('')
      +[1,2,3,4].map(x=>jump(p,x,0,x<3?-1:1)).join(''),
    'Zero before entry, negative during entry, zero inside, positive during exit and zero after exit.',
    'Clockwise is positive. Entry and exit take equal times because the speed is constant.'));
  place('bem13-66',5,()=>graph([0,1,2,3,4,5],[0,5,10,15,20,25,30],
    'Time (ms)','Bottom minus top potential (V)',
    p=>p.curve(0,5,t=>30*Math.exp(-t))+p.pt(0,30,3,gold),
    'The lower terminal is initially 30 volts above the upper terminal. The voltage decays exponentially toward zero.',
    'The polarity sustains the existing current. Both the voltage and the current decay with a time constant of 1 ms.'));
  place('bem13-81',1,()=>frame(
    path([[128,18],[232,18],[232,166],[128,166],[128,18]])
    +arrow(232,68,232,118,blue,'',2.7)+arrow(128,118,128,68,blue,'',2.7)
    +label(247,95,'I','start',blue)+intoPage(180,82)+label(180,117,'B_{ind}'),
    'A clockwise current moves down the right edge and up the left edge. Its induced magnetic field points into the page.',
    'At phase π/2 the applied field is zero, but its rate of change is greatest. The induced field points into the page.',185));
  place('bem13-81',3,()=>graph([0,[.5,'π/2'],[1,'π'],[1.5,'3π/2'],[2,'2π'],[2.5,'5π/2'],[3,'3π']],
    [[-1,'−I_{max}'],0,[1,'I_{max}']],'Phase ωt','Induced current',
    p=>p.curve(0,3,u=>Math.sin(Math.PI*u))+[.5,1.5,2.5].map(u=>p.pt(u,Math.sin(Math.PI*u),3,gold)).join(''),
    'The current follows a sine wave, starting at zero and rising to a clockwise maximum at pi over two.',
    'A positive lobe represents clockwise current. The largest currents occur when the magnetic field passes through zero.'));
})();
