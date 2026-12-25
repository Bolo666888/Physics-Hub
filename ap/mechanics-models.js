'use strict';

APFigures.add(({g,deg,round,label,line,dot,rect,circle,path,arrow,samples,axes,dash,
  orange,blue,mint,muted,gridColor,foreground}) => {
  const {PI,sin,cos,tan,asin,acos,abs,exp,sqrt,min,max}=Math;
  return {
    components: {
      title:'One arrow, two signed components',input:'Angle from the positive x-axis',unit:'°',min:0,max:360,start:150,
      note:'Rotate a 10 m displacement counterclockwise. Follow the blue horizontal arrow, then the orange vertical arrow. Compare 30°, 150°, 210° and 330°. The component magnitudes repeat while the signs change.',
      draw(a) {
        const u=cos(a*deg),v=sin(a*deg),x=176+128*u,y=161-128*v;
        let s=circle(176,161,128,gridColor,dash)+arrow(23,161,306,0,muted)+arrow(176,312,0,-302,muted)
          +label(342,167,'x')+label(197,22,'y')+line(176,y,x,y,muted,dash);
        if(a>0)s+=path(samples(t=>[176+36*cos(t),161-36*sin(t)],0,a*deg),muted);
        if(abs(u)>.08 && abs(v)>.08) {
          const z=10*Math.sign(u),w=10*Math.sign(v);
          s+=path([[x-z,161],[x-z,161-w],[x,161-w]],muted);
        }
        s+=arrow(176,161,x-176,0,blue)+arrow(x,161,0,y-161,orange)
          +arrow(176,161,x-176,y-161,mint)+dot(176,161,4,foreground)
          +label(384,62,'Displacement','start',mint)+label(384,92,'10 m','start',foreground)
          +label(384,148,'x component','start',blue)+label(384,178,round(10*u)+' m','start',foreground)
          +label(384,234,'y component','start',orange)+label(384,264,round(10*v)+' m','start',foreground);
        return [s,'x = '+round(10*u)+' m · y = '+round(10*v)+' m · Length = 10 m'];
      }
    },
    crossing: {
      title:'Steer across a moving river',input:'Heading west of north',unit:'°',min:0,max:60,start:30,
      note:'Water flows east at 2 m/s. The boat moves at 4 m/s through water. The blue arrow gives its velocity relative to water, the orange arrow adds the current and green gives the velocity relative to shore. Aim for the point directly across the 60 m river.',
      draw(a) {
        const u=-4*sin(a*deg),v=4*cos(a*deg),t=60/v,x=(2+u)*t;
        const s=rect(25,61,281,190,'var(--fig-medium)')+line(25,61,306,61,muted)+line(25,251,306,251,muted)
          +label(165,38,'Far bank')+label(165,291,'Start')
          +line(165,251,165,61,foreground,dash)+dot(165,61,5,foreground)
          +[93,150,207].map(y=>arrow(236,y,44,0,orange)).join('')
          +arrow(165,251,x*190/60,-190,mint)+dot(165,251,7,foreground)
          +label(459,38,'Velocity sum')+arrow(486,252,0,-192,gridColor)+line(328,252,590,252,gridColor)
          +arrow(486,252,39*u,-39*v,blue)+arrow(486+39*u,252-39*v,78,0,orange)
          +arrow(486,252,39*(u+2),-39*v,mint)+dot(486,252,5,foreground)+label(459,291,'North is up');
        return [s,'Crossing time '+round(t,1)+' s · '+(abs(x)<.01?'Directly across':round(abs(x),1)+' m '+(x>0?'east':'west')+' of target')];
      }
    },

    balance: {
      title:'Locate the balance point',input:'Right mass',unit:'kg',min:.5,max:6,step:.25,start:3,
      note:'Two compact masses sit on a nearly massless 4 m beam. The orange support marks the center of mass. Watch the two products of mass and distance as the support moves to restore balance.',
      draw(m) {
        const x=4*m/(2+m),p=94+108*x,r=22*sqrt(m/2);
        let s=line(52,155,568,155,foreground,'style="stroke-width:6"')
          +dot(94,130,22,blue)+dot(526,152-r,r,mint)+label(94,80,'2 kg','middle',blue)+label(526,52,m+' kg','middle',mint)
          +path([[p,159],[p-18,194],[p+18,194],[p,159]],orange,orange)
          +line(94,224,526,224,muted)+line(p,196,p,222,orange,dash)+line(p,264,p,278,orange,dash)+label(p,303,round(x,2)+' m','middle',orange);
        for(let i=0;i<=4;i++)s+=line(94+i*108,218,94+i*108,230,muted)+label(94+i*108,255,i+' m');
        return [s,'Left product '+round(2*x)+' kg·m · Right product '+round(m*(4-x))+' kg·m'];
      }
    },
    incline: {
      title:'Tilt a smooth ramp',input:'Ramp angle',unit:'°',min:0,max:55,start:30,
      note:'The block weighs 98 N. The left diagram shows the two forces acting on it. On the right, gravity has been resolved along axes parallel and perpendicular to the surface. Never include the original weight and both its components in the same force sum.',
      draw(a) {
        const c=cos(a*deg),s=sin(a*deg);
        const block=(x,y)=>'<g transform="translate('+x+' '+y+') rotate('+-a+')">'+line(-125,20,125,20,muted)
          +rect(-28,-20,56,40,'var(--fig-object)',4)+'</g>';
        const x=460,y=148;
        return [label(153,29,'Actual forces')+label(x,29,'Components')
          +block(153,y)+block(x,y)+arrow(153,y,0,112,orange)+arrow(153,y,-112*c*s,-112*c*c,blue)+dot(153,y,4,foreground)
          +line(x,y+112,x+112*c*s,y+112*c*c,muted,dash)+line(x,y+112,x-112*c*s,y+112*s*s,muted,dash)
          +arrow(x,y,112*c*s,112*c*c,orange)+arrow(x,y,-112*s*c,112*s*s,mint)+arrow(x,y,-112*c*s,-112*c*c,blue)+dot(x,y,4,foreground)
          +label(151,300,'Normal force','middle',blue)+label(x,300,'Downhill force','middle',mint),
          'Normal '+round(98*c,1)+' N · Gravity downhill '+round(98*s,1)+' N · Acceleration '+round(g*s,2)+' m/s²'];
      }
    },
    friction: {
      title:'From rest to sliding',input:'Horizontal push',unit:'N',min:0,max:80,start:40,
      note:'A 10 kg crate starts at rest in each trial. Static friction can supply up to 49 N. After breakaway the kinetic coefficient is 0.30. Compare a 49 N push with a 50 N push. The hollow circle gives the limiting value on the sliding branch.',
      draw(f) {
        const {X,Y,grid,trace}=axes('Applied force (N)','Friction magnitude (N)',[0,20,40,60,80],[0,10,20,30,40,50]);
        const v=f<=49?f:29.4;
        return [grid+trace(x=>x,0,49,blue)+trace(()=>29.4,49,80,orange)+line(X(49),Y(49),X(49),Y(29.4),muted,dash)
          +dot(X(49),Y(49),5,blue)+dot(X(49),Y(29.4),6,'var(--inset)')+circle(X(49),Y(29.4),6,orange)
          +line(X(f),Y(0),X(f),Y(v),foreground,dash)+dot(X(f),Y(v),7,foreground),
          (f<=49?'Static':'Sliding')+' friction '+round(v)+' N · Net force '+round(f-v)+' N · Acceleration '+round((f-v)/10)+' m/s²'];
      }
    },
    radial: {
      title:'A changing velocity at constant speed',input:'Position angle',unit:'°',min:0,max:360,step:2,start:52,
      note:'A 2 kg cart travels counterclockwise at 4 m/s on a circle of radius 2 m. The blue velocity follows the tangent. The orange arrow is the sum of the real forces. Its component along the velocity vanishes, so the speed stays constant.',
      draw(a) {
        const s=sin(a*deg),c=cos(a*deg),x=179+108*c,y=162-108*s;
        return [circle(179,162,108,muted)+line(179,162,x,y,muted,dash)+dot(179,162,5,foreground)
          +arrow(x,y,-87*s,-87*c,blue)+arrow(x,y,-75*c,75*s,orange)+dot(x,y,8,foreground)
          +label(373,94,'Velocity','start',blue)+label(373,128,'4 m/s','start',foreground)
          +label(373,201,'Net force','start',orange)+label(373,235,'16 N','start',foreground),
          'Velocity ('+round(-4*s)+', '+round(4*c)+') m/s · Acceleration ('+round(-8*c)+', '+round(-8*s)+') m/s²'];
      }
    },

    springs: {
      title:'Compare two spring arrangements',input:'Stiffness of spring B',unit:'N/m',min:10,max:100,step:5,start:40,
      note:'A 4 N pull acts on each system. Both springs in series carry that force, so the extensions add. The parallel springs share the force and have equal extensions. Each unstretched spring is 0.40 m long.',
      draw(k) {
        const a=.1,b=4/k,d=4/(40+k),L=285;
        function coil(x,y,len,col) {
          const points=[[x,y],[x+13,y]];
          for(let i=0;i<18;i++)points.push([x+13+(len-26)*(i+.5)/18,y+(i%2?10:-10)]);
          points.push([x+len-13,y],[x+len,y]);
          return path(points,col);
        }
        const u=57+L*(.4+a),v=u+L*(.4+b),w=57+L*(.4+d);
        return [label(55,30,'Series','start')+line(57,52,57,112,muted)+coil(57,82,u-57,blue)+coil(u,82,v-u,orange)
          +line(57+.8*L,57,57+.8*L,107,muted,dash)+arrow(v,82,80,0,mint)+label(v+89,88,'4 N','start',mint)
          +label(55,164,'Parallel','start')+line(57,192,57,297,muted)+coil(57,214,w-57,blue)+coil(57,273,w-57,orange)
          +line(57+.4*L,195,57+.4*L,298,muted,dash)+line(w,202,w,285,foreground)+arrow(w,243,80,0,mint)
          +label(w+89,250,'4 N','start',mint)+label(397,215,'A = 40 N/m','start',blue)+label(397,276,'B = '+k+' N/m','start',orange),
          'Series extension '+round(100*(a+b),1)+' cm · Parallel extension '+round(100*d,1)+' cm'];
      }
    },
    collision: {
      title:'When does the first cart rebound?',input:'Target cart mass',unit:'kg',min:.5,max:5,step:.1,start:3,
      note:'A 2 kg blue cart hits a stationary orange cart in a one-dimensional elastic collision. Arrows represent velocities. Compare a light target, an equal mass and a heavy target. The total momentum stays at 6 kg·m/s and the kinetic energy at 9 J.',
      draw(m) {
        const v=3*(2-m)/(2+m),w=12/(2+m);
        function cart(x,y,col,k,v) {
          return rect(x-39,y-37,78,37,col,4)+dot(x-24,y+7,7,muted)+dot(x+24,y+7,7,muted)
            +label(x,y-12,k+' kg','middle','var(--on-accent)')+(abs(v)>.001?arrow(x,y-59,41*v,0,col):dot(x,y-59,4,col));
        }
        return [label(28,35,'Before','start')+line(30,145,590,145,muted)
          +cart(157,131,blue,2,3)+cart(351,131,orange,m,0)
          +label(28,191,'After','start')+line(30,296,590,296,muted)
          +cart(157,282,blue,2,v)+cart(351,282,orange,m,w),
          'Blue '+round(v)+' m/s · Orange '+round(w)+' m/s · Separation speed '+round(w-v)+' m/s'];
      }
    },
    support: {
      title:'How two supports share a load',input:'Load position from left',unit:'m',min:0,max:6,step:.1,start:4,
      note:'A uniform 6 m beam weighs 120 N. A movable load adds 300 N. Use the left end as pivot. The beam’s own weight acts at 3 m. Compare the support forces when the load sits over each end and at the center.',
      draw(x) {
        const a=360-50*x,b=60+50*x,h=82+76*x;
        return [label(h,33,'300 N load','middle',orange)+line(82,163,538,163,foreground,'style="stroke-width:8"')
          +arrow(310,120,0,43,muted)+arrow(h,55,0,108,orange)
          +arrow(82,163+.36*a,0,-.36*a,mint)+arrow(538,163+.36*b,0,-.36*b,mint)
          +label(99,307,round(a)+' N','start',mint)+label(521,307,round(b)+' N','end',mint)
          +label(310,263,'Beam weight 120 N')+[0,1,2,3,4,5,6].map(i=>label(82+i*76+(i===0?9:i===6?-9:0),201,i+' m',i===0?'start':i===6?'end':'middle')).join(''),
          'Left '+round(a)+' N · Right '+round(b)+' N · Moment of load '+round(300*x)+' N·m'+(x?' clockwise':'')];
      }
    },

    rim: {
      title:'Add velocities at the rim',input:'Angle clockwise from the top',unit:'°',min:0,max:360,step:5,start:135,
      note:'A wheel of radius 0.50 m rolls right at 3 m/s without slipping. Pick a point on its rim. Blue is the translation of the center and orange is rotation about the center. The green arrow is the sum in the ground frame. Try the top and bottom.',
      draw(a) {
        const x=203+112*sin(a*deg),y=164-112*cos(a*deg),u=67*cos(a*deg),v=67*sin(a*deg);
        return [line(54,276,580,276,muted)+circle(203,164,112,muted)+line(203,164,x,y,muted,dash)
          +dot(203,164,5,foreground)+arrow(x,y,67,0,blue)+arrow(x+67,y,u,v,orange)+arrow(x,y,67+u,v,mint)
          +dot(x,y,6,foreground)+label(448,96,'Translation','start',blue)+label(448,143,'Rotation','start',orange)
          +label(448,190,'Total','start',mint)+label(203,310,'Ground'),
          'Velocity ('+round(3*(1+u/67))+', '+round(-3*v/67)+') m/s · Speed '+round(6*abs(cos(a*deg/2)))+' m/s'];
      }
    },
    orbit: {
      title:'Compare circular orbits',input:'Distance from center',unit:'× R',min:1,max:5,step:.1,start:2,
      note:'Here R is the planet’s radius. Ignore the atmosphere. All three bars use the near-surface circular orbit as a reference. Follow the signs of the kinetic, gravitational and total energies as the orbit expands. Take potential energy to be zero at infinity.',
      draw(r) {
        const f=1/r;
        let s=circle(150,161,25*r,muted,dash)+dot(150,161,25,'var(--fig-blue-fill)')+circle(150,161,25,blue)
          +line(150,161,150+25*r,161,muted)+dot(150+25*r,161,6,foreground)+arrow(150+25*r,161,0,-95*sqrt(f),mint)
          +line(307,129,592,129,muted)+label(445,32,'Orbital energy');
        for(const [name,v,x,c] of [['K',.5,360,mint],['U',-1,451,blue],['E',-.5,542,orange]]) {
          s+=rect(x-22,129-max(0,v)*148*f,44,148*abs(v)*f,c,2)+label(x,308,name,'middle',c);
        }
        return [s,'Speed '+round(sqrt(f),3)+' × surface orbit · Period '+round(r**1.5)+' × surface orbit'];
      }
    },
    phaseGraph: {
      title:'Follow a full oscillation',input:'Fraction of one period',unit:'',min:0,max:1,step:.01,start:.25,
      note:'A 0.20 m amplitude oscillator has angular frequency 5 rad/s. Blue is position divided by amplitude. Orange is velocity divided by peak speed. Green is acceleration divided by peak acceleration. Stop at a turning point and at equilibrium to compare all three.',
      draw(t) {
        const {X,Y,grid,trace}=axes('Time / period','Fraction of peak',[0,.25,.5,.75,1],[-1,-.5,0,.5,1]);
        const a=z=>cos(2*PI*z),v=z=>-sin(2*PI*z);
        let s=grid+line(X(t),Y(-1),X(t),Y(1),foreground,dash);
        for(const [fn,c] of [[a,blue],[v,orange],[z=>-a(z),mint]])s+=trace(fn,0,1,c)+dot(X(t),Y(fn(t)),6,c);
        return [s,'x = '+round(.2*a(t),3)+' m · v = '+round(v(t))+' m/s · a = '+round(-5*a(t))+' m/s²'];
      }
    },
    springEnergy: {
      title:'Trade elastic and kinetic energy',input:'Position from equilibrium',unit:'cm',min:-20,max:20,start:-12,
      note:'Release a 0.5 kg cart from rest at 20 cm on an ideal spring of stiffness 50 N/m. The green horizontal line is its total energy. The height of the orange curve gives elastic energy. The vertical blue gap gives kinetic energy. The same speed is possible in either direction.',
      draw(x) {
        const {grid,X,Y,trace}=axes('Position (cm)','Energy (J)',[-20,-10,0,10,20],[0,.25,.5,.75,1]);
        const U=z=>z*z/400;
        return [grid+trace(U,-20,20,orange)+line(X(-20),Y(1),X(20),Y(1),mint)+line(X(x),Y(0),X(x),Y(U(x)),orange,dash)
          +line(X(x),Y(1),X(x),Y(U(x)),blue,'style="stroke-width:5"')+dot(X(x),Y(1),5,mint)+dot(X(x),Y(U(x)),6,foreground),
          'Elastic '+round(U(x),3)+' J · Kinetic '+round(1-U(x),3)+' J · Speed '+round(2*sqrt(1-U(x)))+' m/s'];
      }
    },
    pendulum: {
      title:'Where the small-angle model works',input:'Release angle',unit:'°',min:0,max:85,start:20,
      note:'A 1 kg bob hangs from a 1 m string. Orange gives the magnitude of the tangential force mg sin θ and blue gives the estimate mgθ with θ in radians. Both point toward the bottom of the swing. Compare the gap at 5°, 30° and 80°.',
      draw(a) {
        const t=a*deg,x=65+207*sin(t),y=50+207*cos(t),v=sin(t);
        return [line(65,50,65,257,muted,dash)+path(samples(p=>[65+207*sin(p),50+207*cos(p)],0,PI/2),gridColor)
          +line(65,50,x,y,foreground)+dot(65,50,5,mint)+dot(x,y,13,foreground)
          +arrow(x,y,-100*v*cos(t),100*v*v,orange)
          +label(316,66,'Exact','start',orange)+rect(316,84,176*v,25,orange,3)
          +label(316,169,'Small-angle estimate','start',blue)+rect(316,187,176*t,25,blue,3)
          +label(316,284,'Angle '+round(t,3)+' rad','start'),
          'Exact '+round(g*v,3)+' N · Estimate '+round(g*t,3)+' N · Difference '+round(g*(t-v),3)+' N'];
      }
    },

    hydraulics: {
      title:'A hydraulic lift trades distance for force',input:'Large piston area',unit:'cm²',min:10,max:60,step:2,start:40,
      note:'An extra 50 N force pushes the 10 cm² piston down 12 cm. The same fluid volume lifts the other piston. Widths in this schematic represent area. Ignore height corrections, fluid compression and friction. The dashed marks show the starting heights.',
      draw(A) {
        const x=440-2*A,w=4*A,y=165-720/A;
        return [rect(95,216,40,69,'var(--fig-medium)')+rect(x,y,w,285-y,'var(--fig-medium)')+rect(135,255,x-135,30,'var(--fig-medium)')
          +path([[95,110],[95,285],[x+w,285],[x+w,70]],muted)+path([[135,110],[135,255],[x,255],[x,70]],muted)
          +rect(95,209,40,9,blue)+rect(x,y-6,w,9,mint)+line(79,156,151,156,foreground,dash)
          +line(x-15,165,x+w+15,165,foreground,dash)+arrow(115,140,0,60,blue)+arrow(440,y-10,0,-60,mint)
          +label(115,75,'50 N','middle',blue)+label(440,22,5*A+' N','middle',mint)
          +label(157,198,'12 cm','start')+label(440,230,round(120/A)+' cm','middle',foreground),
          'Extra pressure 50 kPa · Output '+5*A+' N · Output travel '+round(120/A)+' cm · Work 6 J'];
      }
    },
    pipe: {
      title:'Follow water through a constriction',input:'Throat area / inlet area',unit:'',min:.25,max:1,step:.05,start:.5,
      note:'Water enters a level pipe at 1 m/s. In this side view of a rectangular duct the depth into the page is fixed. Each shaded slug contains the volume crossing one section in the same short time. Compare the lengths as the throat narrows.',
      draw(r) {
        const top=[[30,61],[179,61],[311,161-100*r],[590,161-100*r]],lower=top.map(([x,y])=>[x,322-y]);
        return [path([...top,...lower.slice().reverse()],'none','var(--fig-medium)')+path(top,muted)+path(lower,muted)
          +rect(68,61,48,200,'var(--fig-blue-fill)')+rect(329,161-100*r,48/r,200*r,'var(--fig-green-fill)')
          +arrow(68,161,48,0,blue)+arrow(329,161,48/r,0,mint)
          +label(110,40,'Inlet')+label(446,40,'Throat')+label(110,298,'1 m/s','middle',blue)
          +label(446,298,round(1/r)+' m/s','middle',mint),
          'Speed ratio '+round(1/r)+' · Inlet pressure exceeds throat pressure by '+round(.5*(1/r**2-1),3)+' kPa'];
      }
    },
    jet: {
      title:'Which hole sends water farthest?',input:'Hole height above ground',unit:'m',min:0,max:2,step:.05,start:.5,
      note:'The surface stays 2 m above the ground. Moving the hole up increases the time available to fall and decreases the exit speed. The faint arc shows the trajectory for a hole halfway up. Compare 0.5 m and 1.5 m.',
      draw(h) {
        const v=sqrt(2*g*(2-h)),t=sqrt(2*h/g),x=290+117*v*t;
        return [rect(68,53,222,234,'var(--fig-medium)')+path([[68,21],[68,287],[290,287],[290,21]],muted)
          +line(68,53,290,53,blue)+label(178,39,'Water surface')
          +path(samples(z=>[290+234*z,170+117*z*z],0,1),muted,'none',dash)
          +line(29,287,593,287,muted)+line(251,287-117*h,290,287-117*h,foreground,dash)
          +label(150,182,'Height '+h+' m','middle',foreground)
          +path(samples(z=>[290+117*v*z,287-117*(h-g*z*z/2)],0,t),mint)+dot(290,287-117*h,6,foreground)
          +dot(x,287,6,mint)+label(400,314,'Ground'),
          'Exit speed '+round(v)+' m/s · Time '+round(t,3)+' s · Range '+round(v*t)+' m'];
      }
    },

    planet: {
      title:'From the center of a planet to space',input:'Distance from center',unit:'× R',min:0,max:3,step:.025,start:.6,
      note:'Model a perfectly spherical planet of uniform density and radius R. Only the mass within the dashed sphere contributes to the field at the marked position. Blue marks enclosed mass. The orange arrow shows the direction and relative strength of gravity.',
      draw(r) {
        const x=229+46*r,enclosed=min(1,r**3),field=r<=1?r:1/(r*r);
        return [dot(229,162,46,'var(--fig-object)')+dot(229,162,46*min(1,r),'var(--fig-blue-fill)')+circle(229,162,46,blue)
          +circle(229,162,46*r,mint,dash)
          +dot(229,162,4,foreground)+line(229,162,x,162,foreground,dash)+arrow(x,162,-45*field,0,orange)+dot(x,162,6,foreground)
          +label(464,81,'Mass inside','start',blue)+label(464,119,round(100*enclosed,1)+'%','start',foreground)
          +label(464,202,'Gravity','start',orange)+label(464,240,round(100*field,1)+'%','start',foreground),
          'Enclosed mass '+round(100*enclosed,1)+'% · Gravity '+round(field,3)+' × surface value'];
      }
    },
    pulley: {
      title:'How a heavy pulley changes the tensions',input:'Pulley mass',unit:'kg',min:0,max:8,step:.25,start:2,
      note:'A uniform disk of radius 0.20 m connects masses of 2 kg and 4 kg. The light cord does not slip. The larger tension on the descending side provides the torque for the disk. Compare with the limiting case of zero inertia.',
      draw(m) {
        const a=2*g/(6+m/2),left=2*(g+a),right=4*(g-a);
        const s=dot(297,101,69,'var(--fig-object)')+circle(297,101,69,foreground)+dot(297,101,6,foreground)
          +line(228,101,228,220,foreground)+line(366,101,366,220,foreground)
          +rect(193,220,70,51,blue,4)+rect(331,220,70,78,orange,4)
          +label(228,252,'2 kg','middle','var(--on-accent)')+label(366,266,'4 kg','middle','var(--on-accent)')
          +arrow(228,220,0,-3.8*left,blue)+arrow(366,220,0,-3.8*right,orange)
          +label(209,158,round(left,1)+' N','end',blue)+label(385,158,round(right,1)+' N','start',orange)
          +arrow(156,275,0,-22*a,mint)+arrow(442,222,0,22*a,mint)
          +label(297,67,m+' kg','middle',foreground);
        return [s,'Acceleration '+round(a)+' m/s² · Angular acceleration '+round(a/.20)+' rad/s² · Torque '+round(.20*(right-left),3)+' N·m'];
      }
    },
    power: {
      title:'Accelerate with constant power',input:'Elapsed time',unit:'s',min:0,max:10,step:.1,start:4,
      note:'A 2 kg cart moving at 2 m/s receives 10 W with no losses. The green curve gives speed. The slope of the orange tangent gives acceleration. Equal time intervals add the same amount of kinetic energy, with successively smaller speed increases.',
      draw(t) {
        const {grid,trace,X,Y}=axes('Time (s)','Speed (m/s)',[0,2,4,6,8,10],[0,2,4,6,8,10,12]);
        const v=x=>sqrt(4+10*x),a=5/v(t);
        return [grid+trace(v,0,10,mint)+trace(x=>v(t)+a*(x-t),max(0,t-1.5),min(t+1.5,10),orange)+dot(X(t),Y(v(t)),6,foreground),
          'Speed '+round(v(t))+' m/s · Force '+round(2*a)+' N · Kinetic energy '+round(4+10*t)+' J'];
      }
    },
    journey: {
      title:'One trip, two measures of motion',input:'Elapsed time',unit:'s',min:1,max:20,step:.5,start:16,
      note:'The runner covers 60 m east in 10 s and 40 m west in the next 10 s. The blue point is the start. The upper arrows count the steps along the route. The lower arrow joins the start and current position.',
      draw(t) {
        const out=6*min(t,10),back=4*max(0,t-10),dx=out-back,d=out+back;
        const X=x=>53+7*x;
        let s=label(48,31,'Distance traveled','start',mint)+label(567,31,d+' m','end',mint)
          +line(X(0),144,X(74),144,muted)+arrow(X(10),77,out*7,0,mint)+dot(X(10),77,5,blue);
        if(back>0)s+=line(X(70),77,X(70),112,muted,dash)+arrow(X(70),112,-back*7,0,orange);
        const x=X(10+dx);
        s+=line(x,back?112:77,x,144,muted,dash)+line(x,196,x,229,muted,dash)+dot(x,144,6,foreground)
          +dot(X(10),144,5,blue)+arrow(X(10),229,dx*7,0,blue)+dot(X(10),229,5,blue)
          +label(48,289,'Displacement','start',blue)+label(567,289,'+'+dx+' m','end',blue);
        for (let i=0;i<=70;i+=10)s+=line(X(i),150,X(i),158,muted)+label(X(i),184,i+' m');
        return [s,'Average speed '+round(d/t)+' m/s · Average velocity +'+round(dx/t)+' m/s'];
      }
    },
    accelerationArea: {
      title:'Build displacement from two areas',input:'Acceleration',unit:'m/s²',min:-1,max:2,step:.1,start:1.5,
      note:'The cart starts at 4 m/s. Blue is the distance it would cover at that speed in 4 s. A positive acceleration adds the green triangle. A negative one subtracts the orange triangle. At zero acceleration only the rectangle remains.',
      draw(a) {
        const {X,Y,grid}=axes('Time (s)','Velocity (m/s)',[0,1,2,3,4],[0,2,4,6,8,10,12]);
        const y=Y(4),v=4+4*a,c=a>=0?mint:orange;
        const s=grid+rect(X(0),y,X(4)-X(0),Y(0)-y,'color-mix(in srgb, var(--fig-blue) 23%, transparent)')
          +path([[X(0),y],[X(4),y],[X(4),Y(v)]],c,c,'fill-opacity=".22"')
          +line(X(0),y,X(4),y,blue,dash)+line(X(0),y,X(4),Y(v),foreground)
          +dot(X(0),y,5,blue)+dot(X(4),Y(v),6,c);
        return [s,'Final velocity '+round(v)+' m/s · Displacement 16 m '+(a>=0?'+ ':'− ')+round(abs(8*a))+' m = '+round(16+8*a)+' m'];
      }
    },
    thirdLaw: {
      title:'Same force, different accelerations',input:'Mass of cart B',unit:'kg',min:1,max:6,step:.25,start:4,
      note:'Two carts repel on a level track. At this instant the horizontal force on each is 12 N. Compare the pair of forces in the upper drawing with the acceleration arrows below. Assume negligible rolling resistance.',
      draw(m) {
        const cart=(x,mass,c)=>rect(x-54,92,108,54,'var(--fig-object)',6)+label(x,126,mass+' kg','middle',c)
          +dot(x-33,154,10,muted)+dot(x+33,154,10,muted);
        const s=label(310,28,'Forces on separate carts','middle',foreground)
          +line(36,165,584,165,muted)+cart(196,2,blue)+cart(424,m,mint)
          +arrow(142,116,-109,0,orange)+arrow(478,116,109,0,orange)
          +label(88,87,'12 N','middle',orange)+label(532,87,'12 N','middle',orange)
          +label(196,77,'A','middle',blue)+label(424,77,'B','middle',mint)
          +label(310,207,'Accelerations','middle',foreground)
          +arrow(196,249,-78,0,blue)+arrow(424,249,156/m,0,mint)
          +dot(196,249,5,foreground)+dot(424,249,5,foreground)
          +label(196,295,'−6 m/s²','middle',blue)+label(424,295,'+'+round(12/m)+' m/s²','middle',mint);
        return [s,'Equal force magnitudes · Acceleration magnitude ratio A to B = '+round(m/2,3)+' to 1'];
      }
    },
    hangingSign: {
      title:'Tension in two support cables',input:'Cable angle above horizontal',unit:'°',min:15,max:80,start:30,
      note:'The sign weighs 100 N. Each cable carries half this load vertically. The force diagram at right keeps one scale for every arrow. Lower the angle and watch the opposite horizontal components grow.',
      draw(a) {
        const u=cos(a*deg),v=sin(a*deg),t=50/v,x=32*u/v;
        let s=label(152,30,'Sign','middle',foreground)+label(458,30,'Forces','middle',foreground)
          +rect(92,214,120,60,'var(--fig-object)',8)+label(152,252,'100 N','middle',orange)
          +line(152,191,152,214,foreground)+line(24,191,280,191,muted,dash)
          +arrow(458,164,0,64,orange)+label(458,264,'Weight','middle',orange);
        for(const dir of [-1,1]) {
          const x1=152+dir*134*u,y1=191-134*v;
          s+=line(152,191,x1,y1,blue)+dot(x1,y1,6,foreground)
            +line(458+dir*x,132,458,132,muted,dash)
            +arrow(458,164,dir*x,-32,blue);
        }
        s+=dot(152,191,5,foreground)+dot(458,164,5,foreground)
          +label(458,97,round(t,1)+' N each','middle',blue);
        return [s,'Each tension '+round(t,1)+' N · Vertical component 50 N · Horizontal magnitude '+round(t*u,1)+' N'];
      }
    },
    surfaceGravity: {
      title:'Gravity above a planet',input:'Height above the surface',unit:'R',min:0,max:3,step:.1,start:1,
      note:'Use the planet’s radius R as a ruler. The curve gives field strength as a fraction of its surface value. At 1 R above the surface you are already 2 R from the center. Move the marker to 2 R above the surface and compare.',
      draw(h) {
        const {grid,X,Y,trace}=axes('Height in planet radii','Fraction of surface field',[0,.5,1,1.5,2,2.5,3],[0,.25,.5,.75,1]);
        const f=t=>1/(1+t)**2;
        return [grid+trace(f,0,3,blue)+line(X(h),Y(0),X(h),Y(f(h)),muted,dash)
          +line(X(0),Y(f(h)),X(h),Y(f(h)),muted,dash)+dot(X(h),Y(f(h)),7,orange),
          'Center distance '+round(1+h,1)+' R · Field '+round(100*f(h),1)+'% of the surface value'];
      }
    },
    energyBoundary: {
      title:'Two ways to account for one fall',input:'Distance fallen',unit:'m',min:0,max:5,step:.1,start:3,
      note:'A 2 kg ball falls from rest through 5 m. Take g = 10 m/s² and ignore air resistance. In the top row Earth is outside the system. In the lower row Earth is inside. The blue kinetic energy must agree at every point.',
      draw(d) {
        const k=round(20*d),u=100-k;
        let s=label(35,32,'Ball only','start',foreground)+label(585,32,'Gravity adds '+k+' J','end',blue)
          +label(35,169,'Ball and Earth','start',foreground)+label(585,169,'Total 100 J','end',foreground);
        for(const y of [53,190]) {
          s+=rect(35,y,550,41,gridColor)+rect(35,y,k*5.5,41,blue);
          if(y===190)s+=rect(35+k*5.5,y,u*5.5,41,orange);
          for(let i=1;i<10;i++)s+=line(35+55*i,y,35+55*i,y+41,'color-mix(in srgb, var(--on-accent) 30%, transparent)');
        }
        s+=label(35,124,'Kinetic energy '+k+' J','start',blue)
          +label(35,267,'Kinetic energy '+k+' J','start',blue)
          +label(585,267,'Potential energy '+u+' J','end',orange);
        return [s,'Work by gravity on the ball +'+k+' J · Change in gravitational energy '+(k?'−':'')+k+' J'];
      }
    },
    fieldEnergy: {
      title:'How far can you use constant gravity?',input:'Height above surface',unit:'R',min:0,max:2,step:.05,start:1,
      note:'Raise the same object from a planet’s surface. Gold assumes surface gravity for the entire climb. Blue accounts for weakening gravity. Energy is in units of mg₀R, where g₀ is surface gravity and R is the radius.',
      draw(h) {
        const {grid,X,Y,trace}=axes('Height in planet radii','Energy gain in units of mg₀R',[0,.5,1,1.5,2],[0,.5,1,1.5,2]);
        const f=x=>x/(1+x);
        const s=grid+trace(x=>x,0,2,orange)+trace(f,0,2,blue)
          +line(X(h),Y(h),X(h),Y(f(h)),muted,dash)+dot(X(h),Y(h),6,orange)+dot(X(h),Y(f(h)),6,blue);
        return [s,'Constant gravity '+h+' · Varying gravity '+round(f(h),3)+(h?' · Overestimate '+round(100*h,1)+'%':'')];
      }
    },
    liftPower: {
      title:'Where does the motor’s power go?',input:'Motor efficiency',unit:'%',min:20,max:100,step:5,start:80,
      note:'A 245 W motor lifts a 40 kg mass at constant speed through 3 m. The useful energy gain is always 1,176 J. Vary the efficiency and compare the time needed for the same lift.',
      draw(p) {
        const out=245*p/100,loss=245-out,v=out/(40*g);
        let s=label(30,35,'Electrical input','start',foreground)+label(590,35,'245 W','end',foreground)
          +rect(30,53,560,54,gridColor)+rect(30,53,5.6*p,54,mint)+rect(30+5.6*p,53,5.6*(100-p),54,orange)
          +label(30,142,'Lifting '+round(out,2)+' W','start',mint)+label(590,142,'Losses '+round(loss,2)+' W','end',orange)
          +label(30,203,'Time to rise 3 m','start',foreground)+label(590,203,round(3/v)+' s','end',foreground)
          +rect(30,221,560,36,gridColor)+rect(30,221,560*3/v/24,36,blue);
        for(let i=0;i<=24;i+=6)s+=label(30+560*i/24,291,i+' s');
        return [s,'Speed '+round(v,3)+' m/s · Electrical energy supplied '+round(245*3/v,1)+' J'];
      }
    },
    momentumSum: {
      title:'Momentum can cancel while energy adds',input:'Cart B velocity',unit:'m/s',min:-5,max:5,step:.25,start:-3,
      note:'Both carts have mass 1 kg. A moves at +3 m/s. Move B through zero and reverse it. Leftward arrows have negative components. Compare the energy when B moves at −3 m/s and +3 m/s.',
      draw(v) {
        const p=3+v;
        let s=label(312,30,'Zero');
        for(const [y,name,u,c] of [[84,'A',3,blue],[167,'B',v,orange],[250,'Total',p,mint]]) {
          s+=line(312,y-27,312,y+13,muted,dash)+label(28,y+6,name,'start',c)+arrow(312,y,34*u,0,c)+dot(312,y,5,c)
            +label(312,y+36,round(u)+' kg·m/s','middle',c);
        }
        return [s,'Center-of-mass velocity '+round(p/2,3)+' m/s · Total kinetic energy '+round((9+v*v)/2,3)+' J'];
      }
    },
    vectorMomentum: {
      title:'Complete the momentum triangle',input:'Puck A’s final y momentum',unit:'kg·m/s',min:-4,max:4,step:.25,start:3,
      note:'A 1 kg puck starts with momentum (6, 0) kg·m/s. A 2 kg target starts at rest. Keep A’s final x component at 2 and change its y component. The orange arrow for B must end at the dot marking the total momentum.',
      draw(p) {
        const X=x=>79+x*33,Y=y=>155-y*33;
        let s=label(377,60,'Puck A','start',blue)+label(377,90,'(2, '+p+')','start',foreground)
          +label(377,146,'Puck B','start',orange)+label(377,176,'(4, '+(-p)+')','start',foreground)
          +label(377,232,'Total momentum','start',foreground)+label(377,262,'(6, 0) kg·m/s','start',foreground);
        for(let i=0;i<=6;i++)s+=line(X(i),Y(-4),X(i),Y(4),gridColor);
        for(let j=-4;j<=4;j++)s+=line(X(0),Y(j),X(6),Y(j),gridColor);
        s+=line(X(0),Y(0),X(6),Y(0),foreground,dash)+line(X(2),Y(0),X(2),Y(p),muted,dash)
          +arrow(X(0),Y(0),66,-33*p,blue)+arrow(X(2),Y(p),132,33*p,orange)
          +dot(X(0),Y(0),4,foreground)+dot(X(2),Y(p),4,blue)+dot(X(6),Y(0),4,foreground)
          +label(X(0),313,'0')+label(X(2),313,'2')+label(X(6),313,'6')
          +label(67,Y(-4)+6,'−4','end')+label(67,Y(4)+6,'4','end')+label(67,Y(0)+6,'0','end');
        return [s,'B momentum (4, '+(-p)+') kg·m/s · B speed '+round(sqrt(16+p*p)/2)+' m/s · Final kinetic energy '+round(6+.75*p*p,2)+' J'];
      }
    },
    impactBounds: {
      title:'Is the measured loss significant?',input:'Uncertainty in each speed',unit:'m/s',min:.001,max:.05,step:.001,start:.01,
      note:'Use the two 0.50 kg carts in the trial above. Treat the initial rest speed and masses as exact. Each band spans all changes consistent with the other three measured speeds and the chosen error bound. A band reaching zero is compatible with conservation.',
      draw(e) {
        let s='';
        const P=d=>.5*(.06+d+1.13+d-(1.2-d)),K=d=>.25*((.06+d)**2+(1.13+d)**2-(1.2-d)**2);
        for (const [y,t,f,c] of [[83,'Momentum change (kg·m/s)',P,blue],[237,'Kinetic energy change (J)',K,orange]]) {
          const X=z=>310+2200*z;
          s+=label(50,y-52,t,'start',foreground)+line(46,y,574,y,muted)
            +rect(X(f(-e)),y-12,X(f(e))-X(f(-e)),24,c+'75',3)
            +line(X(0),y-26,X(0),y+26,foreground,dash)+dot(X(f(0)),y,6,c);
          for (const z of [-.1,-.05,0,.05,.1])s+=line(X(z),y+16,X(z),y+23,muted)+label(X(z),y+50,z);
        }
        const status=f=>f(e)>=-1e-10?'includes zero':'excludes zero';
        return [s,'Momentum range '+status(P)+' · Energy range '+status(K)];
      }
    },
    radians: {
      title:'Measure a turn with its arc',input:'Counterclockwise turn',unit:'°',min:0,max:360,step:1,start:90,
      note:'The circle has radius 2 m. The blue arc follows the turn from the rightmost point. Each gold mark is another radius of arc length, or one radian. At about 57° the arc is one radius long.',
      draw(a) {
        const t=a*deg,pt=(z,r=123)=>[166+r*cos(z),160-r*sin(z)];
        let s=circle(166,160,123,gridColor)+line(166,160,289,160,muted,dash)
          +path(samples(z=>pt(z),0,t,125),blue,'none','style="stroke-width:6"')
          +line(166,160,...pt(t),mint)+dot(166,160,5,foreground)
          +label(342,63,'Radius','start',mint)+label(342,96,'2 m','start',foreground)
          +label(342,151,'Arc length','start',blue)+label(342,184,round(2*t,3)+' m','start',foreground)
          +label(342,239,'Arc ÷ radius','start',orange)+label(342,272,round(t,3)+' rad','start',foreground);
        for(let i=1;i<=6;i++)s+=line(...pt(i,114),...pt(i,133),orange);
        return [s+dot(...pt(t),6,foreground),a+'° = '+round(t,3)+' rad · '+round(a/360,3)+' of a turn'];
      }
    },
    rimAcceleration: {
      title:'Two parts of acceleration',input:'Angular acceleration',unit:'rad/s²',min:-20,max:20,start:-12,
      note:'The point is on the right edge of a 0.25 m wheel rotating counterclockwise at 4 rad/s. Its velocity points up. Blue points toward the axle, orange is tangent to the wheel and green is their sum.',
      draw(a) {
        const t=.25*a,n=4,y=162-24*t;
        const s=circle(160,162,126,muted)+dot(160,162,6,foreground)+line(160,162,286,162,muted,dash)
          +line(190,162,190,y,muted,dash)+line(190,y,286,y,muted,dash)
          +arrow(286,162,-96,0,blue)+arrow(286,162,0,-24*t,orange)
          +arrow(286,162,-96,-24*t,mint)+dot(286,162,6,foreground)
          +label(344,58,'Inward','start',blue)+label(344,89,'4 m/s²','start',foreground)
          +label(344,151,'Tangential','start',orange)+label(344,182,t+' m/s²','start',foreground)
          +label(344,244,'Magnitude','start',mint)+label(344,275,round(Math.hypot(t,n))+' m/s²','start',foreground);
        return [s,'Acceleration magnitude '+round(Math.hypot(t,n))+' m/s² · '+(a>0?'Speed increasing':a<0?'Speed decreasing':'Speed steady at this instant')];
      }
    },
    shiftAxis: {
      title:'Move a rod’s rotation axis',input:'Offset from the center',unit:'m',min:0,max:.5,step:.025,start:.3,
      note:'A uniform 2 kg rod is 1 m long. The axis points out of the screen. Keep the torque at 0.50 N·m and move the axis. Blue shows the inertia about the center. Orange shows the additional contribution 2d² in kg·m².',
      draw(d) {
        const x=310+480*d,b=2/12,w=2*d*d;
        const s=rect(70,78,480,20,'var(--fig-object)',7)+line(310,49,310,143,muted,dash)
          +line(310,52,x,52,orange)+line(x,52,x,75,orange)
          +dot(310,88,6,blue)+circle(x,88,13,orange)+dot(x,88,4,orange)
          +label(310,30,'Offset '+d+' m','middle',orange)
          +label(70,138,'0 m')+label(310,169,'Center')+label(550,138,'1 m')
          +rect(70,198,480,43,gridColor)+rect(70,198,720*b,43,blue)+rect(70+720*b,198,720*w,43,orange)
          +label(70,278,'Center '+round(b,3),'start',blue)+label(550,278,'Added '+round(w,3),'end',orange);
        return [s,'Inertia '+round(b+w,3)+' kg·m² · Angular acceleration '+round(.5/(b+w))+' rad/s²'];
      }
    },
    axleFit: {
      title:'Read the inertia from the slope',input:'Opposing torque',unit:'N·m',min:0,max:.05,step:.005,start:.03,
      note:'Change axle friction while keeping the wheel’s inertia fixed. The blue line is the model for string torque. The gold line from zero to the last point represents the incorrect assumption that friction is absent.',
      draw(f) {
        const {grid,X,Y,trace}=axes('Angular acceleration (rad/s²)','String torque (N·m)',[0,2,4,6,8],[0,.05,.1,.15,.2,.25]);
        const T=a=>f+.02*a;
        let s=grid+line(X(0),Y(0),X(8),Y(T(8)),orange,dash)+trace(T,0,8,blue)
          +path([[X(2),Y(T(2))],[X(6),Y(T(2))],[X(6),Y(T(6))]],mint,'none',dash);
        for(const a of [2,4,6,8])s+=dot(X(a),Y(T(a)),6,blue);
        return [s,'Slope 0.020 kg·m² · Last torque ÷ acceleration '+round(T(8)/8,5)+' kg·m²'];
      }
    },
    flywheelBrake: {
      title:'Power falls while braking torque stays fixed',input:'Time under braking',unit:'s',min:0,max:2,step:.05,start:1,
      note:'A 0.50 kg·m² flywheel starts at 8 rad/s. A constant 2 N·m torque opposes rotation. The curve shows the positive rate of energy removal. The shaded area equals the energy already transferred out of the wheel.',
      draw(t) {
        const {grid,trace,X,Y}=axes('Time (s)','Power removed (W)',[0,.5,1,1.5,2],[0,4,8,12,16]);
        const w=8-4*t,p=x=>16-8*x;
        const s=grid+trace(p,0,2,muted)+trace(p,0,t,orange,true)
          +line(X(t),Y(p(t)),X(t),Y(0),orange,dash)+dot(X(t),Y(p(t)),6,foreground);
        return [s,'Speed '+round(w)+' rad/s · Energy removed '+round(16-w*w/4)+' J · Energy left '+round(w*w/4)+' J'];
      }
    },
    leverMomentum: {
      title:'Angular momentum on a straight path',input:'Height above the pivot',unit:'m',min:-1,max:1,step:.05,start:.5,
      note:'The ball has mass 0.20 kg and moves right at 10 m/s. Its momentum is the same on every path. Adjust the height of the path relative to the pivot, then compare the sign and magnitude of the angular momentum.',
      draw(h) {
        const x=92,y=162-h*124,l=-2*h;
        const s=line(27,y,370,y,blue,dash)+line(236,162,x,y,muted)
          +line(236,162,236,y,orange,'style="stroke-width:4"')
          +arrow(x,y,101,0,mint)+dot(x,y,9,mint)+dot(236,162,7,foreground)
          +label(249,162+(h>=0?32:-19),'Pivot','start',foreground)
          +label(389,63,'Momentum','start',mint)+label(389,96,'2 kg·m/s','start',foreground)
          +label(389,151,'Lever arm','start',orange)+label(389,184,abs(h)+' m','start',foreground)
          +label(389,239,'Rotation sense','start',blue)+label(389,272,h===0?'None':h>0?'Clockwise':'Counterclockwise','start',foreground);
        return [s,'Signed angular momentum '+round(l)+' kg·m²/s'];
      }
    },
    slipThreshold: {
      title:'Can the disk roll without slipping?',input:'Incline angle',unit:'°',min:0,max:55,step:.5,start:30,
      note:'The disk has mass 3 kg and the coefficient of static friction is 0.25. Compare the uphill friction needed for pure rolling with the maximum that the surface can supply. Both bars use the same force scale.',
      draw(a) {
        const u=cos(a*deg),v=sin(a*deg),x=145+45*v,y=139+45*u;
        const needed=g*v,limit=.75*g*u,ok=needed<=limit,c=ok?mint:orange;
        const s=circle(145,139,45,blue)+dot(145,139,5,foreground)
          +line(x-121*u,y+121*v,x+121*u,y-121*v,foreground)+dot(x,y,4,c)
          +line(x-106,y,x+82,y,muted,dash)+line(145,139,x,y,muted,dash)
          +arrow(x,y,12*needed*u,-12*needed*v,c)
          +label(318,56,'Required for rolling','start',c)
          +rect(318,73,264,23,gridColor)+rect(318,73,26.4*needed,23,c)
          +label(318,126,round(needed)+' N','start',foreground)
          +label(318,184,'Static limit','start',blue)
          +rect(318,201,264,23,gridColor)+rect(318,201,26.4*limit,23,blue)
          +label(318,254,round(limit)+' N','start',foreground);
        return [s,(ok?'Pure rolling possible':'Disk slips')+' · Required coefficient '+round(v/(3*u),3)+' · Available 0.25'];
      }
    },
    restoring: {
      title:'Find equilibrium on a force graph',input:'Cart position',unit:'cm',min:0,max:20,step:.5,start:14,
      note:'A 0.50 kg cart feels a restoring force with a slope of −40 N/m. On this ruler its equilibrium position is 10 cm. Move to either side of that point and compare forces at equal distances from it.',
      draw(x) {
        const f=p=>.4*(10-p);
        const {grid,X,Y,trace}=axes('Ruler position (cm)','Net force (N)',[0,5,10,15,20],[-4,-2,0,2,4]);
        return [grid+trace(f,0,20,blue)+line(X(x),Y(0),X(x),Y(f(x)),muted,dash)
          +arrow(X(x),Y(0),25.8*(10-x),0,orange)+dot(X(x),Y(f(x)),6,foreground),
          'Displacement '+(x-10)+' cm · Force '+round(f(x))+' N · Acceleration '+round(f(x)/.5)+' m/s²'];
      }
    },
    projectedCircle: {
      title:'A circle casts a sinusoidal shadow',input:'Phase angle',unit:'°',min:0,max:360,step:5,start:60,
      note:'The green marker goes around the circle at a steady rate. The blue dot follows its horizontal coordinate. The plot at right records that coordinate through the turn. The orange arrow points toward equilibrium with length proportional to the acceleration.',
      draw(a) {
        const c=cos(a*deg),s=sin(a*deg),x=146+97*c,y=122-97*s,h=341+246*a/360;
        const s1=circle(146,122,97,muted)+line(49,122,243,122,gridColor)+line(146,25,146,219,gridColor)
          +line(146,122,x,y,mint)+line(x,y,x,259,muted,dash)+dot(x,y,7,mint)
          +line(32,259,260,259,muted)+arrow(x,259,146-x,0,orange)+dot(x,259,6,blue)
          +label(49,296,'−A')+label(146,296,'0')+label(243,296,'A')
          +label(464,30,'Displacement','middle',foreground)
          +line(341,56,341,250,muted)+line(341,153,587,153,muted)
          +label(332,63,'A','end')+label(332,257,'−A','end')+label(341,288,'0°')+label(464,288,'180°')+label(587,288,'360°')
          +path(samples(t=>[341+246*t/360,153-97*cos(t*deg)],0,360),gridColor)
          +path(samples(t=>[341+246*t/360,153-97*cos(t*deg)],0,a),blue)+dot(h,153-97*c,6,foreground);
        return [s1,'Displacement ÷ amplitude '+round(c,3)+' · Acceleration ÷ peak magnitude '+round(-c,3)];
      }
    },
    contactArea: {
      title:'Spread one force over a larger area',input:'Area of a square contact',unit:'cm²',min:20,max:200,step:5,start:100,
      note:'A flat square presses straight down with 120 N. The square shows the contact from above. The line on the right gives the pressure in kilopascals as area changes. Double the area and then quadruple it.',
      draw(a) {
        const l=14*sqrt(a),X=z=>297+z*1.42,Y=p=>252-3.35*p;
        let s=label(119,33,'Contact patch')+rect(119-l/2,153-l/2,l,l,'var(--fig-object)',3)
          +label(119,160,'120 N','middle',foreground)+label(119,285,round(sqrt(a))+' cm per side')
          +label(283,29,'Pressure (kPa)','start')+label(589,311,'Area (cm²)','end');
        for(const x of [0,50,100,150,200])s+=line(X(x),Y(0),X(x),Y(60),x?gridColor:muted)+label(X(x),280,x);
        for(const p of [0,20,40,60])s+=line(X(0),Y(p),X(200),Y(p),p?gridColor:muted)+label(283,Y(p)+7,p,'end');
        s+=path(samples(u=>[X(u),Y(1200/u)],20,200),blue)+dot(X(a),Y(1200/a),6,orange);
        return [s,'Area '+round(a/10000,4)+' m² · Pressure '+round(1200/a,2)+' kPa'];
      }
    },
    flowEnergy: {
      title:'Follow energy through a narrowing pipe',input:'Outlet elevation relative to inlet',unit:'m',min:-1,max:1.5,step:.1,start:.5,
      note:'Water speeds up from 1 m/s to 3 m/s. Inlet gauge pressure is 30 kPa and the inlet sits 1 m above the reference level. Each bar represents 40.3 kJ per cubic meter. Lower the outlet until its pressure exceeds the inlet pressure.',
      draw(h) {
        const p2=26-9.8*h,k=540/40.3;
        let s=label(40,38,'Inlet','start',foreground)+label(580,38,'1 m/s','end',foreground)
          +label(40,155,'Outlet','start',foreground)+label(580,155,'3 m/s','end',foreground);
        for(const [y,p,q] of [[56,30,.5],[173,p2,4.5]]) {
          s+=rect(40,y,k*p,41,blue)+rect(40+k*p,y,k*q,41,orange)
            +rect(40+k*(p+q),y,max(0,k*(40.3-p-q)),41,mint);
        }
        for(const [x,c,t] of [[40,blue,'Pressure'],[239,orange,'Kinetic'],[419,mint,'Gravitational']]) {
          s+=rect(x,248,14,14,c,2)+label(x+21,262,t,'start',c);
        }
        return [s,'Outlet pressure '+round(p2,2)+' kPa · '+round(abs(p2-30),2)+' kPa '+(p2>30?'above':'below')+' inlet'];
      }
    },
    turningBranch: {
      title:'Choose the sign of velocity from the path',input:'Elapsed fraction of one period',unit:'× T',min:0,max:1,step:.005,start:.125,
      note:'With acceleration −4x in SI units, a particle starts at x = 0 heading right at 6 m/s. Blue tracks the rightward motion in the position–velocity plane. Orange tracks the return toward the left. At either tip velocity vanishes but acceleration points inward.',
      draw(t) {
        const {grid,X,Y}=axes('Position (m)','Velocity (m/s)',[-3,-2,-1,0,1,2,3],[-6,-3,0,3,6]);
        const x=3*sin(2*PI*t),v=6*cos(2*PI*t);
        const track=z=>[X(3*sin(z)),Y(6*cos(z))];
        let s=grid;
        for(const [lo,c] of [[-PI/2,blue],[PI/2,orange]]) {
          s+=path(samples(track,lo,lo+PI,180),c);
          const [a,b]=track(lo+1),[d,e]=track(lo+1.12);
          s+=arrow(a,b,d-a,e-b,c);
        }
        s+=line(X(x),Y(0),X(x),Y(v),foreground,dash)+line(X(0),Y(v),X(x),Y(v),foreground,dash)+dot(X(x),Y(v),7,foreground);
        return [s,'Position '+round(x)+' m · Velocity '+round(v)+' m/s · Acceleration '+round(-4*x)+' m/s²'];
      }
    },
    timingNoise: {
      title:'Test a small measuring error',input:'Sample spacing h',unit:'s',min:.02,max:.1,step:.005,start:.05,
      note:'The smooth curve gives x = t² in SI units. The center position reading is 3 mm high (orange) while the two blue readings are accurate. Compare the slopes on the two sides of the center. How much can this one error affect the acceleration estimate?',
      draw(h) {
        const {grid,X,Y,trace}=axes('Time (s)','Position (cm)',[.1,.15,.2,.25,.3],[0,2,4,6,8,10]);
        const l=.2-h,r=.2+h,f=x=>100*x*x,m=4.3;
        const s=grid+trace(f,.1,.3,muted)+path([[X(l),Y(f(l))],[X(.2),Y(m)],[X(r),Y(f(r))]],orange)
          +dot(X(l),Y(f(l)),6,blue)+dot(X(r),Y(f(r)),6,blue)+circle(X(.2),Y(4),4,foreground)+dot(X(.2),Y(m),5,orange);
        return [s,'Centered velocity 0.4 m/s · Estimated acceleration '+round(2-.006/h**2,3)+' m/s² · True acceleration 2 m/s²'];
      }
    },
    ropeConstraint: {
      title:'Move the load while keeping the rope length fixed',input:'Downward motion of load M',unit:'m',min:-.4,max:.4,step:.01,start:.25,
      note:'A fixed support holds the left end of the rope. The lower pulley travels with M. Only three straight lengths can vary. The two curved parts stay half-circles. The dashed lines mark starting heights. Choose either direction for M and follow the free end.',
      draw(d) {
        const y=150+95*d,h=194-190*d;
        let s=rect(51,15,248,10,muted,3)+line(228,25,228,73,muted)
          +circle(228,73,33,muted)+circle(156,y,33,muted)+dot(228,73,5,foreground)+dot(156,y,5,foreground)
          +line(120,25,120,y,mint)+path(samples(t=>[156+36*cos(t),y+36*sin(t)],0,PI),mint)
          +line(192,y,192,73,mint)+path(samples(t=>[228+36*cos(t),73-36*sin(t)],0,PI),mint)
          +line(264,73,264,h,orange)+dot(120,25,5,foreground)
          +line(156,y,156,y+58,foreground)+line(71,208,215,208,muted,dash)+line(214,194,319,194,muted,dash)
          +rect(115,y+58,82,43,mint,5)+label(156,y+87,'M','middle','var(--on-accent)')
          +rect(234,h,60,43,orange,5)+label(264,h+29,'m','middle','var(--on-accent)');
        const sign=k=>(k>0?'+':'')+round(k)+' m';
        for (const [i,name,k,c] of [[0,'First support',d,mint],[1,'Second support',d,mint],[2,'Free end',-2*d,orange],[3,'Total change',0,foreground]]) {
          s+=label(340,48+77*i,name,'start')+label(572,78+77*i,sign(k),'end',c);
        }
        return [s,'Signed displacement · M '+sign(d)+' · m '+sign(-2*d)+' · Rope length unchanged'];
      }
    },
    netWork: {
      title:'Track kinetic energy through a force reversal',input:'Cart position',unit:'m',min:0,max:8,step:.1,start:4,
      note:'A 2 kg cart starts with 9 J of kinetic energy. Extend the net force 6 − x in SI units to 8 m. The shaded area is work from the starting point. Look for the position where speed is largest, then compare it with the position where force is largest.',
      draw(x) {
        const {grid,X,Y,trace}=axes('Position (m)','Net force (N)',[0,2,4,6,8],[-2,0,2,4,6]);
        const F=u=>6-u,W=x*(6-.5*x);
        let s=grid+trace(F,0,8,muted)+trace(F,0,min(6,x),blue,true);
        if(x>6)s+=trace(F,6,x,orange,true);
        return [s+dot(X(x),Y(F(x)),6,foreground),'Net work '+round(W)+' J · Kinetic energy '+round(W+9)+' J · Speed '+round(sqrt(W+9),3)+' m/s'];
      }
    },
    workPath: {
      title:'Compare routes between fixed endpoints',input:'Height of horizontal segment',unit:'m',min:0,max:1,step:.025,start:.5,
      note:'The horizontal force in newtons equals y in meters. The blue path rises, moves right 1 m, then rises to the same final point. Orange arrows give local force. Adjust the height of the horizontal step. Only the rightward displacement contributes work.',
      draw(h) {
        const x=183,b=264,w=215,t=b-w*h;
        let s=arrow(62,b,507,0,muted)+label(581,291,'x (m)','end')+arrow(77,280,0,-246,muted)
          +label(42,30,'y (m)','start')+label(x,294,'0')+label(x+w,294,'1')
          +label(57,b+7,'0')+label(57,b-w+7,'1');
        for(let j=1;j<=5;j++)for(let i=0;i<5;i++)s+=arrow(111+i*99,b-43*j,13*j,0,orange);
        s+=path([[x,b],[x,t],[x+w,t],[x+w,b-w]],blue)
          +arrow(x+63,t,68,0,blue)+dot(x,b,7,mint)+dot(x+w,b-w,7,mint)
          +label(x-16,b-11,'A','middle',mint)+label(x+w,b-w-17,'B','middle',mint);
        return [s,'Horizontal force '+round(h,3)+' N on the crossing · Work from A to B '+round(h,3)+' J · Vertical work 0 J'];
      }
    },
    gravityHeight: {
      title:'Compare the surface approximation with the exact energy',input:'Height above surface',unit:'× R',min:0,max:2,step:.025,start:.5,
      note:'Use the planet’s radius R for height and GMm/R for the energy scale. The straight orange line assumes constant surface gravity. Blue uses the inverse-square force throughout the climb. The dashed line marks the energy needed to escape from the surface.',
      draw(x) {
        const {grid,X,Y,trace}=axes('Height / R','Energy increase / (GMm/R)',[0,.5,1,1.5,2],[0,.5,1,1.5,2]);
        const f=z=>z/(1+z);
        const s=grid+line(X(0),Y(1),X(2),Y(1),mint,dash)+trace(f,0,2,blue)+trace(z=>z,0,2,orange)
          +line(X(x),Y(f(x)),X(x),Y(x),foreground,dash)+dot(X(x),Y(x),6,orange)+dot(X(x),Y(f(x)),6,blue);
        return [s,'Exact '+round(f(x),3)+' · Approximation '+round(x,3)+(x===0?' · Both zero':' · Overestimate '+round(100*x,1)+'%')];
      }
    },
    slidingHeat: {
      title:'Account for work on two sliding surfaces',input:'Elapsed time',unit:'s',min:0,max:3,step:.025,start:1,
      note:'A 1 kg block slides right at 6 m/s onto a 2 kg plank at rest. A 2 N sliding force acts at their interface, and the floor is smooth. The blocks move together once their speeds match. Compare relative slip with the orange thermal energy.',
      draw(t) {
        const u=min(t,2),v=6-2*u,w=u,a=6*u-u*u+2*(t-u),b=.5*u*u+2*(t-u);
        const x=45+42*a,y=32+42*b;
        let s=line(21,180,597,180,muted)+rect(y,121,372,57,'var(--fig-green-fill)',5)+rect(x,64,78,55,'var(--fig-blue-fill)',5)
          +label(x+39,99,'1 kg','middle',blue)+label(y+186,156,'2 kg','middle',mint)
          +arrow(x+39,42,25*v,0,blue)+arrow(y+276,150,25*w,0,mint);
        let z=38;
        for(const [k,e,c,name] of [[0,v*v/2,blue,'Block'],[1,w*w,mint,'Plank'],[2,2*(a-b),orange,'Thermal']]){
          s+=rect(z,209,544*e/18,30,c)+label(116+194*k,274,name,'middle',c)+label(116+194*k,303,round(e)+' J','middle',foreground);
          z+=544*e/18;
        }
        return [s,'Speeds '+round(v,3)+' and '+round(w,3)+' m/s · Slip '+round(a-b,3)+' m · Total energy 18 J'];
      }
    },
    fragments: {
      title:'Follow the center of mass after separation',input:'Time since separation',unit:'s',min:0,max:1.8,step:.025,start:1,
      note:'Two pieces separate at ground level. The 2 kg blue piece leaves with velocity (4, 9) m/s, the 1 kg orange one with (10, 12) m/s. Green marks their mass-weighted position. The dashed curve is the original trajectory with g = 10 m/s² and no drag.',
      draw(t) {
        const {grid,X,Y}=axes('Horizontal position (m)','Height (m)',[0,3,6,9,12,15,18],[0,2,4,6,8]);
        const p=(a,b,u)=>[X(a*u),Y(b*u-5*u*u)];
        const a=p(4,9,t),b=p(10,12,t),c=p(6,10,t);
        const s=grid+path(samples(u=>p(6,10,u),0,2),mint,'none',dash)
          +path(samples(u=>p(4,9,u),0,t),blue)+path(samples(u=>p(10,12,u),0,t),orange)
          +line(...a,...b,foreground,dash)+dot(...a,9,blue)+dot(...b,6,orange)+dot(...c,7,mint);
        return [s,'Center ('+round(6*t)+', '+round(10*t-5*t*t)+') m · Total momentum (18, '+round(30-30*t)+') kg·m/s'];
      }
    },
    elasticAngle: {
      title:'Build the outgoing velocity triangle',input:'First deflection above horizontal',unit:'°',min:0,max:90,start:36,
      note:'Two equal masses collide elastically. The first arrives at 10 m/s to the right, the other is at rest. Add the two final velocity arrows tip to tail. The joint follows a semicircle. At an endpoint one speed vanishes, so only one outgoing direction remains.',
      draw(d) {
        const a=cos(d*deg),b=sin(d*deg),x=117+386*a*a,y=230-386*a*b;
        let s=path(samples(t=>[310+193*cos(t),230-193*sin(t)],0,PI),muted,'none',dash)
          +arrow(117,230,386,0,mint)+label(310,296,'Incoming · 10 m/s','middle',mint)
          +label(43,37,'First','start',blue)+label(574,37,'Second','end',orange)
          +arrow(117,230,x-117,y-230,blue)+arrow(x,y,503-x,230-y,orange);
        if(min(a,b)>.06) {
          s+=path([[x-15*a,y+15*b],[x-15*a+15*b,y+15*(a+b)],[x+15*b,y+15*a]],foreground);
        }
        return [s+dot(x,y,4,foreground),'First speed '+round(10*a)+' m/s · Second speed '+round(10*b)+' m/s · Shares of kinetic energy '+round(100*a*a,2)+'% and '+round(100*b*b,2)+'%'];
      }
    },
    incomingSand: {
      title:'Track a cart that collects moving material',input:'Time collecting material',unit:'s',min:0,max:4,step:.05,start:2,
      note:'A 2 kg cart initially moves at 4 m/s. Each second it catches 1 kg of sand moving right at 1 m/s. No other horizontal force acts. The graph tracks cart speed. The dashed line marks incoming speed. The energy calculation includes horizontal motion alone.',
      draw(t) {
        const {grid,X,Y,trace}=axes('Time (s)','Cart speed (m/s)',[0,1,2,3,4],[0,1,2,3,4]);
        const M=2+t,v=u=>1+6/(2+u);
        const s=grid+trace(v,0,4,blue)+line(X(0),Y(1),X(4),Y(1),orange,dash)
          +line(X(t),Y(v(t)),X(t),Y(0),muted,dash)+dot(X(t),Y(v(t)),7,foreground);
        return [s,'Mass '+round(M)+' kg · Speed '+round(v(t),3)+' m/s · Cart with sand '+round(8+t)+' kg·m/s · Kinetic energy lost '+round(16+t/2-.5*M*v(t)**2,3)+' J'];
      }
    },
    wheelReversal: {
      title:'Watch the tangential and inward accelerations',input:'Elapsed time',unit:'s',min:0,max:4,step:.025,start:1.2,
      note:'A 1 m radius wheel starts at +2 rad/s and has constant angular acceleration −1 rad/s². Blue shows tangential velocity just outside the rim. Green and orange show the two acceleration components at the rim, and the diagonal of the parallelogram shows their sum. Positive rotation is counterclockwise.',
      draw(t) {
        const a=2*t-.5*t*t,w=2-t,c=cos(a),d=sin(a),x=158+90*c,y=163-90*d;
        const u=-17*d,v=-17*c,m=-17*w*w*c,n=17*w*w*d;
        let s=circle(158,163,90,muted)+dot(158,163,5,foreground)+line(158,163,x,y,gridColor,dash)
          +line(x+m,y+n,x+m-u,y+n-v,gridColor,dash)
          +line(x-u,y-v,x+m-u,y+n-v,gridColor,dash)
          +arrow(x+14*c,y-14*d,-36*w*d,-36*w*c,blue)+arrow(x,y,m,n,orange)
          +arrow(x,y,m-u,n-v,foreground)+arrow(x,y,-u,-v,mint)+dot(x,y,5,foreground);
        for(const [j,title,val,color] of [[0,'Tangential velocity',round(w,3)+' m/s',blue],[1,'Tangential acceleration','−1 m/s²',mint],[2,'Inward acceleration',round(w*w)+' m/s²',orange],[3,'Total acceleration',round(sqrt(1+w**4))+' m/s²',foreground]])
          s+=label(334,39+76*j,title,'start',color)+label(334,69+76*j,val,'start',foreground);
        return [s,'Angle '+round(a,3)+' rad · Angular velocity '+round(w,3)+' rad/s · '+(w>0?'Counterclockwise':w<0?'Clockwise':'Reversal')];
      }
    },
    offsetDisk: {
      title:'Move a parallel axle across a disk',input:'Signed offset from center',unit:'× R',min:-1.5,max:1.5,step:.025,start:1,
      note:'Look along a rotation axis perpendicular to the disk. The blue marker is at the center of mass and the orange marker is the chosen axle. The graph gives rotational inertia in units of MR². Moving the axle twice as far from the center quadruples the added term.',
      draw(d) {
        const X=x=>466+81*x,Y=y=>263-82*y,u=152+84*d,k=.5+d*d;
        let s=dot(152,161,84,'var(--fig-medium)')+circle(152,161,84,blue)+line(19,161,287,161,muted,dash)
          +line(152,161,u,161,foreground)+dot(152,161,7,blue)+circle(u,161,10,orange)+dot(u,161,4,orange)
          +label(152,43,'Disk viewed from above')+label(152,298,'Offset '+d+' R','middle',orange)
          +label(466,26,'Inertia / (MR²)')+line(X(-1.5),Y(0),X(1.5),Y(0),muted)+line(X(0),Y(0),X(0),Y(2.75),muted);
        for(const x of [-1,0,1])s+=label(X(x),Y(0)+27,x);
        for(const i of [.5,1.5,2.5])s+=line(X(-1.5),Y(i),X(1.5),Y(i),gridColor)+label(X(-1.5)-9,Y(i)+6,i,'end');
        return [s+path(samples(x=>[X(x),Y(.5+x*x)],-1.5,1.5),blue)+dot(X(d),Y(k),7,orange)+label(588,316,'Offset / R','end'),
          'Center term 0.5 MR² · Added '+round(d*d,4)+' MR² · Total '+round(k,4)+' MR²'];
      }
    },
    swingingRod: {
      title:'Follow a rod through its lowest point',input:'Downward turn from horizontal',unit:'°',min:0,max:180,start:60,
      note:'A uniform 2 kg, 1.5 m rod swings freely about its left end from rest. The orange arrow is weight, with its line of action dashed. The blue horizontal segment is the lever arm. Count clockwise torque as positive. The pin does no work.',
      draw(d) {
        const a=d*deg,x=194+86*cos(a),y=66+86*sin(a),k=14.7*sin(a);
        let s=path(samples(z=>[194+172*cos(z),66+172*sin(z)],0,PI),muted,'none',dash)
          +line(22,66,366,66,gridColor,dash)+line(x,66,x,271,muted,dash)
          +line(194,66,2*x-194,2*y-66,foreground,'style="stroke-width:7"')
          +line(194,66,x,66,blue,'style="stroke-width:4"')+dot(194,66,7,mint)
          +arrow(x,y,0,94,orange)+dot(x,y,6,orange)
          +label(194,36,'Pivot','middle',mint)+label(194,303,'Lever arm '+round(.75*abs(cos(a)),3)+' m','middle',blue);
        for(const [j,item,val,c] of [[0,'Torque',round(14.7*cos(a))+' N·m',orange],[1,'Kinetic energy',round(k)+' J',mint],[2,'Angular speed',round(sqrt(2*k/1.5))+' rad/s',foreground]])
          s+=label(403,57+94*j,item,'start')+label(403,89+94*j,val,'start',c);
        return [s,'Center dropped '+round(.75*sin(a),3)+' m · Work by gravity '+round(k)+' J · Angular acceleration '+round(9.8*cos(a))+' rad/s²'];
      }
    },
    straightL: {
      title:'Angular momentum on a straight path',input:'Horizontal position',unit:'m',min:-3,max:3,step:.05,start:-2,
      note:'A 1.5 kg particle moves right at 4 m/s along the line y = 2 m. The blue radius starts at the fixed origin. The orange arrow is momentum. Compare the changing radius with the fixed perpendicular distance in green. Positive z is out of the page.',
      draw(q) {
        const x=264+65*q,r=Math.hypot(q,2);
        const s=line(31,92,588,92,muted,dash)+line(31,222,588,222,gridColor)+line(264,92,264,222,mint)
          +path([[264,106],[278,106],[278,92]],mint)
          +arrow(264,222,x-264,-130,blue)+arrow(x,92,110,0,orange)+dot(x,92,7,foreground)+dot(264,222,6,foreground)
          +label(264,252,'Origin')+label(32,42,'Momentum 6 kg·m/s','start',orange)
          +label(577,42,'Height 2 m','end',mint)
          +label(32,304,'Radius '+round(r,3)+' m','start',blue)+label(577,304,'sin φ = '+round(2/r,3),'end',foreground);
        return [s,'Angle between r and p '+round(acos(q/r)/deg,1)+'° · Angular momentum −12 kg·m²/s · Torque 0 N·m'];
      }
    },
    slipTime: {
      title:'From skidding to pure rolling',input:'Elapsed time',unit:'s',min:0,max:2,step:.02,start:.6,
      note:'A solid sphere starts at 7 m/s without spinning. Friction gives its center a deceleration of 2 m/s². Blue is the center speed, orange is the rim speed from rotation alone and green is the speed of sliding at the ground. Follow what happens when the first two curves meet.',
      draw(t) {
        const {grid,X,Y,trace}=axes('Time (s)','Speed (m/s)',[0,.5,1,1.5,2],[0,2,4,6,8]);
        const v=x=>7-2*min(x,1),u=x=>5*min(1,x),s=x=>v(x)-u(x);
        const data=grid+trace(v,0,2,blue)+trace(u,0,1,orange)+trace(s,0,2,mint)
          +line(X(1),Y(5),X(2),Y(5),orange,dash)+line(X(t),Y(0),X(t),Y(8),muted,dash)
          +dot(X(t),Y(v(t)),8,blue)+dot(X(t),Y(u(t)),5,orange)+dot(X(t),Y(s(t)),5,mint);
        return [data,'Center '+round(v(t))+' m/s · Rim '+round(u(t))+' m/s · Sliding '+round(s(t))+' m/s · Total slip '+round(7*min(t,1)-3.5*min(t,1)**2,3)+' m'];
      }
    },
    sweptAreas: {
      title:'Compare equal times near and far from the star',input:'Orbital eccentricity',unit:'',min:0,max:.85,step:.01,start:.55,
      note:'Both shaded sectors take one sixth of an orbital period. Blue surrounds the nearest point and orange the farthest. The star is at a focus. Distances use the semimajor axis a as the unit. Adjust eccentricity while keeping a fixed.',
      draw(e) {
        const a=141,b=a*sqrt(1-e*e),o=[183+a*e,162];
        const p=u=>[183+a*cos(u),162-b*sin(u)];
        // The mean-anomaly interval fixes elapsed time. Solve Kepler’s equation
        // for the eccentric anomaly at each boundary of a shaded sector.
        const boundary=m=>{
          let u=m;
          for(let j=0;j<12;j++)u-=(u-e*sin(u)-m)/(1-e*cos(u));
          return u;
        };
        let s=path(samples(p,0,2*PI,260),muted);
        for (const [c,col] of [[0,blue],[PI,orange]]) {
          s+=path([o,...samples(p,boundary(c-PI/6),boundary(c+PI/6),90),o],col,col,'fill-opacity=".19"')
            +dot(...p(c),5,col);
        }
        s+=dot(...o,7,foreground)+label(360,48,'Nearest distance','start',blue)
          +label(360,81,round(1-e)+' a','start',foreground)+label(360,143,'Farthest distance','start',orange)
          +label(360,176,round(1+e)+' a','start',foreground)+label(360,238,'Speed ratio','start')
          +label(360,271,round((1+e)/(1-e),3)+' to 1','start',foreground);
        return [s,'Area per sector '+round(PI*b/(6*a),3)+' a² · Each is one sixth of the ellipse · Period unchanged'];
      }
    },
    localWell: {
      title:'How close is a local spring model?',input:'Displacement from the minimum',unit:'m',min:-.5,max:.5,step:.01,start:.25,
      note:'Blue gives the exact potential (x² − 1)² in SI units near the minimum at x = 1 m. Orange is the quadratic approximation with the same local curvature. Try equal displacements to either side and then move closer to equilibrium.',
      draw(d) {
        const {grid,X,Y,trace}=axes('Displacement (m)','Potential energy (J)',[-.5,-.25,0,.25,.5],[0,.4,.8,1.2,1.6]);
        const u=z=>(z*z+2*z)**2,v=z=>4*z*z;
        const s=grid+trace(u,-.5,.5,blue)+trace(v,-.5,.5,orange)
          +line(X(d),Y(u(d)),X(d),Y(v(d)),foreground,dash)+dot(X(d),Y(u(d)),8,blue)+dot(X(d),Y(v(d)),5,orange);
        return [s,'Exact '+round(u(d),5)+' J · Quadratic '+round(v(d),5)+' J · Exact force '+round(-4*(1+d)*(d*d+2*d),4)+' N · Linear force '+round(-8*d,4)+' N'];
      }
    },
    fitSpring: {
      title:'Allow a nonzero intercept in a period graph',input:'Uncounted moving mass',unit:'g',min:0,max:100,step:5,start:60,
      note:'Five ideal measurements use a 10 N/m spring. Blue fits the measurements with a free intercept. The dashed orange line is a least-squares fit forced through zero. Compare the inferred spring constants as more moving mass is left off the horizontal axis.',
      draw(m) {
        const {grid,X,Y,trace}=axes('Added mass (kg)','Squared period (s²)',[0,.1,.2,.3,.4,.5],[0,.5,1,1.5,2,2.5]);
        const a=4*PI**2/10,b=a*m/1000,c=a+1.5*b/.55;
        let s=grid+trace(x=>a*x+b,0,.5,blue)+line(X(0),Y(0),X(min(.5,2.5/c)),Y(min(.5*c,2.5)),orange,dash);
        for(let i=1;i<=5;i++)s+=dot(X(i/10),Y(a*i/10+b),6,foreground);
        return [s,'Intercept '+round(b,3)+' s² · Free fit 10 N/m · Forced fit '+round(4*PI**2/c,3)+' N/m'];
      }
    },
  };
});
