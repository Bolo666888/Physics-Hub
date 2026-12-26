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
    "body": "<p>Choose any orthonormal set and view the amplitudes as components of one abstract vector. Reversing source and destination reverses bra and ket, so the amplitude is conjugated rather than generally unchanged. Sesquilinearity follows from the demand that the squared length be real and nonnegative: multiplying a ket by <i>z</i> multiplies its norm expression by <i>z<sup>*</sup>z</i>. Orthogonal states have zero inner product and are perfectly distinguishable within the stated measurement. The Born probability for a normalized outcome is the squared modulus of the corresponding projection.</p><p>For columns <span class=\"fl-inline\">c</span> and <span class=\"fl-inline\">d</span>, the amplitude for a state <span class=\"fl-inline\">c</span> to pass filter <span class=\"fl-inline\">d</span> is <span class=\"fl-inline\">d^\\dagger c</span>. Rephase the state by <span class=\"fl-inline\">\\alpha</span> and the filter by <span class=\"fl-inline\">\\beta</span>. The amplitude transforms as</p><span class=\"fl-display\">(e^{i\\beta}d)^\\dagger(e^{i\\alpha}c)=e^{i(\\alpha-\\beta)}d^\\dagger c.</span><p>Its modulus is independent of both conventions. In a sequence of projections every intermediate phase appears once with each sign.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The state vector is not an arrow in ordinary three-dimensional space. It is an abstract carrier of all amplitudes relative to a chosen complete set of alternatives. Its ray, rather than one phase-labelled vector, represents the physical pure state: multiplying by one global phase leaves every transition probability unchanged. Relative phases remain physical because they alter projections after components are recombined.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>A normalized state has unit self-overlap. The reversed overlap is the complex conjugate. Cauchy-Schwarz keeps every normalized transition probability at most one. Orthogonal vectors give zero probability. If both states receive the same unit phase, the probability is unchanged.</p>",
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
    "body": "<p>Complex state vectors organize polarization, spin, molecular levels, interferometers, quantum information, and every basis-dependent amplitude table.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-08T-05-20.webp\" alt=\"State Vectors · basis 1 · basis 2 · state vector · components · complex amplitudes · a ket is an abstract vector; basis amplitudes are its coordinates\"></button><figcaption>Complex state vectors, rays, bras, and ordered projection amplitudes.</figcaption></figure>",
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
    "answer": "<p>No. Include the apparatus in its common ready state <span class=\"fl-inline\">|r\\rangle</span>. A lossless unitary evolution of the joint system preserves the input overlap.</p><span class=\"fl-display\">\\langle a,r|U^\\dagger U|b,r\\rangle=\\langle a|b\\rangle\\langle r|r\\rangle=\\frac{1+i}{2}.</span><p>Orthogonal records would make the left side zero. A device that always reports a definite label must sometimes make an error if the only information it receives is the prepared state.</p>"
   },
   {
    "body": "<p>A filter and preparation both have column <span class=\"fl-inline\">(1,i)^{\\mathsf T}/\\sqrt2</span>. What does the filter transmit? Which spurious result would follow from multiplying matching entries without conjugation?</p>",
    "heading": "Self-check - Conjugation inside an overlap",
    "kind": "check",
    "answer": "<p>The bra is <span class=\"fl-inline\">(1,-i)/\\sqrt2</span>, giving overlap <span class=\"fl-inline\">[1+(-i)i]/2=1</span> and certain transmission. The unconjugated sum <span class=\"fl-inline\">[1+i^2]/2=0</span> would incorrectly make a state orthogonal to itself.</p>"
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
    "body": "<p>Choose a complete orthonormal set <span class=\"fl-inline\">|i\\rangle</span> in the space used for the experiment. The same abstract state <span class=\"fl-inline\">|\\psi\\rangle</span> has components <span class=\"fl-inline\">C_i=\\langle i|\\psi\\rangle</span> in that basis. A device <span class=\"fl-inline\">A</span> has matrix elements <span class=\"fl-inline\">A_{ij}=\\langle i|A|j\\rangle</span>. The column names the input and the row names the output.</p><span class=\"fl-display\">I=\\sum_i|i\\rangle \\langle  i|,\\quad A=\\sum_{ij}|i\\rangle  A_{ij}\\langle  j|,\\quad|\\psi \\rangle =A|\\phi \\rangle ,\\quad\\langle \\chi |A|\\phi \\rangle =\\sum_{ij}\\langle \\chi |i\\rangle  A_{ij}\\langle  j|\\phi \\rangle ,\\quad|\\psi _\\mathrm{out}\\rangle =BA|\\phi \\rangle</span><p>For a continuous position basis, the identity becomes <span class=\"fl-inline\">\\int dx\\,|x\\rangle\\langle x|=I</span> and the orthogonality relation becomes <span class=\"fl-inline\">\\langle x|x'\\rangle=\\delta(x-x')</span>.</p>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Act with the identity on <span class=\"fl-inline\">|\\psi\\rangle</span>. For a second state define <span class=\"fl-inline\">D_i=\\langle i|\\phi\\rangle</span>. Taking the adjoint conjugates each coefficient, giving</p><span class=\"fl-display\">|\\psi\\rangle=\\sum_i C_i|i\\rangle,\\qquad \\langle\\phi|=\\sum_i D_i^*\\langle i|.</span><p>In their overlap, <span class=\"fl-inline\">\\langle i|j\\rangle=\\delta_{ij}</span> leaves only the terms with equal indices. Thus <span class=\"fl-inline\">\\langle\\phi|\\psi\\rangle=\\sum_i D_i^*C_i</span>.</p><p>Inserting one identity on each side of <span class=\"fl-inline\">A</span> gives the matrix expansion above. If <span class=\"fl-inline\">A</span> acts first and <span class=\"fl-inline\">B</span> second, their outputs obey</p><span class=\"fl-display\">\\psi_i=\\sum_j A_{ij}\\phi_j,</span><span class=\"fl-display\">\\eta_k=\\sum_i B_{ki}\\psi_i=\\sum_{ij} B_{ki}A_{ij}\\phi_j.</span><p>The intermediate index is summed in <span class=\"fl-inline\">BA</span>. For two ideal filters <span class=\"fl-inline\">P_a=|a\\rangle\\langle a|</span> and <span class=\"fl-inline\">P_b=|b\\rangle\\langle b|</span> the same multiplication gives</p><span class=\"fl-display\">P_bP_a|\\psi\\rangle=|b\\rangle\\langle b|a\\rangle\\langle a|\\psi\\rangle.</span><p>The squared length of this unnormalized column is the probability per incident particle of passing both filters. Normalize only after recording the transmitted fraction.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Changing basis passively gives columns <span class=\"fl-inline\">SC</span> and <span class=\"fl-inline\">SD</span> and a matrix <span class=\"fl-inline\">SAS^\\dagger</span>, where <span class=\"fl-inline\">S^\\dagger S=I</span>. Their contraction satisfies</p><span class=\"fl-display\">(SD)^\\dagger(SAS^\\dagger)(SC)=D^\\dagger AC.</span><p>Changing coordinates leaves the predicted amplitude fixed. Placing a real filter in the beam can instead remove part of the input state. A missing outcome in a calculation can mimic such a loss.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>With <span class=\"fl-inline\">\\phi=\\psi</span> the overlap reduces to <span class=\"fl-inline\">\\sum_i|C_i|^2=1</span> for a normalized state. If the state itself is a basis vector, exactly one component has unit magnitude. Resolving the identity twice gives the same vector as resolving it once.</p>",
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
    "body": "<p>Basis resolution underlies matrix mechanics, spectral decomposition, numerical diagonalization, quantum tomography, and changes between position, momentum, spin, and molecular-orbital descriptions.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-08T-07-18.webp\" alt=\"Basis Resolution · state · Resolution · sum of projections · completeness reconstructs a state from its projections on an orthonormal basis\"></button><figcaption>A complete basis resolves one abstract ket into coordinate amplitudes and reconstructs it.</figcaption></figure>",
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
    "answer": "<p>Let <span class=\"fl-inline\">P</span> project onto the two open channels. The probability of transmission is the squared norm before renormalization.</p><span class=\"fl-display\">P|\\psi\\rangle=\\frac{|1\\rangle+i|2\\rangle}{\\sqrt6},\\qquad p=\\frac{1+1}{6}=\\frac13.</span><p>Divide the transmitted vector by <span class=\"fl-inline\">\\sqrt p</span> to describe only the survivors.</p><span class=\"fl-display\">|\\psi_{\\rm out}\\rangle=\\frac{P|\\psi\\rangle}{\\sqrt p}=\\frac{|1\\rangle+i|2\\rangle}{\\sqrt2}.</span><p>The relative phase survives. Either open channel has probability <span class=\"fl-inline\">1/2</span> among transmitted particles and <span class=\"fl-inline\">1/6</span> per incident particle.</p>"
   },
   {
    "body": "<p>A beam in <span class=\"fl-inline\">|0\\rangle</span> meets two filters, one for <span class=\"fl-inline\">|0\\rangle</span> and one for <span class=\"fl-inline\">|+\\rangle=(|0\\rangle+|1\\rangle)/\\sqrt2</span>. What fraction survives in each order?</p>",
    "heading": "Self-check - Ordering two filters",
    "kind": "check",
    "answer": "<p>With the <span class=\"fl-inline\">0</span> filter first, every particle reaches the second and <span class=\"fl-inline\">1/2</span> passes both. With the <span class=\"fl-inline\">+</span> filter first, only <span class=\"fl-inline\">1/2</span> reaches the last filter, which again transmits half. The net fraction is <span class=\"fl-inline\">1/4</span>.</p>"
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
    "body": "<p>Choose alternatives that span all preparations and outcomes relevant to the experiment. For one electron, momentum <span class=\"fl-inline\">\\mathbf p</span> and spin projection <span class=\"fl-inline\">s_z</span> can label a basis. For two distinguishable subsystems take every pair of basis states, giving <span class=\"fl-inline\">\\dim\\mathcal H_A\\cdot\\dim\\mathcal H_B</span> joint states in finite dimensions. For identical particles also impose exchange symmetry on the amplitudes.</p><p>For a pure product state, <span class=\"fl-inline\">C_{ij}=a_i b_j</span>. Every nonzero row of <span class=\"fl-inline\">C</span> must then be proportional to the same row vector. For two two-state subsystems this says</p><span class=\"fl-display\">C_{00}C_{11}-C_{01}C_{10}=0</span><p>A normalized two-by-two coefficient matrix cannot be the zero matrix. If the determinant vanishes it has rank one and factors into a product. A nonzero determinant rules out a product even when the four joint populations agree with those of some independent preparation. This test assumes a pure state.</p><p><b>Choosing a useful resolution.</b> A ground-state hydrogen atom can sometimes be treated as a single object when the available energy is far below the first electronic excitation, about <span class=\"fl-inline\">10\\,\\mathrm{eV}</span>, and smaller internal splittings are irrelevant. A model restricted to that ground state cannot describe excitation or ionization. For molecules one can successively resolve rotational, vibrational, electronic and nuclear states. Processes that change particle number call for states with variable occupations of field modes.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>There is no universal basis printed on nature independent of the question. An energy basis makes stationary evolution simple; a position-like basis makes localization and detector geometry simple. A basis is not an assertion that all its labels possess definite values before measurement. It is a coordinate frame for amplitudes and, when tied to apparatus, a set of distinguishable outcomes.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Count dimensions under tensor products. Verify normalization over every retained joint alternative. For an electron basis, check that both momentum and spin labels are summed or integrated. For a ground-state hydrogen truncation, compare every perturbation, collision energy, and drive frequency with the roughly <i>10 eV</i> internal-excitation scale. Test whether a proposed state factors; if it does not, subsystem amplitudes cannot replace the joint state. Increase the basis and confirm low-energy predictions converge.</p>",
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
    "body": "<p>Model-space choice controls atomic structure, molecular chemistry, condensed-matter approximations, quantum-field calculations, and scalable quantum simulation.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-08T-09-17.webp\" alt=\"Base States World · world state · particles fields apparatus · configuration occupation outcome · a useful basis is a complete list of mutually exclusive alternatives\"></button><figcaption>Useful bases change with degrees of freedom, energy scale, and experimental question.</figcaption></figure>",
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
    "answer": "<p>Measure both systems in the <span class=\"fl-inline\">|\\pm\\rangle=(|0\\rangle\\pm|1\\rangle)/\\sqrt2</span> basis. When the two amplitudes add coherently, the opposite-sign terms cancel.</p><span class=\"fl-display\">\\frac{|00\\rangle+|11\\rangle}{\\sqrt2}=\\frac{|++\\rangle+|--\\rangle}{\\sqrt2}.</span><p>The two signs therefore agree on every trial. For either product state selected by the coin, each joint outcome has probability <span class=\"fl-inline\">1/4</span>, so the agreement probability is <span class=\"fl-inline\">1/4+1/4=1/2</span>. A single opposite-sign observation rules out the ideal coherent preparation.</p>"
   },
   {
    "body": "<p>Compare <span class=\"fl-inline\">(|00\\rangle+|01\\rangle+|10\\rangle+|11\\rangle)/2</span> with the state obtained by reversing only the last sign. Can both be written as products? Would a direct count of those four alternatives distinguish them?</p>",
    "heading": "Self-check - Entanglement at equal populations",
    "kind": "check",
    "answer": "<p>The first factors as <span class=\"fl-inline\">|+\\rangle_A|+\\rangle_B</span>. The second gives determinant <span class=\"fl-inline\">(-1-1)/4=-1/2</span>, so it is entangled. Both give four probabilities of <span class=\"fl-inline\">1/4</span>. Measuring in a different basis is necessary to expose the changed phase.</p>"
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
    "body": "<p>Resolve both endpoint states in bases and regard <i>U<sub>ij</sub>=</i>⟨ <i>i|U|j</i>⟩ as transition amplitudes. Inserting completeness at an intermediate time sums products of amplitudes over indistinguishable intermediate alternatives and yields the composition law. Conservation of every inner product gives unitarity. For a time-independent generator, repeated short steps exponentiate to <i>U(t)=</i><span class=\"fl-inline\">e^{-iHt/\\hbar}</span>. The inverse is <i>U(t<sub>1</sub>,t<sub>2</sub>)=U(t<sub>2</sub>,t<sub>1</sub>)</i><sup>†</sup>.</p><p>For two successive intervals write <span class=\"fl-inline\">A=U(t_2,t_1)</span> and <span class=\"fl-inline\">B=U(t_3,t_2)</span>. Resolving the intermediate state of a two-channel system gives</p><span class=\"fl-display\">\\langle 1|BA|1\\rangle=B_{11}A_{11}+B_{12}A_{21}.</span><p>The intermediate resolution contributes no physical record. Recording which channel occurred would remove the interference term from the final probability.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Time evolution rotates state vectors in complex Hilbert space while preserving lengths and angles. Probabilities can move among basis alternatives even though the total remains one. The propagator depends on the physical Hamiltonian, not on which coordinate basis is used to display its matrix.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Set the two times equal to obtain <i>I</i>. Compose three times in either grouping and obtain the same map. Apply <i>U</i><sup>†</sup> <i>U</i> to verify normalization. For <i>H=0</i>, evolution is the identity; for one energy eigenstate, it reduces to one phase.</p>",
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
    "body": "<p>Propagators describe gates, scattering, spectroscopy, control pulses, molecular dynamics, and the reconstruction of histories through intermediate completeness relations.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-08T-11-16.webp\" alt=\"Time Evolution · state Hamiltonian derivative new state · the Hamiltonian converts present amplitudes into their rates of change\"></button><figcaption>Unitary propagators compose through intermediate times and preserve inner products.</figcaption></figure>",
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
   },
   {
    "body": "<p>In units with <span class=\"fl-inline\">\\hbar=1</span>, a constant Hamiltonian has eigenvalues <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">1</span>. Prepare their equal superposition. Does inserting an identity resolution halfway through a time <span class=\"fl-inline\">\\pi</span> change the probability of returning to that state? Compare with an actual energy measurement halfway through.</p>",
    "heading": "Self-check - Reconstructing a two-pulse probability",
    "kind": "check",
    "answer": "<p>Each energy contributes a factor <span class=\"fl-inline\">1/2</span> from the preparation and final projection. Over two half intervals the upper level picks up the factor <span class=\"fl-inline\">(-i)^2</span>.</p><span class=\"fl-display\">P_{\\rm coherent}=\\left|\\frac12+\\frac12 e^{-i\\pi/2}e^{-i\\pi/2}\\right|^2=0.</span><p>Inserting an identity only labels the terms of that sum. An energy measurement leaves distinguishable records, so weight each conditional return probability by the chance of its record.</p><span class=\"fl-display\">P_{\\rm measured}=\\frac12\\cdot\\frac12+\\frac12\\cdot\\frac12=\\frac12.</span>"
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
    "body": "<p>Let <span class=\"fl-inline\">C</span> be the column of amplitudes in a fixed orthonormal basis. Insert the short-time expansion into <span class=\"fl-inline\">C(t+\\Delta t)=U(t+\\Delta t,t)C(t)</span>. Subtracting the identity contribution leaves</p><span class=\"fl-display\">\\frac{C(t+\\Delta t)-C(t)}{\\Delta t}</span><span class=\"fl-display\">=-\\frac{i}{\\hbar}H(t)C(t)+O(\\Delta t).</span><p>The limit gives <span class=\"fl-inline\">i\\hbar\\dot C=HC</span>. Taking its adjoint changes the sign of <span class=\"fl-inline\">i</span> and reverses the order of the factors, so <span class=\"fl-inline\">\\dot C^\\dagger=(i/\\hbar)C^\\dagger H^\\dagger</span>. The product rule then gives</p><span class=\"fl-display\">\\frac d{dt}(C^\\dagger C)=\\frac i\\hbar C^\\dagger(H^\\dagger-H)C.</span><p>A Hermitian <span class=\"fl-inline\">H</span> conserves total probability exactly. To see why the converse requires <b>all</b> initial states, set <span class=\"fl-inline\">K=i(H^\\dagger-H)</span>. Vanishing of <span class=\"fl-inline\">C^\\dagger K C</span> on the basis vectors tests the diagonal entries. Equal superpositions of two basis vectors with relative phases <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">\\pi/2</span> test the real and imaginary parts of each off-diagonal entry. Thus <span class=\"fl-inline\">K=0</span> and <span class=\"fl-inline\">H=H^\\dagger</span>.</p><p>In a different fixed orthonormal basis with <span class=\"fl-inline\">C'=S^\\dagger C</span>, the matrix becomes <span class=\"fl-inline\">H'=S^\\dagger H S</span>. Unitarity of <span class=\"fl-inline\">S</span> preserves the real eigenvalues and the transition probabilities between the same physical states.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The Hamiltonian is both the energy observable and the time-translation generator. Matrix elements are not probabilities: an off-diagonal energy couples states, and its phase affects dynamics. Diagonalizing <i>H</i> finds stationary states; keeping a localized basis may better reveal transfer mechanisms.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Every <i>H<sub>ij</sub></i> has energy units. Hermiticity makes diagonal entries real and opposite off-diagonal entries complex conjugates. The derivative of total norm vanishes. Adding <i>E<sub>c</sub>I</i> contributes only a global phase. Eigenvalues of a Hermitian matrix are real.</p>",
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
    "body": "<p>Hamiltonian matrices are the engine of coupled-level dynamics, tight-binding models, quantum chemistry, lattice physics, numerical propagation, and quantum-computing gates.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-08T-13-18.webp\" alt=\"Hamiltonian Matrix · Hamiltonian H · diagonal energies · Eigenstates · fixed phase modes · off-diagonal elements couple basis states; eigenvectors define stationary states\"></button><figcaption>A Hermitian Hamiltonian matrix generates infinitesimal amplitude flow.</figcaption></figure>",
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
   },
   {
    "body": "<p>A numerical step uses <span class=\"fl-inline\">C'=(I-iH\\Delta t/\\hbar)C</span> with <span class=\"fl-inline\">H=J\\sigma_x</span>. If <span class=\"fl-inline\">C</span> is normalized, does this truncated step conserve the norm exactly?</p>",
    "heading": "Self-check - Testing an infinitesimal update",
    "kind": "check",
    "answer": "<p>No. In the squared norm the terms linear in <span class=\"fl-inline\">\\Delta t</span> cancel but the quadratic term remains. Since <span class=\"fl-inline\">H^2=J^2I</span>,</p><span class=\"fl-display\">C'^\\dagger C'=1+(J\\Delta t/\\hbar)^2.</span><p>The exact exponential is unitary. Repeating the truncated step instead produces a systematic increase in the norm.</p>"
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
    "body": "<p>Keep two localized configurations of ammonia, with nitrogen on opposite sides of the plane of the hydrogens. Hold translation, rotation, ordinary vibrations and electronic excitation fixed. Reflection symmetry gives equal diagonal energies <span class=\"fl-inline\">E_0</span>. Choose the phases of the two basis states so the coupling is real and equal to <span class=\"fl-inline\">-A</span>, with <span class=\"fl-inline\">A&gt;0</span>.</p><span class=\"fl-display\">H_{11}=H_{22}=E_0,\\quad H_{12}=H_{21}=-A,\\quad |s\\rangle =\\frac{|1\\rangle +|2\\rangle }{\\sqrt2},\\quad E_s=E_0-A,\\quad|a\\rangle =\\frac{|1\\rangle -|2\\rangle }{\\sqrt2},\\quad E_a=E_0+A</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Acting on the equal-component column <span class=\"fl-inline\">(1,1)^{\\mathsf T}</span> subtracts <span class=\"fl-inline\">A</span> from the diagonal energy. Acting on <span class=\"fl-inline\">(1,-1)^{\\mathsf T}</span> adds <span class=\"fl-inline\">A</span>. The energy gap is <span class=\"fl-inline\">E_a-E_s=2A</span>.</p><p>The initial state <span class=\"fl-inline\">|1\\rangle=(|s\\rangle+|a\\rangle)/\\sqrt2</span> contains both stationary states. Put <span class=\"fl-inline\">u=At/\\hbar</span>. Evolve the two phases and factor out their common part.</p><span class=\"fl-display\">|\\psi(t)\\rangle=\\frac{e^{-iE_0t/\\hbar}}{\\sqrt2}</span><span class=\"fl-display\">\\quad\\times\\left(e^{iu}|s\\rangle+e^{-iu}|a\\rangle\\right).</span><p>Changing back to the localized basis takes the sum and difference of the two exponentials.</p><span class=\"fl-display\">C_1=e^{-iE_0t/\\hbar}\\cos u,</span><span class=\"fl-display\">C_2=i e^{-iE_0t/\\hbar}\\sin u.</span><p>Thus <span class=\"fl-inline\">P_2=\\sin^2 u</span>. The first complete transfer occurs when <span class=\"fl-inline\">u=\\pi/2</span> and the relative phase between the stationary components is <span class=\"fl-inline\">\\pi</span>.</p><span class=\"fl-display\">t_{\\rm flip}=\\frac{\\pi\\hbar}{2A}=\\frac{h}{2(E_a-E_s)},\\qquad T_{\\rm return}=2t_{\\rm flip}.</span><p>The population oscillation frequency is <span class=\"fl-inline\">(E_a-E_s)/h</span>. Using the splitting in place of <span class=\"fl-inline\">A</span> inside the sine would double the predicted frequency.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A localized configuration oscillates because it contains both energy eigenstates. Either stationary state alone has equal populations in the two configurations for all times. The common energy <span class=\"fl-inline\">E_0</span> changes only a global phase within this model. A dipole measurement can detect the change in their population difference.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>At <span class=\"fl-inline\">t=0</span> the column is <span class=\"fl-inline\">(1,0)^{\\mathsf T}</span>. The sum <span class=\"fl-inline\">\\cos^2 u+\\sin^2 u=1</span> checks probability conservation. Taking <span class=\"fl-inline\">A\\to0</span> at fixed time freezes the populations. Replacing <span class=\"fl-inline\">|2\\rangle</span> by <span class=\"fl-inline\">-|2\\rangle</span> reverses the signs of the off-diagonal coupling and <span class=\"fl-inline\">C_2</span> together with no observable effect.</p>",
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
    "body": "<p>The inversion doublet supplies the conceptual foundation for the ammonia maser, molecular beam separation, driven two-level resonance, and many tunneling doublets.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-08T-15-23.webp\" alt=\"Ammonia Two State · umbrella coordinate · energy · symmetric / antisymmetric pair · tunneling between two molecular configurations creates a two-state Hamiltonian\"></button><figcaption>Localized ammonia configurations combine into split stationary states and oscillate coherently.</figcaption></figure>",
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
   },
   {
    "body": "<p>A tunneling doublet has measured separation <span class=\"fl-inline\">(E_a-E_s)/h=20\\,\\mathrm{GHz}</span>. When does a localized preparation first invert and when does its original population return? What changes if both levels are raised equally?</p>",
    "heading": "Self-check - Inversion time from line spacing",
    "kind": "check",
    "answer": "<p>The symmetric and antisymmetric components start with equal weights. A relative phase of <span class=\"fl-inline\">\\pi</span> interchanges the localized states, and <span class=\"fl-inline\">2\\pi</span> restores the initial population.</p><span class=\"fl-display\">P_{\\rm original}(t)=\\left|\\frac{1+e^{-2\\pi i\\nu t}}{2}\\right|^2=\\cos^2(\\pi\\nu t).</span><p>With <span class=\"fl-inline\">\\nu=20\\,\\mathrm{GHz}</span>, inversion occurs at <span class=\"fl-inline\">1/(2\\nu)=25\\,\\mathrm{ps}</span> and the first full return at <span class=\"fl-inline\">1/\\nu=50\\,\\mathrm{ps}</span>. Raising both energies by <span class=\"fl-inline\">C</span> multiplies the amplitude by <span class=\"fl-inline\">e^{-iCt/\\hbar}</span> and leaves both times unchanged.</p>"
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
    "body": "<p>Quantum states are rays in a complex inner-product space, with transition amplitude ⟨<i>φ|ψ</i>⟩ and ordered conjugation. A complete orthonormal basis supplies <i>I=Σ<sub>i</sub>|i</i>⟩⟨ <i>i|</i>, state components, and the inner product <i>Σ<sub>i</sub>D<sub>i</sub><sup>*</sup>C<sub>i</sub></i>; unitary basis changes preserve physical predictions. Physical scale determines an effective model space, while composite alternatives require tensor products. Closed evolution is unitary and composes in time. Its short-time form defines a Hermitian Hamiltonian and yields <span class=\"fl-inline\">i\\hbar\\dot C_i=\\sum_jH_{ij}C_j</span>. For ammonia, equal localized energies and coupling (-A) give symmetric and antisymmetric energies <i>E<sub>0</sub>-A</i> and <i>E<sub>0</sub>+A</i>; a localized preparation oscillates with probabilities <i>cos<sup>2</sup>(At/</i>ℏ<i>)</i> and <i>sin<sup>2</sup>(At/</i>ℏ<i>)</i>.</p>",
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
