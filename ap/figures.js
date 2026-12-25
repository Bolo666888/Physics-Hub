'use strict';

const APFigures = (() => {
  const {PI, sin, cos, sqrt, exp, abs, log, atan2} = Math;
  const g = 9.8;
  const deg = PI / 180;
  const round = (v,n=2) => Number(v.toFixed(n));
  const label = (x,y,t,anchor='middle',color='var(--soft)') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}">${t}</text>`;
  const line = (x,y,x2,y2,color='currentColor',style='') =>
    `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2" ${style}/>`;
  const dot = (x,y,r=5,color='currentColor') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const orange = 'var(--fig-orange)', blue = 'var(--fig-blue)', mint = 'var(--fig-green)';
  const dash = 'stroke-dasharray="5 5"';
  const path = (points, color = 'currentColor', fill = 'none', style = '') =>
    `<path d="M${points.map(p=>p.map(v=>round(v)).join(' ')).join('L')}" fill="${fill}" stroke="${color}" stroke-linejoin="round" stroke-width="3" ${style}/>`;
  const samples = (fn,a,b,n=100) => Array.from({length:n+1},(_,i)=>fn(a+(b-a)*i/n));
  const arrow = (x,y,u,v,color='currentColor') => {
    const a=atan2(v,u);
    if (u*u+v*v<1) return '';
    const head=Math.min(10,.7*Math.hypot(u,v));
    return line(x,y,x+u,y+v,color)+path([-.48,0,.48].map(t=>[x+u-(t?head:0)*cos(a+t),y+v-(t?head:0)*sin(a+t)]),color);
  };

  // Keep the labels out of the ray paths even when the object and focus
  // nearly coincide. The same conventions apply to lenses and mirrors.
  const focusDot = (x,y) => dot(x,y,6,'var(--inset)') + dot(x,y,4,'var(--fig-gold)');
  const rayKey = (infinite, upright) =>
    arrow(59,29,0,-21,'var(--text)') + label(75,26,'Object','start','var(--text)')
    + focusDot(246,19) + label(262,26,'Focus F','start','var(--fig-gold)')
    + (infinite ? '' : arrow(450,upright?29:8,0,upright?-21:21,mint) + label(466,26,'Image','start',mint));

  // Plot in physical coordinates. Keep fixed axes when the input changes
  // so differences in slope and area are easy to compare.
  function axes(xlabel,ylabel,xticks,yticks) {
    const X = x => 63 + 516*(x-xticks[0])/(xticks.at(-1)-xticks[0]);
    const Y = y => 258 - 213*(y-yticks[0])/(yticks.at(-1)-yticks[0]);
    let grid = label(55,24,ylabel,'start') + label(580,316,xlabel,'end');
    for (const x of xticks) grid+=line(X(x),45,X(x),258,x===0?'var(--fig-axis)':'var(--fig-grid)')+label(X(x),288,x);
    for (const y of yticks) {
      const tickX = String(y).length >= 4 ? 55 : 50;
      grid+=line(63,Y(y),579,Y(y),y===0?'var(--fig-axis)':'var(--fig-grid)')+label(tickX,Y(y)+6,y,'end');
    }
    const trace = (fn,start=xticks[0],end=xticks.at(-1),color='currentColor',area=false) => {
      const points=samples(v=>[X(v),Y(fn(v))],start,end,200);
      const region=area?path([[X(start),Y(0)],...points,[X(end),Y(0)]],'none',color,'fill-opacity=".15"'):'';
      return region+path(points,color);
    };
    return {X,Y,grid,trace};
  }

  const figures = {
    motion: {
      title: 'From velocity to displacement', input: 'Acceleration', unit: 'm/s²', min:-3, max:1, step:.25, start:-2,
      note: 'A cart starts at +4 m/s. Vary its acceleration and compare the areas above and below zero during four seconds.',
      draw(a) {
        const {X,Y,grid,trace}=axes('Time (s)','Velocity (m/s)',[0,1,2,3,4],[-8,-4,0,4,8]);
        const v=t=>4+a*t, turn=a < -1 ? -4/a : 4;
        const dx=16+8*a, distance=2*(4*turn+a*turn**2/2)-dx;
        let svg=grid+trace(v,0,turn,blue,true)+dot(X(0),Y(4),5,blue);
        if (turn<4) svg+=trace(v,turn,4,orange,true);
        svg+=dot(X(4),Y(v(4)),5,v(4)<0?orange:blue);
        return [svg, `Displacement ${round(dx)} m · Distance ${round(distance)} m`];
      }
    },
    projectile: {
      title: 'Launch at 20 m/s', input:'Launch angle', unit:'°', min:5, max:85, start:35,
      note:'Launch and landing heights are equal. Try 30° and 60°. Compare how long the ball stays in the air and how far it travels.',
      draw(angle) {
        const {X,Y,grid}=axes('Horizontal distance (m)','Height (m)',[0,10,20,30,40,50],[0,5,10,15,20,25]);
        const vx=20*cos(angle*deg), vy=20*sin(angle*deg), T=2*vy/g;
        const point=t=>[X(vx*t),Y(vy*t-g*t*t/2)];
        const [x,y]=point(T/2);
        const svg=grid+line(x,y,x,Y(0),'var(--fig-axis)',dash)+path(samples(point,0,T))
          +samples(t=>dot(...point(t),4),0,T,8).join('')+dot(x,y,6,orange);
        return [svg,`Time ${round(T)} s · Range ${round(T*vx,1)} m · Peak ${round(vy*vy/(2*g),1)} m`];
      }
    },

    elevator: {
      title:'What does the scale read?', input:'Upward acceleration', unit:'m/s²', min:-9.8, max:6, step:.2, start:-2,
      note:'The rider has mass 60 kg. Move to −9.8 m/s² to model free fall. The weight arrow stays the same length.',
      draw(a) {
        const n=60*(g+a), w=60*g;
        const svg=path([[100,28],[100,296],[268,296],[268,28],[100,28]],'var(--fig-axis)')
          +line(184,28,184,2,'var(--fig-axis)')+line(132,274,236,274,mint)
          +dot(184,113,19)+line(184,133,184,212)+line(150,164,218,164)
          +line(184,212,156,273)+line(184,212,212,273)
          +label(184,72,round(n,1)+' N','middle',mint)
          +dot(416,175,7,'var(--text)')+arrow(416,175,0,-n*.152,mint)+arrow(416,175,0,w*.152,orange)
          +label(438,155,'Floor on rider','start',mint)+label(438,220,'Weight','start',orange);
        return [svg,'Scale reading '+round(n,1)+' N · Weight 588 N'];
      }
    },
    work: {
      title:'Push at an angle', input:'Force angle', unit:'°', min:0, max:180, start:40,
      note:'The displacement is fixed at 3 m to the right. Rotate the 20 N applied force. Its horizontal projection determines the sign of the work.',
      draw(angle) {
        const a=angle*deg,x=255+165*cos(a),y=220-165*sin(a);
        return [line(55,256,568,256,'var(--fig-axis)')+'<rect x="213" y="186" width="84" height="69" rx="4" fill="var(--fig-object)"/>'
          +line(x,y,x,220,'var(--fig-axis)',dash)+arrow(255,220,x-255,y-220)+arrow(255,220,x-255,0,orange)
          +arrow(255,283,253,0,mint)+dot(255,220,5,'var(--text)')+label(x,y-14,'20 N')
          +label(382,310,'3 m','middle',mint),'Parallel force '+round(20*cos(a),1)+' N · Work '+round(60*cos(a),1)+' J'];
      }
    },
    impulse: {
      title:'The same change in momentum', input:'Contact time',unit:'s',min:.1,max:.5,step:.02,start:.2,
      note:'Each triangular force pulse delivers 4 N·s. Increase the duration and track what happens to the peak force.',
      draw(t) {
        const {grid,X,Y,trace}=axes('Time (s)','Force (N)',[0,.1,.2,.3,.4,.5],[0,20,40,60,80]);
        const peak=8/t;
        return [grid+trace(x=>peak*(1-abs(2*x/t-1)),0,t,blue,true)+dot(X(t/2),Y(peak),5,orange),
          'Peak force '+round(peak,1)+' N · Mean force '+round(peak/2,1)+' N'];
      }
    },
    torque: {
      title:'Turn a wrench',input:'Angle from handle',unit:'°',min:0,max:180,start:60,
      note:'A 30 N pull acts 0.40 m from the pivot. The orange segment marks the perpendicular distance to the force’s line of action.',
      draw(angle) {
        const a=deg*angle,s=sin(a),c=cos(a);
        const px=130,py=178,rx=390;
        const x=px+260*s*s,y=py+260*s*c;
        const svg=line(px,py,rx,py,'var(--fig-axis)','style="stroke-width:13px;stroke-linecap:round"')
          +dot(px,py,17,'var(--text)')+dot(px,py,8,'var(--page)')
          +line(rx,py,x,y,'var(--fig-axis)',dash)+line(px,py,x,y,orange,'style="stroke-width:4px"')
          +arrow(rx,py,138*c,-138*s)+dot(rx,py,5,'var(--text)')+label(rx+138*c,py-138*s-14,'30 N')
          +label(px-31,py+6,'Pivot','end')+label(260,angle<=90?148:218,'0.40 m');
        return [svg,'Lever arm '+round(.4*s,3)+' m · Torque '+round(12*s,2)+' N·m'];
      }
    },
    spin: {
      title:'Pull two masses inward',input:'Distance from axis',unit:'m',min:.2,max:1,step:.05,start:.8,
      note:'Two 1 kg masses ride on a disk of inertia 0.50 kg·m². The angular momentum stays at 3 kg·m²/s as the masses move.',
      draw(r) {
        const inertia=.5+2*r*r;
        const svg='<circle cx="310" cy="162" r="142" stroke="var(--fig-axis)" fill="var(--fig-object)" />'
          +line(173,162,447,162,'var(--fig-axis)')+dot(310,162,6,'var(--text)')+dot(310+132*r,162,11,orange)
          +dot(310-132*r,162,11,orange)+label(310,93,'Top view')+label(310,235,'r = '+r+' m')
          +path(samples(t=>[310+164*cos(t),162-135*sin(t)],.15,1.1),mint)
          +arrow(399,49,-16,-9,mint);
        return [svg,'Inertia '+round(inertia,3)+' kg·m² · Angular speed '+round(3/inertia)+' rad/s'];
      }
    },
    spring: {
      title:'One spring, different masses',input:'Mass',unit:'kg',min:.25,max:4,step:.25,start:1,
      note:'Keep stiffness at 10 N/m and amplitude at 10 cm. Compare the time between peaks before and after quadrupling the mass.',
      draw(m) {
        const w=sqrt(10/m);
        const {grid,trace}=axes('Time (s)','Displacement (cm)',[0,1,2,3,4,5,6],[-10,-5,0,5,10]);
        return [grid+trace(t=>10*cos(w*t)),'Period '+round(2*PI/w)+' s · Peak speed '+round(10*w,1)+' cm/s'];
      }
    },
    buoyancy: {
      title:'How much of a cube sinks?',input:'Cube density',unit:'kg/m³',min:100,max:1300,step:25,start:600,
      note:'A 10 cm cube sits in water of density 1,000 kg/m³. Above that density it rests on the bottom and the floor supplies a normal force.',
      draw(rho) {
        const frac=Math.min(rho/1000,1),y=rho>1000?182:145-100*(1-frac);
        return ['<rect x="100" y="145" width="420" height="137" fill="var(--fig-medium)"/><rect x="260" y="'+y+'" width="100" height="100" fill="#eda86b" rx="2"/>'
          +'<rect x="260" y="'+(y+100*(1-frac))+'" width="100" height="'+100*frac+'" fill="#407da1" opacity=".55"/>'
          +path([[100,27],[100,282],[520,282],[520,27]],'var(--fig-axis)')+line(100,145,520,145,blue,dash)
          +label(120,177,'Water','start')+label(498,128,round(100*frac,1)+'% in water','end'),
          'Buoyant force '+round(9.8*frac)+' N · Weight '+round(.0098*rho)+' N'];
      }
    },
    gas: {
      title:'Three paths from the same state',input:'Final volume',unit:'L',min:1,max:4,step:.1,start:2.5,
      note:'A monatomic ideal gas starts at 300 kPa and 1 L. Compare constant pressure (gold), constant temperature (blue) and insulated, quasistatic expansion (green). The shaded area is work done by the gas at constant temperature.',
      draw(v) {
        const {grid,X,Y,trace}=axes('Volume (L)','Pressure (kPa)',[0,1,2,3,4],[0,100,200,300,400]);
        const iso=x=>300/x, ad=x=>300/x**(5/3);
        return [grid+trace(()=>300,1,v,orange)+trace(iso,1,v,blue,true)+trace(ad,1,v,mint)
          +[orange,blue,mint].map((c,i)=>dot(X(v),Y([300,iso(v),ad(v)][i]),5,c)).join('')+dot(X(1),Y(300),5,'var(--text)'),
          'Final pressures · '+round(300)+' / '+round(iso(v),1)+' / '+round(ad(v),1)+' kPa'];
      }
    },
    field: {
      title:'Add fields and potentials separately',input:'Right-hand charge',unit:'nC',min:-4,max:4,step:.25,start:-2,
      note:'The left charge is fixed at +2 nC. Each charge is 1 m from the midpoint. Field arrows at the midpoint share a scale. Compare equal charges with opposite charges.',
      draw(q) {
        const value = q===0?'0':(q>0?'+':'')+q;
        const svg=line(100,102,520,102,'var(--fig-axis)',dash)+dot(100,102,26,orange)+dot(520,102,26,q<0?blue:q>0?orange:'var(--fig-axis)')
          +dot(310,102,5,'var(--text)')+label(100,56,'+2 nC')+label(520,56,value+' nC')+label(310,70,'Midpoint')
          +label(205,130,'1 m')+label(415,130,'1 m')+line(310,154,310,304,'var(--fig-axis)',dash)
          +label(34,182,'From left','start',orange)+arrow(310,175,66,0,orange)
          +label(34,230,'From right','start',blue)+arrow(310,223,-33*q,0,blue)
          +label(34,280,'Total field','start',mint)+arrow(310,273,33*(2-q),0,mint)
          +(q===2?dot(310,273,5,mint):'')+(q===0?dot(310,223,5,blue):'');
        return [svg,'Field (right positive) '+round(8.99*(2-q))+' N/C · Potential '+round(8.99*(2+q))+' V'];
      }
    },
    rc: {
      title:'Charge a capacitor through a resistor',input:'Resistance',unit:'kΩ',min:5,max:50,step:1,start:20,
      note:'A 10 V battery charges 100 µF. The green curve gives the capacitor voltage. The orange curve gives the resistor voltage. At one time constant (dashed line), their values are about 6.32 V and 3.68 V.',
      draw(r) {
        const tau=r/10, vr=t=>10*exp(-t/tau);
        const {X,Y,grid,trace}=axes('Time (s)','Voltage (V)',[0,2,4,6,8,10],[0,2,4,6,8,10]);
        return [grid+line(X(tau),Y(10),X(tau),Y(0),'var(--fig-axis)',dash)+trace(t=>10-vr(t),0,10,mint)
          +trace(vr,0,10,orange)+dot(X(tau),Y(10-vr(tau)),5,mint)+dot(X(tau),Y(vr(tau)),5,orange),
          'Time constant '+round(tau,2)+' s · Initial current '+round(10/r,3)+' mA'];
      }
    },
    magnetic: {
      title:'Bend a proton beam',input:'Magnetic field into the page',unit:'mT',min:10,max:60,step:1,start:20,
      note:'A proton initially moves to the right at 10⁵ m/s. Crosses represent the field directed into the page. The orange arrow scales with the force toward the center. Double the field and compare the force, radius and period. The speed stays fixed.',
      draw(b) {
        const r=1.673e-27*1e5/(1.602e-19*b/1000), px=r*1160;
        let svg='';
        for(let y=28;y<309;y+=38)for(let x=36;x<408;x+=42)
          svg+=line(x-4,y-4,x+4,y+4,'var(--fig-guide)')+line(x+4,y-4,x-4,y+4,'var(--fig-guide)');
        svg+=path(samples(t=>[270+px*sin(t),280-px+px*cos(t)],0,2*PI),blue)+dot(270,280-px,4,mint)
          +arrow(270,280,118,0,mint)+arrow(270,280,0,-2.5*b,orange)+dot(270,280,7,'var(--text)')
          +label(423,115,'Force','start',orange)+label(423,148,round(.1602*b,2)+' × 10⁻¹⁶ N','start','var(--text)')
          +label(423,230,'Velocity','start',mint)+label(423,263,'10⁵ m/s right','start','var(--text)');
        return [svg,'Radius '+round(100*r,2)+' cm · Period '+round(2*PI*r*10,2)+' µs'];
      }
    },
    lens: {
      title:'Move an object past the focal point',input:'Object distance',unit:'× f',min:.4,max:3.2,step:.05,start:1.5,
      note:'The blue ray enters parallel to the axis. The orange ray goes through the center. Dashed extensions locate a virtual image. The drawing rescales to keep the image in view. Compare distances with the two focal points marked F.',
      draw(d) {
        const infinite=abs(d-1)<1e-8, i=infinite ? 0 : d/(d-1), m=-i/d;
        const unit=Math.min(103,265/Math.max(abs(i),d));
        const cx=310,cy=159,h=Math.min(56,108/abs(m)),x=cx-unit*d,xi=cx+unit*i,yi=cy-h*m;
        // Terminate rays at the edge of the drawing. Inside the focus the
        // central ray may reach the bottom well before it reaches the right.
        const parallel=Math.min(300,(302-cy+h)*unit/h);
        const center=Math.min(300,(302-cy)*unit*d/h);
        const svg=rayKey(infinite,m>0)+line(15,cy,605,cy,'var(--fig-axis)')+line(cx,47,cx,283,'var(--fig-axis)')
          +'<path d="M310 47 Q294 165 310 283 Q326 165 310 47Z" fill="#8ecbfc" opacity=".28"/>'
          +line(x,cy-h,cx,cy-h,blue)+arrow(cx,cy-h,parallel,parallel*h/unit,blue)
          +line(x,cy-h,cx,cy,orange)+arrow(cx,cy,center,center*h/(unit*d),orange)
          +(i<0 ? line(cx,cy-h,xi,yi,blue,dash)+line(cx,cy,xi,yi,orange,dash) : '')
          +focusDot(cx-unit,cy)+focusDot(cx+unit,cy)
          +arrow(x,cy,0,-h,'var(--text)')+(infinite?'':arrow(xi,cy,0,yi-cy,mint));
        return [svg,infinite?'Parallel outgoing rays · Image at infinity':(m<0?'Real, inverted':'Virtual, upright')+' · Image distance '+round(i)+' f · Magnification '+round(m)];
      }
    },
    interference: {
      title:'Combine two waves',input:'Phase difference',unit:'°',min:0,max:360,step:5,start:60,
      note:'The blue and orange waves each have amplitude 1. Their displacement sum is green. Try 0°, 90° and 180° and compare the intensity with that of a single wave.',
      draw(angle) {
        const {grid,trace}=axes('Position in wavelengths','Displacement',[0,.5,1,1.5,2],[-2,-1,0,1,2]);
        const a=x=>sin(2*PI*x), b=x=>sin(2*PI*x+angle*deg);
        const total=abs(2*cos(angle*deg/2));
        return [grid+trace(a,0,2,blue)+trace(b,0,2,orange)+trace(x=>a(x)+b(x),0,2,mint),
          'Combined amplitude '+round(total)+' · Intensity '+round(total*total)+' × single wave'];
      }
    },
    fringes: {
      title:'Two narrow slits',input:'Slit separation',unit:'mm',min:.1,max:.5,step:.01,start:.2,
      note:'Monochromatic light of wavelength 600 nm reaches a screen 2 m away. The strip and curve show the same ideal interference pattern in the small-angle approximation, ignoring the width of each slit.',
      draw(d) {
        const spacing=1.2/d;
        const I=x=>cos(PI*x/spacing)**2;
        let svg=label(63,28,'Light on screen','start');
        for(let j=0;j<516;j++)svg+='<rect x="'+(63+j)+'" y="42" width="1" height="55" shape-rendering="crispEdges" fill="'+orange+'" opacity="'+I((j-258)/12.9)+'"/>';
        svg+=line(63,247,579,247,'var(--fig-axis)')+path(samples(x=>[321+12.9*x,247-116*I(x)],-20,20,700),orange)
          +label(571,312,'Screen position (mm)','end');
        for(const x of [-20,-10,0,10,20])svg+=label(321+12.9*x,276,x);
        return [svg,'Distance between adjacent maxima '+round(spacing)+' mm'];
      }
    },
    photo: {
      title:'Change the work function',input:'Work function',unit:'eV',min:1,max:4,step:.1,start:2.3,
      note:'The orange dot marks the threshold. Below this frequency a single photon cannot free an electron. The line begins at the threshold because an absent electron has no measured kinetic energy.',
      draw(phi) {
        const hp=.41357, f=phi/hp;
        const {grid,trace,X,Y}=axes('Frequency (10¹⁴ Hz)','Maximum kinetic energy (eV)',[0,2,4,6,8,10,12],[0,1,2,3,4]);
        return [grid+trace(x=>hp*x-phi,f,12,blue)+dot(X(f),Y(0),6,orange),
          'Threshold '+round(f)+' × 10¹⁴ Hz · Longest wavelength '+round(1239.84/phi,1)+' nm'];
      }
    },
    decay: {
      title:'Count half-lives',input:'Half-life',unit:'days',min:1,max:10,step:1,start:4,
      note:'The expected initial sample contains 1,600 parent nuclei. The orange dots mark successive halvings. Real small samples fluctuate around the expected curve.',
      draw(h) {
        const {grid,trace,X,Y}=axes('Elapsed time (days)','Expected parent nuclei',[0,4,8,12,16,20],[0,400,800,1200,1600]);
        const n=t=>1600*2**(-t/h);
        let svg=grid+trace(n,0,20,blue);
        for(let t=0;t<=20;t+=h)svg+=dot(X(t),Y(n(t)),4,orange);
        return [svg,'After 12 days · '+round(12/h)+' half-lives · '+round(n(12),1)+' expected nuclei'];
      }
    },
    tangent: {
      title:'Velocity is a tangent slope',input:'Instant',unit:'s',min:0,max:4,step:.05,start:1.5,
      note:'The position in meters is x = (t − 2)² + 1 for time in seconds. Slide the point across the turning time and read the sign of the slope. The tangent line is orange.',
      draw(t) {
        const {grid,trace,X,Y}=axes('Time (s)','Position (m)',[0,1,2,3,4],[-2,0,2,4,6]);
        const x=z=>(z-2)**2+1,v=2*t-4;
        return [grid+trace(x,0,4,blue)+trace(s=>x(t)+v*(s-t),Math.max(0,t-.88),Math.min(4,t+.88),orange)
          +dot(X(t),Y(x(t)),6,'var(--text)'),'Position '+round(x(t),3)+' m · Velocity '+round(v)+' m/s · Acceleration +2 m/s²'];
      }
    },
    drag: {
      title:'Approach terminal speed',input:'Drag coefficient',unit:'kg/s',min:.5,max:3,step:.1,start:1,
      note:'A 1 kg mass falls from rest. The horizontal line marks terminal speed. The dot comes one time constant after release. Compare the initial slopes even when the limiting speeds differ.',
      draw(b) {
        const vt=g/b,tau=1/b, v=t=>vt*(1-exp(-t/tau));
        const {grid,trace,X,Y}=axes('Time (s)','Downward speed (m/s)',[0,1,2,3,4,5,6],[0,5,10,15,20]);
        return [grid+line(X(0),Y(vt),X(6),Y(vt),orange,dash)+trace(v,0,6,mint)+dot(X(tau),Y(v(tau)),6,orange),
          'Terminal speed '+round(vt)+' m/s · Time constant '+round(tau)+' s'];
      }
    },
    potential: {
      title:'Read force from the potential',input:'Position',unit:'m',min:-2,max:2,step:.05,start:.5,
      note:'The green curve is potential energy U = (x² − 1)² in SI units. The orange tangent gives its slope. Compare the force on either side of each of the three stationary points.',
      draw(x) {
        const {grid,trace,X,Y}=axes('Position (m)','Potential energy (J)',[-2,-1,0,1,2],[-2,0,2,4,6,8,10]);
        const u=r=>(r*r-1)**2, slope=4*x*(x*x-1);
        const half=Math.min(.54,4/Math.max(1,abs(slope)),(u(x)+1.9)/Math.max(1,abs(slope)));
        return [grid+trace(u,-2,2,mint)+trace(r=>u(x)+slope*(r-x),Math.max(-2,x-half),Math.min(2,x+half),orange)
          +dot(X(x),Y(u(x)),6,'var(--text)'),'Energy '+round(u(x),3)+' J · Force '+round(-slope,3)+' N'];
      }
    },
    centroid: {
      title:'Move mass along a rod',input:'Density gradient parameter',unit:'',min:-1,max:1,step:.05,start:.6,
      note:'The 1 m rod has linear density proportional to 1 + b(2x − 1) with x in meters. The shaded area represents its fixed total mass. Move b from −1 to 1 and observe the center of mass.',
      draw(b) {
        const {grid,trace,X,Y}=axes('Position (m)','Linear density (kg/m)',[0,.25,.5,.75,1],[0,.5,1,1.5,2]);
        const x=.5+b/6;
        return [grid+trace(r=>1+b*(2*r-1),0,1,blue,true)+line(X(x),Y(0),X(x),Y(2),orange,dash)
          +dot(X(x),Y(0),7,orange),'Total mass 1 kg · Center of mass at '+round(x,3)+' m'];
      }
    },
    rolling: {
      title:'Where does the energy go?',input:'Inertia factor β',unit:'',min:.2,max:1,step:.05,start:.5,
      note:'A body rolls down a 30° ramp from rest through a 1 m vertical drop. The inertia factor I/(MR²) is 0.4 for a solid sphere, 0.5 for a disk and 1 for a thin hoop.',
      draw(b) {
        const a=1/(1+b),end=80+460*a;
        let svg=label(80,64,'Initial gravitational energy','start')+line(80,85,540,85,'var(--fig-axis)')
          +'<rect x="80" y="109" width="'+(460*a)+'" height="65" fill="'+blue+'"/><rect x="'+end+'" y="109" width="'+(540-end)+'" height="65" fill="'+orange+'"/>'
          +label((80+end)/2,149,round(a*100,1)+'%','middle','var(--on-accent)')+label((540+end)/2,149,round((1-a)*100,1)+'%','middle','var(--on-accent)')
          +dot(112,224,6,blue)+label(130,231,'Translation','start',blue)+dot(366,224,6,orange)+label(384,231,'Rotation','start',orange);
        return [svg,'Final speed '+round(sqrt(2*g*a))+' m/s · Acceleration '+round(g*sin(30*deg)*a)+' m/s²'];
      }
    },
    inertia: {
      title:'Shift the pivot of a uniform rod',input:'Pivot position',unit:'m',min:0,max:1,step:.01,start:.25,
      note:'The rod is 1 m long with mass 1 kg. Each strip of width dx contributes (x − pivot)² dx in SI units. The shaded area gives the total rotational inertia.',
      draw(p) {
        const {grid,trace,X,Y}=axes('Position on rod (m)','Inertia per meter (kg·m)',[0,.25,.5,.75,1],[0,.25,.5,.75,1]);
        return [grid+trace(x=>(x-p)**2,0,1,blue,true)+line(X(p),Y(1),X(p),Y(0),orange,dash)+dot(X(p),Y(0),6,orange),
          'Inertia '+round(1/12+(p-.5)**2,4)+' kg·m² · Offset from center '+round(abs(p-.5))+' m'];
      }
    },
    phase: {
      title:'One oscillator in phase space',input:'Time',unit:'s',min:0,max:4,step:.02,start:.5,
      note:'A 1 kg mass on a 4 N/m spring starts 0.5 m to the right of equilibrium. Move the dot along the curve. Upper points travel right and lower points travel left. The motion repeats after π seconds.',
      draw(t) {
        const {grid,X,Y}=axes('Position (m)','Velocity (m/s)',[-.5,-.25,0,.25,.5],[-1,-.5,0,.5,1]);
        const x=.5*cos(2*t),v=-sin(2*t);
        return [grid+path(samples(u=>[X(.5*cos(2*u)),Y(-sin(2*u))],0,PI),blue)
          +line(X(x),Y(v),X(x),Y(0),'var(--fig-axis)',dash)+line(X(x),Y(v),X(0),Y(v),'var(--fig-axis)',dash)+dot(X(x),Y(v),7,orange),
          'Kinetic energy '+round(.5*v*v,3)+' J · Elastic energy '+round(2*x*x,3)+' J'];
      }
    },
    damp: {
      title:'Vary the damping',input:'Damping ratio',unit:'',min:0,max:2,step:.05,start:.25,
      note:'The oscillator starts 1 m from equilibrium at rest with natural angular frequency 4 rad/s. Compare repeated crossings below critical damping with the slow return above it.',
      draw(z) {
        const {grid,trace}=axes('Time (s)','Displacement (m)',[0,1,2,3,4,5],[-1,-.5,0,.5,1]);
        const w=4*sqrt(abs(1-z*z)),a=4*z;
        const x=t=>z===1?exp(-a*t)*(1+a*t):z<1?exp(-a*t)*(cos(w*t)+a/w*sin(w*t)):
          .5*(1+a/w)*exp((-a+w)*t)+.5*(1-a/w)*exp((-a-w)*t);
        return [grid+trace(x,0,5,mint),(z===0?'Undamped':z<1?'Underdamped':z===1?'Critically damped':'Overdamped')+' · Position at 1 s '+round(x(1),3)+' m'];
      }
    },
    gauss: {
      title:'A sphere of uniform volume charge',input:'Gaussian radius',unit:'× R',min:.05,max:3,step:.05,start:.65,
      note:'The actual sphere ends at R. Move the Gaussian surface across its boundary. The field is shown in units of its surface value. The orange marker follows the radius you chose.',
      draw(r) {
        const {X,Y,trace,grid}=axes('Radius / R','Field / surface field',[0,.5,1,1.5,2,2.5,3],[0,.25,.5,.75,1]);
        const E=x=>x<=1?x:1/(x*x);
        return [grid+trace(E,0,1,mint)+trace(E,1,3,blue)+line(X(r),Y(0),X(r),Y(E(r)),orange,dash)+dot(X(r),Y(E(r)),6,orange),
          'Enclosed charge '+round(100*Math.min(1,r**3),2)+'% · Field '+round(E(r),3)+' × surface field'];
      }
    },
    ringV: {
      title:'Potential on a charged ring’s axis',input:'Axial position',unit:'× R',min:-3,max:3,step:.05,start:.8,
      note:'The blue curve shows potential relative to its maximum kQ/R. The orange line is tangent to the curve. The negative slope gives the axial field in units of kQ/R².',
      draw(x) {
        const {X,Y,trace,grid}=axes('Axial position / R','Potential / peak potential',[-3,-2,-1,0,1,2,3],[0,.3,.6,.9,1.2]);
        const v=t=>1/sqrt(1+t*t),e=x*v(x)**3;
        return [grid+trace(v,-3,3,blue)+trace(t=>v(x)-e*(t-x),Math.max(-3,x-.65),Math.min(3,x+.65),orange)
          +dot(X(x),Y(v(x)),6,'var(--text)'),'Potential '+round(v(x),3)+' × kQ/R · Axial field '+round(e,3)+' × kQ/R²'];
      }
    },
    dielectric: {
      title:'Insert a dielectric',input:'Relative permittivity',unit:'',min:1,max:5,step:.1,start:2,
      note:'Compare the stored energy of two identical capacitors starting at 1 J. The first remains isolated. The second stays connected to a battery. Each gap is completely filled.',
      draw(k) {
        let svg=label(65,38,'Energy stored in the field (J)','start')
          +label(65,85,'Isolated · charge held fixed','start',blue)+label(65,192,'Connected · voltage held fixed','start',orange);
        for(let i=0;i<=5;i++)svg+=line(65+95*i,98,65+95*i,266,'var(--fig-grid)',dash)+label(65+95*i,293,i);
        svg+='<rect x="65" y="99" width="'+(95/k)+'" height="44" rx="3" fill="'+blue+'"/><rect x="65" y="205" width="'+(95*k)+'" height="44" rx="3" fill="'+orange+'"/>';
        return [svg,'At fixed Q '+round(1/k,3)+' J · At fixed V '+round(k)+' J'];
      }
    },
    loadpower: {
      title:'Power delivered to a load',input:'Load resistance',unit:'Ω',min:.25,max:16,step:.25,start:6,
      note:'A 12 V emf has internal resistance 4 Ω. Look for the load that receives the most power. Compare that point with the load that makes the circuit more efficient.',
      draw(r) {
        const {grid,X,Y,trace}=axes('Load resistance (Ω)','Load power (W)',[0,4,8,12,16],[0,2,4,6,8,10]);
        const P=z=>144*z/(4+z)**2;
        return [grid+trace(P,0,16,blue)+dot(X(r),Y(P(r)),7,orange),'Load power '+round(P(r))+' W · Efficiency '+round(r/(r+4)*100,1)+'%'];
      }
    },
    ampere: {
      title:'Inside and outside a current-carrying wire',input:'Loop radius',unit:'× R',min:.05,max:3,step:.05,start:.65,
      note:'A solid cylindrical wire carries uniform current density. Move the observation circle across the wire boundary and follow the current enclosed and field magnitude.',
      draw(r) {
        const {X,Y,trace,grid}=axes('Distance / R','Field / surface field',[0,.5,1,1.5,2,2.5,3],[0,.25,.5,.75,1]);
        const B=x=>x<=1?x:1/x;
        return [grid+trace(B,0,1,mint)+trace(B,1,3,blue)+line(X(r),Y(0),X(r),Y(B(r)),orange,dash)+dot(X(r),Y(B(r)),6,orange),
          'Enclosed current '+round(100*Math.min(1,r*r),2)+'% · Field '+round(B(r),3)+' × surface field'];
      }
    },
    flux: {
      title:'Rotate a single loop',input:'Angle of the normal to B',unit:'°',min:0,max:360,step:1,start:60,
      note:'A 0.20 m² loop rotates in a uniform 0.50 T field at 10 rad/s. Blue shows signed flux divided by peak flux. Orange shows signed emf divided by peak emf.',
      draw(d) {
        const {grid,X,Y,trace}=axes('Angle (degrees)','Fraction of peak',[0,90,180,270,360],[-1,-.5,0,.5,1]);
        const f=x=>cos(deg*x),e=x=>sin(deg*x);
        return [grid+trace(f,0,360,blue)+trace(e,0,360,orange)+line(X(d),Y(1),X(d),Y(-1),'var(--fig-axis)',dash)
          +dot(X(d),Y(f(d)),5,blue)+dot(X(d),Y(e(d)),5,orange),'Flux '+round(.1*f(d),3)+' Wb · Emf '+round(e(d),3)+' V'];
      }
    },
  };

  function figure(id) {
    const f=figures[id];
    return `<figure class="explore" data-figure="${id}">
      <figcaption>${f.title}</figcaption>
      <button type="button" class="model-view" aria-label="Expand diagram. ${f.title}" aria-haspopup="dialog">
        <svg role="img" aria-label="${f.title}" viewBox="0 0 620 324"></svg>
      </button>
      <label>${f.input} <span></span>
        <input type="range" min="${f.min}" max="${f.max}" step="${f.step || 1}" value="${f.start}">
      </label>
      <output></output><p>${f.note}</p>
    </figure>`;
  }

  function mount(scope, expand) {
    for (const el of scope.querySelectorAll('[data-figure]')) {
      const f=figures[el.dataset.figure];
      const input=el.querySelector('input');
      if (expand) el.querySelector('.model-view').onclick=()=>expand(el);
      function update() {
        const value=input.valueAsNumber;
        const formatted=value+(f.unit==='°'?'':' ')+f.unit;
        input.setAttribute('aria-valuetext',formatted);
        el.querySelector('label span').textContent=formatted;
        const [svg,text]=f.draw(value);
        el.querySelector('svg').innerHTML=svg;
        el.querySelector('output').value=text;
      }
      input.oninput=update;
      update();
    }
  }
  // A topic module defines its models with the same scaled drawing primitives.
  function add(define) {
    const rect=(x,y,w,h,fill,rx=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'"/>';
    const circle=(x,y,r,color,style='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke-width="2" stroke="'+color+'" '+style+'/>';
    const section=define({g,deg,round,label,line,dot,rect,circle,path,arrow,samples,axes,dash,focusDot,rayKey,
      orange,blue,mint,muted:'var(--fig-axis)',gridColor:'var(--fig-grid)',foreground:'var(--text)'});
    for (const [name,f] of Object.entries(section)) {
      if (name in figures) throw new Error('Duplicate lesson figure ' + name);
      figures[name]=f;
    }
  }
  return {figure,mount,add};
})();
