Feynman.add('3-08', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>The preparation supplies the ket on the right. Testing a normalized outcome <span class=\"fl-inline\">|\\phi\\rangle</span> supplies its bra on the left, so the complex amplitude is <span class=\"fl-inline\">\\langle\\phi|\\psi\\rangle</span>. A definite outcome in the same state gives unit amplitude, while an orthogonal outcome gives zero.</p>",
  "other": {
   "A": "<p>The reversed overlap is generally the complex conjugate.</p>",
   "B": "<p>This is a magnitude, not the complex amplitude.</p>",
   "D": "<p>Norms do not replace a transition amplitude.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 3,
  "why": "<p>The squared norm is the self-overlap. In an orthonormal basis it is a sum of nonnegative real terms,</p><span class=\"fl-display\">\\|\\psi\\|^2=\\langle\\psi|\\psi\\rangle=\\sum_i|C_i|^2.</span><p>Normalization sets this sum to one. The norm is the nonnegative square root and is also one, independent of the basis dimension.</p>",
  "other": {
   "B": "<p>For coefficients <span class=\"fl-inline\">1/\\sqrt2</span> and <span class=\"fl-inline\">i/\\sqrt2</span>, the ordinary squares cancel even though the norm is one.</p>",
   "C": "<p>For two equally occupied states this sum is <span class=\"fl-inline\">\\sqrt2</span>. Probabilities come from squaring each modulus first.</p>",
   "D": "<p>Coefficients of opposite sign can sum to zero. The norm counts the probabilities of mutually exclusive basis outcomes separately.</p>"
  }
 },
 "MCQ-03": {
  "answer": "B",
  "page": 3,
  "why": "<p>The operator <span class=\"fl-inline\">|i\\rangle\\langle i|</span> keeps only component <span class=\"fl-inline\">i</span>. Apply the sum of these projectors to any basis ket <span class=\"fl-inline\">|j\\rangle</span>. Orthonormality gives</p><span class=\"fl-display\">\\sum_i |i\\rangle\\langle i|j\\rangle=\\sum_i |i\\rangle\\delta_{ij}=|j\\rangle.</span><p>The sum acts as the identity on every basis ket, hence on every state in the space.</p>",
  "other": {
   "A": "<p>Adding kets gives another ket. The identity must act on an input ket and return it.</p>",
   "C": "<p>Each inner product is one. Their sum gives the scalar <span class=\"fl-inline\">d</span>, the trace of the identity.</p>",
   "D": "<p>A single projector annihilates every other basis vector. It cannot return all input kets unchanged.</p>"
  }
 },
 "MCQ-04": {
  "answer": "D",
  "page": 4,
  "why": "<p>The coefficient <span class=\"fl-inline\">C_i=\\langle i|\\psi\\rangle</span> is an amplitude. Multiply by its complex conjugate to obtain <span class=\"fl-inline\">P_i=C_i^*C_i=|C_i|^2</span>. For <span class=\"fl-inline\">C_i=i/2</span> the probability is <span class=\"fl-inline\">1/4</span> and the ordinary square would incorrectly give <span class=\"fl-inline\">-1/4</span>.</p>",
  "other": {
   "A": "<p>A plain square can be complex.</p>",
   "B": "<p>An amplitude is not itself a probability.</p>",
   "C": "<p>The complement must sum all other outcome probabilities.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 4,
  "why": "<p>To form <span class=\"fl-inline\">\\langle\\phi|\\psi\\rangle</span>, convert the tested state’s column <span class=\"fl-inline\">D</span> into a row and conjugate it. Then</p><span class=\"fl-display\">\\langle\\phi|\\psi\\rangle=D^\\dagger C=\\sum_iD_i^* C_i.</span><p>As a check, choosing <span class=\"fl-inline\">D=C</span> produces the nonnegative squared norm.</p>",
  "other": {
   "A": "<p>Transposition leaves the phases of <span class=\"fl-inline\">D</span> unchanged. Even a self-overlap could then be negative, as for the one-component column <span class=\"fl-inline\">D=C=i</span>.</p>",
   "B": "<p>This tests the preparation against the reversed transition and yields the complex conjugate of the requested amplitude.</p>",
   "D": "<p>The two equal contributions to an overlap can have opposite signs and cancel. Taking moduli before summation loses that cancellation.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 4,
  "why": "<p>If <span class=\"fl-inline\">S</span> maps coordinate columns to new columns, the transformed inner product is</p><span class=\"fl-display\">(SC)^\\dagger(SD)=C^\\dagger S^\\dagger S D.</span><p>Equality to <span class=\"fl-inline\">C^\\dagger D</span> for all pairs forces <span class=\"fl-inline\">S^\\dagger S=I</span>. For a square complex-linear map this is unitarity.</p>",
  "other": {
   "B": "<p>A Hermitian matrix can rescale lengths. For instance, <span class=\"fl-inline\">2I</span> is Hermitian and quadruples every nonzero squared norm.</p>",
   "C": "<p>The map <span class=\"fl-inline\">\\operatorname{diag}(2,1/2)</span> preserves volume while doubling the norm of the first basis vector.</p>",
   "D": "<p>A phase change <span class=\"fl-inline\">S=iI</span> preserves every overlap, yet applying it twice gives <span class=\"fl-inline\">-I</span>.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 5,
  "why": "<p>Label a product ket by <span class=\"fl-inline\">(i,j)</span>. Each of the two choices of <span class=\"fl-inline\">i</span> allows three choices of <span class=\"fl-inline\">j</span>, giving <span class=\"fl-inline\">2\\times3=6</span> independent joint basis vectors.</p>",
  "other": {
   "A": "<p>Adding two and three counts alternatives from one system or the other. A joint result specifies a value for each.</p>",
   "C": "<p>Three outcomes suffice to label the second system. Each of them can occur with either state of the first.</p>",
   "D": "<p>Turning off the coupling changes the energies and time evolution. All six product states remain available.</p>"
  }
 },
 "MCQ-08": {
  "answer": "B",
  "page": 5,
  "why": "<p>A complete orthonormal basis resolves the same state in different coordinates. A localized basis can simplify a preparation and an energy basis can simplify its later evolution. Consistently transforming the detector gives the same probabilities in either description.</p>",
  "other": {
   "A": "<p>Insert a complete set of energy states before projection onto the detected position. Each energy component can evolve separately.</p>",
   "C": "<p>The propagator also acts on a localized packet. An energy basis merely makes that action diagonal for a fixed Hamiltonian.</p>",
   "D": "<p>Inserting a resolution of the identity leaves the state and its coherent amplitudes intact. Measuring and discarding an outcome can destroy coherence.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 5,
  "why": "<p>Let <span class=\"fl-inline\">P</span> project onto the retained subspace. A normalized evolved state can have</p><span class=\"fl-display\">1-\\langle P\\rangle=\\|(I-P)|\\psi\\rangle\\|^2&gt;0.</span><p>A closed model restricted to <span class=\"fl-inline\">P</span> would miss that population. Couplings, available energy and observation time all matter when deciding which states to retain.</p>",
  "other": {
   "B": "<p>A Hermitian three-level Hamiltonian conserves the full norm. Population lost from the pair is found in the other level.</p>",
   "C": "<p>The pulse changes amplitudes in a fixed space. Even an unoccupied third state is already available before the pulse.</p>",
   "D": "<p>Their sum stays one. Only the partial sum over the two retained outcomes can fall below one.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 6,
  "why": "<p>First evolve the initial ket to <span class=\"fl-inline\">t_2</span>, then apply the propagator to <span class=\"fl-inline\">t_3</span>. With <span class=\"fl-inline\">U_{ji}=U(t_j,t_i)</span> this gives</p><span class=\"fl-display\">|\\psi_3\\rangle=U_{32}(U_{21}|\\psi_1\\rangle).</span><p>Since it holds for any input, <span class=\"fl-inline\">U_{31}=U_{32}U_{21}</span>.</p>",
  "other": {
   "A": "<p>The factor on the right acts first on a column. This order would apply the second interval before the first.</p>",
   "B": "<p>If both intervals leave every state unchanged, this rule gives <span class=\"fl-inline\">2I</span>. Successive identity operations must give <span class=\"fl-inline\">I</span>.</p>",
   "D": "<p>The adjoint propagates backward through the first interval, undoing its phase advance.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 6,
  "why": "<p>Apply <span class=\"fl-inline\">U</span> to both kets and use <span class=\"fl-inline\">U^\\dagger U=I</span>.</p><span class=\"fl-display\">\\langle U\\phi|U\\psi\\rangle=\\langle\\phi|U^\\dagger U|\\psi\\rangle=\\langle\\phi|\\psi\\rangle.</span><p>With identical inputs this preserves the sum of the outcome probabilities. Individual populations can still vary.</p>",
  "other": {
   "A": "<p>Population may coherently transfer among basis states.</p>",
   "C": "<p>Unitarity constrains the evolution operator. It does not impose conservation of a list of Hamiltonian entries.</p>",
   "D": "<p>Components evolve even when norms do not.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 6,
  "why": "<p>At zero time the state must be unchanged. Insert <span class=\"fl-inline\">\\dot C=-iHC/\\hbar</span> into <span class=\"fl-inline\">C(t+\\Delta t)=C(t)+\\dot C(t)\\Delta t+O(\\Delta t^2)</span> for smooth evolution. This gives</p><span class=\"fl-display\">U(t+\\Delta t,t)=I-\\frac{iH(t)\\Delta t}{\\hbar}+O(\\Delta t^2).</span><p>The correction is dimensionless and anti-Hermitian to first order, so the first-order changes in <span class=\"fl-inline\">U^\\dagger U</span> cancel.</p>",
  "other": {
   "A": "<p>A real multiple of a Hermitian generator gives a first-order change of norm for a typical state.</p>",
   "C": "<p>This would send every column to zero as the interval shrinks. The identity contribution must remain.</p>",
   "D": "<p>This retains the quadratic term of the exponential but loses its linear phase change.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 7,
  "why": "<p>Apply <span class=\"fl-inline\">i\\hbar\\dot C=HC</span> to one row of the Hamiltonian in a fixed orthonormal basis. For a two-state system the first row gives</p><span class=\"fl-display\">i\\hbar\\dot C_1=H_{11}C_1+H_{12}C_2.</span><p>Each coupling multiplies the source component. Extending the row to all components gives the stated sum.</p>",
  "other": {
   "B": "<p>This holds in a diagonal basis. An off-diagonal <span class=\"fl-inline\">H_{ij}</span> supplies an additional contribution from component <span class=\"fl-inline\">j</span>.</p>",
   "C": "<p>Squaring the entries loses phase and produces energy squared on the right. The component equation is linear in <span class=\"fl-inline\">H</span>.</p>",
   "D": "<p>This transposes the row and column labels. Complex Hermitian matrices generally have <span class=\"fl-inline\">H_{ji}=H_{ij}^*</span>.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 7,
  "why": "<p>Differentiate the probability sum using the evolution equation and its adjoint.</p><span class=\"fl-display\">\\frac d{dt}(C^\\dagger C)=\\frac i\\hbar C^\\dagger(H^\\dagger-H)C.</span><p>A Hermitian <span class=\"fl-inline\">H</span> makes the difference vanish for every column. Conversely, if this quadratic form vanishes for all states, the Hermitian matrix <span class=\"fl-inline\">i(H^\\dagger-H)</span> must be zero.</p>",
  "other": {
   "A": "<p>The evolution generator <span class=\"fl-inline\">-iH/\\hbar</span> must be anti-Hermitian. That condition makes <span class=\"fl-inline\">H</span> Hermitian.</p>",
   "B": "<p>A real matrix with unequal transposed entries need not preserve norm. Negative energies are also allowed.</p>",
   "C": "<p>A matrix with only <span class=\"fl-inline\">H_{12}=1</span> has square zero and still transfers amplitude without a reciprocal term.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 7,
  "why": "<p>The same real energy offset multiplies every component by a phase of unit modulus. Since <span class=\"fl-inline\">I</span> commutes with <span class=\"fl-inline\">H</span>,</p><span class=\"fl-display\">U'(t)=e^{-iE_c t/\\hbar}U(t).</span><p>The phase cancels when the transition amplitude is multiplied by its conjugate.</p>",
  "other": {
   "A": "<p>The first-order change to a propagator initially at <span class=\"fl-inline\">I</span> is diagonal. At finite times the exact change is a multiplicative phase.</p>",
   "C": "<p>The two levels in any difference both shift. Subtracting <span class=\"fl-inline\">E_n+E_c</span> from <span class=\"fl-inline\">E_m+E_c</span> removes the offset.</p>",
   "D": "<p>An observable beat requires a relative phase. Multiplying all components by one common phase leaves every cross term unchanged.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 8,
  "why": "<p>When <span class=\"fl-inline\">H|n\\rangle=E_n|n\\rangle</span>, each power <span class=\"fl-inline\">H^k</span> in the exponential acts by <span class=\"fl-inline\">E_n^k</span>. Thus</p><span class=\"fl-display\">U(t)|n\\rangle=e^{-iE_nt/\\hbar}|n\\rangle.</span><p>All probabilities for fixed measurements are unchanged in this state.</p>",
  "other": {
   "A": "<p>A nonzero energy rotates all nonzero components through a common phase. Their moduli stay fixed.</p>",
   "C": "<p>A spin in a definite energy state along <span class=\"fl-inline\">z</span> can still have equally probable <span class=\"fl-inline\">+x</span> and <span class=\"fl-inline\">-x</span> results.</p>",
   "D": "<p>The zero of energy is adjustable. Stationarity concerns the absence of a changing relative phase.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 8,
  "why": "<p>In the unbiased molecule, the reflection <span class=\"fl-inline\">R</span> interchanges <span class=\"fl-inline\">|1\\rangle</span> and <span class=\"fl-inline\">|2\\rangle</span> and leaves <span class=\"fl-inline\">H</span> invariant. This gives a common diagonal energy,</p><span class=\"fl-display\">H_{22}=\\langle1|R^\\dagger H R|1\\rangle=H_{11}=E_0.</span><p>The symmetry still permits tunneling between the two configurations.</p>",
  "other": {
   "A": "<p>Reflection takes the expectation in one configuration into the expectation in the other. The energy is a scalar under reflection.</p>",
   "B": "<p>Orthogonal states can be coupled by the Hamiltonian. A real symmetric tunneling term is unchanged by exchanging the two labels.</p>",
   "C": "<p>Reflection relates the two diagonal entries to each other. The tunneling matrix element is an independent energy scale.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 9,
  "why": "<p>Apply the matrix to the equal-component vector. Each row contributes the row sum <span class=\"fl-inline\">E_0-A</span>.</p><span class=\"fl-display\">\\begin{pmatrix}E_0&amp;-A\\\\-A&amp;E_0\\end{pmatrix}\\binom11=(E_0-A)\\binom11.</span><p>The opposite-component state has energy <span class=\"fl-inline\">E_0+A</span>, which is higher for <span class=\"fl-inline\">A&gt;0</span>.</p>",
  "other": {
   "A": "<p>Acting on the opposite signs changes the off-diagonal contribution to <span class=\"fl-inline\">+A</span> times the original column.</p>",
   "C": "<p>Acting with <span class=\"fl-inline\">H</span> gives a second component <span class=\"fl-inline\">-A</span>, so the localized column fails the eigenvector test.</p>",
   "D": "<p>With equal signs the two terms in the first row give <span class=\"fl-inline\">E_0-A</span> before the common normalization factor.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 9,
  "why": "<p>The two eigenvalues lie symmetrically about <span class=\"fl-inline\">E_0</span>. Their separation is the sum of their distances from that midpoint.</p><span class=\"fl-display\">\\Delta E=(E_0+A)-(E_0-A)=2A.</span>",
  "other": {
   "A": "<p>Each level lies <span class=\"fl-inline\">A</span> from the midpoint. Crossing from the lower level to the upper covers that distance twice.</p>",
   "B": "<p>Choose the midpoint as energy zero. Then <span class=\"fl-inline\">E_0=0</span> while the two levels still lie on opposite sides of zero.</p>",
   "C": "<p>This is the trace, the sum of the two eigenvalues. The gap follows from their difference.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 9,
  "why": "<p>The localized input has equal components in the lower and upper energy states. They enter the other localized output with opposite signs. For <span class=\"fl-inline\">u=At/\\hbar</span>,</p><span class=\"fl-display\">C_2=e^{-iE_0t/\\hbar}\\frac{e^{iu}-e^{-iu}}{2}=i e^{-iE_0t/\\hbar}\\sin u.</span><p>Consequently <span class=\"fl-inline\">P_2=\\sin^2 u</span>, which starts at zero as required.</p>",
  "other": {
   "B": "<p>The phase difference is <span class=\"fl-inline\">2At/\\hbar</span>. Subtracting the two phase factors gives a sine of half their phase difference.</p>",
   "C": "<p>This starts at one, as required for the probability of remaining in the original configuration.</p>",
   "D": "<p>At relative phase <span class=\"fl-inline\">\\pi</span> the two contributions to configuration 2 add fully. Half is the time average of the probability, not its peak.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 10,
  "why": "<p>The transfer probability is <span class=\"fl-inline\">\\sin^2(At/\\hbar)</span>. Its first maximum requires <span class=\"fl-inline\">At/\\hbar=\\pi/2</span>, so <span class=\"fl-inline\">t=\\pi\\hbar/(2A)</span>. At this instant the energy components differ in phase by <span class=\"fl-inline\">\\pi</span>.</p>",
  "other": {
   "A": "<p>The transfer probability has completed a full cycle at this time. The molecule is back in the starting configuration.</p>",
   "B": "<p>This is the characteristic time scale. At that instant the transferred fraction is <span class=\"fl-inline\">\\sin^2(1)\\simeq0.71</span>.</p>",
   "C": "<p>The phase difference between the stationary states is only <span class=\"fl-inline\">\\pi/2</span>, giving equal localized probabilities.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 10,
  "why": "<p>Writing <span class=\"fl-inline\">H=E_0 I-A\\sigma_x</span> isolates the common energy. Every localized output amplitude contains <span class=\"fl-inline\">e^{-iE_0t/\\hbar}</span>, whose absolute square is one. Only the difference between the two stationary phase rates affects transfer.</p>",
  "other": {
   "A": "<p>In a localized state the mean energy equals the diagonal entry <span class=\"fl-inline\">E_0</span>, which can be nonzero.</p>",
   "B": "<p>Opposite phases would affect the relative phase. The common term has identical diagonal entries.</p>",
   "D": "<p>The factor disappears in the modulus square at each instant, even before a single transfer.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 10,
  "why": "<p>If the input is exactly <span class=\"fl-inline\">|j\\rangle</span>, the initial slope of a different coefficient is</p><span class=\"fl-display\">\\dot C_i(0)=-iH_{ij}/\\hbar.</span><p>Thus <span class=\"fl-inline\">H_{ij}</span> sets the complex rate of amplitude transfer after division by <span class=\"fl-inline\">i\\hbar</span>. It has dimensions of energy.</p>",
  "other": {
   "A": "<p>For a finite coupling the short-time probability starts as <span class=\"fl-inline\">\\lvert H_{ij}\\rvert^2 t^2/\\hbar^2</span>. Its slope at zero is zero.</p>",
   "C": "<p>In an energy eigenbasis all off-diagonal entries vanish while the energy spectrum stays the same.</p>",
   "D": "<p>With only <span class=\"fl-inline\">C_j</span> populated, the <span class=\"fl-inline\">j</span> row gives <span class=\"fl-inline\">i\\hbar\\dot C_j=H_{jj}</span>. The element <span class=\"fl-inline\">H_{ij}</span> feeds a different row.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 11,
  "why": "<p>For a retained unstable component with effective energy <span class=\"fl-inline\">E-i\\hbar\\Gamma/2</span>, where <span class=\"fl-inline\">\\Gamma&gt;0</span> is a decay rate,</p><span class=\"fl-display\">C(t)=C(0)e^{-iEt/\\hbar}e^{-\\Gamma t/2}.</span><p>The survival probability falls as <span class=\"fl-inline\">e^{-\\Gamma t}</span> because the missing norm represents probability in discarded channels.</p>",
  "other": {
   "A": "<p>This energy decreases the norm of a state initially in this mode. The full evolution would also have to account for the decay products.</p>",
   "B": "<p>A real offset rotates a phase. The negative imaginary part instead multiplies the amplitude by a decaying real factor.</p>",
   "C": "<p>The modulus squared of the retained component decays. Pure dephasing would leave that population unchanged.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 11,
  "why": "<p>Retain the two low-lying inversion states within a specified molecular manifold. This works while the preparation and perturbation leave other states negligibly populated and any appreciable virtual corrections are included in the effective parameters.</p>",
  "other": {
   "A": "<p>Resolving a doublet identifies two levels. A later pulse can still excite a third one.</p>",
   "B": "<p>Appreciable transitions into other manifolds require additional amplitudes or an explicit model for their loss.</p>",
   "D": "<p>Far from resonance, weak couplings can produce small energy shifts with negligible real population transfer. Exact decoupling is a stronger condition than needed.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 11,
  "why": "<p>Swapping the two states conjugates the overlap. If the original value is <span class=\"fl-inline\">(1+i)/2</span>, the new one is <span class=\"fl-inline\">(1-i)/2</span>. Both absolute squares are <span class=\"fl-inline\">1/2</span>, but the amplitudes have different phases.</p>",
  "other": {
   "A": "<p>Exchanging the states leaves the probability fixed. The imaginary part of the amplitude changes sign.</p>",
   "C": "<p>A minus sign would reverse both parts. Conjugation leaves the real part <span class=\"fl-inline\">1/2</span> unchanged.</p>",
   "D": "<p>This is the squared modulus of either amplitude. It contains no information about the direction of the phase.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 12,
  "why": "<p>Multiplying the ket by <span class=\"fl-inline\">e^{i\\alpha}</span> changes the bra by <span class=\"fl-inline\">e^{-i\\alpha}</span>. In the resulting overlap,</p><span class=\"fl-display\">\\langle\\psi'|\\psi'\\rangle=e^{-i\\alpha}e^{i\\alpha}\\langle\\psi|\\psi\\rangle=1.</span><p>The state is still normalized for every real <span class=\"fl-inline\">\\alpha</span>.</p>",
  "other": {
   "B": "<p>This counts only the real part of the multiplier. The imaginary part adds <span class=\"fl-inline\">\\sin^2\\alpha</span>.</p>",
   "C": "<p>The bra changes as well as the ket. Its conjugate phase cancels the phase of the ket.</p>",
   "D": "<p>This would multiply the bra and ket by the same factor. At <span class=\"fl-inline\">\\alpha=\\pi/2</span> the result would even be negative.</p>"
  }
 },
 "MCQ-28": {
  "answer": "D",
  "page": 12,
  "why": "<p>Each bra produces the coefficient <span class=\"fl-inline\">\\langle i|\\psi\\rangle</span>, and multiplying by the corresponding ket restores its direction. For example, components <span class=\"fl-inline\">(1,i)/\\sqrt2</span> reconstruct <span class=\"fl-inline\">(|1\\rangle+i|2\\rangle)/\\sqrt2</span>. Replacing them by the probabilities <span class=\"fl-inline\">(1/2,1/2)</span> would lose the relative phase.</p>",
  "other": {
   "A": "<p>This keeps only one basis direction. The complete sum also restores the second component.</p>",
   "B": "<p>Forming <span class=\"fl-inline\">\\langle\\psi\\vert j\\rangle</span> would conjugate each coefficient. The projector uses <span class=\"fl-inline\">\\langle j\\vert\\psi\\rangle</span>.</p>",
   "C": "<p>These are the two outcome probabilities. Reconstructing the ket also needs their relative phase.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 13,
  "why": "<p>Under a passive unitary change the component columns of the state and the detector both transform. If they are <span class=\"fl-inline\">C</span> and <span class=\"fl-inline\">D</span>, respectively, then</p><span class=\"fl-display\">(UD)^\\dagger(UC)=D^\\dagger U^\\dagger U C=D^\\dagger C.</span><p>Hence a change in the coordinate lists need not produce any change in measured probabilities.</p>",
  "other": {
   "B": "<p>A swap of two basis labels exchanges the corresponding rows of both columns without changing the experiment.</p>",
   "C": "<p>The two factors from a common unitary basis change multiply to the identity. Even the complex phase of the overlap is preserved.</p>",
   "D": "<p>Conjugation would follow from exchanging the preparation and test. Here their order stays fixed.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 13,
  "why": "<p>For real components, <span class=\"fl-inline\">D_i^*=D_i</span> and hence <span class=\"fl-inline\">D^\\dagger C=D^{\\mathsf T}C</span>. Negative signs still matter. The real columns <span class=\"fl-inline\">(1,1)/\\sqrt2</span> and <span class=\"fl-inline\">(1,-1)/\\sqrt2</span> have zero overlap, although their component magnitudes coincide.</p>",
  "other": {
   "A": "<p>A basis transformation can make the columns complex. For example, <span class=\"fl-inline\">D=(i,0)^{\\mathsf T}</span> has <span class=\"fl-inline\">D^\\dagger D=1</span> but <span class=\"fl-inline\">D^{\\mathsf T}D=-1</span>.</p>",
   "B": "<p>Taking magnitudes turns two opposite signs into two plus signs. An overlap that originally vanished by cancellation can then become one.</p>",
   "C": "<p>A real unit column has overlap one with itself. Reality alone places no orthogonality constraint on two vectors.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 13,
  "why": "<p>Substituting <span class=\"fl-inline\">C=SC'</span> in the expectation value gives</p><span class=\"fl-display\">C^\\dagger A C=C'^\\dagger(S^\\dagger A S)C'.</span><p>The expression in parentheses is the matrix in the new basis. Its entries are the old operator evaluated between pairs of new basis vectors.</p>",
  "other": {
   "A": "<p>This is the inverse transformation. It would accompany the opposite convention <span class=\"fl-inline\">C'=SC</span>.</p>",
   "B": "<p>Left multiplication changes the output coordinates alone. The input must first be expressed in the old basis.</p>",
   "D": "<p>For complex bases the new bras carry conjugated entries. A plain transpose can even change the matrix of the identity.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 14,
  "why": "<p>For a pure product, <span class=\"fl-inline\">C_{ij}=a_i b_j</span> has rank one. For example, the normalized two-qubit coefficient matrix <span class=\"fl-inline\">\\operatorname{diag}(1,1)/\\sqrt2</span> has rank two, so its state is entangled.</p>",
  "other": {
   "A": "<p>A mixture would have no coherence between the configurations. Here the amplitudes can interfere in another measurement basis.</p>",
   "B": "<p>That product also populates <span class=\"fl-inline\">01</span> and <span class=\"fl-inline\">10</span>, each with probability <span class=\"fl-inline\">1/4</span>.</p>",
   "D": "<p>Independent basis changes multiply the coefficient matrix on its two sides by invertible matrices. Its rank stays two.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 14,
  "why": "<p>In the energy basis <span class=\"fl-inline\">H|n\\rangle=E_n|n\\rangle</span>. With time-independent <span class=\"fl-inline\">H</span>, each coefficient evolves separately as <span class=\"fl-inline\">c_n(t)=e^{-iE_nt/\\hbar}c_n(0)</span>, with no coupled equations left to solve.</p>",
  "other": {
   "B": "<p>This makes the initial column simple, but other components can immediately develop if that ket is coupled to them.</p>",
   "C": "<p>This simplifies the readout. A noncommuting Hamiltonian can still mix the measurement outcomes during evolution.</p>",
   "D": "<p>Orthogonality sets <span class=\"fl-inline\">\\langle i\\vert j\\rangle</span> to zero for distinct labels. It does not set <span class=\"fl-inline\">\\langle i\\vert H\\vert j\\rangle</span> to zero.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 14,
  "why": "<p>If the collision energy and other couplings are too small to excite the atom appreciably, one can keep a fixed internal ground state and propagate its center-of-mass wave packet. Recheck the approximation near a resonance or when virtual excitation matters.</p>",
  "other": {
   "A": "<p>That would discard the binding that keeps the atom in its ground state at these energies.</p>",
   "B": "<p>A fixed nucleus suppresses the motion needed to describe recoil of the atom.</p>",
   "D": "<p>Even without internal excitation the atom can exchange translational momentum with the scatterer.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 15,
  "why": "<p>The first device produces <span class=\"fl-inline\">A|\\phi\\rangle</span>. Feeding that output into the second gives <span class=\"fl-inline\">B(A|\\phi\\rangle)=(BA)|\\phi\\rangle</span>. For a concrete check, a phase flip before a superposition is created can have a different effect from one applied afterward.</p>",
  "other": {
   "B": "<p>This acts with <span class=\"fl-inline\">B</span> first. For example, a phase flip changes the relative sign only if the superposition has already been prepared.</p>",
   "C": "<p>The two stages are successive operations on the same input. A sum of amplitudes would describe alternative paths leading to one output.</p>",
   "D": "<p>This would use the adjoint of the second operation. A unitary <span class=\"fl-inline\">B^\\dagger</span> sends the second device’s output backward to its input.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 15,
  "why": "<p>Write <span class=\"fl-inline\">U=U(t_2,t_1)</span>. Evolution back to the initial time must undo <span class=\"fl-inline\">U</span> on every state. Since <span class=\"fl-inline\">U^\\dagger U=I</span>, the backward map is <span class=\"fl-inline\">U^\\dagger</span>.</p>",
  "other": {
   "A": "<p>A second forward step gives <span class=\"fl-inline\">U^2</span>. A phase of <span class=\"fl-inline\">i</span> on one component would become <span class=\"fl-inline\">-1</span> instead of returning to one.</p>",
   "B": "<p>Transposition alone leaves complex diagonal phases unchanged. The inverse needs their complex conjugates.</p>",
   "D": "<p>For a real rotation the conjugated matrix is the original rotation. Undoing the rotation generally requires its transpose.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 15,
  "why": "<p>For constant <span class=\"fl-inline\">H</span>, divide <span class=\"fl-inline\">t</span> into <span class=\"fl-inline\">N</span> equal steps. The short-time equation gives the limit</p><span class=\"fl-display\">\\lim_{N\\to\\infty}\\left(I-\\frac{iHt}{N\\hbar}\\right)^N=e^{-iHt/\\hbar}.</span><p>Differentiating the exponential recovers the evolution equation. On an energy eigenvector it gives precisely the phase <span class=\"fl-inline\">e^{-iEt/\\hbar}</span>.</p>",
  "other": {
   "A": "<p>This is only a linear approximation, with a sign appropriate to the inverse step.</p>",
   "C": "<p>The even terms alone cannot yield the required first derivative at zero time.</p>",
   "D": "<p>This is the inverse evolution for a time-independent Hamiltonian.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 16,
  "why": "<p>For a constant diagonal Hamiltonian each equation closes on one coefficient, <span class=\"fl-inline\">i\\hbar\\dot C_j=E_j C_j</span>. Integration gives</p><span class=\"fl-display\">C_j(t)=C_j(0)e^{-iE_jt/\\hbar}.</span><p>Each population stays fixed. If two occupied components have different energies, their relative phase can still change a measurement made in another basis.</p>",
  "other": {
   "A": "<p>An occupied level with nonzero energy acquires a phase even when its population stays fixed.</p>",
   "C": "<p>Occupying two different diagonal energies gives a relative phase rate proportional to their difference.</p>",
   "D": "<p>The component equations have no transfer terms. Relaxation would require physics beyond this isolated diagonal evolution.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 16,
  "why": "<p>Hermiticity requires <span class=\"fl-inline\">H_{21}=H_{12}^*</span>. Complex conjugation reverses the phase and preserves the real magnitude. For instance, <span class=\"fl-inline\">H_{12}=ir</span> implies <span class=\"fl-inline\">H_{21}=-ir</span>, keeping both expectation values and the eigenenergies real.</p>",
  "other": {
   "A": "<p>This works only when <span class=\"fl-inline\">H_{12}</span> is real. In general its imaginary part changes sign.</p>",
   "B": "<p>An extra minus sign is the anti-Hermitian relation.</p>",
   "C": "<p>Squaring the magnitude removes all phase information and has the wrong dimensions for a Hamiltonian entry.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 17,
  "why": "<p>An offset <span class=\"fl-inline\">\\delta|1\\rangle\\langle1|</span> leaves the second diagonal entry alone. Without mixing, it adds <span class=\"fl-inline\">-\\delta t/\\hbar</span> to the phase of component 1 relative to 2. With mixing, it can alter the amount of population transfer.</p>",
  "other": {
   "A": "<p>The second state receives no offset. A common phase would require shifting both diagonal entries by the same amount.</p>",
   "B": "<p>Without mixing, unequal diagonal energies still rotate the two occupied phase factors at different rates.</p>",
   "C": "<p>A diagonal Hamiltonian preserves the initial populations, even if one is three times the other.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 17,
  "why": "<p>The ratio of component 2 to component 1 acquires <span class=\"fl-inline\">e^{-i(E_2-E_1)t/\\hbar}</span>. Projecting onto a superposition of the two can turn that phase into oscillating counts while an energy measurement shows constant populations.</p>",
  "other": {
   "B": "<p>A test that overlaps both levels has an interference term. The phase difference of the two amplitudes changes with time.</p>",
   "C": "<p>A common energy shift changes this sum. In the interference term one component is conjugated, so the common shift drops out.</p>",
   "D": "<p>Both phase factors have unit modulus. The original relative phase returns after a full cycle.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 17,
  "why": "<p>A field coupling with opposite signs to the two localized dipoles changes the diagonal entries to <span class=\"fl-inline\">E_0+\\delta</span> and <span class=\"fl-inline\">E_0-\\delta</span>. The diagonal difference is <span class=\"fl-inline\">2\\delta</span> even if the tunneling matrix element is unchanged.</p>",
  "other": {
   "A": "<p>This counts only the shift of the first configuration. The second energy moves by the same amount in the opposite direction.</p>",
   "B": "<p>The sum of the two shifts vanishes. Their difference gives the energy bias between the two equally normalized configurations.</p>",
   "D": "<p>This is the gap after diagonalization. It includes tunneling and stays positive when the bias is reversed.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 18,
  "why": "<p>Use <span class=\"fl-inline\">S=\\operatorname{diag}(1,-1)</span>. The new Hamiltonian <span class=\"fl-inline\">S^\\dagger H S</span> reverses the off-diagonal signs but has the same spectrum. Applying <span class=\"fl-inline\">S^\\dagger</span> to both preparation and test columns leaves their overlap unchanged.</p>",
  "other": {
   "B": "<p>The columns for symmetric and antisymmetric combinations change appearance. The parity operator also transforms, keeping each physical parity paired with its original energy.</p>",
   "C": "<p>The sign of the second ket also appears on its bra. The two signs cancel in <span class=\"fl-inline\">H_{22}</span>, and <span class=\"fl-inline\">H_{11}</span> is untouched.</p>",
   "D": "<p>The second coefficient changes sign while its modulus stays fixed. A rephasing does not exchange the labels.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 18,
  "why": "<p>Dividing the upper-state phase by the lower-state phase gives</p><span class=\"fl-display\">\\frac{e^{-i(E_0+A)t/\\hbar}}{e^{-i(E_0-A)t/\\hbar}}=e^{-2iAt/\\hbar}.</span><p>Its angular rate has magnitude <span class=\"fl-inline\">2A/\\hbar</span>, the beat frequency expressed in radians per unit time.</p>",
  "other": {
   "B": "<p>In a frame rotating with the midpoint energy, each phase moves at this rate. The two move in opposite directions.</p>",
   "C": "<p>Both phases contain the same contribution from <span class=\"fl-inline\">E_0</span>. It divides out of the ratio of their phase factors.</p>",
   "D": "<p>This is the beat frequency in cycles per second. Multiply by <span class=\"fl-inline\">2\\pi</span> to obtain radians per second.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 18,
  "why": "<p>When <span class=\"fl-inline\">A=0</span> the Hamiltonian becomes <span class=\"fl-inline\">E_0 I</span>. The state <span class=\"fl-inline\">e^{-iE_0t/\\hbar}|1\\rangle</span> has zero overlap with <span class=\"fl-inline\">|2\\rangle</span> for every time, so the localized population stays put.</p>",
  "other": {
   "A": "<p>The common energy rotates both configurations by the same phase. The relative angular frequency is zero.</p>",
   "C": "<p>Equal energies do not impose equal populations. Any initial superposition is stationary in this degenerate pair.</p>",
   "D": "<p>The effective Hamiltonian is a real multiple of the identity. There is no amplitude transfer to any decay channel.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 19,
  "why": "<p>Twice the first transfer time is <span class=\"fl-inline\">\\pi\\hbar/A</span>. Substitution gives <span class=\"fl-inline\">P_2=\\sin^2\\pi=0</span> and <span class=\"fl-inline\">P_1=1</span>. The state can differ from the initial ket by a global phase.</p>",
  "other": {
   "B": "<p>Coherent tunneling continues after the first maximum. The second interval transfers the population back.</p>",
   "C": "<p>Evolution in the isolated doublet preserves purity. Even the equal populations seen halfway to a transfer have a definite relative phase.</p>",
   "D": "<p>At <span class=\"fl-inline\">2t_*</span> the column acquires a factor <span class=\"fl-inline\">-e^{-iE_0(2t_*)/\\hbar}</span>. For <span class=\"fl-inline\">E_0=0</span> it returns with a minus sign.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 19,
  "why": "<p>With shifts <span class=\"fl-inline\">\\pm\\delta</span>, the characteristic equation is <span class=\"fl-inline\">(E-E_0)^2=A^2+\\delta^2</span>. Writing <span class=\"fl-inline\">R=\\sqrt{A^2+\\delta^2}</span>, the traceless part of <span class=\"fl-inline\">H</span> squares to <span class=\"fl-inline\">R^2 I</span>. Its exponential gives</p><span class=\"fl-display\">P_2(t)=\\frac{A^2}{R^2}\\sin^2\\!\\left(\\frac{Rt}{\\hbar}\\right).</span><p>The splitting and maximum transfer are therefore</p><span class=\"fl-display\">\\Delta E=2\\sqrt{A^2+\\delta^2},\\quad P_{2,\\max}=\\frac{A^2}{A^2+\\delta^2}.</span><p>Here <span class=\"fl-inline\">\\delta=A</span> gives <span class=\"fl-inline\">R=\\sqrt2 A</span>. The splitting increases by a factor of <span class=\"fl-inline\">\\sqrt2</span>, and at most half of the population transfers.</p>",
  "other": {
   "A": "<p>The bias changes the diagonal difference. The new gap includes the bias and the coupling in quadrature.</p>",
   "B": "<p>The level spacing is correct, but a biased starting configuration now has unequal weights in the two eigenstates. Transfer is incomplete.</p>",
   "D": "<p>The two contributions enter the squared gap as a sum of squares. Adding their magnitudes overestimates the splitting.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 20,
  "why": "<p>In an energy basis <span class=\"fl-inline\">H_{ij}=E_j\\delta_{ij}</span>. For ammonia a localized input still has two energy components. After they take different phases, projecting back onto the localized basis recovers the oscillation.</p>",
  "other": {
   "A": "<p>In an eigenbasis <span class=\"fl-inline\">H</span> multiplies each basis ket by its eigenvalue. Matrix elements between distinct orthogonal eigenstates vanish.</p>",
   "B": "<p>A localized test combines amplitudes from two energy levels, so it can see their changing phase difference.</p>",
   "D": "<p>A diagonal matrix can have unequal entries. The energy gap is invariant under the basis change.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 20,
  "why": "<p>Resolving all decay channels turns survival loss into population transfer. For an initially normalized closed state, the Hermitian evolution satisfies</p><span class=\"fl-display\">P_{\\rm parent}+\\sum_f P_{{\\rm products},f}=1</span><p>when the listed orthogonal alternatives exhaust the space. The parent probability alone can decrease.</p>",
  "other": {
   "A": "<p>Loss from the parent is balanced by population appearing in the product channels.</p>",
   "B": "<p>Unitarity preserves the sum of probabilities. Off-diagonal couplings can move amplitude from one channel to another.</p>",
   "C": "<p>A Hermitian Hamiltonian has real diagonal entries. A complex decay energy can arise in an effective model that omits the products.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 20,
  "why": "<p>The two-level truncation assumes weak excitation of every other state. Near a transition with a nonzero coupling, the drive can build amplitude in an omitted level. A useful check is whether <span class=\"fl-inline\">P_1+P_2</span> stays close to one during the experiment.</p>",
  "other": {
   "A": "<p>A virtual shift can change the effective splitting even when little population ever reaches another level.</p>",
   "B": "<p>That balance is consistent with a closed pair and can occur during ordinary inversion.</p>",
   "C": "<p>A nonzero energy gap produces phase evolution within the two-state model itself.</p>"
  }
 },
 "FRQ-01": {
  "page": 21,
  "why": "<p><b>(a)</b> Prepare the unit ket <span class=\"fl-inline\">|\\psi\\rangle</span> and test the unit ket <span class=\"fl-inline\">|\\phi\\rangle</span> with its projector. The amplitude for success is <span class=\"fl-inline\">z=\\langle\\phi|\\psi\\rangle</span>, conjugate-linear in the test state and linear in the preparation.</p><p><b>(b)</b> In a common orthonormal basis the bra coefficients are conjugated. Exchanging the roles gives</p><span class=\"fl-display\">z=\\sum_i\\phi_i^*\\psi_i,\\quad\\langle\\psi|\\phi\\rangle=\\sum_i\\psi_i^*\\phi_i=z^*.</span><p><b>(c)</b> Both probabilities are <span class=\"fl-inline\">zz^*=|z|^2</span>. In an experiment where two full route amplitudes <span class=\"fl-inline\">u</span> and <span class=\"fl-inline\">v</span> lead to the same outcome, <span class=\"fl-inline\">|u+v|^2</span> includes <span class=\"fl-inline\">2\\operatorname{Re}(u^*v)</span>. An overlap entering one route can therefore affect the fringe through the relative phase.</p><p><b>(d)</b> Rephase <span class=\"fl-inline\">\\psi</span> by <span class=\"fl-inline\">e^{i\\beta}</span> and <span class=\"fl-inline\">\\phi</span> by <span class=\"fl-inline\">e^{i\\alpha}</span>. Then <span class=\"fl-inline\">z'=e^{i(\\beta-\\alpha)}z</span> and <span class=\"fl-inline\">|z'|=|z|</span>. In the closed product</p><span class=\"fl-display\">B=\\langle\\phi|\\psi\\rangle\\langle\\chi|\\phi\\rangle\\langle\\psi|\\chi\\rangle</span><p>each state occurs once as a ket and once as a bra. All three independent phases cancel.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Label preparation and test. Specify normalization. Give the ordered overlap.</li><li><b>Part (b), 3 points.</b> Expand the forward product. Conjugate the proper components in reverse. Identify conjugate symmetry.</li><li><b>Part (c), 3 points.</b> Use modulus squares. Show reciprocal probabilities agree. Exhibit a coherent cross term.</li><li><b>Part (d), 3 points.</b> Transform the open amplitude. Preserve its modulus. Cancel the phases around the loop.</li></ul><h4>Alternative approach</h4><p>Component or abstract bra-ket derivations are acceptable.</p><h4>Common errors</h4><p>A complex number and its conjugate have the same magnitude. Identifying them as amplitudes can reverse a measurable interference phase.</p>"
 },
 "FRQ-02": {
  "page": 22,
  "why": "<p><b>(a)</b> The column <span class=\"fl-inline\">v=(1,i)^T</span> gives coordinates of an unnormalized ket in the stated basis. A physical pure state is a ray, with normalized representatives differing by a common phase. The bra is the dual obtained by taking the adjoint.</p><p><b>(b)</b> Compute <span class=\"fl-inline\">v^\\dagger v=1+(-i)i=2</span>. Divide by the norm and conjugate the normalized column to form the row.</p><span class=\"fl-display\">|\\psi\\rangle=\\frac1{\\sqrt2}\\binom{1}{i},\\quad\\langle\\psi|=\\frac1{\\sqrt2}(1,-i).</span><p><b>(c)</b> The squared moduli are <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">1/2</span>, summing to one. For either coordinate <span class=\"fl-inline\">|e^{i\\chi}C_j|^2=e^{-i\\chi}e^{i\\chi}|C_j|^2=|C_j|^2</span>.</p><p><b>(d)</b> Change the lower coordinate to <span class=\"fl-inline\">ie^{i\\delta}/\\sqrt2</span>. Test in the transverse basis <span class=\"fl-inline\">(1,\\pm i)^T/\\sqrt2</span>. Conjugating the test rows gives</p><span class=\"fl-display\">A_{\\pm y}=\\frac{1\\pm e^{i\\delta}}2,\\quad P_{\\pm y}=\\frac{1\\pm\\cos\\delta}2.</span><p>A relative shift of <span class=\"fl-inline\">\\pi</span> changes certain <span class=\"fl-inline\">+y</span> into certain <span class=\"fl-inline\">-y</span> without changing the original populations.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the column in its basis. Explain the ray. Distinguish the dual.</li><li><b>Part (b), 3 points.</b> Evaluate the Hermitian norm. Normalize the ket. Construct the conjugate row.</li><li><b>Part (c), 3 points.</b> Give both probabilities. Check their sum. Cancel the common phase.</li><li><b>Part (d), 3 points.</b> Introduce a relative phase. Project in a transverse basis. Show a measurable change in counts.</li></ul><h4>Alternative approach</h4><p>Direct component normalization or projector language is acceptable.</p><h4>Common errors</h4><p>The transpose lacks complex conjugation. Using it as the bra here would give a spurious zero norm.</p>"
 },
 "FRQ-03": {
  "page": 23,
  "why": "<p><b>(a)</b> An orthonormal basis has <span class=\"fl-inline\">\\langle i|j\\rangle=\\delta_{ij}</span>. Completeness means <span class=\"fl-inline\">\\sum_i|i\\rangle\\langle i|=I</span> on the model space. Define the projection amplitude <span class=\"fl-inline\">C_i=\\langle i|\\psi\\rangle</span>.</p><p><b>(b)</b> Apply the identity to the ket. Each projector selects its component along one basis vector.</p><span class=\"fl-display\">|\\psi\\rangle=\\sum_i |i\\rangle\\langle i|\\psi\\rangle=\\sum_i C_i|i\\rangle.</span><p>Taking the inner product with <span class=\"fl-inline\">\\langle j|</span> recovers <span class=\"fl-inline\">C_j</span>.</p><p><b>(c)</b> For a normalized input take the conjugate row times the reconstructed column.</p><span class=\"fl-display\">1=\\sum_{ij}C_i^*C_j\\delta_{ij}=\\sum_i|C_i|^2.</span><p>Every term is real and nonnegative. The basis outcomes exhaust the total probability.</p><p><b>(d)</b> Dropping projector <span class=\"fl-inline\">m</span> leaves <span class=\"fl-inline\">P=I-|m\\rangle\\langle m|</span>, giving</p><span class=\"fl-display\">\\langle P\\rangle=1-|C_m|^2.</span><p>The missing probability is exactly <span class=\"fl-inline\">|C_m|^2</span>. It can be zero for a particular state even when the basis is incomplete.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> State orthonormality. Resolve the identity. Define the coefficients.</li><li><b>Part (b), 3 points.</b> Insert the projector sum. Reconstruct the ket. Verify a coefficient by projection.</li><li><b>Part (c), 3 points.</b> Expand the norm. Collapse the double sum. Establish positivity and unit total.</li><li><b>Part (d), 3 points.</b> Define the retained projector. Compute its weight. Interpret the omitted term.</li></ul><h4>Alternative approach</h4><p>Operator or component reconstruction is acceptable.</p><h4>Common errors</h4><p>Renormalizing the truncated ket computes conditional probabilities and hides the amount of missing weight.</p>"
 },
 "FRQ-04": {
  "page": 24,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">C</span> for the prepared ket’s component column and <span class=\"fl-inline\">D</span> for that of the outcome ket. The overlap for detecting <span class=\"fl-inline\">D</span> in state <span class=\"fl-inline\">C</span> is <span class=\"fl-inline\">\\langle D|C\\rangle</span>. The outcome bra is the conjugate row <span class=\"fl-inline\">D^\\dagger</span>, so its entries are <span class=\"fl-inline\">D_i^*</span>.</p><p><b>(b)</b> Expand <span class=\"fl-inline\">|C\\rangle=\\sum_j C_j|j\\rangle</span> and <span class=\"fl-inline\">\\langle D|=\\sum_i D_i^*\\langle i|</span>. In an orthonormal basis <span class=\"fl-inline\">\\langle i|j\\rangle=\\delta_{ij}</span>, so</p><span class=\"fl-display\">\\langle D|C\\rangle=\\sum_{i,j}D_i^*C_j\\delta_{ij}=\\sum_i D_i^*C_i=D^\\dagger C.</span><p><b>(c)</b> Reversing the states conjugates the sum, <span class=\"fl-inline\">C^\\dagger D=(D^\\dagger C)^*</span>. For nonzero <span class=\"fl-inline\">D</span> choose <span class=\"fl-inline\">\\lambda=(D^\\dagger C)/(D^\\dagger D)</span>. The nonnegative squared distance from the projection is</p><span class=\"fl-display\">0\\le\\|C-\\lambda D\\|^2=C^\\dagger C-\\frac{|D^\\dagger C|^2}{D^\\dagger D}.</span><p>Thus <span class=\"fl-inline\">|D^\\dagger C|^2\\le(C^\\dagger C)(D^\\dagger D)</span>. The inequality also holds when <span class=\"fl-inline\">D=0</span>. For normalized states the probability of the outcome <span class=\"fl-inline\">D</span> is <span class=\"fl-inline\">|D^\\dagger C|^2</span>, between zero and one.</p><p><b>(d)</b> Under a passive unitary basis change <span class=\"fl-inline\">C'=S^\\dagger C</span> and <span class=\"fl-inline\">D'=S^\\dagger D</span>. Transform the bra too, giving</p><span class=\"fl-display\">(D')^\\dagger C'=D^\\dagger SS^\\dagger C=D^\\dagger C.</span><p>The amplitude already agrees before taking an absolute square.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the preparation. Identify the projected outcome. Conjugate the outcome column.</li><li><b>Part (b), 3 points.</b> Expand both states. Apply the basis inner product. Give the ordered single sum.</li><li><b>Part (c), 3 points.</b> Show conjugate symmetry. Prove Cauchy–Schwarz by a nonnegative norm. Interpret the normalized probability.</li><li><b>Part (d), 3 points.</b> Transform both columns. Take the adjoint in the correct order. Eliminate the unitary pair.</li></ul><h4>Alternative approach</h4><p>An orthogonal decomposition of <span class=\"fl-inline\">C</span> into components parallel and perpendicular to <span class=\"fl-inline\">D</span> gives the same inequality and identifies the equality case.</p><h4>Common errors</h4><p>A transpose without complex conjugation fails for complex states. Interchanging the preparation and outcome preserves the probability but generally conjugates the amplitude.</p>"
 },
 "FRQ-05": {
  "page": 25,
  "why": "<p><b>(a)</b> Use a passive change with columns of <span class=\"fl-inline\">S</span> equal to the new orthonormal basis vectors expressed in the old basis. The same physical state then has old components <span class=\"fl-inline\">C=SC'</span> and new components <span class=\"fl-inline\">C'=S^\\dagger C</span>, since <span class=\"fl-inline\">S^\\dagger S=I</span>.</p><p><b>(b)</b> An operator maps the old components to <span class=\"fl-inline\">AC</span>. To represent that output in the new basis use <span class=\"fl-inline\">S^\\dagger AC=S^\\dagger AS C'</span>. Thus <span class=\"fl-inline\">A'=S^\\dagger AS</span>. For a normalized state,</p><span class=\"fl-display\">(C')^\\dagger A'C'=C^\\dagger SS^\\dagger AS S^\\dagger C=C^\\dagger AC.</span><p>The same argument with <span class=\"fl-inline\">A=I</span> proves norm preservation.</p><p><b>(c)</b> For an explicit check take <span class=\"fl-inline\">C=(1,0)^T</span>, <span class=\"fl-inline\">A=\\operatorname{diag}(1,-1)</span> and <span class=\"fl-inline\">S</span> the balanced real matrix with rows <span class=\"fl-inline\">(1,1)/\\sqrt2</span> and <span class=\"fl-inline\">(1,-1)/\\sqrt2</span>. Then <span class=\"fl-inline\">C'=(1,1)^T/\\sqrt2</span> has unit norm and <span class=\"fl-inline\">A'</span> swaps its components. Both expectations are one. Generally,</p><span class=\"fl-display\">\\det(A'-\\lambda I)=\\det\\!\\left[S^\\dagger(A-\\lambda I)S\\right]=\\det(A-\\lambda I).</span><p>The determinant factors of <span class=\"fl-inline\">S^\\dagger</span> and <span class=\"fl-inline\">S</span> multiply to unity. All eigenvalues and their multiplicities are preserved.</p><p><b>(d)</b> For an invertible nonunitary basis matrix <span class=\"fl-inline\">M</span>, write <span class=\"fl-inline\">C=Mc</span> and <span class=\"fl-inline\">D=Md</span>. The physical inner product is <span class=\"fl-inline\">C^\\dagger D=c^\\dagger Gd</span>, where <span class=\"fl-inline\">G=M^\\dagger M</span> is a positive Gram matrix. With <span class=\"fl-inline\">B=M^{-1}AM</span>,</p><span class=\"fl-display\">\\langle A\\rangle=\\frac{c^\\dagger GBc}{c^\\dagger Gc},\\qquad B^\\dagger G=GB\\quad(A^\\dagger=A).</span><p>Indeed <span class=\"fl-inline\">GB=M^\\dagger AM</span>, Hermitian for Hermitian <span class=\"fl-inline\">A</span>. Using the ordinary dot product on <span class=\"fl-inline\">c,d</span> would generally change norms and predictions.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the passive convention. Identify the columns of the unitary. Transform the state column.</li><li><b>Part (b), 3 points.</b> Derive the similarity transformation. Substitute the transformed state and operator. Cancel the adjacent unitary pairs.</li><li><b>Part (c), 3 points.</b> Calculate an expectation in both bases. Verify the norm. Prove the spectrum is unchanged.</li><li><b>Part (d), 3 points.</b> Derive the Gram matrix. Write the metric-weighted expectation. Derive the new Hermiticity condition.</li></ul><h4>Alternative approach</h4><p>An active description can be used if the entire preparation and measurement are rotated consistently. The inverse basis convention exchanges <span class=\"fl-inline\">S</span> with <span class=\"fl-inline\">S^\\dagger</span>.</p><h4>Common errors</h4><p>The identity <span class=\"fl-inline\">M^{-1}=M^\\dagger</span> requires unitarity. A nonorthogonal basis preserves physics only with the corresponding inner product.</p>"
 },
 "FRQ-06": {
  "page": 26,
  "why": "<p><b>(a)</b> The ordered product basis is <span class=\"fl-inline\">|00\\rangle,|01\\rangle,|10\\rangle,|11\\rangle</span>, with subsystem A first. A product ket has <span class=\"fl-inline\">C_{ij}=a_i b_j</span>, so its nonzero coefficient matrix has rank one.</p><p><b>(b)</b> Arrange the coefficients by A rows and B columns.</p><span class=\"fl-display\">C=\\begin{pmatrix}C_{00}&amp;C_{01}\\\\C_{10}&amp;C_{11}\\end{pmatrix}.</span><p>For a normalized pure state, <span class=\"fl-inline\">\\det C=C_{00}C_{11}-C_{01}C_{10}=0</span> exactly when the columns are dependent. Use a nonzero column as <span class=\"fl-inline\">a</span> and its column multipliers as <span class=\"fl-inline\">b</span> to obtain <span class=\"fl-inline\">C=ab^T</span>.</p><p><b>(c)</b> For <span class=\"fl-inline\">|\\Phi^+\\rangle=(|00\\rangle+|11\\rangle)/\\sqrt2</span>, the matrix is <span class=\"fl-inline\">I/\\sqrt2</span>. Its determinant is <span class=\"fl-inline\">1/2</span>, so the state is entangled. No pair of independent pure subsystem kets generates those coefficients.</p><p><b>(d)</b> Let <span class=\"fl-inline\">|u\\rangle=\\alpha|0\\rangle+\\beta|1\\rangle</span> be either normalized A basis vector. Its outcome leaves the unnormalized B ket</p><span class=\"fl-display\">{}_A\\langle u|\\Phi^+\\rangle=\\frac{\\alpha^*|0\\rangle+\\beta^*|1\\rangle}{\\sqrt2}.</span><p>The squared norm is <span class=\"fl-inline\">1/2</span>. For the real rotated basis <span class=\"fl-inline\">|\\pm\\rangle=(|0\\rangle\\pm|1\\rangle)/\\sqrt2</span>, B is therefore <span class=\"fl-inline\">|+\\rangle</span> or <span class=\"fl-inline\">|-\\rangle</span> conditioned on the matching result.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> List the joint basis. Define the factorization. State the rank criterion.</li><li><b>Part (b), 3 points.</b> Assemble the array. Evaluate the determinant test. Explain how dependence yields a product.</li><li><b>Part (c), 3 points.</b> Specify the Bell state. Calculate its determinant. Rule out independent pure states.</li><li><b>Part (d), 3 points.</b> Rotate the test on A. Compute its probability. Normalize and identify the conditional B state.</li></ul><h4>Alternative approach</h4><p>Rank, factorization, or Schmidt arguments are acceptable.</p><h4>Common errors</h4><p>The product test uses a transpose. Projecting a subsystem onto a test ket uses its conjugate transpose.</p>"
 },
 "FRQ-07": {
  "page": 27,
  "why": "<p><b>(a)</b> Keep the symmetric and antisymmetric inversion levels <span class=\"fl-inline\">|s\\rangle,|a\\rangle</span> in one chosen rotational and vibrational manifold. Label omitted rotational and other vibrational levels <span class=\"fl-inline\">|r_1\\rangle,|v_1\\rangle</span>. For a low-lying pair choose an energy cutoff above <span class=\"fl-inline\">E_a</span> and below the first relevant omitted level. Compare drive, thermal and coupling scales with that gap. Measure doublet populations and transition frequencies.</p><p><b>(b)</b> The leading projected Hamiltonian is <span class=\"fl-inline\">PHP</span> with</p><span class=\"fl-display\">P=|s\\rangle\\langle s|+|a\\rangle\\langle a|.</span><span class=\"fl-display\">P_{\\rm leak}=1-\\langle P\\rangle=\\langle I-P\\rangle.</span><p>Count the two retained outcomes relative to the number prepared, allowing for known detector losses. Virtual transitions may also shift the effective energies.</p><p><b>(c)</b> Check that the retained populations sum to one within uncertainty throughout the pulse. Separately compare measured lines to calculated frequencies as the model space grows. A line shift can expose omitted coupling even if there is little final leakage.</p><p><b>(d)</b> Suppose <span class=\"fl-inline\">|r_1\\rangle</span> is coupled to <span class=\"fl-inline\">|a\\rangle</span>. Near <span class=\"fl-inline\">\\hbar\\omega=E_{r_1}-E_a</span> the drive can populate <span class=\"fl-inline\">|r_1\\rangle</span>, reducing the retained weight and producing another line. Add <span class=\"fl-inline\">|r_1\\rangle\\langle r_1|</span> to <span class=\"fl-inline\">P</span> and check any further near-resonant channels.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the retained pair and observables. Identify omitted sectors. Choose a cutoff and compare energy scales.</li><li><b>Part (b), 3 points.</b> Define the subspace projector. Obtain the complementary weight. Relate it to calibrated populations.</li><li><b>Part (c), 3 points.</b> Test the population sum. Test the spectrum. Explain the value of the independent comparison.</li><li><b>Part (d), 3 points.</b> Tune to a specified allowed transition. Predict the leakage signature. Enlarge the retained space.</li></ul><h4>Alternative approach</h4><p>Projection or convergence reasoning is acceptable.</p><h4>Common errors</h4><p>Normalizing only over the two detected doublet outcomes forces their conditional sum to one and makes that sum useless as a leakage test.</p>"
 },
 "FRQ-08": {
  "page": 28,
  "why": "<p><b>(a)</b> Use orthonormal bases labeled by <span class=\"fl-inline\">j</span> at <span class=\"fl-inline\">t_1</span>, <span class=\"fl-inline\">k</span> at <span class=\"fl-inline\">t_2</span> and <span class=\"fl-inline\">i</span> at <span class=\"fl-inline\">t_3</span>, with</p><span class=\"fl-display\">U_{ij}(t_b,t_a)=\\langle i,t_b|U(t_b,t_a)|j,t_a\\rangle.</span><p>No environment or apparatus distinguishes the intermediate labels.</p><p><b>(b)</b> Insert <span class=\"fl-inline\">I=\\sum_k|k,t_2\\rangle\\langle k,t_2|</span> between the two interval maps. Taking the endpoint matrix element gives</p><span class=\"fl-display\">U_{ij}(t_3,t_1)=\\sum_k U_{ik}(t_3,t_2)U_{kj}(t_2,t_1).</span><p><b>(c)</b> Write the summand as <span class=\"fl-inline\">a_k</span>. All routes reach the same recorded event, so the probability is <span class=\"fl-inline\">|\\sum_k a_k|^2</span>. The earlier operation acts first on the ket from the right. When <span class=\"fl-inline\">t_3=t_2</span> with matching bases, <span class=\"fl-inline\">U(t_2,t_2)=I</span> and the product reduces to the first interval.</p><p><b>(d)</b> If the record states are orthogonal, the endpoint record vector is <span class=\"fl-inline\">\\sum_k a_k|r_k\\rangle</span> and its squared norm is <span class=\"fl-inline\">\\sum_k |a_k|^2</span>. Given a recorded <span class=\"fl-inline\">k</span> of nonzero probability, the conditional chance of <span class=\"fl-inline\">i</span> is <span class=\"fl-inline\">|U_{ik}(t_3,t_2)|^2</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the three bases. Define a transition matrix element. State the absence of records.</li><li><b>Part (b), 3 points.</b> Insert the complete intermediate set. Connect both maps through the same index. Obtain the ordered sum.</li><li><b>Part (c), 3 points.</b> Square after addition. Justify the operator order. Verify the equal-time limit.</li><li><b>Part (d), 3 points.</b> Attach distinct records. Remove cross terms by orthogonality. State the conditional prediction.</li></ul><h4>Alternative approach</h4><p>Operator insertion or explicit amplitude tables are acceptable.</p><h4>Common errors</h4><p>Merely expanding in a complete basis leaves interference intact. Losing cross terms requires distinguishability or an appropriate average.</p>"
 },
 "FRQ-09": {
  "page": 29,
  "why": "<p><b>(a)</b> Assume complex-linear closed evolution <span class=\"fl-inline\">U</span> on the full space. The requirement <span class=\"fl-inline\">\\|U\\psi\\|^2=\\|\\psi\\|^2</span> applies to every ket, including superpositions of basis states with arbitrary relative phase.</p><p><b>(b)</b> Set <span class=\"fl-inline\">D=U^\\dagger U-I</span>. This Hermitian operator has <span class=\"fl-inline\">\\langle\\psi|D|\\psi\\rangle=0</span> for all inputs. Testing each basis ket gives <span class=\"fl-inline\">D_{ii}=0</span>. Now test <span class=\"fl-inline\">|i\\rangle+|j\\rangle</span> and <span class=\"fl-inline\">|i\\rangle+i|j\\rangle</span> for <span class=\"fl-inline\">i\\ne j</span>.</p><span class=\"fl-display\">2\\operatorname{Re}D_{ij}=0,\\qquad -2\\operatorname{Im}D_{ij}=0.</span><p>Thus <span class=\"fl-inline\">U^\\dagger U=I</span>. In finite equal dimensions this also gives <span class=\"fl-inline\">UU^\\dagger=I</span>.</p><p><b>(c)</b> For any inputs,</p><span class=\"fl-display\">\\langle U\\phi|U\\psi\\rangle=\\langle\\phi|U^\\dagger U|\\psi\\rangle=\\langle\\phi|\\psi\\rangle.</span><p>Resolving the identity yields <span class=\"fl-inline\">\\sum_i|\\langle i|U|\\psi\\rangle|^2=1</span> for unit input. A unitary swap can interchange two populations while preserving this sum.</p><p><b>(d)</b> Select a projector <span class=\"fl-inline\">P</span>. The retained state before renormalization has squared norm <span class=\"fl-inline\">p=\\|PU\\psi\\|^2</span>. The rejected outcomes carry <span class=\"fl-inline\">\\|(I-P)U\\psi\\|^2=1-p</span>. Conditional normalization divides the successful ket by <span class=\"fl-inline\">\\sqrt p</span> for <span class=\"fl-inline\">p&gt;0</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Require linearity. Specify the closed space. Quantify over all inputs.</li><li><b>Part (b), 3 points.</b> Form the zero quadratic form. Eliminate diagonal entries. Use both relative phases to eliminate off-diagonal entries.</li><li><b>Part (c), 3 points.</b> Derive inner-product conservation. Sum over a complete basis. Give an example of changing populations.</li><li><b>Part (d), 3 points.</b> Specify the selected branch. Account for the rejected norm. Normalize only after selection.</li></ul><h4>Alternative approach</h4><p>Polarization identity or basis-superposition proofs are acceptable.</p><h4>Common errors</h4><p>Checking basis-vector lengths alone misses possible overlaps between different images. Superpositions test those overlaps.</p>"
 },
 "FRQ-10": {
  "page": 30,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">\\Delta t</span> be a small elapsed time and write <span class=\"fl-inline\">U(t,t)=I</span>. In a fixed orthonormal basis define the generator by</p><span class=\"fl-display\">H(t)=i\\hbar\\lim_{\\Delta t\\to0}\\frac{U(t+\\Delta t,t)-I}{\\Delta t}.</span><p>The propagator is dimensionless. Multiplication by <span class=\"fl-inline\">\\hbar</span> turns the inverse-time derivative into an energy, so every <span class=\"fl-inline\">H_{ij}</span> has energy units.</p><p><b>(b)</b> Let <span class=\"fl-inline\">C(t)</span> be the column of amplitudes. Subtract <span class=\"fl-inline\">C(t)</span> from <span class=\"fl-inline\">C(t+\\Delta t)=U(t+\\Delta t,t)C(t)</span> and divide by <span class=\"fl-inline\">\\Delta t</span>. In the limit,</p><span class=\"fl-display\">i\\hbar\\dot C(t)=H(t)C(t),\\qquad i\\hbar\\dot C_i=\\sum_j H_{ij}C_j.</span><p>The expansion <span class=\"fl-inline\">U=I-iH(t)\\Delta t/\\hbar+o(\\Delta t)</span> suffices. A bounded second derivative gives an error of order <span class=\"fl-inline\">\\Delta t^2</span> in this expansion.</p><p><b>(c)</b> In the absence of coupling a real diagonal <span class=\"fl-inline\">H_{ii}</span> gives phase rate <span class=\"fl-inline\">-H_{ii}/\\hbar</span>. For <span class=\"fl-inline\">j\\ne i</span>, <span class=\"fl-inline\">H_{ij}</span> drives a change in <span class=\"fl-inline\">C_i</span> proportional to <span class=\"fl-inline\">C_j</span>. Both sides have dimensions of energy times amplitude. The step tends to <span class=\"fl-inline\">I</span> as <span class=\"fl-inline\">\\Delta t\\to0</span>, so a zero time step leaves all amplitudes unchanged even if their derivatives are nonzero.</p><p><b>(d)</b> For consecutive equal intervals with constant generators <span class=\"fl-inline\">H_1,H_2</span> the product is <span class=\"fl-inline\">U_2U_1=e^{-iH_2\\Delta t/\\hbar}e^{-iH_1\\Delta t/\\hbar}</span>. The first action is the rightmost factor. Expanding the difference between orders gives</p><span class=\"fl-display\">U_2U_1-U_1U_2=-\\frac{\\Delta t^2}{\\hbar^2}[H_2,H_1]+O(\\Delta t^3).</span><p>A nonzero commutator makes ordering physically relevant. The many-step limit is the time-ordered propagator.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the interval and identity limit. Define the signed generator. Give the matrix-element units.</li><li><b>Part (b), 3 points.</b> Start from the propagated column. Form the difference quotient. Give the indexed evolution equation.</li><li><b>Part (c), 3 points.</b> Interpret diagonal and off-diagonal terms. Verify dimensions. Check the zero-step limit.</li><li><b>Part (d), 3 points.</b> Write the chronological product. Display its commutator correction. Explain why the order matters.</li></ul><h4>Alternative approach</h4><p>Expanding a smooth propagator directly in matrix entries gives the same Hamiltonian and differential equation.</p><h4>Common errors</h4><p>Keep the identity term when taking the difference quotient. Replacing the ordered product by the exponential of a sum requires a commutation check.</p>"
 },
 "FRQ-11": {
  "page": 31,
  "why": "<p><b>(a)</b> With all outcomes included the probability sum is <span class=\"fl-inline\">N=C^\\dagger C=\\sum_i|C_i|^2</span>. For a normalized preparation <span class=\"fl-inline\">N=1</span>. Conservation for every initial preparation requires <span class=\"fl-inline\">\\dot N=0</span> for every column, since rescaling a column simply rescales <span class=\"fl-inline\">N</span> by a constant.</p><p><b>(b)</b> From <span class=\"fl-inline\">\\dot C=-iHC/\\hbar</span> take the adjoint and apply the product rule.</p><span class=\"fl-display\">\\dot N=\\dot C^\\dagger C+C^\\dagger\\dot C=\\frac{i}{\\hbar}C^\\dagger(H^\\dagger-H)C.</span><p>The Hermitian matrix <span class=\"fl-inline\">K=i(H^\\dagger-H)</span> has zero quadratic form on every column. Testing basis columns gives <span class=\"fl-inline\">K_{ii}=0</span>. Testing <span class=\"fl-inline\">e_i+e_j</span> and <span class=\"fl-inline\">e_i+i e_j</span> then gives the real and imaginary parts of <span class=\"fl-inline\">K_{ij}</span> equal to zero. Thus <span class=\"fl-inline\">H^\\dagger=H</span>.</p><p><b>(c)</b> Hermiticity gives <span class=\"fl-inline\">H_{ii}\\in\\mathbb R</span> and <span class=\"fl-inline\">H_{ij}=H_{ji}^*</span>. If <span class=\"fl-inline\">Hu=Eu</span> for <span class=\"fl-inline\">u\\ne0</span>, computing <span class=\"fl-inline\">u^\\dagger H u</span> from the ket and the bra gives</p><span class=\"fl-display\">E\\,u^\\dagger u=E^*u^\\dagger u.</span><p>The positive norm implies <span class=\"fl-inline\">E=E^*</span>. Individual off-diagonal entries may still be complex.</p><p><b>(d)</b> For one effective decaying level the equation integrates to</p><span class=\"fl-display\">C(t)=C(0)e^{-iE_0t/\\hbar}e^{-\\Gamma t/(2\\hbar)},</span><span class=\"fl-display\">|C(t)|^2=|C(0)|^2 e^{-\\Gamma t/\\hbar}.</span><p>The survival probability has lifetime <span class=\"fl-inline\">\\hbar/\\Gamma</span>. The missing weight belongs to omitted decay-product states in this effective description. Including those states and their couplings in a closed Hermitian model conserves total probability.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Sum the basis probabilities. Write the norm as a matrix product. Require conservation for all states.</li><li><b>Part (b), 3 points.</b> Differentiate both factors. Form the adjoint difference. Use superpositions to establish the matrix identity.</li><li><b>Part (c), 3 points.</b> Relate the entries to their conjugates. Evaluate an eigenstate expectation in two ways. Deduce real eigenvalues.</li><li><b>Part (d), 3 points.</b> Solve for the amplitude. Square it and identify the lifetime. Account for the omitted channels.</li></ul><h4>Alternative approach</h4><p>Expanding <span class=\"fl-inline\">U^\\dagger U=I</span> to first order in the time step proves the same Hermiticity condition for the generator.</p><h4>Common errors</h4><p>A real diagonal alone does not guarantee unitarity. Test coherent superpositions to constrain off-diagonal entries. The probability decay rate is twice the amplitude decay rate.</p>"
 },
 "FRQ-12": {
  "page": 32,
  "why": "<p><b>(a)</b> Compare two isolated evolutions with the same input <span class=\"fl-inline\">|i\\rangle</span>, duration <span class=\"fl-inline\">t</span> and final test <span class=\"fl-inline\">|f\\rangle</span>. The real offset <span class=\"fl-inline\">E_c I</span> acts equally on all components of the state.</p><p><b>(b)</b> Since <span class=\"fl-inline\">[I,H]=0</span>, the constant Hamiltonian gives</p><span class=\"fl-display\">U'=e^{-i(H+E_c I)t/\\hbar}=e^{-iE_ct/\\hbar}U,\\quad U=e^{-iHt/\\hbar}.</span><p><b>(c)</b> The transition amplitude gains the factor in front of <span class=\"fl-inline\">U</span>. Its modulus is one, so <span class=\"fl-inline\">|\\langle f|U'|i\\rangle|^2=|\\langle f|U|i\\rangle|^2</span>. Every gap obeys <span class=\"fl-inline\">(E_m+E_c)-(E_n+E_c)=E_m-E_n</span>.</p><p><b>(d)</b> During free Ramsey evolution assume the two states do not mix. Add <span class=\"fl-inline\">+E_c</span> to level 1 and <span class=\"fl-inline\">-E_c</span> to level 2. Relative to the unshifted experiment, <span class=\"fl-inline\">C_2/C_1</span> gains <span class=\"fl-inline\">e^{2iE_ct/\\hbar}</span>. For an equal superposition with the baseline phase compensated, a final projection onto the input gives</p><span class=\"fl-display\">P_{\\rm return}=\\tfrac12[1+\\cos(2E_ct/\\hbar)].</span>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify identical input and test. Keep the duration fixed. Identify the common real shift.</li><li><b>Part (b), 3 points.</b> Use the finite-time exponential. Establish commutation. Extract the scalar factor.</li><li><b>Part (c), 3 points.</b> Transform an arbitrary amplitude. Evaluate its squared modulus. Verify the energy differences.</li><li><b>Part (d), 3 points.</b> Specify both shifts and free evolution. Derive the relative phase. Convert it to a Ramsey population.</li></ul><h4>Alternative approach</h4><p>Commuting exponentials or eigencomponent phases are acceptable.</p><h4>Common errors</h4><p>A single-level shift and equal-and-opposite shifts give different phase rates. Use the change of the energy difference.</p>"
 },
 "FRQ-13": {
  "page": 33,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">H|E_j\\rangle=E_j|E_j\\rangle</span> with <span class=\"fl-inline\">\\langle E_i|E_j\\rangle=\\delta_{ij}</span>. Use the initial state <span class=\"fl-inline\">a|E_1\\rangle+b|E_2\\rangle</span> with <span class=\"fl-inline\">|a|^2+|b|^2=1</span> and define <span class=\"fl-inline\">O_{12}=\\langle E_1|O|E_2\\rangle</span>.</p><p><b>(b)</b> Put <span class=\"fl-inline\">c_1=a e^{-iE_1t/\\hbar}</span> and <span class=\"fl-inline\">c_2=b e^{-iE_2t/\\hbar}</span>. Expanding <span class=\"fl-inline\">c^\\dagger O c</span> for Hermitian <span class=\"fl-inline\">O</span> gives</p><span class=\"fl-display\">\\begin{aligned}\\langle O\\rangle={}&amp;|a|^2 O_{11}+|b|^2 O_{22}\\\\&amp;+2\\operatorname{Re}\\!\\left[a^*b O_{12}e^{-i(E_2-E_1)t/\\hbar}\\right].\\end{aligned}</span><p><b>(c)</b> The oscillation has angular frequency <span class=\"fl-inline\">|E_2-E_1|/\\hbar</span> and amplitude <span class=\"fl-inline\">2|a^*bO_{12}|</span>. Both energy components and a nonzero <span class=\"fl-inline\">O_{12}=O_{21}^*</span> are necessary, together with stable relative phase. Energy itself is diagonal here and shows no beat.</p><p><b>(d)</b> Replace <span class=\"fl-inline\">b</span> by <span class=\"fl-inline\">be^{i\\alpha}</span> with <span class=\"fl-inline\">\\alpha</span> uniform over a full turn. Since the average of <span class=\"fl-inline\">e^{\\pm i\\alpha}</span> is zero, both off-diagonal contributions vanish. The two diagonal terms remain at their original values.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the orthonormal eigenbasis. Normalize the superposition. Define the coupling to the observable.</li><li><b>Part (b), 3 points.</b> Evolve each coefficient. Include both populations. Combine conjugate cross terms.</li><li><b>Part (c), 3 points.</b> Extract the angular frequency. State the amplitude condition. Identify a measurement with no oscillation.</li><li><b>Part (d), 3 points.</b> Model the random phase. Average the exponentials. Identify the surviving terms.</li></ul><h4>Alternative approach</h4><p>Spectral or direct matrix propagation is acceptable.</p><h4>Common errors</h4><p>An energy gap fixes the possible beat rate. It cannot guarantee a visible oscillation for an arbitrary preparation and detector.</p>"
 },
 "FRQ-14": {
  "page": 34,
  "why": "<p><b>(a)</b> Take localized kets <span class=\"fl-inline\">|1\\rangle,|2\\rangle</span> with nitrogen on opposite sides of the hydrogen plane in a fixed rotational and vibrational manifold. Let reflection <span class=\"fl-inline\">R</span> exchange the configurations and choose phases for which the coupling is <span class=\"fl-inline\">-A</span>, <span class=\"fl-inline\">A&gt;0</span>.</p><p><b>(b)</b> Reflection invariance gives <span class=\"fl-inline\">H_{11}=H_{22}=E_0</span> and <span class=\"fl-inline\">H_{12}=H_{21}</span> in the exchange convention. Hermiticity also gives <span class=\"fl-inline\">H_{21}=H_{12}^*</span>, so the coupling is real.</p><span class=\"fl-display\">H=\\begin{pmatrix}E_0&amp;-A\\\\-A&amp;E_0\\end{pmatrix}.</span><p><b>(c)</b> Both <span class=\"fl-inline\">E_0</span> and <span class=\"fl-inline\">A</span> have energy units. The real symmetric matrix equals its adjoint and is unchanged by simultaneous exchange of its rows and columns. At <span class=\"fl-inline\">A=0</span> it becomes <span class=\"fl-inline\">E_0 I</span>, making both levels degenerate.</p><p><b>(d)</b> With opposite shifts, put <span class=\"fl-inline\">K=H_{\\rm biased}-E_0I=\\epsilon\\sigma_z-A\\sigma_x</span>. Since <span class=\"fl-inline\">K^2=(A^2+\\epsilon^2)I</span>, set <span class=\"fl-inline\">\\Omega=\\sqrt{A^2+\\epsilon^2}</span> in energy units. The energies are <span class=\"fl-inline\">E_0\\pm\\Omega</span> and the projectors are <span class=\"fl-inline\">(I\\pm K/\\Omega)/2</span>. Their diagonals give</p><span class=\"fl-display\">P_{1,\\pm}=\\tfrac12(1\\pm\\epsilon/\\Omega),\\quad P_{2,\\pm}=1-P_{1,\\pm}.</span><p>Reflection reverses the bias. Equal weights return at zero bias for nonzero tunneling.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the localized pair. Specify reflection and frozen motion. Choose the coupling convention.</li><li><b>Part (b), 3 points.</b> Equate the diagonal energies. Use Hermiticity and reflection. Construct the full matrix.</li><li><b>Part (c), 3 points.</b> Check units. Verify reflection and Hermiticity. Recover the uncoupled degeneracy.</li><li><b>Part (d), 3 points.</b> Introduce the biased matrix. Derive its splitting. Obtain both localized weights.</li></ul><h4>Alternative approach</h4><p>Symmetry or localized-wavefunction reasoning is acceptable.</p><h4>Common errors</h4><p>Detuning shifts the two sides oppositely. Even at very large bias the two probabilities for a given eigenstate must still sum to one.</p>"
 },
 "FRQ-15": {
  "page": 35,
  "why": "<p><b>(a)</b> In the localized basis, take <span class=\"fl-inline\">A&gt;0</span> and</p><span class=\"fl-display\">H=\\begin{pmatrix}E_0&amp;-A\\\\-A&amp;E_0\\end{pmatrix},\\qquad |s,a\\rangle=\\frac1{\\sqrt2}\\binom{1}{\\pm1}.</span><p>Here the plus sign denotes the symmetric state <span class=\"fl-inline\">s</span> and the minus sign the antisymmetric state <span class=\"fl-inline\">a</span>.</p><p><b>(b)</b> The first row gives <span class=\"fl-inline\">E_0\\mp A</span> before normalization. The second row reproduces the chosen relative sign.</p><span class=\"fl-display\">H|s\\rangle=(E_0-A)|s\\rangle,\\quad H|a\\rangle=(E_0+A)|a\\rangle.</span><p><b>(c)</b> The overlap is <span class=\"fl-inline\">(1-1)/2=0</span>. Adding the energies gives <span class=\"fl-inline\">2E_0=\\operatorname{tr}H</span> and subtracting the lower from the upper gives <span class=\"fl-inline\">2A</span>.</p><p><b>(d)</b> Set <span class=\"fl-inline\">S=\\operatorname{diag}(1,-1)</span>. The new coordinates <span class=\"fl-inline\">S^\\dagger|s\\rangle</span> now have opposite signs, while <span class=\"fl-inline\">S^\\dagger|a\\rangle</span> has equal signs. In <span class=\"fl-inline\">H'=S^\\dagger H S</span> the coupling is <span class=\"fl-inline\">+A</span>. For either eigenvector,</p><span class=\"fl-display\">H'S^\\dagger|n\\rangle=S^\\dagger H|n\\rangle=E_n S^\\dagger|n\\rangle.</span><p>Thus each physical state keeps its original energy.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give the matrix. Write the two sign patterns. Normalize both trial columns.</li><li><b>Part (b), 3 points.</b> Multiply the equal-component state. Multiply the opposite-component state. Assign each energy correctly.</li><li><b>Part (c), 3 points.</b> Check orthogonality. Check the trace. Verify the energy gap.</li><li><b>Part (d), 3 points.</b> Reverse the coupling. Transform both eigenvectors. Prove spectral invariance.</li></ul><h4>Alternative approach</h4><p>Direct multiplication or characteristic roots are acceptable.</p><h4>Common errors</h4><p>When a basis vector changes sign, the coordinate column and the reflection matrix must change with it. The physical parity of a state is unchanged.</p>"
 },
 "FRQ-16": {
  "page": 36,
  "why": "<p><b>(a)</b> Ignore leakage and external bias. With localized columns <span class=\"fl-inline\">|s\\rangle=(1,1)^T/\\sqrt2</span> and <span class=\"fl-inline\">|a\\rangle=(1,-1)^T/\\sqrt2</span>, the initial ket is <span class=\"fl-inline\">(|s\\rangle+|a\\rangle)/\\sqrt2</span>. The two terms have equal amplitudes with a definite relative phase.</p><p><b>(b)</b> Their energies are <span class=\"fl-inline\">E_0-A</span> and <span class=\"fl-inline\">E_0+A</span>. Remove <span class=\"fl-inline\">g=e^{-iE_0t/\\hbar}</span> and put <span class=\"fl-inline\">u=At/\\hbar</span>. The two stationary factors left are <span class=\"fl-inline\">e^{iu}</span> and <span class=\"fl-inline\">e^{-iu}</span>. Recombining gives</p><span class=\"fl-display\">\\begin{aligned}C_1&amp;=g(e^{iu}+e^{-iu})/2=g\\cos u,\\\\C_2&amp;=g(e^{iu}-e^{-iu})/2=ig\\sin u.\\end{aligned}</span><p><b>(c)</b> Thus <span class=\"fl-inline\">P_1=\\cos^2u</span> and <span class=\"fl-inline\">P_2=\\sin^2u</span> sum to one. The first positive maximum of <span class=\"fl-inline\">P_2</span> has <span class=\"fl-inline\">u=\\pi/2</span>, so <span class=\"fl-inline\">t_{\\rm transfer}=\\pi\\hbar/(2A)</span> for <span class=\"fl-inline\">A&gt;0</span>.</p><p><b>(d)</b> Complete dephasing in the energy basis removes the two cross terms but preserves the two weights.</p><span class=\"fl-display\">\\rho=\\tfrac12(|s\\rangle\\langle s|+|a\\rangle\\langle a|)=I/2.</span><p>This commutes with the Hamiltonian. Each side now has probability <span class=\"fl-inline\">1/2</span> at all later times.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Restrict to the isolated doublet. Define the energy states. Resolve the preparation coherently.</li><li><b>Part (b), 3 points.</b> Assign the phases. Add them for state 1. Subtract them for state 2.</li><li><b>Part (c), 3 points.</b> Give both probabilities. Check normalization. Find the earliest transfer.</li><li><b>Part (d), 3 points.</b> Remove the specified coherences. Obtain the equal mixture. Show why the oscillation stops.</li></ul><h4>Alternative approach</h4><p>Energy-basis recombination or matrix exponentiation is acceptable.</p><h4>Common errors</h4><p>Dephasing in the energy basis has a different effect from a single measurement of which side the molecule occupies.</p>"
 },
 "FRQ-17": {
  "page": 37,
  "why": "<p><b>(a)</b> The common energy is <span class=\"fl-inline\">E_0</span>, the localized energy difference is <span class=\"fl-inline\">2\\epsilon</span> and the tunneling entry is <span class=\"fl-inline\">-A</span> with <span class=\"fl-inline\">A&gt;0</span>.</p><span class=\"fl-display\">H=E_0 I+\\begin{pmatrix}\\epsilon&amp;-A\\\\-A&amp;-\\epsilon\\end{pmatrix}.</span><p><b>(b)</b> For <span class=\"fl-inline\">x=E-E_0</span> the determinant condition gives <span class=\"fl-inline\">x^2-\\epsilon^2-A^2=0</span>. Set <span class=\"fl-inline\">\\Omega=\\sqrt{A^2+\\epsilon^2}</span>. The first row gives <span class=\"fl-inline\">(\\epsilon-x)c_1=A c_2</span>, hence</p><span class=\"fl-display\">E_\\pm=E_0\\pm\\Omega,\\qquad r_\\pm=\\frac{\\epsilon\\mp\\Omega}{A}.</span><span class=\"fl-display\">|E_\\pm\\rangle=\\frac1{\\sqrt{1+|r_\\pm|^2}}\\binom{1}{r_\\pm}.</span><p>At zero coupling the original matrix is already diagonal.</p><p><b>(c)</b> At zero bias the gap is <span class=\"fl-inline\">2A</span> and both sides have equal weight. At <span class=\"fl-inline\">|\\epsilon|\\gg A</span> the gap approaches <span class=\"fl-inline\">2|\\epsilon|</span>. The smaller weight in either state is</p><span class=\"fl-display\">\\tfrac12(1-|\\epsilon|/\\Omega)\\simeq\\frac{A^2}{4\\epsilon^2}.</span><p>Transfer from one side is then strongly suppressed.</p><p><b>(d)</b> Interchanging the sides conjugates <span class=\"fl-inline\">H</span> by <span class=\"fl-inline\">\\sigma_x</span>, which sends <span class=\"fl-inline\">\\epsilon</span> to <span class=\"fl-inline\">-\\epsilon</span>. For each energy the side weights exchange, and <span class=\"fl-inline\">2\\sqrt{A^2+\\epsilon^2}</span> is unchanged.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Write the matrix. Distinguish midpoint and detuning. Identify the coupling.</li><li><b>Part (b), 3 points.</b> Solve the characteristic equation. Derive the component ratios. Normalize the columns.</li><li><b>Part (c), 3 points.</b> Recover the unbiased doublet. Estimate the large-bias gap. Quantify localization.</li><li><b>Part (d), 3 points.</b> Relate the two bias signs by exchange. Track both localized weights. Verify the even gap.</li></ul><h4>Alternative approach</h4><p>Characteristic polynomial or Pauli-vector geometry is acceptable.</p><h4>Common errors</h4><p>A bias of <span class=\"fl-inline\">\\epsilon</span> on one side and <span class=\"fl-inline\">-\\epsilon</span> on the other produces twice that diagonal difference. The gap also includes tunneling.</p>"
 },
 "FRQ-18": {
  "page": 38,
  "why": "<p><b>(a)</b> With preparation 2 and final test 1, <span class=\"fl-inline\">H_{12}=\\langle1|H|2\\rangle</span> is an energy, <span class=\"fl-inline\">U_{12}=\\langle1|U|2\\rangle</span> a dimensionless amplitude and <span class=\"fl-inline\">P_{1\\leftarrow2}=|U_{12}|^2</span> a probability.</p><p><b>(b)</b> For constant Hermitian <span class=\"fl-inline\">H</span> put <span class=\"fl-inline\">s=\\Delta t/\\hbar</span>. Expand through second order.</p><span class=\"fl-display\">U=I-isH-\\tfrac12s^2H^2+O(s^3).</span><p>In <span class=\"fl-inline\">U^\\dagger U</span> the first-order terms cancel, and the product of the linear terms contributes <span class=\"fl-inline\">+s^2H^2</span>, canceling the two quadratic halves.</p><p><b>(c)</b> Since <span class=\"fl-inline\">I_{12}=0</span>, the leading transition amplitude is <span class=\"fl-inline\">-isH_{12}</span>. Thus</p><span class=\"fl-display\">P_{1\\leftarrow2}=s^2|H_{12}|^2+O(s^3).</span><p>This dimensionless result vanishes at zero time. The proposed <span class=\"fl-inline\">|H_{12}|^2</span> has units of energy squared and contains no duration.</p><p><b>(d)</b> Inserting a complete basis between the Hamiltonians gives</p><span class=\"fl-display\">A_{12}^{(2)}=-\\frac{s^2}2\\sum_k H_{1k}H_{k2}.</span><p>A new state <span class=\"fl-inline\">m</span> supplies <span class=\"fl-inline\">-s^2H_{1m}H_{m2}/2</span>. Add it to the direct amplitude and all remaining paths before squaring if no record identifies the route.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the matrix-element order. Distinguish dimensions. Square the propagator entry.</li><li><b>Part (b), 3 points.</b> Expand the exponential. Retain both quadratic halves in the norm. Check their cancellation.</li><li><b>Part (c), 3 points.</b> Use orthogonal endpoints. Derive the leading probability. Check units and the zero-time limit.</li><li><b>Part (d), 3 points.</b> Expand the matrix square. Identify the new path with its coefficient. Combine indistinguishable routes coherently.</li></ul><h4>Alternative approach</h4><p>Short-time unitarity or perturbation expansion is acceptable.</p><h4>Common errors</h4><p>Keeping only the linear propagator term produces a spurious positive total norm change at second order. The survival amplitude needs its quadratic correction.</p>"
 },
 "FRQ-19": {
  "page": 39,
  "why": "<p><b>(a)</b> Take orthogonal molecular kets <span class=\"fl-inline\">|1\\rangle,|2\\rangle</span> and normalized record kets <span class=\"fl-inline\">|r_1\\rangle,|r_2\\rangle</span>. Treat the pair of systems as closed. Measurements on the molecule alone use its reduced density matrix.</p><p><b>(b)</b> Suppose the collision correlates each side with its record without exchanging populations. Write <span class=\"fl-inline\">p=|C_1|^2</span> and <span class=\"fl-inline\">q=\\langle r_2|r_1\\rangle</span>.</p><span class=\"fl-display\">|\\Psi\\rangle=C_1|1,r_1\\rangle+C_2|2,r_2\\rangle.</span><p>Tracing over the record contracts the off-diagonal term with <span class=\"fl-inline\">q</span>, giving</p><span class=\"fl-display\">\\rho=\\begin{pmatrix}p&amp;z\\\\z^*&amp;1-p\\end{pmatrix},\\quad z=C_1C_2^* q.</span><p><b>(c)</b> Molecular orthogonality gives <span class=\"fl-inline\">\\langle\\Psi|\\Psi\\rangle=|C_1|^2+|C_2|^2=1</span>. With the record now decoupled, set <span class=\"fl-inline\">u=At/\\hbar</span>. The first row of the propagator, apart from a common phase, is <span class=\"fl-inline\">(\\cos u,i\\sin u)</span>. Thus</p><span class=\"fl-display\">\\begin{aligned}P_1(t)&amp;=(U\\rho U^\\dagger)_{11}\\\\&amp;=\\tfrac12+(p-\\tfrac12)\\cos(2u)\\\\&amp;\\quad+\\operatorname{Im}(z)\\sin(2u).\\end{aligned}</span><p>Orthogonal records set <span class=\"fl-inline\">z=0</span>. The cosine term survives if the side populations differ.</p><p><b>(d)</b> If both alternatives leave the same record, <span class=\"fl-inline\">q=1</span>. The full initial coherence <span class=\"fl-inline\">C_1C_2^*</span> and its sine contribution return. With <span class=\"fl-inline\">p=1/2</span> and <span class=\"fl-inline\">C_1C_2^*=i/2</span> this changes a flat one-half signal into <span class=\"fl-inline\">[1+\\sin(2u)]/2</span>. This compares two recording interactions. A common unitary on the record alone preserves its overlap.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify both localized states. Specify the record states. Distinguish joint and molecular descriptions.</li><li><b>Part (b), 3 points.</b> Write the correlated ket. Trace the diagonal terms. Derive the overlap factor in the coherence.</li><li><b>Part (c), 3 points.</b> Check joint normalization. Propagate the reduced state. Identify the surviving population term.</li><li><b>Part (d), 3 points.</b> Set the overlap to one. Restore the coherence. Evaluate its effect on a localized signal.</li></ul><h4>Alternative approach</h4><p>Record overlaps or reduced density matrices are acceptable.</p><h4>Common errors</h4><p>Loss of coherence does not erase a population imbalance. A molecule initially certain to be on side 1 can still tunnel after a single localized measurement.</p>"
 },
 "FRQ-20": {
  "page": 40,
  "why": "<p><b>(a)</b> The first claim uses a bilinear product instead of the complex inner product. The second confuses successive intervals with alternative amplitudes. The third assumes a localized ket is stationary even when tunneling couples it to the other side.</p><p><b>(b)</b> Use <span class=\"fl-inline\">C^\\dagger D=\\sum_i C_i^*D_i</span> and <span class=\"fl-inline\">U_{31}=U_{32}U_{21}</span>, with the earlier map on the right. For <span class=\"fl-inline\">H=E_0 I-A\\sigma_x</span>, the two sign patterns are eigenvectors of the exchange matrix, giving</p><span class=\"fl-display\">H\\frac{\\binom{1}{\\pm1}}{\\sqrt2}=(E_0\\mp A)\\frac{\\binom{1}{\\pm1}}{\\sqrt2}.</span><p><b>(c)</b> Conjugate symmetry gives <span class=\"fl-inline\">(C^\\dagger D)^*=D^\\dagger C</span>. For unitary intervals,</p><span class=\"fl-display\">U_{31}^\\dagger U_{31}=U_{21}^\\dagger U_{32}^\\dagger U_{32}U_{21}=I.</span><p>Thus each input keeps its norm. The two ammonia energies differ by <span class=\"fl-inline\">2A</span>, so their relative phase evolves even when their individual populations are fixed.</p><p><b>(d)</b> Set <span class=\"fl-inline\">C=D=(1,1)^T/\\sqrt2</span>. Transpose and adjoint both yield one. Changing to <span class=\"fl-inline\">C=D=(1,i)^T/\\sqrt2</span> gives</p><span class=\"fl-display\">C^T C=\\tfrac12(1+i^2)=0,\\quad C^\\dagger C=\\tfrac12(1+|i|^2)=1.</span><p>The complex test exposes the erroneous zero length.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Diagnose the missing conjugation. Distinguish serial from alternative processes. Identify the coupling error.</li><li><b>Part (b), 3 points.</b> Correct the scalar product. Write chronological composition. Diagonalize the inversion matrix.</li><li><b>Part (c), 3 points.</b> Check conjugate symmetry. Verify the product preserves norm. Recover the gap.</li><li><b>Part (d), 3 points.</b> Choose real data. Show accidental agreement. Compute both complex products.</li></ul><h4>Alternative approach</h4><p>A component example or abstract operator correction is acceptable.</p><h4>Common errors</h4><p>A special real example can pass with either product. A nonreal component in the first column tests whether the bra was formed correctly.</p>"
 }
});
