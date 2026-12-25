Feynman.add('3-11', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 3,
  "why": "<p>Read each matrix column as the image of a basis ket. In the ordered <span class=\"fl-inline\">+z,-z</span> basis the six actions are</p><span class=\"fl-display\">\\begin{aligned}\\sigma_x|\\pm z\\rangle&amp;=|\\mp z\\rangle,\\\\\\sigma_y|\\pm z\\rangle&amp;=\\pm i|\\mp z\\rangle,\\\\\\sigma_z|\\pm z\\rangle&amp;=\\pm|\\pm z\\rangle.\\end{aligned}</span><p>Thus <span class=\"fl-inline\">\\sigma_y</span> has columns <span class=\"fl-inline\">(0,i)^T</span> and <span class=\"fl-inline\">(-i,0)^T</span>. Acting twice multiplies by <span class=\"fl-inline\">i(-i)=1</span> on either input.</p>",
  "other": {
   "A": "<p>The real off-diagonal ones exchange the two basis vectors with the phases of <span class=\"fl-inline\">\\sigma_x</span>.</p>",
   "C": "<p>The diagonal entries <span class=\"fl-inline\">1,-1</span> give <span class=\"fl-inline\">\\sigma_z</span> and do not exchange the kets.</p>",
   "D": "<p>The identity leaves both basis kets unchanged rather than producing the y action.</p>"
  }
 },
 "MCQ-02": {
  "answer": "C",
  "page": 3,
  "why": "<p>Multiplying in the stated order gives</p><span class=\"fl-display\">\\begin{pmatrix}0&amp;1\\\\1&amp;0\\end{pmatrix}\\begin{pmatrix}0&amp;-i\\\\i&amp;0\\end{pmatrix}=\\begin{pmatrix}i&amp;0\\\\0&amp;-i\\end{pmatrix}=i\\sigma_z.</span><p>Reversing the order negates the product. Consequently <span class=\"fl-inline\">[\\sigma_x,\\sigma_y]=2i\\sigma_z</span>, the term responsible for the order dependence of successive small rotations about the two axes.</p>",
  "other": {
   "A": "<p>That is <span class=\"fl-inline\">\\sigma_y\\sigma_x</span>. The reversed order gives the opposite sign.</p>",
   "B": "<p>Distinct Pauli matrices do not multiply to the identity; each squares to the identity only with itself.</p>",
   "D": "<p>Both factors are invertible, so their product cannot be the zero matrix.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 3,
  "why": "<p>With complex coefficients write <span class=\"fl-inline\">M=m_0I+\\sum_j m_j\\sigma_j</span>. Trace orthogonality gives</p><span class=\"fl-display\">m_0=\\tfrac12\\operatorname{tr}M,\\quad m_j=\\tfrac12\\operatorname{tr}(\\sigma_j M).</span><p>For example, <span class=\"fl-inline\">\\begin{pmatrix}2&amp;1-i\\\\1+i&amp;0\\end{pmatrix}</span> has all four coefficients equal to one. The method works for any complex matrix, with real coefficients in the Hermitian case.</p>",
  "other": {
   "A": "<p>Identity and sigma z span only diagonal matrices, leaving both off-diagonal entries inaccessible.</p>",
   "B": "<p>Sigma x and sigma y span off-diagonal structure but cannot supply independent diagonal entries.</p>",
   "C": "<p>The identity spans only scalar matrices with equal diagonal entries.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 3,
  "why": "<p>Since <span class=\"fl-inline\">E_0 I</span> commutes with <span class=\"fl-inline\">H</span>, the new propagator is <span class=\"fl-inline\">e^{-iE_0t/\\hbar}U(t)</span>. That factor cancels in each closed transition probability. If just one interferometer arm is shifted, the other arm supplies a reference and the relative phase changes by <span class=\"fl-inline\">-E_0t/\\hbar</span>.</p>",
  "other": {
   "A": "<p>Adding the same scalar to both levels leaves their gap, and therefore transition probabilities, unchanged.</p>",
   "C": "<p>The identity multiplies the entire state uniformly; it cannot change only one component's magnitude.</p>",
   "D": "<p>A real multiple of the identity is Hermitian, so adding it preserves Hermiticity.</p>"
  }
 },
 "MCQ-05": {
  "answer": "D",
  "page": 4,
  "why": "<p>Each Pauli matrix is Hermitian, so real coefficients preserve Hermiticity. The upper and lower couplings are <span class=\"fl-inline\">-\\mu(B_x-iB_y)</span> and its conjugate. For a pure <span class=\"fl-inline\">y</span> field the normalized eigenvectors <span class=\"fl-inline\">(1,\\pm i)^T/\\sqrt2</span> have energies <span class=\"fl-inline\">\\mp\\mu B_y</span>.</p>",
  "other": {
   "A": "<p>Complex off-diagonal entries must be conjugates; simply making them identical generally violates Hermiticity.</p>",
   "B": "<p>A physical magnetic field is real; imaginary components would not give the stated Hermitian Hamiltonian.</p>",
   "C": "<p>Imaginary entries are allowed. A nonzero <span class=\"fl-inline\">B_y</span> supplies imaginary parts with the opposite signs required for conjugacy.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 4,
  "why": "<p>A linear operator has matrix entries <span class=\"fl-inline\">M_{ij}=\\langle i|\\hat M|j\\rangle</span>. If <span class=\"fl-inline\">V</span> contains the new basis columns, <span class=\"fl-inline\">M'=V^\\dagger M V</span>. For instance, in the ordered <span class=\"fl-inline\">x</span> eigenbasis</p><span class=\"fl-display\">V=\\frac1{\\sqrt2}\\begin{pmatrix}1&amp;1\\\\1&amp;-1\\end{pmatrix},\\qquad V^\\dagger\\sigma_x V=\\sigma_z.</span><p>The diagonal matrix still represents the same physical <span class=\"fl-inline\">x</span> measurement.</p>",
  "other": {
   "A": "<p>A passive change of coordinates leaves the apparatus fixed. An active physical rotation is a separate operation.</p>",
   "C": "<p>Changing basis normally changes the matrix while leaving the abstract operator fixed.</p>",
   "D": "<p>This reverses the roles: matrix entries are basis dependent, whereas the operator is basis independent.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 4,
  "why": "<p>Even outside an energy basis the component <span class=\"fl-inline\">C_i=\\langle i|\\psi\\rangle</span> obeys <span class=\"fl-inline\">i\\hbar\\dot C_i=\\langle i|H|\\psi\\rangle</span> for a fixed basis. Multiply by <span class=\"fl-inline\">|i\\rangle</span> and sum.</p><span class=\"fl-display\">i\\hbar|\\dot\\psi\\rangle=\\sum_i|i\\rangle\\langle i|H|\\psi\\rangle=H|\\psi\\rangle.</span><p>Completeness gives the vector equation even if several coefficients are coupled.</p>",
  "other": {
   "B": "<p>Completeness reconstructs vectors; it does not collapse distinct Hamiltonian eigenvalues into one.</p>",
   "C": "<p>The identity resolution preserves all phases rather than removing them.</p>",
   "D": "<p>Completeness combines amplitudes into a ket and does not itself apply the Born rule.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 5,
  "why": "<p>In <span class=\"fl-inline\">\\sigma_x(\\sigma_y|\\psi\\rangle)</span> the inner map acts first. For input <span class=\"fl-inline\">|+z\\rangle</span> the <span class=\"fl-inline\">y</span> action gives <span class=\"fl-inline\">i|-z\\rangle</span>, then the <span class=\"fl-inline\">x</span> action gives <span class=\"fl-inline\">i|+z\\rangle</span>. Reversing these two ideal operations changes the overall sign. For general pulse angles, reversing the order can even change populations.</p>",
  "other": {
   "A": "<p>The leftmost operator acts on the output of the rightmost one, so <span class=\"fl-inline\">\\sigma_x</span> acts last.</p>",
   "B": "<p>Linear operators act on amplitudes; probabilities are formed only after the resulting ket is projected.</p>",
   "C": "<p>Composition order is mathematically defined and matters because these two Pauli matrices do not commute.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 5,
  "why": "<p>An aligned pure state is an energy eigenstate, so only an overall phase accumulates. An analyzer perpendicular to that axis has</p><span class=\"fl-display\">P_+=\\tfrac12(1+\\mathbf s\\cdot\\hat{\\mathbf m})=\\tfrac12.</span><p>The transverse count stays fixed even though the ket's phase advances.</p>",
  "other": {
   "B": "<p>An aligned Bloch vector is an eigenstate and cannot precess away from its own Hamiltonian axis.</p>",
   "C": "<p>Hermitian time evolution preserves the state's norm exactly.</p>",
   "D": "<p>Unitary phase evolution does not turn a pure aligned eigenstate into a statistical mixture.</p>"
  }
 },
 "MCQ-10": {
  "answer": "B",
  "page": 5,
  "why": "<p>In a localized ammonia basis take <span class=\"fl-inline\">H=E_0 I-A\\sigma_x+\\epsilon\\sigma_z</span>. The effective vector is <span class=\"fl-inline\">(-A,0,\\epsilon)</span>. The representative <span class=\"fl-inline\">z</span> component gives a side-population difference and the transverse components encode coherence between the sides. No laboratory trajectory is specified by these three numbers.</p>",
  "other": {
   "A": "<p>In the localized basis the third component is a population imbalance. It has no velocity units.</p>",
   "C": "<p>Bloch components can be negative and need not sum to one. They specify a two-state density matrix.</p>",
   "D": "<p>Points label superpositions and phases, not laboratory positions of the molecule.</p>"
  }
 },
 "MCQ-11": {
  "answer": "A",
  "page": 6,
  "why": "<p>Write <span class=\"fl-inline\">|x'\\rangle=\\cos\\theta|x\\rangle+\\sin\\theta|y\\rangle</span>. Orthogonality leaves the <span class=\"fl-inline\">x</span> coefficient when projected. At <span class=\"fl-inline\">30^\\circ</span>,</p><span class=\"fl-display\">\\langle x|x'\\rangle=\\sqrt3/2,\\quad P_x=|\\langle x|x'\\rangle|^2=3/4.</span><p>The question asks for the signed amplitude before squaring.</p>",
  "other": {
   "B": "<p>Cosine squared is the probability after squaring, not the requested projection amplitude.</p>",
   "C": "<p>Sine is the amplitude for the orthogonal y analyzer, not the x analyzer.</p>",
   "D": "<p>A unit-modulus phase would predict unit transmission at every angle and ignores the geometric projection.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 6,
  "why": "<p>Independent trials with <span class=\"fl-inline\">p=3/4</span> give a binomial transmission count <span class=\"fl-inline\">K</span>. For <span class=\"fl-inline\">N</span> incident photons,</p><span class=\"fl-display\">\\mathbb E[K]=Np,\\quad\\sigma_K=\\sqrt{Np(1-p)}.</span><p>For <span class=\"fl-inline\">N=400</span> the mean is 300 and the standard deviation is <span class=\"fl-inline\">\\sqrt{75}\\simeq8.7</span> photons. Each actual count is an integer.</p>",
  "other": {
   "A": "<p>An ideal polarizer transmits or absorbs a whole photon; it does not shave off photon energy.</p>",
   "B": "<p>Three quarters is a long-run frequency, not an exact quota enforced in every group of four trials.</p>",
   "C": "<p>There is no residual fractional photon in an ideal single-photon detection event.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 6,
  "why": "<p>With the chapter convention the <span class=\"fl-inline\">y</span> amplitude has phase <span class=\"fl-inline\">+\\pi/2</span> relative to <span class=\"fl-inline\">x</span>. Normalization fixes the equal magnitudes to <span class=\"fl-inline\">1/\\sqrt2</span>. Consequently <span class=\"fl-inline\">P_y=|i/\\sqrt2|^2=1/2</span> and <span class=\"fl-inline\">P_x=1/2</span> as well.</p>",
  "other": {
   "B": "<p>This equal in-phase superposition is linear polarization at forty-five degrees, not circular polarization.</p>",
   "C": "<p>The negative quarter-cycle phase gives the opposite circular polarization in the convention used here.</p>",
   "D": "<p>A pure x ket lacks the required equal y component and quarter-cycle relative phase.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 7,
  "why": "<p>With <span class=\"fl-inline\">|R,L\\rangle=(|x\\rangle\\pm i|y\\rangle)/\\sqrt2</span>, conjugating the first gives <span class=\"fl-inline\">\\langle R|L\\rangle=[1+(-i)^2]/2=0</span>. Adding and subtracting the kets recovers the linear basis.</p><span class=\"fl-display\">|x\\rangle=\\frac{|R\\rangle+|L\\rangle}{\\sqrt2},\\quad |y\\rangle=\\frac{|R\\rangle-|L\\rangle}{i\\sqrt2}.</span>",
  "other": {
   "A": "<p>Sharing an x component does not prevent orthogonality because the y terms cancel with their phases.</p>",
   "B": "<p>Their inner product is basis invariant and does not vanish only at a special axis angle.</p>",
   "D": "<p>Opposite relative phases make them distinct orthogonal rays, not the same ray.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 7,
  "why": "<p>Choose <span class=\"fl-inline\">|x'\\rangle=\\cos\\theta|x\\rangle+\\sin\\theta|y\\rangle</span> and <span class=\"fl-inline\">|y'\\rangle=-\\sin\\theta|x\\rangle+\\cos\\theta|y\\rangle</span>. Substitution into the right-circular definition gives</p><span class=\"fl-display\">|R'\\rangle=e^{-i\\theta}|R\\rangle.</span><p>For a right-angle axis rotation the factor is <span class=\"fl-inline\">-i</span>. It cancels in the projector <span class=\"fl-inline\">|R'\\rangle\\langle R'|</span>, leaving the same ray.</p>",
  "other": {
   "A": "<p>An axis redefinition multiplies a pure helicity ket by phase and does not interchange helicities.</p>",
   "C": "<p>A unit phase preserves purity; it cannot create an unpolarized mixture.</p>",
   "D": "<p>The phase has unit magnitude, so every normalized probability remains normalized.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 7,
  "why": "<p>In strong production the total strangeness is conserved. For instance, the reaction <span class=\"fl-inline\">\\pi^-+p\\to K^0+\\Lambda^0</span> gives <span class=\"fl-inline\">0+0=(+1)+(-1)</span>. The charges also balance, <span class=\"fl-inline\">-1+1=0+0</span>. Weak kaon decays can change strangeness.</p>",
  "other": {
   "A": "<p>The specified final particles have zero total strangeness, the same as the initial system.</p>",
   "B": "<p>A photon carries zero strangeness. The accompanying hadron supplies the compensating value.</p>",
   "C": "<p>Conservation permits creation of particles with opposite strangeness as a pair.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 8,
  "why": "<p>A strong production reaction can tag <span class=\"fl-inline\">K^0</span> by its accompanying strangeness <span class=\"fl-inline\">-1</span> particle. Later, a flavor-sensitive interaction in matter can instead detect <span class=\"fl-inline\">\\bar K^0</span>. Weak mixing between preparation and analysis makes such conversion possible without any change in electric charge.</p>",
  "other": {
   "B": "<p>Both flavor states are electrically neutral, so electric-charge sign cannot distinguish them.</p>",
   "C": "<p>Neutral kaons leave no oppositely charged tracks; their matter reactions identify flavor.</p>",
   "D": "<p>Both flavors can feed common weak decay channels. A decay mode shared by both cannot uniquely identify the initial flavor.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 8,
  "why": "<p>In the flavor basis let <span class=\"fl-inline\">H_{\\rm eff}=A\\begin{pmatrix}1&amp;1\\\\1&amp;1\\end{pmatrix}</span> with <span class=\"fl-inline\">A\\ne0</span>. Direct action on the normalized combinations gives</p><span class=\"fl-display\">H_{\\rm eff}\\frac{\\binom11}{\\sqrt2}=2A\\frac{\\binom11}{\\sqrt2},\\quad H_{\\rm eff}\\frac{\\binom1{-1}}{\\sqrt2}=0.</span><p>A pure initial flavor contains both modes coherently. Their relative phase matters when recombining into a flavor amplitude.</p>",
  "other": {
   "A": "<p>The off-diagonal coupling mixes the two flavor kets, so neither flavor ket alone is an eigenstate.</p>",
   "C": "<p>Two identical unnormalized sums provide only one direction and cannot form an eigenbasis.</p>",
   "D": "<p>Distinct eigenmodes of this symmetric matrix are the orthogonal sum and difference, not an arbitrary overlapping pair.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 8,
  "why": "<p>For the affected eigenmode substitute the complex energy into the time factor.</p><span class=\"fl-display\">e^{-i(2A)t/\\hbar}=e^{-i(\\alpha-i\\beta)t}=e^{-i\\alpha t}e^{-\\beta t}.</span><p>When <span class=\"fl-inline\">\\beta&gt;0</span>, the survival probability of this mode is <span class=\"fl-inline\">e^{-2\\beta t}</span>. Its mean lifetime is therefore <span class=\"fl-inline\">1/(2\\beta)</span>.</p>",
  "other": {
   "A": "<p>The negative imaginary energy produces decay, so a positive exponential has the wrong sign.</p>",
   "B": "<p>This swaps the roles of alpha and beta: alpha controls phase and beta controls attenuation.</p>",
   "C": "<p>This is the probability decay factor; using it as an amplitude doubles the decay rate incorrectly.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 9,
  "why": "<p>Eliminating the decay products gives a generator for the surviving amplitudes. In the simplified model <span class=\"fl-inline\">H_{12}=H_{21}=A</span> can be complex, so the two entries need not be conjugate. For an initial <span class=\"fl-inline\">K^0</span> the retained probability is</p><span class=\"fl-display\">S(t)=P_K+P_{\\bar K}=\\frac{1+e^{-2\\beta t}}2.</span><p>The unconditional <span class=\"fl-inline\">\\bar K^0</span> probability is <span class=\"fl-inline\">P_{\\bar K}</span>, while its fraction among survivors is <span class=\"fl-inline\">P_{\\bar K}/S(t)</span>.</p>",
  "other": {
   "A": "<p>A closed-system Hamiltonian is Hermitian. Transition amplitudes still require complex conjugation when computing probabilities in the reduced model too.</p>",
   "C": "<p>Both neutral-kaon flavor kets have zero electric charge, so charge cannot explain non-Hermiticity.</p>",
   "D": "<p>The flavor basis is normalized; probability loss arises from omitted decay channels.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 9,
  "why": "<p>Let <span class=\"fl-inline\">f=e^{-(\\beta+i\\alpha)t}</span>. Starting in <span class=\"fl-inline\">K^0</span> gives antiparticle amplitude <span class=\"fl-inline\">(f-1)/2</span>, zero at <span class=\"fl-inline\">t=0</span>. For small positive time, <span class=\"fl-inline\">f-1\\simeq-(\\beta+i\\alpha)t</span>, so</p><span class=\"fl-display\">P_{\\bar K^0}(t)=\\frac{\\alpha^2+\\beta^2}{4}t^2+O(t^3).</span><p>The probability begins quadratically unless both rates vanish.</p>",
  "other": {
   "B": "<p>The freshly tagged flavor is orthogonal to the antiparticle flavor.</p>",
   "C": "<p>The equal weights are in the propagation basis. They interfere in the flavor basis.</p>",
   "D": "<p>The one-quarter value ignores exact cancellation between the two lifetime components at preparation.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 9,
  "why": "<p>A stationary column <span class=\"fl-inline\">v\\ne0</span> obeys <span class=\"fl-inline\">(H-EI)v=0</span>. The matrix must have a nontrivial null space, hence zero determinant. If a root repeats, solve for the full null space. For Hermitian <span class=\"fl-inline\">H</span> its dimension equals the root multiplicity.</p>",
  "other": {
   "A": "<p>State normalization is dimensionless and cannot equal an energy eigenvalue equation.</p>",
   "B": "<p>The stationary equation is a vector null-space condition with H minus EI, not H plus EI entry by entry.</p>",
   "C": "<p>Stationary energy is constant; assigning its time derivative the number one is dimensionally meaningless.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 10,
  "why": "<p>For <span class=\"fl-inline\">H|n\\rangle=E_n|n\\rangle</span> and <span class=\"fl-inline\">\\langle n|n\\rangle=1</span>, take the adjoint and use <span class=\"fl-inline\">H^\\dagger=H</span>.</p><span class=\"fl-display\">E_n=\\langle n|H|n\\rangle=\\langle n|H^\\dagger|n\\rangle=E_n^*.</span><p>Thus the imaginary part vanishes even if the eigenvector has complex components.</p>",
  "other": {
   "A": "<p>Hermitian matrices may have negative entries; positivity of every entry is neither required nor sufficient.</p>",
   "B": "<p>Hermitian eigenvectors can have complex components even though their eigenvalues are real.</p>",
   "D": "<p>A polynomial with real coefficients can still have complex roots; Hermiticity provides the stronger argument.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 10,
  "why": "<p>Within a degenerate eigenspace independent normalized solutions <span class=\"fl-inline\">u,v</span> may overlap. For instance, the first basis vector and <span class=\"fl-inline\">(1,1,0)^T/\\sqrt2</span> both have energy one for <span class=\"fl-inline\">\\operatorname{diag}(1,1,2)</span>. Gram-Schmidt gives</p><span class=\"fl-display\">v_\\perp=\\frac{v-u(u^\\dagger v)}{\\sqrt{1-|u^\\dagger v|^2}}.</span><p>In this example <span class=\"fl-inline\">v_\\perp=(0,1,0)^T</span>, still at energy one.</p>",
  "other": {
   "A": "<p>The Hamiltonian remains linear; degeneracy only enlarges the freedom to choose a basis in one eigenspace.</p>",
   "B": "<p>A degenerate eigenvalue has at least two independent eigenvectors by the stated premise.</p>",
   "D": "<p>Hermiticity keeps the shared eigenvalue real; degeneracy does not make it complex.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 10,
  "why": "<p>For axes separated by <span class=\"fl-inline\">\\theta</span>, linear photon polarization gives a matching-analyzer probability <span class=\"fl-inline\">\\cos^2\\theta</span>. A spin-up state tested along a tilted spin axis gives <span class=\"fl-inline\">\\cos^2(\\theta/2)</span>. At <span class=\"fl-inline\">90^\\circ</span> these are zero and one half respectively. The two-component representations have different rotation laws.</p>",
  "other": {
   "B": "<p>Sharing a two-dimensional state space does not make photons and material spinors the same particle.</p>",
   "C": "<p>There is no missing probability: fixed-momentum photons have exactly two physical transverse helicities.</p>",
   "D": "<p>This reverses the laws: polarization uses full angles, while a spinor uses half angles in amplitudes.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 11,
  "why": "<p>Multiplication by <span class=\"fl-inline\">|-z\\rangle=(0,1)^T</span> selects the second column of <span class=\"fl-inline\">\\sigma_y</span>.</p><span class=\"fl-display\">\\begin{pmatrix}0&amp;-i\\\\i&amp;0\\end{pmatrix}\\binom01=-i\\binom10.</span><p>The first column sends <span class=\"fl-inline\">|+z\\rangle</span> to <span class=\"fl-inline\">i|-z\\rangle</span>, so acting twice returns the input. The other four actions follow because <span class=\"fl-inline\">\\sigma_x</span> swaps the columns of the identity and <span class=\"fl-inline\">\\sigma_z</span> changes the sign of the second.</p>",
  "other": {
   "A": "<p>The upper-ket destination is right, but the phase sign is opposite to the second matrix column.</p>",
   "C": "<p>Sigma y flips the basis label, so the output cannot remain the lower ket.</p>",
   "D": "<p>This keeps the lower ket and merely changes its sign; sigma y instead maps it upward.</p>"
  }
 },
 "MCQ-27": {
  "answer": "D",
  "page": 11,
  "why": "<p>In cyclic order <span class=\"fl-inline\">\\sigma_x\\sigma_y=i\\sigma_z</span>, while <span class=\"fl-inline\">\\sigma_y\\sigma_x=-i\\sigma_z</span>. Subtracting gives</p><span class=\"fl-display\">[\\sigma_x,\\sigma_y]=i\\sigma_z-(-i\\sigma_z)=2i\\sigma_z.</span><p>For a physical example, rotate a <span class=\"fl-inline\">+z</span> Bloch vector through positive right angles about <span class=\"fl-inline\">x</span> then <span class=\"fl-inline\">y</span>. It ends along <span class=\"fl-inline\">-y</span>. Reversing the sequence ends along <span class=\"fl-inline\">+x</span>.</p>",
  "other": {
   "A": "<p>This is one cyclic product, not the difference of the two oppositely signed products.</p>",
   "B": "<p>The factor two is right, but the sign corresponds to reversing the commutator order.</p>",
   "C": "<p>A zero commutator would claim sigma x and sigma y commute, contrary to their products.</p>"
  }
 },
 "MCQ-28": {
  "answer": "A",
  "page": 11,
  "why": "<p>For Hermitian <span class=\"fl-inline\">H</span>, each coefficient <span class=\"fl-inline\">h_j=\\operatorname{tr}(\\sigma_jH)/2</span> is real because conjugation gives <span class=\"fl-inline\">\\operatorname{tr}(H\\sigma_j)/2</span>, the same trace by cyclicity. For example,</p><span class=\"fl-display\">\\begin{pmatrix}3&amp;2+i\\\\2-i&amp;1\\end{pmatrix}=2I+2\\sigma_x-\\sigma_y+\\sigma_z.</span><p>A nonreal off-diagonal entry can therefore arise from entirely real coefficients.</p>",
  "other": {
   "B": "<p>Hermitian matrices have real coefficients in this Hermitian basis, not imaginary ones.</p>",
   "C": "<p>The three Pauli coefficients are also real; Hermiticity does not privilege only the identity term.</p>",
   "D": "<p>Off-diagonal entries determine the sigma x and sigma y coefficients rather than making them undefined.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 11,
  "why": "<p>For every projector <span class=\"fl-inline\">P</span> the probability under a common identity offset is</p><span class=\"fl-display\">\\langle\\psi|e^{iE_0t/\\hbar}P e^{-iE_0t/\\hbar}|\\psi\\rangle=\\langle\\psi|P|\\psi\\rangle.</span><p>Here <span class=\"fl-inline\">\\psi</span> is the unshifted evolved state. A reference arm experiencing no offset would turn the added phase into a relative one, so that larger experiment would have a different Hamiltonian change.</p>",
  "other": {
   "A": "<p>The trace is unchanged, but so are all projective probabilities; this answer is too restrictive.</p>",
   "C": "<p>Global phase cancels in every measurement basis, not only in the energy basis.</p>",
   "D": "<p>The two evolutions differ only by a common phase, so observable comparisons do remain unchanged.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 12,
  "why": "<p>A real nonzero coefficient <span class=\"fl-inline\">b</span> of <span class=\"fl-inline\">\\sigma_y</span> gives <span class=\"fl-inline\">H_{12}=-ib</span> and <span class=\"fl-inline\">H_{21}=ib</span> when the <span class=\"fl-inline\">x</span> coefficient vanishes. They are conjugates of equal magnitude. Adding a field along <span class=\"fl-inline\">z</span> can change the diagonal entries without changing this pair.</p>",
  "other": {
   "B": "<p>A nonzero y field produces nonzero imaginary off-diagonal couplings.</p>",
   "C": "<p>The pair is imaginary with opposite signs, not equal real numbers.</p>",
   "D": "<p>Complex-conjugate entries have equal magnitudes, so a magnitude difference would violate Hermiticity.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 12,
  "why": "<p>Apply the operator to <span class=\"fl-inline\">|j\\rangle</span> and insert the identity in a fixed orthonormal basis.</p><span class=\"fl-display\">M|j\\rangle=\\sum_i|i\\rangle\\langle i|M|j\\rangle=\\sum_i M_{ij}|i\\rangle.</span><p>Thus varying <span class=\"fl-inline\">i</span> with <span class=\"fl-inline\">j</span> fixed lists the components of this image. For example, column 1 of <span class=\"fl-inline\">\\sigma_x</span> is <span class=\"fl-inline\">(0,1)^T</span> because the operator sends the first ket to the second.</p>",
  "other": {
   "B": "<p>Column entries are amplitudes of an operator image, not probabilities of all possible measurements.</p>",
   "C": "<p>A general column contains components of one transformed basis ket, not a repeated eigenvalue.</p>",
   "D": "<p>Complex conjugating a state is unrelated to the definition of an operator's matrix column.</p>"
  }
 },
 "MCQ-32": {
  "answer": "D",
  "page": 12,
  "why": "<p>Expand <span class=\"fl-inline\">|\\psi\\rangle=\\sum_j C_j|j\\rangle</span> in the fixed basis. On the left <span class=\"fl-inline\">\\langle k|\\dot\\psi\\rangle=\\dot C_k</span>. The right side includes all elements of row <span class=\"fl-inline\">k</span>.</p><span class=\"fl-display\">i\\hbar\\dot C_k=\\sum_j\\langle k|H|j\\rangle C_j=\\sum_j H_{kj}C_j.</span><p>In the <span class=\"fl-inline\">z</span> basis with <span class=\"fl-inline\">H=h\\sigma_x</span>, this gives <span class=\"fl-inline\">i\\hbar\\dot C_1=h C_2</span> even though <span class=\"fl-inline\">H_{11}=0</span>.</p>",
  "other": {
   "A": "<p>Keeping only Hkk discards every off-diagonal coupling into component k.</p>",
   "B": "<p>This nonlinear probability expression has neither the component Schrödinger form nor the correct units.</p>",
   "C": "<p>Projection yields an evolution equation for Ck; it does not assert that H annihilates the basis ket.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 13,
  "why": "<p>The Pauli products are <span class=\"fl-inline\">\\sigma_x\\sigma_y=i\\sigma_z</span> and <span class=\"fl-inline\">\\sigma_y\\sigma_x=-i\\sigma_z</span>. The two results differ by a minus sign. For one isolated output ket this overall sign preserves probabilities, while an interferometer can compare it to an unchanged reference arm.</p>",
  "other": {
   "A": "<p>The two matrices anticommute. Their commutator is nonzero.</p>",
   "C": "<p>The product of two unitary matrices preserves norm. The factor of two would violate that property.</p>",
   "D": "<p>Each matrix is invertible and their product has inverse <span class=\"fl-inline\">\\sigma_x\\sigma_y</span>.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 13,
  "why": "<p>Choose the energy axis as <span class=\"fl-inline\">z</span>. A perpendicular pure state has equal energy weights. The relative phase evolves at <span class=\"fl-inline\">\\Delta E/\\hbar</span>, so the transverse Bloch coordinates vary as a cosine and sine of this phase while the longitudinal component stays zero. Their radius is constant.</p>",
  "other": {
   "A": "<p>Unitary Bloch motion preserves the vector length; it is angular, not radial.</p>",
   "B": "<p>A perpendicular state contains both energy eigencomponents, whose changing relative phase moves the Bloch direction.</p>",
   "D": "<p>A constant Hamiltonian produces deterministic continuous precession, not random pole-to-pole jumps.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 13,
  "why": "<p>In the inversion-energy basis, <span class=\"fl-inline\">A\\sigma_z</span> gives diagonal entries <span class=\"fl-inline\">A,-A</span>. The field term <span class=\"fl-inline\">\\mu E\\sigma_x</span> gives both off-diagonal entries, so it couples the levels. In this basis the representative vector is <span class=\"fl-inline\">(\\mu E,0,A)</span>.</p>",
  "other": {
   "A": "<p>The A sigma z term is diagonal in the chosen inversion-energy basis and therefore does not mix it.</p>",
   "B": "<p>An identity shift changes only common phase and has no off-diagonal mixing matrix element.</p>",
   "D": "<p>Normalization is a constraint on states, not a term in the ammonia Hamiltonian.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 14,
  "why": "<p>The <span class=\"fl-inline\">x</span> projection has amplitude <span class=\"fl-inline\">\\cos\\theta</span>, so <span class=\"fl-inline\">P_x=|\\cos\\theta|^2</span>. At <span class=\"fl-inline\">30^\\circ</span> the probability is <span class=\"fl-inline\">3/4</span>. The rejected orthogonal weight is <span class=\"fl-inline\">\\sin^2\\theta=1/4</span>, giving unit total probability.</p>",
  "other": {
   "A": "<p>Cosine is the amplitude; a probability requires its absolute square.</p>",
   "C": "<p>The half-angle law belongs to spin-one-half analyzers, not linear photon polarization.</p>",
   "D": "<p>A constant one-half result applies to a circular state in a linear basis, not to arbitrary linear axes.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 14,
  "why": "<p>For <span class=\"fl-inline\">N</span> identical incident photons the mean transmitted count is <span class=\"fl-inline\">3N/4</span> and its standard deviation is <span class=\"fl-inline\">\\sqrt{3N}/4</span> for independent trials. The transmitted fraction therefore has standard deviation <span class=\"fl-inline\">\\sqrt3/(4\\sqrt N)</span>. For one million photons this is about <span class=\"fl-inline\">0.00043</span>, so the intensity ratio is very close to <span class=\"fl-inline\">3/4</span>.</p>",
  "other": {
   "A": "<p>The beam's energy fraction arises from many whole-photon outcomes, not from splitting each photon.</p>",
   "B": "<p>Malus's law retains its angle dependence in both the classical intensity and photon statistics.</p>",
   "C": "<p>The polarizer changes the number transmitted, not the energy carried by each monochromatic photon.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 14,
  "why": "<p>The coefficient of <span class=\"fl-inline\">|x\\rangle</span> in <span class=\"fl-inline\">|R\\rangle=(|x\\rangle+i|y\\rangle)/\\sqrt2</span> is <span class=\"fl-inline\">1/\\sqrt2</span>. Squaring gives <span class=\"fl-inline\">P_x=1/2</span>. The other amplitude <span class=\"fl-inline\">i/\\sqrt2</span> has the same modulus, so the <span class=\"fl-inline\">y</span> outcome accounts for the remaining half.</p>",
  "other": {
   "B": "<p>Unit x probability would describe x-linear polarization, whereas right circular has equal x and y weights.</p>",
   "C": "<p>The right-circular ket has a nonzero x coefficient of magnitude one over square root of two.</p>",
   "D": "<p>One quarter comes from squaring one-half; the actual x amplitude magnitude is one over square root of two.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 15,
  "why": "<p>Adding the two normalized helicities gives <span class=\"fl-inline\">\\sqrt2|x\\rangle</span> and subtracting gives <span class=\"fl-inline\">i\\sqrt2|y\\rangle</span>. Thus each transverse linear polarization is in their span. In particular,</p><span class=\"fl-display\">|R\\rangle\\langle R|+|L\\rangle\\langle L|=I_{\\perp}.</span><p>This identity acts on the physical polarization space at fixed momentum.</p>",
  "other": {
   "A": "<p>Circular polarization is a valid single-photon basis, not merely a classical description.</p>",
   "B": "<p>Fixed-momentum photons have only two physical transverse states, so no longitudinal ket is required.</p>",
   "C": "<p>One photon already has the two-dimensional polarization space spanned by these helicity kets.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 15,
  "why": "<p>For <span class=\"fl-inline\">|x'\\rangle=\\cos\\theta|x\\rangle+\\sin\\theta|y\\rangle</span>, the associated circular basis kets transform as <span class=\"fl-inline\">|R'\\rangle=e^{-i\\theta}|R\\rangle</span> and <span class=\"fl-inline\">|L'\\rangle=e^{i\\theta}|L\\rangle</span>. The same physical <span class=\"fl-inline\">x</span> polarization has the inverse coordinate phases,</p><span class=\"fl-display\">|x\\rangle=\\frac{e^{i\\theta}|R'\\rangle+e^{-i\\theta}|L'\\rangle}{\\sqrt2}.</span><p>At <span class=\"fl-inline\">\\theta=\\pi/2</span> it is <span class=\"fl-inline\">-|y'\\rangle</span>. A passive relabeling leaves all predictions for a fixed physical analyzer unchanged.</p>",
  "other": {
   "A": "<p>Each helicity's phase is global alone, but their difference changes interference rather than becoming a probability.</p>",
   "B": "<p>Rotating transverse coordinates cannot create a forbidden longitudinal photon mode.</p>",
   "D": "<p>Opposite unit phases preserve the total norm of the coherent superposition.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 15,
  "why": "<p>For <span class=\"fl-inline\">K^0\\to\\pi^++\\pi^-</span> the electric charge balances as <span class=\"fl-inline\">0=(+1)+(-1)</span>. Strangeness changes from <span class=\"fl-inline\">+1</span> to zero. A strong or electromagnetic decay would conserve it, leaving the weak interaction as the allowed route.</p>",
  "other": {
   "B": "<p>Neutral-kaon decay to a positive and negative pion conserves total electric charge.</p>",
   "C": "<p>Pions have baryon number zero, so baryon classification does not explain the forbidden strong decay.</p>",
   "D": "<p>The kaon has ample rest energy; the relevant selection rule is the strangeness change.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 16,
  "why": "<p>The initial strangeness is zero. If the only other strange particle is <span class=\"fl-inline\">\\Lambda^0</span> with <span class=\"fl-inline\">S=-1</span>, the neutral kaon must carry <span class=\"fl-inline\">S=+1</span>. This tags <span class=\"fl-inline\">K^0</span> at production. A later flavor measurement can find <span class=\"fl-inline\">\\bar K^0</span> because weak mixing acts during transit.</p>",
  "other": {
   "A": "<p>Lambda and anti-kaon would have total strangeness minus two, not the initial value zero.</p>",
   "B": "<p>Associated strong production prepares a definite correlated flavor tag, not an incoherent neutral-kaon mixture.</p>",
   "D": "<p>Neutral-kaon associated production is allowed when the companion particle balances strangeness.</p>"
  }
 },
 "MCQ-43": {
  "answer": "C",
  "page": 16,
  "why": "<p>Adding the normalized definitions of <span class=\"fl-inline\">K_1</span> and <span class=\"fl-inline\">K_2</span> cancels the antiparticle terms and gives</p><span class=\"fl-display\">|K^0\\rangle=\\frac{|K_1\\rangle+|K_2\\rangle}{\\sqrt2}.</span><p>With this coherent sum the initial antiparticle probability is zero. An equal mixture would give <span class=\"fl-inline\">1/2</span> because each propagation eigenstate separately carries that flavor weight.</p>",
  "other": {
   "A": "<p>Inverting the basis relation shows K zero contains both K1 and K2 with equal amplitudes.</p>",
   "B": "<p>K zero is not the difference eigenstate alone; it needs the sum eigenstate as well.</p>",
   "D": "<p>Replacing the coherent superposition by a mixture removes the relative phase that later produces flavor oscillation.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 16,
  "why": "<p>Multiply the amplitude by its conjugate. The oscillatory factors cancel but the two attenuations multiply.</p><span class=\"fl-display\">S(t)=|e^{-i\\alpha t}e^{-\\beta t}|^2=e^{-2\\beta t}.</span><p>For <span class=\"fl-inline\">\\beta&gt;0</span> the mean lifetime is <span class=\"fl-inline\">\\int_0^\\infty S(t)\\,dt=1/(2\\beta)</span>. After that time the survival fraction is <span class=\"fl-inline\">e^{-1}</span>.</p>",
  "other": {
   "A": "<p>Survival is the squared amplitude, so the exponent must be minus two beta t.</p>",
   "C": "<p>Positive two beta t would make a decaying component grow without bound.</p>",
   "D": "<p>The alpha phase cancels on squaring one eigencomponent, while beta determines its survival.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 16,
  "why": "<p>The two retained kaon probabilities sum to <span class=\"fl-inline\">S(t)\\le1</span>. Adding all product channels gives <span class=\"fl-inline\">S+P_{\\rm decay}=1</span> for the normalized full state. If <span class=\"fl-inline\">S=0.6</span> and <span class=\"fl-inline\">P_{\\bar K}=0.15</span>, the conditional antiparticle fraction is <span class=\"fl-inline\">0.15/0.6=0.25</span>. The other <span class=\"fl-inline\">0.4</span> of the original sample has decayed.</p>",
  "other": {
   "A": "<p>Renormalizing survivors gives a conditional distribution and hides, rather than restores, decay probability.</p>",
   "B": "<p>Negative beta would amplify the retained state and contradict the observed loss.</p>",
   "C": "<p>Removing the imaginary part erases decay from the model instead of accounting for its products.</p>"
  }
 },
 "MCQ-46": {
  "answer": "C",
  "page": 17,
  "why": "<p>For an initial <span class=\"fl-inline\">K^0</span>, the two propagation phases are <span class=\"fl-inline\">e^{-i\\alpha t}</span> and one. The converted probability is</p><span class=\"fl-display\">P_{\\bar K^0}=\\tfrac14|e^{-i\\alpha t}-1|^2=\\sin^2(\\alpha t/2).</span><p>It begins as <span class=\"fl-inline\">\\alpha^2t^2/4</span> and reaches one at <span class=\"fl-inline\">t=\\pi/|\\alpha|</span> in this ideal lossless case.</p>",
  "other": {
   "A": "<p>Setting beta to zero removes attenuation rather than producing exponential growth.</p>",
   "B": "<p>Alpha still supplies a relative phase, so the flavor probabilities continue to vary in time.</p>",
   "D": "<p>Unitary two-state conversion oscillates and reverses; it is not immediate or permanent.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 17,
  "why": "<p>Insert the root into <span class=\"fl-inline\">(H-EI)a=0</span> and solve for nonzero columns. Divide each by its norm. For a repeated Hermitian root, keep every independent direction of the null space and orthonormalize them so the stationary basis is complete.</p>",
  "other": {
   "A": "<p>A probability is dimensionless and cannot replace the eigenvector associated with an energy root.</p>",
   "B": "<p>The given Hamiltonian is retained; one solves its null space rather than inventing a new generator.</p>",
   "D": "<p>The trace constrains the sum of eigenvalues but does not determine the state components.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 17,
  "why": "<p>Evaluate <span class=\"fl-inline\">\\langle m|H|n\\rangle</span> by acting first to the right and then to the left. Hermiticity and the real eigenvalues yield</p><span class=\"fl-display\">(E_n-E_m)\\langle m|n\\rangle=0.</span><p>For unequal energies the first factor cannot vanish, so the eigenstates are orthogonal.</p>",
  "other": {
   "A": "<p>Distinct-energy eigenstates of a Hermitian operator are orthogonal and therefore cannot be identical.</p>",
   "C": "<p>Orthogonality follows without any requirement that the two energy values average to zero.</p>",
   "D": "<p>Each eigenstate can and should be normalized; unequal energies impose an overlap condition, not a norm failure.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 18,
  "why": "<p>Suppose <span class=\"fl-inline\">Hu=Eu</span> and <span class=\"fl-inline\">Hv=Ev</span> with <span class=\"fl-inline\">u</span> normalized and <span class=\"fl-inline\">v</span> independent. Set <span class=\"fl-inline\">w=v-u\\langle u|v\\rangle</span>. Then <span class=\"fl-inline\">\\langle u|w\\rangle=0</span> and <span class=\"fl-inline\">Hw=Ew</span> by linearity. Normalize <span class=\"fl-inline\">w</span> and repeat. A commuting Hermitian observable can also select orthogonal directions within the space.</p>",
  "other": {
   "A": "<p>Changing Hamiltonian entries changes the physical problem rather than choosing a basis within its eigenspace.</p>",
   "B": "<p>Discarding an independent vector loses completeness in the degenerate subspace.</p>",
   "D": "<p>Infinite norms are not acceptable states and do nothing to make vectors orthogonal.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 18,
  "why": "<p>With the input axis along <span class=\"fl-inline\">x</span>, projecting onto a linear polarization at angle <span class=\"fl-inline\">\\theta</span> gives amplitude <span class=\"fl-inline\">\\cos\\theta</span>. At <span class=\"fl-inline\">60^\\circ</span> this is <span class=\"fl-inline\">1/2</span>, giving probability <span class=\"fl-inline\">1/4</span>. A spin-up analyzer rotated by the same angle would give <span class=\"fl-inline\">\\cos^2(30^\\circ)=3/4</span>.</p>",
  "other": {
   "B": "<p>Half angles occur in spin-one-half rotation amplitudes, not in Malus's linear-polarizer amplitude.</p>",
   "C": "<p>Doubling the geometric angle would give the wrong periodicity for vector polarization.</p>",
   "D": "<p>The projection of two transverse axes necessarily depends on their geometric angle.</p>"
  }
 },
 "FRQ-01": {
  "page": 19,
  "why": "<p><b>(a)</b> The mean of the diagonal entries is <span class=\"fl-inline\">h_0</span> and their half-difference is <span class=\"fl-inline\">h_z</span>. The upper-right entry is <span class=\"fl-inline\">h_x-ih_y</span>. Reading its real part and the negative of its imaginary part gives</p><span class=\"fl-display\">(h_0,h_x,h_y,h_z)=(1,1,2,2)\\,\\mathrm{eV}.</span><p>All four coefficients are real as required by Hermiticity.</p><p><b>(b)</b> Combine the identity and Pauli matrices explicitly.</p><span class=\"fl-display\">H=\\begin{pmatrix}h_0+h_z&amp;h_x-ih_y\\\\h_x+ih_y&amp;h_0-h_z\\end{pmatrix}</span><span class=\"fl-display\">=\\begin{pmatrix}3&amp;1-2i\\\\1+2i&amp;-1\\end{pmatrix}\\,\\mathrm{eV}.</span><p><b>(c)</b> Since <span class=\"fl-inline\">(\\mathbf h\\cdot\\boldsymbol\\sigma)^2=|\\mathbf h|^2 I</span>, the traceless part has opposite eigenvalues of magnitude <span class=\"fl-inline\">\\sqrt{1+4+4}=3\\,\\mathrm{eV}</span>. Thus</p><span class=\"fl-display\">E_\\pm=(1\\pm3)\\,\\mathrm{eV}=\\begin{cases}4\\,\\mathrm{eV},\\\\-2\\,\\mathrm{eV}.\\end{cases}</span><p>Their sum is the trace <span class=\"fl-inline\">2\\,\\mathrm{eV}</span>.</p><p><b>(d)</b> Use <span class=\"fl-inline\">U=\\operatorname{diag}(1,e^{i\\pi/3})</span>. Right multiplication in <span class=\"fl-inline\">H'=U^\\dagger H U</span> phases column 2 and left multiplication gives the conjugate on row 2.</p><span class=\"fl-display\">H'_{12}=e^{i\\pi/3}(1-2i)\\,\\mathrm{eV},\\quad H'_{21}=(H'_{12})^*.</span><p>Only the transverse components of <span class=\"fl-inline\">\\mathbf h</span> rotate. The trace, determinant, eigenvalues and consistently transformed transition probabilities are invariant.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Calculate the diagonal average and half-difference. Extract both transverse coefficients with the correct sign. Give real values and energy units.</li><li><b>Part (b), 3 points.</b> Reconstruct the two diagonal entries. Recover the upper coupling. Check the conjugate lower coupling.</li><li><b>Part (c), 3 points.</b> Apply the square identity. Evaluate the magnitude. Restore the common offset.</li><li><b>Part (d), 3 points.</b> Form the similarity transformation. Give both off-diagonal elements. Identify four unchanged quantities.</li></ul><h4>Alternative approach</h4><p>Solving the ordinary characteristic polynomial earns full credit if the same two energies and unit checks are shown.</p><h4>Common errors</h4><p>Typical errors are using the upper off-diagonal imaginary part with the wrong sign, omitting electron-volts from the coefficients, or treating a basis rephasing as a changed experiment.</p>"
 },
 "FRQ-02": {
  "page": 20,
  "why": "<p><b>(a)</b> For <i>|+z</i>⟩, <i>X</i> first gives <i>|-z</i>⟩ and then <i>Y|-z</i>⟩<i>=-i|+z</i>⟩. For <i>|-z</i>⟩, <i>X</i> gives <i>|+z</i>⟩ and <i>Y|+z</i>⟩<i>=i|-z</i>⟩. Thus sequence A is <i>YX=-iZ</i>, including its action on both columns.</p><p><b>(b)</b> Sequence B gives <i>XY|+z</i>⟩<i>=i|+z</i>⟩ and <i>XY|-z</i>⟩<i>=-i|-z</i>⟩, so <i>XY=iZ=-YX</i>. The isolated output rays for a z eigenstate differ only by a global sign, but that sign becomes relative phase when a coherent reference arm is retained.</p><p><b>(c)</b> Take the difference and sum of the products already computed.</p><span class=\"fl-display\">[X,Y]=iZ-(-iZ)=2iZ,\\quad\\{X,Y\\}=iZ+(-iZ)=0.</span><p>The first result measures order dependence. The second says that the two distinct Pauli matrices anticommute.</p><p><b>(d)</b> Both arms return the same <span class=\"fl-inline\">+z</span> ket with different scalar coefficients. The reference contributes <span class=\"fl-inline\">i</span>, sequence A contributes <span class=\"fl-inline\">-i</span> and sequence B contributes <span class=\"fl-inline\">i</span>. The bright-port probabilities are</p><span class=\"fl-display\">P_A=\\left|\\frac{i-i}2\\right|^2=0,\\qquad P_B=\\left|\\frac{i+i}2\\right|^2=1.</span><p>The reference makes the otherwise global sign into an observable path-relative phase.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Act with <span class=\"fl-inline\">X</span> first. Find the output for <span class=\"fl-inline\">+z</span>. Find the output for <span class=\"fl-inline\">-z</span> and identify <span class=\"fl-inline\">YX</span>.</li><li><b>Part (b), 3 points.</b> Compute <span class=\"fl-inline\">XY|+z\\rangle</span>. Compute <span class=\"fl-inline\">XY|-z\\rangle</span>. Compare the two ordered products.</li><li><b>Part (c), 3 points.</b> Use both product signs. Compute the commutator. Compute the anticommutator.</li><li><b>Part (d), 3 points.</b> Use the stated reference and beam-splitter factor. Compute the destructive output. Compute the constructive output.</li></ul><h4>Alternative approach</h4><p>A direct two-by-two matrix multiplication is equivalent to the basis-ket calculation.</p><h4>Common errors</h4><p>Common errors are reading products left to right, confusing a global sign in one isolated arm with a relative interferometric phase, or forgetting the factor of two in the commutator.</p>"
 },
 "FRQ-03": {
  "page": 20,
  "why": "<p><b>(a)</b> Expand the Pauli dot product using <span class=\"fl-inline\">B_x\\mp iB_y=B\\sin\\theta\\,e^{\\mp i\\phi}</span>.</p><span class=\"fl-display\">H=-\\mu B\\begin{pmatrix}\\cos\\theta&amp;e^{-i\\phi}\\sin\\theta\\\\e^{i\\phi}\\sin\\theta&amp;-\\cos\\theta\\end{pmatrix}.</span><p>The diagonal entries are real and the transverse terms are conjugates. Thus <span class=\"fl-inline\">H=H^\\dagger</span> and every entry has energy units.</p><p><b>(b)</b> Since <i>(</i> <b><i>n</i></b> <i>·</i> <b><i>σ</i></b> <i>)<sup>2</sup>=I</i>, that operator has eigenvalues <i>s=±1</i>. The Hamiltonian energies are therefore <i>E<sub>s</sub>=-μ Bs</i>: <i>|</i> <b><i>n</i></b> <i>,+</i>⟩ has energy <i>-μ B</i>, and the orthogonal <i>|</i> <b><i>n</i></b> <i>,-</i>⟩ has energy <i>+μ B</i>. The gap is <i>2μ B</i>.</p><p><b>(c)</b> Write <span class=\"fl-inline\">c=\\cos(\\theta/2)</span>, <span class=\"fl-inline\">s=\\sin(\\theta/2)</span>. One normalized and mutually orthogonal pair is</p><span class=\"fl-display\">|\\mathbf n,+\\rangle=\\binom{c}{e^{i\\phi}s},\\quad|\\mathbf n,-\\rangle=\\binom{-e^{-i\\phi}s}{c}.</span><p>In the first column the upper row of the direction matrix gives <span class=\"fl-inline\">c\\cos\\theta+s\\sin\\theta=c</span>. The lower row gives <span class=\"fl-inline\">e^{i\\phi}(c\\sin\\theta-s\\cos\\theta)=e^{i\\phi}s</span>. Its orthogonal partner has the remaining eigenvalue.</p><p><b>(d)</b> Field reversal sends <b><i>n</i></b> to <i>-</i> <b><i>n</i></b> and changes <i>H</i> to <i>-H</i>. The unordered spectrum remains <i>{-μ B,+μ B}</i> and the gap magnitude is unchanged, but the laboratory ray that was aligned with the old field becomes antialigned with the new field. Thus the energy labels attached to fixed rays interchange.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Assign both diagonal entries. Obtain both transverse phases. Verify Hermiticity.</li><li><b>Part (b), 3 points.</b> Square the direction operator. Give both energy signs. Assign the aligned state and gap.</li><li><b>Part (c), 3 points.</b> Give the aligned spinor. Construct its normalized partner. Verify the energy assignment.</li><li><b>Part (d), 3 points.</b> Reverse the Hamiltonian. Exchange the energy labels of fixed rays. Preserve the unordered spectrum and gap.</li></ul><h4>Alternative approach</h4><p>An equivalent eigenket phase convention is correct when both components and labels are used consistently.</p><h4>Common errors</h4><p>Typical mistakes are giving identical complex off-diagonal entries, assigning the lower energy to the wrong field alignment, or using full angles instead of spinor half-angles.</p>"
 },
 "FRQ-04": {
  "page": 21,
  "why": "<p><b>(a)</b> Multiply <span class=\"fl-inline\">i\\hbar\\dot C_i=\\sum_jH_{ij}C_j</span> by <span class=\"fl-inline\">|i\\rangle</span> and sum over <span class=\"fl-inline\">i</span>. The fixed kets have zero time derivative, so the left side becomes <span class=\"fl-inline\">i\\hbar|\\dot\\psi\\rangle</span>. The right side is</p><span class=\"fl-display\">\\sum_{i,j}|i\\rangle\\langle i|H|j\\rangle C_j=IH|\\psi\\rangle.</span><p>The completeness relation therefore yields <span class=\"fl-inline\">i\\hbar|\\dot\\psi\\rangle=H|\\psi\\rangle</span>.</p><p><b>(b)</b> Project the ket equation on <span class=\"fl-inline\">\\langle k|</span>. Since <span class=\"fl-inline\">\\partial_t\\langle k|=0</span> the left side is <span class=\"fl-inline\">i\\hbar\\dot C_k</span>. Expand the ket on the right to obtain</p><span class=\"fl-display\">i\\hbar\\dot C_k=\\sum_j\\langle k|H|j\\rangle C_j=\\sum_j H_{kj}C_j.</span><p>The projected equation retains every coupling into row <span class=\"fl-inline\">k</span>.</p><p><b>(c)</b> Insert <span class=\"fl-inline\">|\\psi\\rangle=WC</span> in the ket equation. Differentiating both factors gives <span class=\"fl-inline\">i\\hbar(\\dot WC+W\\dot C)=HWC</span>. Multiply by <span class=\"fl-inline\">W^\\dagger</span> and rearrange.</p><span class=\"fl-display\">i\\hbar\\dot C=H_{\\rm mov}C,\\qquad H_{\\rm mov}=W^\\dagger H W-i\\hbar W^\\dagger\\dot W.</span><p>Differentiating <span class=\"fl-inline\">W^\\dagger W=I</span> shows that <span class=\"fl-inline\">W^\\dagger\\dot W</span> is anti-Hermitian. Multiplication by <span class=\"fl-inline\">-i\\hbar</span> makes the added operator Hermitian, as is <span class=\"fl-inline\">W^\\dagger HW</span>.</p><p><b>(d)</b> The supplied <span class=\"fl-inline\">W</span> gives <span class=\"fl-inline\">W^\\dagger\\dot W=-i\\omega\\sigma_z/2</span>. Because <span class=\"fl-inline\">H=0</span> the two factors of <span class=\"fl-inline\">-i</span> give a minus sign,</p><span class=\"fl-display\">H_{\\rm mov}=-\\frac{\\hbar\\omega}2\\sigma_z,\\qquad C(t)=e^{i\\omega t\\sigma_z/2}C(0).</span><p>The changing components exactly cancel the moving basis in <span class=\"fl-inline\">W(t)C(t)=C(0)</span>. A fixed physical detector has unchanged probabilities when represented in the same coordinates.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Multiply and sum the component equations. Differentiate using fixed basis vectors. Use completeness to obtain the abstract equation.</li><li><b>Part (b), 3 points.</b> Form the projected derivative. Insert the ket expansion. Preserve the correct row order.</li><li><b>Part (c), 3 points.</b> Differentiate the moving basis. Obtain the signed extra term. Establish Hermiticity from unitarity.</li><li><b>Part (d), 3 points.</b> Calculate the basis derivative. Solve the rotating component equation. Show cancellation in the physical ket.</li></ul><h4>Alternative approach</h4><p>Starting from <span class=\"fl-inline\">C=W^\\dagger|\\psi\\rangle</span> gives the same result upon using <span class=\"fl-inline\">\\dot W^\\dagger W=-W^\\dagger\\dot W</span>.</p><h4>Common errors</h4><p>Dropping <span class=\"fl-inline\">\\dot W</span> treats the moving kets as fixed. Using the generator of <span class=\"fl-inline\">W</span> directly for the components reverses their phase evolution.</p>"
 },
 "FRQ-05": {
  "page": 22,
  "why": "<p><b>(a)</b> Write the input column as <span class=\"fl-inline\">(a,b)^T=(\\sqrt3,i)^T/2</span>. The <span class=\"fl-inline\">x</span> operation interchanges the two entries. For <span class=\"fl-inline\">y</span> the swapped entries also gain <span class=\"fl-inline\">-i</span> and <span class=\"fl-inline\">+i</span>. The <span class=\"fl-inline\">z</span> operation reverses the lower sign.</p><span class=\"fl-display\">\\sigma_x\\psi=\\tfrac12\\binom{i}{\\sqrt3},\\quad\\sigma_y\\psi=\\tfrac12\\binom1{i\\sqrt3},\\quad\\sigma_z\\psi=\\tfrac12\\binom{\\sqrt3}{-i}.</span><p><b>(b)</b> Since <span class=\"fl-inline\">\\sigma_x\\sigma_y=i\\sigma_z</span> and <span class=\"fl-inline\">\\sigma_y\\sigma_x=-i\\sigma_z</span>,</p><span class=\"fl-display\">\\sigma_x\\sigma_y\\psi=\\tfrac12\\binom{i\\sqrt3}1,\\quad\\sigma_y\\sigma_x\\psi=-\\tfrac12\\binom{i\\sqrt3}1.</span><p>Both output columns have unit norm. Their signs record the order of multiplication.</p><p><b>(c)</b> Inserting the conjugate row gives <span class=\"fl-inline\">a^*b=i\\sqrt3/4</span> and the real expectation vector</p><span class=\"fl-display\">\\begin{aligned}\\mathbf s&amp;=(2\\operatorname{Re}a^*b,2\\operatorname{Im}a^*b,|a|^2-|b|^2)\\\\&amp;=(0,\\sqrt3/2,1/2).\\end{aligned}</span><p><b>(d)</b> The squared ket norm is <span class=\"fl-inline\">3/4+1/4=1</span>. The Bloch vector also has unit length since <span class=\"fl-inline\">0^2+(\\sqrt3/2)^2+(1/2)^2=1</span>. Its <span class=\"fl-inline\">z</span> component gives <span class=\"fl-inline\">\\theta=\\arccos(1/2)=\\pi/3</span>. Positive <span class=\"fl-inline\">y</span> with zero <span class=\"fl-inline\">x</span> gives <span class=\"fl-inline\">\\phi=\\pi/2</span>, reproducing the original relative phase.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Compute the <span class=\"fl-inline\">x</span> action. Include the two <span class=\"fl-inline\">y</span> phases. Compute the <span class=\"fl-inline\">z</span> action.</li><li><b>Part (b), 3 points.</b> Apply the cyclic rule. Evaluate the first column result. Reverse the product correctly.</li><li><b>Part (c), 3 points.</b> Calculate the transverse product. Extract both transverse means. Subtract the two populations.</li><li><b>Part (d), 3 points.</b> Verify normalization. Check Bloch length. Resolve both angles with their quadrant.</li></ul><h4>Alternative approach</h4><p>Computing expectations through explicit matrix multiplication is fully equivalent to the amplitude formulas.</p><h4>Common errors</h4><p>Common mistakes include omitting the complex conjugate on a, using the wrong sign for sigma y, or confusing unit ket norm with each Pauli expectation having unit magnitude.</p>"
 },
 "FRQ-06": {
  "page": 23,
  "why": "<p><b>(a)</b> The identity has zero off-diagonal entry. To first order the transfer amplitude is therefore <span class=\"fl-inline\">-ig\\delta t/\\hbar</span>. Squaring yields</p><span class=\"fl-display\">P_{2\\leftarrow1}\\simeq\\frac{g^2\\delta t^2}{\\hbar^2}.</span><p>The probability is dimensionless and begins at second order in time.</p><p><b>(b)</b> With <span class=\"fl-inline\">s=\\delta t/\\hbar</span> and <span class=\"fl-inline\">H^\\dagger=H</span>, the product for this truncated step is</p><span class=\"fl-display\">(I+isH)(I-isH)=I+s^2H^2.</span><p>Here <span class=\"fl-inline\">H^2=(\\Delta^2+g^2)I</span>. The norm is preserved through first order, with a positive second-order error for a nonzero generator.</p><p><b>(c)</b> Set <span class=\"fl-inline\">D=\\sqrt{\\Delta^2+g^2}</span> in energy units. Even and odd powers in the exponential give</p><span class=\"fl-display\">U(t)=\\cos(Dt/\\hbar)I-i\\sin(Dt/\\hbar)\\frac{H}{D}.</span><p>The square of <span class=\"fl-inline\">H/D</span> is <span class=\"fl-inline\">I</span>, so the product with its adjoint is exactly <span class=\"fl-inline\">I</span>. For <span class=\"fl-inline\">D=0</span> the propagator is the identity by continuity.</p><p><b>(d)</b> Differentiate <span class=\"fl-inline\">N=\\langle\\psi|\\psi\\rangle</span> using the effective equation and its adjoint.</p><span class=\"fl-display\">\\dot N=\\frac{i}{\\hbar}\\langle\\psi|(H_{\\rm eff}^\\dagger-H_{\\rm eff})|\\psi\\rangle</span><span class=\"fl-display\">=-\\Gamma |C_2|^2.</span><p>Only occupancy of the lossy second state contributes to the instantaneous probability flow into omitted channels.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the off-diagonal coupling. Obtain the signed amplitude. Square it to leading order.</li><li><b>Part (b), 3 points.</b> Form the adjoint. Cancel the linear terms. Identify the error order and coefficient.</li><li><b>Part (c), 3 points.</b> Define the energy scale. Derive the exact propagator. Check unitarity or the zero-generator limit.</li><li><b>Part (d), 3 points.</b> Differentiate both factors. Evaluate the anti-Hermitian part. Relate the sign and rate to the second population.</li></ul><h4>Alternative approach</h4><p>Exponentiating the eigenvalues <span class=\"fl-inline\">\\pm D</span> and projecting back gives the same closed propagator.</p><h4>Common errors</h4><p>Typical errors are treating a first-order amplitude as a first-order probability, demanding exact unitarity from a truncated Taylor polynomial, or renormalizing away the open-system loss.</p>"
 },
 "FRQ-07": {
  "page": 24,
  "why": "<p><b>(a)</b> Set <span class=\"fl-inline\">Y=R_y(\\pi/2)</span> and <span class=\"fl-inline\">Z=R_z(\\pi)</span>. The half-angle prescription gives</p><span class=\"fl-display\">Y=\\frac1{\\sqrt2}\\begin{pmatrix}1&amp;-1\\\\1&amp;1\\end{pmatrix},\\quad Z=\\begin{pmatrix}-i&amp;0\\\\0&amp;i\\end{pmatrix}.</span><p>The first run acts by <span class=\"fl-inline\">ZY</span> because the rightmost map acts on the input.</p><p><b>(b)</b> The first column of <span class=\"fl-inline\">Y</span> is <span class=\"fl-inline\">|+x\\rangle</span>. Applying <span class=\"fl-inline\">Z</span> to this column gives</p><span class=\"fl-display\">ZY|+z\\rangle=\\frac{-i}{\\sqrt2}\\binom1{-1}=-i|-x\\rangle.</span><p>The phase <span class=\"fl-inline\">-i</span> is global.</p><p><b>(c)</b> Projection onto the x basis gives <i>P(+x)=0</i> and <i>P(-x)=1</i>. Projection onto either z ket has amplitude magnitude <i>1/√(2)</i>, so <i>P(+z)=P(-z)=1/2</i>. Both analyzer distributions normalize independently, and the second distribution reflects the transverse final Bloch direction.</p><p><b>(d)</b> In reversed order, <i>R<sub>z</sub>(π)|+z</i>⟩<i>=-i|+z</i>⟩, followed by the y pulse, so the final ket is <i>-i|+x</i>⟩. Consequently <i>P(+x)=1</i> and <i>P(-x)=0</i>, exactly opposite to the first run. Nonparallel rotations do not commute, even though each pulse separately preserves norm.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Write the quarter-turn matrix. Write the half-turn matrix. Order the two operations.</li><li><b>Part (b), 3 points.</b> Apply the first pulse. Apply the second pulse. Identify the final ray and phase.</li><li><b>Part (c), 3 points.</b> Give both <span class=\"fl-inline\">x</span> probabilities. Give both <span class=\"fl-inline\">z</span> probabilities. Normalize each distribution independently.</li><li><b>Part (d), 3 points.</b> Apply the reversed product. Predict the new <span class=\"fl-inline\">x</span> counts. Explain the order dependence.</li></ul><h4>Alternative approach</h4><p>A Bloch-sphere rotation solution is acceptable if it reproduces the same rays and explicitly respects chronological order.</p><h4>Common errors</h4><p>Common errors are using full angles in the spinor exponential, putting the first pulse on the left, or treating the final global factor minus i as an analyzer-dependent phase.</p>"
 },
 "FRQ-08": {
  "page": 25,
  "why": "<p><b>(a)</b> The selected inversion-energy pair defines the representative z axis, while electric-field mixing defines the representative x axis. These are coordinates in a two-state space, not literal laboratory directions of the molecule. The term <i>E<sub>0</sub>I</i> shifts both energies equally and gives only a global phase in isolated doublet probabilities.</p><p><b>(b)</b> The effective direction is <span class=\"fl-inline\">(\\sin\\theta_s,0,\\cos\\theta_s)</span> since <span class=\"fl-inline\">\\sin\\theta_s=\\mu E_s/\\Omega_s</span> and <span class=\"fl-inline\">\\cos\\theta_s=A/\\Omega_s</span>. The energies are <span class=\"fl-inline\">E_0\\pm\\Omega_s</span>. Using <span class=\"fl-inline\">c=\\cos(\\theta_s/2)</span> and <span class=\"fl-inline\">s=\\sin(\\theta_s/2)</span>, the corresponding unit columns are</p><span class=\"fl-display\">|+s\\rangle=\\binom cs,\\qquad|-s\\rangle=\\binom{-s}c.</span><p><b>(c)</b> The gap gives <span class=\"fl-inline\">\\omega_{\\rm res}=2\\Omega_s/\\hbar</span>. In the static eigenbasis</p><span class=\"fl-display\">\\sigma_x=\\sin\\theta_s\\,\\sigma'_z+\\cos\\theta_s\\,\\sigma'_x.</span><p>The off-diagonal drive has peak coefficient <span class=\"fl-inline\">\\mu\\,\\delta E\\cos\\theta_s</span>, half of which multiplies each rotating exponential. The longitudinal term modulates the energy difference.</p><p><b>(d)</b> At zero bias the field-free basis is already diagonal and the drive is fully transverse. For <span class=\"fl-inline\">|\\mu E_s|\\gg A</span> the axis approaches the positive or negative representative <span class=\"fl-inline\">x</span> direction, so the transverse fraction <span class=\"fl-inline\">A/\\Omega_s</span> tends to zero. Other rotational or vibrational levels can be excited under strong driving, and collisions can randomize the phase.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the inversion-energy axis. Identify the mixing axis. Explain the common phase.</li><li><b>Part (b), 3 points.</b> Resolve the axis components. Compute the energies. Normalize both eigenvectors.</li><li><b>Part (c), 3 points.</b> Convert the gap to frequency. Resolve the operator in the static basis. Identify the transverse coupling.</li><li><b>Part (d), 3 points.</b> Take the zero-field limit. Take both signs of the large-bias limit. Name two physical limitations.</li></ul><h4>Alternative approach</h4><p>Changing the overall signs of both eigenkets is acceptable; the energy labels and mixing angle must remain consistent.</p><h4>Common errors</h4><p>Typical errors are calling representative axes molecular orientation, using the static energy scale itself instead of twice that scale for the gap, or forgetting that a drive parallel to the static eigenaxis does not efficiently cause transitions.</p>"
 },
 "FRQ-09": {
  "page": 25,
  "why": "<p><b>(a)</b> After the first successful event the state is <i>|30<sup>°</sup></i>⟩; after the second it is <i>|60<sup>°</sup></i>⟩; after the third it is <i>|90<sup>°</sup></i>⟩<i>=|y</i>⟩, up to irrelevant global phases. Each sheet is both a measurement and a new preparation, so later projections use the immediately preceding transmitted state.</p><p><b>(b)</b> Each consecutive axis difference is <i>30<sup>°</sup></i>, including the initial x-to-thirty-degree step. Thus every conditional amplitude is <i>cos30<sup>°</sup>=√(3)/2</i>, and every conditional probability is <i>3/4</i>. These are conditional on the photon having survived all earlier sheets.</p><p><b>(c)</b> The total probability is the product of the conditional probabilities: <i>P=(3/4)<sup>3</sup>=27/64</i>. Equivalently, the coherent amplitude along the one surviving transmitted branch is <i>(√(3)/2)<sup>3</sup></i>, whose square is <i>27/64</i>. The result lies between zero and one and decreases with each filter.</p><p><b>(d)</b> With only crossed x and y sheets, <i>|</i>⟨ <i>y|x</i>⟩<i>|<sup>2</sup>=0</i>. With a forty-five-degree sheet, the two conditional probabilities are each <i>cos<sup>2</sup>45<sup>°</sup>=1/2</i>, so total transmission is <i>1/4</i>. The intermediate measurement changes the state; it does not reveal a hidden classical polarization already possessed by the photon.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for identifying the state space; 1 point for the requested setup; 1 point for the explicit result in Sequential linear polarizers.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct complex or matrix algebra; 1 point for the derived result in Sequential linear polarizers.</li><li><b>Part (c), 3 points:</b> 1 point for the calculation; 1 point for a normalization, dimensions, or probability check; 1 point for the physical interpretation in Sequential linear polarizers.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for a limitation or experimental diagnostic in Sequential linear polarizers.</li></ul><h4>Acceptable alternatives</h4><p>Multiplying conditional probabilities or multiplying the surviving-branch amplitudes before squaring are both valid here. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Common errors are projecting the final y sheet directly onto the original x state after intermediate preparations, adding conditional probabilities, or interpreting 27/64 as a fractional photon.</p>"
 },
 "FRQ-10": {
  "page": 26,
  "why": "<p><b>(a)</b> Adding and subtracting the definitions gives <i>|x</i>⟩<i>=(|R</i>⟩<i>+|L</i>⟩<i>)/√(2)</i> and <i>|y</i>⟩<i>=-i(|R</i>⟩<i>-|L</i>⟩<i>)/√(2)</i>. These inverse relations are normalized and preserve ⟨ <i>R|L</i>⟩<i>=0</i>; the relative imaginary sign is essential.</p><p><b>(b)</b> Substitution in the linear basis gives ⟨ <i>x|ψ<sub>δ</sub></i>⟩<i>=(1+e<sup>iδ</sup>)/2</i> and ⟨ <i>y|ψ<sub>δ</sub></i>⟩<i>=i(1-e<sup>iδ</sup>)/2</i>. Both are coherent sums of the two helicity paths. Squaring the helicity probabilities separately before the linear analyzer would lose the phase dependence.</p><p><b>(c)</b> The probabilities are <i>P<sub>x</sub>=cos<sup>2</sup>(δ/2)</i> and <i>P<sub>y</sub>=sin<sup>2</sup>(δ/2)</i>, which sum to one. At delta zero the ray is x-linear; at delta pi over two it is linear at forty-five degrees up to a global phase; at delta pi it is y-linear up to phase. Equal helicity magnitudes therefore encode a rotating linear axis through their relative phase.</p><p><b>(d)</b> Multiplying both helicity coefficients by <i>e<sup>iγ</sup></i> multiplies every analyzer amplitude by the same phase and leaves probabilities unchanged; gamma is global. Changing delta alters the phase of L relative to R and changes x-y counts, so delta is observable. Only a coherent comparison makes a phase difference measurable.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for identifying the state space; 1 point for the requested setup; 1 point for the explicit result in Circular-linear conversion with a controlled phase.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct complex or matrix algebra; 1 point for the derived result in Circular-linear conversion with a controlled phase.</li><li><b>Part (c), 3 points:</b> 1 point for the calculation; 1 point for a normalization, dimensions, or probability check; 1 point for the physical interpretation in Circular-linear conversion with a controlled phase.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for a limitation or experimental diagnostic in Circular-linear conversion with a controlled phase.</li></ul><h4>Acceptable alternatives</h4><p>Jones-vector algebra is acceptable if its handedness convention matches the two definitions in the scenario. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Typical errors are failing to conjugate analyzer bras, interchanging the R and L signs, or adding helicity probabilities before computing a linear-polarizer amplitude.</p>"
 },
 "FRQ-11": {
  "page": 27,
  "why": "<p><b>(a)</b> The norms are <i>cos<sup>2</sup>θ+sin<sup>2</sup>θ=1</i>, and the cross inner product is <i>-cosθsinθ+sinθcosθ=0</i>. Thus the real rotation preserves the two-dimensional transverse inner product and introduces no longitudinal component.</p><p><b>(b)</b> Substituting the primed linear kets gives <i>|x'</i>⟩<i>+i|y'</i>⟩<i>=e<sup>−iθ</sup>(|x</i>⟩<i>+i|y</i>⟩<i>)</i>, so <i>|R'</i>⟩<i>=e<sup>−iθ</sup>|R</i>⟩. Similarly <i>|L'</i>⟩<i>=e<sup>iθ</sup>|L</i>⟩. Opposite helicities carry opposite coordinate phases under the same transverse rotation.</p><p><b>(c)</b> Because ⟨ <i>R'|R</i>⟩<i>=e<sup>iθ</sup></i>, the primed right-helicity probability is one. Orthogonality gives ⟨ <i>L'|R</i>⟩<i>=0</i>, so the primed left-helicity probability is zero. The phase of a pure-helicity ray is global and cannot change this analyzer result.</p><p><b>(d)</b> Inverting the real rotation gives <i>|x</i>⟩<i>=cosθ|x'</i>⟩<i>-sinθ|y'</i>⟩. Therefore primed linear analyzers predict probabilities <i>cos<sup>2</sup>θ</i> and <i>sin<sup>2</sup>θ</i>, exactly the geometric angle law. The label components change, but when apparatus axes and state coordinates are transformed consistently, the recorded physical counts agree.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for identifying the state space; 1 point for the requested setup; 1 point for the explicit result in Helicity under a transverse-frame rotation.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct complex or matrix algebra; 1 point for the derived result in Helicity under a transverse-frame rotation.</li><li><b>Part (c), 3 points:</b> 1 point for the calculation; 1 point for a normalization, dimensions, or probability check; 1 point for the physical interpretation in Helicity under a transverse-frame rotation.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for a limitation or experimental diagnostic in Helicity under a transverse-frame rotation.</li></ul><h4>Acceptable alternatives</h4><p>An active-rotation convention with opposite phase signs is acceptable only if the basis equations are changed consistently. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Common errors are mixing active and passive rotations, calling the pure-helicity phase directly observable, or rotating x without rotating y and the analyzers.</p>"
 },
 "FRQ-12": {
  "page": 28,
  "why": "<p><b>(a)</b> The photon projection amplitude is ⟨ <i>x<sub>θ</sub>|x</i>⟩<i>=cosθ</i>, so <i>P<sub>P</sub>(+)=cos<sup>2</sup>θ</i>. The full geometric angle appears because linear polarization transforms as a transverse vector. At <i>θ=π/2</i>, an orthogonal linear analyzer has zero transmission.</p><p><b>(b)</b> The spinor projection amplitude is ⟨<i>+n<sub>θ</sub>|+z</i>⟩<i>=cos(θ/2)</i>, so <i>P<sub>S</sub>(+)=cos<sup>2</sup>(θ/2)</i>. The half-angle belongs to the spin-one-half representation. At <i>θ=π/2</i>, the positive and negative spin outcomes are equally likely rather than one channel being dark.</p><p><b>(c)</b> At <i>θ=π</i>, the photon analyzer axis is minus x, which is the same polarization ray, so its probability is one; the spin analyzer points along minus z, so its positive-outcome probability is zero. At <i>2π</i>, the photon ket returns to itself, whereas the spinor gains a minus sign. That sign is global in one path but can be exposed relative to an unrotated interferometer arm.</p><p><b>(d)</b> For fixed momentum, Maxwell transversality and gauge redundancy leave two physical photon helicities; adding a longitudinal ket would overcount the physical polarization space. Measuring the angle laws at <i>θ=π/2</i> directly distinguishes the systems: photon transmission is zero, while the spin positive fraction is one half. A coherent two-pi rotation interferometer supplies another distinction.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for identifying the state space; 1 point for the requested setup; 1 point for the explicit result in Photon polarization versus a spinor.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct complex or matrix algebra; 1 point for the derived result in Photon polarization versus a spinor.</li><li><b>Part (c), 3 points:</b> 1 point for the calculation; 1 point for a normalization, dimensions, or probability check; 1 point for the physical interpretation in Photon polarization versus a spinor.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for a limitation or experimental diagnostic in Photon polarization versus a spinor.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent group-representation language is welcome if it still produces both explicit analyzer probabilities. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Typical errors are inferring spin from Hilbert-space dimension alone, swapping the full- and half-angle laws, or treating minus x as a distinct linear-polarization ray from x.</p>"
 },
 "FRQ-13": {
  "page": 29,
  "why": "<p><b>(a)</b> The initial <i>π<sup>−</sup>p</i> totals are <i>(Q,B,S)=(0,1,0)</i>. Reaction I ends with <i>(0,1,-1)+(0,0,+1)=(0,1,0)</i>. Reaction II ends with <i>(0,1,-2)</i>. Reaction III ends with <i>(0,1,+1)</i>. Thus charge and baryon number balance in all three, but strangeness balances only in I.</p><p><b>(b)</b> Reaction I passes all three conservation tests and is allowed as associated strong production, subject also to sufficient energy and momentum. Reaction II fails by two units of strangeness, and reaction III fails by one unit, so neither can occur as the proposed isolated strong reaction. Electric neutrality alone cannot distinguish these cases.</p><p><b>(c)</b> The initial state has zero strangeness and the observed <i>Λ<sup>0</sup></i> carries minus one. Strong conservation therefore requires its associated neutral partner to carry plus one, which is <i>K<sup>0</sup></i> in the declared convention. The companion particle provides the flavor tag even though the kaon itself is electrically neutral.</p><p><b>(d)</b> Reaction IV has initial <i>(Q,B,S)=(0,0,+1)</i> and final <i>(0,0,0)</i>. Charge and baryon number remain balanced, but strangeness changes by minus one, so the decay is weak in this simplified classification. The change of S, rather than an electric-charge mismatch or lack of energy, excludes a strong decay.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for identifying the state space; 1 point for the requested setup; 1 point for the explicit result in Strangeness bookkeeping.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct complex or matrix algebra; 1 point for the derived result in Strangeness bookkeeping.</li><li><b>Part (c), 3 points:</b> 1 point for the calculation; 1 point for a normalization, dimensions, or probability check; 1 point for the physical interpretation in Strangeness bookkeeping.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for a limitation or experimental diagnostic in Strangeness bookkeeping.</li></ul><h4>Acceptable alternatives</h4><p>A clearly labeled conservation table is equivalent to the prose totals. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Frequent errors are assigning baryon number to pions, identifying neutral flavor by electric charge, or checking only total charge and overlooking strangeness.</p>"
 },
 "FRQ-14": {
  "page": 30,
  "why": "<p><b>(a)</b> The normalized sum <i>|K<sub>1</sub></i>⟩<i>=(|K<sup>0</sup></i>⟩<i>+|K̄<sup>0</sup></i>⟩<i>)/√(2)</i> is an eigenvector of the all-ones matrix with eigenvalue two, so its energy is <i>E<sub>0</sub>+2A=E<sub>0</sub>+</i>ℏ<i>(α-iβ)</i>. The normalized difference <i>|K<sub>2</sub></i>⟩<i>=(|K<sup>0</sup></i>⟩<i>-|K̄<sup>0</sup></i>⟩<i>)/√(2)</i> has energy <i>E<sub>0</sub></i>. They are orthogonal.</p><p><b>(b)</b> The K1 factor is <span class=\"fl-inline\">e^{-i(E_0 +2A)t/\\hbar}</span><i>=</i><span class=\"fl-inline\">e^{-iE_0 t/\\hbar}</span><i>e<sup>−iα t</sup>e<sup>−β t</sup></i>. The K2 factor is only <span class=\"fl-inline\">e^{-iE_0 t/\\hbar}</span>. This confirms dimensionally that alpha t and beta t are dimensionless and explains why the factor ℏ must appear in <i>2A=</i>ℏ<i>(α-iβ)</i>.</p><p><b>(c)</b> The K1 amplitude magnitude is <i>e<sup>−β t</sup></i>, so its survival probability is <i>e<sup>−2β t</sup></i>. Matching <span class=\"fl-inline\">e^{-t/\\tau_1}</span> gives <i>τ<sub>1</sub>=1/(2β)</i>. The K2 eigencomponent is stationary apart from common phase in this simplified approximation, though a real kaon long-lived component is not perfectly stable.</p><p><b>(d)</b> The non-Hermitian reduced generator lets norm flow out of the two flavor kets into pion and other decay-product states that were omitted. Probability remains conserved in an enlarged state space containing those channels. The model also neglects smaller decay of K2 and modern symmetry-violating mixing details, so it is a conceptual two-state model rather than precision phenomenology.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for identifying the state space; 1 point for the requested setup; 1 point for the explicit result in Neutral-kaon diagonalization with dimensions.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct complex or matrix algebra; 1 point for the derived result in Neutral-kaon diagonalization with dimensions.</li><li><b>Part (c), 3 points:</b> 1 point for the calculation; 1 point for a normalization, dimensions, or probability check; 1 point for the physical interpretation in Neutral-kaon diagonalization with dimensions.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for a limitation or experimental diagnostic in Neutral-kaon diagonalization with dimensions.</li></ul><h4>Acceptable alternatives</h4><p>Dropping the common E0 phase is acceptable after it is identified explicitly. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Common errors are equating an energy A directly to a rate, forgetting ℏ in the exponential, or treating loss from the reduced basis as destruction of total probability.</p>"
 },
 "FRQ-15": {
  "page": 31,
  "why": "<p><b>(a)</b> Inverting the two eigenstate definitions gives <i>|K<sup>0</sup></i>⟩<i>=(|K<sub>1</sub></i>⟩<i>+|K<sub>2</sub></i>⟩<i>)/√(2)</i>. The coefficients are coherent amplitudes, not a fifty-fifty classical mixture, so their relative phase must be retained throughout the evolution and only removed by a specified measurement or environment.</p><p><b>(b)</b> After evolution, <i>|ψ(t)</i>⟩<i>=[f(t)|K<sub>1</sub></i>⟩<i>+|K<sub>2</sub></i>⟩<i>]/√(2)</i>. Transforming back gives <i>C<sub>K</sub>=(f+1)/2</i> and <i>C<sub>K̄</sub>=(f-1)/2</i>. The minus sign is responsible for exact antiparticle cancellation at t=0 and later conversion when the K1 phase changes.</p><p><b>(c)</b> Absolute squaring yields <i>P<sub>K</sub>=[1+e<sup>−2β t</sup>+2e<sup>−β t</sup>cos(α t)]/4</i> and <i>P<sub>K̄</sub>=[1+e<sup>−2β t</sup>-2e<sup>−β t</sup>cos(α t)]/4</i>. Their sum is <i>(1+e<sup>−2β t</sup>)/2</i>, which need not equal one because decay products lie outside the retained basis.</p><p><b>(d)</b> At t=0, <i>P<sub>K</sub>=1</i> and <i>P<sub>K̄</sub>=0</i>. When beta is zero, the probabilities become <i>cos<sup>2</sup>(α t/2)</i> and <i>sin<sup>2</sup>(α t/2)</i>, a unitary oscillation. As t becomes large, each tends to one quarter and half the original probability has left the model. At short time, <i>P<sub>K̄</sub>=(α<sup>2</sup>+β<sup>2</sup>)t<sup>2</sup>/4+O(t<sup>3</sup>)</i>, so conversion begins quadratically.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for identifying the state space; 1 point for the requested setup; 1 point for the explicit result in Kaon conversion probability.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct complex or matrix algebra; 1 point for the derived result in Kaon conversion probability.</li><li><b>Part (c), 3 points:</b> 1 point for the calculation; 1 point for a normalization, dimensions, or probability check; 1 point for the physical interpretation in Kaon conversion probability.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for a limitation or experimental diagnostic in Kaon conversion probability.</li></ul><h4>Acceptable alternatives</h4><p>Trigonometric forms of the beta-zero limit are equivalent to the exponential derivation. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Typical errors are treating the eigenstate decomposition as incoherent, missing the minus sign in the antiparticle amplitude, or renormalizing survivors before an unconditional probability is requested.</p>"
 },
 "FRQ-16": {
  "page": 31,
  "why": "<p><b>(a)</b> Adding the two flavor probabilities cancels their interference terms: <i>S(t)=|C<sub>K</sub>|<sup>2</sup>+|C<sub>K̄</sub>|<sup>2</sup>=(1+|f|<sup>2</sup>)/2=(1+e<sup>−2β t</sup>)/2</i>. Within this reduced model the lost probability is <i>L(t)=1-S(t)=(1-e<sup>−2β t</sup>)/2</i>. At zero time S is one; at long time it approaches one half because K2 was idealized as stable.</p><p><b>(b)</b> The K1 survival is <i>e<sup>−2β t</sup>=</i><span class=\"fl-inline\">e^{-t/\\tau_1}</span>, so <i>τ<sub>1</sub>=1/(2β)</i>. The total retained ensemble is an equal coherent preparation of one decaying and one stationary eigencomponent, so its norm is a constant half plus a decaying half rather than one exponential. A more complete model would also decay the long-lived component.</p><p><b>(c)</b> Conditioning on survival requires division by S, not an informal renormalization performed earlier. Thus <i>P(K̄<sup>0</sup>|survive)=[1+e<sup>−2β t</sup>-2e<sup>−β t</sup>cos(α t)]/[2(1+e<sup>−2β t</sup>)]</i>. The complementary conditional K-zero fraction makes the two add to one.</p><p><b>(d)</b> Expected detected tags are proportional to <i>η<sub>K̄</sub>P<sub>K̄</sub></i> and <i>η<sub>K</sub>P<sub>K</sub></i>. Therefore the measured antiparticle fraction is <i>F<sub>K̄</sub>=η<sub>K̄</sub>P<sub>K̄</sub>/(η<sub>K</sub>P<sub>K</sub>+η<sub>K̄</sub>P<sub>K̄</sub>)</i>. It equals the ideal conditional fraction only when <i>η<sub>K</sub>=η<sub>K̄</sub></i>, or after a validated efficiency correction.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for identifying the state space; 1 point for the requested setup; 1 point for the explicit result in Decay and conditional flavor probability.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct complex or matrix algebra; 1 point for the derived result in Decay and conditional flavor probability.</li><li><b>Part (c), 3 points:</b> 1 point for the calculation; 1 point for a normalization, dimensions, or probability check; 1 point for the physical interpretation in Decay and conditional flavor probability.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for a limitation or experimental diagnostic in Decay and conditional flavor probability.</li></ul><h4>Acceptable alternatives</h4><p>A density-matrix derivation is acceptable if it keeps unconditional, conditional, and detected probabilities distinct. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Common mistakes are equating amplitude lifetime with probability lifetime, forcing retained probability to one at every time, or interpreting unequal detector efficiency as physical flavor asymmetry.</p>"
 },
 "FRQ-17": {
  "page": 32,
  "why": "<p><b>(a)</b> The energies are <i>E<sub>0</sub>=0</i> and <i>E<sub>±</sub>=±√(2)</i>ℏ<i>Ω</i>. Corresponding normalized vectors are <i>|D</i>⟩<i>=(|1</i>⟩<i>-|3</i>⟩<i>)/√(2)</i> and <i>|B<sub>±</sub></i>⟩<i>=(|1</i>⟩<i>±√(2)|2</i>⟩<i>+|3</i>⟩<i>)/2</i>. Direct multiplication verifies each eigenvalue, and the three mutual inner products vanish.</p><p><b>(b)</b> The initial ket decomposes as <i>|1</i>⟩<i>=|D</i>⟩<i>/√(2)+|B<sub>+</sub></i>⟩<i>/2+|B<sub>-</sub></i>⟩<i>/2</i>. Therefore <i>|ψ(t)</i>⟩<i>=|D</i>⟩<i>/√(2)+e<sup>−i√(2)Ω t</sup>|B<sub>+</sub></i>⟩<i>/2+e<sup>i√(2)Ω t</sup>|B<sub>-</sub></i>⟩<i>/2</i>. The coefficient magnitudes stay fixed and the phases contain dimensionless frequency-time products.</p><p><b>(c)</b> Projecting onto state three gives <i>C<sub>3</sub>(t)=[cos(√(2)Ω t)-1]/2</i>. Hence <i>P<sub>3</sub>(t)=[1-cos(√(2)Ω t)]<sup>2</sup>/4=sin<sup>4</sup>(Ω t/√(2))</i>. The first complete transfer occurs at <i>t=π/(√(2)Ω)</i>, where the cosine is minus one and the probability is one.</p><p><b>(d)</b> The state D is dark because its amplitudes on states one and three drive state two with equal and opposite contributions. Since its energy is zero, an initially prepared <i>|D</i>⟩ remains exactly that ket in this convention: state two stays empty, and no population oscillates. Breaking either coupling equality generally destroys perfect darkness.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for identifying the state space; 1 point for the requested setup; 1 point for the explicit result in A solvable three-state chain.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct complex or matrix algebra; 1 point for the derived result in A solvable three-state chain.</li><li><b>Part (c), 3 points:</b> 1 point for the calculation; 1 point for a normalization, dimensions, or probability check; 1 point for the physical interpretation in A solvable three-state chain.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for a limitation or experimental diagnostic in A solvable three-state chain.</li></ul><h4>Acceptable alternatives</h4><p>Eigenvectors differing by global signs are equivalent, and a direct matrix exponential is acceptable. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Typical errors are omitting ℏ from the energy scale, failing to normalize the bright states, or squaring eigenstate contributions before recombining the detector amplitude.</p>"
 },
 "FRQ-18": {
  "page": 33,
  "why": "<p><b>(a)</b> Taking the adjoint conjugates the scalar and reverses the order, giving ⟨ <i>n|H</i><sup>†</sup><i>=E<sub>n</sub><sup>*</sup></i>⟨ <i>n|</i>. Hermiticity replaces <i>H</i><sup>†</sup> by H, so the left eigenbra equation is ⟨ <i>n|H=E<sub>n</sub><sup>*</sup></i>⟨ <i>n|</i>. No assumption about real matrix entries or real eigenvector components was used.</p><p><b>(b)</b> Right multiplication by <i>|n</i>⟩ gives ⟨ <i>n|H|n</i>⟩<i>=E<sub>n</sub><sup>*</sup></i>. The original right eigenvalue equation, left-multiplied by ⟨ <i>n|</i>, gives the same expectation as <i>E<sub>n</sub></i>, since the ket is normalized. Therefore <i>E<sub>n</sub>=E<sub>n</sub><sup>*</sup></i>, so every Hermitian eigenvalue is real.</p><p><b>(c)</b> Evaluate ⟨ <i>m|H|n</i>⟩ using the right equation to get <i>E<sub>n</sub></i>⟨ <i>m|n</i>⟩. Using the adjoint equation for m and the already proved reality of <i>E<sub>m</sub></i> gives <i>E<sub>m</sub></i>⟨ <i>m|n</i>⟩. Thus <i>(E<sub>n</sub>-E<sub>m</sub>)</i>⟨ <i>m|n</i>⟩<i>=0</i>. When the energies differ, the overlap must be zero.</p><p><b>(d)</b> For <i>E<sub>n</sub>=E<sub>m</sub></i>, the energy difference vanishes, leaving the equation <i>0=0</i> and imposing no overlap condition. However, every linear combination of vectors in that degenerate eigenspace remains an eigenvector with the shared energy. Gram-Schmidt can therefore produce an orthonormal basis without leaving the eigenspace; a commuting Hermitian observable may select a preferred one.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for identifying the state space; 1 point for the requested setup; 1 point for the explicit result in Hermitian spectral theorem.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct complex or matrix algebra; 1 point for the derived result in Hermitian spectral theorem.</li><li><b>Part (c), 3 points:</b> 1 point for the calculation; 1 point for a normalization, dimensions, or probability check; 1 point for the physical interpretation in Hermitian spectral theorem.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for a limitation or experimental diagnostic in Hermitian spectral theorem.</li></ul><h4>Acceptable alternatives</h4><p>A component proof is acceptable if it explicitly uses conjugation and does not assume real eigenvectors. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Common errors are dropping the complex conjugate on the adjoint eigenvalue, assuming positive matrix entries, or dividing by the energy difference in the degenerate case.</p>"
 },
 "FRQ-19": {
  "page": 34,
  "why": "<p><b>(a)</b> Multiplying H by either vector multiplies its first two components by E and leaves the zero third component unchanged, so <i>H|u</i>⟩<i>=E|u</i>⟩ and <i>H|v</i>⟩<i>=E|v</i>⟩. Their overlap is ⟨ <i>u|v</i>⟩<i>=1/√(2)</i>, showing that normalized solver outputs for one degenerate energy need not be orthogonal.</p><p><b>(b)</b> Keep <i>|e<sub>1</sub></i>⟩<i>=|u</i>⟩. Subtract its projection from v: <i>|v</i>⟩<i>-|u</i>⟩<i>/√(2)=(0,1,0)<sup>T</sup>/√(2)</i>. Normalization gives <i>|e<sub>2</sub></i>⟩<i>=(0,1,0)<sup>T</sup></i>. Both remain E-eigenvectors because the eigenspace is closed under linear combinations, and their inner product is zero.</p><p><b>(c)</b> The eigenspace projector is <i>P<sub>E</sub>=|e<sub>1</sub></i>⟩⟨ <i>e<sub>1</sub>|+|e<sub>2</sub></i>⟩⟨ <i>e<sub>2</sub>|=((1,0,0),(0,1,0),(0,0,0))</i>. Acting on <i>(a,b,c)<sup>T</sup></i> yields <i>(a,b,0)<sup>T</sup></i>, retaining exactly the first two components. It is Hermitian and satisfies <i>P<sub>E</sub><sup>2</sup>=P<sub>E</sub></i>.</p><p><b>(d)</b> Both H and Q are diagonal, so <i>[H,Q]=0</i>. Within the E eigenspace, Q has distinct eigenvalues plus one on e1 and minus one on e2. Simultaneous diagonalization therefore resolves the basis freedom and supplies an additional label, while leaving the shared Hamiltonian energy E unchanged.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for identifying the state space; 1 point for the requested setup; 1 point for the explicit result in Concrete degenerate subspace.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct complex or matrix algebra; 1 point for the derived result in Concrete degenerate subspace.</li><li><b>Part (c), 3 points:</b> 1 point for the calculation; 1 point for a normalization, dimensions, or probability check; 1 point for the physical interpretation in Concrete degenerate subspace.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for a limitation or experimental diagnostic in Concrete degenerate subspace.</li></ul><h4>Acceptable alternatives</h4><p>Any equivalent orthonormal pair spanning the first two coordinate directions earns full credit. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Typical errors are assuming normalized vectors are automatically orthogonal, discarding v without replacing its independent direction, or changing H during the orthogonalization.</p>"
 },
 "FRQ-20": {
  "page": 35,
  "why": "<p><b>(a)</b> Orthonormal projection gives <span class=\"fl-inline\">c_1=c_2=c_3=1/\\sqrt3</span>. Each coefficient acquires the phase of its own energy. Write <span class=\"fl-inline\">x=\\Delta t/\\hbar</span>, so</p><span class=\"fl-display\">|\\psi(t)\\rangle=\\frac{|1\\rangle+e^{-ix}|2\\rangle+e^{-2ix}|3\\rangle}{\\sqrt3}.</span><p>All three energy probabilities are <span class=\"fl-inline\">1/3</span> for every time.</p><p><b>(b)</b> The overlaps with the detector bra are <span class=\"fl-inline\">1/\\sqrt2,0,-1/\\sqrt2</span>. Level 2 gives no detector amplitude. Adding the remaining two terms coherently gives</p><span class=\"fl-display\">\\langle d|\\psi(t)\\rangle=\\frac{1-e^{-2ix}}{\\sqrt6}.</span><p>At <span class=\"fl-inline\">t=0</span> the two contributions cancel exactly.</p><p><b>(c)</b> The identity <span class=\"fl-inline\">1-e^{-2ix}=2ie^{-ix}\\sin x</span> gives</p><span class=\"fl-display\">P_d(t)=\\frac23\\sin^2x=\\frac{1-\\cos(2x)}3.</span><p>The maximum is <span class=\"fl-inline\">2/3</span> and first occurs at <span class=\"fl-inline\">x=\\pi/2</span>, or <span class=\"fl-inline\">t=\\pi\\hbar/(2\\Delta)</span>. One third of the total probability stays in the orthogonal middle level.</p><p><b>(d)</b> Put <span class=\"fl-inline\">\\Omega=2\\Delta/\\hbar</span> and <span class=\"fl-inline\">t=t_0+\\xi</span> with centered Gaussian <span class=\"fl-inline\">\\xi</span>. Its characteristic function is <span class=\"fl-inline\">\\langle e^{i\\Omega\\xi}\\rangle=e^{-\\Omega^2s^2/2}</span>. Taking the real part of <span class=\"fl-inline\">e^{i\\Omega t_0}</span> times this factor gives</p><span class=\"fl-display\">\\bar P_d=\\frac{1-e^{-2(\\Delta s/\\hbar)^2}\\cos(2\\Delta t_0/\\hbar)}3.</span><p>As <span class=\"fl-inline\">s\\to0</span> the original signal returns. For <span class=\"fl-inline\">\\Delta s/\\hbar\\gg1</span> the phase-dependent term vanishes and the average approaches <span class=\"fl-inline\">1/3</span>, with the same energy populations as before.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Obtain the normalized coefficients. Attach all three energy phases. Check the populations.</li><li><b>Part (b), 3 points.</b> Evaluate all three overlaps. Keep the detector minus sign. Form the normalized amplitude.</li><li><b>Part (c), 3 points.</b> Square the coherent sum. Determine the maximum and its bound. Find the first peak time.</li><li><b>Part (d), 3 points.</b> Use the correct beat frequency. Average the cosine with the Gaussian factor. Interpret the broad-uncertainty limit.</li></ul><h4>Alternative approach</h4><p>In the energy-basis density matrix, multiply the 1–3 coherence by the same Gaussian factor, then project onto the detector state.</p><h4>Common errors</h4><p>A probability sum before coherent projection loses the oscillations. A reduced fringe contrast here is compatible with completely unchanged level populations.</p>"
 }
});
