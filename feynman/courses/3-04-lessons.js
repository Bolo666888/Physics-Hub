Feynman.add('3-04', 'lessons', [
 {
  "id": "1",
  "title": "Bose particles and Fermi particles",
  "page": 3,
  "groups": [
   {
    "body": "<p>How can the exchange of two identical particles change a many-particle amplitude when no permanent physical label distinguishes the particles?</p>"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">P_{12}</span> exchange the two particle slots in a complete state, including all internal variables. The two ordinary exchange sectors in three dimensions satisfy <span class=\"fl-inline\">P_{12}|\\Psi\\rangle=\\eta|\\Psi\\rangle</span>. Bosons have <span class=\"fl-inline\">\\eta=+1</span> and fermions have <span class=\"fl-inline\">\\eta=-1</span>.</p><p>The following direct and exchange amplitudes describe elastic scattering with identical internal states. Here <span class=\"fl-inline\">\\theta</span> is the scattering angle in the center-of-mass frame.</p><span class=\"fl-display\">\\mathcal A_B(\\theta )=f(\\theta )+f(\\pi-\\theta ),\\quad\\mathcal A_F(\\theta )=f(\\theta )-f(\\pi-\\theta ),\\quad P_{12}^2=I</span>",
    "heading": "Experimental model and notation"
   },
   {
    "body": "<p>Suppose exchange multiplies the state by a phase <span class=\"fl-inline\">\\eta</span>. Exchanging twice must restore the state, so <span class=\"fl-inline\">\\eta^2=1</span>. For an exchange-invariant Hamiltonian <span class=\"fl-inline\">H</span>,</p><span class=\"fl-display\">P_{12}H|\\Psi\\rangle=HP_{12}|\\Psi\\rangle</span><span class=\"fl-display\">=\\eta H|\\Psi\\rangle.</span><p>Acting with <span class=\"fl-inline\">H</span> leaves the state in the same sector, and so does the resulting time evolution. This argument preserves the exchange sign one starts with. The link between that sign and integer or half-integer spin comes from the relativistic spin-statistics theorem.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Consider two counters at complementary angles. With two identical incoming particles there are two assignments of the outgoing particles to the detectors. At <span class=\"fl-inline\">\\theta=90^\\circ</span> the direct and exchanged spatial amplitudes are both <span class=\"fl-inline\">f</span>. If their internal states match, the results are</p><span class=\"fl-display\">|f+f|^2=4|f|^2,\\qquad |f-f|^2=0.</span><p>This comparison assumes spin-independent scattering in the same selected channel. Different spin records can make the assignments distinguishable.</p><p>For identical composite particles the exchange sign counts constituent fermion exchanges when the internal structure stays unresolved. A full interchange of two alpha particles swaps four nucleon pairs, giving <span class=\"fl-inline\">(-1)^4=+1</span>. A neutral helium-4 atom has two more electrons, still an even count. Exchanging a single pair of neutrons between the nuclei carries a minus sign for that permutation and is a different process. At energies where internal transfers matter, include such channels in the scattering calculation.</p>",
    "heading": "When two assignments reach the same detectors"
   },
   {
    "body": "<p>Let the two assignments have amplitudes <span class=\"fl-inline\">A_d</span> and <span class=\"fl-inline\">A_x</span> and normalized final records <span class=\"fl-inline\">|R_d\\rangle</span> and <span class=\"fl-inline\">|R_x\\rangle</span>. The outgoing state for this event is</p><span class=\"fl-display\">A_d|R_d\\rangle+\\eta A_x|R_x\\rangle.</span><p>If the records coincide, take the absolute square of the signed sum of amplitudes. If the records are orthogonal, the squared length instead reduces to <span class=\"fl-inline\">|A_d|^2+|A_x|^2</span>.</p>",
    "heading": "How a record changes the probability"
   },
   {
    "body": "<p>For partially distinguishable records, expand the squared length and keep the overlap in the interference term.</p><span class=\"fl-display\">P=|A_d|^2+|A_x|^2</span><span class=\"fl-display\">\\quad+2\\eta\\,\\operatorname{Re}\\!\\left(A_d^* A_x\\langle R_d|R_x\\rangle\\right).</span><p>This factor depends on the complete output states, including any spin or polarization that the counters ignore. For an incoming statistical mixture, evaluate <span class=\"fl-inline\">P</span> for each preparation and average those probabilities with its population weights.</p>",
    "heading": "Partial overlap and spin averaging"
   },
   {
    "body": "<p>Exchange symmetry is a kinematic structure, not an extra force. Bosonic amplitudes tend to reinforce when assignments coincide, while fermionic amplitudes tend to cancel. These tendencies create radically different collective behavior even when the particles have the same mass and ordinary interaction potential.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Relabelling slots leaves every probability unchanged. Exchanging twice restores the original state. A fermionic state with two identical complete one-particle factors is zero, while a bosonic state survives. Orthogonal internal states can remove a particular exchange interference term.</p>",
    "heading": "Checks and limiting cases"
   },
   {
    "body": "<p>More general anyonic exchange occurs in two dimensions. Composite particles act as bosons or fermions only when their internal structure remains unresolved and the relevant energy and density scales support that approximation.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Boson and fermion do not mean \"particles that attract\" and \"particles that repel.\" Bunching and exclusion arise from signed amplitude addition even without a mechanical interaction.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Exchange symmetry organizes atomic structure, solids, radiation, superfluids, superconductors, ultracold gases, and quantum-statistical correlations.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-04T-05-21.webp\" alt=\"Exchange Symmetry · Bosons · exchange: same sign · Fermions · exchange: opposite sign 1 2 · + · 1 2 · -\"></button><figcaption>Exchange leaves a bosonic state unchanged but reverses a fermionic state's sign.</figcaption></figure>",
    "heading": "Application"
   },
   {
    "body": "<p>Three orthogonal one-particle modes have energies <span class=\"fl-inline\">0,\\epsilon,2\\epsilon</span>. Place two noninteracting particles in them. How many distinct states have total energy <span class=\"fl-inline\">2\\epsilon</span> for identical bosons, identical spin-polarized fermions and distinguishable particles?</p><p><b>Solution.</b> Use an occupation number <span class=\"fl-inline\">n_j</span> for the mode of energy <span class=\"fl-inline\">j\\epsilon</span>. The particle count and energy impose separate constraints.</p><span class=\"fl-display\">n_0+n_1+n_2=2,\\qquad n_1+2n_2=2.</span><p>If <span class=\"fl-inline\">n_2=1</span> the occupation vector must be <span class=\"fl-inline\">(1,0,1)</span>. If <span class=\"fl-inline\">n_2=0</span> it must be <span class=\"fl-inline\">(0,2,0)</span>. No larger value of <span class=\"fl-inline\">n_2</span> fits the energy budget.</p><p>Identical bosons admit both vectors, giving two states. Identical spin-polarized fermions forbid double occupation of the middle mode, leaving one antisymmetric state. With distinguishable particles the ordered mode pairs are <span class=\"fl-inline\">(0,2)</span>, <span class=\"fl-inline\">(2,0)</span> and <span class=\"fl-inline\">(1,1)</span>, giving three states. The first two pairs become one exchange-symmetrized or antisymmetrized state for the corresponding identical species.</p>",
    "heading": "Worked example - Counting states when particle names disappear",
    "kind": "example"
   },
   {
    "body": "<p>Count the states at total energy <span class=\"fl-inline\">3\\epsilon</span>. Why do the boson and spin-polarized fermion counts agree here even though their state vectors differ?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Only <span class=\"fl-inline\">\\epsilon+2\\epsilon</span> works. The occupied modes differ, so both exchange symmetries allow one state. Their relative signs under exchange differ. Distinguishable particles would have two states, depending on which particle occupies the higher mode.</p>"
   },
   {
    "heading": "Worked example - Unpolarized scattering at right angles",
    "kind": "example",
    "body": "<p>Two independent unpolarized beams of identical spin-half fermions scatter without spin flips. Take the direct and exchanged amplitudes to be <span class=\"fl-inline\">f</span> at right angles and assume the interaction is spin independent. What coincidence rate remains relative to particles with distinguishable labels?</p><p><b>Solution.</b> The four input spin pairs occur equally often. In the two parallel cases, the two output records coincide and the minus sign makes the probability vanish. In each opposite-spin case, the two assignments put opposite spins at a given counter. These orthogonal records give <span class=\"fl-inline\">2|f|^2</span>.</p><span class=\"fl-display\">P_{\\rm mix}=\\frac12(0)+\\frac12(2|f|^2)=|f|^2.</span><p>Distinguishable labels give <span class=\"fl-inline\">2|f|^2</span> in the same geometry. The unpolarized coincidence rate is therefore half the distinguishable rate. A zero would require restricting the input to a spin sector with antisymmetric spatial amplitude.</p>"
   },
   {
    "heading": "Self-check · Partial spin polarization",
    "kind": "check",
    "body": "<p>Each beam now independently supplies spin up along the same axis with probability <span class=\"fl-inline\">3/4</span> and spin down otherwise, as an incoherent mixture. What fraction of the distinguishable coincidence rate survives at right angles?</p>",
    "answer": "<p>Parallel spins give complete exchange cancellation at this angle. Each opposite-spin case contributes the distinguishable coincidence rate. For independent beams with spin-up fraction <span class=\"fl-inline\">p</span>, the surviving fraction is therefore</p><span class=\"fl-display\">P(\\uparrow\\downarrow)+P(\\downarrow\\uparrow)=2p(1-p)=2\\left(\\frac34\\right)\\frac14=\\frac38.</span><p>The two orders are distinct preparations in the incoherent mixture. At <span class=\"fl-inline\">p=1/2</span> one recovers the unpolarized fraction <span class=\"fl-inline\">1/2</span>. Complete common polarization gives zero.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "States with two Bose particles",
  "page": 6,
  "groups": [
   {
    "body": "<p>How is a normalized two-boson state built when the particles occupy different or identical one-particle states?</p>"
   },
   {
    "body": "<p>Two identical bosons occupy a symmetric state. Use <span class=\"fl-inline\">|ab\\rangle=|a\\rangle\\otimes|b\\rangle</span> as shorthand for a product before symmetrizing. The one-particle kets are normalized, but they may overlap.</p><p>For scattering from two distinct occupied input modes, the two assignments to distinct outputs add coherently if no record distinguishes them. For a common output <span class=\"fl-inline\">a</span>, the probability comparison below assumes that the inputs remain distinguishable only in the reference experiment.</p><span class=\"fl-display\">\\mathcal A_B(a,b)=\\mathcal A(1\\to a,2\\to b)+\\mathcal A(1\\to b,2\\to a),\\quad P_B(a,a)=2P_\\mathrm{different}(a,a)</span>",
    "heading": "Experimental model and notation"
   },
   {
    "body": "<p>Put <span class=\"fl-inline\">s=\\langle a|b\\rangle</span>. The cross term between the two ordered products is <span class=\"fl-inline\">\\langle ab|ba\\rangle=s\\,s^*=|s|^2</span>. Including the two diagonal terms gives</p><span class=\"fl-display\">\\|\\,|ab\\rangle+|ba\\rangle\\,\\|^2=2+2|s|^2.</span><p>Normalizing therefore gives</p><span class=\"fl-display\">|\\Psi_B\\rangle=\\frac{|ab\\rangle+|ba\\rangle}{\\sqrt{2(1+|s|^2)}}.</span><p>For orthogonal states the divisor is <span class=\"fl-inline\">\\sqrt2</span>. For <span class=\"fl-inline\">a=b</span> the numerator is <span class=\"fl-inline\">2|aa\\rangle</span> and the divisor is two. The result is precisely the unit vector <span class=\"fl-inline\">|aa\\rangle</span>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Consider one count in each of two distinct detectors. Suppose the two source assignments have the same complex amplitude <span class=\"fl-inline\">z</span>. If a persistent label identifies which source fed which detector, add the two probabilities. With identical bosons and no such record, add the amplitudes.</p><span class=\"fl-display\">P_{\\rm labelled}=2|z|^2,</span><span class=\"fl-display\">P_B=|z+z|^2=4|z|^2.</span><p>The enhancement is two. We have counted the event once, so dividing by two again would discard half of it. A calculation that integrates over both orders of identical final particles has to correct for its own double counting.</p>",
    "heading": "One coincidence and two assignments"
   },
   {
    "body": "<p>For a single output mode <span class=\"fl-inline\">a</span>, use its normalized two-particle state. If <span class=\"fl-inline\">c_a^\\dagger</span> creates a particle in that mode, then</p><span class=\"fl-display\">|2_a\\rangle=\\frac{(c_a^\\dagger)^2}{\\sqrt{2!}}|0\\rangle.</span><p>Suppose one boson enters each of two orthogonal input modes, with single-particle amplitudes <span class=\"fl-inline\">u</span> and <span class=\"fl-inline\">v</span> into <span class=\"fl-inline\">a</span>. In the product of the two transformed creation operators the relevant term is <span class=\"fl-inline\">uv(c_a^\\dagger)^2</span>. Its amplitude into the normalized pair is <span class=\"fl-inline\">\\sqrt2\\,uv</span>, giving probability <span class=\"fl-inline\">2|uv|^2</span>. Distinguishable inputs with independent transitions give <span class=\"fl-inline\">|uv|^2</span>.</p>",
    "heading": "Two arrivals in one output mode"
   },
   {
    "body": "<p>A lossless balanced splitter can transform the input creation operators into <span class=\"fl-inline\">(c_a^\\dagger\\pm c_b^\\dagger)/\\sqrt2</span>, using one sign per input. With one boson in each input, multiply these expressions. The mixed products cancel because the two creation operators commute.</p><span class=\"fl-display\">|\\Psi_{\\rm out}\\rangle</span><span class=\"fl-display\">=\\tfrac12[(c_a^\\dagger)^2-(c_b^\\dagger)^2]|0\\rangle</span><span class=\"fl-display\">=\\frac{|2,0\\rangle-|0,2\\rangle}{\\sqrt2}.</span><p>Each same-output event has probability <span class=\"fl-inline\">1/2</span>, twice the distinguishable value of <span class=\"fl-inline\">1/4</span>. The probability to find one particle in each output has fallen from <span class=\"fl-inline\">1/2</span> to zero. The total remains one.</p>",
    "heading": "Where the extra probability comes from"
   },
   {
    "body": "<p>There are not two versions, \"particle 1 in <i>a</i>\" and \"particle 2 in <i>a</i>.\" There is one occupation pattern. Symmetrization removes unphysical persistent names while retaining correlations between detections. When different wave packets overlap, exchange terms can change joint probabilities even though one-particle probabilities look ordinary.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Applying exchange leaves the state unchanged. The orthogonal different-mode state has norm one. The same-mode state is not zero for bosons. If one boson is detected, the conditional state of the other follows from the symmetrized joint amplitude rather than a hidden label.</p>",
    "heading": "Checks and limiting cases"
   },
   {
    "body": "<p>The formulas assume ideal identical bosons and orthonormal modes. Nonorthogonal wave packets require explicit overlap normalization; interactions can entangle modes so a single occupation pattern is not an energy eigenstate.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Compute the norm before choosing a divisor. The coefficient <span class=\"fl-inline\">1/\\sqrt2</span> normalizes a sum of two mutually orthogonal unit vectors. Identical vectors in that sum require <span class=\"fl-inline\">1/2</span>.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Normalized two-boson states describe photon pairs, atom pairs, bunching experiments, pair correlations, and the building blocks of many-boson occupation space.</p>",
    "heading": "Application"
   },
   {
    "body": "<p>Two normalized one-particle states <span class=\"fl-inline\">|u\\rangle</span> and <span class=\"fl-inline\">|v\\rangle</span> have overlap <span class=\"fl-inline\">\\langle u|v\\rangle=1/2</span>. Construct a symmetric two-boson state proportional to <span class=\"fl-inline\">|u\\rangle|v\\rangle+|v\\rangle|u\\rangle</span>. Why does dividing by <span class=\"fl-inline\">\\sqrt2</span> fail?</p><p>Each product vector has unit norm, but their mutual inner product is <span class=\"fl-inline\">\\langle u|v\\rangle\\langle v|u\\rangle=1/4</span>. The two cross terms enter with the same positive sign.</p><span class=\"fl-display\">\\|\\,|uv\\rangle+|vu\\rangle\\,\\|^2=2+2|\\langle u|v\\rangle|^2=\\tfrac52.</span><p>The required multiplier is <span class=\"fl-inline\">\\sqrt{2/5}</span>. This result interpolates between <span class=\"fl-inline\">1/\\sqrt2</span> for orthogonal modes and <span class=\"fl-inline\">1/2</span> for identical normalized modes, where the two terms represent exactly the same product vector.</p>",
    "heading": "Worked example - Normalizing two overlapping wave packets",
    "kind": "example"
   },
   {
    "body": "<p>Can you normalize an antisymmetric combination for the same pair? What happens to its unnormalized norm as the overlap magnitude tends to one?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Subtraction changes the two cross terms to negative contributions, giving squared norm <span class=\"fl-inline\">2-2(1/4)=3/2</span> and multiplier <span class=\"fl-inline\">\\sqrt{2/3}</span>. At unit overlap the two modes differ only by a phase. The antisymmetric vector vanishes, so it cannot be normalized there.</p>"
   },
   {
    "heading": "Self-check · An unequal splitter",
    "kind": "check",
    "body": "<p>Two indistinguishable bosons enter opposite inputs of a splitter whose single-particle transmission and reflection probabilities are <span class=\"fl-inline\">T=0.8</span> and <span class=\"fl-inline\">R=0.2</span>. Use real output amplitudes <span class=\"fl-inline\">(\\sqrt T,\\sqrt R)</span> for one input and <span class=\"fl-inline\">(\\sqrt R,-\\sqrt T)</span> for the other. What are the three output probabilities?</p>",
    "answer": "<p>Sending both particles to one port gives an amplitude of magnitude <span class=\"fl-inline\">\\sqrt{2TR}</span>, including the normalization of a two-boson output. Sending one to each port combines the two products <span class=\"fl-inline\">-T</span> and <span class=\"fl-inline\">R</span>.</p><span class=\"fl-display\">P_{20}=P_{02}=2TR=0.32,\\qquad P_{11}=|R-T|^2=0.36.</span><p>The sum is <span class=\"fl-inline\">0.32+0.36+0.32=1</span>. Only an equal splitter has <span class=\"fl-inline\">R=T</span> and complete cancellation of the coincidence.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "States with n Bose particles",
  "page": 7,
  "groups": [
   {
    "body": "<p>How does occupation-number notation replace particle labels and generate the characteristic square-root enhancement factors?</p>"
   },
   {
    "body": "<p>Choose orthonormal modes labelled by <span class=\"fl-inline\">r</span> and specify their occupations <span class=\"fl-inline\">|n_1,n_2,\\ldots\\rangle</span>. All entries vanish in the vacuum. A creation operator raises the occupation of its own mode by one. An annihilation operator lowers it by one, or gives zero on an empty mode.</p><p>The coincidence ratios below apply when every permutation contributes the same amplitude to a single unordered event. The creation rule applies to a normalized number state.</p><span class=\"fl-display\">P_n^\\mathrm{Bose}=n!\\,P_n^\\mathrm{different},\\quad\\frac{P_{n+1}^\\mathrm{Bose}}{P_n^\\mathrm{Bose}}=(n+1)\\frac{P_{n+1}^\\mathrm{different}}{P_n^\\mathrm{different}},\\quad a^\\dagger |n\\rangle =\\sqrt{n+1}|n+1\\rangle</span>",
    "heading": "Experimental model and notation"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">a|0\\rangle=0</span> and <span class=\"fl-inline\">[a,a^\\dagger]=I</span>. Suppose <span class=\"fl-inline\">|n\\rangle</span> is a normalized eigenstate of <span class=\"fl-inline\">N=a^\\dagger a</span> with eigenvalue <span class=\"fl-inline\">n</span>. Since <span class=\"fl-inline\">[N,a^\\dagger]=a^\\dagger</span>, the vector <span class=\"fl-inline\">a^\\dagger|n\\rangle</span> has occupation <span class=\"fl-inline\">n+1</span>. Its squared length is</p><span class=\"fl-display\">\\|a^\\dagger|n\\rangle\\|^2=\\langle n|aa^\\dagger|n\\rangle</span><span class=\"fl-display\">=\\langle n|(N+I)|n\\rangle=n+1.</span><p>Choose the phase of the next normalized state so the coefficient is positive. Repeating from the vacuum gives</p><span class=\"fl-display\">|n\\rangle=\\frac{(a^\\dagger)^n}{\\sqrt{n!}}|0\\rangle.</span><p>Acting back with <span class=\"fl-inline\">a</span> gives <span class=\"fl-inline\">\\sqrt n\\,|n-1\\rangle</span> for <span class=\"fl-inline\">n&gt;0</span>. Creating again multiplies by another <span class=\"fl-inline\">\\sqrt n</span>, recovering the eigenvalue <span class=\"fl-inline\">n</span>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>There are <span class=\"fl-inline\">n!</span> ways to assign <span class=\"fl-inline\">n</span> distinct inputs to <span class=\"fl-inline\">n</span> final slots. If all assignment amplitudes equal <span class=\"fl-inline\">z</span>, distinct records give <span class=\"fl-inline\">n!|z|^2</span>. Without a distinguishing record the boson amplitude is <span class=\"fl-inline\">n!z</span>. Its squared magnitude divided by the distinguishable probability gives</p><span class=\"fl-display\">\\frac{|n!z|^2}{n!|z|^2}=n!.</span><p>For three inputs this factor is six. Adding a fourth changes it to 24. The extra enhancement for that one step is <span class=\"fl-inline\">24/6=4</span> in probability, or two in amplitude. Unequal assignment phases can change the absolute coincidence ratio.</p>",
    "heading": "How permutation counting gives the same factor"
   },
   {
    "body": "<p>For a single allowed transition into a mode containing <span class=\"fl-inline\">n</span> bosons, the amplitude factor <span class=\"fl-inline\">\\sqrt{n+1}</span> gives a rate factor <span class=\"fl-inline\">n+1</span> when squared. This equals the ratio <span class=\"fl-inline\">(n+1)!/n!</span> in the equal-amplitude counting example. A rate calculation still needs the underlying interaction and the initial population.</p>",
    "heading": "Comparing successive occupations"
   },
   {
    "body": "<p>Creation operators in different modes commute. Starting at the vacuum, build each occupation separately and include its own normalization.</p><span class=\"fl-display\">|n_1,n_2,\\ldots\\rangle</span><span class=\"fl-display\">=\\prod_r\\frac{(a_r^\\dagger)^{n_r}}{\\sqrt{n_r!}}|0\\rangle.</span><p>The total number operator <span class=\"fl-inline\">\\sum_r a_r^\\dagger a_r</span> returns the sum of the occupations. An operator adding to mode <span class=\"fl-inline\">r</span> depends only on <span class=\"fl-inline\">n_r</span>, even when other modes contain many more particles.</p>",
    "heading": "Independent modes"
   },
   {
    "body": "<p>The factor <i>√(n+1)</i> is amplitude enhancement for adding a boson to an occupied mode; the corresponding rate factor is <i>n+1</i>. This is the algebraic origin of stimulated emission and bosonic bunching. It is not caused by particles recognizing one another.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>The vacuum is annihilated by <i>a</i>. Applying annihilation to <i>|n</i>⟩ gives zero only for <i>n=0</i>. The creation and annihilation norms yield nonnegative integer occupation. Repeated creation preserves the expected factorial normalization.</p>",
    "heading": "Checks and limiting cases"
   },
   {
    "body": "<p>Occupation modes must be specified; they may be spatial, momentum, polarization, or interacting quasiparticle modes. Fixed-particle-number nonrelativistic systems differ from fields in which quanta can be emitted and absorbed.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The amplitude factor is <i>√(n+1)</i>, while the transition probability or rate factor is <i>n+1</i>. Confusing them produces an extra square.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Fock-space notation is the natural language of photons, phonons, cold atoms, quantum optics, and many-body field theory.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-04T-09-25.webp\" alt=\"Bose Occupation · Creation ladder · n=0 · n=1 · n=2 · amplitude √1 · amplitude √2 · Normalized occupation · state n = n creations on vacuum, divided by √(n!) · a† on state n gives √(n+1) times state n+1 · probability or rate factor: n+1 · ladder amplitudes carry square roots; repeated creation produces factorial normalization\"></button><figcaption>Occupation ladders carry square-root amplitudes and factorial normalization.</figcaption></figure>",
    "heading": "Application"
   },
   {
    "body": "<p>Mode A contains four bosons and mode B contains two. A weak coupling moves one particle from A to B through the operator <span class=\"fl-inline\">b^\\dagger a</span>. What is the matrix element between normalized occupation states, apart from the coupling constant?</p><p>Read the product from right to left. Removing one of four gives a factor <span class=\"fl-inline\">\\sqrt4</span>. Adding one to a mode containing two gives <span class=\"fl-inline\">\\sqrt3</span>.</p><span class=\"fl-display\">b^\\dagger a|4,2\\rangle=\\sqrt{12}\\,|3,3\\rangle.</span><p>The squared factor is 12. The matrix element includes both the availability of particles in the source and the enhancement associated with the occupied destination. The total occupation remains six.</p>",
    "heading": "Worked example - Transferring one boson between occupied modes",
    "kind": "example"
   },
   {
    "body": "<p>From the original state <span class=\"fl-inline\">|4,2\\rangle</span>, compare a transfer in the reverse direction under the same coupling strength. Does the difference contradict reversibility?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Starting again with <span class=\"fl-inline\">|4,2\\rangle</span>, the operator <span class=\"fl-inline\">a^\\dagger b</span> removes one of two particles and adds it to a mode with four. Contrast this with reversing the <b>original</b> transition,</p><span class=\"fl-display\">a^\\dagger b|4,2\\rangle=\\sqrt{2(4+1)}\\,|5,1\\rangle,</span><span class=\"fl-display\">a^\\dagger b|3,3\\rangle=\\sqrt{3(3+1)}\\,|4,2\\rangle.</span><p>The squared factors are <span class=\"fl-inline\">10</span> and <span class=\"fl-inline\">12</span>. Only the second expression interchanges the original endpoints and therefore has to reproduce the original squared factor <span class=\"fl-inline\">12</span>.</p>"
   },
   {
    "heading": "Self-check · Two successive additions",
    "kind": "check",
    "body": "<p>A state has occupations <span class=\"fl-inline\">|2,5\\rangle</span>. Compare the squared norms of <span class=\"fl-inline\">(a^\\dagger)^2|2,5\\rangle</span> and <span class=\"fl-inline\">b^\\dagger a^\\dagger|2,5\\rangle</span>, where <span class=\"fl-inline\">a</span> labels the first mode. Why does using the initial occupation twice give a wrong answer for the first process?</p>",
    "answer": "<p>The first addition to mode <span class=\"fl-inline\">a</span> changes its occupation from two to three. Adding there again gives a squared factor <span class=\"fl-inline\">3\\cdot4=12</span>. Adding to mode <span class=\"fl-inline\">b</span> instead gives <span class=\"fl-inline\">3\\cdot6=18</span> because its original five particles are still there. These are squared matrix elements for the indicated operator products, before including any coupling constants.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Emission and absorption of photons",
  "page": 9,
  "groups": [
   {
    "body": "<p>Why is photon emission enhanced by existing occupation, why can emission occur into an empty mode, and how does absorption scale?</p>"
   },
   {
    "body": "<p>Take one photon mode of angular frequency <span class=\"fl-inline\">\\omega</span> coupled to an upper matter state <span class=\"fl-inline\">i</span> and a lower state <span class=\"fl-inline\">f</span>. Near resonance <span class=\"fl-inline\">E_i-E_f\\simeq\\hbar\\omega</span>. Write <span class=\"fl-inline\">M_{fi}</span> for the emission matrix element with the field's occupation factor removed. The following two expressions compare one transition with its exact reverse.</p><span class=\"fl-display\">\\langle  f;n+1|H_\\mathrm{int}|i;n\\rangle =\\sqrt{n+1}\\,M_{fi},\\quad\\langle  i;n|H_\\mathrm{int}|f;n+1\\rangle =\\sqrt{n+1}\\,M_{fi}^*</span>",
    "heading": "Experimental model and notation"
   },
   {
    "body": "<p>For emission from a field state <span class=\"fl-inline\">|n\\rangle</span> apply <span class=\"fl-inline\">a^\\dagger</span>. For absorption starting from that same occupation apply <span class=\"fl-inline\">a</span>. Squaring the two field matrix elements gives</p><span class=\"fl-display\">|\\langle n+1|a^\\dagger|n\\rangle|^2=n+1,</span><span class=\"fl-display\">|\\langle n-1|a|n\\rangle|^2=n\\quad(n\\ge1).</span><p>In emission, the term proportional to <span class=\"fl-inline\">n</span> is stimulated and the remaining one is spontaneous. Absorption from the vacuum vanishes because <span class=\"fl-inline\">a|0\\rangle=0</span>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Hermiticity relates the matrix elements of the interaction between the same two endpoints.</p><span class=\"fl-display\">\\langle\\chi|H_{\\rm int}|\\phi\\rangle</span><span class=\"fl-display\">=\\langle\\phi|H_{\\rm int}|\\chi\\rangle^*.</span><p>Emission from <span class=\"fl-inline\">|i;n\\rangle</span> ends at <span class=\"fl-inline\">|f;n+1\\rangle</span>. To undo it, the absorber must start with <span class=\"fl-inline\">n+1</span> photons. Its annihilation amplitude is then <span class=\"fl-inline\">\\sqrt{n+1}</span>, exactly the original creation factor. Absorption from <span class=\"fl-inline\">n</span> photons is a different comparison.</p>",
    "heading": "Reversing the transition"
   },
   {
    "body": "<p>For one specified pair of matter substates and the same mode, induced emission and absorption have the same coupling strength. To predict a measured rate, include populations of the initial substates, allowed final modes, polarization selection rules and the resonance line shape. Summing over unequal degeneracies can give different coefficients per atom in the two energy levels.</p>",
    "heading": "Counting the available transitions"
   },
   {
    "body": "<p>With three photons initially in the mode, emission gives a field rate factor of four and absorption gives three. The reverse of the emission starts from four photons and returns the factor four. At large initial <span class=\"fl-inline\">n</span> the fractional excess over the absorption factor is</p><span class=\"fl-display\">\\frac{(n+1)-n}{n}=\\frac1n.</span><p>The absolute difference stays one. In an empty mode it supplies the entire field factor for emission, provided the matter transition couples to that mode.</p>",
    "heading": "A three-photon test"
   },
   {
    "body": "<p>Vacuum is not a classical field of zero mathematical structure; it is the lowest occupation state on which creation can act. Stimulated emission produces a photon in the same mode, meaning the same frequency, wave vector, polarization, and spatial profile. A mode label alone does not assign an absolute optical phase to a number state. When the stimulating field is coherent, however, amplification can preserve its phase coherence.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>At <i>n=0</i>, absorption vanishes and emission remains possible. For large <i>n</i>, emission and absorption field factors become nearly symmetric, recovering a classical-field scaling. Energy difference must match ℏ<i>ω</i> within the transition linewidth.</p>",
    "heading": "Checks and limiting cases"
   },
   {
    "body": "<p>The proportionalities omit coupling constants and the continuum of electromagnetic modes. Strong coupling, cavities, reabsorption, non-Markovian dynamics, and multiphoton processes require more complete models.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Spontaneous emission is not obtained by setting a classical stimulating intensity to one; it is the vacuum <i>+1</i> in the quantum creation matrix element.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>These occupation factors govern lasers, masers, optical amplifiers, cavity quantum electrodynamics, radiative lifetimes, and photon counting.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-04T-11-21.webp\" alt=\"Photon Transitions · low · high · low · high · low · high · absorption spontaneous stimulated\"></button><figcaption>Creation and annihilation factors separate spontaneous, stimulated, and absorption rates.</figcaption></figure>",
    "heading": "Application"
   },
   {
    "body": "<p>A cavity contains 40 excited and 60 ground-state atoms with equal transition strengths and no degeneracy. In a short interval take the populations as fixed. In units of a common rate constant, what is the mean net rate of photon production in a mode containing <span class=\"fl-inline\">n</span> photons?</p><p>Emission has the factor <span class=\"fl-inline\">n+1</span> and absorption has the factor <span class=\"fl-inline\">n</span>. Subtract the two rates after multiplying by the respective atom counts.</p><span class=\"fl-display\">R=40(n+1)-60n=40-20n.</span><p>The mode gains photons at <span class=\"fl-inline\">n=0</span> through spontaneous emission, balances at <span class=\"fl-inline\">n=2</span>, and loses photons at <span class=\"fl-inline\">n=3</span>. Finite emission into an empty mode by itself says little about whether a strong seed will be amplified. Here the coefficient of the seed intensity is negative.</p>",
    "heading": "Worked example - When does an atomic ensemble amplify a mode?",
    "kind": "example"
   },
   {
    "body": "<p>Reverse the two atomic populations. Can this idealized mode now have a positive occupation at which absorption balances emission? What could stop the growth in a real cavity?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The net rate becomes <span class=\"fl-inline\">60+20n</span>, positive for every allowed <span class=\"fl-inline\">n</span>. Population depletion, saturation of the driving process and photons leaking through the mirrors can all limit the growth. The fixed-population short-time model omits those effects.</p>"
   },
   {
    "heading": "Self-check · Fluctuating photon count",
    "kind": "check",
    "body": "<p>Half the preparations have zero photons and half have six. For a weak single-photon coupling and the same prepared excited atom in every trial, what is the average emission factor? Would averaging the two amplitudes and then squaring give the same result?</p>",
    "answer": "<p>Average the rates for the two preparations, weighting each by one half. The stimulated plus spontaneous factor for photon number <span class=\"fl-inline\">n</span> is <span class=\"fl-inline\">n+1</span>, giving</p><span class=\"fl-display\">\\langle n+1\\rangle=\\tfrac12(0+1)+\\tfrac12(6+1)=4.</span><p>Averaging amplitudes and then squaring would give <span class=\"fl-inline\">(1+\\sqrt7)^2/4\\approx3.32</span>. This creates a cross term between preparations occurring on different trials. The source prepares a statistical mixture.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The blackbody spectrum",
  "page": 11,
  "groups": [
   {
    "body": "<p>How do photon mode density, Bose occupation, and energy quantization produce Planck's finite thermal spectrum?</p>"
   },
   {
    "body": "<p>In a large cavity at equilibrium, the walls can absorb and emit photons. Photon number is free to change, so the photon chemical potential is zero. The thermal energy in one mode of angular frequency <span class=\"fl-inline\">\\omega</span> is <span class=\"fl-inline\">\\hbar\\omega\\bar n</span>, where <span class=\"fl-inline\">\\bar n</span> is the mean occupation. This omits the temperature-independent vacuum contribution.</p><p>Let <span class=\"fl-inline\">N_g,N_e</span> be the populations of two nondegenerate matter levels separated by <span class=\"fl-inline\">\\hbar\\omega</span>. The following relations connect detailed balance, mean occupation and energy density per unit angular frequency.</p><span class=\"fl-display\">N_g\\bar n=N_e(\\bar n+1),\\quad\\bar n=\\frac1{e^{\\hbar \\omega /(k_BT)}-1},\\quad u(\\omega )=\\frac{\\hbar \\omega ^3}{\\pi^2 c^3}\\bar n</span>",
    "heading": "Experimental model and notation"
   },
   {
    "body": "<p>Set <span class=\"fl-inline\">x=\\hbar\\omega/(k_B T)</span> and <span class=\"fl-inline\">q=e^{-x}</span>. A mode with <span class=\"fl-inline\">n</span> photons has excitation energy <span class=\"fl-inline\">n\\hbar\\omega</span>, so the relative weights form the geometric sequence <span class=\"fl-inline\">1,q,q^2,\\ldots</span>. Its sum is <span class=\"fl-inline\">Z=1/(1-q)</span>. Differentiating the sum brings down the photon count.</p><span class=\"fl-display\">\\bar n=\\frac{\\sum_{n=0}^\\infty n q^n}{Z}</span><span class=\"fl-display\">=\\frac{q}{Z}\\frac{dZ}{dq}=\\frac{q}{1-q}=\\frac1{e^x-1}.</span><p>A second derivation balances absorption against emission. In thermal equilibrium <span class=\"fl-inline\">N_e/N_g=q</span>, so <span class=\"fl-inline\">N_g\\bar n=N_e(\\bar n+1)</span> reduces to <span class=\"fl-inline\">\\bar n=q(\\bar n+1)</span>. Solving gives the same result. The spontaneous term supplies the one that makes a positive solution possible at finite temperature.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>In a one-dimensional cavity of length <span class=\"fl-inline\">L</span> with nodes at the ends, <span class=\"fl-inline\">k_j=j\\pi/L</span>. A positive interval <span class=\"fl-inline\">dk</span> contains approximately <span class=\"fl-inline\">L\\,dk/\\pi</span> standing waves. With periodic boundaries the spacing is <span class=\"fl-inline\">2\\pi/L</span> and both signs of <span class=\"fl-inline\">k</span> occur. Counting both directions gives the same density.</p><p>In a large periodic cube of volume <span class=\"fl-inline\">V</span>, each allowed vector occupies a cell of volume <span class=\"fl-inline\">(2\\pi)^3/V</span> in wave-vector space. A spherical shell counts all directions. Include the two transverse polarizations once.</p><span class=\"fl-display\">\\frac{dN}{V}=\\frac{2(4\\pi k^2\\,dk)}{(2\\pi)^3}</span><span class=\"fl-display\">=\\frac{k^2\\,dk}{\\pi^2}=\\frac{\\omega^2\\,d\\omega}{\\pi^2c^3}.</span><p>Since <span class=\"fl-inline\">\\omega=ck</span>, both <span class=\"fl-inline\">k^2</span> and <span class=\"fl-inline\">dk</span> contribute powers of <span class=\"fl-inline\">1/c</span>. Multiplying the density of modes by <span class=\"fl-inline\">\\hbar\\omega\\bar n</span> gives the spectrum in the central relation.</p>",
    "heading": "Counting the available modes"
   },
   {
    "body": "<p>At <span class=\"fl-inline\">x\\ll1</span> use <span class=\"fl-inline\">e^x-1\\simeq x</span>. Each mode then carries about <span class=\"fl-inline\">k_BT</span>, and the spectrum reduces to the Rayleigh–Jeans expression</p><span class=\"fl-display\">u_\\omega\\simeq\\frac{k_BT\\,\\omega^2}{\\pi^2c^3}.</span><p>At <span class=\"fl-inline\">x\\gg1</span>, the occupation falls as <span class=\"fl-inline\">e^{-x}</span>. This exponential overcomes the growth of <span class=\"fl-inline\">\\omega^3</span> and makes the integral finite. Rescaling the integration variable to <span class=\"fl-inline\">x</span> gives the fourth-power temperature law worked out below.</p>",
    "heading": "Checking the low and high frequencies"
   },
   {
    "body": "<p>A density specifies energy within an interval. Write <span class=\"fl-inline\">\\nu=\\omega/(2\\pi)=c/\\lambda</span>. For corresponding positive bin widths, the same energy per unit volume satisfies</p><span class=\"fl-display\">u_\\omega\\,|d\\omega|=u_\\nu\\,|d\\nu|=u_\\lambda\\,|d\\lambda|.</span><p>It follows that</p><span class=\"fl-display\">u_\\nu(\\nu)=2\\pi u_\\omega(2\\pi\\nu),</span><span class=\"fl-display\">u_\\lambda(\\lambda)=\\frac{c}{\\lambda^2}u_\\nu(c/\\lambda).</span><p>The second conversion involves a factor that varies along the horizontal axis. The peak per unit wavelength need not fall at the wavelength corresponding to the peak per unit frequency.</p>",
    "heading": "Changing the spectral coordinate"
   },
   {
    "body": "<p>The spectrum is a competition between rapidly increasing mode count and exponentially decreasing occupation. Temperature shifts the peak and increases total radiated energy. The discreteness of energy exchange and bosonic occupancy are both essential.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Low- and high-frequency limits match the stated forms. Units of <i>u(ω)</i> are energy per volume per angular-frequency interval. Integrating scales as <i>T<sup>4</sup></i>. Converting to wavelength requires a Jacobian; the peak wavelength is not obtained by simply substituting <i>ω=2π c/λ</i> into the frequency density.</p>",
    "heading": "Checks and limiting cases"
   },
   {
    "body": "<p>The ideal blackbody is in equilibrium, optically thick, and large enough for continuum mode counting. Real emissivity, finite geometry, nonequilibrium sources, media dispersion, and boundaries modify the spectrum.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The peak of a per-frequency spectrum and the peak of a per-wavelength spectrum are not the same set of photons expressed with a simple axis relabel; densities transform with the interval measure.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Planck's law supports thermometry, astronomy, climate radiation balance, thermal imaging, and the historical foundation of energy quantization.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-04T-13-21.webp\" alt=\"Blackbody Spectrum · frequency · energy density · cool · warm · hot · quantized photon occupation yields the finite Planck spectrum\"></button><figcaption>Growing photon mode density competes with exponentially falling Bose occupation to form Planck's spectrum.</figcaption></figure>",
    "heading": "Application"
   },
   {
    "body": "<p>A cavity in thermal equilibrium is heated from <span class=\"fl-inline\">T</span> to <span class=\"fl-inline\">2T</span>. How much does its total radiation energy per volume increase? Use the spectrum per unit angular frequency and keep the volume fixed.</p><p>Each mode contributes a thermal mean energy and the density of modes adds two powers of frequency. In the integral over positive frequencies put <span class=\"fl-inline\">x=\\hbar\\omega/(k_BT)</span>.</p><span class=\"fl-display\">\\begin{aligned}u(T)&amp;=\\int_0^\\infty\\frac{\\hbar\\omega^3\\,d\\omega}{\\pi^2c^3(e^{\\hbar\\omega/(k_BT)}-1)}\\\\&amp;=\\frac{(k_BT)^4}{\\pi^2c^3\\hbar^3}\\int_0^\\infty\\frac{x^3\\,dx}{e^x-1}.\\end{aligned}</span><p>The dimensionless integral is unchanged. Three powers of temperature come from <span class=\"fl-inline\">\\omega^3</span> and one from the width element <span class=\"fl-inline\">d\\omega</span>. Doubling temperature therefore gives sixteen times the energy density.</p>",
    "heading": "Worked example - Why the area under the thermal spectrum scales as the fourth power",
    "kind": "example"
   },
   {
    "body": "<p>At twice the temperature, compare the spectrum height at twice the original angular frequency with its old height. Where does the remaining factor in the total energy come from?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>At corresponding frequencies the exponential argument is unchanged while the numerator grows by <span class=\"fl-inline\">2^3=8</span>. Every corresponding frequency interval is twice as wide. Multiplying the eightfold height by the doubled width gives the sixteenfold integrated area.</p>"
   },
   {
    "heading": "Self-check · Equal frequency bins",
    "kind": "check",
    "body": "<p>Two very narrow frequency bins have the same width. They are centered at <span class=\"fl-inline\">\\nu</span> and <span class=\"fl-inline\">2\\nu</span>. If the spectral densities per unit frequency at their centers are equal, how do their widths and heights compare on a wavelength plot?</p>",
    "answer": "<p>Since <span class=\"fl-inline\">\\lambda=c/\\nu</span>, the second bin is centered at half the first wavelength. For a narrow interval use the magnitude of the derivative to convert its width,</p><span class=\"fl-display\">|\\Delta\\lambda|\\simeq\\frac{c}{\\nu^2}\\Delta\\nu,\\qquad \\frac{|\\Delta\\lambda_2|}{|\\Delta\\lambda_1|}\\simeq\\frac14.</span><p>The original bins have equal areas to first order. Each area represents the same energy after changing coordinates. With one quarter the wavelength width, the second bin therefore needs four times the height per unit wavelength.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Liquid helium",
  "page": 13,
  "groups": [
   {
    "body": "<p>How does bosonic quantum statistics contribute to the extraordinary low-temperature behavior of helium-4, and why is an ideal-gas picture insufficient?</p>"
   },
   {
    "body": "<p>A neutral helium-4 atom contains two protons, two neutrons and two electrons. Exchanging two such atoms gives an even number of fermion exchanges as long as their internal structure stays unresolved. To estimate when atomic exchange matters, compare the thermal wavelength <span class=\"fl-inline\">\\lambda_{\\rm th}</span> to the separation <span class=\"fl-inline\">n^{-1/3}</span> at number density <span class=\"fl-inline\">n</span>.</p><span class=\"fl-display\">\\lambda _\\mathrm{th}=\\frac{h}{\\sqrt{2\\pi m k_BT}},\\quad n\\lambda _\\mathrm{th}^3\\ge1</span><p>Read the inequality as an estimate for substantial overlap. It gives no exact transition temperature for the strongly interacting liquid.</p>",
    "heading": "Experimental model and notation"
   },
   {
    "body": "<p>The characteristic spacing <span class=\"fl-inline\">d</span> satisfies <span class=\"fl-inline\">nd^3\\simeq1</span>. The overlap measure is therefore <span class=\"fl-inline\">n\\lambda_{\\rm th}^3\\simeq(\\lambda_{\\rm th}/d)^3</span>. For two temperatures at the same density,</p><span class=\"fl-display\">\\frac{\\lambda_2}{\\lambda_1}=\\sqrt{\\frac{T_1}{T_2}},</span><span class=\"fl-display\">\\frac{n\\lambda_2^3}{n\\lambda_1^3}=\\left(\\frac{T_1}{T_2}\\right)^{3/2}.</span><p>Cooling from <span class=\"fl-inline\">4\\,\\mathrm K</span> to <span class=\"fl-inline\">1\\,\\mathrm K</span> doubles the wavelength and multiplies the overlap measure by eight. Once wave packets overlap, neglecting permutations can badly misrepresent the liquid.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Below the lambda transition, helium-4 exhibits persistent flow, unusual heat transport and a superfluid component that can pass through narrow channels with very little dissipation. Helium-3 has one fewer neutron, which changes the exchange sign of the atom. At much lower temperatures it can develop superfluid order through pairing of fermionic atoms.</p><p>A wavelength estimate alone misses this distinction. At the same density and temperature the lighter atoms actually have the larger thermal wavelength. The statistics determine which states are allowed, and the interactions determine the spectrum and the temperature at which collective order develops.</p>",
    "heading": "Comparing the helium isotopes"
   },
   {
    "body": "<p>The condensate fraction measures occupation of a single one-particle state. The superfluid fraction measures the liquid's response to motion. In interacting helium-4 they can be very different. Even at very low temperature interactions populate other momenta while the liquid can sustain coherent flow. The phase of the order parameter determines the circulation calculated below.</p>",
    "heading": "Condensation and flow"
   },
   {
    "body": "<p>An excitation with momentum magnitude <span class=\"fl-inline\">p</span> and energy <span class=\"fl-inline\">\\epsilon(p)</span> in the liquid frame can cost as little as <span class=\"fl-inline\">\\epsilon(p)-vp</span> in the frame of a wall moving relative to the liquid at speed <span class=\"fl-inline\">v</span>. This happens for the most favorable momentum direction. The first speed at which a bulk excitation becomes energetically possible is</p><span class=\"fl-display\">v_{\\rm L}=\\min_{p&gt;0}\\frac{\\epsilon(p)}p.</span><p>The ratio has units of speed. Sound-like excitations at small <span class=\"fl-inline\">p</span> and the roton region at finite <span class=\"fl-inline\">p</span> can give quite different values. Vortex formation and wall geometry may cause dissipation at a speed below this bulk estimate.</p>",
    "heading": "When flow can create excitations"
   },
   {
    "body": "<p>Superfluidity is a many-body quantum phase, not ordinary friction merely becoming small. Flow can persist because allowed excitations and circulation are constrained, yet dissipation occurs when critical conditions permit vortices or excitations. Helium-3 is a fermion and becomes superfluid only at much lower temperatures through paired composite bosons.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Thermal wavelength increases as <i>T<sup>−1/2</sup></i>. The degeneracy parameter is dimensionless. Helium-4 and helium-3 differ dramatically despite similar chemistry, confirming the role of quantum statistics. Quantized circulation scales with <i>h/m</i>.</p>",
    "heading": "Checks and limiting cases"
   },
   {
    "body": "<p>The degeneracy criterion is an order-of-magnitude guide. Real helium has strong correlations, a nontrivial condensate fraction, roton-like excitations, surfaces, vortices, and finite-size effects.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Liquid helium is not accurately described as every atom motionless in one noninteracting single-particle orbital. Interaction and collective excitations remain essential.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Helium illustrates Bose statistics, superfluid hydrodynamics, quantized vortices, macroscopic coherence, and analogies with cold-atom condensates.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-04T-15-17.webp\" alt=\"Liquid Helium · macroscopic Bose occupation supports coherent, nearly frictionless flow\"></button><figcaption>Thermal wavelength overlap and collective phase coherence organize superfluid helium.</figcaption></figure>",
    "heading": "Application"
   },
   {
    "body": "<p>For a simple helium-4 superfluid with a coherent phase <span class=\"fl-inline\">\\varphi</span>, the flow away from vortex cores is <span class=\"fl-inline\">\\mathbf v_s=(\\hbar/m)\\nabla\\varphi</span>. What speeds are allowed for uniform flow around a thin ring of circumference 1.0 cm? Take the atomic mass as <span class=\"fl-inline\">6.64\\times10^{-27}</span> kg.</p><p>Returning to the same point must restore the complex order parameter. The phase may change by <span class=\"fl-inline\">2\\pi n</span> for integer <span class=\"fl-inline\">n</span>. Integrating the velocity along the ring gives</p><span class=\"fl-display\">v_s L=\\frac{\\hbar}{m}2\\pi n=\\frac{nh}{m}.</span><p>Adjacent speeds differ by <span class=\"fl-inline\">h/(mL)\\simeq1.0\\times10^{-5}</span> m/s. The sign of the integer specifies circulation direction. This argument uses a coherent phase throughout the ring and says nothing by itself about the stability of a very fast flow.</p>",
    "heading": "Worked example - Counting the phase turns around a superfluid ring",
    "kind": "example"
   },
   {
    "body": "<p>Double the ring circumference but keep the same winding integer. How do the speed and circulation change? What must fail locally for the winding to change continuously in time?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The speed halves and the circulation <span class=\"fl-inline\">v_sL</span> stays fixed. To move from one integer to another, the complex order parameter must vanish somewhere on the path during a phase slip, allowing the phase to become undefined there.</p>"
   },
   {
    "heading": "Self-check · Which excitations limit the flow?",
    "kind": "check",
    "body": "<p>A model spectrum has a sound branch with <span class=\"fl-inline\">\\epsilon/p=240\\,\\mathrm{m/s}</span> and a finite-momentum branch whose smallest ratio is <span class=\"fl-inline\">60\\,\\mathrm{m/s}</span>. At <span class=\"fl-inline\">80\\,\\mathrm{m/s}</span>, which branch can lower the energy in the wall frame? What can one conclude at <span class=\"fl-inline\">40\\,\\mathrm{m/s}</span>?</p>",
    "answer": "<p>At any given <span class=\"fl-inline\">p</span>, choose the momentum direction that minimizes the wall-frame excitation energy. The smallest energy per unit momentum is then <span class=\"fl-inline\">\\epsilon(p)/p-v</span>. At <span class=\"fl-inline\">v=80\\,\\mathrm{m/s}</span> the best values for the two branches are</p><span class=\"fl-display\">(240-80)\\,\\mathrm{m/s}=160\\,\\mathrm{m/s},</span><span class=\"fl-display\">(60-80)\\,\\mathrm{m/s}=-20\\,\\mathrm{m/s}.</span><p>Only the finite-momentum branch can lower the energy. At <span class=\"fl-inline\">40\\,\\mathrm{m/s}</span> the respective minima are <span class=\"fl-inline\">200</span> and <span class=\"fl-inline\">20\\,\\mathrm{m/s}</span>, both positive. This excludes these excitation channels at that speed. It leaves open dissipation through vortices or other boundary processes.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "The exclusion principle",
  "page": 15,
  "groups": [
   {
    "body": "<p>How does antisymmetry forbid repeated occupation of a complete one-particle state and thereby organize atoms and bulk matter?</p>"
   },
   {
    "body": "<p>Exchanging any two slots reverses the sign of a fermion state. Choose orthonormal one-particle states that include spin. For two distinct members <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">b</span> the normalized antisymmetric ket has the form below. Trying to put both particles in <span class=\"fl-inline\">a</span> instead gives the zero vector.</p><span class=\"fl-display\">|a,b\\rangle _F=\\frac{|a\\rangle |b\\rangle -|b\\rangle |a\\rangle }{\\sqrt2},\\quad|a,a\\rangle _F=0,\\quad n_r\\in\\{0,1\\}</span><p>Two electrons can share a spatial orbital if their complete spin-orbitals differ. A spatial orbital with two spin states can therefore hold at most two electrons.</p>",
    "heading": "Experimental model and notation"
   },
   {
    "body": "<p>The terms <span class=\"fl-inline\">|a\\rangle|b\\rangle</span> and <span class=\"fl-inline\">|b\\rangle|a\\rangle</span> coincide when <span class=\"fl-inline\">b=a</span>, so their difference vanishes. The same cancellation holds for every pair of permutations that interchange repeated one-particle states in a many-fermion determinant. A zero vector cannot be normalized.</p><p>Even at zero temperature the remaining particles must fill other available spin-orbitals. In a box of width <span class=\"fl-inline\">L</span> each occupied kinetic energy scales as <span class=\"fl-inline\">L^{-2}</span>. Reducing <span class=\"fl-inline\">L</span> raises the energy of all the occupied levels. This gives a pressure against compression without requiring electric repulsion.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Hydrogen has one electron in its lowest orbital. Helium can occupy the same spatial shell twice, with a spin singlet. A third electron in lithium enters a higher orbital and is more weakly bound. Repeated shell filling underlies the recurrence of chemical valence.</p><p>In a covalent bond, a symmetric spatial state can put two electrons in a shared bonding orbital if the spin factor is antisymmetric. A triplet has symmetric spin and requires an antisymmetric spatial factor, which vanishes at coincident coordinates. This changes interaction energies. It also helps explain the singlet and triplet splittings of excited helium and the role of exchange in magnetic order in solids.</p>",
    "heading": "Shells, bonds and spin"
   },
   {
    "body": "<p>For a product of a spatial factor and a spin factor the exchange signs must multiply to <span class=\"fl-inline\">-1</span>. The two spin combinations with zero projection illustrate both possibilities.</p><span class=\"fl-display\">|S\\rangle=\\frac{|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle}{\\sqrt2},</span><span class=\"fl-display\">|T_0\\rangle=\\frac{|\\uparrow\\downarrow\\rangle+|\\downarrow\\uparrow\\rangle}{\\sqrt2}.</span><p>Interchange flips the sign of <span class=\"fl-inline\">|S\\rangle</span> and preserves <span class=\"fl-inline\">|T_0\\rangle</span>. Thus the singlet permits a symmetric orbital and the triplet requires an antisymmetric one. Just specifying opposite spin readings does not select the singlet.</p>",
    "heading": "Multiplying exchange signs"
   },
   {
    "body": "<p>In the isospin description of two nucleons, include a third exchange sign. The product of spatial, spin and isospin signs must equal <span class=\"fl-inline\">-1</span>. The deuteron has an even spatial state, a symmetric spin triplet and antisymmetric isospin. The product is <span class=\"fl-inline\">(+1)(+1)(-1)=-1</span>. The interaction binds this channel by about <span class=\"fl-inline\">2.2\\,\\mathrm{MeV}</span>.</p><p>A low-energy proton pair in a symmetric spatial state has symmetric isospin and must be a spin singlet. This allowed channel has insufficient attraction to bind, and electric repulsion further disfavors a diproton. The analogous dineutron is also unbound. Exchange symmetry selects the candidate states. Their energies depend on the interaction.</p>",
    "heading": "Allowed nuclear channels and binding"
   },
   {
    "body": "<p>Exclusion is not a short-range repulsive potential: it operates through the allowed state space and can matter when particles never undergo a classical collision. It explains spatial structure because low-energy states have limited occupancy. A spatial orbital is not a complete electron state until spin and other quantum numbers are specified.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Two electrons with the same complete quantum numbers give zero state. Two opposite-spin electrons in one spatial orbital are allowed. At low temperature, adding another fermion requires an unoccupied state, often at higher energy. The exclusion rule is basis independent within the one-particle state space.</p>",
    "heading": "Checks and limiting cases"
   },
   {
    "body": "<p>Particles must be identical and fermionic. At high temperature and low phase-space density, exchange effects may be negligible. Relativistic many-body systems and interacting quasiparticles require field-theoretic refinements.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>\"No two electrons can be in the same place\" is false. The rule forbids the same complete one-particle quantum state, not coincident position detections in every circumstance.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Pauli exclusion explains periodic-table structure, chemical valence, electrical conduction, white-dwarf support, neutron stars, and Fermi-gas pressure.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-04T-17-22.webp\" alt=\"Pauli Exclusion · Allowed · opposite spin in one orbital · Forbidden · identical fermion state\"></button><figcaption>Antisymmetry cancels repeated complete fermion states and forces higher-mode occupation.</figcaption></figure>",
    "heading": "Application"
   },
   {
    "body": "<p>Five noninteracting electrons occupy a one-dimensional infinite well at zero temperature. The spatial energies are <span class=\"fl-inline\">E_n=n^2E_1</span> for <span class=\"fl-inline\">n=1,2,\\ldots</span>, with two spin states per level. Find the ground-state energy and compare it with the value if all spins are required to be parallel.</p><p>In the unrestricted case put two electrons in each of the first two orbitals and one in the third. Opposite spins make the two complete states in a shared orbital distinct.</p><span class=\"fl-display\">E_{\\rm total}=(2+2\\cdot4+9)E_1=19E_1.</span><p>With parallel spins each spatial orbital can hold just one electron. Filling the first five gives <span class=\"fl-inline\">(1+4+9+16+25)E_1=55E_1</span>. This increase in kinetic energy follows from the allowed states even when direct electric repulsion is omitted.</p>",
    "heading": "Worked example - Filling a one-dimensional well one particle at a time",
    "kind": "example"
   },
   {
    "body": "<p>What is the cost of adding a sixth electron in each case if the well remains unchanged? Ignore any energy used to maintain the spin constraint.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>With both spins available, the third orbital has one vacant spin state. With all spins parallel, the first five orbitals are full. Since each addition costs <span class=\"fl-inline\">n^2E_1</span> for the first available state,</p><span class=\"fl-display\">\\Delta E_{\\rm both}=3^2E_1=9E_1,\\qquad \\Delta E_{\\parallel}=6^2E_1=36E_1.</span><p>The six-electron totals are <span class=\"fl-inline\">19E_1+9E_1=28E_1</span> and <span class=\"fl-inline\">55E_1+36E_1=91E_1</span>. Subtracting the five-electron totals gives the requested costs.</p>"
   },
   {
    "heading": "Worked example - Two orbitals and an exchange integral",
    "kind": "example",
    "body": "<p>Two electrons occupy distinct orthonormal orbitals <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">b</span>. Their spin-independent interaction <span class=\"fl-inline\">V</span> has the same direct matrix element <span class=\"fl-inline\">J=5.0\\,\\mathrm{eV}</span> in <span class=\"fl-inline\">|ab\\rangle</span> and <span class=\"fl-inline\">|ba\\rangle</span>. The real off-diagonal element <span class=\"fl-inline\">K=\\langle ab|V|ba\\rangle</span> is <span class=\"fl-inline\">0.60\\,\\mathrm{eV}</span>. Find the mean interaction energy of each spin sector for this fixed pair of orbitals.</p><p><b>Solution.</b> Use the normalized spatial states <span class=\"fl-inline\">(|ab\\rangle\\pm|ba\\rangle)/\\sqrt2</span>. The two diagonal contributions give <span class=\"fl-inline\">J</span> and the cross terms give <span class=\"fl-inline\">\\pm K</span>.</p><span class=\"fl-display\">\\langle V\\rangle_\\pm=\\tfrac12(2J\\pm2K).</span><p>The singlet needs the plus spatial sign, so its result is <span class=\"fl-inline\">5.60\\,\\mathrm{eV}</span>. The triplet needs the minus sign and gives <span class=\"fl-inline\">4.40\\,\\mathrm{eV}</span>. The <span class=\"fl-inline\">1.20\\,\\mathrm{eV}</span> difference comes from evaluating the same interaction in two different allowed spatial states.</p>"
   },
   {
    "heading": "Self-check · Separated orbitals",
    "kind": "check",
    "body": "<p>Imagine separating the orbitals until their overlap in space is negligible. The exchange integral tends to zero while the direct interaction is still measurable. What happens to the splitting from this interaction? Can two electrons now share one complete spin-orbital?</p>",
    "answer": "<p>Within the two-orbital model the gap <span class=\"fl-inline\">2K</span> tends to zero. The common contribution <span class=\"fl-inline\">J</span> can remain finite. The exclusion rule is unchanged because antisymmetrizing two copies of the same complete state still gives zero.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 17,
  "groups": [
   {
    "body": "<p><b>Problem.</b> One boson occupies each of two orthogonal states <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">b</span>. Normalize the symmetric expression in particle slots.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">|ab\\rangle=|a\\rangle_1|b\\rangle_2</span>. For normalized states the squared norm of the sum is</p><span class=\"fl-display\">\\||ab\\rangle+|ba\\rangle\\|^2=2+2\\langle a|b\\rangle\\langle b|a\\rangle.</span><p>Orthogonality removes the cross term. Hence <span class=\"fl-inline\">|\\psi\\rangle=(|ab\\rangle+|ba\\rangle)/\\sqrt2</span>, unchanged when the slots are interchanged.</p><p><b>Check.</b> If <span class=\"fl-inline\">s=\\langle a|b\\rangle</span> is nonzero, divide by <span class=\"fl-inline\">\\sqrt{2+2|s|^2}</span> instead. At <span class=\"fl-inline\">b=a</span> the numerator is <span class=\"fl-inline\">2|aa\\rangle</span> and its norm is two, giving just <span class=\"fl-inline\">|aa\\rangle</span>.</p>",
    "heading": "Worked Example 1 - Normalize two orthogonal boson modes",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Construct the normalized occupation state of two bosons in mode <span class=\"fl-inline\">a</span>.</p><p><b>Solution.</b> Apply the creation operator twice. Its first action on the vacuum gives <span class=\"fl-inline\">|1_a\\rangle</span> and its second supplies <span class=\"fl-inline\">\\sqrt2</span>.</p><span class=\"fl-display\">(a^\\dagger)^2|0\\rangle=\\sqrt2\\,|2_a\\rangle,\\qquad |2_a\\rangle=\\frac{(a^\\dagger)^2}{\\sqrt{2!}}|0\\rangle.</span><p>Both bosons occupy a single mode. Counting the two particle orderings as separate outcomes would double-count that occupation.</p><p><b>Check.</b> Acting with <span class=\"fl-inline\">a</span> gives <span class=\"fl-inline\">\\sqrt2\\,|1_a\\rangle</span>, so <span class=\"fl-inline\">\\langle a^\\dagger a\\rangle=2</span>. If the Hamiltonian couples this occupation to other modes, the normalized state need not have definite energy.</p>",
    "heading": "Worked Example 2 - Two bosons in one mode",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Apply creation to a mode containing eight bosons. Compare the transition rate with creation in an empty orthogonal mode of equal coupling.</p><p><b>Solution.</b> From <span class=\"fl-inline\">|n\\rangle=(a^\\dagger)^n|0\\rangle/\\sqrt{n!}</span>, one more creation leaves a ratio of normalization factors.</p><span class=\"fl-display\">a^\\dagger|8\\rangle=\\sqrt{\\frac{9!}{8!}}\\,|9\\rangle=3|9\\rangle.</span><p>The amplitude grows by three and the rate by <span class=\"fl-inline\">3^2=9</span> relative to an empty mode.</p><p><b>Check.</b> A distinct empty mode <span class=\"fl-inline\">b</span> gives <span class=\"fl-inline\">b^\\dagger|8_a,0_b\\rangle=|8_a,1_b\\rangle</span>. Its factor stays one because only the occupation of the receiving mode enters.</p>",
    "heading": "Worked Example 3 - Creation enhancement",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare single-photon absorption from <span class=\"fl-inline\">|0\\rangle</span> and <span class=\"fl-inline\">|5\\rangle</span>, keeping the matter coupling fixed.</p><p><b>Solution.</b> Removal from the mode contributes the factor <span class=\"fl-inline\">\\sqrt n</span>. In particular,</p><span class=\"fl-display\">a|0\\rangle=0,\\qquad a|5\\rangle=\\sqrt5\\,|4\\rangle.</span><p>The ideal vacuum absorption rate vanishes. For five photons the squared matrix element is five times the one-photon value.</p><p><b>Check.</b> The zero on the left is a zero vector, so no negative occupation is needed. A detector dark count in the absence of photons must come from some other process.</p>",
    "heading": "Worked Example 4 - Annihilation from vacuum",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare emission into the same mode with zero and twenty photons present, keeping other factors fixed.</p><p><b>Solution.</b> The field part of the amplitude is <span class=\"fl-inline\">\\sqrt{n+1}</span>. If the empty-mode rate is <span class=\"fl-inline\">R_0</span>, then</p><span class=\"fl-display\">R_{20}=R_0|\\sqrt{21}|^2=21R_0=R_0+20R_0.</span><p>One unit is spontaneous and twenty are stimulated. The spontaneous share of the total in this mode is <span class=\"fl-inline\">1/21</span>.</p><p><b>Check.</b> At large <span class=\"fl-inline\">n</span> the stimulated term dominates, giving approximate proportionality to intensity. Predicting emission into all modes also requires their density and individual couplings.</p>",
    "heading": "Worked Example 5 - Spontaneous and stimulated emission",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the mean thermal photon occupation when <span class=\"fl-inline\">\\hbar\\omega=k_BT</span>.</p><p><b>Solution.</b> The dimensionless ratio <span class=\"fl-inline\">x=\\hbar\\omega/(k_BT)</span> is one. Use the equilibrium mean for a single mode.</p><span class=\"fl-display\">\\bar n=\\frac{1}{e^x-1}=\\frac{1}{e-1}\\simeq0.582.</span><p>The average can be fractional although each photon-count outcome is an integer.</p><p><b>Check.</b> Doubling <span class=\"fl-inline\">\\omega</span> at fixed temperature gives <span class=\"fl-inline\">1/(e^2-1)\\simeq0.157</span>. At very low frequency <span class=\"fl-inline\">e^x-1\\simeq x</span> and the mean grows as <span class=\"fl-inline\">1/x</span>.</p>",
    "heading": "Worked Example 6 - Planck occupation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Derive the low-frequency form of the thermal spectral energy density per unit angular frequency.</p><p><b>Solution.</b> Let <span class=\"fl-inline\">x=\\hbar\\omega/(k_BT)\\ll1</span>. With <span class=\"fl-inline\">e^x-1=x+O(x^2)</span>, multiply the mode density by the mean thermal energy per mode.</p><span class=\"fl-display\">u(\\omega)=\\frac{\\omega^2}{\\pi^2c^3}\\frac{\\hbar\\omega}{e^x-1}\\simeq\\frac{k_BT\\,\\omega^2}{\\pi^2c^3}.</span><p>The factor <span class=\"fl-inline\">\\hbar</span> cancels, leaving the classical thermal energy <span class=\"fl-inline\">k_BT</span> per mode.</p><p><b>Check.</b> At <span class=\"fl-inline\">x=1</span> the exact energy is only <span class=\"fl-inline\">0.582\\,k_BT</span>. Extending the low-frequency approximation to all frequencies would make the integral of <span class=\"fl-inline\">\\omega^2</span> diverge.</p>",
    "heading": "Worked Example 7 - Low-frequency Planck limit",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Estimate the Planck occupation at <span class=\"fl-inline\">\\hbar\\omega=10k_BT</span> and check the approximation.</p><p><b>Solution.</b> Divide numerator and denominator by <span class=\"fl-inline\">e^{10}</span>. Then</p><span class=\"fl-display\">\\bar n=\\frac{e^{-10}}{1-e^{-10}}\\simeq e^{-10}=4.54\\times10^{-5}.</span><p>The fractional shortfall of the estimate is exactly <span class=\"fl-inline\">e^{-10}</span>, about <span class=\"fl-inline\">0.0045\\%</span>.</p><p><b>Check.</b> This exponential falloff dominates the <span class=\"fl-inline\">\\omega^3</span> factor in the thermal spectrum. A pumped mode can exceed this value because the calculation assumes equilibrium.</p>",
    "heading": "Worked Example 8 - High-frequency suppression",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Cool a helium sample from <span class=\"fl-inline\">T</span> to <span class=\"fl-inline\">T/4</span> at fixed atomic mass and number density. How do the thermal wavelength and phase-space density change?</p><p><b>Solution.</b> From <span class=\"fl-inline\">\\lambda_{\\rm th}=h/\\sqrt{2\\pi m k_BT}</span> the wavelength scales as <span class=\"fl-inline\">T^{-1/2}</span>. For number density <span class=\"fl-inline\">n</span>,</p><span class=\"fl-display\">\\frac{\\lambda'_{\\rm th}}{\\lambda_{\\rm th}}=2,\\qquad \\frac{n(\\lambda'_{\\rm th})^3}{n\\lambda_{\\rm th}^3}=2^3=8.</span><p>The dimensionless overlap parameter increases eightfold, making exchange more important.</p><p><b>Extension.</b> If the number density also changes, multiply eight by <span class=\"fl-inline\">n'/n</span>. A simultaneous halving of the density gives a net factor of four.</p>",
    "heading": "Worked Example 9 - Thermal helium wavelength scaling",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Antisymmetrize two identical copies of the complete one-particle state <span class=\"fl-inline\">|a\\rangle</span>. What happens to the norm?</p><p><b>Solution.</b> Subtract the exchanged product. Since both slots contain the same state,</p><span class=\"fl-display\">|a\\rangle_1|a\\rangle_2-|a\\rangle_2|a\\rangle_1=0.</span><p>The norm vanishes. This product cannot be normalized as a two-fermion state.</p><p><b>Check.</b> The original product is unchanged on exchange, while every allowed fermionic state changes sign. Only the zero vector satisfies both conditions. Opposite spin projections supply distinct complete states and avoid this cancellation.</p>",
    "heading": "Worked Example 10 - Fermion same-state cancellation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Can two electrons occupy the same normalized spatial orbital <span class=\"fl-inline\">\\phi</span>?</p><p><b>Solution.</b> Their spatial factor <span class=\"fl-inline\">\\phi(\\mathbf r_1)\\phi(\\mathbf r_2)</span> is symmetric. To give the full state a minus sign under exchange, multiply by the antisymmetric spin singlet.</p><span class=\"fl-display\">\\Psi=\\phi(\\mathbf r_1)\\phi(\\mathbf r_2)\\frac{|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle}{\\sqrt2}.</span><p>The two spin products are orthogonal, so the spin factor has unit norm. The occupied spin-orbitals are distinct.</p><p><b>Check.</b> Parallel spins give a symmetric spin factor. They would require an antisymmetric spatial combination, which vanishes for two copies of <span class=\"fl-inline\">\\phi</span>.</p>",
    "heading": "Worked Example 11 - Spatial orbital with opposite spins",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Why does compressing a zero-temperature ideal Fermi gas raise its energy without a repulsive interaction? Find the pressure scaling in three dimensions.</p><p><b>Solution.</b> Fill a momentum sphere of radius <span class=\"fl-inline\">p_F</span> with one fermion per complete mode. For spin multiplicity <span class=\"fl-inline\">g</span> and number density <span class=\"fl-inline\">n=N/V</span>,</p><span class=\"fl-display\">n=\\frac{g}{(2\\pi\\hbar)^3}\\frac{4\\pi p_F^3}{3},\\qquad p_F\\propto n^{1/3}.</span><p>Nonrelativistic kinetic energies scale as <span class=\"fl-inline\">p_F^2/(2m)</span>. At fixed <span class=\"fl-inline\">N</span>, the total energy therefore scales as <span class=\"fl-inline\">E\\propto N^{5/3}V^{-2/3}</span>. Differentiating gives</p><span class=\"fl-display\">P=-\\left(\\frac{\\partial E}{\\partial V}\\right)_N=\\frac{2E}{3V}\\propto n^{5/3}.</span><p><b>Extension.</b> At ultrarelativistic momenta the energy scale becomes <span class=\"fl-inline\">cp_F</span>, so <span class=\"fl-inline\">E\\propto N^{4/3}V^{-1/3}</span> and <span class=\"fl-inline\">P=E/(3V)\\propto n^{4/3}</span>. Both pressure laws increase with density.</p>",
    "heading": "Worked Example 12 - Degeneracy-pressure scaling",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At <span class=\"fl-inline\">90^\\circ</span> the direct and exchanged scalar amplitudes both equal <span class=\"fl-inline\">a</span>. Compare the weights of the same unordered pair of detections for bosons, identical fermions with symmetric spin, and distinguishable particles.</p><p><b>Solution.</b> Use the same event convention throughout. For the symmetric and antisymmetric spatial channels respectively,</p><span class=\"fl-display\">P_{\\rm B}=|a+a|^2=4|a|^2,\\qquad P_{\\rm F}=|a-a|^2=0.</span><p>Distinguishable assignments contribute <span class=\"fl-inline\">|a|^2+|a|^2=2|a|^2</span>. For nonzero <span class=\"fl-inline\">a</span> the boson weight is twice this value. Each unordered event has already been counted once.</p><p><b>Check.</b> If orthogonal spin records identify the assignments, their cross term vanishes. Summing over those records then gives <span class=\"fl-inline\">2|a|^2</span> even though the particles themselves can be identical.</p>",
    "heading": "Worked Example 13 - Exchange scattering at ninety degrees",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Three bosons from distinct inputs reach three distinct output slots. For one unordered coincidence, each permutation has the same amplitude <span class=\"fl-inline\">a</span>. Find the enhancement over labeled particles.</p><p><b>Solution.</b> There are <span class=\"fl-inline\">3!=6</span> assignments. The labeled outcomes contribute probabilities independently. The boson assignments share one final state.</p><span class=\"fl-display\">P_{\\rm labeled}=6|a|^2,\\qquad P_{\\rm B}=|6a|^2=36|a|^2.</span><p>The ratio is six for nonzero <span class=\"fl-inline\">a</span>. Under the same equal-amplitude conditions the four-particle enhancement is <span class=\"fl-inline\">4!</span>, so the extra enhancement factor is <span class=\"fl-inline\">4!/3!=4</span>.</p><p><b>Check.</b> The related occupation rule gives <span class=\"fl-inline\">a^\\dagger|3\\rangle=2|4\\rangle</span>. Squaring its coefficient yields four. For a single initial boson the analogous rate factor is two.</p>",
    "heading": "Worked Example 14 - Three-boson coincidence enhancement",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two nondegenerate levels separated by <span class=\"fl-inline\">\\hbar\\omega</span> exchange photons with one thermal mode. Derive its equilibrium mean occupation.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">x=\\hbar\\omega/(k_BT)</span>. Absorption and emission balance, and the thermal populations obey <span class=\"fl-inline\">N_e/N_g=e^{-x}</span>. Divide the balance equation by <span class=\"fl-inline\">N_g</span>.</p><span class=\"fl-display\">N_g\\bar n=N_e(\\bar n+1),\\qquad (1-e^{-x})\\bar n=e^{-x}.</span><span class=\"fl-display\">\\bar n=\\frac{1}{e^x-1}.</span><p>The spontaneous term supplies the nonzero right side. The result tends to <span class=\"fl-inline\">1/x</span> for small <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">e^{-x}</span> for large <span class=\"fl-inline\">x</span>.</p><p><b>Extension.</b> For degeneracies <span class=\"fl-inline\">g_g,g_e</span> with equally populated sublevels, <span class=\"fl-inline\">N_e/N_g=(g_e/g_g)e^{-x}</span>. Balance per connected sublevel pair uses <span class=\"fl-inline\">(N_g/g_g)\\bar n=(N_e/g_e)(\\bar n+1)</span>. The degeneracies cancel.</p>",
    "heading": "Worked Example 15 - Detailed balance for a thermal photon mode",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Count the photon modes per unit volume between <span class=\"fl-inline\">\\omega</span> and <span class=\"fl-inline\">\\omega+d\\omega</span> in a large empty cavity.</p><p><b>Solution.</b> In a periodic box the density of wave vectors is <span class=\"fl-inline\">V/(2\\pi)^3</span>. Multiply by a shell of volume <span class=\"fl-inline\">4\\pi k^2\\,dk</span> and by two transverse polarizations.</p><span class=\"fl-display\">\\frac{dN}{V}=2\\frac{4\\pi k^2\\,dk}{(2\\pi)^3}=\\frac{\\omega^2}{\\pi^2c^3}\\,d\\omega,</span><p>using <span class=\"fl-inline\">k=\\omega/c</span>. The result has dimensions of inverse volume and grows quadratically per unit angular frequency.</p><p><b>Check.</b> In a conducting cube, standing modes have spacing <span class=\"fl-inline\">\\pi/L</span> in each component, eight times the density in wave-vector space. Only the positive octant contributes in the bulk count, canceling the factor eight. Boundary terms vanish per unit volume in the large-cavity limit.</p>",
    "heading": "Worked Example 16 - Electromagnetic mode count",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two electrons in helium occupy different orthonormal spatial orbitals <span class=\"fl-inline\">a,b</span>. Relate the spin symmetry to the allowed spatial factors.</p><p><b>Solution.</b> Form the two normalized combinations</p><span class=\"fl-display\">\\Phi_\\pm=\\frac{|a,b\\rangle\\pm|b,a\\rangle}{\\sqrt2}.</span><p>A spin singlet changes sign, so it must multiply <span class=\"fl-inline\">\\Phi_+</span>. Each triplet spin state is symmetric and must multiply <span class=\"fl-inline\">\\Phi_-</span>. Either product has total exchange sign <span class=\"fl-inline\">-1</span>.</p><p><b>Check.</b> The triplet spatial factor vanishes at equal positions, while the singlet generally does not. This changes the mean Coulomb energy. Setting <span class=\"fl-inline\">b=a</span> kills the triplet combination entirely, as required for two parallel spins in one orbital.</p>",
    "heading": "Worked Example 17 - Helium singlet and triplet spatial symmetry",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> How does exchanging two bosons affect their state?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Interchanging all particle coordinates, including internal labels, leaves a bosonic state unchanged. For example, exchange simply reverses the order of the two terms in <span class=\"fl-inline\">|ab\\rangle+|ba\\rangle</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does exchange symmetry describe a new force?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Exchange constrains how assignments combine even for noninteracting particles. At equal amplitudes <span class=\"fl-inline\">a</span>, switching the spatial exchange sign changes <span class=\"fl-inline\">|a+a|^2</span> to <span class=\"fl-inline\">|a-a|^2</span> with no change to the scattering potential.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does adding a boson give the factor <span class=\"fl-inline\">\\sqrt{n+1}</span>?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The squared norm of <span class=\"fl-inline\">a^\\dagger|n\\rangle</span> is <span class=\"fl-inline\">\\langle n|aa^\\dagger|n\\rangle=n+1</span> because <span class=\"fl-inline\">aa^\\dagger=a^\\dagger a+1</span>. Taking the positive square root fixes the usual amplitude convention.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can spontaneous emission occur at <span class=\"fl-inline\">n=0</span>?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The excited emitter supplies the energy, and <span class=\"fl-inline\">a^\\dagger|0\\rangle=|1\\rangle</span> has unit norm. Squaring the field amplitude leaves the one in the rate factor <span class=\"fl-inline\">n+1</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does Planck's spectrum remain finite at high frequency?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> At fixed positive temperature the high-frequency spectral density is proportional to <span class=\"fl-inline\">\\omega^3 e^{-\\hbar\\omega/(k_BT)}</span>. The exponential eventually beats every power, leaving a finite energy integral at the upper end.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does liquid helium-4 require more than an ideal Bose gas model?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The overlap parameter signals when exchange matters. It contains no information about forces between atoms. In a dense liquid those forces correlate the atoms and shape the collective excitations that carry energy and momentum.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does exclusion forbid?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A complete one-particle state has fermion occupation zero or one. Repeating its spatial and spin labels would produce two identical terms in the antisymmetrized product, which cancel.</p>"
   },
   {
    "body": "<p><b>Question.</b> Can opposite-spin electrons share a spatial orbital?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. For two electrons in the same orbital the spatial product is symmetric, so the spin state must be the antisymmetric singlet. Its two opposite-spin terms exchange with a minus sign.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 27,
  "groups": [
   {
    "body": "<p>Exchange statistics is not a mechanical attraction or repulsion. A symmetrization factor must be recomputed when one-particle modes are nonorthogonal or identical. The bosonic creation amplitude is <i>√(n+1)</i>, not <i>n+1</i>; the latter is the rate factor. Vacuum permits spontaneous emission but not ideal absorption. Planck densities per frequency and wavelength require a Jacobian and have different peak coordinates. Helium-4 is strongly interacting and cannot be reduced to a noninteracting condensate slogan. Pauli exclusion forbids repeated complete spin-orbitals, not two electron detections at the same position or two opposite-spin electrons in one spatial orbital.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Identical particles are represented without persistent physical names. Boson states are symmetric, allowing reinforcing permutation amplitudes and repeated mode occupation; fermion states are antisymmetric, cancelling repeated complete states. Occupation algebra yields factorial normalization and square-root ladder factors. Photon creation and annihilation turn those factors into spontaneous and stimulated emission and absorption. Thermal Bose occupation combined with electromagnetic mode density gives Planck's finite spectrum. At low temperature, statistics becomes macroscopic in helium and Fermi systems. Interactions refine these phenomena, but exchange symmetry remains their organizing principle.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\mathcal A_B(\\theta )=f(\\theta )+f(\\pi-\\theta ),\\quad\\mathcal A_F(\\theta )=f(\\theta )-f(\\pi-\\theta ),\\quad P_{12}^2=I</span>",
    "heading": "4-1 Bose particles and Fermi particles"
   },
   {
    "body": "<span class=\"fl-display\">\\mathcal A_B(a,b)=\\mathcal A(1\\to a,2\\to b)+\\mathcal A(1\\to b,2\\to a),\\quad P_B(a,a)=2P_\\mathrm{different}(a,a)</span>",
    "heading": "4-2 States with two Bose particles"
   },
   {
    "body": "<span class=\"fl-display\">P_n^\\mathrm{Bose}=n!\\,P_n^\\mathrm{different},\\quad\\frac{P_{n+1}^\\mathrm{Bose}}{P_n^\\mathrm{Bose}}=(n+1)\\frac{P_{n+1}^\\mathrm{different}}{P_n^\\mathrm{different}},\\quad a^\\dagger |n\\rangle =\\sqrt{n+1}|n+1\\rangle</span>",
    "heading": "4-3 States with n Bose particles"
   },
   {
    "body": "<span class=\"fl-display\">\\langle  f;n+1|H_\\mathrm{int}|i;n\\rangle =\\sqrt{n+1}\\,M_{fi},\\quad\\langle  i;n|H_\\mathrm{int}|f;n+1\\rangle =\\sqrt{n+1}\\,M_{fi}^*</span>",
    "heading": "4-4 Emission and absorption of photons"
   },
   {
    "body": "<span class=\"fl-display\">N_g\\bar n=N_e(\\bar n+1),\\quad\\bar n=\\frac1{e^{\\hbar \\omega /(k_BT)}-1},\\quad u(\\omega )=\\frac{\\hbar \\omega ^3}{\\pi^2 c^3}\\bar n</span>",
    "heading": "4-5 The blackbody spectrum"
   },
   {
    "body": "<span class=\"fl-display\">\\lambda _\\mathrm{th}=\\frac{h}{\\sqrt{2\\pi m k_BT}},\\quad n\\lambda _\\mathrm{th}^3\\ge1</span>",
    "heading": "4-6 Liquid helium"
   },
   {
    "body": "<span class=\"fl-display\">|a,b\\rangle _F=\\frac{|a\\rangle |b\\rangle -|b\\rangle |a\\rangle }{\\sqrt2},\\quad|a,a\\rangle _F=0,\\quad n_r\\in\\{0,1\\}</span>",
    "heading": "4-7 The exclusion principle"
   },
   {
    "body": "<ul><li><b>Exchange operator.</b> The operation interchanging two dummy particle slots in a many-particle state.</li><li><b>Boson.</b> A particle represented by states symmetric under exchange.</li><li><b>Fermion.</b> A particle represented by states antisymmetric under exchange.</li><li><b>Occupation number.</b> The number of identical particles assigned to one specified mode.</li><li><b>Fock state.</b> A normalized state labelled by mode occupations.</li><li><b>Creation operator.</b> An operator raising one bosonic occupation with amplitude <i>√(n+1)</i>.</li><li><b>Annihilation operator.</b> An operator lowering occupation with amplitude <i>√(n)</i>.</li><li><b>Number operator.</b> The operator <i>a</i><sup>†</sup> <i>a</i> with eigenvalue <i>n</i>.</li><li><b>Spontaneous emission.</b> Emission into a mode arising from the vacuum one in the <i>n+1</i> rate factor.</li><li><b>Stimulated emission.</b> The occupation-proportional enhancement of photon emission into an already occupied mode.</li><li><b>Planck distribution.</b> The thermal mean boson occupation <i>1/(</i><span class=\"fl-inline\">e^{\\hbar\\omega/(k_B T)}</span><i>-1)</i> for zero chemical potential.</li><li><b>Blackbody.</b> An ideal equilibrium absorber and emitter with universal thermal spectrum.</li><li><b>Thermal wavelength.</b> A quantum wave-packet scale growing as temperature decreases.</li><li><b>Superfluid.</b> A phase with macroscopic quantum coherence, quantized circulation, and constrained dissipation.</li><li><b>Pauli exclusion.</b> The vanishing of a fermionic state with repeated complete one-particle modes.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
