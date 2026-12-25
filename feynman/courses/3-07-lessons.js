Feynman.add('3-07', 'lessons', [
 {
  "id": "1",
  "title": "Atoms at rest; stationary states",
  "page": 3,
  "groups": [
   {
    "body": "<p>How does a definite energy determine time dependence, and why can an amplitude change while every probability remains stationary?</p>"
   },
   {
    "body": "<p>Take a time-independent Hamiltonian <i>H</i> and an ideal energy eigenstate <i>|E</i>⟩ satisfying <i>H|E</i>⟩<i>=E|E</i>⟩. For an atom exactly at rest, the relativistic energy is its rest energy <i>E=Mc<sup>2</sup>=</i>ℏ<i>ω</i>. Exact rest also means exact center-of-mass momentum <i>p=0</i> and <i>Δ p=0</i>; by Fourier duality this ideal state is spatially delocalized rather than an atom pinned at one place. A real localized or finite-lived atom is a packet or an open resonance, not this single ideal component.</p><span class=\"fl-display\">E=\\hbar \\omega =Mc^2,\\quad |\\psi (t)\\rangle =e^{-iEt/\\hbar }|E\\rangle ,\\quad\\Delta p=0\\Rightarrow\\Delta x\\to\\infty,\\quad\\Delta\\omega =\\frac{E_2-E_1}\\hbar</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The one-component Schrödinger equation <i>i</i>ℏ <i>dC/dt=EC</i> gives <i>C(t)=C(0)</i><span class=\"fl-inline\">e^{-iEt/\\hbar}</span>. In the rest frame this phase turns at <i>ω=Mc<sup>2</sup>/</i>ℏ, but its absolute square remains one. Every time-independent expectation value is stationary because the phase and conjugate cancel. A coherent two-energy state instead contains the explicit cross term <i>a<sup>*</sup>b O<sub>12</sub></i><span class=\"fl-inline\">e^{-i(E_2 -E_1)t/\\hbar}</span> plus its conjugate, producing a real beat at the Bohr frequency. Adding <i>A I</i> supplies only <span class=\"fl-inline\">e^{-iAt/\\hbar}</span>. Finally, a momentum eigenfunction with <i>p=0</i> has constant spatial magnitude, so exact rest and exact localization cannot be imposed simultaneously.</p><p><b>Reasoning audit for Atoms at rest; stationary states.</b> Rebuild the argument around its controlling question: How does a definite energy determine time dependence, and why can an amplitude change while every probability remains stationary? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Stationary means stationary probability distributions, not frozen amplitudes or stopped internal classical motion. Observable time dependence requires at least two coherent energy components, a time-dependent observable, or coupling to additional degrees of freedom. Finite lifetime and radiative decay signal that the atom alone is not a closed exact energy eigenstate; the larger atom-plus-field system carries conserved total energy.</p><p><b>Operational reading.</b> In Atoms at rest; stationary states, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is Energy phases determine spectroscopy, atomic clocks, quantum beats, Ramsey interferometry, and the distinction between stable levels and resonances. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>At <i>t=0</i> the initial state is recovered. Norm is constant. <i>Mc<sup>2</sup>/</i>ℏ has angular-frequency units. If <i>E<sub>1</sub>=E<sub>2</sub></i>, no beat develops. An energy offset affects no transition frequency. The exact <i>p=0</i> spatial density is uniform, while localizing the atom requires <i>Δ p&gt;0</i>. A lifetime <i>τ</i> suggests width of order ℏ<i>/τ</i>.</p><p><b>Targeted audit.</b> For Atoms at rest; stationary states, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: A stationary state does not mean its probability amplitude is constant in time. It means all components share one common phase so probabilities and time-independent expectation values remain fixed.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The pure phase is exact only for an eigenstate of a time-independent closed Hamiltonian. Decay, collisions, driving, time-dependent fields, and measurements entangle or mix components. A plane-wave particle at rest is delocalized; a localized atom necessarily involves momentum spread.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A stationary state does not mean its probability amplitude is constant in time. It means all components share one common phase so probabilities and time-independent expectation values remain fixed.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Energy phases determine spectroscopy, atomic clocks, quantum beats, Ramsey interferometry, and the distinction between stable levels and resonances.</p><p><b>Transfer task.</b> Starting from Atoms at rest; stationary states, change one apparatus setting or one model parameter in this application: Energy phases determine spectroscopy, atomic clocks, quantum beats, Ramsey interferometry, and the distinction between stable levels and resonances. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-07T-05-12.webp\" alt=\"Stationary Phase · t0 t1 t2 · a stationary state&#x27;s measurable profile is fixed while its phase rotates\"></button><figcaption>A single energy component changes only by global phase while two energies develop an observable relative phase.</figcaption></figure><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-07T-06-15.webp\" alt=\"Time Evolution Unitary · state at t state later · unitary U(t) · unitary evolution rotates state vectors without changing their norm\"></button><figcaption>Time-independent Hermitian evolution preserves norm while energy components accumulate different phases.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Two orthogonal atomic states <span class=\"fl-inline\">|a\\rangle</span> and <span class=\"fl-inline\">|b\\rangle</span> have exactly the same energy <span class=\"fl-inline\">E</span>. The atom is prepared in <span class=\"fl-inline\">(|a\\rangle+i|b\\rangle)/\\sqrt2</span>. Does a filter matched to this preparation keep transmitting the atom after an arbitrary delay?</p><p>The Hamiltonian multiplies each component by <span class=\"fl-inline\">E</span>, so the entire column evolves by one common phase.</p><span class=\"fl-display\">|\\psi(t)\\rangle=e^{-iEt/\\hbar}\\frac{|a\\rangle+i|b\\rangle}{\\sqrt2}.</span><p>Its overlap with the initial state is <span class=\"fl-inline\">e^{-iEt/\\hbar}</span> and the return probability is one. Degeneracy allows a whole space of stationary states. Being a superposition of two named basis vectors does not by itself imply that any probabilities oscillate.</p>",
    "heading": "Worked example - A superposition that stays stationary",
    "kind": "example"
   },
   {
    "body": "<p>A perturbation raises only the energy of <span class=\"fl-inline\">|b\\rangle</span> by <span class=\"fl-inline\">\\epsilon&gt;0</span>. At what time does the state first become orthogonal to its initial preparation?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The return amplitude, apart from the original common phase, is <span class=\"fl-inline\">(1+e^{-i\\epsilon t/\\hbar})/2</span>. It first vanishes at <span class=\"fl-inline\">\\epsilon t/\\hbar=\\pi</span>, or <span class=\"fl-inline\">t=\\pi\\hbar/\\epsilon</span>. The splitting supplies the relative phase that had been absent.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Uniform motion",
  "page": 6,
  "groups": [
   {
    "body": "<p>How are energy and momentum encoded in the time and space phases of a freely moving quantum amplitude?</p>"
   },
   {
    "body": "<p>Begin with one free momentum eigenstate, not yet a packet. In the particle rest frame its phase is <i>-Mc<sup>2</sup>t'/</i>ℏ. Energy-momentum <i>P<sup>μ</sup>=(E/c,</i> <b><i>p</i></b> <i>)</i> and spacetime <i>X<sup>μ</sup>=(ct,</i> <b><i>r</i></b> <i>)</i> are four-vectors, so their Minkowski contraction gives a Lorentz-scalar phase. Only after this plane-wave result is established may one make the additional physical construction of a localized packet by superposing different four-momenta on the same mass shell.</p><span class=\"fl-display\">\\Phi=-\\frac{P_\\mu  X^\\mu }\\hbar =\\frac{\\mathbf p\\cdot \\mathbf r-Et}\\hbar ,\\quad E^2=p^2c^2+M^2c^4,\\quad\\mathbf v_g=\\nabla _{\\mathbf p}E</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>In the rest frame, <i>P'<sup>μ</sup>=(Mc,</i> <b><i>0</i></b> <i>)</i>, so <i>-P'<sub>μ</sub> X'<sup>μ</sup>/</i>ℏ<i>=-Mc<sup>2</sup>t'/</i>ℏ. Lorentz transformations preserve <i>P<sub>μ</sub> X<sup>μ</sup></i>, giving <i>Φ=(</i> <b><i>p</i></b> <i>·</i> <b><i>r</i></b> <i>-Et)/</i>ℏ in any inertial frame. Gradients identify <b><i>k</i></b> <i>=</i> <b><i>p</i></b> <i>/</i>ℏ and <i>ω=E/</i>ℏ, while the mass-shell invariant gives the relativistic dispersion. This derivation produces one delocalized momentum eigenstate. Localization is a separate superposition <i>ψ=∫ d<sup>3</sup>p a(</i> <b><i>p</i></b> <i>)</i><span class=\"fl-inline\">e^{i(\\mathbf p\\cdot\\mathbf r-E(\\mathbf p)t)/\\hbar}</span>. Expanding <i>E(</i> <b><i>p</i></b> <i>)</i> about the central momentum shows the envelope velocity is ∇ <b><i><sub>p</sub></i></b> <i>E</i> and curvature produces spreading. Nonrelativistically it is <b><i>p</i></b> <i>/M</i>; relativistically it is <b><i>p</i></b> <i>c<sup>2</sup>/E</i>.</p><p><b>Reasoning audit for Uniform motion.</b> Rebuild the argument around its controlling question: How are energy and momentum encoded in the time and space phases of a freely moving quantum amplitude? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A momentum eigenstate has uniform probability density and cannot represent a particle localized at one point. Motion of a probability lump comes from interference among momentum components. Phase velocity need not equal particle velocity and can exceed <i>c</i> without transporting information; group or signal propagation is the relevant comparison.</p><p><b>Operational reading.</b> In Uniform motion, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is Momentum phases govern matter-wave diffraction, wave packets, electron microscopy, atom interferometry, and semiclassical transport. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>The exponent is dimensionless. Differentiating <i>E(p)</i> gives velocity units. In the nonrelativistic small-<i>p</i> limit, the group velocity becomes <i>p/M</i>. Opposite momentum reverses spatial phase gradient and packet motion. Removing rest energy changes only a common rapid phase.</p><p><b>Targeted audit.</b> For Uniform motion, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: The oscillatory plane wave is not a continuously distributed classical particle density. Individual detections remain localized; the amplitude predicts their distribution.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>A Lorentz boost of one plane wave does not create a localized packet; momentum superposition is extra input. A narrow-band group velocity describes a packet only while its spectral spread is modest. Interactions, pair creation, and localization near a Compton wavelength require quantum field theory. A plane wave is an idealization with nonnormalizable spatial extent.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The oscillatory plane wave is not a continuously distributed classical particle density. Individual detections remain localized; the amplitude predicts their distribution.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Momentum phases govern matter-wave diffraction, wave packets, electron microscopy, atom interferometry, and semiclassical transport.</p><p><b>Transfer task.</b> Starting from Uniform motion, change one apparatus setting or one model parameter in this application: Momentum phases govern matter-wave diffraction, wave packets, electron microscopy, atom interferometry, and semiclassical transport. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-07T-08-13.webp\" alt=\"Uniform Translation · earlier later · a uniform momentum phase gradient translates a wave packet\"></button><figcaption>Nearby momentum phases interfere to form a packet whose envelope moves at group velocity.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A narrow free packet has central momentum <span class=\"fl-inline\">p=\\gamma Mv</span> and total energy <span class=\"fl-inline\">E=\\gamma Mc^2</span>. Compare the phase of its central plane-wave component along the packet center <span class=\"fl-inline\">x=vt</span> with the phase of an atom at rest.</p><p>Insert the trajectory in the phase <span class=\"fl-inline\">(px-Et)/\\hbar</span> and use <span class=\"fl-inline\">1-v^2/c^2=1/\\gamma^2</span>.</p><span class=\"fl-display\">\\begin{aligned}\\Phi&amp;=\\frac{\\gamma M(v^2-c^2)t}{\\hbar}\\\\&amp;=-\\frac{Mc^2t}{\\gamma\\hbar}=-\\frac{Mc^2\\tau}{\\hbar}.\\end{aligned}</span><p>The phase is the rest-energy phase accumulated over the proper time <span class=\"fl-inline\">\\tau</span>. At <span class=\"fl-inline\">v=0.60c</span>, the moving center accumulates 0.80 times the magnitude of the rest phase in the same laboratory time. This comparison follows the center as it moves.</p>",
    "heading": "Worked example - Following the phase along a moving atom",
    "kind": "example"
   },
   {
    "body": "<p>A fixed laboratory position samples a time frequency <span class=\"fl-inline\">E/\\hbar</span> that increases with speed. Why is this consistent with the smaller phase change along the moving center?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>At a fixed position the spatial phase is constant. Along the center it changes at rate <span class=\"fl-inline\">pv/\\hbar</span>, partly canceling the time term <span class=\"fl-inline\">-E/\\hbar</span>. These are derivatives along different paths through spacetime, so their magnitudes can vary oppositely.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Potential energy; energy conservation",
  "page": 8,
  "groups": [
   {
    "body": "<p>How does potential energy alter phase, enforce energy conservation in static conditions, and permit amplitude in classically forbidden regions?</p>"
   },
   {
    "body": "<p>For a nonrelativistic particle use <i>H=</i> <b><i>p</i></b> <i><sup>2</sup>/(2M)+V(</i> <b><i>r</i></b> <i>,t)</i>, or in position space <i>H=-</i>ℏ<i><sup>2</sup></i> ∇ <i><sup>2</sup>/(2M)+V</i>. First consider a constant or slowly varying time-independent potential. A static interface preserves temporal frequency, while spatial momentum changes to keep total energy fixed. Where <i>E&lt;V</i>, the local momentum is imaginary and the stationary amplitude is evanescent.</p><span class=\"fl-display\">i\\hbar \\frac{\\partial \\psi }{\\partial t}=\\left[-\\frac{\\hbar ^2}{2M}\\nabla ^2+V\\right]\\psi ,\\quad E=\\frac{p^2}{2M}+V,\\quad\\kappa=\\frac{\\sqrt{2M(V-E)}}\\hbar</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>A constant <i>V<sub>0</sub></i> adds phase <span class=\"fl-inline\">e^{-iV_0 t/\\hbar}</span> to every component of the same charged object, so only energy differences matter. In a time-independent but spatially changing potential, the stationary time factor has one frequency everywhere; hence kinetic plus potential energy is constant. If <i>E&lt;V</i>, write <i>p=i</i>ℏ<i>κ</i>; the spatial solution decays as <i>e<sup>−κ x</sup></i> rather than oscillating. Across a finite forbidden width <i>a</i>, nonzero tail amplitude can reach the far side, producing tunneling whose leading probability is exponentially sensitive to <i>2κ a</i>.</p><p><b>Reasoning audit for Potential energy; energy conservation.</b> Rebuild the argument around its controlling question: How does potential energy alter phase, enforce energy conservation in static conditions, and permit amplitude in classically forbidden regions? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Classical energy conservation reappears as constancy of quantum temporal frequency in a static environment. Tunneling does not borrow energy; the state keeps energy <i>E</i> while its spatial form becomes evanescent. For alpha decay, a semiclassical barrier factor <i>T ≈ e<sup>−2G</sup></i>, with <span class=\"fl-inline\">G=\\frac1\\hbar\\int_{r_1}^{r_2}\\sqrt{2M_\\alpha[V(r)-E]}\\,dr</span>, multiplies a nuclear attempt frequency. An illustrative <i>ν~10<sup>21</sup> s<sup>−1</sup></i> and <i>T~10<sup>−38</sup></i> give a decay rate near <i>10<sup>−17</sup> s<sup>−1</sup></i>, or a lifetime near <i>10<sup>17</sup> s</i>, several billion years. A small change in <i>G</i> therefore changes lifetime by orders of magnitude.</p><p><b>Operational reading.</b> In Potential energy; energy conservation, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is Barrier penetration explains alpha decay, scanning tunneling microscopy, semiconductor junctions, fusion probabilities, and molecular inversion. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Adding a universal constant to <i>V</i> and <i>E</i> leaves <i>E-V</i>, momentum, and probabilities unchanged. <i>κ</i> has inverse-length units. As <i>V-E</i> or barrier width grows, transmission decreases. The illustrative alpha rate is <i>10<sup>21</sup>×10<sup>−38</sup>=10<sup>−17</sup> s<sup>−1</sup></i>. Increasing <i>2G</i> by <i>ln 10</i> lengthens the lifetime by a factor ten.</p><p><b>Targeted audit.</b> For Potential energy; energy conservation, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: Tunneling is not a classical particle following an allowed hidden path through the barrier, and it does not require temporary violation of energy conservation.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The local momentum picture assumes the potential varies slowly on a wavelength or is matched with exact boundary conditions at sharp steps. The simple exponential omits prefactors, reflections, resonances, multidimensional paths, and time-dependent driving. Measurement of traversal time requires a separate operational definition.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Tunneling is not a classical particle following an allowed hidden path through the barrier, and it does not require temporary violation of energy conservation.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Barrier penetration explains alpha decay, scanning tunneling microscopy, semiconductor junctions, fusion probabilities, and molecular inversion.</p><p><b>Transfer task.</b> Starting from Potential energy; energy conservation, change one apparatus setting or one model parameter in this application: Barrier penetration explains alpha decay, scanning tunneling microscopy, semiconductor junctions, fusion probabilities, and molecular inversion. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-07T-10-14.webp\" alt=\"Potential Phase Energy · position · potential · potential energy changes the local phase rate and therefore later interference\"></button><figcaption>Static potential changes local wavelength or produces evanescent decay while conserving temporal frequency.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A nonrelativistic particle travels through two interferometer arms. In one arm a smooth static plateau raises the potential by a small <span class=\"fl-inline\">V_0</span> for length <span class=\"fl-inline\">L</span>. The incident speed is <span class=\"fl-inline\">v</span> and the total energy is the same along both routes. Estimate the phase difference, neglecting reflection and short edge regions.</p><p>At fixed total energy the plateau reduces the local kinetic energy. Differentiating <span class=\"fl-inline\">p^2/(2M)+V=E</span> gives <span class=\"fl-inline\">v\\,\\Delta p\\simeq-V_0</span>. The time phases cancel when comparing the same endpoint event.</p><span class=\"fl-display\">\\Delta\\Phi\\simeq\\frac{\\Delta p\\,L}{\\hbar}=-\\frac{V_0 L}{\\hbar v}.</span><p>For <span class=\"fl-inline\">V_0=1.0</span> neV, <span class=\"fl-inline\">L=1.0</span> mm and <span class=\"fl-inline\">v=1000</span> m/s the result is about <span class=\"fl-inline\">-1.52</span> radians. The phase can be sizable even though the momentum recovers its initial value after the particle leaves the plateau.</p>",
    "heading": "Worked example - A potential plateau as a phase plate",
    "kind": "example"
   },
   {
    "body": "<p>If the same plateau is placed in both otherwise equal arms, how does the output change? Assume the two packets still overlap.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Each arm acquires the same extra phase and the same delay. Their relative phase and output probabilities stay fixed. A comparison with a third route or an independent timing measurement could still reveal the common change.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Forces; the classical limit",
  "page": 10,
  "groups": [
   {
    "body": "<p>Under what conditions do quantum phases and expectation values reproduce Newtonian force and trajectory laws?</p>"
   },
   {
    "body": "<p>Consider a wave packet narrow in position and momentum compared with the scale over which <i>V(</i> <b><i>r</i></b> <i>)</i> changes. The exact Ehrenfest relations connect expectation values to the potential gradient. The stronger classical approximation replaces the average of the gradient by the gradient at the average position. Phase fronts or WKB rays offer a complementary local-momentum picture.</p><span class=\"fl-display\">\\frac{d\\langle \\mathbf r\\rangle }{dt}=\\frac{\\langle \\mathbf p\\rangle }M,\\quad\\frac{d\\langle \\mathbf p\\rangle }{dt}=-\\langle \\nabla  V\\rangle ,\\quad\\langle \\nabla  V\\rangle \\simeq\\nabla  V(\\langle \\mathbf r\\rangle )</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Use the Schrödinger equation and its conjugate to differentiate ⟨ <i>x</i>⟩<i>=∫ψ<sup>*</sup>xψ dx</i>; integration by parts gives <i>d</i>⟨ <i>x</i>⟩<i>/dt=</i>⟨ <i>p</i>⟩<i>/M</i>. Repeating for ⟨ <i>p</i>⟩<i>=∫ψ<sup>*</sup>(-i</i>ℏ<i>∂<sub>x</sub>)ψ dx</i> cancels the kinetic terms and yields <i>d</i>⟨ <i>p</i>⟩<i>/dt=-</i>⟨ <i>V'(x)</i>⟩. For a narrow packet, expand the gradient about its center to obtain Newton's law at leading order. Independently, let a beam cross a strip of longitudinal width <i>w</i> at speed <i>v</i>. The transit phase is <i>δφ(y)=-V(y)w/(</i>ℏ <i>v)</i>, so <i>δ k<sub>y</sub>=∂<sub>y</sub>δφ=-[w/(</i>ℏ <i>v)] dV/dy</i>. With <i>k<sub>x</sub>=p/</i>ℏ, the small tilt is <i>δθ=δ k<sub>y</sub>/k<sub>x</sub>=-[w/(pv)] dV/dy</i>, identical to impulse <i>Δ p<sub>y</sub>=F<sub>y</sub>w/v</i>.</p><p><b>Reasoning audit for Forces; the classical limit.</b> Rebuild the argument around its controlling question: Under what conditions do quantum phases and expectation values reproduce Newtonian force and trajectory laws? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Classical mechanics is an emergent approximation to quantum evolution, not a separate microscopic trajectory inserted into the theory. Ehrenfest's theorem alone is not enough: a broad or split wave packet can have an average position that follows no individual classical path. Decoherence can suppress interference between macroscopically separated branches but does not by itself make every packet narrow.</p><p><b>Operational reading.</b> In Forces; the classical limit, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is The classical limit supports beam optics, atom deflection, molecular dynamics approximations, and semiclassical scattering. The explicit phase-gradient formula turns a measurable wavefront angle into the force law rather than merely assuming a trajectory. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>For linear or quadratic potentials the expectation equations often close exactly. A constant potential gives zero force. Dimensions of <i>-</i> ∇ <i>V</i> are force. In the short-interaction limit, momentum change equals the time integral of force. Corrections grow with packet variance and higher derivatives of <i>V</i>.</p><p><b>Targeted audit.</b> For Forces; the classical limit, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: Ehrenfest's equation does not prove that every quantum particle possesses a hidden Newtonian trajectory. It governs expectation values and becomes trajectory-like only with additional localization conditions.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Newtonian behavior requires smooth potentials, localized packets, limited spreading, and usually environmental decoherence for robust classical alternatives. Near caustics, barriers, diffraction apertures, chaotic stretching, or sharp potentials, interference and packet structure remain important.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Ehrenfest's equation does not prove that every quantum particle possesses a hidden Newtonian trajectory. It governs expectation values and becomes trajectory-like only with additional localization conditions.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The classical limit supports beam optics, atom deflection, molecular dynamics approximations, and semiclassical scattering. The explicit phase-gradient formula turns a measurable wavefront angle into the force law rather than merely assuming a trajectory.</p><p><b>Transfer task.</b> Starting from Forces; the classical limit, change one apparatus setting or one model parameter in this application: The classical limit supports beam optics, atom deflection, molecular dynamics approximations, and semiclassical scattering. The explicit phase-gradient formula turns a measurable wavefront angle into the force law rather than merely assuming a trajectory. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-07T-12-14.webp\" alt=\"Classical Limit Force · position · V · for a narrow packet, the center accelerates approximately by the classical force\"></button><figcaption>A narrow packet in a smooth potential connects exact Ehrenfest averages to Newtonian force.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A particle moves locally in <span class=\"fl-inline\">V(x)=kx^2/2+\\alpha x^3/3</span>. At one instant its mean position is <span class=\"fl-inline\">X</span> and its position variance is <span class=\"fl-inline\">\\sigma^2</span>. What correction to the classical force evaluated at <span class=\"fl-inline\">X</span> appears in the equation for the mean momentum?</p><p>Differentiate the potential first, then take the expectation value. The quadratic part of the force requires the mean square, <span class=\"fl-inline\">\\langle x^2\\rangle=X^2+\\sigma^2</span>.</p><span class=\"fl-display\">\\frac{d\\langle p\\rangle}{dt}=-kX-\\alpha X^2-\\alpha\\sigma^2.</span><p>The last term measures the effect of finite width. Even a packet centered at the force zero <span class=\"fl-inline\">X=0</span> can begin to accelerate toward negative <span class=\"fl-inline\">x</span> for <span class=\"fl-inline\">\\alpha&gt;0</span>. Its two sides experience an asymmetric force. The cubic expression here describes the region sampled by the packet.</p>",
    "heading": "Worked example - When packet width changes the mean force",
    "kind": "example"
   },
   {
    "body": "<p>Set <span class=\"fl-inline\">\\alpha=0</span>. Does the mean now obey the classical equation even for a broad packet? Does that require the packet to remain narrow?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Yes, the force is linear and its expectation is exactly <span class=\"fl-inline\">-kX</span> for any state with the required finite moments. The centroid obeys <span class=\"fl-inline\">M\\ddot X=-kX</span>. Its motion alone places no requirement on the width, which may oscillate as the state evolves.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The \"precession\" of a spin one-half particle",
  "page": 12,
  "groups": [
   {
    "body": "<p>How do opposite energy phases in a uniform magnetic field generate the observable precession of a spin-one-half state?</p>"
   },
   {
    "body": "<p>Choose <i>z</i> along a uniform field and let <i>μ&gt;0</i> denote the magnitude of the two magnetic-moment projections. Use <i>H=-μ Bσ<sub>z</sub></i>, so the <i>+z</i> and <i>-z</i> basis energies are <i>-μ B</i> and <i>+μ B</i>. Start with a coherent transverse state and ignore relaxation, field gradients, and orbital motion.</p><span class=\"fl-display\">C_+(t)=C_+(0)e^{i\\mu  Bt/\\hbar },\\quad C_-(t)=C_-(0)e^{-i\\mu  Bt/\\hbar },\\quad\\frac{d\\phi }{dt}=-\\frac{2\\mu  B}\\hbar ,\\quad|\\omega _L|=\\frac{2\\mu  B}\\hbar</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Use the standard spin-direction convention <i>|+</i> <b><i>n</i></b> ⟩<i>=cos(θ/2)|+z</i>⟩<i>+e<sup>iφ</sup>sin(θ/2)|-z</i>⟩. A <i>+x</i> state begins with equal real amplitudes. Under <i>H=-μ Bσ<sub>z</sub></i>, their phases become <i>e<sup>+iat</sup></i> and <i>e<sup>−iat</sup></i>, where <i>a=μ B/</i>ℏ; their ratio is <i>e<sup>−2iat</sup></i>, so the Bloch azimuth obeys <i>dφ/dt=-2μ B/</i>ℏ. Thus positive <i>μ B</i> carries <i>+x</i> toward <i>-y</i>. The return probability is <i>cos<sup>2</sup>(at)</i>, while <i>P(+y)=[1-sin(2at)]/2</i>. At the first quarter direction-cycle <i>t=π</i>ℏ<i>/(4μ B)</i>, the state is <i>-y</i>, giving <i>P(+y)=0</i>.</p><p><b>Reasoning audit for The \"precession\" of a spin one-half particle.</b> Rebuild the argument around its controlling question: How do opposite energy phases in a uniform magnetic field generate the observable precession of a spin-one-half state? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Precession is evolving measurement probability, not a classical spinning sphere. Muon experiments make this operational: polarized muons have mean lifetime about <i>2.2 μs</i>, and parity-violating decay produces a directional electron or positron count asymmetry correlated with spin. Opposed detectors can see a signal of the form <i>N<sub>±</sub>(t)=N<sub>0</sub></i><span class=\"fl-inline\">e^{-t/\\tau_{\\mu}}</span><i>[1±Acos(ω<sub>L</sub>t+φ<sub>0</sub>)]</i>, so the exponential survival envelope and oscillating spin phase are separately visible.</p><p><b>Operational reading.</b> In The \"precession\" of a spin one-half particle, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is Spin precession enables magnetic resonance, muon lifetime experiments, magnetometry, Ramsey spectroscopy, and coherent qubit phase control. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>At <i>t=0</i>, <i>P(+x)=1</i> and <i>P(+y)=1/2</i>. The <i>z</i>-basis populations remain one half. For <i>μ B&gt;0</i>, a quarter cycle gives <i>-y</i>, not <i>+y</i>. Reversing <i>B</i> reverses the azimuthal sense and swaps the <i>+y</i> trend, while <i>P(+x)</i> remains even in <i>B</i>. Doubling <i>B</i> doubles the frequency magnitude.</p><p><b>Targeted audit.</b> For The \"precession\" of a spin one-half particle, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: The probability <i>cos<sup>2</sup>(μ Bt/</i>ℏ<i>)</i> oscillates at <i>2μ B/</i>ℏ, not at <i>μ B/</i>ℏ. Confusing amplitude phase with probability loses the factor of two.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Relaxation, inhomogeneous fields, collisions, finite lifetime, and time-dependent transverse fields change the ideal oscillation. For real electrons the sign of magnetic moment relative to spin must be handled carefully; the positive <i>μ</i> convention here labels energy magnitudes.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The probability <i>cos<sup>2</sup>(μ Bt/</i>ℏ<i>)</i> oscillates at <i>2μ B/</i>ℏ, not at <i>μ B/</i>ℏ. Confusing amplitude phase with probability loses the factor of two.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Spin precession enables magnetic resonance, muon lifetime experiments, magnetometry, Ramsey spectroscopy, and coherent qubit phase control.</p><p><b>Transfer task.</b> Starting from The \"precession\" of a spin one-half particle, change one apparatus setting or one model parameter in this application: Spin precession enables magnetic resonance, muon lifetime experiments, magnetometry, Ramsey spectroscopy, and coherent qubit phase control. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-07T-14-20.webp\" alt=\"Spin Precession · field · opposite energy phases make the spin expectation precess about the field\"></button><figcaption>Opposite magnetic-energy phases rotate the transverse Bloch direction about the field.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Prepare an ensemble along <span class=\"fl-inline\">+x</span>. Each member experiences its own constant field <span class=\"fl-inline\">B_j</span> along <span class=\"fl-inline\">z</span> and evolves for time <span class=\"fl-inline\">\\tau</span>. Then apply an ideal half-turn about <span class=\"fl-inline\">x</span> to all spins and wait another <span class=\"fl-inline\">\\tau</span>. Why do the spins refocus?</p><p>Let <span class=\"fl-inline\">a_j=\\mu B_j\\tau/\\hbar</span>. After the first interval the two <span class=\"fl-inline\">z</span> components are <span class=\"fl-inline\">(e^{ia_j},e^{-ia_j})/\\sqrt2</span>. Up to a common phase the half-turn swaps them. The second interval multiplies the upper component by <span class=\"fl-inline\">e^{ia_j}</span> and the lower by <span class=\"fl-inline\">e^{-ia_j}</span>.</p><span class=\"fl-display\">\\frac1{\\sqrt2}(e^{ia_j}e^{-ia_j},e^{-ia_j}e^{ia_j})=\\frac1{\\sqrt2}(1,1).</span><p>Every member returns to positive <span class=\"fl-inline\">x</span> independently of its static offset. This spin echo reverses dephasing caused by the fixed spread of fields during the two intervals.</p>",
    "heading": "Worked example - Canceling a spread of spin precession rates",
    "kind": "example"
   },
   {
    "body": "<p>The field for one spin is <span class=\"fl-inline\">B_1</span> in the first interval and <span class=\"fl-inline\">B_2</span> in the second. What residual positive <span class=\"fl-inline\">x</span> probability does it give?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>After the swap and second interval the phases are opposite with magnitude set by <span class=\"fl-inline\">a_2-a_1=\\mu(B_2-B_1)\\tau/\\hbar</span>. Projection onto positive <span class=\"fl-inline\">x</span> gives <span class=\"fl-inline\">\\cos^2(a_2-a_1)</span>. Changes of the local field during the sequence can therefore reduce the echo.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 14,
  "groups": [
   {
    "body": "<p><b>Problem.</b> An ideal atom of mass <span class=\"fl-inline\">M</span> is in one sharp internal energy state and has exactly zero momentum. Find its time dependence. Can the atom also occupy a localized center-of-mass packet?</p><p><b>Solution.</b> Include the internal energy in the rest mass. At rest <span class=\"fl-inline\">E=Mc^2</span>, so the single energy component obeys</p><span class=\"fl-display\">i\\hbar\\,\\frac{dC}{dt}=Mc^2 C.</span><p>Separating variables gives <span class=\"fl-inline\">dC/C=-iMc^2\\,dt/\\hbar</span>. Integration yields</p><span class=\"fl-display\">C(t)=C(0)e^{-iMc^2t/\\hbar}.</span><p>The angular frequency <span class=\"fl-inline\">Mc^2/\\hbar</span> has units of inverse time. The phase evolves while <span class=\"fl-inline\">|C|^2</span> stays fixed. Exact momentum zero gives a spatially constant plane wave. In unbounded space this idealization has no finite position spread.</p><p><b>Packet check.</b> Write <span class=\"fl-inline\">\\psi=e^{-iMc^2t/\\hbar}\\phi</span> for a low-momentum packet. The common rest-energy term cancels from the equation for <span class=\"fl-inline\">\\phi</span>, leaving <span class=\"fl-inline\">i\\hbar\\partial_t\\phi\\simeq-(\\hbar^2/2M)\\partial_x^2\\phi</span> in one free dimension. A localized packet can have mean momentum zero but requires <span class=\"fl-inline\">\\Delta p\\ge\\hbar/(2\\Delta x)&gt;0</span>.</p>",
    "heading": "Worked Example 1 - Stationary phase",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Prepare the normalized state <span class=\"fl-inline\">a|E_1\\rangle+b|E_2\\rangle</span> and measure a time-independent Hermitian observable <span class=\"fl-inline\">O</span> with <span class=\"fl-inline\">O_{12}\\ne0</span>. Find the oscillating part of its expectation value. How would dephasing appear?</p><p><b>Solution.</b> The energy amplitudes become <span class=\"fl-inline\">a e^{-iE_1t/\\hbar}</span> and <span class=\"fl-inline\">b e^{-iE_2t/\\hbar}</span>. In <span class=\"fl-inline\">\\langle O\\rangle</span> the two diagonal terms are constant. The off-diagonal term from bra 1 and ket 2 is</p><span class=\"fl-display\">z=a^*b\\,O_{12}e^{-i(E_2-E_1)t/\\hbar}.</span><p>Since <span class=\"fl-inline\">O_{21}=O_{12}^*</span> the other cross term is <span class=\"fl-inline\">z^*</span>. Their sum is <span class=\"fl-inline\">2\\operatorname{Re}z</span>, a real beat at angular frequency <span class=\"fl-inline\">|E_2-E_1|/\\hbar</span> when both amplitudes are present.</p><p><b>Checks.</b> Degeneracy makes the cross term constant. Incoherent preparation removes it on averaging. With exponential dephasing at fixed populations the beat becomes <span class=\"fl-inline\">2e^{-t/T_2}\\operatorname{Re}z</span>. Its contrast falls by a factor <span class=\"fl-inline\">1/e</span> in time <span class=\"fl-inline\">T_2</span> without changing its frequency.</p>",
    "heading": "Worked Example 2 - Quantum beat",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Add the same constant energy <span class=\"fl-inline\">A</span> to every level of an isolated system. Show that transition probabilities are unchanged. What if the offset depends on the occupied level?</p><p><b>Solution.</b> The identity commutes with any Hamiltonian. For a time-independent <span class=\"fl-inline\">H</span>, the new evolution therefore factors into</p><span class=\"fl-display\">e^{-i(H+AI)t/\\hbar}=e^{-iAt/\\hbar}e^{-iHt/\\hbar}.</span><p>Every amplitude gains the same phase. In an absolute square the factor cancels. Equivalently, the transition energy is <span class=\"fl-inline\">(E_2+A)-(E_1+A)=E_2-E_1</span>.</p><p><b>Different offsets.</b> If levels 1 and 2 instead shift by <span class=\"fl-inline\">A_1</span> and <span class=\"fl-inline\">A_2</span> without mixing, their relative phase gains <span class=\"fl-inline\">-(A_2-A_1)t/\\hbar</span>. A coherent beat then has angular frequency</p><span class=\"fl-display\">\\frac{|E_2-E_1+A_2-A_1|}{\\hbar}.</span><p>Setting <span class=\"fl-inline\">A_1=A_2</span> recovers the original frequency.</p>",
    "heading": "Worked Example 3 - Energy-zero shift",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Begin with the rest phase <span class=\"fl-inline\">-Mc^2t'/\\hbar</span> of a free particle. Derive its wavelength in a frame where it moves at speed <span class=\"fl-inline\">v</span> along <span class=\"fl-inline\">x</span>. How does a localized envelope emerge?</p><p><b>Solution.</b> Insert the Lorentz time transformation <span class=\"fl-inline\">t'=\\gamma(t-vx/c^2)</span>, with <span class=\"fl-inline\">\\gamma=(1-v^2/c^2)^{-1/2}</span>. The same phase in the moving description is</p><span class=\"fl-display\">\\Phi=\\frac{\\gamma Mvx-\\gamma Mc^2t}{\\hbar}</span><span class=\"fl-display\">=\\frac{px-Et}{\\hbar}.</span><p>Thus <span class=\"fl-inline\">k=p/\\hbar</span>, <span class=\"fl-inline\">\\omega=E/\\hbar</span> and <span class=\"fl-inline\">\\lambda=2\\pi/|k|=h/|p|</span>. These energy and momentum values obey <span class=\"fl-inline\">E^2-p^2c^2=M^2c^4</span>.</p><p><b>Packet check.</b> A single plane wave has uniform magnitude. Superpose momenta <span class=\"fl-inline\">p=p_0+q</span> with Gaussian weights <span class=\"fl-inline\">e^{-q^2/(4\\sigma_p^2)}</span>. To first order in <span class=\"fl-inline\">q</span>, take <span class=\"fl-inline\">E\\simeq E_0+v_g q</span> with <span class=\"fl-inline\">v_g=E'(p_0)</span>. After removing the central plane wave the remaining integral is</p><span class=\"fl-display\">\\int dq\\,e^{-q^2/(4\\sigma_p^2)}e^{iq(x-v_gt)/\\hbar}</span><span class=\"fl-display\">\\propto e^{-\\sigma_p^2(x-v_gt)^2/\\hbar^2}.</span><p>Its center moves at <span class=\"fl-inline\">v_g=p_0c^2/E_0</span>. Higher orders in the expansion can spread the packet.</p>",
    "heading": "Worked Example 4 - De Broglie wavelength",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the group velocity for a narrow packet centered at momentum <span class=\"fl-inline\">p_0</span> when <span class=\"fl-inline\">E=p^2/(2M)</span>. Compare with the relativistic energy and with the phase velocity.</p><p><b>Solution.</b> Since <span class=\"fl-inline\">\\omega=E/\\hbar</span> and <span class=\"fl-inline\">k=p/\\hbar</span>, the factors of <span class=\"fl-inline\">\\hbar</span> cancel in the slope.</p><span class=\"fl-display\">v_g=\\left.\\frac{dE}{dp}\\right|_{p_0}=\\frac{p_0}{M}.</span><p>The direction reverses when the mean momentum reverses. With this kinetic-energy convention the phase speed at nonzero <span class=\"fl-inline\">p_0</span> is <span class=\"fl-inline\">E_0/p_0=p_0/(2M)</span>, half the packet velocity.</p><p><b>Relativistic check.</b> Differentiating <span class=\"fl-inline\">E^2=p^2c^2+M^2c^4</span> gives <span class=\"fl-inline\">2E\\,dE/dp=2pc^2</span>. Thus</p><span class=\"fl-display\">v_g=\\frac{p_0c^2}{E_0}</span><span class=\"fl-display\">=\\frac{p_0/M}{\\sqrt{1+(p_0/Mc)^2}}.</span><p>At small momenta the correction is negligible. For a massive particle the speed approaches <span class=\"fl-inline\">c</span> from below as <span class=\"fl-inline\">|p_0|</span> increases.</p>",
    "heading": "Worked Example 5 - Nonrelativistic group velocity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A spatially uniform potential energy <span class=\"fl-inline\">V_0</span> acts for time <span class=\"fl-inline\">T</span>. Compare applying it to the entire state with applying it to one of two coherent interferometer arms.</p><p><b>Solution.</b> In the uniform case each energy gains <span class=\"fl-inline\">V_0</span>. The additional phase is the integral of the extra energy divided by <span class=\"fl-inline\">-\\hbar</span>, giving the factor <span class=\"fl-inline\">e^{-iV_0T/\\hbar}</span>. The force vanishes in the uniform region because <span class=\"fl-inline\">-\\nabla V_0=0</span>. All internal phase differences remain unchanged.</p><p><b>One arm.</b> Suppose two equal paths would recombine at a bright output. If just the second arm acquires the extra phase and there are no other changes, its output probability becomes</p><span class=\"fl-display\">P=\\left|\\frac{1+e^{-iV_0T/\\hbar}}{2}\\right|^2</span><span class=\"fl-display\">=\\cos^2\\left(\\frac{V_0T}{2\\hbar}\\right).</span><p>For <span class=\"fl-inline\">V_0T=\\pi\\hbar</span> the bright output goes dark. Multiplying both paths by the same factor leaves it bright.</p>",
    "heading": "Worked Example 6 - Constant potential phase",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A nonrelativistic particle in a static potential passes from a region of energy <span class=\"fl-inline\">V_1</span> into one of energy <span class=\"fl-inline\">V_2</span>. Given its incident momentum <span class=\"fl-inline\">p_1&gt;0</span>, find the transmitted wave number and the condition for decay instead of propagation.</p><p><b>Solution.</b> A time-independent step allows a stationary solution with the same temporal factor <span class=\"fl-inline\">e^{-iEt/\\hbar}</span> on both sides. Equate the total energies.</p><span class=\"fl-display\">E=\\frac{p_1^2}{2M}+V_1=\\frac{p_2^2}{2M}+V_2,</span><span class=\"fl-display\">p_2^2=p_1^2+2M(V_1-V_2).</span><p>For <span class=\"fl-inline\">E&gt;V_2</span> the forward wave has <span class=\"fl-inline\">k_2=\\sqrt{2M(E-V_2)}/\\hbar</span>. A lower potential increases the momentum magnitude and shortens the wavelength, even though the temporal frequency stays fixed.</p><p><b>Forbidden side.</b> If <span class=\"fl-inline\">E&lt;V_2</span>, set <span class=\"fl-inline\">k_2=i\\kappa</span> with <span class=\"fl-inline\">\\kappa=\\sqrt{2M(V_2-E)}/\\hbar</span>. In a semi-infinite region extending to the right the bounded wave is proportional to <span class=\"fl-inline\">e^{-\\kappa x}</span>. A finite barrier requires matching at both ends.</p>",
    "heading": "Worked Example 7 - Momentum in two static regions",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A particle of mass <span class=\"fl-inline\">M</span> and energy <span class=\"fl-inline\">0&lt;E&lt;V_0</span> meets a rectangular barrier of height <span class=\"fl-inline\">V_0</span> on <span class=\"fl-inline\">0&lt;x&lt;a</span> with zero potential outside. Derive the transmission probability, including its prefactor when the barrier is thick.</p><p><b>Solution.</b> Define <span class=\"fl-inline\">k=\\sqrt{2ME}/\\hbar</span> and <span class=\"fl-inline\">\\kappa=\\sqrt{2M(V_0-E)}/\\hbar</span>. On the left take <span class=\"fl-inline\">e^{ikx}+r e^{-ikx}</span>. On the right take <span class=\"fl-inline\">t e^{ik(x-a)}</span>, so the value and derivative at <span class=\"fl-inline\">a</span> are <span class=\"fl-inline\">t</span> and <span class=\"fl-inline\">ikt</span>. Inside the barrier <span class=\"fl-inline\">\\psi''=\\kappa^2\\psi</span>. Both exponential solutions are needed. In terms of <span class=\"fl-inline\">u=\\kappa(a-x)</span> their combination matching the right edge is</p><span class=\"fl-display\">\\psi=t\\left(\\cosh u-i\\frac{k}{\\kappa}\\sinh u\\right).</span><p>At <span class=\"fl-inline\">x=0</span>, continuity gives <span class=\"fl-inline\">\\psi(0)=1+r</span> and <span class=\"fl-inline\">\\psi'(0)=ik(1-r)</span>. Add the first equation to the second divided by <span class=\"fl-inline\">ik</span> to eliminate <span class=\"fl-inline\">r</span>. Writing <span class=\"fl-inline\">b=\\kappa a</span> gives</p><span class=\"fl-display\">\\frac1t=\\cosh b+\\frac{i}{2}\\left(\\frac{\\kappa}{k}-\\frac{k}{\\kappa}\\right)\\sinh b.</span><p>The exterior speeds agree, so <span class=\"fl-inline\">T=|t|^2</span>. Use <span class=\"fl-inline\">\\cosh^2 b=1+\\sinh^2 b</span> to obtain</p><span class=\"fl-display\">T=\\left[1+\\frac{V_0^2\\sinh^2 b}{4E(V_0-E)}\\right]^{-1}.</span><p><b>Checks.</b> As <span class=\"fl-inline\">a\\to0</span> the result approaches one. For <span class=\"fl-inline\">b\\gg1</span>, <span class=\"fl-inline\">\\sinh b\\simeq e^b/2</span>, so</p><span class=\"fl-display\">T\\simeq\\frac{16E(V_0-E)}{V_0^2}e^{-2\\kappa a}.</span><p>The exponent comes from decay and the prefactor from matching. For a semi-infinite barrier only the decaying solution remains bounded at infinity.</p>",
    "heading": "Worked Example 8 - Forbidden-region decay",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For <span class=\"fl-inline\">H=p^2/(2M)+V(x)</span> derive the equations for the mean position and momentum from the expectation integrals. How can a packet spread even when its mean follows Newton's law?</p><p><b>Solution.</b> Assume a normalized wave function that decays sufficiently at infinity. Differentiating <span class=\"fl-inline\">\\int x|\\psi|^2\\,dx</span> and substituting the Schrödinger equation and its conjugate cancels the real potential. The kinetic terms form a divergence, <span class=\"fl-inline\">\\partial_t|\\psi|^2=-\\partial_x j</span>, with <span class=\"fl-inline\">j=(\\hbar/M)\\operatorname{Im}(\\psi^*\\partial_x\\psi)</span>. Integration by parts gives</p><span class=\"fl-display\">\\frac{d\\langle x\\rangle}{dt}=-\\int x\\partial_xj\\,dx</span><span class=\"fl-display\">=\\int j\\,dx=\\frac{\\langle p\\rangle}{M}.</span><p>For <span class=\"fl-inline\">\\langle p\\rangle=\\int\\psi^*(-i\\hbar\\partial_x)\\psi\\,dx</span>, move the derivatives of the kinetic term by parts. They cancel because <span class=\"fl-inline\">\\partial_x</span> commutes with <span class=\"fl-inline\">\\partial_x^2</span>. The remaining terms are</p><span class=\"fl-display\">\\frac{d\\langle p\\rangle}{dt}=\\int\\psi^*[V\\partial_x\\psi-\\partial_x(V\\psi)]\\,dx</span><span class=\"fl-display\">=-\\langle V'(x)\\rangle.</span><p>For <span class=\"fl-inline\">V=ax^2/2</span> the force is linear, so the mean force equals <span class=\"fl-inline\">-a\\langle x\\rangle</span> exactly. For nonlinear forces, replacing the mean force by the force at the mean usually requires a narrow packet.</p><p><b>Width check.</b> Integrating the continuity equation with weight <span class=\"fl-inline\">x^2</span> gives <span class=\"fl-inline\">d\\langle x^2\\rangle/dt=2\\int xj\\,dx</span>. Subtract the derivative of <span class=\"fl-inline\">\\langle x\\rangle^2</span> to get</p><span class=\"fl-display\">\\frac{d(\\Delta x)^2}{dt}=2\\int(x-\\langle x\\rangle)j\\,dx.</span><p>Outward flow on both sides of the center increases the width even when the net current integral vanishes.</p>",
    "heading": "Worked Example 9 - Ehrenfest force",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A beam of momentum <span class=\"fl-inline\">p</span> and speed <span class=\"fl-inline\">v</span> crosses a strip of length <span class=\"fl-inline\">w</span> along <span class=\"fl-inline\">x</span>. A weak potential <span class=\"fl-inline\">V(y)</span> varies slowly across the beam. Find its small deflection and decide when the strip acts like a focusing lens.</p><p><b>Solution.</b> Approximate each path inside the strip as straight with transit time <span class=\"fl-inline\">w/v</span>. The extra action divided by <span class=\"fl-inline\">\\hbar</span> gives the phase shift. Its transverse slope is the change in transverse wave number.</p><span class=\"fl-display\">\\delta\\phi(y)=-\\frac{wV(y)}{\\hbar v},\\qquad</span><span class=\"fl-display\">\\delta k_y=-\\frac{wV'(y)}{\\hbar v}.</span><p>Divide by <span class=\"fl-inline\">k_x=p/\\hbar</span> to get <span class=\"fl-inline\">\\delta\\theta\\simeq-wV'(y)/(pv)</span>. This ratio is dimensionless. The momentum change <span class=\"fl-inline\">\\hbar\\delta k_y</span> equals the impulse <span class=\"fl-inline\">F_y w/v</span> with <span class=\"fl-inline\">F_y=-V'(y)</span>.</p><p><b>Focusing check.</b> For <span class=\"fl-inline\">V(y)=Ky^2/2</span> with <span class=\"fl-inline\">K&gt;0</span>, rays above and below the axis turn toward it. Setting <span class=\"fl-inline\">y+f\\delta\\theta=0</span> gives <span class=\"fl-inline\">f=pv/(Kw)</span>, independent of entry height in this approximation. Higher powers in <span class=\"fl-inline\">V</span> can make the crossing distance depend on <span class=\"fl-inline\">y</span>, causing aberration.</p>",
    "heading": "Worked Example 10 - Phase-front deflection",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Prepare a spin along <span class=\"fl-inline\">+x</span> and apply <span class=\"fl-inline\">H=-\\mu B\\sigma_z</span> with <span class=\"fl-inline\">\\mu B&gt;0</span>. Determine the signed azimuth and <span class=\"fl-inline\">+y</span> probability. How does a muon survival factor affect the count rate?</p><p><b>Solution.</b> Write <span class=\"fl-inline\">a=\\mu B/\\hbar</span>. The initial <span class=\"fl-inline\">z</span> amplitudes are each <span class=\"fl-inline\">1/\\sqrt2</span>, but their energies are <span class=\"fl-inline\">-\\mu B</span> and <span class=\"fl-inline\">+\\mu B</span>. Hence</p><span class=\"fl-display\">C_\\pm(t)=\\frac{e^{\\pm iat}}{\\sqrt2},\\qquad</span><span class=\"fl-display\">\\frac{C_-}{C_+}=e^{-2iat}.</span><p>The relative phase is the azimuth, so <span class=\"fl-inline\">\\phi=-2at</span> modulo <span class=\"fl-inline\">2\\pi</span>. The positive <span class=\"fl-inline\">y</span> bra is <span class=\"fl-inline\">(1,-i)/\\sqrt2</span>. Its projection gives</p><span class=\"fl-display\">P(+y)=\\frac{|e^{iat}-i e^{-iat}|^2}{4}</span><span class=\"fl-display\">=\\frac{1-\\sin(2at)}{2}.</span><p>At <span class=\"fl-inline\">t=0</span> the probability is <span class=\"fl-inline\">1/2</span>. At <span class=\"fl-inline\">t=\\pi/(4a)</span> the spin points along <span class=\"fl-inline\">-y</span> and the probability vanishes.</p><p><b>Count check.</b> For an ideal spin-selective count model the signal scales as <span class=\"fl-inline\">N_0e^{-t/\\tau_\\mu}P(+y)</span> with <span class=\"fl-inline\">\\tau_\\mu\\approx2.2\\,\\mathrm{\\mu s}</span>. The exponential reduces available counts. It does not change the probability conditioned on survival or the signed precession rate.</p>",
    "heading": "Worked Example 11 - Spin phase evolution",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For the same initial <span class=\"fl-inline\">+x</span> preparation and Hamiltonian <span class=\"fl-inline\">-\\mu B\\sigma_z</span>, find the return probability to <span class=\"fl-inline\">+x</span>. Can this signal alone reveal the field polarity?</p><p><b>Solution.</b> The two energy components contribute coherently to the return amplitude. Put <span class=\"fl-inline\">a=\\mu B/\\hbar</span>. Taking the inner product with the initial ket gives</p><span class=\"fl-display\">A_{+x}=\\tfrac12(e^{iat}+e^{-iat})=\\cos(at),</span><span class=\"fl-display\">P(+x,t)=\\cos^2(at)=\\frac{1+\\cos(2at)}2.</span><p>The negative <span class=\"fl-inline\">x</span> probability is <span class=\"fl-inline\">\\sin^2(at)</span>. Their sum is one, and the oscillation angular frequency is <span class=\"fl-inline\">2|a|</span>.</p><p><b>Reversal check.</b> Reversing <span class=\"fl-inline\">B</span> changes <span class=\"fl-inline\">a</span> to <span class=\"fl-inline\">-a</span>, leaving the cosine squared fixed. The spin precesses in the opposite sense. A <span class=\"fl-inline\">y</span> analyzer detects this because the sine term in <span class=\"fl-inline\">P(+y)</span> changes sign.</p>",
    "heading": "Worked Example 12 - Precession probability",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A metastable alpha cluster encounters a barrier about <span class=\"fl-inline\">10^{21}</span> times per second. Its transmission probability per encounter is <span class=\"fl-inline\">10^{-38}</span>. Estimate the mean lifetime and the effect of increasing the tunneling exponent <span class=\"fl-inline\">2G</span> by <span class=\"fl-inline\">\\ln 10</span>.</p><p><b>Solution.</b> With independent attempts at rate <span class=\"fl-inline\">\\nu</span>, survival after time <span class=\"fl-inline\">t</span> is approximately <span class=\"fl-inline\">(1-T)^{\\nu t}</span>. For <span class=\"fl-inline\">T\\ll1</span>, <span class=\"fl-inline\">\\ln(1-T)\\simeq-T</span>, so survival is <span class=\"fl-inline\">e^{-\\Gamma t}</span> with</p><span class=\"fl-display\">\\Gamma\\simeq\\nu T=10^{-17}\\,\\mathrm{s^{-1}},</span><span class=\"fl-display\">\\tau=\\Gamma^{-1}\\simeq10^{17}\\,\\mathrm s.</span><p>Dividing by <span class=\"fl-inline\">3.16\\times10^7\\,\\mathrm{s/yr}</span> gives about <span class=\"fl-inline\">3.2\\times10^9</span> years. This is the mean lifetime. The half-life is <span class=\"fl-inline\">\\tau\\ln2</span>.</p><p><b>Sensitivity check.</b> For <span class=\"fl-inline\">T\\propto e^{-2G}</span>, raising <span class=\"fl-inline\">2G</span> by <span class=\"fl-inline\">\\ln10</span> divides the escape probability by ten and multiplies the lifetime by ten at fixed attempt rate. A higher alpha energy usually shortens the forbidden interval and reduces the decay exponent, increasing transmission and shortening the lifetime.</p>",
    "heading": "Worked Example 13 - Alpha lifetime scale",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why can a stationary state have a time-dependent amplitude?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A stationary state evolves as <span class=\"fl-inline\">e^{-iEt/\\hbar}</span> times its initial ket. The factor has magnitude one and is the same for the entire state. Its phase cancels from every probability for a fixed measurement, although the amplitude itself rotates in the complex plane.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is a finite-lived excited level not an exact energy eigenstate?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> An exact energy eigenstate of the closed atom-plus-field system evolves by one common phase and cannot have a decreasing survival probability. An initially excited atom coupled to radiation overlaps a range of energy eigenstates. Their changing relative phases allow the population to decay and give the spectral line a finite width.</p>"
   },
   {
    "body": "<p><b>Question.</b> What moves at the group velocity?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Nearby momenta interfere to form a slowly varying envelope. For a narrow packet the envelope and its probability maximum move approximately at <span class=\"fl-inline\">d\\omega/dk=dE/dp</span>. Variation of that slope across the occupied momenta causes spreading.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does a constant potential cause a force?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A spatially constant potential gives <span class=\"fl-inline\">-\\nabla V=0</span> wherever it is uniform. Applying it to the whole wave function adds only a common phase. A boundary at which the potential changes may exert a force, and a shift confined to one path can alter interference.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does tunneling violate energy conservation?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The same temporal factor <span class=\"fl-inline\">e^{-iEt/\\hbar}</span> appears on both sides of a static barrier and inside it. In the forbidden region the spatial solutions are exponential. An outgoing particle in the original exterior potential has the same kinetic energy as the incident particle.</p>"
   },
   {
    "body": "<p><b>Question.</b> When does Ehrenfest motion look Newtonian?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> When the force varies little across a narrow packet, <span class=\"fl-inline\">\\langle F(x)\\rangle</span> is close to <span class=\"fl-inline\">F(\\langle x\\rangle)</span>. A linear force obeys the equality exactly for any width. The equality for the center still leaves the packet free to spread.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is a broad packet's mean not automatically a classical trajectory?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A packet split into two well-separated equal lobes can have its mean in an almost empty region between them. For a nonlinear force, averaging the forces on the lobes can also differ from evaluating the force at that mean position.</p>"
   },
   {
    "body": "<p><b>Question.</b> What sets spin-precession frequency in the stated model?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The <span class=\"fl-inline\">z</span> components have energies <span class=\"fl-inline\">-\\mu B</span> and <span class=\"fl-inline\">+\\mu B</span>. Their relative phase therefore evolves at signed rate <span class=\"fl-inline\">-2\\mu B/\\hbar</span> for the stated ordering. The measured angular frequency is its magnitude. Reversing the field reverses the sense of precession.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 27,
  "groups": [
   {
    "body": "<p>Stationary does not mean phase-free, spatially fixed, or classically motionless; it means that a single energy phase cancels from time-independent probabilities. A finite-lived excited atom is not an exact isolated energy eigenstate. A plane wave is not a localized particle, and phase velocity is not the packet or signal velocity. A constant potential produces no force when it acts universally, though a path-dependent potential creates measurable relative phase. Tunneling neither borrows energy nor supplies a hidden classical route through the barrier. Ehrenfest's theorem governs averages and yields one Newtonian trajectory only with localization and smoothness assumptions. Spin precession is quantum relative-phase evolution; the level splitting is <i>2μ B</i>, so the direction precesses at <i>2μ B/</i>ℏ.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Time-independent energy eigenstates evolve by <span class=\"fl-inline\">e^{-iEt/\\hbar}</span>, leaving their probabilities stationary; coherent energy differences produce beats. Free momentum states have phase <span class=\"fl-inline\">e^{i(\\mathbf{p}\\cdot\\mathbf{r}-Et)/\\hbar}</span>, wavelength <i>h/p</i>, and packet group velocity ∇ <b><i><sub>p</sub></i></b> <i>E</i>. Potential energy enters the Hamiltonian and phase: universal constants are global offsets, static spatial changes conserve total energy, and forbidden regions have exponential scale <i>κ=√(2M(V-E))/</i>ℏ. Ehrenfest relations are exact for first moments, while Newton's law requires a narrow packet in a smooth potential. In a uniform magnetic field, two spin components acquire opposite phases; their relative rate <i>2μ B/</i>ℏ rotates the Bloch direction and produces transverse probabilities such as <i>cos<sup>2</sup>(μ Bt/</i>ℏ<i>)</i>.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">E=\\hbar \\omega =Mc^2,\\quad |\\psi (t)\\rangle =e^{-iEt/\\hbar }|E\\rangle ,\\quad\\Delta p=0\\Rightarrow\\Delta x\\to\\infty,\\quad\\Delta\\omega =\\frac{E_2-E_1}\\hbar</span>",
    "heading": "7-1 Atoms at rest; stationary states"
   },
   {
    "body": "<span class=\"fl-display\">\\Phi=-\\frac{P_\\mu  X^\\mu }\\hbar =\\frac{\\mathbf p\\cdot \\mathbf r-Et}\\hbar ,\\quad E^2=p^2c^2+M^2c^4,\\quad\\mathbf v_g=\\nabla _{\\mathbf p}E</span>",
    "heading": "7-2 Uniform motion"
   },
   {
    "body": "<span class=\"fl-display\">i\\hbar \\frac{\\partial \\psi }{\\partial t}=\\left[-\\frac{\\hbar ^2}{2M}\\nabla ^2+V\\right]\\psi ,\\quad E=\\frac{p^2}{2M}+V,\\quad\\kappa=\\frac{\\sqrt{2M(V-E)}}\\hbar</span>",
    "heading": "7-3 Potential energy; energy conservation"
   },
   {
    "body": "<span class=\"fl-display\">\\frac{d\\langle \\mathbf r\\rangle }{dt}=\\frac{\\langle \\mathbf p\\rangle }M,\\quad\\frac{d\\langle \\mathbf p\\rangle }{dt}=-\\langle \\nabla  V\\rangle ,\\quad\\langle \\nabla  V\\rangle \\simeq\\nabla  V(\\langle \\mathbf r\\rangle )</span>",
    "heading": "7-4 Forces; the classical limit"
   },
   {
    "body": "<span class=\"fl-display\">C_+(t)=C_+(0)e^{i\\mu  Bt/\\hbar },\\quad C_-(t)=C_-(0)e^{-i\\mu  Bt/\\hbar },\\quad\\frac{d\\phi }{dt}=-\\frac{2\\mu  B}\\hbar ,\\quad|\\omega _L|=\\frac{2\\mu  B}\\hbar</span>",
    "heading": "7-5 The \"precession\" of a spin one-half particle"
   },
   {
    "body": "<ul><li><b>Stationary state.</b> Energy eigenstate whose time dependence is one common phase.</li><li><b>Dynamical phase.</b> Factor <span class=\"fl-inline\">e^{-iEt/\\hbar}</span> accumulated by an energy component.</li><li><b>Quantum beat.</b> Observable oscillation from interference of different energy components.</li><li><b>Lifetime broadening.</b> Energy or frequency width associated with finite survival time.</li><li><b>Plane wave.</b> Ideal definite-momentum amplitude of uniform spatial magnitude.</li><li><b>De Broglie wavelength.</b> Matter-wave wavelength <i>h/p</i>.</li><li><b>Group velocity.</b> Derivative of energy with respect to momentum for a narrow packet.</li><li><b>Wave packet.</b> Localized interference envelope built from multiple momenta.</li><li><b>Potential energy.</b> Position- and possibly time-dependent Hamiltonian contribution.</li><li><b>Evanescent amplitude.</b> Exponential spatial solution in a classically forbidden region.</li><li><b>Tunneling.</b> Nonzero transmission through a finite forbidden region.</li><li><b>Ehrenfest theorem.</b> Exact equations relating rates of expectation values to mean velocity and force.</li><li><b>Classical limit.</b> Regime where localized quantum evolution approximates classical motion.</li><li><b>Phase gradient.</b> Spatial rate of quantum phase associated with momentum.</li><li><b>Magnetic-energy splitting.</b> Difference between spin-component energies in a field.</li><li><b>Larmor precession.</b> Rotation of spin measurement direction caused by relative magnetic phases.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
