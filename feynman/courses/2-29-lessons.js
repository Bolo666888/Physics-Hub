Feynman.add('2-29', 'lessons', [
 {
  "id": "1",
  "title": "Motion in a uniform electric or magnetic field",
  "page": 3,
  "groups": [
   {
    "body": "<p>How do uniform electric and magnetic fields differ in the way they change a charged particle's energy, momentum magnitude, and direction?</p>"
   },
   {
    "body": "<p>Treat one test particle in prescribed uniform fields and neglect radiation, collisions, and the fields made by the particle. Use <i>d</i> <b><i>p</i></b> <i>/dt=q(</i> <b><i>E</i></b> <i>+</i> <b><i>v</i></b> <i>×</i> <b><i>B</i></b> <i>)</i>. A uniform electric field changes the momentum component along the field; a uniform magnetic field supplies force perpendicular to velocity.</p><span class=\"fl-display\">\\frac{d\\mathbf p}{dt}=q(\\mathbf E+\\mathbf v\\times\\mathbf B),\\quad R=\\frac{p_\\perp}{|q|B},\\quad\\omega _c=\\frac{|q|B}{\\gamma  m}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>In a pure magnetic field the rate of change of particle energy is <span class=\"fl-inline\">q\\mathbf v\\cdot(\\mathbf v\\times\\mathbf B)=0</span>. Both the speed and <span class=\"fl-inline\">\\gamma</span> stay fixed. Resolve momentum into components along and perpendicular to the field. The parallel component remains constant, while the perpendicular component rotates at angular speed <span class=\"fl-inline\">v_\\perp/R</span>.</p><span class=\"fl-display\">\\frac{v_\\perp p_\\perp}{R}=|q|v_\\perp B,\\qquad R=\\frac{p_\\perp}{|q|B}</span><p>For <span class=\"fl-inline\">v_\\perp\\ne0</span> this gives <span class=\"fl-inline\">\\omega_c=|q|B/(\\gamma m)</span> from <span class=\"fl-inline\">p_\\perp=\\gamma mv_\\perp</span>. The sign of <span class=\"fl-inline\">q</span> fixes the sense of rotation. The parallel motion advances by <span class=\"fl-inline\">2\\pi v_\\parallel/\\omega_c</span> per turn.</p><p>In a pure uniform electric field, choose the parallel axis along <span class=\"fl-inline\">\\mathbf E</span>. The force gives <span class=\"fl-inline\">p_\\parallel(t)=p_\\parallel(0)+qEt</span> and leaves the transverse momentum unchanged. For one-dimensional motion,</p><span class=\"fl-display\">v=\\frac{pc}{\\sqrt{m^2c^2+p^2}}.</span><p>Even when momentum grows linearly, the speed approaches <span class=\"fl-inline\">c</span> and the velocity increment per second decreases.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Magnetic curvature is a momentum measurement because radius depends on <i>p</i>, not merely on speed. Charge sign determines the sense of rotation; charge magnitude and momentum determine radius. Electric fields do work, while static magnetic fields redirect momentum without changing kinetic energy.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The radius has length units. Reversing <i>q</i> reverses curvature but not radius magnitude. Let <i>B→0</i> and the radius tends to infinity. A helical pitch is <i>v<sub>∥</sub></i> times the cyclotron period.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Synchrotron radiation, collisions, spatial gradients, and collective fields are neglected. Nonrelativistic <i>ω<sub>c</sub>=|q|B/m</i> must be replaced by the <i>γ</i>-dependent expression at high energy.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A magnetic field does not generally accelerate a particle in the sense of changing speed, but it does change the velocity vector and therefore supplies centripetal acceleration.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Uniform-field trajectories underlie mass spectrometers, cyclotrons, tracking detectors, velocity selectors, and the interpretation of charged-particle images.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-29T-05-13.webp\" alt=\"Uniform Field Trajectories · uniform electric and magnetic fields generate canonical trajectories\"></button><figcaption>Uniform electric and magnetic fields generate acceleration, circles, and helices with distinct energy behavior.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A positive particle travels along <span class=\"fl-inline\">+x</span> at <span class=\"fl-inline\">3.0\\times10^5\\,\\mathrm{m/s}</span>. Compare a magnetic field <span class=\"fl-inline\">0.20\\,\\mathrm T</span> along <span class=\"fl-inline\">+z</span> with an electric field chosen to give exactly the same initial force in a separate experiment. How soon do the motions become distinguishable?</p><p>Since <span class=\"fl-inline\">\\hat{\\mathbf x}\\times\\hat{\\mathbf z}=-\\hat{\\mathbf y}</span>, both forces initially point along <span class=\"fl-inline\">-y</span>. Equating the forces per unit charge gives</p><span class=\"fl-display\">\\mathbf E=-vB\\hat{\\mathbf y}=-(6.0\\times10^4\\,\\mathrm{V/m})\\hat{\\mathbf y}.</span><p>At the starting instant both powers vanish. Once a negative <span class=\"fl-inline\">y</span> velocity develops, the fixed electric force has a component along the new velocity and increases the kinetic energy. The magnetic force keeps turning with the velocity, staying perpendicular to it. A speed measurement after a finite deflection distinguishes the two experiments.</p>",
    "heading": "Worked example - Distinguishing a turn from a change of speed",
    "kind": "example"
   },
   {
    "body": "<p>In the electric experiment suppose the acquired <span class=\"fl-inline\">y</span> speed reaches the initial <span class=\"fl-inline\">x</span> speed. What happens to the kinetic energy? Assume nonrelativistic motion.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The electric force has no <span class=\"fl-inline\">x</span> component, so the original <span class=\"fl-inline\">x</span> speed is unchanged. The squared speed is now <span class=\"fl-inline\">v_x^2+v_y^2=2v_x^2</span>. Kinetic energy has doubled. A magnetic field alone would leave the original kinetic energy unchanged even after a much larger turn.</p>"
   },
   {
    "heading": "Self-check · Double the perpendicular momentum",
    "kind": "check",
    "body": "<p>A particle has <span class=\"fl-inline\">p=mc</span> entirely perpendicular to a uniform magnetic field. Another particle of the same mass and charge enters with <span class=\"fl-inline\">p=2mc</span>. Compare orbit radii and periods. Is the period still independent of momentum?</p>",
    "answer": "<p>The radius doubles because <span class=\"fl-inline\">R=p/(|q|B)</span>. The period is <span class=\"fl-inline\">2\\pi\\gamma m/(|q|B)</span> and <span class=\"fl-inline\">\\gamma=\\sqrt{1+(p/mc)^2}</span>. Hence</p><span class=\"fl-display\">\\frac{T_2}{T_1}=\\frac{\\sqrt5}{\\sqrt2}\\approx1.58.</span><p>A nonrelativistic calculation replaces both <span class=\"fl-inline\">\\gamma</span> values by one. The period becomes nearly momentum independent only in that limit.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Momentum analysis",
  "page": 5,
  "groups": [
   {
    "body": "<p>How can a uniform magnetic field sort particles by momentum while also reducing sensitivity to their initial direction?</p>"
   },
   {
    "body": "<p>Particles enter a finite uniform-field region perpendicular to the field. A <i>180<sup>°</sup></i> spectrometer uses semicircular orbits. The detector position is related to diameter, and small angular spreads can refocus near the opposite boundary because circles of equal radius share a geometrical crossing property.</p><span class=\"fl-display\">p=|q|BR,\\quad x=2R,\\quad p=\\frac{|q|Bx}2,\\quad\\frac{\\Delta p}p\\approx\\frac{\\Delta x}x</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For motion perpendicular to the field, <span class=\"fl-inline\">p=|q|BR</span>. Normal entry at a straight boundary gives a half-circle return with displacement <span class=\"fl-inline\">x=2R</span>. Combining the two gives <span class=\"fl-inline\">p=|q|Bx/2</span>. At fixed charge the signed first-order sensitivities are</p><span class=\"fl-display\">\\frac{dp}{p}=\\frac{dB}{B}+\\frac{dx}{x}.</span><p>A position uncertainty alone translates to the same fractional momentum uncertainty only if the field is known accurately. With independent small random errors in <span class=\"fl-inline\">B</span> and <span class=\"fl-inline\">x</span>, add the fractional variances. A common calibration error persists even when many hits determine the image position accurately.</p><p>An entrance angle <span class=\"fl-inline\">\\alpha</span> from the normal changes the return chord to <span class=\"fl-inline\">2R\\cos\\alpha</span>. The absence of a linear term in <span class=\"fl-inline\">\\cos\\alpha\\simeq1-\\alpha^2/2</span> explains why a small angular spread affects a semicircle image less than a comparable first-order momentum spread.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A spectrometer maps an invisible dynamical quantity to a measurable coordinate. Finite detector width, field nonuniformity, multiple scattering, energy loss, and entrance geometry determine the actual momentum resolution.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Doubling <i>B</i> at fixed momentum halves radius. Opposite charges curve to opposite sides. A zero-width detector and perfectly known field would not remove scattering or source-size limitations.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The simple expression assumes a sharply bounded uniform field, perpendicular motion, negligible material, and a planar orbit. Real instruments require field maps and trajectory fitting.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Focusing particles of equal momentum from different angles does not mean particles of different momenta arrive together; momentum dispersion remains the analyzer's purpose.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The same geometry is used in magnetic spectrometers and provides the conceptual basis for reconstructing momentum from curvature in modern particle detectors.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-29T-06-17.webp\" alt=\"Momentum Analysis · p · momentum space separates speed changes from direction changes\"></button><figcaption>A half-circle spectrometer maps momentum to detector position while refocusing angle spread.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A particle normally enters a region of uniform magnetic field at a straight boundary and returns to the boundary after a half circle of radius <span class=\"fl-inline\">R=0.25\\,\\mathrm m</span>. Now tilt the incoming velocity by <span class=\"fl-inline\">\\alpha=2^\\circ</span> from the inward normal, keeping momentum fixed. How far does the return spot move?</p><p>The center of the circular orbit lies one radius perpendicular to the incoming velocity. Its distance from the boundary is <span class=\"fl-inline\">R\\sin\\alpha</span>. The entrance and exit points form a chord, so half their separation is the remaining leg of a right triangle.</p><span class=\"fl-display\">x=2\\sqrt{R^2-R^2\\sin^2\\alpha}=2R\\cos\\alpha.</span><p>The shift is <span class=\"fl-inline\">2R(1-\\cos2^\\circ)\\simeq0.305\\,\\mathrm{mm}</span>. With <span class=\"fl-inline\">\\alpha</span> in radians this is approximately <span class=\"fl-inline\">R\\alpha^2</span>. The first-order angular error cancels, while a first-order momentum change still changes the diameter.</p>",
    "heading": "Worked example - Why a semicircle spectrometer tolerates a small entry angle",
    "kind": "example"
   },
   {
    "body": "<p>At normal entry, a second beam of the same charge has 1 percent more momentum. Is its displacement larger or smaller than the 2-degree angular error above?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Since <span class=\"fl-inline\">R=p/(|q|B)</span>, a 1 percent increase in momentum makes the 500 mm separation increase by 5 mm. This is about sixteen times the angular shift. Real resolution also depends on the widths of the entrance slit and detector.</p>"
   },
   {
    "heading": "Worked Example · Distinguish equal magnetic rigidity by timing",
    "kind": "example",
    "body": "<p>Two nonrelativistic ions with the same charge magnitude enter a uniform magnetic field normally and land at the same point after a semicircle. One has twice the mass of the other. Can a travel-time measurement distinguish them?</p><p><b>Solution.</b> Equal displacement fixes equal radius and hence equal momentum <span class=\"fl-inline\">p=|q|BR</span>. With <span class=\"fl-inline\">p=mv</span>, the heavier ion moves at half the speed. Both traverse an arc of length <span class=\"fl-inline\">\\pi R</span>.</p><span class=\"fl-display\">t=\\frac{\\pi R}{v}=\\frac{\\pi Rm}{p}=\\frac{\\pi m}{|q|B}</span><p>The heavier ion takes twice as long. The position determines <span class=\"fl-inline\">p/|q|</span> and the time determines <span class=\"fl-inline\">m/|q|</span> in this limit. At relativistic speed the time acquires a factor <span class=\"fl-inline\">\\gamma</span>.</p>"
   },
   {
    "heading": "Self-check · Combine independent measurement errors",
    "kind": "check",
    "body": "<p>A normal-incidence spectrometer measures <span class=\"fl-inline\">x=500\\,\\mathrm{mm}</span> with standard uncertainty <span class=\"fl-inline\">1.0\\,\\mathrm{mm}</span>. The magnetic field has independent fractional standard uncertainty <span class=\"fl-inline\">0.15\\%</span>. Estimate the fractional standard uncertainty in momentum. Assume the charge is known.</p>",
    "answer": "<p>The position contributes <span class=\"fl-inline\">1.0/500=0.0020</span>, or <span class=\"fl-inline\">0.20\\%</span>. The two independent contributions combine in quadrature.</p><span class=\"fl-display\">\\frac{\\sigma_p}{p}\\simeq\\sqrt{0.0020^2+0.0015^2}=0.0025</span><p>The result is <span class=\"fl-inline\">0.25\\%</span>. Reducing the position uncertainty alone would eventually leave the field calibration as the main contribution.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "An electrostatic lens",
  "page": 7,
  "groups": [
   {
    "body": "<p>How can an axially symmetric electric field focus charged particles even though the main field accelerates them along the axis?</p>"
   },
   {
    "body": "<p>Near the axis of a rotationally symmetric electrostatic lens, the axial field is <span class=\"fl-inline\">E_z(z)</span> to leading order. The radial component vanishes on the axis by symmetry. In a charge-free gap, a change of <span class=\"fl-inline\">E_z</span> along the beam requires a radial field.</p><span class=\"fl-display\">E_r\\simeq-\\frac r2\\frac{dE_z}{dz},\\quad\\Delta p_r=q\\int E_r\\,dt</span><p>Here <span class=\"fl-inline\">r</span> is the distance from the axis and the impulse is a signed radial momentum change for a ray with no azimuthal motion. The approximation keeps only the leading term in <span class=\"fl-inline\">r</span>.</p>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Write <span class=\"fl-inline\">E_r=C(z)r</span> near the axis and substitute into the source-free divergence equation in cylindrical coordinates.</p><span class=\"fl-display\">0=\\frac1r\\partial_r(rE_r)+\\partial_z E_z\\simeq2C(z)+\\frac{dE_z}{dz}</span><p>The two transverse directions give the factor of two. Solving gives <span class=\"fl-inline\">E_r\\simeq-(r/2)E_z'</span>. For a paraxial ray moving forward, <span class=\"fl-inline\">dt=dz/v_z</span>. Thus</p><span class=\"fl-display\">\\Delta p_r\\simeq-\\frac q2\\int\\frac{r(z)}{v_z(z)}\\frac{dE_z}{dz}\\,dz.</span><p>Even if the entrance and exit changes of <span class=\"fl-inline\">E_z</span> have equal and opposite magnitudes, the weighting <span class=\"fl-inline\">r/v_z</span> can differ at the two edges. A slow crossing gives a greater impulse at a given displacement. The ray can also change its radius between edges.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>For a particle acted on only by a static electric field, the total energy <span class=\"fl-inline\">K+q\\phi</span> is conserved throughout the lens. Equal endpoint potentials are needed for equal endpoint <b>kinetic</b> energies, assuming nonzero charge.</p><span class=\"fl-display\">K_{\\rm out}-K_{\\rm in}=q(\\phi_{\\rm in}-\\phi_{\\rm out})</span><p>A lens with equal entry and exit potentials can still bend the ray. The kinetic energy changes inside the device, and the radial impulses can change the final direction even when the final speed matches the initial one.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The radial field vanishes on axis and changes sign across it. If <i>E<sub>z</sub></i> is spatially constant, the paraxial radial field vanishes. Reversing both particle charge and all electrode potentials preserves the force pattern.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The linear relation holds near the axis in a charge-free, axially symmetric region. Large angles produce aberrations; space charge and time-varying fields require additional terms.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Entrance and exit radial fields are not guaranteed to cancel because the particle traverses them at different speeds and with different axial momentum.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Electrostatic einzel lenses and electron-optical columns use this mechanism to collimate or image charged beams.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-29T-08-16.webp\" alt=\"Electrostatic Lens · equipotential curvature focuses charged-particle rays\"></button><figcaption>Axial electric-field gradients require radial fringe fields that supply lens impulses.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A positive ion passes through a narrow region where the axial field rises and then returns to zero. The two edges are short, the ion stays close to radius <span class=\"fl-inline\">r</span>, and its axial speed at the exit edge is twice its speed at the entrance. If each edge changes the axial field by magnitude <span class=\"fl-inline\">E_0</span>, what net radial kick remains?</p><p>Near the axis, <span class=\"fl-inline\">E_r\\simeq-(r/2)dE_z/dz</span>. Use <span class=\"fl-inline\">dt=dz/v_z</span> and approximate <span class=\"fl-inline\">v_z</span> as constant across each thin edge.</p><span class=\"fl-display\">\\Delta p_r\\simeq-\\frac{qr}{2v_z}\\Delta E_z.</span><p>The rising edge gives <span class=\"fl-inline\">-qrE_0/(2v)</span> and the falling edge gives <span class=\"fl-inline\">+qrE_0/(4v)</span>. The sum is <span class=\"fl-inline\">-qrE_0/(4v)</span>, directed inward. The slower crossing has the larger effect because the ion spends longer in the radial field.</p>",
    "heading": "Worked example - Comparing the kicks at two lens edges",
    "kind": "example"
   },
   {
    "body": "<p>What happens in this approximation to a ray exactly on the axis? What does that tell you about the ray displacement dependence of the focusing?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>On the axis <span class=\"fl-inline\">r=0</span> forces the radial kick to vanish by rotational symmetry. Doubling a small off-axis displacement doubles the kick when the axial speeds are unchanged. This linear dependence is the basis of the paraxial lens model and need not hold for wide rays.</p>"
   },
   {
    "heading": "Worked Example · Focusing with equal entry and exit potentials",
    "kind": "example",
    "body": "<p>An initially parallel nonrelativistic beam passes through a weak, axisymmetric lens. Let the on-axis kinetic energy <span class=\"fl-inline\">K(z)&gt;0</span> have the same value and zero slope at both ends. Can a smooth energy variation focus the beam without changing its final energy?</p><p><b>Solution.</b> In the paraxial approximation <span class=\"fl-inline\">K\\simeq mv_z^2/2</span> and <span class=\"fl-inline\">K'=qE_z</span>, where primes denote <span class=\"fl-inline\">z</span> derivatives. For a meridional ray of transverse coordinate <span class=\"fl-inline\">r</span>, use <span class=\"fl-inline\">\\ddot r=v_z^2r''+\\dot v_z r'</span> in <span class=\"fl-inline\">m\\ddot r\\simeq-q rE_z'/2</span>. Since <span class=\"fl-inline\">m\\dot v_z=K'</span>, this gives</p><span class=\"fl-display\">r''+\\frac{K'}{2K}r'+\\frac{K''}{4K}r=0.</span><p>To remove the first derivative, put <span class=\"fl-inline\">u=(K/K_{\\rm in})^{1/4}r</span>. Differentiating twice cancels the <span class=\"fl-inline\">K''</span> terms.</p><span class=\"fl-display\">u''+\\frac{3}{16}\\left(\\frac{K'}K\\right)^2u=0</span><p>At both ends <span class=\"fl-inline\">u=r</span> and <span class=\"fl-inline\">u'=r'</span>. For a thin, weak lens <span class=\"fl-inline\">u</span> changes little while crossing. Integrating gives <span class=\"fl-inline\">\\Delta r'\\simeq-r_{\\rm in}/f</span> with</p><span class=\"fl-display\">\\frac1f\\simeq\\frac{3}{16}\\int\\left(\\frac{K'}K\\right)^2dz.</span><p>The integral is positive for a nonconstant profile. The ray turns toward the axis even though its outgoing kinetic energy is unchanged. This approximation requires forward motion and fails near a turning point.</p>"
   },
   {
    "heading": "Self-check · Reverse the order of acceleration and deceleration",
    "kind": "check",
    "body": "<p>Compare two weak lenses whose kinetic energies on <span class=\"fl-inline\">0&lt;z&lt;D</span> are <span class=\"fl-inline\">K_\\pm=K_0\\exp[\\pm\\eta\\sin^2(\\pi z/D)]</span>, with small <span class=\"fl-inline\">\\eta&gt;0</span>. Which gives stronger focusing in the thin-lens estimate?</p>",
    "answer": "<p>The logarithmic derivatives have opposite signs.</p><span class=\"fl-display\">\\frac{K_\\pm'}{K_\\pm}=\\pm\\frac{\\eta\\pi}{D}\\sin(2\\pi z/D)</span><p>Their squares are identical. Since the average of the sine squared over the interval is <span class=\"fl-inline\">1/2</span>, both give</p><span class=\"fl-display\">\\frac1f\\simeq\\frac{3\\eta^2\\pi^2}{32D}.</span><p>Changing the order of the energy changes reverses the local axial field but leaves this leading focusing strength unchanged.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "A magnetic lens",
  "page": 8,
  "groups": [
   {
    "body": "<p>How does an axially symmetric magnetic fringe field generate both rotation and radial focusing?</p>"
   },
   {
    "body": "<p>A localized axial field <i>B<sub>z</sub>(z)</i> has a small radial fringe component <i>B<sub>r</sub> ≈ -(r/2)dB<sub>z</sub>/dz</i> near the axis. An entering particle first acquires azimuthal velocity from <i>q</i> <b><i>v</i></b> <i>×</i> <b><i>B</i></b>; that azimuthal motion then crosses the strong axial field and receives a radial force.</p><span class=\"fl-display\">B_r\\simeq-\\frac r2\\frac{dB_z}{dz},\\quad F_r=qv_\\phi  B_z,\\quad\\frac1f\\propto\\frac{q^2}{p_z^2}\\int B_z^2\\,dz</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>In an axially symmetric lens let <span class=\"fl-inline\">B_z(z)</span> be the on-axis field. Substituting a radial term proportional to <span class=\"fl-inline\">r</span> into <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=0</span> gives <span class=\"fl-inline\">B_r\\simeq-rB_z'/2</span>. With <span class=\"fl-inline\">p_\\phi</span> the mechanical azimuthal momentum component, angular momentum about the axis changes according to</p><span class=\"fl-display\">\\frac{d(rp_\\phi)}{dt}=qr(v_zB_r-v_rB_z)</span><span class=\"fl-display\">\\simeq-\\frac q2\\frac{d}{dt}(r^2B_z).</span><p>For a ray entering from zero field with no initial azimuthal motion, integration gives <span class=\"fl-inline\">p_\\phi\\simeq-qrB_z/2</span>. For nearly constant forward momentum <span class=\"fl-inline\">p_z</span> its rotation rate per unit length is <span class=\"fl-inline\">d\\phi/dz=p_\\phi/(rp_z)\\simeq-qB_z/(2p_z)</span>.</p><p>The Lorentz force along the radius is <span class=\"fl-inline\">qv_\\phi B_z</span>. The radial equation must also include the change in direction of the azimuthal basis vector. For constant <span class=\"fl-inline\">\\gamma</span>,</p><span class=\"fl-display\">\\gamma m\\ddot r=qv_\\phi B_z+\\gamma m\\frac{v_\\phi^2}{r}.</span><p>Insert <span class=\"fl-inline\">v_\\phi\\simeq-qrB_z/(2\\gamma m)</span> and use <span class=\"fl-inline\">p_z\\simeq\\gamma m v_z</span> to obtain the paraxial equation</p><span class=\"fl-display\">\\frac{d^2r}{dz^2}\\simeq-\\frac{q^2B_z^2}{4p_z^2}r.</span><p>For a thin lens take <span class=\"fl-inline\">r</span> nearly constant in the integral. Dividing the inward slope change by the entrance radius gives <span class=\"fl-inline\">1/f\\simeq(q^2/4p_z^2)\\int B_z^2\\,dz</span>. Omitting the change of basis would double this focusing strength.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A magnetic lens is not simply a bent trajectory. Its fringe field creates the transverse motion that the axial field converts into focusing. Larger longitudinal momentum weakens the angular deflection.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>A parallel ray entering on the axis remains there. Reversing the field reverses the image rotation but preserves the leading focusing power. In the field-free exit region the azimuthal velocity returns to zero for the stated entrance conditions, even though the ray has accumulated an angular displacement and an inward radial slope.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The displayed focal scaling is paraxial and schematic; exact coefficients depend on field profile and relativistic momentum. Strong lenses exhibit spherical and chromatic aberration.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A transverse velocity component in a uniform axial field produces circular motion superposed on axial motion. A ray exactly parallel to that field feels no force, even if it starts off the axis. The radial fringe field explains how an initially parallel, displaced ray entering from a field-free region acquires the transverse motion needed for focusing.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Magnetic lenses dominate electron microscopes and many beam-transport systems because strong axial fields can focus high-energy electrons without electrodes in the beam path.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-29T-10-15.webp\" alt=\"Magnetic Lens Microscope · a solenoidal field rotates and focuses the beam\"></button><figcaption>A solenoidal fringe generates rotation and a second Lorentz force focuses the beam.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Beam A crosses a nearly uniform axial field of <span class=\"fl-inline\">0.20\\,\\mathrm T</span> over <span class=\"fl-inline\">0.10\\,\\mathrm m</span>. Beam B of the same momentum crosses <span class=\"fl-inline\">0.10\\,\\mathrm T</span> over <span class=\"fl-inline\">0.20\\,\\mathrm m</span>. In the thin magnetic lens approximation, compare their image rotation and focusing.</p><p>The signed rotation is proportional to <span class=\"fl-inline\">(q/p_z)\\int B_z\\,dz</span>. Both profiles have the same integral, <span class=\"fl-inline\">0.020\\,\\mathrm{T\\,m}</span>. Focusing depends on the integral of the square instead.</p><span class=\"fl-display\">\\int_A B_z^2\\,dz=0.0040\\,\\mathrm{T^2\\,m},</span><span class=\"fl-display\">\\int_B B_z^2\\,dz=0.0020\\,\\mathrm{T^2\\,m}.</span><p>The first lens has twice the focusing power and half the focal length. Concentrating the field raises the squared-field integral even though the accumulated rotation is unchanged. This comparison neglects differences in the fringe profiles.</p>",
    "heading": "Worked example - Two solenoids with the same field integral",
    "kind": "example"
   },
   {
    "body": "<p>A short lens has two equal halves with opposite axial fields. Can it focus a paraxial beam while giving almost zero net rotation?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Yes. The signed integrals of the two halves cancel, whereas the integrals of <span class=\"fl-inline\">B_z^2</span> add. If the beam stays near the axis and its momentum is essentially constant, the two halves can cancel the rotation while retaining positive focusing power.</p>"
   },
   {
    "heading": "Self-check · Keep the rotation fixed while changing the focal length",
    "kind": "check",
    "body": "<p>The beam momentum doubles while the field strength is unchanged. You can vary only the active length of a nearly uniform weak solenoid. How long must it be to restore the original image rotation? Does that also restore the original focal length? Neglect fringe-length corrections.</p>",
    "answer": "<p>Rotation scales as <span class=\"fl-inline\">B\\ell/p_z</span>, so doubling the length restores it. The focusing power scales as <span class=\"fl-inline\">B^2\\ell/p_z^2</span>.</p><span class=\"fl-display\">\\frac{(1/f)_{\\rm new}}{(1/f)_{\\rm old}}=\\frac{2}{2^2}=\\frac12</span><p>The focal length doubles. Restoring the original focusing power by length alone would require four times the length and would double the original rotation, assuming the thin-lens approximation still holds.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The electron microscope",
  "page": 10,
  "groups": [
   {
    "body": "<p>Why does the short de Broglie wavelength of energetic electrons promise extraordinary resolution, and why do real lens aberrations limit that promise?</p>"
   },
   {
    "body": "<p>Treat electron imaging by wave optics with de Broglie wavelength <i>λ=h/p</i>. A finite lens semi-angle <i>θ</i> produces diffraction scale <i>δ~λ/sinθ</i>. Real rotationally symmetric electrostatic or magnetic lenses also have spherical and chromatic aberrations.</p><span class=\"fl-display\">\\lambda =\\frac hp,\\quad\\delta _\\mathrm{diff}\\sim\\frac\\lambda {\\sin \\theta },\\quad\\delta _\\mathrm{sph}\\sim C_s\\theta ^3</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For small aperture semi-angle <span class=\"fl-inline\">\\theta</span> the diffraction scale is approximately <span class=\"fl-inline\">\\lambda/\\theta</span>. Increasing <span class=\"fl-inline\">\\theta</span> improves this term, but a positive spherical aberration coefficient <span class=\"fl-inline\">C_s</span> contributes a blur of order <span class=\"fl-inline\">C_s\\theta^3</span>. To see the competition, adopt the simple additive estimate</p><span class=\"fl-display\">D(\\theta)=\\frac{\\lambda}{\\theta}+C_s\\theta^3.</span><p>Differentiating gives <span class=\"fl-inline\">D'=-\\lambda/\\theta^2+3C_s\\theta^2</span>. At the minimum</p><span class=\"fl-display\">\\theta_*=\\left(\\frac{\\lambda}{3C_s}\\right)^{1/4},\\qquad \\frac{\\lambda}{\\theta_*}=3C_s\\theta_*^3.</span><p>The contributions have equal and opposite <b>slopes</b> there, while their values differ by a factor of three. Other rules for combining blur scales change numerical factors. A spread in kinetic energy also changes the focal length, giving a chromatic term of order <span class=\"fl-inline\">C_c\\theta\\,\\Delta K/K</span>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Resolution is determined by a competition among wavelength, aperture, coherence, lens aberrations, specimen scattering, vibration, and detector performance. A tiny wavelength is necessary but not sufficient for atomic imaging.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The diffraction term decreases with angle while the spherical term grows strongly. Better energy stability reduces chromatic blur. A lens correction system can change the historical limitation without changing the underlying wave principle.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Simple formulas are scaling relations. Modern aberration-corrected microscopes surpass historical performance and require quantum scattering and detailed electron optics.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Electron microscopes do not resolve atoms merely because electron wavelength is small; usable information must pass through an aberration-controlled optical system with adequate signal.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The tradeoffs guide aperture selection, accelerating voltage, aberration correction, specimen preparation, and interpretation of electron images.</p>",
    "heading": "Applications"
   },
   {
    "body": "<p>Suppose the diffraction blur is <span class=\"fl-inline\">\\lambda/\\theta</span> and the chromatic blur is <span class=\"fl-inline\">C_c\\theta\\,\\Delta K/K</span>. Take <span class=\"fl-inline\">\\lambda=2.5\\,\\mathrm{pm}</span>, <span class=\"fl-inline\">C_c=1.0\\,\\mathrm{mm}</span> and <span class=\"fl-inline\">\\Delta K/K=10^{-5}</span>. Neglect spherical aberration for this estimate. Where does the sum of the two blur scales reach a minimum?</p><p>Call <span class=\"fl-inline\">b=C_c\\Delta K/K=10^{-8}\\,\\mathrm m</span>. Differentiating the sum gives <span class=\"fl-inline\">-\\lambda/\\theta^2+b</span>. It vanishes at</p><span class=\"fl-display\">\\theta_*=\\sqrt{\\lambda/b}=0.0158\\,\\mathrm{rad}.</span><p>At that angle each contribution is about <span class=\"fl-inline\">0.158\\,\\mathrm{nm}</span>. Opening the aperture wider still reduces the diffraction term, but rays of different energy focus far enough apart to increase the total. The estimate depends on this additive model of blur. The precise resolution also depends on how the microscope forms the image.</p>",
    "heading": "Worked example - Finding the useful aperture when energy spread matters",
    "kind": "example"
   },
   {
    "body": "<p>What if the fractional energy spread is reduced by four with all other parameters fixed? How do the optimum angle and the predicted minimum change?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The coefficient <span class=\"fl-inline\">b</span> quarters. The angle <span class=\"fl-inline\">\\sqrt{\\lambda/b}</span> doubles and the minimum sum <span class=\"fl-inline\">2\\sqrt{\\lambda b}</span> halves. At the larger angle the omitted spherical-aberration term may become important, so the two-term prediction needs to be checked again.</p>"
   },
   {
    "heading": "Self-check · Include both lens imperfections",
    "kind": "check",
    "body": "<p>In the additive model put <span class=\"fl-inline\">D=\\lambda/\\theta+b\\theta+C_s\\theta^3</span>, with <span class=\"fl-inline\">b=C_c\\Delta K/K&gt;0</span> and <span class=\"fl-inline\">C_s&gt;0</span>. Find an equation for the optimum in terms of <span class=\"fl-inline\">y=\\theta^2</span>. Is the optimum angle larger or smaller than if you neglect spherical aberration?</p>",
    "answer": "<p>Setting the derivative to zero and multiplying by <span class=\"fl-inline\">\\theta^2</span> gives</p><span class=\"fl-display\">3C_s y^2+by-\\lambda=0,\\qquad y=\\frac{2\\lambda}{b+\\sqrt{b^2+12C_s\\lambda}}.</span><p>The positive root was rationalized to make the <span class=\"fl-inline\">C_s\\to0</span> limit clear. The denominator exceeds <span class=\"fl-inline\">2b</span>, giving <span class=\"fl-inline\">y&lt;\\lambda/b</span>. The optimum aperture is smaller than in the chromatic-only example. The second derivative <span class=\"fl-inline\">2\\lambda/\\theta^3+6C_s\\theta</span> is positive.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Accelerator guide fields",
  "page": 11,
  "groups": [
   {
    "body": "<p>How can a slightly nonuniform bending field keep particles near a desired circular orbit in both radial and vertical directions?</p>"
   },
   {
    "body": "<p>Let the vertical guide field vary slowly with design radius. Following the lecture's sign convention, define <i>n=(r/B)dB/dr</i>. Radial curvature responds to field strength, while Maxwell's curl-free condition in the vacuum aperture links radial gradient to transverse field components that act vertically.</p><span class=\"fl-display\">n=\\frac rB\\frac{dB}{dr},\\quad\\text{weak focusing stability}\\quad-1&lt;n&lt;0</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Take <span class=\"fl-inline\">B_0&gt;0</span> along <span class=\"fl-inline\">+z</span> on a circular orbit of radius <span class=\"fl-inline\">r_0</span>. Choose the circulation so that <span class=\"fl-inline\">qv_\\phi B_0</span> points inward in the radial force equation. Write <span class=\"fl-inline\">x=r-r_0</span> and use <span class=\"fl-inline\">B_z\\simeq B_0(1+n x/r_0)</span>. With fixed momentum the radial force required for a circular arc scales as <span class=\"fl-inline\">1/r</span>.</p><span class=\"fl-display\">\\frac{rB_z(r)}{r_0B_0}\\simeq1+(1+n)\\frac{x}{r_0}</span><p>For <span class=\"fl-inline\">x&gt;0</span> the magnetic force exceeds the newly required bending force if <span class=\"fl-inline\">1+n&gt;0</span>. In that case the radial deviation is restored. Vertically, symmetry gives <span class=\"fl-inline\">B_r=0</span> in the median plane. In the current-free gap <span class=\"fl-inline\">\\partial_z B_r=\\partial_r B_z</span>, so <span class=\"fl-inline\">B_r\\simeq z nB_0/r_0</span>. The vertical force <span class=\"fl-inline\">-qv_\\phi B_r</span> is restoring for <span class=\"fl-inline\">n&lt;0</span>.</p><p>Let <span class=\"fl-inline\">\\Omega=|v_\\phi|/r_0</span> on the reference orbit. To first order in small displacements and slopes at the design momentum, these balances give</p><span class=\"fl-display\">\\ddot x+(1+n)\\Omega^2x=0,\\qquad \\ddot z-n\\Omega^2z=0.</span><p>Both restoring coefficients are positive for <span class=\"fl-inline\">-1&lt;n&lt;0</span>. A text using the opposite index <span class=\"fl-inline\">-rB'/B</span> writes the same interval as <span class=\"fl-inline\">0&lt;-n&lt;1</span>. Define the sign before translating a measured gradient.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Weak focusing uses one gentle gradient to stabilize two transverse directions. It illustrates a general constraint: field geometry that focuses one coordinate can defocus another, so Maxwell equations must be included in beam design.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>A uniform field has <i>n=0</i>: it has marginal vertical confinement in this ideal analysis. Switching sign conventions without switching the inequalities gives a false result.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Linear stability applies to small oscillations around a design orbit. Edge focusing, nonlinear multipoles, acceleration, resonance, and alignment errors require a full lattice model.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The field index is not meaningful without its sign convention. The lecture uses <i>+(r/B)dB/dr</i>, whereas accelerator texts often use its negative.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Guide-field gradients determine betatron oscillations, aperture requirements, and stability margins in circular accelerators.</p>",
    "heading": "Applications"
   },
   {
    "body": "<p>Near the design orbit at <span class=\"fl-inline\">r_0=2.0\\,\\mathrm m</span>, the vertical guiding field is <span class=\"fl-inline\">1.2\\,\\mathrm T</span> and its radial slope is <span class=\"fl-inline\">-0.18\\,\\mathrm{T/m}</span>. Use the chapter’s signed index to evaluate weak focusing.</p><span class=\"fl-display\">n=\\frac{r_0}{B_0}\\frac{dB}{dr}=\\frac{2.0}{1.2}(-0.18)=-0.30.</span><p>For an outward displacement the product <span class=\"fl-inline\">rB</span> has slope <span class=\"fl-inline\">B(1+n)</span>. Here it increases, so the displaced orbit would require more momentum than the particle has. The magnetic bending is strong enough to restore it inward. The negative field slope also produces the restoring vertical force. Both conditions hold because <span class=\"fl-inline\">-1&lt;n&lt;0</span>.</p>",
    "heading": "Worked example - Inferring stability from a field map",
    "kind": "example"
   },
   {
    "body": "<p>The same field magnitude now has slope <span class=\"fl-inline\">-0.72\\,\\mathrm{T/m}</span>. Which direction loses stability? Keep the same definition of <span class=\"fl-inline\">n</span>.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The index becomes <span class=\"fl-inline\">-1.2</span>. The negative gradient still favors vertical restoration, but <span class=\"fl-inline\">1+n</span> is now negative. At larger radius the product <span class=\"fl-inline\">rB</span> decreases, so a particle with unchanged momentum bends too weakly to return toward the design orbit. Radial stability is lost.</p>"
   },
   {
    "heading": "Self-check · Count oscillations in one revolution",
    "kind": "check",
    "body": "<p>With the signed index <span class=\"fl-inline\">n=-0.30</span> in the worked field map, how many radial and vertical oscillations occur per turn of the design orbit in the linear approximation? Which index would make the two rates equal?</p>",
    "answer": "<p>Divide each oscillation frequency by <span class=\"fl-inline\">\\Omega</span>. This gives the cycle counts per turn.</p><span class=\"fl-display\">\\nu_r=\\sqrt{1+n}=\\sqrt{0.70}\\approx0.837</span><span class=\"fl-display\">\\nu_z=\\sqrt{-n}=\\sqrt{0.30}\\approx0.548</span><p>Their squared values sum to one. Equal rates require <span class=\"fl-inline\">1+n=-n</span>, hence <span class=\"fl-inline\">n=-1/2</span>. At either endpoint of the stability interval one restoring frequency would vanish.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "Alternating-gradient focusing",
  "page": 13,
  "groups": [
   {
    "body": "<p>How can alternating a focusing quadrupole with a defocusing quadrupole yield net focusing in both transverse planes?</p>"
   },
   {
    "body": "<p>Near the axis, a quadrupole field is linear in displacement. It focuses one transverse coordinate while defocusing the orthogonal one. A sequence separated by drifts is described by linear transfer matrices. For a periodic channel, ask whether repeated application of a cell keeps the ray height and slope bounded. For a real two-by-two cell matrix of determinant one, the interior of the stable oscillatory region satisfies</p><span class=\"fl-display\">M_\\mathrm{cell}=M_D M_\\mathrm{drift}M_F M_\\mathrm{drift},\\quad|\\operatorname{Tr} M_\\mathrm{cell}|&lt;2</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>A particle entering the focusing element with displacement receives an inward kick and reaches the defocusing element closer to the axis, so the outward kick is weaker. In the orthogonal plane the first element defocuses, increasing displacement before the second element focuses, so the later inward kick is stronger. Thin-lens matrices make this asymmetry quantitative.</p><p>Let <span class=\"fl-inline\">t=\\operatorname{Tr}M</span> for one cell in one transverse plane. Its determinant is one, so its eigenvalues obey</p><span class=\"fl-display\">\\lambda^2-t\\lambda+1=0</span><p>For <span class=\"fl-inline\">|t|&lt;2</span> they are a distinct conjugate pair <span class=\"fl-inline\">e^{\\pm i\\mu}</span> with <span class=\"fl-inline\">2\\cos\\mu=t</span>. Each cell advances the phase by <span class=\"fl-inline\">\\mu</span>, and the amplitudes remain bounded. For <span class=\"fl-inline\">|t|&gt;2</span> the eigenvalues are real and reciprocal. One has magnitude greater than one, so any initial displacement with a component along its eigenvector grows exponentially.</p><p>At <span class=\"fl-inline\">t=\\pm2</span> the two eigenvalues coincide. A repeated eigenvalue on the unit circle can hide a shear. Inspect the matrix itself at that boundary. Test both transverse planes before calling the entire lattice stable.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Strong focusing is a dynamical sequence, not the sum of two static focal powers. Order, spacing, momentum, and gradient determine phase advance and stability. The alternating system can confine an ensemble without feedback on individual particles.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Interchanging quadrupole polarity swaps horizontal and vertical roles. Excessive gradient or spacing can violate the trace condition and make amplitudes grow. Magnetic quadrupoles do no net work.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The thin-lens and linear approximations neglect fringe fields, sextupoles, chromaticity, coupling, and collective effects. Real lattices use periodic optics calculations and correction magnets.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>One cannot conclude that equal focusing and defocusing cancel; the particle reaches the two elements with different positions and angles.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Alternating-gradient lattices make modern synchrotrons and transport lines compact by providing strong confinement in both transverse planes.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-29T-14-16.webp\" alt=\"Accelerator Focusing · alternating lenses can focus in both transverse planes\"></button><figcaption>Weak and alternating-gradient lattices stabilize transverse accelerator motion.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A parallel ray enters a thin focusing lens at height <span class=\"fl-inline\">x_0=2.0\\,\\mathrm{mm}</span>. The lens has focal length 1.0 m. A defocusing lens of equal strength sits 0.50 m downstream. What slope leaves the pair?</p><p>Use a thin-lens kick <span class=\"fl-inline\">\\Delta x'=-x/f</span> and a drift <span class=\"fl-inline\">x_{\\rm next}=x+Lx'</span>. The first kick gives <span class=\"fl-inline\">-2.0\\,\\mathrm{mrad}</span>. The drift therefore reduces the height to 1.0 mm. The second lens sees this smaller offset and supplies just <span class=\"fl-inline\">+1.0\\,\\mathrm{mrad}</span>.</p><span class=\"fl-display\">x'_{\\rm out}=-2.0\\,\\mathrm{mrad}+1.0\\,\\mathrm{mrad}=-1.0\\,\\mathrm{mrad}.</span><p>The separation of the lenses makes cancellation incomplete. This ray is converging. Stability of a repeated lattice requires checking the whole cell matrix for arbitrary incoming heights and slopes.</p>",
    "heading": "Worked example - Following one ray through an equal and opposite lens pair",
    "kind": "example"
   },
   {
    "body": "<p>Reverse the lens order for the same initial ray. What final slope and exit height do you get? Are the two orderings equivalent?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The first kick is now <span class=\"fl-inline\">+2.0\\,\\mathrm{mrad}</span>, increasing the height to 3.0 mm after the drift. The focusing kick is <span class=\"fl-inline\">-3.0\\,\\mathrm{mrad}</span>. The final slope is again <span class=\"fl-inline\">-1.0\\,\\mathrm{mrad}</span>, but the ray exits at 3.0 mm instead of 1.0 mm. The different heights give different downstream crossings.</p>"
   },
   {
    "kind": "example",
    "heading": "Worked example - Two cells with the same trace",
    "body": "<p>Compare an identity cell with a drift of length <span class=\"fl-inline\">L</span>. Both have determinant one and trace two. What happens to an initial ray with height <span class=\"fl-inline\">x_0</span> and slope <span class=\"fl-inline\">x'_0</span> after <span class=\"fl-inline\">N</span> passes?</p><p>The identity returns both coordinates unchanged. In a drift, the slope stays fixed and each pass adds <span class=\"fl-inline\">Lx'_0</span> to the height. Repeated multiplication gives</p><span class=\"fl-display\">\\begin{pmatrix}1&amp;L\\\\0&amp;1\\end{pmatrix}^{\\!N}=\\begin{pmatrix}1&amp;NL\\\\0&amp;1\\end{pmatrix}</span><p>For <span class=\"fl-inline\">L=0.50\\,\\mathrm m</span> and <span class=\"fl-inline\">x'_0=2.0\\,\\mathrm{mrad}</span>, the ray shifts by <span class=\"fl-inline\">1.0\\,\\mathrm{mm}</span> per pass. After 100 passes the shift is <span class=\"fl-inline\">0.10\\,\\mathrm m</span>. The drift therefore has unbounded linear growth for rays with nonzero slope even though both eigenvalues are one.</p>"
   },
   {
    "kind": "check",
    "heading": "Self-check",
    "body": "<p>A cell with trace <span class=\"fl-inline\">-2</span> maps every pair <span class=\"fl-inline\">(x,x')</span> to <span class=\"fl-inline\">(-x,-x')</span>. What happens after 101 passes? Does a trace of <span class=\"fl-inline\">-2</span> alone imply that result?</p>",
    "answer": "<p>This particular matrix is <span class=\"fl-inline\">-I</span>, so two passes give the identity. After 101 passes the signs are reversed and both absolute values are unchanged. A negative drift matrix <span class=\"fl-inline\">-\\left(\\begin{smallmatrix}1&amp;L\\\\0&amp;1\\end{smallmatrix}\\right)</span> has the same trace but adds a shear. Its powers can grow linearly for a ray with nonzero slope.</p>"
   },
   {
    "heading": "Worked Example · A lattice that confines only one plane",
    "kind": "example",
    "body": "<p>Two thin quadrupoles alternate with equal drifts <span class=\"fl-inline\">L</span>. Write the ray as <span class=\"fl-inline\">(x,Lx')</span>. The focusing and defocusing kick strengths in this plane are <span class=\"fl-inline\">a=L/f_F=1.50</span> and <span class=\"fl-inline\">b=L/|f_D|=0.50</span>. Both signs reverse in the other plane. Test the stability of the two planes separately.</p><p><b>Solution.</b> In the scaled coordinates a drift has upper-right entry one. A focusing kick subtracts <span class=\"fl-inline\">ax</span> from the second coordinate. Multiply from right to left.</p><span class=\"fl-display\">M_x=\\begin{pmatrix}1&amp;0\\\\ b&amp;1\\end{pmatrix}\\begin{pmatrix}1&amp;1\\\\0&amp;1\\end{pmatrix}\\begin{pmatrix}1&amp;0\\\\-a&amp;1\\end{pmatrix}\\begin{pmatrix}1&amp;1\\\\0&amp;1\\end{pmatrix}</span><span class=\"fl-display\">\\operatorname{Tr}M_x=2+2(b-a)-ab=-0.75</span><p>The other plane has <span class=\"fl-inline\">a\\to-a</span> and <span class=\"fl-inline\">b\\to-b</span>, so</p><span class=\"fl-display\">\\operatorname{Tr}M_y=2+2(a-b)-ab=3.25.</span><p>Both determinants are one. The first plane is stable, but the second has a growing eigenmode. Equal magnitudes would cancel the term linear in the kick strengths in both traces.</p>"
   },
   {
    "heading": "Self-check · How much stronger must the second lens be?",
    "kind": "check",
    "body": "<p>Keep <span class=\"fl-inline\">a=1.50</span> fixed and increase <span class=\"fl-inline\">b</span> from <span class=\"fl-inline\">0.50</span>. At what value does the unstable trace first reach <span class=\"fl-inline\">+2</span>? Will <span class=\"fl-inline\">b=0.90</span> put both planes strictly inside the stable region?</p>",
    "answer": "<p>Setting <span class=\"fl-inline\">\\operatorname{Tr}M_y=2</span> gives <span class=\"fl-inline\">2(a-b)=ab</span>, hence <span class=\"fl-inline\">b=2a/(2+a)=6/7</span>. That value is on the boundary. Substituting <span class=\"fl-inline\">0.90</span> gives</p><span class=\"fl-display\">\\operatorname{Tr}M_x=-0.55,\\qquad \\operatorname{Tr}M_y=1.85.</span><p>Both now satisfy <span class=\"fl-inline\">|\\operatorname{Tr}M|&lt;2</span>. Increasing the strength without limit would eventually take at least one trace outside the allowed interval again.</p>"
   }
  ]
 },
 {
  "id": "8",
  "title": "Motion in crossed electric and magnetic fields",
  "page": 14,
  "groups": [
   {
    "body": "<p>What universal drift and superposed cyclotron motion occur when uniform electric and magnetic fields are perpendicular?</p>"
   },
   {
    "body": "<p>Take <b><i>E</i></b> <i>perpendicular to</i> <b><i>B</i></b>, uniform and time independent. Decompose velocity into a constant drift plus a velocity relative to that drift. Choose the drift so the electric and magnetic forces cancel for the constant part.</p><span class=\"fl-display\">\\mathbf v_d=\\frac{\\mathbf E\\times\\mathbf B}{B^2},\\quad\\mathbf v=\\mathbf v_d+\\mathbf u,\\quad m\\frac{d\\mathbf u}{dt}=q\\mathbf u\\times\\mathbf B</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Assume nonrelativistic motion with uniform, perpendicular fields. The identity <span class=\"fl-inline\">(\\mathbf E\\times\\mathbf B)\\times\\mathbf B=\\mathbf B(\\mathbf E\\cdot\\mathbf B)-B^2\\mathbf E</span> gives</p><span class=\"fl-display\">\\mathbf v_d\\times\\mathbf B=-\\mathbf E,\\qquad \\mathbf v_d=\\frac{\\mathbf E\\times\\mathbf B}{B^2}.</span><p>Insert <span class=\"fl-inline\">\\mathbf v=\\mathbf v_d+\\mathbf u</span> in the Lorentz equation. The constant terms cancel, leaving <span class=\"fl-inline\">m\\dot{\\mathbf u}=q\\mathbf u\\times\\mathbf B</span>. Consequently <span class=\"fl-inline\">|\\mathbf u|</span> is constant. Its transverse part rotates while any parallel component remains unchanged. A trajectory in the laboratory combines that motion with uniform drift.</p><p>A velocity component along <span class=\"fl-inline\">\\mathbf B</span> does not change the cancellation. If the electric field itself has a parallel component, only its perpendicular part can be canceled this way. The remaining parallel force accelerates the charge.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The drift is independent of particle mass and charge sign; opposite charges gyrate in opposite senses around guiding centers that move together. A velocity selector uses the same cancellation condition for particles with a chosen speed and direction.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The drift is perpendicular to both fields and has speed <i>E/B</i>. Substituting it into the force verifies cancellation. If <i>E→0</i>, only circular or helical motion remains.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The result assumes uniform perpendicular fields and neglects relativistic corrections. Field gradients, collisions, and time dependence introduce polarization and gradient drifts.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Electric force does not continuously increase energy in the ideal drift frame; the particle's relative cyclotron energy is constant while the guiding center translates.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Crossed fields appear in velocity selectors, plasma drifts, Hall physics, mass filters, and magnetized-particle transport.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-29T-16-22.webp\" alt=\"Crossed Fields Drift · crossed fields produce a drift perpendicular to both fields\"></button><figcaption>Cyclotron motion about a guiding center combines with charge-independent crossed-field drift.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Set <span class=\"fl-inline\">\\mathbf E=600\\hat{\\mathbf x}\\,\\mathrm{V/m}</span> and <span class=\"fl-inline\">\\mathbf B=0.20\\hat{\\mathbf z}\\,\\mathrm T</span>. A positive ion starts at rest. Where does its guiding center carry it in one cyclotron period of <span class=\"fl-inline\">4.0\\,\\mu\\mathrm s</span>?</p><p>The cross product points along negative <span class=\"fl-inline\">y</span>. Its magnitude divided by <span class=\"fl-inline\">B^2</span> gives <span class=\"fl-inline\">v_d=E/B=3000\\,\\mathrm{m/s}</span>. To make the initial lab velocity zero, the velocity in the drifting frame initially points along positive <span class=\"fl-inline\">y</span> with that same speed.</p><p>After one period the circular part has returned to its starting displacement. Only the translation remains.</p><span class=\"fl-display\">\\Delta y=-v_dT=-(3000)(4.0\\times10^{-6})\\,\\mathrm m=-12\\,\\mathrm{mm}.</span><p>The path has a cusp at each instant when the circular velocity cancels the drift.</p>",
    "heading": "Worked example - A particle released from rest in crossed fields",
    "kind": "example"
   },
   {
    "body": "<p>The same ion is launched at <span class=\"fl-inline\">3000\\,\\mathrm{m/s}</span> along negative <span class=\"fl-inline\">y</span> instead. What trajectory results?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Its initial velocity relative to the drifting frame is zero, so there is no circular motion. In the laboratory <span class=\"fl-inline\">\\mathbf v\\times\\mathbf B</span> points along negative <span class=\"fl-inline\">x</span> with magnitude <span class=\"fl-inline\">600\\,\\mathrm{V/m}</span> and cancels <span class=\"fl-inline\">\\mathbf E</span>. The ion travels straight at constant speed.</p>"
   },
   {
    "heading": "Worked Example · Locate the cusps of a crossed-field trajectory",
    "kind": "example",
    "body": "<p>Take <span class=\"fl-inline\">\\mathbf E=E\\hat{\\mathbf x}</span> and <span class=\"fl-inline\">\\mathbf B=B\\hat{\\mathbf z}</span> with <span class=\"fl-inline\">E,B&gt;0</span>. A particle starts at rest at the origin. Find its trajectory using the <b>signed</b> frequency <span class=\"fl-inline\">\\Omega=qB/m</span> and the positive drift speed <span class=\"fl-inline\">v_d=E/B</span>.</p><p><b>Solution.</b> In the drifting frame the initial velocity is <span class=\"fl-inline\">+v_d\\hat{\\mathbf y}</span>. Solve <span class=\"fl-inline\">\\dot u_x=\\Omega u_y</span> and <span class=\"fl-inline\">\\dot u_y=-\\Omega u_x</span>, then add the laboratory drift <span class=\"fl-inline\">-v_d\\hat{\\mathbf y}</span>.</p><span class=\"fl-display\">v_x=v_d\\sin\\Omega t,\\qquad v_y=v_d(\\cos\\Omega t-1)</span><p>Integrate once from the origin.</p><span class=\"fl-display\">x=\\frac{v_d}{\\Omega}(1-\\cos\\Omega t),\\qquad y=\\frac{v_d}{\\Omega}\\sin\\Omega t-v_dt</span><p>The velocity vanishes at each multiple of <span class=\"fl-inline\">T=2\\pi/|\\Omega|</span>, where <span class=\"fl-inline\">x=0</span> and successive cusps are separated by <span class=\"fl-inline\">v_dT</span> along negative <span class=\"fl-inline\">y</span>. Reversing the charge reverses <span class=\"fl-inline\">x</span> while leaving <span class=\"fl-inline\">y</span> unchanged.</p>"
   },
   {
    "heading": "Self-check · Check the work at half a turn",
    "kind": "check",
    "body": "<p>For the particle released from rest, use the trajectory at <span class=\"fl-inline\">T/2</span> to compare electric work <span class=\"fl-inline\">qEx</span> with the kinetic energy. Does the result change when the charge reverses?</p>",
    "answer": "<p>At half a turn <span class=\"fl-inline\">x=2v_d/\\Omega</span>, <span class=\"fl-inline\">v_x=0</span> and <span class=\"fl-inline\">v_y=-2v_d</span>. The work and kinetic energy agree.</p><span class=\"fl-display\">qEx=\\frac{2qEv_d}{qB/m}=2mv_d^2=\\tfrac12m(2v_d)^2</span><p>Reversing the charge reverses the transverse displacement, so <span class=\"fl-inline\">qEx</span> is still positive. By a full turn the charge is back at <span class=\"fl-inline\">x=0</span> and the electric field has recovered this energy.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 16,
  "groups": [
   {
    "body": "<p><b>Problem.</b> A singly charged particle with momentum <span class=\"fl-inline\">p</span> enters a uniform magnetic field perpendicularly. Find its radius and bending direction.</p><p><b>Solution.</b> The field does no work. As the momentum turns through a small angle <span class=\"fl-inline\">d\\theta</span>, its change has magnitude <span class=\"fl-inline\">p\\,d\\theta</span>. Use <span class=\"fl-inline\">d\\theta/dt=v/R</span> in the force law.</p><span class=\"fl-display\">\\frac{pv}{R}=|q|vB,\\qquad R=\\frac{p}{|q|B}=\\frac{p}{eB}.</span><p>The result holds with <span class=\"fl-inline\">p=\\gamma mv</span>. Doubling <span class=\"fl-inline\">B</span> halves the radius at fixed momentum.</p><p><b>Direction check.</b> For <span class=\"fl-inline\">\\mathbf v</span> along <span class=\"fl-inline\">+x</span> and <span class=\"fl-inline\">\\mathbf B</span> along <span class=\"fl-inline\">+z</span>, <span class=\"fl-inline\">\\mathbf v\\times\\mathbf B</span> points along <span class=\"fl-inline\">-y</span>. A positive charge bends toward <span class=\"fl-inline\">-y</span>, a negative one toward <span class=\"fl-inline\">+y</span>.</p>",
    "heading": "Worked Example 1 - Radius from momentum",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A particle has parallel velocity <span class=\"fl-inline\">v_\\parallel</span> and transverse momentum <span class=\"fl-inline\">p_\\perp</span> in a uniform magnetic field. Find its orbit radius and axial advance per turn.</p><p><b>Solution.</b> The field leaves the parallel momentum and total speed unchanged. Only <span class=\"fl-inline\">\\mathbf p_\\perp</span> turns. For a nonzero transverse component,</p><span class=\"fl-display\">R=\\frac{p_\\perp}{|q|B},\\qquad T=\\frac{2\\pi R}{v_\\perp}=\\frac{2\\pi\\gamma m}{|q|B}.</span><span class=\"fl-display\">h=v_\\parallel T=\\frac{2\\pi p_\\parallel}{|q|B}.</span><p><b>Check.</b> Setting <span class=\"fl-inline\">v_\\parallel=0</span> gives a circle. Reversing the sign of the charge at fixed momentum and mass reverses the sense of rotation while keeping the radius and signed axial advance per turn unchanged.</p>",
    "heading": "Worked Example 2 - Helix pitch",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A beam enters normally across a straight boundary into a uniform perpendicular magnetic field. After a semicircle the particle strikes a detector a distance <span class=\"fl-inline\">x</span> along that boundary. Infer its momentum and the effect of detector uncertainty.</p><p><b>Solution.</b> The entry and return points are opposite ends of a diameter. Substitute <span class=\"fl-inline\">R=x/2</span> into the bending law.</p><span class=\"fl-display\">p=\\frac{|q|Bx}{2},\\qquad \\sigma_p=\\frac{|q|B}{2}\\sigma_x.</span><p>For known <span class=\"fl-inline\">B</span> and <span class=\"fl-inline\">|q|</span>, the fractional uncertainty is <span class=\"fl-inline\">\\sigma_x/x</span>. Opposite charge signs land on opposite sides of the entrance.</p><p><b>Extension.</b> If the hit position is uniform across a detector element of width <span class=\"fl-inline\">w</span>, its standard deviation is <span class=\"fl-inline\">w/\\sqrt{12}</span>. A <span class=\"fl-inline\">1.0\\,\\mathrm{mm}</span> element at <span class=\"fl-inline\">x=100\\,\\mathrm{mm}</span> gives <span class=\"fl-inline\">\\sigma_p/p\\simeq0.29\\%</span> from this effect alone.</p>",
    "heading": "Worked Example 3 - Semicircle spectrometer",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> In a charge-free axisymmetric lens the on-axis field is <span class=\"fl-inline\">E_z(z)</span>. Find the leading radial field and its sign where <span class=\"fl-inline\">E_z</span> increases with <span class=\"fl-inline\">z</span>.</p><p><b>Solution.</b> Smooth symmetry gives <span class=\"fl-inline\">E_r=C(z)r</span> to leading order. Substitution into Gauss’s law in cylindrical coordinates yields</p><span class=\"fl-display\">\\frac1r\\partial_r(rE_r)+\\partial_z E_z=0,\\qquad 2C+\\frac{dE_z}{dz}=0.</span><span class=\"fl-display\">E_r\\simeq-\\frac r2\\frac{dE_z}{dz}.</span><p><b>Check.</b> The field vanishes on the axis and points inward off axis where <span class=\"fl-inline\">dE_z/dz&gt;0</span>. The force there points outward for an electron because its charge is negative.</p>",
    "heading": "Worked Example 4 - Paraxial electrostatic fringe",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Reverse the current in a localized solenoid lens. Which observable changes sign and what happens to focusing?</p><p><b>Solution.</b> For a paraxial ray entering without azimuthal momentum, integrate the fringe force <span class=\"fl-inline\">qv_zB_r</span> at nearly fixed <span class=\"fl-inline\">r</span> from a field-free region.</p><span class=\"fl-display\">p_\\phi\\simeq q\\int B_r\\,dz\\simeq-\\frac{qr}{2}B_z.</span><p>The acquired azimuthal motion reverses with <span class=\"fl-inline\">B_z</span>. Its radial Lorentz force contains a second field factor,</p><span class=\"fl-display\">F_r=qv_\\phi B_z\\simeq-\\frac{q^2rB_z^2}{2\\gamma m}.</span><p><b>Check.</b> The image rotation reverses. The leading focusing strength depends on <span class=\"fl-inline\">\\int B_z^2\\,dz</span> and stays the same. The force above is the radial component of the magnetic force, before accounting for the rotation of the cylindrical basis.</p>",
    "heading": "Worked Example 5 - Magnetic-lens polarity reversal",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A schematic blur is <span class=\"fl-inline\">\\delta=A/\\theta+C_s\\theta^3</span> with <span class=\"fl-inline\">A,C_s&gt;0</span>. Find the best aperture semi-angle and the effect of an added chromatic term <span class=\"fl-inline\">b\\theta</span>.</p><p><b>Solution.</b> At small angles diffraction dominates. At large angles spherical aberration dominates. Set the slope to zero between them.</p><span class=\"fl-display\">-\\frac{A}{\\theta^2}+3C_s\\theta^2=0,\\qquad \\theta_*=\\left(\\frac{A}{3C_s}\\right)^{1/4}.</span><p>The curvature <span class=\"fl-inline\">2A/\\theta^3+6C_s\\theta</span> is positive. At the optimum the diffraction contribution is three times the spherical one.</p><p><b>Extension.</b> Adding <span class=\"fl-inline\">b\\theta</span> with <span class=\"fl-inline\">b&gt;0</span> gives <span class=\"fl-inline\">3C_s y^2+by-A=0</span> for <span class=\"fl-inline\">y=\\theta^2</span>. The positive root is</p><span class=\"fl-display\">\\theta_*^2=\\frac{2A}{b+\\sqrt{b^2+12AC_s}}.</span><p>Increasing <span class=\"fl-inline\">b</span> reduces the preferred aperture. At <span class=\"fl-inline\">b=0</span> the original fourth-root result returns.</p>",
    "heading": "Worked Example 6 - Diffraction-aberration tradeoff",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Using <span class=\"fl-inline\">n=(r/B)\\,dB/dr</span> as defined in the lecture, find the stable interval for weak focusing. Convert to the opposite sign convention.</p><p><b>Solution.</b> In the linearized guide-field equations the squared oscillation frequencies in units of the orbital frequency squared are <span class=\"fl-inline\">1+n</span> radially and <span class=\"fl-inline\">-n</span> vertically. Both must be positive.</p><span class=\"fl-display\">1+n&gt;0,\\qquad -n&gt;0\\quad\\Longrightarrow\\quad -1&lt;n&lt;0.</span><p>At either endpoint a restoring coefficient vanishes. With the convention <span class=\"fl-inline\">n_{\\rm conv}=-(r/B)\\,dB/dr</span> the same condition reads <span class=\"fl-inline\">0&lt;n_{\\rm conv}&lt;1</span>.</p><p><b>Check.</b> A field varying as <span class=\"fl-inline\">r^{-1/2}</span> gives <span class=\"fl-inline\">n=-1/2</span>, making both coefficients <span class=\"fl-inline\">1/2</span>.</p>",
    "heading": "Worked Example 7 - Weak-focusing sign convention",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Why can equal focusing and defocusing thin lenses form a stable repeating cell? Use a drift of length <span class=\"fl-inline\">L</span> between each lens and the next, with focal-length magnitude <span class=\"fl-inline\">f</span>.</p><p><b>Solution.</b> In the column <span class=\"fl-inline\">(x,x')^{\\mathsf T}</span> a drift <span class=\"fl-inline\">R</span> changes the height at which the next kick occurs. Write the two kicks <span class=\"fl-inline\">F,D</span> as</p><span class=\"fl-display\">R=\\begin{pmatrix}1&amp;L\\\\0&amp;1\\end{pmatrix},\\qquad F,D=\\begin{pmatrix}1&amp;0\\\\\\mp1/f&amp;1\\end{pmatrix}.</span><p>Use the minus sign for <span class=\"fl-inline\">F</span>. The cell matrix is <span class=\"fl-inline\">M=DRFR</span>, with determinant one. Multiplication gives</p><span class=\"fl-display\">\\operatorname{Tr}M=2-(L/f)^2.</span><p>Hence <span class=\"fl-inline\">|\\operatorname{Tr}M|&lt;2</span> for <span class=\"fl-inline\">0&lt;L/f&lt;2</span>. At <span class=\"fl-inline\">L=f</span> the trace is one, so the eigenvalues lie on the unit circle. Swapping <span class=\"fl-inline\">F</span> and <span class=\"fl-inline\">D</span> in the other plane leaves the trace unchanged.</p><p><b>Check.</b> At <span class=\"fl-inline\">L=0</span> the two kicks act at identical height and <span class=\"fl-inline\">DF=I</span>. They then cancel exactly.</p>",
    "heading": "Worked Example 8 - Thin-lens FODO cell",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the nonrelativistic guiding-center drift in uniform perpendicular electric and magnetic fields.</p><p><b>Solution.</b> Choose <span class=\"fl-inline\">\\mathbf v_d</span> perpendicular to <span class=\"fl-inline\">\\mathbf B</span> so that <span class=\"fl-inline\">\\mathbf E+\\mathbf v_d\\times\\mathbf B=0</span>. Cross with <span class=\"fl-inline\">\\mathbf B</span> on the right to obtain</p><span class=\"fl-display\">\\mathbf E\\times\\mathbf B-B^2\\mathbf v_d=0,\\qquad \\mathbf v_d=\\frac{\\mathbf E\\times\\mathbf B}{B^2}.</span><p>Its speed is <span class=\"fl-inline\">E/B</span>. The remainder <span class=\"fl-inline\">\\mathbf u=\\mathbf v-\\mathbf v_d</span> obeys <span class=\"fl-inline\">m\\dot{\\mathbf u}=q\\mathbf u\\times\\mathbf B</span>.</p><p><b>Check.</b> Changing the charge sign reverses the rotation of <span class=\"fl-inline\">\\mathbf u_\\perp</span>. The orbit center drifts in the same direction for both signs, and any parallel velocity is constant.</p>",
    "heading": "Worked Example 9 - Crossed-field drift",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A charged beam travels perpendicular to both fields of a velocity selector. Find the undeflected velocity and predict the effect of reversing both fields.</p><p><b>Solution.</b> Set <span class=\"fl-inline\">q(\\mathbf E+\\mathbf v\\times\\mathbf B)=0</span>. In the selected direction the forces oppose and their magnitudes balance.</p><span class=\"fl-display\">|q|E=|q|vB,\\qquad v=E/B.</span><p>The required direction is <span class=\"fl-inline\">\\mathbf E\\times\\mathbf B</span>. Neither the charge magnitude nor its sign changes the selected velocity.</p><p><b>Check.</b> Reversing both fields preserves their cross product and ratio of magnitudes. The same beam goes straight through, while off-speed particles have their force reversed.</p>",
    "heading": "Worked Example 10 - Velocity selector",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Can a static magnetic field change a particle's kinetic energy?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The magnetic power is <span class=\"fl-inline\">q\\mathbf v\\cdot(\\mathbf v\\times\\mathbf B)=0</span>. The field can turn the momentum without changing the speed. A simultaneous electric field can do work.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is curvature a momentum analyzer?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> For a known charge magnitude and field, the measured radius gives <span class=\"fl-inline\">p_\\perp=|q|BR</span>. A perpendicular beam has <span class=\"fl-inline\">p_\\perp=p</span>, so the instrument measures total momentum even at relativistic speeds.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can two opposite electrostatic fringe impulses fail to cancel?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The radial impulse is <span class=\"fl-inline\">q\\int E_r\\,dz/v_z</span>. A ray can cross the two fringes at different speeds and radii, so even opposite changes of axial field need not give equal and opposite kicks.</p>"
   },
   {
    "body": "<p><b>Question.</b> What changes when a solenoid lens polarity reverses?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The azimuthal kick is linear in <span class=\"fl-inline\">B_z</span>, so image rotation reverses. The subsequent radial force also contains <span class=\"fl-inline\">B_z</span>, leaving leading focusing proportional to <span class=\"fl-inline\">B_z^2</span> for either polarity.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does equal focusing and defocusing not necessarily cancel?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A focusing kick changes the slope by <span class=\"fl-inline\">-x/f</span>. After a drift <span class=\"fl-inline\">L</span> the second lens sees a new height <span class=\"fl-inline\">x+L(x'-x/f)</span>, so its kick generally differs in magnitude from the first.</p>"
   },
   {
    "body": "<p><b>Question.</b> Do positive and negative particles share the same <span class=\"fl-inline\">\\mathbf E\\times\\mathbf B</span> drift?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. The charge cancels in <span class=\"fl-inline\">\\mathbf E+\\mathbf v_d\\times\\mathbf B=0</span>. Its sign still controls the sense in which each particle circles its drifting center.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 28,
  "groups": [
   {
    "body": "<p>Magnetic force changes velocity direction without doing work, so saying it causes acceleration is compatible with constant speed. Orbit radius depends on momentum, not always <i>mv</i>. Electrostatic and magnetic lenses focus through fringe-field geometry; a uniform axial field alone is not the complete lens. Short electron wavelength does not guarantee resolution when aperture, aberration, coherence, and signal intervene. Field-index inequalities are meaningless without their sign convention. Alternating focusing and defocusing do not cancel as scalars because the intervening motion changes where each kick acts. Crossed-field drift must be separated from charge-dependent gyration.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The Lorentz force gives <i>R=p<sub>⊥</sub> /(|q|B)</i>, allowing magnetic curvature to measure momentum even relativistically. Semicircle geometry maps momentum to position and can refocus entrance angles. Near an axis, Maxwell equations require radial fringe fields when axial electric or magnetic fields vary; these fringes create lens impulses, with a solenoid lens producing both rotation and focusing. Electron resolution balances de Broglie wavelength against finite aperture and aberrations. Accelerator guide gradients provide weak focusing only in a sign-convention-dependent stability interval, while quadrupole sequences achieve strong alternating-gradient focusing when their transfer matrix is stable. In perpendicular uniform fields, all charged particles share <b><i>E</i></b> <i>×</i> <b><i>B</i></b> <i>/B<sup>2</sup></i> guiding-center drift while gyrating in charge-dependent senses.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\frac{d\\mathbf p}{dt}=q(\\mathbf E+\\mathbf v\\times\\mathbf B),\\quad R=\\frac{p_\\perp}{|q|B},\\quad\\omega _c=\\frac{|q|B}{\\gamma  m}</span>",
    "heading": "29-1 Motion in a uniform electric or magnetic field"
   },
   {
    "body": "<span class=\"fl-display\">p=|q|BR,\\quad x=2R,\\quad p=\\frac{|q|Bx}2,\\quad\\frac{\\Delta p}p\\approx\\frac{\\Delta x}x</span>",
    "heading": "29-2 Momentum analysis"
   },
   {
    "body": "<span class=\"fl-display\">E_r\\simeq-\\frac r2\\frac{dE_z}{dz},\\quad\\Delta p_r=q\\int E_r\\,dt</span>",
    "heading": "29-3 An electrostatic lens"
   },
   {
    "body": "<span class=\"fl-display\">B_r\\simeq-\\frac r2\\frac{dB_z}{dz},\\quad F_r=qv_\\phi  B_z,\\quad\\frac1f\\propto\\frac{q^2}{p_z^2}\\int B_z^2\\,dz</span>",
    "heading": "29-4 A magnetic lens"
   },
   {
    "body": "<span class=\"fl-display\">\\lambda =\\frac hp,\\quad\\delta _\\mathrm{diff}\\sim\\frac\\lambda {\\sin \\theta },\\quad\\delta _\\mathrm{sph}\\sim C_s\\theta ^3</span>",
    "heading": "29-5 The electron microscope"
   },
   {
    "body": "<span class=\"fl-display\">n=\\frac rB\\frac{dB}{dr},\\quad\\text{weak focusing stability}\\quad-1&lt;n&lt;0</span>",
    "heading": "29-6 Accelerator guide fields"
   },
   {
    "body": "<span class=\"fl-display\">M_\\mathrm{cell}=M_D M_\\mathrm{drift}M_F M_\\mathrm{drift},\\quad|\\operatorname{Tr} M_\\mathrm{cell}|&lt;2</span>",
    "heading": "29-7 Alternating-gradient focusing"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf v_d=\\frac{\\mathbf E\\times\\mathbf B}{B^2},\\quad\\mathbf v=\\mathbf v_d+\\mathbf u,\\quad m\\frac{d\\mathbf u}{dt}=q\\mathbf u\\times\\mathbf B</span>",
    "heading": "29-8 Motion in crossed electric and magnetic fields"
   },
   {
    "body": "<ul><li><b>Cyclotron radius.</b> Radius <i>p<sub>⊥</sub> /(|q|B)</i> of magnetic curvature.</li><li><b>Gyrofrequency.</b> Angular rotation rate <i>|q|B/(γ m)</i> in uniform magnetic field.</li><li><b>Helix pitch.</b> Axial distance advanced during one gyroperiod.</li><li><b>Momentum spectrometer.</b> Instrument mapping magnetic curvature to particle momentum.</li><li><b>Direction focusing.</b> Convergence of equal-momentum rays despite a small entrance-angle spread.</li><li><b>Paraxial approximation.</b> Linearized small-displacement and small-angle beam optics.</li><li><b>Fringe field.</b> Transverse field associated with spatial turn-on or turn-off of an axial field.</li><li><b>Electrostatic lens.</b> Particle lens using electric potential and fringe-field impulses.</li><li><b>Magnetic lens.</b> Particle lens using solenoidal fringe, rotation, and axial field.</li><li><b>Spherical aberration.</b> Focal variation with ray angle or distance from the axis.</li><li><b>Chromatic aberration.</b> Focal variation with particle momentum or energy.</li><li><b>Field index.</b> Normalized radial magnetic gradient with an explicitly declared sign convention.</li><li><b>Quadrupole.</b> Linear-gradient element focusing one transverse plane and defocusing the other.</li><li><b>Transfer matrix.</b> Linear map of transverse position and angle through an optical element.</li><li><b>Guiding center.</b> Center about which a magnetized particle gyrates while undergoing slower drifts.</li><li><b>Velocity selector.</b> Crossed-field device transmitting particles satisfying electric-magnetic force cancellation.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
