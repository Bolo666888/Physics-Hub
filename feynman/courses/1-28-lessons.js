Feynman.add('1-28', 'lessons', [
 {
  "id": "1",
  "title": "Electromagnetism",
  "page": 4,
  "groups": [
   {
    "body": "<p>Nineteenth-century physics contained separate empirical laws for electric forces, magnetic effects, and light. Maxwell found a mutually consistent field theory in which changing electric fields participate in producing magnetic fields and changing magnetic fields produce circulating electric fields. The resulting equations predict waves with speed</p><span class=\"fl-display\">c=\\frac1{\\sqrt{\\mu_0\\epsilon_0}}</span><p>Historically, the agreement with the measured speed of light revealed that light is electromagnetic. In the current SI, <i>c</i> is exactly <i>299 792 458 m s<sup>−1</sup></i>, while <i>ε<sub>0</sub></i> and <i>μ<sub>0</sub></i> are experimentally determined within the post-2019 SI rather than both being exact defining constants. The wave relationship remains valid in vacuum.</p><p>The synthesis changed what \"action at a distance\" meant. A source does not update the universe instantaneously. It changes fields nearby; those changes propagate. A receiver interacts locally with the fields that reach it. Radio communication over a large distance is possible because the radiative field amplitude decreases as <i>1/r</i>, more slowly than a static Coulomb field's <i>1/r<sup>2</sup></i>.</p>",
    "heading": "A synthesis rather than another force law"
   },
   {
    "body": "<p>Three inverse-power statements must be distinguished:</p><ul><li>a point charge's static electric-field amplitude scales as <i>1/r<sup>2</sup></i>;</li><li>a localized radiator's far-zone electric- and magnetic-field amplitudes scale as <i>1/r</i>;</li><li>the far-zone intensity, proportional to <i>E<sup>2</sup></i>, scales as <i>1/r<sup>2</sup></i>.</li></ul><p>There is no contradiction between a <i>1/r</i> radiation field and inverse-square spreading of power. The area of a sphere is <i>4π r<sup>2</sup></i>. If intensity is <i>P/(4π r<sup>2</sup>)</i> for an isotropic source, multiplying by the spherical area returns constant transmitted power.</p>",
    "heading": "Field amplitude is not intensity"
   },
   {
    "body": "<p>At distance <i>r<sub>1</sub>=10.0 m</i>, a far-zone wave has rms electric field <i>E<sub>rms</sub>=6.00 V m<sup>−1</sup></i>. At <i>r<sub>2</sub>=40.0 m</i>,</p><span class=\"fl-display\">E_{\\mathrm{rms}}(r_2)=E_{\\mathrm{rms}}(r_1)\\frac{r_1}{r_2}=(6.00)\\frac{10.0}{40.0}=1.50\\ \\mathrm{V\\,m^{-1}}</span><p>The intensity ratio is</p><span class=\"fl-display\">\\frac{I_2}{I_1}=\\left(\\frac{E_2}{E_1}\\right)^2=\\frac1{16}</span><p>A receiving aperture of fixed area therefore collects one sixteenth as much power, ignoring antenna-pattern and mismatch changes. A whole sphere at <i>40.0 m</i> has sixteen times the area, so the total power crossing it is unchanged in a lossless region. Confusing amplitude with intensity would incorrectly predict a factor of four rather than sixteen.</p>",
    "heading": "Worked Example 1 - Amplitude, intensity, and collected power",
    "kind": "example"
   },
   {
    "body": "<p>Once the electric and magnetic fields at a particle are known, their classical force on charge <i>q</i> is</p><span class=\"fl-display\">\\mathbf F=q(\\mathbf E+\\mathbf v\\times\\mathbf B)</span><p>The electric part acts even on a momentarily stationary charge. The magnetic part depends on the test charge's velocity and is perpendicular to both <b><i>v</i></b> and <b><i>B</i></b>. The formula describes how fields act; Maxwell's equations and source relations describe how the fields arise.</p><p>In vacuum classical electromagnetism is linear. Fields from separate sources add:</p><span class=\"fl-display\">\\mathbf E_{\\mathrm{total}}=\\sum_j\\mathbf E_j,\\quad \\mathbf B_{\\mathrm{total}}=\\sum_j\\mathbf B_j</span><p>This is vector addition at each position and time. It supports antenna arrays and interference. Material response may become nonlinear at sufficiently large fields, and quantum electrodynamics introduces effects outside the elementary classical model, but ordinary radio and optical propagation is extraordinarily well described by linear superposition.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-28T-05-17.webp\" alt=\"Electric and magnetic fields carry an electromagnetic wave · propagation · electric field E · magnetic field B\"></button><figcaption>Changing electric and magnetic fields sustain a propagating wave, while a local charge responds through the Lorentz force.</figcaption></figure>",
    "heading": "Lorentz force and source superposition"
   },
   {
    "body": "<p>At an instant, a plane wave traveling in <i>+x</i> has</p><span class=\"fl-display\">\\mathbf E=(0,300,0)\\ \\mathrm{V\\,m^{-1}},\\quad \\mathbf B=(0,0,1.00\\times10^{-6})\\ \\mathrm T</span><p>The ratio <i>E/B=3.00×10<sup>8</sup> m s<sup>−1</sup></i> is consistent with a vacuum wave. A proton moves with <b><i>v</i></b><i>=(2.00×10<sup>6</sup>,0,0) m s<sup>−1</sup></i>. Then</p><span class=\"fl-display\">\\mathbf v\\times\\mathbf B=(0,-2.00,0)\\ \\mathrm{V\\,m^{-1}}</span><p>Thus</p><span class=\"fl-display\">\\mathbf F=e(0,298,0)\\ \\mathrm{V\\,m^{-1}}=(0,4.77\\times10^{-17},0)\\ \\mathrm N</span><p>The magnetic contribution is smaller by <i>v/c≈0.00667</i>, as expected for a nonrelativistic particle co-moving with the wave. The sign check follows <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>×</i><span class=\"fl-inline\">\\hat{\\mathbf{z}}</span><i>=-</i><span class=\"fl-inline\">\\hat{\\mathbf{y}}</span>.</p>",
    "heading": "Worked Example 2 - Lorentz force in a passing wave",
    "kind": "example"
   },
   {
    "body": "<p>Suppose a source is at retarded position <b><i>r</i></b><i><sub>q</sub>(t<sub>r</sub>)</i>, and an observation is made at <b><i>r</i></b> and time <i>t</i>. The retarded time is defined implicitly by</p><span class=\"fl-display\">t_r=t-\\frac{R(t_r)}c,\\quad  R(t_r)=|\\mathbf r-\\mathbf r_q(t_r)|</span><p>The source event that affects the observer is the event whose light-speed signal arrives at <i>t</i>. For a source moving only a small distance compared with a large source-observer separation, one can treat <i>R≈ r</i> as constant and use</p><span class=\"fl-display\">t_r\\approx  t-\\frac rc</span><p>Retardation is not an optional correction applied after an instantaneous field calculation; it is built into causal electrodynamics. The full fields of an arbitrarily moving charge are described by Liénard-Wiechert fields. They contain velocity-related and acceleration-related pieces evaluated at the retarded time. The elementary chapter isolates the far-zone acceleration piece because it controls radiation at large <i>r</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-28T-07-19.webp\" alt=\"The observed field depends on the source at an earlier retarded time · distance · time · source history · observation · light-travel delay\"></button><figcaption>A source event at the retarded position sends information along a light cone to a later observation event.</figcaption></figure>",
    "heading": "Retarded influence"
   },
   {
    "body": "<p>A transmitter radiates at <span class=\"fl-inline\">f=100\\ \\mathrm{MHz}</span>. An observer is <span class=\"fl-inline\">r=750\\ \\mathrm m</span> away. The signal at time <span class=\"fl-inline\">t</span> carries the source phase from time <span class=\"fl-inline\">t-r/c</span>. To three significant figures the delay is</p><span class=\"fl-display\">\\Delta t=\\frac rc=\\frac{750}{2.9979\\times10^8}=2.50\\ \\mu\\mathrm s</span><p>The period is <span class=\"fl-inline\">T=1/f=10.0\\ \\mathrm{ns}</span>, giving about <span class=\"fl-inline\">250</span> cycles of delay. For comparison with a synchronized reference, the lag in radians is</p><span class=\"fl-display\">\\phi =\\omega \\Delta t=2\\pi f\\frac rc</span><p>If we take the stated inputs as exact, using <span class=\"fl-inline\">c=299\\,792\\,458\\ \\mathrm{m/s}</span> before rounding gives</p><span class=\"fl-display\">f\\Delta t=250.17307\\ldots</span><p>The fractional turn is a lag of about <span class=\"fl-inline\">62.3^\\circ</span>. Replacing <span class=\"fl-inline\">c</span> by <span class=\"fl-inline\">3.00\\times10^8\\ \\mathrm{m/s}</span> at the start gives exactly <span class=\"fl-inline\">250</span> cycles and hides that lag. A steady sinusoid determines the phase only modulo <span class=\"fl-inline\">2\\pi</span>. A timed pulse can distinguish the full delay. Predicting the residual phase also requires the distance and frequency to be known accurately enough.</p>",
    "heading": "Worked Example 3 - Retarded phase",
    "kind": "example"
   },
   {
    "body": "<p>For a localized sinusoidal source of size <i>d</i> and wavelength <i>λ</i>, several distance regimes occur. Very near the source, quasistatic fields can dominate and scale like <i>1/r<sup>3</sup></i> for a dipole. An intermediate induction contribution often scales like <i>1/r<sup>2</sup></i>. Far away, the radiative <i>1/r</i> fields dominate. A common far-zone condition is both <i>r&gt;&gt; d</i> and <i>r&gt;&gt;λ</i>, with additional geometric accuracy requirements for extended apertures.</p><p>The field pieces should not be imagined as unrelated substances. They are terms in one solution, and their relative importance changes with distance. Near-field energy can flow back toward the source during part of a cycle; far-zone energy has a sustained outward average flux.</p>",
    "heading": "Field zones and what \"far away\" means"
   },
   {
    "body": "<p>If radiation intensity follows an inverse-square law, why does the lecture emphasize a field that follows <i>1/r</i>?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Intensity is proportional to the squared field amplitude. A <i>1/r</i> electric field produces <i>1/r<sup>2</sup></i> intensity, which exactly compensates the <i>r<sup>2</sup></i> growth of a sphere's area.</p>"
   },
   {
    "heading": "Self-check · How accurate must the range be?",
    "kind": "check",
    "body": "<p>For the <span class=\"fl-inline\">100\\ \\mathrm{MHz}</span> transmitter, how small must an error in the path length be to keep the phase error below <span class=\"fl-inline\">10^\\circ</span>? Assume a known frequency and vacuum propagation.</p>",
    "answer": "<p>One wavelength changes the phase by <span class=\"fl-inline\">360^\\circ</span>. The allowed path error is therefore less than</p><span class=\"fl-display\">\\frac{10}{360}\\frac{c}{f}\\approx0.0833\\ \\mathrm m.</span><p>A range rounded to the nearest meter would not by itself establish the predicted residual phase to this precision.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Radiation",
  "page": 8,
  "groups": [
   {
    "body": "<p>For a slowly moving point charge observed in the far zone, the nonrelativistic radiation electric field can be written</p><span class=\"fl-display\">\\mathbf E_{\\mathrm{rad}}(\\mathbf r,t)=\\frac q{4\\pi\\epsilon _0c^2r}[\\hat{\\mathbf n}\\times(\\hat{\\mathbf n}\\times\\mathbf a(t_r))]</span><p>where <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span> points from the source region toward the observer and <i>t<sub>r</sub>=t-r/c</i>. Equivalent sign arrangements are possible because</p><span class=\"fl-display\">\\hat{\\mathbf n}\\times(\\hat{\\mathbf n}\\times\\mathbf a)=-\\mathbf a_\\perp</span><p>Thus the field is proportional to the component of acceleration transverse to the line of sight:</p><span class=\"fl-display\">|\\mathbf E_{\\mathrm{rad}}|=\\frac{|q|a_\\perp}{4\\pi\\epsilon _0c^2r}</span><p>The overall direction also depends on the sign of <i>q</i>. The crucial features are acceleration, transverse projection, retardation, and <i>1/r</i> falloff.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-28T-08-17.webp\" alt=\"A change in charge motion launches an outward field disturbance · charge acceleration\"></button><figcaption>Only acceleration transverse to the line of sight contributes to the far electric field at the retarded time.</figcaption></figure>",
    "heading": "Acceleration creates the far field"
   },
   {
    "body": "<p>Imagine projecting the apparent motion of a remote charge onto a screen perpendicular to the line of sight. A small transverse displacement <i>x</i> changes the viewing direction by approximately <i>x/r</i>. Differentiating twice makes the apparent angular acceleration <i>a<sub>⊥</sub> /r</i>. The radiation field is proportional to this delayed angular acceleration. Motion directly toward or away from the observer barely changes the direction, so its nonrelativistic radiation field vanishes on that axis.</p><p>This geometric picture does not imply that radial acceleration never radiates anywhere. It radiates most strongly to observers located perpendicular to that acceleration and not at all along its instantaneous axis. Radiation is an angular pattern, not an on/off property of one source independent of observation direction.</p>",
    "heading": "Why transverse acceleration appears"
   },
   {
    "body": "<p>A charge has acceleration</p><span class=\"fl-display\">\\mathbf a=(3.00,4.00,0)\\times10^{12}\\ \\mathrm{m\\,s^{-2}}</span><p>An observer lies along <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>=</i><span class=\"fl-inline\">\\hat{\\mathbf{x}}</span>. The parallel component is</p><span class=\"fl-display\">\\mathbf a_\\parallel=(\\mathbf a\\cdot \\hat{\\mathbf n})\\hat{\\mathbf n}=(3.00,0,0)\\times10^{12}\\ \\mathrm{m\\,s^{-2}}</span><p>and the transverse component is</p><span class=\"fl-display\">\\mathbf a_\\perp=(0,4.00,0)\\times10^{12}\\ \\mathrm{m\\,s^{-2}}</span><p>Only <i>4.00×10<sup>12</sup> m s<sup>−2</sup></i> enters the far-field magnitude for that observer. An observer along <span class=\"fl-inline\">\\hat{\\mathbf{z}}</span> would see the full <i>5.00×10<sup>12</sup> m s<sup>−2</sup></i> magnitude. Projection is observer dependent.</p>",
    "heading": "Worked Example 4 - Project acceleration",
    "kind": "example"
   },
   {
    "body": "<p>An electron has transverse acceleration <i>a<sub>⊥</sub> =1.00×10<sup>18</sup> m s<sup>−2</sup></i>. At <i>r=10.0 m</i>,</p><span class=\"fl-display\">E_{\\mathrm{rad}}=\\frac{ea_\\perp}{4\\pi\\epsilon _0c^2r}</span><p>Using <i>1/(4πε<sub>0</sub>)=8.988×10<sup>9</sup> N m<sup>2</sup> C<sup>−2</sup></i>,</p><span class=\"fl-display\">E_{\\mathrm{rad}}=\\frac{(8.988\\times10^9)(1.602\\times10^{-19})10^{18}}{(2.998\\times10^8)^2(10.0)}=1.60\\times10^{-9}\\ \\mathrm{V\\,m^{-1}}</span><p>The field of one laboratory electron is tiny. A practical antenna coordinates enormous numbers of charges, and their phase-related fields add before intensity is calculated.</p>",
    "heading": "Worked Example 5 - Field of one accelerated electron",
    "kind": "example"
   },
   {
    "body": "<p>In the radiation zone,</p><span class=\"fl-display\">\\mathbf B_{\\mathrm{rad}}=\\frac1c\\hat{\\mathbf n}\\times\\mathbf E_{\\mathrm{rad}}</span><p>The fields are mutually perpendicular and transverse to propagation. Their magnitudes obey <i>B=E/c</i>. The Poynting vector is</p><span class=\"fl-display\">\\mathbf S=\\frac1{\\mu _0}\\mathbf E\\times\\mathbf B</span><p>For a plane-like far-zone wave,</p><span class=\"fl-display\">S=\\epsilon _0cE^2</span><p>If <i>E<sub>0</sub></i> is peak sinusoidal amplitude,</p><span class=\"fl-display\">\\langle S\\rangle=\\frac12\\epsilon _0cE_0^2=\\epsilon _0cE_{\\mathrm{rms}}^2</span><p>These peak and rms conventions must not be mixed.</p>",
    "heading": "Magnetic field and outward energy flow"
   },
   {
    "body": "<p>A sinusoidal far-zone wave has peak electric field <span class=\"fl-inline\">E_0=12.0\\ \\mathrm{V/m}</span>. Its electric and magnetic fields are in phase and transverse, with</p><span class=\"fl-display\">B_0=\\frac{E_0}c=4.00\\times10^{-8}\\ \\mathrm T</span><p>The instantaneous energy flux is proportional to <span class=\"fl-inline\">\\cos^2(\\omega t-kr)</span>. Averaging over one period contributes a factor of <span class=\"fl-inline\">1/2</span> when we use the peak field.</p><span class=\"fl-display\">\\langle S\\rangle=\\frac12\\epsilon _0cE_0^2=\\frac12(8.854\\times10^{-12})(2.998\\times10^8)12^2=0.191\\ \\mathrm{W\\,m^{-2}}</span><p>A normally oriented aperture of area <span class=\"fl-inline\">0.0200\\ \\mathrm{m^2}</span> intercepts average <b>power</b> <span class=\"fl-inline\">P=\\langle S\\rangle A=3.82\\ \\mathrm{mW}</span> before reception losses. For a <span class=\"fl-inline\">2.00\\ \\mathrm s</span> exposure, the <b>energy</b> crossing it is <span class=\"fl-inline\">Pt=7.64\\ \\mathrm{mJ}</span>.</p>",
    "heading": "Worked Example 6 - Field to intensity",
    "kind": "example"
   },
   {
    "body": "<p>Let the acceleration define a polar axis and let <i>θ</i> be the angle between <b><i>a</i></b> and <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span>. Then</p><span class=\"fl-display\">a_\\perp=a\\sin \\theta ,\\quad  E_{\\mathrm{rad}}\\propto\\frac{\\sin \\theta }r</span><p>and</p><span class=\"fl-display\">\\langle S\\rangle\\propto\\frac{\\sin ^2\\theta }{r^2}</span><p>Radiation is strongest in the plane perpendicular to the acceleration and zero along the acceleration axis. A sphere centered on the source therefore carries a nonuniform intensity pattern, even though every point is at the same distance.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-28T-11-16.webp\" alt=\"Amplitude spreads as one over distance and intensity as one over distance squared · field amplitude falls as 1/r · intensity falls as 1/r²\"></button><figcaption>Doubling the distance halves the field amplitude and reduces the intensity to one quarter. The sphere has four times the area, so the total radiated power stays constant.</figcaption></figure>",
    "heading": "Angular distribution and spherical spreading"
   },
   {
    "body": "<p>Integrating the nonrelativistic point-charge pattern over solid angle yields the Larmor power</p><span class=\"fl-display\">P=\\frac{q^2a^2}{6\\pi\\epsilon _0c^3}</span><p>It depends on acceleration squared and is independent of radius. This formula is a useful extension of the chapter's angular field rule. It applies to a nonrelativistic point charge in vacuum under the classical approximation. Relativistic motion requires a different angular and power expression, and quantum emission becomes important in other regimes.</p>",
    "heading": "Total power and the Larmor result"
   },
   {
    "body": "<p>Take the electron of Worked Example 5 to have its entire acceleration perpendicular to that sight line, so <span class=\"fl-inline\">a=a_\\perp=1.00\\times10^{18}\\ \\mathrm{m/s^2}</span>. The instantaneous far-field flux at angle <span class=\"fl-inline\">\\theta</span> to this acceleration scales as <span class=\"fl-inline\">\\sin^2\\theta</span>. The angular integral contains another sine from the solid-angle element.</p><span class=\"fl-display\">\\int\\sin^2\\theta\\,d\\Omega=2\\pi\\int_0^\\pi\\sin^3\\theta\\,d\\theta=\\frac{8\\pi}{3}.</span><p>Multiplying the equatorial flux <span class=\"fl-inline\">\\epsilon_0 cE_{\\rm rad}^2</span> by <span class=\"fl-inline\">r^2</span> and this integral removes the range dependence and gives the nonrelativistic Larmor power.</p><span class=\"fl-display\">P=\\frac{e^2a^2}{6\\pi\\epsilon _0c^3}=5.71\\times10^{-18}\\ \\mathrm W</span><p>Incoherent contributions from <span class=\"fl-inline\">N</span> charges typically add in average power. Aligned fields can yield an <span class=\"fl-inline\">N^2</span> intensity factor in selected directions. The total power also depends on the angular pattern, source size and drive. A single transverse field reading alone would not fix the total power without the stated acceleration direction.</p>",
    "heading": "Worked Example 7 - Larmor power",
    "kind": "example"
   },
   {
    "body": "<p>If transverse acceleration is harmonic,</p><span class=\"fl-display\">a_\\perp(t)=a_0\\cos \\omega  t</span><p>then the received field is</p><span class=\"fl-display\">E(r,t)=E_0\\cos \\left[\\omega \\left(t-\\frac rc\\right)\\right]=E_0\\cos (\\omega  t-kr)</span><p>where</p><span class=\"fl-display\">k=\\frac{\\omega }c=\\frac{2\\pi}{\\lambda }</span><p>Surfaces of constant phase move outward at <i>c</i>. Increasing distance by one wavelength changes phase by <i>2π</i>, while a half-wavelength changes it by <i>π</i>.</p>",
    "heading": "Retarded waveform"
   },
   {
    "body": "<p>Does a charge moving at constant nonrelativistic velocity radiate according to the elementary far-field rule?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. Its acceleration is zero. Its fields can vary at a fixed observation point as it passes, but the isolated far-zone acceleration field in this approximation is absent.</p>"
   },
   {
    "body": "<p>If an observer sits on the acceleration axis and detects zero dipole radiation, has the charge stopped radiating?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. The angular factor vanishes only in that direction. Observers perpendicular to the acceleration can receive the maximum field.</p>"
   },
   {
    "heading": "Self-check · The same field but more total radiation",
    "kind": "check",
    "body": "<p>Keep the transverse acceleration of Worked Example 5 fixed and add an acceleration of the same magnitude along the sight line. For the same retarded position and nonrelativistic speed, what happens to the measured radiation field and the total radiated power?</p>",
    "answer": "<p>Only the transverse acceleration contributes to the radiation field in this direction. The extra component projects to zero, leaving <span class=\"fl-inline\">E_{\\rm rad}=1.60\\times10^{-9}\\,\\mathrm{V/m}</span> at this detector. The total Larmor power includes both perpendicular terms,</p><span class=\"fl-display\">\\frac{P'}{P}=\\frac{a_\\perp^2+a_\\parallel^2}{a_\\perp^2}=2.</span><p>For the electron with each component <span class=\"fl-inline\">1.00\\times10^{18}\\,\\mathrm{m/s^2}</span>, the new power is about <span class=\"fl-inline\">1.14\\times10^{-17}\\,\\mathrm W</span>. The acceleration axis rotates, changing the angular distribution.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The dipole radiator",
  "page": 13,
  "groups": [
   {
    "body": "<p>A short electric dipole consists of positive and negative charge separation that oscillates. Its electric dipole moment is</p><span class=\"fl-display\">\\mathbf p(t)=\\sum_j q_j\\mathbf r_j(t)</span><p>For a neutral two-charge model with separation vector <b><i>d</i></b> from negative to positive charge, <b><i>p</i></b><i>=q</i><b><i>d</i></b>. If the source size is much smaller than the wavelength, retardation differences across it are small, so contributions can be combined coherently into the second derivative of the dipole moment.</p><p>The far electric field is</p><span class=\"fl-display\">\\mathbf E_{\\mathrm{dip}}(\\mathbf r,t)=\\frac1{4\\pi\\epsilon _0c^2r}[\\hat{\\mathbf n}\\times(\\hat{\\mathbf n}\\times\\ddot{\\mathbf p}(t_r))]</span><p>For <b><i>p</i></b><i>=p<sub>0</sub>cosω t</i> <span class=\"fl-inline\">\\hat{\\mathbf{z}}</span>, the polar component has peak magnitude</p><span class=\"fl-display\">E_0(r,\\theta )=\\frac{p_0\\omega ^2\\sin \\theta }{4\\pi\\epsilon _0c^2r}</span><p>The intensity pattern is proportional to <i>sin<sup>2</sup>θ</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-28T-13-18.webp\" alt=\"A short oscillating dipole radiates most strongly sideways · dipole axis: null · maximum sideways\"></button><figcaption>A short vertical dipole has zero radiation on its axis, maximum radiation broadside, and electric field in meridian planes.</figcaption></figure>",
    "heading": "From one charge to an oscillating dipole"
   },
   {
    "body": "<p>A short dipole has <i>p<sub>0</sub>=2.00×10<sup>−8</sup> C m</i>, <i>f=10.0 MHz</i>, and is observed at <i>r=100 m</i> in its equatorial plane. With <i>ω=2π f</i>,</p><span class=\"fl-display\">E_0=\\frac{p_0\\omega ^2}{4\\pi\\epsilon _0c^2r}=7.90\\times10^{-2}\\ \\mathrm{V\\,m^{-1}}</span><p>At <i>θ=30.0°</i>, the field is half this value,</p><span class=\"fl-display\">E_0(30^\\circ )=3.95\\times10^{-2}\\ \\mathrm{V\\,m^{-1}}</span><p>and the intensity is one quarter of the equatorial value. At <i>θ=0</i>, the ideal far field is zero. The <i>1/r</i> check shows that doubling range halves both field amplitudes.</p>",
    "heading": "Worked Example 8 - Dipole field and angular ratio",
    "kind": "example"
   },
   {
    "body": "<p>At any observation direction not on the axis, the dipole electric field lies in the plane containing the dipole axis and line of sight, while remaining perpendicular to the line of sight. A small straight receiving dipole responds most strongly when aligned with this electric-field direction and ideally not at all when rotated <i>90°</i>.</p><p>The word \"vertical polarization\" refers to field orientation relative to a reference, not to the direction of propagation. A vertical transmitting dipole sends maximum radiation horizontally, and the far electric field there is vertical. The magnetic field is horizontal and perpendicular to propagation.</p>",
    "heading": "Polarization"
   },
   {
    "body": "<p>A linearly polarized wave has electric-field amplitude <i>E<sub>0</sub></i>. A short receiving dipole is rotated by angle <i>α</i> from the field. Its induced voltage is proportional to the projection</p><span class=\"fl-display\">V(\\alpha )=V_{\\max}\\cos \\alpha</span><p>For <i>α=60.0°</i>, voltage amplitude is <i>0.500V<sub>max</sub></i>. In a matched linear receiver, received power is proportional to voltage squared, so the polarization factor is</p><span class=\"fl-display\">\\frac P{P_{\\max}}=\\cos ^260.0^\\circ =0.250</span><p>At <i>90°</i>, the ideal response is zero. A nonzero laboratory minimum can result from reflections, cable pickup, receiver asymmetry, or cross-polarized radiation.</p>",
    "heading": "Worked Example 9 - Receiver polarization mismatch",
    "kind": "example"
   },
   {
    "body": "<p>For peak dipole moment <i>p<sub>0</sub></i>,</p><span class=\"fl-display\">\\langle S(r,\\theta )\\rangle=\\frac{p_0^2\\omega ^4\\sin ^2\\theta }{32\\pi^2\\epsilon _0c^3r^2}</span><p>Integrating over all directions gives</p><span class=\"fl-display\">\\langle P\\rangle=\\frac{p_0^2\\omega ^4}{12\\pi\\epsilon _0c^3}</span><p>Radiated power rises strongly with frequency for fixed <i>p<sub>0</sub></i>. In a real antenna, however, current, charge amplitude, size relative to wavelength, impedance, and losses change with frequency, so one cannot apply the <i>ω<sup>4</sup></i> scaling while holding every physical drive condition fixed without checking consistency.</p>",
    "heading": "Dipole intensity and total power"
   },
   {
    "body": "<p>For the sinusoidal short dipole of Worked Example 8, <span class=\"fl-inline\">p_0=2.00\\times10^{-8}\\ \\mathrm{C\\,m}</span> and <span class=\"fl-inline\">f=10.0\\ \\mathrm{MHz}</span>. The equatorial radiation field is proportional to <span class=\"fl-inline\">\\ddot p</span>. Squaring and averaging replaces <span class=\"fl-inline\">\\ddot p^{\\,2}</span> by <span class=\"fl-inline\">p_0^2\\omega^4/2</span>. Integrating the <span class=\"fl-inline\">\\sin^2\\theta</span> pattern as in Worked Example 7 therefore gives</p><span class=\"fl-display\">\\langle P\\rangle=\\frac{(2.00\\times10^{-8})^2(2\\pi\\times10^7)^4}{12\\pi(8.854\\times10^{-12})(2.998\\times10^8)^3}=0.693\\ \\mathrm W</span><p>At <span class=\"fl-inline\">100\\ \\mathrm m</span>, using the previously rounded equatorial field amplitude <span class=\"fl-inline\">0.0790\\ \\mathrm{V/m}</span> gives</p><span class=\"fl-display\">\\langle S\\rangle_{\\mathrm{eq}}=\\frac12\\epsilon _0cE_0^2=8.28\\times10^{-6}\\ \\mathrm{W\\,m^{-2}}</span><p>Keeping the field unrounded gives <span class=\"fl-inline\">8.27\\times10^{-6}\\ \\mathrm{W/m^2}</span>. A direct check uses the total power. Since <span class=\"fl-inline\">\\int\\sin^2\\theta\\,d\\Omega=8\\pi/3</span>,</p><span class=\"fl-display\">\\langle S\\rangle_{\\rm eq}=\\frac{3\\langle P\\rangle}{8\\pi r^2}.</span><p>This is <span class=\"fl-inline\">1.50</span> times the spherical average <span class=\"fl-inline\">\\langle P\\rangle/(4\\pi r^2)\\approx5.52\\times10^{-6}\\ \\mathrm{W/m^2}</span>. The ratio comes entirely from the angular distribution.</p>",
    "heading": "Worked Example 10 - Total dipole power",
    "kind": "example"
   },
   {
    "body": "<p>A high-frequency generator can drive a short transmitting dipole; a second dipole, rectifier, and amplifier can detect the field. Rotating and moving the receiver tests angular pattern and polarization. The room complicates the result because fields induce currents in walls, benches, cables, and people. Those secondary currents radiate, so the receiver measures a vector sum of direct and reflected fields.</p><p>To approximate free-space behavior, increase distance from reflecting surfaces, use absorbers or an anechoic chamber, perform time gating where bandwidth permits, and repeat measurements at several positions. A strong pattern null is especially sensitive: a small reflected field can dominate where the ideal direct field is nearly zero.</p>",
    "heading": "Practical demonstration and reflections"
   },
   {
    "body": "<p>Why must a \"short\" dipole be short compared with wavelength rather than merely short compared with observer distance?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Charges along the source must accelerate with nearly the same phase for the simple dipole-moment model. If source length is a significant fraction of wavelength, phase and current vary along it and the radiation pattern changes.</p>"
   },
   {
    "heading": "Self-check · Power inside an axial cone",
    "kind": "check",
    "body": "<p>A detector covers the full azimuth and polar angles from <span class=\"fl-inline\">0</span> to <span class=\"fl-inline\">60^\\circ</span> measured from one end of a short dipole. Does it intercept one quarter of the power, as the same cone would for an isotropic source?</p>",
    "answer": "<p>Weight the solid-angle element by <span class=\"fl-inline\">\\sin^2\\theta</span>. Put <span class=\"fl-inline\">u=\\cos\\theta</span>, so the numerator covers <span class=\"fl-inline\">1/2\\le u\\le1</span> and the denominator covers the whole sphere.</p><span class=\"fl-display\">\\frac{P_{\\rm cone}}{P}=\\frac{\\int_{1/2}^1(1-u^2)\\,du}{\\int_{-1}^1(1-u^2)\\,du}=\\frac5{32}.</span><p>The cone collects about <span class=\"fl-inline\">15.6\\%</span>, less than a quarter because it contains the axial null.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Interference",
  "page": 16,
  "groups": [
   {
    "body": "<p>Electromagnetic superposition applies to fields. If two sources produce electric fields <b><i>E</i></b><i><sub>1</sub></i> and <b><i>E</i></b><i><sub>2</sub></i> at a detector,</p><span class=\"fl-display\">\\mathbf E=\\mathbf E_1+\\mathbf E_2</span><p>The detector's average intensity is proportional to the time average of <i>|</i><b><i>E</i></b><i>|<sup>2</sup></i>, not to the simple sum of field magnitudes. For two collinearly polarized harmonic fields at the same frequency,</p><span class=\"fl-display\">E_1=E_{01}\\cos \\omega  t,\\quad  E_2=E_{02}\\cos (\\omega  t+\\delta )</span><p>the average intensity is</p><span class=\"fl-display\">I=I_1+I_2+2\\sqrt{I_1I_2}\\cos \\delta</span><p>The last term is interference. For equal amplitudes and <i>δ=0</i>, field amplitude doubles and intensity becomes four times one-source intensity. For <i>δ=π</i>, equal fields cancel and ideal intensity becomes zero. Energy conservation is not violated: destructive regions are accompanied by constructive regions, changes in source loading, or redistribution in angle.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-28T-16-19.webp\" alt=\"Two coherent sources arrive with a path-dependent phase difference · d · path difference  Delta r\"></button><figcaption>Two coherent sources combine source phase and path delay to create alternating constructive and destructive directions.</figcaption></figure>",
    "heading": "Add fields first, then calculate intensity"
   },
   {
    "body": "<p>Each of two coherent sources alone produces intensity <span class=\"fl-inline\">I_0=2.00\\ \\mathrm{mW/m^2}</span> at a detector. Take the waves to arrive with the same propagation direction and polarization. Express their fields as phasors of equal magnitude with relative phase <span class=\"fl-inline\">\\delta</span>. Squaring their sum gives</p><span class=\"fl-display\">I=I_0|1+e^{i\\delta}|^2=2I_0(1+\\cos\\delta).</span><p>At <span class=\"fl-inline\">\\delta=0</span>, the field doubles and the intensity is <span class=\"fl-inline\">8.00\\ \\mathrm{mW/m^2}</span>. At <span class=\"fl-inline\">90^\\circ</span> the cross term vanishes and <span class=\"fl-inline\">I=4.00\\ \\mathrm{mW/m^2}</span>. At <span class=\"fl-inline\">180^\\circ</span> the fields cancel and <span class=\"fl-inline\">I=0</span>.</p><p>The middle result does not establish incoherence. A fixed quarter-cycle phase difference also makes the average cross term zero. To infer total emitted power one must integrate over the full radiation pattern and account for the power supplied to the coupled sources.</p>",
    "heading": "Worked Example 11 - Equal-source interference",
    "kind": "example"
   },
   {
    "body": "<p>At detector position <b><i>r</i></b>, source <i>j</i> contributes a phase</p><span class=\"fl-display\">\\phi _j=\\phi _{j,0}-kr_j</span><p>under the <i>e<sup>i(ω t-kr)</sup></i> convention. The relative phase is</p><span class=\"fl-display\">\\delta =\\phi _2-\\phi _1=\\Delta\\phi _0-k(r_2-r_1)</span><p>Changing cable length or generator timing changes <i>Δφ<sub>0</sub></i>. Moving the detector changes path difference <i>Δ r=r<sub>2</sub>-r<sub>1</sub></i>. Constructive interference occurs when <i>δ=2π m</i>; destructive interference for equal amplitudes occurs when <i>δ=(2m+1)π</i>.</p><p>The sign convention is less important than consistency. Reversing the definition of path difference reverses the written phase sign but leaves maxima and minima unchanged.</p>",
    "heading": "Source phase plus propagation phase"
   },
   {
    "body": "<p>Two parallel radiators at <span class=\"fl-inline\">300\\ \\mathrm{MHz}</span> have equal free-space path lengths to a broadside detector and produce equal field amplitudes there. Their free-space wavelength is</p><span class=\"fl-display\">\\lambda =\\frac cf=\\frac{2.998\\times10^8}{3.00\\times10^8}=0.999\\ \\mathrm m</span><p>Assume the feeds start in phase and ignore reflections and loss. With equal propagation distances outside the cables, cancellation requires a relative feed phase of <span class=\"fl-inline\">\\pi</span> modulo <span class=\"fl-inline\">2\\pi</span>. The shortest added delay is</p><span class=\"fl-display\">\\Delta t=\\frac1{2f}=1.667\\ \\mathrm{ns}</span><p>The phase speed in the cable is <span class=\"fl-inline\">v_p=2.00\\times10^8\\ \\mathrm{m/s}</span>, so the shortest extra cable length is</p><span class=\"fl-display\">\\Delta\\ell=v_p\\Delta t=0.333\\ \\mathrm m</span><p>The total extra length must be an odd multiple of the <b>guided</b> half-wavelength. Starting from this solution, add any whole guided wavelength to keep cancellation. Adding just one further half-wavelength restores constructive interference.</p>",
    "heading": "Worked Example 12 - Cable delay for cancellation",
    "kind": "example"
   },
   {
    "body": "<p>For sources with equal source phase, the propagation phase difference is</p><span class=\"fl-display\">\\delta =k\\Delta r=\\frac{2\\pi}{\\lambda }\\Delta r</span><p>up to sign. Thus</p><span class=\"fl-display\">\\Delta r=m\\lambda</span><p>gives constructive interference, while</p><span class=\"fl-display\">\\Delta r=\\left(m+\\frac12\\right)\\lambda</span><p>gives destructive interference for equal scalar amplitudes and matched polarization.</p><p>This directly demonstrates retardation. The fields at the detector reflect source accelerations at different earlier times. A half-cycle difference in travel time brings opposite source phases together even when the sources move in phase at the same source time.</p>",
    "heading": "Path-difference fringes"
   },
   {
    "body": "<p>Along a measurement line, moving the detector changes path difference at rate <i>d(Δ r)/dx=0.400</i>. Adjacent maxima are separated by <i>Δ x=0.750 m</i>. Adjacent maxima correspond to a path-difference change of one wavelength, so</p><span class=\"fl-display\">\\lambda =0.400(0.750)=0.300\\ \\mathrm m</span><p>The frequency is</p><span class=\"fl-display\">f=\\frac c{\\lambda }=\\frac{2.998\\times10^8}{0.300}=9.99\\times10^8\\ \\mathrm{Hz}</span><p>The local derivative matters: detector displacement is not generally equal to path-difference change. The result is about <i>1.00 GHz</i>, and the dimensions reduce correctly to inverse seconds.</p>",
    "heading": "Worked Example 13 - Infer wavelength from adjacent maxima",
    "kind": "example"
   },
   {
    "body": "<p>Place two sources a distance <i>d</i> apart and observe in the far zone at angle <i>θ</i> measured from the perpendicular bisector. The path difference is approximately</p><span class=\"fl-display\">\\Delta r\\approx  d\\sin \\theta</span><p>For equal in-phase sources,</p><span class=\"fl-display\">I(\\theta )=4I_0(\\theta )\\cos ^2\\left(\\frac{kd\\sin \\theta }2\\right)</span><p>where <i>I<sub>0</sub>(θ)</i> includes the single-element radiation pattern. The array interference factor and the dipole element factor are distinct. If each source is a vertical short dipole, its own <i>sin<sup>2</sup>θ<sub>dip</sub></i> pattern multiplies the two-source factor, with angles defined relative to the appropriate axes.</p>",
    "heading": "Two-source far-field geometry"
   },
   {
    "body": "<p>Two equal in-phase sources are separated by <i>d=2.00λ</i>. Maxima satisfy</p><span class=\"fl-display\">d\\sin \\theta =m\\lambda ,\\quad \\sin \\theta =\\frac m2</span><p>Within <i>|sinθ|≤1</i>, <i>m=0,±1,±2</i>. The corresponding directions are</p><span class=\"fl-display\">\\theta =0^\\circ ,\\ \\pm30^\\circ ,\\ \\pm90^\\circ</span><p>Minima satisfy <i>dsinθ=(m+½)λ</i>, giving <i>sinθ=(m+½)/2</i> for allowed integers. Whether the formal <i>±90°</i> maxima are visible depends on the individual source pattern; a dipole element may have a null in a direction selected by its orientation.</p>",
    "heading": "Worked Example 14 - Directions of two-source maxima",
    "kind": "example"
   },
   {
    "body": "<p>When fields are not parallel, they must be added as vectors. Two equal in-phase orthogonal fields,</p><span class=\"fl-display\">\\mathbf E_1=E_0\\cos \\omega  t\\,\\hat{\\mathbf x},\\quad \\mathbf E_2=E_0\\cos \\omega  t\\,\\hat{\\mathbf y}</span><p>sum to a linearly polarized field along <i>45°</i> with peak magnitude <i>√(2)E<sub>0</sub></i>. A detector aligned at <i>45°</i> sees the maximum; one aligned at <i>135°</i> sees an ideal null.</p><p>If the orthogonal equal components have a quarter-cycle phase difference,</p><span class=\"fl-display\">\\mathbf E=E_0\\cos \\omega  t\\,\\hat{\\mathbf x}+E_0\\sin \\omega  t\\,\\hat{\\mathbf y}</span><p>the tip of <b><i>E</i></b> traces a circle: circular polarization. Thus \"phase difference\" and \"polarization direction\" cannot be reduced to one scalar addition when the field vectors are nonparallel.</p>",
    "heading": "Vector interference and polarization"
   },
   {
    "body": "<p>At one point, two in-phase fields are</p><span class=\"fl-display\">\\mathbf E_1=(0,6.00,0)\\cos \\omega  t\\ \\mathrm{V\\,m^{-1}}</span><span class=\"fl-display\">\\mathbf E_2=(8.00,0,0)\\cos \\omega  t\\ \\mathrm{V\\,m^{-1}}</span><p>Their sum has peak vector <i>(8.00,6.00,0) V m<sup>−1</sup></i>, magnitude</p><span class=\"fl-display\">E_0=\\sqrt{8.00^2+6.00^2}=10.0\\ \\mathrm{V\\,m^{-1}}</span><p>at angle</p><span class=\"fl-display\">\\alpha =\\tan^{-1}(6/8)=36.9^\\circ</span><p>above <i>+x</i>. A short receiver aligned with that vector has maximum voltage. The perpendicular receiver angle <i>126.9°</i> gives an ideal zero projection. Adding field magnitudes would give <i>14.0 V m<sup>−1</sup></i>, which is incorrect for orthogonal vectors.</p>",
    "heading": "Worked Example 15 - Vector sum and detector angle",
    "kind": "example"
   },
   {
    "body": "<p>With unequal coherent intensities,</p><span class=\"fl-display\">I_{\\max}=(\\sqrt{I_1}+\\sqrt{I_2})^2</span><span class=\"fl-display\">I_{\\min}=(\\sqrt{I_1}-\\sqrt{I_2})^2</span><p>The fringe visibility is</p><span class=\"fl-display\">\\mathcal V=\\frac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}}=\\frac{2\\sqrt{I_1I_2}}{I_1+I_2}</span><p>Perfect cancellation requires equal field amplitudes, matching frequency, opposite phase, and parallel polarization. A residual minimum does not automatically imply failure of superposition.</p>",
    "heading": "Unequal amplitudes and visibility"
   },
   {
    "body": "<p>One source alone gives <i>I<sub>1</sub>=9.00 W m<sup>−2</sup></i>; the other gives <i>I<sub>2</sub>=4.00 W m<sup>−2</sup></i>. Then</p><span class=\"fl-display\">I_{\\max}=(3+2)^2=25.0\\ \\mathrm{W\\,m^{-2}}</span><span class=\"fl-display\">I_{\\min}=(3-2)^2=1.00\\ \\mathrm{W\\,m^{-2}}</span><p>and</p><span class=\"fl-display\">\\mathcal V=\\frac{25-1}{25+1}=0.923</span><p>The intensities themselves must not be subtracted before squaring field amplitudes. The nonzero minimum follows from unequal fields even with perfect phase control and coherence.</p>",
    "heading": "Worked Example 16 - Unequal-source minimum",
    "kind": "example"
   },
   {
    "body": "<p>Stable fringes require a stable relative phase during the detector's averaging time. Two independent sources with random relative phase have</p><span class=\"fl-display\">\\langle\\cos \\delta \\rangle=0</span><p>so the long-time average becomes <i>I<sub>1</sub>+I<sub>2</sub></i>. This does not mean the fields cease to superpose instantaneously; it means the cross-term averages away.</p><p>Coherence can be temporal or spatial. A finite linewidth limits how far a path difference can grow before phase becomes unpredictable. An extended source contains many points whose phases may wash out interference. Splitting one oscillator into two paths is a common way to guarantee coherence.</p>",
    "heading": "Coherence and averaging"
   },
   {
    "body": "<p>Suppose equal source intensities <i>I<sub>0</sub></i> have a complex degree of coherence magnitude <i>|γ|=0.60</i>. The intensity can be written</p><span class=\"fl-display\">I=2I_0[1+|\\gamma |\\cos \\delta ]</span><p>Thus</p><span class=\"fl-display\">I_{\\max}=3.20I_0,\\quad  I_{\\min}=0.80I_0</span><p>and visibility is</p><span class=\"fl-display\">\\mathcal V=\\frac{3.20-0.80}{3.20+0.80}=0.60</span><p>Incomplete visibility can arise from phase noise, finite bandwidth, source extent, polarization mismatch, unequal amplitudes, or detector averaging. One must control the other causes before interpreting <i>V</i> as a direct coherence measure.</p>",
    "heading": "Worked Example 17 - Partial coherence",
    "kind": "example"
   },
   {
    "body": "<p>Two equal in-phase sources double the electric-field amplitude at one direction. Has their total radiated power necessarily doubled or quadrupled everywhere?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Neither conclusion follows from that one direction. Interference redistributes intensity with angle and can change the sources' mutual loading. Total power requires integrating the complete pattern and accounting for the drive.</p>"
   },
   {
    "body": "<p>Can two equal orthogonally polarized waves destructively cancel each other everywhere?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. Their vectors are perpendicular and cannot be equal opposites. They can form linear, elliptical, or circular polarization depending on phase.</p>"
   },
   {
    "heading": "Self-check · A cable cut for the wrong medium",
    "kind": "check",
    "body": "<p>A technician adds <span class=\"fl-inline\">0.500\\ \\mathrm m</span> of the same cable at <span class=\"fl-inline\">300\\ \\mathrm{MHz}</span>, using half of the approximate wavelength in air. What intensity results at the equal-path detector if each radiator alone gives <span class=\"fl-inline\">I_0</span>?</p>",
    "answer": "<p>Use the propagation speed in the cable. The delay is <span class=\"fl-inline\">0.500/(2.00\\times10^8)=2.50\\,\\mathrm{ns}</span>, corresponding to <span class=\"fl-inline\">f\\Delta t=0.750</span> cycle. The phase difference has magnitude <span class=\"fl-inline\">3\\pi/2</span>.</p><span class=\"fl-display\">I=2I_0[1+\\cos(3\\pi/2)]=2I_0.</span><p>The fields are in quadrature. A null requires an odd half-cycle of delay, so the shortest extra length would be <span class=\"fl-inline\">v/(2f)\\approx0.333\\,\\mathrm m</span> of this cable.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 23,
  "groups": [
   {
    "heading": "Integrated measurement investigations",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Use a stable transmitter and receiving antenna in the far zone. At each range, maintain the same orientation, source power, height, and line of sight. Record a receiver quantity proportional to field amplitude, not a logarithmic display or detector power unless converted appropriately. Fit</p><span class=\"fl-display\">\\ln E=A-n\\ln r</span><p>Far-zone free-space behavior predicts <i>n≈1</i>. A power detector should instead yield exponent near <i>2</i>. Exclude points in the reactive near field and repeat at several lateral positions to estimate multipath variability. Receiver noise floor flattens the apparent falloff at large range; transmitter leakage can do the same.</p>",
    "heading": "Investigation A - Verify 1/r field falloff"
   },
   {
    "body": "<p>Rotate a receiver around a short dipole at fixed radius, keeping its polarization aligned with the predicted electric field. Measure both angular amplitude and a cross-polarized trace. The ideal field factor is <i>|sinθ|</i>; ideal power is <i>sin<sup>2</sup>θ</i>. Normalize only after retaining the absolute peak information. Repeat the scan with transmitter power reduced to test detector linearity.</p><p>Room reflections fill pattern nulls and shift lobes. A background measurement with the transmitter terminated, a time-gated measurement, absorber placement, or an outdoor elevated range can quantify the effect. Record angular zero, antenna alignment, cable motion, and receiver dynamic range.</p>",
    "heading": "Investigation B - Map a dipole pattern"
   },
   {
    "body": "<p>Feed two antennas from a common oscillator with equal guided path lengths. Move a polarized detector through positions with changing free-space path difference. Record maxima and minima. A path-difference increase of <i>λ/2</i> should alternate maximum to minimum; an additional <i>λ/2</i> restores a maximum. Repeat after adding a known cable delay to one source. The entire fringe system should shift by the corresponding phase.</p><p>This experiment tests finite propagation through phase rather than direct time-of-flight. The sources must be coherent. Measure cable velocity factor rather than assuming it equals <i>c</i>.</p>",
    "heading": "Investigation C - Demonstrate path retardation"
   },
   {
    "heading": "Further worked synthesis",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Two identical vertical short dipoles are separated horizontally by <i>d=λ/2</i> and driven in phase. Consider directions in the horizontal plane, where each vertical element is at its individual maximum. The array path difference is <i>dsinθ</i>, so</p><span class=\"fl-display\">I(\\theta )\\propto4\\cos ^2\\left(\\frac\\pi2\\sin \\theta \\right)</span><p>At <i>θ=0°</i>, the factor is <i>4</i>. At <i>θ=30°</i>,</p><span class=\"fl-display\">4\\cos ^2(\\pi/4)=2</span><p>At <i>θ=90°</i>,</p><span class=\"fl-display\">4\\cos ^2(\\pi/2)=0</span><p>The null here is an array cancellation, not the vertical dipole's axial null, because every considered direction is horizontal and broadside to the dipole axes. Naming both angle definitions prevents pattern-factor confusion.</p>",
    "heading": "Worked Example 18 - Separate element and array factors",
    "kind": "example"
   },
   {
    "body": "<p>Two receivers lie at <i>r<sub>1</sub>=300 m</i> and <i>r<sub>2</sub>=1050 m</i> from a pulsed source on the same ray. Their direct-path arrival-time difference is</p><span class=\"fl-display\">\\Delta t=\\frac{r_2-r_1}c=\\frac{750}{2.998\\times10^8}=2.50\\ \\mu\\mathrm s</span><p>If the measured difference is <i>2.90 μ s</i>, the excess <i>0.40 μ s</i> corresponds to <i>120 m</i> of free-space path. Possible explanations include cable delays, trigger offsets, or a reflected path. Moving one receiver and plotting arrival time against range separates a constant electronic offset from a propagation slope.</p>",
    "heading": "Worked Example 19 - Retarded pulse arrival",
    "kind": "example"
   },
   {
    "body": "<p>A dipole antenna has largest dimension <i>D=0.50 m</i> and operates at <i>λ=0.30 m</i>. A common Fraunhofer distance estimate for an aperture-like source is</p><span class=\"fl-display\">r_F\\approx \\frac{2D^2}{\\lambda }=\\frac{2(0.50)^2}{0.30}=1.67\\ \\mathrm m</span><p>A measurement at <i>r=0.60 m</i> is not safely in this geometric far zone even though <i>r&gt;D</i>. Phase curvature across the source and reactive or induction fields can alter amplitude and pattern. A scan beginning several times beyond <i>1.67 m</i>, followed by a fitted <i>1/r</i> trend, is more defensible. The formula is a practical criterion rather than a universal sharp boundary.</p>",
    "heading": "Worked Example 20 - Radiation-zone check",
    "kind": "example"
   },
   {
    "body": "<p>Why can a detector at an ideal destructive minimum still read a nonzero signal?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Unequal amplitudes, phase drift, polarization mismatch, finite detector size, incoherent background, reflections, direct cable pickup, detector noise, or nonlinearity can all fill the minimum.</p>"
   },
   {
    "heading": "Deepening the radiation picture",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>The dipole intensity contains <i>sin<sup>2</sup>θ</i>, but an angular ring on a sphere also has solid-angle element</p><span class=\"fl-display\">d\\Omega =\\sin \\theta \\,d\\theta \\,d\\phi</span><p>The total power is therefore not found by simply averaging <i>sin<sup>2</sup>θ</i> over the interval from <i>0</i> to <i>π</i>. Instead,</p><span class=\"fl-display\">\\int\\sin ^2\\theta \\,d\\Omega =\\int_0^{2\\pi}d\\phi \\int_0^\\pi\\sin ^3\\theta \\,d\\theta =\\frac{8\\pi}3</span><p>Substituting the dipole intensity and multiplying by <i>r<sup>2</sup>dΩ</i> gives</p><span class=\"fl-display\">P=\\frac{p_0^2\\omega ^4}{32\\pi^2\\epsilon _0c^3}\\int\\sin ^2\\theta \\,d\\Omega =\\frac{p_0^2\\omega ^4}{12\\pi\\epsilon _0c^3}</span><p>The radius cancels. This is a powerful consistency check: a lossless spherical shell should not change the total outward far-zone power merely because it is farther from the source.</p><p>The equatorial intensity divided by the spherical average is <i>3/2</i>. Antenna engineers call this ideal short-dipole directivity <i>D=1.5</i>, or <i>1.76 dBi</i>. Directivity describes angular concentration relative to an isotropic source of the same total radiated power; it does not include resistive inefficiency or impedance mismatch.</p>",
    "heading": "How the dipole power integral works"
   },
   {
    "body": "<p>A transmitting antenna is driven by voltage and current, yet some delivered power leaves as radiation rather than heat. At the input this can be represented by a <b>radiation resistance</b>, defined so that</p><span class=\"fl-display\">P_{\\mathrm{rad}}=I_{\\mathrm{rms}}^2R_{\\mathrm{rad}}</span><p>for a specified current reference. Radiation resistance is not a material resistor warming at one spot. It is an equivalent input description of power carried away by fields. Real input resistance can include both radiation and ohmic loss:</p><span class=\"fl-display\">R_{\\mathrm{in}}=R_{\\mathrm{rad}}+R_{\\mathrm{loss}}</span><p>The efficiency is</p><span class=\"fl-display\">\\eta=\\frac{R_{\\mathrm{rad}}}{R_{\\mathrm{rad}}+R_{\\mathrm{loss}}}</span><p>when other mismatch and dielectric effects are absent. This viewpoint resolves a common puzzle about interference and source loading. Placing a second coherent antenna nearby can change the field acting back on the first antenna, altering the input impedance and power drawn from a fixed-voltage generator. One cannot assume both \"the currents remain exactly fixed\" and \"the generators deliver exactly the same power\" in every geometry without specifying the drive.</p>",
    "heading": "Radiation resistance as an energy account"
   },
   {
    "body": "<p>Radiation instruments use several display conventions. An oscilloscope may show peak voltage. A spectrum analyzer often reports rms-equivalent power in <i>dBm</i>. A field meter may show <i>V m<sup>−1</sup></i>. A square-law detector produces output proportional to input power only over a limited dynamic range.</p><p>For a sinusoidal field,</p><span class=\"fl-display\">E_{\\mathrm{rms}}=\\frac{E_0}{\\sqrt2}</span><p>and the free-space average intensity is</p><span class=\"fl-display\">\\langle S\\rangle=\\epsilon _0cE_{\\mathrm{rms}}^2</span><p>A power ratio is converted to decibels by <i>10log<sub>10</sub>(P<sub>2</sub>/P<sub>1</sub>)</i>, while a field or voltage ratio under equal impedance uses <i>20log<sub>10</sub>(E<sub>2</sub>/E<sub>1</sub>)</i>. Because power is quadratic in field, both forms give the same numerical decibel change when applied consistently. Doubling field is approximately <i>+6.02 dB</i>; doubling power is <i>+3.01 dB</i>.</p>",
    "heading": "Peak, rms, and logarithmic receiver readings"
   },
   {
    "body": "<p>A far-zone receiver moves from <i>r</i> to <i>5r</i>. Field amplitude falls by a factor of five:</p><span class=\"fl-display\">\\frac{E_2}{E_1}=\\frac15</span><p>The field-level change is</p><span class=\"fl-display\">20\\log_{10}(1/5)=-14.0\\ \\mathrm{dB}</span><p>Intensity falls by <i>1/25</i>, giving</p><span class=\"fl-display\">10\\log_{10}(1/25)=-14.0\\ \\mathrm{dB}</span><p>The matching values confirm consistent use of amplitude and power logarithms. Using <i>10log<sub>10</sub>(1/5)</i> for field would underestimate the loss as <i>-7.0 dB</i>.</p>",
    "heading": "Worked Example 21 - Range change in decibels",
    "kind": "example"
   },
   {
    "body": "<p>Near a source, electric and magnetic energy can be stored temporarily and returned to the source. The instantaneous Poynting vector may have inward as well as outward components. This does not mean energy travels backward from a distant outgoing wave in the same manner. In the far zone, electric and magnetic energy densities are equal for a locally plane wave, and the time-averaged Poynting vector points outward.</p><p>Distance scaling helps distinguish the roles. A dipole's quasistatic electric term can scale as <i>p/r<sup>3</sup></i>, an induction term as <span class=\"fl-inline\">\\dot p/(cr^2)</span>, and a radiation term as <span class=\"fl-inline\">\\ddot p/(c^2r)</span>. For harmonic motion, differentiation contributes <i>ω</i>, so their approximate ratios also depend on <i>kr</i>. When <i>kr&gt;&gt;1</i>, the <i>1/r</i> radiation term dominates. When <i>kr&lt;&lt;1</i>, quasistatic coupling can dominate. Wireless near-field power transfer and far-field radio links exploit different regimes of the same theory.</p>",
    "heading": "Reactive energy versus radiated energy"
   },
   {
    "body": "<p>For a monochromatic wave, many wave crests make it tempting to regard phase modulo one cycle as the whole delay. Communication signals contain modulation or pulses that distinguish which crest belongs to which part of the message. Their causal envelope and information do not arrive before permitted by electromagnetic propagation.</p><p>In material media, phase velocity can differ from <i>c</i> and can even exceed <i>c</i> over limited dispersive bands without enabling faster-than-<i>c</i> information. The chapter's retardation <i>r/c</i> concerns vacuum propagation. Cable delay uses the cable's guided phase and group properties. A pulse experiment should compare group delay over the signal bandwidth, while a single-frequency interference experiment measures phase delay.</p>",
    "heading": "Retardation, phase velocity, and information"
   },
   {
    "body": "<p>A <span class=\"fl-inline\">1.00\\,\\mathrm{GHz}</span> signal travels <span class=\"fl-inline\">30.0\\,\\mathrm m</span> in vacuum. Can a steady phase measurement determine the travel time by itself?</p><p><b>Solution.</b> The carrier period is <span class=\"fl-inline\">T=1/f=1.00\\,\\mathrm{ns}</span>. The flight time <span class=\"fl-inline\">L/c</span> is about <span class=\"fl-inline\">100\\,\\mathrm{ns}</span>, or about <span class=\"fl-inline\">100</span> cycles. The measured lag is only the remainder <span class=\"fl-inline\">\\phi</span> after subtracting whole cycles.</p><span class=\"fl-display\">\\tau=\\left(n+\\frac{\\phi}{2\\pi}\\right)T,\\qquad n=0,1,2,\\ldots</span><p>A delay of <span class=\"fl-inline\">100</span> cycles has the same phase as one of <span class=\"fl-inline\">101</span> cycles. One missed cycle changes the inferred one-way distance by <span class=\"fl-inline\">cT\\approx0.300\\,\\mathrm m</span>.</p><p>Launch a <span class=\"fl-inline\">10\\,\\mathrm{ns}</span> pulse at a known time. Its envelope locates the arrival near <span class=\"fl-inline\">100\\,\\mathrm{ns}</span>. To select a unique carrier cycle by rounding, the timing error must be less than <span class=\"fl-inline\">T/2=0.50\\,\\mathrm{ns}</span>. Pulse duration alone does not guarantee that accuracy. Multiple frequencies or a known modulation can also resolve the ambiguity.</p>",
    "heading": "Worked Example 22 - Phase and envelope delays differ in purpose",
    "kind": "example"
   },
   {
    "body": "<p>The fields of all charges always add. What changes between coherent and incoherent emission is the behavior of cross-terms after averaging. For <i>N</i> identical phase-aligned emitters in one direction, field can scale as <i>N</i> and intensity as <i>N<sup>2</sup></i>. For statistically independent phases,</p><span class=\"fl-display\">\\left\\langle\\left|\\sum_{j=1}^NE_je^{i\\phi _j}\\right|^2\\right\\rangle=\\sum_{j=1}^N|E_j|^2</span><p>because the average cross-terms vanish. Intensity then scales as <i>N</i>.</p><p>The coherent <i>N<sup>2</sup></i> enhancement is usually directional and bandwidth limited. An extended array has phase differences that steer energy into lobes and nulls. Integrating over every direction and including how the sources are driven prevents one from claiming unlimited free power.</p>",
    "heading": "Coherent versus incoherent charge ensembles"
   },
   {
    "body": "<p>One elementary emitter produces field amplitude <i>E<sub>1</sub>=2.00 μ V m<sup>−1</sup></i> in a chosen direction. If <i>100</i> identical emitters are phase aligned there,</p><span class=\"fl-display\">E_{\\mathrm{coh}}=100E_1=200\\ \\mu\\mathrm{V\\,m^{-1}}</span><p>so the directional intensity is <i>10<sup>4</sup></i> times one-emitter intensity. If their phases are independent, the rms resultant field scale is <i>√(100)E<sub>1</sub>=20.0 μ V m<sup>−1</sup></i>, and average intensity is <i>100</i> times one-emitter intensity.</p><p>These factors concern one modeled direction and equal individual amplitudes. Mutual coupling and finite-array geometry can alter both the currents and pattern.</p>",
    "heading": "Worked Example 23 - Coherent scaling",
    "kind": "example"
   },
   {
    "body": "<p>For orthogonal components</p><span class=\"fl-display\">E_x=A\\cos \\omega  t,\\quad  E_y=B\\cos (\\omega  t+\\delta )</span><p>the tip of the electric vector generally traces an ellipse. Special cases are:</p><ul><li><i>δ=0</i> or <i>π</i>: linear polarization;</li><li><i>A=B</i> and <i>δ=±π/2</i>: circular polarization;</li><li>other nondegenerate combinations: elliptical polarization.</li></ul><p>A linear receiving dipole samples one projection of this trajectory. A circularly polarized wave gives constant projected rms power to any linear orientation, but with a <i>3 dB</i> polarization loss relative to a perfectly matched circular receiver, under standard matched definitions. Handedness matters when matching circular antennas.</p>",
    "heading": "Polarization as a time trajectory"
   },
   {
    "body": "<p>Let</p><span class=\"fl-display\">E_x=6.00\\cos \\omega  t\\ \\mathrm{V\\,m^{-1}},\\quad  E_y=3.00\\sin \\omega  t\\ \\mathrm{V\\,m^{-1}}</span><p>Eliminating time gives</p><span class=\"fl-display\">\\left(\\frac{E_x}{6.00}\\right)^2+\\left(\\frac{E_y}{3.00}\\right)^2=1</span><p>The polarization ellipse has semiaxes <i>6.00</i> and <i>3.00 V m<sup>−1</sup></i>. Its field magnitude is not constant, so the polarization is elliptical rather than circular. Reversing the sign of the sine changes handedness but not the ellipse axes.</p>",
    "heading": "Worked Example 24 - Orthogonal phase components",
    "kind": "example"
   },
   {
    "body": "<p>A complete result requires more than a best-fit exponent or peak angle. Range uncertainty affects an inverse-power correction. Angular zero error shifts a pattern. Cable flex changes phase. Receiver noise creates a positive power bias near nulls. Gain drift changes all amplitudes slowly. Multipath creates a structured error that is neither independent nor Gaussian across positions.</p><p>One useful uncertainty strategy is hierarchical:</p><ul><li>1 calibrate source and receiver with traceable references where available;</li><li>2 repeat measurements without moving anything to estimate short-term noise;</li><li>3 rebuild or realign the setup to estimate reproducibility;</li><li>4 vary height and lateral position to sample multipath;</li><li>5 fit the physical model with nuisance offsets and report residuals;</li><li>6 reserve data not used in the fit to test prediction.</li></ul><p>No amount of repeated sampling removes a systematic polarization error or an unmodeled reflection.</p>",
    "heading": "Uncertainty in a radiation measurement"
   },
   {
    "body": "<p>Measured field amplitudes are <i>E<sub>1</sub>=10.0±0.2 V m<sup>−1</sup></i> at <i>r<sub>1</sub>=5.00 m</i> and <i>E<sub>2</sub>=4.90±0.20 V m<sup>−1</sup></i> at <i>r<sub>2</sub>=10.0 m</i>. For <i>E ∝ r<sup>−n</sup></i>,</p><span class=\"fl-display\">n=\\frac{\\ln(E_1/E_2)}{\\ln(r_2/r_1)}=\\frac{\\ln(10.0/4.90)}{\\ln2}=1.03</span><p>Ignoring range uncertainty, first-order propagation gives</p><span class=\"fl-display\">\\sigma _n\\approx \\frac1{\\ln2}\\sqrt{\\left(\\frac{0.2}{10.0}\\right)^2+\\left(\\frac{0.2}{4.90}\\right)^2}=0.066</span><p>Thus <i>n=1.03±0.07</i> statistically agrees with far-field amplitude exponent one. Multipath correlation and calibration uncertainty could enlarge the true uncertainty.</p>",
    "heading": "Worked Example 25 - Exponent uncertainty from two ranges",
    "kind": "example"
   },
   {
    "body": "<p>The nonrelativistic formula assumes <i>v&lt;&lt; c</i>. Relativistic acceleration beams radiation forward and changes the angular distribution and total power. The point-charge classical theory also raises the self-force problem: a charge acts through fields while losing energy to radiation, and naive treatment of its own singular field leads to conceptual and mathematical difficulties. Effective equations such as the Landau-Lifshitz approximation are used in suitable classical regimes.</p><p>At atomic scales, radiation is quantized. Photons carry energy <i>ℏ ω</i> and momentum, and emission probabilities are described by quantum electrodynamics. Yet the classical field pattern emerges in high-occupation or macroscopic limits and remains the right engineering description for many antennas, optical waves, and interference experiments.</p><p>The purpose of stating these boundaries is not to weaken the chapter. It identifies why the chapter's simple rule is powerful: within the slow-motion far-zone regime, a compact transverse-acceleration expression predicts an enormous range of observable phenomena.</p>",
    "heading": "Boundaries of the classical model"
   },
   {
    "body": "<p>Begin by drawing the source acceleration, observation direction, and polarization basis. Compute the retarded time before evaluating a time-dependent source. Project with</p><span class=\"fl-display\">\\mathbf a_\\perp=\\mathbf a-(\\mathbf a\\cdot \\hat{\\mathbf n})\\hat{\\mathbf n}</span><p>Then determine whether the requested quantity is peak field, rms field, instantaneous intensity, average intensity, or total power. This prevents the most common factors of two and inverse-power mistakes.</p><p>For more than one source, keep each contribution as a vector phasor:</p><span class=\"fl-display\">\\hat{\\mathbf E}_j=\\mathbf E_{0j}e^{i(\\phi _{j,0}-kr_j)}</span><p>Add these phasors and only then form a squared magnitude or detector projection. If the detector is polarization selective along unit vector <span class=\"fl-inline\">\\hat{\\mathbf{u}}</span>, its signal amplitude is proportional to</p><span class=\"fl-display\">\\hat E_{\\mathrm{det}}=\\hat{\\mathbf u}\\cdot \\sum_j\\hat{\\mathbf E}_j</span><p>This one expression handles source phase, path delay, vector orientation, and receiver alignment. It also shows why a detector can report zero even when the total field vector is not zero: the detector may be orthogonal to it.</p><p>Finally, check the result against four limits. Doubling distance should halve a far-field amplitude. Setting transverse acceleration to zero should produce an axial null. Equal in-phase parallel sources should double field. Randomizing relative phase should remove the time-averaged interference cross-term. If a result fails one of these checks, revisit geometry or convention before trusting arithmetic.</p>",
    "heading": "A disciplined solution workflow",
    "major": true
   },
   {
    "body": "<p>Two equal coherent sources produce peak field <i>E<sub>s</sub>=4.00 V m<sup>−1</sup></i> individually at a detector before polarization projection. Their source-phase difference is <i>30.0°</i>, and their path difference gives an additional propagation phase of <i>90.0°</i> for source 2 relative to source 1. Both fields are polarized vertically. The receiver is rotated <i>60.0°</i> from vertical.</p><p>The net relative phase is <i>120.0°</i>. Before receiver projection, equal-source resultant amplitude is</p><span class=\"fl-display\">E_{\\mathrm{net}}=2E_s\\left|\\cos \\frac{120.0^\\circ }2\\right|=8.00\\cos 60.0^\\circ =4.00\\ \\mathrm{V\\,m^{-1}}</span><p>The receiver voltage-related field projection is</p><span class=\"fl-display\">E_{\\mathrm{det}}=E_{\\mathrm{net}}\\cos 60.0^\\circ =2.00\\ \\mathrm{V\\,m^{-1}}</span><p>Relative to one source received with perfect polarization alignment, the detected power factor is</p><span class=\"fl-display\">\\left(\\frac{2.00}{4.00}\\right)^2=0.250</span><p>The calculation has two distinct cosine factors: one from interference phase and one from receiver orientation. Combining them without identifying their origins can hide a conceptual error. The result also passes limits: aligning the receiver would increase detected power by four, while changing the relative phase to <i>180°</i> would produce an ideal field null before projection.</p>",
    "heading": "Worked Example 26 - Complete source-to-detector chain",
    "kind": "example"
   },
   {
    "body": "<p>The chapter can be compressed into one causal chain without losing its logic. Charges accelerate. Their transverse retarded acceleration produces a <i>1/r</i> electric field. The associated magnetic field and Poynting vector carry energy outward. Many nearby charges can act coherently and are summarized by a time-dependent dipole moment. The dipole projection creates angular nulls and polarization. Fields from separate coherent sources then add with phases determined by source timing and travel distance. Squaring the resultant field produces interference intensity.</p><p>When solving a problem, move through that chain in the same order. Identify the source, delay, projection, distance scaling, field orientation, phase accumulation, vector sum, and detector observable. Each stage has a separate physical meaning and a separate experimental failure mode. A wrong range can put the detector in the near field; a wrong angle changes projection; a wrong cable velocity changes source phase; a rotated receiver changes measured voltage; a square-law detector changes amplitude scaling. Keeping the stages explicit makes the mathematics easier to audit and turns unexpected data into a diagnostic clue rather than a mystery.</p>",
    "heading": "Final reasoning checkpoint",
    "major": true
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 32,
  "groups": [
   {
    "body": "<ul><li>1 <b>\"Radiation violates the inverse-square law.\"</b> Far electric-field amplitude follows <i>1/r</i>; intensity follows <i>1/r<sup>2</sup></i>.</li><li>2 <b>\"A moving charge always radiates.\"</b> In the elementary inertial-frame rule, acceleration creates the far radiation field; uniform velocity does not.</li><li>3 <b>\"Acceleration parallel to one observer gives no radiation anywhere.\"</b> It gives a null only along that observation direction and maximum radiation transverse to it.</li><li>4 <b>\"The distant field depends on what the source is doing now.\"</b> It depends on the source at the retarded time.</li><li>5 <b>\"Retarded time is simply</b> <i>t-r/c</i> <b>for every motion.\"</b> That simple form assumes an effectively fixed source-observer distance; the exact definition uses the retarded source position.</li><li>6 <b>\"The static, induction, and radiation fields are three unrelated fields.\"</b> They are distance-scaling terms of one electromagnetic solution.</li><li>7 <b>\"Magnetic field has the same numerical magnitude as electric field.\"</b> In SI far fields, <i>B=E/c</i>; the fields have different units.</li><li>8 <b>\"Peak electric field can be inserted into an rms intensity formula without change.\"</b> Peak amplitude requires the factor <i>1/2</i>.</li><li>9 <b>\"A dipole radiates most strongly along its wire.\"</b> An ideal short electric dipole has axial nulls and broadside maxima.</li><li>10 <b>\"Vertical polarization propagates vertically.\"</b> Polarization names electric-field orientation, not travel direction.</li><li>11 <b>\"A receiver rotated</b> <i>60°</i> <b>loses half its power.\"</b> Its voltage projection halves; ideal matched power falls to one quarter.</li><li>12 <b>\"Two equal in-phase sources produce twice one-source intensity.\"</b> They double field and produce four times one-source intensity at that point.</li><li>13 <b>\"Destructive interference destroys energy.\"</b> It redistributes field and intensity and can alter source loading; global energy accounting remains conserved.</li><li>14 <b>\"Path difference alone determines phase.\"</b> Source phase and propagation phase both contribute.</li><li>15 <b>\"A half-metre cable gives the same phase as half a metre of air.\"</b> Guided propagation speed and wavelength can differ from free space.</li><li>16 <b>\"Orthogonal fields add as signed scalars.\"</b> They require vector addition and can form different polarizations.</li><li>17 <b>\"Any nonzero minimum disproves interference.\"</b> Perfect cancellation also requires equal amplitude, stable phase, matching polarization, and no background.</li><li>18 <b>\"Independent lamps should show stable radio-like fringes.\"</b> Detector averaging can erase cross-terms when relative phase varies rapidly.</li><li>19 <b>\"A source short compared with range is automatically a short dipole.\"</b> It must also be short compared with wavelength for nearly uniform phase.</li><li>20 <b>\"A good-looking indoor pattern is automatically free-space radiation.\"</b> Multipath often reshapes lobes and fills nulls.</li></ul>",
    "heading": "Common misconceptions and repairs",
    "major": true
   },
   {
    "body": "<ul><li>Maxwell's synthesis identifies light as an electromagnetic wave and replaces instantaneous action with propagating fields.</li><li>The Lorentz force gives the local action of <b><i>E</i></b> and <b><i>B</i></b> on charge.</li><li>Classical fields superpose vectorially.</li><li>A far radiative field falls as <i>1/r</i>, while its intensity falls as <i>1/r<sup>2</sup></i>.</li><li>The relevant source state is evaluated at retarded time.</li><li>For nonrelativistic motion, radiation field is proportional to transverse acceleration.</li><li>Far electric and magnetic fields are mutually perpendicular, transverse to propagation, and related by <i>B=E/c</i>.</li><li>The Poynting vector describes energy flux.</li><li>A short electric dipole has field factor <i>sinθ</i> and intensity factor <i>sin<sup>2</sup>θ</i>.</li><li>Dipole radiation is polarized in the plane of the dipole axis and observation direction.</li><li>Coherent fields add before intensity is calculated.</li><li>Relative phase includes both source timing and path delay.</li><li>Equal parallel fields can interfere from zero to four times one-source intensity.</li><li>Orthogonal fields require vector addition and can form linear, elliptical, or circular polarization.</li><li>Unequal amplitudes prevent a perfect interference null.</li><li>Stable fringes require adequate temporal and spatial coherence.</li><li>Measurement quality depends on far-zone range, polarization alignment, dynamic range, source linearity, and control of reflections.</li></ul>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf F=q(\\mathbf E+\\mathbf v\\times\\mathbf B)</span><span class=\"fl-display\">t_r=t-\\frac{R(t_r)}c</span><span class=\"fl-display\">\\mathbf E_{\\mathrm{rad}}=\\frac q{4\\pi\\epsilon _0c^2r}\\hat{\\mathbf n}\\times(\\hat{\\mathbf n}\\times\\mathbf a(t_r))</span><span class=\"fl-display\">E_{\\mathrm{rad}}=\\frac{|q|a\\sin \\theta }{4\\pi\\epsilon _0c^2r}</span><span class=\"fl-display\">\\mathbf B_{\\mathrm{rad}}=\\frac1c\\hat{\\mathbf n}\\times\\mathbf E_{\\mathrm{rad}}</span>",
    "heading": "Force, retardation, and radiation"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf S=\\frac1{\\mu _0}\\mathbf E\\times\\mathbf B</span><span class=\"fl-display\">\\langle S\\rangle=\\frac12\\epsilon _0cE_0^2=\\epsilon _0cE_{\\mathrm{rms}}^2</span><span class=\"fl-display\">P_{\\mathrm{Larmor}}=\\frac{q^2a^2}{6\\pi\\epsilon _0c^3}</span>",
    "heading": "Energy flow"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf p=\\sum_j q_j\\mathbf r_j</span><span class=\"fl-display\">E_0(r,\\theta )=\\frac{p_0\\omega ^2\\sin \\theta }{4\\pi\\epsilon _0c^2r}</span><span class=\"fl-display\">\\langle S\\rangle=\\frac{p_0^2\\omega ^4\\sin ^2\\theta }{32\\pi^2\\epsilon _0c^3r^2}</span><span class=\"fl-display\">\\langle P\\rangle=\\frac{p_0^2\\omega ^4}{12\\pi\\epsilon _0c^3}</span>",
    "heading": "Dipole radiator"
   },
   {
    "body": "<span class=\"fl-display\">k=\\frac{\\omega }c=\\frac{2\\pi}{\\lambda }</span><span class=\"fl-display\">\\delta =\\Delta\\phi _0-k\\Delta r</span><span class=\"fl-display\">I=I_1+I_2+2\\sqrt{I_1I_2}\\cos \\delta</span><span class=\"fl-display\">I_{\\max}=(\\sqrt{I_1}+\\sqrt{I_2})^2,\\quad  I_{\\min}=(\\sqrt{I_1}-\\sqrt{I_2})^2</span><span class=\"fl-display\">\\mathcal V=\\frac{2\\sqrt{I_1I_2}}{I_1+I_2}</span><span class=\"fl-display\">\\Delta r_{\\max}=m\\lambda ,\\quad \\Delta r_{\\min}=(m+\\frac12)\\lambda</span><span class=\"fl-display\">\\Delta r\\approx  d\\sin \\theta</span>",
    "heading": "Phase and interference"
   },
   {
    "body": "<p><b>Acceleration field:</b> Far-zone field term proportional to a charge's retarded acceleration.</p><p><b>Coherence:</b> Stability of relative phase sufficient for an interference cross-term to survive averaging.</p><p><b>Dipole moment:</b> Charge-weighted separation vector <b><i>p</i></b><i>=Σ q<sub>j</sub></i><b><i>r</i></b><i><sub>j</sub></i>.</p><p><b>Element factor:</b> Angular pattern of one radiating element before array interference is included.</p><p><b>Far zone:</b> Region where radiation terms dominate and wavefronts are locally nearly planar.</p><p><b>Fringe visibility:</b> Normalized contrast <span class=\"fl-inline\">\\mathcal V=\\frac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}}</span>.</p><p><b>Induction field:</b> Intermediate-distance term, commonly scaling as <i>1/r<sup>2</sup></i> for an oscillating dipole.</p><p><b>Interference:</b> Phase-dependent cross-term produced when coherent fields are superposed and intensity is calculated.</p><p><b>Larmor power:</b> Classical nonrelativistic total radiation power of one accelerated point charge.</p><p><b>Lorentz force:</b> Force <i>q(</i><b><i>E</i></b><i>+</i><b><i>v</i></b><i>×</i><b><i>B</i></b><i>)</i> on a classical point charge.</p><p><b>Near field:</b> Source-near region where quasistatic and induction terms can dominate and energy flow need not be purely outward.</p><p><b>Path difference:</b> Difference in propagation distances from sources to one observation point.</p><p><b>Polarization:</b> Time-dependent orientation traced by a wave's transverse electric field.</p><p><b>Poynting vector:</b> Electromagnetic energy-flux vector <b><i>S</i></b><i>=</i><b><i>E</i></b><i>×</i><b><i>B</i></b><i>/μ<sub>0</sub></i>.</p><p><b>Radiation field:</b> Propagating far-zone field whose amplitude scales as <i>1/r</i>.</p><p><b>Retarded time:</b> Earlier source time whose light-speed influence reaches a specified observation event.</p><p><b>Short dipole:</b> Dipole whose active size is small compared with wavelength, allowing approximately uniform source phase.</p><p><b>Transverse acceleration:</b> Component of source acceleration perpendicular to the observer's line of sight.</p>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
