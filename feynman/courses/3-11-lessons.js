Feynman.add('3-11', 'lessons', [
 {
  "id": "1",
  "title": "The Pauli spin matrices",
  "page": 4,
  "groups": [
   {
    "body": "<p>How do four simple matrices encode every linear rule for a two-state system and the magnetic Hamiltonian of spin one half?</p>"
   },
   {
    "body": "<p>Use the fixed basis <i>|+z</i>⟩<i>,|-z</i>⟩. The identity and three Hermitian Pauli matrices span all two-by-two matrices; real coefficients give a Hermitian observable. For a magnetic-moment projection magnitude <i>μ&gt;0</i>, the field coupling is represented by a matrix, not by a literal classical rotating vector.</p><span class=\"fl-display\">\\sigma _x=\\begin{pmatrix}0&amp;1\\\\1&amp;0\\end{pmatrix},\\quad\\sigma _y=\\begin{pmatrix}0&amp;-i\\\\i&amp;0\\end{pmatrix},\\quad\\sigma _z=\\begin{pmatrix}1&amp;0\\\\0&amp;-1\\end{pmatrix},\\quad H=E_0I-\\mu \\boldsymbol\\sigma \\cdot \\mathbf B</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Build the matrix.</b> In <span class=\"fl-inline\">H=E_0I-\\mu\\boldsymbol\\sigma\\cdot\\mathbf B</span>, the longitudinal field sets the diagonal difference. The transverse components appear together in the complex coupling.</p><span class=\"fl-display\">H=\\begin{pmatrix}E_0-\\mu B_z&amp;-\\mu(B_x-iB_y)\\\\-\\mu(B_x+iB_y)&amp;E_0+\\mu B_z\\end{pmatrix}.</span><p>Each Pauli matrix squares to <span class=\"fl-inline\">I</span>. Direct multiplication gives <span class=\"fl-inline\">\\sigma_x\\sigma_y=i\\sigma_z</span>, its cyclic partners and a minus sign on reversing the order. Together these give</p><span class=\"fl-display\">\\sigma_i\\sigma_j=\\delta_{ij}I+i\\sum_k\\epsilon_{ijk}\\sigma_k.</span><p>The vector notation groups three operators that transform together. Their products retain the order of operation.</p><p><b>Recover the coefficients.</b> Equate the entries in the two representations</p><span class=\"fl-display\">M=\\begin{pmatrix}a&amp;b\\\\c&amp;d\\end{pmatrix}=m_0I+\\mathbf m\\cdot\\boldsymbol\\sigma.</span><p>Adding and subtracting the diagonals gives <span class=\"fl-inline\">m_0,m_z</span>. Use the off-diagonal pair to find the other two.</p><span class=\"fl-display\">\\begin{aligned}m_0&amp;=(a+d)/2,&amp;m_z&amp;=(a-d)/2,\\\\m_x&amp;=(b+c)/2,&amp;m_y&amp;=(c-b)/(2i).\\end{aligned}</span><p>For Hermitian <span class=\"fl-inline\">M</span>, <span class=\"fl-inline\">a,d</span> are real and <span class=\"fl-inline\">c=b^*</span>, so all four coefficients are real. The product rule cancels the mixed terms in <span class=\"fl-inline\">(\\mathbf m\\cdot\\boldsymbol\\sigma)^2=|\\mathbf m|^2 I</span>. The energies of a Hamiltonian in this form are <span class=\"fl-inline\">m_0\\pm|\\mathbf m|</span>.</p><p><b>Select an eigenspace.</b> For <span class=\"fl-inline\">\\mathbf m\\ne0</span> let <span class=\"fl-inline\">N=\\hat{\\mathbf m}\\cdot\\boldsymbol\\sigma</span>. As <span class=\"fl-inline\">N^2=I</span>, define</p><span class=\"fl-display\">P_\\pm=\\frac{I\\pm N}{2},\\qquad P_\\pm^2=\\frac{I\\pm2N+N^2}4=P_\\pm.</span><p>The two projectors sum to <span class=\"fl-inline\">I</span> and satisfy <span class=\"fl-inline\">P_+P_-=(I-N^2)/4=0</span>. If <span class=\"fl-inline\">\\mathbf m=0</span> the levels are degenerate and no unique axis is selected.</p><p><b>Connect to counts.</b> For a preparation <span class=\"fl-inline\">\\rho</span>, trace one fixes the scalar coefficient. The three Pauli expectations define a different vector <span class=\"fl-inline\">\\mathbf r</span>.</p><span class=\"fl-display\">\\rho=\\tfrac12(I+\\mathbf r\\cdot\\boldsymbol\\sigma),\\qquad r_i=\\operatorname{tr}(\\rho\\sigma_i).</span><p>The eigenvalues <span class=\"fl-inline\">(1\\pm|\\mathbf r|)/2</span> are nonnegative only for <span class=\"fl-inline\">|\\mathbf r|\\le1</span>. Unit length gives a pure state. A shorter vector describes a mixture. For an analyzer along unit <span class=\"fl-inline\">\\mathbf n</span>, the trace of <span class=\"fl-inline\">\\rho P_+(\\mathbf n)</span> gives</p><span class=\"fl-display\">P(+\\mathbf n)=\\tfrac12(1+\\mathbf r\\cdot\\mathbf n).</span><p>In state tomography, repeat the same preparation with separate <span class=\"fl-inline\">x,y,z</span> analyzers. Each positive-minus-negative count imbalance estimates one <span class=\"fl-inline\">r_i</span>. These numbers describe an ensemble. They do not assign three simultaneous outcomes to a single trial.</p><p>A reconstructed length above one points to sampling or calibration error. More trials reduce statistical noise. Misaligned analyzers can bias the reconstructed components, and variation among pure preparations can shorten the true ensemble vector.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Pauli algebra turns a coupled pair of differential equations into geometry plus matrix arithmetic. The identity controls only a common energy, while the three-component coefficient controls splitting and mixing. The classical magnetic-energy formula is a mnemonic correspondence whose quantum Hamiltonian must still be established experimentally.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Verify Hermiticity, <i>σ<sub>i</sub><sup>2</sup>=I</i>, <i>σ<sub>x</sub>σ<sub>y</sub>=-σ<sub>y</sub>σ<sub>x</sub>=iσ<sub>z</sub></i>, and <i>(</i> <b><i>n</i></b> <i>·</i> <b><i>σ</i></b> <i>)<sup>2</sup>=I</i> for a unit vector. A field along <i>z</i> must make the matrix diagonal, and setting <b><i>B</i></b> <i>=0</i> must leave only a common phase from <i>E<sub>0</sub>I</i>.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The two-state truncation must be justified for the physical system. Pauli matrices describe the retained subspace; they do not include orbital levels, decay channels, or environmental degrees of freedom that have been omitted.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The matrices are not three numerical components of a tiny classical spin. They are noncommuting operators whose matrix entries depend on the chosen basis.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Magnetic resonance, qubit Hamiltonians, polarization calculus, coupled molecular levels, and any Hermitian two-state model use the Pauli basis.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-11T-05-21.webp\" alt=\"Pauli Bloch Axes · x · y · z · state · the three Pauli operators read the three components of one two-state geometry\"></button><figcaption>Pauli matrices provide three noncommuting operator axes plus the identity component.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>An analyzer measures spin along <span class=\"fl-inline\">\\mathbf n=(3,4,0)/5</span>. Construct the positive-output projector and predict its transmission for a beam polarized along <span class=\"fl-inline\">+x</span>.</p><p>Let <span class=\"fl-inline\">N=(3\\sigma_x+4\\sigma_y)/5</span>. Since each Pauli matrix squares to the identity and the two anticommute, <span class=\"fl-inline\">N^2=(9+16)I/25=I</span>. Its possible eigenvalues are <span class=\"fl-inline\">\\pm1</span>. A linear expression that is one on the positive eigenstate and zero on the negative one is</p><span class=\"fl-display\">P_+=\\frac{I+N}{2}=\\frac12\\begin{pmatrix}1&amp;(3-4i)/5\\\\(3+4i)/5&amp;1\\end{pmatrix}.</span><p>The input has <span class=\"fl-inline\">\\langle\\sigma_x\\rangle=1</span> and <span class=\"fl-inline\">\\langle\\sigma_y\\rangle=0</span>. Taking the expectation gives <span class=\"fl-inline\">(1+3/5)/2=0.80</span>. The trace of the projector is one, appropriate for a single selected state.</p>",
    "heading": "Worked example - Building an analyzer from the Pauli matrices",
    "kind": "example"
   },
   {
    "body": "<p>What fraction passes for an input along negative <span class=\"fl-inline\">y</span>? Check the complementary output as well.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Now <span class=\"fl-inline\">\\langle N\\rangle=-4/5</span>. The positive projector has expectation <span class=\"fl-inline\">(1-4/5)/2=0.10</span>. The complementary projector <span class=\"fl-inline\">(I-N)/2</span> has expectation 0.90, and the two probabilities sum to one.</p>"
   },
   {
    "heading": "Self-check - Reconstruct a mixed state",
    "kind": "check",
    "body": "<p>Separate ensembles give positive fractions of <span class=\"fl-inline\">0.80</span>, <span class=\"fl-inline\">0.50</span> and <span class=\"fl-inline\">0.70</span> along <span class=\"fl-inline\">x,y,z</span>. Treat these fractions as exact. Is the state pure, and what fraction should pass a positive analyzer along <span class=\"fl-inline\">(1,0,1)/\\sqrt2</span>?</p>",
    "answer": "<p>Convert each positive fraction to an imbalance <span class=\"fl-inline\">2P_+-1</span>. This gives <span class=\"fl-inline\">\\mathbf r=(0.6,0,0.4)</span>, with squared length <span class=\"fl-inline\">0.52&lt;1</span>, a mixed state.</p><span class=\"fl-display\">P_+=\\tfrac12\\left(1+\\frac{0.6+0.4}{\\sqrt2}\\right)\\simeq0.854.</span><p>The analyzer axis is normalized. Omitting its <span class=\"fl-inline\">\\sqrt2</span> would incorrectly predict perfect transmission.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The spin matrices as operators",
  "page": 5,
  "groups": [
   {
    "body": "<p>How does the component equation become a basis-independent operator law, and how are operator actions recovered from matrix elements?</p>"
   },
   {
    "body": "<p>For a fixed orthonormal basis <span class=\"fl-inline\">|i\\rangle</span>, write <span class=\"fl-inline\">C_i(t)=\\langle i|\\psi(t)\\rangle</span> and <span class=\"fl-inline\">H_{ij}=\\langle i|\\hat H|j\\rangle</span>. Completeness means <span class=\"fl-inline\">\\sum_i|i\\rangle\\langle i|=I</span>. The first-order step <span class=\"fl-inline\">U\\simeq I-i\\hat H\\Delta t/\\hbar</span> gives equivalent equations in components and in kets.</p><span class=\"fl-display\">i\\hbar \\frac{dC_i}{dt}=\\sum_jH_{ij}C_j\\iff i\\hbar \\frac d{dt}|\\psi \\rangle =\\hat H|\\psi \\rangle</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Reconstruct the ket equation.</b> Multiply the component equation by <span class=\"fl-inline\">|i\\rangle</span> and sum. Since the basis is fixed, differentiation acts only on the coefficients.</p><span class=\"fl-display\">\\begin{aligned}i\\hbar\\frac d{dt}\\sum_i |i\\rangle C_i&amp;=\\sum_{ij}|i\\rangle H_{ij}C_j\\\\&amp;=\\sum_i|i\\rangle\\langle i|\\hat H|\\psi\\rangle\\\\&amp;=\\hat H|\\psi\\rangle.\\end{aligned}</span><p>Projecting the result with <span class=\"fl-inline\">\\langle i|</span> recovers each component equation.</p><p><b>Read the columns.</b> Column <span class=\"fl-inline\">j</span> contains the components of <span class=\"fl-inline\">\\hat H|j\\rangle</span>. In the <span class=\"fl-inline\">z</span> basis the Pauli columns give</p><span class=\"fl-display\">\\sigma_z|\\pm\\rangle=\\pm|\\pm\\rangle,\\qquad \\sigma_x|\\pm\\rangle=|\\mp\\rangle,</span><span class=\"fl-display\">\\sigma_y|+\\rangle=i|-\\rangle,\\qquad \\sigma_y|-\\rangle=-i|+\\rangle.</span><p>In a product the rightmost operator acts first. Ordinary scalar factors pass through linear operators.</p><p><b>Change coordinates.</b> If the new basis columns make up a unitary matrix <span class=\"fl-inline\">V</span>, the new coordinates and operator satisfy</p><span class=\"fl-display\">C'=V^\\dagger C,\\quad H'=V^\\dagger HV,\\quad H'C'=V^\\dagger HC.</span><p>Thus one physical operator can be diagonal in one basis and off diagonal in another. For a time-dependent basis, start from <span class=\"fl-inline\">C=V(t)C'</span> and use the product rule. The generator of the new components is</p><span class=\"fl-display\">i\\hbar\\dot C'=(V^\\dagger H V-i\\hbar V^\\dagger\\dot V)C'.</span><p>The extra term records basis motion. It need not describe any energy supplied by the apparatus.</p><p><b>Check a short step.</b> For initial state <span class=\"fl-inline\">|j\\rangle</span> and <span class=\"fl-inline\">i\\ne j</span>, the identity has no transition element. Hence</p><span class=\"fl-display\">A_{ij}\\simeq-iH_{ij}\\delta t/\\hbar,\\qquad P_{ij}\\simeq|H_{ij}|^2\\delta t^2/\\hbar^2.</span><p>The amplitude is first order in time and its squared magnitude is second order. Hermiticity cancels the first-order norm changes from bra and ket. The exact constant-<span class=\"fl-inline\">H</span> exponential <span class=\"fl-inline\">e^{-iHt/\\hbar}</span> has its adjoint as inverse, so unitarity holds for finite intervals too.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>An abstract operator is one physical transformation; different matrices are its representations in different bases. Operator notation exposes basis independence, while component notation remains essential when numbers must be calculated.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Project the ket equation back onto both basis bras. Apply <i>σ<sub>x</sub>σ<sub>y</sub></i> to <i>|+</i>⟩ in right-to-left order and recover <i>i|+</i>⟩. Confirm that the first-order propagator preserves norm through order <i>Δ t</i> when <i>H=H</i><sup>†</sup>.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>If the basis itself varies with time, differentiating its kets contributes additional connection terms. The chapter's direct derivation assumes a fixed base set.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The shorthand <i>i</i>ℏ <i>d/dt=Ĥ</i> is a dynamical statement about how both sides act on allowed states, not a context-free identification of two unrelated operations.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Operator methods support basis transformations, spectral decomposition, time evolution, expectation values, and later position-space quantum mechanics.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-11T-07-16.webp\" alt=\"Operator Evolution · input state · two amplitudes · operator U · matrix action · output state · new amplitudes · basis changes the entries, not the physical operation · matrix multiplication makes a linear physical operation computationally explicit\"></button><figcaption>Completeness connects component evolution, matrix elements, and the abstract Hamiltonian operator.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Find an operator that takes <span class=\"fl-inline\">|-\\rangle</span> into <span class=\"fl-inline\">|+\\rangle</span> with amplitude one and takes <span class=\"fl-inline\">|+\\rangle</span> to zero. Use the action of <span class=\"fl-inline\">\\sigma_x</span> and <span class=\"fl-inline\">\\sigma_y</span> on the <span class=\"fl-inline\">z</span> basis.</p><p>The <span class=\"fl-inline\">x</span> matrix flips either input. The <span class=\"fl-inline\">y</span> matrix gives <span class=\"fl-inline\">i|-\\rangle</span> from <span class=\"fl-inline\">|+\\rangle</span> and <span class=\"fl-inline\">-i|+\\rangle</span> from <span class=\"fl-inline\">|-\\rangle</span>. Multiplying the latter operator by <span class=\"fl-inline\">i</span> makes its contribution cancel the first flip and reinforce the second.</p><span class=\"fl-display\">\\sigma_+=\\frac{\\sigma_x+i\\sigma_y}{2}=|+\\rangle\\langle-|.</span><p>This operator is useful in a transition amplitude. It cannot by itself describe the complete time evolution of an isolated spin because one normalized input is sent to the zero vector.</p>",
    "heading": "Worked example - Combining spin operators to isolate one transition",
    "kind": "example"
   },
   {
    "body": "<p>What does <span class=\"fl-inline\">\\sigma_+^\\dagger\\sigma_+</span> measure, and what changes if the order is reversed?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The adjoint maps <span class=\"fl-inline\">|+\\rangle</span> back to <span class=\"fl-inline\">|-\\rangle</span>. The product <span class=\"fl-inline\">\\sigma_+^\\dagger\\sigma_+=|-\\rangle\\langle-|</span> projects onto the initial state from which raising is possible. The reversed product projects onto <span class=\"fl-inline\">|+\\rangle</span> instead.</p>"
   },
   {
    "heading": "Self-check - A changing basis with no applied field",
    "kind": "check",
    "body": "<p>A closed two-state system has <span class=\"fl-inline\">H=0</span>. Use moving basis columns <span class=\"fl-inline\">V(t)=e^{-i\\omega t\\sigma_z/2}</span>. What generator appears in the new coordinates, and what happens to the physical state?</p>",
    "answer": "<p>Since <span class=\"fl-inline\">V^\\dagger\\dot V=-i\\omega\\sigma_z/2</span>, the moving-coordinate equation contains</p><span class=\"fl-display\">H'_{\\rm gen}=-i\\hbar V^\\dagger\\dot V=-\\hbar\\omega\\sigma_z/2.</span><p>Its solution is <span class=\"fl-inline\">C'(t)=V^\\dagger(t)C(0)</span>. Transforming back gives <span class=\"fl-inline\">V(t)C'(t)=C(0)</span>, so fixed laboratory measurements remain unchanged.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The solution of the two-state equations",
  "page": 7,
  "groups": [
   {
    "body": "<p>How can the spin-precession picture solve general two-state motion, including systems whose two axes are only representative coordinates?</p>"
   },
   {
    "body": "<p>Write the general time-independent Hermitian two-state generator as <span class=\"fl-inline\">H=h_0I+\\mathbf h\\cdot\\boldsymbol\\sigma</span>, with <span class=\"fl-inline\">h_0</span> and each component of <span class=\"fl-inline\">\\mathbf h</span> in energy units. Constant intervals give successive rotations. A pure state pointing along <span class=\"fl-inline\">(\\theta,\\phi)</span> is resolved in the fixed <span class=\"fl-inline\">z</span> basis, with the azimuth split symmetrically between the spinor phases.</p><span class=\"fl-display\">U(t)=e^{-ih_0t/\\hbar }\\Biggl[\\cos \\left(\\frac{|\\mathbf h|t}\\hbar \\right)I-i\\sin \\left(\\frac{|\\mathbf h|t}\\hbar \\right)\\hat{\\mathbf h}\\cdot \\boldsymbol\\sigma \\Biggr],\\quad|\\psi (\\theta ,\\phi )\\rangle =\\cos \\frac\\theta 2e^{-i\\phi /2}|+\\rangle +\\sin \\frac\\theta 2e^{i\\phi /2}|-\\rangle</span><p>The same construction applies to any two-level system once the two basis states are identified. When <span class=\"fl-inline\">\\mathbf h=0</span> the entire evolution is the common scalar phase.</p>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Sum the exponential.</b> Let <span class=\"fl-inline\">N=\\hat{\\mathbf h}\\cdot\\boldsymbol\\sigma</span> and <span class=\"fl-inline\">u=|\\mathbf h|t/\\hbar</span> for a nonzero vector. Because <span class=\"fl-inline\">N^2=I</span>, the even powers multiply <span class=\"fl-inline\">I</span> and the odd powers multiply <span class=\"fl-inline\">N</span>.</p><span class=\"fl-display\">e^{-iuN}=\\left(1-\\frac{u^2}{2!}+\\cdots\\right)I-i\\left(u-\\frac{u^3}{3!}+\\cdots\\right)N.</span><p>This yields the cosine and sine in the propagator. The two eigenvalues of <span class=\"fl-inline\">U(t)</span> are <span class=\"fl-inline\">e^{-i(h_0\\pm|\\mathbf h|)t/\\hbar}</span>. The common phase from <span class=\"fl-inline\">h_0</span> cancels in an isolated measurement. The difference of the eigenphases rotates the Bloch vector through <span class=\"fl-inline\">2u</span> about <span class=\"fl-inline\">\\hat{\\mathbf h}</span>.</p><p><b>Find a transition.</b> With <span class=\"fl-inline\">H=h\\sigma_x</span> and input <span class=\"fl-inline\">|+z\\rangle</span>, the lower amplitude is <span class=\"fl-inline\">-i\\sin(ht/\\hbar)</span>. Its square magnitude reaches one at a Bloch rotation of <span class=\"fl-inline\">\\pi</span>. Adding <span class=\"fl-inline\">\\Delta\\sigma_z</span> tilts the axis. In this example <span class=\"fl-inline\">\\Delta</span> is an energy. Write <span class=\"fl-inline\">D=\\sqrt{h^2+\\Delta^2}</span>. Only the transverse matrix term connects the two states.</p><span class=\"fl-display\">\\langle-z|U|+z\\rangle=-i\\frac{h}{D}\\sin(Dt/\\hbar),</span><span class=\"fl-display\">P_-(t)=\\frac{h^2}{h^2+\\Delta^2}\\sin^2(Dt/\\hbar).</span><p>For nonzero detuning the orbit misses the opposite pole. The maximum falls below one even though the phase advances faster.</p><p><b>Follow successive pulses.</b> For several constant intervals the earliest factor acts on the right.</p><span class=\"fl-display\">U_{\\rm total}=U_n\\cdots U_2 U_1.</span><p>A <span class=\"fl-inline\">z</span> pulse before a <span class=\"fl-inline\">y</span> pulse generally differs from the opposite order. The corresponding Pauli matrices do not commute.</p><p>For the ammonia inversion doublet in its energy basis, subtract the common energy to get <span class=\"fl-inline\">H=A\\sigma_z+\\mu E\\sigma_x</span>. The representative <span class=\"fl-inline\">z</span> axis labels the two stationary states and the <span class=\"fl-inline\">x</span> term mixes them. The orbit predicts measurable populations in this model. It does not track the spatial orientation of a tumbling molecule.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The Bloch sphere is a universal map of normalized pure two-state rays. It predicts population transfer and phase evolution across physically different systems while leaving the meanings of preparation and measurement system specific.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>At the north and south poles recover the base rays. A field parallel to the prepared Bloch vector must leave populations fixed. Consecutive rotations about different axes generally fail to commute. Removing a common energy must not alter any analyzer probability.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Rapid driving, leakage to additional levels, decay, and decoherence require an enlarged or open-system model. A Bloch direction alone cannot describe a general mixed state without also specifying its length.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Mathematical precession in representative space does not imply spatial rotation of ammonia or any other generic two-state object.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Pulse sequences, coherent control, avoided crossings, molecular spectroscopy, and qubit gates are organized by successive two-state rotations.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-11T-09-10.webp\" alt=\"Two State Precession · effective field · two energy eigenphases turn a state vector around the Hamiltonian axis\"></button><figcaption>Successive effective-field axes generate ordered rotations in representative two-state space.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A time-independent two-state Hamiltonian is <span class=\"fl-inline\">H=3J\\sigma_x+4J\\sigma_z</span>, with <span class=\"fl-inline\">J&gt;0</span>. Start in <span class=\"fl-inline\">|+z\\rangle</span>. Find the largest possible probability of reaching <span class=\"fl-inline\">|-z\\rangle</span> and the first time it is attained.</p><p>The generator vector has length <span class=\"fl-inline\">5J</span>. In the propagator, the identity and <span class=\"fl-inline\">\\sigma_z</span> terms cannot connect the two different <span class=\"fl-inline\">z</span> states. Only the <span class=\"fl-inline\">\\sigma_x</span> part contributes.</p><span class=\"fl-display\">\\begin{aligned}\\mathcal A_-&amp;=-i\\frac35\\sin(5Jt/\\hbar),\\\\P_-&amp;=\\frac9{25}\\sin^2(5Jt/\\hbar).\\end{aligned}</span><p>The maximum is 0.36 and first occurs at <span class=\"fl-inline\">t=\\pi\\hbar/(10J)</span>. On the Bloch sphere the motion preserves the component along the tilted rotation axis, preventing the initial vector from reaching its antipode.</p>",
    "heading": "Worked example - Bounding population transfer with a tilted generator",
    "kind": "example"
   },
   {
    "body": "<p>Turn off only the diagonal term <span class=\"fl-inline\">4J\\sigma_z</span>. What happens to the maximum transfer and its first arrival time?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The rotation axis is now transverse to the initial direction, so <span class=\"fl-inline\">P_-=\\sin^2(3Jt/\\hbar)</span> reaches one. Its first maximum is at <span class=\"fl-inline\">\\pi\\hbar/(6J)</span>. The smaller energy gap makes the oscillation slower while allowing complete transfer.</p>"
   },
   {
    "heading": "Self-check - Which pulse comes first?",
    "kind": "check",
    "body": "<p>A state starts along <span class=\"fl-inline\">+z</span>. Apply active right-angle rotations first about <span class=\"fl-inline\">y</span> and then about <span class=\"fl-inline\">z</span>, using the right-hand rule. Which direction results? Reverse the order and compare the positive <span class=\"fl-inline\">x</span> probabilities.</p>",
    "answer": "<p>For an active quarter-turn use <span class=\"fl-inline\">R_j=(I-i\\sigma_j)/\\sqrt2</span> and act with the rightmost matrix first. The <span class=\"fl-inline\">y</span> turn sends <span class=\"fl-inline\">+z</span> to <span class=\"fl-inline\">+x</span>. The subsequent <span class=\"fl-inline\">z</span> turn rotates that direction to <span class=\"fl-inline\">+y</span>.</p><span class=\"fl-display\">R_zR_y|{+z}\\rangle=\\frac{e^{-i\\pi/4}}{\\sqrt2}\\big(|{+z}\\rangle+i|{-z}\\rangle\\big).</span><p>Projection onto <span class=\"fl-inline\">+x</span> gives <span class=\"fl-inline\">P(+x)=|1+i|^2/4=1/2</span>. In the reverse order the initial <span class=\"fl-inline\">z</span> turn merely supplies a common phase.</p><span class=\"fl-display\">R_yR_z|{+z}\\rangle=e^{-i\\pi/4}|{+x}\\rangle,\\qquad P(+x)=1.</span>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The polarization states of the photon",
  "page": 9,
  "groups": [
   {
    "body": "<p>How do linear and circular photon bases reproduce polarization filtering while preserving the indivisibility of a single photon?</p>"
   },
   {
    "body": "<p>Fix a photon momentum and use orthogonal transverse states <i>|x</i>⟩<i>,|y</i>⟩. A polarizer prepares a linear superposition; a calcite analyzer resolves an orthogonal basis. Circular polarization is another orthonormal basis distinguished by relative phase.</p><span class=\"fl-display\">|x'\\rangle =\\cos \\theta  |x\\rangle +\\sin \\theta  |y\\rangle ,\\quad|R\\rangle =\\frac{|x\\rangle +i|y\\rangle }{\\sqrt2},\\quad|L\\rangle =\\frac{|x\\rangle -i|y\\rangle }{\\sqrt2}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Project a linear state.</b> For <span class=\"fl-inline\">|x'\\rangle</span> at angle <span class=\"fl-inline\">\\theta</span> from <span class=\"fl-inline\">x</span>, the projection amplitude is <span class=\"fl-inline\">\\langle x|x'\\rangle=\\cos\\theta</span>. The probability <span class=\"fl-inline\">\\cos^2\\theta</span> gives the transmitted fraction of a bright beam. An ideal absorbing sheet transmits or absorbs a single photon as a whole.</p><p>A successful transmission also prepares the next input. With preparation angle <span class=\"fl-inline\">\\theta_0</span> and sheet axes <span class=\"fl-inline\">\\theta_1,\\ldots,\\theta_N</span>, multiply the projections along the surviving branch.</p><span class=\"fl-display\">A=\\prod_{j=1}^N\\cos(\\theta_j-\\theta_{j-1}),\\qquad P=|A|^2.</span><p>A direct projection from the initial to the final axis would ignore the intermediate preparations.</p><p><b>Change basis.</b> Add and subtract the circular kets to get the normalized inverse relations.</p><span class=\"fl-display\">|x\\rangle=\\frac{|R\\rangle+|L\\rangle}{\\sqrt2},\\qquad|y\\rangle=-i\\frac{|R\\rangle-|L\\rangle}{\\sqrt2}.</span><p>For equal helicity weights, a relative phase <span class=\"fl-inline\">\\delta</span> rotates the linear axis.</p><span class=\"fl-display\">\\frac{|R\\rangle+e^{i\\delta}|L\\rangle}{\\sqrt2}</span><span class=\"fl-display\">=e^{i\\delta/2}\\left(\\cos\\frac{\\delta}2|x\\rangle+\\sin\\frac{\\delta}2|y\\rangle\\right).</span><p>The common phase cancels in all isolated analyzer probabilities.</p><p><b>Rotate the axes.</b> Take <span class=\"fl-inline\">|y'\\rangle=-\\sin\\theta|x\\rangle+\\cos\\theta|y\\rangle</span> together with the stated <span class=\"fl-inline\">|x'\\rangle</span>. Forming their circular combinations gives</p><span class=\"fl-display\">|R'\\rangle=e^{-i\\theta}|R\\rangle,\\qquad |L'\\rangle=e^{i\\theta}|L\\rangle.</span><p>Each pure helicity keeps the same ray. The coefficients of a fixed superposition acquire the inverse phases. Describing the analyzer in the same primed coordinates preserves the physical count prediction.</p><p>A fixed-momentum photon has two physical transverse helicities and no independent longitudinal polarization. The linear-polarizer amplitude uses the full geometric angle. A spin-one-half particle instead has half-angle spinor amplitudes and changes sign under an active <span class=\"fl-inline\">2\\pi</span> rotation. A coherent reference can make that spinor sign observable.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Polarization shows how the same two-state formalism describes a spin-one massless particle with two physical helicities. Quantum probabilities explain individual events, while their averages recover classical optical intensity.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Confirm ⟨ <i>R|L</i>⟩<i>=0</i>, normalize every basis state, and recover Malus's law at <i>0</i>, <i>45</i>, and <i>90</i> degrees. Rotate both preparation and analyzer together and verify that observable probabilities remain unchanged.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The two-dimensional description assumes fixed momentum and neglects frequency, spatial mode, and multiphoton structure. A photon is spin one, not spin one half, and lacks a physical longitudinal polarization state.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A probability of three quarters does not mean three quarters of one photon passes. It predicts the fraction of whole-photon transmission events over repetitions.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Polarimetry, wave plates, quantum communication, helicity measurements, and single-photon interference use changes between polarization bases.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-11T-11-11.webp\" alt=\"Photon Polarization · filter · linear basis · linear and circular polarizations are coherent bases of the same two-state photon\"></button><figcaption>Linear and circular photon bases are linked by amplitudes and relative phases.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Use <span class=\"fl-inline\">|R\\rangle=(|x\\rangle+i|y\\rangle)/\\sqrt2</span> and <span class=\"fl-inline\">|L\\rangle=(|x\\rangle-i|y\\rangle)/\\sqrt2</span>. A photon is prepared in <span class=\"fl-inline\">(|R\\rangle+e^{i\\delta}|L\\rangle)/\\sqrt2</span>. What linear polarizer transmits it with certainty?</p><p>Expand the two circular states. The <span class=\"fl-inline\">x</span> coefficient is <span class=\"fl-inline\">(1+e^{i\\delta})/2</span> and the <span class=\"fl-inline\">y</span> coefficient is <span class=\"fl-inline\">i(1-e^{i\\delta})/2</span>. Factoring out the shared phase gives</p><span class=\"fl-display\">|\\psi\\rangle=e^{i\\delta/2}\\left[\\cos(\\delta/2)|x\\rangle+\\sin(\\delta/2)|y\\rangle\\right].</span><p>A polarizer at angle <span class=\"fl-inline\">\\delta/2</span> to <span class=\"fl-inline\">x</span> transmits it completely. For <span class=\"fl-inline\">\\delta=120^\\circ</span> the axis is <span class=\"fl-inline\">60^\\circ</span>, even though a circular analyzer sees equal right and left probabilities for every value of <span class=\"fl-inline\">\\delta</span>.</p>",
    "heading": "Worked example - Reading a linear direction from circular amplitudes",
    "kind": "example"
   },
   {
    "body": "<p>A plate increases only the phase of the left component by <span class=\"fl-inline\">\\pi</span>. What happens at the original matched linear polarizer?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The linear polarization rotates by <span class=\"fl-inline\">\\pi/2</span>. Its overlap with the original linear direction vanishes, so an ideal polarizer that was fully transmitting becomes completely blocking.</p>"
   },
   {
    "heading": "Self-check - More sheets between crossed axes",
    "kind": "check",
    "body": "<p>An <span class=\"fl-inline\">x</span>-polarized photon passes through <span class=\"fl-inline\">N</span> ideal sheets whose axes advance by equal steps from <span class=\"fl-inline\">x</span> to <span class=\"fl-inline\">y</span>, ending with the <span class=\"fl-inline\">y</span> sheet. What is the transmission for <span class=\"fl-inline\">N=2</span> and <span class=\"fl-inline\">N=4</span>? Why does it increase?</p>",
    "answer": "<p>Each successful step turns the polarization by <span class=\"fl-inline\">\\pi/(2N)</span>, so</p><span class=\"fl-display\">P_N=\\cos^{2N}\\!\\left(\\frac{\\pi}{2N}\\right).</span><p>For two sheets the result is <span class=\"fl-inline\">1/4</span> and for four it is <span class=\"fl-inline\">\\cos^8(\\pi/8)\\simeq0.531</span>. The rejected fraction at each small step scales as the square of the angle. Doubling the number of small turns roughly quarters the loss per turn. This assumes ideal sheets with no extra absorption.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The neutral K-meson",
  "page": 11,
  "groups": [
   {
    "body": "<p>How can weak decay couple particle and antiparticle states, producing oscillation and unequal lifetimes in a reduced two-state description?</p>"
   },
   {
    "body": "<p>Strong production conserves strangeness and distinguishes <i>|K<sup>0</sup></i>⟩ with <i>S=+1</i> from <i>|K̄<sup>0</sup></i>⟩ with <i>S=-1</i>. Weak processes connect both to common pion channels. The chapter uses a simplified two-state effective Hamiltonian in which omitted decay products make a coefficient complex.</p><span class=\"fl-display\">|K_1\\rangle =\\frac{|K^0\\rangle +|\\overline K^0\\rangle }{\\sqrt2},\\quad |K_2\\rangle =\\frac{|K^0\\rangle -|\\overline K^0\\rangle }{\\sqrt2},\\quad 2A=\\hbar (\\alpha -i\\beta ),\\quad P_{\\overline K^0}(t)=\\frac{1+e^{-2\\beta  t}-2e^{-\\beta  t}\\cos \\alpha  t}4</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Tag the initial flavor.</b> A strong production reaction conserves strangeness. For example, if an initially nonstrange system produces a <span class=\"fl-inline\">\\Lambda^0</span> with <span class=\"fl-inline\">S=-1</span> and one neutral kaon as its only strange particles, the kaon must have <span class=\"fl-inline\">S=+1</span>. This tags <span class=\"fl-inline\">K^0</span>. Electric charge and baryon number alone cannot distinguish the two neutral flavors.</p><p><b>Propagate the two components.</b> Weak processes can mix the flavors and allow decay. In the reduced model subtract the common energy, then use</p><span class=\"fl-display\">H_{\\rm eff}=A\\begin{pmatrix}1&amp;1\\\\1&amp;1\\end{pmatrix}.</span><p>The normalized sum <span class=\"fl-inline\">K_1</span> has energy <span class=\"fl-inline\">2A=\\hbar(\\alpha-i\\beta)</span>, while the difference <span class=\"fl-inline\">K_2</span> has energy zero. Here <span class=\"fl-inline\">A</span> is an energy and <span class=\"fl-inline\">\\alpha,\\beta</span> have inverse-time units. The resulting factors are</p><span class=\"fl-display\">f(t)=e^{-(\\beta+i\\alpha)t},\\quad C_1(t)=f(t)C_1(0),\\quad C_2(t)=C_2(0).</span><p>Squaring the magnitude of <span class=\"fl-inline\">f</span> gives a survival law <span class=\"fl-inline\">e^{-2\\beta t}</span> and lifetime <span class=\"fl-inline\">1/(2\\beta)</span> for the decaying mode.</p><p><b>Return to flavor.</b> The initial ket is <span class=\"fl-inline\">(|K_1\\rangle+|K_2\\rangle)/\\sqrt2</span>. After the propagation phases are applied, projection onto the two flavors gives</p><span class=\"fl-display\">C_{K^0}(t)=\\frac{f(t)+1}2,\\qquad C_{\\bar K^0}(t)=\\frac{f(t)-1}2.</span><p>The minus sign ensures zero antiparticle probability at preparation. Squaring gives opposite interference contributions proportional to <span class=\"fl-inline\">e^{-\\beta t}\\cos(\\alpha t)</span>. They cancel when both flavors are counted.</p><span class=\"fl-display\">S(t)=P_{K^0}(t)+P_{\\bar K^0}(t)=\\frac{1+e^{-2\\beta t}}2.</span><p><b>Choose the denominator.</b> The fraction <span class=\"fl-inline\">1-S</span> resides in omitted decay products. The antiparticle probability per kaon produced is <span class=\"fl-inline\">|C_{\\bar K^0}|^2</span>. Its fraction among ideal surviving kaons is instead <span class=\"fl-inline\">|C_{\\bar K^0}|^2/S</span>. An experiment also needs the flavor efficiencies and the acceptance for different decay positions.</p><p>This historical approximation treats the long-lived mode as stable and omits small symmetry-violating effects. Its long-time limit illustrates the assumptions of the model.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Interference between components with different complex energies changes whether the neutral particle interacts as particle or antiparticle. Apparent probability loss is flow into decay products outside the reduced basis, not failure of quantum probability in the complete system.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>At <i>t=0</i>, <span class=\"fl-inline\">P_{\\bar K^0}</span><i>=0</i>. For <i>β=0</i>, recover oscillatory conversion. Sum the retained-state probability and identify the missing decay probability. Check charge, baryon number, and strangeness separately when classifying production reactions.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The chapter deliberately omits additional final states and smaller mixing terms. Present the model as a historical, instructive effective system rather than a complete precision description of modern neutral-kaon phenomenology.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Equality of forward and reverse effective amplitudes does not make them real when the reduced system can lose probability through decay.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Flavor oscillations, unstable-state effective Hamiltonians, lifetime eigenstates, and interference tests all extend this two-state logic.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-11T-13-15.webp\" alt=\"Kaon Mixing · K zero · strangeness + · anti-K zero · strangeness - · short decay long decay · mixing plus unequal decay widths · an effective non-Hermitian two-state model tracks oscillation and survival\"></button><figcaption>Flavor states split into short- and long-lived coherent combinations in the simplified model.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>In the simplified neutral-kaon model, one eigencomponent acquires the factor <span class=\"fl-inline\">z=e^{-\\beta t}e^{-i\\alpha t}</span> while the other stays unchanged. For an initially tagged <span class=\"fl-inline\">K^0</span>, take an instant with <span class=\"fl-inline\">z=-1/2</span>. What fraction of the original beam is detected as <span class=\"fl-inline\">\\overline K^0</span>, and what fraction of survivors is that?</p><p>The two flavor amplitudes are <span class=\"fl-inline\">(z+1)/2</span> and <span class=\"fl-inline\">(z-1)/2</span>. At this instant they are <span class=\"fl-inline\">1/4</span> and <span class=\"fl-inline\">-3/4</span>.</p><span class=\"fl-display\">P_K=1/16,\\qquad P_{\\bar K}=9/16,\\qquad P_{\\rm surv}=10/16.</span><p>The converted fraction of the original beam is <span class=\"fl-inline\">9/16</span>. Among the undecayed particles the fraction is <span class=\"fl-inline\">(9/16)/(10/16)=0.90</span>. The remaining <span class=\"fl-inline\">6/16</span> of the initial probability belongs to decay products outside the two-state description.</p>",
    "heading": "Worked example - Reporting conversion among the kaons that survive",
    "kind": "example"
   },
   {
    "body": "<p>In this model, let the decaying component become negligible. What limiting conversion fraction do you expect among survivors, and why is it different from the unconditional fraction?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Setting <span class=\"fl-inline\">z=0</span> gives <span class=\"fl-inline\">1/4</span> in each flavor and survival probability <span class=\"fl-inline\">1/2</span>. Half of the survivors therefore have the opposite flavor. This limit treats the longer-lived component as stable over the interval of interest.</p>"
   },
   {
    "heading": "Self-check - Unequal detector efficiencies",
    "kind": "check",
    "body": "<p>At one instant <span class=\"fl-inline\">40\\%</span> of the surviving kaons are antiparticles. The detector tags half the surviving antiparticles and all surviving ordinary kaons. What fraction of the recorded tags are antiparticles?</p>",
    "answer": "<p>For every 100 survivors expect 40 antiparticles and 60 ordinary kaons. The efficiencies give 20 and 60 recorded tags, respectively.</p><span class=\"fl-display\">F_{\\bar K}^{\\rm det}=\\frac{0.5(0.40)}{0.5(0.40)+1(0.60)}=0.25.</span><p>Counting the recorded tags alone underestimates the antiparticle fraction. Dividing the 20 by its efficiency recovers 40 and restores the original fraction.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Generalization to N-state systems",
  "page": 13,
  "groups": [
   {
    "body": "<p>How do stationary states, eigenvalues, orthogonality, and degeneracy generalize from two amplitudes to an arbitrary finite basis?</p>"
   },
   {
    "body": "<p>Choose <span class=\"fl-inline\">N</span> orthonormal basis kets and an <span class=\"fl-inline\">N\\times N</span> time-independent Hamiltonian. For a closed system with all channels included, <span class=\"fl-inline\">H_{ij}=H_{ji}^*</span>. Seek a stationary solution whose components have the same time factor.</p><span class=\"fl-display\">\\sum_j(H_{ij}-E\\delta _{ij})a_j=0,\\quad\\det(H-EI)=0,\\quad\\hat H|n\\rangle =E_n|n\\rangle</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Find the stationary modes.</b> Substituting <span class=\"fl-inline\">C_i=a_i e^{-iEt/\\hbar}</span> into the component equations produces the homogeneous system above. Nonzero columns exist only at roots of the characteristic polynomial. At each root solve <span class=\"fl-inline\">(H-EI)a=0</span> and normalize the solutions.</p><p>For Hermitian <span class=\"fl-inline\">H</span>, taking the adjoint of <span class=\"fl-inline\">H|n\\rangle=E_n|n\\rangle</span> gives <span class=\"fl-inline\">\\langle n|H=E_n^*\\langle n|</span>. Evaluate the same matrix element from the two sides.</p><span class=\"fl-display\">E_n=\\langle n|H|n\\rangle=E_n^*,\\quad (E_n-E_m)\\langle m|n\\rangle=0.</span><p>The first equality uses unit norm. The second follows by applying the two eigenvalue equations to <span class=\"fl-inline\">\\langle m|H|n\\rangle</span> and using the reality of the energies.</p><p><b>Handle degeneracy.</b> Different energies force zero overlap. Within a degenerate eigenspace, independent normalized solutions may overlap. Gram-Schmidt stays inside that space because linear combinations still have the same energy. Diagonalizing a second commuting Hermitian observable there can supply additional physical labels.</p><p><b>Propagate and project.</b> With an orthonormal energy basis, set <span class=\"fl-inline\">c_n=\\langle n|\\psi(0)\\rangle</span>. At time <span class=\"fl-inline\">t</span>,</p><span class=\"fl-display\">|\\psi(t)\\rangle=\\sum_n c_n e^{-iE_n t/\\hbar}|n\\rangle.</span><p>Each energy-basis weight <span class=\"fl-inline\">|c_n|^2</span> stays fixed. A different analyzer adds the projected amplitudes coherently. Their cross terms oscillate at angular frequencies <span class=\"fl-inline\">|E_n-E_m|/\\hbar</span>, so a common energy offset cancels.</p><p>For each distinct energy <span class=\"fl-inline\">E</span>, sum the individual projectors over a complete orthonormal basis of its eigenspace to form <span class=\"fl-inline\">P_E</span>. Then</p><span class=\"fl-display\">H=\\sum_E E P_E,\\qquad U(t)=\\sum_E e^{-iEt/\\hbar}P_E.</span><p>The projectors are Hermitian, mutually orthogonal and sum to <span class=\"fl-inline\">I</span>. These checks give <span class=\"fl-inline\">U(0)=I</span> and <span class=\"fl-inline\">U^\\dagger U=I</span> directly.</p><p><b>Recognize a dark state.</b> In a three-site chain the middle amplitude receives contributions from both ends. With equally energetic ends and no direct end-to-end coupling, a suitable combination can cancel both contributions while remaining an eigenvector. The middle site stays empty even though each end is coupled to it.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Spectral decomposition identifies the natural stationary modes of any finite quantum model. A general initial state is expanded in energy eigenvectors, and each coefficient then acquires its own phase.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>The number of eigenvectors, counted with degeneracy after resolving the eigenspaces, must span the modeled space. Reconstruct the Hamiltonian from its spectral projectors and verify Hermiticity. In a diagonal basis, each eigenstate must keep fixed measurement probabilities.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>A non-Hermitian reduced Hamiltonian can have complex eigenvalues and nonorthogonal modes. Infinite-dimensional and continuous-spectrum problems require additional functional analysis beyond a finite determinant.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Degenerate eigenvectors are not uniquely determined, and two arbitrary vectors returned for one repeated eigenvalue are not automatically orthogonal.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Atomic spectra, coupled networks, molecular orbitals, numerical diagonalization, degenerate perturbation theory, and state propagation use the N-state eigenproblem.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-11T-15-28.webp\" alt=\"N State Spectrum · state 1 · state 2 · state 3 · state 4 · state 5 · diagonalizing an N by N Hamiltonian finds stationary mixtures and their energies\"></button><figcaption>An N-state Hamiltonian is resolved into real-energy orthogonal modes when it is Hermitian.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Three orthonormal basis states have the same diagonal energy <span class=\"fl-inline\">E_0</span> and every off-diagonal matrix element equals a real <span class=\"fl-inline\">J</span>. Find the stationary energies without expanding a cubic determinant.</p><p><b>Solution.</b> For <span class=\"fl-inline\">\\mathbf v=(a,b,c)^{\\mathsf T}</span> put <span class=\"fl-inline\">S=a+b+c</span>. The first component is <span class=\"fl-inline\">E_0a+J(b+c)=(E_0-J)a+JS</span>. Combining all three rows,</p><span class=\"fl-display\">H\\mathbf v=(E_0-J)\\mathbf v+JS\\begin{pmatrix}1\\\\1\\\\1\\end{pmatrix}.</span><p>For the unit vector <span class=\"fl-inline\">(1,1,1)^{\\mathsf T}/\\sqrt3</span> the second term is <span class=\"fl-inline\">3J\\mathbf v</span>. For every vector with <span class=\"fl-inline\">S=0</span> that term vanishes. One linear constraint leaves two independent states, for instance the normalized versions of <span class=\"fl-inline\">(1,-1,0)</span> and <span class=\"fl-inline\">(1,1,-2)</span>.</p><span class=\"fl-display\">E_{\\rm equal}=E_0+2J,\\qquad E_{\\rm pair}=E_0-J.</span><p>The twofold level contributes twice to the trace. The sum <span class=\"fl-inline\">E_0+2J+2(E_0-J)=3E_0</span> matches the diagonal sum. When <span class=\"fl-inline\">J=0</span> all three energies coincide.</p>",
    "heading": "Worked example - A degenerate subspace hidden in three coupled sites",
    "kind": "example"
   },
   {
    "body": "<p>Starting with the first site occupied, what probability would an energy measurement assign to the doubly degenerate level for <span class=\"fl-inline\">J\\ne0</span>? Must you choose a particular pair of eigenvectors in that subspace?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The overlap with the unique symmetric eigenvector is <span class=\"fl-inline\">1/\\sqrt3</span>, giving probability <span class=\"fl-inline\">1/3</span>. Completeness places the remaining <span class=\"fl-inline\">2/3</span> in the degenerate subspace. Any orthonormal pair spanning it yields the same sum of probabilities.</p>"
   },
   {
    "heading": "Self-check - Dark state with unequal couplings",
    "kind": "check",
    "body": "<p>A three-state chain has zero diagonal energies. The only couplings are <span class=\"fl-inline\">H_{12}=H_{21}=J</span> and <span class=\"fl-inline\">H_{23}=H_{32}=2J</span> with <span class=\"fl-inline\">J\\ne0</span>. Which normalized superposition of the outer sites keeps the middle empty? Would equal and opposite amplitudes still work?</p>",
    "answer": "<p>For column <span class=\"fl-inline\">(a,0,c)^T</span> the middle entry of <span class=\"fl-inline\">H|\\psi\\rangle</span> is <span class=\"fl-inline\">Ja+2Jc</span>. Cancellation requires <span class=\"fl-inline\">a=-2c</span>. Both outer entries also vanish because the middle component is zero, so</p><span class=\"fl-display\">|D\\rangle=\\frac{2|1\\rangle-|3\\rangle}{\\sqrt5},\\qquad H|D\\rangle=0.</span><p>An equal-weight difference would give a nonzero middle entry <span class=\"fl-inline\">-J/\\sqrt2</span>. The larger amplitude must sit on the more weakly coupled end.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 15,
  "groups": [
   {
    "body": "<p><b>Problem.</b> Expand the Hermitian matrix <span class=\"fl-inline\">M</span> in the identity and the three Pauli matrices, then find its eigenvalues.</p><span class=\"fl-display\">M=\\begin{pmatrix}2&amp;1-i\\\\1+i&amp;4\\end{pmatrix}.</span><p><b>Solution.</b> Write <span class=\"fl-inline\">M=aI+b\\sigma_x+c\\sigma_y+d\\sigma_z</span>. The diagonal entries give <span class=\"fl-inline\">a+d=2</span> and <span class=\"fl-inline\">a-d=4</span>, so <span class=\"fl-inline\">a=3</span> and <span class=\"fl-inline\">d=-1</span>. The upper-right entry is <span class=\"fl-inline\">b-ic=1-i</span>, giving <span class=\"fl-inline\">b=c=1</span>. Thus</p><span class=\"fl-display\">M=3I+\\sigma_x+\\sigma_y-\\sigma_z.</span><p>The lower-left entry reconstructed from these coefficients is <span class=\"fl-inline\">b+ic=1+i</span>, as required.</p><p><b>Spectrum check.</b> Distinct Pauli matrices anticommute and each squares to <span class=\"fl-inline\">I</span>, so <span class=\"fl-inline\">(M-3I)^2=3I</span>. The eigenvalues are <span class=\"fl-inline\">3\\pm\\sqrt3</span>. Their sum is six and their product is six, matching the trace and determinant of the original matrix.</p>",
    "heading": "Worked Example 1 - Pauli expansion",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Evaluate <span class=\"fl-inline\">\\sigma_y\\sigma_x|+z\\rangle</span> and compare with the reverse order. What is the commutator <span class=\"fl-inline\">[\\sigma_y,\\sigma_x]</span>?</p><p><b>Solution.</b> Apply the rightmost factor first. The <span class=\"fl-inline\">x</span> operator flips the <span class=\"fl-inline\">z</span> ket with unit amplitude, while <span class=\"fl-inline\">\\sigma_y|-z\\rangle=-i|+z\\rangle</span>. Hence</p><span class=\"fl-display\">\\sigma_y\\sigma_x|+z\\rangle=-i|+z\\rangle.</span><p>In reverse order <span class=\"fl-inline\">\\sigma_y|+z\\rangle=i|-z\\rangle</span> and <span class=\"fl-inline\">\\sigma_x</span> flips it back, giving <span class=\"fl-inline\">+i|+z\\rangle</span>. These amplitudes differ by a sign.</p><p><b>Operator check.</b> The full products are <span class=\"fl-inline\">\\sigma_y\\sigma_x=-i\\sigma_z</span> and <span class=\"fl-inline\">\\sigma_x\\sigma_y=i\\sigma_z</span>. Their difference is <span class=\"fl-inline\">[\\sigma_y,\\sigma_x]=-2i\\sigma_z</span>. On this one input the difference in output phase is global. A coherent comparison between the two orders can reveal it.</p>",
    "heading": "Worked Example 2 - Ordered sigma product",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Replace a Hamiltonian <span class=\"fl-inline\">H</span> by <span class=\"fl-inline\">H+E_0 I</span> with a real constant <span class=\"fl-inline\">E_0</span>. Show what a fixed analyzer measures. How far does the freedom to shift the energy zero extend?</p><p><b>Solution.</b> The scalar part commutes with <span class=\"fl-inline\">H</span>. For a time-independent Hamiltonian,</p><span class=\"fl-display\">U'(t)=e^{-iE_0t/\\hbar}U(t).</span><p>The amplitude at any analyzer ket <span class=\"fl-inline\">|a\\rangle</span> acquires that common factor. Its probability is</p><span class=\"fl-display\">|\\langle a|U'(t)|\\psi\\rangle|^2</span><span class=\"fl-display\">=|\\langle a|U(t)|\\psi\\rangle|^2.</span><p>Each energy gap is unchanged. A term that varies between states or paths would instead contribute a relative phase.</p><p><b>Scope check.</b> This calculation keeps the external environment and the physical system fixed. In a gravitational problem, adding actual stored energy changes the source of gravity. For instance, an internal excitation <span class=\"fl-inline\">\\Delta E</span> increases a system's rest mass by <span class=\"fl-inline\">\\Delta E/c^2</span>. Relabeling the energy zero in a closed two-state calculation adds no physical excitation.</p>",
    "heading": "Worked Example 3 - Common energy shift",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Start in <span class=\"fl-inline\">|+z\\rangle</span> and apply active pulses <span class=\"fl-inline\">R_y(\\pi/2)</span> and then <span class=\"fl-inline\">R_z(\\pi)</span> with <span class=\"fl-inline\">R_n(\\theta)=I\\cos(\\theta/2)-i\\sigma_n\\sin(\\theta/2)</span>. Predict an <span class=\"fl-inline\">x</span> measurement and reverse the pulse order.</p><p><b>Solution.</b> The first pulse prepares <span class=\"fl-inline\">|+x\\rangle=(|+z\\rangle+|-z\\rangle)/\\sqrt2</span>. A general second angle <span class=\"fl-inline\">\\chi</span> gives</p><span class=\"fl-display\">R_z(\\chi)|+x\\rangle</span><span class=\"fl-display\">=\\frac{e^{-i\\chi/2}|+z\\rangle+e^{i\\chi/2}|-z\\rangle}{\\sqrt2}.</span><p>The positive <span class=\"fl-inline\">x</span> analyzer adds the components and divides by <span class=\"fl-inline\">\\sqrt2</span>. Its probability is</p><span class=\"fl-display\">P(+x)=\\cos^2(\\chi/2)=\\tfrac12(1+\\cos\\chi).</span><p>At <span class=\"fl-inline\">\\chi=\\pi</span> the state is <span class=\"fl-inline\">-i|-x\\rangle</span>. The negative <span class=\"fl-inline\">x</span> outcome is certain.</p><p><b>Order check.</b> When <span class=\"fl-inline\">R_z(\\pi)</span> acts first it contributes just <span class=\"fl-inline\">-i</span> to <span class=\"fl-inline\">|+z\\rangle</span>. The following <span class=\"fl-inline\">y</span> pulse gives <span class=\"fl-inline\">-i|+x\\rangle</span>, making the positive outcome certain. The overall phase is immaterial in both measurements.</p>",
    "heading": "Worked Example 4 - Two pulse rotations",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A photon is linearly polarized <span class=\"fl-inline\">30^\\circ</span> from <span class=\"fl-inline\">x</span>. Find the probability that it passes an ideal <span class=\"fl-inline\">x</span> polarizer. What fraction of the original photons pass if an additional <span class=\"fl-inline\">60^\\circ</span> polarizer is placed first?</p><p><b>Solution.</b> In the transverse basis the initial ket is <span class=\"fl-inline\">\\cos30^\\circ|x\\rangle+\\sin30^\\circ|y\\rangle</span>. Projection onto <span class=\"fl-inline\">x</span> gives amplitude <span class=\"fl-inline\">\\sqrt3/2</span> and transmission probability <span class=\"fl-inline\">3/4</span>. The complementary channel has probability <span class=\"fl-inline\">1/4</span>.</p><p><b>Two filters.</b> The added polarizer differs from the preparation by <span class=\"fl-inline\">30^\\circ</span>, so it transmits <span class=\"fl-inline\">3/4</span> of the photons. Each survivor is now polarized at <span class=\"fl-inline\">60^\\circ</span> to <span class=\"fl-inline\">x</span>. Multiply the conditional probabilities.</p><span class=\"fl-display\">P_{\\rm both}=\\cos^2(30^\\circ)\\cos^2(60^\\circ)</span><span class=\"fl-display\">=\\frac34\\frac14=\\frac3{16}.</span><p>The final filter passes a quarter of those reaching it. The full sequence passes <span class=\"fl-inline\">3/16</span> of the original beam, with each transmitted photon intact.</p>",
    "heading": "Worked Example 5 - Linear polarizer",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> In this chapter <span class=\"fl-inline\">|R\\rangle=(|x\\rangle+i|y\\rangle)/\\sqrt2</span>. Find the probability of transmission through an <span class=\"fl-inline\">x</span> polarizer. How could a quarter-wave plate and a linear analyzer distinguish <span class=\"fl-inline\">|R\\rangle</span> from <span class=\"fl-inline\">|L\\rangle</span>?</p><p><b>Solution.</b> Projecting onto <span class=\"fl-inline\">x</span> gives <span class=\"fl-inline\">1/\\sqrt2</span>, so <span class=\"fl-inline\">P_x=1/2</span>. The <span class=\"fl-inline\">y</span> amplitude is <span class=\"fl-inline\">i/\\sqrt2</span> and also gives probability <span class=\"fl-inline\">1/2</span>. Replacing <span class=\"fl-inline\">i</span> by <span class=\"fl-inline\">-i</span> for <span class=\"fl-inline\">|L\\rangle</span> leaves both of these probabilities unchanged.</p><p><b>Plate check.</b> Choose the orientation that multiplies the <span class=\"fl-inline\">y</span> amplitude by <span class=\"fl-inline\">-i</span> relative to <span class=\"fl-inline\">x</span>. Then</p><span class=\"fl-display\">|R\\rangle\\longmapsto\\frac{|x\\rangle+|y\\rangle}{\\sqrt2},</span><span class=\"fl-display\">|L\\rangle\\longmapsto\\frac{|x\\rangle-|y\\rangle}{\\sqrt2}.</span><p>These are orthogonal linear polarizations at <span class=\"fl-inline\">+45^\\circ</span> and <span class=\"fl-inline\">-45^\\circ</span>. A <span class=\"fl-inline\">+45^\\circ</span> analyzer transmits the first with certainty and rejects the second.</p>",
    "heading": "Worked Example 6 - Circular to linear",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Rotate the linear polarization axes through <span class=\"fl-inline\">\\theta</span> so that <span class=\"fl-inline\">|x'\\rangle=\\cos\\theta|x\\rangle+\\sin\\theta|y\\rangle</span>. Find the new circular basis kets and express the original <span class=\"fl-inline\">|x\\rangle</span> in them.</p><p><b>Solution.</b> The perpendicular ket is <span class=\"fl-inline\">|y'\\rangle=-\\sin\\theta|x\\rangle+\\cos\\theta|y\\rangle</span>. In the combination <span class=\"fl-inline\">|x'\\rangle+i|y'\\rangle</span> the coefficient of <span class=\"fl-inline\">|x\\rangle</span> becomes <span class=\"fl-inline\">\\cos\\theta-i\\sin\\theta=e^{-i\\theta}</span>, and that of <span class=\"fl-inline\">|y\\rangle</span> becomes <span class=\"fl-inline\">i e^{-i\\theta}</span>. Hence</p><span class=\"fl-display\">|R'\\rangle=e^{-i\\theta}|R\\rangle,\\qquad</span><span class=\"fl-display\">|L'\\rangle=e^{i\\theta}|L\\rangle.</span><p>The populations of pure helicity states do not change. For the original linear state use <span class=\"fl-inline\">|x\\rangle=(|R\\rangle+|L\\rangle)/\\sqrt2</span> and invert both phase factors.</p><span class=\"fl-display\">|x\\rangle=\\frac{e^{i\\theta}|R'\\rangle+e^{-i\\theta}|L'\\rangle}{\\sqrt2}.</span><p><b>Check.</b> Projecting this state onto the new <span class=\"fl-inline\">x'</span> direction adds the two phasors and divides by two, giving <span class=\"fl-inline\">\\cos\\theta</span>. Squaring recovers the linear polarizer law.</p>",
    "heading": "Worked Example 7 - Rotated helicity phase",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Test the reaction <span class=\"fl-inline\">\\pi^-+p\\to\\Lambda^0+K^0</span> for conservation of electric charge, baryon number and strangeness in strong production. Repeat after replacing the kaon with <span class=\"fl-inline\">\\bar K^0</span>.</p><p><b>Solution.</b> The pion and proton have charges <span class=\"fl-inline\">-1</span> and <span class=\"fl-inline\">+1</span> in units of <span class=\"fl-inline\">e</span>. Both final particles are neutral. Only the proton on the left and the <span class=\"fl-inline\">\\Lambda^0</span> on the right have baryon number one, so the total baryon number also agrees. For strangeness,</p><span class=\"fl-display\">S_{\\rm in}=0+0=0,\\qquad</span><span class=\"fl-display\">S_{\\rm out}=(-1)+(+1)=0.</span><p>The proposed channel passes all three tests. In a two-body strong production event the observed <span class=\"fl-inline\">\\Lambda^0</span> therefore tags the neutral partner as having strangeness <span class=\"fl-inline\">+1</span>.</p><p><b>Replacement check.</b> A <span class=\"fl-inline\">\\bar K^0</span> has strangeness <span class=\"fl-inline\">-1</span>. The replacement still conserves electric charge and baryon number but gives final strangeness <span class=\"fl-inline\">-2</span>. It fails the strong-interaction selection rule even if enough kinetic energy is available.</p>",
    "heading": "Worked Example 8 - Strangeness audit",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> In the simplified kaon model one eigencomponent evolves by <span class=\"fl-inline\">z=e^{-(\\beta+i\\alpha)t}</span> and the other by one. Start with a tagged <span class=\"fl-inline\">K^0</span>. Find its conversion probability at zero time and the first nonzero term for short times.</p><p><b>Solution.</b> The initial ket is the equal sum of the two orthogonal eigenstates. Returning to the flavor basis after evolution gives</p><span class=\"fl-display\">C_K=\\frac{z+1}{2},\\quad C_{\\bar K}=\\frac{z-1}{2}.</span><p>At <span class=\"fl-inline\">t=0</span>, <span class=\"fl-inline\">z=1</span>. The two components add for the initial flavor and cancel in the antiparticle channel, so <span class=\"fl-inline\">P_{\\bar K}(0)=0</span>.</p><p><b>Short-time check.</b> Expanding <span class=\"fl-inline\">z</span> to first order gives <span class=\"fl-inline\">C_{\\bar K}\\simeq-(\\beta+i\\alpha)t/2</span>. The fraction of the original beam in this channel therefore begins as</p><span class=\"fl-display\">P_{\\bar K}(t)=\\frac{\\alpha^2+\\beta^2}{4}t^2+O(t^3).</span><p>The sum <span class=\"fl-inline\">P_K+P_{\\bar K}=(1+e^{-2\\beta t})/2</span> need not stay one because the model omits the decay products. For <span class=\"fl-inline\">\\beta=0</span> the conversion probability reduces to <span class=\"fl-inline\">\\sin^2(\\alpha t/2)</span>.</p>",
    "heading": "Worked Example 9 - Kaon conversion at zero time",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> One initially normalized unstable eigencomponent has amplitude factor <span class=\"fl-inline\">e^{-\\beta t}</span> with <span class=\"fl-inline\">\\beta&gt;0</span>. Determine its survival probability and mean lifetime. What changes if its energy also has a real part <span class=\"fl-inline\">E_r</span>?</p><p><b>Solution.</b> Take the squared magnitude of the amplitude. The survival probability is <span class=\"fl-inline\">S(t)=e^{-2\\beta t}</span>, with <span class=\"fl-inline\">S(0)=1</span>. The decay-time density is <span class=\"fl-inline\">-S'(t)=2\\beta e^{-2\\beta t}</span>. Integrating by parts gives</p><span class=\"fl-display\">\\langle t\\rangle=\\int_0^\\infty S(t)\\,dt=\\frac1{2\\beta}.</span><p>The amplitude time constant is twice the probability lifetime.</p><p><b>Phase check.</b> The real energy contributes <span class=\"fl-inline\">e^{-iE_rt/\\hbar}</span>, whose magnitude is one. It cannot alter this component's survival law, though it can change interference with another component. The lifetime here belongs to this eigencomponent alone, not an arbitrary mixture.</p>",
    "heading": "Worked Example 10 - Kaon lifetime",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A three-state Hamiltonian has diagonal entries <span class=\"fl-inline\">0,A,2A</span> with <span class=\"fl-inline\">A&gt;0</span> and no coupling. Evolve an arbitrary superposition. How does a coupling between only the first two states change the spectrum?</p><p><b>Solution.</b> The uncoupled characteristic equation is <span class=\"fl-inline\">(-E)(A-E)(2A-E)=0</span>. Each basis column is an eigenvector. For initial amplitudes <span class=\"fl-inline\">a,b,c</span> the evolved state is</p><span class=\"fl-display\">|\\psi(t)\\rangle=a|1\\rangle+b e^{-iAt/\\hbar}|2\\rangle</span><span class=\"fl-display\">\\qquad+c e^{-2iAt/\\hbar}|3\\rangle.</span><p>The squared norm <span class=\"fl-inline\">|a|^2+|b|^2+|c|^2</span> stays fixed. Measurements in other bases can still combine the different phases.</p><p><b>Coupled check.</b> Let <span class=\"fl-inline\">H_{12}=g</span> and <span class=\"fl-inline\">H_{21}=g^*</span>. State 3 remains at <span class=\"fl-inline\">2A</span>. In the other block the determinant condition is <span class=\"fl-inline\">E(E-A)-|g|^2=0</span>, so</p><span class=\"fl-display\">E_\\pm=\\frac{A\\pm\\sqrt{A^2+4|g|^2}}{2}.</span><p>These two levels move apart while their sum remains <span class=\"fl-inline\">A</span>. Setting <span class=\"fl-inline\">g=0</span> restores <span class=\"fl-inline\">0,A</span>.</p>",
    "heading": "Worked Example 11 - Three-state eigenvalue",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two linearly independent kets <span class=\"fl-inline\">u,v</span> have the same eigenvalue <span class=\"fl-inline\">E</span> of a Hermitian Hamiltonian but are not orthogonal. Build an orthonormal pair and explain how another observable can select a preferred basis.</p><p><b>Solution.</b> Normalize the first ket as <span class=\"fl-inline\">e_1=u/\\|u\\|</span>. Remove its projection from the second ket and normalize the remainder.</p><span class=\"fl-display\">w=v-e_1\\langle e_1|v\\rangle,\\quad e_2=w/\\|w\\|.</span><p>Independence ensures <span class=\"fl-inline\">w\\ne0</span>. Taking the inner product with <span class=\"fl-inline\">e_1</span> gives <span class=\"fl-inline\">\\langle e_1|w\\rangle=\\langle e_1|v\\rangle-\\langle e_1|v\\rangle=0</span>. Both terms of <span class=\"fl-inline\">w</span> have energy <span class=\"fl-inline\">E</span>, so <span class=\"fl-inline\">Hw=Ew</span>. Orthogonalization has not changed the energy.</p><p><b>Observable check.</b> If a Hermitian observable <span class=\"fl-inline\">Q</span> commutes with <span class=\"fl-inline\">H</span>, then <span class=\"fl-inline\">H(Qv)=QHv=E(Qv)</span>. It preserves the energy eigenspace. Diagonalize <span class=\"fl-inline\">Q</span> within that whole space. Distinct eigenvalues of <span class=\"fl-inline\">Q</span> distinguish states that energy alone cannot separate.</p>",
    "heading": "Worked Example 12 - Degenerate orthogonalization",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why can every Hermitian two-state Hamiltonian use four real Pauli-basis coefficients?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The two real diagonal entries determine the identity and <span class=\"fl-inline\">\\sigma_z</span> coefficients. One complex off-diagonal entry supplies two more real numbers for <span class=\"fl-inline\">\\sigma_x</span> and <span class=\"fl-inline\">\\sigma_y</span>. Hermiticity fixes the remaining entry by conjugation, so these four numbers suffice.</p>"
   },
   {
    "body": "<p><b>Question.</b> Can reversing two spin operations change a measurement if both operations are unitary?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. Unitarity preserves probability, while commutation determines whether order matters. Starting along <span class=\"fl-inline\">+z</span>, a <span class=\"fl-inline\">y</span> quarter turn followed by a <span class=\"fl-inline\">z</span> half turn gives the negative <span class=\"fl-inline\">x</span> outcome with certainty. Reversing those pulses gives the positive outcome with certainty.</p>"
   },
   {
    "body": "<p><b>Question.</b> What is removed when a common energy is set to zero?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A common offset contributes the same time-dependent phase to every energy component. Removing that factor leaves each energy difference intact. The phase cancels when an analyzer amplitude is multiplied by its conjugate.</p>"
   },
   {
    "body": "<p><b>Question.</b> Must the axes of a Bloch sphere represent directions in physical space?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. For a spin the axes can track physical spin directions. In a two-site model the poles may instead represent localized configurations, with latitude encoding population imbalance and longitude encoding their relative phase.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why do classical intensity and photon statistics share Malus's factor?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A polarizer projects the electric-field amplitude by <span class=\"fl-inline\">\\cos\\theta</span>. The classical intensity scales as its square. For a photon the same projection is a probability amplitude, so <span class=\"fl-inline\">\\cos^2\\theta</span> is the probability that the whole photon passes. Over many trials that probability becomes the transmitted fraction.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does a circular basis retain information about linear axes?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A linear polarization is a coherent superposition of the two circular states. Rotating the transverse axes gives opposite phases to the two circular basis kets. Their relative phase in a linear superposition carries the orientation information even when both populations remain one half.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can a reduced kaon Hamiltonian be non-Hermitian?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The two retained flavors leave out the decay products. Probability can flow from that pair into the omitted channels, so the effective evolution on the pair need not preserve its norm. An eigenenergy with negative imaginary part gives the corresponding decay while the full system still conserves probability.</p>"
   },
   {
    "body": "<p><b>Question.</b> What follows from Hermiticity for stationary states?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A Hermitian Hamiltonian has real eigenvalues. Evaluating <span class=\"fl-inline\">\\langle a|H|b\\rangle</span> from either side gives <span class=\"fl-inline\">(E_b-E_a)\\langle a|b\\rangle=0</span>. Thus different energies require orthogonal eigenvectors. Within one degenerate eigenspace orthogonality can be imposed by choosing a suitable basis.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 25,
  "groups": [
   {
    "body": "<p>Do not confuse matrices with basis-independent operators, common phase with relative phase, a representative Bloch axis with physical space, photon polarization with spin one half, ensemble intensity with fractional photons, strong strangeness conservation with weak decay, retained kaon probability with total probability, or degeneracy with automatic orthogonality. Every calculation should state the basis order, identify coherent alternatives, and distinguish a closed Hermitian system from an effective lossy sector.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The identity and three Pauli matrices form a complete arithmetic for two states. Operator notation rewrites the component Schrödinger equations without changing their content. Constant effective fields generate rotations; the same geometry applies to molecular doublets when its axes are interpreted representatively. Fixed-momentum photon polarization is two-dimensional: linear projections produce Malus's law, circular states form another basis, and opposite helicity phases retain transverse-axis information. The chapter's neutral-kaon model combines strangeness tagging, weak mixing, oscillation, and decay through complex effective energies. Finally, the stationary ansatz turns an N-state problem into <i>Ha=Ea</i>; Hermiticity supplies real eigenvalues and orthogonality for distinct energies, while degenerate subspaces retain basis freedom.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\sigma _x=\\begin{pmatrix}0&amp;1\\\\1&amp;0\\end{pmatrix},\\quad\\sigma _y=\\begin{pmatrix}0&amp;-i\\\\i&amp;0\\end{pmatrix},\\quad\\sigma _z=\\begin{pmatrix}1&amp;0\\\\0&amp;-1\\end{pmatrix},\\quad H=E_0I-\\mu \\boldsymbol\\sigma \\cdot \\mathbf B</span>",
    "heading": "11-1 The Pauli spin matrices"
   },
   {
    "body": "<span class=\"fl-display\">i\\hbar \\frac{dC_i}{dt}=\\sum_jH_{ij}C_j\\iff i\\hbar \\frac d{dt}|\\psi \\rangle =\\hat H|\\psi \\rangle</span>",
    "heading": "11-2 The spin matrices as operators"
   },
   {
    "body": "<span class=\"fl-display\">U(t)=e^{-ih_0t/\\hbar }\\Biggl[\\cos \\left(\\frac{|\\mathbf h|t}\\hbar \\right)I-i\\sin \\left(\\frac{|\\mathbf h|t}\\hbar \\right)\\hat{\\mathbf h}\\cdot \\boldsymbol\\sigma \\Biggr],\\quad|\\psi (\\theta ,\\phi )\\rangle =\\cos \\frac\\theta 2e^{-i\\phi /2}|+\\rangle +\\sin \\frac\\theta 2e^{i\\phi /2}|-\\rangle</span>",
    "heading": "11-3 The solution of the two-state equations"
   },
   {
    "body": "<span class=\"fl-display\">|x'\\rangle =\\cos \\theta  |x\\rangle +\\sin \\theta  |y\\rangle ,\\quad|R\\rangle =\\frac{|x\\rangle +i|y\\rangle }{\\sqrt2},\\quad|L\\rangle =\\frac{|x\\rangle -i|y\\rangle }{\\sqrt2}</span>",
    "heading": "11-4 The polarization states of the photon"
   },
   {
    "body": "<span class=\"fl-display\">|K_1\\rangle =\\frac{|K^0\\rangle +|\\overline K^0\\rangle }{\\sqrt2},\\quad |K_2\\rangle =\\frac{|K^0\\rangle -|\\overline K^0\\rangle }{\\sqrt2},\\quad 2A=\\hbar (\\alpha -i\\beta ),\\quad P_{\\overline K^0}(t)=\\frac{1+e^{-2\\beta  t}-2e^{-\\beta  t}\\cos \\alpha  t}4</span>",
    "heading": "11-5 The neutral K-meson"
   },
   {
    "body": "<span class=\"fl-display\">\\sum_j(H_{ij}-E\\delta _{ij})a_j=0,\\quad\\det(H-EI)=0,\\quad\\hat H|n\\rangle =E_n|n\\rangle</span>",
    "heading": "11-6 Generalization to N-state systems"
   },
   {
    "body": "<ul><li><b>Pauli matrix.</b> One of three Hermitian noncommuting generators for a two-state space.</li><li><b>Identity component.</b> A matrix term that shifts every energy equally.</li><li><b>Operator.</b> A basis-independent linear action on state vectors.</li><li><b>Matrix element.</b> A basis projection of an operator action.</li><li><b>Completeness.</b> The identity resolution formed by a full orthonormal basis.</li><li><b>Bloch vector.</b> Three real expectations representing a two-state density matrix.</li><li><b>Representative space.</b> Abstract geometry whose axes label state superpositions rather than physical directions.</li><li><b>Linear polarization.</b> Photon state with a definite transverse polarization axis.</li><li><b>Helicity.</b> Angular-momentum projection along a particle's momentum.</li><li><b>Malus's law.</b> Cosine-squared transmission probability or intensity ratio between linear axes.</li><li><b>Strangeness.</b> Quantum number approximately conserved by strong production in the chapter's discussion.</li><li><b>Flavor state.</b> Particle-versus-antiparticle basis state used to tag neutral kaons.</li><li><b>Effective Hamiltonian.</b> Reduced generator that can be non-Hermitian when channels are omitted.</li><li><b>Eigenvalue.</b> Scalar produced when an operator acts on its eigenstate.</li><li><b>Degeneracy.</b> Occurrence of more than one independent state with the same eigenvalue.</li><li><b>Eigenspace.</b> All vectors sharing one eigenvalue, including their linear combinations.</li><li><b>Orthogonalization.</b> Construction of an orthogonal basis from independent overlapping vectors.</li><li><b>Stationary state.</b> State whose time dependence is only a common energy phase.</li><li><b>Global phase.</b> Common unit complex factor with no isolated projective consequence.</li><li><b>Relative phase.</b> Phase difference that can change interference probabilities.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
