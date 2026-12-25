Feynman.add('2-24', 'lessons', [
 {
  "id": "1",
  "title": "The transmission line",
  "page": 3,
  "groups": [
   {
    "body": "<p>How does a circuit become a wave system when voltage and current vary along its length? A short segment of two-conductor line stores electric energy in a distributed capacitance and magnetic energy in a distributed inductance. Applying Kirchhoff's laws locally and taking the segment length toward zero gives coupled differential equations and waves with a characteristic impedance.</p>"
   },
   {
    "body": "<p>Use a uniform, lossless two-conductor line along coordinate <i>z</i>, with inductance per length <i>L'</i> and capacitance per length <i>C'</i>. Voltage <i>V(z,t)</i> is the conductor potential difference, and current <i>I(z,t)</i> has a chosen positive direction. The transverse dimensions are small compared with wavelength so one TEM-like line mode dominates, but the line length need not be small.</p><span class=\"fl-display\">\\frac{\\partial V}{\\partial z}=-L'\\frac{\\partial I}{\\partial t},\\quad\\frac{\\partial I}{\\partial z}=-C'\\frac{\\partial V}{\\partial t},\\quad Z_0=\\sqrt{\\frac{L'}{C'}}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Write the voltage drop across the series inductance of a segment and the current difference charging its shunt capacitance. Divide by segment length and take the differential limit. Differentiating one equation and substituting the other produces wave equations with speed <i>v=1/√(L'C')</i>. For a forward wave, the coupled first-order equations fix the ratio <i>V/I=Z<sub>0</sub></i>; for a backward wave the reference-current sign reverses.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Characteristic impedance is a property of a traveling field pattern, not necessarily a local resistor. A semi-infinite lossless line can accept positive average power because energy travels away indefinitely. A finite line returns energy from an unmatched termination. Voltage and current are circuit summaries of the transverse electric and magnetic fields and therefore have propagation delay.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The product of inductance per length and capacitance per length has units of inverse speed squared. Their ratio has units of resistance squared. A load equal to characteristic impedance gives no reflected wave in the ideal model. In the short-line, low-frequency limit, expanding the delay recovers familiar lumped capacitance and inductance.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The simple model omits conductor resistance, dielectric conductance, radiation, dispersion, and higher transverse modes. A general lossy line uses complex propagation constant and characteristic impedance. When the transverse dimensions are not small enough for a single potential difference to describe the field, a full waveguide-mode treatment is required.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Characteristic impedance is not the direct-current resistance from end to end. An open lossless line can have finite instantaneous current and voltage during a reflection even though its terminal current is zero. Kirchhoff's laws have not failed; they became local differential laws rather than one equation for the entire long structure.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Coaxial cables, paired conductors, printed traces, and pulses all require line reasoning when delay matters. Matching, termination, time-domain reflectometry, and impedance transforms follow from decomposing the solution into forward and backward waves.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-24T-05-14.webp\" alt=\"Transmission Line · distributed voltage and current propagate together\"></button><figcaption>Distributed inductance and capacitance turn local voltage-current laws into traveling waves.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "2",
  "title": "The rectangular waveguide",
  "page": 5,
  "groups": [
   {
    "body": "<p>Can a hollow conducting pipe carry electromagnetic energy even though it has no second inner conductor and therefore no ordinary TEM voltage? Yes. The fields form transverse standing patterns that satisfy conducting-wall boundaries while their phase advances along the guide. Each allowed pattern is a mode with its own cutoff and dispersion.</p>"
   },
   {
    "body": "<p>Take a perfectly conducting rectangular guide with broad dimension <i>a</i> along <i>x</i>, narrow dimension <i>b</i> along <i>y</i>, and propagation along <i>z</i>. The interior is vacuum. Seek fields proportional to <i>e<sup>i(β z-ω t)</sup></i>. Tangential electric field vanishes at every wall, and source-free Maxwell equations relate longitudinal and transverse components.</p><span class=\"fl-display\">k^2=\\frac{\\omega ^2}{c^2}=\\beta ^2+k_c^2,\\quad k_c^2=\\left(\\frac{m\\pi}a\\right)^2+\\left(\\frac{n\\pi}b\\right)^2</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Separate the dependence along the guide from the transverse coordinates. The transverse Helmholtz equation and wall conditions quantize the transverse wave number. Maxwell's curl equations reconstruct all field components from a suitable longitudinal component. For the dominant TE10 mode, one half-wave variation fits across the broad dimension, no variation is required across the narrow dimension, and magnetic field has a longitudinal component while electric field does not.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The guide walls continually redirect the field so that transverse standing structure and axial traveling phase coexist. Surface charges and currents on the metal enforce the boundary. Energy travels along the guide through the axial component of the Poynting vector. Unlike a two-conductor TEM line, a simply connected hollow guide has a nonzero lowest cutoff.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Every tangential electric component must vanish at each wall. The transverse index factor must have the correct sine or cosine parity for the selected TE or TM family. Uniformly scaling the cross-section changes cutoff inversely, while changing only guide length does not change the infinite-guide cutoff.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Finite conductivity causes attenuation and field penetration. Bends, ports, seams, and dielectric filling perturb the ideal pattern. Near cutoff, loss and discontinuities can be especially important. At sufficiently high frequency several modes propagate, so a single-mode description can fail.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A hollow guide is not a giant wire carrying a scalar current down its empty center. Nor is TE10 a free-space plane wave squeezed unchanged into a box. Its longitudinal magnetic field, wall currents, transverse standing variation, cutoff, and dispersion are essential parts of the solution.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Rectangular guides carry microwave power with low dielectric loss, feed antennas and accelerators, and form filters through controlled discontinuities. Selecting a cross-section begins with the desired dominant-mode cutoff and a safe distance from the next-mode cutoff.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-24T-07-13.webp\" alt=\"Rectangular Waveguide · wall boundary conditions quantize transverse structure\"></button><figcaption>The dominant rectangular-guide field satisfies conducting walls while phase advances axially.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "3",
  "title": "The cutoff frequency",
  "page": 7,
  "groups": [
   {
    "body": "<p>Why does a hollow guide refuse to transmit a mode below a definite frequency? The transverse boundary consumes a fixed part of the total wave-number budget. Only when the free-space wave number exceeds the transverse eigenvalue can the remaining axial propagation constant be real. Below that point the field is evanescent rather than a power-carrying traveling mode.</p>"
   },
   {
    "body": "<p>For a selected mode with transverse eigenvalue <i>k<sub>c</sub></i>, define cutoff angular frequency <i>ω<sub>c</sub>=ck<sub>c</sub></i>. In a uniform ideal guide the axial constant is <i>β=√(ω<sup>2</sup>/c<sup>2</sup>-k<sub>c</sub><sup>2</sup>)</i>. Choose the branch that carries or decays energy away from a source. At exact cutoff the ideal axial wavelength diverges.</p><span class=\"fl-display\">\\omega _c=ck_c,\\quad\\beta =\\sqrt{\\frac{\\omega ^2}{c^2}-k_c^2}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Insert the separated spatial dependence into the wave equation. The total squared wave number equals the sum of transverse and axial squared components. Above cutoff, the difference is positive and axial phase oscillates. Below cutoff, write <i>β=iα</i>; the field changes exponentially with distance rather than carrying steady power through an infinite uniform guide. For TE10, <i>k<sub>c</sub>=π/a</i> and ordinary cutoff frequency is <i>c/(2a)</i>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Cutoff is geometric dispersion. The field can penetrate a finite distance below cutoff and can mediate tunneling or reactive coupling through a short section, but it does not become an ordinary propagating mode in an infinite uniform guide. Different mode indices have different cutoffs, enabling a single-mode band.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>At very high frequency, axial constant approaches the free-space wave number. At cutoff it approaches zero. Increasing the broad dimension lowers TE10 cutoff. Below cutoff the attenuation constant has units of inverse length, and an evanescent amplitude must decay away from a passive excitation rather than grow without a source.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Loss makes propagation constants complex even above cutoff and can blur the simple threshold in a finite measured device. Dielectric filling replaces <i>c</i> by material wave speed if dispersion is negligible. A discontinuity can couple evanescent and propagating modes, so local below-cutoff fields are common near joints.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Below cutoff does not mean the field is identically zero at the entrance, and above cutoff does not guarantee good transmission through arbitrary plumbing. Cutoff is mode-specific: a frequency below one higher mode's cutoff may still propagate in the dominant mode.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Waveguide size acts as a high-pass selector. Below-cutoff sections form attenuators and reactive irises; mode-selective apertures and filters exploit the different decay constants. Design must compare operating frequency with the cutoffs of all modes, not only TE10.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-24T-09-12.webp\" alt=\"Cutoff Dispersion · cutoff below cutoff the axial propagation constant is imaginary\"></button><figcaption>Axial propagation constant becomes real only above the mode-specific cutoff.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "4",
  "title": "The speed of the guided waves",
  "page": 9,
  "groups": [
   {
    "body": "<p>What moves faster than light in a guide, and what does not? The axial phase of a monochromatic pattern has phase velocity greater than <i>c</i>, while a narrowband envelope, energy, and information move with group velocity below <i>c</i>. Their product equals <i>c<sup>2</sup></i> in an empty ideal guide because transverse wave number remains fixed for one mode.</p>"
   },
   {
    "body": "<p>Use the modal dispersion relation <i>ω<sup>2</sup>=c<sup>2</sup>(β<sup>2</sup>+k<sub>c</sub><sup>2</sup>)</i>. Define axial phase velocity <i>v<sub>p</sub>=ω/β</i> and group velocity <i>v<sub>g</sub>=dω/dβ</i>. The group interpretation assumes a narrow band within one mode and away from abrupt features where loss or mode conversion dominates.</p><span class=\"fl-display\">v_p=\\frac\\omega \\beta &gt;c,\\quad v_g=\\frac{d\\omega }{d\\beta }=\\frac{c^2\\beta }\\omega &lt;c,\\quad v_pv_g=c^2</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Differentiate the dispersion relation at fixed transverse eigenvalue. The derivative gives group speed. Since the total wave number exceeds its axial component, dividing angular frequency by axial component gives phase speed greater than the vacuum wave speed. Multiplying the two expressions cancels frequency and propagation constant. Near cutoff the axial constant tends to zero, making phase velocity diverge while group velocity tends to zero.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A phase crest is not a material object or a unique signal marker. A pulse requires a range of frequencies whose interference envelope moves at group velocity under the stated approximation. The superluminal phase speed therefore cannot transmit a message faster than light. Slow group motion near cutoff corresponds to energy taking a strongly zigzagging path in the plane-wave picture.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Far above cutoff, phase and group velocities both approach <i>c</i> from opposite sides. Near cutoff their limits are infinity and zero while their product remains <i>c<sup>2</sup></i>. A measured group delay over length must increase near cutoff. Energy velocity computed from power flow divided by stored energy per length agrees with group velocity in the lossless guide.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>In absorbing or strongly dispersive systems, group velocity can cease to be a simple energy or front velocity. Broad pulses reshape, and causal signal fronts still obey relativistic constraints. The product rule is specific to an ideal empty uniform guide mode with frequency-independent transverse eigenvalue.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>No contradiction with relativity follows from phase velocity greater than <i>c</i>. Multiplying guide wavelength by frequency gives phase velocity, not necessarily signal speed. Group velocity is not obtained by simply dividing distance between adjacent standing-wave maxima by the time for a phase shift unless the measurement tracks an envelope or modulation.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Group delay matters for pulse timing, radar, accelerators, and dispersive microwave networks. Phase velocity matters for phase matching, especially when synchronizing a field pattern to charged particles. Structures can be periodically loaded to change phase velocity while controlling group velocity and power flow.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-24T-11-14.webp\" alt=\"Phase Group Velocity · phase · group · phase can exceed c while signal and energy remain subluminal\"></button><figcaption>Phase and group velocities separate near cutoff yet obey their ideal product relation.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "5",
  "title": "Observing guided waves",
  "page": 11,
  "groups": [
   {
    "body": "<p>How can an invisible guide mode be measured without confusing field pattern, reflection, and instrument loading? Small electric or magnetic probes sample a selected local component. A movable probe reveals guide wavelength and standing-wave ratio, while phase-sensitive measurements separate forward and reflected waves. The probe itself must remain a controlled perturbation.</p>"
   },
   {
    "body": "<p>Let a single propagating mode have forward amplitude <i>A</i> and reflected amplitude <i>Γ A</i>. Along the guide a sampled field component is proportional to <i>e<sup>−iβ z</sup>+Γ e<sup>iβ z</sup></i>. A weak, oriented probe couples to that component. Consecutive standing-wave maxima are separated by one half of the guide wavelength <i>λ<sub>g</sub>=2π/β</i>.</p><span class=\"fl-display\">\\Gamma=\\frac{Z_L-Z_g}{Z_L+Z_g},\\quad\\mathrm{SWR}=\\frac{1+|\\Gamma|}{1-|\\Gamma|}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>At a termination, continuity of the relevant modal voltage and current defines a guide impedance <i>Z<sub>g</sub></i> and yields the same algebraic reflection coefficient as a transmission line. Superpose forward and backward spatial factors. Their interference creates maxima and minima. Taking the ratio of maximum to minimum field magnitude produces the standing-wave ratio. Phase of the reflection coefficient shifts the node positions.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A standing pattern is evidence of counterpropagating components, not proof that no net energy flows. When the reflected amplitude is smaller, the difference in forward and backward powers is positive. A matched termination removes the ideal reflection and leaves a traveling pattern with uniform sampled magnitude, though its phase still advances.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>For a matched load, reflection coefficient is zero and standing-wave ratio is one. For an ideal open or short line analog, reflection magnitude is one and a complete node appears in the appropriate component. Maxima spacing yields half the guide wavelength, which exceeds free-space wavelength above cutoff.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The scalar reflection formula assumes one mode and a defined modal impedance. A discontinuity can excite higher propagating or evanescent modes. Strong probes, large slots, imperfect calibration, and detector nonlinearity distort the pattern. Near a node, noise can make ratio estimates unstable.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A probe reading zero does not prove the entire electromagnetic field or power is zero; it may sample a node, the wrong component, or the wrong orientation. A standing wave does not necessarily imply equal forward and backward power unless minima go to zero.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Slotted-line measurements, vector network analyzers, directional couplers, bead-pull mapping, and field probes determine guide wavelength, reflection, impedance, and mode content. Calibration defines the measurement reference plane so a connector or adapter is not mistaken for the device under test.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-24T-13-14.webp\" alt=\"Standing Wave Probe · slots, probes, bends, and terminations reveal the guided field\"></button><figcaption>A movable probe samples maxima and minima from forward-reflected interference.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "6",
  "title": "Waveguide plumbing",
  "page": 13,
  "groups": [
   {
    "body": "<p>How are bends, twists, tapers, windows, irises, junctions, and loads assembled without losing power to reflection or unwanted modes? Each discontinuity must rearrange surface currents and fields. Smooth geometry can transform a mode gradually, whereas an abrupt change stores reactive energy and launches reflected, evanescent, or higher-order modes.</p>"
   },
   {
    "body": "<p>Treat a uniform input guide connected to another structure through a finite transition. Expand fields on each side in the complete local mode set, including evanescent modes near the junction. Enforce tangential field continuity across apertures and conductor conditions on metal. For a slowly varying single-mode taper, an adiabatic approximation suppresses mode conversion.</p><span class=\"fl-display\">P_\\mathrm{in}=P_\\mathrm{out}+P_\\mathrm{reflected}+P_\\mathrm{loss}\\quad\\text{steady state}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Poynting's theorem over a volume enclosing the fitting gives the power balance. Mode matching expresses the fields as sums whose amplitudes are chosen to satisfy interface conditions. An iris can behave like a shunt susceptance because its nearby evanescent fields store energy. A quarter-wave transformer or multi-step taper arranges reflections from different interfaces to cancel at a design frequency.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Plumbing is field engineering, not merely making the metal interior continuous. A bend that preserves the dominant mode in one plane may couple strongly in another. A twist rotates polarization over distance. A matched absorber must accept energy and dissipate it without sending a coherent wave back toward the source.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>For a lossless fitting, incident modal power must equal transmitted plus reflected propagating power. Reciprocity provides another check for passive linear structures. Making a taper longer and smoother should reduce reflection over an appropriate band. Fields near a sharp step may be large even if far-field reflection is small.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Adiabatic intuition fails near modal degeneracy or cutoff, where propagation constants approach one another or zero. Manufacturing tolerances, surface roughness, gaps, and material loss matter at short wavelengths. A scalar impedance transformer cannot describe substantial multi-mode conversion.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A right-angle metal pipe is not automatically a perfect microwave bend. Matching at one frequency does not ensure broad bandwidth. Evanescent modes carry no net power far from a uniform junction but are indispensable for satisfying local boundary conditions and storing reactive energy.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Waveguide components implement filters, power dividers, couplers, polarizers, transitions, phase shifters, and terminations. Design combines mode charts, equivalent circuits, full-wave simulation, and calibrated scattering measurements.</p>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "7",
  "title": "Waveguide modes",
  "page": 14,
  "groups": [
   {
    "body": "<p>How do multiple allowed patterns coexist, and when may one safely speak of the mode? TE and TM families are classified by which longitudinal field component vanishes. Each transverse index pair has its own cutoff, impedance, symmetry, loss, and coupling. Orthogonality lets ideal modes carry independent amplitudes in a uniform guide.</p>"
   },
   {
    "body": "<p>In a rectangular guide, TE modes have <i>E<sub>z</sub>=0</i> and a nonzero longitudinal magnetic field; TM modes have <i>B<sub>z</sub>=0</i> and a nonzero longitudinal electric field. Indices <i>m,n</i> count transverse variation. TE modes allow one index to vanish but not both; rectangular-guide TM modes require both indices nonzero. The guide is uniform and perfectly conducting.</p><span class=\"fl-display\">\\omega _{c,mn}=c\\sqrt{\\left(\\frac{m\\pi}a\\right)^2+\\left(\\frac{n\\pi}b\\right)^2}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Choose the longitudinal field component and solve its transverse Helmholtz equation with the appropriate derivative or value boundary condition. Maxwell curl equations reconstruct transverse fields and determine modal impedance. The eigenfunctions are orthogonal across the guide cross-section, so a source excites each in proportion to overlap. A frequency above several cutoffs admits a superposition of propagating modes with different axial constants.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The TE10 mode has the lowest cutoff when the broad side exceeds the narrow side. Operating between its cutoff and the next cutoff gives a useful single-mode band, but discontinuities still create local evanescent modes. Higher modes cause distinct phase delays and field patterns, leading to pulse distortion and hot spots if unintentionally excited.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The TE00 label produces no physical wave in a simply connected hollow guide. TM modes cannot use a zero index in the rectangular case because the required longitudinal electric field would become trivial. A source or probe placed on a symmetry node cannot couple to an odd or even mode forbidden by overlap.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Finite conductivity makes modes attenuate differently. Dielectric loading can hybridize modes and alter classification. Nonuniform guides couple modes even when they are orthogonal locally. Close to cutoff, a small geometric or material change strongly changes the propagation constant.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Mode is not another word for frequency alone. Two modes at the same frequency can have different indices and propagation constants. A guide operating above the dominant cutoff is not automatically single-mode; the operating frequency must also lie below every competing-mode cutoff that can be excited.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Mode control determines power capacity, polarization purity, accelerator field symmetry, and measurement accuracy. Launchers and tapers are placed and oriented to maximize overlap with a desired mode and minimize overlap with competitors.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-24T-16-14.webp\" alt=\"Waveguide Modes · wall boundary conditions quantize transverse structure\"></button><figcaption>TE and TM patterns have distinct transverse indices, cutoffs, and probe overlaps.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "8",
  "title": "Another way of looking at the guided waves",
  "page": 16,
  "groups": [
   {
    "body": "<p>Can cutoff and the unusual velocities be understood without beginning from separated differential equations? A guide mode can be pictured as a superposition of plane waves bouncing obliquely between walls. Their transverse wave-vector components interfere to satisfy the standing boundary, while their common axial component produces propagation.</p>"
   },
   {
    "body": "<p>Let a vacuum plane-wave component have magnitude <i>k=ω/c</i>, axial component <i>k<sub>z</sub>=β=kcosθ</i>, and fixed transverse component <i>k<sub>c</sub>=ksinθ</i>. Reflected components reverse transverse direction while retaining axial phase. Their superposition supplies the required wall nodes. The ray picture is interpretive and exact only for suitable mode decompositions.</p><span class=\"fl-display\">v_p=\\frac c{\\cos \\theta },\\quad v_g=c\\cos \\theta ,\\quad k_c=k\\sin \\theta</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Each constituent plane wave moves at <i>c</i> along an oblique path. The intersection of equal-phase fronts with the guide axis advances faster than <i>c</i> because it is a geometric sweep, giving axial phase speed <i>c/cosθ</i>. Energy advances only by the axial projection of its velocity, <i>ccosθ</i>. As frequency approaches cutoff, the wave vector becomes almost transverse, so axial energy progress vanishes and axial phase speed diverges.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The picture unifies geometry, cutoff, dispersion, and the product of phase and group velocities. A fixed transverse standing pattern requires a minimum total wave number. Above cutoff, extra wave number contributes to axial phase. The zigzag path makes group delay longer than straight free-space travel while allowing phase intersections to sweep rapidly.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>For small bounce angle, both velocities approach <i>c</i>. As angle approaches one quarter turn, axial group speed approaches zero. The trigonometric components reproduce the quadratic dispersion relation. The interpretation must agree with Poynting-vector power flow and not imply superluminal information.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>A literal ray path can mislead near features smaller than wavelength, in evanescent regions, or for complex multi-mode fields. Loss and dielectric dispersion alter the simple component speeds. The rigorous mode solution remains authoritative; the plane-wave construction is a complementary mental model.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Individual photons or energy packets should not be imagined as classical balls making perfectly specular bounces that locate them at every moment. The picture represents wave-vector components. The superluminal phase intersection is not a faster-than-light object.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The oblique-wave view helps choose dimensions, explain guide wavelength, estimate group delay, and understand why periodic loading can slow phase fronts for particle acceleration. It also makes the analogy between waveguide cutoff and a fixed transverse momentum transparent.</p>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 18,
  "groups": [
   {
    "body": "<p><b>Problem.</b> A differential segment of lossless two-conductor line has distributed inductance and capacitance.</p><p><b>Plan.</b> Apply voltage and current conservation to the infinitesimal segment.</p><p><b>Solution.</b> Use <i>∂<sub>z</sub>V=-L'∂<sub>t</sub>I</i> and <i>∂<sub>z</sub>I=-C'∂<sub>t</sub>V</i>, then differentiate and substitute. Both variables satisfy waves with speed <i>1/√(L'C')</i>.</p><p><b>Interpretation.</b> Both variables satisfy waves with speed <i>1/√(L'C')</i>.</p><p><b>Verification.</b> Check wall conditions, units, the cutoff limit, the high-frequency limit, and power conservation.</p><p><b>Extension.</b> Adding small series resistance and shunt conductance makes the propagation constant complex.</p>",
    "heading": "Worked Example 1 - Telegrapher equations",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A forward sinusoidal wave travels on a uniform lossless line.</p><p><b>Plan.</b> Insert a traveling-wave form into either first-order line equation.</p><p><b>Solution.</b> Relate amplitudes to obtain <i>V<sup>+</sup>/I<sup>+</sup>=√(L'/C')</i>. The characteristic impedance is real even though the line contains no local resistor.</p><p><b>Interpretation.</b> The characteristic impedance is real even though the line contains no local resistor.</p><p><b>Verification.</b> Check wall conditions, units, the cutoff limit, the high-frequency limit, and power conservation.</p><p><b>Extension.</b> For a backward wave, the current reference introduces the opposite sign.</p>",
    "heading": "Worked Example 2 - Characteristic impedance",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A line is terminated in its characteristic impedance.</p><p><b>Plan.</b> Enforce terminal voltage-current ratio using forward and reflected components.</p><p><b>Solution.</b> Solving <i>V/I=Z<sub>0</sub></i> gives reflection coefficient zero. All incident power enters the load and no standing-wave modulation appears.</p><p><b>Interpretation.</b> All incident power enters the load and no standing-wave modulation appears.</p><p><b>Verification.</b> Check wall conditions, units, the cutoff limit, the high-frequency limit, and power conservation.</p><p><b>Extension.</b> A small load error produces a small reflection whose phase depends on the error sign.</p>",
    "heading": "Worked Example 3 - Matched termination",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A voltage pulse reaches an ideal open circuit.</p><p><b>Plan.</b> Terminal current must vanish, requiring a reflected current that cancels incident current.</p><p><b>Solution.</b> Use equal reflected voltage and opposite reflected current at the open. Voltage reflection coefficient is plus one and terminal voltage doubles during overlap.</p><p><b>Interpretation.</b> Voltage reflection coefficient is plus one and terminal voltage doubles during overlap.</p><p><b>Verification.</b> Check wall conditions, units, the cutoff limit, the high-frequency limit, and power conservation.</p><p><b>Extension.</b> At an ideal short, voltage reflection coefficient is minus one.</p>",
    "heading": "Worked Example 4 - Open-line pulse",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A vacuum rectangular guide has broad width <i>a</i>.</p><p><b>Plan.</b> Fit one half-wave of transverse variation across the broad wall separation.</p><p><b>Solution.</b> Use <i>k<sub>c</sub>=π/a</i> and <i>ω<sub>c</sub>=ck<sub>c</sub></i>. The ordinary cutoff frequency is <i>f<sub>c</sub>=c/(2a)</i>.</p><p><b>Interpretation.</b> The ordinary cutoff frequency is <i>f<sub>c</sub>=c/(2a)</i>.</p><p><b>Verification.</b> Check wall conditions, units, the cutoff limit, the high-frequency limit, and power conservation.</p><p><b>Extension.</b> Doubling broad width halves cutoff.</p>",
    "heading": "Worked Example 5 - TE10 cutoff",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A selected guide mode is driven at angular frequency greater than cutoff.</p><p><b>Plan.</b> Subtract the fixed transverse wave-number square from the total square.</p><p><b>Solution.</b> Use <i>β=√(ω<sup>2</sup>/c<sup>2</sup>-k<sub>c</sub><sup>2</sup>)</i>. The axial propagation constant is real and a traveling mode carries power.</p><p><b>Interpretation.</b> The axial propagation constant is real and a traveling mode carries power.</p><p><b>Verification.</b> Check wall conditions, units, the cutoff limit, the high-frequency limit, and power conservation.</p><p><b>Extension.</b> Approaching cutoff from above makes guide wavelength grow without bound.</p>",
    "heading": "Worked Example 6 - Above-cutoff propagation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> The same mode is driven below cutoff into a long uniform section.</p><p><b>Plan.</b> Write the imaginary axial propagation constant as a positive attenuation constant.</p><p><b>Solution.</b> Set <i>α=√(k<sub>c</sub><sup>2</sup>-ω<sup>2</sup>/c<sup>2</sup>)</i>. The passive field decays as it penetrates the guide and does not carry steady power to infinity.</p><p><b>Interpretation.</b> The passive field decays as it penetrates the guide and does not carry steady power to infinity.</p><p><b>Verification.</b> Check wall conditions, units, the cutoff limit, the high-frequency limit, and power conservation.</p><p><b>Extension.</b> A short below-cutoff section can still provide reactive coupling or tunneling.</p>",
    "heading": "Worked Example 7 - Below-cutoff decay",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A propagating mode has axial constant <i>β</i>.</p><p><b>Plan.</b> Define the spatial repetition of axial phase.</p><p><b>Solution.</b> Use <i>λ<sub>g</sub>=2π/β</i>. Guide wavelength exceeds free-space wavelength above cutoff.</p><p><b>Interpretation.</b> Guide wavelength exceeds free-space wavelength above cutoff.</p><p><b>Verification.</b> Check wall conditions, units, the cutoff limit, the high-frequency limit, and power conservation.</p><p><b>Extension.</b> Far above cutoff the two wavelengths approach each other.</p>",
    "heading": "Worked Example 8 - Guide wavelength",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A monochromatic crest advances along an ideal guide.</p><p><b>Plan.</b> Use axial phase condition and the modal dispersion relation.</p><p><b>Solution.</b> Calculate <i>v<sub>p</sub>=ω/β</i>. Phase velocity exceeds <i>c</i> but carries no unique signal marker.</p><p><b>Interpretation.</b> Phase velocity exceeds <i>c</i> but carries no unique signal marker.</p><p><b>Verification.</b> Check wall conditions, units, the cutoff limit, the high-frequency limit, and power conservation.</p><p><b>Extension.</b> Near cutoff it becomes very large.</p>",
    "heading": "Worked Example 9 - Phase velocity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A narrowband pulse occupies one guide mode.</p><p><b>Plan.</b> Differentiate angular frequency with respect to axial propagation constant.</p><p><b>Solution.</b> From <i>ω<sup>2</sup>=c<sup>2</sup>(β<sup>2</sup>+k<sub>c</sub><sup>2</sup>)</i>, obtain <i>v<sub>g</sub>=c<sup>2</sup>β/ω</i>. The envelope and ideal energy velocity are below <i>c</i>.</p><p><b>Interpretation.</b> The envelope and ideal energy velocity are below <i>c</i>.</p><p><b>Verification.</b> Check wall conditions, units, the cutoff limit, the high-frequency limit, and power conservation.</p><p><b>Extension.</b> Near cutoff group delay grows sharply.</p>",
    "heading": "Worked Example 10 - Group velocity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Both phase and group speeds are known for an empty uniform guide.</p><p><b>Plan.</b> Multiply their modal expressions.</p><p><b>Solution.</b> Use <i>(ω/β)(c<sup>2</sup>β/ω)</i>. The ideal product is <i>v<sub>p</sub>v<sub>g</sub>=c<sup>2</sup></i>.</p><p><b>Interpretation.</b> The ideal product is <i>v<sub>p</sub>v<sub>g</sub>=c<sup>2</sup></i>.</p><p><b>Verification.</b> Check wall conditions, units, the cutoff limit, the high-frequency limit, and power conservation.</p><p><b>Extension.</b> Dielectric or material dispersion can modify the simple product.</p>",
    "heading": "Worked Example 11 - Velocity product",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A slotted-line probe records consecutive maxima of one sampled component.</p><p><b>Plan.</b> Superpose forward and backward waves of axial constant <i>β</i>.</p><p><b>Solution.</b> Maxima repeat after phase <i>2βΔ z=2π</i>. Their spacing is half the guide wavelength.</p><p><b>Interpretation.</b> Their spacing is half the guide wavelength.</p><p><b>Verification.</b> Check wall conditions, units, the cutoff limit, the high-frequency limit, and power conservation.</p><p><b>Extension.</b> Node positions shift when reflection phase changes.</p>",
    "heading": "Worked Example 12 - Standing-wave spacing",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Measured maximum and minimum field magnitudes are known.</p><p><b>Plan.</b> Use the sum and difference of forward and reflected amplitudes.</p><p><b>Solution.</b> Form <i>SWR=(1+|Γ|)/(1-|Γ|)</i>. The ratio determines reflection magnitude but not its phase.</p><p><b>Interpretation.</b> The ratio determines reflection magnitude but not its phase.</p><p><b>Verification.</b> Check wall conditions, units, the cutoff limit, the high-frequency limit, and power conservation.</p><p><b>Extension.</b> A phase-sensitive reference plane measurement is needed for complex reflection.</p>",
    "heading": "Worked Example 13 - Standing-wave ratio",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An electric probe is rotated at a fixed guide location.</p><p><b>Plan.</b> Coupling follows the local dot product between probe direction and electric field.</p><p><b>Solution.</b> Compare readings for orientations parallel and perpendicular to the selected field component. A zero can indicate polarization or a node, not absence of all field energy.</p><p><b>Interpretation.</b> A zero can indicate polarization or a node, not absence of all field energy.</p><p><b>Verification.</b> Check wall conditions, units, the cutoff limit, the high-frequency limit, and power conservation.</p><p><b>Extension.</b> A magnetic loop probe samples magnetic flux instead.</p>",
    "heading": "Worked Example 14 - Probe orientation",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why can a lossless line have a real characteristic impedance?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A forward wave carries energy away; the impedance is its voltage-current field ratio, not distributed heat loss.</p>"
   },
   {
    "body": "<p><b>Question.</b> What fixes a hollow guide's cutoff?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The transverse standing-wave boundary condition consumes a nonzero transverse wave number.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does below cutoff mean zero field everywhere?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. An evanescent field can penetrate and mediate reactive coupling, but it decays in a uniform passive guide.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why may phase velocity exceed <i>c</i>?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> An equal-phase intersection is a geometric pattern, not an information-bearing object.</p>"
   },
   {
    "body": "<p><b>Question.</b> What moves with group velocity in the ideal single-mode limit?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A narrowband envelope and electromagnetic energy along the guide.</p>"
   },
   {
    "body": "<p><b>Question.</b> Can a standing wave carry net power?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes, if forward and backward powers are unequal; complete standing waves have equal opposing powers.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why are evanescent modes needed at a junction?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> They provide local field freedom to satisfy boundary conditions even though they decay away.</p>"
   },
   {
    "body": "<p><b>Question.</b> What defines a useful single-mode band?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Operation above the desired mode's cutoff and below every competing propagating mode's cutoff.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 32,
  "groups": [
   {
    "body": "<p>A long line's characteristic impedance is not its end-to-end resistance. Hollow waveguides carry vector field modes, not an undefined current in empty space. Cutoff is mode-specific, and below-cutoff fields can exist locally while decaying. Guide wavelength differs from free-space wavelength. Phase velocity can exceed <i>c</i> because a phase crest is not energy or information; group and energy velocities remain subluminal in the ideal model. A zero probe reading can be a node or polarization mismatch. Discontinuities require evanescent modes locally. TE00 is not a hollow-guide mode, rectangular TM modes require two nonzero indices, and operation above TE10 cutoff is not automatically single-mode.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Distributed inductance and capacitance make voltage and current propagate with a geometry-defined speed and characteristic impedance. A hollow rectangular conductor supports TE and TM patterns whose transverse boundaries impose nonzero wave-number eigenvalues. A mode propagates only above its cutoff; below it the axial field is evanescent. Dispersion makes axial phase velocity exceed <i>c</i> while group and energy velocity stay below it, with an ideal product of <i>c<sup>2</sup></i>. Reflections create standing patterns from which guide wavelength and reflection magnitude can be measured. Bends, irises, tapers, and loads redistribute modes while obeying Poynting power balance. Orthogonality and cutoff charts support single-mode design, while the oblique-wave picture provides a complementary geometric explanation.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\frac{\\partial V}{\\partial z}=-L'\\frac{\\partial I}{\\partial t},\\quad\\frac{\\partial I}{\\partial z}=-C'\\frac{\\partial V}{\\partial t},\\quad Z_0=\\sqrt{\\frac{L'}{C'}}</span>",
    "heading": "24-1 The transmission line"
   },
   {
    "body": "<span class=\"fl-display\">k^2=\\frac{\\omega ^2}{c^2}=\\beta ^2+k_c^2,\\quad k_c^2=\\left(\\frac{m\\pi}a\\right)^2+\\left(\\frac{n\\pi}b\\right)^2</span>",
    "heading": "24-2 The rectangular waveguide"
   },
   {
    "body": "<span class=\"fl-display\">\\omega _c=ck_c,\\quad\\beta =\\sqrt{\\frac{\\omega ^2}{c^2}-k_c^2}</span>",
    "heading": "24-3 The cutoff frequency"
   },
   {
    "body": "<span class=\"fl-display\">v_p=\\frac\\omega \\beta &gt;c,\\quad v_g=\\frac{d\\omega }{d\\beta }=\\frac{c^2\\beta }\\omega &lt;c,\\quad v_pv_g=c^2</span>",
    "heading": "24-4 The speed of the guided waves"
   },
   {
    "body": "<span class=\"fl-display\">\\Gamma=\\frac{Z_L-Z_g}{Z_L+Z_g},\\quad\\mathrm{SWR}=\\frac{1+|\\Gamma|}{1-|\\Gamma|}</span>",
    "heading": "24-5 Observing guided waves"
   },
   {
    "body": "<span class=\"fl-display\">P_\\mathrm{in}=P_\\mathrm{out}+P_\\mathrm{reflected}+P_\\mathrm{loss}\\quad\\text{steady state}</span>",
    "heading": "24-6 Waveguide plumbing"
   },
   {
    "body": "<span class=\"fl-display\">\\omega _{c,mn}=c\\sqrt{\\left(\\frac{m\\pi}a\\right)^2+\\left(\\frac{n\\pi}b\\right)^2}</span>",
    "heading": "24-7 Waveguide modes"
   },
   {
    "body": "<span class=\"fl-display\">v_p=\\frac c{\\cos \\theta },\\quad v_g=c\\cos \\theta ,\\quad k_c=k\\sin \\theta</span>",
    "heading": "24-8 Another way of looking at the guided waves"
   },
   {
    "body": "<ul><li><b>transmission line.</b> A distributed two-conductor structure described by position-dependent voltage and current.</li><li><b>inductance per length.</b> Magnetic storage parameter <i>L'</i> of a uniform line.</li><li><b>capacitance per length.</b> Electric storage parameter <i>C'</i> of a uniform line.</li><li><b>characteristic impedance.</b> The voltage-current ratio of a pure traveling line wave.</li><li><b>reflection coefficient.</b> The complex ratio of reflected to incident modal amplitude at a reference plane.</li><li><b>rectangular waveguide.</b> A hollow conducting guide with a rectangular cross-section.</li><li><b>TE mode.</b> A guide mode with zero longitudinal electric field.</li><li><b>TM mode.</b> A guide mode with zero longitudinal magnetic field.</li><li><b>cutoff.</b> The frequency at which a mode's axial propagation constant changes from evanescent to propagating.</li><li><b>evanescent field.</b> A non-propagating modal component that decays exponentially in a uniform passive region.</li><li><b>propagation constant.</b> The axial phase accumulation per unit length for a propagating mode.</li><li><b>guide wavelength.</b> The axial distance for one full modal phase cycle.</li><li><b>phase velocity.</b> The axial speed of a constant-phase point.</li><li><b>group velocity.</b> The derivative of frequency with respect to axial wave number for a modal packet.</li><li><b>standing-wave ratio.</b> The ratio of maximum to minimum sampled magnitude in a forward-reflected interference pattern.</li><li><b>mode matching.</b> Expansion in local modes and enforcement of interface field conditions.</li><li><b>single-mode band.</b> A frequency interval with one desired propagating mode and no competing propagating modes.</li><li><b>adiabatic taper.</b> A slowly varying transition designed to keep power in one evolving local mode.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
