Feynman.add('2-23', 'lessons', [
 {
  "id": "1",
  "title": "Real circuit elements",
  "page": 3,
  "groups": [
   {
    "body": "<p>Why do familiar resistors, inductors, capacitors, and wires stop behaving like their ideal symbols at sufficiently high frequency? Every component is an electromagnetic structure with finite dimensions. Electric field stores energy between separated conductors, magnetic field stores energy around current paths, finite conductivity dissipates energy, and accelerated charge can radiate. The ideal element is a useful dominant-term approximation within a measured band.</p>"
   },
   {
    "body": "<p>Represent a physical two-terminal component by a frequency-dependent impedance assembled from intended and parasitic parameters. A resistor may have lead inductance <i>L<sub>s</sub></i> and shunt capacitance <i>C<sub>p</sub></i>; an inductor has winding resistance and interturn capacitance; a capacitor has series resistance and lead inductance. The component size <i>d</i> is small but not automatically negligible compared with wavelength.</p><span class=\"fl-display\">Z_\\mathrm{real}(\\omega )=R_\\mathrm{loss}(\\omega )+iX(\\omega ),\\quad\\delta =\\sqrt{\\frac2{\\mu \\sigma \\omega }}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Maxwell's equations assign fields to the entire geometry, not only the region suggested by the schematic symbol. Changing current creates magnetic flux around leads and electrodes, producing inductive voltage. Changing voltage creates displacement current and electric energy between nearby conductors, producing capacitance. Finite conductivity makes current crowd toward the surface over the skin depth, increasing effective resistance. A rational equivalent circuit approximates these effects only near a selected frequency range.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Parasitics are not mysterious defects pasted onto an otherwise nonphysical ideal object; they are the parts of the actual field distribution that the simplest symbol neglected. A resistor can become inductive, an inductor can become capacitive, and any component can resonate. Measuring magnitude without phase can hide this transition, so impedance characterization should record both.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>At sufficiently low frequency the intended lumped parameter should dominate and the ideal behavior should be recovered. Skin depth decreases as the inverse square root of frequency, so high-frequency current occupies less conductor cross-section. Passivity requires nonnegative average loss. A fitted equivalent circuit should predict a second load or frequency point rather than merely reproduce the data used to fit it.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>A small network of parasitic elements is valid only while a few field patterns dominate and propagation within the part can be neglected. Near many resonances or when dimensions approach wavelength, a distributed or full-wave model is needed. Material permeability, permittivity, and conductivity can themselves vary with frequency and amplitude.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A label such as one hundred ohms or one nanofarad is not a timeless identity. It is a specification with tolerance, test frequency, voltage, temperature, and mounting geometry. Calling a parasitic effect measurement error misses that the effect belongs to the electromagnetic object and may change when the leads or enclosure change.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Component self-resonance, printed-circuit return paths, packaging, and probe placement determine whether an intended filter or amplifier works. Engineers use impedance analyzers, network analyzers, field solvers, and calibrated fixtures to discover the frequency band over which a compact model is reliable.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-23T-05-15.webp\" alt=\"Lumped To Distributed · repeated cells become a distributed wave medium\"></button><figcaption>A component's intended lumped parameter gives way to parasitics and distributed fields.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "2",
  "title": "A capacitor at high frequencies",
  "page": 5,
  "groups": [
   {
    "body": "<p>What becomes of a capacitor when one can no longer assume the same voltage everywhere on each plate? Current must travel through leads and along conductors, magnetic energy appears, and field changes propagate rather than occur simultaneously. The device can pass through a series self-resonance and ultimately support distributed standing-wave patterns.</p>"
   },
   {
    "body": "<p>Begin with capacitance <i>C</i>, effective series inductance <i>L<sub>s</sub></i>, and loss resistance <i>R<sub>s</sub></i>. The lowest approximation is a series RLC impedance. At still higher frequency, treat the plates and leads as distributed conductors with position-dependent voltage and current. Perfect-conductor boundaries are an ideal limit; finite conductivity supplies loss and penetration.</p><span class=\"fl-display\">Z(\\omega )\\simeq R_s+i\\omega  L_s+\\frac1{i\\omega  C},\\quad\\omega _\\mathrm{sr}\\simeq\\frac1{\\sqrt{L_sC}}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The intended electric energy yields the capacitive term. Magnetic flux linked by current through leads and across the return path yields series inductance. Adding their complex voltages gives a frequency where the imaginary terms cancel. Below that frequency the component looks capacitive; above it the lead inductance dominates. If distance along a plate is no longer electrically small, no single terminal voltage describes the internal field and the series model must be replaced by waves.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Self-resonance does not destroy energy conservation or make capacitance negative. It marks exchange between electric and magnetic storage in the structure. At resonance the terminal reactance can vanish while internal electric and magnetic fields are large. Loss prevents infinite amplitude, and the mounting fixture shifts the effective inductance and capacitance.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The product <i>L<sub>s</sub>C</i> has units of time squared, so its reciprocal square root is angular frequency. Increasing lead inductance lowers self-resonance. In the low-frequency limit the capacitive term dominates; in the high-frequency limit of the three-element approximation the inductive term dominates. A phase crossing near zero reactance is a direct experimental signature.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The series RLC description gives one dominant resonance. Above it, higher plate modes, radiation, dielectric dispersion, skin effect, and fixture coupling matter. The numerical self-resonance measured in one package or board layout need not transfer to another geometry.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>It is wrong to keep shrinking ideal capacitive reactance toward zero at arbitrarily high frequency. The physical current path carries magnetic energy and delay. It is also wrong to infer that zero terminal reactance means zero stored energy; electric and magnetic contributions can be individually large and cancel only in the terminal phase relation.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>High-speed bypass capacitors are chosen by impedance versus frequency, not capacitance alone. Several package sizes can cover different bands. A short, broad return path reduces effective inductance, while long probing leads can create an apparent resonance that belongs mainly to the measurement fixture.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-23T-07-12.webp\" alt=\"High Frequency Capacitor · lead inductance and field variation spoil the lumped model\"></button><figcaption>Lead inductance and plate propagation produce capacitor self-resonance and higher modes.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "3",
  "title": "A resonant cavity",
  "page": 7,
  "groups": [
   {
    "body": "<p>Can electromagnetic energy oscillate in an enclosed volume without being represented by a separate coil and capacitor? Conducting walls reflect waves and impose boundary conditions, allowing standing electric and magnetic fields only at discrete resonant frequencies. A cavity is a distributed oscillator whose geometry replaces the concentrated elements of an LC circuit.</p>"
   },
   {
    "body": "<p>Use a closed cavity with perfectly conducting walls and a homogeneous vacuum interior. Inside, source-free Maxwell equations imply wave equations for <b><i>E</i></b> and <b><i>B</i></b>. At the wall the tangential electric field vanishes, and in the ideal time-harmonic model the normal magnetic flux condition follows consistently. Real walls later add finite-conductivity loss.</p><span class=\"fl-display\">\\nabla ^2\\mathbf E-\\frac1{c^2}\\frac{\\partial ^2\\mathbf E}{\\partial t^2}=\\mathbf 0,\\quad\\mathbf E_\\mathrm{tangent}=\\mathbf 0\\quad\\text{at a perfect conductor}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Combine Faraday's and Ampere-Maxwell equations in a charge-free, current-free interior to obtain the vector wave equation and transverse constraints. Superpose waves traveling in opposite directions so that forbidden tangential electric components cancel at each wall. Only wavelengths that fit all boundary conditions reproduce themselves after reflections. The associated magnetic field follows from the curl equation and is shifted in time relative to the electric field.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The cavity stores electric energy when electric amplitude is largest and magnetic energy one quarter cycle later when magnetic amplitude is largest. Total field energy remains constant in an ideal unforced cavity. Resonance is a global field pattern, not a signal located at one point. Different patterns can share a frequency if symmetry creates degeneracy.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>A resonant frequency must scale inversely with every uniformly scaled cavity length. The electric field must satisfy the conductor boundary at every wall, not only at one cross-section. Substituting the field into divergence and curl equations checks whether a guessed scalar standing wave is a valid electromagnetic mode.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Perfect walls imply no loss and indefinitely persistent oscillation. Real cavities lose energy to surface resistance, dielectrics, apertures, radiation, and attached couplers. Very small cavities or extreme frequencies require material dispersion and sometimes quantum descriptions of stored excitations.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A cavity is not an empty box with a single universal frequency. Geometry and polarization create many modes. A scalar sine product that vanishes at walls may still violate the vector divergence condition. The conductor does not require every electric component to vanish just inside the cavity; it requires the tangential component to vanish, while surface charge can support a normal component.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Cavities select microwave frequencies, accelerate charged particles, stabilize oscillators, measure material properties, and enhance interaction between fields and matter. The design task chooses geometry, mode, coupling location, and loss budget together rather than specifying frequency alone.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-23T-09-13.webp\" alt=\"Rectangular Cavity · conducting boundaries select discrete standing modes\"></button><figcaption>Conducting walls constrain a standing electromagnetic field in a rectangular volume.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "4",
  "title": "Cavity modes",
  "page": 9,
  "groups": [
   {
    "body": "<p>How are the many possible cavity field patterns classified and counted? Separation of variables turns boundary conditions into allowed wave-number components. Maxwell's divergence equations and wall conditions then remove invalid scalar combinations and organize the remaining solutions into transverse-electric and transverse-magnetic families relative to a chosen axis.</p>"
   },
   {
    "body": "<p>For a rectangular cavity of side lengths <i>a,b,d</i>, use separable sinusoidal or cosinusoidal spatial factors with integer indices <i>m,n,p</i>. The scalar wave-number prototype is <i>k<sup>2</sup>=k<sub>x</sub><sup>2</sup>+k<sub>y</sub><sup>2</sup>+k<sub>z</sub><sup>2</sup></i>, where each component is an integer multiple of <i>π</i> divided by the corresponding side. Polarization and zero-index restrictions depend on TE or TM classification.</p><span class=\"fl-display\">\\omega _{mnp}=c\\sqrt{\\left(\\frac{m\\pi}a\\right)^2+\\left(\\frac{n\\pi}b\\right)^2+\\left(\\frac{p\\pi}d\\right)^2}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Separate a field component into three coordinate functions and a sinusoidal time factor. The wave equation sets the sum of separation constants equal to squared angular frequency divided by squared wave speed. Boundary conditions quantize each separation constant. Reconstructing all vector components with curl equations enforces divergence-free fields and establishes which index combinations are nontrivial. Orthogonality follows from the self-adjoint boundary-value problem.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A mode label identifies an entire spatial vector pattern and frequency. Nodes and antinodes determine where a coupler excites or detects that pattern. Degenerate modes have different patterns but equal ideal frequency; a geometric perturbation can split them. Orthogonality permits a general cavity field to be expanded as a sum of independently evolving ideal modes.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Uniformly doubling every dimension halves every eigenfrequency. Permuting equal side lengths should leave the spectrum unchanged and can expose degeneracy. An index assignment that makes all field components zero is not a mode. Integrals of distinct normalized modes over the cavity should vanish under the appropriate energy inner product.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The displayed formula is a frequency skeleton for a rectangular perfectly conducting cavity, not a complete polarization specification. Dielectrics replace wave speed and can make it position dependent. Openings and couplers perturb both frequency and mode shape, while strong loss makes ideal orthogonality approximate.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Not every triple of nonnegative integers gives both a TE and a TM mode. The all-zero choice gives no oscillating field. Frequency alone does not identify a unique pattern when degeneracy is present. A measured peak may contain hybridized modes when symmetry is broken or ports couple them.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Mode maps guide antenna placement, accelerator-cell design, microwave spectroscopy, imaging, and suppression of unwanted resonances. Moving a small probe through the cavity samples nodes and antinodes; changing one dimension and tracking peak motion tests the predicted modal index.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-23T-11-12.webp\" alt=\"Cavity Modes · conducting boundaries select discrete standing modes\"></button><figcaption>Several allowed cavity patterns illustrate nodes, indices, and possible degeneracy.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "5",
  "title": "Cavities and resonant circuits",
  "page": 11,
  "groups": [
   {
    "body": "<p>In what sense is a cavity equivalent to an LC resonator, and how do loss and coupling appear? For one isolated mode, a single generalized amplitude obeys the same second-order oscillator equation as charge in an LC circuit. Field energy supplies effective electric and magnetic storage; wall and dielectric losses supply damping; ports supply drive and extraction.</p>"
   },
   {
    "body": "<p>Select one cavity mode near angular frequency <i>ω<sub>0</sub></i> and assume neighboring modes are sufficiently separated. Let <i>U</i> be its cycle-averaged stored energy and <i>P<sub>loss</sub></i> the cycle-averaged dissipated power. Weak linear coupling lets the mode be represented by an equivalent RLC resonator, but the element values depend on how port voltage and current are defined.</p><span class=\"fl-display\">Q=\\frac{\\omega_0  U}{P_\\mathrm{loss}},\\quad\\Delta\\omega \\simeq\\frac{\\omega_0 }Q,\\quad U(t)=U_0e^{-\\omega_0  t/Q}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Project Maxwell's equations onto one normalized mode. Its electric and magnetic energies are quadratic in one generalized coordinate and its time derivative, producing the harmonic-oscillator equation. Small loss removes energy at a rate proportional to stored energy. Solving the energy balance gives exponential energy ringdown. The driven steady-state response has a narrow resonance whose fractional half-power bandwidth is approximately the reciprocal of quality factor when loss is weak.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Quality factor measures stored energy compared with energy lost per radian, not simply how high a plotted peak looks. A high-Q cavity rings for many cycles and has narrow bandwidth, while strong coupling can deliberately lower loaded Q. At ideal resonance the cycle-averaged electric and magnetic energies are equal even though they exchange during the cycle.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Quality factor is dimensionless. The energy decay time is <i>Q/ω<sub>0</sub></i>; field amplitude decays twice as slowly in the exponent because energy is proportional to squared amplitude. Measuring both bandwidth and ringdown should give consistent Q when a single weakly damped mode dominates. Input power at steady state balances total loss.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The simple bandwidth relation assumes a Lorentzian isolated mode and weak damping. Multiple overlapping modes, nonlinear materials, frequency-dependent loss, and strong non-Hermitian coupling require a multi-mode description. An equivalent LC model predicts port behavior only after its normalization and coupling are specified.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A cavity does not literally contain a hidden coil and discrete capacitor. The equivalence concerns one mode's equation and energy bookkeeping. Unloaded, external, and loaded Q are different. Amplitude ringdown and energy ringdown differ by a factor of two in their decay exponents, a frequent source of incorrect lifetime estimates.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Measure resonance frequency to infer geometry or material permittivity, measure bandwidth or ringdown to infer loss, and adjust coupling to trade stored field against usable bandwidth. Cavities in clocks, filters, particle accelerators, and quantum experiments are all designed by managing these same oscillator parameters.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-23T-13-15.webp\" alt=\"Energy Exchange · stored energy and loss set resonance width and quality factor\"></button><figcaption>Electric and magnetic field energies exchange through one resonant cycle.</figcaption></figure><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-23T-13-16.webp\" alt=\"Quality Factor · stored energy and loss set resonance width and quality factor\"></button><figcaption>Resonance bandwidth and ringdown provide complementary measurements of quality factor.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 13,
  "groups": [
   {
    "body": "<p><b>Problem.</b> A nominal resistor is measured from low frequency through a regime where its leads matter.</p><p><b>Plan.</b> Model resistance with series lead inductance and possible shunt capacitance.</p><p><b>Solution.</b> Begin with <i>Z=R+iω L<sub>s</sub></i>, then include the parallel capacitive path when its admittance matters. Magnitude and phase depart from the nominal resistance in a predictable frequency order.</p><p><b>Interpretation.</b> Magnitude and phase depart from the nominal resistance in a predictable frequency order.</p><p><b>Verification.</b> Check dimensions, conductor boundaries, frequency scaling, passivity, and an experimentally accessible limit.</p><p><b>Extension.</b> Shorter leads raise the frequency at which inductive error becomes important.</p>",
    "heading": "Worked Example 1 - High-frequency resistor",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A good conductor carries a sinusoidal surface current at two frequencies.</p><p><b>Plan.</b> Use diffusion of fields into a conductor and the skin-depth expression.</p><p><b>Solution.</b> From <i>δ=√(2/(μσω))</i>, take the ratio at the two angular frequencies. Multiplying frequency by four halves the skin depth and tends to raise effective resistance.</p><p><b>Interpretation.</b> Multiplying frequency by four halves the skin depth and tends to raise effective resistance.</p><p><b>Verification.</b> Check dimensions, conductor boundaries, frequency scaling, passivity, and an experimentally accessible limit.</p><p><b>Extension.</b> Lower conductivity increases penetration but also increases material loss.</p>",
    "heading": "Worked Example 2 - Skin-depth scaling",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A coil has self-inductance, winding resistance, and interturn capacitance.</p><p><b>Plan.</b> Treat the capacitance as a distributed or leading parallel parasitic.</p><p><b>Solution.</b> Set the net susceptance to zero in the lowest parallel model. Below self-resonance the device is inductive; above it the capacitive path can dominate.</p><p><b>Interpretation.</b> Below self-resonance the device is inductive; above it the capacitive path can dominate.</p><p><b>Verification.</b> Check dimensions, conductor boundaries, frequency scaling, passivity, and an experimentally accessible limit.</p><p><b>Extension.</b> Adding turns can increase inductance and capacitance together, so usable bandwidth need not improve.</p>",
    "heading": "Worked Example 3 - Inductor self-resonance",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A packaged capacitor has capacitance and effective series inductance.</p><p><b>Plan.</b> Add the ideal capacitive and inductive series reactances.</p><p><b>Solution.</b> Set <i>ω L<sub>s</sub>-1/(ω C)=0</i>. The first self-resonance is <i>ω<sub>sr</sub>=1/√(L<sub>s</sub>C)</i>.</p><p><b>Interpretation.</b> The first self-resonance is <i>ω<sub>sr</sub>=1/√(L<sub>s</sub>C)</i>.</p><p><b>Verification.</b> Check dimensions, conductor boundaries, frequency scaling, passivity, and an experimentally accessible limit.</p><p><b>Extension.</b> Reducing loop inductance raises self-resonant frequency.</p>",
    "heading": "Worked Example 4 - Capacitor series resonance",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> The measured impedance includes a test fixture with known open and short responses.</p><p><b>Plan.</b> Separate fixture parasitics from the device under test before interpreting a resonance.</p><p><b>Solution.</b> Use a calibrated port model or network transformation to move the reference plane to the component terminals. A resonance that moves strongly with fixture geometry is not solely an intrinsic device property.</p><p><b>Interpretation.</b> A resonance that moves strongly with fixture geometry is not solely an intrinsic device property.</p><p><b>Verification.</b> Check dimensions, conductor boundaries, frequency scaling, passivity, and an experimentally accessible limit.</p><p><b>Extension.</b> Repeat with two fixtures to test whether de-embedding is robust.</p>",
    "heading": "Worked Example 5 - Fixture de-embedding",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A wide capacitor plate has a dimension that is not negligible compared with wavelength.</p><p><b>Plan.</b> Compare the one-way field travel time with the signal period.</p><p><b>Solution.</b> Estimate phase variation as angular frequency times distance divided by wave speed. A single voltage assigned to the whole plate fails when that phase is appreciable.</p><p><b>Interpretation.</b> A single voltage assigned to the whole plate fails when that phase is appreciable.</p><p><b>Verification.</b> Check dimensions, conductor boundaries, frequency scaling, passivity, and an experimentally accessible limit.</p><p><b>Extension.</b> Halving plate size or frequency improves the lumped approximation.</p>",
    "heading": "Worked Example 6 - Plate propagation time",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two conducting plates with side length comparable to half wavelength support a standing pattern.</p><p><b>Plan.</b> Use conductor boundary conditions and a half-wave fit along the large dimension.</p><p><b>Solution.</b> Set the tangential field node condition at opposite edges and solve for the first spatial harmonic. The structure behaves as a distributed resonator rather than a pure capacitor.</p><p><b>Interpretation.</b> The structure behaves as a distributed resonator rather than a pure capacitor.</p><p><b>Verification.</b> Check dimensions, conductor boundaries, frequency scaling, passivity, and an experimentally accessible limit.</p><p><b>Extension.</b> Changing dielectric permittivity lowers wave speed and resonant frequency.</p>",
    "heading": "Worked Example 7 - Parallel-plate cavity scale",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A field stands between two perfect conducting planes separated by distance <i>d</i>.</p><p><b>Plan.</b> Superpose counterpropagating waves and impose tangential electric-field nodes.</p><p><b>Solution.</b> Require <i>k d=mπ</i> and use <i>ω=ck</i>. The allowed angular frequencies are <i>ω<sub>m</sub>=mπ c/d</i> for positive integers.</p><p><b>Interpretation.</b> The allowed angular frequencies are <i>ω<sub>m</sub>=mπ c/d</i> for positive integers.</p><p><b>Verification.</b> Check dimensions, conductor boundaries, frequency scaling, passivity, and an experimentally accessible limit.</p><p><b>Extension.</b> Doubling separation halves every resonance.</p>",
    "heading": "Worked Example 8 - One-dimensional cavity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A rectangular cavity has dimensions <i>a,b,d</i> and a specified valid mode triple.</p><p><b>Plan.</b> Add squared quantized wave-number components.</p><p><b>Solution.</b> Use <i>k<sub>x</sub>=mπ/a</i>, <i>k<sub>y</sub>=nπ/b</i>, <i>k<sub>z</sub>=pπ/d</i>, and <i>ω=ck</i>. Each dimension contributes in quadrature to the frequency.</p><p><b>Interpretation.</b> Each dimension contributes in quadrature to the frequency.</p><p><b>Verification.</b> Check dimensions, conductor boundaries, frequency scaling, passivity, and an experimentally accessible limit.</p><p><b>Extension.</b> Uniformly scaling all dimensions by three divides frequency by three.</p>",
    "heading": "Worked Example 9 - Rectangular frequency",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A proposed mode has nonzero tangential electric field on a perfect conducting wall.</p><p><b>Plan.</b> Apply the local conductor boundary before accepting the wave-equation solution.</p><p><b>Solution.</b> Evaluate the field component tangent to every wall, not only its magnitude at one point. The proposed pattern is invalid even if it solves the interior scalar wave equation.</p><p><b>Interpretation.</b> The proposed pattern is invalid even if it solves the interior scalar wave equation.</p><p><b>Verification.</b> Check dimensions, conductor boundaries, frequency scaling, passivity, and an experimentally accessible limit.</p><p><b>Extension.</b> A surface charge can support normal electric field, so that component need not vanish.</p>",
    "heading": "Worked Example 10 - Boundary-condition rejection",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A guessed vector field satisfies a scalar Helmholtz equation but has nonzero divergence in the empty cavity.</p><p><b>Plan.</b> Use Gauss's law in the source-free interior.</p><p><b>Solution.</b> Compute ∇ <i>·</i> <b><i>E</i></b> and require it to vanish. The field is not a source-free electromagnetic cavity mode as written.</p><p><b>Interpretation.</b> The field is not a source-free electromagnetic cavity mode as written.</p><p><b>Verification.</b> Check dimensions, conductor boundaries, frequency scaling, passivity, and an experimentally accessible limit.</p><p><b>Extension.</b> Additional components can sometimes restore the divergence and curl relations.</p>",
    "heading": "Worked Example 11 - Divergence audit",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A cubic cavity has two index permutations with the same squared index sum.</p><p><b>Plan.</b> Use geometric symmetry and the eigenfrequency formula.</p><p><b>Solution.</b> Permuting equal side lengths leaves the sum of squared wave-number components unchanged. Distinct spatial patterns can share the same ideal resonant frequency.</p><p><b>Interpretation.</b> Distinct spatial patterns can share the same ideal resonant frequency.</p><p><b>Verification.</b> Check dimensions, conductor boundaries, frequency scaling, passivity, and an experimentally accessible limit.</p><p><b>Extension.</b> A small asymmetric wall displacement generally splits the degeneracy.</p>",
    "heading": "Worked Example 12 - Mode degeneracy",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two nondegenerate ideal cavity modes are superposed.</p><p><b>Plan.</b> Use the self-adjoint Maxwell eigenproblem and its energy inner product.</p><p><b>Solution.</b> Multiply the mode equations crosswise, integrate, and apply conductor boundary terms. Distinct modes are orthogonal and their ideal energies add without a cross term after proper normalization.</p><p><b>Interpretation.</b> Distinct modes are orthogonal and their ideal energies add without a cross term after proper normalization.</p><p><b>Verification.</b> Check dimensions, conductor boundaries, frequency scaling, passivity, and an experimentally accessible limit.</p><p><b>Extension.</b> Loss or strong port coupling can make simple orthogonality approximate.</p>",
    "heading": "Worked Example 13 - Mode orthogonality",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An ideal cavity mode begins with maximum electric field and zero magnetic field.</p><p><b>Plan.</b> Use Maxwell evolution and total energy conservation.</p><p><b>Solution.</b> Faraday induction builds magnetic field as electric field falls; one quarter period later magnetic energy is maximal. Electric and magnetic energies alternate while their sum stays fixed.</p><p><b>Interpretation.</b> Electric and magnetic energies alternate while their sum stays fixed.</p><p><b>Verification.</b> Check dimensions, conductor boundaries, frequency scaling, passivity, and an experimentally accessible limit.</p><p><b>Extension.</b> Weak wall loss makes the total envelope decay slowly.</p>",
    "heading": "Worked Example 14 - Electric-magnetic exchange",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why can a resistor look inductive at high frequency?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Its leads and current path store magnetic energy, giving a positive reactive terminal voltage.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does capacitor self-resonance mean physically?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Electric and magnetic storage cancel in terminal reactance while internal fields can remain large.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is a cavity a resonator without a discrete coil?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Its distributed electric and magnetic fields exchange energy under reflecting boundary conditions.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does a scalar standing wave that vanishes on walls automatically define a Maxwell mode?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The full vector field must also satisfy divergence, curl, and all conductor boundary conditions.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does mode degeneracy mean?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Different field patterns share one ideal eigenfrequency, usually because of symmetry.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is high Q associated with narrow bandwidth?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Weak fractional energy loss per cycle gives long memory and a sharply frequency-selective response.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why do amplitude and energy ringdown times differ?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Stored energy is proportional to squared field amplitude.</p>"
   },
   {
    "body": "<p><b>Question.</b> What makes an equivalent LC description useful but limited?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> It reproduces one mode's oscillator equation and port behavior, not the full spatial field or every mode.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 25,
  "groups": [
   {
    "body": "<p>A real component is not its schematic symbol at every frequency. Parasitics are geometric field storage, not arbitrary corrections. A capacitor above self-resonance need not remain capacitive, and zero terminal reactance does not mean zero internal energy. A cavity mode must satisfy all vector Maxwell equations and every boundary, not merely a scalar sine condition. Not every integer triple belongs to every polarization family. Frequency does not uniquely identify a degenerate pattern. Quality factor is stored energy divided by loss per radian, not peak height alone; loaded and unloaded Q differ, and energy decays twice as fast in the exponent as field amplitude.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Finite geometry gives every circuit element resistance, electric storage, magnetic storage, propagation, and sometimes radiation. A practical capacitor first behaves capacitively, then reaches an LC self-resonance, and later requires a distributed field model. Conducting walls create cavity standing waves by forcing tangential electric field to vanish. Separation of variables quantizes wave-number components, while Maxwell constraints select valid vector modes and their degeneracies. One isolated mode behaves like a damped LC oscillator: electric and magnetic energies exchange, loss produces exponential ringdown, and high Q produces narrow bandwidth. Couplers, probes, materials, and wall conductivity turn these ideas into measurable resonance spectra.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">Z_\\mathrm{real}(\\omega )=R_\\mathrm{loss}(\\omega )+iX(\\omega ),\\quad\\delta =\\sqrt{\\frac2{\\mu \\sigma \\omega }}</span>",
    "heading": "23-1 Real circuit elements"
   },
   {
    "body": "<span class=\"fl-display\">Z(\\omega )\\simeq R_s+i\\omega  L_s+\\frac1{i\\omega  C},\\quad\\omega _\\mathrm{sr}\\simeq\\frac1{\\sqrt{L_sC}}</span>",
    "heading": "23-2 A capacitor at high frequencies"
   },
   {
    "body": "<span class=\"fl-display\">\\nabla ^2\\mathbf E-\\frac1{c^2}\\frac{\\partial ^2\\mathbf E}{\\partial t^2}=\\mathbf 0,\\quad\\mathbf E_\\mathrm{tangent}=\\mathbf 0\\quad\\text{at a perfect conductor}</span>",
    "heading": "23-3 A resonant cavity"
   },
   {
    "body": "<span class=\"fl-display\">\\omega _{mnp}=c\\sqrt{\\left(\\frac{m\\pi}a\\right)^2+\\left(\\frac{n\\pi}b\\right)^2+\\left(\\frac{p\\pi}d\\right)^2}</span>",
    "heading": "23-4 Cavity modes"
   },
   {
    "body": "<span class=\"fl-display\">Q=\\frac{\\omega_0  U}{P_\\mathrm{loss}},\\quad\\Delta\\omega \\simeq\\frac{\\omega_0 }Q,\\quad U(t)=U_0e^{-\\omega_0  t/Q}</span>",
    "heading": "23-5 Cavities and resonant circuits"
   },
   {
    "body": "<ul><li><b>parasitic element.</b> Unintended but physical electric storage, magnetic storage, or loss associated with component geometry.</li><li><b>skin depth.</b> The characteristic penetration distance of an alternating field into a conductor.</li><li><b>self-resonance.</b> A frequency where a component's electric and magnetic terminal reactances cancel.</li><li><b>distributed model.</b> A description in which voltage, current, or fields vary significantly with position.</li><li><b>perfect conductor.</b> An ideal boundary with zero tangential electric field.</li><li><b>cavity resonator.</b> A bounded region that supports discrete standing electromagnetic fields.</li><li><b>mode.</b> A complete spatial field eigenpattern with a corresponding frequency.</li><li><b>mode index.</b> An integer counting spatial variation along a coordinate.</li><li><b>TE mode.</b> A mode with no electric-field component along the chosen classification axis.</li><li><b>TM mode.</b> A mode with no magnetic-field component along the chosen classification axis.</li><li><b>degeneracy.</b> Equality of eigenfrequency for distinct field patterns.</li><li><b>orthogonality.</b> Vanishing modal overlap under the appropriate energy inner product.</li><li><b>quality factor.</b> Angular frequency times stored energy divided by average loss power.</li><li><b>ringdown.</b> Free decay of stored mode energy after the drive is removed.</li><li><b>loaded Q.</b> Quality factor including internal loss and energy extracted through external ports.</li><li><b>electric antinode.</b> A location where a mode's electric-field amplitude is locally large.</li><li><b>equivalent resonant circuit.</b> A lumped oscillator model of one normalized cavity mode at a specified port.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
