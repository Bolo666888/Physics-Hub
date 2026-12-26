Feynman.add('1-47', 'lessons', [
 {
  "id": "1",
  "title": "Waves",
  "page": 5,
  "groups": [
   {
    "body": "<p>A harmonic oscillator changes in time at one location. A wave has both time dependence and spatial structure. A source disturbs nearby matter; interactions carry that disturbance to neighboring regions. The matter need not travel with the wave. In sound, air parcels oscillate through tiny distances while acoustic energy and phase travel across a room.</p><p>Waves occur across physics. Sound in gases is longitudinal: displacement is parallel to propagation. Elastic solids support both longitudinal and transverse waves. Water surfaces combine gravity, surface tension, and fluid motion. Seismic P and S waves reveal Earth's interior. Electromagnetic waves propagate electric and magnetic fields. Quantum matter waves describe probability amplitudes with frequency related to energy and wave number related to momentum. The governing variables differ, but phase, superposition, interference, boundaries, and dispersion recur.</p>",
    "heading": "Oscillation plus propagation",
    "major": true
   },
   {
    "body": "<p>A shape that moves right at speed <i>v</i> without changing form is</p><span class=\"fl-display\">y(x,t)=f(x-vt)</span><p>To keep the argument constant as time increases, <i>x</i> must increase at rate <i>v</i>. A left-moving shape is <i>g(x+vt)</i>. This sign test is more reliable than memorization.</p>",
    "heading": "Traveling shapes",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A pulse has the form <span class=\"fl-inline\">y(x,t)=A\\exp[-(x-vt)^2/a^2]</span> with <span class=\"fl-inline\">v=4\\,\\mathrm{m/s}</span> and <span class=\"fl-inline\">a&gt;0</span>. Find its direction, speed and center at <span class=\"fl-inline\">t=3\\,\\mathrm s</span>.</p><p><b>Solution.</b> The largest magnitude occurs where the exponent is zero. A point on either side of the center can also be tracked by keeping <span class=\"fl-inline\">x-vt</span> fixed. Over an interval <span class=\"fl-inline\">\\Delta t</span> this gives</p><span class=\"fl-display\">\\Delta x-v\\Delta t=0,\\qquad\\Delta x=v\\Delta t.</span><p>Every feature moves to the right at <span class=\"fl-inline\">4\\,\\mathrm{m/s}</span>. The center starts at zero and reaches <span class=\"fl-inline\">x_c=(4\\,\\mathrm{m/s})(3\\,\\mathrm s)=12\\,\\mathrm m</span>.</p><p><b>Check.</b> The two points where <span class=\"fl-inline\">y=A/e</span> start at <span class=\"fl-inline\">x=\\pm a</span>. They end at <span class=\"fl-inline\">12\\,\\mathrm m\\pm a</span>, still a distance <span class=\"fl-inline\">2a</span> apart.</p>",
    "heading": "Worked Example 1 - Locating a pulse",
    "kind": "example"
   },
   {
    "body": "<p>If every Fourier component travels at the same speed, a pulse retains its form. Such a medium is nondispersive over the relevant frequency range. If speed depends on frequency, components separate and the pulse distorts. The chapter initially treats nondispersive sound; later chapters examine dispersion.</p><p>In a linear medium, two solutions can occupy the same region and add:</p><span class=\"fl-display\">y=y_1+y_2</span><p>They pass through one another without permanently changing. The ability to hear several voices and instruments at once is an everyday sign of approximate acoustic linearity. Very intense sound, shocks, turbulence, or amplitude-dependent material properties introduce nonlinear effects and invalidate simple superposition.</p>",
    "heading": "Nondispersive propagation and superposition",
    "major": true
   },
   {
    "body": "<p>Two nearby frequencies alternately reinforce and cancel. Using</p><span class=\"fl-display\">\\cos \\omega _1t+\\cos \\omega _2t=2\\cos \\left(\\frac{\\omega _1-\\omega _2}2t\\right)\\cos \\left(\\frac{\\omega _1+\\omega _2}2t\\right)</span><p>the rapid oscillation occurs near the average frequency while its signed amplitude varies slowly. The audible intensity maxima occur at beat frequency</p><span class=\"fl-display\">f_{\\mathrm{beat}}=|f_1-f_2|</span><p>Reflection in a confined region can superpose opposite-traveling waves into stationary nodes and antinodes. Chapter 47 introduces these phenomena as general wave behavior; subsequent chapters develop them in detail.</p>",
    "heading": "Beats and standing patterns",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Tones of <i>440 Hz</i> and <i>443 Hz</i> are sounded together. Find the beat frequency and the time between loudness maxima.</p><p><b>Solution.</b> Each second the faster oscillation completes three more cycles than the slower one. Their relative phase advances by <span class=\"fl-inline\">2\\pi</span> each time the faster oscillation gains a cycle, bringing the two signals back into phase. Use the frequency difference for the beat rate and its reciprocal for the interval.</p><span class=\"fl-display\">f_{\\mathrm{beat}}=3\\ \\mathrm{Hz},\\quad  T_{\\mathrm{beat}}=\\frac13\\ \\mathrm s=0.333\\ \\mathrm s</span><p>The rapidly oscillating part of the sum is at the mean frequency, <span class=\"fl-inline\">441.5\\,\\mathrm{Hz}</span>. The loudness reaches a maximum three times per second. Equal amplitudes allow complete cancellation at the intervening minima.</p>",
    "heading": "Worked Example 2 - Beat frequency",
    "kind": "example"
   },
   {
    "body": "<p>Does a right-moving sound pulse carry the same air molecules across the room?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A parcel undergoes a small local displacement and returns toward equilibrium after a localized pulse. Neighboring parcels exchange momentum and energy through pressure forces. In the pulse above, following a marked parcel means keeping its equilibrium label <span class=\"fl-inline\">x</span> fixed as the value of <span class=\"fl-inline\">y(x,t)</span> rises and falls.</p><p>Two opposite waves make the distinction especially clear. Each traveling profile advances through the medium, yet some parcels in the combined standing wave remain at their equilibrium positions at all times.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-47T-07-12.webp\" alt=\"Counterpropagating waves form stationary nodes and antinodes · nodes remain fixed\"></button><figcaption>Equal opposite-traveling waves form fixed displacement nodes and antinodes in a bounded region.</figcaption></figure>"
   },
   {
    "heading": "Self-check · Which feature sets the speed?",
    "kind": "check",
    "body": "<p>Two right-going components have <span class=\"fl-inline\">f_1=500\\,\\mathrm{Hz}</span>, <span class=\"fl-inline\">f_2=510\\,\\mathrm{Hz}</span> and wave numbers <span class=\"fl-inline\">k_j=2\\pi f_j/c_s</span> with <span class=\"fl-inline\">c_s=340\\,\\mathrm{m/s}</span>. How fast do the rapid crests and the beat maxima move? How far apart are adjacent beat maxima at one instant?</p>",
    "answer": "<p>In the cosine sum, the rapid factor has phase <span class=\"fl-inline\">\\bar kx-\\bar\\omega t</span> and the signed envelope has phase <span class=\"fl-inline\">(\\Delta k\\,x-\\Delta\\omega\\,t)/2</span>. Holding each phase fixed gives</p><span class=\"fl-display\">v_{\\rm ph}=\\frac{\\bar\\omega}{\\bar k}=c_s,\\qquad</span><span class=\"fl-display\">v_{\\rm env}=\\frac{\\Delta\\omega}{\\Delta k}=c_s.</span><p>Both speeds are <span class=\"fl-inline\">340\\,\\mathrm{m/s}</span>. Each increase of <span class=\"fl-inline\">2\\pi</span> in the relative phase gives a new maximum of the envelope magnitude, so the spacing is <span class=\"fl-inline\">2\\pi/\\Delta k=c_s/\\Delta f=34\\,\\mathrm m</span>. A fixed receiver hears ten beats per second. In the close-frequency limit the envelope speed becomes <span class=\"fl-inline\">d\\omega/dk</span>.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The propagation of sound",
  "page": 7,
  "groups": [
   {
    "body": "<p>A rapidly moving source compresses nearby air before it can flow around the source. The increased pressure accelerates the next layer, producing a propagating compression and rarefaction. To model the region between source and receiver, describe displacement <i>χ(x,t)</i>, density <i>ρ(x,t)</i>, and pressure <i>P(x,t)</i>. Velocity and acceleration follow from time derivatives of displacement.</p><p>This is a continuum model. Each \"point\" represents a small volume containing many molecules, large enough for averaged pressure and density to be meaningful but small compared with the wavelength. The required scale separation is</p><span class=\"fl-display\">\\ell_{\\mathrm{mfp}}\\ll\\Delta x\\ll\\lambda</span><p>where <i>ℓ<sub>mfp</sub></i> is mean free path and <i>Δ x</i> is a possible continuum element size. If wavelength approaches mean free path, molecules stream between crests before local equilibrium is established, and the ordinary fluid wave equation acquires strong kinetic corrections and attenuation.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-47T-08-15.webp\" alt=\"Sound alternates compressions and rarefactions along its direction of travel · compression rarefaction\"></button><figcaption>Neighboring air layers compress and rarefy as pressure forces pass a longitudinal disturbance forward.</figcaption></figure>",
    "heading": "A continuum description",
    "major": true
   },
   {
    "body": "<p>At distances from a compact source that are large compared with both the wavelength and the source dimensions, a small part of a spherical wavefront is nearly planar. If transverse variation is negligible, variables depend only on <i>x</i> and <i>t</i>. This reduces the derivation to one dimension without claiming all sound is globally planar. Near sources, edges, ducts, or obstacles, three-dimensional geometry and boundary conditions matter.</p>",
    "heading": "Plane-wave approximation",
    "major": true
   },
   {
    "body": "<p>Mark two neighboring sheets of air initially at <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">x+\\Delta x</span>. If their displacements are <span class=\"fl-inline\">\\xi(x,t)</span> and <span class=\"fl-inline\">\\xi(x+\\Delta x,t)</span>, the distance between the sheets changes by about <span class=\"fl-inline\">(\\partial\\xi/\\partial x)\\Delta x</span>. A negative slope brings the sheets closer.</p><p>The mass between the sheets stays fixed. For a small fractional volume change the fractional density change has equal size and opposite sign.</p><span class=\"fl-display\">\\frac{\\delta\\rho}{\\rho_0}\\simeq-\\frac{\\partial\\xi}{\\partial x}.</span><p>A uniform displacement therefore produces no compression. A spatially varying displacement does. A pressure increase in a compressed region pushes the next sheets apart, allowing the pattern to advance while the air itself oscillates near its starting position.</p>",
    "heading": "A compression can travel farther than a molecule"
   },
   {
    "body": "<p><b>Problem.</b> Air has mean free path about <i>70 nm</i>. A <i>10 kHz</i> sound at <i>c<sub>s</sub>=343 m s<sup>−1</sup></i> has what wavelength and scale ratio <i>λ/ℓ<sub>mfp</sub></i>?</p><p><b>Solution.</b> The wave travels one wavelength in one period. Convert <span class=\"fl-inline\">10\\,\\mathrm{kHz}</span> to <span class=\"fl-inline\">10^4\\,\\mathrm{s^{-1}}</span>, then divide the propagation speed by this frequency.</p><span class=\"fl-display\">\\lambda =\\frac{c_s}f=0.0343\\ \\mathrm m</span><p>Compare this with the mean free path in the same length units.</p><span class=\"fl-display\">\\frac{\\lambda }{\\ell_{\\mathrm{mfp}}}=\\frac{0.0343}{70\\times10^{-9}}=4.9\\times10^5</span><p>A wavelength spans nearly half a million mean free paths. There is room to choose a fluid element large enough for molecular averaging and small enough to resolve the wave. This separation of scales supports the continuum description.</p>",
    "heading": "Worked Example 3 - Continuum scale check",
    "kind": "example"
   },
   {
    "body": "<p>Why does higher density at one location not simply diffuse away without oscillation?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Collisions transfer momentum to adjacent layers. Inertia carries material past equilibrium while compressibility supplies a restoring pressure force. Diffusion and viscosity attenuate the wave, but on appropriate scales inertia and elasticity support oscillation.</p>"
   },
   {
    "heading": "Worked example 3A - Spreading without absorption",
    "kind": "example",
    "body": "<p><b>Problem.</b> A compact source radiates <span class=\"fl-inline\">4\\pi\\,\\mathrm{mW}</span> uniformly in still air. Find the mean intensity at <span class=\"fl-inline\">2.0\\,\\mathrm m</span> and <span class=\"fl-inline\">6.0\\,\\mathrm m</span> in the far field. How much does the rms pressure change if no power is absorbed?</p><p><b>Solution.</b> The same power <span class=\"fl-inline\">W</span> crosses every surrounding sphere. Divide by the surface area to get</p><span class=\"fl-display\">I(r)=\\frac{W}{4\\pi r^2}.</span><p>Substitution gives <span class=\"fl-inline\">0.250\\,\\mathrm{mW/m^2}</span> at the first receiver and <span class=\"fl-inline\">0.0278\\,\\mathrm{mW/m^2}</span> at the second. Multiplying each by its sphere area recovers the emitted power.</p><p>A small region of the outgoing wave is locally nearly planar. Its intensity is proportional to the square of its rms pressure at fixed impedance. The second receiver therefore measures <span class=\"fl-inline\">\\sqrt{1/9}=1/3</span> of the first pressure.</p>"
   },
   {
    "heading": "Self-check · Removing the distance effect",
    "kind": "check",
    "body": "<p>In the same geometry the pressure amplitude falls from <span class=\"fl-inline\">90\\,\\mathrm{mPa}</span> at <span class=\"fl-inline\">2\\,\\mathrm m</span> to <span class=\"fl-inline\">24\\,\\mathrm{mPa}</span> at <span class=\"fl-inline\">6\\,\\mathrm m</span>. Does spreading alone account for the measurements? What fraction of the original power would the signals imply if the field remains spherically symmetric?</p>",
    "answer": "<p>Spreading alone predicts <span class=\"fl-inline\">90(2/6)=30\\,\\mathrm{mPa}</span>. The observed amplitude is <span class=\"fl-inline\">24/30=0.80</span> of this prediction. The power ratio at fixed impedance is</p><span class=\"fl-display\">\\frac{W_2}{W_1}=\\left(\\frac{r_2P_2}{r_1P_1}\\right)^2=0.64.</span><p>The measured field carries <span class=\"fl-inline\">64\\%</span> of the original power. Check directional changes, reflections and receiver calibration before assigning the missing power to absorption.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The wave equation",
  "page": 9,
  "groups": [
   {
    "body": "<p>The derivation needs three equations:</p><ul><li>Material displacement changes density.</li><li>Density change produces pressure change.</li><li>Pressure gradients accelerate material.</li></ul><p>Together they eliminate density and pressure, leaving one equation for displacement.</p>",
    "heading": "Three physical links",
    "major": true
   },
   {
    "body": "<p>Ordinary sound pressure is tiny compared with atmospheric pressure. A common reference amplitude in air is</p><span class=\"fl-display\">P_{\\mathrm{ref}}=20\\ \\mu\\mathrm{Pa}=2.0\\times10^{-5}\\ \\mathrm{Pa}</span><p>Sound pressure level is</p><span class=\"fl-display\">L_p=20\\log_{10}\\left(\\frac{P_{\\mathrm{rms}}}{P_{\\mathrm{ref}}}\\right)\\ \\mathrm{dB}</span><p>The factor 20 appears because intensity is proportional to squared pressure amplitude, while intensity level uses <i>10log<sub>10</sub></i> of an intensity ratio. Pressure level is not itself intensity, although in a fixed medium plane-wave pressure and intensity are closely related.</p>",
    "heading": "Acoustic pressure level",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Find the sound pressure level for <span class=\"fl-inline\">P_{\\rm rms}=2.0\\times10^{-2}\\,\\mathrm{Pa}</span> relative to <span class=\"fl-inline\">P_{\\rm ref}=2.0\\times10^{-5}\\,\\mathrm{Pa}</span>.</p><p><b>Solution.</b> Form the dimensionless ratio <span class=\"fl-inline\">P_{\\rm rms}/P_{\\rm ref}=10^3</span>. Each factor of ten in pressure gives twenty decibels, since the corresponding intensity varies as pressure squared at fixed impedance. Thus</p><span class=\"fl-display\">L_p=20\\log_{10}(10^3)=60\\ \\mathrm{dB}</span><p>Doubling the pressure adds <span class=\"fl-inline\">20\\log_{10}2\\simeq6.02\\,\\mathrm{dB}</span>, independently of the starting level.</p>",
    "heading": "Worked Example 4 - Pressure level",
    "kind": "example"
   },
   {
    "body": "<p>Near equilibrium, write <i>P=f(ρ)</i> and expand:</p><span class=\"fl-display\">P_0+P_e=f(\\rho _0)+\\left(\\frac{dP}{d\\rho }\\right)_0\\rho _e+\\cdots</span><p>Since <i>P<sub>0</sub>=f(ρ<sub>0</sub>)</i>, first order gives</p><span class=\"fl-display\">P_e=\\kappa\\rho _e,\\quad \\kappa=\\left(\\frac{dP}{d\\rho }\\right)_0</span><p>Pressure divided by density has units</p><span class=\"fl-display\">\\frac{\\mathrm{Pa}}{\\mathrm{kg\\,m^{-3}}}=\\mathrm{m^2\\,s^{-2}}</span><p>so <i>√(κ)</i> has speed units.</p>",
    "heading": "Constitutive relation: pressure from density",
    "major": true
   },
   {
    "body": "<p>Consider the material initially between <i>x</i> and <i>x+Δ x</i>, with unit cross-sectional area. Its initial mass is <i>ρ<sub>0</sub>Δ x</i>. After displacement, its endpoints are</p><span class=\"fl-display\">x+\\chi (x,t)</span><p>and</p><span class=\"fl-display\">x+\\Delta x+\\chi (x+\\Delta x,t)</span><p>Its new length is approximately</p><span class=\"fl-display\">\\Delta x\\left(1+\\frac{\\partial \\chi }{\\partial  x}\\right)</span><p>Mass conservation gives</p><span class=\"fl-display\">\\rho _0\\Delta x=\\rho \\Delta x\\left(1+\\frac{\\partial \\chi }{\\partial  x}\\right)</span><p>Using <i>ρ=ρ<sub>0</sub>+ρ<sub>e</sub></i> and neglecting the product <i>ρ<sub>e</sub>∂χ/∂ x</i>, which is second order, yields</p><span class=\"fl-display\">\\rho _e=-\\rho _0\\frac{\\partial \\chi }{\\partial  x}</span><p>Positive displacement gradient stretches a material interval, so density decreases. The sign is physically essential.</p>",
    "heading": "Mass conservation: density from displacement",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Air has <i>ρ<sub>0</sub>=1.20 kg m<sup>−3</sup></i>. At an instant, <i>∂χ/∂ x=-2.0×10<sup>−5</sup></i>. Find excess density and interpret it.</p><p><b>Solution.</b> Follow a thin slice of fixed mass and cross section. A small longitudinal strain <span class=\"fl-inline\">\\partial_x\\chi</span> changes its length by that fraction, so its density changes by the opposite fraction to first order. Thus <span class=\"fl-inline\">\\rho_e/\\rho_0\\simeq-\\partial_x\\chi</span>.</p><span class=\"fl-display\">\\rho _e=-\\rho _0\\frac{\\partial \\chi }{\\partial  x}=+2.4\\times10^{-5}\\ \\mathrm{kg\\,m^{-3}}</span><p>The negative strain shortens the slice. Its mass is packed into less space, explaining the positive excess. The fractional density change of <span class=\"fl-inline\">2.0\\times10^{-5}</span> is small enough for the linear approximation.</p>",
    "heading": "Worked Example 5 - Density from strain",
    "kind": "example"
   },
   {
    "body": "<p>For a slab of unit area and thickness <i>Δ x</i>, the pressure force from the left is <i>P(x,t)</i> toward positive <i>x</i>, while the right face contributes <i>-P(x+Δ x,t)</i>. To first order,</p><span class=\"fl-display\">F_x=-\\frac{\\partial  P_e}{\\partial  x}\\Delta x</span><p>The slab mass is <i>ρ<sub>0</sub>Δ x</i>. Newton's law gives</p><span class=\"fl-display\">\\rho _0\\frac{\\partial ^2\\chi }{\\partial  t^2}=-\\frac{\\partial  P_e}{\\partial  x}</span><p>A pressure that decreases toward positive <i>x</i> gives a positive force, matching the minus sign.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-47T-12-17.webp\" alt=\"Unequal pressure on opposite faces accelerates a longitudinal acoustic slab · higher pressure lower pressure · thin slab · density = equilibrium + excess · x x + delta x · net force and acceleration\"></button><figcaption>A displaced material slab links strain to density and opposite-face pressures to acceleration.</figcaption></figure>",
    "heading": "Newton's law: acceleration from pressure gradient",
    "major": true
   },
   {
    "body": "<p>Use <i>P<sub>e</sub>=κρ<sub>e</sub></i> and <i>ρ<sub>e</sub>=-ρ<sub>0</sub>χ<sub>x</sub></i>:</p><span class=\"fl-display\">\\rho _0\\chi _{tt}=-\\kappa\\frac{\\partial \\rho _e}{\\partial  x}=\\kappa\\rho _0\\chi _{xx}</span><p>Cancel <i>ρ<sub>0</sub></i>:</p><span class=\"fl-display\">\\frac{\\partial ^2\\chi }{\\partial  t^2}=c_s^2\\frac{\\partial ^2\\chi }{\\partial  x^2},\\quad  c_s^2=\\kappa</span><p>Equivalently,</p><span class=\"fl-display\">\\frac{\\partial ^2\\chi }{\\partial  x^2}=\\frac1{c_s^2}\\frac{\\partial ^2\\chi }{\\partial  t^2}</span><p>The equation states that local curvature of displacement produces acceleration. It is linear, homogeneous, and second order in both space and time.</p>",
    "heading": "Combining the relations",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A right-going sinusoidal displacement is <span class=\"fl-inline\">\\chi=A\\cos(kx-\\omega t)</span>. Find the pressure disturbance and its amplitude.</p><p><b>Solution.</b> A negative spatial slope compresses a parcel. Combine <span class=\"fl-inline\">\\rho_e=-\\rho_0\\chi_x</span> with <span class=\"fl-inline\">P_e=c_s^2\\rho_e</span> and differentiate at fixed time,</p><span class=\"fl-display\">P_e=-\\rho _0c_s^2\\frac{\\partial \\chi }{\\partial  x}=\\rho _0c_s^2kA\\sin (kx-\\omega  t)</span><p>Since <span class=\"fl-inline\">\\omega=c_sk</span>, the positive amplitude can be written in either form,</p><span class=\"fl-display\">P_{e,\\max}=\\rho _0c_s^2kA=\\rho _0c_s\\omega  A</span><p>The particle velocity is <span class=\"fl-inline\">u=\\chi_t=\\omega A\\sin(kx-\\omega t)</span>. Thus pressure is a quarter cycle out of phase with displacement and in phase with velocity. The latter result depends on the direction of travel.</p>",
    "heading": "Worked Example 6 - Pressure amplitude from displacement",
    "kind": "example"
   },
   {
    "body": "<p>Why was the product <i>ρ<sub>e</sub>(∂χ/∂ x)</i> neglected?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Both factors are small first-order acoustic quantities, so their product is second order. Linear acoustics keeps only terms proportional to one small amplitude.</p>"
   },
   {
    "heading": "Worked example 6A - Direction of acoustic energy flow",
    "kind": "example",
    "body": "<p><b>Problem.</b> A single plane wave in air has rms pressure <span class=\"fl-inline\">0.200\\,\\mathrm{Pa}</span>. Given <span class=\"fl-inline\">\\rho_0=1.20\\,\\mathrm{kg/m^3}</span> and <span class=\"fl-inline\">c_s=340\\,\\mathrm{m/s}</span>, find the rms particle velocity and signed mean intensity for each direction of travel.</p><p><b>Solution.</b> Write a right-going displacement as <span class=\"fl-inline\">F(x-c_st)</span>. Then <span class=\"fl-inline\">u=-c_sF'</span> and <span class=\"fl-inline\">P_e=-\\rho_0c_s^2F'</span>, so <span class=\"fl-inline\">P_e=Zu</span> with <span class=\"fl-inline\">Z=\\rho_0c_s=408\\,\\mathrm{Pa\\,s/m}</span>. For <span class=\"fl-inline\">G(x+c_st)</span> the velocity changes sign at the same strain. The left-going relation is <span class=\"fl-inline\">P_e=-Zu</span>.</p><p>The rms speed is positive in both cases,</p><span class=\"fl-display\">u_{\\rm rms}=\\frac{0.200}{408}\\,\\mathrm{m/s}\\simeq4.90\\times10^{-4}\\,\\mathrm{m/s}.</span><p>The pressure force per area times particle velocity gives the energy crossing a unit area per unit time. Take the time average,</p><span class=\"fl-display\">I_x=\\langle P_eu\\rangle=\\pm\\frac{P_{\\rm rms}^2}{Z}</span><span class=\"fl-display\">\\simeq\\pm9.80\\times10^{-5}\\,\\mathrm{W/m^2}.</span><p>The plus sign denotes rightward transport. A pressure reading alone cannot distinguish these directions.</p>"
   },
   {
    "heading": "Self-check · A pressure maximum at a wall",
    "kind": "check",
    "body": "<p>A wave like the one above reflects perfectly from a rigid wall. What rms pressure and normal velocity does a sensor at the wall measure? How much acoustic power per unit area crosses the wall?</p>",
    "answer": "<p>At a rigid wall the incident and reflected pressure waves arrive in phase, and their normal velocities cancel. Thus <span class=\"fl-inline\">P_{\\rm rms}=2(0.200\\,\\mathrm{Pa})=0.400\\,\\mathrm{Pa}</span> while <span class=\"fl-inline\">u_n=0</span> at all times. The normal intensity is</p><span class=\"fl-display\">I_n=\\langle P_e u_n\\rangle=0.</span><p>Using <span class=\"fl-inline\">P_{\\rm rms}^2/Z</span> with the total pressure would treat a standing wave as a single traveling wave. The two traveling components carry equal and opposite power.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Solutions of the wave equation",
  "page": 13,
  "groups": [
   {
    "body": "<p>Let <i>s=x-vt</i> and <i>χ=f(s)</i>. Chain rule gives</p><span class=\"fl-display\">\\chi _{xx}=f''(s),\\quad \\chi _{tt}=v^2f''(s)</span><p>The wave equation holds for any twice-differentiable shape when <i>v=c<sub>s</sub></i>. Similarly, <i>g(x+c<sub>s</sub>t)</i> moves left. The general one-dimensional solution on an unbounded uniform medium is</p><span class=\"fl-display\">\\chi (x,t)=f(x-c_st)+g(x+c_st)</span><p>Initial displacement and velocity determine the two functions.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-47T-14-17.webp\" alt=\"A function of x minus ct translates without changing shape · same shape at a later time: shifted by c times t\"></button><figcaption>A fixed argument shows f(x - c t) moving right and g(x + c t) moving left; c is the sound speed.</figcaption></figure>",
    "heading": "Right- and left-going arbitrary shapes",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Test <span class=\"fl-inline\">\\chi=A\\cos(kx-\\omega t)</span> in the sound wave equation. Find the dispersion relation for a wave with <span class=\"fl-inline\">k&gt;0</span> and <span class=\"fl-inline\">\\omega&gt;0</span>.</p><p><b>Solution.</b> Each spatial derivative brings down a factor <span class=\"fl-inline\">k</span> and each time derivative a factor <span class=\"fl-inline\">-\\omega</span>. Differentiating the cosine twice reverses the sign.</p><span class=\"fl-display\">\\chi _{xx}=-k^2\\chi ,\\quad \\chi _{tt}=-\\omega ^2\\chi</span><p>Substitute these results into <span class=\"fl-inline\">\\chi_{tt}=c_s^2\\chi_{xx}</span>. For a nontrivial wave the coefficients of the same cosine must agree at every point.</p><span class=\"fl-display\">\\omega ^2=c_s^2k^2,\\quad \\omega =c_sk</span><p>A crest has constant phase <span class=\"fl-inline\">kx-\\omega t</span>, so its speed is <span class=\"fl-inline\">\\omega/k</span>. Using <span class=\"fl-inline\">\\omega=2\\pi f</span> and <span class=\"fl-inline\">k=2\\pi/\\lambda</span> gives <span class=\"fl-inline\">c_s=f\\lambda</span>. The linear relation means that all these wavenumbers propagate at the same speed in this model.</p>",
    "heading": "Worked Example 7 - Verifying a traveling sinusoid",
    "kind": "example"
   },
   {
    "body": "<p>If <i>χ<sub>1</sub></i> and <i>χ<sub>2</sub></i> solve the wave equation, then</p><span class=\"fl-display\">\\chi =a\\chi _1+b\\chi _2</span><p>also solves it for constants <i>a,b</i>, because differentiation distributes over sums. This proof depends on the equation being linear and homogeneous. A term such as <i>χ<sup>2</sup></i> or <i>(χ<sub>x</sub>)<sup>2</sup></i> would generally generate cross terms and break simple superposition.</p>",
    "heading": "Superposition from linearity",
    "major": true
   },
   {
    "body": "<p>A traveling solution tells us how a pulse moves once we know its direction. Suppose we specify only an initial shape <span class=\"fl-inline\">F(x)</span> and zero initial velocity on an effectively infinite line. Which way should it go?</p><p>Use linearity to share the initial shape equally between two moving copies.</p><span class=\"fl-display\">\\chi(x,t)=\\tfrac12F(x-vt)+\\tfrac12F(x+vt).</span><p>At <span class=\"fl-inline\">t=0</span> the two halves add to <span class=\"fl-inline\">F(x)</span>. Differentiating with respect to time brings down <span class=\"fl-inline\">-v</span> for the first copy and <span class=\"fl-inline\">+v</span> for the second, so the initial velocities cancel at every position. Once the pulses separate, each has half the original amplitude. A single right-moving pulse would have required the initial velocity <span class=\"fl-inline\">-vF'(x)</span>.</p>",
    "heading": "Releasing a pulse from rest"
   },
   {
    "body": "<p><b>Problem.</b> Add the displacements <span class=\"fl-inline\">A\\cos(kx-\\omega t)</span> and <span class=\"fl-inline\">A\\cos(kx+\\omega t)</span> and locate the nodes.</p><p><b>Solution.</b> The waves have equal amplitudes and opposite velocities of propagation. Adding their cosines separates the spatial and temporal factors,</p><span class=\"fl-display\">\\chi =2A\\cos (kx)\\cos (\\omega  t)</span><p>The displacement vanishes for all times at <span class=\"fl-inline\">x=(2n+1)\\lambda/4</span> and has maximum amplitude at <span class=\"fl-inline\">x=n\\lambda/2</span> for integer <span class=\"fl-inline\">n</span>. Use the strain to find the pressure,</p><span class=\"fl-display\">P_e=-\\rho_0c_s^2\\chi_x</span><span class=\"fl-display\">=2\\rho_0c_s^2Ak\\sin(kx)\\cos(\\omega t).</span><p>The pressure nodes are the displacement antinodes. An ideal open end can lie at a pressure node and a rigid end at the nearest displacement node, one quarter wavelength away. Energy oscillates locally, with zero mean flux through any section.</p>",
    "heading": "Worked Example 8 - Opposite waves make a standing wave",
    "kind": "example"
   },
   {
    "body": "<p>Maxwell's equations yield wave equations for electric and magnetic field components, for example</p><span class=\"fl-display\">\\frac{\\partial ^2E_y}{\\partial  x^2}=\\frac1{c^2}\\frac{\\partial ^2E_y}{\\partial  t^2}</span><p>The mathematical structure matches sound, but the physical restoring mechanism differs. Sound needs a material medium's inertia and compressibility. Electromagnetic waves in vacuum propagate coupled fields. A shared differential equation predicts shared kinematics such as traveling solutions and superposition, not identical substance or microscopic mechanism.</p>",
    "heading": "Relation to electromagnetic waves",
    "major": true
   },
   {
    "body": "<p>If two sound pulses overlap, do they permanently alter one another?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In the linear approximation, no. Their displacements add during overlap, and afterward each continues with its original shape. Nonlinear high-amplitude waves can interact.</p>"
   },
   {
    "heading": "Worked example 8A - A partially reflecting interface",
    "kind": "example",
    "body": "<p><b>Problem.</b> A plane sound wave meets a second fluid at normal incidence. The second impedance is three times the first. What fraction of the incident pressure amplitude returns? What fraction of the incident power crosses the interface?</p><p><b>Solution.</b> At the boundary the pressures on the two sides agree. So do their normal velocities. Write <span class=\"fl-inline\">P_i,P_r,P_t</span> for signed incident, reflected and transmitted pressure amplitudes. The reflected component moves left, giving</p><span class=\"fl-display\">P_i+P_r=P_t,\\qquad\\frac{P_i-P_r}{Z_1}=\\frac{P_t}{Z_2}.</span><p>Eliminating <span class=\"fl-inline\">P_t</span> gives the pressure coefficient</p><span class=\"fl-display\">r=\\frac{P_r}{P_i}=\\frac{Z_2-Z_1}{Z_2+Z_1}=\\frac12.</span><p>The transmitted pressure is <span class=\"fl-inline\">(1+r)P_i=1.5P_i</span>. For lossless media the intensity includes the impedance of each medium. The transmitted fraction is</p><span class=\"fl-display\">\\frac{I_t}{I_i}=\\frac{Z_1}{Z_2}(1+r)^2=\\frac34.</span><p>The reflected power fraction is <span class=\"fl-inline\">r^2=1/4</span>. The sum is one even though the transmitted pressure amplitude exceeds the incident amplitude.</p>"
   },
   {
    "heading": "Self-check · Reversing the interface",
    "kind": "check",
    "body": "<p>Send the wave from the high-impedance side of the same boundary. What changes in the reflected pressure? Does the same fraction of incident power get through?</p>",
    "answer": "<p>The incident impedance is now three times the transmitted impedance. The pressure coefficients at normal incidence are</p><span class=\"fl-display\">r=\\frac{Z_t-Z_i}{Z_t+Z_i}=-\\tfrac12,\\qquad t=1+r=\\tfrac12.</span><p>A compression reflects as a rarefaction. The transmitted pressure is <span class=\"fl-inline\">P_i/2</span>. Correct for the different impedances when comparing powers,</p><span class=\"fl-display\">\\frac{I_t}{I_i}=\\frac{Z_i}{Z_t}|t|^2=3\\left(\\tfrac12\\right)^2=\\tfrac34.</span><p>The same fraction gets through in either direction. The reflected fraction is <span class=\"fl-inline\">1/4</span> in both cases, although the pressure reflection coefficient changes sign.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The speed of sound",
  "page": 15,
  "groups": [
   {
    "body": "<p>The derivation gives</p><span class=\"fl-display\">c_s^2=\\left(\\frac{dP}{d\\rho }\\right)_0</span><p>but the derivative depends on how temperature changes during compression. An isothermal derivative assumes heat flows quickly enough to keep temperature fixed. An adiabatic derivative assumes negligible heat transfer during one oscillation. Ordinary audible sound in a gas is approximately adiabatic because a compression passes before thermal conduction can equilibrate it with the neighboring rarefaction.</p><p>Newton used the isothermal response and underpredicted sound speed. Laplace supplied the adiabatic correction. The conditions are not \"slow means isothermal\" in isolation; compare the acoustic period and wavelength with thermal diffusion and collision scales.</p>",
    "heading": "The required pressure-density derivative",
    "major": true
   },
   {
    "body": "<p>For a reversible adiabatic ideal-gas change,</p><span class=\"fl-display\">P\\rho ^{-\\gamma }=\\text{constant},\\quad  P=C\\rho ^\\gamma</span><p>because density is inversely proportional to specific volume. Therefore</p><span class=\"fl-display\">\\left(\\frac{dP}{d\\rho }\\right)_S=\\gamma \\frac P{\\rho }</span><p>The speed is</p><span class=\"fl-display\">c_s=\\sqrt{\\frac{\\gamma  P}{\\rho }}=\\sqrt{\\frac{\\gamma  RT}{\\mu }}=\\sqrt{\\frac{\\gamma  kT}m}</span><p>For an ideal gas, speed depends on absolute temperature, heat-capacity ratio, and molecular mass, not independently on pressure at fixed temperature.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-47T-16-23.webp\" alt=\"Sound speed grows with stiffness and falls with inertia density · stiffness · bulk modulus B · inertia · density rho · sound speed · square root of B/rho · stiffer is faster; denser is slower\"></button><figcaption>The slope of the adiabatic pressure-density curve sets sound speed; the isothermal slope is smaller.</figcaption></figure>",
    "heading": "Ideal-gas adiabatic speed",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Estimate dry-air sound speed at <i>T=293 K</i> using <i>γ=1.40</i>, <i>R=8.314 J mol<sup>−1</sup>K<sup>−1</sup></i>, and <i>μ=0.02897 kg mol<sup>−1</sup></i>.</p><p><b>Solution.</b> A short acoustic compression is approximately adiabatic. Its pressure response gives <span class=\"fl-inline\">c_s^2=\\gamma P/\\rho</span>. For an ideal gas the ratio <span class=\"fl-inline\">P/\\rho</span> equals <span class=\"fl-inline\">RT/\\mu</span>, where <span class=\"fl-inline\">\\mu</span> is the mass per mole. Thus <span class=\"fl-inline\">c_s=\\sqrt{\\gamma RT/\\mu}</span>. Use kelvins and kilograms per mole.</p><span class=\"fl-display\">c_s=\\sqrt{\\frac{(1.40)(8.314)(293)}{0.02897}}=343\\ \\mathrm{m\\,s^{-1}}</span><p>The factor <span class=\"fl-inline\">RT/\\mu</span> has units of joules per kilogram, or speed squared. At fixed composition and constant <span class=\"fl-inline\">\\gamma</span>, the predicted speed grows as <span class=\"fl-inline\">\\sqrt T</span>.</p>",
    "heading": "Worked Example 9 - Speed in air",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For air with <i>γ=1.40</i>, compare the adiabatic and isothermal sound speeds.</p><p><b>Solution.</b> If heat escapes fast enough to keep temperature fixed, the slope of the pressure–density curve is <span class=\"fl-inline\">P/\\rho</span>. For an adiabatic compression the gas warms as well, giving a steeper slope <span class=\"fl-inline\">\\gamma P/\\rho</span>. The two speeds are the square roots of these slopes.</p><span class=\"fl-display\">\\frac{c_s}{c_T}=\\sqrt{\\gamma }=1.183</span><p>The adiabatic speed is <span class=\"fl-inline\">18.3\\%</span> above the isothermal estimate. To express the shortfall relative to the adiabatic value instead, use <span class=\"fl-inline\">1-1/\\sqrt{1.40}\\approx0.155</span>. This is why Newton’s isothermal prediction is about <span class=\"fl-inline\">15.5\\%</span> low.</p>",
    "heading": "Worked Example 10 - Isothermal versus adiabatic prediction",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At the same temperature, estimate <i>c<sub>He</sub>/c<sub>air</sub></i> using <i>γ<sub>He</sub>=5/3</i>, <i>μ<sub>He</sub>=0.00400 kg mol<sup>−1</sup></i>, <i>γ<sub>air</sub>=1.40</i>, and <i>μ<sub>air</sub>=0.02897 kg mol<sup>−1</sup></i>.</p><p><b>Solution.</b> Divide the two expressions <span class=\"fl-inline\">c_s=\\sqrt{\\gamma RT/\\mu}</span>. The temperatures are equal, so <span class=\"fl-inline\">RT</span> cancels. The speed ratio is the square root of the ratio of <span class=\"fl-inline\">\\gamma/\\mu</span> values.</p><span class=\"fl-display\">\\frac{c_{\\mathrm{He}}}{c_{\\mathrm{air}}}=\\sqrt{\\frac{(5/3)/0.00400}{1.40/0.02897}}=2.94</span><p>Helium's low molar mass dominates, making sound much faster and shifting vocal resonances when the vocal tract is filled with helium. Inhaling gases is hazardous and is not a recommended experiment.</p>",
    "heading": "Worked Example 11 - Helium versus air",
    "kind": "example"
   },
   {
    "body": "<p>Kinetic theory gives</p><span class=\"fl-display\">v_{\\mathrm{rms}}=\\sqrt{\\frac{3kT}m}</span><p>Therefore</p><span class=\"fl-display\">c_s=\\sqrt{\\frac{\\gamma }3}\\,v_{\\mathrm{rms}}</span><p>For monatomic gas <i>γ=5/3</i>, sound speed is about <i>0.745v<sub>rms</sub></i>. Sound is not a particular molecule racing from source to receiver. It is a collective momentum and pressure disturbance whose speed is of the same molecular-thermal scale.</p>",
    "heading": "Relation to molecular speed",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A monatomic ideal gas has rms molecular speed <span class=\"fl-inline\">1200\\,\\mathrm{m/s}</span>. Estimate the speed of sound.</p><p><b>Solution.</b> Kinetic theory gives <span class=\"fl-inline\">v_{\\rm rms}^2=3RT/\\mu</span>, while the adiabatic sound speed satisfies <span class=\"fl-inline\">c_s^2=\\gamma RT/\\mu</span>. Dividing eliminates both the unknown temperature and the molar mass. For <span class=\"fl-inline\">\\gamma=5/3</span>, the ratio of squared speeds is <span class=\"fl-inline\">5/9</span>.</p><span class=\"fl-display\">c_s=\\sqrt{\\frac59}(1200)=894\\ \\mathrm{m\\,s^{-1}}</span><p>The molecular speeds describe random motions in many directions. The smaller sound speed describes propagation of a pressure disturbance through the gas.</p>",
    "heading": "Worked Example 12 - Molecular and sound speeds",
    "kind": "example"
   },
   {
    "body": "<p>For a fluid with adiabatic bulk modulus <i>B<sub>S</sub></i>,</p><span class=\"fl-display\">B_S=\\rho \\left(\\frac{\\partial  P}{\\partial \\rho }\\right)_S,\\quad  c_s=\\sqrt{\\frac{B_S}{\\rho }}</span><p>Liquids are much stiffer than gases, so sound is typically faster despite their greater density. In a thin solid rod, longitudinal speed is approximately <i>√(Y/ρ)</i>, where <i>Y</i> is Young's modulus; in a three-dimensional solid, bulk and shear moduli combine and both longitudinal and transverse waves exist.</p>",
    "heading": "Liquids and solids",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Water has <i>B<sub>S</sub>=2.20 GPa</i> and <i>ρ=1000 kg m<sup>−3</sup></i>. Estimate sound speed.</p><p><b>Solution.</b> The adiabatic bulk modulus <span class=\"fl-inline\">B_S</span> measures the pressure change needed for a given fractional compression. Density measures the inertia of the moving fluid. Their ratio gives <span class=\"fl-inline\">c_s^2=B_S/\\rho</span>. Convert gigapascals to pascals before taking the square root.</p><span class=\"fl-display\">c_s=\\sqrt{\\frac{2.20\\times10^9}{1000}}=1.48\\times10^3\\ \\mathrm{m\\,s^{-1}}</span><p>Water has much greater inertia per volume than air. Its resistance to compression increases even more, so the wave travels faster.</p>",
    "heading": "Worked Example 13 - Sound in water",
    "kind": "example"
   },
   {
    "body": "<p>At fixed temperature and composition in an ideal gas, why does changing the equilibrium pressure not independently change <span class=\"fl-inline\">c_s</span>?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p>Sound propagation can be approximately adiabatic even when we compare two equilibrium gases at the same temperature. The adiabatic derivative gives <span class=\"fl-inline\">c_s^2=\\gamma P/\\rho</span>. For an ideal gas of molar mass <span class=\"fl-inline\">\\mu</span> at temperature <span class=\"fl-inline\">T</span>,</p><span class=\"fl-display\">\\frac P\\rho=\\frac{RT}{\\mu}\\quad\\Longrightarrow\\quad c_s=\\sqrt{\\frac{\\gamma RT}{\\mu}}.</span><p>Doubling the equilibrium pressure doubles the density. Their ratio stays fixed, so the speed is unchanged when composition and <span class=\"fl-inline\">\\gamma</span> stay fixed.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 19,
  "groups": [
   {
    "heading": "Extended derivation clinic",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>For a material mapping <i>X=x+χ(x,t)</i>, one-dimensional mass conservation is</p><span class=\"fl-display\">\\rho (X,t)\\frac{\\partial  X}{\\partial  x}=\\rho _0(x)</span><p>Thus</p><span class=\"fl-display\">\\rho =\\frac{\\rho _0}{1+\\chi _x}</span><p>For <i>|χ<sub>x</sub>|&lt;&lt;1</i>, expand <i>(1+χ<sub>x</sub>)<sup>−1</sup>≈1-χ<sub>x</sub></i>, yielding <i>ρ<sub>e</sub>=-ρ<sub>0</sub>χ<sub>x</sub></i>. The exact expression shows what was discarded: terms such as <i>χ<sub>x</sub><sup>2</sup></i> generate nonlinear acoustics, waveform steepening, and amplitude-dependent propagation.</p>",
    "heading": "Clinic A - Exact mass conservation before linearization"
   },
   {
    "body": "<p><b>Problem.</b> If the longitudinal strain is <span class=\"fl-inline\">\\chi_x=0.010</span>, compare the exact density ratio <span class=\"fl-inline\">\\rho/\\rho_0</span> with the linear approximation.</p><p><b>Solution.</b> A slice of fixed cross-sectional area stretches by a factor <span class=\"fl-inline\">1+\\chi_x</span> while keeping its mass. Its density is therefore divided by that factor. The exact expression gives, to six decimal places,</p><span class=\"fl-display\">\\frac1{1.010}=0.990099</span><p>The first-order estimate is <span class=\"fl-inline\">1-\\chi_x=0.990000</span>. Let <span class=\"fl-inline\">r</span> denote the exact ratio and <span class=\"fl-inline\">r_1</span> its linear estimate. The fractional error simplifies before any rounding.</p><span class=\"fl-display\">\\frac{r-r_1}{r}=1-(1-\\chi_x)(1+\\chi_x)=\\chi_x^2.</span><p>The linear approximation is low by a fraction <span class=\"fl-inline\">1.0\\times10^{-4}</span>. Halving the strain would reduce this error by a factor of four.</p>",
    "heading": "Worked Example 14 - Linearization error",
    "kind": "example"
   },
   {
    "body": "<p>The general solution <i>f(x-c<sub>s</sub>t)+g(x+c<sub>s</sub>t)</i> contains two unknown functions. Given initial displacement <i>χ(x,0)=F(x)</i> and initial particle velocity <i>u(x,0)=G(x)</i>,</p><span class=\"fl-display\">f(x)+g(x)=F(x)</span><span class=\"fl-display\">-c_sf'(x)+c_sg'(x)=G(x)</span><p>Solving produces d'Alembert's formula</p><span class=\"fl-display\">\\chi (x,t)=\\frac{F(x-c_st)+F(x+c_st)}2+\\frac1{2c_s}\\int_{x-c_st}^{x+c_st}G(\\xi)\\,d\\xi</span><p>An initial displacement released from rest splits into equal left- and right-going pulses. A specially chosen initial velocity can create a one-directional pulse.</p>",
    "heading": "Clinic B - Initial conditions determine both directions"
   },
   {
    "body": "<p><b>Problem.</b> A string-like acoustic variable has initial shape <i>F(x)</i> and zero initial velocity. State the later solution.</p><p><b>Solution.</b> With <i>G=0</i>,</p><span class=\"fl-display\">\\chi (x,t)=\\frac12 F(x-c_st)+\\frac12 F(x+c_st)</span><p>Two half-amplitude copies move apart. At <i>t=0</i>, they add to the original shape and their opposite particle velocities cancel.</p>",
    "heading": "Worked Example 15 - Splitting an initial displacement",
    "kind": "example"
   },
   {
    "body": "<p>For a right-going plane wave <i>χ=f(x-c<sub>s</sub>t)</i>,</p><span class=\"fl-display\">u=\\chi _t=-c_sf'</span><p>and</p><span class=\"fl-display\">P_e=-\\rho _0c_s^2\\chi _x=-\\rho _0c_s^2f'</span><p>Therefore</p><span class=\"fl-display\">P_e=\\rho _0c_su</span><p>The ratio <i>Z=ρ<sub>0</sub>c<sub>s</sub></i> is characteristic acoustic impedance. For a left-going wave, the sign relating pressure and particle velocity reverses. Boundaries reflect according to impedance mismatch, an idea developed further in wave physics.</p>",
    "heading": "Clinic C - Pressure, velocity, and impedance"
   },
   {
    "body": "<p><b>Problem.</b> In air, <i>ρ<sub>0</sub>=1.20 kg m<sup>−3</sup></i>, <i>c<sub>s</sub>=343 m s<sup>−1</sup></i>, and a right-going pressure amplitude is <i>0.020 Pa</i>. Find particle-velocity amplitude.</p><p><b>Solution.</b> For a right-going plane wave the pressure perturbation and local particle velocity are in phase and satisfy <span class=\"fl-inline\">P_e=\\rho_0 c_s u</span>. Their peak values therefore satisfy the same equation. The acoustic impedance <span class=\"fl-inline\">\\rho_0c_s</span> is about <span class=\"fl-inline\">412\\,\\mathrm{Pa\\,s/m}</span>.</p><span class=\"fl-display\">u_{\\max}=\\frac{P_{\\max}}{\\rho _0c_s}=\\frac{0.020}{(1.20)(343)}=4.86\\times10^{-5}\\ \\mathrm{m\\,s^{-1}}</span><p>This speed describes air moving back and forth near the observation point. The wave travels through that air at <span class=\"fl-inline\">343\\,\\mathrm{m/s}</span>, about seven million times faster.</p>",
    "heading": "Worked Example 16 - Particle velocity from pressure",
    "kind": "example"
   },
   {
    "body": "<p>The instantaneous acoustic power per area for a plane wave is <i>P<sub>e</sub>u</i>. For a sinusoidal traveling wave, pressure and velocity are in phase, and the time-averaged intensity is</p><span class=\"fl-display\">I=\\frac{P_{\\mathrm{rms}}^2}{\\rho _0c_s}=P_{\\mathrm{rms}}u_{\\mathrm{rms}}</span><p>This relation explains the squared pressure in decibel intensity. It also shows why pressure level does not alone determine intensity if density and sound speed differ between media.</p>",
    "heading": "Clinic D - Energy flow in a small sound wave"
   },
   {
    "body": "<p><b>Problem.</b> In air with <i>ρ<sub>0</sub>=1.20 kg m<sup>−3</sup></i> and <i>c<sub>s</sub>=343 m s<sup>−1</sup></i>, find intensity for <i>P<sub>rms</sub>=0.020 Pa</i>.</p><p><b>Solution.</b> For a single traveling plane wave, average the instantaneous energy flux <span class=\"fl-inline\">P_e u</span>. Using <span class=\"fl-inline\">u=P_e/(\\rho_0c_s)</span> gives <span class=\"fl-inline\">I=\\langle P_e^2\\rangle/(\\rho_0c_s)</span>. The given rms pressure already includes the averaging, so its square goes straight into the numerator.</p><span class=\"fl-display\">I=\\frac{(0.020)^2}{(1.20)(343)}=9.72\\times10^{-7}\\ \\mathrm{W\\,m^{-2}}</span><p>This is close to <span class=\"fl-inline\">10^{-6}\\,\\mathrm{W/m^2}</span>, or <span class=\"fl-inline\">60\\,\\mathrm{dB}</span> relative to <span class=\"fl-inline\">10^{-12}\\,\\mathrm{W/m^2}</span>. If the same pressure number were the peak of a sinusoid, the mean intensity would be half as large.</p>",
    "heading": "Worked Example 17 - Intensity from pressure",
    "kind": "example"
   },
   {
    "body": "<p>Adiabatic behavior requires thermal diffusion across a significant fraction of a wavelength to be slow compared with the oscillation. When conduction becomes relevant, pressure and density are not perfectly in phase, acoustic energy turns into heat, and speed lies between adiabatic and isothermal limits. Viscosity and molecular relaxation add attenuation. Near mean-free-path scales, local equilibrium and a single thermodynamic derivative become inadequate.</p><p>Thus \"sound is adiabatic\" is a controlled approximation, not a universal label. Frequency, pressure, gas composition, humidity, and molecular internal relaxation determine corrections. Ordinary audible air sound is close enough to the adiabatic, nondispersive limit that the simple wave equation works remarkably well.</p>",
    "heading": "Clinic E - Thermal timescale and absorption"
   },
   {
    "body": "<p><b>Problem.</b> If ideal-gas sound speed is <i>331 m s<sup>−1</sup></i> at <i>273 K</i>, estimate it at <i>300 K</i> for unchanged composition.</p><p><b>Solution.</b> In the ideal-gas expression <span class=\"fl-inline\">c_s^2=\\gamma RT/\\mu</span>, the other factors cancel in the ratio if composition and <span class=\"fl-inline\">\\gamma</span> stay fixed. Therefore <span class=\"fl-inline\">c_2^2/c_1^2=T_2/T_1</span>. Take the positive square root.</p><span class=\"fl-display\">c_2=c_1\\sqrt{\\frac{T_2}{T_1}}=331\\sqrt{\\frac{300}{273}}=347\\ \\mathrm{m\\,s^{-1}}</span><p>The absolute temperature increased by about ten percent and the speed by about five percent. Taking a ratio of Celsius readings would give a different, physically meaningless result.</p>",
    "heading": "Worked Example 18 - Temperature scaling",
    "kind": "example"
   },
   {
    "body": "<p>In a tube closed at both ends, normal particle velocity vanishes at the rigid walls, so displacement has nodes there. In an open end approximation, acoustic pressure is near atmospheric and excess pressure has a node, while displacement tends toward an antinode. Actual open ends require an end correction because the oscillating air extends beyond the geometric opening.</p><p>For a simple length <i>L</i> with the same displacement-node condition at both ends,</p><span class=\"fl-display\">k_n=\\frac{n\\pi}L,\\quad  f_n=\\frac{nc_s}{2L}</span><p>These discrete frequencies arise because only standing waves satisfying boundaries persist. The wave equation supplies traveling solutions; boundaries select their allowed superpositions.</p>",
    "heading": "Clinic F - Boundaries and normal modes"
   },
   {
    "body": "<p><b>Problem.</b> A simple one-dimensional region of length <i>0.85 m</i> has displacement nodes at both ends. With <i>c<sub>s</sub>=340 m s<sup>−1</sup></i>, find its fundamental and second harmonic.</p><p><b>Solution.</b> Adjacent displacement nodes are half a wavelength apart. The longest allowed oscillating mode fits a single half-wavelength into <span class=\"fl-inline\">L</span>, giving <span class=\"fl-inline\">\\lambda_1=2L</span>. The next fits two half-wavelengths, giving <span class=\"fl-inline\">\\lambda_2=L</span>. Use <span class=\"fl-inline\">f=c_s/\\lambda</span> for each.</p><span class=\"fl-display\">f_1=\\frac{c_s}{2L}=200\\ \\mathrm{Hz},\\quad  f_2=400\\ \\mathrm{Hz}</span><p>The second harmonic has one extra interior node at the midpoint. The boundary conditions select these frequencies from all those allowed by the local wave equation.</p>",
    "heading": "Worked Example 19 - Fundamental frequency",
    "kind": "example"
   },
   {
    "body": "<p>In a uniform three-dimensional fluid, displacement or pressure satisfies</p><span class=\"fl-display\">\\nabla^2\\psi=\\frac1{c_s^2}\\frac{\\partial ^2\\psi}{\\partial  t^2}</span><p>Plane waves depend on <b><i>k</i></b> <i>·</i> <b><i>r</i></b> <i>-ω t</i>. Spherical waves spread over growing area and their far-field amplitude decreases approximately as <i>1/r</i>, so intensity decreases as <i>1/r<sup>2</sup></i> without absorption. Diffraction appears when obstacles or apertures are comparable to wavelength.</p>",
    "heading": "Clinic G - Three-dimensional generalization"
   },
   {
    "body": "<p><b>Problem.</b> A point-like source radiates fixed acoustic power uniformly. Ignoring absorption, compare intensity at <i>6 m</i> with intensity at <i>2 m</i>.</p><p><b>Solution.</b> The same acoustic power crosses each sphere centered on the source. Divide that power by the area <span class=\"fl-inline\">4\\pi r^2</span> and take the ratio. The power and the common factor <span class=\"fl-inline\">4\\pi</span> cancel.</p><span class=\"fl-display\">\\frac{I_6}{I_2}=\\left(\\frac26\\right)^2=\\frac19</span><p>In a traveling wave at fixed acoustic impedance, intensity scales as the square of the pressure amplitude. The corresponding amplitude ratio is therefore <span class=\"fl-inline\">1/3</span>. The power has spread over a larger area without being absorbed.</p>",
    "heading": "Worked Example 20 - Geometric spreading",
    "kind": "example"
   },
   {
    "heading": "Guided investigations and deeper reasoning",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>The displacement equation is not the only useful form. Differentiate Newton's equation with respect to position and use the continuity relation. From</p><span class=\"fl-display\">\\rho _0\\chi _{tt}=-P_{e,x}</span><p>and</p><span class=\"fl-display\">P_e=-\\rho _0c_s^2\\chi _x</span><p>one finds that pressure itself satisfies</p><span class=\"fl-display\">P_{e,tt}=c_s^2P_{e,xx}</span><p>The same is true for excess density and particle velocity under the uniform linear assumptions. This lets an experimenter choose the field most directly measured. A microphone measures pressure; particle-velocity probes estimate air motion; optical methods can detect density. Shared wave equations do not make these variables identical. Their amplitudes, units, and phase relations follow from the linking equations.</p>",
    "heading": "Investigation 1 - Deriving a pressure wave equation directly"
   },
   {
    "body": "<p><b>Problem.</b> Does <span class=\"fl-inline\">P_e=P_a\\sin(kx)\\cos(\\omega t)</span> satisfy the pressure wave equation? State the condition.</p><p><b>Solution.</b> When differentiating in <span class=\"fl-inline\">x</span>, hold the time factor fixed. When differentiating in <span class=\"fl-inline\">t</span>, hold the spatial factor fixed. The second derivatives return the original product with constant multipliers.</p><span class=\"fl-display\">P_{e,xx}=-k^2P_e,\\quad  P_{e,tt}=-\\omega ^2P_e</span><p>For a nonzero solution, <span class=\"fl-inline\">P_{e,tt}=c_s^2 P_{e,xx}</span> requires <span class=\"fl-inline\">\\omega^2=c_s^2 k^2</span>. The zeros at <span class=\"fl-inline\">kx=n\\pi</span> stay fixed, marking a standing wave. The identity for <span class=\"fl-inline\">\\sin(kx)\\cos(\\omega t)</span> expresses it as two equal waves traveling in opposite directions.</p>",
    "heading": "Worked Example 21 - Testing a pressure solution",
    "kind": "example"
   },
   {
    "body": "<p>Let <i>χ=Acos(kx-ω t)</i>. Then</p><span class=\"fl-display\">u=\\chi _t=\\omega  A\\sin (kx-\\omega  t)</span><span class=\"fl-display\">\\rho _e=-\\rho _0\\chi _x=\\rho _0kA\\sin (kx-\\omega  t)</span><p>and</p><span class=\"fl-display\">P_e=c_s^2\\rho _e=\\rho _0c_s\\omega  A\\sin (kx-\\omega  t)</span><p>Thus pressure, density excess, and particle velocity are in phase for a right-going sinusoid, while displacement is shifted by a quarter cycle. At a displacement maximum, the local element is instantaneously at rest and strain is zero; pressure is at equilibrium there. At a displacement zero crossing, velocity and pressure can be maximal.</p><p>For a left-going displacement <i>Acos(kx+ω t)</i>, pressure and density remain connected to strain, but particle velocity reverses phase relative to pressure. That sign is why acoustic intensity <i>P<sub>e</sub>u</i> points in the propagation direction.</p>",
    "heading": "Investigation 2 - A sign map for a right-going wave"
   },
   {
    "body": "<p><b>Problem.</b> A <i>1000 Hz</i> right-going sound in air has pressure amplitude <i>0.100 Pa</i>. Take <i>ρ<sub>0</sub>=1.20 kg m<sup>−3</sup></i> and <i>c<sub>s</sub>=343 m s<sup>−1</sup></i>. Find displacement amplitude.</p><p><b>Solution.</b> Since <i>P<sub>a</sub>=ρ<sub>0</sub>c<sub>s</sub>ω A</i>,</p><span class=\"fl-display\">A=\\frac{0.100}{(1.20)(343)(2\\pi\\times1000)}=3.87\\times10^{-8}\\ \\mathrm m</span><p>The air parcels move only tens of nanometres even though the sound crosses the room at hundreds of metres per second.</p>",
    "heading": "Worked Example 22 - Displacement amplitude from pressure level",
    "kind": "example"
   },
   {
    "body": "<p>A pressure-amplitude ratio <i>R<sub>p</sub></i> corresponds to level change</p><span class=\"fl-display\">\\Delta L_p=20\\log_{10}R_p</span><p>Therefore doubling pressure adds <i>6.02 dB</i>, multiplying pressure by ten adds <i>20 dB</i>, and halving pressure subtracts <i>6.02 dB</i>. For uncorrelated sources, intensities rather than pressure amplitudes generally add. Two equal incoherent sources double average intensity and add about <i>3.01 dB</i>, not <i>6.02 dB</i>. Two coherent in-phase waves can double pressure at selected points and produce a <i>6.02 dB</i> pressure increase there, while interference redistributes intensity spatially.</p>",
    "heading": "Investigation 3 - Decibel arithmetic"
   },
   {
    "body": "<p><b>Problem.</b> Two independent machines each produce <i>70 dB</i> at a microphone. Estimate the combined level if their signals are uncorrelated and equally intense.</p><p><b>Solution.</b> Write the sound level of one source as <span class=\"fl-inline\">L=10\\log_{10}(I/I_0)</span> in decibels. Uncorrelated pressure fluctuations have zero mean cross term, so the combined mean square pressure doubles. Equivalently, the total intensity in this model is <span class=\"fl-inline\">2I</span>.</p><span class=\"fl-display\">L_{\\rm total}-L=10\\log_{10}\\frac{2I}{I}.</span><span class=\"fl-display\">L_{\\mathrm{total}}=70+10\\log_{10}2=73.0\\ \\mathrm{dB}</span><p>The second machine adds about <span class=\"fl-inline\">3\\,\\mathrm{dB}</span>. Simply adding the two decibel readings would treat a logarithmic scale as linear. Coherent signals would also require a relative phase.</p>",
    "heading": "Worked Example 23 - Combining uncorrelated sources",
    "kind": "example"
   },
   {
    "body": "<p>Two oscillations begin in phase. Their relative phase grows at rate</p><span class=\"fl-display\">\\Delta\\omega =2\\pi(f_1-f_2)</span><p>They reinforce whenever the relative phase is an integer multiple of <i>2π</i>, so successive reinforcement occurs every</p><span class=\"fl-display\">T_{\\mathrm{beat}}=\\frac{2\\pi}{|\\Delta\\omega |}=\\frac1{|f_1-f_2|}</span><p>Halfway between maxima the relative phase is <i>π</i>, producing cancellation for equal amplitudes. If amplitudes differ, minima do not reach zero. If frequencies are too far apart, the ear hears separate pitches rather than a slow loudness modulation, though the algebraic interference remains.</p>",
    "heading": "Investigation 4 - Beats from phase accumulation"
   },
   {
    "body": "<p><b>Problem.</b> Two pressure signals of amplitudes <i>3.0 Pa</i> and <i>2.0 Pa</i> have nearby frequencies. What are the maximum and minimum possible instantaneous envelope magnitudes?</p><p><b>Solution.</b> Represent the signals by rotating phasors. At relative phase <span class=\"fl-inline\">\\delta</span> the squared envelope is the squared length of their sum.</p><span class=\"fl-display\">P^2=|3+2e^{i\\delta}|^2\\,\\mathrm{Pa}^2=(13+12\\cos\\delta)\\,\\mathrm{Pa}^2.</span><p>As the phase slips through a full cycle, <span class=\"fl-inline\">P</span> ranges from <span class=\"fl-inline\">\\sqrt{13-12}=1.0\\,\\mathrm{Pa}</span> at opposition to <span class=\"fl-inline\">\\sqrt{13+12}=5.0\\,\\mathrm{Pa}</span> in phase.</p><p><b>Check.</b> The minimum equals the difference of the amplitudes. Equal amplitudes would permit complete cancellation. The instantaneous pressure can pass through zero even while the envelope stays positive.</p>",
    "heading": "Worked Example 24 - Unequal beat amplitudes",
    "kind": "example"
   },
   {
    "body": "<p>Place two synchronized microphones a known separation <i>d</i> apart along a propagation path. Generate a short pulse and estimate the delay <i>Δ t</i> by cross-correlation. Then</p><span class=\"fl-display\">c_s=\\frac d{\\Delta t}</span><p>Corrections include microphone spacing uncertainty, electronic timing offsets, reflections, air-temperature gradients, wind, humidity, and finite source distance. Reversing the microphone order or measuring both propagation directions helps separate wind from still-air sound speed: wind adds to ground-relative speed in one direction and subtracts in the other.</p>",
    "heading": "Investigation 5 - Measuring sound speed by time of flight"
   },
   {
    "body": "<p><b>Problem.</b> Microphones are <i>1.500 m</i> apart and pulse delay is <i>4.37 ms</i>. Estimate speed. If distance uncertainty is <i>2 mm</i> and timing uncertainty <i>0.01 ms</i>, estimate fractional uncertainty by quadrature.</p><p><b>Solution.</b> Assume the pulse travels along the line between the microphones. The delay is the travel time for the additional distance between them. Express the delay in seconds and calculate <span class=\"fl-inline\">c_s=d/t</span>.</p><span class=\"fl-display\">c_s=\\frac{1.500}{0.00437}=343.2\\ \\mathrm{m\\,s^{-1}}</span><p>For small independent errors, the relative variances in a quotient add. Use <span class=\"fl-inline\">\\sigma_d=0.002\\,\\mathrm m</span> and <span class=\"fl-inline\">\\sigma_t=0.00001\\,\\mathrm s</span>. The fractional standard uncertainty is</p><span class=\"fl-display\">\\sqrt{\\left(\\frac{0.002}{1.500}\\right)^2+\\left(\\frac{0.00001}{0.00437}\\right)^2}=0.00265</span><p>This is <span class=\"fl-inline\">0.265\\%</span>. Multiplying by the measured speed gives about <span class=\"fl-inline\">0.91\\,\\mathrm{m/s}</span>. The timing term is larger than the distance term, so improving the timing would have the greater effect here.</p>",
    "heading": "Worked Example 25 - Time-of-flight measurement",
    "kind": "example"
   },
   {
    "body": "<p>For a fixed mass, density is inversely proportional to volume. Write <i>P V<sup>γ</sup>=C</i>, and replace <i>V=M/ρ</i>:</p><span class=\"fl-display\">P\\left(\\frac M{\\rho }\\right)^\\gamma =C</span><p>All mass factors can be absorbed into a constant, giving <i>P=C'ρ<sup>γ</sup></i>. Differentiate:</p><span class=\"fl-display\">\\frac{dP}{d\\rho }=\\gamma  C'\\rho ^{\\gamma -1}=\\gamma \\frac P{\\rho }</span><p>Then use <i>P/ρ=RT/μ</i> for an ideal gas. This derivation makes clear that the derivative is along an adiabatic relation, not along the equilibrium equation of state with temperature independently held fixed.</p>",
    "heading": "Investigation 6 - Deriving the ideal-gas adiabatic slope carefully"
   },
   {
    "body": "<p><b>Problem.</b> A measured sound speed in dry air is <span class=\"fl-inline\">350\\,\\mathrm{m/s}</span>. Estimate the temperature using <span class=\"fl-inline\">\\gamma=1.40</span> and molar mass <span class=\"fl-inline\">\\mu=0.02897\\,\\mathrm{kg/mol}</span>.</p><p><b>Solution.</b> For small adiabatic pressure variations in an ideal gas, <span class=\"fl-inline\">c_s^2=\\gamma P/\\rho</span>. Substitute <span class=\"fl-inline\">P/\\rho=RT/\\mu</span> and solve for the absolute temperature.</p><span class=\"fl-display\">T=\\frac{\\mu  c_s^2}{\\gamma  R}=\\frac{(0.02897)(350)^2}{(1.40)(8.314)}=305\\ \\mathrm{K}</span><p>The estimate corresponds to about <span class=\"fl-inline\">32^\\circ\\mathrm C</span>. Since <span class=\"fl-inline\">T</span> scales as <span class=\"fl-inline\">c_s^2</span> for fixed composition, a one percent speed error leads to about a two percent temperature error. Humidity and composition also affect the conversion through the molar mass and heat-capacity ratio.</p>",
    "heading": "Worked Example 26 - Inferring gas temperature from sound speed",
    "kind": "example"
   },
   {
    "body": "<p>In the displacement derivation, <i>ρ<sub>0</sub></i> appears in both inertia and the strain-density relation and cancels algebraically. This may suggest sound speed is independent of density. The conclusion is wrong because the material derivative <i>dP/dρ</i> itself depends on the equation of state and density. For a fluid written in terms of bulk modulus,</p><span class=\"fl-display\">c_s^2=\\frac{B_S}{\\rho }</span><p>Density supplies inertia while modulus supplies stiffness. Increasing density alone tends to reduce speed; increasing stiffness tends to raise it. A material change usually changes both.</p>",
    "heading": "Investigation 7 - Why density \"cancels\" without disappearing"
   },
   {
    "body": "<p><b>Problem.</b> Fluid A has <i>B<sub>A</sub>=1.5 GPa</i>, <i>ρ<sub>A</sub>=900 kg m<sup>−3</sup></i>. Fluid B has <i>B<sub>B</sub>=2.4 GPa</i>, <i>ρ<sub>B</sub>=1200 kg m<sup>−3</sup></i>. Compare speeds.</p><p><b>Solution.</b> Divide each adiabatic bulk modulus by the corresponding density before taking the square root. Convert the moduli from gigapascals to pascals so each ratio is in square meters per second squared.</p><span class=\"fl-display\">c_A=\\sqrt{1.5\\times10^9/900}=1291\\ \\mathrm{m\\,s^{-1}}</span><span class=\"fl-display\">c_B=\\sqrt{2.4\\times10^9/1200}=1414\\ \\mathrm{m\\,s^{-1}}</span><p>From A to B the stiffness increases by a factor of <span class=\"fl-inline\">1.6</span> and the density by a factor of <span class=\"fl-inline\">4/3</span>. Thus <span class=\"fl-inline\">c_B/c_A=\\sqrt{1.2}\\approx1.095</span>. Fluid B carries the wave about <span class=\"fl-inline\">9.5\\%</span> faster despite its greater density.</p>",
    "heading": "Worked Example 27 - Comparing two fluids",
    "kind": "example"
   },
   {
    "body": "<p>The derivation assumes <i>|χ<sub>x</sub>|&lt;&lt;1</i>, <i>|ρ<sub>e</sub>|&lt;&lt;ρ<sub>0</sub></i>, and <i>|P<sub>e</sub>|&lt;&lt; P<sub>0</sub></i>. In a strong compression, sound speed can depend on local pressure, so the high-pressure part travels faster than the low-pressure part and a waveform steepens into a shock. Nonlinear products cannot be discarded. Across a shock, viscosity and thermal conduction set a thin irreversible structure and entropy increases.</p><p>At very high frequency, wavelength may approach mean free path. Pressure and temperature cease to be locally equilibrated fields, molecular relaxation creates dispersion, and kinetic theory is needed. At low frequency in small channels, viscous and thermal boundary layers can occupy a significant fraction of the cross-section. The simple plane-wave equation remains a reference limit, not a universal description.</p>",
    "heading": "Investigation 8 - When the linear equation fails"
   },
   {
    "body": "<p>An explosion produces an excess pressure comparable with atmospheric pressure. Is the chapter's linear sound equation reliable throughout the blast front?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The small-amplitude expansion and constant sound speed fail. A nonlinear compressible-flow or shock treatment is required, though weak late-time disturbances may eventually enter the acoustic regime.</p>"
   },
   {
    "body": "<p>For the nondispersive relation <i>ω=c<sub>s</sub>k</i>, phase speed is</p><span class=\"fl-display\">v_p=\\frac{\\omega }k=c_s</span><p>and group speed is</p><span class=\"fl-display\">v_g=\\frac{d\\omega }{dk}=c_s</span><p>Thus a sinusoidal phase and a pulse envelope travel together. In a dispersive medium, <i>ω(k)</i> is not linear and the speeds differ. Chapter 47 intentionally studies the simpler case, but naming the distinction prevents overgeneralizing its pulse solution.</p>",
    "heading": "Investigation 9 - Phase speed and group speed"
   },
   {
    "body": "<p><b>Problem.</b> A hypothetical medium has dispersion relation <span class=\"fl-inline\">\\omega=ak^2</span> with <span class=\"fl-inline\">a&gt;0</span>. For <span class=\"fl-inline\">k&gt;0</span>, find the phase and group speeds.</p><p><b>Solution.</b> Follow one crest of a single sinusoid to get <span class=\"fl-inline\">v_p=\\omega/k</span>. For the envelope of a narrow band of nearby wavenumbers use the slope <span class=\"fl-inline\">v_g=d\\omega/dk</span>. Divide the quadratic by <span class=\"fl-inline\">k</span> in the first case and differentiate it in the second.</p><span class=\"fl-display\">v_p=ak,\\quad  v_g=2ak=2v_p</span><p>Here the envelope moves twice as fast as a crest at the central wavenumber. Because the group speed itself varies with <span class=\"fl-inline\">k</span>, a packet containing a range of wavenumbers generally spreads.</p>",
    "heading": "Worked Example 28 - A dispersive comparison",
    "kind": "example"
   },
   {
    "body": "<p>Suppose one remembers that acceleration is related to spatial curvature but forgets the coefficient. <i>χ<sub>tt</sub></i> has dimensions length per time squared. <i>χ<sub>xx</sub></i> has dimensions inverse length. Multiplying by speed squared gives length per time squared. Therefore the only consistent form using a constant propagation speed is</p><span class=\"fl-display\">\\chi _{tt}=c_s^2\\chi _{xx}</span><p>The sign must be positive: a sinusoid has both second derivatives proportional to minus itself, and positive <i>c<sub>s</sub><sup>2</sup></i> lets them agree. A negative coefficient would produce exponential growth or decay rather than stable propagation.</p><p>The derivation then tells what <i>c<sub>s</sub><sup>2</sup></i> means physically: stiffness per inertia, or <i>dP/dρ</i>. Dimensional reconstruction is a check, not a substitute for mass conservation and Newton's law.</p>",
    "heading": "Investigation 10 - A dimensional reconstruction of the wave equation"
   },
   {
    "body": "<p>Different acoustic variables have different node conditions. A rigid wall prevents normal particle velocity and displacement, creating a displacement node and typically a pressure antinode. An ideal open end keeps pressure near atmospheric, creating a pressure node and displacement antinode. A pressure-release surface, impedance boundary, or interface between media produces other mixtures.</p><p>When sketching a standing wave, label the variable. Saying \"there is a node at the wall\" is incomplete unless one states whether it is a displacement, velocity, or pressure node. Pressure and displacement patterns are offset spatially.</p>",
    "heading": "Investigation 11 - Boundary-condition map"
   },
   {
    "body": "<p><b>Problem.</b> An ideal tube of length <span class=\"fl-inline\">L=0.85\\,\\mathrm m</span> is rigidly closed at one end and open at the other. Estimate its lowest resonance frequency for <span class=\"fl-inline\">c_s=340\\,\\mathrm{m/s}</span>.</p><p><b>Solution.</b> At the closed end the air displacement must vanish, leaving a pressure antinode. At the open end the pressure fluctuation is approximately zero. The nearest pressure node is one quarter wavelength from an antinode.</p><span class=\"fl-display\">\\lambda _1=4L=3.40\\ \\mathrm m,\\quad  f_1=\\frac{340}{3.40}=100\\ \\mathrm{Hz}</span><p>The next allowed pattern fits three quarters of a wavelength into the tube, giving <span class=\"fl-inline\">300\\,\\mathrm{Hz}</span>. An actual open end shifts the pressure node slightly outside the tube, lowering the resonant frequencies from the ideal estimates.</p>",
    "heading": "Worked Example 29 - Closed-open fundamental",
    "kind": "example"
   },
   {
    "body": "<p>A clean derivation should pass four audits. The <b>material audit</b> follows the same mass element before and after displacement. The <b>linearization audit</b> marks every discarded product as second order. The <b>force audit</b> uses pressure difference across opposite faces and gets the gradient sign right. The <b>constitutive audit</b> specifies whether <i>dP/dρ</i> is adiabatic, isothermal, or another dynamic response.</p><p>Then apply three result checks. The <b>unit check</b> requires <i>dP/dρ</i> to be speed squared. The <b>traveling-wave check</b> substitutes <i>f(x-c<sub>s</sub>t)</i>. The <b>physical check</b> demands that a negative displacement gradient create positive density and pressure excess. If all seven checks pass, the wave equation is not a memorized formula but the compressed record of a physical argument.</p>",
    "heading": "Investigation 12 - A complete derivation audit"
   },
   {
    "body": "<p><b>Problem.</b> A derivation gives the density excess as <span class=\"fl-inline\">\\rho_e=+\\rho_0\\chi_x</span>. Test its sign for a positive displacement gradient <span class=\"fl-inline\">\\chi_x=\\partial\\chi/\\partial x</span>.</p><p><b>Solution.</b> Follow a material interval <span class=\"fl-inline\">dx</span> in a tube of fixed cross section. Its right endpoint moves farther than its left endpoint, so the length becomes <span class=\"fl-inline\">(1+\\chi_x)dx</span>. Equate the masses per unit cross-sectional area.</p><span class=\"fl-display\">(\\rho_0+\\rho_e)(1+\\chi_x)dx=\\rho_0\\,dx.</span><p>Solving and then expanding for small strain gives</p><span class=\"fl-display\">\\rho_e=-\\frac{\\rho_0\\chi_x}{1+\\chi_x}\\simeq-\\rho_0\\chi_x.</span><p>A <span class=\"fl-inline\">1\\%</span> stretch lowers the density by about <span class=\"fl-inline\">0.99\\%</span>. The proposed positive sign would predict a density increase despite the larger volume.</p>",
    "heading": "Worked Example 30 - Finding a sign error",
    "kind": "example"
   },
   {
    "body": "<p>A safe tabletop sequence can make the equations tangible. First, use two audio generators or software tones at nearby frequencies and measure the beat period. Second, record a tone with a calibrated microphone and compare amplitude ratios with decibel differences; avoid unsafe sound levels. Third, use two microphones and a click to measure time of flight. Fourth, place a speaker near a tube and scan pressure with a microphone to locate standing-wave nodes and antinodes. Finally, compare measured resonance frequencies with <i>f=v/λ</i> and discuss end correction, temperature, reflections, and sensor response.</p><p>The purpose is not to force perfect agreement. Residuals identify the assumptions: plane waves, uniform temperature, rigid or open boundaries, linear amplitude, and nondispersive propagation. A strong report connects each discrepancy to a specific omitted effect rather than labeling all error \"human.\"</p>",
    "heading": "Investigation 13 - Experimental learning sequence"
   },
   {
    "body": "<p>Why should a microphone scan of a standing wave identify whether it measures pressure or displacement?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Pressure nodes coincide approximately with displacement antinodes and vice versa. Without naming the field, a correct spatial pattern can be interpreted backward.</p>"
   },
   {
    "body": "<p>The derivation pattern is reusable. Identify an inertial quantity, a restoring relation, and a conservation or geometry equation. A stretched string uses transverse mass density and tension. An elastic rod uses density and Young's modulus. Electromagnetic waves use coupled electric and magnetic fields with permittivity and permeability. Transmission lines use inductance and capacitance per length. In each case, two spatial derivatives and two time derivatives arise, and the ratio of restoring coefficient to inertia sets speed.</p><p>The analogy has limits. Sound in a gas is longitudinal and needs matter; string waves are transverse; electromagnetic waves do not need a material medium. Boundary conditions and energy densities differ. Mathematical transfer is most useful when accompanied by a map of what each symbol physically represents.</p>",
    "heading": "Investigation 14 - Transfer to other wave systems"
   },
   {
    "body": "<p>For a profile traveling to the right with speed <span class=\"fl-inline\">c_s</span>, define <span class=\"fl-inline\">s=x-c_st</span>. Its derivatives are</p><span class=\"fl-display\">\\frac{\\partial  s}{\\partial  x}=1,\\quad \\frac{\\partial  s}{\\partial  t}=-c_s</span><p>For <span class=\"fl-inline\">\\chi=f(s)</span> the spatial derivatives are</p><span class=\"fl-display\">\\chi _x=f'(s),\\quad \\chi _{xx}=f''(s)</span><p>Each time derivative brings down a factor <span class=\"fl-inline\">-c_s</span>, so</p><span class=\"fl-display\">\\chi _t=-c_sf'(s),\\quad \\chi _{tt}=c_s^2f''(s)</span><p>For a left-going argument <span class=\"fl-inline\">q=x+c_st</span>, the first time derivative is <span class=\"fl-inline\">+c_sg'(q)</span> and the second is <span class=\"fl-inline\">c_s^2g''(q)</span>. Both directions therefore solve the same second-order wave equation. The first-order equation <span class=\"fl-inline\">y_t+c_sy_x=0</span> selects only the right-going family.</p>",
    "heading": "Investigation 15 - Chain-rule toolkit for moving shapes"
   },
   {
    "body": "<p><b>Problem.</b> Verify that the smooth pulse <span class=\"fl-inline\">\\chi=A/[1+(x-c_st)^2/a^2]</span> with <span class=\"fl-inline\">a&gt;0</span> solves the one-dimensional wave equation.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">u=(x-c_st)/a</span> and <span class=\"fl-inline\">F(u)=A/(1+u^2)</span>. Both second derivatives contain the same profile curvature,</p><span class=\"fl-display\">F''(u)=\\frac{2A(3u^2-1)}{(1+u^2)^3}.</span><p>The chain rule gives</p><span class=\"fl-display\">\\chi_{xx}=\\frac{F''(u)}{a^2},\\qquad \\chi_{tt}=\\frac{c_s^2F''(u)}{a^2}.</span><p>Thus <span class=\"fl-inline\">\\chi_{tt}=c_s^2\\chi_{xx}</span> everywhere. The peak follows <span class=\"fl-inline\">x=c_st</span> and the two half-height points stay a distance <span class=\"fl-inline\">2a</span> apart. The wave equation transports this profile without changing its shape.</p>",
    "heading": "Worked Example 31 - A non-sinusoidal solution",
    "kind": "example"
   },
   {
    "body": "<p>Although a full boundary treatment comes later, impedance provides a useful application of the Chapter 47 variables. At normal incidence between fluids with impedances <i>Z<sub>1</sub>=ρ<sub>1</sub>c<sub>1</sub></i> and <i>Z<sub>2</sub>=ρ<sub>2</sub>c<sub>2</sub></i>, continuity of pressure and normal particle velocity gives the pressure-amplitude reflection coefficient</p><span class=\"fl-display\">r_p=\\frac{Z_2-Z_1}{Z_2+Z_1}</span><p>If impedances match, there is no reflection in the ideal plane-wave model. A much larger second impedance gives positive pressure reflection approaching one; a much smaller second impedance gives a sign reversal. The derivation depends on the pressure-velocity relation already obtained from the wave equation.</p>",
    "heading": "Investigation 16 - Reflection from impedance mismatch"
   },
   {
    "body": "<p><b>Problem.</b> Sound travels from a medium with <i>Z<sub>1</sub>=400 kPa s m<sup>−1</sup></i> to one with <i>Z<sub>2</sub>=1.20 MPa s m<sup>−1</sup></i>. Find pressure reflection coefficient.</p><p><b>Solution.</b> In common units, <i>Z<sub>2</sub>=1200 kPa s m<sup>−1</sup></i>, so</p><span class=\"fl-display\">r_p=\\frac{1200-400}{1200+400}=0.500</span><p>The reflected pressure amplitude is half the incident amplitude with no pressure phase reversal. Energy fractions require squaring with the proper impedance factors.</p>",
    "heading": "Worked Example 32 - Simple reflection coefficient",
    "kind": "example"
   },
   {
    "body": "<p>For a small longitudinal wave, kinetic energy density is approximately</p><span class=\"fl-display\">u_K=\\frac12\\rho _0u^2</span><p>Compression stores potential energy. With acoustic pressure related linearly to fractional density change, the potential energy density is</p><span class=\"fl-display\">u_P=\\frac{P_e^2}{2\\rho _0c_s^2}</span><p>In a sinusoidal traveling wave, time-averaged kinetic and potential contributions are equal. Using root-mean-square pressure, total average energy density becomes</p><span class=\"fl-display\">\\langle u_{\\mathrm{acoustic}}\\rangle=\\frac{P_{\\mathrm{rms}}^2}{\\rho _0c_s^2}</span><p>Multiplying by propagation speed gives intensity <i>I=P<sub>rms</sub><sup>2</sup>/(ρ<sub>0</sub>c<sub>s</sub>)</i>. This parallels a mechanical oscillator, where energy alternates between kinetic and potential forms.</p>",
    "heading": "Investigation 17 - Energy density balance"
   },
   {
    "body": "<p><b>Problem.</b> For <i>P<sub>rms</sub>=0.0632 Pa</i>, <i>ρ<sub>0</sub>=1.20 kg m<sup>−3</sup></i>, and <i>c<sub>s</sub>=343 m s<sup>−1</sup></i>, find average acoustic energy density.</p><p><b>Solution.</b> In a traveling plane wave, the mean energy crossing a unit area per second equals the mean energy per volume multiplied by <span class=\"fl-inline\">c_s</span>. Thus <span class=\"fl-inline\">\\langle u\\rangle=I/c_s</span>. Substitution of <span class=\"fl-inline\">I=P_{\\rm rms}^2/(\\rho_0c_s)</span> supplies the second factor of <span class=\"fl-inline\">c_s</span> in the denominator.</p><span class=\"fl-display\">\\langle u\\rangle=\\frac{(0.0632)^2}{(1.20)(343)^2}=2.83\\times10^{-8}\\ \\mathrm{J\\,m^{-3}}</span><p>Multiplying by <span class=\"fl-inline\">343\\,\\mathrm{m/s}</span> recovers <span class=\"fl-inline\">9.70\\times10^{-6}\\,\\mathrm{W/m^2}</span>. A pure standing wave can store energy even with zero net average flux, so that last conversion depends on the traveling-wave assumption.</p>",
    "heading": "Worked Example 33 - Acoustic energy density",
    "kind": "example"
   },
   {
    "body": "<p>A pascal is <i>kg m<sup>−1</sup>s<sup>−2</sup></i>. Dividing by density <i>kg m<sup>−3</sup></i> gives <i>m<sup>2</sup> s<sup>−2</sup></i>, confirming that <i>dP/dρ</i> is speed squared. Bulk modulus has pressure units, so <i>B/ρ</i> is also speed squared. Acoustic impedance <i>ρ c</i> has units <i>kg m<sup>−2</sup>s<sup>−1</sup>=Pa s m<sup>−1</sup></i>. Pressure times particle velocity has units <i>Pa m s<sup>−1</sup>=W m<sup>−2</sup></i>, an intensity.</p><p>Keep notation local to the source. Some texts use <i>u</i> for displacement, others for particle velocity, and still others for energy density. This companion uses <i>χ</i> for displacement and <i>u</i> for particle velocity except when an explicitly labeled energy-density expression is discussed. The letter <i>κ</i> in the lecture means <i>dP/dρ</i>; it should not be inserted into a compressibility formula without checking definitions.</p>",
    "heading": "Investigation 18 - Unit and notation clinic"
   },
   {
    "body": "<p>For nondispersive sound,</p><span class=\"fl-display\">f\\lambda =c_s,\\quad \\omega =2\\pi f,\\quad  k=\\frac{2\\pi}{\\lambda },\\quad \\omega =c_sk</span><p>Every conversion should preserve the factor <i>2π</i>. Frequency counts cycles per second, angular frequency counts radians of phase per second, wavelength is distance per cycle, and wave number is radians of phase per metre. Using <i>c=f/k</i> confuses cycles with radians; the correct angular relation is <i>c=ω/k</i>.</p>",
    "heading": "Investigation 19 - A frequency-wavelength map"
   },
   {
    "body": "<p><b>Problem.</b> A <i>680 Hz</i> tone travels at <i>340 m s<sup>−1</sup></i>. Find <i>λ</i>, <i>ω</i>, and <i>k</i>.</p><p><b>Solution.</b> First find the distance traveled in one period. Divide the propagation speed by the number of cycles per second.</p><span class=\"fl-display\">\\lambda =\\frac{340}{680}=0.500\\ \\mathrm m</span><p>One cycle corresponds to <span class=\"fl-inline\">2\\pi</span> radians. The angular frequency measures phase change per second.</p><span class=\"fl-display\">\\omega =2\\pi(680)=4.27\\times10^3\\ \\mathrm{rad\\,s^{-1}}</span><p>The wavenumber measures phase change per meter, with a full cycle in one wavelength.</p><span class=\"fl-display\">k=\\frac{2\\pi}{0.500}=12.57\\ \\mathrm{rad\\,m^{-1}}</span><p>The ratio <span class=\"fl-inline\">\\omega/k</span> returns <span class=\"fl-inline\">340\\,\\mathrm{m/s}</span>. Dividing angular frequency by ordinary spatial frequency instead would leave an extra factor of <span class=\"fl-inline\">2\\pi</span>.</p>",
    "heading": "Worked Example 34 - Complete wave conversion",
    "kind": "example"
   },
   {
    "body": "<p>If a question gives a moving profile, inspect its argument and hold it constant to determine direction and speed. If it gives a field equation, identify the inertial term, restoring coefficient, and whether the equation is linear. If it asks for pressure or density from displacement, use spatial strain; if it asks for particle velocity, use a time derivative. If it asks for sound speed, identify the thermal constraint on <i>dP/dρ</i> before choosing a formula. If it gives a gas state, use <i>√(γ RT/μ)</i>; if it gives modulus and density, use <i>√(B/ρ)</i>.</p><p>For every numerical result, perform four checks. <b>Dimensions:</b> speed, pressure, density, and intensity must reduce correctly. <b>Scale:</b> acoustic pressure should usually be much smaller than ambient pressure in linear problems. <b>Direction:</b> signs in <i>x-/+ ct</i>, pressure gradient, and strain should match a physical sketch. <b>Limit:</b> equal frequencies eliminate beats, equal impedances eliminate reflection, and vanishing amplitude restores the linear equilibrium state.</p>",
    "heading": "Investigation 20 - Cumulative problem-solving map"
   },
   {
    "body": "<p>Why is <i>c<sub>s</sub>=ω/k</i> compatible with <i>c<sub>s</sub>=fλ</i>?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A point of fixed phase obeys <span class=\"fl-inline\">kx-\\omega t=\\mathrm{constant}</span>. It moves by one wavelength in one period. In angular units,</p><span class=\"fl-display\">c_s=\\frac{\\omega}{k}=\\frac{2\\pi f}{2\\pi/\\lambda}=f\\lambda.</span><p>The factors of <span class=\"fl-inline\">2\\pi</span> cancel because both quantities count phase in radians. For <span class=\"fl-inline\">f=500\\,\\mathrm{Hz}</span> and <span class=\"fl-inline\">\\lambda=0.68\\,\\mathrm m</span> the two descriptions give <span class=\"fl-inline\">340\\,\\mathrm{m/s}</span>.</p>"
   },
   {
    "body": "<p>Consider a small loudspeaker that launches an approximately plane, sinusoidal wave into ordinary air. Suppose the frequency is <i>1.00 kHz</i>, the air temperature is <i>293 K</i>, the pressure is <i>1.013×10<sup>5</sup> Pa</i>, the density is <i>1.20 kg m<sup>−3</sup></i>, and <i>γ=1.40</i>. A microphone reports a root-mean-square excess pressure of <i>0.100 Pa</i>. This one example connects the entire chapter.</p><p>First find the propagation speed from the stiffness-inertia relation:</p><span class=\"fl-display\">c_s=\\sqrt{\\frac{\\gamma  P_0}{\\rho _0}}=\\sqrt{\\frac{(1.40)(1.013\\times10^5)}{1.20}}=344\\ \\mathrm{m\\,s^{-1}}</span><p>The wavelength is therefore</p><span class=\"fl-display\">\\lambda =\\frac{c_s}f=\\frac{344}{1000}=0.344\\ \\mathrm m</span><p>and the wave number and angular frequency are</p><span class=\"fl-display\">k=\\frac{2\\pi}{\\lambda }=18.3\\ \\mathrm{rad\\,m^{-1}},\\quad \\omega =2\\pi f=6.28\\times10^3\\ \\mathrm{rad\\,s^{-1}}</span><p>Their ratio returns <i>ω/k=344 m s<sup>−1</sup></i>. This is an important closure check: thermodynamics, geometry, and the traveling-wave phase all predict the same speed.</p><p>For a right-going wave, pressure and particle velocity are in phase and satisfy <i>P<sub>e</sub>=ρ<sub>0</sub>c<sub>s</sub>u</i>. The root-mean-square particle speed is</p><span class=\"fl-display\">u_{\\mathrm{rms}}=\\frac{0.100}{(1.20)(344)}=2.42\\times10^{-4}\\ \\mathrm{m\\,s^{-1}}</span><p>The displacement amplitude follows from <i>u<sub>rms</sub>=ωχ<sub>rms</sub></i>:</p><span class=\"fl-display\">\\chi _{\\mathrm{rms}}=\\frac{2.42\\times10^{-4}}{6.28\\times10^3}=3.85\\times10^{-8}\\ \\mathrm m</span><p>Air parcels move only a few tens of nanometres even though the phase travels hundreds of metres each second. This numerical contrast makes the distinction between particle motion and wave motion concrete.</p><p>The pressure level is</p><span class=\"fl-display\">L_p=20\\log_{10}\\left(\\frac{0.100}{2.0\\times10^{-5}}\\right)=74.0\\ \\mathrm{dB}</span><p>The plane-wave intensity is</p><span class=\"fl-display\">I=\\frac{P_{\\mathrm{rms}}^2}{\\rho _0c_s}=\\frac{(0.100)^2}{(1.20)(344)}=2.42\\times10^{-5}\\ \\mathrm{W\\,m^{-2}}</span><p>Both results are compatible because level is logarithmic whereas intensity is a physical energy-flow rate per area. Neither number tells us that the air itself streams from speaker to microphone.</p><p>Now connect the pressure measurement to density and strain. Because <i>c<sub>s</sub><sup>2</sup>=dP/dρ</i>, the density excess amplitude is</p><span class=\"fl-display\">\\rho _{e,\\mathrm{rms}}=\\frac{P_{e,\\mathrm{rms}}}{c_s^2}=8.45\\times10^{-7}\\ \\mathrm{kg\\,m^{-3}}</span><p>The fractional density change is about <i>7.0×10<sup>−7</sup></i>, safely within the linear regime. Mass conservation gives an equal-magnitude fractional strain with the opposite sign: compression means <i>∂χ/∂ x&lt;0</i> and <i>ρ<sub>e</sub>&gt;0</i>. The root-mean-square strain is also <i>kχ<sub>rms</sub></i>, producing the same value; the peak strain is <i>√(2) kχ<sub>rms</sub></i>.</p><p>Finally test the modeling assumptions. The wavelength is enormously larger than the molecular mean free path, so continuum averaging is justified. The acoustic pressure is less than one millionth of ambient pressure, so neglecting quadratic disturbance terms is reasonable. The source and receiver geometry must still justify a plane-wave approximation; otherwise spherical spreading changes amplitude with distance even though the local speed relation remains nearly the same. Viscosity and thermal conduction cause some attenuation, but over modest distances at this frequency they do not overturn the leading nondispersive model.</p><p>This case study also reveals a useful hierarchy. Conservation laws determine how strain, density, pressure, and acceleration are connected. A material relation supplies the numerical speed. The wave equation determines allowed space-time behavior. Boundary conditions and source geometry choose the actual combination of right- and left-going solutions. Measurement conventions translate pressure amplitude into decibels and intensity. Keeping those roles distinct prevents most errors in acoustics.</p><p>One more distinction completes the hierarchy. The governing equation predicts what histories are allowed, but it does not specify the source waveform, the initial displacement and velocity, or the boundary response. Those data select a particular solution. A measured mismatch can therefore come from an incorrect speed model, an incorrect boundary condition, an unmodeled source, or a failure of linear continuum physics. Diagnose these possibilities separately. Repeating a measurement at several frequencies tests dispersion; repeating it at several amplitudes tests linearity; repeating it at several distances separates delay from spreading and attenuation. This experimental logic turns the derivation into a falsifiable model rather than a formula collection.</p>",
    "heading": "Synthesis case study - From a loudspeaker signal to a measured pressure",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two microphones are separated by <i>1.72 m</i> along the propagation direction in the air state above. What time delay should their matching waveform features show?</p><p><b>Solution.</b> The travel time is</p><span class=\"fl-display\">\\Delta t=\\frac{\\Delta x}{c_s}=\\frac{1.72}{344}=5.00\\times10^{-3}\\ \\mathrm s</span><p>A substantially different delay could indicate wind, temperature error, an indirect path, incorrect sensor spacing, or misidentified waveform features.</p>",
    "heading": "Worked Example 35 - Predicting an arrival delay",
    "kind": "example"
   },
   {
    "body": "<p>If the microphone pressure amplitude doubles while frequency and medium remain fixed, which derived quantities double and which level change occurs?</p>",
    "heading": "Concept Check 9",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Particle-velocity amplitude, displacement amplitude, density excess, and strain all double in the linear model. Intensity quadruples because it is proportional to pressure squared, and pressure level rises by <i>20log<sub>10</sub>2≈6.02 dB</i>.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 37,
  "groups": [
   {
    "body": "<ul><li>1 <b>Misconception: wave speed is the speed of individual material particles.</b> Repair: particles oscillate locally while the disturbance propagates.</li><li>2 <b>Misconception:</b> <i>f(x+vt)</i> <b>moves right.</b> Repair: constant argument requires <i>x</i> to decrease, so it moves left.</li><li>3 <b>Misconception: all waves preserve shape.</b> Repair: dispersive media give frequency-dependent speed.</li><li>4 <b>Misconception: superposition is exact at every amplitude.</b> Repair: it follows from the linearized equation and fails with significant nonlinear terms.</li><li>5 <b>Misconception: continuum pressure is meaningful at molecular resolution.</b> Repair: averaging requires scales large compared with mean free path.</li><li>6 <b>Misconception: decibels are a linear pressure unit.</b> Repair: pressure level is logarithmic and uses <i>20log<sub>10</sub></i> of an amplitude ratio.</li><li>7 <b>Misconception: the lecture's</b> <i>κ</i> <b>is ordinary compressibility.</b> Repair: it is <i>dP/dρ</i> and has speed-squared units.</li><li>8 <b>Misconception: compression corresponds to positive</b> <i>χ<sub>x</sub></i><b>.</b> Repair: positive gradient stretches; compression has negative gradient and positive density excess.</li><li>9 <b>Misconception: pressure itself accelerates a slab.</b> Repair: a pressure gradient or face imbalance produces net force.</li><li>10 <b>Misconception: density cancels because it is physically irrelevant.</b> Repair: it is built into <i>dP/dρ</i> and the material modulus.</li><li>11 <b>Misconception: any function of</b> <i>x-vt</i> <b>solves the equation for any</b> <i>v</i><b>.</b> Repair: the speed must equal the wave speed.</li><li>12 <b>Misconception: a standing wave carries every feature nowhere because nothing moves.</b> Repair: material oscillates and energy exchanges locally; net transport can vanish.</li><li>13 <b>Misconception: gas sound is isothermal because the pressure changes are small.</b> Repair: thermal transfer is too slow over an acoustic cycle, so compression is approximately adiabatic.</li><li>14 <b>Misconception: sound speed in ideal gas grows with pressure at fixed temperature.</b> Repair: density grows proportionally, leaving <i>P/ρ</i> fixed.</li><li>15 <b>Misconception: sound outruns molecules.</b> Repair: it is a collective process with speed comparable to but below characteristic molecular speed.</li><li>16 <b>Misconception: a common wave equation means sound and light are the same physical substance.</b> Repair: mathematical structure can be shared while mechanisms differ.</li></ul>",
    "heading": "Common misconceptions and repairs",
    "major": true
   },
   {
    "body": "<ul><li>Waves combine local oscillation with spatial propagation.</li><li>Nondispersive right- and left-going shapes are <i>f(x-vt)</i> and <i>g(x+vt)</i>.</li><li>Linearity allows superposition, beats, interference, and standing patterns.</li><li>Sound uses a continuum description valid on scales much larger than mean free path.</li><li>Small density and pressure excesses are linearly related by <i>P<sub>e</sub>=(dP/dρ)<sub>0</sub>ρ<sub>e</sub></i>.</li><li>Mass conservation gives <i>ρ<sub>e</sub>=-ρ<sub>0</sub>χ<sub>x</sub></i>.</li><li>Newton's law gives <i>ρ<sub>0</sub>χ<sub>tt</sub>=-P<sub>e,x</sub></i>.</li><li>Combining the three relations yields <i>χ<sub>tt</sub>=c<sub>s</sub><sup>2</sup>χ<sub>xx</sub></i>.</li><li>Any twice-differentiable shape translates unchanged when its speed equals <i>c<sub>s</sub></i>.</li><li>The general one-dimensional solution contains independent right- and left-going components.</li><li>A standing wave is a boundary-selected superposition of opposite waves.</li><li>Sound speed is set by the pressure-density derivative for the actual thermal process.</li><li>Ordinary gas sound is approximately adiabatic, giving <i>c<sub>s</sub>=√(γ P/ρ)</i>.</li><li>For ideal gas, <i>c<sub>s</sub>=√(γ RT/μ)</i> and depends on temperature and composition.</li><li>Bulk modulus and density generalize the result to liquids and solids.</li></ul>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">f_{\\mathrm{beat}}=|f_1-f_2|,\\quad  v=f\\lambda =\\frac{\\omega }k</span><span class=\"fl-display\">L_p=20\\log_{10}\\left(\\frac{P_{\\mathrm{rms}}}{P_{\\mathrm{ref}}}\\right)\\ \\mathrm{dB}</span><span class=\"fl-display\">P_e=\\kappa\\rho _e,\\quad \\kappa=\\left(\\frac{dP}{d\\rho }\\right)_0</span><span class=\"fl-display\">\\rho _e=-\\rho _0\\frac{\\partial \\chi }{\\partial  x}</span><span class=\"fl-display\">\\rho _0\\frac{\\partial ^2\\chi }{\\partial  t^2}=-\\frac{\\partial  P_e}{\\partial  x}</span><span class=\"fl-display\">\\frac{\\partial ^2\\chi }{\\partial  t^2}=c_s^2\\frac{\\partial ^2\\chi }{\\partial  x^2}</span><span class=\"fl-display\">\\chi =f(x-c_st)+g(x+c_st)</span><span class=\"fl-display\">\\omega =c_sk</span><span class=\"fl-display\">c_s^2=\\left(\\frac{dP}{d\\rho }\\right)_{\\mathrm{process}}</span><span class=\"fl-display\">c_s=\\sqrt{\\frac{\\gamma  P}{\\rho }}=\\sqrt{\\frac{\\gamma  RT}{\\mu }}=\\sqrt{\\frac{\\gamma  kT}m}</span><span class=\"fl-display\">c_s=\\sqrt{\\frac{B_S}{\\rho }},\\quad  P_e=\\rho _0c_su</span><span class=\"fl-display\">I=\\frac{P_{\\mathrm{rms}}^2}{\\rho _0c_s}</span>",
    "heading": "Formula sheet",
    "major": true
   },
   {
    "body": "<p><b>Acoustic impedance:</b> The plane-wave ratio <i>Z=ρ<sub>0</sub>c<sub>s</sub></i> between pressure and particle velocity.</p><p><b>Acoustic pressure level:</b> A logarithmic pressure-amplitude measure relative to a reference, expressed in decibels.</p><p><b>Adiabatic:</b> Having negligible heat transfer during the process considered.</p><p><b>Antinode:</b> A location of maximum standing-wave amplitude.</p><p><b>Beat:</b> Periodic reinforcement and cancellation between waves of nearby frequencies.</p><p><b>Bulk modulus:</b> A measure of resistance to compression; the adiabatic modulus sets fluid sound speed.</p><p><b>Constitutive relation:</b> A material-specific relation, here connecting pressure and density changes.</p><p><b>Continuum approximation:</b> Description by smooth fields averaged over many molecules.</p><p><b>Decibel:</b> One tenth of a bel; a logarithmic level unit.</p><p><b>Dispersion:</b> Dependence of propagation speed on frequency or wavelength.</p><p><b>Excess density:</b> <i>ρ<sub>e</sub>=ρ-ρ<sub>0</sub></i>, the small acoustic density departure.</p><p><b>Excess pressure:</b> <i>P<sub>e</sub>=P-P<sub>0</sub></i>, the small acoustic pressure departure.</p><p><b>Linearization:</b> Retaining only first-order terms in small disturbances.</p><p><b>Longitudinal wave:</b> A wave whose material displacement is parallel to propagation.</p><p><b>Mean free path:</b> Average molecular travel distance between collisions.</p><p><b>Node:</b> A location where a standing-wave variable has zero amplitude.</p><p><b>Particle velocity:</b> Local material velocity <i>u=∂χ/∂ t</i>, distinct from wave speed.</p><p><b>Plane wave:</b> A wave whose equal-phase surfaces are planes and whose fields vary mainly along one direction.</p><p><b>Sound speed:</b> Propagation speed set by medium stiffness divided by inertia.</p><p><b>Standing wave:</b> A fixed spatial pattern formed by superposing opposite-traveling waves.</p><p><b>Superposition:</b> Addition of solutions permitted by a linear equation.</p><p><b>Traveling wave:</b> A spatial profile translated through space as time advances.</p><p><b>Wave equation:</b> A differential equation connecting spatial curvature with temporal acceleration.</p><p><b>Wave number:</b> <i>k=2π/λ</i>, spatial phase change per distance.</p>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
