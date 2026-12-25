'use strict';

APFigures.add(({g,deg,round,label,line,dot,rect,circle,path,arrow,samples,axes,dash,
  orange,blue,mint,muted,gridColor,foreground,focusDot,rayKey}) => {
  const {PI,sin,cos,tan,asin,acos,abs,exp,sqrt,min,max}=Math;
  return {
    molecules: {
      title:'Why heating a sealed gas raises pressure',input:'Absolute temperature',unit:'K',min:100,max:800,step:25,start:300,
      note:'This sealed container holds helium at constant volume, with a pressure of 100 kPa at 300 K. The arrows show a sample of velocity directions. Double the temperature. Each collision delivers more momentum and return trips take less time.',
      draw(t) {
        const scale=sqrt(t/300),speed=sqrt(3*8.314*t/.004);
        let s=rect(26,39,270,240,'var(--fig-medium)',7)+path([[26,39],[296,39],[296,279],[26,279],[26,39]],muted);
        for(const [x,y,a,k] of [[72,82,12,1],[181,100,240,.86],[237,104,321,1.1],[92,172,298,.76],
          [183,161,135,1.25],[265,179,190,.81],[102,244,206,.91],[144,209,30,.85],[248,243,152,1.36]]) {
          s+=arrow(x,y,30*k*scale*cos(a*deg),30*k*scale*sin(a*deg),blue)+dot(x,y,6,foreground);
        }
        const bars=[['Impulse per hit',scale,orange],['Hits per second',scale,blue],['Pressure',t/300,mint]];
        bars.forEach(([name,r,col],i)=>{
          const y=45+95*i;
          s+=label(331,y,name,'start',col)+rect(331,y+14,253,24,gridColor,3)+rect(331,y+14,r*90,24,col,3)
            +line(421,y+7,421,y+47,foreground,dash);
        });
        return [s,'Rms speed '+round(speed,0)+' m/s · Pressure '+round(t/3,1)+' kPa · Dashed marks at 300 K'];
      }
    },

    mixing: {
      title:'Find the temperature where heat balances',input:'Mass of hot water',unit:'g',min:50,max:400,step:10,start:200,
      note:'Mix water at 80 °C with 200 g of water at 20 °C in an insulated cup. Use 4.2 J/(g·K). Orange shows heat released and blue shows heat absorbed for each possible final temperature. Only their intersection conserves energy.',
      draw(m) {
        const t=(80*m+4000)/(m+200),loss=x=>.0042*m*(80-x),gain=x=>.84*(x-20);
        const {X,Y,grid,trace}=axes('Final temperature (°C)','Energy transfer (kJ)',[20,30,40,50,60,70,80],[0,30,60,90,120]);
        return [grid+trace(loss,20,80,orange)+trace(gain,20,80,blue)+line(X(t),Y(0),X(t),Y(gain(t)),mint,dash)+dot(X(t),Y(gain(t)),7,mint),
          'Final temperature '+round(t,1)+' °C · Heat exchanged '+round(gain(t),1)+' kJ'];
      }
    },
    cycle: {
      title:'Why a closed path can do work',input:'Pressure during expansion',unit:'kPa',min:50,max:400,step:10,start:300,
      note:'A gas expands from 1 L to 4 L along the orange path, then returns at 150 kPa along the blue path. Constant-volume steps connect the two. The area between the paths gives the magnitude of the net work. Switch which pressure is larger and watch the sign.',
      draw(p) {
        const {X,Y,grid}=axes('Volume (L)','Pressure (kPa)',[0,1,2,3,4,5],[0,100,200,300,400]);
        const a=X(1),b=X(4),u=Y(p),v=Y(150),z=(u+v)/2;
        return [grid+rect(a,min(u,v),b-a,abs(u-v),'var(--fig-green-fill)')+line(a,v,a,u,mint)+line(b,u,b,v,mint)
          +arrow(a,z+(v-u)*.14,0,(u-v)*.28,mint)+arrow(b,z+(u-v)*.14,0,(v-u)*.28,mint)
          +line(a,u,b,u,orange)+arrow(a+75,u,54,0,orange)+line(a,v,b,v,blue)+arrow(b-75,v,-54,0,blue),
          'Work by gas '+3*(p-150)+' J · Net heat in '+3*(p-150)+' J · Internal energy change 0 J'];
      }
    },
    conduction: {
      title:'Temperature across a layered wall',input:'Thickness of insulation',unit:'cm',min:1,max:10,step:.5,start:4,
      note:'Heat flows steadily through a 1 m² wall. The inner layer is 10 cm thick with conductivity 0.40 W/(m·K). The insulation has conductivity 0.040 W/(m·K). The same power crosses both layers. The steeper temperature gradient occurs in the poorer conductor.',
      draw(d) {
        const P=20/(.25+d/4),j=20-.25*P;
        const {X,Y,grid}=axes('Depth (cm)','Temperature (°C)',[0,5,10,15,20],[0,5,10,15,20]);
        return [grid+line(X(0),Y(20),X(10),Y(j),orange)+line(X(10),Y(j),X(10+d),Y(0),blue)
          +line(X(10),Y(0),X(10),Y(j),foreground,dash)+dot(X(10),Y(j),6,mint)+dot(X(10+d),Y(0),6,blue),
          'Interface '+round(j,1)+' °C · Heat transfer rate '+round(P,1)+' W'];
      }
    },
    snell: {
      title:'Find the critical angle',input:'Angle of incidence in glass',unit:'°',min:0,max:85,step:.5,start:35,
      note:'Light travels from glass of index 1.50 into air of index 1.00. Angles are measured from the dashed normal. Orange shows the incident and reflected rays. Blue shows transmission. The drawing tracks direction alone. Arrow lengths do not indicate intensity.',
      draw(a) {
        const s=sin(deg*a),c=cos(deg*a),b=1.5*s,tx=310,ty=163;
        let svg=rect(14,ty,592,150,'var(--fig-medium)')+line(14,ty,606,ty,foreground)+line(tx,17,tx,306,muted,dash)
          +label(37,42,'Air','start')+label(37,290,'Glass','start')
          +arrow(tx-133*s,ty+133*c,133*s,-133*c,orange)+arrow(tx,ty,133*s,133*c,orange)
          +path(samples(t=>[tx-49*sin(t),ty+49*cos(t)],0,a*deg),orange);
        if(b<=1)svg+=arrow(tx,ty,139*b,-139*sqrt(1-b*b),blue)+path(samples(t=>[tx+47*sin(t),ty-47*cos(t)],0,asin(b)),blue);
        return [svg+dot(tx,ty,4,foreground),'Critical angle 41.81° · '+(b>1?'Total internal reflection':'Refraction angle '+round(asin(b)/deg,1)+'°')];
      }
    },
    planeMirror: {
      title:'Locate a virtual image by tracing two rays',input:'Distance from mirror',unit:'m',min:.5,max:2,step:.1,start:1.2,
      note:'The blue rays leave the point object. The orange rays reflect from the vertical mirror. Extend the reflections backward along the dashed lines until they meet. Light from the object stays in front of the mirror.',
      draw(d) {
        const u=114*d;
        let s=rect(310,20,8,281,muted,1)+line(310,20,310,301,foreground)
          +line(310-u,161,310+u,161,muted,dash)+dot(310-u,161,8,blue)+circle(310+u,161,8,mint)
          +label(310-u,136,'Object','middle',blue)+label(310+u,136,'Image','middle',mint)
          +label(310,315,'Mirror');
        for(const v of [-1,1])s+=arrow(310-u,161,u,v*50,blue)+arrow(310,161+50*v,-u,v*50,orange)
          +line(310,161+50*v,310+u,161,mint,dash);
        return [s,'Image '+d+' m behind the mirror · Separation '+round(2*d)+' m'];
      }
    },

    mirror: {
      title:'Trace rays at a concave mirror',input:'Object distance',unit:'× f',min:.5,max:4,step:.1,start:2.5,
      note:'The parallel ray reflects through the focus F. The orange ray strikes the vertex and reflects at an equal angle. Dashed extensions meet behind the mirror for a virtual image. The scale adjusts near the focus. Use F as the length reference.',
      draw(d) {
        const far=abs(d-1)<.001,i=far?0:d/(d-1),m=-i/d,cx=i<0?281:537,cy=171;
        const L=min(124,(cx-44)/max(2,d,i),i<0?(560-cx)/abs(i):1000),h=min(43,97/max(1,abs(m)));
        const x=cx-L*d,xi=cx-L*i,y=cy-m*h;
        const r=min(cx-17,L*(296-cy+h)/h),s=min(cx-17,L*d*(296-cy)/h);
        let svg=rayKey(far,m>0)+line(12,cy,606,cy,muted)
          +path(samples(t=>[cx-22*t*t,cy+t*125],-1,1),foreground)
          +line(x,cy-h,cx,cy-h,blue)
          +arrow(cx,cy-h,-r,h*r/L,blue)+line(x,cy-h,cx,cy,orange)+arrow(cx,cy,-s,h*s/(d*L),orange);
        if(i<0)svg+=line(cx,cy-h,xi,y,blue,dash)+line(cx,cy,xi,y,orange,dash);
        svg+=focusDot(cx-L,cy)+arrow(x,cy,0,-h,foreground);
        if(!far)svg+=arrow(xi,cy,0,y-cy,mint);
        return [svg,far?'Parallel outgoing rays · Image at infinity':(i>0?'Real, inverted':'Virtual, upright')+' · Image distance '+round(i)+' f · Magnification '+round(m)];
      }
    },
    doppler: {
      title:'See where successive wavefronts start',input:'Source speed',unit:'m/s',min:0,max:272,step:4,start:136,
      note:'A 500 Hz source moves to the right in still air. Sound travels at 340 m/s. Each circle expands from the source position at emission, marked with a small dot. Fixed listeners ahead and behind count different numbers of arrivals each second.',
      draw(v) {
        const s=v/340,now=288+136*s;
        let svg=line(77,159,536,159,gridColor)+label(61,128,'Behind')+label(552,128,'Ahead')
          +dot(61,159,8,blue)+dot(552,159,8,orange);
        for(let n=8;n>=1;n--)svg+=circle(now-17*n*s,159,17*n,n%2?muted:'#5889b3')+dot(now-17*n*s,159,3,muted);
        return [svg+arrow(now,159,100*s,0,mint)+dot(now,159,7,foreground)
          +label(61,205,round(500/(1+s),0)+' Hz','middle',blue)+label(552,205,round(500/(1-s),0)+' Hz','middle',orange),
          'Wavelength behind '+round((340+v)/500,3)+' m · Ahead '+round((340-v)/500,3)+' m'];
      }
    },

    traveling: {
      title:'Follow one point on a traveling wave',input:'Elapsed time',unit:'s',min:0,max:4,step:.025,start:.5,
      note:'A wave moves to the right at 2 m/s. The orange dot marks the same material point at x = 3 m. Compare the motion of a crest with the vertical motion of that dot. Find how far a crest travels during one cycle of the dot.',
      draw(t) {
        const {grid,X,Y,trace}=axes('Position (m)','Displacement (cm)',[0,1,2,3,4,5,6,7,8],[-5,-2.5,0,2.5,5]);
        const f=x=>4*sin(PI*(x/2-t)),v=-4*PI*cos(PI*(1.5-t));
        return [grid+trace(f,0,8,blue)+line(X(3),Y(5),X(3),Y(-5),orange,dash)+dot(X(3),Y(f(3)),7,orange)
          +arrow(X(3),Y(f(3)),0,-3.6*v,orange)+arrow(X(6.4),Y(4.7),68,0,mint),
          'Marked point y = '+round(f(3))+' cm · Vertical velocity '+round(v,1)+' cm/s · Period 2 s'];
      }
    },
    polarizers: {
      title:'Rotate the middle polarizer',input:'Middle axis from vertical',unit:'°',min:0,max:90,start:45,
      note:'Vertical light has already passed through the first polarizer. The final filter is horizontal. The middle filter projects the field once and the last projects it again. The bars show transmitted intensities relative to the first filter’s output.',
      draw(a) {
        const c=cos(a*deg),s=sin(a*deg);
        let svg='';
        for(const [x,name,u,v,r,col] of [[104,'First',0,1,1,blue],[310,'Middle',s,c,c*c,orange],[516,'Last',1,0,c*c*s*s,mint]]) {
          svg+=label(x,33,name,'middle',col)+circle(x,129,75,muted)+line(x-69*u,129+69*v,x+69*u,129-69*v,col,'style="stroke-width:5"')
            +rect(x-75,237,150,19,gridColor,3)+rect(x-75,237,150*r,19,col,3)+label(x,295,round(r*100,1)+'%','middle',col);
        }
        return [svg,'After middle '+round(c*c*100,1)+'% · After last '+round(c*c*s*s*100,1)+'% of incident intensity'];
      }
    },
    standing: {
      title:'Fit half-waves between fixed ends',input:'Harmonic number',unit:'',min:1,max:8,start:3,
      note:'A string 1.2 m long carries waves at 120 m/s. The solid and dashed curves show opposite extremes half a period apart. The orange dots are nodes that stay still. Count the half-wavelengths and the interior nodes separately.',
      draw(n) {
        const x=z=>43+534*z;
        const shape=b=>samples(z=>[x(z),156+b*85*sin(PI*n*z)],0,1,240);
        let s=line(43,156,577,156,muted)+line(43,49,43,259,muted)+line(577,49,577,259,muted)
          +path(shape(-1),blue,'none',dash)+path(shape(1),mint)+label(310,293,'String length 1.2 m');
        for(let i=0;i<=n;i++)s+=dot(x(i/n),156,6,orange);
        return [s,'Wavelength '+round(2.4/n,3)+' m · Frequency '+50*n+' Hz · Interior nodes '+(n-1)];
      }
    },
    slit: {
      title:'From one opening to dark fringes',input:'Slit width',unit:'mm',min:.1,max:.5,step:.01,start:.2,
      note:'Light of wavelength 500 nm reaches a screen 2 m away. The vertical dashed lines mark the first minima. The curve gives relative intensity in the small-angle model. Halve the opening and compare the width between these marks.',
      draw(a) {
        const {grid,X,Y}=axes('Screen position (mm)','Relative intensity',[-15,-10,-5,0,5,10,15],[0,.25,.5,.75,1]);
        const y=x=>abs(x)<1e-8?1:(sin(PI*a*x)/(PI*a*x))**2;
        return [grid+path(samples(x=>[X(x),Y(y(x))],-15,15,520),mint)
          +[-1/a,1/a].map(x=>line(X(x),Y(1),X(x),Y(0),orange,dash)+dot(X(x),Y(0),5,orange)).join(''),
          'First minimum '+round(1/a)+' mm from center · Central width '+round(2/a)+' mm'];
      }
    },

    spectrum: {
      title:'Make a hydrogen emission line',input:'Starting level n',unit:'',min:3,max:8,start:4,
      note:'The electron drops to n = 2. Green marks the energy difference. The horizontal ruler shows the resulting photon wavelength. As starting levels approach the ionization threshold, successive lines crowd closer together.',
      draw(n) {
        const E=k=>-13.6/k**2,Y=k=>34-E(k)*73,x=z=>315+(z-360)*.82;
        const d=E(n)-E(2),w=1239.84/d;
        let s=label(29,23,'Energy (eV)','start')+label(291,91,'Wavelength (nm)','start')+line(34,34,234,34,muted,dash)
          +label(208,302,'n = 2','middle',foreground)+label(42,302,'−3.4','start');
        for(let k=2;k<=8;k++)s+=line(34,Y(k),234,Y(k),[n,2].includes(k)?mint:muted);
        s+=arrow(129,Y(n),0,Y(2)-Y(n),mint)+dot(129,Y(n),4,mint)
          +line(x(360),200,x(700),200,muted)+label(453,260,'n = 3 through 8 → 2');
        for(let k=3;k<=8;k++){
          const u=x(1239.84/(E(k)-E(2)));
          s+=line(u,200,u,k===n?115:151,k===n?mint:muted,'style="stroke-width:4"');
        }
        for(const l of [400,500,600,700])s+=label(x(l),229,l);
        return [s,'Transition '+n+' → 2 · Energy '+round(d,3)+' eV · Wavelength '+round(w,1)+' nm'];
      }
    },
    blackbody: {
      title:'Follow the moving peak',input:'Temperature',unit:'K',min:2500,max:7000,step:100,start:5000,
      note:'The vertical axis gives power per unit wavelength relative to the peak at 7000 K. The orange dot marks the wavelength of maximum emission. A higher temperature shifts the peak and increases the whole area. The total power ratio below includes wavelengths beyond this graph.',
      draw(t) {
        const {grid,X,Y}=axes('Wavelength (nm)','Relative spectral output',[0,500,1000,1500,2000,2500],[0,.25,.5,.75,1]);
        const ref=2897772/7000,z=2897772/t;
        const B=(w,T)=>w<10?0:(ref/w)**5*Math.expm1(4.9651)/Math.expm1(14387769/(w*T));
        return [grid+path(samples(w=>[X(w),Y(B(w,7000))],0,2500,300),muted,'none',dash)
          +path(samples(w=>[X(w),Y(B(w,t))],0,2500,300),mint)+dot(X(z),Y(B(z,t)),6,orange),
          'Peak '+round(z,0)+' nm · Total power '+round(100*(t/7000)**4,1)+'% of that at 7000 K'];
      }
    },
    engineLimit: {
      title:'Which engine designs are possible?',input:'Proposed work per cycle',unit:'J',min:0,max:1200,step:20,start:360,
      note:'A proposed engine absorbs 1,200 J from a 500 K bath and rejects the remainder to a 300 K bath. Energy balances at every setting. Move the slider until the entropy change of the two baths reaches zero.',
      draw(w) {
        const q=1200-w,ds=round(q/300-1200/500,3),c=ds>=0?mint:'var(--fig-red)';
        const s=label(38,32,'Input from hot bath','start',orange)+label(578,32,'1,200 J','end',foreground)
          +rect(38,56,.45*w,42,mint)+rect(38+.45*w,56,.45*q,42,blue)
          +label(38,129,'Work '+w+' J','start',mint)+label(578,129,'To cold bath '+q+' J','end',blue)
          +label(38,188,'Total entropy change (J/K)','start',foreground)+line(40,244,580,244,muted)
          +rect(364+min(0,ds*135),227,abs(ds*135),34,c)
          +line(364,216,364,271,foreground,dash)
          +label(40,296,'−2.4')+label(364,296,'0')+label(580,296,'+1.6');
        return [s,'Efficiency '+round(w/12,1)+'% · Entropy change '+ds+' J/K · '+(ds<0?'Violates the second law':ds===0?'Reversible limit':'Allowed by the second law')];
      }
    },
    relayLens: {
      title:'Move the second lens along the bench',input:'Lens separation',unit:'cm',min:31,max:55,step:.5,start:45,
      note:'The blue object stays 30 cm left of a 10 cm focal length lens. Two rays from its tip cross at the green intermediate image. A second lens of focal length 12 cm bends them to the orange image. Heights are stretched equally for visibility.',
      draw(L) {
        const a=L-15,b=12*a/(a-12),m=b/(2*a);
        const X=x=>175+4.88*x,Y=h=>157-9*h;
        const lens=x=>line(X(x),45,X(x),269,muted)+path([[X(x)-9,54],[X(x),42],[X(x)+9,54]],muted)
          +path([[X(x)-9,260],[X(x),272],[X(x)+9,260]],muted);
        let s=line(15,Y(0),605,Y(0),gridColor)+lens(0)+lens(L)
          +label(X(0),27,'Lens 1')+label(X(L),27,'Lens 2')
          +label(X(-30),303,'−30','middle',blue)+label(X(0),303,'0')
          +label(X(15),303,'15','middle',mint)+label(X(L),303,L)
          +label(X(L+b),303,round(L+b,1),'middle',orange);
        for (const h of [-4.5,0]) {
          const y=h+(-3-h)*L/15;
          s+=path([[X(-30),Y(6)],[X(0),Y(h)],[X(L),Y(y)],[X(L+b),Y(6*m)]],foreground);
        }
        for (const [x,h,c] of [[-30,6,blue],[15,-3,mint],[L+b,6*m,orange]]) {
          s+=arrow(X(x),Y(0),0,Y(h)-Y(0),c)+dot(X(x),Y(h),3,c);
        }
        return [s,'Positions in cm · Second object distance '+a+' cm · Final image '+round(b,1)+' cm after lens 2 · Total magnification +'+round(m,3)];
      }
    },
    waveParticles: {
      title:'Follow one part of the medium',input:'Elapsed time',unit:'s',min:0,max:1,step:.005,start:.125,
      note:'Both patterns travel to the right at 4 m/s with wavelength 2 m. Blue particles oscillate up and down. Green particles move left and right. Follow the orange particle in each row as a crest or compression passes. Dashed lines mark its equilibrium position.',
      draw(t) {
        const osc=x=>sin(2*PI*((x-310)/260-2*t));
        let s=label(37,31,'Transverse','start',blue)+arrow(398,24,177,0,foreground)
          +label(37,186,'Longitudinal','start',mint)+arrow(398,179,177,0,foreground)
          +line(50,96,570,96,muted,dash)+line(310,46,310,146,muted,dash)
          +line(310,205,310,296,muted,dash)
          +path(samples(x=>[x,96-38*osc(x)],50,570,200),blue);
        for(let j=-18;j<=18;j++) {
          const x=310+j*260/18,r=j?4:8,u=osc(x);
          s+=dot(x,96-38*u,r,j?blue:orange);
          for(const dy of [-21,0,21]) s+=dot(x+20*u,251+dy,!j&&!dy?7:3.5,!j&&!dy?orange:mint);
        }
        return [s,'Pattern moved '+round(4*t)+' m · Cycles completed '+round(2*t)+' · Orange displacement '+round(100*osc(310))+'% of amplitude (up or right positive)'];
      }
    },
    soundLevel: {
      title:'From a wavefront to a decibel reading',input:'Source distance',unit:'m',min:1,max:8,step:.1,start:2,
      note:'A small steady source sends sound equally in all directions without absorption. The rings are cross sections through spherical wavefronts. The reference reading is 70 dB at 1 m. Each doubling of distance spreads the same power over four times the area.',
      draw(r) {
        const level=70-20*Math.log10(r);
        let s='';
        for (let k=1;k<=8;k++)s+=circle(155,160,16*k,gridColor);
        s+=circle(155,160,16*r,blue)+line(155,160,155+16*r,160,foreground)+dot(155,160,8,orange)+dot(155+16*r,160,6,foreground)
          +label(155,316,r+' m','middle',blue);
        for (const [y,n,a,c] of [[52,'Area ratio',r*r,blue],[151,'Intensity ratio',1/r**2,mint],[250,'Level in dB',level,orange]]) {
          s+=label(325,y,n,'start')+label(593,y,round(a,a<1?4:2),'end',foreground)
            +rect(325,y+17,268,20,gridColor)+rect(325,y+17,268*(y===52?a/64:y===151?a:a/70),20,c);
        }
        return [s,'Sound level '+round(level,1)+' dB · Intensity '+round(10/r**2,3)+' µW/m² · Decrease '+round(70-level,1)+' dB'];
      }
    },
    filmPhase: {
      title:'Compare films with one and two phase reversals',input:'Film thickness',unit:'nm',min:0,max:400,step:5,start:100,
      note:'Use 500 nm light at normal incidence and a film of index 1.25. Blue shows reflection with just one phase reversal. Orange shows two. Each curve assumes two reflected rays with matching amplitudes and is scaled to its own brightest value.',
      draw(t) {
        const {grid,X,Y,trace}=axes('Thickness (nm)','Fraction of peak intensity',[0,100,200,300,400],[0,.25,.5,.75,1]);
        const one=u=>sin(PI*u/200)**2,two=u=>1-one(u);
        return [grid+trace(one,0,400,blue)+trace(two,0,400,orange)+line(X(t),Y(1),X(t),Y(0),foreground,dash)
          +dot(X(t),Y(one(t)),8,blue)+dot(X(t),Y(two(t)),5,orange),
          'Extra path '+round(t/200,3)+' cycles · One reversal '+round(100*one(t),1)+'% · Two reversals '+round(100*two(t),1)+'%'];
      }
    },
    photonHits: {
      title:'Build a pattern one detection at a time',input:'Detected photons',unit:'',min:0,max:1000,step:5,start:100,
      note:'This is one simulated run with two narrow slits and no path information. The curve shows the relative probability density along a screen. Each dot marks a whole photon arriving. Increase the count to see the vertical bands form, then go back to inspect the earliest events.',
      draw(n) {
        let state=1;
        const rand=()=>{state=state*16807%2147483647;return state/2147483647};
        const prob=x=>cos(4*PI*x)**2;
        let s=label(42,26,'Relative probability density','start',mint)+line(38,106,582,106,muted)
          +path(samples(x=>[38+544*x,106-62*prob(x)],0,1,320),mint)
          +rect(38,132,544,161,'var(--fig-medium)',4);
        for(let i=0;i<n;i++) {
          let x=rand();
          while(rand()>prob(x)) x=rand();
          s+=dot(38+544*x,136+153*rand(),2.1,orange);
        }
        return [s+label(310,318,'Screen position'),'Detections '+n+' · Photon energy fixed · Average pattern set by the two paths'];
      }
    },
    orbitWave: {
      title:'Fit a matter wave around a circle',input:'Principal number n',unit:'',min:1,max:6,start:3,
      note:'Trace the blue wave for one trip around the dashed circle. Its phase must match where it started. Each diagram uses the same drawing radius so you can count the cycles. The output gives the changing physical radius for hydrogen in the Bohr model.',
      draw(n) {
        const pt=t=>[164+(103+16*sin(n*t))*cos(t),162-(103+16*sin(n*t))*sin(t)];
        let s=circle(164,162,103,muted,dash)+path(samples(pt,0,2*PI,420),blue)+dot(164,162,7,orange);
        for(let k=0;k<n;k++)s+=dot(...pt(k*2*PI/n),5,mint);
        for(const [i,name,amount] of [[0,'Cycles',n],[1,'Radius',n*n+' a₀'],[2,'Speed','v₁ / '+n],[3,'Energy',round(-13.6/n**2,3)+' eV']])
          s+=label(324,65+64*i,name,'start')+label(580,65+64*i,amount,'end',foreground);
        return [s,'Radius '+round(.0529*n*n,4)+' nm · Wavelength '+round(2*PI*.0529*n,4)+' nm · Ionization energy '+round(13.6/n**2,3)+' eV'];
      }
    },
    compton: {
      title:'Close a photon momentum triangle',input:'Photon scattering angle',unit:'°',min:0,max:180,step:1,start:65,
      note:'A 5 pm photon scatters from an electron initially at rest. The blue outgoing photon momentum and orange electron momentum add tip to tail to recover the initial horizontal arrow. The initial arrow is shown underneath. At 180° the two final arrows are offset slightly for visibility.',
      draw(angle) {
        const t=angle*deg,w=5+2.42631*(1-cos(t)),r=5/w,x=235,y=201,L=186;
        const u=L*r*cos(t),v=-L*r*sin(t);
        const s=label(40,29,'Outgoing photon','start',blue)+label(579,29,'Recoil electron','end',orange)
          +line(x-190,y,x+322,y,gridColor,dash)+line(x,y,x,43,gridColor,dash)
          +arrow(x,y,u,v,blue)+arrow(x+u,y+v+(angle===180?7:0),L-u,-v,orange)
          +dot(x,y,5,foreground)+dot(x+u,y+v,4,blue)+dot(x+L,y,4,mint)
          +line(x,y,x,258,muted,dash)+line(x+L,y,x+L,258,muted,dash)
          +arrow(x,258,L,0,mint)+label(x+L/2,302,'Initial photon','middle',mint);
        return [s,'Final wavelength '+round(w,3)+' pm · Photon '+round(1239.84/w,2)+' keV · Recoil energy '+round(1239.84*(.2-1/w),2)+' keV'];
      }
    },
    bindingBalance: {
      title:'Compare binding per nucleon and total energy',input:'Final binding per nucleon',unit:'MeV',min:6.5,max:8,step:.05,start:7.6,
      note:'A model reaction rearranges the same 12 nucleons without changing the proton or neutron count. The initial average binding energy is 7 MeV per nucleon. Each tile represents one nucleon’s average share. Compare total binding before and after.',
      draw(b) {
        const row=(y,e,color,name)=>{
          let s=label(42,y,name,'start',foreground)+label(578,y,round(e*12)+' MeV total','end',color);
          for(let j=0;j<12;j++)s+=rect(42+45*j,y+18,41,88,gridColor,3)+rect(42+45*j,y+106-11*e,41,e*11,color,3);
          return s+line(37,y+29,584,y+29,foreground,dash);
        };
        const q=round(12*(b-7));
        return [row(32,7,blue,'Before · 7 MeV each')+row(196,b,mint,'After · '+b+' MeV each'),
          (q>0?'Released ':q<0?'Required ':'No change · ')+abs(q)+' MeV · Change in rest mass '+(q<0?'+':'')+round(-q/931.5,6)+' u'];
      }
    },
    decayChart: {
      title:'Trace a decay chain on a nuclear chart',input:'Decays completed',unit:'',min:0,max:4,start:2,
      note:'Move one step at a time from uranium-238. The horizontal axis counts neutrons and the vertical axis counts protons. Orange denotes alpha emission, blue beta-minus emission. The chart follows changes of nucleus and omits any other transitions between energy levels.',
      draw(i) {
        const {X,Y,grid}=axes('Neutron count','Proton count',[140,141,142,143,144,145,146],[89,90,91,92,93]);
        const points=[[146,92,'U'],[144,90,'Th'],[143,91,'Pa'],[142,92,'U'],[140,90,'Th']];
        const [n,z,name]=points[i];
        let s=grid;
        for(let j=1;j<=i;j++){
          const [a,b]=points[j-1],[u,v]=points[j],dx=X(u)-X(a),dy=Y(v)-Y(b);
          s+=arrow(X(a),Y(b),dx*.84,dy*.84,v<b?orange:blue);
        }
        for(let j=0;j<=i;j++){
          const [a,b,k]=points[j];
          s+=dot(X(a),Y(b),j===i?9:6,j===i?mint:foreground)
            +label(X(a)+(b===91?30:a===140?20:0),Y(b)+(b===90?34:-16),k+'-'+(a+b),'middle',j===i?mint:foreground);
        }
        return [s,(i===0?'Parent':i===1||i===4?'After α':'After β⁻')+' · '+name+'-'+(n+z)+' · '+z+' protons + '+n+' neutrons'];
      }
    },
  };
});
