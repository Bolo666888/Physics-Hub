Feynman.add('1-45', 'lessons', [
 {
  "id": "1",
  "title": "Internal energy",
  "page": 5,
  "groups": [
   {
    "body": "<p>A simple equilibrium substance can be described in many equivalent coordinate systems. We may write <i>P=P(T,V)</i>, <i>V=V(T,P)</i>, <i>U=U(T,V)</i>, or <i>U=U(T,P)</i>, provided the selected variables identify the state in the region under study. Chapter 45 chooses temperature <i>T</i> and volume <i>V</i> as independent variables and treats pressure <i>P</i> and internal energy <i>U</i> as dependent functions. That choice is convenient for the derivation, not a claim that nature prefers one pair of coordinates.</p><p>Imagine a surface whose height is pressure and whose horizontal coordinates are <i>T</i> and <i>V</i>. A derivative with respect to temperature is not one unique slope until a path across that surface is specified. Along a constant-volume path, the slope is <i>(∂ P/∂ T)<sub>V</sub></i>. Along a path where volume changes with temperature, the observed ratio <i>dP/dT</i> contains both thermal and volume effects. The subscript is therefore part of the physical question, not decorative bookkeeping.</p><p>For a smooth function <i>f(x,y)</i>,</p><span class=\"fl-display\">df=\\left(\\frac{\\partial f}{\\partial x}\\right)_y\\,dx+\\left(\\frac{\\partial f}{\\partial y}\\right)_x\\,dy</span><p>The two terms are local linear contributions. Errors are second order in the small changes. Smoothness also gives equality of mixed derivatives,</p><span class=\"fl-display\">\\frac{\\partial^2f}{\\partial x\\partial y}=\\frac{\\partial^2f}{\\partial y\\partial x}</span><p>when the derivatives are continuous. This mathematical symmetry later becomes the engine behind Maxwell relations.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-45T-05-17.webp\" alt=\"A partial derivative specifies which independent variable is held fixed · x · y · first hold y fixed · first hold x fixed\"></button><figcaption>Constant-volume and constant-temperature paths select different slopes on one state surface.</figcaption></figure>",
    "heading": "Choosing coordinates in the thermodynamic state space",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Let <i>f(x,y)=x<sup>2</sup>+xy+3y<sup>2</sup></i>. Find both first partial derivatives at <i>(x,y)=(2,1)</i>, then estimate <i>df</i> for <i>dx=0.010</i> and <i>dy=-0.020</i>.</p><p><b>Solution.</b> Holding <i>y</i> fixed gives</p><span class=\"fl-display\">\\left(\\frac{\\partial f}{\\partial x}\\right)_y=2x+y</span><p>so its value is <i>5</i>. Holding <i>x</i> fixed gives</p><span class=\"fl-display\">\\left(\\frac{\\partial f}{\\partial y}\\right)_x=x+6y</span><p>so its value is <i>8</i>. Therefore</p><span class=\"fl-display\">df\\approx 5(0.010)+8(-0.020)=-0.110</span><p><b>Interpretation.</b> The positive change caused by increasing <i>x</i> is smaller than the negative change caused by reducing <i>y</i>. The subscripts tell us which coordinate is frozen during each slope measurement.</p><p><b>Check.</b> Direct substitution gives a change close to <i>-0.109</i>; the difference is second order in the small increments.</p>",
    "heading": "Worked Example 1 - Partial derivatives are instructions",
    "kind": "example"
   },
   {
    "body": "<p>At fixed pressure, a gas is warmed and expands. Is the observed ratio <i>dP/dT</i> equal to <i>(∂ P/∂ T)<sub>V</sub></i>?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The observed pressure change is zero because pressure is controlled, while <i>(∂ P/∂ T)<sub>V</sub></i> asks what pressure would do if volume could not change. These are different paths through the same state space.</p>"
   },
   {
    "body": "<p>With <i>T</i> and <i>V</i> independent,</p><span class=\"fl-display\">dU=\\left(\\frac{\\partial U}{\\partial T}\\right)_V\\,dT+\\left(\\frac{\\partial U}{\\partial V}\\right)_T\\,dV</span><p>The first coefficient is accessible by heating at fixed volume. Because <i>dV=0</i>, no pressure-volume work is done and the first law reduces to <i>dU=δ Q</i>. The heat capacity at constant volume is defined by <i>δ Q=C<sub>V</sub>dT</i> on that path. Hence</p><span class=\"fl-display\">\\left(\\frac{\\partial U}{\\partial T}\\right)_V=C_V</span><p>The second coefficient is subtler. It asks how internal energy changes during an isothermal volume change. One cannot set it equal to <i>-P</i>, because keeping temperature fixed generally requires heat transfer. The first law contains both that heat and the work. The second law supplies the missing heat through a reversible comparison.</p>",
    "heading": "The differential of internal energy",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Near one state the heat capacity is <span class=\"fl-inline\">C_V=24.0\\,\\mathrm{J/K}</span> and <span class=\"fl-inline\">(\\partial U/\\partial V)_T=1.50\\times10^5\\,\\mathrm{J/m^3}</span>. Estimate the energy change for <span class=\"fl-inline\">\\Delta T=2.00\\,\\mathrm K</span> and <span class=\"fl-inline\">\\Delta V=4.00\\times10^{-5}\\,\\mathrm{m^3}</span>.</p><p><b>Solution.</b> Imagine first changing temperature at fixed volume and then changing volume at fixed temperature. To first order, use both slopes evaluated at the starting state.</p><span class=\"fl-display\">\\Delta U\\approx  C_V\\Delta T+\\left(\\frac{\\partial U}{\\partial V}\\right)_T\\Delta V</span><p>The first contribution is <span class=\"fl-inline\">(24.0)(2.00)=48.0\\,\\mathrm J</span>. The volume term is <span class=\"fl-inline\">(1.50\\times10^5)(4.00\\times10^{-5})=6.00\\,\\mathrm J</span>. The volume units cancel, leaving</p><span class=\"fl-display\">\\Delta U\\approx48.0\\,\\mathrm J+6.00\\,\\mathrm J=54.0\\,\\mathrm J.</span><p>This is the estimated change of a state function. The heat supplied also depends on work along the actual path. For large steps, integrate with the changing slopes.</p>",
    "heading": "Worked Example 2 - A local internal-energy change",
    "kind": "example"
   },
   {
    "body": "<p>Consider a very small reversible Carnot cycle bounded by nearby isotherms <i>T</i> and <i>T-dT</i> and nearby adiabats. During the upper isothermal expansion the substance receives a small heat <i>δ Q<sub>T</sub></i> and expands by <i>dV</i>. The reversible engine efficiency for a small temperature difference is <i>dT/T</i>, so the net work is</p><span class=\"fl-display\">\\delta  W_{\\mathrm{cycle}}=\\delta  Q_T\\frac{dT}T</span><p>On the pressure-volume graph, the narrow loop approaches a parallelogram. Its area, also the net work, is <i>dP dV</i>. Across the nearby isotherms at fixed volume,</p><span class=\"fl-display\">dP=\\left(\\frac{\\partial P}{\\partial T}\\right)_V\\,dT</span><p>Equating the two expressions and cancelling <i>dT</i> gives</p><span class=\"fl-display\">\\delta  Q_T=T\\left(\\frac{\\partial P}{\\partial T}\\right)_V\\,dV</span><p>This is the crucial second-law result: it gives the reversible heat required for an isothermal expansion in terms of a pressure-temperature response measured at fixed volume.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-45T-08-17.webp\" alt=\"A small Carnot cycle links a state derivative to reversible work · V · P · area = dP dV = reversible work\"></button><figcaption>A narrow Carnot loop has area dP dV and links an isothermal heat input to a response slope.</figcaption></figure><p>For the isothermal step, the first law now gives</p><span class=\"fl-display\">dU=\\delta  Q_T-P\\,dV=\\left[T\\left(\\frac{\\partial P}{\\partial T}\\right)_V-P\\right]dV</span><p>Therefore the fundamental identity is</p><span class=\"fl-display\">\\left(\\frac{\\partial U}{\\partial V}\\right)_T=T\\left(\\frac{\\partial P}{\\partial T}\\right)_V-P</span><p>It joins two experiments that seem different: how pressure rises when a constrained substance is warmed, and how its internal energy changes when it expands without changing temperature. The identity is exact for an equilibrium simple compressible substance, independent of a molecular model.</p>",
    "heading": "The infinitesimal Carnot argument",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A fluid obeys <span class=\"fl-inline\">P=RT/(V-b)-a/V^2</span>, where <span class=\"fl-inline\">V</span> is molar volume and <span class=\"fl-inline\">a,b</span> are constants. Find the volume dependence of the molar internal energy <span class=\"fl-inline\">U</span>.</p><p><b>Solution.</b> In the derivative at fixed volume the attraction term is constant. Only the first pressure term changes with temperature.</p><span class=\"fl-display\">\\left(\\frac{\\partial P}{\\partial T}\\right)_V=\\frac R{V-b}</span><p>Insert that slope and the full pressure into <span class=\"fl-inline\">T(\\partial P/\\partial T)_V-P</span>.</p><span class=\"fl-display\">\\left(\\frac{\\partial U}{\\partial V}\\right)_T=\\frac{RT}{V-b}-\\left(\\frac{RT}{V-b}-\\frac a{V^2}\\right)=\\frac a{V^2}</span><p>The terms containing <span class=\"fl-inline\">b</span> cancel. Integrating with respect to volume gives <span class=\"fl-inline\">U(T,V)=g(T)-a/V</span>. The equation of state leaves the function <span class=\"fl-inline\">g(T)</span> undetermined. Calorimetry can supply its temperature dependence.</p><p>As a check, expand isothermally from <span class=\"fl-inline\">V</span> to <span class=\"fl-inline\">2V</span>. The unknown function cancels,</p><span class=\"fl-display\">U(T,2V)-U(T,V)=\\frac aV-\\frac{a}{2V}=\\frac{a}{2V}.</span><p>For positive <span class=\"fl-inline\">a</span> the energy rises as the molecules separate. When <span class=\"fl-inline\">a=0</span> it stays constant even if <span class=\"fl-inline\">b</span> is nonzero.</p>",
    "heading": "Worked Example 3 - Applying the thermodynamic identity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> One mole obeys <span class=\"fl-inline\">P=RT/(V-b)-a/V^2</span>. At <span class=\"fl-inline\">T=300\\,\\mathrm K</span> take <span class=\"fl-inline\">V=1.00\\times10^{-3}\\,\\mathrm{m^3}</span> and <span class=\"fl-inline\">b=4.00\\times10^{-5}\\,\\mathrm{m^3}</span>. Estimate the heat absorbed during a small reversible isothermal expansion of <span class=\"fl-inline\">1.00\\times10^{-6}\\,\\mathrm{m^3}</span> from the thermal pressure coefficient.</p><p><b>Solution.</b> At fixed <span class=\"fl-inline\">V</span>, the attraction term has zero temperature derivative. Use <span class=\"fl-inline\">(\\partial P/\\partial T)_V=R/(V-b)</span> in the reversible heat relation,</p><span class=\"fl-display\">\\delta  Q_T=T\\frac R{V-b}\\,dV</span><p>The initial available volume is <span class=\"fl-inline\">9.60\\times10^{-4}\\,\\mathrm{m^3}</span>. Evaluating the coefficient there gives the first-order estimate</p><span class=\"fl-display\">\\delta  Q_T=300\\frac{8.314}{9.60\\times10^{-4}}(1.00\\times10^{-6})\\ \\mathrm J=2.60\\ \\mathrm J</span><p><b>Check.</b> The exact finite-step calculation integrates the varying coefficient,</p><span class=\"fl-display\">Q_T=RT\\ln\\left(1+\\frac{\\Delta V}{V-b}\\right).</span><p>It gives <span class=\"fl-inline\">2.5968\\,\\mathrm J</span>, close to the linear estimate <span class=\"fl-inline\">2.5981\\,\\mathrm J</span>. Both slightly exceed the ideal-gas estimate <span class=\"fl-inline\">RT\\Delta V/V=2.49\\,\\mathrm J</span> because the excluded volume reduces the denominator.</p>",
    "heading": "Worked Example 4 - Heat required for a real-fluid isothermal expansion",
    "kind": "example"
   },
   {
    "body": "<p>For an ideal gas, <i>P=nRT/V</i>. What does the identity predict for <i>(∂ U/∂ V)<sub>T</sub></i>?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Since <i>T(∂ P/∂ T)<sub>V</sub>=P</i>, the two terms cancel and the derivative is zero. Ideal-gas internal energy depends on temperature but not volume.</p>"
   },
   {
    "heading": "Self-check · Where did the attraction energy go?",
    "kind": "check",
    "body": "<p>Two fluids have the same <span class=\"fl-inline\">b</span> and different positive <span class=\"fl-inline\">a</span> in <span class=\"fl-inline\">P=RT/(V-b)-a/V^2</span>. For an identical reversible isothermal expansion, they absorb the same heat. Which one does less work?</p>",
    "answer": "<p>Write <span class=\"fl-inline\">a_2&gt;a_1</span>. Fluid 2 has lower pressure throughout the isothermal expansion. Integrate the pressure difference with the convention that expansion work by the fluid is positive,</p><span class=\"fl-display\">W_2-W_1=-(a_2-a_1)\\left(\\frac1{V_1}-\\frac1{V_2}\\right)&lt;0.</span><p>The common <span class=\"fl-inline\">RT/(V-b)</span> term cancels. Since the heat absorbed is the same, the work difference stays in the fluid with the larger attraction parameter as extra internal energy. Its increase is <span class=\"fl-inline\">\\Delta U_2=a_2(1/V_1-1/V_2)</span>.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Applications",
  "page": 10,
  "groups": [
   {
    "body": "<p>The derivation did not depend on the microscopic nature of a piston. It depended on a first-law work term consisting of a generalized force times a generalized displacement. If</p><span class=\"fl-display\">dU=\\delta  Q+A\\,dB</span><p>then the pressure-volume mapping is <i>-P→ A</i> and <i>V→ B</i>. A consistent sign convention is essential because the natural signs of tension, voltage, and pressure differ according to which body is called the system.</p><p>For a stretched rubber band, let <i>F&gt;0</i> be the external tensile force and <i>L</i> its length. Work done on the band is <i>F dL</i>, so</p><span class=\"fl-display\">dU=\\delta  Q+F\\,dL</span><p>The mapped Carnot relation is</p><span class=\"fl-display\">\\delta  Q_T=-T\\left(\\frac{\\partial F}{\\partial T}\\right)_L\\,dL</span><p>Ordinary rubber at fixed length usually develops greater tension when warmed, so <i>(∂ F/∂ T)<sub>L</sub>&gt;0</i>. If it lengthens isothermally, <i>dL&gt;0</i>, the reversible heat is negative: the band releases heat. Conversely, isothermal contraction absorbs heat. Rapid stretching is nearly adiabatic; work done on the band can raise its temperature. These linked observations are different projections of one thermodynamic structure.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-45T-10-19.webp\" alt=\"Force and length form a thermodynamic work pair for a rubber band · force F · heat · work pair: force and length\"></button><figcaption>Stretching, heating at fixed length, and isothermal heat exchange form linked response experiments.</figcaption></figure>",
    "heading": "One structure, many generalized work pairs",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> At <i>T=300 K</i>, a band has <i>(∂ F/∂ T)<sub>L</sub>=0.0180 N K<sup>−1</sup></i>. It is reversibly lengthened isothermally by <i>0.0800 m</i>. Find the heat entering the band.</p><p><b>Solution.</b> Use the mapped relation:</p><span class=\"fl-display\">Q_T=-T\\left(\\frac{\\partial F}{\\partial T}\\right)_L\\Delta L=-(300)(0.0180)(0.0800)\\ \\mathrm J=-0.432\\ \\mathrm J</span><p><b>Interpretation.</b> Negative heat means <i>0.432 J</i> leaves the band. The external agent also does positive stretching work on it; the change of internal energy combines both transfers.</p><p><b>Common trap.</b> The gas formula cannot be copied without the minus sign because the generalized pressure corresponding to length is <i>-F</i>, not <i>F</i>.</p>",
    "heading": "Worked Example 5 - Rubber-band heat transfer",
    "kind": "example"
   },
   {
    "body": "<p>Let positive <span class=\"fl-inline\">dZ</span> mean charge delivered to the external circuit at voltage <span class=\"fl-inline\">E</span>. For a rigid cell with no other work, reversible changes satisfy</p><span class=\"fl-display\">dU=T\\,dS-E\\,dZ.</span><p>Form the Helmholtz free energy <span class=\"fl-inline\">A=U-TS</span>. At fixed volume its differential is <span class=\"fl-inline\">dA=-S\\,dT-E\\,dZ</span>. Equality of mixed derivatives then gives</p><span class=\"fl-display\">\\left(\\frac{\\partial S}{\\partial Z}\\right)_T=\\left(\\frac{\\partial E}{\\partial T}\\right)_Z.</span><p>This expresses the reversible heat per unit charge in terms of the temperature slope of the equilibrium voltage. Substitution in the first law gives</p><span class=\"fl-display\">\\left(\\frac{\\partial U}{\\partial Z}\\right)_T=T\\left(\\frac{\\partial E}{\\partial T}\\right)_Z-E</span><p>Keep the charge state fixed when measuring the open-circuit voltage at neighboring temperatures. A loaded voltage can include resistance and polarization losses. If the cell instead expands at fixed external pressure, <span class=\"fl-inline\">dH=T\\,dS-E\\,dZ</span> at that pressure. The analogous calculation then uses Gibbs free energy <span class=\"fl-inline\">G=H-TS</span> and gives an enthalpy change per charge.</p>",
    "heading": "Reversible electrochemical cells",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A reversible cell has <i>E=1.100 V</i> and <i>(∂ E/∂ T)<sub>Z</sub>=-4.00×10<sup>−4</sup> V K<sup>−1</sup></i> at <i>T=298 K</i>. Evaluate <i>(∂ U/∂ Z)<sub>T</sub></i> in joules per coulomb using the stated mapping.</p><p><b>Solution.</b> The reversible heat per unit charge is <span class=\"fl-inline\">T(\\partial E/\\partial T)_Z=-0.1192\\,\\mathrm{J/C}</span>. The load also receives <span class=\"fl-inline\">1.100\\,\\mathrm{J/C}</span> as electrical work. Subtracting that output gives</p><span class=\"fl-display\">\\left(\\frac{\\partial U}{\\partial Z}\\right)_T=(298)(-4.00\\times10^{-4})-1.100=-1.219\\ \\mathrm{J\\,C^{-1}}</span><p>One mole of singly charged transfers carries <span class=\"fl-inline\">F_A=96485\\,\\mathrm{C/mol}</span>. Using the unrounded value,</p><span class=\"fl-display\">(-1.2192\\,\\mathrm{J/C})F_A</span><span class=\"fl-display\">\\simeq-117.6\\,\\mathrm{kJ/mol}.</span><p>Both transfers remove energy from the discharging cell. Reversing the same reversible step reverses the energy and charge transfers.</p>",
    "heading": "Worked Example 6 - Voltage and reaction energy",
    "kind": "example"
   },
   {
    "body": "<p>Laboratory reactions are often performed at nearly constant atmospheric pressure rather than constant volume. Add the exact differential</p><span class=\"fl-display\">d(PV)=P\\,dV+V\\,dP</span><p>to the first-law expression <i>dU=δ Q-P dV</i>. Defining enthalpy</p><span class=\"fl-display\">H=U+PV</span><p>gives</p><span class=\"fl-display\">dH=\\delta  Q+V\\,dP</span><p>At constant pressure, <i>dP=0</i>, so the heat transferred in a reversible pressure-volume-only process equals the enthalpy change: <i>δ Q<sub>P</sub>=dH</i>. More generally, enthalpy remains a state function even when a process is irreversible, but identifying actual heat with <i>Δ H</i> requires the relevant constant-pressure and work assumptions.</p><p>The transformation of the fundamental identity into <i>(T,P)</i> variables is</p><span class=\"fl-display\">\\left(\\frac{\\partial H}{\\partial P}\\right)_T=V-T\\left(\\frac{\\partial V}{\\partial T}\\right)_P</span><p>This tells how enthalpy changes with pressure at fixed temperature using the thermal expansion response. For an ideal gas, <i>V=nRT/P</i>, so <i>T(∂ V/∂ T)<sub>P</sub>=V</i> and <i>(∂ H/∂ P)<sub>T</sub>=0</i>. Ideal-gas enthalpy depends only on temperature.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-45T-12-24.webp\" alt=\"Adding the differential of PV changes from volume to pressure variables · internal energy · U · boundary term · P V · enthalpy · H = U + PV · dH = heat added + V dP\"></button><figcaption>Adding the differential of PV replaces a pressure-volume work term with the natural constant-pressure form.</figcaption></figure>",
    "heading": "Enthalpy and the chemist's variables",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two moles of an ideal monatomic gas are heated at constant pressure from <i>300 K</i> to <i>350 K</i>. Find <i>Δ U</i>, boundary work, and <i>Δ H</i>.</p><p><b>Solution.</b> For a monatomic ideal gas, <i>C<sub>V</sub>=3R/2</i> and <i>C<sub>P</sub>=5R/2</i>. Thus</p><span class=\"fl-display\">\\Delta U=nC_V\\Delta T=2\\left(\\frac{3R}2\\right)(50)=1.25\\ \\mathrm{kJ}</span><p>At constant pressure, <i>W=PΔ V=nRΔ T=0.831 kJ</i>. Hence</p><span class=\"fl-display\">Q=\\Delta U+W=2.08\\ \\mathrm{kJ}=\\Delta H</span><p><b>Check.</b> <i>C<sub>P</sub>-C<sub>V</sub>=R</i>, so <i>Δ H-Δ U=nRΔ T</i>, exactly the boundary work.</p>",
    "heading": "Worked Example 7 - Enthalpy change at constant pressure",
    "kind": "example"
   },
   {
    "body": "<p>Does <i>H=U+PV</i> mean a system contains a separate physical substance called \"enthalpy\" in addition to internal energy?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Enthalpy is a useful state-function combination. It packages internal energy and the pressure-volume term so constant-pressure energy balances become simple.</p>"
   },
   {
    "body": "<p>For an ideal gas, intermolecular potential-energy changes are neglected and <i>U</i> depends only on temperature. Setting <i>(∂ U/∂ V)<sub>T</sub>=0</i> in the identity yields</p><span class=\"fl-display\">T\\left(\\frac{\\partial P}{\\partial T}\\right)_V=P</span><p>At a fixed volume this ordinary differential equation is <i>dP/P=dT/T</i>, so</p><span class=\"fl-display\">P=\\text{constant}\\times T</span><p>Kinetic theory also predicts pressure proportional to the molecular kinetic-temperature scale. Carnot reasoning defines a thermodynamic absolute-temperature scale without choosing a working substance. The identity shows that the ideal-gas scale and thermodynamic scale are proportional; choosing the same unit makes them coincide. This agreement is a nontrivial bridge between molecular mechanics and macroscopic thermodynamics.</p>",
    "heading": "Ideal gases and two absolute-temperature scales",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A constant-volume ideal-gas thermometer has pressure <i>80.0 kPa</i> at <i>240 K</i>. What pressure should it have at <i>360 K</i>?</p><p><b>Solution.</b> At fixed volume, <i>P/T</i> is constant:</p><span class=\"fl-display\">P_2=P_1\\frac{T_2}{T_1}=(80.0\\ \\mathrm{kPa})\\frac{360}{240}=120\\ \\mathrm{kPa}</span><p><b>Check.</b> A 50 percent absolute-temperature increase gives a 50 percent pressure increase. Celsius ratios would not preserve this proportionality because their zero is arbitrary.</p>",
    "heading": "Worked Example 8 - Calibrating an ideal-gas thermometer",
    "kind": "example"
   },
   {
    "heading": "Self-check · Zero voltage slope",
    "kind": "check",
    "body": "<p>An equilibrated rigid cell would deliver <span class=\"fl-inline\">1.20\\,\\mathrm J</span> per coulomb at its present state. Its open-circuit voltage is locally independent of temperature. What are the reversible heat and internal-energy changes when it delivers a small charge of <span class=\"fl-inline\">2.0\\,\\mathrm{mC}</span> isothermally?</p>",
    "answer": "<p>At this state the temperature slope of the reversible voltage vanishes, so the reversible heat transfer is zero to first order. Take <span class=\"fl-inline\">\\Delta Z&gt;0</span> as charge delivered. Electrical work leaves the cell,</p><span class=\"fl-display\">\\Delta U\\simeq Q_{\\rm rev}-E\\Delta Z=-(1.20)(0.0020)\\,\\mathrm J=-2.4\\,\\mathrm{mJ}.</span><p>The negative sign describes the cell's energy change. The external circuit receives <span class=\"fl-inline\">2.4\\,\\mathrm{mJ}</span>. A finite current can still generate heat through internal dissipation.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The Clausius-Clapeyron equation",
  "page": 14,
  "groups": [
   {
    "body": "<p>Compress a vapor slowly at fixed temperature. In the vapor region, pressure rises as volume falls. At the saturation pressure, droplets appear. Further compression converts vapor to liquid while pressure remains fixed, provided temperature remains fixed and both phases coexist in equilibrium. Once all material is liquid, a large pressure increase produces only a small volume decrease because liquids are relatively incompressible.</p><p>The flat part of the pressure–volume curve has endpoints <span class=\"fl-inline\">V_L</span> and <span class=\"fl-inline\">V_G</span> for the same amount of substance. Vaporizing from left to right at <span class=\"fl-inline\">T</span> requires latent heat <span class=\"fl-inline\">L</span>. A nearby isotherm at <span class=\"fl-inline\">T-dT</span> has a slightly lower saturation pressure.</p><p>Follow reversible adiabats from the two ends of the upper plateau down to the cooler isotherm. The entropy along each adiabat stays fixed. Its lower intersection can be slightly displaced from a saturation endpoint. These small shifts near the corners do not affect the leading area as <span class=\"fl-inline\">dT</span> tends to zero.</p><p>The leading work is the plateau width times the pressure separation. The same work equals the absorbed heat times the Carnot efficiency,</p><span class=\"fl-display\">(V_G-V_L)\\,dP=L\\frac{dT}{T}.</span><p>Divide by <span class=\"fl-inline\">dT</span> and the volume change to obtain the local Clausius–Clapeyron equation,</p><span class=\"fl-display\">\\frac{dP_{\\mathrm{sat}}}{dT}=\\frac L{T(V_G-V_L)}</span><p>Here <span class=\"fl-inline\">L</span> is the enthalpy difference for the transition. Use the same basis for heat and both volumes, such as one mole throughout. This relation uses actual phase properties and holds along the equilibrium coexistence curve wherever the volume jump is nonzero.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-45T-14-17.webp\" alt=\"Latent heat fixes the slope of a phase-coexistence curve · temperature · pressure · slope from latent heat · liquid · vapor\"></button><figcaption>Nearby coexistence plateaus form a narrow cycle whose area gives the phase-boundary slope.</figcaption></figure>",
    "heading": "A coexistence plateau on an isotherm",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> At <i>373 K</i>, take the molar latent heat of vaporization of water as <i>40.7 kJ mol<sup>−1</sup></i>, vapor molar volume as <i>30.6 L mol<sup>−1</sup></i>, and liquid molar volume as <i>0.0188 L mol<sup>−1</sup></i>. Estimate <i>dP<sub>sat</sub>/dT</i>.</p><p><b>Solution.</b> The volume difference is <i>0.03058 m<sup>3</sup> mol<sup>−1</sup></i>. Therefore</p><span class=\"fl-display\">\\frac{dP_{\\mathrm{sat}}}{dT}=\\frac{40.7\\times10^3}{(373)(0.03058)}=3.57\\times10^3\\ \\mathrm{Pa\\,K^{-1}}</span><p><b>Interpretation.</b> The positive slope means hotter liquid requires higher pressure for coexistence. The estimate agrees in scale with measured vapor-pressure changes near boiling.</p><p><b>Unit check.</b> <i>J/(K m<sup>3</sup>)=Pa/K</i>.</p>",
    "heading": "Worked Example 9 - Vapor-pressure slope for water",
    "kind": "example"
   },
   {
    "body": "<p>For vaporization well below the critical point, <i>V<sub>G</sub>&gt;&gt; V<sub>L</sub></i>. If the vapor is ideal, <i>V<sub>G</sub>≈ RT/P</i> per mole. The exact relation becomes</p><span class=\"fl-display\">\\frac1P\\frac{dP}{dT}=\\frac L{RT^2}</span><p>If <i>L</i> is treated as constant over a limited temperature range, integration gives</p><span class=\"fl-display\">\\ln\\frac{P_2}{P_1}=-\\frac LR\\left(\\frac1{T_2}-\\frac1{T_1}\\right)</span><p>or <i>P=Cexp[-L/(RT)]</i>. Plotting <i>ln P</i> against <i>1/T</i> should then give a line of slope <i>-L/R</i>. Curvature in real data signals temperature-dependent latent heat, vapor nonideality, nonnegligible liquid volume, or a changing phase regime.</p>",
    "heading": "Integrated vapor-pressure approximation",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A liquid has <i>P<sub>1</sub>=20.0 kPa</i> at <i>T<sub>1</sub>=330 K</i> and approximately constant molar latent heat <i>L=35.0 kJ mol<sup>−1</sup></i>. Estimate <i>P<sub>2</sub></i> at <i>350 K</i>.</p><p><b>Solution.</b> Compute</p><span class=\"fl-display\">\\ln\\frac{P_2}{P_1}=-\\frac{35000}{8.314}\\left(\\frac1{350}-\\frac1{330}\\right)=0.729</span><p>Thus <i>P<sub>2</sub>/P<sub>1</sub>=e<sup>0.729</sup>=2.07</i>, and</p><span class=\"fl-display\">P_2\\approx 41.5\\ \\mathrm{kPa}</span><p><b>Check.</b> Vapor pressure must rise with temperature for positive vaporization latent heat and positive volume change. The exponential sensitivity makes a moderate temperature increase produce a large pressure increase.</p>",
    "heading": "Worked Example 10 - Estimating a second vapor pressure",
    "kind": "example"
   },
   {
    "body": "<p>Why is <i>L</i> in Clausius-Clapeyron an enthalpy difference rather than simply <i>U<sub>G</sub>-U<sub>L</sub></i>?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p>Consider one mole vaporizing at fixed pressure. The gas occupies more volume and does work <span class=\"fl-inline\">P(V_G-V_L)</span> on its surroundings. The heat input must account for that work as well as the internal-energy change,</p><span class=\"fl-display\">L=U_G-U_L+P(V_G-V_L)</span><span class=\"fl-display\">=H_G-H_L.</span><p>If the volume change is small, replacing <span class=\"fl-inline\">L</span> by <span class=\"fl-inline\">\\Delta U</span> may be a useful approximation. Its error is precisely the work term.</p>"
   },
   {
    "body": "<p>The same equation applies to melting:</p><span class=\"fl-display\">\\frac{dP_{\\mathrm{melt}}}{dT}=\\frac{L_{\\mathrm{fus}}}{T(V_L-V_S)}</span><p>Because the fusion latent heat is positive, the sign is controlled by the volume change. Most substances expand on melting, so <i>V<sub>L</sub>&gt;V<sub>S</sub></i> and the slope is positive. Ice is unusual near ordinary pressure: liquid water occupies less volume than the same amount of ice, so <i>V<sub>L</sub>-V<sub>S</sub>&lt;0</i> and the melting curve slopes downward. Raising pressure then favors the denser liquid and lowers the melting temperature.</p>",
    "heading": "Melting curves and the sign of the slope",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Near <i>273 K</i>, use <i>L<sub>fus</sub>=6.01 kJ mol<sup>−1</sup></i>, <i>V<sub>L</sub>=18.0 cm<sup>3</sup> mol<sup>−1</sup></i>, and <i>V<sub>S</sub>=19.6 cm<sup>3</sup> mol<sup>−1</sup></i>. Estimate <i>dT/dP</i>.</p><p><b>Solution.</b> The liquid has the smaller molar volume. In the melting direction the difference is <span class=\"fl-inline\">18.0-19.6=-1.6\\,\\mathrm{cm^3/mol}</span>. Since <span class=\"fl-inline\">1\\,\\mathrm{cm^3}=10^{-6}\\,\\mathrm{m^3}</span>, the pressure derivative is</p><span class=\"fl-display\">\\frac{dP}{dT}=\\frac{6010}{273(-1.6\\times10^{-6})}=-1.38\\times10^7\\ \\mathrm{Pa\\,K^{-1}}</span><p>Take the reciprocal using the unrounded quotient. To find the change per megapascal, multiply the change per pascal by <span class=\"fl-inline\">10^6</span>.</p><span class=\"fl-display\">\\frac{dT}{dP}=-7.27\\times10^{-8}\\ \\mathrm{K\\,Pa^{-1}}=-0.0727\\ \\mathrm{K\\,MPa^{-1}}</span><p><b>Interpretation.</b> Raising the pressure by <span class=\"fl-inline\">10\\,\\mathrm{MPa}</span> lowers the melting temperature locally by about <span class=\"fl-inline\">0.73\\,\\mathrm K</span>. The sign agrees with pressure favoring the denser liquid. The extrapolation assumes the same two phases and nearly constant properties.</p>",
    "heading": "Worked Example 11 - The pressure dependence of ice melting",
    "kind": "example"
   },
   {
    "body": "<p>Thermodynamics provides an exact differential relation without specifying how molecules escape a liquid or rearrange in a solid. Its strength is model independence. Its limitation is that the relation alone does not supply an integration constant or the numerical values of latent heat and volumes. A microscopic theory can, when accurate, predict those quantities and explain mechanisms, but its results depend on the model and approximations. The two approaches are complementary: thermodynamics constrains every viable microscopic theory, while microscopic theory supplies constants and deeper structure.</p><p>A kinetic picture suggests an exponential scarcity of molecules energetic enough to leave a condensed phase. The internal-energy gap appears in that model, whereas the thermodynamic exponential uses latent enthalpy under the simplest constant-<i>L</i> integration. The difference is precisely the pressure-volume work term. Careful comparison prevents the common mistake of treating internal energy and enthalpy as interchangeable.</p>",
    "heading": "Thermodynamics and microscopic models",
    "major": true
   },
   {
    "body": "<p>Equilibrium radiation in a reflecting cavity has pressure</p><span class=\"fl-display\">P=\\frac U{3V}</span><p>At fixed temperature the equilibrium radiation energy density does not depend on cavity size, so <i>P</i> is a function of <i>T</i> alone. With <i>U=3PV</i>,</p><span class=\"fl-display\">\\left(\\frac{\\partial U}{\\partial V}\\right)_T=3P</span><p>Insert this into the fundamental identity:</p><span class=\"fl-display\">3P=T\\frac{dP}{dT}-P</span><p>Therefore <i>dP/P=4 dT/T</i>, and</p><span class=\"fl-display\">P\\propto T^4,\\quad \\frac UV\\propto T^4</span><p>Writing</p><span class=\"fl-display\">\\frac UV=\\frac{4\\sigma }c T^4</span><p>defines the Stefan-Boltzmann constant <i>σ</i>. Isotropic radiation escaping a small hole has outward flux <i>cu/4</i>, where <i>u=U/V</i>; hence the emitted flux is <i>σ T<sup>4</sup></i>. The factor <i>1/4</i> combines the outward-hemisphere fraction and the average directional cosine.</p><p>Thermodynamics fixes the fourth power but not <i>σ</i>. Quantum theory supplies the Planck spectrum and the dimensionless integral</p><span class=\"fl-display\">\\int_0^\\infty\\frac{x^3}{e^x-1}\\,dx=\\frac{\\pi^4}{15}</span><p>leading to</p><span class=\"fl-display\">\\sigma =\\frac{\\pi^2k^4}{60\\hbar ^3c^2}</span><p>This example cleanly displays the division of labor: general laws determine scaling; microscopic quantum constants determine magnitude.</p>",
    "heading": "Blackbody radiation as a thermodynamic substance",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two black surfaces are at <i>300 K</i> and <i>600 K</i>. Compare their emitted fluxes. Then estimate the net radiative flux from the hotter surface to large surroundings at <i>300 K</i>, using <i>σ=5.67×10<sup>−8</sup> W m<sup>−2</sup>K<sup>−4</sup></i>.</p><p><b>Solution.</b> The emitted-flux ratio is</p><span class=\"fl-display\">\\frac{j_{600}}{j_{300}}=\\left(\\frac{600}{300}\\right)^4=16</span><p>The net flux is</p><span class=\"fl-display\">j_{\\mathrm{net}}=\\sigma (600^4-300^4)=6.89\\times10^3\\ \\mathrm{W\\,m^{-2}}</span><p><b>Check.</b> Net flux vanishes when the temperatures are equal. It points from hot to cold and is less than the hotter surface's gross emission because the surroundings radiate back.</p>",
    "heading": "Worked Example 12 - Radiation scaling and flux",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Estimate the equilibrium radiation energy density at <i>1000 K</i>.</p><p><b>Solution.</b> Use <i>u=4σ T<sup>4</sup>/c</i>:</p><span class=\"fl-display\">u=\\frac{4(5.67\\times10^{-8})(1000)^4}{2.998\\times10^8}=7.57\\times10^{-4}\\ \\mathrm{J\\,m^{-3}}</span><p>The radiation pressure is <i>P=u/3=2.52×10<sup>−4</sup> Pa</i>.</p><p><b>Interpretation.</b> Radiation pressure is tiny at ordinary temperatures but becomes important in very hot stars, fusion devices, and intense optical fields because of the fourth-power dependence.</p>",
    "heading": "Worked Example 13 - Cavity energy density",
    "kind": "example"
   },
   {
    "body": "<p>Can thermodynamics alone calculate the numerical value of <i>σ</i>?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. It derives the <i>T<sup>4</sup></i> dependence but leaves the multiplicative constant undetermined. Quantum theory and the constants <i>k</i>, ℏ, and <i>c</i> fix the magnitude.</p>"
   },
   {
    "body": "<p>If the cavity volume doubles at fixed equilibrium temperature, what happens to energy density, total radiation energy, and pressure?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Energy density and pressure remain unchanged because they depend only on temperature. Total energy doubles because the same density fills twice the volume.</p>"
   },
   {
    "body": "<p>The infinitesimal Carnot cycle is the lecture's physical derivation, and it deserves to remain central. A modern route shows how the same conclusion is encoded in an exact differential. Define the Helmholtz free energy</p><span class=\"fl-display\">F=U-TS</span><p>For a reversible simple compressible system, <i>dU=T dS-P dV</i>. Taking the differential of <i>F</i> gives</p><span class=\"fl-display\">dF=-S\\,dT-P\\,dV</span><p>When <i>F</i> is written as <i>F(T,V)</i>, its coefficients are</p><span class=\"fl-display\">S=-\\left(\\frac{\\partial F}{\\partial T}\\right)_V,\\quad  P=-\\left(\\frac{\\partial F}{\\partial V}\\right)_T</span><p>Equality of mixed derivatives then implies the Maxwell relation</p><span class=\"fl-display\">\\left(\\frac{\\partial S}{\\partial V}\\right)_T=\\left(\\frac{\\partial P}{\\partial T}\\right)_V</span><p>Now differentiate <i>U=F+TS</i> with volume at fixed temperature:</p><span class=\"fl-display\">\\left(\\frac{\\partial U}{\\partial V}\\right)_T=\\left(\\frac{\\partial F}{\\partial V}\\right)_T+T\\left(\\frac{\\partial S}{\\partial V}\\right)_T=-P+T\\left(\\frac{\\partial P}{\\partial T}\\right)_V</span><p>This is exactly the Carnot result. The two derivations emphasize different lessons. The small-cycle argument connects the identity directly to engine reversibility and measurable work area. The free-energy argument shows that the relation is a consequence of the exactness of a thermodynamic potential. A strong student should be able to move between the geometric, energetic, and differential viewpoints.</p>",
    "heading": "Deriving the identity from a thermodynamic potential",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For the model fluid <i>P=RT/(V-b)-a/V<sup>2</sup></i> per mole, find <i>(∂ S/∂ V)<sub>T</sub></i>. Then find the entropy change in a reversible isothermal expansion from <i>V<sub>1</sub></i> to <i>V<sub>2</sub></i>.</p><p><b>Solution.</b> The Maxwell relation gives</p><span class=\"fl-display\">\\left(\\frac{\\partial S}{\\partial V}\\right)_T=\\left(\\frac{\\partial P}{\\partial T}\\right)_V=\\frac R{V-b}</span><p>Therefore</p><span class=\"fl-display\">\\Delta S_T=\\int_{V_1}^{V_2}\\frac{R\\,dV}{V-b}=R\\ln\\frac{V_2-b}{V_1-b}</span><p>The attraction constant <i>a</i> does not appear in this isothermal entropy difference because it has no explicit temperature dependence in the model pressure. The excluded-volume correction does appear. In the limit <i>b→0</i>, the ideal-gas expression <i>Rln(V<sub>2</sub>/V<sub>1</sub>)</i> is recovered.</p>",
    "heading": "Worked Example 14 - Entropy change from an equation of state",
    "kind": "example"
   },
   {
    "body": "<p>Thermodynamic identities become useful only when their derivatives are tied to realizable measurements. To measure <i>(∂ P/∂ T)<sub>V</sub></i>, confine a fixed amount of substance in a rigid calibrated vessel, allow equilibrium after each small temperature change, and record pressure. Corrections may be needed for vessel expansion, sensor calibration, thermal gradients, leaks, and adsorption on the walls. A fitted local slope should not be extrapolated across a phase boundary without a new model.</p><p>To test <i>(∂ U/∂ V)<sub>T</sub></i> directly is harder because internal energy is not measured by a meter. One can infer it from calorimetry and work during a carefully controlled isothermal expansion. The identity predicts the result from the easier pressure-temperature measurement. Agreement is therefore a cross-check on both the thermodynamic assumptions and the experimental corrections.</p><p>For rubber, hold length fixed while varying temperature to obtain <i>(∂ F/∂ T)<sub>L</sub></i>. In a separate quasistatic isothermal trial, measure heat during a small length change. The predicted relation compares two entirely different instruments: a force sensor and a calorimeter. Real bands exhibit hysteresis, internal friction, aging, and rate dependence. Those are sources of entropy production, so extrapolation toward zero rate is needed to estimate the reversible response.</p><p>For a cell, open-circuit voltage should be measured after electrochemical equilibration and with negligible current. Drawing current introduces resistive heating and polarization, which are not part of the reversible temperature coefficient. The experiment must also specify composition, pressure, and state of charge because voltage is a state response only after those variables are controlled.</p>",
    "heading": "Designing response-function measurements",
    "major": true
   },
   {
    "body": "<p>Why is \"perform the experiment slowly\" not by itself a guarantee of reversibility?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Slow operation can reduce finite gradients, but friction, hysteresis, electrical resistance, chemical overpotential, or leakage may still generate entropy. Reversibility requires that all driving differences and dissipative effects vanish in the limiting comparison, not merely that a clock runs slowly.</p>"
   },
   {
    "body": "<p>The safest way to translate thermodynamic formulas is to begin from an energy ledger rather than a letter-substitution trick. Pressure exerts outward work <i>P dV</i>, so the system's first law contains <i>-P dV</i>. An external tensile force does work on a band during extension, so the band's first law contains <i>+F dL</i>. A cell delivering charge to a circuit loses energy through electrical work, but whether the term is <i>+E dZ</i> or <i>-E dZ</i> depends on how positive charge transfer and reaction direction are defined. Magnetic and surface systems bring still other pairs.</p><p>A general reversible differential can be written schematically as</p><span class=\"fl-display\">dU=T\\,dS+\\sum_iA_i\\,dB_i</span><p>Each pair must be defined so <i>A<sub>i</sub> dB<sub>i</sub></i> is work done on the system in this convention. Once that differential is correct, potentials can be constructed by Legendre transformations that exchange controlled displacements for controlled forces. Enthalpy exchanges <i>V</i> for <i>P</i>; Helmholtz free energy exchanges <i>S</i> for <i>T</i>; Gibbs free energy exchanges both. The lecture's transformation into the chemist's variables is therefore one example of a broad coordinate strategy.</p>",
    "heading": "Generalized work and sign discipline",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> An insulated band is stretched quasistatically. Its length increases by <span class=\"fl-inline\">dL&gt;0</span> under an external tension <span class=\"fl-inline\">F&gt;0</span>. Someone writes <span class=\"fl-inline\">dU=-F\\,dL</span>. Which sign should appear?</p><p><b>Solution.</b> The force on the moving end points along its displacement. The surroundings do positive work on the band. With heat into the band positive, the first law reads</p><span class=\"fl-display\">dU=\\delta Q+F\\,dL=F\\,dL.</span><p>For example, if the tension rises linearly from <span class=\"fl-inline\">2</span> to <span class=\"fl-inline\">6\\,\\mathrm N</span> during a <span class=\"fl-inline\">0.050\\,\\mathrm m</span> extension, the area under the force curve is</p><span class=\"fl-display\">\\Delta U=\\tfrac12(2+6)(0.050)\\,\\mathrm J=0.20\\,\\mathrm J.</span><p>The opposite sign gives work done by the band on the pulling device.</p>",
    "heading": "Worked Example 15 - Detecting a sign error without memorization",
    "kind": "example"
   },
   {
    "body": "<p>The Clausius-Clapeyron equation can be used in several directions. Given latent heat and phase volumes, it predicts the local slope of the coexistence curve. Given a measured slope and volumes, it yields latent heat. Given vapor-pressure data and the ideal-vapor approximation, a plot of <i>ln P</i> versus <i>1/T</i> yields an effective latent heat from the slope. Each use carries different uncertainty.</p><p>Suppose pressure readings have a constant fractional calibration error. Taking a pressure ratio cancels much of a common scale factor, so the two-temperature integrated formula can be more robust than differentiating noisy data. Differentiation magnifies local noise. Conversely, fitting a long temperature interval can hide real variation of <i>L(T)</i>. A responsible analysis reports the interval, regression model, residuals, and physical assumptions.</p><p>Near the critical point, liquid and vapor densities approach one another, so <i>V<sub>G</sub>-V<sub>L</sub>→0</i> while the latent heat also tends to zero. Treating one factor as constant while the other vanishes gives misleading infinities. The simple coexistence construction must be replaced by critical scaling and careful data. At a triple point, three coexistence curves meet, but each two-phase boundary still has its own local Clapeyron slope.</p><p>For solid-solid transformations, the volume difference may be extremely small, making <i>dP/dT</i> steep. A steep curve means temperature is comparatively insensitive to pressure, not that pressure is irrelevant. Inverting a derivative also inverts its units and changes how uncertainty propagates.</p>",
    "heading": "Reading coexistence data responsibly",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> At <i>350 K</i>, a coexistence curve has slope <i>5.00×10<sup>4</sup> Pa K<sup>−1</sup></i>, and the molar volume change is <i>2.00×10<sup>−4</sup> m<sup>3</sup> mol<sup>−1</sup></i>. Estimate the molar latent heat.</p><p><b>Solution.</b> Rearrange Clapeyron:</p><span class=\"fl-display\">L=T\\Delta V\\frac{dP}{dT}</span><p>Then</p><span class=\"fl-display\">L=(350)(2.00\\times10^{-4})(5.00\\times10^4)=3.50\\times10^3\\ \\mathrm{J\\,mol^{-1}}</span><p>All three factors are positive, so the latent heat is positive for the phase direction associated with positive <i>Δ V</i>. Reversing the named transition reverses both <i>L</i> and <i>Δ V</i>, leaving the same boundary slope.</p>",
    "heading": "Worked Example 16 - Inferring latent heat from a slope",
    "kind": "example"
   },
   {
    "body": "<p>The factor <i>1/4</i> is more than a memorized correction. In isotropic radiation, half the rays travel toward a chosen wall and half away. Rays arriving at angle <i>θ</i> to the normal cross an area at a rate reduced by <i>cosθ</i>. Averaging <i>cosθ</i> over the outward hemisphere with the solid-angle weight <i>sinθ dθ dφ</i> gives a mean of <i>1/2</i> over that hemisphere. Multiplying the directional half by the projection half yields <i>1/4</i>.</p><p>Equivalently, if energy density is uniformly distributed over solid angle, the outward normal energy flux is</p><span class=\"fl-display\">j=\\frac{cu}{4\\pi}\\int_0^{2\\pi}d\\phi \\int_0^{\\pi/2}\\cos \\theta \\sin \\theta \\,d\\theta =\\frac{cu}4</span><p>This angular reasoning appears in molecular effusion as well: isotropic particle velocities do not produce a wall-crossing rate equal to density times the full mean speed. Only the outward normal component counts.</p>",
    "heading": "Why the blackbody flux contains one quarter",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A cavity at <i>1200 K</i> has a small hole of area <i>2.00 mm<sup>2</sup></i>. Neglect incoming radiation. Estimate the emitted power.</p><p><b>Solution.</b> The hole behaves approximately as a blackbody aperture:</p><span class=\"fl-display\">P_{\\mathrm{out}}=A\\sigma  T^4</span><p>With <i>A=2.00×10<sup>−6</sup> m<sup>2</sup></i>,</p><span class=\"fl-display\">P_{\\mathrm{out}}=(2.00\\times10^{-6})(5.67\\times10^{-8})(1200)^4=0.235\\ \\mathrm W</span><p>Doubling the hole area doubles power, while doubling absolute temperature multiplies power by sixteen. The hole must remain small enough that it does not significantly disturb cavity equilibrium.</p>",
    "heading": "Worked Example 17 - Small-hole power from a cavity",
    "kind": "example"
   },
   {
    "body": "<p>Imagine a sealed piston containing a condensable vapor and equipped with pressure, volume, and temperature sensors. A full investigation can unite the entire chapter. First, remain in the single-phase vapor region and measure <i>(∂ P/∂ T)<sub>V</sub></i> along several isochores. Use the fundamental identity to predict the isothermal internal-energy response. Second, cross into coexistence and map saturation pressure versus temperature. Combine the local slope with independent liquid and vapor densities to infer latent heat. Third, compare that inferred value with constant-pressure calorimetry, remembering that the measured heat is enthalpy change. Fourth, fit <i>ln P</i> versus <i>1/T</i> over successively narrower ranges to see when the constant-latent-heat approximation becomes credible.</p><p>A defensible laboratory report would state equilibrium wait times, sensor calibrations, uncertainty propagation, and how noncondensable gas contamination was excluded. It would not treat a smooth fit as proof of a microscopic mechanism. It would use thermodynamic identities as cross-checks: disagreement identifies a broken assumption, a calibration problem, or an irreversible path.</p>",
    "heading": "A synthesis investigation",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A reversible isothermal expansion has <i>P=200 kPa</i>, <i>T(∂ P/∂ T)<sub>V</sub>=260 kPa</i>, and <i>Δ V=5.00×10<sup>−5</sup> m<sup>3</sup></i>, with coefficients nearly constant. Find heat, work, and internal-energy change.</p><p><b>Solution.</b> The reversible heat predicted by the response coefficient is</p><span class=\"fl-display\">Q_T=(260\\ \\mathrm{kPa})(5.00\\times10^{-5}\\ \\mathrm m^3)=13.0\\ \\mathrm J</span><p>The work by the system is</p><span class=\"fl-display\">W=(200\\ \\mathrm{kPa})(5.00\\times10^{-5}\\ \\mathrm m^3)=10.0\\ \\mathrm J</span><p>Thus <i>Δ U=Q-W=3.0 J</i>. Independently, the identity gives</p><span class=\"fl-display\">\\Delta U=[260-200]\\ \\mathrm{kPa}(5.00\\times10^{-5}\\ \\mathrm m^3)=3.0\\ \\mathrm J</span><p>The agreement closes the response, work, and state-function routes. A mismatch would expose a sign or unit error.</p>",
    "heading": "Worked Example 18 - Closing a three-route energy check",
    "kind": "example"
   },
   {
    "heading": "Self-check · Which plateau moves farther?",
    "kind": "check",
    "body": "<p>Two fluids at the same absolute temperature have equal positive molar heats of vaporization. Fluid B has twice the molar volume jump of fluid A. For the same small increase in temperature, which saturation pressure rises farther?</p>",
    "answer": "<p>The local displacement is <span class=\"fl-inline\">\\Delta P\\simeq L\\,\\Delta T/[T(V_G-V_L)]</span>. Fluid A has half the volume jump and therefore twice the pressure increase. Both narrow cycles enclose the same leading area because they receive the same heat at the same efficiency.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 24,
  "groups": [
   {
    "body": "<p>The chapter's many examples share one logic. A state function has an exact differential. The first law relates that differential to heat and generalized work. A reversible Carnot comparison converts otherwise unknown heat into a measurable response coefficient. The result relates two cross-effects: heating under one constraint and mechanical or electrical change under another. Coordinate transformations such as <i>H=U+PV</i> then tailor the description to the experiment.</p><p>For a gas, thermal pressure coefficient and isothermal energy-volume response are linked. For rubber, temperature-dependent tension and heat during length change are linked. For a cell, temperature-dependent voltage and reaction energetics are linked. For phase coexistence, latent heat and the slope of the coexistence curve are linked. For radiation, pressure and energy density combine with the identity to determine a universal power law.</p><p>This is why thermodynamics remains useful even when microscopic motion is overwhelmingly complicated. It does not replace microscopic theory. It tells microscopic theory what it is forbidden to contradict.</p>",
    "heading": "A unified response-function viewpoint",
    "major": true
   },
   {
    "heading": "Derivation clinic: reconstructing results instead of memorizing them",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>It helps to separate the derivation into three layers. The calculus layer says that <i>U(T,V)</i> has two independent directional changes. The energy layer says that an isothermal expansion receives heat and delivers work, so neither contribution may be omitted. The reversibility layer says how much heat is required, using a tiny engine whose efficiency is fixed by absolute temperature. If any one layer is missing, the derivation fails. Calculus alone cannot identify heat; the first law alone cannot determine it; the second law without an energy ledger cannot distinguish work from stored energy.</p><p>A useful memory reconstruction begins with the dimensions. The desired derivative <i>(∂ U/∂ V)<sub>T</sub></i> has pressure units. Both terms on the right must therefore be pressures. <i>(∂ P/∂ T)<sub>V</sub></i> has pressure-per-temperature units, so it must be multiplied by <i>T</i>. The remaining mechanical term must be <i>P</i>. The ideal-gas limit fixes the relative sign because the derivative must vanish while <i>T(∂ P/∂ T)<sub>V</sub>=P</i>. This dimensional and limiting reasoning reconstructs the identity even if its exact appearance is forgotten.</p><p>The identity also distinguishes thermal pressure from total pressure. For the model <i>P=RT/(V-b)-a/V<sup>2</sup></i>, only the first term responds explicitly to temperature. Multiplying its slope by <i>T</i> recovers the repulsive or kinetic pressure. Subtracting total pressure leaves the attraction contribution <i>a/V<sup>2</sup></i>, which controls the volume dependence of internal energy. Thus a formal derivative reveals a physically meaningful separation.</p>",
    "heading": "Clinic A - Three layers in the internal-energy identity"
   },
   {
    "body": "<p>Suppose a table provides the volumetric thermal-expansion coefficient</p><span class=\"fl-display\">\\alpha =\\frac1V\\left(\\frac{\\partial V}{\\partial T}\\right)_P</span><p>and the isothermal compressibility</p><span class=\"fl-display\">\\kappa_T=-\\frac1V\\left(\\frac{\\partial V}{\\partial P}\\right)_T</span><p>The Chapter 45 identity uses <i>(∂ P/∂ T)<sub>V</sub></i>, so we need a conversion. Along a constant-volume path,</p><span class=\"fl-display\">0=dV=\\left(\\frac{\\partial V}{\\partial T}\\right)_P\\,dT+\\left(\\frac{\\partial V}{\\partial P}\\right)_T\\,dP</span><p>Therefore</p><span class=\"fl-display\">\\left(\\frac{\\partial P}{\\partial T}\\right)_V=-\\frac{(\\partial V/\\partial T)_P}{(\\partial V/\\partial P)_T}=\\frac{\\alpha }{\\kappa_T}</span><p>The fundamental relation can then be written</p><span class=\"fl-display\">\\left(\\frac{\\partial U}{\\partial V}\\right)_T=\\frac{T\\alpha }{\\kappa_T}-P</span><p>This form is experimentally valuable because expansion and compressibility data are common. It also provides a unit check: <i>α</i> has units <i>K<sup>−1</sup></i>, <i>κ<sub>T</sub></i> has units <i>Pa<sup>−1</sup></i>, so <i>Tα/κ<sub>T</sub></i> is a pressure.</p>",
    "heading": "Clinic B - Converting between derivative languages"
   },
   {
    "body": "<p><b>Problem.</b> At a state, a liquid has <i>α=8.0×10<sup>−4</sup> K<sup>−1</sup></i>, <i>κ<sub>T</sub>=5.0×10<sup>−10</sup> Pa<sup>−1</sup></i>, <i>T=300 K</i>, and <i>P=1.0×10<sup>5</sup> Pa</i>. Find <i>(∂ U/∂ V)<sub>T</sub></i>.</p><p><b>Solution.</b> The thermal-pressure term is</p><span class=\"fl-display\">\\frac{T\\alpha }{\\kappa_T}=\\frac{(300)(8.0\\times10^{-4})}{5.0\\times10^{-10}}=4.8\\times10^8\\ \\mathrm{Pa}</span><p>Thus</p><span class=\"fl-display\">\\left(\\frac{\\partial U}{\\partial V}\\right)_T=4.799\\times10^8\\ \\mathrm{J\\,m^{-3}}</span><p>to the justified precision. The ambient pressure is negligible beside the large thermal-pressure scale of this weakly compressible liquid. The large derivative does not imply a large energy change unless the volume change is also appreciable.</p>",
    "heading": "Worked Example 19 - Using tabulated expansion and compressibility",
    "kind": "example"
   },
   {
    "body": "<p>Clapeyron is safest when every difference is written as \"final phase minus initial phase.\" For melting, choose solid to liquid: <i>L=TΔ S&gt;0</i> and <i>Δ V=V<sub>L</sub>-V<sub>S</sub></i>. For vaporization, choose liquid to vapor: both <i>L</i> and <i>Δ V</i> are normally positive. If the transition direction is reversed, both numerator and denominator change sign, so the coexistence slope is unchanged. A calculation that reverses only one of them creates a false sign.</p><p>The equation has a direct stability interpretation. Along coexistence, increasing pressure favors the phase with smaller molar volume because that phase reduces the pressure-volume contribution to Gibbs energy. Increasing temperature favors the phase with larger entropy. The coexistence slope balances these tendencies. A positive slope means pressure and temperature must rise together to preserve equality of the two phase Gibbs energies; a negative slope means the phase favored by pressure is also the higher-entropy phase, as with liquid water relative to ice near ordinary conditions.</p>",
    "heading": "Clinic C - Direction conventions on a phase boundary"
   },
   {
    "body": "<p>If a transition has positive latent heat and zero volume change, does the elementary Clapeyron expression predict a finite slope?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No; the formal <i>dP/dT</i> becomes vertical or undefined because pressure has no first-order leverage through a volume difference. One must examine the actual phase behavior and higher-order effects rather than divide casually by zero.</p>"
   },
   {
    "body": "<p>Dimensional reasoning already hints at the quantum radiation constant. The energy density must be built from <i>T</i>, <i>k</i>, ℏ, and <i>c</i>. The combination <i>(kT)<sup>4</sup>/(</i>ℏ<i><sup>3</sup>c<sup>3</sup>)</i> has energy-per-volume units. What dimensional analysis cannot supply is the numerical factor. Counting electromagnetic modes and using the mean oscillator energy produces the Planck integral. The substitution <i>x=</i>ℏ<i>ω/(kT)</i> separates all temperature dependence from a universal dimensionless area. That separation is why the fourth power is exact and why the remaining number is the same for every cavity.</p><p>The integral may be evaluated by expanding <i>1/(e<sup>x</sup>-1)</i> into a sum of exponentials. Each term integrates to <i>6/n<sup>4</sup></i>, so the result is <i>6Σ<sub>n=1</sub><sup>∞</sup>n<sup>−4</sup>=π<sup>4</sup>/15</i>. This step uses mathematics and quantum mode counting beyond thermodynamics. It supplies the coefficient that the macroscopic identity deliberately leaves free.</p>",
    "heading": "Clinic D - What the Planck integral contributes"
   },
   {
    "body": "<p><b>Problem.</b> A cavity's radiation energy is <i>0.80 J</i> at temperature <i>T</i> and volume <i>V</i>. Predict the energy at temperature <i>1.50T</i> and volume <i>0.40V</i> without using <i>σ</i>.</p><p><b>Solution.</b> Since total energy satisfies <i>U ∝ VT<sup>4</sup></i>,</p><span class=\"fl-display\">\\frac{U_2}{U_1}=0.40(1.50)^4=2.025</span><p>Thus <i>U<sub>2</sub>=1.62 J</i>. The smaller volume is more than offset by the fourth-power temperature increase. This illustrates a key strength of thermodynamics: ratios and scaling predictions can be exact even when an absolute constant is unknown.</p>",
    "heading": "Worked Example 20 - Scaling without knowing the constant",
    "kind": "example"
   },
   {
    "body": "<p>When a Chapter 45 problem arrives without an obvious label, begin by classifying the requested quantity. If it is a local response, write a partial derivative with the constraint shown explicitly. If it is an endpoint state change, choose a state function and construct its total differential. If heat or work appears, draw the system boundary and use the first law. If an unknown heat must be related to a response in a reversible process, invoke the Carnot-derived identity or the appropriate Maxwell relation. If pressure is the laboratory control, consider whether enthalpy provides cleaner coordinates. If two phases coexist, use phase differences consistently and apply Clapeyron before making ideal-vapor approximations. If radiation is in equilibrium, start with <i>P=u/3</i> and distinguish energy density from outward flux.</p><p>Four audits catch most mistakes. The <b>constraint audit</b> asks whether each derivative's held-fixed variable matches the process. The <b>sign audit</b> follows energy arrows and checks phase-difference direction. The <b>dimension audit</b> converts every pressure-volume product to energy and every latent-heat ratio to pressure per kelvin. The <b>limit audit</b> tests ideal gas, zero volume change, equal temperatures, or unchanged volume. These checks are not afterthoughts; they are part of the derivation.</p><p>Consider, for example, a measured coexistence slope used to infer latent heat. The constraint audit confirms the slope follows equilibrium coexistence rather than an arbitrary heating path. The sign audit defines phase 2 minus phase 1 for both <i>L</i> and <i>Δ V</i>. The dimension audit verifies <i>TΔ V(dP/dT)</i> is energy per mole. The limit audit asks whether approaching a critical point invalidates constant-property assumptions. A number that survives all four audits is far more trustworthy than one produced by formula matching.</p><p>Finally, keep exact laws distinct from constitutive models. The first law, reversible entropy relation, thermodynamic identities, and Clapeyron equation are general within their stated equilibrium framework. The ideal-gas equation, constant latent heat, negligible condensed-phase volume, and perfect blackbody behavior are models or limits. Good solutions mark the boundary between the two. That habit is the deepest transferable knowledge in the chapter: use universal structure to organize data, then state honestly which additional approximations turn structure into a numerical prediction.</p><p>One final communication rule is equally important: attach a sentence of physical meaning to every derivative. <i>(∂ P/∂ T)<sub>V</sub></i> is not merely a symbol; it is the pressure rise per kelvin in a rigid sample near a specified state. <i>(∂ U/∂ V)<sub>T</sub></i> is the internal-energy change per added volume along an isothermal comparison. <i>dP<sub>sat</sub>/dT</i> is the slope traced while two phases remain in equilibrium. Without these sentences, it is easy to substitute a derivative measured on the wrong path. With them, the algebra becomes a compact record of an experiment.</p><p>The same discipline applies to graphs. Label axes, units, controlled variables, phase regions, and direction of traversal. A coexistence plateau belongs to one isotherm; it is not a horizontal segment on a pressure-temperature phase diagram. A narrow Carnot loop encloses work on a pressure-volume plot; its slope or perimeter is not the work. A <i>ln P</i> versus <i>1/T</i> line has negative slope for positive vaporization enthalpy. Drawing these features before calculating often reveals the correct sign and the relevant approximation.</p><p>Treat numerical precision as a physical claim. Retain guard digits during calculation, round only at the end, and do not report more significant figures than the measured response coefficients justify. When a denominator is a small difference of phase volumes, propagate its uncertainty explicitly; apparent precision can otherwise conceal a poorly determined slope or latent heat.</p>",
    "heading": "Cumulative problem-solving map",
    "major": true
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 27,
  "groups": [
   {
    "body": "<p>Use these prompts aloud or in writing. A complete response should connect equations to experimental operations.</p><ul><li>Explain why the heat on an isothermal path cannot be inferred from the first law until another relation is supplied.</li><li>Reconstruct the narrow-cycle area in both energy and geometry language.</li><li>Describe how a nonzero attraction parameter can change <i>U(V)</i> even when the ideal-gas thermal term is unchanged.</li><li>Compare the natural experimental controls for internal energy, enthalpy, Helmholtz free energy, and Gibbs free energy.</li><li>Explain how one rubber-band experiment predicts the sign of heat in another.</li><li>Distinguish a voltage measurement under load from a reversible open-circuit thermodynamic voltage.</li><li>Use a phase-volume argument to explain why pressure lowers the melting point of ice.</li><li>State exactly which parts of the vapor-pressure exponential are approximate.</li><li>Explain why the coexistence plateau ends at both sides.</li><li>Trace the logical path from photon pressure to the <i>T<sup>4</sup></i> law without invoking the Planck spectrum.</li><li>Explain why the factor <i>1/4</i> is geometric rather than a material property.</li><li>Give one example in which thermodynamics is stronger than a rough molecular model and one in which a microscopic model provides more information.</li></ul>",
    "heading": "Self-explanation prompts",
    "major": true
   },
   {
    "body": "<ul><li>1 <b>Misconception: a partial derivative is just an ordinary derivative with a fancier symbol.</b> Repair: its held-fixed subscript defines a physical experimental path.</li><li>2 <b>Misconception:</b> <i>(∂ U/∂ V)<sub>T</sub>=-P</i><b>.</b> Repair: an isothermal volume change generally exchanges heat, so both first and second laws are needed.</li><li>3 <b>Misconception: heat capacity is always</b> <i>dU/dT</i><b>.</b> Repair: <i>C<sub>V</sub>=(∂ U/∂ T)<sub>V</sub></i>; other heat capacities involve work and different constraints.</li><li>4 <b>Misconception: the ideal-gas result proves every gas has energy independent of volume.</b> Repair: attractions make real-fluid internal energy depend on separation.</li><li>5 <b>Misconception: a rubber band is merely a metal spring with a different stiffness.</b> Repair: its force can be strongly entropic and temperature dependent.</li><li>6 <b>Misconception: voltage alone is always the reaction internal energy per charge.</b> Repair: reversible heat and the voltage temperature coefficient also matter.</li><li>7 <b>Misconception: enthalpy is \"heat contained.\"</b> Repair: it is the state function <i>U+PV</i>; heat equals its change only under stated process conditions.</li><li>8 <b>Misconception: a phase-coexistence plateau means nothing changes.</b> Repair: phase fraction and volume change while pressure and temperature remain fixed.</li><li>9 <b>Misconception: latent heat is an internal-energy difference.</b> Repair: at constant pressure it is an enthalpy difference and includes <i>PΔ V</i>.</li><li>10 <b>Misconception: all melting curves slope upward.</b> Repair: the sign follows <i>V<sub>L</sub>-V<sub>S</sub></i>; water near ordinary pressure has a negative slope.</li><li>11 <b>Misconception: the integrated vapor-pressure formula is exact at all temperatures.</b> Repair: it assumes ideal vapor, negligible liquid volume, and nearly constant latent heat.</li><li>12 <b>Misconception: thermodynamics predicts every numerical constant.</b> Repair: it often predicts exact relations or scaling while leaving material or quantum constants to experiment and microscopic theory.</li><li>13 <b>Misconception: the Stefan-Boltzmann flux is</b> <i>cu</i><b>.</b> Repair: isotropic radiation gives outward flux <i>cu/4</i>.</li><li>14 <b>Misconception: Celsius can replace kelvin in ratios and logarithms.</b> Repair: absolute temperature is required in Carnot, Clausius-Clapeyron, and radiation laws.</li></ul>",
    "heading": "Common misconceptions and repairs",
    "major": true
   },
   {
    "body": "<ul><li>A function of two variables has different partial derivatives along different held-fixed paths.</li><li>For <i>U(T,V)</i>, <i>dU=C<sub>V</sub>dT+(∂ U/∂ V)<sub>T</sub> dV</i>.</li><li>An infinitesimal reversible Carnot cycle gives <i>δ Q<sub>T</sub>=T(∂ P/∂ T)<sub>V</sub>dV</i>.</li><li>Combining that result with the first law yields <i>(∂ U/∂ V)<sub>T</sub>=T(∂ P/∂ T)<sub>V</sub>-P</i>.</li><li>Generalized force-displacement pairs allow the same reasoning to describe rubber and reversible cells.</li><li>Enthalpy <i>H=U+PV</i> is natural for pressure-controlled work, with <i>dH=δ Q+VdP</i>.</li><li>The constant-pressure counterpart is <i>(∂ H/∂ P)<sub>T</sub>=V-T(∂ V/∂ T)<sub>P</sub></i>.</li><li>For an ideal gas, internal energy and enthalpy depend only on temperature, and thermodynamic and gas temperature scales coincide.</li><li>A phase-coexistence isotherm contains a constant-pressure plateau while one phase converts into another.</li><li>Clausius-Clapeyron links coexistence-curve slope to latent heat and volume change.</li><li>The approximate integrated vapor-pressure law is exponential in inverse temperature.</li><li>The sign of a melting-curve slope is controlled by the phase volume change.</li><li>For blackbody radiation, <i>P=u/3</i> and thermodynamics implies <i>u ∝ T<sup>4</sup></i>.</li><li>Quantum theory fixes the Stefan-Boltzmann constant that thermodynamics alone cannot determine.</li></ul>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">df=\\left(\\frac{\\partial f}{\\partial x}\\right)_y\\,dx+\\left(\\frac{\\partial f}{\\partial y}\\right)_x\\,dy</span>",
    "heading": "Two-variable calculus"
   },
   {
    "body": "<span class=\"fl-display\">dU=\\delta  Q-P\\,dV</span><span class=\"fl-display\">dU=C_V\\,dT+\\left(\\frac{\\partial U}{\\partial V}\\right)_T\\,dV</span>",
    "heading": "First law and internal-energy differential"
   },
   {
    "body": "<span class=\"fl-display\">\\delta  Q_T=T\\left(\\frac{\\partial P}{\\partial T}\\right)_V\\,dV</span><span class=\"fl-display\">\\left(\\frac{\\partial U}{\\partial V}\\right)_T=T\\left(\\frac{\\partial P}{\\partial T}\\right)_V-P</span>",
    "heading": "Thermodynamic identity"
   },
   {
    "body": "<span class=\"fl-display\">dU=\\delta  Q+F\\,dL,\\quad \\delta  Q_T=-T\\left(\\frac{\\partial F}{\\partial T}\\right)_L\\,dL</span>",
    "heading": "Rubber mapping"
   },
   {
    "body": "<span class=\"fl-display\">H=U+PV,\\quad  dH=\\delta  Q+V\\,dP</span><span class=\"fl-display\">\\left(\\frac{\\partial H}{\\partial P}\\right)_T=V-T\\left(\\frac{\\partial V}{\\partial T}\\right)_P</span>",
    "heading": "Enthalpy"
   },
   {
    "body": "<span class=\"fl-display\">\\frac{dP_{\\mathrm{coex}}}{dT}=\\frac L{T(V_2-V_1)}</span><span class=\"fl-display\">\\ln\\frac{P_2}{P_1}=-\\frac LR\\left(\\frac1{T_2}-\\frac1{T_1}\\right)</span>",
    "heading": "Phase coexistence"
   },
   {
    "body": "<span class=\"fl-display\">P=\\frac u3,\\quad  u=\\frac{4\\sigma }c T^4,\\quad  j=\\sigma  T^4</span><span class=\"fl-display\">\\sigma =\\frac{\\pi^2k^4}{60\\hbar ^3c^2}</span>",
    "heading": "Equilibrium radiation"
   },
   {
    "body": "<p><b>Adiabatic:</b> A process with no heat transfer across the chosen boundary.</p><p><b>Blackbody:</b> An ideal absorber and emitter whose equilibrium spectrum depends only on temperature.</p><p><b>Clausius-Clapeyron equation:</b> The exact relation between a coexistence-curve slope, latent heat, temperature, and phase volume difference.</p><p><b>Coexistence curve:</b> The set of pressure-temperature states where two phases are in equilibrium.</p><p><b>Exact differential:</b> A differential whose integral depends only on endpoints; <i>dU</i> and <i>dH</i> are examples.</p><p><b>Enthalpy:</b> The state function <i>H=U+PV</i>, useful in constant-pressure balances.</p><p><b>Generalized displacement:</b> A coordinate such as volume, length, or charge that appears in a work term.</p><p><b>Generalized force:</b> The conjugate coefficient such as pressure, tension, or voltage paired with a generalized displacement.</p><p><b>Heat capacity at constant volume:</b> <i>C<sub>V</sub>=(∂ U/∂ T)<sub>V</sub></i> for a simple compressible system.</p><p><b>Infinitesimal Carnot cycle:</b> A reversible cycle between nearby temperatures and nearby adiabats used to derive local identities.</p><p><b>Internal energy:</b> A state function collecting microscopic energy assigned to the system.</p><p><b>Isotherm:</b> A path or curve of constant temperature.</p><p><b>Latent heat:</b> Reversible heat per specified amount absorbed or released during a phase transition at coexistence; at constant pressure it is an enthalpy change.</p><p><b>Partial derivative:</b> A local rate of change with all named independent variables except one held fixed.</p><p><b>Radiation pressure:</b> Momentum-transfer pressure exerted by electromagnetic radiation; for isotropic equilibrium radiation, <i>P=u/3</i>.</p><p><b>Response coefficient:</b> A derivative measured under a specified constraint, such as <i>(∂ P/∂ T)<sub>V</sub></i>.</p><p><b>Saturation pressure:</b> The equilibrium pressure at which liquid and vapor coexist at a stated temperature.</p><p><b>State function:</b> A quantity determined by equilibrium state rather than process path.</p><p><b>Stefan-Boltzmann constant:</b> The constant <i>σ</i> in the blackbody flux law <i>j=σ T<sup>4</sup></i>.</p><p><b>Thermodynamic temperature:</b> An absolute temperature scale defined by reversible heat-engine ratios rather than a particular thermometer substance.</p>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
