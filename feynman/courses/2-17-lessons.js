Feynman.add('2-17', 'lessons', [
 {
  "id": "1",
  "title": "The physics of induction",
  "page": 4,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-17T-04-13.webp\" alt=\"Flux Rule Paths · separate transformer electric field from motional magnetic force\"></button><figcaption>A material-loop flux derivative combines motional and transformer contributions under stated conditions.</figcaption></figure>"
   },
   {
    "body": "<p><b>Central question.</b> What local physics is integrated when an emf is assigned to a circuit?</p><p><b>Derivation.</b> A charge moving with velocity <b><i>u</i></b> experiences the Lorentz force. The relevant tangential force per charge is integrated around one closed material path. In a wire, <b><i>u</i></b> includes the motion of the conductor plus carrier motion relative to it; only the component along each wire element contributes to emf. The governing relation is</p><span class=\"fl-display\">\\mathcal E=\\oint(\\mathbf E+\\mathbf v_\\mathrm{wire}\\times\\mathbf B)\\cdot  d\\boldsymbol\\ell</span><p><b>Interpretation.</b> The expression separates an electric-field contribution from a motional magnetic contribution for a thin moving circuit. Emf is work per charge, measured in volts, not force in newtons and not magnetic flux in webers.</p><p><b>Energy and consistency.</b> When a current flows through resistance, power delivered is <i>EI</i>. Mechanical agents moving wire or sources sustaining changing fields provide the energy.</p><p><b>Checks.</b> A stationary loop makes the motional term zero, while a static electrostatic field has zero closed-loop integral.</p><p><b>Limit and use.</b> Relativistic field transformation unifies descriptions between frames, but the laboratory split into electric and motional terms remains operationally useful. This definition is safer than a flux slogan when material paths change.</p>",
    "heading": "Emf is accumulated force per charge"
   },
   {
    "body": "<p><b>Central question.</b> Why does a moving crossbar yield the same emf from two calculations?</p><p><b>Derivation.</b> A bar of width <i>w</i> moves at speed <i>v</i> along conducting rails in uniform perpendicular field <i>B</i>. Its motion changes loop area at rate <i>wv</i>, so flux changes at rate <i>Bwv</i>. Independently, charges in the moving bar feel magnetic force per charge of magnitude <i>vB</i> along its length; integration gives the same result. The governing relation is</p><span class=\"fl-display\">|\\mathcal E|=B\\frac{dA}{dt}=Bwv</span><p><b>Interpretation.</b> Equality follows because the same material loop is followed while it deforms in a fixed field. The rail portions are stationary and contribute no motional term; the bar supplies the entire integral in the ideal geometry.</p><p><b>Energy and consistency.</b> With resistance <i>R</i>, current creates a force opposing bar motion. External work per time <i>Fv</i> equals <i>I<sup>2</sup>R</i>.</p><p><b>Checks.</b> Zero speed gives zero emf. Reversing speed or field reverses polarity without changing magnitude.</p><p><b>Limit and use.</b> Contact resistance, rail self-inductance, nonuniform field, and radiation are neglected. The example proves the moving-circuit part of the flux rule from the Lorentz force.</p>",
    "heading": "Sliding bar: flux rate from magnetic force"
   },
   {
    "body": "<p><b>Central question.</b> What drives charges in a stationary wire when magnetic flux changes?</p><p><b>Derivation.</b> The magnetic force term vanishes for stationary conductor material, so experimental induction requires an electric field. Maxwell-Faraday law states that a time-varying magnetic field has a nonzero curl of <b><i>E</i></b>. Stokes' theorem converts the local equation to a fixed-loop integral. The governing relation is</p><span class=\"fl-display\">\\nabla \\times\\mathbf E=-\\frac{\\partial \\mathbf B}{\\partial t},\\quad\\oint_\\Gamma\\mathbf E\\cdot  d\\boldsymbol\\ell=-\\frac d{dt}\\int_S\\mathbf B\\cdot  d\\mathbf a</span><p><b>Interpretation.</b> This electric field exists in empty space and is nonconservative: its closed-loop integral can be nonzero. A wire merely provides mobile charges with a path; it does not create the induced field.</p><p><b>Energy and consistency.</b> The field source maintaining changing <b><i>B</i></b> supplies energy. A loaded loop reacts back on that source through its own field.</p><p><b>Checks.</b> For a fixed surface, the time derivative may be moved through the integral. Reversing the normal and loop direction reverses both sides.</p><p><b>Limit and use.</b> A moving boundary needs additional transport terms; the displayed Stokes step is for a fixed curve and surface. This is the field-changing half of induction physics.</p>",
    "heading": "A changing magnetic field creates circulating electric field"
   },
   {
    "body": "<p><b>Central question.</b> Why can one compact rule conceal two distinct physical causes?</p><p><b>Derivation.</b> Flux through a material loop can change because the magnetic field changes, because the loop moves or deforms, or both. Field change produces <b><i>E</i></b>; material motion produces <b><i>v</i></b> <i>×</i> <b><i>B</i></b>. For a well-defined thin loop made of the same material elements, their combined integral equals minus the total derivative of linked flux. The governing relation is</p><span class=\"fl-display\">\\oint(\\mathbf E+\\mathbf v_\\mathrm{wire}\\times\\mathbf B)\\cdot  d\\boldsymbol\\ell=-\\frac{d\\Phi_B}{dt}</span><p><b>Interpretation.</b> The right side is a powerful accounting identity under its conditions, not a new force beyond the Lorentz force and Maxwell-Faraday law. The two mechanisms can transform into one another under a change of inertial frame.</p><p><b>Energy and consistency.</b> Regardless of the split, Lenz direction ensures the reaction resists the causal flux change and preserves energy accounting.</p><p><b>Checks.</b> Analyze separately a fixed loop with changing field and a moving loop in fixed field; both must reproduce the same oriented flux statement.</p><p><b>Limit and use.</b> If the conducting path is not a fixed set of material elements, the naive flux rule can fail. Knowing the underlying mechanisms prevents misuse in sliding contacts and bulk conductors.</p>",
    "heading": "The flux rule packages two mechanisms"
   },
   {
    "body": "<p><b>Problem.</b> A conducting bar of length <span class=\"fl-inline\">w=0.30\\,\\mathrm m</span> slides along rails at <span class=\"fl-inline\">v=5.0\\,\\mathrm{m/s}</span>. A uniform <span class=\"fl-inline\">0.40\\,\\mathrm T</span> field is perpendicular to the circuit and the total resistance is <span class=\"fl-inline\">2.0\\,\\Omega</span>. Find the emf, the current and the drag on the bar.</p><p><b>Solution.</b> In time <span class=\"fl-inline\">dt</span> the moving bar sweeps out area <span class=\"fl-inline\">wv\\,dt</span>. The corresponding flux change per second gives the emf magnitude. Ignore the short inductive transient.</p><span class=\"fl-display\">\\mathcal E=Bwv=0.60\\,\\mathrm V,\\qquad I=\\mathcal E/R=0.30\\,\\mathrm A.</span><p>The induced current acts to oppose the increase in flux. The field therefore pushes the bar against its motion with force <span class=\"fl-inline\">F=BIw=0.036\\,\\mathrm N</span>. Keeping a steady speed requires a pull of that magnitude.</p><span class=\"fl-display\">Fv=0.18\\,\\mathrm W=I^2R.</span><p>The mechanical power exactly supplies the heat. At rest the motional emf, steady current and drag all vanish.</p>",
    "heading": "Worked Example 1 - Sliding-bar emf and force",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Do the magnetic force on charges and the induced electric field represent the same local mechanism?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Motion through a field gives a magnetic Lorentz term, while changing magnetic field produces a circulating electric field. The flux rule can combine their loop effects.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Exceptions to the flux rule",
  "page": 7,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-17T-07-13.webp\" alt=\"Motional Vs Transformer · primary secondary\"></button><figcaption>Faraday-disc and changing-field cases separate motional magnetic force from induced electric field.</figcaption></figure>"
   },
   {
    "body": "<p><b>Central question.</b> Can Faraday induction be defined around an imaginary curve in vacuum?</p><p><b>Derivation.</b> Choose any fixed closed mathematical curve and a spanning surface. A time-varying flux through the surface gives a nonzero circulation of electric field around the curve. No conductor is required for the field to exist; placing a charge there would reveal force. The governing relation is</p><span class=\"fl-display\">\\oint_\\Gamma\\mathbf E\\cdot  d\\boldsymbol\\ell=-\\frac{d\\Phi_B}{dt}</span><p><b>Interpretation.</b> Unlike an electrostatic field, the induced field generally cannot be represented by one single-valued scalar potential throughout the region. Its field lines can form closed loops.</p><p><b>Energy and consistency.</b> A free charge can gain kinetic energy from this field; the source changing the magnetic field supplies that energy.</p><p><b>Checks.</b> Shrinking the curve outside a localized changing-flux region must be handled topologically: circulation depends on linked flux, not merely on local <b><i>B</i></b> along the curve.</p><p><b>Limit and use.</b> Finite propagation and radiation become important when changes are not quasistatic. This fact makes wire-free particle acceleration possible.</p>",
    "heading": "Induced electric field requires no wire"
   },
   {
    "body": "<p><b>Central question.</b> How can a rotating conducting disc generate emf even when a fixed spatial circuit seems to enclose constant flux?</p><p><b>Derivation.</b> A conducting disc rotates in axial field, with contacts at axle and rim. Material charges at radius <i>r</i> move at speed <i>ω r</i> and feel radial magnetic force. Integrating <i>Bω r</i> from center to rim gives a potential difference. The governing relation is</p><span class=\"fl-display\">|\\mathcal E|=\\int_0^a B\\omega  r\\,dr=\\frac12 B\\omega  a^2</span><p><b>Interpretation.</b> The current path through the disc is not a single fixed material filament: different material elements rotate through the spatial path. A naive flux through the stationary outline stays constant, so the mnemonic misses the motional term.</p><p><b>Energy and consistency.</b> Mechanical torque is required when load current flows. The disc is a homopolar generator, not a violation of conservation.</p><p><b>Checks.</b> Polarity reverses with <i>ω</i> or <i>B</i>; voltage grows with radius squared.</p><p><b>Limit and use.</b> Brush contact, nonuniform field, current distribution, and disc resistance affect real output. Returning to <b><i>v</i></b> <i>×</i> <b><i>B</i></b> resolves the apparent exception.</p>",
    "heading": "The Faraday disc: emf with constant naive circuit flux"
   },
   {
    "body": "<p><b>Central question.</b> Why can a visually changing area fail to predict measured emf?</p><p><b>Derivation.</b> Two conducting plates touch at a point that moves as the plates rock. One may draw a spatial circuit whose apparent enclosed area changes greatly, but the material path carrying current changes as contact transfers from one piece of metal to another. Small material velocities give only small motional force, and a uniform static field creates no induced electric field. The governing relation is</p><span class=\"fl-display\">\\mathcal E=\\oint_\\text{material path}(\\mathbf E+\\mathbf v\\times\\mathbf B)\\cdot  d\\boldsymbol\\ell</span><p><b>Interpretation.</b> The large flux change belongs to an arbitrarily redrawn spatial contour, not to one persistent material circuit. The rule's hidden assumption has been broken.</p><p><b>Energy and consistency.</b> No substantial electrical energy can be produced from a large bookkeeping flux change without corresponding force and work.</p><p><b>Checks.</b> Taking the rocking speed toward zero makes the true motional emf tend to zero even if the geometrically selected area jumps.</p><p><b>Limit and use.</b> Contact geometry and microscopic current paths can be complex, so direct field and force analysis is essential. This counterexample teaches the domain of the flux rule.</p>",
    "heading": "Rocking contacts: changing chosen flux without comparable emf"
   },
   {
    "body": "<p><b>Central question.</b> How should one decide whether the flux mnemonic is legitimate?</p><p><b>Derivation.</b> Identify whether a closed circuit exists, whether it is a thin path, and whether it consists of the same material elements as time passes. If yes, compute the total derivative of its linked flux. If not, define the actual material velocity field and integrate Lorentz force per charge, adding the electric-field circulation from Maxwell-Faraday. The governing relation is</p><span class=\"fl-display\">\\mathcal E_\\mathrm{physical}=\\oint_\\text{actual path}(\\mathbf E+\\mathbf v_\\mathrm{material}\\times\\mathbf B)\\cdot  d\\boldsymbol\\ell</span><p><b>Interpretation.</b> The decision prevents confusing a convenient drawn contour with the trajectory through conducting matter. Bulk current distributions and moving contacts often need local fields rather than one-loop flux.</p><p><b>Energy and consistency.</b> An energy check exposes false applications: a predicted output must have a matching input or stored-field decrease.</p><p><b>Checks.</b> Change reference frame and confirm that measured emf is unchanged even though the split between <b><i>E</i></b> and <b><i>v</i></b> <i>×</i> <b><i>B</i></b> may change.</p><p><b>Limit and use.</b> Relativistic consistency, deformable media, and high-frequency systems can demand continuum electrodynamics. The decision tree is more durable than memorizing named exceptions.</p>",
    "heading": "A decision tree for flux-rule problems"
   },
   {
    "body": "<p><b>Problem.</b> The mean axial field through a circle of radius <span class=\"fl-inline\">0.20\\,\\mathrm m</span> increases along <span class=\"fl-inline\">+z</span> at <span class=\"fl-inline\">3.0\\,\\mathrm{T/s}</span>. In cylindrical symmetry, find the induced tangential field on the circle.</p><p><b>Solution.</b> Take positive circulation counterclockwise viewed from <span class=\"fl-inline\">+z</span>. Symmetry makes <span class=\"fl-inline\">E_\\phi</span> uniform on the circumference, even when <span class=\"fl-inline\">B_z</span> varies over the interior. The flux is area times the <b>average</b> field.</p><span class=\"fl-display\">2\\pi r E_\\phi=-\\pi r^2\\frac{d\\overline B_z}{dt}.</span><p>Divide by <span class=\"fl-inline\">2\\pi r</span> to get <span class=\"fl-inline\">E_\\phi=-(0.20/2)(3.0)=-0.30\\,\\mathrm{V/m}</span>. The direction is clockwise. A wire would allow charges to circulate, but the field already exists in empty space.</p>",
    "heading": "Worked Example 2 - Induced field around a changing flux tube",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A conducting disc of radius <span class=\"fl-inline\">a=0.15\\,\\mathrm m</span> spins at <span class=\"fl-inline\">80\\,\\mathrm{rad/s}</span> in a uniform axial field of <span class=\"fl-inline\">0.50\\,\\mathrm T</span>. The angular velocity and field point the same way. Find the emf from the center to the rim.</p><p><b>Solution.</b> The speed at radius <span class=\"fl-inline\">r</span> is <span class=\"fl-inline\">\\omega r</span>. For a positive carrier the magnetic force per charge <span class=\"fl-inline\">\\mathbf v\\times\\mathbf B</span> points radially outward, so integrate along a radius.</p><span class=\"fl-display\">\\mathcal E=\\int_0^a B\\omega r\\,dr=\\tfrac12 B\\omega a^2=0.45\\,\\mathrm V.</span><p>On open circuit the rim is positive. Using the rim speed throughout would double the answer. A stationary brush and axle can trace a fixed outline of constant flux while the conducting material slides through the path. Reverse the rotation and the polarity reverses.</p>",
    "heading": "Worked Example 3 - Faraday-disc voltage",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why is the Faraday disc not a failure of Maxwell's equations?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The direct integral of <b><i>v</i></b> <i>×</i> <b><i>B</i></b> through moving material predicts its emf. What fails is applying a flux mnemonic to a path that is not the same material circuit.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Particle acceleration by an induced electric field; the betatron",
  "page": 11,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-17T-11-12.webp\" alt=\"Betatron Orbit · changing flux · circulating electric field accelerates particles around the orbit\"></button><figcaption>Average enclosed field accelerates while local orbit field bends a betatron electron.</figcaption></figure>"
   },
   {
    "body": "<p><b>Central question.</b> What field accelerates a charge around a circular orbit without a wire?</p><p><b>Derivation.</b> Assume axial symmetry and a circular path of fixed radius <i>r</i>. The tangential induced electric field has the same magnitude around the circle. Its circulation is <i>2π rE<sub>θ</sub></i>. The linked flux is area times the average axial field inside the orbit. The governing relation is</p><span class=\"fl-display\">E_\\theta =-\\frac r2\\frac{dB_\\mathrm{av}}{dt}</span><p><b>Interpretation.</b> The average field means flux divided by <i>π r<sup>2</sup></i>; it need not equal the field at the orbit. The sign depends on loop orientation and charge sign. An electron accelerates opposite the electric-field direction because its charge is negative.</p><p><b>Energy and consistency.</b> Work rate on a particle is <i>q</i> <b><i>E</i></b> <i>·</i> <b><i>v</i></b>. The magnet power supply ultimately provides the gained particle energy.</p><p><b>Checks.</b> Multiplying the field by circumference returns the negative flux rate. At the axis, the azimuthal field tends to zero for a smooth flux distribution.</p><p><b>Limit and use.</b> Axial symmetry and a constant orbit radius are idealizations. The result supplies the accelerating field in a betatron.</p>",
    "heading": "Azimuthal electric field from axial flux change"
   },
   {
    "body": "<p><b>Central question.</b> How does changing average magnetic field increase circulating-particle momentum?</p><p><b>Derivation.</b> Tangential electric force changes momentum magnitude. For fixed radius, combine <i>dp/dt=qE<sub>θ</sub></i> with the induced-field expression and integrate over the magnetic-field change. Relativistic momentum can be used without assuming <i>p=mv</i>. The governing relation is</p><span class=\"fl-display\">\\Delta p=-\\frac{qr}2\\Delta B_\\mathrm{av}</span><p><b>Interpretation.</b> Magnitude and sign depend on orbit orientation and charge. The important scaling is momentum gain proportional to orbit radius and change of average enclosed field.</p><p><b>Energy and consistency.</b> The particle's energy comes from the time-dependent electromagnetic field. The magnetic part bends the trajectory but does no work because it is perpendicular to velocity.</p><p><b>Checks.</b> Differentiate the integrated result to recover force. Reversing the magnet ramp reverses acceleration.</p><p><b>Limit and use.</b> Radiation loss, noncircular motion, injection momentum, and field errors eventually matter. Induction can accelerate particles without electrodes distributed around the orbit.</p>",
    "heading": "Momentum gain in a betatron"
   },
   {
    "body": "<p><b>Central question.</b> How can the orbit radius remain fixed while particle momentum grows?</p><p><b>Derivation.</b> At the orbit, the magnetic force supplies transverse momentum change. For a charge moving perpendicular to local field, circular motion requires <i>p=|q|rB<sub>orbit</sub></i>. Momentum gained from the average-field ramp must therefore track the local orbit field. The governing relation is</p><span class=\"fl-display\">\\Delta B_\\mathrm{av}=2\\Delta B_\\mathrm{orbit}</span><p><b>Interpretation.</b> This betatron condition says the average field inside the orbit must increase twice as fast as the field at the orbit. One part of the engineered field profile accelerates through its average flux; the local value bends the trajectory.</p><p><b>Energy and consistency.</b> Power separates cleanly: induced electric field changes energy, while magnetic force redirects momentum and confines the orbit.</p><p><b>Checks.</b> Combine <i>p=|q|rB<sub>orbit</sub></i> with the momentum-gain relation and cancel common factors.</p><p><b>Limit and use.</b> The rule assumes the initial terms are compatible and the orbit remains stable; focusing requires additional field shaping. It is a striking example of average and local fields playing different roles.</p>",
    "heading": "Orbit condition and the two-to-one rule"
   },
   {
    "body": "<p><b>Central question.</b> Why does the induction idea not scale without bound?</p><p><b>Derivation.</b> Higher particle momentum demands larger linked-flux change and local bending field. Magnet size, core saturation, power supplies, orbit stability, vacuum, injection, and extraction all impose constraints. Accelerated electrons also radiate strongly when bent. The governing relation is</p><span class=\"fl-display\">P_{\\mathrm{rad}}\\text{ increases rapidly}\\allowbreak\\text{ with energy and curvature}</span><p><b>Interpretation.</b> Synchrotron radiation removes energy that the induced electric field is trying to add. At sufficiently high energy, a different accelerator design and larger bending radius become advantageous.</p><p><b>Energy and consistency.</b> Input electrical energy divides between stored magnet field, resistive and core loss, radiation, and particle-beam energy.</p><p><b>Checks.</b> A larger orbit reduces curvature for a given speed but increases machine scale and magnetic-flux requirements.</p><p><b>Limit and use.</b> A full quantitative limit requires relativistic radiation formulas and detailed magnet dynamics. The ideal derivation remains valuable because it locates which quantities a real design must control.</p>",
    "heading": "Practical limits of betatron acceleration"
   },
   {
    "body": "<p><b>Problem.</b> An electron stays on a circular betatron orbit of radius <span class=\"fl-inline\">0.40\\,\\mathrm m</span> as the mean enclosed field increases by <span class=\"fl-inline\">0.80\\,\\mathrm T</span>. Find the change in the magnitude of its momentum during acceleration.</p><p><b>Solution.</b> The tangential electric field changes the magnitude <span class=\"fl-inline\">p</span> of the momentum. The magnetic force bends the path. Faraday’s law gives <span class=\"fl-inline\">|E_\\phi|=(r/2)|d\\overline B/dt|</span> during the ramp. Integrate <span class=\"fl-inline\">dp/dt=e|E_\\phi|</span> at fixed radius.</p><span class=\"fl-display\">\\Delta p=\\frac{er}{2}\\Delta\\overline B.</span><p>With <span class=\"fl-inline\">e=1.602\\times10^{-19}\\,\\mathrm C</span>, the increase is <span class=\"fl-inline\">2.56\\times10^{-20}\\,\\mathrm{kg\\,m/s}</span>. This uses the relativistic relation between force and momentum and requires no low-speed approximation. The units agree since <span class=\"fl-inline\">\\mathrm{C\\,T\\,m}=\\mathrm{kg\\,m/s}</span>.</p>",
    "heading": "Worked Example 4 - Betatron momentum gain",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> During acceleration the bending field at a betatron orbit rises by <span class=\"fl-inline\">0.35\\,\\mathrm T</span>. How much must the average field over the orbit rise to hold the radius fixed?</p><p><b>Solution.</b> A particle turning at speed <span class=\"fl-inline\">v</span> needs transverse force <span class=\"fl-inline\">pv/r</span>. Set this equal to <span class=\"fl-inline\">|q|vB_{\\rm orbit}</span> to obtain <span class=\"fl-inline\">p=|q|rB_{\\rm orbit}</span>. The required momentum gain must match the gain supplied by the circulating electric field.</p><span class=\"fl-display\">|q|r\\,\\Delta B_{\\rm orbit}=\\frac{|q|r}{2}\\Delta\\overline B.</span><p>The required average increase is <span class=\"fl-inline\">2(0.35)=0.70\\,\\mathrm T</span>. The factor of two comes from the ratio of area to circumference in Faraday’s law. The charge magnitude and radius both cancel.</p>",
    "heading": "Worked Example 5 - Betatron field condition",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Does a magnetic field accelerate a charged particle's energy in the betatron?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The magnetic force bends the orbit but is perpendicular to velocity and does no work. The induced tangential electric field changes energy.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "A paradox",
  "page": 14,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-17T-14-17.webp\" alt=\"Induction Paradox · separate transformer electric field from motional magnetic force\"></button><figcaption>Field angular momentum transfers to charged matter as solenoid flux decays.</figcaption></figure>"
   },
   {
    "body": "<p><b>Central question.</b> How can a charged disc begin rotating when an internal solenoid current decays if mechanical angular momentum initially seems zero?</p><p><b>Derivation.</b> Charges distributed around the disc coexist with magnetic flux from the solenoid. When current decays, the induced azimuthal electric field exerts torque on those charges and the disc. The apparent conflict arises only if one counts mechanical angular momentum while ignoring angular momentum already stored in the electromagnetic field. The governing relation is</p><span class=\"fl-display\">\\mathbf L_\\mathrm{field}=\\int\\mathbf r\\times(\\epsilon_0 \\mathbf E\\times\\mathbf B)\\,dV</span><p><b>Interpretation.</b> Before the current changes, the static crossed electric and magnetic fields can carry angular momentum even though matter is at rest. As flux disappears, field angular momentum changes and equal angular momentum is transferred to matter and sources.</p><p><b>Energy and consistency.</b> The induced field does work and torque. Conservation applies to matter plus electromagnetic field plus any support or source, not the disc alone.</p><p><b>Checks.</b> Reversing charge or solenoid field reverses both initial field angular momentum and final rotation.</p><p><b>Limit and use.</b> Exact evaluation depends on finite geometry, fringe fields, charge distribution, and the current-decay mechanism. The resolution teaches that fields carry momentum and angular momentum.</p>",
    "heading": "The induction-disc angular-momentum paradox"
   },
   {
    "body": "<p><b>Central question.</b> What general method prevents false paradoxes in electromagnetic mechanics?</p><p><b>Derivation.</b> Draw a system boundary and inventory mechanical momentum, field momentum, source momentum, and support reactions both before and after the process. Local force on matter remains correct, but conservation requires the field stress and momentum terms. A static configuration can store momentum without visible motion. The governing relation is</p><span class=\"fl-display\">\\Delta\\mathbf L_\\mathrm{matter}+\\Delta\\mathbf L_\\mathrm{field}+\\mathbf L_\\mathrm{exported}=0</span><p><b>Interpretation.</b> A claim that internal forces cannot change a subsystem's angular momentum fails if the subsystem excludes the field. The correct closed system is larger.</p><p><b>Energy and consistency.</b> Energy and angular momentum may flow through space with fields even when no material connector carries them.</p><p><b>Checks.</b> Vary the decay time: the final ideal transferred angular impulse depends on flux change, while radiative export may depend on how fast the change occurs.</p><p><b>Limit and use.</b> A rapid change can radiate angular momentum, and external supports may receive torque. The method generalizes to electromagnetic momentum puzzles and radiation reaction.</p>",
    "heading": "Paradox as a conservation audit"
   },
   {
    "body": "<p>A thin insulating ring with uniformly distributed positive charge <span class=\"fl-inline\">Q=2.0\\,\\mu\\mathrm C</span> surrounds a coaxial solenoid. The magnetic flux through the ring drops from <span class=\"fl-inline\">0.030\\,\\mathrm{Wb}</span> along <span class=\"fl-inline\">+z</span> to zero. What angular momentum does the induced electric field deliver to the ring?</p><p>Assume axial symmetry. At ring radius <span class=\"fl-inline\">R</span> the tangential field is constant around the circle. Take counterclockwise as positive when seen from <span class=\"fl-inline\">+z</span>. Faraday’s law fixes the circulation, and multiplying the force by the lever arm gives the torque.</p><span class=\"fl-display\">2\\pi R E_\\phi=-\\frac{d\\Phi_B}{dt},\\qquad \\tau_z=QR E_\\phi.</span><p>Integrate over the decay. The unknown radius cancels and the detailed switching history drops out.</p><span class=\"fl-display\">\\Delta L_z=-\\frac{Q}{2\\pi}\\Delta\\Phi_B\\simeq9.55\\times10^{-9}\\,\\mathrm{kg\\,m^2/s}.</span><p>The positive sign means counterclockwise impulse. A faster decay gives greater torque for a shorter time. To check conservation for the whole arrangement, include the initial field angular momentum and any impulse transmitted to the solenoid or its supports.</p>",
    "heading": "Worked example - The angular impulse of a collapsing flux",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> How can a stationary electromagnetic configuration possess angular momentum?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Crossed electric and magnetic fields carry momentum density <i>ε<sub>0</sub></i> <b><i>E</i></b> <i>×</i> <b><i>B</i></b>; its moment about an axis is field angular momentum.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Alternating-current generator",
  "page": 16,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-17T-16-14.webp\" alt=\"Ac Generator Waveform · rotation maps sinusoidally into emf\"></button><figcaption>Rotating-coil flux and emf are sinusoidal and one quarter cycle apart.</figcaption></figure>"
   },
   {
    "body": "<p><b>Central question.</b> How does a rotating <i>N</i>-turn coil create a sinusoidal terminal voltage?</p><p><b>Derivation.</b> For uniform <i>B</i>, coil area <i>S</i>, and angle <i>θ=ω t+φ<sub>0</sub></i>, linked flux is <i>NBScosθ</i>. Differentiation gives emf. Far from the changing-field region, open-circuit conductor charges arrange so the terminal potential difference equals the generator emf. The governing relation is</p><span class=\"fl-display\">\\mathcal E(t)=NBS\\omega \\sin (\\omega  t+\\phi _0)</span><p><b>Interpretation.</b> Flux and emf are one quarter cycle apart: emf is largest when flux crosses zero and zero when flux is extremal. A fixed coil in a rotating field produces the same waveform.</p><p><b>Energy and consistency.</b> Under load, the generator maintains charge separation while mechanical input supplies electrical power. The terminal voltage deviates from ideal emf because of internal impedance.</p><p><b>Checks.</b> Peak voltage scales linearly with turns, field, area, and angular speed. Its ideal rms value is peak divided by <i>√(2)</i>.</p><p><b>Limit and use.</b> Armature reaction, winding resistance, inductance, nonuniform field, and speed ripple distort output. The calculation connects geometry to ac amplitude and phase.</p>",
    "heading": "Alternating-current generator waveform"
   },
   {
    "body": "<p><b>Central question.</b> Why does electrical output equal the mechanical power needed to turn an ideal loaded coil?</p><p><b>Derivation.</b> Current in the rotating coil gives magnetic torque <i>NISBsinθ</i> opposing imposed rotation. Mechanical input rate is <i>τω</i>. The emf at the same instant is <i>NBSωsinθ</i>, so multiplying by current yields the same expression. The governing relation is</p><span class=\"fl-display\">P_\\mathrm{mech}=\\tau \\omega =\\mathcal E I=P_\\mathrm{electrical}</span><p><b>Interpretation.</b> The equality is instantaneous in the ideal resistive-load model. It is not merely equality of cycle averages. Real loss adds shaft power beyond delivered electrical power.</p><p><b>Energy and consistency.</b> Lenz's rule appears mechanically as countertorque. More load current demands more prime-mover torque.</p><p><b>Checks.</b> At an instant when emf is zero, torque is also zero for a purely resistive current in phase with emf.</p><p><b>Limit and use.</b> Reactive loads shift current phase, temporarily exchange stored energy, and modify instantaneous torque while conserving average energy. The result is a stringent consistency check on generator calculations.</p>",
    "heading": "Generator power and reaction torque"
   },
   {
    "body": "<p><b>Central question.</b> How does induced-current drag turn motion into a calibrated measure of energy?</p><p><b>Derivation.</b> For a bar of width <i>w</i> moving in field <i>B</i> through resistance <i>R</i>, emf is <i>Bwv</i>, current is <i>Bwv/R</i>, and magnetic force magnitude is <i>B<sup>2</sup>w<sup>2</sup>v/R</i>, opposite motion. The linear drag law can balance a driving torque proportional to electrical power. The governing relation is</p><span class=\"fl-display\">F_\\mathrm{drag}=-\\frac{B^2w^2}R v</span><p><b>Interpretation.</b> Mechanical power removed is force times speed, equal to <i>EI=I<sup>2</sup>R</i>. A rotating aluminum disc with eddy drag can reach speed proportional to applied driving torque; counting revolutions integrates power over time and therefore measures energy.</p><p><b>Energy and consistency.</b> The household energy meter does not measure energy instantaneously by one angle. It accumulates rotation whose rate tracks power.</p><p><b>Checks.</b> Higher resistance reduces induced current and drag in this low-frequency simple-loop model.</p><p><b>Limit and use.</b> Bearing friction, field nonuniformity, temperature-dependent resistance, and high-frequency phase alter calibration. The example unites induction, damping, and metrology.</p>",
    "heading": "Sliding-bar damping and the watt-hour principle"
   },
   {
    "body": "<p><b>Problem.</b> A 200-turn coil of area <span class=\"fl-inline\">3.0\\times10^{-3}\\,\\mathrm{m^2}</span> rotates at <span class=\"fl-inline\">100\\,\\mathrm{rad/s}</span> about an axis in its plane perpendicular to a <span class=\"fl-inline\">0.25\\,\\mathrm T</span> field. Find the peak and rms emfs.</p><p><b>Solution.</b> Start the clock when the coil normal is parallel to the field. The projected area is <span class=\"fl-inline\">S\\cos\\omega t</span> and every turn contributes to the flux linkage. Differentiate that linkage.</p><span class=\"fl-display\">\\mathcal E=-\\frac{d}{dt}(NBS\\cos\\omega t)=NBS\\omega\\sin\\omega t.</span><p>The amplitude is <span class=\"fl-inline\">200(0.25)(0.0030)(100)=15.0\\,\\mathrm V</span>. Since the average of <span class=\"fl-inline\">\\sin^2</span> over a period is <span class=\"fl-inline\">1/2</span>, the rms value is <span class=\"fl-inline\">15/\\sqrt2\\simeq10.6\\,\\mathrm V</span>. At maximum flux the emf is zero because the projected area is momentarily stationary.</p>",
    "heading": "Worked Example 6 - AC generator amplitude",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A generator supplies <span class=\"fl-inline\">2.5\\,\\mathrm A</span> at the instant its emf is <span class=\"fl-inline\">12\\,\\mathrm V</span>. The shaft turns at <span class=\"fl-inline\">60\\,\\mathrm{rad/s}</span>. Find the ideal power and the opposing torque.</p><p><b>Solution.</b> Each coulomb receives <span class=\"fl-inline\">12\\,\\mathrm J</span> and <span class=\"fl-inline\">2.5</span> coulombs cross the load per second. With negligible losses or energy storage, the mechanical input must equal this electrical output.</p><span class=\"fl-display\">P=\\mathcal E I=30\\,\\mathrm W,\\qquad |\\tau|=\\frac{P}{\\omega}=0.50\\,\\mathrm{N\\,m}.</span><p>The reaction torque on the shaft opposes rotation. The prime mover supplies an equal driving torque for steady speed. A positive torque in the direction of rotation from the load itself would violate the power balance.</p>",
    "heading": "Worked Example 7 - Generator power check",
    "kind": "example"
   },
   {
    "body": "<p>An ideal generator drives a fixed resistor. Its coil speed doubles while its area, field and turn count stay fixed. How do the peak voltage, average load power and mean opposing torque change?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The peak voltage <span class=\"fl-inline\">NBA\\omega</span> doubles. For a sinusoidal voltage the mean power is <span class=\"fl-inline\">V_{\\rm peak}^2/(2R)</span>, so it rises by four. At constant speed the average mechanical input is <span class=\"fl-inline\">\\bar\\tau\\omega</span>. The required driving torque, and therefore the magnitude of the reaction torque, doubles. This assumes negligible coil impedance and other losses.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Mutual inductance",
  "page": 19,
  "groups": [
   {
    "body": "<p><b>Central question.</b> How is changing primary current converted into secondary emf quantitatively?</p><p><b>Derivation.</b> A long solenoid with <i>N<sub>1</sub></i> turns, length <i>l</i>, area <i>S</i>, and current <i>I<sub>1</sub></i> has internal field approximately <i>μ<sub>0</sub>N<sub>1</sub>I<sub>1</sub>/l</i>. A secondary of <i>N<sub>2</sub></i> turns links flux <i>N<sub>2</sub>BS</i>. Differentiation identifies the mutual inductance. The governing relation is</p><span class=\"fl-display\">M=\\frac{\\mu_0 N_1N_2S}l,\\quad\\mathcal E_2=-M\\frac{dI_1}{dt}</span><p><b>Interpretation.</b> The coefficient depends on geometry and medium, while the sign depends on winding orientation. Leakage makes actual linkage smaller than the ideal common-area result.</p><p><b>Energy and consistency.</b> A loaded secondary reacts on the primary source. Mutual induction transfers energy; it does not duplicate it.</p><p><b>Checks.</b> Units of <i>M</i> are henries, and the emf vanishes for constant primary current.</p><p><b>Limit and use.</b> The long-solenoid and quasistatic approximations neglect fringe fields, propagation, saturation, and loss. This provides a concrete route from field calculation to circuit parameter.</p>",
    "heading": "Mutual inductance of coaxial solenoids"
   },
   {
    "body": "<p><b>Central question.</b> Why must exchanging source and receiver coils give the same mutual coefficient?</p><p><b>Derivation.</b> For stationary thin circuits in a linear reciprocal medium, vector potential expresses linkage as a symmetric double line integral. The kernel depends only on separation, and the numerator is a dot product of line elements. Exchanging circuit labels leaves the integral unchanged. The governing relation is</p><span class=\"fl-display\">M_{12}=M_{21}=M</span><p><b>Interpretation.</b> The sign is set by chosen current and winding orientations; reciprocity concerns the same signed convention after those choices are coordinated. Geometry weights nearby parallel segments strongly.</p><p><b>Energy and consistency.</b> Reciprocity is also required for a path-independent energy function of coupled currents. Unequal cross terms would let assembly work depend on the order of current buildup.</p><p><b>Checks.</b> Rotate one coil by <i>180<sup>°</sup></i>: the signed mutual inductance changes sign, but equality under exchange remains.</p><p><b>Limit and use.</b> Nonreciprocal media, active components, and time-varying structures require care beyond the elementary theorem. The result makes transformer coupling symmetric even when field calculation is easier in one direction.</p>",
    "heading": "Why mutual inductance is reciprocal"
   },
   {
    "body": "<p><b>Problem.</b> Two long coaxial air-core solenoids share length <span class=\"fl-inline\">\\ell=0.50\\,\\mathrm m</span> and area <span class=\"fl-inline\">S=4.0\\times10^{-4}\\,\\mathrm{m^2}</span>. Their turn counts are 800 and 100. Estimate the magnitude of the mutual inductance.</p><p><b>Solution.</b> The primary produces approximately <span class=\"fl-inline\">B_1=\\mu_0N_1I_1/\\ell</span> in the common region. Multiply the flux <span class=\"fl-inline\">B_1S</span> through one secondary turn by <span class=\"fl-inline\">N_2</span> to obtain the secondary linkage. Divide by the primary current.</p><span class=\"fl-display\">|M|=\\frac{N_2B_1S}{I_1}=\\mu_0\\frac{N_1N_2S}{\\ell}.</span><p>The geometric factor is <span class=\"fl-inline\">64\\,\\mathrm m</span>, giving about <span class=\"fl-inline\">8.0\\times10^{-5}\\,\\mathrm H</span> or <span class=\"fl-inline\">80\\,\\mu\\mathrm H</span>. Exchanging the coils gives the same value. Flux missing some of the turns reduces the linkage in real coils.</p>",
    "heading": "Worked Example 8 - Coaxial-solenoid mutual inductance",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> The primary current rises at <span class=\"fl-inline\">40\\,\\mathrm{A/s}</span> in two stationary coils of mutual inductance <span class=\"fl-inline\">25\\,\\mathrm{mH}</span>. Find the secondary emf due to the primary.</p><p><b>Solution.</b> Choose the positive directions so that the primary adds positive flux to the secondary. Its contribution to the secondary flux linkage is <span class=\"fl-inline\">MI_1</span>. Differentiate with the minus sign in Faraday’s law.</p><span class=\"fl-display\">\\mathcal E_2=-M\\frac{dI_1}{dt}=-(0.025)(40)\\,\\mathrm V=-1.0\\,\\mathrm V.</span><p>The magnitude is <span class=\"fl-inline\">1.0\\,\\mathrm V</span>. Reversing the secondary terminals flips the reading. A steady primary current can give a large flux and still induce zero emf.</p>",
    "heading": "Worked Example 9 - Secondary switching emf",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why must mutual inductance be reciprocal in the elementary linear system?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The geometric double integral is symmetric under exchanging circuits, and reciprocity is required for a path-independent magnetic-energy function.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "Self-inductance",
  "page": 20,
  "groups": [
   {
    "body": "<p><b>Central question.</b> How do each circuit's own current and the other circuit's current contribute to emf?</p><p><b>Derivation.</b> Because magnetic fields superpose in the linear regime, linkage in either coil is a linear combination of both currents. Differentiating yields self and mutual emf terms. For one isolated coil, the self term has polarity opposing current change. The governing relation is</p><span class=\"fl-display\">\\mathcal E_1=-L_1\\frac{dI_1}{dt}-M\\frac{dI_2}{dt},\\quad\\mathcal E_2=-M\\frac{dI_1}{dt}-L_2\\frac{dI_2}{dt}</span><p><b>Interpretation.</b> Signs can move into <i>M</i> depending on dot convention, but the physical prediction must remain unchanged. Inductance relates flux linkage to current and voltage to current rate.</p><p><b>Energy and consistency.</b> Sources must perform work to build currents against back emfs, storing magnetic energy that can later return.</p><p><b>Checks.</b> With the other current fixed, each equation reduces to the familiar single-coil back-emf law.</p><p><b>Limit and use.</b> Core nonlinearity makes inductances current dependent; motion can make them position dependent. The matrix form prepares analysis of transformers, coupled resonators, and sensors.</p>",
    "heading": "Self-inductance and coupled-coil emfs"
   },
   {
    "body": "<p><b>Central question.</b> In what limited sense does an inductor give current inertia?</p><p><b>Derivation.</b> For an ideal inductor driven by terminal voltage, <i>V=L dI/dt</i>. Newton's one-dimensional law is <i>F=m dv/dt</i>. The formal correspondence is voltage to force, current to velocity, inductance to mass, and transported charge to displacement. The governing relation is</p><span class=\"fl-display\">V=L\\frac{dI}{dt}\\quad\\longleftrightarrow\\quad F=m\\frac{dv}{dt}</span><p><b>Interpretation.</b> The analogy predicts current continuity and an energy quadratic in current. It does not mean <i>LI</i> is actual mechanical momentum or that the stationary coil moves.</p><p><b>Energy and consistency.</b> Power also maps: <i>VI</i> corresponds to <i>Fv</i>. Therefore the quadratic expression is genuine energy in both systems, even though momentum meanings differ.</p><p><b>Checks.</b> A constant applied voltage makes ideal current rise linearly, just as constant force makes velocity rise linearly.</p><p><b>Limit and use.</b> Resistance corresponds to damping and capacitance adds a spring-like element, but no analogy transfers every microscopic detail. The mapping is an efficient way to reason about transient circuits without confusing categories.</p>",
    "heading": "Mechanical analogy: current as velocity"
   },
   {
    "body": "<p><b>Problem.</b> A linear <span class=\"fl-inline\">3.0\\,\\mathrm H</span> inductor carries <span class=\"fl-inline\">4.0\\,\\mathrm A</span>. How much energy is stored?</p><p><b>Solution.</b> To build the current slowly from zero the source must supply voltage <span class=\"fl-inline\">v=L\\,di/dt</span> across the ideal coil. The small amount of work <span class=\"fl-inline\">vi\\,dt</span> is therefore <span class=\"fl-inline\">Li\\,di</span>. Integrate over the ramp.</p><span class=\"fl-display\">U=\\int_0^I Li\\,di=\\tfrac12 LI^2=24\\,\\mathrm J.</span><p>The factor of one half reflects the increasing current during the ramp. Doubling the final current would quadruple the energy. Differentiating <span class=\"fl-inline\">U</span> with respect to <span class=\"fl-inline\">I</span> returns the flux linkage <span class=\"fl-inline\">LI</span>.</p>",
    "heading": "Worked Example 10 - Inductor energy",
    "kind": "example"
   },
   {
    "body": "<p>The current in an ideal 2 H coil rises linearly from 1 A to 3 A in 0.50 s. Find the terminal voltage using the passive sign convention. Check the energy gained two ways.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The slope is <span class=\"fl-inline\">4\\,\\mathrm{A/s}</span>, so the terminal voltage <span class=\"fl-inline\">L\\,dI/dt</span> is <span class=\"fl-inline\">+8\\,\\mathrm V</span> where current enters. The induced emf opposing the rise is <span class=\"fl-inline\">-8\\,\\mathrm V</span>. The mean current during the ramp is 2 A, giving <span class=\"fl-inline\">8\\times2\\times0.50=8\\,\\mathrm J</span> delivered. The stored energy check gives the same change.</p><span class=\"fl-display\">\\Delta U=\\tfrac12 L(3^2-1^2)=8\\,\\mathrm J.</span>"
   }
  ]
 },
 {
  "id": "8",
  "title": "Inductance and magnetic energy",
  "page": 22,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-17T-22-15.webp\" alt=\"Inductance Energy · magnetic energy grows quadratically with current\"></button><figcaption>Self and mutual inductances form a positive magnetic-energy quadratic.</figcaption></figure>"
   },
   {
    "body": "<p><b>Central question.</b> How is magnetic energy derived from electrical work?</p><p><b>Derivation.</b> To raise current quasistatically, an external source supplies terminal voltage <i>L dI/dt</i>. Power entering the inductor is <i>VI=L I dI/dt</i>. Integrating from zero to final current gives stored energy. The governing relation is</p><span class=\"fl-display\">U_B=\\int_0^I LI'\\,dI'=\\frac12 LI^2</span><p><b>Interpretation.</b> Energy is positive for positive self-inductance and independent of current sign. Doubling current quadruples storage. The energy is associated with the magnetic field throughout space, not literally confined inside an ideal circuit symbol.</p><p><b>Energy and consistency.</b> During current decay, back emf drives current so the field energy can return to a source or become heat.</p><p><b>Checks.</b> Differentiating <i>U<sub>B</sub></i> gives <i>dU<sub>B</sub>/dt=LI dI/dt=VI</i>.</p><p><b>Limit and use.</b> If <i>L</i> depends on current or position, the simple quadratic needs modification. This formula sets energy and safety ratings for inductors and magnets.</p>",
    "heading": "Energy stored in one inductance"
   },
   {
    "body": "<p><b>Central question.</b> How does mutual linkage enter the stored-energy function?</p><p><b>Derivation.</b> Build currents from zero in a linear two-coil system while accounting for both self and cross induced voltages. Reciprocity makes the cross work independent of buildup path. The total quadratic form contains one mutual product term. The governing relation is</p><span class=\"fl-display\">U=\\frac12 L_1I_1^2+\\frac12 L_2I_2^2+MI_1I_2</span><p><b>Interpretation.</b> The sign of the mutual term depends on current-reference and winding conventions. Reversing one current changes whether fields reinforce or oppose and changes the energy at fixed current values.</p><p><b>Energy and consistency.</b> Sources maintaining currents exchange energy as geometry or the other current changes. Ignoring source work leads to wrong force signs in fixed-current virtual-work problems.</p><p><b>Checks.</b> Setting either current to zero recovers the single-coil energy.</p><p><b>Limit and use.</b> Nonlinear cores require energy integrals and may exhibit hysteresis, so one state function may not capture dissipative cycles. The formula connects circuit coupling with mechanical force and stability.</p>",
    "heading": "Energy of two coupled coils"
   },
   {
    "body": "<p><b>Central question.</b> Why is naive differentiation of field energy at fixed currents subtle?</p><p><b>Derivation.</b> If two coils move so mutual inductance <i>M(x)</i> changes while ideal sources hold currents fixed, induced emfs cause those sources to exchange energy with the coils. The mechanical force follows the derivative of the appropriate co-energy; for a linear fixed-current system it has the sign of <i>I<sub>1</sub>I<sub>2</sub> dM/dx</i>. The governing relation is</p><span class=\"fl-display\">F_x=I_1I_2\\frac{dM}{dx}\\quad\\text{at fixed currents in the linear convention}</span><p><b>Interpretation.</b> Currents with a product sign that favors increasing mutual linkage pull the geometry toward larger <i>M</i>. The field-energy change alone has the opposite sign because source work must be included.</p><p><b>Energy and consistency.</b> A complete balance includes mechanical work, field-energy change, and electrical work by current sources.</p><p><b>Checks.</b> Reverse one current and the force reverses; if <i>M</i> is position independent, this coupling force vanishes.</p><p><b>Limit and use.</b> At fixed flux rather than fixed current, the relevant derivative and sign differ. This is a canonical warning about specifying what is controlled in energy methods.</p>",
    "heading": "Force from position-dependent mutual inductance"
   },
   {
    "body": "<p><b>Central question.</b> What constraint must passive magnetic energy place on coupling?</p><p><b>Derivation.</b> The quadratic energy of two coils must be nonnegative for every pair of currents. Completing the square or requiring the inductance matrix to be positive semidefinite gives a bound on the mutual coefficient. The governing relation is</p><span class=\"fl-display\">M^2\\le L_1L_2,\\quad |k|=\\left|\\frac M{\\sqrt{L_1L_2}}\\right|\\le1</span><p><b>Interpretation.</b> The dimensionless coupling coefficient reaches magnitude one only in ideal complete linkage. Leakage makes its magnitude smaller. The sign of <i>M</i> reflects orientation, while the magnitude bound is physical.</p><p><b>Energy and consistency.</b> If the inequality failed, some chosen currents would give negative stored energy and allow spontaneous energy release in a passive linear system.</p><p><b>Checks.</b> Substitute <i>I<sub>1</sub>=-MI<sub>2</sub>/L<sub>1</sub></i> to minimize energy with respect to <i>I<sub>1</sub></i> and inspect the remaining coefficient.</p><p><b>Limit and use.</b> Active or nonreciprocal systems require a broader stability analysis, but passive inductance matrices retain positivity constraints. The bound is both a mathematical theorem and a diagnostic for measured parameters.</p>",
    "heading": "Positivity bounds mutual inductance"
   },
   {
    "body": "<p><b>Problem.</b> Take <span class=\"fl-inline\">L_1=4.0\\,\\mathrm H</span>, <span class=\"fl-inline\">L_2=9.0\\,\\mathrm H</span> and <span class=\"fl-inline\">M=+3.0\\,\\mathrm H</span> in a pair of linear coils. Find the energy at signed currents <span class=\"fl-inline\">I_1=2.0\\,\\mathrm A</span> and <span class=\"fl-inline\">I_2=-1.0\\,\\mathrm A</span>.</p><p><b>Solution.</b> Build the first current with the second held at zero. This stores <span class=\"fl-inline\">L_1I_1^2/2</span>. When the second current rises in magnitude, its own field adds self-energy and its changing flux also induces voltage at the first source. That source contributes the signed cross term.</p><span class=\"fl-display\">U=\\tfrac12 L_1I_1^2+\\tfrac12 L_2I_2^2+MI_1I_2.</span><p>The three contributions are <span class=\"fl-inline\">8.0</span>, <span class=\"fl-inline\">4.5</span> and <span class=\"fl-inline\">-6.0</span> joules, totaling <span class=\"fl-inline\">6.5\\,\\mathrm J</span>. The opposing fields lower the energy. The passive bound holds because <span class=\"fl-inline\">M^2=9\\,\\mathrm{H^2}</span> is below <span class=\"fl-inline\">L_1L_2=36\\,\\mathrm{H^2}</span>.</p>",
    "heading": "Worked Example 11 - Coupled-coil energy",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A pair of passive linear coils has <span class=\"fl-inline\">L_1=2.0\\,\\mathrm H</span>, <span class=\"fl-inline\">L_2=8.0\\,\\mathrm H</span> and <span class=\"fl-inline\">M=3.0\\,\\mathrm H</span>. Find the magnitude of the coupling coefficient and test whether it is admissible.</p><p><b>Solution.</b> The geometric mean of the two self-inductances sets the largest possible magnitude of mutual inductance. Normalize the measured value by that scale.</p><span class=\"fl-display\">|k|=\\frac{|M|}{\\sqrt{L_1L_2}}=\\frac{3}{\\sqrt{16}}=0.75.</span><p>To see the limit, choose <span class=\"fl-inline\">I_1=-MI_2/L_1</span> to minimize the energy for a given <span class=\"fl-inline\">I_2</span>. The remaining energy is <span class=\"fl-inline\">(L_2-M^2/L_1)I_2^2/2</span>. A value <span class=\"fl-inline\">|k|&gt;1</span> would make it negative. Here the coils have incomplete coupling and the stored energy remains nonnegative.</p>",
    "heading": "Worked Example 12 - Coupling-coefficient audit",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Can <i>M</i> exceed <i>√(L<sub>1</sub>L<sub>2</sub>)</i> for two passive linear coils?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. That would make the quadratic stored energy negative for some current combination.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 29,
  "groups": [
   {
    "body": "<ul><li>Emf is the closed-loop integral of total tangential force per charge.</li><li>Moving-wire magnetic force and changing-field electric force are distinct mechanisms.</li><li>Maxwell-Faraday law creates circulating electric field in free space.</li><li>The flux rule works for a persistent material loop but can fail as a naive mnemonic for moving contacts and bulk paths.</li><li>A homopolar disc has motional emf despite constant flux through a fixed spatial outline.</li><li>An induced tangential electric field accelerates betatron particles.</li><li>Fixed orbit radius requires average-field change twice the local orbit-field change.</li><li>Fields carry angular momentum and resolve the charged-disc paradox.</li><li>A rotating coil produces sinusoidal emf, with flux and emf a quarter cycle apart.</li><li>Ideal generator mechanical input equals electrical output and load creates reaction torque.</li><li>Sliding-bar induction produces velocity-proportional drag and exact mechanical-to-electrical power conversion.</li><li>Mutual inductance is reciprocal for stationary linear coils.</li><li>Self-inductance produces back emf and maps mathematically to mechanical inertia.</li><li>Magnetic energy is <i>LI<sup>2</sup>/2</i>.</li><li>Coupled-coil energy contains <i>MI<sub>1</sub>I<sub>2</sub></i>, and fixed-current force requires source-work accounting.</li><li>Passive coupling obeys <i>M<sup>2</sup>≤ L<sub>1</sub>L<sub>2</sub></i>.</li></ul><p><b>Checking the sign of an emf.</b> Draw the actual circuit and choose its normal and positive traversal together. Distinguish a moving metal segment from a mathematical integration path and from the drift of charges in the metal. Evaluate the electric and motional magnetic forces separately when sliding contacts or changing connections make the flux rule ambiguous. If a current develops, identify the source of <span class=\"fl-inline\">I^2R</span> heating and the reaction on the driver. Reversing only the reference normal reverses the signed emf and flux, with no change in the physical current.</p>",
    "heading": "Chapter summary"
   },
   {
    "body": "<p>General material-loop emf and fixed-loop Maxwell-Faraday law:</p><span class=\"fl-display\">\\mathcal E=\\oint(\\mathbf E+\\mathbf v\\times\\mathbf B)\\cdot  d\\boldsymbol\\ell,\\quad\\nabla \\times\\mathbf E=-\\frac{\\partial \\mathbf B}{\\partial t}</span><p>Faraday disc and betatron:</p><span class=\"fl-display\">\\mathcal E_\\mathrm{disc}=\\frac12 B\\omega  a^2,\\quad\\Delta p=-\\frac{qr}2\\Delta B_\\mathrm{av},\\quad\\Delta B_\\mathrm{av}=2\\Delta B_\\mathrm{orbit}</span><p>AC generator:</p><span class=\"fl-display\">\\mathcal E=NBS\\omega \\sin (\\omega  t+\\phi _0),\\quad P=\\mathcal E I=\\tau \\omega</span><p>Mutual and self induction:</p><span class=\"fl-display\">\\mathcal E_2=-M\\frac{dI_1}{dt},\\quad\\mathcal E_L=-L\\frac{dI}{dt}</span><p>Magnetic energy and coupling:</p><span class=\"fl-display\">U=\\frac12 L_1I_1^2+\\frac12 L_2I_2^2+MI_1I_2,\\quad M^2\\le L_1L_2</span>",
    "heading": "Formula sheet"
   },
   {
    "body": "<p><b>Betatron:</b> electron accelerator using induced tangential electric field and magnetic orbit bending.</p><p><b>Circulation:</b> closed-loop line integral of a vector field.</p><p><b>Coupling coefficient:</b> <i>M/√(L<sub>1</sub>L<sub>2</sub>)</i>, with magnitude at most one for passive linear coils.</p><p><b>Electromagnetic angular momentum:</b> angular momentum stored in field momentum density.</p><p><b>Emf:</b> closed-loop accumulated force per charge.</p><p><b>Faraday disc:</b> rotating conducting disc producing center-to-rim motional emf.</p><p><b>Flux linkage:</b> magnetic flux counted through all turns of a winding.</p><p><b>Homopolar generator:</b> generator producing unidirectional emf from continuous rotation in axial field.</p><p><b>Induced electric field:</b> nonconservative electric field associated with changing magnetic field.</p><p><b>Inductance:</b> coefficient relating flux linkage to current in a linear system.</p><p><b>Lenz's rule:</b> induced response opposes its producing flux change.</p><p><b>Material circuit:</b> closed path made from the same conductor elements as it evolves.</p><p><b>Magnetic co-energy:</b> energy-like function convenient for force derivatives at fixed currents in linear systems.</p><p><b>Motional emf:</b> emf contribution from magnetic force on charges in moving material.</p><p><b>Mutual inductance:</b> cross-linkage per current between two circuits.</p><p><b>Quasistatic:</b> slowly varying regime in which instantaneous fields resemble static solutions.</p><p><b>Self-inductance:</b> a circuit's linkage per its own current.</p><p><b>Vector potential:</b> field whose curl is magnetic field and whose loop integral gives flux.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
