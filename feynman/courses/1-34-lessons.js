Feynman.add('1-34', 'lessons', [
 {
  "id": "1",
  "title": "Moving sources",
  "page": 5,
  "groups": [
   {
    "body": "<p>A distant observer does not see where a charge is \"now\" in the observer's coordinate time. Information arriving at the detector left the charge earlier. In the far zone, the radiation field can be represented in the lecture's geometric form as proportional to the second derivative of the unit vector pointing toward the charge's retarded apparent position:</p><span class=\"fl-display\">\\mathbf E_{\\mathrm{rad}}=-\\frac q{4\\pi\\epsilon _0c^2}\\frac{d^2\\mathbf e_{R'}}{dt^2}</span><p>The associated magnetic field is transverse:</p><span class=\"fl-display\">\\mathbf B_{\\mathrm{rad}}=-\\frac{\\mathbf e_{R'}\\times\\mathbf E_{\\mathrm{rad}}}c</span><p>The far observer is at a nearly fixed large distance <i>R<sub>0</sub></i>, so variations of <i>1/R</i> can be neglected compared with changes in the retarded direction. Since the transverse components of the unit vector are approximately <i>x'/R<sub>0</sub></i> and <i>y'/R<sub>0</sub></i>, differentiating the unit vector supplies the one factor of <i>1/R<sub>0</sub></i>. Choose <i>z</i> along the line of sight and <i>x,y</i> transverse. To leading far-zone order,</p><span class=\"fl-display\">E_x=-\\frac q{4\\pi\\epsilon _0c^2R_0}\\frac{d^2x'}{dt^2},\\quad  E_y=-\\frac q{4\\pi\\epsilon _0c^2R_0}\\frac{d^2y'}{dt^2}</span><p>Primes here label apparent transverse coordinates as functions of detector time; they do not yet mean an inertial reference frame.</p>",
    "heading": "Radiation depends on retarded apparent direction",
    "major": true
   },
   {
    "body": "<p>Let <i>τ</i> be the emission time along the charge's trajectory. With the chapter's sign convention for <i>z</i>, observation time satisfies</p><span class=\"fl-display\">t=\\tau +\\frac{R_0}c+\\frac{z(\\tau )}c</span><p>The constant <i>R<sub>0</sub>/c</i> delays everything equally and can be removed by shifting the origin of observation time. The important relation is then</p><span class=\"fl-display\">t=\\tau +\\frac{z(\\tau )}c,\\quad  x'(t)=x(\\tau ),\\quad  y'(t)=y(\\tau )</span><p>Differentiate the time relation:</p><span class=\"fl-display\">\\frac{dt}{d\\tau }=1+\\frac{v_z}c</span><p>If the coordinate is chosen so motion toward the observer has <i>v<sub>z</sub>&lt;0</i>, then <i>dt/dτ&lt;1</i>: a long interval of source motion arrives in a shorter detector interval. This is arrival-time compression. Motion away gives expansion. The sign is geometry dependent, so it is safer to derive <i>dt/dτ</i> than to memorize a plus or minus.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-34T-06-17.webp\" alt=\"Source motion compresses wavefronts ahead and spreads them behind · compressed ahead · spread behind · source velocity\"></button><figcaption>Successive emissions from a moving charge have unequal path lengths, compressing wavefront arrivals ahead of the motion.</figcaption></figure><p>The derivatives in the radiation field are with respect to detector time, not source time. The chain rule gives</p><span class=\"fl-display\">\\frac d{dt}=\\frac1{dt/d\\tau }\\frac d{d\\tau }</span><p>When <i>dt/dτ</i> is small, one time derivative is amplified; a second derivative can be amplified even more. This is the mathematical seed of relativistic beaming and sharp pulses.</p>",
    "heading": "The retarded-time map",
    "major": true
   },
   {
    "body": "<p>Two signals are emitted <span class=\"fl-inline\">10.0\\ \\mathrm{ns}</span> apart <b>in the laboratory</b> by a prescribed pattern moving toward a distant detector at <span class=\"fl-inline\">0.80c</span>. Here <span class=\"fl-inline\">\\tau</span> labels the laboratory emission time. Find the arrival interval due solely to the changing travel distance.</p><p><b>Solution.</b> The second signal travels a shorter path by <span class=\"fl-inline\">v\\Delta\\tau</span>. Subtract the travel time saved, <span class=\"fl-inline\">v\\Delta\\tau/c</span>, from the laboratory interval.</p><span class=\"fl-display\">\\Delta t_{\\mathrm{arrival}}=\\Delta\\tau \\left(1-\\frac vc\\right)=(10.0\\ \\mathrm{ns})(0.20)=2.00\\ \\mathrm{ns}</span><p>The same sequence of signals arrives at five times the laboratory emission rate. For <span class=\"fl-inline\">v=0</span> the arrival and emission intervals coincide. The compression factor by itself does not include time dilation of a moving clock.</p>",
    "heading": "Worked Example 1 - Arrival compression without time dilation",
    "kind": "example"
   },
   {
    "body": "<p>Why can uniform motion along the line of sight matter even though the far radiation field is transverse?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> Longitudinal position changes the retarded-time map. It changes how rapidly transverse apparent motion is traversed as a function of detector time, amplifying or stretching the derivatives that determine the transverse radiation.</p>"
   },
   {
    "body": "<p>The detector must be much farther away than the source trajectory's scale, permitting nearly constant <i>R<sub>0</sub></i> and a fixed observation direction. The formula isolates radiation terms that fall as <i>1/R<sub>0</sub></i>; near-field terms fall faster and can matter close to the charge. The source is a point charge in classical electrodynamics. Quantum recoil, discrete photons, and radiation reaction are not part of the construction. None of these limitations diminishes the central retarded-time insight.</p>",
    "heading": "Assumptions in the geometric far-field description",
    "major": true
   },
   {
    "heading": "Self-check · Which clock fixed the emission period?",
    "kind": "check",
    "body": "<p>A clock on the source now triggers a pulse every <span class=\"fl-inline\">10.0\\ \\mathrm{ns}</span> of its <b>proper</b> time. At <span class=\"fl-inline\">0.80c</span> toward the detector, are the arrivals still <span class=\"fl-inline\">2.00\\ \\mathrm{ns}</span> apart?</p>",
    "answer": "<p>Time dilation makes the laboratory emission interval <span class=\"fl-inline\">\\gamma(10.0\\ \\mathrm{ns})</span> with <span class=\"fl-inline\">\\gamma=5/3</span>. Apply the shorter light-travel time to this laboratory interval.</p><span class=\"fl-display\">\\Delta t_{\\rm arr}=(1-0.80)\\frac53(10.0\\ \\mathrm{ns})</span><span class=\"fl-display\">\\approx3.33\\ \\mathrm{ns}.</span><p>The received rate is three times the proper emission rate. The earlier factor of five compared arrival with laboratory emission times.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Finding the \"apparent\" motion",
  "page": 7,
  "groups": [
   {
    "body": "<p>After dropping the constant delay, the relation</p><span class=\"fl-display\">ct=c\\tau +z(\\tau )</span><p>has a simple geometric interpretation. Take the charge's true trajectory and add a displacement <i>cτ</i> along the line-of-sight coordinate. This \"opens out\" the curve. The transverse coordinates of the resulting curve, read against <i>ct</i>, are <i>x'(t)</i> and <i>y'(t)</i>. Its curvature with respect to detector time determines the far electric field.</p><p>The construction is not an additional physical motion and does not describe a material curve moving through space. It is a graphing transformation that incorporates retarded time. Calling it apparent motion is helpful if one remembers this qualification.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-34T-08-15.webp\" alt=\"Light-travel delay can magnify apparent transverse motion · actual displacement · unequal light-travel times · observer\"></button><figcaption>Adding the light-speed translation opens the true trajectory into an apparent curve whose curvature sets the radiation pulse.</figcaption></figure>",
    "heading": "Opening the trajectory with a light-speed translation",
    "major": true
   },
   {
    "body": "<p>For slow circular motion, the opened curve is gently wavy, and a distant observer sees a nearly sinusoidal field. When <i>v</i> approaches <i>c</i>, the opened curve develops narrow, almost cusped regions. The charge cannot reach <i>c</i>, so the cusp remains rounded. Nevertheless, the apparent transverse coordinate changes direction extremely rapidly near the moment when velocity points toward the observer. Its second derivative becomes large, producing a short radiation pulse.</p><p>Only a small arc of the orbit contributes strongly to a particular observer. While the velocity points within roughly <i>1/γ</i> of the line of sight, arrival times are compressed and radiation is beamed toward the observer. On the opposite side of the orbit, the charge moves away and its apparent curve changes slowly; the observer receives much weaker radiation.</p><p>Here</p><span class=\"fl-display\">\\beta =\\frac vc,\\quad \\gamma =\\frac1{\\sqrt{1-\\beta ^2}}</span><p>For <i>γ&gt;&gt;1</i>, useful approximations are</p><span class=\"fl-display\">1-\\beta \\simeq\\frac1{2\\gamma ^2},\\quad \\theta _{\\mathrm{beam}}\\sim\\frac1{\\gamma }</span><p>The first relation shows how severe forward arrival compression becomes. The second gives the angular scale of the beam, not a hard-edged cone.</p>",
    "heading": "Circular motion becomes a curtate-cycloid-like curve",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> An electron has <span class=\"fl-inline\">\\gamma=100</span>. Estimate <span class=\"fl-inline\">1-\\beta</span> and the angular scale of its radiation beam.</p><p><b>Solution.</b> Subtracting nearly equal numbers loses precision. Instead use the exact identity</p><span class=\"fl-display\">1-\\beta=\\frac{1-\\beta^2}{1+\\beta}=\\frac{1}{\\gamma^2(1+\\beta)}.</span><p>Replacing <span class=\"fl-inline\">1+\\beta</span> by <span class=\"fl-inline\">2</span> gives</p><span class=\"fl-display\">1-\\beta \\simeq\\frac1{2\\gamma ^2}=\\frac1{2(100)^2}=5.0\\times10^{-5}</span><p>At angle <span class=\"fl-inline\">\\theta</span> between the velocity and the line of sight, the arrival-time factor is <span class=\"fl-inline\">1-\\beta\\cos\\theta</span>. For small angles it is approximately <span class=\"fl-inline\">(\\gamma^{-2}+\\theta^2)/2</span>. The angular term becomes comparable with the forward term when</p><span class=\"fl-display\">\\theta _{\\mathrm{beam}}\\sim\\frac1{100}=0.010\\ \\mathrm{rad}=0.57^\\circ</span><p>Directly forward, the arrival-time interval is compressed by a factor near <span class=\"fl-inline\">20\\,000</span>. The angular scale describes how quickly this compression changes, with no sharp cutoff at its edge.</p>",
    "heading": "Worked Example 2 - Relativistic compression factors",
    "kind": "example"
   },
   {
    "body": "<p>Does the sharp apparent cusp mean the electron moves faster than <i>c</i>?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. The apparent curve is a retarded-time construction, not the physical trajectory. The physical electron remains subluminal. The sharpness arises because emission events occur at different positions and their signals have changing travel times.</p>"
   },
   {
    "heading": "Worked Example 2A · A finite sweep of the beam",
    "kind": "example",
    "body": "<p>Take a circular orbit of radius <span class=\"fl-inline\">R=3.00\\ \\mathrm m</span> and <span class=\"fl-inline\">\\gamma=100</span>. A distant observer lies along the tangent at the middle of an arc extending from angle <span class=\"fl-inline\">-a</span> to <span class=\"fl-inline\">+a</span>, where <span class=\"fl-inline\">a=1/\\gamma</span>. How long does the electron spend on this arc, and over what interval do the endpoint signals arrive?</p><p><b>Solution.</b> The arc length is <span class=\"fl-inline\">2Ra</span>. The projected advance toward the observer is the shorter chord <span class=\"fl-inline\">2R\\sin a</span>. Divide these distances by the particle and light speeds respectively.</p><span class=\"fl-display\">\\Delta t_{\\rm emit}=\\frac{2Ra}{\\beta c}\\approx200\\ \\mathrm{ps},</span><span class=\"fl-display\">\\Delta t_{\\rm arr}=\\frac{2R}{c}\\left(\\frac a\\beta-\\sin a\\right).</span><p>The two terms nearly cancel. Keeping <span class=\"fl-inline\">1/\\beta\\approx1+1/(2\\gamma^2)</span> and <span class=\"fl-inline\">\\sin a\\approx a-a^3/6</span> gives</p><span class=\"fl-display\">\\Delta t_{\\rm arr}\\approx\\frac{4R}{3c\\gamma^3}\\approx13.3\\ \\mathrm{fs}.</span><p>Both the speed deficit and the curvature of the orbit contribute at the same order. This is an interval between chosen directions on the orbit, rather than a precise definition of the pulse width.</p>"
   },
   {
    "heading": "Self-check · Doubling the electron energy",
    "kind": "check",
    "body": "<p>At fixed radius and high energy, double <span class=\"fl-inline\">\\gamma</span> and again use the arc from <span class=\"fl-inline\">-1/\\gamma</span> to <span class=\"fl-inline\">+1/\\gamma</span>. By what factors do the emission and reception intervals change?</p>",
    "answer": "<p>At high energy <span class=\"fl-inline\">v\\simeq c</span>, so halving the swept angle halves the emission interval. With <span class=\"fl-inline\">a=1/\\gamma</span>, the reception interval is much more sensitive to the Lorentz factor,</p><span class=\"fl-display\">\\Delta t_{\\rm arr}\\simeq\\frac{4R}{3c\\gamma^3},\\qquad \\frac{\\Delta t'_{\\rm arr}}{\\Delta t_{\\rm arr}}\\simeq\\frac1{2^3}.</span><p>The emission interval falls from about <span class=\"fl-inline\">200</span> to <span class=\"fl-inline\">100\\,\\mathrm{ps}</span>. The arrival interval falls from about <span class=\"fl-inline\">13.3</span> to <span class=\"fl-inline\">1.67\\,\\mathrm{fs}</span>. The extra factor of four comes from stronger compression of the arrival times.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Synchrotron radiation",
  "page": 9,
  "groups": [
   {
    "body": "<p>A charge in a uniform magnetic field experiences</p><span class=\"fl-display\">\\mathbf F=q\\mathbf v\\times\\mathbf B</span><p>If velocity is perpendicular to <b><i>B</i></b>, the force is perpendicular to motion. It changes momentum direction without doing work, because <b><i>F</i></b><i>·</i><b><i>v</i></b><i>=0</i>. For circular motion of radius <i>R</i>, a small change in momentum direction <i>dθ</i> satisfies</p><span class=\"fl-display\">\\frac{dp_\\perp}{dt}=\\frac{p\\,d\\theta }{dt}=|q|vB</span><p>Since <i>v=R dθ/dt</i>,</p><span class=\"fl-display\">p=|q|BR</span><p>The orbital angular frequency is</p><span class=\"fl-display\">\\omega _{\\mathrm{orb}}=\\frac vR=\\frac{|q|vB}p</span><p>Relativistically <i>p=γ mv</i>, so</p><span class=\"fl-display\">\\omega _{\\mathrm{orb}}=\\frac{|q|B}{\\gamma  m}</span><p>Increasing energy at fixed field increases radius and slows the orbital angular frequency relative to the nonrelativistic cyclotron value.</p>",
    "heading": "Circular motion in a magnetic field",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> An ultrarelativistic electron follows a circle in a <i>1.00 T</i> field with radius <i>3.34 m</i>. Find <i>pc</i> in electron-volts and estimate total energy.</p><p><b>Solution.</b> For a circular orbit perpendicular to the field the momentum vector turns at angular speed <span class=\"fl-inline\">v/R</span>. Its rate of change has magnitude <span class=\"fl-inline\">pv/R</span>. Equate this to <span class=\"fl-inline\">|q|vB</span> and cancel <span class=\"fl-inline\">v</span> to obtain <span class=\"fl-inline\">p=|q|BR</span>, valid also at relativistic speed. Multiplying by <span class=\"fl-inline\">c</span> gives</p><span class=\"fl-display\">pc=|q|BRc=(1.602\\times10^{-19}\\ \\mathrm C)(1.00\\ \\mathrm T)\\allowbreak(3.34\\ \\mathrm m)(2.998\\times10^8\\ \\mathrm{m\\,s^{-1}})=1.60\\times10^{-10}\\ \\mathrm J</span><p>Divide by <span class=\"fl-inline\">1.602\\times10^{-19}\\ \\mathrm{J/eV}</span> to convert the energy scale.</p><span class=\"fl-display\">pc=1.00\\times10^9\\ \\mathrm{eV}=1.00\\ \\mathrm{GeV}</span><p>The rest energy of the electron is only <span class=\"fl-inline\">0.511\\ \\mathrm{MeV}</span>. In quadrature with <span class=\"fl-inline\">pc</span> it gives</p><span class=\"fl-display\">E=\\sqrt{p^2c^2+m^2c^4}\\simeq1.00\\ \\mathrm{GeV}</span><p>The product <span class=\"fl-inline\">BR=p/|q|</span> is the magnetic rigidity. The sign of the charge sets the sense of bending, while the curvature magnitude determines momentum per unit charge.</p>",
    "heading": "Worked Example 3 - Momentum from magnetic rigidity",
    "kind": "example"
   },
   {
    "body": "<p>A nonrelativistic charge completing a circle produces a field dominated by its orbital frequency. A highly relativistic charge sends a narrow pulse to an observer once per orbit. A periodic train of narrow pulses requires many Fourier harmonics. The shorter each pulse, the higher the significant frequencies.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-34T-11-16.webp\" alt=\"Relativistic circular motion beams radiation near the forward tangent · narrow cone about tangent · curved relativistic path\"></button><figcaption>A relativistic charge on a curved orbit sweeps a narrow radiation cone past an observer, producing a short pulse.</figcaption></figure><p>A modern characteristic angular-frequency estimate for perpendicular circular motion is</p><span class=\"fl-display\">\\omega _c=\\frac32\\frac{c\\gamma ^3}R</span><p>This result contains the <i>γ<sup>3</sup></i> scaling that refines a naive \"differentiate the cusp twice\" estimate. It is a characteristic spectral scale, not a single monochromatic frequency. Synchrotron radiation has a broad continuum and an angular, spectral, and polarization distribution.</p><p>The radiation is linearly polarized in the orbit plane geometry described by the lecture, with electric field associated with transverse apparent acceleration. For helical motion, projection and pitch-angle distributions shape the observed polarization. Magnetic force alone does no work, but the accelerating charge radiates; an accelerator's electric system must replenish the energy lost.</p>",
    "heading": "Pulse beaming and a broad spectrum",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Find <i>γ</i> and the beaming angle for an electron with total energy <i>1.00 GeV</i>.</p><p><b>Solution.</b> The given energy is total energy, so <span class=\"fl-inline\">E=\\gamma mc^2</span> already includes the rest contribution. Express both energies in MeV before taking the ratio.</p><span class=\"fl-display\">\\gamma =\\frac E{mc^2}=\\frac{1000\\ \\mathrm{MeV}}{0.511\\ \\mathrm{MeV}}=1.96\\times10^3</span><p>Use the reciprocal of the unrounded ratio to estimate the angular scale.</p><span class=\"fl-display\">\\theta _{\\mathrm{beam}}\\sim\\frac1{\\gamma }=5.11\\times10^{-4}\\ \\mathrm{rad}=0.0293^\\circ</span><p>The strongest part of the pulse arrives as the velocity sweeps within roughly half a milliradian of the line of sight. Raising the total energy narrows this angular range.</p>",
    "heading": "Worked Example 4 - Beaming by a one-GeV electron",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Use <span class=\"fl-inline\">R=3.34\\ \\mathrm m</span> and <span class=\"fl-inline\">\\gamma\\approx1.96\\times10^3</span> from the one-GeV example. Estimate the characteristic synchrotron angular frequency and the corresponding vacuum wavelength.</p><p><b>Solution.</b> The beam sweep shortens the emission interval by one power of <span class=\"fl-inline\">\\gamma</span>, and the arrival-time effect contributes two more. Use the spectral scale <span class=\"fl-inline\">\\omega_c=3c\\gamma^3/(2R)</span>, retaining <span class=\"fl-inline\">\\gamma\\approx1957</span> before cubing.</p><span class=\"fl-display\">\\omega _c=\\frac32\\frac{(2.998\\times10^8)(1.957\\times10^3)^3}{3.34}\\simeq1.01\\times10^{18}\\ \\mathrm{rad\\,s^{-1}}</span><p>A cycle contains <span class=\"fl-inline\">2\\pi</span> radians. Convert <span class=\"fl-inline\">\\omega_c</span> to ordinary frequency before using <span class=\"fl-inline\">\\lambda=c/f</span>.</p><span class=\"fl-display\">\\lambda _c=\\frac{2\\pi c}{\\omega _c}=\\frac{2\\pi(2.998\\times10^8)}{1.01\\times10^{18}}=1.87\\times10^{-9}\\ \\mathrm m</span><p>The factor <span class=\"fl-inline\">\\gamma^3\\approx7.5\\times10^9</span> accounts for the enormous separation between a meter-scale orbit and nanometer-scale radiation. This wavelength characterizes a broad spectrum.</p>",
    "heading": "Worked Example 5 - Characteristic synchrotron wavelength",
    "kind": "example"
   },
   {
    "body": "<p>A sharp pulse is not colorless. Fourier analysis says that a short time feature contains a wide frequency range. A diffraction grating redirects different frequency components into different angles. The lecture's time-domain picture imagines the pulse driving successive grating elements; their delayed secondary pulses add into oscillatory trains in particular directions. A smoother, slowly varying incident pulse produces far less high-frequency structure because delayed replicas differ only slightly.</p>",
    "heading": "A grating analyzes a pulse",
    "major": true
   },
   {
    "body": "<p>How can a pulse of synchrotron radiation received once per orbit contain frequencies far above the orbit frequency? As a toy model, take a rectangular pulse of duration <span class=\"fl-inline\">\\tau=10^{-4}T</span> repeated every period <span class=\"fl-inline\">T</span>. Where is the first zero of the harmonic envelope?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p>Periodicity fixes the frequency spacing <span class=\"fl-inline\">1/T</span>. For a rectangular pulse centered at <span class=\"fl-inline\">t=0</span>, divide the <span class=\"fl-inline\">n</span>th Fourier coefficient by the zero-frequency coefficient to remove the pulse height.</p><span class=\"fl-display\">\\frac{c_n}{c_0}=\\frac1\\tau\\int_{-\\tau/2}^{\\tau/2}e^{-2\\pi i n t/T}\\,dt.</span><p>Integrating the exponential at the two pulse edges gives</p><span class=\"fl-display\">\\frac{\\sin(\\pi n\\tau/T)}{\\pi n\\tau/T}.</span><p>The first positive zero occurs at <span class=\"fl-inline\">n\\tau/T=1</span>, or <span class=\"fl-inline\">n=T/\\tau=10^4</span>. Thousands of harmonics fit below that zero. A real synchrotron pulse has a different shape, but the brief time during which the beam sweeps past a detector still permits very high frequencies, including x rays for sufficiently energetic electrons.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Cosmic synchrotron radiation",
  "page": 13,
  "groups": [
   {
    "body": "<p>The Crab Nebula offers the lecture's astrophysical example. Some filaments show atomic emission lines: discrete frequencies associated with transitions in gas. The central diffuse region has a broad continuum and significant linear polarization. A continuous spectrum that is polarized and emitted by a transparent region points toward relativistic electrons spiraling in magnetic fields rather than ordinary thermal line emission alone.</p><p>The observed electric-vector orientation is related to the magnetic field projected on the sky. In the simple optically thin synchrotron picture, the electric polarization tends to be perpendicular to the projected magnetic-field direction. Spatially resolved images through different polarizer angles can therefore map ordered field structure. Real inference must consider line-of-sight integration, Faraday rotation, tangled fields, optical depth, and instrument response.</p><p>The electrons may also have velocity along <b><i>B</i></b>, creating helical trajectories. The magnetic force has no component parallel to the field. Radiation comes from the transverse curvature, while the parallel motion transports the radiating particle through the region.</p>",
    "heading": "A continuum with polarization",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> In an optically thin region at a wavelength where Faraday rotation is negligible, the measured synchrotron electric vector is oriented east-west. What simple projected magnetic-field direction is inferred, and what caveat should accompany it?</p><p><b>Solution.</b> For optically thin synchrotron emission from a region with an ordered field, the projected magnetic field is perpendicular to the observed linear polarization if propagation has not rotated it. Measure position angle from north toward east. An east-west electric vector has <span class=\"fl-inline\">\\chi_E=90^\\circ</span>, giving</p><span class=\"fl-display\">\\chi_B=\\chi_E+90^\\circ=180^\\circ\\equiv0^\\circ\\pmod{180^\\circ}.</span><p>The inferred magnetic <b>axis</b> runs north-south. Reversing the field leaves this polarization direction unchanged. The observation alone does not give the field's polarity or its component along the line of sight.</p><p>A linear analyzer aligned east-west maximizes transmission of the polarized component. Turning it by <span class=\"fl-inline\">90^\\circ</span> minimizes that contribution. Several emitting regions or rotation along the path can change the observed angle, so assigning it to one local field requires the stated assumptions.</p>",
    "heading": "Worked Example 6 - Polarization as a field diagnostic",
    "kind": "example"
   },
   {
    "body": "<p>Relativistic electrons lose energy by radiating, so a persistent nebular source needs continuing particle injection or acceleration. The lecture correctly identifies the longevity problem as physically important. Modern pulsar-wind models attribute much of the Crab's high-energy particle supply to the central neutron star and its wind, while the detailed conversion of electromagnetic energy into the observed particle distribution remains an active plasma-physics problem.</p><p>The continuum's shape encodes the electron energy distribution and magnetic field, but the inference is not one-to-one without assumptions. Synchrotron cooling steepens energetic-particle spectra; self-absorption can turn over low frequencies; inverse-Compton losses can compete. The chapter's central evidential chain remains robust: continuum plus polarization plus morphology is strong evidence for relativistic charges and organized magnetic fields.</p>",
    "heading": "Energy supply and modern context",
    "major": true
   },
   {
    "body": "<p>Why does a continuous spectrum alone not prove synchrotron radiation?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> Thermal matter, scattering by dust, and other mechanisms can also produce continua. Polarization, spectral shape, transparency, variability, and morphology provide the combined evidence needed to distinguish mechanisms.</p>"
   },
   {
    "heading": "Self-check · Two unresolved regions",
    "kind": "check",
    "body": "<p>Two independent synchrotron regions each contribute the same linearly polarized intensity <span class=\"fl-inline\">I_p</span>. Their electric vectors are perpendicular on the sky. What polarized signal does a rotating linear analyzer record if the regions are unresolved? Must each region have a disordered field?</p>",
    "answer": "<p>If the analyzer makes angle <span class=\"fl-inline\">\\alpha</span> with the first axis, the two independent contributions add in intensity.</p><span class=\"fl-display\">I(\\alpha)=I_p\\cos^2\\alpha+I_p\\sin^2\\alpha=I_p.</span><p>The transmitted intensity is constant. The unresolved sum has no net linear polarization even though each region can have a strongly ordered field. Any unpolarized background adds another constant.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Bremsstrahlung",
  "page": 14,
  "groups": [
   {
    "body": "<p>The German word <b>bremsstrahlung</b> means braking radiation. The name includes radiation from acceleration in the broader vector sense: a charge can radiate when its velocity changes direction even if its speed changes little. A fast electron passing near a nucleus feels a strong Coulomb force and its trajectory bends. In the electron's apparent-motion curve, that small physical kink can become a short, high-curvature feature when the electron moves nearly toward the observer. The radiated field is correspondingly brief and strong.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-34T-14-13.webp\" alt=\"Acceleration makes a pulse whose observed frequency depends on motion · deflection launches a pulse forward Doppler compression\"></button><figcaption>A relativistic electron deflected near a nucleus emits a forward pulse; compressed arrival times raise observed frequencies.</figcaption></figure><p>The radiation is concentrated mainly within an angular scale of order <i>1/γ</i> around the instantaneous electron velocity. This is not because radiation exists only forward in the electron's rest frame. Lorentz transformation of angles and arrival times concentrates radiation into the laboratory forward cone. A target therefore produces a beam roughly aligned with the incident high-energy electrons.</p>",
    "heading": "Radiation from a rapid deflection",
    "major": true
   },
   {
    "body": "<p>A brief, nonperiodic acceleration produces a continuum of frequencies rather than discrete orbital harmonics. In the quantum description, an electron can emit photons with a range of energies up to a kinematic endpoint no greater than the incident kinetic energy, aside from small nuclear recoil and other target processes:</p><span class=\"fl-display\">E_{\\gamma ,\\max}\\lesssim K_e</span><p>The nuclear electric field provides the large acceleration. A heavy nucleus is useful because its strong Coulomb field increases production probability and its large mass accepts momentum with relatively little recoil energy. High-atomic-number materials such as tungsten are therefore common x-ray and high-energy photon targets. Actual yield, angular distribution, energy loss, multiple scattering, heating, and shielding require quantum electrodynamics and transport calculations; the apparent-motion construction supplies the classical reason for forward pulsing.</p><p>Bremsstrahlung differs from synchrotron radiation in geometry. Synchrotron radiation comes from sustained curvature in a magnetic field and can form a periodic pulse train. Bremsstrahlung comes from discrete deflections in matter and is generally nonperiodic. Both are caused by accelerated charges and both are forward-beamed when the emitter is ultrarelativistic.</p>",
    "heading": "Spectrum, energy, and target",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> An electron with <span class=\"fl-inline\">5.00\\ \\mathrm{MeV}</span> of kinetic energy is stopped in a target. Estimate the shortest possible bremsstrahlung wavelength, neglecting target recoil energy.</p><p><b>Solution.</b> The electron remains in the final state, so its rest energy is still present. In the limiting case a single photon takes the available kinetic energy and the heavy target accepts the momentum mismatch with negligible energy cost. Since photon energy decreases with wavelength,</p><span class=\"fl-display\">\\lambda _{\\min}=\\frac{hc}{E_{\\max}}</span><p>use <span class=\"fl-inline\">E_{\\max}=5.00\\times10^6\\ \\mathrm{eV}</span> with <span class=\"fl-inline\">hc</span> expressed in electron-volt meters.</p><span class=\"fl-display\">\\lambda _{\\min}=\\frac{1.23984\\times10^{-6}\\ \\mathrm{eV\\,m}}{5.00\\times10^6\\ \\mathrm{eV}}=2.48\\times10^{-13}\\ \\mathrm m</span><p>This is an endpoint for one photon. Other energy transfers leave less for that photon and hence a longer wavelength. As a scale check, a <span class=\"fl-inline\">1\\ \\mathrm{keV}</span> photon has wavelength about <span class=\"fl-inline\">1.24\\ \\mathrm{nm}</span>. Multiplying the energy by <span class=\"fl-inline\">5000</span> divides that wavelength by <span class=\"fl-inline\">5000</span>.</p>",
    "heading": "Worked Example 7 - Bremsstrahlung endpoint wavelength",
    "kind": "example"
   },
   {
    "body": "<p>Does \"braking radiation\" require the electron's speed to decrease?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. Radiation occurs whenever velocity changes, including a change in direction. A transverse Coulomb deflection can radiate strongly even if the speed before and after is nearly the same.</p>"
   },
   {
    "body": "<p>High-energy bremsstrahlung penetrates matter and can create secondary particles or showers. A laboratory source needs shielding, interlocks, thermal design, and radiation monitoring. A worked energy endpoint is not a design prescription. The classical chapter also cannot predict discrete photon statistics, quantum screening, the exact nuclear form factor, or pair-production cascades. These are modern limits, not defects in the retarded-time lesson.</p>",
    "heading": "Safety and model limits",
    "major": true
   },
   {
    "heading": "Self-check · Who takes the leftover momentum?",
    "kind": "check",
    "body": "<p>Why must the target participate even in the negligible-recoil-energy limit? For the same electron with kinetic energy <span class=\"fl-inline\">K=5.00\\ \\mathrm{MeV}</span>, estimate the target momentum if the photon goes straight ahead and the electron stops. Use <span class=\"fl-inline\">mc^2=0.511\\ \\mathrm{MeV}</span>.</p>",
    "answer": "<p>The incoming electron has <span class=\"fl-inline\">E=K+mc^2</span> and hence</p><span class=\"fl-display\">p_ec=\\sqrt{K(K+2mc^2)}\\approx5.49\\ \\mathrm{MeV}.</span><p>A forward photon of energy <span class=\"fl-inline\">5.00\\ \\mathrm{MeV}</span> carries <span class=\"fl-inline\">5.00\\ \\mathrm{MeV}/c</span> of momentum. The target must take about <span class=\"fl-inline\">0.49\\ \\mathrm{MeV}/c</span> forward. For large target mass <span class=\"fl-inline\">M</span> the energy cost <span class=\"fl-inline\">p_{\\rm target}^2/(2M)</span> is small even though the momentum transfer is finite.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "The Doppler effect",
  "page": 16,
  "groups": [
   {
    "body": "<p>Suppose an atom has proper oscillation frequency <i>ω<sub>0</sub></i>, measured in its own rest frame, and moves directly toward an observer at speed <i>v</i>. There are two distinct factors.</p><ul><li>1 <b>Arrival-time compression:</b> during one laboratory source interval, the source moves closer, so the next crest has a shorter path. This contributes <i>1/(1-β)</i>.</li><li>2 <b>Time dilation:</b> the moving atom's internal clock runs slowly in the observer frame. Its laboratory oscillation frequency is <i>ω<sub>0</sub>/γ=ω<sub>0</sub>√(1-β<sup>2</sup>)</i>.</li></ul><p>Multiplying gives</p><span class=\"fl-display\">\\frac{\\omega _{\\mathrm{obs}}}{\\omega_0 }=\\frac{\\sqrt{1-\\beta ^2}}{1-\\beta }=\\sqrt{\\frac{1+\\beta }{1-\\beta }}=\\gamma (1+\\beta )</span><p>for direct approach. For direct recession,</p><span class=\"fl-display\">\\frac{\\omega _{\\mathrm{obs}}}{\\omega_0 }=\\sqrt{\\frac{1-\\beta }{1+\\beta }}=\\gamma (1-\\beta )</span><p>These formulas are reciprocal. Approach produces a blueshift; recession produces a redshift.</p><p>At low speed,</p><span class=\"fl-display\">\\sqrt{\\frac{1+\\beta }{1-\\beta }}\\simeq1+\\beta +\\frac{\\beta ^2}2+\\cdots</span><p>The first-order term is the familiar classical Doppler shift. The second-order structure contains relativistic time dilation.</p>",
    "heading": "Two effects must be combined",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A source approaches directly at <i>v=0.600c</i> and emits a rest-frame spectral line at <i>500 nm</i>. Find the observed frequency factor and wavelength.</p><p><b>Solution.</b> Let <span class=\"fl-inline\">T_0</span> be the proper emission period. Successive crests leave the source <span class=\"fl-inline\">\\gamma T_0</span> apart in the detector frame. The source moves closer during this interval, so the observed period is <span class=\"fl-inline\">\\gamma T_0(1-\\beta)</span>. Taking its reciprocal relative to the original frequency gives</p><span class=\"fl-display\">D=\\sqrt{\\frac{1+0.600}{1-0.600}}=\\sqrt{\\frac{1.600}{0.400}}=2.000</span><p>In vacuum the product of frequency and wavelength remains <span class=\"fl-inline\">c</span>. Divide the rest wavelength by this factor.</p><span class=\"fl-display\">\\lambda _{\\mathrm{obs}}=\\frac{500\\ \\mathrm{nm}}{2.000}=250\\ \\mathrm{nm}</span><p>The line moves from the visible range to the ultraviolet. As <span class=\"fl-inline\">\\beta</span> tends to zero, the frequency factor tends to one. Reversing the motion gives the reciprocal factor.</p>",
    "heading": "Worked Example 8 - A factor-of-two relativistic blueshift",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> The same <i>500 nm</i> line is emitted by a source receding at <i>0.100c</i>. Find its observed wavelength.</p><p><b>Calculation.</b> Frequency factor is</p><span class=\"fl-display\">D_{\\mathrm{rec}}=\\sqrt{\\frac{0.900}{1.100}}=0.9045</span><p>Therefore</p><span class=\"fl-display\">\\lambda _{\\mathrm{obs}}=\\frac{500\\ \\mathrm{nm}}{0.9045}=553\\ \\mathrm{nm}</span><p><b>Interpretation.</b> Recession shifts the line toward longer, redder wavelength.</p><p><b>Reasonableness check.</b> The low-speed estimate <i>λ<sub>obs</sub>≈λ<sub>0</sub>(1+β)=550 nm</i> is close; the exact result contains higher-order corrections.</p>",
    "heading": "Worked Example 9 - Relativistic recession",
    "kind": "example"
   },
   {
    "body": "<p>In a medium such as air, sound distinguishes source motion from observer motion because the medium selects a preferred rest frame. In vacuum special relativity has no preferred inertial frame. A source approaching an observer and an observer approaching a source at the same relative speed must yield the same measured frequency ratio when rest-frame frequencies and directions are described consistently.</p><p>One physical derivation counts phase crossings. A stationary wave in frame <i>S</i> has phase <i>ω t-kx</i>. An observer moving through it samples both temporal oscillation and spatial phase. The observer's proper time differs from coordinate time by <i>γ</i>, producing a relativistic combination of <i>ω</i> and <i>k</i>. That combination leads naturally to the wave four-vector.</p>",
    "heading": "Moving source versus moving observer",
    "major": true
   },
   {
    "body": "<p>Sign conventions become treacherous for oblique rays. Define them explicitly. Let frame <i>S'</i> move with velocity <i>+v</i><b><i>x</i></b> relative to <i>S</i>, using</p><span class=\"fl-display\">x'=\\gamma(x-vt),\\quad t'=\\gamma\\left(t-\\frac{vx}{c^2}\\right)</span><p>Let a light wave in <i>S</i> propagate at angle <i>θ</i> from <i>+</i><span class=\"fl-inline\">\\hat{\\mathbf{x}}</span>, so <i>k<sub>x</sub>=(ω/c)cosθ</i>. Phase invariance gives</p><span class=\"fl-display\">\\omega '=\\gamma (\\omega -vk_x)=\\gamma \\omega (1-\\beta \\cos \\theta )</span><p>If light travels toward the moving observer from the <i>+</i><span class=\"fl-inline\">\\hat{\\mathbf{x}}</span> direction, its propagation vector points along <i>-</i><span class=\"fl-inline\">\\hat{\\mathbf{x}}</span>, so <i>cosθ=-1</i> and</p><span class=\"fl-display\">\\omega '=\\gamma \\omega (1+\\beta )</span><p>The formula's sign now follows from a drawn propagation arrow rather than the vague word \"toward.\"</p>",
    "heading": "General Doppler formula with a declared boost",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> In frame <span class=\"fl-inline\">S</span> a vacuum wave propagates at <span class=\"fl-inline\">\\theta=120^\\circ</span> from <span class=\"fl-inline\">+x</span>. Frame <span class=\"fl-inline\">S'</span> moves along <span class=\"fl-inline\">+x</span> at <span class=\"fl-inline\">0.300c</span>. Find <span class=\"fl-inline\">\\omega'/\\omega</span>.</p><p><b>Solution.</b> Insert <span class=\"fl-inline\">k_x=(\\omega/c)\\cos\\theta</span> into <span class=\"fl-inline\">\\omega'=\\gamma(\\omega-vk_x)</span>. The Lorentz factor is</p><span class=\"fl-display\">\\gamma =\\frac1{\\sqrt{1-0.300^2}}=1.048</span><p>Use <span class=\"fl-inline\">\\cos120^\\circ=-0.500</span> and retain the full precision of the square root.</p><span class=\"fl-display\">\\frac{\\omega '}{\\omega }=\\gamma [1-\\beta \\cos \\theta ]=\\frac{1-(0.300)(-0.500)}{\\sqrt{1-0.300^2}}\\approx1.20553</span><p>The negative <span class=\"fl-inline\">x</span> component of the propagation direction means the observer is moving partly into the wave. The measured frequency increases. A wave traveling along <span class=\"fl-inline\">+x</span> would instead give the smaller factor <span class=\"fl-inline\">\\gamma(1-\\beta)&lt;1</span>.</p>",
    "heading": "Worked Example 10 - Oblique Doppler shift",
    "kind": "example"
   },
   {
    "body": "<p>Why is <span class=\"fl-inline\">\\omega_0/(1-\\beta)</span> incomplete for an atom approaching the observer head-on? Compare this expression with the relativistic prediction at <span class=\"fl-inline\">\\beta=0.80</span>.</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p>The shortening path reduces the arrival interval by a factor <span class=\"fl-inline\">1-\\beta</span>. But the laboratory interval between emissions is already longer than the atom's proper period by <span class=\"fl-inline\">\\gamma</span>. Thus</p><span class=\"fl-display\">\\frac{\\omega}{\\omega_0}=\\frac{1}{\\gamma(1-\\beta)}=\\frac{\\sqrt{1-\\beta^2}}{1-\\beta}.</span><p>The path change alone gives a factor of <span class=\"fl-inline\">5</span>. Time dilation multiplies it by <span class=\"fl-inline\">0.60</span>, leaving a factor of <span class=\"fl-inline\">3</span>.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "The ω,k four-vector",
  "page": 19,
  "groups": [
   {
    "body": "<p>A plane wave can be written</p><span class=\"fl-display\">\\Psi(\\mathbf r,t)=A\\cos (\\omega  t-\\mathbf k\\cdot \\mathbf r+\\phi _0)</span><p>All observers describing the same event must agree on the wave phase there. A crest cannot be a crest in one inertial frame and an unrelated phase at the identical spacetime event in another. Therefore</p><span class=\"fl-display\">\\Phi=\\omega  t-\\mathbf k\\cdot \\mathbf r</span><p>is Lorentz invariant.</p><p>Write the spacetime event and wave four-vector as</p><span class=\"fl-display\">X^\\mu=(ct,\\mathbf r),\\quad  K^\\mu=\\left(\\frac{\\omega }c,\\mathbf k\\right)</span><p>With metric sign convention <i>+---</i>,</p><span class=\"fl-display\">K_\\mu X^\\mu=\\omega  t-\\mathbf k\\cdot \\mathbf r=\\Phi</span><p>Because the scalar phase is invariant and <i>X<sup>μ</sup></i> is a four-vector, <i>K<sup>μ</sup></i> must transform as a four-vector.</p>",
    "heading": "Phase is an invariant",
    "major": true
   },
   {
    "body": "<p>The wave vector points in the propagation direction and has magnitude</p><span class=\"fl-display\">k=\\frac{2\\pi}{\\lambda }</span><p>Its Cartesian components describe spatial phase gradients:</p><span class=\"fl-display\">k_x=k\\cos \\alpha _x,\\quad  k_y=k\\cos \\alpha _y,\\quad  k_z=k\\cos \\alpha _z</span><p>If one defines the distance in <i>x</i> over which phase changes by <i>2π</i>,</p><span class=\"fl-display\">\\lambda _x=\\frac{2\\pi}{|k_x|}=\\frac{\\lambda }{|\\cos \\alpha _x|}</span><p>This projected wavelength is not a different physical wavelength along the ray. It is the spacing of equal-phase intersections along the chosen coordinate axis.</p>",
    "heading": "Components and projected wavelengths",
    "major": true
   },
   {
    "body": "<p>For the boost convention of Section 34-6,</p><span class=\"fl-display\">\\omega '=\\gamma (\\omega -vk_x)</span><span class=\"fl-display\">k'_x=\\gamma \\left(k_x-\\frac{v\\omega }{c^2}\\right),\\quad  k'_y=k_y,\\quad  k'_z=k_z</span><p>Frequency mixes with the parallel wave-number component just as energy mixes with parallel momentum. Transverse components remain unchanged under a boost along <i>x</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-34T-21-17.webp\" alt=\"Frequency and direction form one transformed wave four-vector · frame S frame S prime · Lorentz boost · K = (omega/c, k): frequency and direction transform together\"></button><figcaption>A Lorentz boost mixes frequency with longitudinal wave number, changing both color and propagation angle while phase stays invariant.</figcaption></figure><p>For light in vacuum, <i>k=ω/c</i>, so the wave four-vector is lightlike:</p><span class=\"fl-display\">K_\\mu K^\\mu=\\left(\\frac{\\omega }c\\right)^2-k^2=0</span><p>Lorentz transformations preserve this invariant. Consequently the transformed quantities also satisfy <i>ω'=ck'</i>, consistent with every inertial observer measuring the same vacuum light speed.</p>",
    "heading": "Lorentz transformation of frequency and wave number",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A vacuum wave travels along <span class=\"fl-inline\">+x</span> in <span class=\"fl-inline\">S</span>. Frame <span class=\"fl-inline\">S'</span> moves along <span class=\"fl-inline\">+x</span> at <span class=\"fl-inline\">0.600c</span>. Find <span class=\"fl-inline\">\\omega'/\\omega</span> and <span class=\"fl-inline\">k'_x/k_x</span>, and verify the null relation.</p><p><b>Solution.</b> For a forward ray <span class=\"fl-inline\">k_x=\\omega/c</span>. In the transformed frequency <span class=\"fl-inline\">\\omega'=\\gamma(\\omega-vk_x)</span>, the second term removes the fraction <span class=\"fl-inline\">\\beta</span> before multiplication by <span class=\"fl-inline\">\\gamma=1.25</span>.</p><span class=\"fl-display\">\\frac{\\omega '}{\\omega }=\\gamma (1-\\beta )=(1.25)(0.400)=0.500</span><p>The spatial component mixes with the frequency through <span class=\"fl-inline\">k'_x=\\gamma(k_x-v\\omega/c^2)</span>. Thus</p><span class=\"fl-display\">\\frac{k'_x}{k_x}=\\gamma \\left(1-\\frac{v\\omega /c^2}{\\omega /c}\\right)=\\gamma (1-\\beta )=0.500</span><p>Both terms in the original zero invariant acquire the same squared factor.</p><span class=\"fl-display\">\\left(\\frac{\\omega '}c\\right)^2-(k'_x)^2=0</span><p>The observer chasing the wave measures half the frequency and twice the wavelength. Their product remains <span class=\"fl-inline\">c</span>.</p>",
    "heading": "Worked Example 11 - Transforming a one-dimensional light wave",
    "kind": "example"
   },
   {
    "body": "<p>If <i>k<sub>y</sub></i> is unchanged by an <i>x</i>-directed boost, why can the ray angle change?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> The longitudinal component <i>k<sub>x</sub></i> and total magnitude <i>k=ω/c</i> do change. The ratio <i>k<sub>y</sub>/k<sub>x</sub></i>, which sets direction, therefore changes even though <i>k<sub>y</sub></i> alone does not.</p>"
   },
   {
    "body": "<p>Separate Doppler and aberration formulas are consequences of one transformation. This unity supplies checks:</p><ul><li>transformed frequency and wave number must keep <i>K<sup>2</sup>=0</i> for light;</li><li>transforming forward and then with <i>-v</i> must recover the original;</li><li>the scalar phase at an event must agree in both frames;</li><li>low-speed limits must reduce to classical first-order shifts;</li><li>multiplying the wave four-vector by <i>ℏ</i> must produce the photon energy-momentum four-vector.</li></ul><p>These checks are especially useful because sign errors in verbal \"moving toward\" descriptions are common.</p>",
    "heading": "The four-vector viewpoint as an error-checker",
    "major": true
   },
   {
    "heading": "Self-check · A ray initially transverse to the boost",
    "kind": "check",
    "body": "<p>For the same <span class=\"fl-inline\">0.600c</span> boost, let the initial ray travel along <span class=\"fl-inline\">+y</span>. Find <span class=\"fl-inline\">\\omega'/\\omega</span> and the two direction cosines in <span class=\"fl-inline\">S'</span>. Does keeping <span class=\"fl-inline\">k'_y=k_y</span> keep the new direction perpendicular to <span class=\"fl-inline\">x'</span>?</p>",
    "answer": "<p>Put <span class=\"fl-inline\">k_x=0</span> and <span class=\"fl-inline\">k_y=\\omega/c</span>. Then <span class=\"fl-inline\">\\omega'=1.25\\omega</span>, <span class=\"fl-inline\">k'_x=-0.75\\,\\omega/c</span> and <span class=\"fl-inline\">k'_y=\\omega/c</span>. The new magnitude is <span class=\"fl-inline\">1.25\\,\\omega/c</span>, giving</p><span class=\"fl-display\">\\frac{\\mathbf k'}{|\\mathbf k'|}=(-0.600,0.800,0).</span><p>The direction has changed. The sum of the squared direction cosines is still one, as required by the null wave four-vector.</p>"
   }
  ]
 },
 {
  "id": "8",
  "title": "Aberration",
  "page": 22,
  "groups": [
   {
    "body": "<p>Aberration is the change in a ray's measured direction between relatively moving observers. It is not caused by a slow flight through a telescope tube in an absolute ether. It follows from Lorentz transformation of the wave four-vector.</p><p>Continue with <i>S'</i> moving at <i>+v</i><span class=\"fl-inline\">\\hat{\\mathbf{x}}</span> relative to <i>S</i>. Let the light propagation direction in <i>S</i> make angle <i>θ</i> with <i>+</i><span class=\"fl-inline\">\\hat{\\mathbf{x}}</span>:</p><span class=\"fl-display\">k_x=\\frac{\\omega }c\\cos \\theta ,\\quad  k_y=\\frac{\\omega }c\\sin \\theta</span><p>Using the transformations and dividing components by <i>k'=ω'/c</i> gives</p><span class=\"fl-display\">\\cos \\theta '=\\frac{\\cos \\theta -\\beta }{1-\\beta \\cos \\theta }</span><span class=\"fl-display\">\\sin \\theta '=\\frac{\\sin \\theta }{\\gamma (1-\\beta \\cos \\theta )}</span><p>These formulas describe the propagation vector. The direction from which an astronomer says the light \"comes\" is opposite to that vector, so a diagram is important when interpreting a telescope pointing angle.</p><p>For small <i>β</i>, a ray transverse to the motion shifts by an angle of order <i>v/c</i>. The intuitive tilted-telescope picture captures this first-order size: while light crosses the instrument, the detector moves sideways. The exact relativistic result also includes length contraction and the transformation of simultaneity.</p>",
    "heading": "A boost changes the apparent direction of light",
    "major": true
   },
   {
    "body": "<p>Suppose in <i>S</i> a wave propagates exactly along <i>+</i><span class=\"fl-inline\">\\hat{\\mathbf{y}}</span>, so <i>cosθ=0</i>. Then</p><span class=\"fl-display\">\\cos \\theta '=-\\beta ,\\quad \\sin \\theta '=\\frac1{\\gamma }</span><p>If <i>α</i> is the small tilt away from the transverse direction, then <i>sinα=β</i>, equivalent to</p><span class=\"fl-display\">\\tan\\alpha =\\gamma \\beta =\\frac{\\beta }{\\sqrt{1-\\beta ^2}}</span><p>At terrestrial orbital speeds, <i>γ</i> differs from one negligibly, and <i>α≈ v/c</i>.</p>",
    "heading": "The special transverse geometry",
    "major": true
   },
   {
    "body": "<p>Earth's orbital velocity reverses its transverse component relative to a given star over six months. The required telescope direction therefore traces a small annual ellipse on the sky. The angular scale is set by Earth's orbital speed divided by <i>c</i>, not by the star's distance. This distinguishes aberration from parallax: parallax scales inversely with distance, while aberration is a velocity effect shared in scale by distant sources.</p>",
    "heading": "Annual stellar aberration",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Estimate the maximum stellar aberration angle from Earth's orbital speed <i>v=29.8 km s<sup>−1</sup></i>.</p><p><b>Solution.</b> To first order the shift depends on the component of the observer velocity perpendicular to the incoming ray. Its largest magnitude occurs for transverse motion, when <span class=\"fl-inline\">|\\cos\\theta'|=\\beta</span> for a ray that originally had <span class=\"fl-inline\">\\cos\\theta=0</span>. The speed ratio is</p><span class=\"fl-display\">\\beta =\\frac{29.8\\times10^3\\ \\mathrm{m\\,s^{-1}}}{2.998\\times10^8\\ \\mathrm{m\\,s^{-1}}}=9.94\\times10^{-5}</span><p>The angular shift from a right angle is <span class=\"fl-inline\">\\sin^{-1}\\beta\\approx\\beta</span> radians. Convert to arcseconds.</p><span class=\"fl-display\">\\alpha =(9.94\\times10^{-5})(206265)=20.5\\ \\mathrm{arcsec}</span><p>This is the approximate maximum offset from the unboosted direction. Opposite projected velocities half an orbit apart can produce a total swing of about <span class=\"fl-inline\">41</span> arcseconds. The annual velocity effect must be separated from parallax due to Earth's changing position.</p>",
    "heading": "Worked Example 12 - The annual aberration scale",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Revisit a vacuum ray at <span class=\"fl-inline\">\\theta=120^\\circ</span> to <span class=\"fl-inline\">+x</span> in <span class=\"fl-inline\">S</span> and a boost <span class=\"fl-inline\">\\beta=0.300</span> along <span class=\"fl-inline\">+x</span>. Find the propagation angle in <span class=\"fl-inline\">S'</span> and compare its frequency with Worked Example 10.</p><p><b>Solution.</b> Use the ratio <span class=\"fl-inline\">ck'_x/\\omega'</span> for the cosine. The common Lorentz factor in the two transformed components cancels.</p><span class=\"fl-display\">\\cos \\theta '=\\frac{-0.500-0.300}{1-(0.300)(-0.500)}=\\frac{-0.800}{1.150}=-0.6957</span><p>The negative cosine and positive transverse component put the ray in quadrant II, at <span class=\"fl-inline\">\\theta'\\approx134.1^\\circ</span>. The time component gives the same Doppler factor as before.</p><span class=\"fl-display\">\\frac{\\omega '}{\\omega }=\\gamma (1-\\beta \\cos \\theta )=\\frac{1.150}{\\sqrt{1-0.300^2}}\\approx1.20553</span><p>Since <span class=\"fl-inline\">k'_y=k_y</span>, the sine is the old sine divided by the frequency factor.</p><span class=\"fl-display\">\\sin \\theta '=\\frac{\\sin 120^\\circ }{1.2055}\\approx 0.718</span><p>The positive sine is consistent with <span class=\"fl-inline\">134.1^\\circ</span>. Taking only the principal inverse sine would have placed the ray in the wrong quadrant.</p>",
    "heading": "Worked Example 13 - Doppler shift and aberration together",
    "kind": "example"
   },
   {
    "body": "<p>Two stars are nearly in the same direction. The second is twice as distant. Compare their annual aberration angles and parallaxes for the same transverse observing geometry.</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p>To leading order the aberration angle is <span class=\"fl-inline\">v_\\perp/c</span>, where <span class=\"fl-inline\">v_\\perp</span> is the observer's transverse velocity. Both stars have essentially the same angle. For <span class=\"fl-inline\">v_\\perp=30\\,\\mathrm{km/s}</span> this is about <span class=\"fl-inline\">10^{-4}\\,\\mathrm{rad}</span> or <span class=\"fl-inline\">20.6</span> arcseconds.</p><p>For a transverse baseline <span class=\"fl-inline\">b</span>, the small parallax angles instead obey</p><span class=\"fl-display\">\\frac{p_2}{p_1}\\simeq\\frac{b/(2d)}{b/d}=\\frac12.</span><p>Apparent shifts from the observer's velocity alone therefore cannot give a stellar distance.</p>"
   }
  ]
 },
 {
  "id": "9",
  "title": "The momentum of light",
  "page": 24,
  "groups": [
   {
    "body": "<p>Let a plane wave propagate along <i>+</i><span class=\"fl-inline\">\\hat{\\mathbf{z}}</span>, with electric field along <i>x</i> and magnetic field along <i>y</i>. The electric field drives a charge with transverse velocity <i>u<sub>x</sub></i>. The magnetic part of the Lorentz force has a longitudinal component:</p><span class=\"fl-display\">\\mathbf F_B=q\\mathbf u\\times\\mathbf B</span><p>For a vacuum plane wave <i>B=E/c</i>. The average forward force is therefore</p><span class=\"fl-display\">\\langle F_z\\rangle=\\frac1c\\langle qEu_x\\rangle</span><p>But <i>qE</i> is the transverse electric force and <i>qEu<sub>x</sub></i> is its instantaneous power delivered to the charge. Hence</p><span class=\"fl-display\">\\langle F_z\\rangle=\\frac1c\\frac{dW_{\\mathrm{abs}}}{dt}</span><p>Light delivering absorbed energy <i>W</i> also delivers momentum</p><span class=\"fl-display\">p_{\\mathrm{delivered}}=\\frac Wc</span><p>This classical argument is broad: it does not depend on a particular oscillator strength. It assumes the energy is absorbed and tracks the accompanying longitudinal magnetic force.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-34T-25-15.webp\" alt=\"Radiation transfers momentum when it is absorbed or reflected · absorption: p = E/c reflection transfers twice the normal momentum\"></button><figcaption>Electric force transfers energy to a driven charge while magnetic force pushes forward, giving light momentum E/c.</figcaption></figure>",
    "heading": "Magnetic force turns absorbed energy into forward momentum",
    "major": true
   },
   {
    "body": "<p>For normally incident intensity <i>I=P/A</i>, a perfectly absorbing surface experiences pressure</p><span class=\"fl-display\">p_{\\mathrm{rad,abs}}=\\frac Ic</span><p>A perfectly reflecting mirror reverses the light momentum. The momentum change is twice the incident value, so</p><span class=\"fl-display\">p_{\\mathrm{rad,refl}}=\\frac{2I}c</span><p>Real surfaces partly absorb, reflect, and transmit. Their pressure follows the net electromagnetic momentum flux. At oblique incidence, normal components and projected area must be included. The simple formulas above are for normal incidence.</p><p>When a source emits radiation in one direction, it recoils oppositely. Momentum conservation applies to the combined source-plus-field system. Radiation pressure is usually small in the laboratory because <i>c</i> is large, yet it matters for optical trapping, precision interferometers, laser cooling, spacecraft, stellar atmospheres, and dusty astrophysical systems.</p>",
    "heading": "Radiation pressure",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A <i>1000 W m<sup>−2</sup></i> beam illuminates a <i>2.00×10<sup>−2</sup> m<sup>2</sup></i> perfect mirror normally. Find radiation pressure and force.</p><p><b>Solution.</b> In time <span class=\"fl-inline\">\\Delta t</span> the incident energy is <span class=\"fl-inline\">IA\\Delta t</span>. Reflection reverses its normal momentum from <span class=\"fl-inline\">+IA\\Delta t/c</span> to <span class=\"fl-inline\">-IA\\Delta t/c</span>. Divide the opposite impulse on the mirror by <span class=\"fl-inline\">A\\Delta t</span> to obtain the pressure.</p><span class=\"fl-display\">p_{\\mathrm{rad}}=\\frac{2I}c=\\frac{2(1000)}{2.998\\times10^8}=6.67\\times10^{-6}\\ \\mathrm{Pa}</span><p>The net force is the pressure times the illuminated area.</p><span class=\"fl-display\">F=p_{\\mathrm{rad}}A=(6.67\\times10^{-6})(2.00\\times10^{-2})=1.33\\times10^{-7}\\ \\mathrm N</span><p>The intercepted power is <span class=\"fl-inline\">IA=20.0\\ \\mathrm W</span>, which gives the same <span class=\"fl-inline\">F=2P/c</span>. The result is a fraction of a micronewton.</p>",
    "heading": "Worked Example 14 - Force from a reflected beam",
    "kind": "example"
   },
   {
    "body": "<p>Quantum theory assigns a photon energy</p><span class=\"fl-display\">E_\\gamma =h\\nu=\\hbar \\omega</span><p>and momentum magnitude</p><span class=\"fl-display\">p_\\gamma =\\frac{E_\\gamma }c=\\frac h{\\lambda }=\\hbar  k</span><p>In vector form,</p><span class=\"fl-display\">\\mathbf p_\\gamma =\\hbar \\mathbf k</span><p>The relations combine elegantly:</p><span class=\"fl-display\">P_\\gamma ^\\mu=\\left(\\frac{E_\\gamma }c,\\mathbf p_\\gamma \\right)=\\hbar \\left(\\frac{\\omega }c,\\mathbf k\\right)=\\hbar  K^\\mu</span><p>Because <i>K<sup>μ</sup></i> is lightlike, photon energy-momentum is also lightlike:</p><span class=\"fl-display\">P_\\mu P^\\mu=\\frac{E_\\gamma ^2}{c^2}-p_\\gamma ^2=0</span><p>This is the massless relation <span class=\"fl-inline\">E_\\gamma=p_\\gamma c</span>. The same constant <i>ℏ</i> multiplies the temporal and spatial wave components, ensuring consistency between quantum mechanics and relativity.</p>",
    "heading": "Photon energy and momentum",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Find energy and momentum of a <i>500 nm</i> photon.</p><p><b>Solution.</b> Use <span class=\"fl-inline\">E_\\gamma=hf</span> with <span class=\"fl-inline\">f=c/\\lambda</span> and the wavelength in meters.</p><span class=\"fl-display\">E_\\gamma =\\frac{hc}{\\lambda }=\\frac{(6.626\\times10^{-34})(2.998\\times10^8)}{500\\times10^{-9}}=3.97\\times10^{-19}\\ \\mathrm J</span><p>Divide by <span class=\"fl-inline\">1.602\\times10^{-19}\\ \\mathrm{J/eV}</span> to express this in electron-volts.</p><span class=\"fl-display\">E_\\gamma =2.48\\ \\mathrm{eV}</span><p>For a photon <span class=\"fl-inline\">E_\\gamma=p_\\gamma c</span>, so the factor of <span class=\"fl-inline\">c</span> cancels from the momentum.</p><span class=\"fl-display\">p_\\gamma =\\frac h{\\lambda }=\\frac{6.626\\times10^{-34}}{500\\times10^{-9}}=1.33\\times10^{-27}\\ \\mathrm{kg\\,m\\,s^{-1}}</span><p>As a check use <span class=\"fl-inline\">p_\\gamma=1.3252\\times10^{-27}\\ \\mathrm{kg\\,m/s}</span> before rounding. Multiplying by <span class=\"fl-inline\">c</span> then recovers <span class=\"fl-inline\">3.97\\times10^{-19}\\ \\mathrm J</span> to the displayed precision. For a beam, multiplying by the photon arrival rate gives the rate of momentum delivery upon absorption.</p>",
    "heading": "Worked Example 15 - One green photon",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An initially stationary atom emits a <i>2.00 eV</i> photon along <i>+x</i>. Neglect the small change of photon energy due to recoil and find the atom's recoil momentum.</p><p><b>Calculation.</b> The photon energy is</p><span class=\"fl-display\">E_\\gamma =(2.00)(1.602\\times10^{-19})=3.20\\times10^{-19}\\ \\mathrm J</span><p>Thus</p><span class=\"fl-display\">p_\\gamma =\\frac{E_\\gamma }c=1.07\\times10^{-27}\\ \\mathrm{kg\\,m\\,s^{-1}}</span><p>Momentum conservation requires</p><span class=\"fl-display\">\\mathbf p_{\\mathrm{atom}}=-1.07\\times10^{-27}\\hat{\\mathbf x}\\ \\mathrm{kg\\,m\\,s^{-1}}</span><p><b>Interpretation.</b> Emission produces recoil in the direction opposite the photon.</p><p><b>Reasonableness check.</b> Initial total momentum is zero, and the two final momenta sum to zero under the approximation.</p>",
    "heading": "Worked Example 16 - Recoil from directional emission",
    "kind": "example"
   },
   {
    "body": "<p>Circularly polarized light also carries angular momentum. In the quantum description, photons have helicity associated with angular momentum projection <i>±ℏ</i> along propagation. The lecture uses this as another bridge between wave polarization and photon properties.</p><p>Neither \"tiny bullet\" nor \"continuous classical wave\" is complete by itself. Classical fields predict interference, diffraction, momentum flux, and radiation pressure. Photon language accounts for discrete detection and quantum emission. The equations <i>E=ℏ ω</i> and <b><i>p</i></b><i>=ℏ</i> <b><i>k</i></b> connect the descriptions rather than choosing one and discarding the other.</p>",
    "heading": "Angular momentum and the limit of a single picture",
    "major": true
   },
   {
    "body": "<p>Why does a perfect mirror feel twice the pressure of a perfect absorber at the same normal incident intensity?</p>",
    "heading": "Concept Check 9",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> Absorption changes photon momentum from <i>+E/c</i> to zero, delivering <i>E/c</i>. Reflection changes it from <i>+E/c</i> to <i>-E/c</i>, a change of <i>2E/c</i>.</p>"
   },
   {
    "heading": "Self-check · Recovering mirror force by counting photons",
    "kind": "check",
    "body": "<p>Suppose the <span class=\"fl-inline\">20.0\\ \\mathrm W</span> incident on the mirror in Worked Example 14 consists of <span class=\"fl-inline\">500\\ \\mathrm{nm}</span> photons. How many reach the mirror each second, and how does their total impulse compare with the wave calculation?</p>",
    "answer": "<p>Divide the incident power by the energy per photon. Each reflected photon transfers twice its incident momentum.</p><span class=\"fl-display\">\\dot N=\\frac{P\\lambda}{hc}\\approx5.03\\times10^{19}\\ \\mathrm{s^{-1}},</span><span class=\"fl-display\">F=\\dot N\\frac{2h}{\\lambda}=\\frac{2P}{c}\\approx1.33\\times10^{-7}\\ \\mathrm N.</span><p>At fixed power a longer wavelength gives more photons per second but less momentum per photon. These changes cancel for ideal reflection.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 29,
  "groups": [
   {
    "heading": "Integrating the chapter",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>The nine sections share a compact logic.</p><ul><li>A moving source is observed at retarded time, so longitudinal motion changes arrival intervals.</li><li>Mapping true motion into apparent transverse motion makes this compression visible geometrically.</li><li>Relativistic circular motion creates sharp forward pulses and a broad synchrotron spectrum.</li><li>Polarized cosmic continuum radiation reveals relativistic electrons and magnetic structure.</li><li>A short Coulomb deflection produces forward-beamed bremsstrahlung.</li><li>Uniform source-observer motion changes frequency through path compression and time dilation.</li><li>Frequency and wave vector are components of one Lorentz four-vector because phase is invariant.</li><li>Transforming that four-vector changes ray direction as well as frequency, producing aberration.</li><li>The magnetic field of light pushes driven charges forward, revealing momentum <i>E/c</i>, while quantum theory identifies <i>P<sup>μ</sup>=ℏ K<sup>μ</sup></i>.</li></ul><p>This chain turns a collection of effects into one theme: spacetime geometry controls how radiation phase, direction, pulse duration, energy, and momentum are described.</p>",
    "heading": "One chain of ideas",
    "major": true
   },
   {
    "body": "<p><b>First, draw arrows.</b> Mark the source velocity, light propagation direction, observer velocity, and boost direction. \"Approaching\" is not an algebraic sign.</p><p><b>Second, declare frames.</b> State which frame contains the given frequency and which frame measures the result. Say whether a frequency is a proper transition frequency.</p><p><b>Third, separate mechanisms.</b> For a moving emitter, distinguish source clock rate from changing path length. For radiation pressure, distinguish absorption from reflection.</p><p><b>Fourth, choose the invariant.</b> Wave phase and the norms of four-vectors are powerful checks. For light, verify <i>ω<sup>2</sup>/c<sup>2</sup>-k<sup>2</sup>=0</i>.</p><p><b>Fifth, test limits.</b> When <i>β→0</i>, Doppler factors approach one and aberration vanishes. When <i>γ</i> grows, beaming narrows. When reflectivity changes from zero to one, normal pressure moves from <i>I/c</i> toward <i>2I/c</i>.</p><p><b>Sixth, identify model level.</b> Apparent-motion geometry is classical. Endpoint photons, target yields, and discrete detection require quantum theory. Astrophysical inference additionally requires plasma, transfer, and instrumental models.</p>",
    "heading": "A problem-solving protocol",
    "major": true
   },
   {
    "heading": "Four deeper connections",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>The familiar <i>1/γ</i> beaming angle explains only part of the synchrotron compression. An observer receives strong radiation while the velocity vector sweeps through an angle of order <i>1/γ</i>. The laboratory time for that sweep is roughly</p><span class=\"fl-display\">\\Delta\\tau _{\\mathrm{sweep}}\\sim\\frac R{\\gamma  c}</span><p>During this interval the charge moves almost as rapidly toward the observer as its radiation. The difference between source advance and light travel supplies another compression of order <i>1-β~1/(2γ<sup>2</sup>)</i>. Multiplying scales gives</p><span class=\"fl-display\">\\Delta t_{\\mathrm{pulse}}\\sim\\frac R{\\gamma ^3c}</span><p>apart from numerical factors. The inverse pulse width therefore scales as <i>γ<sup>3</sup>c/R</i>, matching the characteristic-frequency dependence. This argument does not derive the detailed spectrum, but it shows how angular beaming and arrival timing cooperate. Merely saying \"the cone is narrow\" misses two powers of <i>γ</i>.</p>",
    "heading": "Connection 1 - Pulse width, angular sweep, and γ3"
   },
   {
    "body": "<p>Suppose one transforms frequency but forgets to transform wave number. A longitudinal Doppler shift would then seem to change <i>ω/k</i>, apparently contradicting invariant light speed. The four-vector transformation prevents that mistake. For a one-dimensional light wave,</p><span class=\"fl-display\">\\omega '=\\gamma (\\omega -vk),\\quad  k'=\\gamma \\left(k-\\frac{v\\omega }{c^2}\\right)</span><p>Insert <i>k=ω/c</i>:</p><span class=\"fl-display\">\\omega '=\\gamma \\omega (1-\\beta ),\\quad  k'=\\frac{\\gamma \\omega }c(1-\\beta )</span><p>Their ratio remains</p><span class=\"fl-display\">\\frac{\\omega '}{k'}=c</span><p>Color and wavelength change together. This is the relativistic version of the basic wave relation, and the null invariant packages it into one line.</p>",
    "heading": "Connection 2 - Why a boost cannot change c"
   },
   {
    "body": "<p>Pressure formulas can be obtained by counting photons, but the classical magnetic-force derivation is deeper than a mnemonic. If a driven charge absorbs power <i>P<sub>abs</sub></i>, its electric force does transverse work. The wave magnetic field couples that transverse velocity into a longitudinal force <i>P<sub>abs</sub>/c</i>. Thus energy transfer and momentum transfer are two faces of the same electromagnetic interaction.</p><p>For a macroscopic absorber receiving energy <i>U</i> during time <i>Δ t</i>,</p><span class=\"fl-display\">\\Delta p=\\frac Uc,\\quad  F=\\frac{\\Delta p}{\\Delta t}=\\frac Pc</span><p>Reflection doubles the result because outgoing light retains energy but reverses normal momentum. Transmission reduces the net transfer because some forward momentum exits. In all cases one should balance incoming and outgoing momentum flux rather than attach <i>I/c</i> blindly.</p>",
    "heading": "Connection 3 - Momentum flux and energy conservation"
   },
   {
    "body": "<p>A spectrum is often introduced as a list of colors, but here it records time structure and particle dynamics. A periodic smooth orbit produces a narrow set of low harmonics. A periodic sharp pulse produces many harmonics. A single sudden deflection produces a continuum. A population of electrons with many energies and pitch angles produces a broader synchrotron continuum whose shape encodes the particle distribution.</p><p>This connection works in reverse. A measured broad spectrum suggests short time scales, but it does not uniquely identify a mechanism. Synchrotron radiation, bremsstrahlung, thermal emission, and inverse-Compton scattering can overlap in frequency. Polarization, angular beaming, source size, variability, and correlations across bands are needed to reconstruct the physical history.</p>",
    "heading": "Connection 4 - Spectra are histories in disguise"
   },
   {
    "body": "<p>Consider a proposed answer for an approaching source: <i>ω<sub>obs</sub>=ω<sub>0</sub>/(1-β)</i>. Four tests expose the omission.</p><ul><li>1 <b>Reciprocity test:</b> moving the observer should give the same result at the same relative speed, but an observer transformation includes <i>γ</i>.</li><li>2 <b>Low-speed test:</b> the first-order term is correct, so a low-speed experiment may not reveal the problem.</li><li>3 <b>High-speed test:</b> at <i>β=0.6</i>, the proposed factor is <i>2.5</i>, whereas the correct factor is <i>2.0</i>.</li><li>4 <b>Four-vector test:</b> proper source frequency must be transformed as part of a rest-frame wave or emission process; ignoring time dilation does not preserve the relativistic structure.</li></ul><p>This illustrates why a plausible classical argument can be partially right. Good solutions do not merely quote the relativistic formula; they identify which physical factor repairs the classical result.</p>",
    "heading": "Mini-investigation - checking a relativistic calculation",
    "major": true
   },
   {
    "body": "<p>Relativistic formulas are compact enough that a missing <i>c</i> can hide easily. The wave four-vector's temporal component is <i>ω/c</i>, which has the same inverse-length units as <b><i>k</i></b>. The photon four-momentum's temporal component is <i>E/c</i>, which has the same momentum units as <b><i>p</i></b>. The magnetic-rigidity expression <i>qBR</i> has momentum units because a tesla equals force divided by charge times speed. Radiation pressure <i>I/c</i> has units of energy per volume, equivalent to force per area.</p><p>Scale checks are equally powerful. An optical photon carries momentum near <i>10<sup>−27</sup> kg m s<sup>−1</sup></i>, so macroscopic optical force requires a vast photon rate. Earth's orbital <i>β</i> is near <i>10<sup>−4</sup></i>, so annual aberration must be near <i>10<sup>−4</sup></i> radians. A GeV electron has <i>γ</i> near <i>2000</i>, so its beam is submilliradian and its synchrotron spectrum can extend far above its orbital frequency. If a result violates one of these scales by many powers of ten, inspect unit prefixes before inventing new physics.</p><p>A final sign check is to ask whether the observer chases or meets wavefronts. Chasing must redshift; meeting must blueshift. After obtaining the sign physically, use the Lorentz equations for magnitude. This order prevents an algebraic convention from overriding the drawn geometry.</p><p>When numerical data are rounded, preserve extra digits in <i>β</i> and <i>γ</i> until the end. Near <i>v=c</i>, subtracting rounded values can corrupt <i>1-β</i>. Compute <i>γ</i> from energy or use <i>1-β≈1/(2γ<sup>2</sup>)</i> when its ultrarelativistic conditions are satisfied, and label the approximation.</p>",
    "heading": "Dimensional and scale checks",
    "major": true
   },
   {
    "heading": "Worked synthesis - A moving photon source",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p><b>Problem.</b> A source emits <i>2.00 eV</i> photons directly forward in its rest frame. An observer sees the source approaching at <i>0.600c</i>. Find observed photon energy and momentum using both Doppler and four-vector reasoning.</p><p><b>Calculation.</b> The longitudinal factor is <i>D=2.000</i>, so</p><span class=\"fl-display\">E'=DE=4.00\\ \\mathrm{eV}</span><p>The momentum magnitude is</p><span class=\"fl-display\">p'=\\frac{E'}c=\\frac{(4.00)(1.602\\times10^{-19}\\ \\mathrm J)}{2.998\\times10^8\\ \\mathrm{m\\,s^{-1}}}=2.14\\times10^{-27}\\ \\mathrm{kg\\,m\\,s^{-1}}</span><p>Equivalently, <i>P<sup>μ</sup>=ℏ K<sup>μ</sup></i>. The same Lorentz transformation that multiplies <i>ω</i> by two multiplies the forward lightlike momentum component and energy by two.</p><p><b>Interpretation.</b> Doppler shift changes photon energy, not merely a classical wave label. Energy and momentum remain linked by <i>E'=p'c</i>.</p><p><b>Reasonableness check.</b> The original <i>2.00 eV</i> momentum would be <i>1.07×10<sup>−27</sup> kg m s<sup>−1</sup></i>; doubling frequency doubles both energy and momentum.</p>",
    "heading": "Worked Example 17 - Energy and momentum under a Doppler shift",
    "kind": "example"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 33,
  "groups": [
   {
    "body": "<p><b>Repair.</b> It is the earlier source position whose signal reaches the observer at the stated event. The charge generally moves elsewhere before arrival.</p>",
    "heading": "Misconception 1: \"Retarded position is the position where the charge is when the field arrives\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> It is a geometric reparameterization that combines source motion with light-travel delay. Only the original charge trajectory is physical.</p>",
    "heading": "Misconception 2: \"The apparent-motion curve is a second physical trajectory\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Magnetic force is perpendicular to velocity and does no work. Electric fields supply energy; the magnetic field bends momentum and sets the orbit.</p>",
    "heading": "Misconception 3: \"A magnetic field speeds an electron up around a synchrotron\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> A narrow pulse repeated once per orbit has Fourier harmonics far above the repetition frequency. Pulse width controls spectral extent.</p>",
    "heading": "Misconception 4: \"One orbit per microsecond means the spectrum cannot contain higher frequencies\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Polarization is one clue. Spectral shape, morphology, transparency, temporal behavior, and alternative emission or scattering mechanisms must also be assessed.</p>",
    "heading": "Misconception 5: \"Every polarized continuum is synchrotron radiation\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Acceleration includes directional change. A fast electron bent by a nucleus can radiate even if its speed changes little.</p>",
    "heading": "Misconception 6: \"Bremsstrahlung happens only when speed decreases\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> It includes arrival-time compression but omits time dilation of the moving source clock. The complete direct-approach factor is <i>√((1+β)/(1-β))</i>.</p>",
    "heading": "Misconception 7: \"The classical factor 1/(1-β) is the relativistic Doppler factor\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Only relative inertial motion matters in vacuum. Apparently different formulas become equal when clock rates, directions, and frames are handled consistently.</p>",
    "heading": "Misconception 8: \"Moving the source and moving the observer give different vacuum Doppler shifts\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Frequency mixes with the wave-vector component parallel to a boost. The invariant is phase; <i>(ω/c,</i><b><i>k</i></b><i>)</i> is a four-vector.</p>",
    "heading": "Misconception 9: \"Wave frequency alone is a Lorentz scalar\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> The low-speed tilted-tube picture gets the first-order size, but exact aberration follows Lorentz transformation and preserves light speed <i>c</i>.</p>",
    "heading": "Misconception 10: \"Aberration is ordinary vector addition of c and telescope velocity\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Reflection reverses field momentum. The mirror receives twice the incident normal momentum per reflected energy, even if ideal absorption is zero.</p>",
    "heading": "Misconception 11: \"A mirror feels no force because it absorbs no energy\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> A massless photon obeys <i>E=pc</i>, not <i>p=mv</i>. Its momentum is <i>h/λ=ℏ k</i>.</p>",
    "heading": "Misconception 12: \"Photons have no momentum because their rest mass is zero\"",
    "kind": "alert"
   },
   {
    "body": "<ul><li>Distant radiation depends on transverse acceleration evaluated through retarded source motion.</li><li>Longitudinal velocity changes the mapping from source time to detector time.</li><li>The apparent-motion construction adds a light-speed translation to open the trajectory and expose field-producing curvature.</li><li>Relativistic circular motion creates narrow forward pulses rather than a smooth low-frequency sinusoid.</li><li>The characteristic beaming angle is of order <i>1/γ</i>.</li><li>Magnetic bending gives <i>p=|q|BR</i> and <i>ω<sub>orb</sub>=|q|B/(γ m)</i>.</li><li>A narrow periodic pulse train has a broad harmonic spectrum; characteristic synchrotron frequency scales roughly as <i>γ<sup>3</sup>c/R</i>.</li><li>Polarized cosmic continuum radiation can diagnose relativistic electrons and projected magnetic structure.</li><li>Bremsstrahlung is continuum radiation from charged-particle deflection and is forward-beamed at high <i>γ</i>.</li><li>Relativistic Doppler shift combines changing path length with time dilation.</li><li>Direct approach gives <i>ω/ω<sub>0</sub>=√((1+β)/(1-β))</i>; recession gives the reciprocal.</li><li>For a declared boost, the general Doppler factor is <i>γ(1-βcosθ)</i>.</li><li>Plane-wave phase <i>ω t-</i><b><i>k</i></b><i>·</i><b><i>r</i></b> is invariant.</li><li>The wave four-vector is <i>K<sup>μ</sup>=(ω/c,</i><b><i>k</i></b><i>)</i>.</li><li>A vacuum light wave is lightlike: <i>K<sub>μ</sub> K<sup>μ</sup>=0</i>.</li><li>Aberration and Doppler shift are simultaneous consequences of transforming <i>K<sup>μ</sup></i>.</li><li>Annual stellar aberration has scale <span class=\"fl-inline\">v_\\oplus/c</span>, about <i>20.5</i> arcseconds.</li><li>Absorbed light transfers momentum <i>E/c</i>; reflected light can transfer <i>2E/c</i> at normal incidence.</li><li>Photon energy and momentum obey <span class=\"fl-inline\">E_\\gamma=\\hbar\\omega</span> and <span class=\"fl-inline\">\\mathbf p_\\gamma=\\hbar\\mathbf k</span>.</li><li>The relation <span class=\"fl-inline\">P^\\mu_\\gamma=\\hbar K^\\mu</span> makes wave mechanics, quantum mechanics, and relativity mutually consistent.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">t=\\tau +\\frac{R_0}c+\\frac{z(\\tau )}c,\\quad \\frac{dt}{d\\tau }=1+\\frac{v_z}c</span><span class=\"fl-display\">x'(t)=x(\\tau ),\\quad  y'(t)=y(\\tau ),\\quad  ct=c\\tau +z(\\tau )</span><span class=\"fl-display\">(E_x,E_y)=-\\frac q{4\\pi\\epsilon _0c^2R_0}\\frac{d^2(x',y')}{dt^2}</span>",
    "heading": "Retarded and apparent motion",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\beta =\\frac vc,\\quad \\gamma =\\frac1{\\sqrt{1-\\beta ^2}},\\quad 1-\\beta \\simeq\\frac1{2\\gamma ^2}</span><span class=\"fl-display\">p=|q|BR,\\quad \\omega _{\\mathrm{orb}}=\\frac{|q|vB}p=\\frac{|q|B}{\\gamma  m}</span><span class=\"fl-display\">E^2=p^2c^2+m^2c^4,\\quad \\theta _{\\mathrm{beam}}\\sim\\frac1{\\gamma }</span><span class=\"fl-display\">\\omega _c=\\frac32\\frac{c\\gamma ^3}R\\quad \\text{for the standard perpendicular circular estimate}</span>",
    "heading": "Relativistic motion and synchrotron scales",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">D_{\\mathrm{approach}}=\\frac{\\omega }{\\omega_0 }=\\sqrt{\\frac{1+\\beta }{1-\\beta }}=\\gamma (1+\\beta )</span><span class=\"fl-display\">D_{\\mathrm{recede}}=\\sqrt{\\frac{1-\\beta }{1+\\beta }}=\\gamma (1-\\beta )</span><p>For <i>S'</i> moving <i>+v</i><span class=\"fl-inline\">\\hat{\\mathbf{x}}</span> under the convention stated in the chapter,</p><span class=\"fl-display\">\\omega '=\\gamma (\\omega -vk_x)=\\gamma \\omega (1-\\beta \\cos \\theta )</span>",
    "heading": "Relativistic Doppler effect",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">K^\\mu=\\left(\\frac{\\omega }c,\\mathbf k\\right),\\quad \\Phi=K_\\mu X^\\mu=\\omega  t-\\mathbf k\\cdot \\mathbf r</span><span class=\"fl-display\">\\omega '=\\gamma (\\omega -vk_x),\\quad  k'_x=\\gamma \\left(k_x-\\frac{v\\omega }{c^2}\\right),\\quad  k'_y=k_y,\\quad  k'_z=k_z</span><span class=\"fl-display\">\\left(\\frac{\\omega }c\\right)^2-k^2=0\\quad \\text{for vacuum light}</span><span class=\"fl-display\">\\cos \\theta '=\\frac{\\cos \\theta -\\beta }{1-\\beta \\cos \\theta },\\quad \\sin \\theta '=\\frac{\\sin \\theta }{\\gamma (1-\\beta \\cos \\theta )}</span>",
    "heading": "Wave four-vector and aberration",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">p_{\\mathrm{rad,abs}}=\\frac Ic,\\quad  p_{\\mathrm{rad,refl}}=\\frac{2I}c\\quad \\text{at normal incidence}</span><span class=\"fl-display\">E_\\gamma =h\\nu=\\hbar \\omega ,\\quad \\mathbf p_\\gamma =\\frac{E_\\gamma }c\\mathbf e_k=\\hbar \\mathbf k</span><span class=\"fl-display\">P_\\gamma ^\\mu=\\hbar  K^\\mu,\\quad \\frac{E_\\gamma ^2}{c^2}-p_\\gamma ^2=0</span>",
    "heading": "Light momentum and pressure",
    "major": true
   },
   {
    "body": "<p><b>Aberration:</b> Lorentz-frame dependence of the measured direction of a light ray.</p><p><b>Apparent motion:</b> Retarded-time curve obtained by opening a charge trajectory with a light-speed translation; its transverse curvature gives the far field in the lecture's construction.</p><p><b>Arrival-time compression:</b> Reduction of detector interval because a moving source shortens the path of later emissions.</p><p><b>Beaming:</b> Concentration of radiation into a narrow angular region, typically of order <i>1/γ</i> for an ultrarelativistic charge.</p><p><b>Bremsstrahlung:</b> Broad-spectrum radiation produced when a charged particle is accelerated, especially by deflection in a nuclear electric field.</p><p><b>Critical synchrotron frequency:</b> A characteristic spectral scale proportional to <i>γ<sup>3</sup>c/R</i>, not a single emitted line.</p><p><b>Doppler factor:</b> Ratio of observed frequency to emitted rest-frame frequency for specified relative motion and direction.</p><p><b>Four-vector:</b> A four-component object that transforms under Lorentz transformations like spacetime displacement.</p><p><b>Helicity:</b> Angular-momentum projection along a particle's direction of motion; photon helicity connects circular polarization to <i>±ℏ</i>.</p><p><b>Lightlike:</b> Having zero Minkowski norm, as do vacuum wave and photon four-vectors.</p><p><b>Magnetic rigidity:</b> Momentum per charge, measured by <i>BR=p/|q|</i> for perpendicular circular motion.</p><p><b>Phase invariant:</b> The fact that <i>ω t-</i><b><i>k</i></b><i>·</i><b><i>r</i></b> has the same value for all inertial descriptions of the same event.</p><p><b>Photon:</b> Quantum of the electromagnetic field with energy <i>ℏ ω</i> and momentum <i>ℏ</i> <b><i>k</i></b>.</p><p><b>Radiation pressure:</b> Force per area caused by electromagnetic momentum flux.</p><p><b>Retarded time:</b> Earlier source time whose emitted influence reaches a specified observation event.</p><p><b>Synchrotron radiation:</b> Radiation from relativistic charges following curved paths, commonly in magnetic fields.</p><p><b>Wave four-vector:</b> <i>K<sup>μ</sup>=(ω/c,</i><b><i>k</i></b><i>)</i>, whose Lorentz transformation produces Doppler shift and aberration.</p><p><b>Wave vector:</b> Spatial phase-gradient vector of magnitude <i>2π/λ</i> pointing along propagation.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
