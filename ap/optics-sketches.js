'use strict';

(() => {
  const {place,plot,frame,line,path,label,dot,arrow,samples,ink,gold,blue,mint,foreground,soft,grid,dash}=APSolutionFigures;
  const {cos,sin,tan,asin,PI,sqrt}=Math;
  const deg=PI/180;
  const point=(x,y)=>dot(x,y,3.1,foreground);
  function ray(a,b,c=ink) {
    const at=f=>a.map((v,i)=>v+f*(b[i]-v));
    return line(...a,...b,c,'',2.1)+arrow(...at(.45),...at(.58),c);
  }
  // Refraction through the two layers uses Snell's law at each interface.
  // Stop tracing a transmitted branch if its sine would be greater than one.
  function drinkingGlass(index) {
    const theta=[28,47,66][index]*deg, o=[262,123], X=262-58*tan(theta);
    const sinLiquid=1.52/1.33*sin(theta);
    let s='<path d="M24 123H320A58 58 0 0 1 262 181H44Q24 181 24 161Z" fill="var(--fig-medium)" stroke="var(--fig-axis)"/>'
      +'<rect x="24" y="78" width="296" height="45" fill="var(--fig-green-fill)" stroke="#82b8ba"/>'
      +line(262,61,262,181,soft,dash,1.1)+label(36,64,'Air','start',soft)+label(36,106,'Liquid','start',soft)
      +label(35,153,'Glass','start',soft)+label(274,113,'O')
      +ray([262+86*sin(theta),123+86*cos(theta)],o,foreground)+ray(o,[X,181],gold)
      +label(262,202,'P')+point(X,181)+label(X,202,'X','middle',gold);
    if(sinLiquid<1) {
      const phi=asin(sinLiquid),a=[262-45*tan(phi),78],b=[262-90*tan(phi),123];
      const Y=b[0]-58*tan(theta);
      s+=ray(o,a)+ray(a,b)+ray(b,[Y,181])+point(Y,181)+label(Y,202,'Y','middle',ink);
      if(1.33*sinLiquid<1) {
        const psi=asin(1.33*sinLiquid);
        s+=ray(a,[a[0]-50*tan(psi),28],blue)+label(a[0]-50*tan(psi)-8,25,'Escape','end',blue);
      }
    }
    return frame(s+point(...o),
      ['The incident ray reaches O, then one part reflects toward X. Another part enters the liquid. Some escapes upward, and some returns to Y.',
       'All light reaching the liquid–air boundary reflects back. The direct reflected spot X and returning spot Y are both present.',
       'There is total internal reflection at O within the glass. Only the direct spot X remains.'][index],
      ['The route to Y crosses the liquid twice. That extra distance places Y farther from P.',
       'At this intermediate angle the upper surface reflects all the light that reaches it. The extra returning light brightens Y.',
       'The ray reflects before it can enter the liquid. The second path to the bottom has disappeared.'][index],222);
  }
  for(let i=0;i<3;i++)place('f13.1-1 f13.1-2',i,()=>drinkingGlass(i));

  function element(x,y,diverging=false) {
    const s=diverging?-1:1,dx=diverging?12:1;
    return '<path d="M'+(x-dx)+' '+(y-83)+' q'+(-s*19)+' 83 0 166 h'+2*dx+' q'+(s*19)+' -83 0 -166Z" fill="#476d88" fill-opacity=".4" stroke="var(--fig-axis)" stroke-width="1.35"/>';
  }
  function mirror(x,y,side) {
    return '<path d="M'+(x+side*9)+' '+(y-84)+' q'+(-side*18)+' 84 0 168" fill="none" stroke="var(--fig-axis)" stroke-width="4"/>';
  }
  const axis=y=>line(12,y,347,y,soft,'',1.2);
  const focus=(x,y,name='F')=>dot(x,y,2.6,foreground)+label(x,y+19,name,'middle',soft);
  const upright=(x,y,h,color=foreground)=>arrow(x,y,x,y-h,color,'',3.5);
  function realMirror(flipped) {
    const side=flipped?-1:1,x=flipped?320:40,y=114,f=85,H=53,u=251,v=f*u/(u-f),hi=-v*H/u;
    const O=[x+side*u,y-H],I=[x+side*v,y-hi],a=[x,y-H],b=[x,flipped?y:y-hi];
    const end=t=>[x+side*t,y-H+H*t/f];
    const second=t=>flipped?[x+side*t,y+H*t/u]:[x+side*t,y-hi];
    const s=axis(y)+mirror(x,y,side)+focus(x+side*f,y)+focus(x+side*2*f,y,'C')
      +ray(O,a)+ray(a,end(199))+ray(O,b,gold)+ray(b,second(196),gold)
      +upright(O[0],y,H)+upright(I[0],y,hi,mint)+label(O[0],y-H-14,'Object')
      +label(I[0]-side*36,I[1]+37,'Real image','middle',mint);
    return frame(s,'An object beyond the center of curvature forms a smaller, inverted real image between the focus and center of curvature.',
      'Real reflected rays cross in front of the mirror. Their intersection marks the tip of the inverted image.',217);
  }
  function virtualMirror() {
    const x=206,y=135,u=51,f=102,h=41;
    const O=[x-u,y-h],a=[x,y-h],b=[x,y],I=[x+f,y-2*h];
    const s=axis(y)+mirror(x,y,-1)+focus(x-f,y)
      +ray(O,a)+ray(a,[x-165,y-h+165*h/f])+ray(O,b,gold)+ray(b,[x-114,y+114*h/u],gold)
      +line(...a,...I,ink,dash)+line(...b,...I,gold,dash)
      +upright(O[0],y,h)+upright(I[0],y,2*h,mint)+label(O[0],O[1]-16,'Object')
      +label(I[0],I[1]-16,'Virtual image','middle',mint)+label(235,204,'Mirror','start',soft);
    return frame(s,'The object lies halfway from the concave mirror to the focus. Backward extensions of two reflected rays meet behind the mirror.',
      'The reflected rays spread apart. Tracing them backward gives an upright virtual image twice the object height in this example.',246);
  }
  place('f13.2-1',0,()=>realMirror(false));
  place('f13.2-2',2,virtualMirror);
  place('r13-4',0,()=>realMirror(true)+virtualMirror());
  place('f13.2-1',2,()=>{
    const p=plot([20,30,40,50,60,70,80],[0,1,2,3,4,5,6,7],'Object distance (cm)','Magnitude of magnification');
    const data=[[23,6.6],[24,5],[26,4],[30,2],[40,1.2],[50,.5],[60,.55],[70,.65],[80,.4]];
    return frame(p.axes+p.curve(20+20/7,80,x=>20/(x-20))+data.map(([x,y])=>p.pt(x,y,3.5,foreground,'var(--inset)')).join(''),
      'Approximate measured points follow a steeply falling curve that flattens toward zero at large distances.',
      'A mirror with focal length near 20 cm gives this trend. Keep the curve smooth through the scatter.');
  });

  function magnifier(far) {
    const y=125,x=175,f=83,u=far?166:49.8,h=far?42:30;
    const v=f*u/(u-f),height=-v*h/u;
    const O=[x+u,y-h],a=[x,y-h],b=[x,y],I=[x-v,y-height];
    const s=axis(y)+element(x,y)+focus(x+f,y)+focus(x-f,y)
      +ray(O,a)+ray(a,[x-164,y-h+164*h/f])+ray(O,b,gold)+ray(b,[x-164,y+164*h/u],gold)
      +(far?'':line(...a,...I,ink,dash)+line(...b,...I,gold,dash))
      +upright(O[0],y,h)+upright(I[0],y,height,mint)
      +label(O[0]+(far?-5:-6),O[1]-(far?15:31),far?'Object, 20 cm':'Object',far?'end':'middle',foreground)
      +label(I[0],I[1]+(far?22:-15),far?'Image, −20 cm':'Image, 15 cm',far?'start':'middle',mint);
    return frame(s,far?'The object on the right at twice the focal length forms an equally tall inverted image at twice the focal length to the left.':
      'Light travels from right to left. Virtual extensions cross 15 cm to the right of the converging lens.',
      far?'The rays meet on the opposite side of the lens. The image is real and the magnification is −1.':
        'The dashed extensions meet on the object side. The image appears upright and magnified.',251);
  }
  place('f13.4-3',0,()=>magnifier(false));
  place('f13.4-3',4,()=>magnifier(true));
  place('r13-1',0,()=>{
    const x=213,y=128,u=175,f=100,h=53,v=f*u/(u+f);
    const a=[x,y-h],O=[x-u,y-h],I=[x-v,y-h*v/u];
    return frame(axis(y)+element(x,y,true)+focus(x-f,y)+focus(x+f,y)
      +ray(O,a)+ray(a,[x+108,y-h-108*h/f])+line(...a,x-f,y,ink,dash)
      +ray(O,[x,y],gold)+ray([x,y],[x+112,y+112*h/u],gold)
      +upright(O[0],y,h)+upright(I[0],y,h*v/u,mint)+label(40,57,'Object')+label(I[0],y+42,'Image','middle',mint),
    'A diverging lens produces a smaller upright virtual image between its center and the focus on the object side.',
    'Extend the diverging ray back to the near focus. Its intersection with the central ray locates the image tip.',225);
  });

  function bench(mirrored,trial) {
    const lamp=mirrored?58:40,elementX=mirrored?305:200,screen=mirrored?181.5:trial?261.96:318;
    const title=mirrored?'Mirror':'Lens', y=103;
    let body=line(22,y,337,y,grid,dash)
      +dot(lamp,y-11,12,'#fec77d20',gold)+line(lamp-5,y+2,lamp+5,y+2,gold,'',4)
      +label(lamp,53,'Lamp','middle',gold)
      +line(screen,y-35,screen,y+27,foreground,'',4)+label(screen,52,'Screen')
      +label(elementX,25,title,'middle',ink)
      +(mirrored?mirror(elementX,y+15,-1):
        '<path d="M200 38Q177 103 200 168 Q223 103 200 38" fill="#315775" fill-opacity=".4" stroke="var(--fig-axis)" stroke-width="1.4"/>');
    for(let x=20;x<=340;x+=10)body+=line(x,210,x,x%50?215:221,soft,'',1);
    body+=line(20,210,340,210,soft)+label(180,241,'Meterstick','middle',soft);
    const measure=(a,b,py,txt)=>arrow(a,py,b,py)+arrow(b,py,a,py)+label((a+b)/2,py-8,txt,'middle',ink);
    if(mirrored){
      body+=measure(lamp,elementX,193,trial?'45 cm':'d_{o}')+measure(screen,elementX,155,trial?'22.5 cm':'d_{i}');
    }else{
      body+=measure(lamp,elementX,188,trial?'55 cm':'s_{o}')+measure(elementX,screen,188,trial?'21.3 cm':'s_{i}');
    }
    return frame(body,mirrored?'The lamp and screen are on the same side of a concave mirror, with the screen nearer the mirror.':
      'The lamp and the movable screen are on opposite sides of the converging lens. Both distances start at the lens.',
      mirrored?'Offset the lamp and screen slightly so incident light can pass the screen. Measure both distances from the mirror vertex.':
        'Measure from the center of the lens. Slide the screen along the bench to find the sharpest image.',253);
  }
  place('f13.2-2',0,()=>bench(true,false));
  place('f13.2-3',0,()=>bench(false,true));
  place('f13.2-3',3,()=>bench(true,true));
  place('f13.4-1',2,()=>bench(false,false));

  place('f13.3-1',0,()=>{
    const a=[206,80],b=[206-86*sqrt(.5),166];
    const shift=60*sqrt(3);
    return frame('<rect x="16" y="80" width="328" height="86" fill="var(--fig-medium)" stroke="var(--fig-axis)"/>'
      +line(a[0],13,a[0],155,soft,dash,1.3)+line(b[0],99,b[0],235,soft,dash,1.3)
      +ray([206+shift,20],a,foreground)+ray(a,[206-shift,20],gold)
      +ray(a,b)+ray(b,[b[0]-86*sqrt(.5),80],gold)+ray(b,[b[0]-shift,226])
      +label(29,34,'Air','start',soft)+label(321,129,'Glass','end',soft)+label(324,215,'Air','end',soft)
      +label(236,53,'60°')+label(175,53,'60°','middle',gold)+label(194,145,'35°','middle',ink)
      +label(119,210,'60°','middle',ink),
    'The entering ray bends toward the normal in glass. The exiting ray bends away in air. At each boundary a reflected ray leaves at the same angle as incidence.',
    'The dashed lines are surface normals. The transmitted ray emerges parallel to the incident ray, with a sideways offset.',250);
  });
  function slab() {
    return frame('<rect x="43" y="55" width="268" height="138" fill="var(--fig-medium)" stroke="var(--fig-axis)"/>'
      +line(117,16,117,214,foreground,dash,1.3)+line(225,55,225,193,soft,dash,1.3)
      +ray([38,12],[117,55],gold)+ray([117,55],[225,193])+ray([225,193],[304,236],gold)
      +point(117,55)+point(225,193)+arrow(117,174,225,174,foreground)+arrow(225,174,117,174,foreground)
      +arrow(86,55,86,193,foreground)+arrow(86,193,86,55,foreground)
      +label(171,165,'x')+label(70,129,'t')+label(136,101,'θ','middle',ink)
      +'<path d="M117 87A32 32 0 0 0 136.72 80.2" stroke="var(--text)" fill="none"/>',
    'The entry and exit points define a right triangle with vertical thickness t and horizontal offset x. The internal ray forms the hypotenuse.',
    'Measure the angle from a perpendicular to the face. The opposite side is x and the hypotenuse is the distance between the two dots.',246);
  }
  place('f13.3-4',0,slab);
  place('r13-3',0,slab);
  place('f13.3-6',0,()=>{
    const r=115,x=190,y=182;
    let s='<path d="M36 23H344V182H305A115 115 0 0 0 75 182H36Z" fill="var(--fig-medium)" stroke="var(--fig-axis)"/>'
      +label(312,45,'Glass','middle',soft)+label(238,132,'Air','middle',soft);
    for (const [h,name,dist] of [[.73,'A',86],[.19,'B',134]]){
      const initial=asin(h),final=asin(1.15*h);
      const a=[x-r*cos(initial),y-r*h];
      const origin=[a[0]-22*cos(initial),a[1]-22*h];
      s+=line(...origin,x,y,soft,dash,1.2)+ray([13,a[1]],a,foreground)+point(...a)
        +ray(a,[a[0]+dist*cos(final-initial),a[1]-dist*sin(final-initial)],ink)
        +label(a[0]+3,a[1]-12,name);
    }
    return frame(s+dot(x,y,3,foreground)+label(x,204,'Center','middle',soft),
    'Both horizontal rays enter a semicircular air space in glass. Both bend upward away from the inward-pointing radius. A bends more than B.',
    'At a greater height, a horizontal ray meets the surface at a larger angle to the radius. The drawing uses an index that transmits both rays.',217);
  });
  place('r13-2',0,()=>{
    const x=153,y=145,r=112;
    const p=(angle,l)=>[x+l*cos(angle*deg),y+l*sin(angle*deg)];
    let s='<path d="M153 33A112 112 0 0 1 153 257Z" fill="var(--fig-medium)" stroke="var(--fig-axis)" stroke-width="1.5"/>'
      +line(20,y,334,y,soft,dash,1.1)+label(81,133,'Normal','middle',soft)
      +ray(p(-73,135),[x,y],gold)+ray([x,y],p(73,r),gold)+label(212,25,'A','middle',gold)
      +label(234,252,'Reflected A','middle',gold)
      +ray(p(-23,169),[x,y],ink)+ray([x,y],p(23,r),ink)+label(321,72,'B','middle',ink)
      +label(294,207,'Reflected B','middle',ink);
    const b=asin(1.33*sin(23*deg))/deg;
    s+=ray([x,y],p(180-b,124),blue)+label(72,237,'Refracted B','middle',blue)+point(x,y);
    return frame(s,'The steep ray A reflects back into the slab with no transmitted beam. B reflects and also emerges in air below the horizontal normal.',
      'Both incoming rays follow radii. All the bending shown happens at the flat face.',275);
  });
  for(const laser of [false,true]) {
    const n=laser?1.33:1.5, t=1/n;
    place(laser?'r13-2':'f13.3-6',2,()=>{
      const p=plot(laser?[0,.2,.4,.6,.8,1]:[0,[t,'R/n_{g}'],[1,'R']],[0,.2,.4,.6,.8,1],
        laser?'Sine of incident angle':'Height h','Sine of refracted angle');
      return frame(p.axes+p.trace([[0,0],[t,1]])+p.trace([[t,0],[t,1]],gold,dash,1.4)+p.pt(t,1,3.8,gold)
        +p.tag(t-.21,.86,laser?'(0.752, 1)':'(R/n_{g}, 1)','end',gold)+p.tag((1+t)/2,.55,'No ray','middle',soft),
      'An increasing straight line from zero stops at a sine of one. Larger incidence gives no transmitted ray.',
      'Stop the line at the critical angle. A sine cannot exceed one, and beyond this point all light reflects.');
    });
  }

  place('r14-1',1,()=>{
    const wave=(n,h,c,style='')=>path(samples(0,1,t=>[30+300*t,h-27*sin(n*PI*t)],180),c,style,2);
    let s=label(30,18,'X · original frequency','start')+label(30,135,'Y · half the frequency','start')
      +line(30,63,330,63,grid)+line(30,184,330,184,grid)+wave(6,63,soft)+wave(3,184,ink)+wave(-3,184,gold,dash);
    for(let i=0;i<=6;i++)s+=point(30+50*i,63);
    for(let i=0;i<=3;i++)s+=point(30+100*i,184)+label(30+100*i,232,['0','L/3','2L/3','L'][i],'middle',soft);
    return frame(s,'The original standing wave has six loops. The second wave has three loops with nodes at the endpoints, L/3 and 2L/3.',
      'The dots mark nodes. The dashed curve shows the second string half a cycle later.',247);
  });
  place('r14-2',0,()=>{
    const b=210,d=55,air=1.5*d;
    let s='<rect x="11" y="210" width="338" height="55" fill="var(--fig-medium)"/>'+line(11,b,349,b,soft)+line(11,b+d,349,b+d,soft);
    for(let i=0;i<3;i++){
      const x=64+114*i;
      s+=label(x,18,['Incident','Air reflection','Oil reflection'][i])
        +line(x,34,x,b+d,grid,dash,1.2)+line(x-31,b,x+31,b,soft)
        +path(samples(0,d,t=>[x+17*cos(2*PI*t/d),b+t]),i===2?gold:soft,i===2?'':dash,1.8);
      if(i<2) s+=path(samples(0,2*air,t=>[x+(i?-17:17)*cos(2*PI*t/air),b-t],180),i?gold:ink)
        +arrow(x-31,i?160:70,x-31,i?70:160,i?gold:ink);
      else s+=arrow(x-31,b+42,x-31,b+14,gold);
    }
    return frame(s+label(180,286,'One wavelength across the oil film','middle',soft),
      'At the top boundary incident light has a crest and reflected light has a trough. The oil-side reflection keeps the original phase at the lower boundary.',
      'Follow the arrows for travel direction. The wave in air has a longer wavelength than the dashed reference wave in oil.',299);
  });
  place('r14-2',2,()=>{
    const n=1.33;
    const p=plot([1,[n,'n_{W}'],2],[0,[.25,'¼λ'],[.5,'½λ']],'Liquid refractive index','Minimum positive film thickness');
    const end=(x,y)=>p.pt(x,y,3.3,'var(--inset)',foreground);
    return frame(p.axes+p.curve(1,n,x=>1/(4*x))+p.curve(n,2,x=>1/(2*x),gold)
      +p.trace([[n,0],[n,.5]],soft,dash,1.4)+end(1,.25)+end(n,1/(4*n))+end(n,1/(2*n))
      +p.tag(1.15,.30,'λ / 4n','middle',ink)+p.tag(1.72,.39,'λ / 2n','middle',gold),
      'Two decreasing branches. As liquid index crosses the water index the required positive thickness jumps up by a factor of two.',
      'At an index match one reflected beam disappears. An open endpoint marks a missing two-beam interference condition.');
  });
  place('f14.4-1',2,()=>{
    const p=plot([0,[.26,'f₀'],[.52,'f₁'],[1,'']],[0,[.8,'']],'Frequency','Maximum kinetic energy');
    return frame(p.axes+p.trace([[.26,0],[1,.74]])+p.trace([[.52,0],[1,.48]],gold)
      +p.tag(.53,.47,'Original','middle',ink)+p.tag(.83,.12,'Greater φ','middle',gold),
      'A larger work function shifts the threshold to a higher frequency while leaving the slope unchanged.',
      'The slope is Planck’s constant for either metal. The starting point tells you the minimum frequency for emission.');
  });
  function levels(low,mid,high,labels) {
    const Y=e=>199-(e-low)*150/(high-low);
    let s=label(25,21,'Energy (eV)','start')+arrow(62,214,62,36,soft);
    for(const [j,e] of [low,mid,high].entries()) {
      s+=line(78,Y(e),331,Y(e),soft)+label(50,Y(e)+5,e,'end',foreground);
      if(labels)s+=label(308,Y(e)-9,'n = '+(j+1),'middle',soft);
    }
    const jump=(a,b,x,c)=>arrow(x,Y(a)+2,x,Y(b)-2,c,'',2.4)
      +label(x+9,(Y(a)+Y(b))/2+5,+(a-b).toFixed(2)+' eV','start',c);
    s+=jump(high,low,98,ink)+jump(high,mid,190,gold)+jump(mid,low,225,gold);
    return frame(s,'Three relevant energy levels at '+low+', '+mid+' and '+high+' electronvolts. A direct transition and a two-step cascade give three possible photon energies.',
      'The two gold arrows release the same total energy as the single direct transition. Each individual arrow represents one photon.',224);
  }
  place('f15.1-2',2,()=>levels(0,3.7,4.9,false));
  place('f15.1-4',0,()=>levels(-12,-3,-.75,true));
  place('f15.1-9',2,()=>frame(
    arrow(18,100,140,100,foreground)+label(77,87,'Incident photon')
      +arrow(140,100,198,54,gold)+arrow(140,100,204,146,ink)
      +line(198,54,262,100,soft,dash,1.4)+line(204,146,262,100,soft,dash,1.4)
      +line(140,100,262,100,grid,dash,1.5)+point(140,100)+point(262,100)
      +label(226,42,'Electron','middle',gold)+label(240,169,'Scattered photon','middle',ink),
    'The electron momentum points up and right. The scattered photon momentum points down and right. Their vector sum is horizontal.',
    'The incident photon has no vertical momentum. The equal and opposite vertical components of the two outgoing momenta preserve that condition.',190));
})();
