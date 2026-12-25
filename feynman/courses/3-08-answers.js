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
  "why": "<p>Unitary means <i>S</i><sup>†</sup> <i>S=I</i>, which preserves inner products.</p>",
  "other": {
   "B": "<p>Positive entries do not ensure orthonormal columns.</p>",
   "C": "<p>Rotations can mix basis states.</p>",
   "D": "<p>A stochastic-style sum is unrelated to quantum norm preservation.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 5,
  "why": "<p>Tensor-product dimensions multiply.</p>",
  "other": {
   "A": "<p>Adding counts omits joint combinations.</p>",
   "C": "<p>This retains only the larger factor.</p>",
   "D": "<p>Interaction is not required to define joint alternatives.</p>"
  }
 },
 "MCQ-08": {
  "answer": "B",
  "page": 5,
  "why": "<p>The formalism permits any complete orthonormal basis.</p>",
  "other": {
   "A": "<p>Position is useful but not exclusive.</p>",
   "C": "<p>Energy simplifies stationary evolution but not every measurement.</p>",
   "D": "<p>Apparatus defines outcomes for a measurement, not a universal ontology.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 5,
  "why": "<p>A finite model excludes degrees of freedom that may become accessible.</p>",
  "other": {
   "B": "<p>Omitted physics can change populations, not just phase.</p>",
   "C": "<p>Bras are duals, not missing physical states.</p>",
   "D": "<p>A truncated unitary need not describe leakage outside its subspace.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 6,
  "why": "<p>Operator order follows chronological action on the ket.</p>",
  "other": {
   "A": "<p>Matrix multiplication generally does not commute.</p>",
   "B": "<p>Successive maps compose by multiplication, not addition.</p>",
   "D": "<p>An absolute square is a probability, not a propagator.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 6,
  "why": "<p>Unitary maps preserve lengths and angles.</p>",
  "other": {
   "A": "<p>Population may coherently transfer among basis states.</p>",
   "C": "<p>Matrix entries can change under basis transformation.</p>",
   "D": "<p>Components evolve even when norms do not.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 6,
  "why": "<p>The generator has the phase factor <i>-i/</i>ℏ and reduces to identity at zero time.</p>",
  "other": {
   "A": "<p>This has wrong dimensions and fails unitary phase evolution.</p>",
   "C": "<p>The zero-time map must be identity.</p>",
   "D": "<p>Squaring an operator does not give the defining first-order map.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 7,
  "why": "<p>Each row of the Hamiltonian acts on the component column.</p>",
  "other": {
   "B": "<p>Off-diagonal couplings can change populations.</p>",
   "C": "<p>Matrix elements are amplitudes with energy units, not probabilities.</p>",
   "D": "<p>Components are not generally equal to energies.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 7,
  "why": "<p>A Hermitian generator makes the time derivative of the norm cancel.</p>",
  "other": {
   "A": "<p>The (-i) multiplying a Hermitian operator, not <i>H</i> itself, is anti-Hermitian.</p>",
   "B": "<p>Matrix entries need not all be nonnegative.</p>",
   "C": "<p>Nilpotence is unrelated to general unitary dynamics.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 7,
  "why": "<p>The identity offset commutes and factors as one common phase.</p>",
  "other": {
   "A": "<p>Probabilities do not scale this way.</p>",
   "C": "<p>The offset cancels from every gap.</p>",
   "D": "<p>A real identity offset preserves Hermiticity.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 8,
  "why": "<p>An eigenstate is preserved as a ray under the exponential evolution.</p>",
  "other": {
   "A": "<p>Energy states need not be localized.</p>",
   "C": "<p>A physical state has nonnegative norm.</p>",
   "D": "<p>Eigenvectors remain amplitudes, not probabilities.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 8,
  "why": "<p>Reflection symmetry makes the two localized configurations energetically equivalent.</p>",
  "other": {
   "A": "<p>Opposite diagonal signs are not imposed by reflection.</p>",
   "B": "<p>Tunneling supplies nonzero coupling.</p>",
   "C": "<p>Normalization does not equate diagonal and off-diagonal entries.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 9,
  "why": "<p>Equal components turn the negative coupling into an energy lowering.</p>",
  "other": {
   "A": "<p>The antisymmetric combination has the upper eigenvalue for this convention.</p>",
   "C": "<p>Coupling means localized states are not stationary.</p>",
   "D": "<p>The sign of the energy shift is reversed here.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 9,
  "why": "<p>Subtracting <i>E<sub>0</sub>-A</i> from <i>E<sub>0</sub>+A</i> gives <i>2A</i>.</p>",
  "other": {
   "A": "<p>This is half the gap.</p>",
   "B": "<p>The common energy cancels.</p>",
   "C": "<p>The gap is independent of the energy origin.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 9,
  "why": "<p>Recombining the two stationary phases gives opposite-state amplitude <i>i </i><span class=\"fl-inline\">e^{-iE_0 t/\\hbar}</span><i>sin(At/</i>ℏ<i>)</i>.</p>",
  "other": {
   "B": "<p>This doubles the amplitude argument and gives the wrong transfer time.</p>",
   "C": "<p>Closed coherent evolution is oscillatory, not exponential decay.</p>",
   "D": "<p>Nonzero coupling makes the localized state nonstationary.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 10,
  "why": "<p>Set <i>sin<sup>2</sup>(At/</i>ℏ<i>)=1</i>, so the first argument is <i>π/2</i>.</p>",
  "other": {
   "A": "<p>This returns the probability to zero.</p>",
   "B": "<p>The missing numerical factor matters.</p>",
   "C": "<p>Initially the opposite-state probability is zero.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 10,
  "why": "<p>The identity part of the Hamiltonian factors from all amplitudes.</p>",
  "other": {
   "A": "<p>No collapse is required.</p>",
   "B": "<p>Energy differences remain physical.</p>",
   "D": "<p>No magnitude comparison is needed.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 10,
  "why": "<p>The component equation shows how it contributes to the derivative of another amplitude.</p>",
  "other": {
   "A": "<p>One must evolve amplitudes before forming probabilities.</p>",
   "C": "<p>Eigenvalues survive basis changes; entries do not.</p>",
   "D": "<p>Hermitian off-diagonal entries can be complex.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 11,
  "why": "<p>Open-channel elimination can encode finite lifetime through an imaginary energy part.</p>",
  "other": {
   "A": "<p>Exact closed evolution needs a Hermitian generator.</p>",
   "B": "<p>Complex bases are compatible with Hermitian matrices.</p>",
   "C": "<p>Real eigenvalues alone do not justify arbitrary non-Hermitian dynamics.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 11,
  "why": "<p>The model is an energy-scale-dependent truncation.</p>",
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
  "why": "<p>With <i>C'=S</i><sup>†</sup> <i>C</i>, consistency of the expectation value requires <i>A'=S</i><sup>†</sup> <i>AS</i>.</p>",
  "other": {
   "A": "<p>This is the opposite coordinate convention.</p>",
   "B": "<p>Operators do not transform by addition.</p>",
   "D": "<p>Entrywise magnitude is not a similarity transformation.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 14,
  "why": "<p>Nonfactorability is the defining pure-state signature of entanglement.</p>",
  "other": {
   "A": "<p>Entanglement is coherent, not a classical mixture.</p>",
   "B": "<p>Nonfactorability rules out a product.</p>",
   "D": "<p>Normalized entangled states have unit norm.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 14,
  "why": "<p>Each energy component then receives only its own phase.</p>",
  "other": {
   "B": "<p>The energy basis diagonalizes time evolution.</p>",
   "C": "<p>Position is not universally privileged.</p>",
   "D": "<p>A useful basis must be complete in the model.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 14,
  "why": "<p>Below the first electronic excitation scale, a ground-state-atom subspace can be accurate, but it remains an energy-limited approximation.</p>",
  "other": {
   "A": "<p>A basis should retain the states relevant at the available energy scale rather than unreachable detail by default.</p>",
   "B": "<p>The approximation fails when internal channels become accessible.</p>",
   "D": "<p>Low internal energy does not eliminate translational degrees of freedom.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 15,
  "why": "<p>The rightmost operator acts first: <i>B(A|φ</i>⟩<i>)=(BA)|φ</i>⟩.</p>",
  "other": {
   "B": "<p>This order would apply <i>B</i> before <i>A</i>.</p>",
   "C": "<p>Successive linear maps compose by multiplication.</p>",
   "D": "<p>Coherent component amplitudes must be propagated before any final absolute square.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 15,
  "why": "<p>A unitary inverse equals its adjoint.</p>",
  "other": {
   "A": "<p>Backward evolution uses the adjoint.</p>",
   "B": "<p>A global minus is not the inverse generally.</p>",
   "D": "<p>An absolute square is not an operator inverse.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 15,
  "why": "<p>Repeated infinitesimal unitary steps exponentiate.</p>",
  "other": {
   "A": "<p>The sign must be negative for the Schrödinger convention.</p>",
   "C": "<p>This has wrong operator order and dimensions.</p>",
   "D": "<p>The evolution depends on <i>H</i>.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 16,
  "why": "<p>A diagonal Hamiltonian defines stationary basis directions.</p>",
  "other": {
   "A": "<p>Each diagonal component gains its own phase.</p>",
   "C": "<p>Diagonal energies can differ.</p>",
   "D": "<p>Unitary evolution does not project.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 16,
  "why": "<p>Hermiticity complex-conjugates transposed entries.</p>",
  "other": {
   "A": "<p>Hermiticity conjugates the off-diagonal entry.</p>",
   "B": "<p>No extra minus sign is required.</p>",
   "C": "<p>This has wrong units and phase.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 17,
  "why": "<p>A state-dependent shift is not proportional to the identity.</p>",
  "other": {
   "A": "<p>A state-selective offset changes relative phase.</p>",
   "B": "<p>Diagonal does not mean equal.</p>",
   "C": "<p>Population equality is not implied.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 17,
  "why": "<p>Different eigenvalues generate different phases.</p>",
  "other": {
   "B": "<p>Different energy phases create beats.</p>",
   "C": "<p>The common sum phase is not the relative rate.</p>",
   "D": "<p>Closed coherent evolution is not decay.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 17,
  "why": "<p>The bias breaks the reflection equivalence of localized configurations.</p>",
  "other": {
   "A": "<p>A bias changes diagonals first.</p>",
   "B": "<p>Symmetry has been broken.</p>",
   "D": "<p>A real opposite bias preserves Hermiticity.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 18,
  "why": "<p>A basis phase convention cannot change observables.</p>",
  "other": {
   "B": "<p>Consistent rephasing leaves spectra fixed.</p>",
   "C": "<p>Probabilities cannot be negative.</p>",
   "D": "<p>All observables are invariant.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 18,
  "why": "<p>Angular frequency equals energy difference divided by ℏ.</p>",
  "other": {
   "B": "<p>The gap is <i>2A</i>.</p>",
   "C": "<p>The common energy cancels.</p>",
   "D": "<p>Absolute energy does not set the beat.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 18,
  "why": "<p>Without off-diagonal coupling there is no amplitude transfer.</p>",
  "other": {
   "A": "<p>Without coupling, localized states are eigenstates.</p>",
   "C": "<p>No transfer occurs.</p>",
   "D": "<p>Closed evolution does not decay.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 19,
  "why": "<p>The sine-squared probability completes a full return by argument <i>π</i>.</p>",
  "other": {
   "B": "<p>At twice the transfer time the sine-squared probability returns.</p>",
   "C": "<p>Unitary evolution preserves coherence.</p>",
   "D": "<p>Its norm becomes two. Norm stays one.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 19,
  "why": "<p>Opposite shifts are not a common identity term.</p>",
  "other": {
   "A": "<p>Opposite shifts create detuning.</p>",
   "B": "<p>A relative energy changes phase and mixing.</p>",
   "D": "<p>The degeneracy is lifted.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 20,
  "why": "<p>Diagonalization changes coordinates, not the underlying dynamics.</p>",
  "other": {
   "A": "<p>Diagonalization moves the coupling into basis relations.</p>",
   "B": "<p>Eigenvalues remain physical.</p>",
   "D": "<p>The basis change is not identity.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 20,
  "why": "<p>The enlarged closed model restores unitary evolution.</p>",
  "other": {
   "A": "<p>Restoring channels restores a Hermitian closed generator.</p>",
   "B": "<p>Probability moves into products rather than disappearing.</p>",
   "C": "<p>Closed diagonal energies are real.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 20,
  "why": "<p>Near-resonant omitted levels invalidate an isolated two-state model.</p>",
  "other": {
   "A": "<p>Near-resonant omitted states worsen truncation.</p>",
   "B": "<p>A model definition cannot forbid physical coupling.</p>",
   "C": "<p>Normalization of an incomplete subspace does not prevent leakage.</p>"
  }
 },
 "FRQ-01": {
  "page": 21,
  "why": "<p><b>(a)</b> Identify preparation, tested outcome, normalized kets, and the convention that the bra is conjugate-linear. The source is the ket and the tested outcome is the bra.</p><p><b>(b)</b> The reverse amplitude is ⟨<i>ψ|φ</i>⟩<i>=z<sup>*</sup></i>; both probabilities equal <i>|z|<sup>2</sup></i>. If <i>z=Σ<sub>i</sub>φ<sub>i</sub><sup>*</sup>ψ<sub>i</sub></i>, then the reverse is <i>Σ<sub>i</sub>ψ<sub>i</sub><sup>*</sup>φ<sub>i</sub>=z<sup>*</sup></i>.</p><p><b>(c)</b> Conjugation changes phase but not modulus, so reciprocal projective probabilities agree although amplitudes differ. Both probabilities are <i>|z|<sup>2</sup></i>, though larger coherent products retain the phase.</p><p><b>(d)</b> Multiply either ket by a phase and track amplitude covariance and probability invariance. Under <i>|ψ</i>⟩<i>→ e<sup>iβ</sup>|ψ</i>⟩ and <i>|φ</i>⟩<i>→ e<sup>iα</sup>|φ</i>⟩, the open overlap gains <i>e<sup>i(β-α)</sup></i> and its modulus is fixed. In the closed product <i>B=</i>⟨<i>φ|ψ</i>⟩⟨<i>χ|φ</i>⟩⟨<i>ψ|χ</i>⟩, the <i>ψ</i>, <i>φ</i>, and <i>χ</i> ket phases each cancel the matching bra phase, so <i>B</i> is invariant.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Ordered complex amplitude setup; 1 point for declared basis and conventions; 1 point for: Identify preparation, tested outcome, normalized kets, and the convention that the bra is conjugate-linear. The source is the ket and the tested outcome is the bra.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: The reverse amplitude is ⟨<i>ψ|φ</i>⟩<i>=z<sup>*</sup></i>; both probabilities equal <i>|z|<sup>2</sup></i>. If <i>z=Σ<sub>i</sub>φ<sub>i</sub><sup>*</sup>ψ<sub>i</sub></i>, then the reverse is <i>Σ<sub>i</sub>ψ<sub>i</sub><sup>*</sup>φ<sub>i</sub>=z<sup>*</sup></i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: Conjugation changes phase but not modulus, so reciprocal projective probabilities agree although amplitudes differ. Both probabilities are <i>|z|<sup>2</sup></i>, though larger coherent products retain the phase.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Multiply either ket by a phase and track amplitude covariance and probability invariance. Under <i>|ψ</i>⟩<i>→ e<sup>iβ</sup>|ψ</i>⟩ and <i>|φ</i>⟩<i>→ e<sup>iα</sup>|φ</i>⟩, the open overlap gains <i>e<sup>i(β-α)</sup></i> and its modulus is fixed. In the closed product <i>B=</i>⟨<i>φ|ψ</i>⟩⟨<i>χ|φ</i>⟩⟨<i>ψ|χ</i>⟩, the <i>ψ</i>, <i>φ</i>, and <i>χ</i> ket phases each cancel the matching bra phase, so <i>B</i> is invariant.</li></ul><h4>Acceptable alternatives</h4><p>Component or abstract bra-ket derivations are acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not reverse the bra and ket without conjugating. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-02": {
  "page": 22,
  "why": "<p><b>(a)</b> Use the stated orthonormal basis and distinguish the ket from its component column and physical ray. The unnormalized column has squared norm two.</p><p><b>(b)</b> The norm squared is (2), so the normalized ket is <i>(1,i)<sup>T</sup>/√(2)</i>, with bra <i>(1,-i)/√(2)</i>. The normalized ket is <i>(1,i)<sup>T</sup>/√(2)</i> and its bra is <i>(1,-i)/√(2)</i>.</p><p><b>(c)</b> Basis probabilities are one half each; a common phase changes neither. Each basis probability is one half and their sum is one.</p><p><b>(d)</b> Apply a relative phase to only the second component and explain why another-basis probabilities can change. After changing only the second component, take <i>|ψ<sub>δ</sub></i>⟩<i>=(1,i e<sup>iδ</sup>)<sup>T</sup>/√(2)</i>. In the transverse basis <i>|+y</i>⟩<i>=(1,i)<sup>T</sup>/√(2)</i>, <i>|-y</i>⟩<i>=(1,-i)<sup>T</sup>/√(2)</i>, the amplitudes are <i>(1+e<sup>iδ</sup>)/2</i> and <i>(1-e<sup>iδ</sup>)/2</i>, giving <i>P(+y)=cos<sup>2</sup>(δ/2)</i> and <i>P(-y)=sin<sup>2</sup>(δ/2)</i>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Normalization and ray equivalence setup; 1 point for declared basis and conventions; 1 point for: Use the stated orthonormal basis and distinguish the ket from its component column and physical ray. The unnormalized column has squared norm two.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: The norm squared is (2), so the normalized ket is <i>(1,i)<sup>T</sup>/√(2)</i>, with bra <i>(1,-i)/√(2)</i>. The normalized ket is <i>(1,i)<sup>T</sup>/√(2)</i> and its bra is <i>(1,-i)/√(2)</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: Basis probabilities are one half each; a common phase changes neither. Each basis probability is one half and their sum is one.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Apply a relative phase to only the second component and explain why another-basis probabilities can change. After changing only the second component, take <i>|ψ<sub>δ</sub></i>⟩<i>=(1,i e<sup>iδ</sup>)<sup>T</sup>/√(2)</i>. In the transverse basis <i>|+y</i>⟩<i>=(1,i)<sup>T</sup>/√(2)</i>, <i>|-y</i>⟩<i>=(1,-i)<sup>T</sup>/√(2)</i>, the amplitudes are <i>(1+e<sup>iδ</sup>)/2</i> and <i>(1-e<sup>iδ</sup>)/2</i>, giving <i>P(+y)=cos<sup>2</sup>(δ/2)</i> and <i>P(-y)=sin<sup>2</sup>(δ/2)</i>.</li></ul><h4>Acceptable alternatives</h4><p>Direct component normalization or projector language is acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not use transpose instead of conjugate transpose. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-03": {
  "page": 23,
  "why": "<p><b>(a)</b> Define orthonormality, completeness, and projection components. Orthonormality is ⟨ <i>i|j</i>⟩<i>=δ<sub>ij</sub></i>, and completeness is an operator statement.</p><p><b>(b)</b> Insert <i>I=Σ<sub>i</sub>|i</i>⟩⟨ <i>i|</i> to obtain <i>|ψ</i>⟩<i>=Σ<sub>i</sub>C<sub>i</sub>|i</i>⟩. Acting <i>Σ<sub>i</sub>|i</i>⟩⟨ <i>i|</i> on the ket gives <i>Σ<sub>i</sub>C<sub>i</sub>|i</i>⟩.</p><p><b>(c)</b> Normalization becomes <i>Σ<sub>i</sub>|C<sub>i</sub>|<sup>2</sup>=1</i>, proving exhaustive basis probabilities sum to one. Taking its norm yields <i>Σ<sub>i</sub>|C<sub>i</sub>|<sup>2</sup>=1</i>.</p><p><b>(d)</b> Omit one basis vector and show the retained probabilities can sum below one. If projector <i>|m</i>⟩⟨ <i>m|</i> is omitted, then <i>P<sub>retained</sub>=Σ<sub>i≠ m</sub>|C<sub>i</sub>|<sup>2</sup>=1-|C<sub>m</sub>|<sup>2</sup></i>. The missing probability is therefore <i>1-P<sub>retained</sub>=|C<sub>m</sub>|<sup>2</sup>≥0</i>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Completeness derivation setup; 1 point for declared basis and conventions; 1 point for: Define orthonormality, completeness, and projection components. Orthonormality is ⟨ <i>i|j</i>⟩<i>=δ<sub>ij</sub></i>, and completeness is an operator statement.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: Insert <i>I=Σ<sub>i</sub>|i</i>⟩⟨ <i>i|</i> to obtain <i>|ψ</i>⟩<i>=Σ<sub>i</sub>C<sub>i</sub>|i</i>⟩. Acting <i>Σ<sub>i</sub>|i</i>⟩⟨ <i>i|</i> on the ket gives <i>Σ<sub>i</sub>C<sub>i</sub>|i</i>⟩.</li><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: Normalization becomes <i>Σ<sub>i</sub>|C<sub>i</sub>|<sup>2</sup>=1</i>, proving exhaustive basis probabilities sum to one. Taking its norm yields <i>Σ<sub>i</sub>|C<sub>i</sub>|<sup>2</sup>=1</i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Omit one basis vector and show the retained probabilities can sum below one. If projector <i>|m</i>⟩⟨ <i>m|</i> is omitted, then <i>P<sub>retained</sub>=Σ<sub>i≠ m</sub>|C<sub>i</sub>|<sup>2</sup>=1-|C<sub>m</sub>|<sup>2</sup></i>. The missing probability is therefore <i>1-P<sub>retained</sub>=|C<sub>m</sub>|<sup>2</sup>≥0</i>.</li></ul><h4>Acceptable alternatives</h4><p>Operator or component reconstruction is acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not confuse a sum of kets with the identity operator. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-04": {
  "page": 24,
  "why": "<p><b>(a)</b> State which column belongs to the preparation and which to the outcome bra. The outcome column becomes a conjugated row.</p><p><b>(b)</b> Expand both and use orthonormality to derive ⟨ <i>D|C</i>⟩<i>=Σ<sub>i</sub>D<sub>i</sub><sup>*</sup>C<sub>i</sub></i>. Double expansion collapses through <i>δ<sub>ij</sub></i> to <i>Σ<sub>i</sub>D<sub>i</sub><sup>*</sup>C<sub>i</sub></i>.</p><p><b>(c)</b> The result obeys conjugate symmetry and Cauchy-Schwarz; its absolute square is a transition probability. Conjugate symmetry follows by reversing and conjugating the sum. For nonzero <i>D</i>, positivity of <i>(C-λ D)</i><sup>†</sup><i>(C-λ D)</i> with <i>λ=(D</i><sup>†</sup> <i>C)/(D</i><sup>†</sup></p><p><i>D)</i> gives <i>|D</i><sup>†</sup> <i>C|<sup>2</sup>≤(C</i><sup>†</sup> <i>C)(D</i><sup>†</sup> <i>D)</i>. For normalized states, the transition probability <i>|D</i><sup>†</sup> <i>C|<sup>2</sup></i> therefore lies between zero and one.</p><p><b>(d)</b> Transform both columns unitarily and prove the inner product is unchanged. Under <i>C'=S</i><sup>†</sup> <i>C,D'=S</i><sup>†</sup> <i>D</i>, unitarity gives <i>D'</i><sup>†</sup> <i>C'=D</i><sup>†</sup> <i>C</i>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Inner product in components setup; 1 point for declared basis and conventions; 1 point for: State which column belongs to the preparation and which to the outcome bra. The outcome column becomes a conjugated row.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: Expand both and use orthonormality to derive ⟨ <i>D|C</i>⟩<i>=Σ<sub>i</sub>D<sub>i</sub><sup>*</sup>C<sub>i</sub></i>. Double expansion collapses through <i>δ<sub>ij</sub></i> to <i>Σ<sub>i</sub>D<sub>i</sub><sup>*</sup>C<sub>i</sub></i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: The result obeys conjugate symmetry and Cauchy-Schwarz; its absolute square is a transition probability. Conjugate symmetry follows by reversing and conjugating the sum. For nonzero <i>D</i>, positivity of <i>(C-λ D)</i><sup>†</sup><i>(C-λ D)</i> with <i>λ=(D</i><sup>†</sup> <i>C)/(D</i><sup>†</sup> <i>D)</i> gives <i>|D</i><sup>†</sup> <i>C|<sup>2</sup>≤(C</i><sup>†</sup> <i>C)(D</i><sup>†</sup> <i>D)</i>. For normalized states, the transition probability <i>|D</i><sup>†</sup> <i>C|<sup>2</sup></i> therefore lies between zero and one.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Transform both columns unitarily and prove the inner product is unchanged. Under <i>C'=S</i><sup>†</sup> <i>C,D'=S</i><sup>†</sup> <i>D</i>, unitarity gives <i>D'</i><sup>†</sup> <i>C'=D</i><sup>†</sup> <i>C</i>.</li></ul><h4>Acceptable alternatives</h4><p>Matrix-dagger or expanded-sum derivations are acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not omit the star on the first state's components. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-05": {
  "page": 25,
  "why": "<p><b>(a)</b> Declare a consistent active or passive component convention. Declare whether columns use old coordinates or actively transformed states.</p><p><b>(b)</b> For <i>C'=S</i><sup>†</sup> <i>C</i> and <i>A'=S</i><sup>†</sup> <i>A S</i>, show <i>C'</i><sup>†</sup> <i>A'C'=C</i><sup>†</sup> <i>AC</i>. With <i>C'=S</i><sup>†</sup> <i>C</i> and <i>A'=S</i><sup>†</sup> <i>AS</i>, substitution gives <i>C'</i><sup>†</sup> <i>A'C'=C</i><sup>†</sup> <i>SS</i><sup>†</sup></p><p><i>ASS</i><sup>†</sup> <i>C=C</i><sup>†</sup> <i>AC</i>.</p><p><b>(c)</b> Expectation values, norm, and spectra agree although displayed components and entries differ. Norm invariance is <i>C'</i><sup>†</sup></p><p><i>C'=C</i><sup>†</sup> <i>SS</i><sup>†</sup> <i>C=C</i><sup>†</sup> <i>C</i>. Eigenvalues are invariant because <i>A'-λ I=S</i><sup>†</sup><i>(A-λ I)S</i>, so <i>det(A'-λ I)=det(A-λ I)</i> for unitary <i>S</i>.</p><p><b>(d)</b> Use a nonunitary coordinate change and explain why a metric must then be carried explicitly. For an invertible nonunitary coordinate matrix <i>M</i>, write the old component columns as <i>C=Mc</i> and <i>D=Md</i>. Then ⟨<i>ψ|φ</i>⟩<i>=c</i><sup>†</sup> <i>Gd</i> with Gram metric <i>G=M</i><sup>†</sup> <i>M</i>, not the Euclidean dagger product. If <i>B=M<sup>−1</sup>AM</i>, then ⟨ <i>A</i>⟩<i>=c</i><sup>†</sup> <i>GBc</i>; Hermiticity in these coordinates becomes <i>B</i><sup>†</sup> <i>G=GB</i>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Unitary basis transformation setup; 1 point for declared basis and conventions; 1 point for: Declare a consistent active or passive component convention. Declare whether columns use old coordinates or actively transformed states.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: For <i>C'=S</i><sup>†</sup> <i>C</i> and <i>A'=S</i><sup>†</sup> <i>A S</i>, show <i>C'</i><sup>†</sup> <i>A'C'=C</i><sup>†</sup> <i>AC</i>. With <i>C'=S</i><sup>†</sup> <i>C</i> and <i>A'=S</i><sup>†</sup> <i>AS</i>, substitution gives <i>C'</i><sup>†</sup> <i>A'C'=C</i><sup>†</sup> <i>SS</i><sup>†</sup> <i>ASS</i><sup>†</sup> <i>C=C</i><sup>†</sup></li></ul><p><i>AC</i>.</p><ul><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: Expectation values, norm, and spectra agree although displayed components and entries differ. Norm invariance is <i>C'</i><sup>†</sup> <i>C'=C</i><sup>†</sup> <i>SS</i><sup>†</sup> <i>C=C</i><sup>†</sup></li></ul><p><i>C</i>. Eigenvalues are invariant because <i>A'-λ I=S</i><sup>†</sup><i>(A-λ I)S</i>, so <i>det(A'-λ I)=det(A-λ I)</i> for unitary <i>S</i>.</p><ul><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Use a nonunitary coordinate change and explain why a metric must then be carried explicitly. For an invertible nonunitary coordinate matrix <i>M</i>, write the old component columns as <i>C=Mc</i> and <i>D=Md</i>. Then ⟨<i>ψ|φ</i>⟩<i>=c</i><sup>†</sup> <i>Gd</i> with Gram metric <i>G=M</i><sup>†</sup> <i>M</i>, not the Euclidean dagger product. If <i>B=M<sup>−1</sup>AM</i>, then ⟨ <i>A</i>⟩<i>=c</i><sup>†</sup> <i>GBc</i>; Hermiticity in these coordinates becomes <i>B</i><sup>†</sup> <i>G=GB</i>.</li></ul><h4>Acceptable alternatives</h4><p>Active and passive conventions are acceptable when used consistently. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not transform the state without transforming the operator. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-06": {
  "page": 26,
  "why": "<p><b>(a)</b> Construct the tensor-product basis and distinguish product from entangled states. The four joint alternatives are <i>|00</i>⟩<i>,|01</i>⟩<i>,|10</i>⟩<i>,|11</i>⟩. A pure two-qubit state is a product exactly when <i>C<sub>ij</sub>=a<sub>i</sub> b<sub>j</sub></i>, equivalently when its two-by-two coefficient matrix has rank one.</p><p><b>(b)</b> Write <i>|Ψ</i>⟩<i>=Σ<sub>ij</sub>C<sub>ij</sub>|i</i>⟩<i>|j</i>⟩; factorization requires <i>C<sub>ij</sub>=a<sub>i</sub> b<sub>j</sub></i>. A pure state factors only if <i>C<sub>ij</sub>=a<sub>i</sub>b<sub>j</sub></i>, equivalently the two-by-two coefficient matrix has rank one.</p><p><b>(c)</b> A Bell-type coefficient matrix has rank greater than one and cannot be assigned independent subsystem kets. For <i>|Φ<sup>+</sup></i>⟩<i>=(|00</i>⟩<i>+|11</i>⟩<i>)/√(2)</i>, the only nonzero coefficient entries are <i>C<sub>00</sub>=C<sub>11</sub>=1/√(2)</i>, while <i>C<sub>01</sub>=C<sub>10</sub>=0</i>. Thus <i>C<sub>00</sub>C<sub>11</sub>-C<sub>01</sub>C<sub>10</sub>=1/2≠0</i>, so the coefficient array has rank two and cannot equal an outer product <i>ab<sup>T</sup></i>.</p><p><b>(d)</b> Measure one subsystem in a different basis and predict correlated conditional states. With <i>|±</i>⟩<i>=(|0</i>⟩<i>±|1</i>⟩<i>)/√(2)</i>, rewrite <i>|Φ<sup>+</sup></i>⟩<i>=(|+</i>⟩<i><sub>A</sub>|+</i>⟩<i><sub>B</sub>+|-</i>⟩<i><sub>A</sub>|-</i>⟩<i><sub>B</sub>)/√(2)</i>. Measuring <i>A</i> in the rotated basis gives each result with probability <i>1/2</i>; conditioned on <i>+</i> or <i>-</i>, subsystem <i>B</i> is respectively <i>|+</i>⟩ or <i>|-</i>⟩.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Composite basis and entanglement setup; 1 point for declared basis and conventions; 1 point for: Construct the tensor-product basis and distinguish product from entangled states. The four joint alternatives are <i>|00</i>⟩<i>,|01</i>⟩<i>,|10</i>⟩<i>,|11</i>⟩. A pure two-qubit state is a product exactly when <i>C<sub>ij</sub>=a<sub>i</sub> b<sub>j</sub></i>, equivalently when its two-by-two coefficient matrix has rank one.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: Write <i>|Ψ</i>⟩<i>=Σ<sub>ij</sub>C<sub>ij</sub>|i</i>⟩<i>|j</i>⟩; factorization requires <i>C<sub>ij</sub>=a<sub>i</sub> b<sub>j</sub></i>. A pure state factors only if <i>C<sub>ij</sub>=a<sub>i</sub>b<sub>j</sub></i>, equivalently the two-by-two coefficient matrix has rank one.</li><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: A Bell-type coefficient matrix has rank greater than one and cannot be assigned independent subsystem kets. For <i>|Φ<sup>+</sup></i>⟩<i>=(|00</i>⟩<i>+|11</i>⟩<i>)/√(2)</i>, the only nonzero coefficient entries are <i>C<sub>00</sub>=C<sub>11</sub>=1/√(2)</i>, while <i>C<sub>01</sub>=C<sub>10</sub>=0</i>. Thus <i>C<sub>00</sub>C<sub>11</sub>-C<sub>01</sub>C<sub>10</sub>=1/2≠0</i>, so the coefficient array has rank two and cannot equal an outer product <i>ab<sup>T</sup></i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Measure one subsystem in a different basis and predict correlated conditional states. With <i>|±</i>⟩<i>=(|0</i>⟩<i>±|1</i>⟩<i>)/√(2)</i>, rewrite <i>|Φ<sup>+</sup></i>⟩<i>=(|+</i>⟩<i><sub>A</sub>|+</i>⟩<i><sub>B</sub>+|-</i>⟩<i><sub>A</sub>|-</i>⟩<i><sub>B</sub>)/√(2)</i>. Measuring <i>A</i> in the rotated basis gives each result with probability <i>1/2</i>; conditioned on <i>+</i> or <i>-</i>, subsystem <i>B</i> is respectively <i>|+</i>⟩ or <i>|-</i>⟩.</li></ul><h4>Acceptable alternatives</h4><p>Rank, factorization, or Schmidt arguments are acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not replace a nonfactorable joint state by two subsystem kets. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-07": {
  "page": 27,
  "why": "<p><b>(a)</b> Identify retained levels, omitted rotational and vibrational states, energy scales, and measured observables. Choose the ammonia inversion doublet <i>|s,0<sub>rot</sub>,0<sub>vib</sub></i>⟩ and <i>|a,0<sub>rot</sub>,0<sub>vib</sub></i>⟩ as the retained levels. Name the first omitted rotational level <i>|r<sub>1</sub></i>⟩ and first omitted non-inversion vibrational level <i>|v<sub>1</sub></i>⟩, and require all drive, thermal, and coupling scales to be well below <span class=\"fl-inline\">\\Delta_{\\rm omit}=\\min(E_{r_1}-E_a,E_{v_1}-E_a)</span>. The observables are doublet populations and the inversion transition spectrum.</p><p><b>(b)</b> Project the full description into the retained subspace and interpret effective matrix elements as including omitted physics approximately. Use <i>P=|s</i>⟩⟨ <i>s|+|a</i>⟩⟨ <i>a|</i>, <i>Q=I-P</i>, and retained norm <i>N<sub>P</sub>(t)=</i>⟨<i>ψ(t)|P|ψ(t)</i>⟩. Measurable leakage is <i>P<sub>leak</sub>(t)=1-N<sub>P</sub>(t)=</i>⟨ <i>Q</i>⟩, seen as missing doublet population or extra spectral lines; <i>PHP</i> is only the leading projected Hamiltonian.</p><p><b>(c)</b> The model is tested by normalization inside the subspace and convergence or absence of unexplained spectral lines. Convergence under enlarging <i>P</i> and absence of unexplained lines test the approximation.</p><p><b>(d)</b> Raise the drive frequency near an omitted transition and predict leakage and breakdown. Tune near the named transition from <i>|a</i>⟩ to <i>|r<sub>1</sub></i>⟩. Near resonance, its coupling transfers amplitude into <i>|r<sub>1</sub></i>⟩, so <i>N<sub>P</sub>&lt;1</i> and a new line appears. The model space must be enlarged to <i>P'=P+|r<sub>1</sub></i>⟩⟨ <i>r<sub>1</sub>|</i>, with any other comparably coupled omitted levels added as well.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Choosing the model space setup; 1 point for declared basis and conventions; 1 point for: Identify retained levels, omitted rotational and vibrational states, energy scales, and measured observables. Choose the ammonia inversion doublet <i>|s,0<sub>rot</sub>,0<sub>vib</sub></i>⟩ and <i>|a,0<sub>rot</sub>,0<sub>vib</sub></i>⟩ as the retained levels. Name the first omitted rotational level <i>|r<sub>1</sub></i>⟩ and first omitted non-inversion vibrational level <i>|v<sub>1</sub></i>⟩, and require all drive, thermal, and coupling scales to be well below <span class=\"fl-inline\">\\Delta_{\\rm omit}=\\min(E_{r_1}-E_a,E_{v_1}-E_a)</span>. The observables are doublet populations and the inversion transition spectrum.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: Project the full description into the retained subspace and interpret effective matrix elements as including omitted physics approximately. Use <i>P=|s</i>⟩⟨ <i>s|+|a</i>⟩⟨ <i>a|</i>, <i>Q=I-P</i>, and retained norm <i>N<sub>P</sub>(t)=</i>⟨<i>ψ(t)|P|ψ(t)</i>⟩. Measurable leakage is <i>P<sub>leak</sub>(t)=1-N<sub>P</sub>(t)=</i>⟨ <i>Q</i>⟩, seen as missing doublet population or extra spectral lines; <i>PHP</i> is only the leading projected Hamiltonian.</li><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: The model is tested by normalization inside the subspace and convergence or absence of unexplained spectral lines. Convergence under enlarging <i>P</i> and absence of unexplained lines test the approximation.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Raise the drive frequency near an omitted transition and predict leakage and breakdown. Tune near the named transition from <i>|a</i>⟩ to <i>|r<sub>1</sub></i>⟩. Near resonance, its coupling transfers amplitude into <i>|r<sub>1</sub></i>⟩, so <i>N<sub>P</sub>&lt;1</i> and a new line appears. The model space must be enlarged to <i>P'=P+|r<sub>1</sub></i>⟩⟨ <i>r<sub>1</sub>|</i>, with any other comparably coupled omitted levels added as well.</li></ul><h4>Acceptable alternatives</h4><p>Projection or convergence reasoning is acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not call a truncation exact near omitted resonances. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-08": {
  "page": 28,
  "why": "<p><b>(a)</b> Define endpoint and intermediate bases, and state that intermediate alternatives remain coherent. Use bases <i>{|j,t<sub>1</sub></i>⟩<i>}</i>, <i>{|k,t<sub>2</sub></i>⟩<i>}</i>, and <i>{|i,t<sub>3</sub></i>⟩<i>}</i>, and define <i>U<sub>ij</sub>(t<sub>b</sub>,t<sub>a</sub>)=</i>⟨ <i>i,t<sub>b</sub>|U(t<sub>b</sub>,t<sub>a</sub>)|j,t<sub>a</sub></i>⟩. No apparatus or environment records the intermediate label <i>k</i>.</p><p><b>(b)</b> Insert completeness to derive <i>U<sub>ij</sub>(t<sub>3</sub>,t<sub>1</sub>)=Σ<sub>k</sub>U<sub>ik</sub>(t<sub>3</sub>,t<sub>2</sub>)U<sub>kj</sub>(t<sub>2</sub>,t<sub>1</sub>)</i>. Inserting <i>I=Σ<sub>k</sub>|k,t<sub>2</sub></i>⟩⟨ <i>k,t<sub>2</sub>|</i> yields <i>U<sub>ij</sub>=Σ<sub>k</sub>U<sub>ik</sub>U<sub>kj</sub></i>.</p><p><b>(c)</b> The sum is over amplitudes because no record identifies <i>k</i>; matrix multiplication captures this order. The alternatives are coherent, so <i>U<sub>ij</sub>(t<sub>3</sub>,t<sub>1</sub>)=Σ<sub>k</sub>U<sub>ik</sub>(t<sub>3</sub>,t<sub>2</sub>)U<sub>kj</sub>(t<sub>2</sub>,t<sub>1</sub>)</i>, with the earlier map on the right. Setting <i>t<sub>3</sub>=t<sub>2</sub></i> gives <i>U(t<sub>2</sub>,t<sub>1</sub>)=I U(t<sub>2</sub>,t<sub>1</sub>)</i>, and setting both times equal gives <i>U(t,t)=I</i>.</p><p><b>(d)</b> Record <i>k</i> irreversibly and explain why conditional or incoherent statistics replace the coherent sum. Orthogonal records remove cross terms in the reduced endpoint probability.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Propagator composition setup; 1 point for declared basis and conventions; 1 point for: Define endpoint and intermediate bases, and state that intermediate alternatives remain coherent. Use bases <i>{|j,t<sub>1</sub></i>⟩<i>}</i>, <i>{|k,t<sub>2</sub></i>⟩<i>}</i>, and <i>{|i,t<sub>3</sub></i>⟩<i>}</i>, and define <i>U<sub>ij</sub>(t<sub>b</sub>,t<sub>a</sub>)=</i>⟨ <i>i,t<sub>b</sub>|U(t<sub>b</sub>,t<sub>a</sub>)|j,t<sub>a</sub></i>⟩. No apparatus or environment records the intermediate label <i>k</i>.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: Insert completeness to derive <i>U<sub>ij</sub>(t<sub>3</sub>,t<sub>1</sub>)=Σ<sub>k</sub>U<sub>ik</sub>(t<sub>3</sub>,t<sub>2</sub>)U<sub>kj</sub>(t<sub>2</sub>,t<sub>1</sub>)</i>. Inserting <i>I=Σ<sub>k</sub>|k,t<sub>2</sub></i>⟩⟨ <i>k,t<sub>2</sub>|</i> yields <i>U<sub>ij</sub>=Σ<sub>k</sub>U<sub>ik</sub>U<sub>kj</sub></i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: The sum is over amplitudes because no record identifies <i>k</i>; matrix multiplication captures this order. The alternatives are coherent, so <i>U<sub>ij</sub>(t<sub>3</sub>,t<sub>1</sub>)=Σ<sub>k</sub>U<sub>ik</sub>(t<sub>3</sub>,t<sub>2</sub>)U<sub>kj</sub>(t<sub>2</sub>,t<sub>1</sub>)</i>, with the earlier map on the right. Setting <i>t<sub>3</sub>=t<sub>2</sub></i> gives <i>U(t<sub>2</sub>,t<sub>1</sub>)=I U(t<sub>2</sub>,t<sub>1</sub>)</i>, and setting both times equal gives <i>U(t,t)=I</i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Record <i>k</i> irreversibly and explain why conditional or incoherent statistics replace the coherent sum. Orthogonal records remove cross terms in the reduced endpoint probability.</li></ul><h4>Acceptable alternatives</h4><p>Operator insertion or explicit amplitude tables are acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not add successive propagators or reverse their order. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-09": {
  "page": 29,
  "why": "<p><b>(a)</b> State linearity, closed-system scope, and the requirement for all input states, not one chosen state. The norm condition must hold for every superposition.</p><p><b>(b)</b> From ⟨<i>ψ|U</i><sup>†</sup> <i>U|ψ</i>⟩<i>=</i>⟨<i>ψ|ψ</i>⟩ for all kets, infer <i>U</i><sup>†</sup> <i>U=I</i>. ⟨<i>ψ|(U</i><sup>†</sup> <i>U-I)|ψ</i>⟩<i>=0</i> for all <i>ψ</i> implies the Hermitian operator <i>U</i><sup>†</sup> <i>U-I</i> vanishes.</p><p><b>(c)</b> Inner products and distinguishability are preserved, while components can redistribute. For arbitrary <i>|φ</i>⟩<i>,|ψ</i>⟩, ⟨ <i>Uφ|Uψ</i>⟩<i>=</i>⟨<i>φ|U</i><sup>†</sup> <i>U|ψ</i>⟩<i>=</i>⟨<i>φ|ψ</i>⟩. In any complete measurement basis, <i>Σ<sub>i</sub>|</i>⟨ <i>i|U|ψ</i>⟩<i>|<sup>2</sup>=</i>⟨<i>ψ|U</i><sup>†</sup> <i>U|ψ</i>⟩<i>=1</i>, although individual terms can change.</p><p><b>(d)</b> Describe a postselected or decaying subsystem map and why it need not be unitary alone. A postselected map can be nonunitary because discarded outcomes carry the missing probability.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Unitarity from probability conservation setup; 1 point for declared basis and conventions; 1 point for: State linearity, closed-system scope, and the requirement for all input states, not one chosen state. The norm condition must hold for every superposition.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: From ⟨<i>ψ|U</i><sup>†</sup></li></ul><p><i>U|ψ</i>⟩<i>=</i>⟨<i>ψ|ψ</i>⟩ for all kets, infer <i>U</i><sup>†</sup> <i>U=I</i>. ⟨<i>ψ|(U</i><sup>†</sup> <i>U-I)|ψ</i>⟩<i>=0</i> for all <i>ψ</i> implies the Hermitian operator <i>U</i><sup>†</sup> <i>U-I</i> vanishes.</p><ul><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: Inner products and distinguishability are preserved, while components can redistribute. For arbitrary <i>|φ</i>⟩<i>,|ψ</i>⟩, ⟨ <i>Uφ|Uψ</i>⟩<i>=</i>⟨<i>φ|U</i><sup>†</sup></li></ul><p><i>U|ψ</i>⟩<i>=</i>⟨<i>φ|ψ</i>⟩. In any complete measurement basis, <i>Σ<sub>i</sub>|</i>⟨ <i>i|U|ψ</i>⟩<i>|<sup>2</sup>=</i>⟨<i>ψ|U</i><sup>†</sup> <i>U|ψ</i>⟩<i>=1</i>, although individual terms can change.</p><ul><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Describe a postselected or decaying subsystem map and why it need not be unitary alone. A postselected map can be nonunitary because discarded outcomes carry the missing probability.</li></ul><h4>Acceptable alternatives</h4><p>Polarization identity or basis-superposition proofs are acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not prove norm preservation for only one chosen state. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-10": {
  "page": 30,
  "why": "<p><b>(a)</b> Define the identity limit, time interval, generator, and energy units. The identity limit is <i>U(t,t)=I</i>, and the generator <i>H</i> is defined by <i>U(t+Δ t,t)=I-iHΔ t/</i>ℏ<i>+O(Δ t<sup>2</sup>)</i>. Since ℏ<i>/Δ t</i> has energy units, every <i>H<sub>ij</sub></i> has energy units.</p><p><b>(b)</b> Write <i>U=I-iHΔ t/</i>ℏ<i>+O(Δ t<sup>2</sup>)</i> and obtain <i>i</i>ℏ<i>(d(C)/dt)=HC</i>. From <i>C(t+Δ t)=[I-iHΔ t/</i>ℏ<i>+O(Δ t<sup>2</sup>)]C(t)</i>, subtraction and division give <i>i</i>ℏ<i>(d(C)/dt)=HC</i>.</p><p><b>(c)</b> The equation is linear, and off-diagonal entries feed amplitude between components. A diagonal <i>H<sub>ii</sub></i> sets component <i>i</i>'s phase rate, while an off-diagonal <i>H<sub>ij</sub></i> feeds amplitude from <i>j</i> into <i>(d(C)/dt)<sub>i</sub></i>. Both <i>i</i>ℏ<i>(d(C)/dt)<sub>i</sub></i> and <i>Σ<sub>j</sub>H<sub>ij</sub>C<sub>j</sub></i> have energy times amplitude units. At <i>Δ t=0</i>, <i>U=I</i> and the component column is unchanged.</p><p><b>(d)</b> Let (H(t)) at different times fail to commute and explain the need for ordered products. Noncommuting <i>H(t)</i> values require chronologically ordered short steps.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Short-time Hamiltonian setup; 1 point for declared basis and conventions; 1 point for: Define the identity limit, time interval, generator, and energy units. The identity limit is <i>U(t,t)=I</i>, and the generator <i>H</i> is defined by <i>U(t+Δ t,t)=I-iHΔ t/</i>ℏ<i>+O(Δ t<sup>2</sup>)</i>. Since ℏ<i>/Δ t</i> has energy units, every <i>H<sub>ij</sub></i> has energy units.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: Write <i>U=I-iHΔ t/</i>ℏ<i>+O(Δ t<sup>2</sup>)</i> and obtain <i>i</i>ℏ<i>(d(C)/dt)=HC</i>. From <i>C(t+Δ t)=[I-iHΔ t/</i>ℏ<i>+O(Δ t<sup>2</sup>)]C(t)</i>, subtraction and division give <i>i</i>ℏ<i>(d(C)/dt)=HC</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: The equation is linear, and off-diagonal entries feed amplitude between components. A diagonal <i>H<sub>ii</sub></i> sets component <i>i</i>'s phase rate,</li></ul><p>while an off-diagonal <i>H<sub>ij</sub></i> feeds amplitude from <i>j</i> into <i>(d(C)/dt)<sub>i</sub></i>. Both <i>i</i>ℏ<i>(d(C)/dt)<sub>i</sub></i> and <i>Σ<sub>j</sub>H<sub>ij</sub>C<sub>j</sub></i> have energy times amplitude units. At <i>Δ t=0</i>, <i>U=I</i> and the component column is unchanged.</p><ul><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Let (H(t)) at different times fail to commute and explain the need for ordered products. Noncommuting <i>H(t)</i> values require chronologically ordered short steps.</li></ul><h4>Acceptable alternatives</h4><p>Component or operator difference quotients are acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not omit <i>i/</i>ℏ or the identity limit. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-11": {
  "page": 31,
  "why": "<p><b>(a)</b> Define total probability and require its derivative vanish for arbitrary components. Total probability is <i>C</i><sup>†</sup> <i>C</i>.</p><p><b>(b)</b> Differentiate <i>C</i><sup>†</sup> <i>C</i> to get <i>(i/</i>ℏ<i>)C</i><sup>†</sup><i>(H</i><sup>†</sup><i>-H)C</i>; arbitrary <i>C</i> implies <i>H=H</i><sup>†</sup>. Using <i>(d(C)/dt)=-iHC/</i>ℏ gives <i>d(C</i><sup>†</sup></p><p><i>C)/dt=(i/</i>ℏ<i>)C</i><sup>†</sup><i>(H</i><sup>†</sup><i>-H)C</i>.</p><p><b>(c)</b> Diagonal elements are real, paired off-diagonal elements are conjugates, and eigenvalues are real. Vanishing for every column implies <i>H=H</i><sup>†</sup>, real diagonal entries, and conjugate off diagonals.</p><p><b>(d)</b> Insert a negative imaginary diagonal part and interpret exponential norm loss as an effective decay channel. For one effective level <i>E=E<sub>0</sub>-iΓ/2</i> with <i>Γ&gt;0</i>, <i>C(t)=C(0)</i><span class=\"fl-inline\">e^{-iE_0 t/\\hbar}</span><span class=\"fl-inline\">e^{-\\Gamma t/(2\\hbar)}</span>, so <i>|C(t)|<sup>2</sup>=|C(0)|<sup>2</sup></i><span class=\"fl-inline\">e^{-\\Gamma t/\\hbar}</span>. The missing norm is the probability carried by omitted decay-product states; adding those channels restores unitary evolution of the enlarged system.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Hermiticity derivation setup; 1 point for declared basis and conventions; 1 point for: Define total probability and require its derivative vanish for arbitrary components. Total probability is <i>C</i><sup>†</sup></li></ul><p><i>C</i>.</p><ul><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: Differentiate <i>C</i><sup>†</sup> <i>C</i> to get <i>(i/</i>ℏ<i>)C</i><sup>†</sup><i>(H</i><sup>†</sup><i>-H)C</i>; arbitrary <i>C</i> implies <i>H=H</i><sup>†</sup>. Using <i>(d(C)/dt)=-iHC/</i>ℏ gives <i>d(C</i><sup>†</sup></li></ul><p><i>C)/dt=(i/</i>ℏ<i>)C</i><sup>†</sup><i>(H</i><sup>†</sup><i>-H)C</i>.</p><ul><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: Diagonal elements are real, paired off-diagonal elements are conjugates, and eigenvalues are real. Vanishing for every column implies <i>H=H</i><sup>†</sup>, real diagonal entries, and conjugate off diagonals.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Insert a negative imaginary diagonal part and interpret exponential norm loss as an effective decay channel. For one effective level <i>E=E<sub>0</sub>-iΓ/2</i> with <i>Γ&gt;0</i>, <i>C(t)=C(0)</i><span class=\"fl-inline\">e^{-iE_0 t/\\hbar}</span><span class=\"fl-inline\">e^{-\\Gamma t/(2\\hbar)}</span>, so <i>|C(t)|<sup>2</sup>=|C(0)|<sup>2</sup></i><span class=\"fl-inline\">e^{-\\Gamma t/\\hbar}</span>. The missing norm is the probability carried by omitted decay-product states; adding those channels restores unitary evolution of the enlarged system.</li></ul><h4>Acceptable alternatives</h4><p>Norm differentiation or infinitesimal unitarity is acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not equate Hermitian with entrywise real. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-12": {
  "page": 32,
  "why": "<p><b>(a)</b> Identify the identity term, a closed system, and an unchanged preparation and measurement. The added term is proportional to identity.</p><p><b>(b)</b> Because the identity commutes, <i>U'=</i><span class=\"fl-inline\">e^{-iE_c t/\\hbar}</span><span class=\"fl-inline\">e^{-iHt/\\hbar}</span>. Commutation gives <span class=\"fl-inline\">e^{-i(H+E_c I)t/\\hbar}</span><i>=</i><span class=\"fl-inline\">e^{-iE_c t/\\hbar}</span><span class=\"fl-inline\">e^{-iHt/\\hbar}</span>.</p><p><b>(c)</b> The extra phase is global; energy differences and all closed probabilities are unchanged. The first factor cancels from every closed probability and gap.</p><p><b>(d)</b> Apply different offsets to two basis states and show a relative phase develops. For opposite shifts <i>H<sub>shift</sub>=E<sub>c</sub>(|1</i>⟩⟨<i>1|-|2</i>⟩⟨<i>2|)</i>, the two components gain <span class=\"fl-inline\">e^{-iE_c t/\\hbar}</span> and <span class=\"fl-inline\">e^{+iE_c t/\\hbar}</span>. Their ratio therefore gains <span class=\"fl-inline\">e^{2iE_c t/\\hbar}</span>, a Ramsey phase of magnitude <i>2E<sub>c</sub>t/</i>ℏ, rather than a removable common phase.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Energy offset invariance setup; 1 point for declared basis and conventions; 1 point for: Identify the identity term, a closed system, and an unchanged preparation and measurement. The added term is proportional to identity.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: Because the identity commutes, <i>U'=</i><span class=\"fl-inline\">e^{-iE_c t/\\hbar}</span><span class=\"fl-inline\">e^{-iHt/\\hbar}</span>. Commutation gives <span class=\"fl-inline\">e^{-i(H+E_c I)t/\\hbar}</span><i>=</i><span class=\"fl-inline\">e^{-iE_c t/\\hbar}</span><span class=\"fl-inline\">e^{-iHt/\\hbar}</span>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: The extra phase is global; energy differences and all closed probabilities are unchanged. The first factor cancels from every closed probability and gap.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Apply different offsets to two basis states and show a relative phase develops. For opposite shifts</li></ul><p><i>H<sub>shift</sub>=E<sub>c</sub>(|1</i>⟩⟨<i>1|-|2</i>⟩⟨<i>2|)</i>, the two components gain <span class=\"fl-inline\">e^{-iE_c t/\\hbar}</span> and <span class=\"fl-inline\">e^{+iE_c t/\\hbar}</span>. Their ratio therefore gains <span class=\"fl-inline\">e^{2iE_c t/\\hbar}</span>, a Ramsey phase of magnitude <i>2E<sub>c</sub>t/</i>ℏ, rather than a removable common phase.</p><h4>Acceptable alternatives</h4><p>Commuting exponentials or eigencomponent phases are acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not call a state-dependent shift global. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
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
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Matrix-element measurement logic setup; 1 point for declared basis and conventions; 1 point for: Distinguish Hamiltonian energy coupling, propagator amplitude, and detector probability. A Hamiltonian entry has energy units.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for the intermediate algebra; 1 point for: For short time <i>U<sub>12</sub> ≈ -iH<sub>12</sub>Δ t/</i>ℏ, so probability begins as <i>|H<sub>12</sub>|<sup>2</sup>Δ t<sup>2</sup>/</i>ℏ<i><sup>2</sup></i>, subject to other pathways. For constant <i>H</i>, <i>U=I-iHΔ t/</i>ℏ<i>-H<sup>2</sup>Δ t<sup>2</sup>/(2</i>ℏ<i><sup>2</sup>)+O(Δ t<sup>3</sup>)</i>. Thus <i>U<sub>12</sub>=-iH<sub>12</sub>Δ t/</i>ℏ<i>-(H<sup>2</sup>)<sub>12</sub>Δ t<sup>2</sup>/(2</i>ℏ<i><sup>2</sup>)+O(Δ t<sup>3</sup>)</i>, and the leading transition probability is <i>|H<sub>12</sub>|<sup>2</sup>Δ t<sup>2</sup>/</i>ℏ<i><sup>2</sup></i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested prediction; 1 point for two valid checks; 1 point for: The units and zero-time limit expose the student's error; <i>H<sub>12</sub></i> itself is not dimensionless. The survival amplitude has a second-order term that keeps total probability one.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for a justified consequence; 1 point for: Add a competing intermediate state and explain coherent path addition. For initial state <i>2</i>, final state <i>1</i>, and intermediate states <i>k</i>, denote the coherent second-order contribution by <span class=\"fl-inline\">A^{(2)}_{12}</span>, where the first subscript is the final</li></ul><p>state. Then <span class=\"fl-inline\">A^{(2)}_{12}</span><i>=-(Δ t<sup>2</sup>/2</i>ℏ<i><sup>2</sup>)Σ<sub>k</sub>H<sub>1k</sub>H<sub>k2</sub></i>. A named intermediate <i>m</i> contributes <i>-(Δ t<sup>2</sup>/2</i>ℏ<i><sup>2</sup>)H<sub>1m</sub>H<sub>m2</sub></i>, which must be added to the direct first-order amplitude and all other routes before taking the absolute square.</p><h4>Acceptable alternatives</h4><p>Short-time unitarity or perturbation expansion is acceptable. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not call <i>|H<sub>12</sub>|<sup>2</sup></i> a dimensionless probability. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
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
