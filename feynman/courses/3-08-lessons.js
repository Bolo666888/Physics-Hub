Feynman.add('3-08', 'lessons', [
 {
  "id": "1",
  "title": "Amplitudes and vectors",
  "page": 3,
  "groups": [
   {
    "body": "<p>How can every transition amplitude be represented geometrically while preserving the essential order and complex conjugation of quantum amplitudes?</p>"
   },
   {
    "body": "<p>Represent a pure preparation by a ket in a complex inner-product space. A measurement alternative is represented by a ket or, when used as an outcome amplitude, its dual bra. Addition and scalar multiplication describe coherent superposition. The inner product is linear in the ket and conjugate-linear in the bra; this convention fixes the order of all later component formulas.</p><span class=\"fl-display\">A(\\phi \\leftarrow\\psi )=\\langle \\phi |\\psi \\rangle ,\\quad\\langle \\psi |\\phi \\rangle =\\langle \\phi |\\psi \\rangle ^*,\\quad\\langle \\psi |\\psi \\rangle =1</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Choose any orthonormal set and view the amplitudes as components of one abstract vector. Reversing source and destination reverses bra and ket, so the amplitude is conjugated rather than generally unchanged. Sesquilinearity follows from the demand that the squared length be real and nonnegative: multiplying a ket by <i>z</i> multiplies its norm expression by <i>z<sup>*</sup>z</i>. Orthogonal states have zero inner product and are perfectly distinguishable within the stated measurement. The Born probability for a normalized outcome is the squared modulus of the corresponding projection.</p><p><b>Reasoning audit for Amplitudes and vectors.</b> Rebuild the argument around its controlling question: How can every transition amplitude be represented geometrically while preserving the essential order and complex conjugation of quantum amplitudes? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The state vector is not an arrow in ordinary three-dimensional space. It is an abstract carrier of all amplitudes relative to a chosen complete set of alternatives. Its ray, rather than one phase-labelled vector, represents the physical pure state: multiplying by one global phase leaves every transition probability unchanged. Relative phases remain physical because they alter projections after components are recombined.</p><p><b>Operational reading.</b> In Amplitudes and vectors, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is Complex state vectors organize polarization, spin, molecular levels, interferometers, quantum information, and every basis-dependent amplitude table. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>A normalized state has unit self-overlap. The reversed overlap is the complex conjugate. Cauchy-Schwarz keeps every normalized transition probability at most one. Orthogonal vectors give zero probability. If both states receive the same unit phase, the probability is unchanged.</p><p><b>Targeted audit.</b> For Amplitudes and vectors, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: The expression ⟨<i>φ|ψ</i>⟩ is not an ordinary real dot product. Exchanging its arguments complex-conjugates the result, and the order records preparation versus tested outcome.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>A ket describes a pure state of the chosen system. Statistical mixtures require a density operator, and an open subsystem may not have its own ket after entanglement. The chosen Hilbert space can be an effective truncation rather than the complete description of nature.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The expression ⟨<i>φ|ψ</i>⟩ is not an ordinary real dot product. Exchanging its arguments complex-conjugates the result, and the order records preparation versus tested outcome.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Complex state vectors organize polarization, spin, molecular levels, interferometers, quantum information, and every basis-dependent amplitude table.</p><p><b>Transfer task.</b> Starting from Amplitudes and vectors, change one apparatus setting or one model parameter in this application: Complex state vectors organize polarization, spin, molecular levels, interferometers, quantum information, and every basis-dependent amplitude table. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-08T-05-20.webp\" alt=\"State Vectors · basis 1 · basis 2 · state vector · components · complex amplitudes · a ket is an abstract vector; basis amplitudes are its coordinates\"></button><figcaption>Complex state vectors, rays, bras, and ordered projection amplitudes.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Two normalized preparation vectors obey <span class=\"fl-inline\">\\langle a|b\\rangle=(1+i)/2</span>. A perfect filter for <span class=\"fl-inline\">|a\\rangle</span> is placed in the beam. What fraction of particles from <span class=\"fl-inline\">|b\\rangle</span> also passes it? Construct the part of <span class=\"fl-inline\">|b\\rangle</span> that the filter removes.</p><p>The transmission probability is the squared length of the projection onto <span class=\"fl-inline\">a</span>.</p><span class=\"fl-display\">|\\langle a|b\\rangle|^2=|1+i|^2/4=1/2.</span><p>Subtract the parallel component to get <span class=\"fl-inline\">|r\\rangle=|b\\rangle-|a\\rangle(1+i)/2</span>. Its overlap with <span class=\"fl-inline\">a</span> vanishes, and its squared norm is <span class=\"fl-inline\">1-1/2=1/2</span>. Thus <span class=\"fl-inline\">\\sqrt2\\,|r\\rangle</span> is a normalized state that this filter rejects with certainty. The original <span class=\"fl-inline\">|b\\rangle</span> has a component in both channels.</p>",
    "heading": "Worked example - Can a filter distinguish two nonorthogonal states perfectly?",
    "kind": "example"
   },
   {
    "body": "<p>Could an ideal lossless device first send <span class=\"fl-inline\">|a\\rangle</span> and <span class=\"fl-inline\">|b\\rangle</span> into two orthogonal states of the full apparatus with certainty? Use the inner product.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>A unitary device preserves <span class=\"fl-inline\">\\langle Ua|Ub\\rangle=\\langle a|b\\rangle</span>. The initial overlap is nonzero, while orthogonal records would have zero overlap. No unitary mapping with the apparatus initially in the same state can implement that perfect deterministic separation.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Resolving state vectors",
  "page": 5,
  "groups": [
   {
    "body": "<p>How does a complete orthonormal basis turn an abstract state into components, and why do different bases describe the same physical ray?</p>"
   },
   {
    "body": "<p>Let <i>|i</i>⟩ be orthonormal and complete in the relevant Hilbert space. Insert the identity between states or operators. Components <i>C<sub>i</sub>=</i>⟨ <i>i|ψ</i>⟩ depend on the basis, whereas norms, transition amplitudes, spectra, and correctly transformed predictions do not. More generally, a physical device or operator <i>A</i> is specified by matrix elements <i>A<sub>ij</sub>=</i>⟨ <i>i|A|j</i>⟩. Acting on an input <i>|φ</i>⟩ produces <i>|ψ</i>⟩<i>=A|φ</i>⟩. If a second device <i>B</i> follows <i>A</i>, the total operator is <i>BA</i>, because <i>A</i> acts first on the ket. In a continuous basis, sums become integrals and Kronecker deltas become Dirac deltas.</p><span class=\"fl-display\">I=\\sum_i|i\\rangle \\langle  i|,\\quad A=\\sum_{ij}|i\\rangle  A_{ij}\\langle  j|,\\quad|\\psi \\rangle =A|\\phi \\rangle ,\\quad\\langle \\chi |A|\\phi \\rangle =\\sum_{ij}\\langle \\chi |i\\rangle  A_{ij}\\langle  j|\\phi \\rangle ,\\quad|\\psi _\\mathrm{out}\\rangle =BA|\\phi \\rangle</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Act with completeness on <i>|ψ</i>⟩, identify <i>C<sub>i</sub></i>, and expand the bra as ⟨<i>φ|=Σ<sub>i</sub>D<sub>i</sub><sup>*</sup></i>⟨ <i>i|</i>. Orthonormality collapses the double sum to <i>Σ<sub>i</sub>D<sub>i</sub><sup>*</sup>C<sub>i</sub></i>. For an arbitrary operator, insert one identity on each side of <i>A</i>: this gives <i>A=Σ<sub>ij</sub>|i</i>⟩ <i>A<sub>ij</sub></i>⟨ <i>j|</i> and the measurable transition amplitude ⟨<i>χ|A|φ</i>⟩<i>=Σ<sub>ij</sub></i>⟨<i>χ|i</i>⟩ <i>A<sub>ij</sub></i>⟨ <i>j|φ</i>⟩. Component multiplication reads <i>ψ<sub>i</sub>=Σ<sub>j</sub>A<sub>ij</sub>φ<sub>j</sub></i>. For two devices, first compute <i>ψ<sub>i</sub>=Σ<sub>j</sub>A<sub>ij</sub>φ<sub>j</sub></i>, then <i>η<sub>k</sub>=Σ<sub>i</sub>B<sub>ki</sub>ψ<sub>i</sub>=Σ<sub>ij</sub>B<sub>ki</sub>A<sub>ij</sub>φ<sub>j</sub></i>; hence the ordered matrix is <i>BA</i>, not <i>AB</i>. A unitary basis change <i>S</i> preserves the identity and inner products because <i>S</i><sup>†</sup> <i>S=I</i>. The same abstract ket therefore has different coordinate columns related by a unitary transformation; operators change by the corresponding similarity transformation.</p><p><b>Reasoning audit for Resolving state vectors.</b> Rebuild the argument around its controlling question: How does a complete orthonormal basis turn an abstract state into components, and why do different bases describe the same physical ray? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Resolving a vector is a bookkeeping choice linked to an experimental question. A spin state convenient in a <i>z</i>-measurement basis may be inconvenient in an <i>x</i>-basis, but no new physical state has been created by rewriting it. The same matrix algebra also represents laboratory action: <i>A</i> maps an input state to an output state, while its element <i>A<sub>ij</sub></i> is an amplitude from input basis alternative <i>j</i> to output alternative <i>i</i>. Completeness is the statement that no alternative inside the model has been omitted; incompleteness can make probabilities fail to sum to one.</p><p><b>Operational reading.</b> In Resolving state vectors, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is Basis resolution underlies matrix mechanics, spectral decomposition, numerical diagonalization, quantum tomography, and changes between position, momentum, spin, and molecular-orbital descriptions. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Taking the norm gives <i>Σ<sub>i</sub>|C<sub>i</sub>|<sup>2</sup>=1</i>. Inserting the identity twice changes nothing. Under a unitary basis change the component norm is invariant. If one basis vector equals the state, its component has unit magnitude and all orthogonal components vanish.</p><p><b>Targeted audit.</b> For Resolving state vectors, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: Components are not intrinsic properties attached to a ket. They are amplitudes relative to specified basis alternatives and change when the basis changes.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Finite sums apply only to finite models. Position and momentum bases involve generalized states and integrals. A truncated basis can be accurate at low energy yet miss leakage, continuum channels, or internal excitations.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Components are not intrinsic properties attached to a ket. They are amplitudes relative to specified basis alternatives and change when the basis changes.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Basis resolution underlies matrix mechanics, spectral decomposition, numerical diagonalization, quantum tomography, and changes between position, momentum, spin, and molecular-orbital descriptions.</p><p><b>Transfer task.</b> Starting from Resolving state vectors, change one apparatus setting or one model parameter in this application: Basis resolution underlies matrix mechanics, spectral decomposition, numerical diagonalization, quantum tomography, and changes between position, momentum, spin, and molecular-orbital descriptions. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-08T-07-18.webp\" alt=\"Basis Resolution · state · Resolution · sum of projections · completeness reconstructs a state from its projections on an orthonormal basis\"></button><figcaption>A complete basis resolves one abstract ket into coordinate amplitudes and reconstructs it.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>In a three-dimensional space a proposed resolution of the identity uses <span class=\"fl-inline\">|u\\rangle=(|1\\rangle+|2\\rangle)/\\sqrt2</span> and <span class=\"fl-inline\">|v\\rangle=(|1\\rangle-|2\\rangle)/\\sqrt2</span>. Apply it to <span class=\"fl-inline\">|\\psi\\rangle=(|1\\rangle+i|2\\rangle+2|3\\rangle)/\\sqrt6</span>.</p><p>The two overlaps are <span class=\"fl-inline\">(1+i)/\\sqrt{12}</span> and <span class=\"fl-inline\">(1-i)/\\sqrt{12}</span>. Adding their squared magnitudes gives <span class=\"fl-inline\">1/3</span>, although the input was normalized. Reconstruct the vector carried by those outcomes.</p><span class=\"fl-display\">|u\\rangle\\langle u|\\psi\\rangle+|v\\rangle\\langle v|\\psi\\rangle=\\frac{|1\\rangle+i|2\\rangle}{\\sqrt6}.</span><p>The omitted <span class=\"fl-inline\">|3\\rangle</span> component has probability <span class=\"fl-inline\">4/6=2/3</span>. The pair is orthonormal and complete only within its own two-dimensional span. Adding the third projector restores the full identity.</p>",
    "heading": "Worked example - Diagnosing a missing basis vector",
    "kind": "example"
   },
   {
    "body": "<p>If a device discards the third channel and keeps the other two coherent, what normalized state describes the transmitted particles? What was the success probability?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The surviving vector has norm <span class=\"fl-inline\">\\sqrt{1/3}</span>. Dividing by it gives <span class=\"fl-inline\">(|1\\rangle+i|2\\rangle)/\\sqrt2</span>. This normalization describes the survivors. The probability of entering that ensemble remains <span class=\"fl-inline\">1/3</span> of the original beam.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "What are the base states of the world?",
  "page": 7,
  "groups": [
   {
    "body": "<p>What determines a useful basis for a real physical problem, and does quantum mechanics prescribe one permanently privileged list of elementary alternatives?</p>"
   },
   {
    "body": "<p>The abstract theory permits any complete orthonormal basis. Physics supplies a Hilbert space and Hamiltonian appropriate to the degrees of freedom and energy scale. For one electron, a useful free-particle basis can label each ket by momentum and one <i>z</i>-spin outcome, <i>|</i> <b><i>p</i></b> <i>,s<sub>z</sub></i>⟩. For many particles, a complete product description requires the joint list of all momenta and spin labels before identical-particle symmetry is enforced. One may instead use positions, field configurations, energy eigenstates, localized orbitals, or detector outcomes. Composite systems use tensor products, and identical particles require the appropriate symmetry sector.</p><span class=\"fl-display\">\\mathcal H_{AB}=\\mathcal H_A\\otimes\\mathcal H_B,\\quad|\\psi \\rangle =\\sum_{ij}C_{ij}|i\\rangle _A|j\\rangle _B,\\quad\\sum_{ij}|C_{ij}|^2=1</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Begin with operationally distinguishable alternatives and ask whether they span every preparation relevant to the experiment. Tensor products enumerate joint alternatives for distinguishable subsystems. Thus one electron may need <b><i>p</i></b> and <i>s<sub>z</sub></i>, whereas <i>N</i> particles need amplitudes over all joint <i>(</i> <b><i>p</i></b><i><sub>1</sub>,s<sub>1</sub>;...;</i> <b><i>p</i></b><i><sub>N</sub>,s<sub>N</sub>)</i> alternatives. Coefficients that cannot factor as <i>a<sub>i</sub> b<sub>j</sub></i> describe entanglement. At different resolutions, the useful description can change. Treating a hydrogen atom as one structureless object can be adequate when available energies remain below roughly <i>10 eV</i>, near the first electronic excitation scale, and the atom stays in its ground internal state. The same one-object basis misses excitation, ionization, and internal transition amplitudes once that scale is approached. A rigid molecule similarly requires rotational, vibrational, electronic, nuclear, and field states at higher energy. Quantum field theory ultimately treats variable particle number and field modes, so a fixed few-particle basis is an approximation.</p><p><b>Reasoning audit for What are the base states of the world?.</b> Rebuild the argument around its controlling question: What determines a useful basis for a real physical problem, and does quantum mechanics prescribe one permanently privileged list of elementary alternatives? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>There is no universal basis printed on nature independent of the question. An energy basis makes stationary evolution simple; a position-like basis makes localization and detector geometry simple. A basis is not an assertion that all its labels possess definite values before measurement. It is a coordinate frame for amplitudes and, when tied to apparatus, a set of distinguishable outcomes.</p><p><b>Operational reading.</b> In What are the base states of the world?, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is Model-space choice controls atomic structure, molecular chemistry, condensed-matter approximations, quantum-field calculations, and scalable quantum simulation. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Count dimensions under tensor products. Verify normalization over every retained joint alternative. For an electron basis, check that both momentum and spin labels are summed or integrated. For a ground-state hydrogen truncation, compare every perturbation, collision energy, and drive frequency with the roughly <i>10 eV</i> internal-excitation scale. Test whether a proposed state factors; if it does not, subsystem amplitudes cannot replace the joint state. Increase the basis and confirm low-energy predictions converge.</p><p><b>Targeted audit.</b> For What are the base states of the world?, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: Choosing a basis does not force the system to be secretly in one basis vector. A superposition is a legitimate state, and another basis can represent that same state with a different list of amplitudes.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Effective degrees of freedom fail when omitted excitations become accessible. Relativistic interactions may change particle number. Gauge constraints and identical-particle symmetrization mean that naive tensor-product labels can overcount physical states. A further scientific uncertainty remains: a particle treated as fundamental at present resolution might possess internal structure revealed at a higher energy scale. Quantum mechanics tells us how to build amplitudes after the state space is chosen; experiment decides whether that choice remains adequate.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Choosing a basis does not force the system to be secretly in one basis vector. A superposition is a legitimate state, and another basis can represent that same state with a different list of amplitudes.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Model-space choice controls atomic structure, molecular chemistry, condensed-matter approximations, quantum-field calculations, and scalable quantum simulation.</p><p><b>Transfer task.</b> Starting from What are the base states of the world?, change one apparatus setting or one model parameter in this application: Model-space choice controls atomic structure, molecular chemistry, condensed-matter approximations, quantum-field calculations, and scalable quantum simulation. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-08T-09-17.webp\" alt=\"Base States World · world state · particles fields apparatus · configuration occupation outcome · a useful basis is a complete list of mutually exclusive alternatives\"></button><figcaption>Useful bases change with degrees of freedom, energy scale, and experimental question.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Two two-level systems have joint state <span class=\"fl-inline\">(|00\\rangle+|11\\rangle)/\\sqrt2</span>. Could it be written as one state of A multiplied by one state of B? Try the most general product <span class=\"fl-inline\">(a|0\\rangle+b|1\\rangle)(c|0\\rangle+d|1\\rangle)</span>.</p><p>Matching coefficients requires</p><span class=\"fl-display\">ac=bd=1/\\sqrt2,\\qquad ad=bc=0.</span><p>The first condition requires all four numbers to be nonzero, contradicting the second. The state is entangled. In the product basis each subsystem separately gives equal probabilities for zero and one, while their joint results agree on every trial.</p>",
    "heading": "Worked example - Recognizing when separate state descriptions fail",
    "kind": "example"
   },
   {
    "body": "<p>A source instead chooses <span class=\"fl-inline\">|00\\rangle</span> or <span class=\"fl-inline\">|11\\rangle</span> by a fair coin. What measurement distinguishes that mixture from the coherent state?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Analyze both systems in the <span class=\"fl-inline\">|\\pm\\rangle=(|0\\rangle\\pm|1\\rangle)/\\sqrt2</span> basis. The coherent state becomes <span class=\"fl-inline\">(|++\\rangle+|--\\rangle)/\\sqrt2</span> and still gives perfect agreement. Each product preparation in the mixture gives independent equal chances in this basis, so agreement occurs half the time.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "How states change with time",
  "page": 9,
  "groups": [
   {
    "body": "<p>What structural rule connects amplitudes at different times, and how do composition and probability conservation constrain that rule?</p>"
   },
   {
    "body": "<p>For an isolated system let <i>U(t<sub>2</sub>,t<sub>1</sub>)</i> map the state at <i>t<sub>1</sub></i> to the state at <i>t<sub>2</sub></i>. Successive evolution composes in chronological order. Reversibility and norm conservation make <i>U</i> unitary. A time-independent Hamiltonian generates a one-parameter unitary group; a time-dependent Hamiltonian requires time ordering but retains composition.</p><span class=\"fl-display\">|\\psi (t_2)\\rangle =U(t_2,t_1)|\\psi (t_1)\\rangle ,\\quad U(t_3,t_1)=U(t_3,t_2)U(t_2,t_1),\\quad U^\\dagger  U=I</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Resolve both endpoint states in bases and regard <i>U<sub>ij</sub>=</i>⟨ <i>i|U|j</i>⟩ as transition amplitudes. Inserting completeness at an intermediate time sums products of amplitudes over indistinguishable intermediate alternatives and yields the composition law. Conservation of every inner product gives unitarity. For a time-independent generator, repeated short steps exponentiate to <i>U(t)=</i><span class=\"fl-inline\">e^{-iHt/\\hbar}</span>. The inverse is <i>U(t<sub>1</sub>,t<sub>2</sub>)=U(t<sub>2</sub>,t<sub>1</sub>)</i><sup>†</sup>.</p><p><b>Reasoning audit for How states change with time.</b> Rebuild the argument around its controlling question: What structural rule connects amplitudes at different times, and how do composition and probability conservation constrain that rule? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Time evolution rotates state vectors in complex Hilbert space while preserving lengths and angles. Probabilities can move among basis alternatives even though the total remains one. The propagator depends on the physical Hamiltonian, not on which coordinate basis is used to display its matrix.</p><p><b>Operational reading.</b> In How states change with time, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is Propagators describe gates, scattering, spectroscopy, control pulses, molecular dynamics, and the reconstruction of histories through intermediate completeness relations. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Set the two times equal to obtain <i>I</i>. Compose three times in either grouping and obtain the same map. Apply <i>U</i><sup>†</sup> <i>U</i> to verify normalization. For <i>H=0</i>, evolution is the identity; for one energy eigenstate, it reduces to one phase.</p><p><b>Targeted audit.</b> For How states change with time, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: Unitarity does not freeze each basis probability. It preserves the total inner product while allowing coherent transfer among components.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Unitary evolution applies to a closed system. A subsystem coupled to an unobserved environment may evolve nonunitarily when described alone, though the enlarged system remains unitary. Ideal instantaneous projections are a separate measurement update, not ordinary isolated propagation.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Unitarity does not freeze each basis probability. It preserves the total inner product while allowing coherent transfer among components.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Propagators describe gates, scattering, spectroscopy, control pulses, molecular dynamics, and the reconstruction of histories through intermediate completeness relations.</p><p><b>Transfer task.</b> Starting from How states change with time, change one apparatus setting or one model parameter in this application: Propagators describe gates, scattering, spectroscopy, control pulses, molecular dynamics, and the reconstruction of histories through intermediate completeness relations. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-08T-11-16.webp\" alt=\"Time Evolution · state Hamiltonian derivative new state · the Hamiltonian converts present amplitudes into their rates of change\"></button><figcaption>Unitary propagators compose through intermediate times and preserve inner products.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A pulse <span class=\"fl-inline\">A</span> swaps two basis vectors, while a pulse <span class=\"fl-inline\">B</span> multiplies only the second by <span class=\"fl-inline\">i</span>. The system starts in <span class=\"fl-inline\">(|1\\rangle+|2\\rangle)/\\sqrt2</span>. Find the final state when <span class=\"fl-inline\">A</span> acts first, and determine how to recover the input for every initial state.</p><p>The swap leaves this particular input unchanged. The phase pulse then gives <span class=\"fl-inline\">(|1\\rangle+i|2\\rangle)/\\sqrt2</span>. The total evolution is <span class=\"fl-inline\">U=BA</span>. A lossless reversal has to undo the last pulse before the first.</p><span class=\"fl-display\">U^\\dagger=A^\\dagger B^\\dagger,\\qquad U^\\dagger U=A^\\dagger B^\\dagger BA=I.</span><p>Here <span class=\"fl-inline\">B^\\dagger</span> multiplies the second component by <span class=\"fl-inline\">-i</span> and <span class=\"fl-inline\">A^\\dagger=A</span>. The operator proof shows the procedure restores every input, including ones for which the initial swap makes an observable difference.</p>",
    "heading": "Worked example - Reversing a sequence of two pulses",
    "kind": "example"
   },
   {
    "body": "<p>What if the same two inverse operations are applied in the original chronological order to the specified final state? Would the result differ just by a common phase?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Swapping first gives <span class=\"fl-inline\">(i|1\\rangle+|2\\rangle)/\\sqrt2</span>. The inverse phase pulse produces <span class=\"fl-inline\">i(|1\\rangle-|2\\rangle)/\\sqrt2</span>. Its overlap with the initial equal sum is zero. The incorrect order changed a relative phase and is detectable.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The Hamiltonian matrix",
  "page": 11,
  "groups": [
   {
    "body": "<p>How does the infinitesimal generator of time evolution become a matrix, and why must it be Hermitian for a closed system?</p>"
   },
   {
    "body": "<p>Over a short interval <i>Δ t</i>, smooth evolution differs only slightly from the identity. Define <i>H</i> by the first-order change. Its matrix elements in basis <i>|i</i>⟩ couple amplitudes. Diagonal elements set local phase rates; off-diagonal elements transfer amplitude. Closed-system norm conservation requires Hermiticity.</p><span class=\"fl-display\">U_{ij}(t+\\Delta t,t)=\\delta _{ij}-\\frac i\\hbar  H_{ij}\\Delta t+O(\\Delta t^2),\\quad i\\hbar \\frac{dC_i}{dt}=\\sum_j H_{ij}C_j,\\quad H_{ij}^*=H_{ji}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Insert the short-time expansion into <i>C<sub>i</sub>(t+Δ t)=Σ<sub>j</sub>U<sub>ij</sub>C<sub>j</sub>(t)</i>, subtract <i>C<sub>i</sub>(t)</i>, divide by <i>Δ t</i>, and take the limit. Now evaluate <i>(d)/(dt)Σ<sub>i</sub>|C<sub>i</sub>|<sup>2</sup></i>. Cancellation for every possible state demands <i>H=H</i><sup>†</sup>. Conversely a Hermitian <i>H</i> generates unitary evolution. In a new basis <i>H'=S</i><sup>†</sup> <i>H S</i>; its entries change, but its real eigenvalues and physical transition predictions do not.</p><p><b>Reasoning audit for The Hamiltonian matrix.</b> Rebuild the argument around its controlling question: How does the infinitesimal generator of time evolution become a matrix, and why must it be Hermitian for a closed system? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The Hamiltonian is both the energy observable and the time-translation generator. Matrix elements are not probabilities: an off-diagonal energy couples states, and its phase affects dynamics. Diagonalizing <i>H</i> finds stationary states; keeping a localized basis may better reveal transfer mechanisms.</p><p><b>Operational reading.</b> In The Hamiltonian matrix, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is Hamiltonian matrices are the engine of coupled-level dynamics, tight-binding models, quantum chemistry, lattice physics, numerical propagation, and quantum-computing gates. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Every <i>H<sub>ij</sub></i> has energy units. Hermiticity makes diagonal entries real and opposite off-diagonal entries complex conjugates. The derivative of total norm vanishes. Adding <i>E<sub>c</sub>I</i> contributes only a global phase. Eigenvalues of a Hermitian matrix are real.</p><p><b>Targeted audit.</b> For The Hamiltonian matrix, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: Hermitian does not mean every matrix entry is real or symmetric. In a complex basis the correct relation is <i>H<sub>ij</sub>=H<sub>ji</sub><sup>*</sup></i>.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>An effective non-Hermitian Hamiltonian can summarize decay after external channels are eliminated, but then norm loss has a physical interpretation and the full closed Hamiltonian remains Hermitian. Rapid time dependence may invalidate a constant-<i>H</i> exponential.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Hermitian does not mean every matrix entry is real or symmetric. In a complex basis the correct relation is <i>H<sub>ij</sub>=H<sub>ji</sub><sup>*</sup></i>.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Hamiltonian matrices are the engine of coupled-level dynamics, tight-binding models, quantum chemistry, lattice physics, numerical propagation, and quantum-computing gates.</p><p><b>Transfer task.</b> Starting from The Hamiltonian matrix, change one apparatus setting or one model parameter in this application: Hamiltonian matrices are the engine of coupled-level dynamics, tight-binding models, quantum chemistry, lattice physics, numerical propagation, and quantum-computing gates. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-08T-13-18.webp\" alt=\"Hamiltonian Matrix · Hamiltonian H · diagonal energies · Eigenstates · fixed phase modes · off-diagonal elements couple basis states; eigenvectors define stationary states\"></button><figcaption>A Hermitian Hamiltonian matrix generates infinitesimal amplitude flow.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Two states have equal diagonal energies set to zero and a real coupling <span class=\"fl-inline\">H_{12}=H_{21}=J&gt;0</span>. At one instant <span class=\"fl-inline\">C_1=1/\\sqrt2</span> and <span class=\"fl-inline\">C_2=i/\\sqrt2</span>. Which population begins to grow?</p><p>The evolution equations give <span class=\"fl-inline\">\\dot C_1=-iJC_2/\\hbar</span> and <span class=\"fl-inline\">\\dot C_2=-iJC_1/\\hbar</span>. To differentiate a probability, differentiate both factors of <span class=\"fl-inline\">C_1^*C_1</span>.</p><span class=\"fl-display\">\\begin{aligned}\\dot P_1&amp;=2\\operatorname{Re}(C_1^*\\dot C_1)\\\\&amp;=\\frac{2J}{\\hbar}\\operatorname{Im}(C_1^*C_2)=\\frac J\\hbar.\\end{aligned}</span><p>The second population falls at exactly the same rate. Hermiticity makes these transfers balance. Equal populations can carry a nonzero probability current because the rate also depends on the relative phase.</p>",
    "heading": "Worked example - Following the flow of probability between two components",
    "kind": "example"
   },
   {
    "body": "<p>Change only the second component from <span class=\"fl-inline\">i/\\sqrt2</span> to <span class=\"fl-inline\">1/\\sqrt2</span>. What happens to the initial rate? Will transfer start later under this same constant Hamiltonian?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The imaginary part of <span class=\"fl-inline\">C_1^*C_2</span> vanishes, so the instantaneous transfer is zero. Here the equal real superposition is also an eigenvector with energy <span class=\"fl-inline\">J</span>. It accumulates a common phase and its populations remain fixed for all times.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "The ammonia molecule",
  "page": 13,
  "groups": [
   {
    "body": "<p>How does a two-state Hamiltonian turn localized molecular configurations into stationary energy states and coherent inversion oscillations?</p>"
   },
   {
    "body": "<p>Freeze translation, rotation, ordinary vibration, and electronic excitation of an ammonia molecule. Retain only two localized configurations: nitrogen on one side or the other side of the hydrogen plane. Reflection symmetry gives equal diagonal energies <i>E<sub>0</sub></i>. Choose phases so the real off-diagonal coupling is (-A) with <i>A&gt;0</i>.</p><span class=\"fl-display\">H_{11}=H_{22}=E_0,\\quad H_{12}=H_{21}=-A,\\quad |s\\rangle =\\frac{|1\\rangle +|2\\rangle }{\\sqrt2},\\quad E_s=E_0-A,\\quad|a\\rangle =\\frac{|1\\rangle -|2\\rangle }{\\sqrt2},\\quad E_a=E_0+A</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Apply the matrix to equal and opposite component columns. The symmetric combination is lowered by <i>A</i>; the antisymmetric combination is raised by <i>A</i>. Resolve a localized initial state as <i>|1</i>⟩<i>=(|s</i>⟩<i>+|a</i>⟩<i>)/√(2)</i>, evolve the two energy phases, and recombine. One obtains <i>C<sub>1</sub>=</i><span class=\"fl-inline\">e^{-iE_0 t/\\hbar}</span><i>cos(At/</i>ℏ<i>)</i> and <i>C<sub>2</sub>=i </i><span class=\"fl-inline\">e^{-iE_0 t/\\hbar}</span><i>sin(At/</i>ℏ<i>)</i> for this coupling convention. The opposite state probability is therefore <i>sin<sup>2</sup>(At/</i>ℏ<i>)</i>, and the energy splitting is <i>2A</i>.</p><p><b>Reasoning audit for The ammonia molecule.</b> Rebuild the argument around its controlling question: How does a two-state Hamiltonian turn localized molecular configurations into stationary energy states and coherent inversion oscillations? Name the prepared state or model space, identify the mathematical quantity that is propagated, and locate the first step at which an observable probability is formed. If alternatives contribute to one detector event, state whether a physical record distinguishes them before choosing amplitude or probability addition. Finally identify the approximation in the displayed derivation whose removal would change the prediction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A localized configuration is not stationary because the Hamiltonian transfers amplitude through the inversion barrier. Stationary states respect reflection symmetry and are delocalized across the two configurations. The common <i>E<sub>0</sub></i> controls only a global phase in this subspace, while <i>A</i> controls all observable inversion dynamics.</p><p><b>Operational reading.</b> In The ammonia molecule, the preparation licenses a particular state, basis, or Hamiltonian; the evolution rule turns it into amplitudes for specified final events; and repeated detector counts test their absolute squares. Keep those three layers distinct. The practical destination of this section is The inversion doublet supplies the conceptual foundation for the ammonia maser, molecular beam separation, driven two-level resonance, and many tunneling doublets. That application is meaningful only when the state description and the actual measurement basis are both stated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>The eigenstates are orthonormal. Their energies average to <i>E<sub>0</sub></i> and split by <i>2A</i>. At <i>t=0</i>, <i>C<sub>1</sub>=1,C<sub>2</sub>=0</i>; probabilities always sum to one. Setting <i>A=0</i> freezes localized populations. Rephasing <i>|2</i>⟩ changes the sign of the displayed coupling but not observables.</p><p><b>Targeted audit.</b> For The ammonia molecule, carry out the checks above before trusting the interpretation. In addition, verify that every complex phase enters only through a convention-invariant combination, every reported probability is normalized, and every dimensional quantity has the stated units. Then take one simple limit suggested by the model and confirm that the equation approaches the expected special case. This guards directly against the section's characteristic error: The molecule is not a classical object following a definite periodic path over the barrier. The calculation predicts time-dependent probabilities from coherent energy phases; environmental localization can change that ideal behavior.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Real ammonia also translates, rotates, vibrates, collides, couples to fields, and occupies many electronic and nuclear-spin states. The two-state model isolates the inversion doublet and is reliable only when other levels are energetically and dynamically irrelevant.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The molecule is not a classical object following a definite periodic path over the barrier. The calculation predicts time-dependent probabilities from coherent energy phases; environmental localization can change that ideal behavior.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The inversion doublet supplies the conceptual foundation for the ammonia maser, molecular beam separation, driven two-level resonance, and many tunneling doublets.</p><p><b>Transfer task.</b> Starting from The ammonia molecule, change one apparatus setting or one model parameter in this application: The inversion doublet supplies the conceptual foundation for the ammonia maser, molecular beam separation, driven two-level resonance, and many tunneling doublets. Predict first which amplitude or matrix element changes, then which probability changes, and finally which recorded frequency would reveal it. This sequence turns the section into a reusable method rather than an isolated formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-08T-15-23.webp\" alt=\"Ammonia Two State · umbrella coordinate · energy · symmetric / antisymmetric pair · tunneling between two molecular configurations creates a two-state Hamiltonian\"></button><figcaption>Localized ammonia configurations combine into split stationary states and oscillate coherently.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>In the two-state ammonia model, configurations 1 and 2 have opposite dipoles <span class=\"fl-inline\">+d</span> and <span class=\"fl-inline\">-d</span>. A molecule begins in configuration 1. How does its mean dipole vary if the symmetric and antisymmetric energies are <span class=\"fl-inline\">E_0-A</span> and <span class=\"fl-inline\">E_0+A</span>?</p><p>The localized state is an equal sum of the two energy states. Factoring out the common phase, the relative phase evolves at angular frequency <span class=\"fl-inline\">2A/\\hbar</span>. Transforming back gives probabilities <span class=\"fl-inline\">\\cos^2(At/\\hbar)</span> and <span class=\"fl-inline\">\\sin^2(At/\\hbar)</span>.</p><span class=\"fl-display\">\\langle d(t)\\rangle=d(P_1-P_2)=d\\cos(2At/\\hbar).</span><p>The dipole first vanishes at <span class=\"fl-inline\">\\pi\\hbar/(4A)</span> and reaches <span class=\"fl-inline\">-d</span> at <span class=\"fl-inline\">\\pi\\hbar/(2A)</span>. A zero average at the first instant means equal configuration probabilities. A configuration measurement still gives a definite signed value in this model.</p>",
    "heading": "Worked example - Predicting a dipole signal from an inversion doublet",
    "kind": "example"
   },
   {
    "body": "<p>Would the same signal emerge from an ensemble prepared half in each localized configuration without a shared phase? Explain using linearity of ensemble averages.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Molecules starting in configuration 2 give the opposite signal <span class=\"fl-inline\">-d\\cos(2At/\\hbar)</span>. Averaging equal numbers cancels it at all times. The localized populations of the mixture stay equal even though a molecule prepared in a known configuration shows inversion oscillations.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 15,
  "groups": [
   {
    "body": "<p><b>Problem.</b> Two normalized kets have overlap <span class=\"fl-inline\">\\langle a|b\\rangle=(1+i)/2</span>. Find the reverse overlap and compare the probabilities of projecting each state onto the other.</p><p><b>Solution.</b> Reversing an inner product takes its complex conjugate. Only the imaginary part changes sign.</p><span class=\"fl-display\">\\langle b|a\\rangle=\\langle a|b\\rangle^*=\\frac{1-i}{2}.</span><p>The probability is the product of an overlap and its conjugate.</p><span class=\"fl-display\">|\\langle a|b\\rangle|^2=\\frac{(1+i)(1-i)}4=\\frac12.</span><p><b>Check.</b> The reverse probability is also <span class=\"fl-inline\">1/2</span>. The amplitudes have phases <span class=\"fl-inline\">+\\pi/4</span> and <span class=\"fl-inline\">-\\pi/4</span>, so exchanging them inside a coherent sum can still affect interference.</p>",
    "heading": "Worked Example 1 - Reverse amplitude",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Normalize the ket with column <span class=\"fl-inline\">(1,i)^T</span> in an orthonormal basis. Find its bra and test the effect of multiplying the ket by <span class=\"fl-inline\">e^{i\\chi}</span>.</p><p><b>Solution.</b> The squared norm is <span class=\"fl-inline\">1^*1+i^*i=1+(-i)i=2</span>. Divide the column by <span class=\"fl-inline\">\\sqrt2</span> and take its conjugate transpose to get the bra.</p><span class=\"fl-display\">|\\psi\\rangle=\\frac1{\\sqrt2}\\begin{pmatrix}1\\\\i\\end{pmatrix},</span><span class=\"fl-display\">\\langle\\psi|=\\frac1{\\sqrt2}(1,-i).</span><p>The inner product is now one. Omitting conjugation would give <span class=\"fl-inline\">(1+i^2)/2=0</span> for a nonzero vector.</p><p><b>Phase check.</b> The rephased ket has bra <span class=\"fl-inline\">e^{-i\\chi}\\langle\\psi|</span>. In the norm the two phases multiply to one. Each of the two basis probabilities remains <span class=\"fl-inline\">1/2</span>.</p>",
    "heading": "Worked Example 2 - Normalize a two-component ket",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Given a complete orthonormal set <span class=\"fl-inline\">\\{|i\\rangle\\}</span>, reconstruct a state from its projections. Write the corresponding formula for position on the real line.</p><p><b>Solution.</b> Resolution of the identity gives <span class=\"fl-inline\">I=\\sum_i|i\\rangle\\langle i|</span>. Apply it to the ket.</p><span class=\"fl-display\">|\\psi\\rangle=\\sum_i|i\\rangle\\langle i|\\psi\\rangle.</span><p>The coefficient of <span class=\"fl-inline\">|i\\rangle</span> is its complex projection amplitude. Multiplying by <span class=\"fl-inline\">\\langle j|</span> leaves only the <span class=\"fl-inline\">i=j</span> term, since <span class=\"fl-inline\">\\langle j|i\\rangle=\\delta_{ji}</span>.</p><p><b>Continuous basis.</b> Use <span class=\"fl-inline\">\\langle x|x'\\rangle=\\delta(x-x')</span> and <span class=\"fl-inline\">\\psi(x)=\\langle x|\\psi\\rangle</span>. The sum becomes</p><span class=\"fl-display\">|\\psi\\rangle=\\int_{-\\infty}^{\\infty}|x\\rangle\\psi(x)\\,dx.</span><p>Projection with <span class=\"fl-inline\">\\langle y|</span> recovers <span class=\"fl-inline\">\\psi(y)</span> by the sifting property of the delta function. A normalized state has <span class=\"fl-inline\">\\int|\\psi(x)|^2\\,dx=1</span>.</p>",
    "heading": "Worked Example 3 - Resolve with completeness",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> In the same orthonormal basis, let <span class=\"fl-inline\">C=(1,i)^T/\\sqrt2</span> and <span class=\"fl-inline\">D=(1,1)^T/\\sqrt2</span>. Find <span class=\"fl-inline\">\\langle D|C\\rangle</span> and the probability that a state prepared as <span class=\"fl-inline\">C</span> passes the <span class=\"fl-inline\">D</span> filter.</p><p><b>Solution.</b> Conjugate the column on the left and multiply its row by the column on the right. Here the entries of <span class=\"fl-inline\">D</span> happen to be real.</p><span class=\"fl-display\">D^\\dagger C=\\tfrac12(1\\cdot1+1\\cdot i)=\\frac{1+i}{2}.</span><p>The real and imaginary parts each contribute <span class=\"fl-inline\">1/4</span> to the squared magnitude, giving probability <span class=\"fl-inline\">1/2</span>.</p><p><b>Order check.</b> Reversing the order conjugates the <span class=\"fl-inline\">i</span> in <span class=\"fl-inline\">C</span>, giving <span class=\"fl-inline\">C^\\dagger D=(1-i)/2</span>. The filter orthogonal to <span class=\"fl-inline\">D</span> has column <span class=\"fl-inline\">(1,-1)^T/\\sqrt2</span> and accepts the other half of the <span class=\"fl-inline\">C</span> preparations.</p>",
    "heading": "Worked Example 4 - Complex inner product",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A passive change of coordinates maps each column <span class=\"fl-inline\">C</span> to <span class=\"fl-inline\">C'=SC</span> with <span class=\"fl-inline\">S</span> unitary. Show that the norm is unchanged and determine the corresponding matrix for an operator <span class=\"fl-inline\">A</span>.</p><p><b>Solution.</b> Take the adjoint of the whole product, reversing its factor order.</p><span class=\"fl-display\">(SC)^\\dagger(SC)=C^\\dagger S^\\dagger S C=C^\\dagger C.</span><p>Only <span class=\"fl-inline\">S^\\dagger S=I</span> was used, so this includes complex rotations. The physical ket has new coordinates with the same norm.</p><p><b>Operator check.</b> The new description must give <span class=\"fl-inline\">A'C'=S(AC)</span> for any input. Substituting <span class=\"fl-inline\">C=S^\\dagger C'</span> yields <span class=\"fl-inline\">A'=SAS^\\dagger</span>. Then <span class=\"fl-inline\">C'^\\dagger A'C'=C^\\dagger AC</span>. Transforming the state while keeping an unrelated numerical matrix fixed need not preserve that expectation.</p>",
    "heading": "Worked Example 5 - Basis rotation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A device <span class=\"fl-inline\">A</span> is followed by <span class=\"fl-inline\">B</span>. Reconstruct <span class=\"fl-inline\">A</span> from its entries <span class=\"fl-inline\">A_{ij}=\\langle i|A|j\\rangle</span> and find the amplitude to reach <span class=\"fl-inline\">|\\chi\\rangle</span> from <span class=\"fl-inline\">|\\phi\\rangle</span> through both devices.</p><p><b>Solution.</b> Insert a complete basis on each side of <span class=\"fl-inline\">A</span>.</p><span class=\"fl-display\">A=\\sum_{i,j}|i\\rangle A_{ij}\\langle j|.</span><p>Acting on the input first forms the column <span class=\"fl-inline\">A|\\phi\\rangle</span>. Device <span class=\"fl-inline\">B</span> acts on that column, so the final amplitude is</p><span class=\"fl-display\">\\langle\\chi|BA|\\phi\\rangle</span><span class=\"fl-display\">=\\sum_{i,j}\\langle\\chi|B|i\\rangle A_{ij}\\langle j|\\phi\\rangle.</span><p>Setting <span class=\"fl-inline\">B=I</span> gives the expected amplitude for <span class=\"fl-inline\">A</span> alone. This order also follows directly by tracking the intermediate output index <span class=\"fl-inline\">i</span> of <span class=\"fl-inline\">A</span> into the input of <span class=\"fl-inline\">B</span>.</p><p><b>Recorded alternative.</b> If an ideal measurement records <span class=\"fl-inline\">i</span> between the devices, that result has probability <span class=\"fl-inline\">|\\langle i|A|\\phi\\rangle|^2</span> for a normalized intermediate state. Conditioned on it, the output probability is <span class=\"fl-inline\">|\\langle\\chi|B|i\\rangle|^2</span>. Ignoring a retained record adds the products of these probabilities and removes interference between different <span class=\"fl-inline\">i</span>.</p>",
    "heading": "Worked Example 6 - Operator reconstruction and serial devices",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Combine a two-state system labeled <span class=\"fl-inline\">0,1</span> and a three-state system labeled <span class=\"fl-inline\">a,b,c</span>. List a joint basis and exhibit a normalized joint ket that cannot be written as a product.</p><p><b>Solution.</b> Each independent pair labels a basis ket <span class=\"fl-inline\">|i,j\\rangle=|i\\rangle\\otimes|j\\rangle</span>. The possibilities are</p><span class=\"fl-display\">|0,a\\rangle,\\quad |0,b\\rangle,\\quad |0,c\\rangle,</span><span class=\"fl-display\">|1,a\\rangle,\\quad |1,b\\rangle,\\quad |1,c\\rangle.</span><p>The dimension is <span class=\"fl-inline\">2\\times3=6</span>. Different labels in either slot give zero overlap between product basis states.</p><p><b>Factorization check.</b> Take <span class=\"fl-inline\">(|0,a\\rangle+|1,b\\rangle)/\\sqrt2</span>. Orthogonality gives norm one. In a product ket each amplitude has the form <span class=\"fl-inline\">u_i v_j</span>. The two nonzero entries would force <span class=\"fl-inline\">u_0,u_1,v_a,v_b</span> all to be nonzero. That would also require nonzero amplitudes for <span class=\"fl-inline\">|0,b\\rangle</span> and <span class=\"fl-inline\">|1,a\\rangle</span>, contradicting the proposed ket. The state is entangled.</p>",
    "heading": "Worked Example 7 - Tensor-product counting",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Evolution from time <span class=\"fl-inline\">t_1</span> to <span class=\"fl-inline\">t_3</span> passes through a complete basis at <span class=\"fl-inline\">t_2</span>. Derive the propagator composition rule. Compare a coherent evolution with one in which the intermediate result is recorded.</p><p><b>Solution.</b> For an input <span class=\"fl-inline\">|j\\rangle</span>, the first interval gives components <span class=\"fl-inline\">U_{kj}(t_2,t_1)</span>. Inserting the identity <span class=\"fl-inline\">\\sum_k|k\\rangle\\langle k|</span> before the second interval gives</p><span class=\"fl-display\">U_{ij}(t_3,t_1)</span><span class=\"fl-display\">=\\sum_k U_{ik}(t_3,t_2)U_{kj}(t_2,t_1).</span><p>If <span class=\"fl-inline\">t_3=t_2</span> the first factor becomes <span class=\"fl-inline\">\\delta_{ik}</span> and the sum reduces to the first interval alone.</p><p><b>Two-path check.</b> Suppose the two terms for one output are <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">-1/2</span>. The coherent probability is zero. If the intermediate alternatives are marked by orthogonal records and the records are ignored, the probability becomes <span class=\"fl-inline\">1/4+1/4=1/2</span>. The propagation factors have the same magnitudes in both cases, but the record removes the cross term.</p>",
    "heading": "Worked Example 8 - Propagator composition",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Starting with the short-time propagator <span class=\"fl-inline\">U(t+\\Delta t,t)=I-iH(t)\\Delta t/\\hbar+O(\\Delta t^2)</span>, derive the evolution equation for component <span class=\"fl-inline\">C_i</span>. What changes for a time-dependent Hamiltonian?</p><p><b>Solution.</b> Multiply the propagator by the current column. The identity term returns <span class=\"fl-inline\">C_i(t)</span> and the other term sums over all input components.</p><span class=\"fl-display\">C_i(t+\\Delta t)-C_i(t)</span><span class=\"fl-display\">=-\\frac{i\\Delta t}{\\hbar}\\sum_j H_{ij}(t)C_j(t)+O(\\Delta t^2).</span><p>Divide by <span class=\"fl-inline\">\\Delta t</span>, take it to zero and multiply by <span class=\"fl-inline\">i\\hbar</span>.</p><span class=\"fl-display\">i\\hbar\\,\\frac{dC_i}{dt}=\\sum_j H_{ij}(t)C_j(t).</span><p>Both sides have units of energy times amplitude. A diagonal matrix gives only phase evolution in this fixed basis. Off-diagonal entries can transfer amplitude.</p><p><b>Time dependence.</b> The differential equation uses the instantaneous <span class=\"fl-inline\">H(t)</span>. For finite intervals successive short steps act in chronological order with the latest on the left. In general their Hamiltonians need not commute, so one constant matrix cannot simply be used for every step.</p>",
    "heading": "Worked Example 9 - Short-time generator",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A two-state Hamiltonian has <span class=\"fl-inline\">H_{12}=(2+i)E_*</span> with real <span class=\"fl-inline\">E_*&gt;0</span>. Determine <span class=\"fl-inline\">H_{21}</span> and the restrictions on the diagonal entries. Show how a mismatched pair can decrease the norm.</p><p><b>Solution.</b> Hermiticity requires <span class=\"fl-inline\">H_{ji}=H_{ij}^*</span>, so <span class=\"fl-inline\">H_{21}=(2-i)E_*</span> and each diagonal entry is real. Differentiating the squared norm with <span class=\"fl-inline\">i\\hbar\\dot C=HC</span> gives</p><span class=\"fl-display\">\\frac{d(C^\\dagger C)}{dt}</span><span class=\"fl-display\">=\\frac{i}{\\hbar}C^\\dagger(H^\\dagger-H)C.</span><p>For a Hermitian matrix this vanishes for every initial column.</p><p><b>Counterexample.</b> Take both off-diagonal entries equal to <span class=\"fl-inline\">(2+i)E_*</span> and both diagonals zero. The normalized column <span class=\"fl-inline\">(1,-1)^T/\\sqrt2</span> then has eigenvalue <span class=\"fl-inline\">-(2+i)E_*</span>. Its time factor is <span class=\"fl-inline\">e^{2iE_*t/\\hbar}e^{-E_*t/\\hbar}</span>. The squared norm falls as <span class=\"fl-inline\">e^{-2E_*t/\\hbar}</span>, contradicting closed-system evolution.</p>",
    "heading": "Worked Example 10 - Hermiticity audit",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare adding <span class=\"fl-inline\">E_c I</span> to a constant Hamiltonian with adding <span class=\"fl-inline\">E_c</span> to the energy of just one basis state. Which change is invisible to a closed-system measurement?</p><p><b>Solution.</b> A real scalar times the identity commutes with <span class=\"fl-inline\">H</span>. Thus the first change gives</p><span class=\"fl-display\">U'(t)=e^{-iE_ct/\\hbar}e^{-iHt/\\hbar}.</span><p>All amplitudes acquire the same unit-modulus factor. It cancels from probabilities, and subtracting any two new eigenvalues gives the original energy gap.</p><p><b>Selective shift.</b> Take an initially degenerate pair with <span class=\"fl-inline\">H=0</span> and prepare <span class=\"fl-inline\">(|1\\rangle+|2\\rangle)/\\sqrt2</span>. Adding <span class=\"fl-inline\">E_c|1\\rangle\\langle1|</span> multiplies only the first amplitude by the phase. The probability of returning to the original superposition becomes</p><span class=\"fl-display\">\\left|\\frac{1+e^{-iE_ct/\\hbar}}2\\right|^2</span><span class=\"fl-display\">=\\cos^2(E_ct/2\\hbar).</span><p>For <span class=\"fl-inline\">E_ct=\\pi\\hbar</span> it vanishes. A one-level shift can therefore be detected by interference.</p>",
    "heading": "Worked Example 11 - Energy offset",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> In the localized ammonia basis the two diagonal energies equal <span class=\"fl-inline\">E_0</span> and both off-diagonal entries are <span class=\"fl-inline\">-A</span> with <span class=\"fl-inline\">A&gt;0</span>. Find the stationary states and their energies. What if the two diagonal energies differ?</p><p><b>Solution.</b> Acting on a column with equal components gives <span class=\"fl-inline\">E_0-A</span> times that column. Acting on a column with opposite components changes the sign of the coupling contribution. The normalized eigenstates are therefore</p><span class=\"fl-display\">|s\\rangle=\\frac{|1\\rangle+|2\\rangle}{\\sqrt2},\\quad E_s=E_0-A,</span><span class=\"fl-display\">|a\\rangle=\\frac{|1\\rangle-|2\\rangle}{\\sqrt2},\\quad E_a=E_0+A.</span><p>The trace is <span class=\"fl-inline\">2E_0</span> and the energy gap is <span class=\"fl-inline\">2A</span>. The coupling favors the symmetric state for this sign choice.</p><p><b>Unequal diagonals.</b> Take <span class=\"fl-inline\">E_0+\\delta</span> and <span class=\"fl-inline\">E_0-\\delta</span>. The determinant condition becomes <span class=\"fl-inline\">(E_0-E)^2-\\delta^2-A^2=0</span>, so</p><span class=\"fl-display\">E_\\pm=E_0\\pm\\sqrt{A^2+\\delta^2}.</span><p>For <span class=\"fl-inline\">\\delta\\ne0</span> the eigenstates generally have unequal localized populations. At zero bias the original parity states return.</p>",
    "heading": "Worked Example 12 - Ammonia eigenstates",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An ammonia molecule starts localized in <span class=\"fl-inline\">|1\\rangle</span>. The symmetric and antisymmetric eigenstates have energies <span class=\"fl-inline\">E_0-A</span> and <span class=\"fl-inline\">E_0+A</span> with <span class=\"fl-inline\">A&gt;0</span>. Find the probability of state <span class=\"fl-inline\">|2\\rangle</span> and the earliest complete transfer.</p><p><b>Solution.</b> The initial ket is <span class=\"fl-inline\">(|s\\rangle+|a\\rangle)/\\sqrt2</span>. Give the two eigenstates their respective time phases, then project onto <span class=\"fl-inline\">|2\\rangle=(|s\\rangle-|a\\rangle)/\\sqrt2</span>. With <span class=\"fl-inline\">u=At/\\hbar</span>,</p><span class=\"fl-display\">C_2(t)=e^{-iE_0t/\\hbar}\\frac{e^{iu}-e^{-iu}}2</span><span class=\"fl-display\">=i e^{-iE_0t/\\hbar}\\sin u.</span><p>The common phase disappears on taking the absolute square, giving <span class=\"fl-inline\">P_2(t)=\\sin^2(At/\\hbar)</span>. The first maximum is at <span class=\"fl-inline\">u=\\pi/2</span>, so the transfer time is <span class=\"fl-inline\">\\pi\\hbar/(2A)</span>.</p><p><b>Check.</b> The other projection uses the sum and gives <span class=\"fl-inline\">P_1=\\cos^2u</span>. The probabilities sum to one. At <span class=\"fl-inline\">t=\\pi\\hbar/A</span> the molecule has returned to the original localized state up to a common phase.</p>",
    "heading": "Worked Example 13 - Inversion probability",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why is a bra coefficient conjugated?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The bra is the adjoint of the ket. Conjugating a coefficient <span class=\"fl-inline\">c</span> makes its contribution to the squared norm <span class=\"fl-inline\">c^*c=|c|^2</span>, which is nonnegative and real. Without conjugation even a coefficient <span class=\"fl-inline\">i</span> would contribute <span class=\"fl-inline\">-1</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> What physical object is unchanged by global phase?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The ray is unchanged. For example, the projector <span class=\"fl-inline\">|\\psi\\rangle\\langle\\psi|</span> includes both a ket and its bra, so a common phase cancels. The same cancellation leaves every measurement probability and expectation value unchanged.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does completeness guarantee?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Inserting the sum of the basis projectors is equivalent to inserting the identity. Reconstructing from all projections therefore returns the original ket. Omitting a basis direction loses any component along it and can reduce the sum of the measured probabilities.</p>"
   },
   {
    "body": "<p><b>Question.</b> How do two apparatus operators compose when <i>A</i> acts before <i>B</i>?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The input column first becomes <span class=\"fl-inline\">A|\\phi\\rangle</span> and then <span class=\"fl-inline\">B(A|\\phi\\rangle)</span>. Thus the map is <span class=\"fl-inline\">BA</span> with entries <span class=\"fl-inline\">(BA)_{kj}=\\sum_i B_{ki}A_{ij}</span>. The summation joins each possible intermediate output of the first apparatus to the corresponding input of the second.</p>"
   },
   {
    "body": "<p><b>Question.</b> Can a basis component be called an intrinsic probability?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A basis component is a complex amplitude for a specified projection. For example, a <span class=\"fl-inline\">+z</span> state has a unit component along <span class=\"fl-inline\">+z</span> but equal probability in the two <span class=\"fl-inline\">x</span> channels. A probability statement needs both the state and the measurement basis.</p>"
   },
   {
    "body": "<p><b>Question.</b> What makes isolated evolution unitary?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In the finite-dimensional model, a linear closed-system map preserves the inner product of every pair of states. Therefore <span class=\"fl-inline\">U^\\dagger U=I</span> and the inverse is <span class=\"fl-inline\">U^\\dagger</span>. In particular a normalized state stays normalized and orthogonal preparations stay distinguishable.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is a closed Hamiltonian Hermitian?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> For an infinitesimal closed-system step <span class=\"fl-inline\">U=I-iH\\,dt/\\hbar</span>, the first-order change in <span class=\"fl-inline\">U^\\dagger U</span> is <span class=\"fl-inline\">i(H^\\dagger-H)\\,dt/\\hbar</span>. It vanishes for every input precisely when <span class=\"fl-inline\">H^\\dagger=H</span> in this matrix description.</p>"
   },
   {
    "body": "<p><b>Question.</b> Which ammonia states are stationary?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In the unbiased two-state model the symmetric and antisymmetric combinations diagonalize the Hamiltonian. Each acquires only its own energy phase. A localized state contains both combinations, so their relative phase changes its localization probabilities.</p>"
   },
   {
    "body": "<p><b>Question.</b> What sets the ammonia inversion frequency?</p>",
    "heading": "Concept Check 9",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The relative phase of the two parity amplitudes advances in magnitude by <span class=\"fl-inline\">2At/\\hbar</span>. Thus the angular frequency is <span class=\"fl-inline\">2A/\\hbar</span> and the ordinary frequency is <span class=\"fl-inline\">2A/h</span>. The common energy <span class=\"fl-inline\">E_0</span> cancels when the two phases are compared.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 28,
  "groups": [
   {
    "body": "<p>A complex Hilbert-space inner product is not an ordinary real dot product: reversing its arguments conjugates it, and bra components carry stars. A ket is not its coordinate column, and components are not basis-independent properties. Completeness belongs to a specified model space, which may omit physically important degrees of freedom. Unitary time evolution preserves total norm but need not preserve every basis population. Hermitian matrices may contain complex off-diagonal entries; the correct condition is conjugate symmetry. A Hamiltonian element is an energy-valued amplitude coupling, not a probability. In ammonia, the localized configurations are a convenient basis but not stationary states; symmetric and antisymmetric superpositions carry energies <i>E<sub>0</sub>-/+ A</i>, and their relative phase produces the inversion probability.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Quantum states are rays in a complex inner-product space, with transition amplitude ⟨<i>φ|ψ</i>⟩ and ordered conjugation. A complete orthonormal basis supplies <i>I=Σ<sub>i</sub>|i</i>⟩⟨ <i>i|</i>, state components, and the inner product <i>Σ<sub>i</sub>D<sub>i</sub><sup>*</sup>C<sub>i</sub></i>; unitary basis changes preserve physical predictions. Physical scale determines an effective model space, while composite alternatives require tensor products. Closed evolution is unitary and composes in time. Its short-time form defines a Hermitian Hamiltonian and yields <i>i</i>ℏ<i>(d(C)/dt)<sub>i</sub>=Σ<sub>j</sub>H<sub>ij</sub>C<sub>j</sub></i>. For ammonia, equal localized energies and coupling (-A) give symmetric and antisymmetric energies <i>E<sub>0</sub>-A</i> and <i>E<sub>0</sub>+A</i>; a localized preparation oscillates with probabilities <i>cos<sup>2</sup>(At/</i>ℏ<i>)</i> and <i>sin<sup>2</sup>(At/</i>ℏ<i>)</i>.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">A(\\phi \\leftarrow\\psi )=\\langle \\phi |\\psi \\rangle ,\\quad\\langle \\psi |\\phi \\rangle =\\langle \\phi |\\psi \\rangle ^*,\\quad\\langle \\psi |\\psi \\rangle =1</span>",
    "heading": "8-1 Amplitudes and vectors"
   },
   {
    "body": "<span class=\"fl-display\">I=\\sum_i|i\\rangle \\langle  i|,\\quad A=\\sum_{ij}|i\\rangle  A_{ij}\\langle  j|,\\quad|\\psi \\rangle =A|\\phi \\rangle ,\\quad\\langle \\chi |A|\\phi \\rangle =\\sum_{ij}\\langle \\chi |i\\rangle  A_{ij}\\langle  j|\\phi \\rangle ,\\quad|\\psi _\\mathrm{out}\\rangle =BA|\\phi \\rangle</span>",
    "heading": "8-2 Resolving state vectors"
   },
   {
    "body": "<span class=\"fl-display\">\\mathcal H_{AB}=\\mathcal H_A\\otimes\\mathcal H_B,\\quad|\\psi \\rangle =\\sum_{ij}C_{ij}|i\\rangle _A|j\\rangle _B,\\quad\\sum_{ij}|C_{ij}|^2=1</span>",
    "heading": "8-3 What are the base states of the world?"
   },
   {
    "body": "<span class=\"fl-display\">|\\psi (t_2)\\rangle =U(t_2,t_1)|\\psi (t_1)\\rangle ,\\quad U(t_3,t_1)=U(t_3,t_2)U(t_2,t_1),\\quad U^\\dagger  U=I</span>",
    "heading": "8-4 How states change with time"
   },
   {
    "body": "<span class=\"fl-display\">U_{ij}(t+\\Delta t,t)=\\delta _{ij}-\\frac i\\hbar  H_{ij}\\Delta t+O(\\Delta t^2),\\quad i\\hbar \\frac{dC_i}{dt}=\\sum_j H_{ij}C_j,\\quad H_{ij}^*=H_{ji}</span>",
    "heading": "8-5 The Hamiltonian matrix"
   },
   {
    "body": "<span class=\"fl-display\">H_{11}=H_{22}=E_0,\\quad H_{12}=H_{21}=-A,\\quad |s\\rangle =\\frac{|1\\rangle +|2\\rangle }{\\sqrt2},\\quad E_s=E_0-A,\\quad|a\\rangle =\\frac{|1\\rangle -|2\\rangle }{\\sqrt2},\\quad E_a=E_0+A</span>",
    "heading": "8-6 The ammonia molecule"
   },
   {
    "body": "<ul><li><b>Ket.</b> State vector used for a preparation.</li><li><b>Bra.</b> Conjugate-linear dual vector used to form amplitudes.</li><li><b>Inner product.</b> Ordered complex overlap between two state vectors.</li><li><b>Ray.</b> Equivalence class of nonzero kets differing by overall phase and normalization convention.</li><li><b>Orthonormal basis.</b> Mutually orthogonal unit kets spanning the model space.</li><li><b>Completeness.</b> Identity resolution ensuring no in-model alternative is omitted.</li><li><b>Component.</b> Basis-dependent projection amplitude.</li><li><b>Unitary transformation.</b> Linear map preserving inner products.</li><li><b>Tensor product.</b> Space of joint alternatives for composite systems.</li><li><b>Entanglement.</b> Nonfactorability of a joint pure state.</li><li><b>Propagator.</b> Operator mapping states between times.</li><li><b>Hamiltonian.</b> Energy observable and generator of time translation.</li><li><b>Hermitian.</b> Equal to the conjugate transpose.</li><li><b>Diagonal element.</b> Basis-state energy contribution in a Hamiltonian matrix.</li><li><b>Off-diagonal coupling.</b> Energy-valued term transferring amplitude between basis components.</li><li><b>Inversion doublet.</b> Pair of ammonia stationary states split by tunneling.</li><li><b>Localized configuration.</b> Approximate ammonia basis state with nitrogen on one side of the hydrogen plane.</li><li><b>Effective model.</b> Restricted description valid over stated energy and coupling scales.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
