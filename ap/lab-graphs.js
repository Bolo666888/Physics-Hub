'use strict';

// The coordinates come from the data tables on the actual question sheets.
// Transform the observations first, then fit in the quantities shown on the
// axes. The optional slope triangle lies on that fit, clear of the tick labels.
(() => {
  const {place,frame,plot,ink,gold,foreground,attr,number}=APSolutionFigures;
  const ticks=(a,b,step)=>Array.from({length:Math.round((b-a)/step)+1},(_,i)=>number(a+i*step,6));
  const pairs=(xs,ys)=>xs.map((x,i)=>[x,ys[i]]);
  const digits=x=>String(Number(x.toPrecision(4))).replace('-','−');
  const inverse=x=>1/x;
  const square=x=>x*x;
  function lab(id,step,xlabel,ylabel,xs,ys,data,note,origin=false) {
    place(id,step,()=>{
      const {axes,trace,pt,xmin,xmax,ymin,ymax}=plot(xs,ys,xlabel,ylabel);
      const sum=f=>data.reduce((s,[x,y])=>s+f(x,y),0);
      const x0=origin?0:sum(x=>x)/data.length;
      const y0=origin?0:sum((_,y)=>y)/data.length;
      const m=sum((x,y)=>(x-x0)*(y-y0))/sum(x=>square(x-x0));
      const b=y0-m*x0;
      const y=x=>m*x+b;
      const left=Math.max(xmin,((m>0?ymin:ymax)-b)/m);
      const right=Math.min(xmax,((m>0?ymax:ymin)-b)/m);
      const a=left+.16*(right-left), c=left+.84*(right-left);
      const triangle=trace([[a,y(a)],[c,y(a)],[c,y(c)]],gold,'stroke-dasharray="4 4" fill-opacity=".065"',1.65,gold)
        +pt(a,y(a),3.3,gold)+pt(c,y(c),3.3,gold);
      const marks=data.map(([x,v])=>'<g><title>('+digits(x)+', '+digits(v)+')</title>'+pt(x,v,3.7,foreground,'var(--inset)')+'</g>').join('');
      const body=axes+trace([[left,y(left)],[right,y(right)]],ink)+marks+'<g class="slope-triangle">'+triangle+'</g>';
      const slope=digits(m), intercept=digits(b);
      const alt=ylabel+' against '+xlabel+'. '+data.length+' observations. Best-fit slope '+slope+' and vertical intercept '+intercept+' in the labeled units.';
      const details='<details class="slope"><summary>Measure the slope</summary>'+
        '<div>Use two points on the fitted line. In the axis units, the vertical change is '+digits(y(c)-y(a))+
        ' and the horizontal change is '+digits(c-a)+'. The slope is '+digits(y(c)-y(a))+' ÷ '+digits(c-a)+' ≈ '+slope+
        '. '+(origin?'This fit passes through the origin.':'The vertical intercept is about '+intercept+'.')+'</div></details>';
      return frame(body,alt,note,240,360,details);
    });
  }

  lab('b1-53',2,'Fall time squared (s²)','Fall distance (m)',
    ticks(0,.45,.09),[0,.5,1,1.5,2,2.2],pairs([.14,.32,.46,.59,.63].map(square),[.10,.50,1.00,1.70,2.00]),
    'Each point represents one drop. Squaring the time turns the curved distance graph into a line with slope g/2.');
  lab('r1-3',2,'Time (s)','Velocity (m/s)',ticks(0,1,.2),ticks(0,6,1),
    pairs([.1,.3,.5,.7,.9],[1,1.7,3,3.7,5]),
    'The line gains about 5 m/s each second. Its slope measures the component of gravity along the incline.');
  lab('r2-3',2,'Reciprocal spring constant (m/N)','Maximum stretch (m)',
    ticks(0,.14,.02),ticks(0,.8,.2),pairs([8,10,12,15,20].map(inverse),[.74,.55,.50,.42,.27]),
    'Softer springs reach the same limiting friction force at a larger stretch. The slope is that force.');
  lab('w-3',2,'Acceleration (m/s²)','Glider and washers (kg)',ticks(0,8,2),ticks(0,3.5,.5),
    pairs([6.8,5.8,4.7,3.6,2.7],[.8,1.1,1.4,1.7,2]),
    'Extend the fit to zero acceleration. The intercept gives the mass of the whole system.');
  lab('r3-3',2,'Compression X (m)','Horizontal distance D (m)',ticks(0,.7,.1),[0,.2,.4,.6,.8,.9],
    pairs([.2,.3,.4,.5,.6],[.31,.46,.58,.73,.85]),
    'An uncompressed spring gives zero range. This fit uses that prediction as an extra constraint.',true);
  lab('r4-3',2,'Number of blocks N','Speed ratio v₂ / v₁',ticks(0,4,1),ticks(0,2.5,.5),
    [2.20,1.50,1.17,.94,.77].map((v,i)=>[i,[1.06,1.35,1.38,1.52,1.60][i]/v]),
    'Adding one block increases the speed ratio by its mass divided by the mass of cart 2.');
  lab('r5-3',2,'Average force (N)','Change in angular speed / time (rad/s²)',ticks(0,50,10),
    [0,.01,.02,.03,.04,.05,.055],[7.5,18,27,38,46.5].map((f,i)=>[f,16*Math.PI/([40,20,15,12,12][i]*[180.8,124.9,110.9,107.5,86.3][i])]),
    'Convert eight revolutions to 16π radians. Divide by the coasting time, then by the duration of the push.');
  lab('r6-3',2,'Vertical drop (m)','Speed squared (m²/s²)',ticks(0,.25,.05),ticks(0,2.5,.5),
    pairs([.04,.08,.12,.16,.2],[4.32,3.18,2.46,2.18,1.97].map(t=>square(3/t))),
    'The slope is less than 2g because some gravitational energy goes into rotation.');
  lab('b7-18',1,'Hanging mass (kg)','Period squared (s²)',ticks(0,1.5,.3),ticks(0,2.5,.5),
    pairs([.3,.6,.9,1.2],[.77,1.07,1.29,1.50].map(square)),
    'The slope of the squared-period graph is 4π²/k. A stiffer spring gives a shallower line.');
  lab('r7-3',2,'Block mass (kg)','(Amplitude / peak speed)² (10⁻⁵ s²)',ticks(0,.25,.05),ticks(0,14,2),
    pairs([.02,.05,.10,.15,.20],[.82,.61,.54,.56,.72].map((a,i)=>1e5*square(a/1000/[.1874,.0976,.0652,.0581,.0659][i]))),
    'Each vertical unit is 10⁻⁵ s². Multiply the numerical slope by 10⁻⁵ before taking its reciprocal.');
  lab('b8-1',2,'Water depth (m)','Exit speed squared (m²/s²)',ticks(0,.30,.05),ticks(0,6,1),
    pairs([.25,.20,.15,.10,.05],[2.2,2,1.8,1.4,1.1].map(square)),
    'The fitted slope is twice the measured gravitational acceleration. Use the whole trend to reduce the effect of scatter.');
  lab('r8-3',2,'Exit speed squared (m²/s²)','Gauge pressure (kPa)',ticks(0,20,4),ticks(0,8,2),
    pairs([4.4,4,3.4,2.8,1.4].map(square),[7.8,6.2,4.8,3,.8]),
    'A vertical change of 1 kPa is 1,000 Pa. Convert the slope to SI units before doubling it to find density.');

  lab('f9.2-4',1,'Temperature (K)','Gas column height (m)',[290,320,350,380,420],[1,1.1,1.2,1.3,1.4,1.55],
    pairs([300,325,355,375,405],[1.11,1.19,1.29,1.37,1.47]),
    'At constant pressure, height changes in proportion to absolute temperature. The slope is nR divided by PA.');
  lab('f9.2-15',3,'Temperature (°C)','Pressure (kPa)',ticks(0,80,20),ticks(190,260,10),
    pairs([0,20,40,60,70],[200,220,230,240,250]),
    'All five trials use 5 cm³ of gas. Holding the volume fixed lets you isolate the temperature dependence.');
  lab('f9.3-4',1,'Reciprocal thickness (m⁻¹)','Heat transfer rate (W)',[0,20,40,60,80,100,110],[0,20,40,60,80,100,110],
    pairs([.01,.02,.03,.04,.05].map(inverse),[97,53,31,27,18]),
    'A thinner slab sits farther to the right. The slope gives thermal conductivity times area times temperature difference.');
  lab('r9-3',2,'Reciprocal volume (10³ m⁻³)','Pressure (10³ Pa)',ticks(22,32,2),ticks(100,160,10),
    pairs([43.6,40,36.9,34.3,32].map(v=>1000/v),[110,120,130,140,150]),
    'Both scales have a factor of 1,000. The factors cancel in the slope, leaving nRT in joules.');
  lab('f10.1-3',2,'Plate separation (m)','Potential difference (V)',[0,.003,.006,.009,.012,.014],ticks(0,120,20),
    pairs([.002,.004,.006,.008,.010,.012],[20,33,57,75,88,115]),
    'Once isolated, the plates keep their charge. The slope of voltage against separation measures the electric field.');
  lab('f10.6-9',5,'Unknown voltage / known voltage','Known capacitance (µF)',ticks(0,12,2),ticks(0,700,100),
    pairs([3.53,3.74,3.95,4.06,4.17].map((v,i)=>v/[.91,.65,.51,.42,.36][i]),[200,300,400,500,600]),
    'The voltage ratio carries no units. A one-unit increase corresponds to the unknown capacitance in microfarads.');
  lab('r10-3',2,'Charge on B (nC)','Added force (mN)',ticks(0,160,40),[0,5,10,15,20,22],
    pairs([150,75,38,19,9.4],[20.3,10.3,5.13,2.43,1.27]),
    'The force per unit charge is the field of A at B. One mN per nC is a million N/C.');
  lab('f11.2-2',2,'External resistance (Ω)','Reciprocal current (A⁻¹)',ticks(0,70,10),ticks(0,60,10),
    pairs([10,20,30,40,50,60],[58,44,31,28,22,19].map(i=>1000/i)),
    'The positive intercept reflects internal resistance. Dividing the intercept by the slope gives that resistance.');
  lab('f11.5-6',1,'Frequency (10¹⁴ Hz)','Maximum kinetic energy (eV)',ticks(5,8,.5),ticks(0,.7,.1),
    pairs([7.50,7.06,6.67,6.32],[.65,.45,.30,.15]),
    'Follow the line down to the threshold. Lower frequencies do not eject electrons in this model.');
  lab('r11-3',2,'Total current (A)','Terminal voltage (V)',ticks(0,.4,.1),[1.14,1.17,1.20,1.23,1.27],
    [24.7,24.4,24.1,23.6,23.1].map((i,j)=>[(i+[44.2,86,159,220,329][j])/1000,50*i/1000]),
    'Draw the line back to zero current to estimate the emf. The magnitude of the slope is the internal resistance.');
  lab('r12-3',2,'Extension (m)','Magnetic force ILB (N)',ticks(0,.05,.01),ticks(0,.04,.01),
    pairs([0,.005,.015,.029,.043],[0,2,4.8,7.6,8.8].map((i,j)=>.15*i*[0,.0064,.0153,.0242,.0280][j])),
    'Two springs share the load. The slope measures their combined stiffness, twice the stiffness of one spring.');
  lab('f13.2-3',2,'1 / object distance (cm⁻¹)','1 / image distance (cm⁻¹)',ticks(0,.05,.01),ticks(0,.07,.01),
    pairs([55,45,35,30,25].map(inverse),[21.3,23.8,28.5,32.5,43].map(inverse)),
    'At the vertical intercept the object is infinitely far away. The reciprocal of this intercept gives focal length.');
  lab('f13.3-4',1,'Sine of angle in plastic','Sine of angle in air',ticks(0,.7,.1),ticks(0,1,.2),
    pairs([.19,.30,.44,.51,.55,.64],[.34,.50,.64,.77,.87,.94]),
    'A normally incident ray travels straight through. Using that zero point, the slope gives the ratio of refractive indices.',true);
  lab('f13.4-1',3,'1 / object distance (m⁻¹)','1 / image distance (m⁻¹)',ticks(0,4,1),ticks(0,4,1),
    pairs([2.5,2,1.7,1.2,.83],[.91,1.3,1.7,2,2.6]),
    'The thin-lens equation predicts a slope of −1. Either intercept estimates the reciprocal focal length.');
  lab('r13-3',2,'1 / candle distance (cm⁻¹)','1 / screen distance (cm⁻¹)',ticks(0,.12,.02),ticks(0,.12,.02),
    pairs([10.8,14,18,25,50].map(inverse),[70.5,30.2,19.9,15.6,11.4].map(inverse)),
    'When the candle approaches the focal point, the image moves far away. The vertical coordinate then approaches zero.');
  lab('r14-3',2,'Diffraction order m','Sine of angle to the central beam',ticks(0,5,1),ticks(0,1,.2),
    pairs([1,2,3,4,5],[13,22,38,51,80].map(theta=>Math.sin(theta*Math.PI/180))),
    'A step of one order changes the sine by the wavelength divided by the grating spacing.');

  // Physics C Mechanics. In the ramp and pivoted-rod experiments the
  // measurements are read from the original grids rather than a table.
  lab('rmc1-3',2,'Launch angle (°)','arcsin(gD / v₀²) (°)',
    ticks(0,30,5),ticks(0,70,10),
    pairs([2,10,18,24,30],[.335,.690,1.070,1.320,1.520].map(d=>Math.asin(9.8*d/square(4.1))*180/Math.PI)),
    'Both angles use degrees. The slope is closer to two than to one, which supports the double-angle model.');
  lab('bmc2-60',4,'sin θ','Acceleration (m/s²)',ticks(0,.5,.1),ticks(0,6,1),
    pairs([.087,.166,.25,.35,.5],[1.46,2.64,2.94,3.82,5.92]),
    'The intercept measures acceleration on level ground. The slope estimates the gravitational acceleration.');
  lab('rmc2-3',3,'Extension cubed (m³)','Force (N)',ticks(0,.15,.03),ticks(0,.4,.1),
    pairs([.197,.341,.429,.517].map(x=>x**3),[.03,.09,.21,.33]),
    'The slope gives the coefficient of the cubic term. A small intercept helps check the model.');
  lab('rmc3-3',3,'Reciprocal mass (kg⁻¹)','Final position (m)',ticks(0,20,4),ticks(0,4.5,.9),
    pairs([.05,.08,.1,.2,.35].map(inverse),[4.11,2.357,1.84,1.325,.776]),
    'The horizontal travel starts at the launcher. Its starting coordinate appears as the vertical intercept.');
  lab('rmc4-3',3,'Initial speed squared (m²/s²)','Sum of final speeds squared (m²/s²)',
    ticks(0,100,20),ticks(0,70,10),
    [[2,.47,1.68],[4,.89,3.41],[6,1.20,4.90],[8,1.62,6.38],[10,1.59,7.89]]
      .map(([v,u,w])=>[square(v),square(u)+square(w)]),
    'The carts have equal mass. The slope estimates the fraction of kinetic energy retained after impact.');
  lab('bmc5-50',3,'Rod length (m)','Speed squared (m²/s²)',ticks(0,1.5,.25),ticks(0,45,9),
    pairs([.25,.5,.75,1,1.25,1.5],[2.7,3.8,4.6,5.2,5.8,6.3].map(square)),
    'The tip moves faster on a longer rod. Divide the slope by three to estimate g.');
  lab('rmc5-3',3,'Number of spokes','Time for eight turns, squared (s²)',
    ticks(0,8,2),ticks(0,300,60),pairs([2,4,6,8],[10.8,12.9,15.2,16.5].map(square)),
    'Extrapolate to zero spokes. The intercept measures the contribution of the wheel alone.');
  lab('rmc6-3',3,'Launch offset y (m)','Angular speed (rad/s)',ticks(0,.18,.03),ticks(0,2.5,.5),
    pairs([.160,.110,.065,.015],[2.244,1.428,.924,.205]),
    'The offset changes the incoming angular momentum while the final rotational inertia stays fixed.');
  lab('bmc7-6',2,'Disk inertia (kg·m²)','Period squared (s²)',ticks(0,.10,.02),ticks(0,14,2),
    pairs([.025,.036,.049,.064,.081],[5,7.2,8.7,11.1,12.9]),
    'The rod contributes inertia even when the disk is removed. Let the fitted line cross above zero.');
  lab('bmc7-43',3,'Square root of extension (√m)','Restoring force (N)',ticks(0,.40,.08),ticks(0,18,3),
    pairs([.021,.034,.053,.075,.092,.123].map(Math.sqrt),[6,8,10,12,14,16]),
    'Taking the square root of each measured extension makes the slope equal to k.');
  lab('bmc7-57',1,'Pivot distance squared, d² (m²)','T²d (s²·m)',ticks(0,.30,.05),ticks(0,1.6,.4),
    pairs([.01,.04,.09,.16,.21,.25],[.29,.50,.75,1,1.2,1.42]),
    'These coordinates are approximate readings from the printed grid. The intercept depends on rod length.');
  lab('bmc7-73',3,'Rod length (m)','Period squared (s²)',ticks(0,2.5,.5),ticks(0,7,1),
    pairs([.5,1,1.5,2,2.5],[1.2,1.6,2,2.3,2.6].map(square)),
    'The pivot stays one third of the way along each rod. The fitted line passes close to the origin.');
  lab('rmc7-3',3,'String length (m)','Period squared (s²)',ticks(0,.5,.1),ticks(0,8,2),
    pairs([.48,.35,.2,.1,.05],[27.2,24.1,18.3,13.3,10.1].map(t=>square(t/10))),
    'Divide the time for ten oscillations by ten before squaring. The slope gives 4π² divided by local gravity.');

  // Physics C E&M. The sphere and cylinder trials supply plotted points,
  // so their coordinates are read to the precision of the printed grid.
  lab('fem8-14',0,'Inverse separation squared (m⁻²)','Balance reading (μN)',
    ticks(0,100,20),ticks(9000,13000,1000),
    pairs([7.5,25,40,59,82.5],[9200,9700,10250,11450,12750]),
    'Approximate readings from the first graph. The rightmost point is the closest approach of the two spheres.');
  lab('rem8-3',2,'Charge product Q₁Q₂ (μC²)','Separation squared (m²)',
    ticks(0,80,20),ticks(0,.24,.06),
    pairs([4*2,6*2,8*4,10*6,12*6],[.13,.20,.31,.39,.46].map(square)),
    'At fixed force, separation squared grows in proportion to the charge product. Convert μC² to C² before finding k.');
  lab('rem9-3',2,'Position x (cm)','Potential difference (V)',
    ticks(40,46,1),ticks(0,10,2),pairs([41,42,43,44,45],[9.65,7.55,6.05,3.55,2.25]),
    'These measurements keep y fixed at 52 cm. The negative slope indicates a positive x-component of electric field.');
  lab('rem10-3',3,'Reciprocal gap (m⁻¹)','Charge (nC)',
    [0,100,200,300,400,500,550],ticks(0,5,1),
    pairs([2,2.5,4,7,9.5].map(d=>1000/d),[4.13,3.54,2.00,1.14,.93]),
    'Convert each gap from millimeters to meters before taking its reciprocal. The slope is ε₀ times the overlap area and the voltage.');
  lab('bem11-6',3,'Current (A)','Potential difference (V)',
    ticks(0,.5,.1),ticks(0,125,25),pairs([.05,.10,.20,.40,.50],[12,24,50,100,120]),
    'The slope in volts per ampere estimates the filament resistance over the measured range.');
  lab('bem11-21',3,'Supply emf (V)','Cylinder voltage (V)',
    ticks(0,12,2),ticks(0,5,1),pairs([1.65,4.35,6.1,8.5,11.6],[1.08,1.50,3.20,4.13,4.98]),
    'Approximate points read from the printed grid. The slope gives the fraction of the supply voltage across the cylinder.');
  lab('bem12-80',4,'Current squared (A²)','Force per unit length (N/m)',
    ticks(0,2500,500),[...ticks(0,.005,.001),[.0055,'']],
    pairs([10,20,30,40,50].map(square),[2.2e-4,9.7e-4,1.6e-3,3.8e-3,5.0e-3]),
    'Both wires carry the same current. Plotting its square gives a slope of μ₀ divided by 2π times the separation.');
  lab('bem12-91',3,'Supply emf (V)','Magnetic field (10⁻⁵ T)',
    ticks(0,10,2),ticks(0,25,5),pairs([1.48,2.94,4.36,5.81,7.31],[4.7,10.7,13.7,20.4,24.9]),
    'Each vertical division of one unit represents 10⁻⁵ T. Convert the fitted slope to teslas per volt to calculate the resistance.');
})();
