'use strict';

APFigures.add(({g,deg,round,label,line,dot,rect,circle,path,arrow,samples,axes,dash,
  orange,blue,mint,muted,gridColor,foreground}) => {
  const {PI,sin,cos,tan,asin,acos,abs,exp,sqrt,min,max}=Math;
  return {
    coulomb: {
      title:'Separate two unlike charges',input:'Separation',unit:'m',min:.5,max:2,step:.05,start:.75,
      note:'The charges are +2 µC and −1 µC. Arrows in the lower rows use one fixed force scale, with right taken as positive. Double the distance and compare the new length of each arrow. The forces act on different particles.',
      draw(r) {
        const f=8.99*2/r**2,x=310-122*r,y=310+122*r;
        return [line(65,82,555,82,muted,dash)+dot(x,82,23,orange)+dot(y,82,23,blue)
          +label(x,89,'+','middle','var(--on-accent)')+label(y,89,'−','middle','var(--on-accent)')
          +label(x,38,'+2 µC','middle',orange)+label(y,38,'−1 µC','middle',blue)
          +line(x,120,y,120,muted)+line(x,112,x,128,muted)+line(y,112,y,128,muted)
          +label(310,149,r+' m')+line(325,166,325,305,muted,dash)+label(31,186,'On +2 µC','start',orange)
          +label(31,261,'On −1 µC','start',blue)+arrow(325,211,f*3.55,0,orange)
          +arrow(325,283,-f*3.55,0,blue)+dot(325,211,4,foreground)+dot(325,283,4,foreground),
          'On the left charge +'+round(f)+' mN · On the right charge −'+round(f)+' mN'];
      }
    },

    balanceField: {
      title:'Find the point of zero field',input:'Distance from left charge',unit:'m',min:.5,max:2.5,step:.025,start:1.5,
      note:'Two positive charges of +1 nC and +4 nC are 3 m apart. At the movable point the two fields oppose. The three arrows use the same scale for each setting. Compare the sign of the sum on either side of the point where the fields cancel.',
      draw(x) {
        const a=8.99/x**2,b=4*8.99/(3-x)**2,scale=188/max(a,b),p=72+158*x;
        let s=line(72,87,546,87,muted)+dot(72,87,13,blue)+dot(546,87,23,orange)+dot(p,87,6,foreground)
          +label(72,47,'+1 nC','middle',blue)+label(546,47,'+4 nC','middle',orange)+label(p,122,x+' m')
          +line(359,148,359,308,muted,dash);
        for(const [name,y,v,c] of [['From left',173,a,blue],['From right',228,-b,orange],['Net',283,a-b,mint]]) {
          s+=label(31,y+7,name,'start',c)+arrow(359,y,v*scale,0,c)+dot(359,y,4,c);
        }
        return [s,'Left +'+round(a)+' N/C · Right −'+round(b)+' N/C · Net '+round(a-b)+' N/C'];
      }
    },
    rod: {
      title:'Build an electric field from small pieces',input:'Number of equal pieces',unit:'',min:1,max:32,start:4,
      note:'A 1 m rod carries +1 nC uniformly from x = 0 to 1 m. The observation point is at x = 1.5 m. Each blue rectangle uses the midpoint field contribution per meter times the piece’s width. Add their areas and compare with the integral under the orange curve.',
      draw(n) {
        const {grid,X,Y}=axes('Source position (m)','Field per meter (N/C per m)',[0,.25,.5,.75,1],[0,10,20,30,40]);
        const f=x=>8.99/(1.5-x)**2,exact=8.99*(2-1/1.5);
        let sum=0,s=grid;
        for(let k=0;k<n;k++) {
          const v=f((k+.5)/n);
          s+=rect(X(k/n),Y(v),516/n-1,Y(0)-Y(v),'var(--fig-blue-fill)')+line(X(k/n),Y(v),X((k+1)/n),Y(v),blue);
          sum+=v/n;
        }
        return [s+path(samples(x=>[X(x),Y(f(x))],0,1),orange),
          'Sum '+round(sum,4)+' N/C · Integral '+round(exact,4)+' N/C · Error '+round(100*abs(exact-sum)/exact,3)+'%'];
      }
    },
    fluxAngle: {
      title:'Turn a surface through a field',input:'Angle from field to normal',unit:'°',min:0,max:180,start:50,
      note:'A flat 2 m² surface is shown edge-on in a uniform electric field of 40 N/C to the right. Blue marks the actual surface, orange its chosen normal and green the projection perpendicular to the field. Flux changes sign when the normal turns past 90°.',
      draw(a) {
        const s=sin(a*deg),c=cos(a*deg),x=299,y=162;
        let view='';
        for(let k=42;k<300;k+=40)view+=arrow(29,k,561,0,'var(--fig-guide)');
        view+=line(x-122*s,y-122*c,x+122*s,y+122*c,blue,'style="stroke-width:6"')
          +line(x-122*s,y-122*c,109,y-122*c,muted,dash)+line(x+122*s,y+122*c,109,y+122*c,muted,dash)
          +line(109,y-122*c,109,y+122*c,mint,'style="stroke-width:7"')+arrow(x,y,136*c,-136*s,orange)+dot(x,y,5,foreground)
          +label(590,26,'Electric field','end')+label(590,313,'Projected area','end',mint);
        return [view,'Signed projected area '+round(2*c)+' m² · Flux '+round(80*c,1)+' N·m²/C'];
      }
    },
    equipotential: {
      title:'Read the slope of a potential',input:'Position',unit:'m',min:-2,max:2,step:.05,start:.9,
      note:'The potential in volts is V = 2x² for x in meters. The orange tangent gives the local slope. The electric field component is its negative. Compare two positions of equal potential on opposite sides of the minimum.',
      draw(x) {
        const {grid,trace,X,Y}=axes('Position (m)','Potential (V)',[-2,-1,0,1,2],[-2,0,2,4,6,8,10]);
        const V=z=>2*z*z;
        return [grid+trace(V,-2,2,blue)+trace(z=>V(x)+4*x*(z-x),max(-2,x-.4),min(2,x+.4),orange)
          +line(X(x),Y(0),X(x),Y(V(x)),muted,dash)+dot(X(x),Y(V(x)),6,mint),
          'Potential '+round(V(x))+' V · Slope '+round(4*x)+' V/m · Field '+round(-4*x)+' N/C'];
      }
    },

    shielding: {
      title:'Move charge into a cavity',input:'Charge at the center',unit:'nC',min:-6,max:6,step:.5,start:2,
      note:'The isolated metal carries +2 nC in total. The dashed circle passes through metal, so the enclosed charge must vanish. One dot represents 0.5 nC. Orange dots are positive and blue dots negative. Track charge on each surface separately.',
      draw(q) {
        const charge=z=>z>0?'+'+z:z, col=z=>z>0?orange:z<0?blue:foreground;
        let s=dot(165,162,125,'var(--fig-object)')+dot(165,162,75,'var(--inset)')+circle(165,162,100,foreground,dash)
          +dot(165,162,11,col(q))+label(165,206,charge(q)+' nC','middle',col(q));
        for(const [r,z] of [[74,-q],[127,2+q]]){
          for(let i=0;i<abs(z)*2;i++)s+=dot(165+r*cos(PI*i/abs(z)),162+r*sin(PI*i/abs(z)),6,col(z));
        }
        for(const [name,val,y] of [['Inner surface',-q,62],['Outer surface',2+q,158],['Metal total',2,252]]){
          s+=label(340,y,name,'start')+label(340,y+34,charge(val)+' nC','start',col(val));
        }
        return [s,'Enclosed by dashed circle 0 nC · Entire system '+charge(q+2)+' nC'];
      }
    },
    plates: {
      title:'Separate two charged plates',input:'Plate separation',unit:'mm',min:.5,max:3,step:.05,start:1,
      note:'An air capacitor of area 0.010 m² stays connected to 12 V. Arrows represent the field direction and relative field magnitude. Assume negligible fringing. A wider gap reduces the capacitance, so some charge must return to the battery.',
      draw(d) {
        const c=88.54/d,y=162-41*d,z=162+41*d;
        let s=rect(36,y-7,304,10,orange,2)+rect(36,z-3,304,10,blue,2);
        for(let i=0;i<6;i++){
          const x=60+51*i;
          s+=label(x,y-12,'+','middle',orange)+label(x,z+28,'−','middle',blue)+arrow(x,162-7/d,0,14/d,mint);
        }
        s+=label(380,64,'Voltage','start')+label(380,95,'12 V','start',foreground)+label(380,153,'Capacitance','start')
          +label(380,184,round(c,1)+' pF','start',blue)+label(380,242,'Charge magnitude','start')+label(380,273,round(12*c,1)+' pC','start',orange);
        return [s,'Field '+round(12/d,2)+' kV/m · Stored energy '+round(72*c/1000,2)+' nJ'];
      }
    },
    wire: {
      title:'Change the radius of a wire',input:'Wire radius',unit:'mm',min:.25,max:1.5,step:.05,start:.5,
      note:'Use a 10 m copper wire of resistivity 1.7 × 10⁻⁸ Ω·m. Only its cross section changes. The circle shows the end view. The dashed circle marks a radius of 0.50 mm. Compare the area and resistance after doubling the radius.',
      draw(r) {
        const a=PI*r*r,v=.17/a;
        return [dot(167,162,91*r,'var(--fig-orange-fill)')+circle(167,162,91*r,orange)+circle(167,162,45.5,foreground,dash)
          +arrow(167,162,91*r,0,foreground)+dot(167,162,4,foreground)+label(347,88,'Area','start',orange)+label(347,130,round(a,3)+' mm²','start',foreground)
          +label(347,209,'Resistance','start',blue)+label(347,251,round(v*1000,1)+' mΩ','start',foreground),
          'Area '+round(4*r*r)+' × reference · Resistance '+round(.25/(r*r),3)+' × reference'];
      }
    },

    junction: {
      title:'Follow current through a junction',input:'Right resistor',unit:'Ω',min:2,max:24,start:12,
      note:'An ideal 12 V source feeds a 2 Ω resistor and then two parallel branches. The left branch is 6 Ω. Adjust the right one. Both branches share a voltage that can change as the total current changes. Check that the branch currents add to the current leaving the battery.',
      draw(r) {
        const v=12/(1+2/6+2/r),a=v/6,b=v/r,I=a+b;
        function load(x,y,angle,col) {
          const p=[[x-43,y],[x-35,y]];
          for(let i=0;i<8;i++)p.push([x-31+9*i,y+(i%2?11:-11)]);
          p.push([x+36,y],[x+43,y]);
          return path(p,col,'none','transform="rotate('+angle+' '+x+' '+y+')"');
        }
        let s=path([[85,154],[85,57],[150,57]],foreground)+load(193,57,0,foreground)+path([[236,57],[492,57],[492,127]],foreground)
          +path([[492,213],[492,271],[85,271],[85,183]],foreground)+line(302,57,302,127,foreground)+line(302,213,302,271,foreground)
          +line(52,154,118,154,orange)+line(67,183,103,183,blue)
          +label(49,141,'+','middle',orange)+label(49,206,'−','middle',blue)+label(146,178,'12 V')
          +label(193,31,'2 Ω')+dot(302,57,6,foreground)+dot(302,271,6,foreground)+load(302,170,90,blue)+load(492,170,90,orange)
          +label(324,177,'6 Ω','start',blue)+label(513,177,r+' Ω','start',orange)
          +arrow(257,57,32,0,mint)+label(286,31,round(I)+' A','start',mint)
          +label(283,108,round(a)+' A','end',blue)+arrow(302,74,0,37,blue)
          +label(471,108,round(b)+' A','end',orange)+arrow(492,74,0,37,orange)
          +label(310,311,'Branch voltage '+round(v)+' V','middle',mint);
        return [s,'Total current '+round(I,3)+' A · Left '+round(a,3)+' A · Right '+round(b,3)+' A'];
      }
    },
    ratings: {
      title:'When does the higher resistance dissipate more?',input:'Orange resistor',unit:'Ω',min:2,max:18,start:9,
      note:'Each circuit has a 12 V battery and a fixed 6 Ω blue resistor. The series pair shares a current and the parallel pair shares a voltage. The bars in each row compare the fraction of that circuit’s total power. Compare both rows at 3 Ω, 6 Ω and 12 Ω.',
      draw(r) {
        const I=12/(6+r),P=12*I,Q=24+144/r;
        function row(y,name,a,b) {
          const u=500*a/(a+b);
          return label(60,y,name,'start')+rect(60,y+18,u,35,blue)+rect(60+u,y+18,500-u,35,orange)
            +label(60,y+87,'6 Ω · '+round(a)+' W','start',blue)+label(560,y+87,r+' Ω · '+round(b)+' W','end',orange);
        }
        return [row(44,'Series',6*I**2,r*I**2)+row(186,'Parallel',24,144/r),
          'Total in series '+round(P)+' W · Total in parallel '+round(Q)+' W'];
      }
    },
    backEmf: {
      title:'A moving bar drives a current',input:'Bar velocity to the right',unit:'m/s',min:-6,max:6,step:.25,start:3,
      note:'A 0.50 m conducting bar slides on rails in a 0.80 T field into the page. The left side contains a 2 Ω resistor. Green shows conventional current, blue the applied velocity and orange the magnetic drag. Reverse the velocity and follow all three arrows.',
      draw(v) {
        let s='';
        for(let x=41;x<=594;x+=44)for(let y=33;y<312;y+=43)s+=line(x-4,y-4,x+4,y+4,'var(--fig-guide)')+line(x+4,y-4,x-4,y+4,'var(--fig-guide)');
        s+=path([[572,76],[93,76],[93,130],[80,139],[106,148],[80,157],[106,166],[80,175],[106,184],[93,193],[93,245],[572,245]],foreground)
          +rect(365,63,14,195,'var(--fig-axis)',4)+label(49,169,'2 Ω','middle',foreground)
          +arrow(372,122,30*v,0,blue)+arrow(372,198,-30*v,0,orange)
          +arrow(372,161+9*v,0,-18*v,mint)+arrow(220+7*v,76,-14*v,0,mint)+arrow(220-7*v,245,14*v,0,mint)
          +label(503,36,'Velocity','middle',blue)+label(500,292,'Magnetic force','middle',orange);
        return [s,(v>0?'Counterclockwise':v<0?'Clockwise':'No current')+' · Emf '+round(.4*abs(v))+' V · Current '+round(.2*abs(v))+' A · Power '+round(.08*v*v,3)+' W'];
      }
    },
    throughWire: {
      title:'Add fields between parallel currents',input:'Right current out of the page',unit:'A',min:-5,max:5,step:.25,start:3,
      note:'The left wire carries 3 A out of the page. The right wire is 20 cm away. A dot denotes an outward current and a cross denotes an inward one. Apply the right-hand rule at the midpoint and add the vertical components there.',
      draw(i) {
        function wire(x,j) {
          let s=circle(x,153,25,j>0?orange:j<0?blue:muted);
          if(j>0)s+=dot(x,153,7,orange);
          if(j<0)s+=line(x-11,142,x+11,164,blue)+line(x+11,142,x-11,164,blue);
          return s;
        }
        const s=wire(98,3)+wire(522,i)+label(98,89,'+3 A')+label(522,89,(i>0?'+':'')+i+' A')
          +line(123,153,497,153,muted,dash)+dot(310,153,4,foreground)
          +arrow(223,153,0,-48,orange)+arrow(395,153,0,i*16,blue)+arrow(310,153,0,(i-3)*16,mint)
          +label(223,288,'Left','middle',orange)+label(310,288,'Net','middle',mint)+label(395,288,'Right','middle',blue);
        return [s,'Net field '+round(2*abs(3-i))+' µT '+(i===3?'':i<3?'up':'down')+' · '+(i>0?'Wires attract':i<0?'Wires repel':'No mutual force')];
      }
    },

    inductor: {
      title:'Switch on an RL circuit',input:'Inductance',unit:'H',min:1,max:6,step:.2,start:2,
      note:'A 12 V battery is connected to 4 Ω in series with an inductor. Green shows the resistor voltage drop, proportional to current. Orange shows the inductor voltage drop. At one time constant the two still add to 12 V. Compare initial slopes as you increase L.',
      draw(l) {
        const tau=l/4,a=x=>12*exp(-x/tau);
        const {grid,X,Y,trace}=axes('Time (s)','Voltage (V)',[0,1,2,3,4,5,6],[0,3,6,9,12]);
        return [grid+trace(a,0,6,orange)+trace(t=>12-a(t),0,6,mint)+line(X(tau),Y(0),X(tau),Y(12),foreground,dash)
          +dot(X(tau),Y(a(tau)),6,orange)+dot(X(tau),Y(12-a(tau)),6,mint),
          'Time constant '+round(tau)+' s · Initial current slope '+round(12/l,2)+' A/s · Final current 3 A'];
      }
    },
    exchange: {
      title:'Watch energy move between electric and magnetic fields',input:'Elapsed time',unit:'ms',min:0,max:6.4,step:.025,start:1,
      note:'A 1 µF capacitor initially at 10 V discharges through an ideal 1 H inductor. Blue shows capacitor energy, orange shows inductor energy. The sum is 50 µJ. The signed charge and current each require a full cycle to repeat. Each energy repeats twice as often.',
      draw(t) {
        const {grid,X,Y,trace}=axes('Time (ms)','Stored energy (µJ)',[0,1,2,3,4,5,6,7],[0,10,20,30,40,50]);
        const U=z=>50*cos(z)**2;
        return [grid+trace(U,0,7,blue)+trace(z=>50-U(z),0,7,orange)+line(X(t),Y(0),X(t),Y(50),mint,dash)
          +dot(X(t),Y(U(t)),6,blue)+dot(X(t),Y(50-U(t)),6,orange),
          'Plate charge '+round(10*cos(t))+' µC · Current onto that plate '+round(-10*sin(t))+' mA'];
      }
    },
    induction: {
      title:'Charge a metal sphere without touching it',input:'Step',unit:'of 5',min:1,max:5,start:2,
      note:'The signs show equal units of charge in a simplified picture. A plus on the sphere marks an electron deficit. The positive lattice stays fixed. Step forward to ground the sphere, remove the ground, then withdraw the rod.',
      draw(i) {
        const near=i>1&&i<5,ground=i===3;
        const names=['Neutral sphere','Bring a negative rod near','Connect the ground','Disconnect the ground','Remove the rod'];
        const mark=(x,y,sign)=>dot(x,y,14,sign>0?orange:blue)+label(x,y+7,sign>0?'+':'−','middle','var(--on-accent)');
        let s=label(310,29,names[i-1],'middle',foreground)+dot(308,164,102,'var(--fig-object)')+circle(308,164,102,muted);
        if(near){
          s+=rect(48,64,69,200,'var(--fig-medium)',13);
          for(const y of [89,139,189,239])s+=mark(82,y,-1);
        }
        if(i===1)for(let k=0;k<8;k++)s+=mark(308+81*cos(k*PI/4),164+81*sin(k*PI/4),k%2?1:-1);
        if(near)for (const a of [-1.05,-.35,.35,1.05]) {
          s+=mark(308-81*cos(a),164+81*sin(a),1);
          if(i===2)s+=mark(308+81*cos(a),164+81*sin(a),-1);
        }
        if(ground){
          s+=path([[410,164],[532,164],[532,213]],muted)+arrow(433,139,78,0,blue)
            +label(483,112,'Electrons','middle',blue)+label(532,302,'Earth');
          for(let j=0;j<3;j++)s+=line(498+j*9,214+j*13,566-j*9,214+j*13,muted);
        }
        if(i===5)for(let k=0;k<4;k++)s+=mark(308+81*cos(k*PI/2),164+81*sin(k*PI/2),1);
        s+=label(308,303,'Metal sphere');
        return [s,['Net charge zero','Polarized · Net charge zero','Excess electrons flow to Earth','Positive charge trapped on the isolated sphere','Positive charge spreads over the surface'][i-1]];
      }
    },
    pairEnergy: {
      title:'Energy of a pair of point charges',input:'Separation',unit:'m',min:.5,max:3,step:.05,start:1,
      note:'Each charge has magnitude 1 µC. Gold shows like signs and blue shows opposite signs. Zero energy is at infinite separation. Increase the distance and compare which arrangement needs an outside agent to supply energy.',
      draw(r) {
        const {grid,X,Y,trace}=axes('Separation (m)','Potential energy (mJ)',[0,.5,1,1.5,2,2.5,3],[-20,-10,0,10,20]);
        const U=x=>8.99/x;
        const s=grid+trace(U,.5,3,orange)+trace(x=>-U(x),.5,3,blue)
          +line(X(r),Y(-U(r)),X(r),Y(U(r)),muted,dash)
          +dot(X(r),Y(U(r)),6,orange)+dot(X(r),Y(-U(r)),6,blue);
        return [s,'Like signs +'+round(U(r))+' mJ · Opposite signs −'+round(U(r))+' mJ'];
      }
    },
    voltageRun: {
      title:'One voltage change, opposite charges',input:'Final minus initial potential',unit:'V',min:-100,max:100,step:5,start:40,
      note:'A proton and an electron each enter with 50 eV of kinetic energy, traveling right in separate trials. Potential changes uniformly along the path. Each line stops if the particle runs out of kinetic energy. Compare +80 V with −80 V.',
      draw(d) {
        const {grid,X,Y,trace}=axes('Fraction of path covered','Kinetic energy (eV)',[0,.25,.5,.75,1],[0,30,60,90,120,150]);
        let s=grid;
        for(const [q,c] of [[1,orange],[-1,blue]]) {
          const k=x=>50-q*d*x,end=q*d>50?50/(q*d):1;
          s+=trace(k,0,end,c)+dot(X(end),Y(k(end)),6,c);
        }
        const result=q=>q*d>50?'turns at '+round(5000/(q*d),1)+'%':(50-q*d)+' eV at end';
        return [s,'Proton (gold) '+result(1)+' · Electron (blue) '+result(-1)];
      }
    },
    chargeArea: {
      title:'Count charge when current reverses',input:'Elapsed time',unit:'s',min:0,max:6,step:.1,start:4.5,
      note:'A current starts at +3 A and changes by −1 A each second. The upper triangle counts positive charge transfer. The lower triangle subtracts from that total. A positive current through metal corresponds to electron drift in the opposite direction.',
      draw(t) {
        const {grid,X,Y,trace}=axes('Time (s)','Current (A)',[0,1,2,3,4,5,6],[-3,-2,-1,0,1,2,3]);
        const I=x=>3-x,q=3*t-.5*t*t;
        let s=grid+trace(I,0,6,muted)+trace(I,0,min(t,3),blue,true);
        if(t>3)s+=trace(I,3,t,orange,true);
        return [s+dot(X(t),Y(I(t)),6,foreground),'Current '+round(I(t))+' A · Net transfer '+round(q,3)+' C · Total in both directions '+round(t>3?9-q:q,3)+' C'];
      }
    },
    meters: {
      title:'Read a pair of ideal meters',input:'Second resistance',unit:'Ω',min:5,max:40,start:10,
      note:'The ammeter A lies on the only current path. The voltmeter V connects to both ends of the second resistor and draws no current. Increase that resistance and compare the two readings. Their ratio V/A should recover the selected resistance.',
      draw(r) {
        const i=9/(10+r),v=r*i;
        const resistor=(x,y)=>path([[-32,0],[-24,-9],[-12,9],[0,-9],[12,9],[24,-9],[32,0]].map(([a,b])=>[x+a,y+b]),foreground);
        const meter=(x,y,c,t)=>circle(x,y,22,c)+label(x,y+7,t,'middle',c);
        let s=path([[78,153],[78,95],[142,95]],muted)+line(55,153,101,153,foreground)+line(66,168,90,168,foreground)
          +label(42,151,'+','middle',foreground)+label(41,177,'−','middle',foreground)+label(118,168,'9 V')
          +meter(164,95,mint,'A')+line(186,95,231,95,muted)+resistor(263,95)+label(263,58,'10 Ω')
          +line(295,95,426,95,muted)+resistor(458,95)+label(458,58,r+' Ω')
          +path([[490,95],[563,95],[563,270],[78,270],[78,168]],muted)
          +path([[386,95],[386,193],[436,193]],muted)+path([[480,193],[527,193],[527,95]],muted)
          +dot(386,95,5,foreground)+dot(527,95,5,foreground)+meter(458,193,orange,'V')
          +label(164,55,round(i,3)+' A','middle',mint)+label(458,245,round(v,2)+' V','middle',orange);
        return [s,'Current '+round(i,3)+' A · First drop '+round(9-v,2)+' V · Second drop '+round(v,2)+' V'];
      }
    },
    capacitorPair: {
      title:'How two capacitors divide voltage and charge',input:'Second capacitance',unit:'µF',min:1,max:12,step:.5,start:6,
      note:'The first capacitor is always 3 µF. Two identical 12 V supplies drive the series and parallel arrangements separately. In series the voltages add to 12 V. In parallel the charges add to the total charge supplied.',
      draw(c) {
        const cs=3*c/(3+c),q=cs*12,u=q/3,w=12*c;
        const bar=(y,a,b)=>rect(37,y,546*a/(a+b),42,blue)+rect(37+546*a/(a+b),y,546*b/(a+b),42,orange);
        const s=label(37,36,'Series','start',foreground)+label(583,36,round(q)+' µC each','end',foreground)
          +bar(59,u,12-u)+label(37,133,'3 µF · '+round(u)+' V','start',blue)
          +label(583,133,c+' µF · '+round(12-u)+' V','end',orange)
          +label(37,195,'Parallel','start',foreground)+label(583,195,'12 V each','end',foreground)
          +bar(218,36,w)+label(37,292,'3 µF · 36 µC','start',blue)+label(583,292,c+' µF · '+w+' µC','end',orange);
        return [s,'Equivalent capacitance in series '+round(cs,3)+' µF · In parallel '+(3+c)+' µF'];
      }
    },
    compass: {
      title:'Trace a compass above a bar magnet',input:'Position from center',unit:'cm',min:-6,max:6,step:.1,start:-2,
      note:'The orange end of the needle points along the local field. Move the compass on the dashed line, 2 cm above the magnet’s axis on this map. The centers of the two pole regions are 4 cm apart. The model shows a small test compass with other fields neglected.',
      draw(p) {
        const dx=42*p,dy=-84;
        function direction(x,y) {
          const a=Math.hypot(x+84,y)**-3,b=Math.hypot(x-84,y)**-3;
          const u=(x+84)*a-(x-84)*b,v=y*(a-b),k=Math.hypot(u,v);
          return [u/k,v/k];
        }
        let s='';
        for (const angle of [32,51,68,84,105,129,153,180]) {
          let x=-84+16*cos(angle*deg),y=-16*sin(angle*deg);
          const pts=[];
          while (pts.length<260 && x<=0 && x>=-307 && y>=-158) {
            pts.push([x,y]);
            const [u,v]=direction(x,y);
            x+=1.5*u;y+=1.5*v;
          }
          for (const i of [-1,1]) for (const j of angle===180?[1]:[-1,1]) {
            const q=pts.map(([a,b])=>[310+i*a,162+j*b]);
            if (x>0) q.push([310,162+j*y]);
            const k=Math.floor(q.length*.56),u=q[k-5*i],v=q[k+5*i];
            s+=path(q,gridColor)+arrow(u[0],u[1],v[0]-u[0],v[1]-u[1],muted);
          }
        }
        const x=310+dx,y=162+dy,[u,v]=direction(dx,dy);
        const needle=(d,color)=>path([[x-6*v,y+6*u],[x+d*u,y+d*v],[x+6*v,y-6*u]],color,color);
        const theta=round(Math.atan2(-v,u)/deg,1);
        s+=rect(209,139,101,46,orange)+rect(310,139,101,46,blue)
          +label(235,170,'N','middle','var(--on-accent)')+label(385,170,'S','middle','var(--on-accent)')
          +line(58,78,562,78,muted,dash)+dot(x,y,33,'var(--inset)')+circle(x,y,33,foreground)
          +needle(-26,blue)+needle(26,orange)+dot(x,y,4,foreground);
        return [s,'Needle direction · '+(theta===0?'Right':abs(theta)+'° '+(theta>0?'above':'below')+' the rightward horizontal')];
      }
    },
    dipoleAxis: {
      title:'See the cancellation in a distant dipole field',input:'Observation coordinate',unit:'× a',min:1.5,max:8,step:.1,start:3,
      note:'The two charges lie at −a and +a. Move point P farther right. The lower arrows are measured in units of the field of the positive charge at P, so their relative lengths remain visible. The readout compares the exact net field with the far-field approximation.',
      draw(r) {
        const x=109+52*r,z=((r-1)/(r+1))**2,err=1-(1-1/r**2)**2,f=4*r/(r*r-1)**2;
        let s=line(24,65,579,65,muted,dash)+dot(57,65,16,blue)+dot(161,65,16,orange)
          +label(57,72,'−','middle','var(--on-accent)')+label(161,72,'+','middle','var(--on-accent)')
          +label(57,111,'−a')+label(161,111,'+a')+dot(x,65,6,foreground)+label(x,39,'P','middle',foreground);
        for (const [y,k,c,n] of [[160,1,orange,'From +q'],[218,-z,blue,'From −q'],[276,1-z,mint,'Net field']])
          s+=label(32,y+7,n,'start',c)+arrow(317,y,176*k,0,c)+dot(317,y,4,foreground)+label(587,y+7,round(k,3),'end',foreground);
        return [s,'Net field '+round(f,5)+' × kq/a² · Far-field estimate '+round(4/r**3,5)+' × kq/a² · Low by '+round(100*err,2)+'%'];
      }
    },
    ringAxis: {
      title:'Combine opposite elements of a charged ring',input:'Position along the axis',unit:'× R',min:-2,max:2,step:.025,start:.8,
      note:'A positively charged ring is seen from the side. The two bright dots carry equal charges. Their orange field vectors at the observation point have opposite vertical components. The green vector is their sum. The readout includes every element of the ring.',
      draw(z) {
        const x=310+105*z,d=89/(1+z*z)**1.5;
        let s=path(samples(t=>[310+26*cos(t),162+105*sin(t)],0,2*PI,180),blue)
          +line(21,162,598,162,muted,dash)+label(588,140,'+z','end')
          +label(42,36,'Two contributions','start',orange)+label(577,36,'Their sum','end',mint)
          +label(310,308,'Ring diameter 2R');
        for(const a of [-1,1]) {
          s+=line(310,162-105*a,x,162,muted,dash)+dot(310,162-105*a,7,blue)
            +line(x+z*d,162+a*d,x+2*z*d,162,gridColor,dash)+arrow(x,162,z*d,a*d,orange);
        }
        s+=arrow(x,162,2*z*d,0,mint)+dot(x,162,6,foreground);
        return [s,'Axial field '+round(z/(1+z*z)**1.5,4)+' × kQ/R² · Transverse field 0 · Distance to each charge '+round(sqrt(1+z*z),3)+' R'];
      }
    },
    planeFields: {
      title:'Add the fields of two charged sheets',input:'Right sheet charge density',unit:'× σ',min:-2,max:2,step:.1,start:-1,
      note:'The fixed left sheet carries +σ. Each row shows the field in three regions, using σ/(2ε₀) as the field unit. Positive values point right. The bottom row adds the two contributions. A dot means zero field.',
      draw(d) {
        let s='';
        for (const [x,k,c] of [[210,1,orange],[408,d,blue]]) {
          s+=line(x,48,x,288,c,'style="stroke-width:5"')+label(x,29,(k>0?'+':'')+round(k,2)+'σ','middle',c);
        }
        for(const [r,n,vals,c] of [[0,'Left sheet',[-1,1,1],orange],[1,'Right sheet',[-d,-d,d],blue],[2,'Sum',[-1-d,1-d,1+d],mint]]) {
          const y=91+92*r;
          s+=label(26,y-22,n,'start',c);
          for (let j=0;j<3;j++) {
            const u=vals[j],x=110+199*j;
            s+=arrow(x-24*u,y,48*u,0,c)+dot(x-24*u,y,3,c)+label(x,y+29,(u>0?'+':'')+round(u),'middle',foreground);
          }
        }
        return [s,'Net field from left to right · '+[-1-d,1-d,1+d].map(z=>round(z)).join('  /  ')+' in units of σ/(2ε₀)'];
      }
    },
    referenceVoltage: {
      title:'Move the zero of potential',input:'Potential assigned to A',unit:'V',min:-8,max:12,start:8,
      note:'A 200 V/m field points right. The vertical lines mark equipotentials 1 cm apart. Take either path from A to B, 3 cm to the right and 4 cm higher. Change the reference and follow the two endpoint values. The numerical voltage labels change together.',
      draw(v) {
        let s='';
        for(let j=0;j<7;j++) {
          const x=130+60*j;
          s+=line(x,38,x,296,gridColor,dash)+label(x,24,(v-2*(j-1))+' V');
        }
        for(const y of [46,126,206,286])s+=arrow(27,y,565,0,'var(--fig-guide)');
        s+=path([[190,286],[370,286],[370,46]],orange)+arrow(249,286,51,0,orange)+arrow(370,209,0,-51,orange)
          +arrow(190,286,180,-240,blue)+dot(190,286,7,foreground)+dot(370,46,7,foreground)
          +label(171,276,'A','middle',foreground)+label(391,64,'B','middle',foreground)
          +label(42,316,'Direct path','start',blue)+label(574,316,'Right, then up','end',orange);
        return [s,'A '+v+' V · B '+(v-6)+' V · Potential change −6 V · Energy change for −2 µC is +12 µJ'];
      }
    },
    sphereVoltage: {
      title:'Compare a shell with a solid sphere',input:'Radius of observation point',unit:'× R',min:0,max:3,step:.025,start:.5,
      note:'Each object has radius R and positive charge Q, with zero potential at infinity. Blue is the solid insulator and orange the thin spherical shell. Their exterior potentials coincide. Look just inside the surface and compare the slopes.',
      draw(r) {
        const {grid,X,Y,trace}=axes('Radius / R','Potential / (kQ/R)',[0,.5,1,1.5,2,2.5,3],[0,.5,1,1.5]);
        const v=x=>x<=1?(3-x*x)/2:1/x,w=x=>x<=1?1:1/x;
        const s=grid+trace(v,0,3,blue)+trace(w,0,1,orange)
          +path(samples(x=>[X(x),Y(w(x))],1,3),orange,'none',dash)
          +line(X(r),Y(0),X(r),Y(v(r)),foreground,dash)+dot(X(r),Y(v(r)),8,blue)+dot(X(r),Y(w(r)),5,orange);
        return [s,'Solid '+round(v(r),4)+' · Shell '+round(w(r),4)+' · Difference '+round(v(r)-w(r),4)+' in units of kQ/R'];
      }
    },
    tiltDipole: {
      title:'Compare dipole torque and energy',input:'Angle from the field',unit:'°',min:0,max:360,step:1,start:50,
      note:'The uniform field points right. Orange gives the force on the positive charge, blue on the negative. The dipole moment points from − to +. Positive torque is counterclockwise. Energies and torques are given in units of pE.',
      draw(d) {
        const a=d*deg,c=cos(a),u=sin(a);
        const x=182,y=164;
        let s='';
        for(let j=0;j<5;j++)s+=arrow(22,44+60*j,322,0,gridColor);
        s+=circle(x,y,91,gridColor,dash)+line(x-91*c,y+91*u,x+91*c,y-91*u,foreground)+dot(x,y,4,foreground)
          +arrow(x-46*c,y+46*u,76*c,-76*u,mint);
        for(const j of [-1,1]){
          const l=x+j*91*c,k=y-j*91*u,col=j>0?orange:blue;
          s+=arrow(l,k,63*j,0,col)+dot(l,k,15,col)+label(l,k+7,j>0?'+':'−','middle','var(--on-accent)');
        }
        for (const [m,name,n,col] of [[64,'Energy',-c,blue],[201,'Torque',-u,orange]])
          s+=label(385,m,name,'start')+label(583,m,round(n,3),'end',foreground)
            +line(386,m+43,584,m+43,muted)+line(485,m+24,485,m+61,muted)
            +rect(485+97*min(n,0),m+33,97*abs(n),20,col);
        return [s,'Net force 0 · '+(d%180===0?(d===180?'Unstable equilibrium':'Stable equilibrium'):(u>0?'Clockwise torque':'Counterclockwise torque'))];
      }
    },
    metalPair: {
      title:'Connect conducting spheres of different sizes',input:'Right sphere radius',unit:'cm',min:2.5,max:20,step:.5,start:10,
      note:'The left sphere has radius 5 cm. Together the spheres carry +12 nC. The wire keeps them at one potential. Assume the spheres are far apart and ignore charge on the thin wire. Compare each sphere’s total charge and field just outside.',
      draw(r) {
        const V=8.99*12*100/(5+r);
        let s=line(152,141,458,141,muted)+label(305,90,'Wire','middle',muted)
          +arrow(305,101,0,37,muted);
        for(const [x,a,c] of [[152,5,blue],[458,r,orange]]){
          const radius=5.2*a;
          s+=dot(x,141,radius,'var(--fig-object)')+circle(x,141,radius,c)+label(x,148,'+','middle',c)
            +label(x,28,a+' cm','middle',c)+label(x,271,'+'+round(12*a/(5+r),3)+' nC','middle',c)
            +label(x,305,round(V/(10*a),2)+' kV/m','middle',foreground);
        }
        return [s,'Shared potential '+round(V,1)+' V · Left field / right field = '+round(r/5)+' · Combined charge 12 nC'];
      }
    },
    coaxGap: {
      title:'Locate equal voltage steps in a coaxial capacitor',input:'Outer conductor inner radius',unit:'mm',min:1.5,max:6,step:.1,start:4,
      note:'The inner conductor of radius 1 mm is held at 12 V and the outer one at zero. The three dashed circles mark 9 V, 6 V and 3 V. The vacuum gap is shown in cross section. Compare the circle spacing near and far from the center.',
      draw(b) {
        const c=2*PI*8.854/Math.log(b),r=23*b;
        let s=circle(161,162,r+3,blue,'style="stroke-width:6"')+dot(161,162,23,orange)
          +label(161,169,'+','middle','var(--on-accent)');
        for (let j=1;j<=3;j++) {
          const a=b**(j/4),y=83*j-24;
          s+=circle(161,162,23*a,mint,dash)+label(335,y,(12-3*j)+' V','start',mint)
            +label(582,y,round(a,3)+' mm','end',foreground);
        }
        s+=label(335,301,'Radial positions','start');
        return [s,'Capacitance per length '+round(c,2)+' pF/m · Inner field '+round(12/Math.log(b),2)+' kV/m · Outer gap field '+round(12/(b*Math.log(b)),2)+' kV/m'];
      }
    },
    sharingLoss: {
      title:'Join two charged capacitors',input:'Second initial voltage',unit:'V',min:-12,max:12,step:.25,start:-6,
      note:'A 2 µF capacitor at +12 V connects across a 4 µF capacitor. Negative voltage means the second starts with its polarity reversed. Blue and green show stored energy in each capacitor. Orange shows how much energy leaves the electric fields as the circuit settles.',
      draw(v) {
        const q=24+4*v,f=q/6,a=144+2*v*v,b=3*f*f;
        function row(y,title,A,B,D) {
          return label(40,y,title,'start')+label(580,y,round(A+B)+' µJ stored','end',foreground)
            +rect(40,y+21,540,42,gridColor)+rect(40,y+21,1.25*A,42,blue)+rect(40+1.25*A,y+21,1.25*B,42,mint)
            +rect(40+1.25*(A+B),y+21,1.25*max(0,D),42,orange);
        }
        return [row(43,'Before',144,2*v*v,0)+row(160,'After',f*f,2*f*f,a-b)
          +label(40,285,'2 µF','start',blue)+label(228,285,'4 µF','middle',mint)+label(580,285,'Transferred '+round(a-b)+' µJ','end',orange),
          'Charge on connected top plates '+q+' µC · Final voltage '+round(f,3)+' V · Energy released '+round(a-b,3)+' µJ'];
      }
    },
    currentRings: {
      title:'Count current through concentric rings',input:'Selected radius',unit:'× R',min:0,max:1,step:.01,start:.5,
      note:'This wire has axial current density J₀(1 − r²/R²). Brighter blue means larger local current density. The orange circle encloses a fraction of the wire area. Compare that fraction with the fraction of all the current it carries.',
      draw(r) {
        const f=r*r,i=2*f-f*f;
        let s='';
        for(let j=48;j>=1;j--) {
          const a=1-((j-.5)/48)**2;
          s+=dot(165,162,135*j/48,'rgb('+round(22+75*a,0)+','+round(45+133*a,0)+','+round(73+167*a,0)+')');
        }
        s+=circle(165,162,135,muted)+line(165,162,165+135*r,162,'#fff')+circle(165,162,135*r,'#ffba67')+dot(165+135*r,162,5,'#ffba67');
        for (const [y,n,val,c] of [[39,'Local density',1-f,blue],[141,'Area inside',f,orange],[243,'Current inside',i,mint]]) {
          s+=label(322,y,n,'start')+rect(322,y+16,255,16,gridColor)+rect(322,y+16,255*val,16,c)
            +label(322,y+61,round(100*val,2)+(y===39?'% of peak':'% of total'),'start',foreground);
        }
        return [s,'Radius '+r+' R · Area '+round(100*f,2)+'% · Current '+round(100*i,2)+'% · Outside '+round(100*(1-i),2)+'%'];
      }
    },
    dividerRC: {
      title:'Start a capacitor above or below equilibrium',input:'Initial capacitor voltage',unit:'V',min:0,max:12,step:.25,start:12,
      note:'The 12 V supply feeds 2 kΩ in series with a parallel 4 kΩ resistor and 30 µF capacitor. Green marks the final 8 V level. The orange tangent at the start reaches that level after one time constant. Vary the initial charge and compare the curves.',
      draw(v) {
        const {grid,X,Y,trace}=axes('Time (ms)','Capacitor voltage (V)',[0,40,80,120,160,200],[0,2,4,6,8,10,12]);
        const f=t=>8+(v-8)*exp(-t/40);
        const s=grid+line(X(0),Y(8),X(200),Y(8),mint,dash)+line(X(40),Y(0),X(40),Y(12),muted,dash)
          +trace(f,0,200,blue)+line(X(0),Y(v),X(40),Y(8),orange)+dot(X(40),Y(f(40)),6,foreground);
        return [s,'Initial capacitor current '+round(.75*(8-v),4)+' mA · After 40 ms '+round(f(40),3)+' V · Final branch current through 4 kΩ is 2 mA'];
      }
    },
    lorentzAngle: {
      title:'Rotate a positive charge’s velocity',input:'Velocity direction from +x',unit:'°',min:0,max:360,start:30,
      note:'A +2 µC particle moves at 3,000 m/s. Dots show a 0.50 T magnetic field out of the page. The force stays a quarter turn clockwise from the velocity. Rotate the velocity through a full turn and compare the components with the scalar power.',
      draw(d) {
        const c=cos(d*deg),s=sin(d*deg),x=162,y=162;
        let a='';
        for(let i=24;i<=310;i+=46)for(let j=24;j<=310;j+=46)a+=circle(i,j,8,gridColor)+dot(i,j,2,muted);
        a+=line(x-147,y,x+147,y,gridColor)+line(x,y-147,x,y+147,gridColor)
          +path([[x+20*c,y-20*s],[x+20*(c+s),y+20*(c-s)],[x+20*s,y+20*c]],foreground)
          +arrow(x,y,128*c,-128*s,blue)+arrow(x,y,105*s,105*c,orange)+dot(x,y,6,foreground)
          +label(335,46,'Velocity (m/s)','start',blue)+label(335,80,'('+round(3000*c,0)+', '+round(3000*s,0)+')','start',foreground)
          +label(335,149,'Magnetic force (mN)','start',orange)+label(335,183,'('+round(3*s,3)+', '+round(-3*c,3)+')','start',foreground)
          +label(335,252,'Magnetic power','start',mint)+label(335,286,'0 W','start',foreground);
        return [a,'Force magnitude 3 mN · Direction '+((d+270)%360)+'° from +x · Force perpendicular to velocity'];
      }
    },
    loopCouple: {
      title:'Turn a current loop in a uniform field',input:'Angle of moment from field',unit:'°',min:0,max:360,start:45,
      note:'Look edge-on at a square loop. The dot carries current toward you. The cross carries it away. The field points right. Green is the magnetic moment. The orange and blue forces stay vertical as their horizontal separation changes.',
      draw(d) {
        const s=sin(d*deg),c=cos(d*deg),x=179,y=162;
        let a='';
        for(let j=0;j<6;j++)a+=arrow(18,27+54*j,321,0,gridColor);
        a+=line(x-75*s,y-75*c,x+75*s,y+75*c,foreground)+arrow(x,y,123*c,-123*s,mint)+dot(x,y,5,foreground);
        for(const k of [1,-1]){
          const u=x-k*75*s,v=y-k*75*c,col=k===1?orange:blue;
          a+=arrow(u,v,0,-68*k,col)+dot(u,v,14,'var(--inset)')+circle(u,v,14,col)
            +(k===1?dot(u,v,4,col):line(u-6,v-6,u+6,v+6,col)+line(u+6,v-6,u-6,v+6,col));
        }
        a+=label(360,47,'Separation / width','start')+label(360,79,round(abs(s),3),'start',foreground)
          +label(360,146,'Torque / (μB)','start')+label(360,178,round(-s,3),'start',foreground)
          +label(360,245,'Energy / (μB)','start')+label(360,277,round(-c,3),'start',foreground);
        return [a,'Net force 0 · '+(d%180===0?'Zero torque':s>0?'Clockwise torque':'Counterclockwise torque')];
      }
    },
    finiteSegment: {
      title:'Extend a straight current segment',input:'Half-length a',unit:'cm',min:2,max:50,step:.5,start:10,
      note:'A 3 A segment runs rightward, 10 cm below the observation point. The orange dot in a circle denotes field out of the page. The angle from the perpendicular to either endpoint sets the fraction of the infinite-wire result due to this segment alone.',
      draw(a) {
        const x=310,y=126,d=5*a,f=a/Math.hypot(10,a);
        let s=line(36,y+50,584,y+50,gridColor,dash)+line(x,y,x,y+50,muted,dash)
          +path([[x-d,y+50],[x,y],[x+d,y+50]],muted)
          +path(samples(t=>[x+32*sin(t),y+32*cos(t)],0,Math.atan(a/10)),orange)
          +arrow(x-d,y+50,2*d,0,blue)+circle(x,y,11,orange)+dot(x,y,4,orange)
          +label(x,68,'Observation point')+label(49,219,'3 A','start',blue)
          +label(580,219,'2a = '+round(2*a)+' cm','end',foreground)
          +label(46,263,'Infinite-wire fraction','start',mint)+label(576,263,round(f*100,2)+'%','end',foreground)
          +rect(46,278,530,18,gridColor)+rect(46,278,530*f,18,mint);
        return [s,'Endpoint angle '+round(asin(f)/deg,2)+'° · Segment '+round(6*f,3)+' µT · Infinite wire 6 µT'];
      }
    },
    coilAndRing: {
      title:'Compare the axes of a current loop and a charged ring',input:'Axial coordinate',unit:'× R',min:-3,max:3,step:.025,start:-.8,
      note:'The loop’s moment and the positive axis point to the right. Green shows magnetic field divided by its central value. Blue shows the axial field of a separate positively charged ring in units of kQ/R². The curves compare signs and shapes, using separate field scales.',
      draw(x) {
        const {grid,X,Y,trace}=axes('Axial position / R','Scaled field component',[-3,-2,-1,0,1,2,3],[-.5,0,.5,1]);
        const B=u=>(1+u*u)**-1.5,E=u=>u*B(u);
        return [grid+trace(B,-3,3,mint)+trace(E,-3,3,blue)+line(X(x),Y(-.5),X(x),Y(1),muted,dash)
          +dot(X(x),Y(B(x)),8,mint)+dot(X(x),Y(E(x)),5,blue),
          'Scaled magnetic field '+round(B(x),4)+' · Scaled electric field '+round(E(x),4)];
      }
    },
    inducedCircle: {
      title:'Take a loop outside a changing magnetic field',input:'Path radius',unit:'cm',min:0,max:20,step:.2,start:15,
      note:'A uniform magnetic field directed out of the page grows at 4 T/s inside radius 10 cm. The blue disk marks that region. The orange path is imaginary. Green arrows show the clockwise induced electric field, including beyond the edge of the disk.',
      draw(r) {
        const x=161,y=162,u=7*r,f=r<=10?r/10:10/r;
        let s=dot(x,y,70,'var(--fig-blue-fill)')+circle(x,y,70,blue);
        for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(i*i+j*j<=6)s+=dot(x+23*i,y+23*j,3,blue);
        s+=circle(x,y,u,orange);
        for(let n=0;n<4;n++) {
          const a=n*PI/2;
          s+=arrow(x+u*cos(a),y+u*sin(a),-55*f*sin(a),55*f*cos(a),mint);
        }
        s+=label(336,49,'Linked area','start')+label(336,82,round(PI*min(10,r)**2)+' cm²','start',foreground)
          +label(336,143,'Circulation','start')+label(336,176,round(-.4*PI*min(10,r)**2,3)+' mV','start',orange)
          +label(336,239,'Electric field size','start')+label(336,272,round(200*f,2)+' mV/m','start',mint);
        return [s,'Radius '+r+' cm · '+(r===0?'Zero induced field':r<10?'Inside · Field grows with radius':r===10?'Boundary · Maximum field':'Outside · Same flux change, longer path')];
      }
    },
    idealTransformer: {
      title:'Trade voltage for current in an ideal transformer',input:'Secondary turns',unit:'',min:25,max:200,step:5,start:50,
      note:'An ideal 100-turn primary receives 12 V AC. The secondary feeds a 24 Ω resistor. All readings are root-mean-square values. The windings are schematic. The same changing flux threads both coils. Compare input and output power.',
      draw(n) {
        const r=n/100,v=12*r,i=v/24;
        let s=rect(181,47,258,182,'var(--fig-object)',16)+rect(215,82,190,112,'var(--inset)',8)
          +label(310,144,'Core','middle',muted)+label(100,35,'Primary','middle',blue)+label(514,35,'Secondary','middle',orange);
        for(const [x,t,c] of [[198,10,blue],[422,max(3,round(n/10,0)),orange]]) {
          s+=path([[x<300?123:497,88],[x+35,88],[x+35,188],[x<300?123:497,188]],gridColor,'none',dash);
          for (let j=0;j<t;j++)s+=line(x-32,89+j*100/t,x+32,89+(j+.7)*100/t,c,'style="stroke-width:3"');
        }
        for(const [x,v1,i1,c] of [[78,12,i*r,blue],[542,v,i,orange]]) {
          s+=label(x,129,round(v1,2)+' V','middle',c)+label(x,165,round(i1,5)+' A','middle',foreground);
        }
        s+=label(197,273,'100 turns','middle',blue)+label(423,273,n+' turns','middle',orange)
          +label(310,313,'Voltage ratio '+round(r)+' ×');
        return [s,'Primary power '+round(v*i,4)+' W · Load power '+round(v*i,4)+' W · Input resistance '+round(24/r**2,2)+' Ω'];
      }
    },
    capacitorB: {
      title:'Reverse the changing flux in a capacitor gap',input:'Signed lead current',unit:'A',min:-5,max:5,step:.25,start:3,
      note:'Parallel round plates have radius 10 cm. In this idealized gap, positive current means increasing electric flux out of the page. The dashed line marks the plate edge. Counterclockwise magnetic field is positive. The profile assumes uniform displacement current inside that edge.',
      draw(i) {
        const {grid,X,Y,trace}=axes('Radius (cm)','Circulating field (µT)',[0,5,10,15,20],[-10,-5,0,5,10]);
        const b=r=>r<=10?i*r/5:20*i/r;
        const s=grid+line(X(10),Y(-10),X(10),Y(10),muted,dash)+trace(b,0,10,mint)+trace(b,10,20,blue)
          +dot(X(5),Y(i),6,foreground)+dot(X(10),Y(2*i),6,orange)+dot(X(20),Y(i),6,foreground);
        return [s,'Displacement current '+i+' A · Edge '+2*i+' µT · At 5 cm and 20 cm '+i+' µT · '+(i>0?'Counterclockwise':i<0?'Clockwise':'No magnetic field from charging')];
      }
    },
  };
});
