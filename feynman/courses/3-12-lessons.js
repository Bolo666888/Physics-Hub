Feynman.add('3-12', 'lessons', [
 {
  "id": "1",
  "title": "Base states for a system with two spin one-half particles",
  "page": 4,
  "groups": [
   {
    "body": "<p>How is the four-dimensional space of electron and proton spins constructed from two two-dimensional spaces?</p>"
   },
   {
    "body": "<p>Work in the ordered tensor-product basis with the electron label first. A one-particle operator is extended by an identity on the other factor, so subsystem labels remain visible in every matrix element.</p><span class=\"fl-display\">|{+}{+}\\rangle ,\\,|{+}{-}\\rangle ,\\,|{-}{+}\\rangle ,\\,|{-}{-}\\rangle ,\\quad |m_e m_p\\rangle =|m_e\\rangle \\otimes|m_p\\rangle</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Keep the spin labels distinct.</b> In the electron-first convention the operators are</p><span class=\"fl-display\">\\sigma_{e i}=\\sigma_i\\otimes I,\\qquad \\sigma_{p j}=I\\otimes\\sigma_j.</span><p>Multiplying them in either order gives <span class=\"fl-inline\">\\sigma_i\\otimes\\sigma_j</span>, so operations on different spins commute. For example, <span class=\"fl-inline\">\\sigma_{ex}|+-\\rangle=|--\\rangle</span>, while <span class=\"fl-inline\">\\sigma_{px}|+-\\rangle=|++\\rangle</span>.</p><p>The four products are orthonormal and complete. The two parallel products are already total-spin triplet states. Each antiparallel product by itself contains both a triplet and a singlet component.</p><p><b>Count the coordinates.</b> Write</p><span class=\"fl-display\">|\\psi\\rangle=\\sum_{m_e,m_p} c_{m_e m_p}|m_e m_p\\rangle,\\qquad\\sum_{m_e,m_p}|c_{m_e m_p}|^2=1.</span><p>Four complex coefficients give eight real numbers. Normalization and a common phase remove two independent real parameters, leaving six for the pure ray.</p><p><b>Read the probabilities.</b> A joint <span class=\"fl-inline\">z</span> measurement uses projectors <span class=\"fl-inline\">|m_e m_p\\rangle\\langle m_e m_p|</span>. Its four probabilities are the squared coefficient magnitudes. If the proton result is left unresolved, sum the two corresponding probabilities. Changing the analyzer direction changes the projectors used to test the same prepared ray.</p><p><b>Test for a product.</b> A product state has <span class=\"fl-inline\">c_{m_e m_p}=u_{m_e}v_{m_p}</span>, so the two columns of its coefficient table are linearly dependent. For a normalized pure state the converse holds as well.</p><span class=\"fl-display\">\\det\\begin{pmatrix}c_{++}&amp;c_{+-}\\\\c_{-+}&amp;c_{--}\\end{pmatrix}=c_{++}c_{--}-c_{+-}c_{-+}.</span><p>A zero determinant means a product and a nonzero determinant means entanglement.</p><p>A permutation <span class=\"fl-inline\">Q</span> of the listed basis kets changes the coordinate column to <span class=\"fl-inline\">Q\\psi</span> and the observable to <span class=\"fl-inline\">QOQ^\\dagger</span>. The factors <span class=\"fl-inline\">Q^\\dagger Q=I</span> cancel in the expectation, leaving every measured probability unchanged. Restore the physical electron and proton row and column labels before using the determinant test.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Tensor products preserve which physical subsystem an operator addresses. They also show why two spin-one-half particles require four amplitudes, not two, even though later symmetry reduces parts of the calculation to smaller blocks.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Apply each z operator to all four states, verify electron and proton operators commute, and confirm the completeness sum. Exchange the two particles only after remembering that they are physically distinguishable in hydrogen.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The spin-only space omits orbital, radiative, and relativistic degrees of freedom. The ground-state discussion assumes the orbital wavefunction is fixed and spherically symmetric.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The two signs in a ket do not form one two-component spinor; they label two tensor factors in a four-dimensional space.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Coupled electron-nuclear spins, hyperfine qubits, and magnetic-resonance level diagrams begin with this product basis.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-12T-06-21.webp\" alt=\"Product Spin Basis · up up · product state · up down · product state · down up · product state · down down · product state · four basis states = two choices times two choices · the product basis is convenient even when the energy eigenstates are mixtures\"></button><figcaption>Two spin-one-half factors form four ordered product basis states.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>In electron-first order a hydrogen atom has spin state <span class=\"fl-inline\">(2|++\\rangle+i|+-\\rangle-|-+\\rangle)/\\sqrt6</span>. Find the probability that the electron is up along <span class=\"fl-inline\">z</span>, then find the proton state conditional on that electron result.</p><p>An up electron is compatible with two orthogonal proton records. The probability is the squared norm of the whole surviving proton column.</p><span class=\"fl-display\">P(e+)=|2/\\sqrt6|^2+|i/\\sqrt6|^2=5/6.</span><p>Divide the surviving column by <span class=\"fl-inline\">\\sqrt{5/6}</span>. The normalized proton state is <span class=\"fl-inline\">(2|+\\rangle+i|-\\rangle)/\\sqrt5</span>. The phase between the proton components remains available for a later measurement along another axis.</p>",
    "heading": "Worked example - Measuring one spin while leaving the other unresolved",
    "kind": "example"
   },
   {
    "body": "<p>What is the conditional probability for proton spin <span class=\"fl-inline\">+y</span> after selecting the up electron? Use <span class=\"fl-inline\">|+y\\rangle=(|+\\rangle+i|-\\rangle)/\\sqrt2</span>.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The conjugate bra contributes a factor <span class=\"fl-inline\">-i</span> on the lower component. The amplitude is <span class=\"fl-inline\">(2-i\\cdot i)/\\sqrt{10}=3/\\sqrt{10}</span>, giving probability <span class=\"fl-inline\">9/10</span>. Multiplying by <span class=\"fl-inline\">5/6</span> gives a joint probability of <span class=\"fl-inline\">3/4</span> per initial atom.</p>"
   },
   {
    "heading": "Self-check - Identical populations, different spin correlations",
    "kind": "check",
    "body": "<p>In electron-first order compare the normalized columns <span class=\"fl-inline\">(1,1,1,1)^T/2</span> and <span class=\"fl-inline\">(1,1,1,-1)^T/2</span>. Can a joint <span class=\"fl-inline\">z</span> measurement distinguish them? Does each describe two independent pure spins?</p>",
    "answer": "<p>Both give probability <span class=\"fl-inline\">1/4</span> in every <span class=\"fl-inline\">z</span> channel. In the first state the coefficient determinant is <span class=\"fl-inline\">1/4-1/4=0</span>, so it factors into two <span class=\"fl-inline\">+x</span> spinors. In the second,</p><span class=\"fl-display\">\\det C=-\\tfrac14-\\tfrac14=-\\tfrac12.</span><p>The sign change produces an entangled state. Testing the electron along <span class=\"fl-inline\">x</span> would give positive outcome with probability one in the first state and one half in the second.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The Hamiltonian for the ground state of hydrogen",
  "page": 6,
  "groups": [
   {
    "body": "<p>What rotationally invariant spin interaction produces the hydrogen hyperfine splitting?</p>"
   },
   {
    "body": "<p>Freeze the spherically symmetric ground orbital and retain the leading rotational scalar coupling between electron and proton Pauli vectors. The real constant A sets the energy scale.</p><span class=\"fl-display\">H=A\\boldsymbol\\sigma _e\\cdot \\boldsymbol\\sigma _p=A(\\sigma _{ex}\\sigma _{px}+\\sigma _{ey}\\sigma _{py}+\\sigma _{ez}\\sigma _{pz})</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Apply the three products.</b> For the spherical ground orbital the scalar <span class=\"fl-inline\">\\boldsymbol\\sigma_e\\cdot\\boldsymbol\\sigma_p</span> is invariant under a common rotation. The <span class=\"fl-inline\">z</span> term is diagonal, with value <span class=\"fl-inline\">+1</span> on parallel and <span class=\"fl-inline\">-1</span> on antiparallel spin labels.</p><p>For <span class=\"fl-inline\">|+-\\rangle</span>, each transverse term flips both spins. The two factors of <span class=\"fl-inline\">i</span> in the <span class=\"fl-inline\">y</span> term have opposite signs.</p><span class=\"fl-display\">\\sigma_{ex}\\sigma_{px}|+-\\rangle=|-+\\rangle,</span><span class=\"fl-display\">\\sigma_{ey}\\sigma_{py}|+-\\rangle=i(-i)|-+\\rangle=|-+\\rangle.</span><p>The amplitudes add to <span class=\"fl-inline\">2</span> in this channel. For <span class=\"fl-inline\">|++\\rangle</span> the <span class=\"fl-inline\">y</span> factors give <span class=\"fl-inline\">i^2=-1</span>, canceling the <span class=\"fl-inline\">x</span> term. The same checks hold with both labels reversed.</p><p><b>Assemble the columns.</b> In the order <span class=\"fl-inline\">++,+-,-+,--</span> the Hamiltonian is</p><span class=\"fl-display\">H=A\\begin{pmatrix}1&amp;0&amp;0&amp;0\\\\0&amp;-1&amp;2&amp;0\\\\0&amp;2&amp;-1&amp;0\\\\0&amp;0&amp;0&amp;1\\end{pmatrix}.</span><p>No matrix entry connects different total <span class=\"fl-inline\">z</span> projections.</p><p><b>Use spin-label exchange.</b> Let <span class=\"fl-inline\">P|ab\\rangle=|ba\\rangle</span>. Its middle columns interchange while the outer columns stay fixed.</p><span class=\"fl-display\">P=\\begin{pmatrix}1&amp;0&amp;0&amp;0\\\\0&amp;0&amp;1&amp;0\\\\0&amp;1&amp;0&amp;0\\\\0&amp;0&amp;0&amp;1\\end{pmatrix},\\qquad H=A(2P-I).</span><p>This swaps spin labels in the two-factor space. The electron and proton remain distinguishable particles.</p><p>Since <span class=\"fl-inline\">P^2=I</span>, its symmetric and antisymmetric projectors are</p><span class=\"fl-display\">P_T=(I+P)/2,\\quad P_S=(I-P)/2,\\quad H=AP_T-3AP_S.</span><p>Their traces are three and one, giving the triplet and singlet multiplicities. An added field term that acts differently on the two spins can break the exchange symmetry and mix the zero-projection singlet and triplet even within the same four-dimensional space.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The Hamiltonian separates symmetric triplet spin states from the antisymmetric singlet. The constant A is fixed experimentally; its sign determines which multiplet lies higher.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Check Hermiticity, rotational invariance, the trace, and the action on symmetric and antisymmetric middle combinations. The three symmetric states must share one energy at zero field.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The simple contact form applies to the hydrogen ground orbital and neglects smaller corrections such as Lamb-shift, nuclear-structure, and higher-order relativistic effects.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Spin flips in the matrix do not mean angular momentum disappears; the interaction transfers projection between electron and proton while conserving total projection.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>This model explains the hyperfine doublet and supplies the starting Hamiltonian for the hydrogen maser and 21-centimeter astronomy.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-12T-07-23.webp\" alt=\"Hyperfine Hamiltonian · A 0 0 0 · 0 -A 2A 0 · 0 2A -A 0 · 0 0 0 A · hyperfine Hamiltonian in the product basis · only the opposite-spin pair mixes; parallel-spin states are already eigenstates\"></button><figcaption>The scalar hyperfine Hamiltonian couples only the two antiparallel product states.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Evaluate the hyperfine interaction <span class=\"fl-inline\">H=A\\boldsymbol\\sigma_e\\cdot\\boldsymbol\\sigma_p</span> for the product <span class=\"fl-inline\">|+-\\rangle</span> and for the singlet. Both preparations have opposite <span class=\"fl-inline\">z</span> readings. Do they give the same mean interaction energy?</p><p>For the product state, each component correlation factorizes. The <span class=\"fl-inline\">z</span> product is <span class=\"fl-inline\">-1</span> while each transverse average is zero, giving <span class=\"fl-inline\">\\langle H\\rangle=-A</span>. In the singlet the two spins give opposite results along every common axis. Each of the three component products has expectation <span class=\"fl-inline\">-1</span>.</p><span class=\"fl-display\">\\langle H\\rangle_S=A(-1-1-1)=-3A.</span><p>The lower singlet energy for <span class=\"fl-inline\">A&gt;0</span> reflects correlations along the other two axes that a single measurement along <span class=\"fl-inline\">z</span> misses.</p>",
    "heading": "Worked example - Comparing a product spin state with an entangled one",
    "kind": "example"
   },
   {
    "body": "<p>What is the mean interaction energy of an equal incoherent mixture of <span class=\"fl-inline\">|+-\\rangle</span> and <span class=\"fl-inline\">|-+\\rangle</span>? Does averaging the two opposite arrangements reproduce the singlet?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Each product state contributes <span class=\"fl-inline\">-A</span>, so their statistical average is <span class=\"fl-inline\">-A</span>. Mixing does not introduce the transverse correlations of a singlet. In particular both <span class=\"fl-inline\">\\sigma_{ex}\\sigma_{px}</span> and <span class=\"fl-inline\">\\sigma_{ey}\\sigma_{py}</span> have zero mean in the mixture.</p>"
   },
   {
    "heading": "Self-check - Removing the transverse coupling",
    "kind": "check",
    "body": "<p>Keep only <span class=\"fl-inline\">H_z=A\\sigma_{ez}\\sigma_{pz}</span> with <span class=\"fl-inline\">A&gt;0</span>. How many states have each energy now? Would an initial <span class=\"fl-inline\">|+-\\rangle</span> still acquire a <span class=\"fl-inline\">|-+\\rangle</span> amplitude?</p>",
    "answer": "<p>Each product ket is already an eigenstate. In the order <span class=\"fl-inline\">|++\\rangle,|+-\\rangle,|-+\\rangle,|--\\rangle</span>, multiply the two <span class=\"fl-inline\">z</span> signs.</p><span class=\"fl-display\">H_z=A\\operatorname{diag}(1,-1,-1,1).</span><p>Both parallel states have energy <span class=\"fl-inline\">A</span> and both antiparallel states have energy <span class=\"fl-inline\">-A</span>. Equal energy alone does not transfer population between the two antiparallel states.</p><span class=\"fl-display\">e^{-iH_zt/\\hbar}|+-\\rangle=e^{iAt/\\hbar}|+-\\rangle.</span><p>Without the transverse terms the off-diagonal coupling <span class=\"fl-inline\">2A</span> has disappeared, so the amplitude for <span class=\"fl-inline\">|-+\\rangle</span> stays zero.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The energy levels",
  "page": 7,
  "groups": [
   {
    "body": "<p>How do the four product amplitudes reorganize into a triplet and singlet, and what fixes the transition frequency?</p>"
   },
   {
    "body": "<p>Exploit exchange symmetry to diagonalize the zero-projection block. The symmetric and antisymmetric combinations are normalized stationary states, and their energy difference is the observable spectroscopic quantity.</p><span class=\"fl-display\">E_T=A,\\quad E_S=-3A,\\quad\\Delta E=E_T-E_S=4A=h\\nu</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Diagonalize the antiparallel block.</b> For <span class=\"fl-inline\">A&gt;0</span> the parallel kets <span class=\"fl-inline\">|T_+\\rangle=|++\\rangle</span> and <span class=\"fl-inline\">|T_-\\rangle=|--\\rangle</span> already have energy <span class=\"fl-inline\">A</span>. The other two energies solve</p><span class=\"fl-display\">\\det\\begin{pmatrix}-A-E&amp;2A\\\\2A&amp;-A-E\\end{pmatrix}=(-A-E)^2-4A^2=0.</span><p>The first row gives the coefficient ratio <span class=\"fl-inline\">(A+E)/(2A)</span>. At <span class=\"fl-inline\">E=A</span> it is <span class=\"fl-inline\">+1</span> and at <span class=\"fl-inline\">E=-3A</span> it is <span class=\"fl-inline\">-1</span>. Normalizing yields</p><span class=\"fl-display\">|T_0\\rangle=\\frac{|+-\\rangle+|-+\\rangle}{\\sqrt2},\\quad E_T=A,</span><span class=\"fl-display\">|S\\rangle=\\frac{|+-\\rangle-|-+\\rangle}{\\sqrt2},\\quad E_S=-3A.</span><p>The three symmetric states have total spin one. The antisymmetric state has total spin zero.</p><p><b>Watch the spins exchange projections.</b> The product input <span class=\"fl-inline\">|+-\\rangle=(|T_0\\rangle+|S\\rangle)/\\sqrt2</span> contains both energies. Their relative phase changes at angular frequency <span class=\"fl-inline\">4A/\\hbar</span>. Project the two evolved contributions onto the reversed product.</p><span class=\"fl-display\">C_{-+}(t)=\\tfrac12(e^{-iAt/\\hbar}-e^{3iAt/\\hbar}).</span><span class=\"fl-display\">P_{-+}(t)=\\sin^2(2At/\\hbar).</span><p>The two product populations oscillate even without an applied field. Their sum remains one.</p><p><b>Read the line.</b> A photon probing this gap satisfies <span class=\"fl-inline\">h\\nu=4A</span>. The hydrogen line near <span class=\"fl-inline\">21</span> centimeters gives, using <span class=\"fl-inline\">\\lambda\\simeq0.211\\,\\mathrm m</span>,</p><span class=\"fl-display\">\\nu=c/\\lambda\\simeq1.42\\,\\mathrm{GHz},\\quad h\\nu\\simeq5.9\\,\\mu\\mathrm{eV}.</span><p>Thus <span class=\"fl-inline\">A</span> is about <span class=\"fl-inline\">1.5\\,\\mu\\mathrm{eV}</span>. Predicting the observed radio brightness also requires level populations, transition rates, optical depth and the observing environment.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Degeneracy reflects rotational symmetry: without an external direction, the three projections of total spin one must be energetically equivalent. The singlet is rotationally invariant.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Normalize each combination, verify orthogonality, apply the full matrix, and confirm the weighted trace <i>3A-3A=0</i>. Convert wavelength to frequency and energy with consistent units.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The four-level picture does not by itself give radiative transition rates or interstellar population dynamics; those require field coupling and environmental kinetics.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The middle product states are not stationary at zero field; their symmetric and antisymmetric coherent combinations are.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Hyperfine spectroscopy and the neutral-hydrogen radio line use the triplet-singlet gap as a precise physical clock and astronomical tracer.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-12T-09-16.webp\" alt=\"Triplet Singlet Levels · triplet: three states, E = A · singlet: one state, E = -3A · gap 4A · exchange symmetry organizes total spin · the 21-centimeter transition measures the hyperfine energy difference\"></button><figcaption>Exchange symmetry separates a threefold triplet from a singlet by an energy gap of four A.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>At zero field prepare <span class=\"fl-inline\">|+-\\rangle=(|T_0\\rangle+|S\\rangle)/\\sqrt2</span>. The two energies are <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">-3A</span>. Find the probability of the opposite product state <span class=\"fl-inline\">|-+\\rangle</span> after time <span class=\"fl-inline\">t</span>.</p><p>The target state has a minus sign between its triplet and singlet components. Evolve each energy component and then take the overlap.</p><span class=\"fl-display\">\\begin{aligned}\\mathcal A_{-+}&amp;=\\tfrac12(e^{-iAt/\\hbar}-e^{3iAt/\\hbar}),\\\\P_{-+}&amp;=\\sin^2(2At/\\hbar).\\end{aligned}</span><p>Writing <span class=\"fl-inline\">4A=h\\nu</span> gives <span class=\"fl-inline\">P_{-+}=\\sin^2(\\pi\\nu t)</span>. Full transfer first occurs at <span class=\"fl-inline\">t=1/(2\\nu)</span>, about 0.35 ns for <span class=\"fl-inline\">\\nu=1.42</span> GHz. The total <span class=\"fl-inline\">z</span> projection is zero throughout.</p>",
    "heading": "Worked example - A pair of spins that exchange their projections",
    "kind": "example"
   },
   {
    "body": "<p>At <span class=\"fl-inline\">t=1/(4\\nu)</span>, are equal probabilities for the two product outcomes evidence that the atom has become an incoherent mixture? How would the subsequent motion tell you?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The equal probabilities arise from coherent amplitudes that retain a definite relative phase. Continuing the evolution gives full transfer at <span class=\"fl-inline\">1/(2\\nu)</span>. An equal incoherent mixture in this two-dimensional sector is proportional to its identity and would keep equal populations under the same evolution.</p>"
   },
   {
    "heading": "Self-check - Reading the triplet multiplicity",
    "kind": "check",
    "body": "<p>Suppose all four product states occur with equal probabilities in an incoherent mixture. What are the two energy probabilities, and what is the mean interaction energy?</p>",
    "answer": "<p>The density matrix is <span class=\"fl-inline\">I/4</span> in every orthonormal basis. The triplet subspace contains three basis states and the singlet contains one, so <span class=\"fl-inline\">P_T=3/4</span> and <span class=\"fl-inline\">P_S=1/4</span>.</p><span class=\"fl-display\">\\langle H\\rangle=\\tfrac34 A+\\tfrac14(-3A)=0.</span><p>Counting the distinct energy values alone would miss the unequal multiplicities.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The Zeeman splitting",
  "page": 9,
  "groups": [
   {
    "body": "<p>How does a magnetic field break the triplet degeneracy while retaining hyperfine mixing?</p>"
   },
   {
    "body": "<p>Take a uniform static field along z and use positive moment magnitudes with their energy signs written explicitly. Total z projection remains conserved, leaving two one-dimensional blocks and one coupled two-dimensional block.</p><span class=\"fl-display\">E_{++}=A+(\\mu -\\mu _p)B,\\quad E_{--}=A-(\\mu -\\mu _p)B,\\quad E_\\pm=-A\\pm\\sqrt{4A^2+(\\mu +\\mu _p)^2B^2}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Account for the opposite magnetic signs.</b> Let <span class=\"fl-inline\">\\mu</span> and <span class=\"fl-inline\">\\mu_p</span> be positive electron and proton moment magnitudes. The electron moment is opposite its spin and the proton moment is parallel to its spin. For a signed field <span class=\"fl-inline\">B</span> along <span class=\"fl-inline\">z</span> use</p><span class=\"fl-display\">H=A\\boldsymbol\\sigma_e\\cdot\\boldsymbol\\sigma_p+\\mu B\\sigma_{ez}-\\mu_p B\\sigma_{pz}.</span><p>Write <span class=\"fl-inline\">d=(\\mu-\\mu_p)B</span> and <span class=\"fl-inline\">b=\\mu' B</span> with <span class=\"fl-inline\">\\mu'=\\mu+\\mu_p</span>. The four columns in product order are</p><span class=\"fl-display\">H=\\begin{pmatrix}A+d&amp;0&amp;0&amp;0\\\\0&amp;-A+b&amp;2A&amp;0\\\\0&amp;2A&amp;-A-b&amp;0\\\\0&amp;0&amp;0&amp;A-d\\end{pmatrix}.</span><p>The outer entries give exact straight lines <span class=\"fl-inline\">E_{++}=A+d</span> and <span class=\"fl-inline\">E_{--}=A-d</span> because each parallel state forms a one-dimensional block of definite total <span class=\"fl-inline\">z</span> projection.</p><p><b>Solve the mixed pair.</b> In the middle block subtract its mean <span class=\"fl-inline\">-A</span>. The remaining matrix satisfies</p><span class=\"fl-display\">K=\\begin{pmatrix} b&amp;2A\\\\2A&amp;-b\\end{pmatrix},\\quad K^2=(b^2+4A^2)I.</span><p>Its two eigenvalues have opposite signs. Restoring the mean gives <span class=\"fl-inline\">E_\\pm=-A\\pm\\sqrt{4A^2+b^2}</span>. The two mixed energies sum to <span class=\"fl-inline\">-2A</span>, canceling the parallel sum <span class=\"fl-inline\">2A</span> at every field.</p><p><b>Check the limits.</b> At zero field with <span class=\"fl-inline\">A&gt;0</span> the upper mixed root rejoins the two parallel energies at <span class=\"fl-inline\">A</span> and the lower returns to <span class=\"fl-inline\">-3A</span>. For <span class=\"fl-inline\">|b|\\ll2A</span>, expanding the square root gives</p><span class=\"fl-display\">E_+=A+\\frac{b^2}{4A}+O(B^4),\\qquad E_-=-3A-\\frac{b^2}{4A}+O(B^4).</span><p>The missing linear term agrees with the vanishing mean moment of each zero-field mixed state. At strong field the roots approach <span class=\"fl-inline\">-A\\pm|b|</span> and their eigenvectors approach opposite antiparallel products.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A field selects a quantization axis and turns exact zero-field multiplet labels into adiabatic labels. Some levels shift linearly; the mixed pair has an avoided crossing and quadratic leading shift near zero.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>At zero field recover one singlet and three triplet energies. At strong field recover nearly independent electron and proton projections. Confirm that the mixed eigenvalues never cross when A is nonzero.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Uniform static-field formulas omit spatial gradients, line broadening, driven transitions, and orbital magnetic effects.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Drawing four straight Zeeman lines is incorrect near the avoided crossing because hyperfine coupling continues to mix the zero-projection product states.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Atomic clocks, field calibration, and magnetic-resonance selection rules are organized by the hyperfine-Zeeman diagram.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-12T-10-23.webp\" alt=\"Zeeman Levels · m=+1 · m=0 · m=-1 · singlet · a magnetic field resolves projections and can mix the two m=0 states\"></button><figcaption>A z-directed magnetic field splits parallel states and produces an avoided crossing in the mixed block.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>In a weak positive field the two parallel states have energies <span class=\"fl-inline\">A\\pm(\\mu-\\mu_p)B</span>. Suppose the frequencies from the lower mixed state <span class=\"fl-inline\">E_-</span> to each parallel state can both be measured. How can you separate information about field strength from the zero-field hyperfine interval?</p><p>Subtract the two frequencies. The common initial energy cancels exactly in the stated model.</p><span class=\"fl-display\">\\nu_{++}-\\nu_{--}=\\frac{2(\\mu-\\mu_p)B}{h}.</span><p>Averaging instead cancels the opposite linear shifts. With <span class=\"fl-inline\">\\mu'=\\mu+\\mu_p</span>, the mean is</p><span class=\"fl-display\">\\bar\\nu=\\frac{2A+\\sqrt{4A^2+(\\mu'B)^2}}h.</span><p>The average approaches <span class=\"fl-inline\">4A/h</span> at zero field. Its leading correction is quadratic, so it is less sensitive to small field variations near zero than either individual frequency.</p>",
    "heading": "Worked example - Canceling the first-order field shift in a frequency comparison",
    "kind": "example"
   },
   {
    "body": "<p>Expand the mean frequency to first nonzero order in <span class=\"fl-inline\">B</span>. What happens to the difference frequency and the residual shift when the field doubles in this regime?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The square root is <span class=\"fl-inline\">2A+(\\mu'B)^2/(4A)</span> to this order. The shift in the mean is <span class=\"fl-inline\">(\\mu'B)^2/(4Ah)</span>. Doubling the field doubles the difference of the two frequencies and quadruples the small shift in their mean.</p>"
   },
   {
    "heading": "Self-check - Reverse the magnetic field",
    "kind": "check",
    "body": "<p>If the field changes from <span class=\"fl-inline\">B</span> to <span class=\"fl-inline\">-B</span>, which of the four energy expressions exchange values? Does the trace test distinguish the original field from its reverse?</p>",
    "answer": "<p>The parallel energies depend linearly on <span class=\"fl-inline\">d=(\\mu-\\mu_p)B</span> and exchange values. Each mixed root depends on <span class=\"fl-inline\">b^2</span> and stays fixed, although its preferred antiparallel spin arrangement changes.</p><span class=\"fl-display\">E_{++}+E_{--}+E_++E_-=2A-2A=0.</span><p>The trace is unchanged. To tell the field directions apart one must keep track of which spin state carries each energy.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The states in a magnetic field",
  "page": 10,
  "groups": [
   {
    "body": "<p>How do eigenvectors evolve continuously from total-spin states at weak field to product states at strong field?</p>"
   },
   {
    "body": "<p>Represent a zero-projection eigenket by two amplitudes in the ordered antiparallel basis. An eigenvalue equation fixes their ratio; normalization and one arbitrary global phase then fix a convenient representative.</p><span class=\"fl-display\">\\frac{C_2}{C_3}=\\frac{E+A+\\mu ' B}{2A},\\quad |C_2|^2+|C_3|^2=1</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Solve for a ratio.</b> In the ordered antiparallel basis <span class=\"fl-inline\">|+-\\rangle,|-+\\rangle</span> set <span class=\"fl-inline\">b=\\mu' B</span>, <span class=\"fl-inline\">\\mu'=\\mu+\\mu_p</span> and <span class=\"fl-inline\">D=\\sqrt{4A^2+b^2}</span> for <span class=\"fl-inline\">A&gt;0</span>. The two rows of the middle block give</p><span class=\"fl-display\">(E+A-b)C_2=2A C_3,\\quad (E+A+b)C_3=2A C_2.</span><p>The ratio <span class=\"fl-inline\">r=C_2/C_3</span> can be computed from either row.</p><span class=\"fl-display\">r=\\frac{2A}{E+A-b}=\\frac{E+A+b}{2A}.</span><p>Their equality follows from <span class=\"fl-inline\">(E+A)^2-b^2=4A^2</span>. A normalized column is <span class=\"fl-inline\">(r,1)^T/\\sqrt{1+|r|^2}</span>. Near strong bias use the form that avoids subtracting two nearly equal numbers.</p><p><b>Read the weights.</b> Define <span class=\"fl-inline\">2\\theta</span> continuously in <span class=\"fl-inline\">(0,\\pi)</span> by <span class=\"fl-inline\">\\cos 2\\theta=b/D</span> and <span class=\"fl-inline\">\\sin 2\\theta=2A/D</span>. This fixes the quadrant even as <span class=\"fl-inline\">b</span> crosses zero. The columns</p><span class=\"fl-display\">v_+=\\binom{\\cos\\theta}{\\sin\\theta},\\qquad v_-=\\binom{-\\sin\\theta}{\\cos\\theta}</span><p>are orthonormal and belong to <span class=\"fl-inline\">-A+D</span> and <span class=\"fl-inline\">-A-D</span>. On the upper branch the two weights are</p><span class=\"fl-display\">|C_2|^2=\\tfrac12(1+b/D),\\qquad |C_3|^2=\\tfrac12(1-b/D).</span><p>The lower branch exchanges them. At <span class=\"fl-inline\">B=0</span> both weights are equal, giving the maximally entangled zero-projection triplet and singlet up to overall phase. At <span class=\"fl-inline\">|b|\\gg 2A</span> the smaller amplitude is of order <span class=\"fl-inline\">A/|b|</span> and its probability is of order <span class=\"fl-inline\">A^2/b^2</span>. Each eigenstate approaches an antiparallel product.</p><p><b>Compare with spectroscopy.</b> The electron polarization is <span class=\"fl-inline\">\\langle\\sigma_{ez}\\rangle=|C_2|^2-|C_3|^2</span>. The proton has the opposite polarization throughout this block. The Hellmann-Feynman energy derivative provides an independent check.</p><span class=\"fl-display\">\\frac{dE_\\pm}{dB}=\\pm\\mu'\\frac bD=\\mu'\\langle\\sigma_{ez}\\rangle_\\pm.</span><p>The magnetic moment along the field is the negative energy slope. This sign matters when inferring an orientation from a measured energy curve.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The field does not abruptly convert one good quantum number into another. It continuously rotates the eigenbasis through an avoided crossing, and adiabatic preparation can follow one branch.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Substitute each ratio into both coupled equations, normalize, verify orthogonality, and examine B equal to zero, positive infinity, and negative infinity. Track state labels by continuity rather than by sorted energy alone.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>If the field changes rapidly, transitions between instantaneous eigenstates may occur; the static eigenvector calculation alone does not establish adiabatic following.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A large component ratio is not itself a probability and does not permit discarding normalization.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Adiabatic state preparation, level anticrossings, and Breit-Rabi spectroscopy rely on field-dependent mixing coefficients.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-12T-12-14.webp\" alt=\"Field State Crossover · field strength · energy · avoided crossing · weak-field total-spin labels evolve continuously into strong-field product labels\"></button><figcaption>Field-dependent eigenvectors interpolate continuously between total-spin and product-spin descriptions.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Take <span class=\"fl-inline\">A&gt;0</span> and choose the field so that <span class=\"fl-inline\">\\mu'B=1.5A</span> with <span class=\"fl-inline\">\\mu'=\\mu+\\mu_p</span>. For the upper eigenstate of the antiparallel block, find the probabilities of <span class=\"fl-inline\">|+-\\rangle</span> and <span class=\"fl-inline\">|-+\\rangle</span>.</p><p>The upper energy is <span class=\"fl-inline\">E=-A+\\sqrt{4A^2+(1.5A)^2}=1.5A</span>. The component ratio from the eigenvalue equation is</p><span class=\"fl-display\">\\frac{C_2}{C_3}=\\frac{1.5A+A+1.5A}{2A}=2.</span><p>Choose the amplitudes <span class=\"fl-inline\">2/\\sqrt5</span> and <span class=\"fl-inline\">1/\\sqrt5</span>. Their probabilities are <span class=\"fl-inline\">4/5</span> and <span class=\"fl-inline\">1/5</span>. Thus the average electron Pauli component is <span class=\"fl-inline\">4/5-1/5=3/5</span> while the proton component is <span class=\"fl-inline\">-3/5</span>, consistent with zero total projection.</p>",
    "heading": "Worked example - Reading spin probabilities at an intermediate field",
    "kind": "example"
   },
   {
    "body": "<p>Construct a normalized lower eigenvector in this block using orthogonality. What electron spin expectation does it give in units of <span class=\"fl-inline\">\\hbar</span>?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>A column proportional to <span class=\"fl-inline\">(1,-2)</span> is orthogonal to <span class=\"fl-inline\">(2,1)</span>. Dividing by <span class=\"fl-inline\">\\sqrt5</span> gives electron-up and electron-down probabilities <span class=\"fl-inline\">1/5</span> and <span class=\"fl-inline\">4/5</span>. The electron spin expectation is <span class=\"fl-inline\">\\hbar(1/5-4/5)/2=-3\\hbar/10</span>.</p>"
   },
   {
    "heading": "Self-check - Read the electron from the slope",
    "kind": "check",
    "body": "<p>The slope of the upper mixed level at one field is <span class=\"fl-inline\">dE_+/dB=0.8\\mu'</span>. What are the electron-up and proton-up probabilities there? Could both spins be up in a single joint measurement?</p>",
    "answer": "<p>The slope gives electron imbalance <span class=\"fl-inline\">P_e(+)-P_e(-)=0.8</span>. The sum is one, hence</p><span class=\"fl-display\">P_e(+)=0.9,\\qquad P_p(+)=0.1.</span><p>The spin labels are always opposite in this block. The joint probability for both up is zero despite the two nonzero single-spin probabilities.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "The projection matrix for spin one",
  "page": 12,
  "groups": [
   {
    "body": "<p>How is the spin-one rotation matrix built from two spin-one-half rotations, and why is the singlet unchanged?</p>"
   },
   {
    "body": "<p>Let the active spin rotation have matrix <span class=\"fl-inline\">U=\\begin{pmatrix}a&amp;b\\\\c&amp;d\\end{pmatrix}</span> acting on coefficient columns as <span class=\"fl-inline\">\\psi'=U\\psi</span>. Apply <span class=\"fl-inline\">U\\otimes U</span> to each of the three triplet input kets in order <span class=\"fl-inline\">(|++\\rangle,|T_0\\rangle,|--\\rangle)</span>. The resulting coordinate columns give the spin-one matrix</p><span class=\"fl-display\">D^{(1)}=\\begin{pmatrix} a^2&amp;\\sqrt2ab&amp;b^2\\\\\\sqrt2 ac&amp;ad+bc&amp;\\sqrt2bd\\\\c^2&amp;\\sqrt2cd&amp;d^2\\end{pmatrix}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Read the spinor columns.</b> The first column gives the image of the up ket and the second the image of the down ket.</p><span class=\"fl-display\">U|+\\rangle=a|+\\rangle+c|-\\rangle,\\quad U|-\\rangle=b|+\\rangle+d|-\\rangle.</span><p><b>Expand the outer columns.</b> For two up spins the mixed terms both carry <span class=\"fl-inline\">ac</span>. Combining them into the unit ket <span class=\"fl-inline\">|T_0\\rangle=(|+-\\rangle+|-+\\rangle)/\\sqrt2</span> gives the factor <span class=\"fl-inline\">\\sqrt2</span>. Set <span class=\"fl-inline\">W=U\\otimes U</span>. Read both outer columns in triplet order using the same expansion for two down spins.</p><span class=\"fl-display\">[W|++\\rangle]_T=(a^2,\\sqrt2 ac,c^2)^T,</span><span class=\"fl-display\">[W|--\\rangle]_T=(b^2,\\sqrt2 bd,d^2)^T.</span><p><b>Construct the middle column.</b> Add the two transformed antiparallel inputs and divide by <span class=\"fl-inline\">\\sqrt2</span>. The equal parallel contributions add while the mixed terms give <span class=\"fl-inline\">ad+bc</span>.</p><span class=\"fl-display\">(U\\otimes U)|T_0\\rangle</span><span class=\"fl-display\">=\\sqrt2 ab|++\\rangle+(ad+bc)|T_0\\rangle+\\sqrt2 cd|--\\rangle.</span><p>For an active rotation about <span class=\"fl-inline\">y</span> set <span class=\"fl-inline\">a=d=\\cos(\\alpha/2)</span> and <span class=\"fl-inline\">c=-b=\\sin(\\alpha/2)</span>. Squaring the middle-column amplitudes gives</p><span class=\"fl-display\">(P_+,P_0,P_-)=\\left(\\tfrac12\\sin^2\\alpha,\\cos^2\\alpha,\\tfrac12\\sin^2\\alpha\\right).</span><p>These three probabilities sum to one.</p><p><b>Check the singlet.</b> Subtracting the two transformed inputs cancels their parallel components. The remaining factor is the determinant.</p><span class=\"fl-display\">(U\\otimes U)|S\\rangle=(ad-bc)|S\\rangle=|S\\rangle.</span><p>For a spin rotation <span class=\"fl-inline\">U\\in\\mathrm{SU}(2)</span>, <span class=\"fl-inline\">\\det U=1</span>. A common rotation thus preserves each total-spin sector. Unequal local rotations <span class=\"fl-inline\">U_e\\otimes U_p</span> can mix them. A passive coordinate change uses the adjoint of the active matrix, reducing to a transpose for a real rotation.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Composite angular momentum is not an extra postulate here: its rotation law follows by transforming both constituent spinors and reorganizing the symmetric subspace.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Set the angle to zero, test a half turn, verify unitarity, and confirm the singlet is invariant. Compose two rotations and compare with the product of their spin-one matrices.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The construction assumes both spins undergo the same spatial rotation. Different local rotations mix singlet and triplet sectors and are not represented by one spin-one matrix.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The three triplet components do not transform as three unrelated probabilities; their complex amplitudes mix coherently.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Vector-boson polarization, angular-momentum coupling, and triplet-state control use the spin-one representation derived from constituent spinors.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-12T-13-19.webp\" alt=\"Spin One Rotation · m=+1 m=0 m=-1 · spin-one rotations follow from the symmetric composition of two spinors\"></button><figcaption>Common constituent rotations generate the three-dimensional spin-one matrix while leaving the singlet invariant.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Make an active <span class=\"fl-inline\">y</span> rotation through <span class=\"fl-inline\">\\theta</span> on each spin in the triplet state <span class=\"fl-inline\">|T_0\\rangle=(|+-\\rangle+|-+\\rangle)/\\sqrt2</span>. For either spin use <span class=\"fl-inline\">|+\\rangle\\mapsto c|+\\rangle+s|-\\rangle</span> and <span class=\"fl-inline\">|-\\rangle\\mapsto-s|+\\rangle+c|-\\rangle</span>, with <span class=\"fl-inline\">c=\\cos(\\theta/2)</span> and <span class=\"fl-inline\">s=\\sin(\\theta/2)</span>. How likely is a return to the middle state?</p><p>In each product there is a no-flip contribution <span class=\"fl-inline\">c^2</span> and a double-flip contribution <span class=\"fl-inline\">-s^2</span> to the symmetric middle projection. Adding the two normalized terms gives</p><span class=\"fl-display\">\\langle T_0|U\\otimes U|T_0\\rangle=c^2-s^2=\\cos\\theta.</span><p>The return probability is <span class=\"fl-inline\">\\cos^2\\theta</span>. The two outer probabilities are each <span class=\"fl-inline\">\\sin^2\\theta/2</span>. A right-angle turn empties the middle channel completely.</p>",
    "heading": "Worked example - Producing the middle column of a spin-one rotation",
    "kind": "example"
   },
   {
    "body": "<p>Rotate only the electron through <span class=\"fl-inline\">\\pi</span> about <span class=\"fl-inline\">z</span> while leaving the proton untouched. Does the triplet sector remain closed?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The electron-up component gains <span class=\"fl-inline\">-i</span> and the electron-down component gains <span class=\"fl-inline\">+i</span>. The original sum becomes <span class=\"fl-inline\">-i(|+-\\rangle-|-+\\rangle)/\\sqrt2</span>, a singlet up to phase. Closure of the triplet under common rotations relies on applying the same rotation to both spins.</p>"
   },
   {
    "heading": "Self-check - Two spinors after a full turn",
    "kind": "check",
    "body": "<p>Apply a common active <span class=\"fl-inline\">2\\pi</span> rotation to a pair of spin-one-half particles. Does the full state acquire a minus sign? Check both the triplet and the singlet.</p>",
    "answer": "<p>Each spinor has <span class=\"fl-inline\">U=-I</span>, so</p><span class=\"fl-display\">U\\otimes U=(-I)\\otimes(-I)=I_4.</span><p>The two signs cancel on every product ket. In the triplet formula all entries are quadratic in <span class=\"fl-inline\">a,b,c,d</span>, leaving <span class=\"fl-inline\">D^{(1)}=I_3</span>. The singlet factor is <span class=\"fl-inline\">\\det(-I_2)=1</span> as well.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 13,
  "groups": [
   {
    "body": "<p><b>Problem.</b> Kets list the electron first and the proton second. Evaluate <span class=\"fl-inline\">\\sigma_{ex}\\sigma_{pz}|{+}{-}\\rangle</span>. What changes if the proton operator is <span class=\"fl-inline\">\\sigma_{py}</span>?</p><p><b>Solution.</b> The proton <span class=\"fl-inline\">z</span> matrix acts on the second slot and returns the eigenvalue <span class=\"fl-inline\">-1</span>. The electron <span class=\"fl-inline\">x</span> matrix flips the first slot.</p><span class=\"fl-display\">\\sigma_{ex}\\sigma_{pz}|{+}{-}\\rangle</span><span class=\"fl-display\">=-\\sigma_{ex}|{+}{-}\\rangle=-|{-}{-}\\rangle.</span><p>In tensor notation the two operators are <span class=\"fl-inline\">\\sigma_x\\otimes I</span> and <span class=\"fl-inline\">I\\otimes\\sigma_z</span>. They commute, so applying the electron flip before the proton sign gives the same result.</p><p><b>Phase check.</b> Since <span class=\"fl-inline\">\\sigma_y|-\\rangle=-i|+\\rangle</span>, the replacement gives <span class=\"fl-inline\">-i|{-}{+}\\rangle</span>. Both labels now change. The factor <span class=\"fl-inline\">-i</span> comes entirely from the action on the proton.</p>",
    "heading": "Worked Example 1 - Product-operator action",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Construct the four columns of <span class=\"fl-inline\">H=A\\boldsymbol\\sigma_e\\cdot\\boldsymbol\\sigma_p</span> in the ordered basis <span class=\"fl-inline\">|{+}{+}\\rangle,|{+}{-}\\rangle,|{-}{+}\\rangle,|{-}{-}\\rangle</span>.</p><p><b>Solution.</b> The <span class=\"fl-inline\">z</span> product gives <span class=\"fl-inline\">+1</span> for each parallel input and <span class=\"fl-inline\">-1</span> for each antiparallel one. The <span class=\"fl-inline\">x</span> product flips both labels with coefficient one. The <span class=\"fl-inline\">y</span> product also flips them, but its phases multiply to <span class=\"fl-inline\">i^2</span> or <span class=\"fl-inline\">(-i)^2</span> for a parallel pair and <span class=\"fl-inline\">i(-i)</span> for an antiparallel pair. Thus the two flips cancel for parallel inputs and add for antiparallel inputs. Placing each output in its input column gives</p><span class=\"fl-display\">H=A\\begin{pmatrix}1&amp;0&amp;0&amp;0\\\\0&amp;-1&amp;2&amp;0\\\\0&amp;2&amp;-1&amp;0\\\\0&amp;0&amp;0&amp;1\\end{pmatrix}.</span><p><b>Check.</b> The matrix is Hermitian and traceless. If the basis is reordered to put both parallel states first, permute the same entries in the row and column labels. The first block is then <span class=\"fl-inline\">AI_2</span> and the second has diagonal <span class=\"fl-inline\">-A</span> and off-diagonal <span class=\"fl-inline\">2A</span>.</p>",
    "heading": "Worked Example 2 - Hyperfine matrix columns",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Diagonalize the antiparallel block of the zero-field hyperfine Hamiltonian with <span class=\"fl-inline\">A&gt;0</span>. Identify the triplet and singlet combinations. How do small opposite diagonal shifts <span class=\"fl-inline\">\\pm\\delta</span> affect them?</p><p><b>Solution.</b> In the order <span class=\"fl-inline\">|{+}{-}\\rangle,|{-}{+}\\rangle</span> the block is</p><span class=\"fl-display\">H_0=A\\begin{pmatrix}-1&amp;2\\\\2&amp;-1\\end{pmatrix}.</span><p>The normalized sum <span class=\"fl-inline\">(1,1)^T/\\sqrt2</span> has eigenvalue <span class=\"fl-inline\">A</span> because each row sums to one in units of <span class=\"fl-inline\">A</span>. This is the zero-projection triplet. The difference <span class=\"fl-inline\">(1,-1)^T/\\sqrt2</span> maps to <span class=\"fl-inline\">(-3,3)^T A/\\sqrt2</span>, so the singlet has energy <span class=\"fl-inline\">-3A</span>.</p><p><b>Detuning check.</b> Opposite shifts leave the block center at <span class=\"fl-inline\">-A</span>. The eigenvalue equation becomes <span class=\"fl-inline\">(E+A)^2=4A^2+\\delta^2</span>. The separation grows from <span class=\"fl-inline\">4A</span> to <span class=\"fl-inline\">2\\sqrt{4A^2+\\delta^2}</span>. In the sum-and-difference basis the detuning couples the two states, so their initially equal product-state weights change.</p>",
    "heading": "Worked Example 3 - Triplet-singlet diagonalization",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Use <span class=\"fl-inline\">\\lambda=21\\,\\mathrm{cm}</span> to estimate the hydrogen hyperfine frequency, energy gap, coupling <span class=\"fl-inline\">A</span> and equivalent temperature. Take <span class=\"fl-inline\">c\\simeq3.00\\times10^8\\,\\mathrm{m/s}</span>, <span class=\"fl-inline\">h\\simeq4.136\\times10^{-15}\\,\\mathrm{eV\\,s}</span> and <span class=\"fl-inline\">k_B\\simeq8.62\\times10^{-5}\\,\\mathrm{eV/K}</span>.</p><p><b>Solution.</b> Convert the wavelength to <span class=\"fl-inline\">0.21\\,\\mathrm m</span> before dividing.</p><span class=\"fl-display\">\\nu=\\frac{c}{\\lambda}\\simeq1.43\\times10^9\\,\\mathrm{Hz},</span><span class=\"fl-display\">\\Delta E=h\\nu\\simeq5.91\\times10^{-6}\\,\\mathrm{eV}.</span><p>The triplet and singlet energies are <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">-3A</span> in this convention. Their gap is <span class=\"fl-inline\">4A</span>, so <span class=\"fl-inline\">A\\simeq1.48\\,\\mathrm{\\mu eV}</span>.</p><p><b>Temperature check.</b> Divide the full gap by <span class=\"fl-inline\">k_B</span> to obtain <span class=\"fl-inline\">\\Delta E/k_B\\simeq0.069\\,\\mathrm K</span>. A shorter wavelength would mean a larger gap and a higher equivalent temperature. The rounded input wavelength limits the precision of the estimate.</p>",
    "heading": "Worked Example 4 - Twenty-one-centimeter energy",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For a field <span class=\"fl-inline\">B</span> along a fixed <span class=\"fl-inline\">z</span> axis take the Zeeman term <span class=\"fl-inline\">H_Z=B(\\mu\\sigma_{ez}-\\mu_p\\sigma_{pz})</span> with both moment magnitudes positive. Find the energies of the parallel product kets and reverse the field.</p><p><b>Solution.</b> Each parallel ket already has hyperfine energy <span class=\"fl-inline\">A</span>. On <span class=\"fl-inline\">|{+}{+}\\rangle</span> both <span class=\"fl-inline\">z</span> operators give <span class=\"fl-inline\">+1</span>, so their magnetic contributions subtract. On <span class=\"fl-inline\">|{-}{-}\\rangle</span> both signs reverse.</p><span class=\"fl-display\">E_{++}=A+(\\mu-\\mu_p)B,</span><span class=\"fl-display\">E_{--}=A-(\\mu-\\mu_p)B.</span><p>The hyperfine flip terms cancel on each parallel input, and <span class=\"fl-inline\">H_Z</span> is diagonal. These are exact eigenenergies within this model. Each of the two extreme total projections has only one basis ket.</p><p><b>Reversal check.</b> With the basis fixed, <span class=\"fl-inline\">E_{++}(-B)=E_{--}(B)</span>. The labels still refer to the same spin projections along the original <span class=\"fl-inline\">z</span> axis. At zero field both energies return to <span class=\"fl-inline\">A</span>.</p>",
    "heading": "Worked Example 5 - Parallel Zeeman states",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Solve the two zero-projection energies in a magnetic field. Use the ordered basis <span class=\"fl-inline\">|{+}{-}\\rangle,|{-}{+}\\rangle</span> and write <span class=\"fl-inline\">b=(\\mu+\\mu_p)B</span>.</p><p><b>Solution.</b> The electron and proton Zeeman contributions add for the first ket and reverse for the second. The block has trace <span class=\"fl-inline\">-2A</span>, so its mean diagonal energy is half the trace, <span class=\"fl-inline\">-A</span>. Subtract that mean times the identity to obtain a traceless matrix.</p><span class=\"fl-display\">H_0=-AI+K,\\quad K=\\begin{pmatrix} b&amp;2A\\\\2A&amp;-b\\end{pmatrix}.</span><p>The off-diagonal terms cancel in <span class=\"fl-inline\">K^2</span>, leaving <span class=\"fl-inline\">(b^2+4A^2)I</span>. Its two opposite eigenvalue offsets give</p><span class=\"fl-display\">E_\\pm=-A\\pm\\sqrt{4A^2+b^2}.</span><p><b>Check.</b> At <span class=\"fl-inline\">B=0</span> the energies are <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">-3A</span> for <span class=\"fl-inline\">A&gt;0</span>. The minimum separation is <span class=\"fl-inline\">4A</span>, so the coupled branches avoid the crossing of the two diagonal entries. Near zero the leading corrections are <span class=\"fl-inline\">\\pm b^2/(4A)</span>.</p>",
    "heading": "Worked Example 6 - Mixed-block roots",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For the mixed hyperfine levels <span class=\"fl-inline\">E_\\pm=-A\\pm\\sqrt{4A^2+b^2}</span> with <span class=\"fl-inline\">A&gt;0</span> and <span class=\"fl-inline\">b=(\\mu+\\mu_p)B</span>, obtain the quadratic and fourth-order shifts in a weak magnetic field.</p><p><b>Solution.</b> Factor <span class=\"fl-inline\">2A</span> from the square root and set <span class=\"fl-inline\">x=b^2/(4A^2)</span>. For <span class=\"fl-inline\">|b|\\ll2A</span> use <span class=\"fl-inline\">\\sqrt{1+x}=1+x/2-x^2/8+O(x^3)</span>. Multiplying through gives</p><span class=\"fl-display\">\\sqrt{4A^2+b^2}\\simeq2A+\\frac{b^2}{4A}-\\frac{b^4}{64A^3}.</span><p>Thus the upper level shifts from <span class=\"fl-inline\">A</span> by <span class=\"fl-inline\">b^2/(4A)-b^4/(64A^3)</span> and the lower one shifts from <span class=\"fl-inline\">-3A</span> by its negative to this order.</p><p><b>Check.</b> The shifts cancel in the sum of the eigenvalues. Reversing <span class=\"fl-inline\">B</span> changes neither level. The absence of a linear term also follows because the zero-field symmetric and antisymmetric combinations have equal weights on the two opposite Zeeman shifts.</p>",
    "heading": "Worked Example 7 - Weak-field quadratic shift",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Determine the leading minority amplitude and probability of each mixed eigenstate at large positive field, where <span class=\"fl-inline\">b=(\\mu+\\mu_p)B\\gg2A&gt;0</span>.</p><p><b>Solution.</b> Put <span class=\"fl-inline\">D=\\sqrt{b^2+4A^2}</span>. For the upper branch <span class=\"fl-inline\">E_+=-A+D</span>, the second row gives <span class=\"fl-inline\">2AC_2=(D+b)C_3</span>. The smaller amplitude relative to the larger is</p><span class=\"fl-display\">r=\\frac{C_3}{C_2}=\\frac{2A}{D+b}\\simeq\\frac A b.</span><p>In the ordered antiparallel basis the normalized upper vector is <span class=\"fl-inline\">(1,r)^T/\\sqrt{1+r^2}</span>. An orthogonal lower vector is <span class=\"fl-inline\">(-r,1)^T/\\sqrt{1+r^2}</span>. Each minority probability is <span class=\"fl-inline\">r^2/(1+r^2)\\simeq A^2/b^2</span>.</p><p><b>Reversal check.</b> Reversing <span class=\"fl-inline\">B</span> interchanges the two diagonal entries. The dominant product labels swap while the energies stay fixed. For any finite field with <span class=\"fl-inline\">A\\ne0</span> the minority amplitude is still present.</p>",
    "heading": "Worked Example 8 - Strong-field mixing",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> In the normalized state <span class=\"fl-inline\">C_2|{+}{-}\\rangle+C_3|{-}{+}\\rangle</span>, find both mean spin projections. For an energy eigenstate relate them to the magnetic-field slope of its energy.</p><p><b>Solution.</b> The electron <span class=\"fl-inline\">z</span> matrix acts with eigenvalues <span class=\"fl-inline\">+1,-1</span> in this ordered pair. The proton matrix has the opposite signs. Orthogonality makes the cross terms vanish.</p><span class=\"fl-display\">\\langle\\sigma_{ez}\\rangle=|C_2|^2-|C_3|^2,</span><span class=\"fl-display\">\\langle\\sigma_{pz}\\rangle=-\\langle\\sigma_{ez}\\rangle.</span><p>The total <span class=\"fl-inline\">z</span> projection is always zero, but the magnetic moments have different coefficients. For an eigenstate, differentiating <span class=\"fl-inline\">H|\\psi\\rangle=E|\\psi\\rangle</span> and projecting back cancels the terms involving the derivative of the ket. Thus</p><span class=\"fl-display\">\\frac{dE}{dB}=\\left\\langle\\frac{\\partial H}{\\partial B}\\right\\rangle</span><span class=\"fl-display\">=(\\mu+\\mu_p)\\langle\\sigma_{ez}\\rangle.</span><p><b>Check.</b> With <span class=\"fl-inline\">b=(\\mu+\\mu_p)B</span> the branches <span class=\"fl-inline\">-A\\pm\\sqrt{4A^2+b^2}</span> give <span class=\"fl-inline\">\\langle\\sigma_{ez}\\rangle_\\pm=\\pm b/\\sqrt{4A^2+b^2}</span>. The effective magnetic moment is the negative energy slope. At zero field the two constituent expectations vanish.</p>",
    "heading": "Worked Example 9 - Field-dependent expectation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Rotate both spins actively about <span class=\"fl-inline\">y</span> by <span class=\"fl-inline\">\\alpha</span>. Construct the spin-one matrix in triplet order <span class=\"fl-inline\">m=+1,0,-1</span>. Apply a quarter turn to the <span class=\"fl-inline\">m=0</span> state.</p><p><b>Solution.</b> Put <span class=\"fl-inline\">c=\\cos(\\alpha/2)</span> and <span class=\"fl-inline\">s=\\sin(\\alpha/2)</span>. The single-spin columns are <span class=\"fl-inline\">(c,s)^T</span> and <span class=\"fl-inline\">(-s,c)^T</span>. Multiply the two columns for each product input and combine the middle two components into the normalized symmetric state. For example the first triplet column is <span class=\"fl-inline\">(c^2,\\sqrt2cs,s^2)^T</span>. Writing <span class=\"fl-inline\">q=\\sin\\alpha/\\sqrt2</span> gives</p><span class=\"fl-display\">D^{(1)}_y=\\begin{pmatrix}c^2&amp;-q&amp;s^2\\\\q&amp;\\cos\\alpha&amp;-q\\\\s^2&amp;q&amp;c^2\\end{pmatrix}.</span><p>For <span class=\"fl-inline\">\\alpha=\\pi/2</span>, the middle column is <span class=\"fl-inline\">(-1,0,1)^T/\\sqrt2</span>. The two outer projections have probability <span class=\"fl-inline\">1/2</span> each, with zero central probability.</p><p><b>Check.</b> At zero angle the matrix is the identity. At <span class=\"fl-inline\">\\alpha=\\pi</span> the outer states exchange and the middle ket changes sign. At <span class=\"fl-inline\">2\\pi</span> both spinors change sign, leaving their product unchanged.</p>",
    "heading": "Worked Example 10 - Triplet rotation about y",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Apply the same spin rotation <span class=\"fl-inline\">U</span> to both constituents of the normalized singlet <span class=\"fl-inline\">|S\\rangle=(|{+}{-}\\rangle-|{-}{+}\\rangle)/\\sqrt2</span>. What can happen if just one constituent is rotated?</p><p><b>Solution.</b> Let <span class=\"fl-inline\">U|+\\rangle=a|+\\rangle+c|-\\rangle</span> and <span class=\"fl-inline\">U|-\\rangle=b|+\\rangle+d|-\\rangle</span>. In the difference of the two rotated product kets the parallel coefficients cancel as <span class=\"fl-inline\">ab-ba</span> and <span class=\"fl-inline\">cd-dc</span>. The remaining coefficients are <span class=\"fl-inline\">ad-bc</span> and its negative, so</p><span class=\"fl-display\">(U\\otimes U)|S\\rangle=(\\det U)|S\\rangle.</span><p>A spin rotation has determinant one. For the real <span class=\"fl-inline\">y</span> rotation this determinant is <span class=\"fl-inline\">\\cos^2(\\alpha/2)+\\sin^2(\\alpha/2)=1</span>.</p><p><b>Local check.</b> Apply a <span class=\"fl-inline\">z</span> half turn to the electron only. It contributes <span class=\"fl-inline\">-i</span> to the first term and <span class=\"fl-inline\">+i</span> to the second. The output is <span class=\"fl-inline\">-i(|{+}{-}\\rangle+|{-}{+}\\rangle)/\\sqrt2</span>, the zero-projection triplet up to phase. Common rotation was essential.</p>",
    "heading": "Worked Example 11 - Singlet invariance",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A weak static field splits the triplet. Find the three candidate transition frequencies from the lower mixed branch to the upper mixed branch and the two parallel states. Explain what determines which lines can be seen.</p><p><b>Solution.</b> Define <span class=\"fl-inline\">D=\\sqrt{4A^2+(\\mu+\\mu_p)^2B^2}</span> and <span class=\"fl-inline\">d=(\\mu-\\mu_p)B</span>. The starting energy is <span class=\"fl-inline\">-A-D</span>. Subtract it from each final energy before approximating.</p><span class=\"fl-display\">h\\nu_{0}=(-A+D)-(-A-D)=2D,</span><span class=\"fl-display\">h\\nu_{++}=2A+D+d,</span><span class=\"fl-display\">h\\nu_{--}=2A+D-d.</span><p>All three approach <span class=\"fl-inline\">4A/h</span> in frequency as <span class=\"fl-inline\">B\\to0</span>. At weak field the outer pair separates by <span class=\"fl-inline\">2|d|/h</span> while the central line has no linear shift.</p><p><b>Observability check.</b> Evaluate the matrix element of the drive between the initial and final states. A longitudinal magnetic drive preserves total projection and can connect the mixed pair. Transverse components can reach the parallel states. Initial populations, polarization and drive strength affect the intensities. Lines spaced much less than their widths can merge into one unresolved feature.</p>",
    "heading": "Worked Example 12 - Transition-frequency audit",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why is the hydrogen spin space four-dimensional?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The electron has two spin projections and each can be paired with either proton projection. The resulting four product kets form a basis of dimension <span class=\"fl-inline\">2\\times2=4</span>, including superpositions that are entangled.</p>"
   },
   {
    "body": "<p><b>Question.</b> In <span class=\"fl-inline\">|{+}{-}\\rangle</span>, which spin does <span class=\"fl-inline\">\\sigma_{ex}</span> change and which sign is preserved?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The first label belongs to the electron, so <span class=\"fl-inline\">\\sigma_{ex}</span> changes it from <span class=\"fl-inline\">+</span> to <span class=\"fl-inline\">-</span>. The proton label is untouched. The result is <span class=\"fl-inline\">|{-}{-}\\rangle</span> with coefficient one.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why are there three triplet states?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The two parallel kets have total projections <span class=\"fl-inline\">+1</span> and <span class=\"fl-inline\">-1</span> in units of <span class=\"fl-inline\">\\hbar</span>. The symmetric combination of the two antiparallel kets has projection zero. Together they form the three projections of spin one. The antisymmetric combination belongs to spin zero.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is the singlet field-insensitive to first order near zero?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The zero-field singlet gives equal weight to <span class=\"fl-inline\">|{+}{-}\\rangle</span> and <span class=\"fl-inline\">|{-}{+}\\rangle</span>. The diagonal Zeeman contributions have opposite signs in those kets, so their mean is zero. Mixing with the triplet gives a quadratic shift at small field.</p>"
   },
   {
    "body": "<p><b>Question.</b> What causes the avoided crossing?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Without coupling, the diagonal energies <span class=\"fl-inline\">-A\\pm b</span> would meet at <span class=\"fl-inline\">b=0</span>. The off-diagonal element <span class=\"fl-inline\">2A</span> mixes the two product states. The actual separation <span class=\"fl-inline\">2\\sqrt{b^2+4A^2}</span> stays at least <span class=\"fl-inline\">4A</span> for positive <span class=\"fl-inline\">A</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does a component ratio equal a probability?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A ratio gives relative amplitudes. If <span class=\"fl-inline\">C_2/C_3=2</span>, normalization requires <span class=\"fl-inline\">|C_3|^2=1/5</span> and <span class=\"fl-inline\">|C_2|^2=4/5</span>. For a complex ratio use its squared magnitude in the normalization.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is the singlet invariant under common rotations?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Under the same spinor rotation on both particles, the antisymmetric combination acquires the factor <span class=\"fl-inline\">ad-bc</span>. That is the determinant of the spin rotation, equal to one. Applying different rotations to the two particles need not preserve the singlet.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does the 21-centimeter line determine?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The wavelength gives the zero-field triplet–singlet gap through <span class=\"fl-inline\">\\Delta E=hc/\\lambda</span>. In the convention <span class=\"fl-inline\">H=A\\boldsymbol\\sigma_e\\cdot\\boldsymbol\\sigma_p</span> the measured gap equals <span class=\"fl-inline\">4A</span>. Divide the photon energy by four to infer the coupling.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 24,
  "groups": [
   {
    "body": "<p>Do not reverse electron and proton labels, omit identity factors, confuse a product basis with total-spin eigenstates, lose the coherent factor of two in the transverse hyperfine coupling, assign identical magnetic moments to electron and proton, draw a true crossing where coupling produces an avoided crossing, quote an unnormalized component ratio as a probability, or infer spectral intensity from energy gaps alone.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Two spin-one-half degrees of freedom form four product states. The rotational scalar <i>A</i> <b><i>σ</i></b><i><sub>e</sub>·</i> <b><i>σ</i></b><i><sub>p</sub></i> reorganizes them into a triplet at energy A and a singlet at energy minus 3A, producing the 21-centimeter gap. A magnetic field leaves the parallel products exact while mixing the zero-projection pair, whose square-root energies and normalized eigenvectors interpolate between coupled total-spin states and strong-field products. Transforming both constituent spinors derives the spin-one triplet rotation matrix; the antisymmetric singlet remains invariant under common rotations.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">|{+}{+}\\rangle ,\\,|{+}{-}\\rangle ,\\,|{-}{+}\\rangle ,\\,|{-}{-}\\rangle ,\\quad |m_e m_p\\rangle =|m_e\\rangle \\otimes|m_p\\rangle</span>",
    "heading": "12-1 Base states for a system with two spin one-half particles"
   },
   {
    "body": "<span class=\"fl-display\">H=A\\boldsymbol\\sigma _e\\cdot \\boldsymbol\\sigma _p=A(\\sigma _{ex}\\sigma _{px}+\\sigma _{ey}\\sigma _{py}+\\sigma _{ez}\\sigma _{pz})</span>",
    "heading": "12-2 The Hamiltonian for the ground state of hydrogen"
   },
   {
    "body": "<span class=\"fl-display\">E_T=A,\\quad E_S=-3A,\\quad\\Delta E=E_T-E_S=4A=h\\nu</span>",
    "heading": "12-3 The energy levels"
   },
   {
    "body": "<span class=\"fl-display\">E_{++}=A+(\\mu -\\mu _p)B,\\quad E_{--}=A-(\\mu -\\mu _p)B,\\quad E_\\pm=-A\\pm\\sqrt{4A^2+(\\mu +\\mu _p)^2B^2}</span>",
    "heading": "12-4 The Zeeman splitting"
   },
   {
    "body": "<span class=\"fl-display\">\\frac{C_2}{C_3}=\\frac{E+A+\\mu ' B}{2A},\\quad |C_2|^2+|C_3|^2=1</span>",
    "heading": "12-5 The states in a magnetic field"
   },
   {
    "body": "<span class=\"fl-display\">D^{(1)}=\\begin{pmatrix} a^2&amp;\\sqrt2ab&amp;b^2\\\\\\sqrt2 ac&amp;ad+bc&amp;\\sqrt2bd\\\\c^2&amp;\\sqrt2cd&amp;d^2\\end{pmatrix}</span>",
    "heading": "12-6 The projection matrix for spin one"
   },
   {
    "body": "<ul><li><b>product basis.</b> Basis formed from every ordered pair of one-particle basis states.</li><li><b>tensor factor.</b> Subsystem slot on which a single-particle operator acts.</li><li><b>hyperfine interaction.</b> Coupling between electron and nuclear spins.</li><li><b>triplet.</b> Symmetric total-spin-one subspace with three projections.</li><li><b>singlet.</b> Antisymmetric total-spin-zero state.</li><li><b>Zeeman term.</b> Magnetic-field energy proportional to a spin projection.</li><li><b>avoided crossing.</b> Closest approach of coupled energy branches that cannot cross.</li><li><b>mixing coefficient.</b> Normalized amplitude of a basis ket in an eigenstate.</li><li><b>adiabatic branch.</b> Instantaneous eigenstate followed under sufficiently slow parameter change.</li><li><b>spin-one representation.</b> Three-dimensional rotation action on the triplet subspace.</li><li><b>common rotation.</b> Same spatial rotation applied to both constituent spins.</li><li><b>transition matrix element.</b> Operator overlap that controls spectral line strength.</li><li><b>21-centimeter line.</b> Photon line associated with hydrogen ground-state hyperfine structure.</li><li><b>Breit-Rabi behavior.</b> Field dependence of coupled hyperfine-Zeeman levels.</li><li><b>exchange symmetry.</b> Behavior of a two-spin state when tensor labels are interchanged.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
