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
   "B": "<p>A norm is real and phase independent.</p>",
   "C": "<p>A nonzero state cannot have zero norm.</p>",
   "D": "<p>Dimension does not determine a vector's norm.</p>"
  }
 },
 "MCQ-03": {
  "answer": "B",
  "page": 3,
  "why": "<p>The operator <span class=\"fl-inline\">|i\\rangle\\langle i|</span> keeps only component <span class=\"fl-inline\">i</span>. Apply the sum of these projectors to any basis ket <span class=\"fl-inline\">|j\\rangle</span>. Orthonormality gives</p><span class=\"fl-display\">\\sum_i |i\\rangle\\langle i|j\\rangle=\\sum_i |i\\rangle\\delta_{ij}=|j\\rangle.</span><p>The sum acts as the identity on every basis ket, hence on every state in the space.</p>",
  "other": {
   "A": "<p>Kets alone cannot form the identity operator.</p>",
   "C": "<p>The sum equals the dimension, not generally one.</p>",
   "D": "<p>Off-diagonal outer products are not all zero operators.</p>"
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
   "A": "<p>Transpose alone misses conjugation.</p>",
   "B": "<p>This reverses the ordered amplitude.</p>",
   "D": "<p>Summing magnitudes destroys interference phase.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 4,
  "why": "<p>If <span class=\"fl-inline\">S</span> maps coordinate columns to new columns, the transformed inner product is</p><span class=\"fl-display\">(SC)^\\dagger(SD)=C^\\dagger S^\\dagger S D.</span><p>Equality to <span class=\"fl-inline\">C^\\dagger D</span> for all pairs forces <span class=\"fl-inline\">S^\\dagger S=I</span>. For a square complex-linear map this is unitarity.</p>",
  "other": {
   "B": "<p>Positive entries do not ensure orthonormal columns.</p>",
   "C": "<p>Rotations can mix basis states.</p>",
   "D": "<p>A stochastic-style sum is unrelated to quantum norm preservation.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 5,
  "why": "<p>Label a product ket by <span class=\"fl-inline\">(i,j)</span>. Each of the two choices of <span class=\"fl-inline\">i</span> allows three choices of <span class=\"fl-inline\">j</span>, giving <span class=\"fl-inline\">2\\times3=6</span> independent joint basis vectors.</p>",
  "other": {
   "A": "<p>Adding counts omits joint combinations.</p>",
   "C": "<p>This retains only the larger factor.</p>",
   "D": "<p>Interaction is not required to define joint alternatives.</p>"
  }
 },
 "MCQ-08": {
  "answer": "B",
  "page": 5,
  "why": "<p>A complete orthonormal basis resolves the same state in different coordinates. A localized basis can simplify a preparation and an energy basis can simplify its later evolution. Consistently transforming the detector gives the same probabilities in either description.</p>",
  "other": {
   "A": "<p>Position is useful but not exclusive.</p>",
   "C": "<p>Energy simplifies stationary evolution but not every measurement.</p>",
   "D": "<p>Apparatus defines outcomes for a measurement, not a universal ontology.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 5,
  "why": "<p>Let <span class=\"fl-inline\">P</span> project onto the retained subspace. A normalized evolved state can have</p><span class=\"fl-display\">1-\\langle P\\rangle=\\|(I-P)|\\psi\\rangle\\|^2&gt;0.</span><p>A closed model restricted to <span class=\"fl-inline\">P</span> would miss that population. Couplings, available energy and observation time all matter when deciding which states to retain.</p>",
  "other": {
   "B": "<p>Omitted physics can change populations, not just phase.</p>",
   "C": "<p>Bras are duals, not missing physical states.</p>",
   "D": "<p>An exact closed evolution conserves total norm. Leakage concerns the fraction in the chosen subspace.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 6,
  "why": "<p>First evolve the initial ket to <span class=\"fl-inline\">t_2</span>, then apply the propagator to <span class=\"fl-inline\">t_3</span>. With <span class=\"fl-inline\">U_{ji}=U(t_j,t_i)</span> this gives</p><span class=\"fl-display\">|\\psi_3\\rangle=U_{32}(U_{21}|\\psi_1\\rangle).</span><p>Since it holds for any input, <span class=\"fl-inline\">U_{31}=U_{32}U_{21}</span>.</p>",
  "other": {
   "A": "<p>Matrix multiplication generally does not commute.</p>",
   "B": "<p>Successive maps compose by multiplication, not addition.</p>",
   "D": "<p>Taking absolute squares loses relative phases that the second interval can convert into populations.</p>"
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
   "A": "<p>The common factor has modulus one, so all absolute squares retain their original values.</p>",
   "C": "<p>The offset cancels from every gap.</p>",
   "D": "<p>A real identity offset preserves Hermiticity.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 8,
  "why": "<p>When <span class=\"fl-inline\">H|n\\rangle=E_n|n\\rangle</span>, each power <span class=\"fl-inline\">H^k</span> in the exponential acts by <span class=\"fl-inline\">E_n^k</span>. Thus</p><span class=\"fl-display\">U(t)|n\\rangle=e^{-iE_nt/\\hbar}|n\\rangle.</span><p>All probabilities for fixed measurements are unchanged in this state.</p>",
  "other": {
   "A": "<p>Energy states need not be localized.</p>",
   "C": "<p>An eigenvector must be nonzero. A normalized quantum state has unit norm.</p>",
   "D": "<p>Its components give probability amplitudes in a chosen basis. Probabilities require absolute squares.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 8,
  "why": "<p>In the unbiased molecule, the reflection <span class=\"fl-inline\">R</span> interchanges <span class=\"fl-inline\">|1\\rangle</span> and <span class=\"fl-inline\">|2\\rangle</span> and leaves <span class=\"fl-inline\">H</span> invariant. This gives a common diagonal energy,</p><span class=\"fl-display\">H_{22}=\\langle1|R^\\dagger H R|1\\rangle=H_{11}=E_0.</span><p>The symmetry still permits tunneling between the two configurations.</p>",
  "other": {
   "A": "<p>Opposite diagonal signs are not imposed by reflection.</p>",
   "B": "<p>Tunneling supplies nonzero coupling.</p>",
   "C": "<p>Normalization does not equate diagonal and off-diagonal entries.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 9,
  "why": "<p>Apply the matrix to the equal-component vector. Each row contributes the row sum <span class=\"fl-inline\">E_0-A</span>.</p><span class=\"fl-display\">\\begin{pmatrix}E_0&amp;-A\\\\-A&amp;E_0\\end{pmatrix}\\binom11=(E_0-A)\\binom11.</span><p>The opposite-component state has energy <span class=\"fl-inline\">E_0+A</span>, which is higher for <span class=\"fl-inline\">A&gt;0</span>.</p>",
  "other": {
   "A": "<p>The antisymmetric combination has the upper eigenvalue for this convention.</p>",
   "C": "<p>Coupling means localized states are not stationary.</p>",
   "D": "<p>The sign of the energy shift is reversed here.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 9,
  "why": "<p>The two eigenvalues lie symmetrically about <span class=\"fl-inline\">E_0</span>. Their separation is the sum of their distances from that midpoint.</p><span class=\"fl-display\">\\Delta E=(E_0+A)-(E_0-A)=2A.</span>",
  "other": {
   "A": "<p>This is half the gap.</p>",
   "B": "<p>The common energy cancels.</p>",
   "C": "<p>The gap is independent of the energy origin.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 9,
  "why": "<p>The localized input has equal components in the lower and upper energy states. They enter the other localized output with opposite signs. For <span class=\"fl-inline\">u=At/\\hbar</span>,</p><span class=\"fl-display\">C_2=e^{-iE_0t/\\hbar}\\frac{e^{iu}-e^{-iu}}{2}=i e^{-iE_0t/\\hbar}\\sin u.</span><p>Consequently <span class=\"fl-inline\">P_2=\\sin^2 u</span>, which starts at zero as required.</p>",
  "other": {
   "B": "<p>This doubles the amplitude argument and gives the wrong transfer time.</p>",
   "C": "<p>Closed coherent evolution is oscillatory, not exponential decay.</p>",
   "D": "<p>Nonzero coupling makes the localized state nonstationary.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 10,
  "why": "<p>The transfer probability is <span class=\"fl-inline\">\\sin^2(At/\\hbar)</span>. Its first maximum requires <span class=\"fl-inline\">At/\\hbar=\\pi/2</span>, so <span class=\"fl-inline\">t=\\pi\\hbar/(2A)</span>. At this instant the energy components differ in phase by <span class=\"fl-inline\">\\pi</span>.</p>",
  "other": {
   "A": "<p>This returns the probability to zero.</p>",
   "B": "<p>At <span class=\"fl-inline\">t=\\hbar/A</span> the argument is one radian, giving a probability of about <span class=\"fl-inline\">0.71</span>.</p>",
   "C": "<p>Initially the opposite-state probability is zero.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 10,
  "why": "<p>Writing <span class=\"fl-inline\">H=E_0 I-A\\sigma_x</span> isolates the common energy. Every localized output amplitude contains <span class=\"fl-inline\">e^{-iE_0t/\\hbar}</span>, whose absolute square is one. Only the difference between the two stationary phase rates affects transfer.</p>",
  "other": {
   "A": "<p>No collapse is required.</p>",
   "B": "<p>Energy differences remain physical.</p>",
   "D": "<p>No magnitude comparison is needed.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 10,
  "why": "<p>If the input is exactly <span class=\"fl-inline\">|j\\rangle</span>, the initial slope of a different coefficient is</p><span class=\"fl-display\">\\dot C_i(0)=-iH_{ij}/\\hbar.</span><p>Thus <span class=\"fl-inline\">H_{ij}</span> sets the complex rate of amplitude transfer after division by <span class=\"fl-inline\">i\\hbar</span>. It has dimensions of energy.</p>",
  "other": {
   "A": "<p>One must evolve amplitudes before forming probabilities.</p>",
   "C": "<p>Eigenvalues survive basis changes; entries do not.</p>",
   "D": "<p>Hermitian off-diagonal entries can be complex.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 11,
  "why": "<p>For a retained unstable component with effective energy <span class=\"fl-inline\">E-i\\hbar\\Gamma/2</span>, where <span class=\"fl-inline\">\\Gamma&gt;0</span> is a decay rate,</p><span class=\"fl-display\">C(t)=C(0)e^{-iEt/\\hbar}e^{-\\Gamma t/2}.</span><p>The survival probability falls as <span class=\"fl-inline\">e^{-\\Gamma t}</span> because the missing norm represents probability in discarded channels.</p>",
  "other": {
   "A": "<p>Exact closed evolution needs a Hermitian generator.</p>",
   "B": "<p>Complex bases are compatible with Hermitian matrices.</p>",
   "C": "<p>Real eigenvalues alone do not justify arbitrary non-Hermitian dynamics.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 11,
  "why": "<p>Retain the two low-lying inversion states within a specified molecular manifold. This works while the preparation and perturbation leave other states negligibly populated and any appreciable virtual corrections are included in the effective parameters.</p>",
  "other": {
   "A": "<p>Real molecules have many more states.</p>",
   "B": "<p>Those degrees are deliberately omitted.</p>",
   "D": "<p>Strong driving can invalidate the truncation.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 11,
  "why": "<p>Swapping the two states conjugates the overlap. If the original value is <span class=\"fl-inline\">(1+i)/2</span>, the new one is <span class=\"fl-inline\">(1-i)/2</span>. Both absolute squares are <span class=\"fl-inline\">1/2</span>, but the amplitudes have different phases.</p>",
  "other": {
   "A": "<p>Reversal conjugates an ordered complex overlap.</p>",
   "C": "<p>No universal minus sign follows.</p>",
   "D": "<p>Complex phase depends on the states.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 12,
  "why": "<p>Multiplying the ket by <span class=\"fl-inline\">e^{i\\alpha}</span> changes the bra by <span class=\"fl-inline\">e^{-i\\alpha}</span>. In the resulting overlap,</p><span class=\"fl-display\">\\langle\\psi'|\\psi'\\rangle=e^{-i\\alpha}e^{i\\alpha}\\langle\\psi|\\psi\\rangle=1.</span><p>The state is still normalized for every real <span class=\"fl-inline\">\\alpha</span>.</p>",
  "other": {
   "B": "<p>A ket phase and bra conjugate phase cancel.</p>",
   "C": "<p>Norm is phase invariant.</p>",
   "D": "<p>A nonzero normalized state stays nonzero.</p>"
  }
 },
 "MCQ-28": {
  "answer": "D",
  "page": 12,
  "why": "<p>Each bra produces the coefficient <span class=\"fl-inline\">\\langle i|\\psi\\rangle</span>, and multiplying by the corresponding ket restores its direction. For example, components <span class=\"fl-inline\">(1,i)/\\sqrt2</span> reconstruct <span class=\"fl-inline\">(|1\\rangle+i|2\\rangle)/\\sqrt2</span>. Replacing them by the probabilities <span class=\"fl-inline\">(1/2,1/2)</span> would lose the relative phase.</p>",
  "other": {
   "A": "<p>Completeness reconstructs every component.</p>",
   "B": "<p>The result is a ket, not an operator.</p>",
   "C": "<p>Components are amplitudes before measurement.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 13,
  "why": "<p>Under a passive unitary change the component columns of the state and the detector both transform. If they are <span class=\"fl-inline\">C</span> and <span class=\"fl-inline\">D</span>, respectively, then</p><span class=\"fl-display\">(UD)^\\dagger(UC)=D^\\dagger U^\\dagger U C=D^\\dagger C.</span><p>Hence a change in the coordinate lists need not produce any change in measured probabilities.</p>",
  "other": {
   "B": "<p>Coordinates change under a basis rotation.</p>",
   "C": "<p>Components are not intrinsic probabilities.</p>",
   "D": "<p>Unitary transformations preserve norm.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 13,
  "why": "<p>For real components, <span class=\"fl-inline\">D_i^*=D_i</span> and hence <span class=\"fl-inline\">D^\\dagger C=D^{\\mathsf T}C</span>. Negative signs still matter. The real columns <span class=\"fl-inline\">(1,1)/\\sqrt2</span> and <span class=\"fl-inline\">(1,-1)/\\sqrt2</span> have zero overlap, although their component magnitudes coincide.</p>",
  "other": {
   "A": "<p>The complex rule remains conceptually required.</p>",
   "B": "<p>Absolute values destroy phase information.</p>",
   "C": "<p>A real unit column has overlap one with itself. Reality alone places no orthogonality constraint on two vectors.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 13,
  "why": "<p>Substituting <span class=\"fl-inline\">C=SC'</span> in the expectation value gives</p><span class=\"fl-display\">C^\\dagger A C=C'^\\dagger(S^\\dagger A S)C'.</span><p>The expression in parentheses is the matrix in the new basis. Its entries are the old operator evaluated between pairs of new basis vectors.</p>",
  "other": {
   "A": "<p>This is the opposite coordinate convention.</p>",
   "B": "<p>Operators do not transform by addition.</p>",
   "D": "<p>Entrywise magnitude is not a similarity transformation.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 14,
  "why": "<p>For a pure product, <span class=\"fl-inline\">C_{ij}=a_i b_j</span> has rank one. For example, the normalized two-qubit coefficient matrix <span class=\"fl-inline\">\\operatorname{diag}(1,1)/\\sqrt2</span> has rank two, so its state is entangled.</p>",
  "other": {
   "A": "<p>A classical mixture needs probabilities over preparations. This question specifies a single pure state.</p>",
   "B": "<p>Nonfactorability rules out a product.</p>",
   "D": "<p>Normalized entangled states have unit norm.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 14,
  "why": "<p>In the energy basis <span class=\"fl-inline\">H|n\\rangle=E_n|n\\rangle</span>. With time-independent <span class=\"fl-inline\">H</span>, each coefficient evolves separately as <span class=\"fl-inline\">c_n(t)=e^{-iE_nt/\\hbar}c_n(0)</span>, with no coupled equations left to solve.</p>",
  "other": {
   "B": "<p>The energy basis diagonalizes time evolution.</p>",
   "C": "<p>Position is not universally privileged.</p>",
   "D": "<p>A useful basis must be complete in the model.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 14,
  "why": "<p>If the collision energy and other couplings are too small to excite the atom appreciably, one can keep a fixed internal ground state and propagate its center-of-mass wave packet. Recheck the approximation near a resonance or when virtual excitation matters.</p>",
  "other": {
   "A": "<p>Resolving the entire continuum can be unnecessary for a low-energy translation problem. Its small virtual effects may still enter effective parameters.</p>",
   "B": "<p>The approximation fails when internal channels become accessible.</p>",
   "D": "<p>Low internal energy does not eliminate translational degrees of freedom.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 15,
  "why": "<p>The first device produces <span class=\"fl-inline\">A|\\phi\\rangle</span>. Feeding that output into the second gives <span class=\"fl-inline\">B(A|\\phi\\rangle)=(BA)|\\phi\\rangle</span>. For a concrete check, a phase flip before a superposition is created can have a different effect from one applied afterward.</p>",
  "other": {
   "B": "<p>This order would apply <i>B</i> before <i>A</i>.</p>",
   "C": "<p>Successive linear maps compose by multiplication.</p>",
   "D": "<p>Coherent component amplitudes must be propagated before any final absolute square.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 15,
  "why": "<p>Write <span class=\"fl-inline\">U=U(t_2,t_1)</span>. Evolution back to the initial time must undo <span class=\"fl-inline\">U</span> on every state. Since <span class=\"fl-inline\">U^\\dagger U=I</span>, the backward map is <span class=\"fl-inline\">U^\\dagger</span>.</p>",
  "other": {
   "A": "<p>Backward evolution uses the adjoint.</p>",
   "B": "<p>A global minus is not the inverse generally.</p>",
   "D": "<p>An absolute square is not an operator inverse.</p>"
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
   "A": "<p>A nonzero energy generates a changing phase even when its probability stays constant.</p>",
   "C": "<p>Diagonal form only removes coupling. It places no equality requirement on the energies.</p>",
   "D": "<p>With no coupling, every initially occupied level retains its weight. Evolution alone does not select one level.</p>"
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
   "A": "<p>A state-selective offset changes relative phase.</p>",
   "B": "<p>A diagonal Hamiltonian preserves the two populations but can rotate their relative phase.</p>",
   "C": "<p>Population equality is not implied.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 17,
  "why": "<p>The ratio of component 2 to component 1 acquires <span class=\"fl-inline\">e^{-i(E_2-E_1)t/\\hbar}</span>. Projecting onto a superposition of the two can turn that phase into oscillating counts while an energy measurement shows constant populations.</p>",
  "other": {
   "B": "<p>Different energy phases create beats.</p>",
   "C": "<p>The common sum phase is not the relative rate.</p>",
   "D": "<p>Closed coherent evolution is not decay.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 17,
  "why": "<p>A field coupling with opposite signs to the two localized dipoles changes the diagonal entries to <span class=\"fl-inline\">E_0+\\delta</span> and <span class=\"fl-inline\">E_0-\\delta</span>. The diagonal difference is <span class=\"fl-inline\">2\\delta</span> even if the tunneling matrix element is unchanged.</p>",
  "other": {
   "A": "<p>The bias supplies a diagonal difference. A molecule can still tunnel under bias.</p>",
   "B": "<p>Symmetry has been broken.</p>",
   "D": "<p>A real opposite bias preserves Hermiticity.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 18,
  "why": "<p>Use <span class=\"fl-inline\">S=\\operatorname{diag}(1,-1)</span>. The new Hamiltonian <span class=\"fl-inline\">S^\\dagger H S</span> reverses the off-diagonal signs but has the same spectrum. Applying <span class=\"fl-inline\">S^\\dagger</span> to both preparation and test columns leaves their overlap unchanged.</p>",
  "other": {
   "B": "<p>The displayed components swap their equal-sign and opposite-sign patterns, while the physical energy of each state stays fixed.</p>",
   "C": "<p>Probabilities cannot be negative.</p>",
   "D": "<p>All observables are invariant.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 18,
  "why": "<p>Dividing the upper-state phase by the lower-state phase gives</p><span class=\"fl-display\">\\frac{e^{-i(E_0+A)t/\\hbar}}{e^{-i(E_0-A)t/\\hbar}}=e^{-2iAt/\\hbar}.</span><p>Its angular rate has magnitude <span class=\"fl-inline\">2A/\\hbar</span>, the beat frequency expressed in radians per unit time.</p>",
  "other": {
   "B": "<p>The gap is <i>2A</i>.</p>",
   "C": "<p>The common energy cancels.</p>",
   "D": "<p>Absolute energy does not set the beat.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 18,
  "why": "<p>When <span class=\"fl-inline\">A=0</span> the Hamiltonian becomes <span class=\"fl-inline\">E_0 I</span>. The state <span class=\"fl-inline\">e^{-iE_0t/\\hbar}|1\\rangle</span> has zero overlap with <span class=\"fl-inline\">|2\\rangle</span> for every time, so the localized population stays put.</p>",
  "other": {
   "A": "<p>Without coupling, localized states are eigenstates.</p>",
   "C": "<p>No transfer occurs.</p>",
   "D": "<p>Closed evolution does not decay.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 19,
  "why": "<p>Twice the first transfer time is <span class=\"fl-inline\">\\pi\\hbar/A</span>. Substitution gives <span class=\"fl-inline\">P_2=\\sin^2\\pi=0</span> and <span class=\"fl-inline\">P_1=1</span>. The state can differ from the initial ket by a global phase.</p>",
  "other": {
   "B": "<p>At twice the transfer time the sine-squared probability returns.</p>",
   "C": "<p>Unitary evolution preserves coherence.</p>",
   "D": "<p>The two probabilities continue to sum to one throughout the oscillation.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 19,
  "why": "<p>With opposite shifts <span class=\"fl-inline\">\\pm\\delta</span>, the characteristic equation is <span class=\"fl-inline\">(E-E_0)^2=A^2+\\delta^2</span>. The new splitting and maximum transfer are</p><span class=\"fl-display\">\\Delta E=2\\sqrt{A^2+\\delta^2},\\quad P_{2,\\max}=\\frac{A^2}{A^2+\\delta^2}.</span><p>The changed frequency and reduced transfer can both be measured for a nonzero initial coupling.</p>",
  "other": {
   "A": "<p>Opposite shifts create detuning.</p>",
   "B": "<p>A relative energy changes phase and mixing.</p>",
   "D": "<p>The two localized diagonal energies differ by <span class=\"fl-inline\">2\\delta</span>. The energy eigenstates were already split by tunneling before the field was applied.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 20,
  "why": "<p>In an energy basis <span class=\"fl-inline\">H_{ij}=E_j\\delta_{ij}</span>. For ammonia a localized input still has two energy components. After they take different phases, projecting back onto the localized basis recovers the oscillation.</p>",
  "other": {
   "A": "<p>Diagonalization moves the coupling into basis relations.</p>",
   "B": "<p>Eigenvalues remain physical.</p>",
   "D": "<p>The basis change is not identity.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 20,
  "why": "<p>Resolving all decay channels turns survival loss into population transfer. For an initially normalized closed state, the Hermitian evolution satisfies</p><span class=\"fl-display\">P_{\\rm parent}+\\sum_f P_{{\\rm products},f}=1</span><p>when the listed orthogonal alternatives exhaust the space. The parent probability alone can decrease.</p>",
  "other": {
   "A": "<p>Restoring channels restores a Hermitian closed generator.</p>",
   "B": "<p>Probability moves into products rather than disappearing.</p>",
   "C": "<p>Closed diagonal energies are real.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 20,
  "why": "<p>The two-level truncation assumes weak excitation of every other state. Near a transition with a nonzero coupling, the drive can build amplitude in an omitted level. A useful check is whether <span class=\"fl-inline\">P_1+P_2</span> stays close to one during the experiment.</p>",
  "other": {
   "A": "<p>Near-resonant omitted states worsen truncation.</p>",
   "B": "<p>A model definition cannot forbid physical coupling.</p>",
   "C": "<p>Normalization of an incomplete subspace does not prevent leakage.</p>"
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
  "why": "<p><b>(a)</b> Identify the identity term, a closed system, and an unchanged preparation and measurement. The added term is proportional to identity.</p><p><b>(b)</b> Because the identity commutes, <i>U'=</i><span class=\"fl-inline\">e^{-iE_c t/\\hbar}</span><span class=\"fl-inline\">e^{-iHt/\\hbar}</span>. Commutation gives <span class=\"fl-inline\">e^{-i(H+E_c I)t/\\hbar}</span><i>=</i><span class=\"fl-inline\">e^{-iE_c t/\\hbar}</span><span class=\"fl-inline\">e^{-iHt/\\hbar}</span>.</p><p><b>(c)</b> The extra phase is global; energy differences and all closed probabilities are unchanged. The first factor cancels from every closed probability and gap.</p><p><b>(d)</b> Apply different offsets to two basis states and show a relative phase develops. For opposite shifts <i>H<sub>shift</sub>=E<sub>c</sub>(|1</i>⟩⟨<i>1|-|2</i>⟩⟨<i>2|)</i>, the two components gain <span class=\"fl-inline\">e^{-iE_c t/\\hbar}</span> and <span class=\"fl-inline\">e^{+iE_c t/\\hbar}</span>. Their ratio therefore gains <span class=\"fl-inline\">e^{2iE_c t/\\hbar}</span>, a Ramsey phase of magnitude <i>2E<sub>c</sub>t/</i>ℏ, rather than a removable common phase.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Energy offset invariance setup; 1 point for declared basis and conventions; 1 point for: Identify the identity term, a closed system, and an unchanged preparation and measurement. The added term is proportional to identity.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: Because the identity commutes, <i>U'=</i><span class=\"fl-inline\">e^{-iE_c t/\\hbar}</span><span class=\"fl-inline\">e^{-iHt/\\hbar}</span>. Commutation gives <span class=\"fl-inline\">e^{-i(H+E_c I)t/\\hbar}</span><i>=</i><span class=\"fl-inline\">e^{-iE_c t/\\hbar}</span><span class=\"fl-inline\">e^{-iHt/\\hbar}</span>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: The extra phase is global; energy differences and all closed probabilities are unchanged. The first factor cancels from every closed probability and gap.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Apply different offsets to two basis states and show a relative phase develops. For opposite shifts <i>H<sub>shift</sub>=E<sub>c</sub>(|1</i>⟩⟨<i>1|-|2</i>⟩⟨<i>2|)</i>, the two components gain <span class=\"fl-inline\">e^{-iE_c t/\\hbar}</span> and <span class=\"fl-inline\">e^{+iE_c t/\\hbar}</span>. Their ratio therefore gains <span class=\"fl-inline\">e^{2iE_c t/\\hbar}</span>, a Ramsey phase of magnitude <i>2E<sub>c</sub>t/</i>ℏ, rather than a removable common phase.</li></ul><h4>Acceptable alternatives</h4><p>Commuting exponentials or eigencomponent phases are acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not call a state-dependent shift global. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-13": {
  "page": 33,
  "why": "<p><b>(a)</b> Define normalized eigenstates and an initial coherent superposition. Use orthonormal eigenvectors <i>|E<sub>1</sub></i>⟩<i>,|E<sub>2</sub></i>⟩ and <i>|ψ(0)</i>⟩<i>=a|E<sub>1</sub></i>⟩<i>+b|E<sub>2</sub></i>⟩ with <i>|a|<sup>2</sup>+|b|<sup>2</sup>=1</i>. A visible beat additionally requires <i>O<sub>12</sub>=</i>⟨ <i>E<sub>1</sub>|O|E<sub>2</sub></i>⟩<i>≠0</i>.</p><p><b>(b)</b> Evolve coefficients as <i>a </i><span class=\"fl-inline\">e^{-iE_1 t/\\hbar}</span> and <i>b </i><span class=\"fl-inline\">e^{-iE_2 t/\\hbar}</span>. The cross term in ⟨ <i>O</i>⟩ is <i>a<sup>*</sup>bO<sub>12</sub></i><span class=\"fl-inline\">e^{-i(E_2 -E_1)t/\\hbar}</span> plus its conjugate.</p><p><b>(c)</b> Only observables with suitable off-diagonal elements display a beat at <i>(E<sub>2</sub>-E<sub>1</sub>)/</i>ℏ. A beat needs both coherence and a nonzero off-diagonal observable element.</p><p><b>(d)</b> Randomize the relative phase and predict disappearance of interference terms while populations remain. Phase randomization averages the cross terms to zero without changing eigenstate populations.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Diagonalization and beats setup; 1 point for declared basis and conventions; 1 point for: Define normalized eigenstates and an initial coherent superposition. Use orthonormal eigenvectors <i>|E<sub>1</sub></i>⟩<i>,|E<sub>2</sub></i>⟩ and <i>|ψ(0)</i>⟩<i>=a|E<sub>1</sub></i>⟩<i>+b|E<sub>2</sub></i>⟩ with <i>|a|<sup>2</sup>+|b|<sup>2</sup>=1</i>. A visible beat additionally requires <i>O<sub>12</sub>=</i>⟨ <i>E<sub>1</sub>|O|E<sub>2</sub></i>⟩<i>≠0</i>.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: Evolve coefficients as <i>a </i><span class=\"fl-inline\">e^{-iE_1 t/\\hbar}</span> and <i>b </i><span class=\"fl-inline\">e^{-iE_2 t/\\hbar}</span>. The cross term in ⟨ <i>O</i>⟩ is <i>a<sup>*</sup>bO<sub>12</sub></i><span class=\"fl-inline\">e^{-i(E_2 -E_1)t/\\hbar}</span> plus its conjugate.</li><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: Only observables with suitable off-diagonal elements display a beat at <i>(E<sub>2</sub>-E<sub>1</sub>)/</i>ℏ. A beat needs both coherence and a nonzero off-diagonal observable element.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Randomize the relative phase and predict disappearance of interference terms while populations remain. Phase randomization averages the cross terms to zero without changing eigenstate populations.</li></ul><h4>Acceptable alternatives</h4><p>Spectral or direct matrix propagation is acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not predict a beat from populations without coherence. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-14": {
  "page": 34,
  "why": "<p><b>(a)</b> Define <i>|1</i>⟩<i>,|2</i>⟩, reflection symmetry, frozen other degrees of freedom, and a phase convention. Localized configurations are reflection partners.</p><p><b>(b)</b> Symmetry gives <i>H<sub>11</sub>=H<sub>22</sub>=E<sub>0</sub></i>; choose <i>H<sub>12</sub>=H<sub>21</sub>=-A</i> with <i>A&gt;0</i>. Symmetry gives <i>H<sub>11</sub>=H<sub>22</sub>=E<sub>0</sub></i>; phase choice makes <i>H<sub>12</sub>=H<sub>21</sub>=-A</i> with <i>A&gt;0</i>.</p><p><b>(c)</b> Hermiticity, dimensions, and reflection invariance are satisfied; <i>A=0</i> restores degeneracy. The matrix is Hermitian and becomes degenerate at <i>A=0</i>.</p><p><b>(d)</b> Apply an electric bias that assigns opposite diagonal shifts and predict broken equal mixing. With opposite static shifts, <i>H=E<sub>0</sub>I+εσ<sub>z</sub>-Aσ<sub>x</sub></i>. Let <i>Ω=√(A<sup>2</sup>+ε<sup>2</sup>)</i>; the energies are <i>E<sub>0</sub>±Ω</i> and the gap is <i>2Ω</i>. For the upper state, <i>(P<sub>1</sub>,P<sub>2</sub>)=((1+ε/Ω)/2,(1-ε/Ω)/2)</i>; the lower state's weights are reversed. Equal mixing returns only at <i>ε=0</i>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Ammonia matrix construction setup; 1 point for declared basis and conventions; 1 point for: Define <i>|1</i>⟩<i>,|2</i>⟩, reflection symmetry, frozen other degrees of freedom, and a phase convention. Localized configurations are reflection partners.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: Symmetry gives <i>H<sub>11</sub>=H<sub>22</sub>=E<sub>0</sub></i>; choose <i>H<sub>12</sub>=H<sub>21</sub>=-A</i> with <i>A&gt;0</i>. Symmetry gives <i>H<sub>11</sub>=H<sub>22</sub>=E<sub>0</sub></i>; phase choice makes <i>H<sub>12</sub>=H<sub>21</sub>=-A</i> with <i>A&gt;0</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: Hermiticity, dimensions, and reflection invariance are satisfied; <i>A=0</i> restores degeneracy. The matrix is Hermitian and becomes degenerate at <i>A=0</i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Apply an electric bias that assigns opposite diagonal shifts and predict broken equal mixing. With opposite static shifts, <i>H=E<sub>0</sub>I+εσ<sub>z</sub>-Aσ<sub>x</sub></i>. Let <i>Ω=√(A<sup>2</sup>+ε<sup>2</sup>)</i>; the energies are <i>E<sub>0</sub>±Ω</i> and the gap is <i>2Ω</i>. For the upper state, <i>(P<sub>1</sub>,P<sub>2</sub>)=((1+ε/Ω)/2,(1-ε/Ω)/2)</i>; the lower state's weights are reversed. Equal mixing returns only at <i>ε=0</i>.</li></ul><h4>Acceptable alternatives</h4><p>Symmetry or localized-wavefunction reasoning is acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not set tunneling coupling to zero merely because configurations are distinct. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-15": {
  "page": 35,
  "why": "<p><b>(a)</b> State the localized basis and normalized symmetric and antisymmetric trial states. In the localized basis, <i>H<sub>11</sub>=H<sub>22</sub>=E<sub>0</sub></i> and <i>H<sub>12</sub>=H<sub>21</sub>=-A</i>. The normalized symmetric and antisymmetric columns are <i>|s</i>⟩<i>=2<sup>−1/2</sup>(1,1)<sup>T</sup></i> and <i>|a</i>⟩<i>=2<sup>−1/2</sup>(1,-1)<sup>T</sup></i>.</p><p><b>(b)</b> Direct multiplication yields <i>H|s</i>⟩<i>=(E<sub>0</sub>-A)|s</i>⟩ and <i>H|a</i>⟩<i>=(E<sub>0</sub>+A)|a</i>⟩. Matrix multiplication gives eigenvalues <i>E<sub>0</sub>-A</i> and <i>E<sub>0</sub>+A</i>.</p><p><b>(c)</b> The states are orthogonal, trace and eigenvalue sum agree, and the gap is <i>2A</i>. Their sum equals the trace and their gap is <i>2A</i>.</p><p><b>(d)</b> Change the coupling sign by rephasing one localized ket and show spectra remain unchanged. Rephasing one localized ket changes coupling and column signs together, leaving eigenvalues fixed.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Ammonia energy eigenstates setup; 1 point for declared basis and conventions; 1 point for: State the localized basis and normalized symmetric and antisymmetric trial states. In the localized basis, <i>H<sub>11</sub>=H<sub>22</sub>=E<sub>0</sub></i> and <i>H<sub>12</sub>=H<sub>21</sub>=-A</i>. The normalized symmetric and antisymmetric columns are <i>|s</i>⟩<i>=2<sup>−1/2</sup>(1,1)<sup>T</sup></i> and <i>|a</i>⟩<i>=2<sup>−1/2</sup>(1,-1)<sup>T</sup></i>.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: Direct multiplication yields <i>H|s</i>⟩<i>=(E<sub>0</sub>-A)|s</i>⟩ and <i>H|a</i>⟩<i>=(E<sub>0</sub>+A)|a</i>⟩. Matrix multiplication gives eigenvalues <i>E<sub>0</sub>-A</i> and <i>E<sub>0</sub>+A</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: The states are orthogonal, trace and eigenvalue sum agree, and the gap is <i>2A</i>. Their sum equals the trace and their gap is <i>2A</i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Change the coupling sign by rephasing one localized ket and show spectra remain unchanged. Rephasing one localized ket changes coupling and column signs together, leaving eigenvalues fixed.</li></ul><h4>Acceptable alternatives</h4><p>Direct multiplication or characteristic roots are acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not assign <i>E<sub>0</sub>± A</i> to the localized states. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-16": {
  "page": 36,
  "why": "<p><b>(a)</b> Resolve <i>|1</i>⟩<i>=(|s</i>⟩<i>+|a</i>⟩<i>)/√(2)</i> and state the closed two-level assumption. A localized state is an equal coherent sum of both energies.</p><p><b>(b)</b> Evolve and recombine to find <i>C<sub>1</sub>=</i><span class=\"fl-inline\">e^{-iE_0 t/\\hbar}</span><i>cos(At/</i>ℏ<i>)</i>, <i>C<sub>2</sub>=i </i><span class=\"fl-inline\">e^{-iE_0 t/\\hbar}</span><i>sin(At/</i>ℏ<i>)</i>. Recombining their phases gives <i>C<sub>1</sub>=</i><span class=\"fl-inline\">e^{-iE_0 t/\\hbar}</span><i>cos(At/</i>ℏ<i>)</i> and <i>C<sub>2</sub>=i</i><span class=\"fl-inline\">e^{-iE_0 t/\\hbar}</span><i>sin(At/</i>ℏ<i>)</i>.</p><p><b>(c)</b> Thus <i>P<sub>1</sub>=cos<sup>2</sup>(At/</i>ℏ<i>)</i>, <i>P<sub>2</sub>=sin<sup>2</sup>(At/</i>ℏ<i>)</i>, and normalization holds. Absolute squares give <i>P<sub>1</sub>=cos<sup>2</sup>(At/</i>ℏ<i>)</i> and <i>P<sub>2</sub>=sin<sup>2</sup>(At/</i>ℏ<i>)</i>, which sum to one. The first complete transfer occurs when <i>At/</i>ℏ<i>=π/2</i>, namely <i>t=π</i>ℏ<i>/(2A)</i>.</p><p><b>(d)</b> Introduce complete dephasing between energy states and predict loss of coherent oscillation contrast. Complete dephasing in the energy basis produces <i>ρ=½(|s</i>⟩⟨ <i>s|+|a</i>⟩⟨ <i>a|)=I/2</i> in the localized doublet. Hence <i>P<sub>1</sub>=P<sub>2</sub>=1/2</i> at all later times and the inversion oscillation has zero contrast.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Localized ammonia evolution setup; 1 point for declared basis and conventions; 1 point for: Resolve <i>|1</i>⟩<i>=(|s</i>⟩<i>+|a</i>⟩<i>)/√(2)</i> and state the closed two-level assumption. A localized state is an equal coherent sum of both energies.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: Evolve and recombine to find <i>C<sub>1</sub>=</i><span class=\"fl-inline\">e^{-iE_0 t/\\hbar}</span><i>cos(At/</i>ℏ<i>)</i>, <i>C<sub>2</sub>=i </i><span class=\"fl-inline\">e^{-iE_0 t/\\hbar}</span><i>sin(At/</i>ℏ<i>)</i>. Recombining their phases gives <i>C<sub>1</sub>=</i><span class=\"fl-inline\">e^{-iE_0 t/\\hbar}</span><i>cos(At/</i>ℏ<i>)</i> and <i>C<sub>2</sub>=i</i><span class=\"fl-inline\">e^{-iE_0 t/\\hbar}</span><i>sin(At/</i>ℏ<i>)</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: Thus <i>P<sub>1</sub>=cos<sup>2</sup>(At/</i>ℏ<i>)</i>, <i>P<sub>2</sub>=sin<sup>2</sup>(At/</i>ℏ<i>)</i>, and normalization holds. Absolute squares give <i>P<sub>1</sub>=cos<sup>2</sup>(At/</i>ℏ<i>)</i> and <i>P<sub>2</sub>=sin<sup>2</sup>(At/</i>ℏ<i>)</i>, which sum to one. The first complete transfer occurs when <i>At/</i>ℏ<i>=π/2</i>, namely <i>t=π</i>ℏ<i>/(2A)</i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Introduce complete dephasing between energy states and predict loss of coherent oscillation contrast. Complete dephasing in the energy basis produces <i>ρ=½(|s</i>⟩⟨ <i>s|+|a</i>⟩⟨ <i>a|)=I/2</i> in the localized doublet. Hence <i>P<sub>1</sub>=P<sub>2</sub>=1/2</i> at all later times and the inversion oscillation has zero contrast.</li></ul><h4>Acceptable alternatives</h4><p>Energy-basis recombination or matrix exponentiation is acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not square energy amplitudes before recombining them. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-17": {
  "page": 37,
  "why": "<p><b>(a)</b> Write the Hermitian matrix and identify common energy, detuning, and coupling. In the localized basis, <i>H<sub>11</sub>=E<sub>0</sub>+ε</i>, <i>H<sub>22</sub>=E<sub>0</sub>-ε</i>, and <i>H<sub>12</sub>=H<sub>21</sub>=-A</i>; equivalently, <i>H=E<sub>0</sub>I+εσ<sub>z</sub>-Aσ<sub>x</sub></i>. Here <i>E<sub>0</sub></i> is common energy, <i>2ε</i> is diagonal detuning, and <i>-A</i> is tunneling coupling.</p><p><b>(b)</b> Subtract <i>E<sub>0</sub>I</i>; eigenvalues are <i>E<sub>0</sub>±√(A<sup>2</sup>+ε<sup>2</sup>)</i>, with unequal localized-state weights. Let <i>Ω=√(A<sup>2</sup>+ε<sup>2</sup>)</i>. For <i>E<sub>+</sub>=E<sub>0</sub>+Ω</i>, <i>c<sub>2</sub>/c<sub>1</sub>=(ε-Ω)/A</i>; for <i>E<sub>-</sub>=E<sub>0</sub>-Ω</i>, <i>c<sub>2</sub>/c<sub>1</sub>=(ε+Ω)/A</i>. Each column <i>(1,r<sub>±</sub>)<sup>T</sup>/√(1+|r<sub>±</sub>|<sup>2</sup>)</i> is normalized, with the <i>A→0</i> cases obtained by continuity.</p><p><b>(c)</b> At zero detuning equal superpositions return; for <i>|ε|&gt;&gt; A</i>, eigenstates become nearly localized and transfer is suppressed. For large detuning the coefficient ratio approaches a localized basis pole.</p><p><b>(d)</b> Reverse the bias and predict swapped localization without changing the eigenvalue gap. Bias reversal swaps localization but leaves the gap even in <i>ε</i>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Detuned two-state Hamiltonian setup; 1 point for declared basis and conventions; 1 point for: Write the Hermitian matrix and identify common energy, detuning, and coupling. In the localized basis, <i>H<sub>11</sub>=E<sub>0</sub>+ε</i>, <i>H<sub>22</sub>=E<sub>0</sub>-ε</i>, and <i>H<sub>12</sub>=H<sub>21</sub>=-A</i>; equivalently, <i>H=E<sub>0</sub>I+εσ<sub>z</sub>-Aσ<sub>x</sub></i>. Here <i>E<sub>0</sub></i> is common energy, <i>2ε</i> is diagonal detuning, and <i>-A</i> is tunneling coupling.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: Subtract <i>E<sub>0</sub>I</i>; eigenvalues are <i>E<sub>0</sub>±√(A<sup>2</sup>+ε<sup>2</sup>)</i>, with unequal localized-state weights. Let <i>Ω=√(A<sup>2</sup>+ε<sup>2</sup>)</i>. For <i>E<sub>+</sub>=E<sub>0</sub>+Ω</i>, <i>c<sub>2</sub>/c<sub>1</sub>=(ε-Ω)/A</i>; for <i>E<sub>-</sub>=E<sub>0</sub>-Ω</i>, <i>c<sub>2</sub>/c<sub>1</sub>=(ε+Ω)/A</i>. Each column <i>(1,r<sub>±</sub>)<sup>T</sup>/√(1+|r<sub>±</sub>|<sup>2</sup>)</i> is normalized, with the <i>A→0</i> cases obtained by continuity.</li><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: At zero detuning equal superpositions return; for <i>|ε|&gt;&gt; A</i>, eigenstates become nearly localized and transfer is suppressed. For large detuning the coefficient ratio approaches a localized basis pole.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Reverse the bias and predict swapped localization without changing the eigenvalue gap. Bias reversal swaps localization but leaves the gap even in <i>ε</i>.</li></ul><h4>Acceptable alternatives</h4><p>Characteristic polynomial or Pauli-vector geometry is acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not retain equal mixing at strong bias. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-18": {
  "page": 38,
  "why": "<p><b>(a)</b> Distinguish Hamiltonian energy coupling, propagator amplitude, and detector probability. A Hamiltonian entry has energy units.</p><p><b>(b)</b> For short time <i>U<sub>12</sub> ≈ -iH<sub>12</sub>Δ t/</i>ℏ, so probability begins as <i>|H<sub>12</sub>|<sup>2</sup>Δ t<sup>2</sup>/</i>ℏ<i><sup>2</sup></i>, subject to other pathways. For constant <i>H</i>, <i>U=I-iHΔ t/</i>ℏ<i>-H<sup>2</sup>Δ t<sup>2</sup>/(2</i>ℏ<i><sup>2</sup>)+O(Δ t<sup>3</sup>)</i>. Thus <i>U<sub>12</sub>=-iH<sub>12</sub>Δ t/</i>ℏ<i>-(H<sup>2</sup>)<sub>12</sub>Δ t<sup>2</sup>/(2</i>ℏ<i><sup>2</sup>)+O(Δ t<sup>3</sup>)</i>, and the leading transition probability is <i>|H<sub>12</sub>|<sup>2</sup>Δ t<sup>2</sup>/</i>ℏ<i><sup>2</sup></i>.</p><p><b>(c)</b> The units and zero-time limit expose the student's error; <i>H<sub>12</sub></i> itself is not dimensionless. The survival amplitude has a second-order term that keeps total probability one.</p><p><b>(d)</b> Add a competing intermediate state and explain coherent path addition. For initial state <i>2</i>, final state <i>1</i>, and intermediate states <i>k</i>, denote the coherent second-order contribution by <span class=\"fl-inline\">A^{(2)}_{12}</span>, where the first subscript is the final state. Then <span class=\"fl-inline\">A^{(2)}_{12}</span><i>=-(Δ t<sup>2</sup>/2</i>ℏ<i><sup>2</sup>)Σ<sub>k</sub>H<sub>1k</sub>H<sub>k2</sub></i>. A named intermediate <i>m</i> contributes <i>-(Δ t<sup>2</sup>/2</i>ℏ<i><sup>2</sup>)H<sub>1m</sub>H<sub>m2</sub></i>, which must be added to the direct first-order amplitude and all other routes before taking the absolute square.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Matrix-element measurement logic setup; 1 point for declared basis and conventions; 1 point for: Distinguish Hamiltonian energy coupling, propagator amplitude, and detector probability. A Hamiltonian entry has energy units.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: For short time <i>U<sub>12</sub> ≈ -iH<sub>12</sub>Δ t/</i>ℏ, so probability begins as <i>|H<sub>12</sub>|<sup>2</sup>Δ t<sup>2</sup>/</i>ℏ<i><sup>2</sup></i>, subject to other pathways. For constant <i>H</i>, <i>U=I-iHΔ t/</i>ℏ<i>-H<sup>2</sup>Δ t<sup>2</sup>/(2</i>ℏ<i><sup>2</sup>)+O(Δ t<sup>3</sup>)</i>. Thus <i>U<sub>12</sub>=-iH<sub>12</sub>Δ t/</i>ℏ<i>-(H<sup>2</sup>)<sub>12</sub>Δ t<sup>2</sup>/(2</i>ℏ<i><sup>2</sup>)+O(Δ t<sup>3</sup>)</i>, and the leading transition probability is <i>|H<sub>12</sub>|<sup>2</sup>Δ t<sup>2</sup>/</i>ℏ<i><sup>2</sup></i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: The units and zero-time limit expose the student's error; <i>H<sub>12</sub></i> itself is not dimensionless. The survival amplitude has a second-order term that keeps total probability one.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Add a competing intermediate state and explain coherent path addition. For initial state <i>2</i>, final state <i>1</i>, and intermediate states <i>k</i>, denote the coherent second-order contribution by <span class=\"fl-inline\">A^{(2)}_{12}</span>, where the first subscript is the final state. Then <span class=\"fl-inline\">A^{(2)}_{12}</span><i>=-(Δ t<sup>2</sup>/2</i>ℏ<i><sup>2</sup>)Σ<sub>k</sub>H<sub>1k</sub>H<sub>k2</sub></i>. A named intermediate <i>m</i> contributes <i>-(Δ t<sup>2</sup>/2</i>ℏ<i><sup>2</sup>)H<sub>1m</sub>H<sub>m2</sub></i>, which must be added to the direct first-order amplitude and all other routes before taking the absolute square.</li></ul><h4>Acceptable alternatives</h4><p>Short-time unitarity or perturbation expansion is acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not call <i>|H<sub>12</sub>|<sup>2</sup></i> a dimensionless probability. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-19": {
  "page": 39,
  "why": "<p><b>(a)</b> Treat molecule plus environment as closed while the molecule alone is an open subsystem. The molecule plus collision record remains a closed joint system.</p><p><b>(b)</b> Joint unitary evolution correlates <i>|1</i>⟩<i>,|2</i>⟩ with environment records; tracing those records suppresses molecular coherence according to their overlap. A state <i>C<sub>1</sub>|1</i>⟩<i>|r<sub>1</sub></i>⟩<i>+C<sub>2</sub>|2</i>⟩<i>|r<sub>2</sub></i>⟩ has reduced coherence multiplied by ⟨ <i>r<sub>2</sub>|r<sub>1</sub></i>⟩.</p><p><b>(c)</b> Total probability remains one, but localized oscillation contrast can decay in the reduced description. Orthogonal records erase localized interference while total joint norm stays one.</p><p><b>(d)</b> Make environment records identical and predict restoration of coherence in principle. Identical record states restore coherence in principle; relaxation additionally changes populations.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Open versus closed descriptions setup; 1 point for declared basis and conventions; 1 point for: Treat molecule plus environment as closed while the molecule alone is an open subsystem. The molecule plus collision record remains a closed joint system.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: Joint unitary evolution correlates <i>|1</i>⟩<i>,|2</i>⟩ with environment records; tracing those records suppresses molecular coherence according to their overlap. A state <i>C<sub>1</sub>|1</i>⟩<i>|r<sub>1</sub></i>⟩<i>+C<sub>2</sub>|2</i>⟩<i>|r<sub>2</sub></i>⟩ has reduced coherence multiplied by ⟨ <i>r<sub>2</sub>|r<sub>1</sub></i>⟩.</li><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: Total probability remains one, but localized oscillation contrast can decay in the reduced description. Orthogonal records erase localized interference while total joint norm stays one.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Make environment records identical and predict restoration of coherence in principle. Identical record states restore coherence in principle; relaxation additionally changes populations.</li></ul><h4>Acceptable alternatives</h4><p>Record overlaps or reduced density matrices are acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not confuse dephasing with loss of total joint norm. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-20": {
  "page": 40,
  "why": "<p><b>(a)</b> Identify the three separate conceptual errors and the relevant correct structures. The three errors concern conjugation, chronological composition, and energy eigenstates.</p><p><b>(b)</b> Use <i>C</i><sup>†</sup> <i>D</i>, multiply chronological propagators, and diagonalize the ammonia Hamiltonian to find symmetric and antisymmetric stationary states. Use <i>C</i><sup>†</sup> <i>D</i>, <i>U<sub>31</sub>=U<sub>32</sub>U<sub>21</sub></i>, and symmetric/antisymmetric ammonia eigenvectors.</p><p><b>(c)</b> The corrections restore conjugate symmetry, composition, norm conservation, and the observed inversion gap. These corrections restore real norms, ordered dynamics, and the gap <i>2A</i>.</p><p><b>(d)</b> Choose an all-real basis and explain why the first error may be hidden numerically but remains conceptually dangerous. For the all-real normalized column <i>C=D=(1,1)<sup>T</sup>/√(2)</i>, both <i>C<sup>T</sup>D</i> and <i>C</i><sup>†</sup> <i>D</i> equal one, so the error is hidden. Add a complex component by taking <i>C=D=(1,i)<sup>T</sup>/√(2)</i>: the correct self-overlap is <i>C</i><sup>†</sup> <i>C=1</i>, whereas the incorrect transpose gives <i>C<sup>T</sup>C=(1+i<sup>2</sup>)/2=0</i>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Integrated chapter audit setup; 1 point for declared basis and conventions; 1 point for: Identify the three separate conceptual errors and the relevant correct structures. The three errors concern conjugation, chronological composition, and energy eigenstates.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: Use <i>C</i><sup>†</sup> <i>D</i>, multiply chronological propagators, and diagonalize the ammonia Hamiltonian to find symmetric and antisymmetric stationary states. Use <i>C</i><sup>†</sup> <i>D</i>, <i>U<sub>31</sub>=U<sub>32</sub>U<sub>21</sub></i>, and symmetric/antisymmetric ammonia eigenvectors.</li><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: The corrections restore conjugate symmetry, composition, norm conservation, and the observed inversion gap. These corrections restore real norms, ordered dynamics, and the gap <i>2A</i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Choose an all-real basis and explain why the first error may be hidden numerically but remains conceptually dangerous. For the all-real normalized column <i>C=D=(1,1)<sup>T</sup>/√(2)</i>, both <i>C<sup>T</sup>D</i> and <i>C</i><sup>†</sup> <i>D</i> equal one, so the error is hidden. Add a complex component by taking <i>C=D=(1,i)<sup>T</sup>/√(2)</i>: the correct self-overlap is <i>C</i><sup>†</sup> <i>C=1</i>, whereas the incorrect transpose gives <i>C<sup>T</sup>C=(1+i<sup>2</sup>)/2=0</i>.</li></ul><h4>Acceptable alternatives</h4><p>A component example or abstract operator correction is acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not let an all-real special case hide the conjugation rule. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 }
});
