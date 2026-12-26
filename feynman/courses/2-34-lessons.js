Feynman.add('2-34', 'lessons', [
 {
  "id": "1",
  "title": "Diamagnetism and paramagnetism",
  "page": 3,
  "groups": [
   {
    "body": "<p>Why are ordinary nonferromagnetic materials weakly attracted toward or repelled from high-field regions?</p>"
   },
   {
    "body": "<p>Describe a weak isotropic magnetic material by <b><i>M</i></b> <i>=χ<sub>m</sub></i> <b><i>H</i></b>, with <i>|χ<sub>m</sub>|&lt;&lt;1</i>. Paramagnets have positive susceptibility and tend toward stronger field; diamagnets have negative susceptibility and tend toward weaker field. For a small sample in an externally imposed slowly varying field and negligible back-reaction, the force is governed by the gradient of magnetic energy. Ferromagnetism is intentionally postponed because its spontaneous order is much stronger and qualitatively different.</p><span class=\"fl-display\">\\mathbf M=\\chi _m\\mathbf H,\\quad U\\simeq-\\frac{\\chi _m V}{2\\mu_0 }B^2,\\quad\\mathbf F\\simeq\\frac{\\chi _m V}{2\\mu_0 }\\nabla  B^2</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For a fixed vector moment the interaction energy is <span class=\"fl-inline\">-\\boldsymbol\\mu\\cdot\\mathbf B</span>. A weak isotropic sample instead develops a net moment <span class=\"fl-inline\">\\boldsymbol\\mu=V\\mathbf M\\simeq(\\chi_m V/\\mu_0)\\mathbf B</span>. At fixed temperature, integrate the magnetic contribution <span class=\"fl-inline\">-\\boldsymbol\\mu\\cdot d\\mathbf B</span> to the mechanical potential from zero field.</p><span class=\"fl-display\">U(B)-U(0)=-\\frac{\\chi_m V}{\\mu_0}\\int_0^B b\\,db=-\\frac{\\chi_m V}{2\\mu_0}B^2</span><p>The factor of one half comes from the linear growth of the moment, including the case where permanent microscopic moments gradually align. A position derivative at fixed external currents gives</p><span class=\"fl-display\">F_x=-\\partial_x U=\\frac{\\chi_m V}{\\mu_0} B\\,\\partial_x B,</span><p>where <span class=\"fl-inline\">B</span> denotes the field magnitude. A paramagnetic contribution favors the higher field. A diamagnetic contribution opposes the applied field and favors the lower field. The measured force contains both.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The sign of a small force in a nonuniform field classifies the net response, not a unique microscopic mechanism. Diamagnetism occurs in all electronic systems but can be masked by a larger paramagnetic term. Susceptibility depends on temperature, field, crystal direction, and frequency, so the scalar linear law is an idealization.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>A uniform field gives torque or energy shifts but no net translational force on an ideal small homogeneous sample. The force changes sign with <i>χ<sub>m</sub></i> but not when <i>B</i> reverses because it depends on <i>B<sup>2</sup></i>. The formula has force units after taking the gradient.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The energy and force expression assumes weak response, a small sample, an imposed external field, and negligible demagnetizing complications. Ferromagnets, superconductors, saturation, anisotropy, and hysteresis need separate treatment.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Diamagnetic does not mean nonmagnetic; it means the induced contribution opposes the applied field and gives negative weak susceptibility.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Susceptibility distinguishes materials, enables magnetic levitation and separation, and connects microscopic atomic moments to bulk forces.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-34T-05-15.webp\" alt=\"Dia Para Contrast · induced and permanent moments respond differently to an applied magnetic field\"></button><figcaption>Positive and negative weak susceptibilities lead to attraction toward and repulsion from high-field regions.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A sample of volume <span class=\"fl-inline\">2.0\\,\\mathrm{cm^3}</span> feels a force of <span class=\"fl-inline\">-32\\,\\mu\\mathrm N</span> along <span class=\"fl-inline\">x</span> in a region where <span class=\"fl-inline\">d(B^2)/dx=4.0\\,\\mathrm{T^2/m}</span>. Infer the volume susceptibility if the sample weakly perturbs the field.</p><p>The measured force points toward lower field magnitude, which already tells us the susceptibility is negative. Solve the energy-gradient expression for <span class=\"fl-inline\">\\chi_m</span>. Use <span class=\"fl-inline\">2.0\\times10^{-6}\\,\\mathrm{m^3}</span> for the volume.</p><span class=\"fl-display\">\\chi_m=\\frac{2\\mu_0F_x}{V\\,d(B^2)/dx}\\simeq-1.0\\times10^{-5}.</span><p>This small dimensionless result is consistent with the weak-response approximation. To isolate the sample force experimentally, the reading from an empty holder in the same field must be subtracted.</p>",
    "heading": "Worked example - Finding susceptibility from a small force",
    "kind": "example"
   },
   {
    "body": "<p>Reverse the current in the magnet, so that <span class=\"fl-inline\">\\mathbf B</span> reverses at every position. What force do you expect on this same sample under the linear model?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The induced magnetization reverses with the field. The energy depends on <span class=\"fl-inline\">B^2</span>, which is unchanged point by point, so its gradient and the force are unchanged. A permanently magnetized object whose moment is held fixed could behave differently.</p>"
   },
   {
    "heading": "Worked Example · A sample that switches direction",
    "kind": "example",
    "body": "<p>A material has <span class=\"fl-inline\">\\chi_m(T)=C/T-\\chi_d</span> with <span class=\"fl-inline\">C=3.0\\times10^{-3}\\,\\mathrm K</span> and <span class=\"fl-inline\">\\chi_d=1.0\\times10^{-5}</span>. At fixed position the field strength increases along <span class=\"fl-inline\">+x</span>. Find the temperature of zero force and compare the forces at <span class=\"fl-inline\">200</span> and <span class=\"fl-inline\">400\\,\\mathrm K</span>.</p><p><b>Solution.</b> The terms cancel at <span class=\"fl-inline\">T_*=C/\\chi_d=300\\,\\mathrm K</span>. Away from that temperature the common field gradient and volume factors cancel from the ratio.</p><span class=\"fl-display\">\\chi_m(200\\,\\mathrm K)=5.0\\times10^{-6},\\quad\\chi_m(400\\,\\mathrm K)=-2.5\\times10^{-6}</span><span class=\"fl-display\">F_x(200\\,\\mathrm K)/F_x(400\\,\\mathrm K)=-2</span><p>The cooler sample moves toward the magnet’s stronger field with twice the force magnitude. These results assume the same sample volume and linear response throughout.</p>"
   },
   {
    "heading": "Self-check · Null reading at one temperature",
    "kind": "check",
    "body": "<p>Could a force reading of zero at <span class=\"fl-inline\">300\\,\\mathrm K</span> distinguish cancellation of these two responses from a locally uniform field? Suggest a second measurement that would separate them.</p>",
    "answer": "<p>In the weak linear response model <span class=\"fl-inline\">F_x</span> is proportional to <span class=\"fl-inline\">\\chi_m\\partial_x B^2</span>. Either factor can make the reading zero. Keep the sample and magnet in place and repeat at <span class=\"fl-inline\">200\\,\\mathrm K</span>, where</p><span class=\"fl-display\">\\chi_m=\\frac{3.0\\times10^{-3}\\,\\mathrm K}{200\\,\\mathrm K}-1.0\\times10^{-5}=5.0\\times10^{-6}.</span><p>The two magnetic contributions no longer cancel. A positive field-squared gradient now gives a positive force, while a zero gradient still gives zero. The comparison assumes the field and sample geometry stay fixed.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Magnetic moments and angular momentum",
  "page": 5,
  "groups": [
   {
    "body": "<p>Why does orbital motion have a fixed magnetic-moment-to-angular-momentum ratio, and why does electron spin require a quantum <i>g</i>-factor?</p>"
   },
   {
    "body": "<p>For a nonrelativistic particle of charge <i>q</i> and mass <i>m</i> moving in a circular orbit, current times area gives the orbital magnetic moment. The same motion carries mechanical angular momentum. For an electron, write <i>q=-e</i> with <i>e&gt;0</i>. Quantum spin is intrinsic and must not be modeled as a tiny classical surface rotating faster than light. Atomic moments are summarized by a dimensionless Landé factor <i>g</i>.</p><span class=\"fl-display\">\\boldsymbol\\mu_L=\\frac q{2m}\\mathbf L,\\quad\\boldsymbol\\mu=-g\\frac{\\mu _B}\\hbar \\mathbf J,\\quad\\mu _B=\\frac{e\\hbar }{2m_e}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For a circular orbit the period is <span class=\"fl-inline\">2\\pi r/v</span>. The signed current <span class=\"fl-inline\">qv/(2\\pi r)</span> times area <span class=\"fl-inline\">\\pi r^2</span> gives <span class=\"fl-inline\">\\mu=qvr/2</span>. Dividing by <span class=\"fl-inline\">L=mvr</span> removes both orbit size and speed.</p><p>The same ratio holds for a time-averaged closed orbit. Over one period <span class=\"fl-inline\">T</span> the directed area swept by the radius vector and the mean angular momentum are</p><span class=\"fl-display\">\\mathbf A=\\tfrac12\\oint\\mathbf r\\times d\\mathbf r,\\qquad \\langle\\mathbf L\\rangle=\\frac{m}{T}\\oint\\mathbf r\\times d\\mathbf r.</span><p>Hence <span class=\"fl-inline\">\\boldsymbol\\mu=(q/T)\\mathbf A=(q/2m)\\langle\\mathbf L\\rangle</span>. A negative electron charge gives a moment opposite the orbital angular momentum.</p><p>Orbital motion has <span class=\"fl-inline\">g_L=1</span>, whereas intrinsic electron spin has <span class=\"fl-inline\">g_s</span> close to two. Coupled orbital and spin angular momenta give an atomic <span class=\"fl-inline\">g</span> that depends on the state. Nuclear moments use a smaller magneton scale because the proton mass replaces the electron mass in the denominator.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The gyromagnetic ratio links dynamics and magnetic coupling. The orbital result survives quantum mechanics in operator form, but intrinsic spin and its <i>g</i>-factor have no valid classical spinning-ball explanation. The sign tells whether magnetic moment is parallel or antiparallel to angular momentum.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Dimensions of <i>μ<sub>B</sub></i> are joules per tesla. A positive orbiting charge has parallel <b><i>μ</i></b> and <b><i>L</i></b>; an electron has antiparallel vectors. Replacing electron mass by proton mass makes the natural nuclear moment much smaller.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The simple relation omits relativistic corrections, anomalous magnetic moment, many-body coupling, and detailed atomic structure. A single <i>g</i> applies to a specified quantum level, not necessarily an arbitrary superposition or solid-state quasiparticle.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Electron spin is angular momentum, but it is not evidence that the electron is a classical extended sphere literally rotating about an axis.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Gyromagnetic ratios set atomic, electron-spin, and nuclear resonance frequencies and magnetic energy scales.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-34T-07-14.webp\" alt=\"Moment Angular Momentum · B · torque makes the moment precess; resonance occurs when drive matches Larmor rate\"></button><figcaption>Charge sign fixes whether orbital magnetic moment is parallel or antiparallel to angular momentum.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A thin rim and a uniform disk each have mass <span class=\"fl-inline\">M</span>, total charge <span class=\"fl-inline\">Q</span> and radius <span class=\"fl-inline\">R</span>. The charge follows the mass distribution and both rotate at angular speed <span class=\"fl-inline\">\\omega</span>. How do their moments compare?</p><p>For a ring element of charge <span class=\"fl-inline\">dq</span> at radius <span class=\"fl-inline\">r</span>, one turn takes <span class=\"fl-inline\">2\\pi/\\omega</span>. The circulating current times the enclosed area gives</p><span class=\"fl-display\">d\\mu=\\frac{\\omega\\,dq}{2\\pi}\\pi r^2=\\frac{Q}{2M}r^2\\omega\\,dm.</span><p>Since <span class=\"fl-inline\">r^2\\omega\\,dm</span> is the element’s angular momentum, integrating gives <span class=\"fl-inline\">\\mu=(Q/2M)L</span> for either distribution. The rim has inertia <span class=\"fl-inline\">MR^2</span> and the disk has <span class=\"fl-inline\">MR^2/2</span>, so at equal speed the rim has twice the magnetic moment. The moment-to-angular-momentum ratio is identical.</p>",
    "heading": "Worked example - Comparing a rotating charged rim with a charged disk",
    "kind": "example"
   },
   {
    "body": "<p>All charge on the disk migrates to its rim while its mass stays uniformly distributed and its angular speed is maintained. What happens to <span class=\"fl-inline\">\\mu/L</span>?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The angular momentum stays <span class=\"fl-inline\">MR^2\\omega/2</span>, while the magnetic moment rises to <span class=\"fl-inline\">QR^2\\omega/2</span>. Their ratio becomes <span class=\"fl-inline\">Q/M</span>, twice the original value. The common charge-to-mass ratio of each moving element was essential to the original derivation.</p>"
   },
   {
    "heading": "Self-check · Test an elliptical orbit",
    "kind": "check",
    "body": "<p>A charge follows <span class=\"fl-inline\">x=a\\cos\\omega t</span>, <span class=\"fl-inline\">y=b\\sin\\omega t</span> with <span class=\"fl-inline\">\\omega&gt;0</span>. Its speed varies. Find <span class=\"fl-inline\">L_z</span> directly and check the ratio of moment to angular momentum for <span class=\"fl-inline\">a\\ne b</span>.</p>",
    "answer": "<p>The two products add to a constant because the minus sign in <span class=\"fl-inline\">\\dot x</span> cancels the subtraction.</p><span class=\"fl-display\">L_z=m(x\\dot y-y\\dot x)=mab\\omega(\\cos^2\\omega t+\\sin^2\\omega t)=mab\\omega</span><p>The current is <span class=\"fl-inline\">q\\omega/(2\\pi)</span> and the area is <span class=\"fl-inline\">\\pi ab</span>. Thus <span class=\"fl-inline\">\\mu_z=qab\\omega/2</span> and <span class=\"fl-inline\">\\mu_z/L_z=q/(2m)</span>, independent of the aspect ratio.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The precession of atomic magnets",
  "page": 7,
  "groups": [
   {
    "body": "<p>Why does a magnetic moment tied to angular momentum precess around a uniform field rather than simply fall into alignment?</p>"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">\\boldsymbol\\mu=\\gamma\\mathbf J</span>, where the gyromagnetic ratio <span class=\"fl-inline\">\\gamma</span> includes its sign. In a uniform static field the torque is <span class=\"fl-inline\">\\boldsymbol\\mu\\times\\mathbf B</span>. For now ignore collisions and relaxation. Define the signed rotation vector about the field by <span class=\"fl-inline\">\\dot{\\mathbf J}=\\boldsymbol\\Omega\\times\\mathbf J</span>.</p><span class=\"fl-display\">\\frac{d\\mathbf J}{dt}=\\boldsymbol\\mu\\times\\mathbf B=\\gamma \\mathbf J\\times\\mathbf B,\\quad\\boldsymbol\\Omega=-\\gamma \\mathbf B,\\quad\\omega _p=|\\gamma |B</span><p>The minus sign comes from exchanging the order of the vectors in the cross product. The angular speed <span class=\"fl-inline\">\\omega_p</span> is always nonnegative.</p>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Take <span class=\"fl-inline\">\\mathbf B=B\\hat{\\mathbf z}</span> with <span class=\"fl-inline\">B&gt;0</span>. The torque has no <span class=\"fl-inline\">z</span> component, and the two transverse components are coupled.</p><span class=\"fl-display\">\\dot J_x=\\gamma B J_y,\\qquad \\dot J_y=-\\gamma B J_x.</span><p>A single complex variable keeps track of the sense of rotation. Set <span class=\"fl-inline\">J_+=J_x+iJ_y</span>, then combine the two equations and integrate.</p><span class=\"fl-display\">\\begin{aligned}\\dot J_+&amp;=-i\\gamma B J_+,\\\\J_+(t)&amp;=J_+(0)e^{-i\\gamma Bt}.\\end{aligned}</span><p>The amplitude stays fixed. With <span class=\"fl-inline\">J_z</span> constant, the tip traces a circle around the field. For an electron level with <span class=\"fl-inline\">\\boldsymbol\\mu=-g\\mu_B\\mathbf J/\\hbar</span> and <span class=\"fl-inline\">g&gt;0</span>, the phase advances at <span class=\"fl-inline\">g\\mu_BB/\\hbar</span>.</p><p>In quantum mechanics adjacent projections have an energy difference <span class=\"fl-inline\">g\\mu_BB</span>. Their relative phase changes at the same angular speed. A coherent superposition can have a precessing transverse expectation value. A single stationary projection state has no rotating transverse expectation value.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The angular momentum <b>vector</b> changes under a nonzero torque. Its length and its projection along the static field stay fixed. These two invariants also keep the interaction energy <span class=\"fl-inline\">U=-\\gamma\\mathbf J\\cdot\\mathbf B</span> constant. For a tilted moment to settle along the field, some other system must take up the released energy.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Take dot products of the torque with <span class=\"fl-inline\">\\mathbf J</span> and <span class=\"fl-inline\">\\mathbf B</span>. Both vanish by orthogonality.</p><span class=\"fl-display\">\\frac{d|\\mathbf J|^2}{dt}=0,\\qquad \\frac{d(\\mathbf J\\cdot\\mathbf B)}{dt}=0.</span><p>Reversing the field reverses the signed rotation and leaves the speed unchanged. Setting <span class=\"fl-inline\">B=0</span> stops this precession altogether.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>This description assumes one constant gyromagnetic ratio and a uniform static field. A strong field can mix levels or decouple orbital and spin motion. Field gradients can separate the phases of different spins. Collisions and spin–lattice relaxation can change individual spin states.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A fading transverse signal from a collection of spins need not indicate alignment. Two moments with opposite transverse components can cancel in the measured sum while each still has its original tilt. To test for alignment, measure the longitudinal component too.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Precession is the basis of magnetic resonance, magnetometry, spin manipulation, and spectroscopic determination of <i>g</i>-factors.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-34T-08-17.webp\" alt=\"Larmor Precession · B · torque makes the moment precess; resonance occurs when drive matches Larmor rate\"></button><figcaption>A perpendicular magnetic torque carries angular momentum around a cone without automatic alignment.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>At time zero <span class=\"fl-inline\">\\mathbf J</span> is along <span class=\"fl-inline\">+x</span> and the applied field is along <span class=\"fl-inline\">+z</span>. A detector sees the tip of <span class=\"fl-inline\">\\mathbf J</span> start moving toward <span class=\"fl-inline\">+y</span>. Which sign of <span class=\"fl-inline\">\\gamma</span> in <span class=\"fl-inline\">\\boldsymbol\\mu=\\gamma\\mathbf J</span> is consistent with the observation?</p><p>Form the cross product first. With these directions <span class=\"fl-inline\">\\mathbf J\\times\\mathbf B</span> points toward <span class=\"fl-inline\">-y</span>. The torque equation gives</p><span class=\"fl-display\">\\frac{dJ_y}{dt}=-\\gamma J_xB.</span><p>A positive initial slope therefore requires <span class=\"fl-inline\">\\gamma&lt;0</span>. For <span class=\"fl-inline\">|\\gamma|=2.0\\times10^7\\,\\mathrm{rad/(s\\,T)}</span> and <span class=\"fl-inline\">B=0.010\\,\\mathrm T</span>, the precession speed is <span class=\"fl-inline\">2.0\\times10^5\\,\\mathrm{rad/s}</span>. A quarter turn takes about <span class=\"fl-inline\">7.85\\,\\mu\\mathrm s</span>.</p>",
    "heading": "Worked example - Reading the sign of a gyromagnetic ratio",
    "kind": "example"
   },
   {
    "body": "<p>Start the same moment at <span class=\"fl-inline\">30^\\circ</span> to the field. Does the precession frequency halve because the initial torque has halved?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The torque magnitude is proportional to <span class=\"fl-inline\">\\sin30^\\circ</span>, but so is the radius of the circle traced by the tip of <span class=\"fl-inline\">\\mathbf J</span>. Dividing the tip speed by that radius leaves <span class=\"fl-inline\">|\\gamma|B</span> unchanged. The component along the field stays constant in the absence of damping.</p>"
   },
   {
    "heading": "Worked example - Alignment with a growing transverse signal",
    "kind": "example",
    "body": "<p>A moment of fixed length <span class=\"fl-inline\">\\mu</span> starts with <span class=\"fl-inline\">\\mu_z=-0.6\\mu</span> in a static field <span class=\"fl-inline\">\\mathbf B=B\\hat{\\mathbf z}</span>, <span class=\"fl-inline\">B&gt;0</span>. Model damping by adding the following term to ordinary precession. Ignore thermal noise.</p><span class=\"fl-display\">\\dot{\\boldsymbol\\mu}=\\gamma\\boldsymbol\\mu\\times\\mathbf B-\\lambda\\boldsymbol\\mu\\times(\\boldsymbol\\mu\\times\\mathbf B).</span><p>Take <span class=\"fl-inline\">\\lambda&gt;0</span> and <span class=\"fl-inline\">\\lambda\\mu B=0.40\\,\\mathrm{s^{-1}}</span>. When is the transverse component largest? Does the magnetic energy increase while the transverse component grows?</p><p><b>Solution.</b> Both terms are perpendicular to <span class=\"fl-inline\">\\boldsymbol\\mu</span>, so its length stays fixed. Only the damping term changes the projection on the field. The vector triple product gives</p><span class=\"fl-display\">\\frac{d\\mu_z}{dt}=\\lambda B(\\mu^2-\\mu_z^2).</span><p>For the dimensionless projection <span class=\"fl-inline\">u=\\mu_z/\\mu</span> and rate <span class=\"fl-inline\">a=\\lambda\\mu B</span>, the equation becomes <span class=\"fl-inline\">\\dot u=a(1-u^2)</span>. Separate variables. For <span class=\"fl-inline\">-1&lt;u&lt;1</span> this gives</p><span class=\"fl-display\">\\operatorname{artanh} u(t)=at+\\operatorname{artanh}u(0).</span><p>The transverse fraction <span class=\"fl-inline\">\\sqrt{1-u^2}</span> starts at <span class=\"fl-inline\">0.8</span> and reaches one as the moment passes the equator, where <span class=\"fl-inline\">u=0</span>. Since <span class=\"fl-inline\">\\operatorname{artanh}(0.6)=\\ln2</span>, the time to that maximum is</p><span class=\"fl-display\">t_{\\rm max}=\\frac{\\ln 2}{0.40\\,\\mathrm{s^{-1}}}\\simeq1.73\\,\\mathrm s.</span><p>The energy <span class=\"fl-inline\">U=-\\mu Bu</span> decreases throughout, initially from <span class=\"fl-inline\">+0.6\\mu B</span> to zero and then toward <span class=\"fl-inline\">-\\mu B</span>. The transverse magnitude first grows and then shrinks. Its value alone cannot tell us in which hemisphere the moment lies.</p>"
   },
   {
    "heading": "Self-check · Two equal transverse readings",
    "kind": "check",
    "body": "<p>In the same damping model, what are <span class=\"fl-inline\">\\mu_z/\\mu</span> and the transverse fraction at twice the time of maximum transverse signal? Compare the energy then with the initial value. Would a perfectly antiparallel starting moment follow the same path?</p>",
    "answer": "<p>During each interval <span class=\"fl-inline\">t_{\\rm max}</span> the value of <span class=\"fl-inline\">\\operatorname{artanh}u</span> increases by <span class=\"fl-inline\">\\ln2</span>. Starting at <span class=\"fl-inline\">-\\ln2</span>, it reaches <span class=\"fl-inline\">+\\ln2</span> at twice that time. Thus</p><span class=\"fl-display\">u=\\tanh(\\ln2)=0.60,\\qquad \\frac{\\mu_\\perp}{\\mu}=\\sqrt{1-u^2}=0.80.</span><p>The transverse fraction is back at its initial value, yet <span class=\"fl-inline\">U=-\\mu Bu</span> has fallen by <span class=\"fl-inline\">1.20\\mu B</span>. At exactly <span class=\"fl-inline\">u=-1</span> both cross products vanish. A perturbation is needed to leave that unstable state in this deterministic model.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Diamagnetism",
  "page": 9,
  "groups": [
   {
    "body": "<p>How does slowly turning on a magnetic field induce an electronic moment that opposes the applied field?</p>"
   },
   {
    "body": "<p>Use a weak slowly varying uniform field along <i>z</i> and an electron bound in an approximately central atomic state. Faraday induction creates an azimuthal electric field. Let <i>r<sub>⊥</sub></i> be distance from the field axis. Treat the orbital response to first order and then interpret the mean-square radius quantum mechanically.</p><span class=\"fl-display\">E_\\phi =-\\frac{r_\\perp}2\\frac{dB}{dt},\\quad\\Delta\\mu _z=-\\frac{e^2r_\\perp^2}{4m_e}B,\\quad\\langle\\Delta\\mu _z\\rangle=-\\frac{e^2\\langle r^2\\rangle}{6m_e}B</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For a weak field along <span class=\"fl-inline\">z</span>, take the positive circulation around a circle of radius <span class=\"fl-inline\">r_\\perp</span> to be counterclockwise as viewed from <span class=\"fl-inline\">+z</span>. For a uniform field the flux is <span class=\"fl-inline\">\\pi r_\\perp^2 B</span>. Faraday's law gives</p><span class=\"fl-display\">2\\pi r_\\perp E_\\phi=-\\pi r_\\perp^2\\frac{dB}{dt}.</span><p>For an electron of charge <span class=\"fl-inline\">-e</span>, with <span class=\"fl-inline\">e&gt;0</span>, the induced torque about the axis is</p><span class=\"fl-display\">\\frac{dL_z}{dt}=-e r_\\perp E_\\phi=\\frac{e r_\\perp^2}{2}\\frac{dB}{dt}.</span><p>To first order evaluate the radius in the undisturbed state. For a fixed circular orbit, integrating as the field rises from zero to <span class=\"fl-inline\">B</span> gives <span class=\"fl-inline\">\\Delta L_z=e r_\\perp^2B/2</span>. The orbital gyromagnetic ratio <span class=\"fl-inline\">-e/(2m_e)</span> then reverses the sign,</p><span class=\"fl-display\">\\Delta\\mu_z=-\\frac{e^2r_\\perp^2}{4m_e}B.</span><p>In a spherical distribution, <span class=\"fl-inline\">x^2</span>, <span class=\"fl-inline\">y^2</span> and <span class=\"fl-inline\">z^2</span> have equal means. Since <span class=\"fl-inline\">r_\\perp^2=x^2+y^2</span>, the transverse factor is <span class=\"fl-inline\">\\langle r_\\perp^2\\rangle=2\\langle r^2\\rangle/3</span>. Substitution yields</p><span class=\"fl-display\">\\langle\\Delta\\mu_z\\rangle=-\\frac{e^2\\langle r^2\\rangle}{6m_e}B.</span><p>The induced moment opposes the applied field. Sum these contributions per unit volume to obtain the corresponding magnetization.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Lenz's law fixes the opposing sign. The derivation is a useful semiclassical bridge, but the atomic mean-square radius and equilibrium state require quantum mechanics. The same first-order result can emerge from quantum perturbation theory even though the imagined classical orbit is not literally valid.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The induced moment is proportional to <i>B</i>, reverses with <i>B</i>, and always opposes it. Its size grows with the electronic cloud's mean-square radius. A closed-shell atom with no permanent moment can still be diamagnetic.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The calculation assumes weak field, isotropic averaging, and bound electrons. Landau diamagnetism of mobile electrons, superconducting response, anisotropic orbitals, and strong-field changes require other theories.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The semiclassical induction picture gives the correct sign and often the correct weak-field form, but it does not overturn the theorem that classical equilibrium statistical mechanics alone yields no material magnetism.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Atomic diamagnetism explains negative susceptibility in closed-shell materials and provides a scale for induced magnetic response.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-34T-10-16.webp\" alt=\"Diamagnetic Orbit · induced and permanent moments respond differently to an applied magnetic field\"></button><figcaption>A changing field induces azimuthal electric motion whose magnetic moment opposes the applied field.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Six equally weighted positions lie a distance <span class=\"fl-inline\">r</span> from a nucleus along the positive and negative coordinate axes. Use them to model the angular average of <span class=\"fl-inline\">r_\\perp^2</span> when a weak field is turned on along <span class=\"fl-inline\">z</span>.</p><p>Four positions lie in the equatorial plane and have <span class=\"fl-inline\">r_\\perp^2=r^2</span>. The two polar positions lie on the field axis and have zero perpendicular radius. Consequently</p><span class=\"fl-display\">\\langle r_\\perp^2\\rangle=\\frac{4r^2+2(0)}6=\\frac{2r^2}3.</span><p>The same factor holds for a spherical distribution since <span class=\"fl-inline\">\\langle x^2\\rangle=\\langle y^2\\rangle=\\langle z^2\\rangle</span>. Insert it into the induction result for one electron.</p><span class=\"fl-display\">\\langle\\Delta\\mu_z\\rangle=-\\frac{e^2B}{6m_e}\\langle r^2\\rangle.</span><p>The negative sign comes from the induced circulation opposing the field change. The six positions serve only as a way to evaluate this second-moment average.</p>",
    "heading": "Worked example - Averaging the diamagnetic response of a spherical cloud",
    "kind": "example"
   },
   {
    "body": "<p>If every length in a spherically symmetric electron cloud is scaled up by 20 percent, how does the magnitude of this induced term change at the same field?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The mean square radius is multiplied by <span class=\"fl-inline\">1.20^2=1.44</span>. The induced diamagnetic moment is therefore 44 percent larger in magnitude in this model. Its direction remains opposite to the applied field.</p>"
   },
   {
    "heading": "Self-check · Rotate a nonspherical distribution",
    "kind": "check",
    "body": "<p>Suppose the six equally weighted positions are now at <span class=\"fl-inline\">\\pm a</span> along <span class=\"fl-inline\">x</span>, <span class=\"fl-inline\">\\pm a</span> along <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">\\pm2a</span> along <span class=\"fl-inline\">z</span>. Compare the magnitudes of the direct diamagnetic term for equal fields along <span class=\"fl-inline\">x</span> and along <span class=\"fl-inline\">z</span>. Keep only the perpendicular-radius contribution just derived.</p>",
    "answer": "<p>The three coordinate mean squares are <span class=\"fl-inline\">a^2/3</span>, <span class=\"fl-inline\">a^2/3</span> and <span class=\"fl-inline\">4a^2/3</span>. For a field along <span class=\"fl-inline\">x</span> count the <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">z</span> distances. For a field along <span class=\"fl-inline\">z</span> count <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span>.</p><span class=\"fl-display\">\\frac{|\\Delta\\mu_x|}{|\\Delta\\mu_z|}=\\frac{\\langle y^2+z^2\\rangle}{\\langle x^2+y^2\\rangle}=\\frac52</span><p>Both induced components oppose the applied field. Substituting <span class=\"fl-inline\">2\\langle r^2\\rangle/3</span> for each perpendicular mean square would wrongly impose spherical symmetry on this distribution.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Larmor's theorem",
  "page": 10,
  "groups": [
   {
    "body": "<p>How can weak-field charged-particle motion in a central force be related to zero-field motion viewed from a slowly rotating frame?</p>"
   },
   {
    "body": "<p>Consider nonrelativistic particles with the same charge-to-mass ratio in central forces and a weak uniform magnetic field. In a frame rotating with angular velocity <b><i>ω</i></b>, retain Coriolis terms to first order and neglect centrifugal terms of order <i>ω<sup>2</sup></i>.</p><span class=\"fl-display\">\\mathbf F_\\mathrm{mag}+\\mathbf F_\\mathrm{Cor}=q\\mathbf v\\times\\mathbf B+2m\\mathbf v\\times\\boldsymbol\\omega,\\quad\\boldsymbol\\omega_L=-\\frac q{2m}\\mathbf B</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Write the laboratory velocity as <span class=\"fl-inline\">\\mathbf v+\\boldsymbol\\Omega\\times\\mathbf r</span>, with <span class=\"fl-inline\">\\mathbf v</span> measured in the rotating frame. Take <span class=\"fl-inline\">\\boldsymbol\\Omega</span> constant and of first order in the uniform magnetic field. Combine the part of the magnetic force proportional to <span class=\"fl-inline\">\\mathbf v</span> with the Coriolis force.</p><span class=\"fl-display\">q\\mathbf v\\times\\mathbf B-2m\\boldsymbol\\Omega\\times\\mathbf v=\\mathbf v\\times(q\\mathbf B+2m\\boldsymbol\\Omega)</span><p>The coefficient vanishes for every velocity if <span class=\"fl-inline\">\\boldsymbol\\Omega=-q\\mathbf B/(2m)</span>. A central force has the same form in the rotating coordinates. The magnetic force on the frame velocity and the centrifugal force are both second order in <span class=\"fl-inline\">B</span>.</p><p>The motion in this frame thus obeys the zero-field equations through first order. The laboratory sees that motion plus a slow rotation. For an electron the rotation vector points along <span class=\"fl-inline\">\\mathbf B</span>, reversing the direction found for a positive charge.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The theorem explains why many classical orbital responses share one frequency when all particles have the same <i>q/m</i>. It is a mapping between equations of motion, not a proof that real quantum atoms contain classical trajectories. Intrinsic spin and general atomic <i>g</i>-factors make observed precession differ from the orbital <i>g=1</i> Larmor value.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The angular velocity is linear in <i>B</i> and has inverse-time units. It vanishes with the field. Substitution cancels the two cross-product forces exactly to first order. The neglected centrifugal correction scales as <i>B<sup>2</sup></i>.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The theorem assumes weak uniform field, central interactions, nonrelativistic dynamics, and common charge-to-mass ratio. Spin, differing species, strong fields, and noncentral forces break the simple common rotation.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Larmor's theorem is a valid classical dynamical statement within its assumptions, but it is not a complete classical explanation of atomic magnetism.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>It links orbital diamagnetism, precession, rotating-frame methods, and weak-field spectroscopic intuition.</p>",
    "heading": "Applications"
   },
   {
    "body": "<p>An electron moves in a central binding field with a weak uniform magnetic field along <span class=\"fl-inline\">+z</span>. Which rotating frame removes the first-order magnetic deflection? Check the direction on a velocity pointing along <span class=\"fl-inline\">+x</span>.</p><p>To first order in <span class=\"fl-inline\">B</span>, group the magnetic and Coriolis forces as</p><span class=\"fl-display\">\\mathbf v\\times(q\\mathbf B+2m\\boldsymbol\\omega).</span><p>Set the bracket to zero. With <span class=\"fl-inline\">q=-e</span>, the required frame rotates along positive <span class=\"fl-inline\">z</span> at angular speed <span class=\"fl-inline\">eB/(2m_e)</span>. For the test velocity, the magnetic force points along <span class=\"fl-inline\">+y</span> and the Coriolis force toward <span class=\"fl-inline\">-y</span>. Their magnitudes agree.</p><p>The chosen angular speed is half the nonrelativistic cyclotron frequency. Terms such as the centrifugal force are quadratic in the frame speed, hence second order in this weak field.</p>",
    "heading": "Worked example - Choosing the rotating frame for an electron",
    "kind": "example"
   },
   {
    "body": "<p>Could the same rotating frame remove the first-order magnetic force on a positive ion and an electron together?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The required angular velocity is <span class=\"fl-inline\">-q\\mathbf B/(2m)</span> for each particle. Opposite charge signs already demand opposite directions, and different masses alter the magnitudes. A single rigidly rotating frame works for a collection only under the appropriate common charge-to-mass condition.</p>"
   },
   {
    "heading": "Worked Example · Find the term left over in the Larmor frame",
    "kind": "example",
    "body": "<p>A particle has a planar restoring force <span class=\"fl-inline\">-m\\omega_0^2\\mathbf r</span>, perpendicular to a steady magnetic field. What correction remains after canceling the velocity terms? Take <span class=\"fl-inline\">\\Omega=|\\boldsymbol\\Omega|</span>.</p><p><b>Solution.</b> Use <span class=\"fl-inline\">q\\mathbf B=-2m\\boldsymbol\\Omega</span> and <span class=\"fl-inline\">\\mathbf r\\cdot\\boldsymbol\\Omega=0</span>. The frame velocity contributes a magnetic force directed inward.</p><span class=\"fl-display\">q(\\boldsymbol\\Omega\\times\\mathbf r)\\times\\mathbf B=-2m\\Omega^2\\mathbf r</span><p>The centrifugal force adds <span class=\"fl-inline\">+m\\Omega^2\\mathbf r</span>. Their sum is an inward spring force, giving the rotating-frame frequency</p><span class=\"fl-display\">\\omega'=\\sqrt{\\omega_0^2+\\Omega^2}\\simeq\\omega_0+\\frac{\\Omega^2}{2\\omega_0}.</span><p>The neglected shift is quadratic. Including only the centrifugal force would predict the wrong sign.</p>"
   },
   {
    "heading": "Self-check · Compare the two circular frequencies",
    "kind": "check",
    "body": "<p>For <span class=\"fl-inline\">\\omega_0=100\\,\\mathrm{rad/s}</span> and <span class=\"fl-inline\">\\Omega=10\\,\\mathrm{rad/s}</span>, what are the positive laboratory frequencies of the two circular motions? Compare their separation with their average shift.</p>",
    "answer": "<p>Transforming back adds the frame rotation to one signed frequency and reduces the magnitude of the other.</p><span class=\"fl-display\">\\omega_\\pm=\\sqrt{10100}\\pm10\\simeq110.50,\\ 90.50\\,\\mathrm{rad/s}</span><p>Their difference is <span class=\"fl-inline\">20\\,\\mathrm{rad/s}</span>, linear in the field magnitude. The mean shifts upward by about <span class=\"fl-inline\">0.50\\,\\mathrm{rad/s}</span>. Their product is exactly <span class=\"fl-inline\">\\omega_0^2</span> in the planar harmonic model.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Classical physics gives neither diamagnetism nor paramagnetism",
  "page": 12,
  "groups": [
   {
    "body": "<p>Why does complete classical thermal equilibrium predict zero magnetization despite persuasive partial orbit arguments?</p>"
   },
   {
    "body": "<p>Use classical canonical statistical mechanics for charges confined in a fixed container at temperature <i>T</i>. With vector potential <b><i>A</i></b>, the Hamiltonian is <i>H=Σ<sub>a</sub>[</i> <b><i>p</i></b><i><sub>a</sub>-q<sub>a</sub></i> <b><i>A</i></b> <i>(</i> <b><i>r</i></b><i><sub>a</sub>)]<sup>2</sup>/(2m<sub>a</sub>)+V</i>. Assume a complete phase-space integral, thermal equilibrium, and no constraint that preserves a separately rotating whole body.</p><span class=\"fl-display\">Z(B)=\\int d\\mathbf r\\,d\\mathbf p\\,e^{-H/(k_BT)},\\quad\\mathbf p'_a=\\mathbf p_a-q_a\\mathbf A,\\quad Z(B)=Z(0),\\quad\\mathbf M=\\frac{k_BT}V\\frac{\\partial \\ln Z}{\\partial \\mathbf B}=\\mathbf 0</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Hold all particle positions fixed in the classical canonical integral. The momentum part for particle <span class=\"fl-inline\">a</span> then contains an ordinary translation by the fixed vector <span class=\"fl-inline\">q_a\\mathbf A(\\mathbf r_a)</span>. Write <span class=\"fl-inline\">\\boldsymbol\\pi_a=\\mathbf p_a-q_a\\mathbf A(\\mathbf r_a)</span> and <span class=\"fl-inline\">\\beta=1/(k_BT)</span>.</p><span class=\"fl-display\">\\int_{\\mathbb R^3}e^{-\\beta\\boldsymbol\\pi_a^2/(2m_a)}\\,d^3p_a=\\left(\\frac{2\\pi m_a}{\\beta}\\right)^{3/2}</span><p>The translation has unit Jacobian and leaves the complete integration domain unchanged. Every momentum factor is independent of the field. If the remaining potential and container are field independent, then</p><span class=\"fl-display\">Z(B)=Z(0),\\qquad -\\frac{\\partial F}{\\partial B}=k_BT\\frac{\\partial\\ln Z}{\\partial B}=0.</span><p>This is the Bohr–van Leeuwen result for classical orbital motion in equilibrium. Counting only closed bulk trajectories can miss boundary contributions. The fact that magnetic force does no work on a moving charge is insufficient by itself to establish this equilibrium result.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The theorem exposes the specifically quantum origin of equilibrium material magnetism. It does not say classical charged particles never curve, radiate, precess, or carry transient currents. It says a fully equilibrated classical material under the theorem's assumptions has no net magnetization.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The momentum shift must include canonical rather than mechanical momentum. The result assumes integration over complete momentum space. Removing equilibrium, boundaries, or the fixed-container assumption can permit classical dynamical magnetic effects without contradicting the theorem.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Quantum state discreteness, Fermi statistics, spin, superconductivity, nonequilibrium plasmas, and constrained rotating systems lie outside the theorem. Care is needed with topology and boundary conditions.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The theorem does not make earlier classical calculations algebraically wrong; it shows that partial dynamical pictures omit equilibrium cancellations and cannot be promoted to a full material theory.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Bohr-van Leeuwen provides a clean dividing line between classical charged-particle dynamics and quantum equilibrium magnetism.</p>",
    "heading": "Applications"
   },
   {
    "body": "<p>At a fixed point a classical particle has energy <span class=\"fl-inline\">(p_x-qA_x)^2/(2m)</span> for one momentum component. Suppose <span class=\"fl-inline\">qA_x=p_*</span> at that point. Find the thermal averages of canonical momentum and velocity.</p><p>The equilibrium density in <span class=\"fl-inline\">p_x</span> is a Gaussian centered at <span class=\"fl-inline\">p_*</span>. Set <span class=\"fl-inline\">u=p_x-p_*</span>. The integral of <span class=\"fl-inline\">u</span> against the even Gaussian vanishes over the full real line. Thus</p><span class=\"fl-display\">\\langle p_x\\rangle=p_*,\\qquad \\langle v_x\\rangle=\\frac{\\langle p_x\\rangle-p_*}{m}=0.</span><p>The same translation of variables leaves the momentum integral’s normalization unchanged. Repeating it at every position and for each component explains how the classical equilibrium partition integral can lose its dependence on the applied vector potential.</p>",
    "heading": "Worked example - How the canonical momentum distribution can shift without a current",
    "kind": "example"
   },
   {
    "body": "<p>A numerical model samples only <span class=\"fl-inline\">-p_{\\max}&lt;p_x&lt;p_{\\max}</span>. Why might it appear to find a dependence on <span class=\"fl-inline\">A_x</span> even at equilibrium?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>After the substitution, the integration limits become <span class=\"fl-inline\">-p_{\\max}-p_*</span> and <span class=\"fl-inline\">p_{\\max}-p_*</span>. They are generally asymmetric about the Gaussian peak. The translation argument depended on integrating over all momenta. A finite cutoff can create an artificial response, so check convergence as the range grows.</p>"
   },
   {
    "heading": "Self-check · Does the velocity spread disappear too?",
    "kind": "check",
    "body": "<p>In one Cartesian direction the canonical momentum is centered on <span class=\"fl-inline\">qA_x</span>. Find the mean velocity and mean squared velocity at a fixed point. Do particles stop moving when the average current vanishes?</p>",
    "answer": "<p>Set <span class=\"fl-inline\">\\pi_x=p_x-qA_x=mv_x</span>. The Gaussian weight in <span class=\"fl-inline\">\\pi_x</span> is even, so the mean velocity vanishes. Its width follows from the logarithmic derivative of the one-dimensional integral <span class=\"fl-inline\">Z_x\\propto\\beta^{-1/2}</span>.</p><span class=\"fl-display\">\\tfrac12m\\langle v_x^2\\rangle=-\\partial_\\beta\\ln Z_x=\\frac{1}{2\\beta}</span><p>Thus <span class=\"fl-inline\">\\langle v_x^2\\rangle=k_BT/m</span>. Both directions remain populated even though the mean current is zero.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "Angular momentum in quantum mechanics",
  "page": 13,
  "groups": [
   {
    "body": "<p>What replaces a continuously oriented classical angular-momentum vector for a quantum system with total angular-momentum quantum number <i>j</i>?</p>"
   },
   {
    "body": "<p>A quantum level has total angular momentum labeled by integer or half-integer <i>j</i>. Relative to any chosen measurement axis, the component quantum number is <i>m<sub>j</sub>=-j,-j+1,...,j</i>. The state count is finite. Components do not possess simultaneous definite classical values because their operators do not commute.</p><span class=\"fl-display\">J_z=m_j\\hbar ,\\quad m_j=-j,-j+1,\\ldots,j,\\quad N_\\mathrm{states}=2j+1,\\quad\\mathbf J^2=j(j+1)\\hbar ^2</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The allowed projections increase in steps of <span class=\"fl-inline\">\\hbar</span> from <span class=\"fl-inline\">-j\\hbar</span> to <span class=\"fl-inline\">+j\\hbar</span>. There are <span class=\"fl-inline\">2j</span> steps, hence <span class=\"fl-inline\">2j+1</span> values. The step count must be an integer, allowing both integer and half-integer <span class=\"fl-inline\">j</span>.</p><p>In an unpolarized multiplet every projection is equally likely. Write <span class=\"fl-inline\">m=-j+n</span> and average over all <span class=\"fl-inline\">n</span> from zero to <span class=\"fl-inline\">2j</span>. Using the sums of the first integers and their squares gives</p><span class=\"fl-display\">\\frac{\\langle J_z^2\\rangle}{\\hbar^2}=\\frac1{2j+1}\\sum_{n=0}^{2j}(n-j)^2</span><span class=\"fl-display\">=\\frac{(2j)(4j+1)}6-2j^2+j^2</span><span class=\"fl-display\">=\\frac{j(j+1)}3.</span><p>Isotropy gives equal means for the three squared components, so <span class=\"fl-inline\">\\langle\\mathbf J^2\\rangle=3\\langle J_z^2\\rangle=j(j+1)\\hbar^2</span>. Within a fixed <span class=\"fl-inline\">j</span> multiplet the total squared angular momentum has this same eigenvalue for every state. The equal-component argument applies to the isotropic mixture and need not apply to a prepared <span class=\"fl-inline\">m</span> state.</p><p>For <span class=\"fl-inline\">j&gt;0</span> even the largest projection <span class=\"fl-inline\">j\\hbar</span> is smaller than <span class=\"fl-inline\">\\sqrt{j(j+1)}\\,\\hbar</span>. At <span class=\"fl-inline\">j=0</span> both vanish.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Quantum angular momentum is not a classical arrow secretly pointing in an unknown direction. A component measurement along any axis returns one allowed eigenvalue, while the full magnitude is fixed by <i>j</i>. In the large-<i>j</i> limit, the spacing becomes small relative to the total scale and classical geometry emerges approximately.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>For <i>j=1/2</i>, there are two states and <i>J<sup>2</sup>=3</i>ℏ<i><sup>2</sup>/4</i>. For <i>j=1</i>, there are three component values. The count <i>2j+1</i> is always an integer. No component can equal the full magnitude for finite <i>j</i>.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The chapter states consequences rather than deriving them from commutators and Hilbert space. Coupled angular momenta, orbital wave functions, and measurement theory require fuller quantum mechanics.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The phrase spin <i>j</i> can denote total angular momentum quantum number; it does not always mean intrinsic electron spin alone.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Quantum state counting governs atomic spectra, magnetic resonance, selection rules, paramagnetism, and angular-momentum coupling.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-34T-14-16.webp\" alt=\"Four closely spaced horizontal levels on the left spread farther apart on the right.\"></button><figcaption>A magnetic field can split the energies for different projections <span class=\"fl-inline\">J_z=m_j\\hbar</span>. Each state in the multiplet retains the same eigenvalue <span class=\"fl-inline\">j(j+1)\\hbar^2</span> of <span class=\"fl-inline\">\\mathbf J^2</span>.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A system has <span class=\"fl-inline\">j=2</span> and is prepared with <span class=\"fl-inline\">m_j=2</span>. Determine <span class=\"fl-inline\">\\langle J_x^2+J_y^2\\rangle</span> even though the <span class=\"fl-inline\">z</span> component has its largest allowed value.</p><p>Use the operator identity <span class=\"fl-inline\">\\mathbf J^2=J_x^2+J_y^2+J_z^2</span>. This state has definite total squared angular momentum and definite <span class=\"fl-inline\">J_z</span>.</p><span class=\"fl-display\">\\langle J_x^2+J_y^2\\rangle=[2(2+1)-2^2]\\hbar^2=2\\hbar^2.</span><p>Rotations about <span class=\"fl-inline\">z</span> leave the state unchanged up to a phase, so the two transverse mean squares are equal. Each is <span class=\"fl-inline\">\\hbar^2</span>. The means <span class=\"fl-inline\">\\langle J_x\\rangle</span> and <span class=\"fl-inline\">\\langle J_y\\rangle</span> vanish by symmetry. A zero mean is compatible with a spread of outcomes.</p>",
    "heading": "Worked example - What remains transverse in a maximally projected state?",
    "kind": "example"
   },
   {
    "body": "<p>Keep <span class=\"fl-inline\">j=2</span> but prepare <span class=\"fl-inline\">m_j=0</span>. How large is each transverse mean square now? Does the angular momentum vanish?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The <span class=\"fl-inline\">z</span> contribution is zero and the total remains <span class=\"fl-inline\">6\\hbar^2</span>. Axial symmetry divides this into <span class=\"fl-inline\">3\\hbar^2</span> for each transverse component. A definite zero value of one projection leaves the total angular momentum quantum number unchanged.</p>"
   },
   {
    "heading": "Self-check · Distinguish a zero mean from a definite zero",
    "kind": "check",
    "body": "<p>Two samples have <span class=\"fl-inline\">j=2</span>. Sample A is an equal incoherent mixture of <span class=\"fl-inline\">m_j=+2</span> and <span class=\"fl-inline\">m_j=-2</span>. Sample B is entirely in <span class=\"fl-inline\">m_j=0</span>. Both have <span class=\"fl-inline\">\\langle J_z\\rangle=0</span>. Which sample has greater variance along <span class=\"fl-inline\">z</span>? Which has greater transverse mean square?</p>",
    "answer": "<p>In A, every <span class=\"fl-inline\">J_z</span> measurement gives <span class=\"fl-inline\">+2\\hbar</span> or <span class=\"fl-inline\">-2\\hbar</span>. In B, every measurement gives zero. Their longitudinal variances are <span class=\"fl-inline\">4\\hbar^2</span> and zero because the means vanish. Subtract from the common total <span class=\"fl-inline\">6\\hbar^2</span>.</p><span class=\"fl-display\">\\langle J_x^2+J_y^2\\rangle_A=2\\hbar^2,\\qquad \\langle J_x^2+J_y^2\\rangle_B=6\\hbar^2</span><p>A single measurement along <span class=\"fl-inline\">z</span> separates these two preparations. The average alone discards that information.</p>"
   }
  ]
 },
 {
  "id": "8",
  "title": "The magnetic energy of atoms",
  "page": 15,
  "groups": [
   {
    "body": "<p>How does a magnetic field split a <i>2j+1</i>-fold angular-momentum multiplet into discrete magnetic energies?</p>"
   },
   {
    "body": "<p>For a weak field along <i>z</i>, take <b><i>μ</i></b> <i>=-gμ<sub>B</sub></i> <b><i>J</i></b> <i>/</i>ℏ for an electron-based atomic moment and neglect coupling changes between angular momenta. Magnetic energy is <i>U=-</i> <b><i>μ</i></b> <i>·</i> <b><i>B</i></b>. This is the linear Zeeman regime.</p><span class=\"fl-display\">U_{m_j}=g\\mu _B m_j B,\\quad m_j=-j,-j+1,\\ldots,j,\\quad\\Delta U=g\\mu _B B,\\quad\\mu _B=\\frac{e\\hbar }{2m_e}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Use a fixed <span class=\"fl-inline\">z</span> axis along the initial field. On a state with <span class=\"fl-inline\">J_z=m_j\\hbar</span>, the moment component is <span class=\"fl-inline\">\\mu_z=-g\\mu_Bm_j</span>. In the linear Zeeman regime,</p><span class=\"fl-display\">U_{m_j}=-\\mu_zB_z=g\\mu_Bm_j B_z.</span><p>Increasing <span class=\"fl-inline\">m_j</span> by one raises the energy by <span class=\"fl-inline\">g\\mu_BB_z</span> when <span class=\"fl-inline\">gB_z&gt;0</span>. The lowest state then has <span class=\"fl-inline\">m_j=-j</span>, so its moment has positive projection along the field.</p><p>There are <span class=\"fl-inline\">2j+1</span> labels from <span class=\"fl-inline\">-j</span> to <span class=\"fl-inline\">+j</span>, hence <span class=\"fl-inline\">2j</span> adjacent intervals. The total span is <span class=\"fl-inline\">2j|g\\mu_B B_z|</span>. Opposite projections have opposite shifts, so the arithmetic mean of all the shifts vanishes.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A field converts orientation degeneracy into resolvable energy differences. The moment can be defined operationally from the derivative of energy with respect to field. Thermal population differences among these levels lead toward paramagnetism, developed more fully in the next chapter.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>At zero field all <i>m<sub>j</sub></i> levels are degenerate. Reversing <i>B</i> reverses the ordering but not the number of states. The splitting is linear only while the weak-field coupling scheme and constant <i>g</i> remain valid.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Strong-field Paschen-Back behavior, hyperfine coupling, crystal fields, zero-field splitting, diamagnetic quadratic terms, and anomalous <i>g</i>-values modify the simple equally spaced pattern.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The lowest-energy electron state is determined by magnetic moment alignment, not by assuming angular momentum itself must align with the field; electron moment and angular momentum are antiparallel.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Zeeman splitting underlies spectroscopy, Stern-Gerlach analysis, magnetometry, optical pumping, and magnetic resonance.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-34T-16-19.webp\" alt=\"Zeeman Energy · a magnetic field splits allowed energy levels according to moment projection\"></button><figcaption>A weak field converts a degenerate angular-momentum multiplet into equally spaced magnetic sublevels.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A <span class=\"fl-inline\">j=3/2</span> level has a measured energy separation of <span class=\"fl-inline\">0.278\\,\\mathrm{meV}</span> between its highest and lowest magnetic substates at <span class=\"fl-inline\">B=1.00\\,\\mathrm T</span>. Estimate the positive factor <span class=\"fl-inline\">g</span> using <span class=\"fl-inline\">\\mu_B=0.0579\\,\\mathrm{meV/T}</span> and the linear Zeeman law.</p><p>There are four projections, from <span class=\"fl-inline\">-3/2</span> to <span class=\"fl-inline\">+3/2</span> in steps of one. The outer levels therefore span three equal gaps.</p><span class=\"fl-display\">E_{\\rm top}-E_{\\rm bottom}=3g\\mu_BB.</span><span class=\"fl-display\">g=\\frac{0.278}{3(0.0579)(1.00)}\\simeq1.60.</span><p>The single adjacent gap is about <span class=\"fl-inline\">0.0927\\,\\mathrm{meV}</span>. Counting levels instead of intervals would underestimate the inferred magnetic factor.</p>",
    "heading": "Worked example - Extracting a magnetic factor from a multiplet span",
    "kind": "example"
   },
   {
    "body": "<p>Reverse the field while keeping the laboratory <span class=\"fl-inline\">z</span> axis fixed. How do the order of labeled states and the total span change?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The shift <span class=\"fl-inline\">g\\mu_B m_j B_z</span> changes sign for each fixed label. The <span class=\"fl-inline\">m_j=+3/2</span> state becomes lowest and <span class=\"fl-inline\">m_j=-3/2</span> highest for the reversed field. The total span depends on the magnitude of the field and is unchanged.</p>"
   },
   {
    "heading": "Self-check · Equal spacing and unequal populations",
    "kind": "check",
    "body": "<p>For <span class=\"fl-inline\">j=1</span> and <span class=\"fl-inline\">g\\mu_B B_z=k_BT\\ln2</span>, find the equilibrium population fractions and the mean magnetic moment. Does a zero arithmetic mean shift imply a zero thermal moment?</p>",
    "answer": "<p>In order <span class=\"fl-inline\">m_j=-1,0,+1</span> the Boltzmann weights are <span class=\"fl-inline\">2,1,1/2</span>. Divide by <span class=\"fl-inline\">7/2</span> to obtain fractions <span class=\"fl-inline\">4/7,2/7,1/7</span>.</p><span class=\"fl-display\">\\langle\\mu_z\\rangle=-g\\mu_B\\left(-\\frac47+\\frac17\\right)=\\frac37g\\mu_B</span><p>Equal weighting would cancel the outer pair. In equilibrium the lower state is more populated, giving a positive moment.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 16,
  "groups": [
   {
    "body": "<p><b>Problem.</b> A small, weakly magnetic sample of volume <span class=\"fl-inline\">V</span> and isotropic susceptibility <span class=\"fl-inline\">\\chi_m&lt;0</span> is placed in a field gradient. Which way does it move?</p><p><b>Solution.</b> For a linear induced moment the energy is approximately <span class=\"fl-inline\">U=-\\chi_m VB^2/(2\\mu_0)</span>. Taking its negative gradient gives</p><span class=\"fl-display\">\\mathbf F\\simeq\\frac{\\chi_m V}{2\\mu_0}\\nabla B^2.</span><p>Where <span class=\"fl-inline\">B^2</span> increases toward <span class=\"fl-inline\">+x</span>, the diamagnet feels a force toward <span class=\"fl-inline\">-x</span>. A paramagnet with <span class=\"fl-inline\">\\chi_m&gt;0</span> moves toward stronger fields.</p><p><b>Check.</b> Reversing the whole field leaves <span class=\"fl-inline\">B^2</span> unchanged. In a uniform field the net force vanishes for either sign of susceptibility.</p>",
    "heading": "Worked Example 1 - Force-sign test",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A charge <span class=\"fl-inline\">q</span> circles at radius <span class=\"fl-inline\">r</span> and nonrelativistic speed <span class=\"fl-inline\">v</span>. Compare the orbital magnetic moment with the angular momentum.</p><p><b>Solution.</b> Choose the area normal along the mechanical angular momentum. One orbit takes <span class=\"fl-inline\">T=2\\pi r/v</span>, giving signed current <span class=\"fl-inline\">q/T</span>.</p><span class=\"fl-display\">\\mu=\\frac{q}{T}\\pi r^2=\\frac{qvr}{2},\\qquad \\boldsymbol\\mu_L=\\frac{q}{2m}\\mathbf L.</span><p>The radius and speed cancel in the ratio because <span class=\"fl-inline\">L=mvr</span>.</p><p><b>Check.</b> An electron’s orbital moment opposes <span class=\"fl-inline\">\\mathbf L</span>. At the same <span class=\"fl-inline\">\\mathbf L</span>, a proton’s orbital moment points along it and has the smaller magnitude by the factor <span class=\"fl-inline\">m_e/m_p</span>. This comparison concerns orbital motion only.</p>",
    "heading": "Worked Example 2 - Orbital gyromagnetic ratio",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Construct the natural electron orbital moment using one unit <span class=\"fl-inline\">\\hbar</span> of angular momentum. Compare with the nuclear magneton.</p><p><b>Solution.</b> Multiply the magnitude of the orbital moment per angular momentum by <span class=\"fl-inline\">\\hbar</span>. For charge magnitude <span class=\"fl-inline\">e</span> the two mass choices give</p><span class=\"fl-display\">\\mu_B=\\frac{e\\hbar}{2m_e},\\qquad \\mu_N=\\frac{e\\hbar}{2m_p},\\qquad \\frac{\\mu_N}{\\mu_B}=\\frac{m_e}{m_p}\\simeq\\frac1{1836}.</span><p><b>Check.</b> The units are <span class=\"fl-inline\">\\mathrm{C\\,m^2/s}=\\mathrm{A\\,m^2}=\\mathrm{J/T}</span>. The energy scale is therefore <span class=\"fl-inline\">\\mu_BB</span> in a field of magnitude <span class=\"fl-inline\">B</span>. A particle’s intrinsic moment can include an additional dimensionless factor.</p>",
    "heading": "Worked Example 3 - Bohr magneton scale",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An electron level has <span class=\"fl-inline\">g=2</span> in a uniform field. Find the angular frequency and direction of precession.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">\\boldsymbol\\mu=\\gamma\\mathbf J</span> with <span class=\"fl-inline\">\\gamma=-2\\mu_B/\\hbar</span>. Reverse the order of the torque cross product to identify the angular-velocity vector.</p><span class=\"fl-display\">\\dot{\\mathbf J}=\\gamma\\mathbf J\\times\\mathbf B=(-\\gamma\\mathbf B)\\times\\mathbf J.</span><span class=\"fl-display\">\\boldsymbol\\Omega=\\frac{2\\mu_B}{\\hbar}\\mathbf B,\\qquad \\omega_p=\\frac{2\\mu_B B}{\\hbar}.</span><p><b>Check.</b> Reversing the field reverses <span class=\"fl-inline\">\\boldsymbol\\Omega</span> without changing its magnitude. As <span class=\"fl-inline\">B</span> tends to zero, so does the frequency.</p>",
    "heading": "Worked Example 4 - Precession magnitude",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Show that ideal precession keeps the magnitude of <span class=\"fl-inline\">\\mathbf J</span> fixed. What would a damping torque change?</p><p><b>Solution.</b> For <span class=\"fl-inline\">\\boldsymbol\\mu=\\gamma\\mathbf J</span>, take the scalar product of the torque equation with <span class=\"fl-inline\">\\mathbf J</span>.</p><span class=\"fl-display\">\\frac{dJ^2}{dt}=2\\gamma\\mathbf J\\cdot(\\mathbf J\\times\\mathbf B)=0.</span><p>In a static field <span class=\"fl-inline\">\\mathbf B\\cdot\\dot{\\mathbf J}=0</span> as well. Both the length and the cone angle remain fixed for either sign of <span class=\"fl-inline\">\\gamma</span>.</p><p><b>Extension.</b> An extra torque <span class=\"fl-inline\">\\boldsymbol\\tau_d</span> changes this derivative to <span class=\"fl-inline\">2\\mathbf J\\cdot\\boldsymbol\\tau_d</span>. A perpendicular damping torque can change the cone angle at fixed length. A term <span class=\"fl-inline\">-\\lambda\\mathbf J</span> would instead give <span class=\"fl-inline\">J(t)=J(0)e^{-\\lambda t}</span>.</p>",
    "heading": "Worked Example 5 - Torque preserves magnitude",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Estimate the weak-field induced moment of an isotropic electron cloud. How do several occupied electron orbits contribute?</p><p><b>Solution.</b> On a circle of radius <span class=\"fl-inline\">r_\\perp</span> Faraday’s law gives <span class=\"fl-inline\">E_\\phi=-(r_\\perp/2)\\dot B</span>. Integrate <span class=\"fl-inline\">m_e\\dot v_\\phi=-eE_\\phi</span> as the field rises from zero. The induced orbital moment is</p><span class=\"fl-display\">\\Delta\\mu_z=-\\frac{er_\\perp}{2}\\Delta v_\\phi=-\\frac{e^2r_\\perp^2}{4m_e}B.</span><p>Isotropy gives <span class=\"fl-inline\">\\langle x^2+y^2\\rangle=2\\langle r^2\\rangle/3</span>. In this orbital estimate the atomic contributions add,</p><span class=\"fl-display\">\\Delta\\mu_{z,\\rm atom}=-\\frac{e^2 B}{6m_e}\\sum_i\\langle r_i^2\\rangle.</span><p><b>Check.</b> The minus sign opposes the applied field. A larger cloud contributes more strongly because its induced moment depends on the squared radius.</p>",
    "heading": "Worked Example 6 - Induced diamagnetic moment",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Choose a rotating frame that cancels the velocity-dependent magnetic force to first order in a weak uniform field.</p><p><b>Solution.</b> Add the magnetic and Coriolis forces in a frame rotating with angular velocity <span class=\"fl-inline\">\\boldsymbol\\omega</span>.</p><span class=\"fl-display\">q\\mathbf v\\times\\mathbf B+2m\\mathbf v\\times\\boldsymbol\\omega=\\mathbf v\\times(q\\mathbf B+2m\\boldsymbol\\omega).</span><p>Cancellation for all velocities requires <span class=\"fl-inline\">\\boldsymbol\\omega_L=-q\\mathbf B/(2m)</span>. In a central potential this leaves the original force law to first order.</p><p><b>Check.</b> The centrifugal term scales as <span class=\"fl-inline\">\\omega_L^2</span>, hence as <span class=\"fl-inline\">B^2</span>. Two particles with different <span class=\"fl-inline\">q/m</span> require different frame speeds, so one rotation cannot cancel both forces.</p>",
    "heading": "Worked Example 7 - Larmor cancellation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Show why a static vector potential drops out of the ordinary classical orbital partition function.</p><p><b>Solution.</b> At each position consider the kinetic part of the momentum integral with <span class=\"fl-inline\">\\beta=1/(k_BT)</span>. Translate <span class=\"fl-inline\">\\mathbf p</span> by <span class=\"fl-inline\">q\\mathbf A(\\mathbf r)</span>.</p><span class=\"fl-display\">\\int_{\\mathbb R^3}e^{-\\beta|\\mathbf p-q\\mathbf A|^2/(2m)}\\,d^3p=\\int_{\\mathbb R^3}e^{-\\beta|\\mathbf p'|^2/(2m)}\\,d^3p'.</span><p>The Jacobian is one and the domain is unchanged. If the remaining potential is field independent, <span class=\"fl-inline\">Z(B)=Z(0)</span> and the equilibrium orbital magnetization vanishes.</p><p><b>Extension.</b> In quantum mechanics the kinetic momentum components need not commute. For example <span class=\"fl-inline\">[\\pi_x,\\pi_y]=i\\hbar qB_z</span>. A classical shift of three independent integration variables cannot remove that field dependence from the energy spectrum.</p>",
    "heading": "Worked Example 8 - Classical partition shift",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> List the allowed <span class=\"fl-inline\">J_z</span> values for <span class=\"fl-inline\">j=1/2</span>. How large is the maximum projection compared with the angular-momentum magnitude?</p><p><b>Solution.</b> Start at <span class=\"fl-inline\">m_j=-j</span> and increase by one until <span class=\"fl-inline\">+j</span>. The two allowed projections are <span class=\"fl-inline\">-\\hbar/2</span> and <span class=\"fl-inline\">+\\hbar/2</span>.</p><span class=\"fl-display\">|\\mathbf J|=\\hbar\\sqrt{j(j+1)}=\\frac{\\sqrt3}{2}\\hbar,\\qquad \\frac{J_{z,\\max}}{|\\mathbf J|}=\\frac1{\\sqrt3}.</span><p><b>Check.</b> There are <span class=\"fl-inline\">2j+1=2</span> states for any chosen measurement axis. In either <span class=\"fl-inline\">z</span> eigenstate the remaining squared components sum to <span class=\"fl-inline\">J^2-J_z^2=\\hbar^2/2</span>.</p>",
    "heading": "Worked Example 9 - Spin-one-half state count",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare the magnitude and largest component of angular momentum for <span class=\"fl-inline\">j=3/2</span>. How does the comparison change at large <span class=\"fl-inline\">j</span>?</p><p><b>Solution.</b> The eigenvalues of <span class=\"fl-inline\">J^2</span> and <span class=\"fl-inline\">J_z</span> give</p><span class=\"fl-display\">|\\mathbf J|=\\sqrt{\\tfrac32\\cdot\\tfrac52}\\,\\hbar=\\tfrac{\\sqrt{15}}2\\hbar,\\qquad J_{z,\\max}=\\tfrac32\\hbar.</span><p>Their projection-to-magnitude ratio is <span class=\"fl-inline\">3/\\sqrt{15}=\\sqrt{3/5}</span>.</p><p><b>Extension.</b> For any <span class=\"fl-inline\">j&gt;0</span> the ratio is <span class=\"fl-inline\">\\sqrt{j/(j+1)}</span>. It stays below one at finite <span class=\"fl-inline\">j</span> and tends to one as <span class=\"fl-inline\">j</span> increases.</p>",
    "heading": "Worked Example 10 - Angular-momentum magnitude",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A level has <span class=\"fl-inline\">j=1</span> and positive <span class=\"fl-inline\">g</span>. Find its linear Zeeman energies and identify the lowest state when the field is reversed along a fixed axis.</p><p><b>Solution.</b> For the electron convention <span class=\"fl-inline\">\\mu_z=-g\\mu_Bm_j</span> and <span class=\"fl-inline\">U=-\\mu_zB_z</span>. Writing <span class=\"fl-inline\">\\Delta=g\\mu_BB_z</span>, the shifts in <span class=\"fl-inline\">m_j=-1,0,1</span> order are</p><span class=\"fl-display\">(U_{-1},U_0,U_{+1})=(-\\Delta,0,\\Delta).</span><p>With <span class=\"fl-inline\">B_z&gt;0</span> the lowest state is <span class=\"fl-inline\">m_j=-1</span>. Reversal sends <span class=\"fl-inline\">\\Delta</span> to <span class=\"fl-inline\">-\\Delta</span>, making <span class=\"fl-inline\">m_j=+1</span> lowest.</p><p><b>Check.</b> The spacing magnitude <span class=\"fl-inline\">g\\mu_B|B_z|</span> is unchanged by reversal and all three shifts vanish at zero field.</p>",
    "heading": "Worked Example 11 - Zeeman multiplet",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare a Zeeman spacing with thermal energy. Predict the weak-field temperature dependence for independent spin-half moments.</p><p><b>Solution.</b> For <span class=\"fl-inline\">g,B&gt;0</span> let <span class=\"fl-inline\">x=g\\mu_B B/(k_BT)</span>. The upper-to-lower population ratio is <span class=\"fl-inline\">e^{-x}</span>. Each moment has projection magnitude <span class=\"fl-inline\">\\mu=g\\mu_B/2</span>, so the mean moment along the field is</p><span class=\"fl-display\">\\langle\\mu_z\\rangle=\\mu\\frac{1-e^{-x}}{1+e^{-x}}=\\mu\\tanh(x/2).</span><p><b>Check.</b> At <span class=\"fl-inline\">x\\ll1</span>, <span class=\"fl-inline\">\\tanh(x/2)\\simeq x/2</span>, giving <span class=\"fl-inline\">\\langle\\mu_z\\rangle\\simeq\\mu^2B/(k_BT)</span>. The susceptibility varies as <span class=\"fl-inline\">1/T</span>. At <span class=\"fl-inline\">x\\gg1</span> the mean approaches <span class=\"fl-inline\">\\mu</span>.</p>",
    "heading": "Worked Example 12 - Thermal scale",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Can one atom be both dia- and paramagnetic in different contributions?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. The induced orbital contribution opposes the applied field, while permanent moments can acquire a net alignment along it. In weak fields their susceptibilities add, and the larger contribution determines the observed sign.</p>"
   },
   {
    "body": "<p><b>Question.</b> For an electron orbit, are moment and angular momentum parallel?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> They are antiparallel for a nonzero electron orbit. The orbital relation <span class=\"fl-inline\">\\boldsymbol\\mu_L=q\\mathbf L/(2m)</span> has a negative coefficient for <span class=\"fl-inline\">q=-e</span>, because conventional current runs opposite the electron’s motion.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does an isolated atomic moment precess instead of align?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In a static field the torque is perpendicular to both <span class=\"fl-inline\">\\mathbf J</span> and <span class=\"fl-inline\">\\mathbf B</span>. It changes the azimuth while preserving the projection on the field. Alignment needs a process that can remove magnetic energy.</p>"
   },
   {
    "body": "<p><b>Question.</b> Is the induced-orbit diamagnetic derivation a complete classical equilibrium theory?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The induced-orbit calculation follows a constrained response while the field is switched on. The full classical equilibrium calculation integrates over all canonical momenta, canceling this orbital magnetization in the stated model.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does Larmor's theorem actually claim?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> For a charged particle in a central potential and weak uniform field, rotation at <span class=\"fl-inline\">-q\\mathbf B/(2m)</span> cancels the first-order magnetic force in the rotating frame. Terms quadratic in the field remain.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does Bohr-van Leeuwen fail for real atoms?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The classical proof assumes a continuous, unrestricted momentum integral and purely orbital coupling. Atomic spectra and spin can depend on the field. Their statistical sum cannot in general be made field independent by that translation.</p>"
   },
   {
    "body": "<p><b>Question.</b> How many substates belong to one <span class=\"fl-inline\">j</span> multiplet?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Counting in unit steps from <span class=\"fl-inline\">-j</span> to <span class=\"fl-inline\">+j</span> gives <span class=\"fl-inline\">2j</span> intervals and <span class=\"fl-inline\">2j+1</span> values. For example, <span class=\"fl-inline\">j=3/2</span> has four projections, <span class=\"fl-inline\">m_j=-3/2,-1/2,1/2,3/2</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> What determines the lowest Zeeman energy for electron moments?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Minimize <span class=\"fl-inline\">-\\mu_zB_z</span>. The magnetic moment favors alignment with the field. Since <span class=\"fl-inline\">\\mu_z=-g\\mu_Bm_j</span>, a positive <span class=\"fl-inline\">gB_z</span> puts the lowest energy at <span class=\"fl-inline\">m_j=-j</span>.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 29,
  "groups": [
   {
    "body": "<p>Diamagnetism is a real negative response, not absence of magnetism, and a material can contain both dia- and paramagnetic contributions. A uniform field can exert torque but does not translate an ideal small sample without a gradient. Electron orbital moment is opposite its angular momentum because of negative charge. Intrinsic spin and its <i>g</i>-factor are not evidence for a literal rotating charged sphere. Ideal torque produces precession, not alignment, unless relaxation removes energy. The Faraday-orbit derivation is a useful response calculation but not a complete classical equilibrium theory. Larmor's theorem is first-order, orbital, and conditional. Bohr-van Leeuwen forbids classical canonical equilibrium magnetization but not transient charged-particle motion. Quantum component values are discrete, total magnitude is <i>√(j(j+1))</i>ℏ, and electron magnetic moment direction must not be confused with angular-momentum direction when ordering Zeeman levels.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Weak paramagnets have positive susceptibility and move toward stronger field; weak diamagnets have negative susceptibility and move toward weaker field. Orbital motion satisfies <b><i>μ</i></b><i><sub>L</sub>=q</i> <b><i>L</i></b> <i>/(2m)</i>, giving the Bohr magneton for an electron angular-momentum quantum. A moment tied to angular momentum precesses under <b><i>μ</i></b> <i>×</i> <b><i>B</i></b>, with signed vector <b><i>Ω</i></b> <i>=-γ</i> <b><i>B</i></b>; alignment needs relaxation. Faraday induction predicts an electronic moment opposing the applied field, and Larmor's theorem maps weak-field orbital dynamics to zero-field motion in a rotating frame. Yet a canonical-momentum shift proves that complete classical equilibrium has zero magnetization, so actual equilibrium material magnetism requires quantum physics. A quantum <i>j</i> level has <i>2j+1</i> component states and fixed <b><i>J</i></b> <i><sup>2</sup>=j(j+1)</i>ℏ<i><sup>2</sup></i>. In a weak field, an electron-based level has energies <span class=\"fl-inline\">U_{m_j}</span><i>=gμ<sub>B</sub>m<sub>j</sub>B</i>, producing equally spaced Zeeman substates within the stated coupling regime.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf M=\\chi _m\\mathbf H,\\quad U\\simeq-\\frac{\\chi _m V}{2\\mu_0 }B^2,\\quad\\mathbf F\\simeq\\frac{\\chi _m V}{2\\mu_0 }\\nabla  B^2</span>",
    "heading": "34-1 Diamagnetism and paramagnetism"
   },
   {
    "body": "<span class=\"fl-display\">\\boldsymbol\\mu_L=\\frac q{2m}\\mathbf L,\\quad\\boldsymbol\\mu=-g\\frac{\\mu _B}\\hbar \\mathbf J,\\quad\\mu _B=\\frac{e\\hbar }{2m_e}</span>",
    "heading": "34-2 Magnetic moments and angular momentum"
   },
   {
    "body": "<span class=\"fl-display\">\\frac{d\\mathbf J}{dt}=\\boldsymbol\\mu\\times\\mathbf B=\\gamma \\mathbf J\\times\\mathbf B,\\quad\\boldsymbol\\Omega=-\\gamma \\mathbf B,\\quad\\omega _p=|\\gamma |B</span>",
    "heading": "34-3 The precession of atomic magnets"
   },
   {
    "body": "<span class=\"fl-display\">E_\\phi =-\\frac{r_\\perp}2\\frac{dB}{dt},\\quad\\Delta\\mu _z=-\\frac{e^2r_\\perp^2}{4m_e}B,\\quad\\langle\\Delta\\mu _z\\rangle=-\\frac{e^2\\langle r^2\\rangle}{6m_e}B</span>",
    "heading": "34-4 Diamagnetism"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf F_\\mathrm{mag}+\\mathbf F_\\mathrm{Cor}=q\\mathbf v\\times\\mathbf B+2m\\mathbf v\\times\\boldsymbol\\omega,\\quad\\boldsymbol\\omega_L=-\\frac q{2m}\\mathbf B</span>",
    "heading": "34-5 Larmor's theorem"
   },
   {
    "body": "<span class=\"fl-display\">Z(B)=\\int d\\mathbf r\\,d\\mathbf p\\,e^{-H/(k_BT)},\\quad\\mathbf p'_a=\\mathbf p_a-q_a\\mathbf A,\\quad Z(B)=Z(0),\\quad\\mathbf M=\\frac{k_BT}V\\frac{\\partial \\ln Z}{\\partial \\mathbf B}=\\mathbf 0</span>",
    "heading": "34-6 Classical physics gives neither diamagnetism nor paramagnetism"
   },
   {
    "body": "<span class=\"fl-display\">J_z=m_j\\hbar ,\\quad m_j=-j,-j+1,\\ldots,j,\\quad N_\\mathrm{states}=2j+1,\\quad\\mathbf J^2=j(j+1)\\hbar ^2</span>",
    "heading": "34-7 Angular momentum in quantum mechanics"
   },
   {
    "body": "<span class=\"fl-display\">U_{m_j}=g\\mu _B m_j B,\\quad m_j=-j,-j+1,\\ldots,j,\\quad\\Delta U=g\\mu _B B,\\quad\\mu _B=\\frac{e\\hbar }{2m_e}</span>",
    "heading": "34-8 The magnetic energy of atoms"
   },
   {
    "body": "<ul><li><b>Diamagnetism.</b> Induced magnetic response opposing the applied field, giving negative weak susceptibility.</li><li><b>Paramagnetism.</b> Net response from field-biased permanent moments, giving positive weak susceptibility.</li><li><b>Magnetic susceptibility.</b> Proportionality between magnetization and magnetic field intensity in the linear regime.</li><li><b>Gyromagnetic ratio.</b> Signed proportionality between magnetic moment and angular momentum.</li><li><b>Bohr magneton.</b> Characteristic electron moment scale <i>e</i>ℏ<i>/(2m<sub>e</sub>)</i>.</li><li><b>Nuclear magneton.</b> Characteristic proton-mass moment scale <i>e</i>ℏ<i>/(2m<sub>p</sub>)</i>.</li><li><b>g-factor.</b> Dimensionless level-specific factor relating magnetic moment to angular momentum.</li><li><b>Magnetic torque.</b> Vector <b><i>μ</i></b> <i>×</i> <b><i>B</i></b> that changes angular momentum.</li><li><b>Larmor precession.</b> Rotation of a moment-angular-momentum system about a magnetic field.</li><li><b>Relaxation.</b> Exchange with an environment that permits energy loss and population or orientation change.</li><li><b>Larmor's theorem.</b> First-order mapping of weak-field central-force orbital motion to a rotating zero-field frame.</li><li><b>Bohr-van Leeuwen theorem.</b> Classical canonical-equilibrium result that material magnetization vanishes.</li><li><b>Canonical momentum.</b> Phase-space momentum variable that includes vector-potential coupling in the Hamiltonian.</li><li><b>Angular-momentum multiplet.</b> The <i>2j+1</i> states sharing one total-angular-momentum quantum number.</li><li><b>Magnetic quantum number.</b> The value <i>m<sub>j</sub></i> specifying a chosen-axis component <i>J<sub>z</sub>=m<sub>j</sub></i>ℏ.</li><li><b>Zeeman effect.</b> Magnetic-field splitting of quantum energy levels.</li><li><b>Linear Zeeman regime.</b> Weak-field range in which sublevel energy is proportional to <i>m<sub>j</sub>B</i>.</li><li><b>Degeneracy.</b> Equality of energy among distinct quantum states before a perturbation splits them.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
