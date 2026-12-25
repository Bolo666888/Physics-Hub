'use strict';

// Mechanics, oscillations and fluids. Qualitative graphs use symbolic ticks
// when there is no unique numerical scale.
(() => {
  const {place,plot,frame,line,path,label,dot,arrow,ink,gold,blue,mint,soft,grid,foreground,dash}=APSolutionFigures;
  const {PI,sin,cos,sqrt}=Math;
  function graph(id,step,xs,ys,xlabel,ylabel,paint,alt,note) {
    place(id,step,()=>{
      const tools=plot(xs,ys,xlabel,ylabel);
      return frame(tools.axes+paint(tools),alt,note);
    });
  }
  function force(x,y,u,v,name,tx,ty,color=ink,align='middle') {
    return arrow(x,y,x+u,y+v,color,'',2.6)+label(tx,ty,name,align,color,14);
  }
  const point=(x,y)=>dot(x,y,4.5,foreground);
  const time='Time',speed='Speed',velocity='Velocity';
  const T=[0,[1,'t₁'],[2,'2t₁']];
  const blockSpeed=[0,[1,'v₀']];
  const springX=[[-1,'−A'],[-.5,'−A/2'],0,[.5,'A/2'],[1,'A']];

  graph('b1-11',0,[0,1,2,3,4],[0,2,4,6,8,10],'Time (s)','Speed (m/s)',
    ({trace,tag})=>trace([[0,0],[0,10],[4,0]],'none','fill-opacity=".11"',0,blue)
      +trace([[0,10],[4,0]])+tag(1.04,2.2,'Area = 20 m'),
    'Speed falls linearly from 10 m/s to rest after four seconds. The area of the triangle is 20 m.',
    'The base is 4 s. A triangle with that base and area 20 m must be 10 m/s tall.');
  graph('b1-98',2,[0,1,2,3,4,5],[0,5,10,15,20],'Time (s)','Rocket height (m)',
    ({curve,pt,tag})=>curve(0,3,t=>5*t*t/3)+curve(3,5,t=>20-5*(t-4)**2,gold)
      +pt(3,15,3.4,foreground)+pt(4,20,3.4,foreground)+tag(2.44,17,'Cutoff','middle',soft)+tag(4,15.4,'Peak','middle',gold),
    'Height increases from zero, reaching 15 m at 3 s and 20 m at 4 s, then falls to 15 m at 5 s.',
    'The slope matches the velocity throughout. At cutoff only the curvature changes. At the peak the slope vanishes.');
  graph('b1-111',0,[0,[1,'t_{B}'],[1.5,'t_{A}/2'],[3,'t_{A}']],[[-2,'v final'],[-1,'−v₀'],0,[1,'+v₀']],time,velocity,
    ({trace,tag,pt})=>trace([[0,1],[3,-2]])+trace([[0,-1],[1,-2]],gold)
      +pt(1,-2,3.7,gold)+pt(3,-2,3.7,ink)+tag(1.36,.26,'Rock A','start',ink)
      +tag(.63,-1.31,'Rock B','start',gold),
    'Two parallel descending lines with opposite starting velocities end at the same negative velocity. Rock B lands first.',
    'One possible cliff height is shown. The two velocity lines have the same slope, and A reaches the ground later.');
  graph('r1-1',0,[0,[1,'t₁']],[[-1,'−gt₁'],0,[.8,'v_{L}']],time,'Velocity components',
    ({trace,tag})=>trace([[0,.8],[1,.8]])+trace([[0,0],[1,-1]],gold)
      +tag(.45,.54,'Horizontal vₓ','middle',ink)+tag(.37,-.69,'Vertical vᵧ','middle',gold),
    'The horizontal velocity stays positive and constant. The vertical component starts at zero and becomes more negative.',
    'Both components share the same clock. A horizontal launch starts with zero vertical velocity.');
  place('r1-2',0,()=>{
    const x=t=>131+12.7*t;
    let body=label(132,21,'Start')+line(x(0),29,x(0),106,soft,dash)
      +label(16,57,'A','middle',ink)+label(16,101,'B','middle',gold);
    for(const y of [52,96]){
      body+=line(x(-8),y,x(16),y,grid);
      for(let i=-8;i<=16;i++)body+=line(x(i),y-7,x(i),y+7,grid,'',1);
    }
    for(const pos of [1,4,9,16])body+=dot(x(pos),52,3.7,ink)+dot(x(-pos/2),96,3.7,gold);
    for(let i=-8;i<=16;i+=4)body+=label(x(i),123,i,'middle',soft,12);
    return frame(body,'Four positions of A are 1, 4, 9 and 16 squares right of zero. B moves half as far left at each instant.',
      'The gaps widen as both cars speed up. At the same instant B is half as far from the starting line.',138);
  });
  graph('r1-2',2,[0,[1,'t₀']],[[-.5,'−½v'],0,[1,'v']],time,'Velocity, with v = a₀t₀',
    ({trace,tag})=>trace([[0,0],[1,1],[1,0]],'none','fill-opacity=".13"',0,ink)
      +trace([[0,0],[1,-.5],[1,0]],'none','fill-opacity=".15"',0,gold)
      +trace([[0,0],[1,1]])+trace([[0,0],[1,-.5]],gold)+tag(.83,.31,'Car A','middle',ink)+tag(.83,-.15,'Car B','middle',gold),
    'A gains speed twice as quickly as B. Their two triangular areas have opposite signs.',
    'Use the magnitude of each shaded area for distance. A travels twice as far as B.');
  place('r2-1',0,()=>frame(
    line(134,105,134,19,grid,dash)+force(134,105,105,-76,'T',256,32)
      +force(134,105,0,76,'mg',157,182,gold)+point(134,105)
      +'<path d="M134 73A32 32 0 0 1 160 86" fill="none" stroke="var(--soft)"/>'
      +label(155,67,'θ','middle',soft),
    'A longer tension arrow runs up and to the right along the string. The weight arrow points down.',
    'The vertical part of the tension balances the weight. Its remaining component points toward the center.',207));
  place('r2-2',0,()=>frame(
    line(51,40,301,184,soft,dash)+force(165,106,39,-67.55,'N',222,33)
      +force(165,106,-39,-22.52,'fₖ',105,95,mint)+force(165,106,0,90.07,'mg',190,194,gold)+point(165,106),
    'The slope falls to the right. Normal points up-right, kinetic friction up-left and weight straight down.',
    'At constant velocity these three arrows add to zero. Use only the actual forces in the diagram.',215));
  graph('r2-2',3,T,blockSpeed,time,speed,({trace,tag})=>trace([[0,1],[1,1],[2,.28]])
    +tag(.45,.76,'On ramp','middle',soft)+tag(1.31,.36,'On level ground','middle',soft),
    'The speed is constant through t₁ and then decreases linearly while remaining positive at 2t₁.',
    'The speed is continuous at the transition. Its slope changes when the downhill component of weight vanishes.');
  graph('r2-2',4,[0,[1,'End']],[0,[.5,'v₀'],[1,'']],time,'Speed on the steeper ramp',
    ({trace})=>trace([[0,.5],[1,.94]]),
    'The speed now starts at the same v₀ and rises at a constant rate during the descent.',
    'A constant unbalanced downhill force gives the graph a constant positive slope.');
  place('r3-1',0,()=>frame(
    '<path d="M67 76 Q180 -23 293 76" stroke="var(--fig-axis)" stroke-width="4" fill="none"/>'
      +force(175,37,0,94,'mg',150,131,gold)+force(185,37,0,65,'N',206,105)
      +dot(180,37,6,foreground)+label(180,169,'Toward the center','middle',soft),
    'At the very top of the loop, side-by-side arrows for gravity and contact force point down.',
    'Two interactions supply the required inward force. The normal force depends on the release height.',185));
  place('r3-2',0,()=>{
    let s=label(36,19,'Energy divisions','start');
    for(let i=0;i<5;i++)s+=label(22,147-i*27,i,'middle',soft,12)+line(36,143-i*27,339,143-i*27,grid,'',1);
    for(const [i,k] of [0,4,3].entries()) {
      const x=82+i*104;
      for(const [j,h] of [k,4-k].entries()){
        const cx=x-17+34*j, color=j?gold:ink;
        s+='<rect x="'+(cx-12)+'" y="'+(143-27*h)+'" width="24" height="'+27*h+'" rx="2" fill="'+color+'" fill-opacity=".72"/>'
          +line(cx-11,143,cx+11,143,color)+label(cx,161,j?'Uₛ':'K','middle',color);
      }
      s+=label(x,186,['x = −A','x = 0','x = A/2'][i]);
    }
    return frame(s,'At minus A all four energy units are elastic. At zero all four are kinetic. At A/2 three are kinetic and one is elastic.',
      'Count the two bars together at each position. Their total stays at four divisions.',201);
  });
  graph('r3-2',2,springX,[0,[.25,'¼E'],[.5,'½E'],[.75,'¾E'],[1,'E']],'Position','Energy',
    ({curve,tag,pt})=>curve(-1,1,x=>x*x,gold)+curve(-1,1,x=>1-x*x)+tag(0,.84,'Kinetic','middle',ink)
      +tag(0,.19,'Elastic','middle',gold)+pt(.5,.25,3.5,gold)+pt(.5,.75,3.5,ink),
    'Spring potential energy is an upward parabola. Kinetic energy is its upside-down complement.',
    'At half the amplitude the spring holds one quarter of the energy. The block carries the other three quarters.');
  graph('r4-1',0,[0,[1,'t_{C}'],[2,'t_{max}']],[0,[1/6,'Kᵢ / 6'],[1,'Kᵢ']],time,'Total kinetic energy',
    ({trace,curve,tag})=>trace([[0,1],[1,1]])+trace([[1,1],[1,1/6]],gold,dash)
      +curve(1,2,t=>cos((t-1)*PI/2)**2/6)+tag(.5,.82,'Before impact','middle',soft)+tag(1.55,.32,'Swing','middle',soft),
    'Kinetic energy drops from the initial value to one sixth at impact and smoothly reaches zero as the pair swings up.',
    'A brief collision accounts for the sudden loss. The rising pair then trades kinetic energy for gravitational energy.');
  place('r4-2',0,()=>{
    let s='';
    for(const [x,dx,t] of [[84,36,'0.9t₁'],[286,-72,'1.1t₁']]){
      s+=label(x,20,t)+force(x,105,0,-54,'N',x+16,51)+force(x,105,0,54,'mg',x+23,160,gold)
        +force(x,105,dx,0,'F',x+dx,90,mint)+point(x,105);
    }
    return frame(s,'Each diagram has balanced normal force and weight. A rightward force becomes a leftward force twice as large.',
      'The horizontal arrow reflects the slope of momentum, even when momentum itself still points right.',178);
  });
  graph('r4-2',2,[0,[1,'t₁'],[1.5,'1.5t₁'],[2,'2t₁']],[[-2,'−2a₀'],[-1,'−a₀'],0,[1,'a₀']],time,'Acceleration',
    ({trace})=>trace([[0,1],[1,1]])+trace([[1,-2],[1.5,-2]],gold)+trace([[1.5,0],[2,0]],mint),
    'Acceleration is positive a₀, then negative twice a₀ for half the duration, then zero.',
    'The positive and negative areas cancel. The cart finishes at its starting velocity of zero.');

  const ring=(x,y,r)=>dot(x,y,r,'var(--fig-object)','var(--fig-axis)');
  place('b5-11 w-2',0,()=>frame(
    label(89,19,'Roll 1')+label(249,19,'Roll 2')+ring(89,84,36)+ring(249,84,36)
      +force(89,84,0,84,'Mg',115,163,gold)+force(249,84,0,84,'Mg',275,163,gold)
      +force(285,84,0,-28,'T',303,60)+point(89,84)+point(249,84),
    'Both rolls have equal weights through the center. Roll 2 also has an upward tension of one third the weight at the right rim.',
    'The upward pull on Roll 2 both reduces its downward acceleration and turns it around its center.',187));
  graph('b5-11 w-2',3,[0,[1,'t₁']],[0,[2/3,'⅔ v₁'],[1,'v₁']],time,speed,
    ({trace,tag,pt})=>trace([[0,0],[1,1]])+trace([[0,0],[1,2/3]],gold)+pt(1,1)+pt(1,2/3,3.5,gold)
      +tag(.57,.73,'Roll 1','middle',ink)+tag(.79,.37,'Roll 2','middle',gold),
    'Both speed graphs are straight lines from zero. Roll 2 reaches two thirds of the speed of Roll 1 at the common final time.',
    'The two triangles have the same base. The area for Roll 2 shows its smaller drop distance.');

  // Two time plots with a common time base for angular velocity and acceleration.
  function angular(oil) {
    const x=t=>63+262*t;
    const v=t=>oil&&t>.5?.5-Math.log(t+.5):1-t;
    const a=t=>oil&&t>.5?-1/(t+.5):-1;
    let body='';
    for(const [i,title] of ['Angular velocity','Angular acceleration'].entries()) {
      const y=i?193:125;
      const f=i?a:v;
      body+=label(55,i?175:20,title,'start')
        +line(63,y,325,y,soft,'',1.2)+line(63,i?185:37,63,i?282:125,soft,'',1.2)
        +line(194,i?193:37,194,i?282:125,grid,dash)
        +label(53,y+4,'0','end',soft)
        +label(53,i?272:54,i?'−α₀':'ω₀','end',soft)
        +path(Array.from({length:101},(_,j)=>[x(j/100),y-75*f(j/100)]),i?gold:ink);
      for(const [t,txt] of [[.5,'t₁/2'],[1,'t₁']])body+=label(x(t),i?302:145,txt,'middle',soft);
    }
    return frame(body,oil?'After the halfway time, angular acceleration becomes less negative and the angular speed decreases less rapidly. It remains positive at t₁.':
      'Angular velocity decreases linearly to zero. Angular acceleration stays at a negative constant.',
      oil?'One possible response to oil. The disk is still slowing, even while its acceleration moves closer to zero.':
        'The lower graph is the slope of the upper one. Here α₀ is the positive magnitude of the deceleration.',314);
  }
  place('b5-38',0,()=>angular(false));
  place('b5-38',2,()=>angular(true));

  function rolling(fraction,spokes) {
    const x=182,y=93,r=53;
    const wx=x-r*.5,wy=y+r*sqrt(3)/2;
    let s=line(wx-109,wy-109/sqrt(3),wx+150,wy+150/sqrt(3),soft,dash)+ring(x,y,r);
    if(spokes)for(const a of [0,2*PI/3,4*PI/3])s+=line(x,y,x+r*sin(a),y-r*cos(a),grid,'',4);
    const w=116,f=w*.5*fraction,n=w*sqrt(3)/2;
    s+=force(wx,wy,.5*n,-n*sqrt(3)/2,'N',224,54)
      +force(x,y,0,w,'Mg',205,208,gold)+force(wx,wy,-f*sqrt(3)/2,-f/2,'Static friction',81,144,mint)
      +point(x,y)+point(wx,wy);
    return frame(s,'A round body on a ramp descending to the right. Weight runs down from its center. At contact the normal points through the center and friction points uphill.',
      'Follow each line of action. Only friction misses the center, so only friction produces a torque about the center.',230);
  }
  place('b5-53',0,()=>rolling(1/3,false));
  place('b5-59',0,()=>rolling(.40,true));
  graph('b5-56',3,[0,[1,'t_{C}'],[5/3,'']],[[-2,'−'],0,[2,'+']],time,'Angular velocity',
    ({trace,tag})=>trace([[0,0],[1,1]])+trace([[1,1],[5/3,-5/3]],gold)+tag(.84,1.36,'String cut','middle',soft)
      +tag(.80,-.98,'Clockwise','middle',gold),
    'Angular velocity grows linearly up to the cut, then decreases more steeply, passes through zero and becomes negative.',
    'Both lines meet at the cut. The new torque reverses the acceleration immediately, and the rotation reverses later.');
  for(const rough of [false,true]) {
    const id=rough?'b5-117':'b5-116';
    const ts=[0,[1,'T'],[2,rough?'Stop':'2T']];
    graph(id,4,ts,[0,[1,'θ(T)'],[rough?2:3,'']],time,'Angular displacement',
      ({curve})=>curve(0,1,t=>t*t)+curve(1,2,t=>2*t-1-(rough?(t-1)**2:0),gold),
      rough?'The rising position curve changes from concave up to concave down and levels off after release.':
        'A concave-up rise joins a straight line with the same slope at release.',
      rough?'The example uses a stopping interval of T. A different friction torque would change this duration.':
        'A constant positive angular speed leaves the displacement increasing at a steady rate.');
    graph(id,5,ts,[0,[1,'ω(T)']],time,'Angular velocity',
      ({trace})=>trace([[0,0],[1,1]])+trace([[1,1],[2,rough?0:1]],gold),
      rough?'Angular speed rises linearly before release and falls linearly to zero afterward.':'Angular speed rises linearly to release and then stays constant.',
      rough?'The post-release slope is constant and negative until the top stops.':'The horizontal section shows the top coasting without an external torque.');
    graph(id,6,ts,[[-1,'−α₀'],0,[1,'α₀']],time,'Angular acceleration',
      ({trace})=>trace([[0,1],[1,1]])+trace([[1,rough?-1:0],[2,rough?-1:0]],gold),
      rough?'Constant positive acceleration changes to a constant negative value while friction slows the top.':
        'Positive constant angular acceleration drops to zero when the string comes off.',
      rough?'Equal acceleration magnitudes are shown for illustration. Friction determines the actual negative value.':
        'Acceleration can change abruptly at T, even though angular velocity is continuous.');
  }
  place('r5-1',0,()=>frame(ring(164,120,54)+point(164,120)
    +force(164,120,0,-101,'Axle',195,22,mint)+force(164,120,0,66,'Mg',142,188,gold)
    +force(218,120,0,35,'F_{S}',237,158)+point(164,120)+point(218,120),
    'A long upward force at the axle balances the weight at the center and a downward string pull at the right rim.',
    'The axle holds the center still. The offset string force can still start the pulley turning.',210));
  function bar(moved) {
    const tx=moved?241:151;
    const gx=241,y=130;
    const scale=moved?.5:1;
    return frame(line(61,y,331,y,'var(--fig-axis)','',9)+line(61,15,61,183,grid,'',3)
      +force(tx,y,-90*scale,-106*scale,'Tension',moved?189:107,moved?65:23)
      +force(gx,y,0,53,'Mg',266,185,gold)
      +force(61,y,90*scale,moved?0:53,'Pivot',moved?94:174,moved?116:187,mint)
      +point(61,y)+point(tx,y)+point(gx,y)+label(tx+12,116,moved?'2L/3':'L/3')
      +(moved?'':label(gx,116,'2L/3')),
    moved?'With tension at the center of mass the vertical components balance. The hinge supplies only a rightward force.':
      'Weight acts two thirds of the way along the bar. Tension acts at one third. The pivot force points down and right.',
    moved?'The two vertical forces now act at the same lever arm. A horizontal force at the pivot balances the horizontal part of tension.':
      'Tension acts at half the lever arm of the weight, so its upward component is twice the weight.',204);
  }
  place('r5-2',0,()=>bar(false));
  place('r5-2',3,()=>bar(true));
  graph('r5-2',2,[0,30,60,90],[[-1,'−α_{b}'],0,[1,'α_{b}']],'Angle below horizontal (°)','Angular acceleration',
    ({curve,pt,tag})=>curve(0,90,x=>(8*cos(x*PI/180)-1)/7)+pt(180*Math.acos(1/8)/PI,0,3.8,gold)
      +tag(79,-.35,'≈ 83°','middle',gold),
    'The curve is flat at first and bends down from the initial positive value, crossing zero near 83 degrees.',
    'The gravitational torque weakens as the bar swings down. The opposing torque wins just before vertical.');

  place('r6-1',0,()=>frame(line(32,99,328,99,grid,'',15)+force(71,99,0,67,'Dart',98,166,gold)
    +force(180,99,0,-67,'Axle',208,36)+point(71,99)+point(180,99)+label(274,73,'Top view','middle',soft),
    'The force from the dart is down the page to the left of center. The axle exerts an equal opposite force at the center.',
    'The two forces balance in translation. The offset force still produces an angular impulse.',185));
  place('r6-2',0,()=>frame(
    '<ellipse cx="182" cy="140" rx="133" ry="106.4" fill="none" stroke="var(--fig-axis)" stroke-dasharray="4 5"/>'
    +line(182,33.6,102.2,140,grid,dash)+dot(102.2,140,10,gold)
    +label(102,168,'Planet','middle',gold)+label(31,144,'A')+label(168,24,'B')+label(334,144,'C')
    +force(49,140,0,-85,'v',36,54)+force(182,33.6,42.5,0,'v',238,37)
    +force(49,140,33,0,'a',73,126,mint)+force(182,33.6,-27,36,'a',166,82,mint)
    +point(49,140)+point(182,33.6)+point(315,140),
    'At the left end velocity is up and acceleration right. At the top velocity is right and acceleration down-left toward the planet.',
    'Velocity follows the tangent. The green acceleration arrows show direction only and point toward the focus occupied by the planet.',264));
  graph('r6-2',2,[0,[1,'r_{A}'],[2.5,'r_{B}'],[4,'r_{C}']],[0,[1,'K_{A}'],[2,'2K_{A}']],'Distance to planet','Kinetic energy',
    ({curve,pt,tag})=>curve(1,4,r=>(1/r-.2)/.8)+pt(1,1,3.4,foreground)+pt(2.5,.25,3.4,gold)+pt(4,1/16,3.4,foreground)
      +tag(2.5,.53,'K_{B} = K_{A}/4','middle',gold),
    'Kinetic energy decreases steeply from K at A and then more gradually, remaining positive at C.',
    'The orbit never reaches distances below r at A or beyond r at C, so the curve ends at the two marked endpoints.');
  place('r7-1',0,()=>frame(force(140,94,0,-65,'Normal',181,32)+force(140,94,0,65,'Weight',179,165,gold)
    +force(140,94,50,0,'Static friction',209,99,mint,'start')+point(140,94),
    'The top block has equal upward and downward forces and a rightward static friction force.',
    'The spring touches the lower block. Static friction accelerates the upper one.',189));
  place('r7-2',0,()=>frame(label(64,25,'T/2')+label(180,25,'3T/4')+label(296,25,'T')
    +arrow(64,94,64,137,gold)+arrow(296,94,296,51,ink)+point(64,94)+point(180,94)+point(296,94)
    +label(180,120,'a = 0','middle',soft)+label(64,169,'Top')+label(180,169,'Equilibrium')+label(296,169,'Bottom'),
    'At the top acceleration is downward, at equilibrium zero and at the bottom upward by the same amount.',
    'Acceleration points toward equilibrium, even at the turning points where speed is zero.',185));
  const heights=[.8,.9,1];
  graph('r7-2',2,heights,[0,[1,'v_{max}']],'Height / maximum height','Upward velocity',
    ({curve,pt})=>curve(.8,1,h=>sqrt(Math.max(0,1-(10*h-9)**2)))+pt(.9,1,3.5,gold),
    'The upper half of an ellipse has zeros at the two turning heights and a maximum at equilibrium.',
    'The horizontal coordinate is height. The two ends of the arch have vertical tangents.');
  graph('r7-2',3,heights,[[-1,'−a₀'],0,[1,'a₀']],'Height / maximum height','Acceleration',
    ({trace,pt})=>trace([[.8,1],[1,-1]])+pt(.9,0,3.5,gold),
    'The acceleration falls in a straight line from its positive maximum through zero at equilibrium to its negative minimum.',
    'The slope is negative because the restoring force opposes displacement from equilibrium.');

  graph('b8-9 w-1',2,[0,[1,'d'],[6,'D']],[0,[1,'v₀']],'Water height','Exit speed',
    ({curve,trace,pt})=>trace([[0,0],[1,0]],gold)+curve(1,6,h=>sqrt((h-1)/5))+pt(6,1,3.5,foreground),
    'No flow occurs below valve height d. A square-root curve rises from d to the specified initial speed and height.',
    'Only the depth above the opening drives the jet. Four times this depth gives twice the speed.');
  place('r8-2',0,()=>frame(force(180,111,0,-91,'Buoyancy',230,23,mint)
    +force(175,111,0,58,'Weight',136,170,gold)+force(185,111,0,33,'Tension',222,148)+dot(180,111,6,foreground),
    'The upward buoyancy arrow balances the downward weight and the downward tension of a string anchored below the object.',
    'The string holds the sphere down. Cutting it leaves an upward net force equal to the former tension.',192));
  graph('r8-2',2,[0,[1,'h']],[0,[1,'v(h)']],'Height above release point','Upward speed',
    ({curve})=>curve(0,1,sqrt),
    'A rising square-root curve starts at zero speed and gradually flattens as the sphere rises from zero to h.',
    'Speed grows linearly in time. At each later instant the sphere covers a greater distance per second.');
})();
