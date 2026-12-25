'use strict';

// Worked diagrams for Physics C Mechanics. Graphs with unspecified scales
// use the characteristic time, speed or force of the problem as the unit.
(() => {
  const {place,plot,frame,line,label,dot,arrow,ink,gold,blue,mint,soft,grid,foreground,dash}=APSolutionFigures;
  const {PI,sin,cos,sqrt}=Math;
  function chart(xs,ys,xName,yName,paint,alt,caption) {
    const axes=plot(xs,ys,xName,yName);
    return frame(axes.axes+paint(axes),alt,caption);
  }
  const graph=(id,step,...args)=>place(id,step,()=>chart(...args));
  const point=(x,y)=>dot(x,y,4,foreground);
  const force=(x,y,dx,dy,str,tx,ty,color=ink)=>
    arrow(x,y,x+dx,y+dy,color,'',2.5)+label(tx,ty,str,'middle',color,14);
  const rim=(x,y,r)=>dot(x,y,r,'none',soft);
  const time='Time', velocity='Velocity';
  const half=[0,[.5,'½'],1];
  const quarterTicks=[0,[.25,'T/4'],[.5,'T/2'],[.75,'3T/4'],[1,'T']];
  const signed=[[-1,'−1'],0,1];

  graph('rmc1-1',0,[0,[.5,'t_{R}/2'],[1,'t_{R}'],[1.5,'']],[[-1,'−c'],0,[1,'c'],[2,'2c']],time,'Acceleration',
    ({trace,pt})=>trace([[0,-1],[1.5,2]])+pt(.5,0,3.5,gold)+pt(1,1,3.5,gold),
    'A rising line from negative c crosses zero at half the return time and reaches c at the return time.',
    'At the minimum of the velocity curve its slope is zero. When velocity returns to zero the slope is already positive.');
  place('rmc1-2',0,()=>frame(
    label(135,21,'t₁ = P/(2Q)')+label(275,21,'t₂ = 3P/(2Q)')+line(16,35,344,35,grid)
    +label(12,72,'a','start',gold,15)+label(12,130,'v','start',ink,15)
    +arrow(135,67,181,67,gold)+arrow(275,67,229,67,gold)
    +arrow(135,125,185,125)+arrow(275,125,325,125)
    +point(135,67)+point(275,67)+point(135,125)+point(275,125),
    'Acceleration points right at the first instant and left at the second. Velocity points right at both instants.',
    'The two instants are equally far from the time of peak speed. The car speeds up first and slows down later.',156));
  graph('rmc1-2',2,[0,[1,'P/Q'],[2,'2P/Q'],[3,'3P/Q']],[[-4,''],[-2,''],[-.8,'−u'],0,[1,'v_{max}'],[1.6,'']],
    time,velocity,({curve,tag})=>curve(0,3,t=>2*t-t*t)+curve(0,3,t=>2*t-t*t-.8,blue)
      +tag(1.84,.85,'Car','start',ink)+tag(.45,-1.55,'Bicycle frame','start',blue),
    'The car velocity is a downward parabola. The bicycle-frame velocity is shifted down by a constant u.',
    'The bicycle speed sets the vertical gap. Subtracting it leaves the acceleration unchanged.');

  // Five individual force prompts, including the zero-friction case.
  place('bmc2-55',0,()=>{
    let s=label(82,20,'Block 1')+label(262,20,'Block 2')+line(174,10,174,170,grid);
    s+=force(82,110,0,-46,'N₁',103,67)+point(82,110)+label(82,151,'f₁ = 0','middle',soft);
    s+=force(262,110,0,-69,'N₂',283,48)+force(262,110,55,0,'T',331,114,blue)
      +force(262,110,-55,0,'f₂',207,96,gold)+point(262,110)+label(262,151,'T = f₂','middle',soft);
    return frame(s,'Block 1 has an upward normal force and no friction. On block 2 normal points upward, friction left and tension right.',
      'Only the requested forces are shown. The upper block needs no horizontal force to remain at rest.',179);
  });
  place('bmc2-60',0,()=>frame(
    label(88,19,'Level track')+label(261,19,'Incline')
    +line(17,102,158,102,soft,dash)+line(196,72,331,135,soft,dash)
    +force(88,102,0,-57,'N',105,49)+force(88,102,0,57,'mg',109,162,gold)
    +force(88,102,44,0,'F',143,95,blue)+point(88,102)
    +force(261,102,22,-47,'N',298,52)+force(261,102,0,57,'mg',282,162,gold)
    +force(261,102,40,19,'F',314,116,blue)+point(261,102),
    'The same thrust acts along each track, toward the right or down the incline. Weight is vertical and the normal is perpendicular to each track.',
    'The incline is exaggerated to separate the directions. The normal and thrust turn with the track.',181));
  graph('rmc2-1',2,[0,[1,'t_{h}'],[2,''],[3,''],[4,'']],[[-2,'−2g'],[-1,'−g'],0,[1,'g']],time,'Acceleration',
    ({curve,pt,tag})=>curve(0,4,t=>-(2**(1-t)))+pt(1,-1,3.8,gold)+tag(1.24,-1.25,'Highest point','start',gold),
    'Acceleration rises from below negative g and passes through negative g at the highest point. It remains negative throughout.',
    'One possible launch speed is shown. In the limit of a very long descent, drag balances gravity.');
  place('rmc2-2',0,()=>frame(
    label(91,20,'Block A')+label(267,20,'Block B')+line(19,54,162,137,soft,dash)
    +force(91,96,29,-50,'N',135,46)+force(91,96,0,78,'4Mg',118,179,gold)
    +force(91,96,23,13,'T',130,108,blue)+point(91,96)
    +force(267,96,0,-26,'T',284,70,blue)+force(267,96,0,39,'Mg',292,137,gold)+point(267,96),
    'A has weight downward, normal up and right and tension down and right. B has tension upward and weight downward.',
    'Directions only. The string runs to a pulley at the bottom of the incline, so it pulls A downhill.',196));
  const slopeTicks=[[0,'0°'],[30,'30°'],[60,'60°'],[90,'90°']];
  const incline=x=>sin(x*PI/180);
  const netB=x=>(1+4*incline(x))/5;
  graph('rmc2-2',2,slopeTicks,[0,1,2,3,4,5],'Incline angle θ','Net force in units of Mg',
    ({curve,tag})=>curve(0,90,x=>4*netB(x))+curve(0,90,netB,blue)
      +tag(73,4.25,'A','middle',ink,15)+tag(73,1.34,'B','middle',blue,15),
    'The net force on A rises from 0.8 to 4 Mg. The net force on B rises from 0.2 to 1 Mg.',
    'The string fixes equal acceleration magnitudes. The net force on the heavier block is four times as large.');
  graph('rmc2-2',3,slopeTicks,[0,1,2,3,4,5],'Incline angle θ','Force on A in units of Mg',
    ({curve,tag})=>curve(0,90,x=>4*netB(x),soft,dash)+curve(0,90,x=>4*incline(x))
      +tag(25,3.68,'Connected','middle',soft)+tag(52,1.55,'String removed','middle',ink),
    'The force on A without the string starts at zero and rises to meet the original curve at 90 degrees.',
    'With no tension, the downhill component of weight supplies the entire net force.');

  place('rmc3-2',0,()=>frame(
    line(39,26,308,181,soft,dash)+force(164,98,39,-67.55,'N',221,31)
    +force(164,98,-39,-22.52,'T',112,64,blue)+force(164,98,0,90.07,'mg',188,194,gold)+point(164,98),
    'Weight points straight down, tension up the incline and the normal perpendicular to it. Weight is twice the tension.',
    'The two support forces add to a vertical vector that cancels the weight of the cart.',213));
  graph('rmc3-2',2,[[1,'x₀'],[1.5,''],[2,'2x₀'],[2.5,''],[3,'3x₀']],[[-1,''],[-.5,''],0,[.25,'']],
    'Position','Power delivered by F',({curve,trace,pt})=>curve(1,2,x=>-.9*sqrt(1-.7*(x-1)))
      +trace([[2,-.9*sqrt(.3)],[2,0]],soft,dash,1.3)+pt(2,-.9*sqrt(.3),3.5,'var(--inset)',ink)
      +trace([[2,0],[3,0]])+pt(2,0,3.5),
    'Power is negative and rises toward zero. At twice x₀ the force switches off and power jumps to zero.',
    'Only the sign and trend are fixed. The open dot shows the limiting power just before the force stops acting.');

  graph('rmc4-1',0,[0,[1,'t_{max}'],[2,''],[3,''],[4,'']],signed,time,'Net force on cart 1 in units of Mg',
    ({curve,trace,pt})=>trace([[0,-.35],[4,-.35]],gold,dash,1.4)+curve(0,4,t=>.35**t-.35)+pt(1,0,3.7,gold),
    'Net force decreases from positive to negative, passing through zero when the cart reaches maximum velocity.',
    'Example with sin θ = 0.35. As the fan force dies away, the net force approaches the dashed gravity component.');
  place('rmc4-2',0,()=>frame(
    label(96,19,'Child')+label(251,19,'Adult')
    +force(96,116,0,-37,'N',113,79)+force(96,116,0,37,'Mg',118,155,gold)
    +force(96,116,-53,0,'F',32,121,blue)+point(96,116)
    +force(251,116,0,-74,'N',267,44)+force(251,116,0,74,'2Mg',278,193,gold)
    +force(251,116,53,0,'F',315,121,blue)+point(251,116),
    'Vertical force arrows on the adult are twice as long as those on the child. Horizontal pushes have equal size and opposite directions.',
    'The contact forces form a third-law pair. Each skater’s own normal force balances their weight.',211));
  graph('rmc4-2',2,[[-1,'−t₁'],0,[1,'t₁']],[[-1,''],0,[1,''],[2,'']],time,'Position',
    ({trace,tag})=>trace([[-1,-1],[0,0]],soft)+trace([[0,0],[1,5/3]],ink)
      +trace([[0,0],[1,1]],blue,dash)+trace([[0,0],[1,-1/3]],mint)
      +tag(.69,1.44,'A','middle',ink,15)+tag(.89,.51,'S','middle',blue,15)+tag(.81,-.62,'C','middle',mint,15),
    'After the push, A has a steeper positive slope, C has a small negative slope and S continues on the original line.',
    'The dashed line tracks the center of mass. Its slope remains v₀ through the push.');

  place('bmc5-16',0,()=>frame(
    rim(180,95,54)+line(126,13,126,95,grid,dash)
    +force(126,95,0,-32,'T',109,63,blue)+force(180,95,0,96,'Mg',202,194,gold)
    +point(180,95)+point(126,95),
    'Tension is upward at the left edge. The larger weight force points downward at the center.',
    'The weight acts through the center, so only the string exerts a torque about that point.',213));
  place('bmc5-30',0,()=>frame(
    line(48,102,312,102,soft,'',6)+force(48,102,104,-40,'Hinge',141,48)
    +force(180,102,0,80,'Mg',202,185,gold)+force(312,102,0,20,'mg',312,143,gold)
    +force(312,102,-104,-60,'T',202,29,blue)+label(264,94,'30°','middle',soft)
    +point(48,102)+point(180,102)+point(312,102),
    'Hinge reaction is up-right at the left end. Rod weight acts at the center. Cable tension is up-left and block weight down at the far end.',
    'Take torques about the hinge. The rod’s weight has half the lever arm of the downward pull at the tip.',204));
  place('bmc5-45',0,()=>frame(
    line(40,113,320,113,soft,'',6)+force(40,113,0,44,'Spring',40,181,blue)
    +force(110,113,0,-88,'Support',155,28)+force(180,113,0,44,'mg',180,181,gold)
    +point(40,113)+point(110,113)+point(180,113),
    'Spring pulls down at the left tip and weight pulls down at the center. The pivot between them pushes up with twice either force.',
    'The two downward forces are equally far from the pivot on opposite sides.',201));
  graph('bmc5-45',2,[0,[.5,'t₁/2'],[1,'t₁']],[0,[.5,''],[1,'|α₀|']],time,'Angular acceleration magnitude',
    ({curve})=>curve(0,1,t=>cos(PI*t/2)),
    'The magnitude starts at its largest value, initially flat, and decreases to zero with increasingly negative slope.',
    'The board reaches the horizontal equilibrium position one quarter of a cycle after release.');
  place('rmc5-2',0,()=>frame(
    rim(172,104,53)+line(71,107,249,209.8,grid,dash)+line(95,59.54,258,153.65,grid,dash)
    +force(145.5,149.9,74,42.72,'T',234,193,blue)+force(172,104,0,58,'Mg',195,157,gold)
    +force(172,104,-14,-82,'Axle',127,24)+point(172,104)+point(145.5,149.9),
    'Tension acts down and right along the lower tangent. Weight points down from the center. The axle force points up and left.',
    'Directions and contact points are shown. The axle keeps the center fixed while tension causes rotation.',220));
  place('rmc5-2',2,()=>{
    const xs=[0,[1,'']],ys=[0,[1,'']];
    return chart(xs,ys,time,'Angular displacement Δθ',({curve})=>curve(0,1,t=>t*t),
      'Angular displacement is a rising parabola starting from rest.','The area under the angular velocity graph grows quadratically.')
      +chart(xs,ys,time,'Angular velocity ω',({trace})=>trace([[0,0],[1,1]],blue),
        'Angular velocity increases linearly from zero.','The slope stays positive and constant.')
      +chart(xs,[-1,0,[.75,'¾'],1],time,'Angular acceleration in units of g sin φ / R',
        ({trace})=>trace([[0,.75],[1,.75]],gold),
        'Angular acceleration stays at three quarters of g sine phi divided by radius.',
        'A constant tension gives the pulley a constant counterclockwise torque.');
  });

  place('rmc6-2',0,()=>frame(
    line(40,148,319,148,soft,dash)+rim(180,89,59)
    +force(180,89,0,94,'Mg',159,186,gold)+force(185,148,0,-94,'N',202,53)
    +force(180,148,-86,0,'fₖ',85,139,blue)+point(180,89)+point(180,148),
    'Weight acts at the center. Normal points up and sliding friction left at the bottom of the cylinder.',
    'The vertical arrows are slightly offset for clarity. Friction at the contact point provides the clockwise torque.',209));
  const slipTime=[0,[1,'t_{S}'],[2,'2t_{S}']];
  graph('rmc6-2',2,slipTime,[0,[.5,'v₀/2'],[1,'v₀']],time,'Linear speed',
    ({trace,pt})=>trace([[0,1],[1,.5],[2,.5]])+pt(1,.5,3.7,gold),
    'Linear speed falls from v₀ to half its initial value. The speed is constant thereafter.',
    'Once the bottom point no longer slides, kinetic friction stops slowing the center.');
  graph('rmc6-2',3,slipTime,half,time,'Angular speed in units of v₀/R',
    ({trace,pt})=>trace([[0,0],[1,.5],[2,.5]],blue)+pt(1,.5,3.7,gold),
    'Angular speed rises from zero to v₀ divided by twice the radius and then stays level.',
    'Right at the corner the rolling condition v = Rω is first satisfied.');

  const seconds=[0,.5,1,1.5,2];
  graph('bmc7-13',0,seconds,[0,.1,.2,.3,.4,.5,.6],'Time (s)','Velocity (m/s)',
    ({curve,trace,pt})=>curve(0,.79,t=>.5*sin(PI*t/1.58))+trace([[.79,.5],[2,.5]])
      +[[0,0],[.25,.25],[.50,.43],[.75,.48],[1,.50],[1.5,.49],[2,.51]]
        .map(([t,v])=>pt(t,v,3.4,foreground,'var(--inset)')).join(''),
    'Seven observations follow a rising curve from the origin and then level off near 0.50 meters per second.',
    'The slope decreases as the spring relaxes. After release the measured speeds cluster around a constant value.');
  graph('bmc7-13',2,seconds,[0,.25,.5,.75,1],'Time (s)','Position (m)',
    ({curve,trace,pt,tag})=>curve(0,.79,t=>.25*(1-cos(PI*t/1.58)))
      +trace([[.79,.25],[2,.855]])+pt(.79,.25,3.6,gold)+tag(.67,.52,'Contact ends','middle',gold),
    'Position curves up from rest through 0.25 meters at 0.79 seconds and continues at a constant positive slope.',
    'The curve and straight line meet smoothly. Their common slope is the speed when the spring loses contact.');
  const balanced=(x,y,len,up,down)=>force(x,y,0,-len,up,x+21,y-len+4)
    +force(x,y,0,len,down,x+23,y+len+4,gold);
  place('bmc7-14',0,()=>frame(
    balanced(180,92,63,'Fₛ','Mg')+point(180,92),
    'Equal upward spring force and downward gravitational force act on the hanging block.',
    'The block is at rest before the clay arrives. The two vertical forces balance.',187));
  place('bmc7-15',0,()=>frame(
    label(89,19,'A')+label(264,19,'B')+balanced(89,101,51,'N','mg')+balanced(264,101,51,'N','mg')
    +force(89,101,72,0,'Fₛ',157,90,blue)+force(89,101,-36,0,'F_{BA}',41,91,mint)
    +force(264,101,36,0,'F_{AB}',307,90,mint)+point(89,101)+point(264,101),
    'Both blocks have equal normal and weight forces. The spring pushes A right. The two contact forces point away from the interface.',
    'The spring accelerates both blocks. A pushes B to the right with half the spring force, and B pushes back on A.',181));
  graph('bmc7-15',2,[0,[1,'t₁'],[2,'t₃'],[2+1/sqrt(2),'t₄'],[3.5,'']],[[-1,'−v₀'],0,[1,'v₀']],time,'Velocity of B',
    ({curve,trace,pt})=>curve(0,2,t=>-cos(PI*t/2))+trace([[2,1],[3.5,1]])
      +pt(2,1,3.4)+pt(2+1/sqrt(2),1,3.8,gold),
    'The velocity of B rises from negative v₀ to positive v₀ by t₃ and stays there through t₄.',
    'After separation B coasts. The time from t₃ to t₄ is t₁ divided by √2 because only A stays attached.');
  graph('bmc7-16',3,[0,[1,'T'],[1.75,'t₁'],[2.75,'t₁ + T'],[3.75,'t₁ + 2T'],[4.15,'']],
    [[-1,'−p₀'],0,[1,'p₀']],time,'Horizontal momentum',
    ({curve,pt})=>curve(0,1.75,t=>sin(2*PI*t),soft)+curve(1.75,4.15,t=>-cos(PI*(t-1.75)))+pt(1.75,-1,3.5,gold),
    'The momentum wave continues from the second minimum with the same amplitude and twice the period.',
    'T is the original period. The falling mass brings no horizontal momentum, so the graph is continuous.');
  place('bmc7-16',4,()=>[1,-1].map(dir=>chart([[-1,'−A'],0,[1,'A']],[[-1,'−p₀'],0,[1,'p₀']],
    'Position',dir===1?'Momentum moving right':'Momentum moving left',
    ({curve,vector})=>curve(-1,1,x=>dir*sqrt(1-x*x),dir===1?ink:blue)
      +vector(-.25*dir,.44*dir,.25*dir,.44*dir,soft),
    dir===1?'Upper half of the momentum ellipse, moving from left to right.':'Lower half of the momentum ellipse, moving from right to left.',
    dir===1?'Momentum is greatest at the center. The arrow indicates the direction of travel.':'Returning through the same positions reverses momentum.')).join(''));
  place('bmc7-20',0,()=>frame(
    label(84,19,'Block 2M')+label(259,19,'Block 3M')
    +balanced(84,103,40,'N₁','2Mg')+balanced(259,103,60,'N₂','3Mg')+point(84,103)+point(259,103),
    'On both blocks the upward normal equals the downward weight. The arrows on block 3M are one and a half times as long.',
    'The spring starts relaxed. There is no horizontal force on either block before the collision.',188));
  graph('bmc7-28',1,[0,[.5,'T/2'],[1,'T'],[1.5,'3T/2'],[2,'2T']],[[-1,'−ωd'],0,[1,'ωd']],time,velocity,
    ({curve})=>curve(0,2,t=>-sin(2*PI*t)),
    'Two complete negative sine cycles with extrema at plus and minus angular frequency times amplitude.',
    'The cart begins at the rightmost point, so its first motion is leftward.');
  place('bmc7-31',3,()=>frame(
    label(92,20,'Toward equilibrium')+label(266,20,'Moving away')
    +balanced(92,105,53,'N','mg')+balanced(266,105,53,'N','mg')
    +force(92,105,57,0,'Fₛ',151,94,blue)+force(92,105,-38,0,'fₖ',45,94,mint)
    +force(266,105,57,0,'Fₛ',327,93,blue)+force(266,110,38,0,'fₖ',308,129,mint)
    +point(92,105)+point(266,105),
    'At the same compression the spring pushes right in both cases. Friction points left during rightward motion and right during leftward motion.',
    'The spring responds to displacement. Friction changes direction when the velocity reverses.',183));
  graph('bmc7-31',4,[0,.35,.70,1.05,1.40,1.75,2],[[-1,''],0,[1,'']],'Time (s)',velocity,
    ({curve})=>Array.from({length:6},(_,i)=>curve(.35*i,Math.min(2,.35*(i+1)),
      t=>(1-.15*i)*sin(2*PI*t/.7))).join(''),
    'Velocity begins at zero, turns positive first and changes sign every 0.35 second with shrinking peaks.',
    'An example for sliding friction. Energy is lost on each pass, so successive half cycles reach smaller speeds.');
  place('rmc7-2',1,()=>{
    let s=label(48,22,'Velocity','start',ink)+label(48,109,'Acceleration','start',gold);
    for(let i=-2;i<=2;i++) {
      const x=180+67*i;
      s+=label(x,208,['−x₀','−x₀/2','0','x₀/2','x₀'][i+2]);
      if(Math.abs(i)===2)s+=label(x,48,'0','middle',ink)+label(x,135,'max','middle',gold);
      else s+=arrow(x,66,x-42*sqrt(1-i*i/4),66);
      if(i===0)s+=label(x,48,'max','middle',ink)+label(x,135,'0','middle',gold);
      else s+=arrow(x,153,x-22*i,153,gold);
      s+=point(x,66)+point(x,153)+line(x,180,x,188,soft);
    }
    return frame(s+line(35,184,327,184,soft),
      'In the second half cycle the three interior velocities point left. Accelerations at the four outer positions point toward the center.',
      'Velocity is zero at the ends and fastest at the center. Acceleration has its largest magnitude at both ends.',222);
  });
  graph('rmc7-2',3,quarterTicks,[[-1,'−x₀'],0,[1,'x₀']],time,'Cart position',
    ({curve})=>curve(0,1,t=>-cos(2*PI*t)),
    'The cart moves from its left endpoint to its right endpoint in half a period and returns in the next half.',
    'Release from the left sets the sign of the cosine. Both turning points have horizontal tangents.');
  graph('rmc7-2',4,quarterTicks,[0,[.5,''],[1,'K_{max}']],time,'Kinetic energy',
    ({curve})=>curve(0,1,t=>sin(2*PI*t)**2,gold),
    'Two positive peaks occur at one quarter and three quarters of a period. Kinetic energy vanishes at the endpoints and midpoint.',
    'The cart passes the lowest point twice each cycle, once in each direction.');
})();
