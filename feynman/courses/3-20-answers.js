Feynman.add('3-20', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>The abstract operator is the linear map; matrices, kernels, and differential expressions are representations after bases and domains are specified. Deeper check: Demonstrate the invariance of ⟨<i>ψ|A|ψ</i>⟩ under a unitary basis change.</p>",
  "other": {
   "A": "<p>Matrix entries transform when the basis changes even though the physical mapping does not.</p>",
   "B": "<p>Eigenvalues alone do not determine how a general input state is transformed.</p>",
   "D": "<p>Quantum operators act linearly on state amplitudes before measurement probabilities are formed.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 3,
  "why": "<p>A linear map preserves addition and complex scalar multiplication, including the phases of coefficients. Deeper check: Explain why knowing every column of a matrix is equivalent to knowing the full linear map in that basis.</p>",
  "other": {
   "B": "<p>Squaring coefficients converts amplitudes into probabilities and destroys the required coherent phase information.</p>",
   "C": "<p>Dropping the coefficients fails scalar multiplication except in a special numerical case.</p>",
   "D": "<p>Multiplying coefficients and replacing two kets by an undefined sum does not satisfy either linearity condition.</p>"
  }
 },
 "MCQ-03": {
  "answer": "B",
  "page": 3,
  "why": "<p>Taking the adjoint reverses bra and ket order and complex conjugates the scalar matrix element. Deeper check: State the corresponding restriction on every diagonal element.</p>",
  "other": {
   "A": "<p>Complex conjugation alone gives the entrywise conjugate, not the conjugate transpose.</p>",
   "C": "<p>Transposition alone fails whenever matrix elements are complex.</p>",
   "D": "<p>Only special anti-Hermitian operators acquire a minus sign under adjoint.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>Using <i>A=A</i><sup>†</sup>, ⟨<i>ψ|A|ψ</i>⟩<i><sup>*</sup>=</i>⟨<i>ψ|A</i><sup>†</sup><i>|ψ</i>⟩, so the scalar is real. Deeper check: Give an example of a unitary transformation that is not itself Hermitian.</p>",
  "other": {
   "A": "<p>Hermitian matrices may have complex off-diagonal entries and states may have complex amplitudes.</p>",
   "C": "<p>Hermiticity permits many distinct real eigenvalues and nonzero variances.</p>",
   "D": "<p>An expectation is a quadratic form, not generally the absolute square of an operator.</p>"
  }
 },
 "MCQ-05": {
  "answer": "D",
  "page": 4,
  "why": "<p>Function composition is read from the state outward: <i>B</i> transforms the ket and <i>A</i> acts on the resulting ket. Deeper check: Explain why <i>[A,B]=0</i> permits, but does not by itself construct, a common eigenbasis in degenerate cases.</p>",
  "other": {
   "A": "<p>Operator composition follows right-to-left application, unlike a verbal reading order.</p>",
   "B": "<p>Symmetrization defines a different operator and does not replace the ordered product.</p>",
   "C": "<p>Operator multiplication is generally noncommutative.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 4,
  "why": "<p>Energy measurement probabilities are <i>|C<sub>n</sub>|<sup>2</sup></i>, so the expectation is their normalized weighted eigenvalue sum. Deeper check: Describe a repeated-measurement histogram whose average approaches the expectation.</p>",
  "other": {
   "A": "<p>Complex amplitudes are not probabilities and can make the proposed sum nonreal.</p>",
   "B": "<p>Coherently adding distinct measurement outcomes is not the Born rule for an energy expectation.</p>",
   "D": "<p>Unoccupied eigenstates receive zero weight rather than an equal census weight.</p>"
  }
 },
 "MCQ-07": {
  "answer": "C",
  "page": 4,
  "why": "<p>Dividing by the norm cancels arbitrary scaling and converts component magnitudes into normalized probabilities. Deeper check: Explain why the same invariance makes normalization convenient but not logically mandatory in variational work.</p>",
  "other": {
   "A": "<p>The unnormalized numerator changes by <i>|c|<sup>2</sup></i> under <i>|χ</i>⟩<i>→ c|χ</i>⟩.</p>",
   "B": "<p>The inverted ratio has reciprocal units and is not an expectation of A.</p>",
   "D": "<p>Removing the numerator's magnitude destroys its physical scale rather than normalizing the state.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 5,
  "why": "<p>Variance is the mean squared deviation from the mean and equals zero exactly for support within one energy eigenspace. Deeper check: Construct two different normalized states with identical sharp energy in a degenerate subspace.</p>",
  "other": {
   "A": "<p>The sum of moments is positive even in most eigenstates and is not a squared deviation.</p>",
   "B": "<p>A nonzero eigenvalue can be perfectly sharp.</p>",
   "C": "<p>Norm error and energy uncertainty are separate quantities.</p>"
  }
 },
 "MCQ-09": {
  "answer": "C",
  "page": 5,
  "why": "<p>Each coefficient gains only a unit-magnitude factor <span class=\"fl-inline\">e^{-iE_n t/\\hbar}</span>, leaving its energy-basis magnitude unchanged. Deeper check: Derive the phase oscillation frequency from the two energies.</p>",
  "other": {
   "A": "<p>Distinct energies accumulate different phases, so their relative phase changes.</p>",
   "B": "<p>Off-diagonal observables can detect the evolving relative phase.</p>",
   "D": "<p>Interference between energy components can make spatial density time dependent.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 5,
  "why": "<p>Substitution of <b><i>p</i></b> <i>=-i</i>ℏ ∇ into <i>p<sup>2</sup>/(2m)</i> produces the negative Laplacian plus multiplicative potential energy. Deeper check: Apply the operator to a plane wave and recover <i>E=p<sup>2</sup>/(2m)</i>.</p>",
  "other": {
   "A": "<p>The first derivative represents momentum, not <i>p<sup>2</sup>/(2m)</i>, and has wrong energy dimensions.</p>",
   "B": "<p>The stated signs would make free kinetic expectations nonpositive and reverse the potential.</p>",
   "D": "<p>A force-related expression cannot replace the full kinetic-plus-potential Hamiltonian.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 6,
  "why": "<p>Boundary-term cancellation transfers one derivative and changes the Laplacian's minus sign, making the kinetic quadratic form nonnegative. Deeper check: Compare periodic and vanishing endpoint conditions for a finite interval.</p>",
  "other": {
   "A": "<p>The negative result contradicts positivity of <i>p<sup>2</sup>/(2m)</i>.</p>",
   "B": "<p>The first-derivative expression is related to momentum and lacks one factor of momentum.</p>",
   "C": "<p>Kinetic and potential expectations remain distinct under integration by parts.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 6,
  "why": "<p>Expansion in exact eigenstates makes the energy a weighted average whose minimum possible eigenvalue is <i>E<sub>0</sub></i>. Deeper check: Explain why adding more variational parameters cannot raise the optimized minimum if the old family remains included.</p>",
  "other": {
   "A": "<p>A weighted average cannot lie below the smallest value in its support.</p>",
   "B": "<p>Nodelessness alone does not make an arbitrary function the exact ground eigenfunction.</p>",
   "D": "<p>Parity does not uniquely identify the first excited level for a general Hamiltonian.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 6,
  "why": "<p>Localizing over width <i>a</i> gives derivatives of order <i>1/a</i> and kinetic energy scaling like ℏ<i><sup>2</sup>/(ma<sup>2</sup>)</i>. Deeper check: Use the scaling to explain why attraction and kinetic energy can select a finite atomic size.</p>",
  "other": {
   "A": "<p>A norm is nonnegative and can be restored by amplitude rescaling.</p>",
   "C": "<p>Attractive potentials may become more negative at small radius; the kinetic cost competes with them.</p>",
   "D": "<p>Localization changes spread, not the eigenvalue assigned to position in each run.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 7,
  "why": "<p>In the position representation, coordinate eigenvalues label the basis, so <i>(x̂ψ)(x)=xψ(x)</i>. Deeper check: Insert the kernel into a double integral and show it reproduces <i>xψ(x)</i>.</p>",
  "other": {
   "A": "<p>The derivative rule belongs to momentum.</p>",
   "B": "<p>Finite translations are generated by momentum, not by the position observable itself.</p>",
   "C": "<p>Operator action produces a new function rather than collapsing it to an ensemble mean.</p>"
  }
 },
 "MCQ-15": {
  "answer": "C",
  "page": 7,
  "why": "<p>The density is even, so <i>x|ψ(x)|<sup>2</sup></i> is odd and integrates to zero over symmetric limits. Deeper check: Construct a two-peaked distribution with zero mean and large variance.</p>",
  "other": {
   "A": "<p>Standard deviation is based on a squared displacement and need not equal the signed mean.</p>",
   "B": "<p>Nonnegative density can be distributed on both positive and negative coordinates.</p>",
   "D": "<p>Complex phase does not prevent <i>|ψ|<sup>2</sup></i> from defining a real mean when moments converge.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 7,
  "why": "<p>An actively translated packet centered at zero is centered at <i>a</i>, so its new value at x equals the old value at <i>x-a</i>. Deeper check: Check the composition directly by acting on an arbitrary function.</p>",
  "other": {
   "A": "<p>The plus sign corresponds to the opposite active or passive convention when the exponential is not changed.</p>",
   "C": "<p>Position-dependent phase multiplication is generated by position and resembles a momentum shift.</p>",
   "D": "<p>Unitary translation preserves the complex amplitude and does not square it.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 8,
  "why": "<p>Comparing the Taylor expansion of <i>ψ(x-a)</i> with <span class=\"fl-inline\">e^{-ia\\hat p/\\hbar}</span><i>ψ</i> yields the derivative operator. Deeper check: Extend the rule to total momentum of N particles.</p>",
  "other": {
   "B": "<p>Position generates momentum-space shifts, not uniform coordinate translations.</p>",
   "C": "<p>Without <i>i</i>, the derivative does not have the correct Hermitian structure for standard boundaries.</p>",
   "D": "<p>The extra x makes the displacement proportional to position, describing dilation.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 8,
  "why": "<p>Applying <i>-i</i>ℏ <i>d/dx</i> gives <i>-i</i>ℏ<i>(ik)e<sup>ikx</sup>=</i>ℏ <i>k e<sup>ikx</sup></i>. Deeper check: Compute the momentum variance of the standing wave.</p>",
  "other": {
   "A": "<p>The two imaginary factors multiply to positive one.</p>",
   "B": "<p>Two derivatives produce momentum squared, not momentum.</p>",
   "D": "<p>Momentum has real eigenvalues and physical units supplied by ℏ.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 8,
  "why": "<p>Integration by parts leaves an endpoint term; compatible periodic or other self-adjoint boundary conditions must cancel it for all domain states. Deeper check: Explain how a different boundary phase changes the allowed momentum sequence.</p>",
  "other": {
   "B": "<p>Differentiability is necessary but does not by itself remove the boundary contribution.</p>",
   "C": "<p>Momentum eigenfunctions and general states may be complex.</p>",
   "D": "<p>Interval length and ℏ have different dimensions and cannot satisfy the proposed condition.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 9,
  "why": "<p>Direct action on a test function and the product rule leave <i>i</i>ℏ times that function. Deeper check: Use the result to derive <i>d</i>⟨ <i>x</i>⟩<i>/dt</i> for a standard kinetic Hamiltonian.</p>",
  "other": {
   "B": "<p>Observable status does not imply commuting operator representations.</p>",
   "C": "<p>The x-dependent derivative terms cancel, leaving the identity rather than x.</p>",
   "D": "<p>The commutator has action units and is imaginary times ℏ, not ℏ<i><sup>2</sup></i>.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 9,
  "why": "<p>From <b><i>L</i></b> <i>=</i> <b><i>r</i></b> <i>×</i> <b><i>p</i></b>, <i>L<sub>z</sub>=xp<sub>y</sub>-yp<sub>x</sub></i>, and substituting derivatives gives the stated generator. Deeper check: Apply <i>L<sub>z</sub></i> to <i>e<sup>imφ</sup></i> and identify the eigenvalue.</p>",
  "other": {
   "A": "<p>The plus scaling combination changes radius rather than rotating coordinates.</p>",
   "C": "<p><i>L<sub>z</sub>=-</i>ℏ<i><sup>2</sup>(∂<sub>x</sub><sup>2</sup>+∂<sub>y</sub><sup>2</sup>)</i>, which is planar kinetic energy. Second derivatives correspond to momentum squared, not a rotation generator.</p>",
   "D": "<p>Angular momentum uses the antisymmetric cross product.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 9,
  "why": "<p>Rotation generators obey the cyclic Lie algebra, so two component operations differ by an infinitesimal rotation about the third axis. Deeper check: Explain why specifying <i>l,m</i> does not specify sharp <i>L<sub>x</sub></i> and <i>L<sub>y</sub></i>.</p>",
  "other": {
   "B": "<p>Components need not commute even when total angular momentum is conserved.</p>",
   "C": "<p>The right side must have angular-momentum-squared units, supplied by ℏ <i>L<sub>z</sub></i>.</p>",
   "D": "<p>The algebra closes linearly on generators rather than their product.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 10,
  "why": "<p>Both transform as angular momenta, but only orbital motion is generated from spatial position and momentum; spin occupies a separate internal space. Deeper check: Describe how a magnetic interaction can distinguish the two contributions.</p>",
  "other": {
   "A": "<p>A pointlike quantum spin is not modeled as a classically rotating charged sphere.</p>",
   "B": "<p>Spatial orbital l is integer in the chapter's nonrelativistic scalar wavefunctions.</p>",
   "D": "<p>Separate operators can be coupled, but they are not identical operations.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 10,
  "why": "<p>Differentiating bra, operator, and ket gives the commutator term with <i>i/</i>ℏ plus the operator's explicit partial derivative. Deeper check: Derive both first-moment equations from canonical commutators.</p>",
  "other": {
   "A": "<p>Ket evolution alone misses the compensating bra term that creates the commutator.</p>",
   "B": "<p>Although <i>(1/i</i>ℏ<i>)[A,H]</i> equals the commutator part, the explicit derivative must have a plus sign.</p>",
   "C": "<p>Reality of an expectation does not imply time independence.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 10,
  "why": "<p>Both terms in the Ehrenfest derivative vanish under these two conditions, yielding state-independent conservation. Deeper check: Explain why exact centroid closure still does not imply a point particle with zero wavepacket spread.</p>",
  "other": {
   "A": "<p>Hermiticity makes outcomes real but does not make the expectation constant.</p>",
   "B": "<p>A zero initial mean can immediately change under dynamics.</p>",
   "C": "<p>Dimensional agreement does not imply a symmetry or zero commutator.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 11,
  "why": "<p>Unitary similarity changes entries but preserves characteristic values and consistently calculated expectations. Deeper check: Demonstrate the invariance of ⟨<i>ψ|A|ψ</i>⟩ under a unitary basis change.</p>",
  "other": {
   "B": "<p>Off-diagonal entries and their phases are representation dependent.</p>",
   "C": "<p>Ket components must transform along with the matrix to preserve the abstract state.</p>",
   "D": "<p>A basis change does not alter the observable's physical units.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 11,
  "why": "<p>Completeness supplies the input expansion, and linearity carries each complex coefficient to the corresponding output. Deeper check: Explain why knowing every column of a matrix is equivalent to knowing the full linear map in that basis.</p>",
  "other": {
   "A": "<p>An operator action is not an intervening projective measurement unless an apparatus is specified.</p>",
   "C": "<p>Equal weighting ignores the prepared amplitudes and generally produces the wrong output.</p>",
   "D": "<p>A ket is a vector rather than an operator to be diagonalized.</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 11,
  "why": "<p>Hermiticity requires <i>A<sub>21</sub>=A<sub>12</sub><sup>*</sup></i>, so only the imaginary sign reverses. Deeper check: State the corresponding restriction on every diagonal element.</p>",
  "other": {
   "A": "<p>Reflection across the diagonal includes complex conjugation.</p>",
   "B": "<p>A minus conjugate condition would describe an anti-Hermitian relation instead.</p>",
   "D": "<p>Transposition changes indices, not the roles of real and imaginary parts.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 11,
  "why": "<p>A Hermitian matrix obeys <i>A<sub>ii</sub>=A<sub>ii</sub><sup>*</sup></i>, so every diagonal element must be real. Deeper check: Give an example of a unitary transformation that is not itself Hermitian.</p>",
  "other": {
   "A": "<p>Distinct real eigenvalues are normal for a nontrivial observable.</p>",
   "C": "<p>Conjugate-paired off-diagonal entries satisfy Hermiticity exactly.</p>",
   "D": "<p>Different states generally have different expectation values of the same observable.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 12,
  "why": "<p>The commutator acting on a state is precisely the difference of the two ordered output states. Deeper check: Explain why <i>[A,B]=0</i> permits, but does not by itself construct, a common eigenbasis in degenerate cases.</p>",
  "other": {
   "B": "<p>The anticommutator measures the ordered sum, not the difference.</p>",
   "C": "<p>Separate eigenvalue lists cannot reconstruct products for noncommuting eigenbases.</p>",
   "D": "<p>State norm is not a diagnostic for reversal of two general operations.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 12,
  "why": "<p>The spectrum supplies the possible outcomes; the midpoint is an ensemble mean unless it independently belongs to the spectrum with nonzero weight. Deeper check: Describe a repeated-measurement histogram whose average approaches the expectation.</p>",
  "other": {
   "B": "<p>Expectation is not generally a single-shot result.</p>",
   "C": "<p>A discrete two-component preparation does not create a continuous uniform spectrum.</p>",
   "D": "<p>Measured energy is real and does not combine eigenvalues into a complex number.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 12,
  "why": "<p>Both numerator and denominator acquire <i>|7i|<sup>2</sup>=49</i>, which cancels exactly. Deeper check: Explain why the same invariance makes normalization convenient but not logically mandatory in variational work.</p>",
  "other": {
   "A": "<p>A global factor cancels rather than surviving linearly.</p>",
   "B": "<p>Equal multiplication of numerator and denominator leaves their ratio fixed.</p>",
   "D": "<p>Global phase cannot reverse the outcome statistics of a Hermitian observable.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 13,
  "why": "<p>Any coherent superposition within a degenerate eigenspace is still an eigenstate of H with the shared eigenvalue. Deeper check: Construct two different normalized states with identical sharp energy in a degenerate subspace.</p>",
  "other": {
   "A": "<p>Degeneracy permits many distinct eigenvectors and their superpositions.</p>",
   "C": "<p>Sharp energy may be nonzero and still acquires a global time phase.</p>",
   "D": "<p>Other noncommuting observables can remain uncertain.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 13,
  "why": "<p>Cross terms in ⟨ <i>A</i>⟩ contain the relative phase only when ⟨ <i>E<sub>1</sub>|A|E<sub>2</sub></i>⟩<i>≠0</i>. Deeper check: Derive the phase oscillation frequency from the two energies.</p>",
  "other": {
   "A": "<p>An energy measurement is diagonal in its eigenbasis and discards the relative phase.</p>",
   "C": "<p>Unitary evolution preserves norm exactly.</p>",
   "D": "<p>The identity has no off-diagonal physical sensitivity and yields one for every normalized state.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 13,
  "why": "<p>Setting <i>V=0</i> leaves the kinetic operator <i>p<sup>2</sup>/(2m)=-</i>ℏ<i><sup>2</sup></i> ∇ <i><sup>2</sup>/(2m)</i>. Deeper check: Apply the operator to a plane wave and recover <i>E=p<sup>2</sup>/(2m)</i>.</p>",
  "other": {
   "B": "<p>Dividing momentum by mass gives velocity, not the Hamiltonian.</p>",
   "C": "<p>The proposed coefficient lacks the units needed to convert inverse length squared into energy.</p>",
   "D": "<p>Free motion can carry nonzero kinetic energy despite zero potential.</p>"
  }
 },
 "MCQ-36": {
  "answer": "A",
  "page": 14,
  "why": "<p>The formal differential expression is symmetric only on a domain whose endpoint behavior cancels the surface term. Deeper check: Compare periodic and vanishing endpoint conditions for a finite interval.</p>",
  "other": {
   "B": "<p>Boundary choices do not alter universal constants.</p>",
   "C": "<p>Periodic or vanishing boundaries allow complex wavefunctions.</p>",
   "D": "<p>Derivative operators are precisely the ones that generate boundary terms.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 14,
  "why": "<p>Both lie above or at the true ground energy; the lower upper bound constrains it more tightly. Deeper check: Explain why adding more variational parameters cannot raise the optimized minimum if the old family remains included.</p>",
  "other": {
   "A": "<p>For negative energies, more negative means numerically lower and therefore the tighter upper bound.</p>",
   "B": "<p>Enlarging a trial family can lower its minimum, so the bounds need not match.</p>",
   "C": "<p>Global phase has no bearing on an energy quotient.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 14,
  "why": "<p>Each derivative contributes one inverse width, so the squared-gradient expectation scales as <i>1/a<sup>2</sup></i>. Deeper check: Use the scaling to explain why attraction and kinetic energy can select a finite atomic size.</p>",
  "other": {
   "A": "<p>Spatial extent and gradient energy vary inversely rather than proportionally.</p>",
   "B": "<p>Normalization removes overall amplitude but not spatial-scale dependence.</p>",
   "C": "<p>Dilation does not reverse the positive kinetic quadratic form.</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 15,
  "why": "<p>The delta function enforces equality of input and output coordinates, and multiplication supplies the eigenvalue x. Deeper check: Insert the kernel into a double integral and show it reproduces <i>xψ(x)</i>.</p>",
  "other": {
   "A": "<p>A delta derivative appears in a momentum kernel with convention-dependent placement, not in x multiplication.</p>",
   "C": "<p>Reflection is a parity operation, not the position operator.</p>",
   "D": "<p>A constant kernel integrates all input positions and does not multiply locally by x.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 15,
  "why": "<p>A mean constrains only the first moment; certainty at zero additionally requires zero variance and an idealized position eigenstate. Deeper check: Construct a two-peaked distribution with zero mean and large variance.</p>",
  "other": {
   "A": "<p>Expectation zero is not the equation <i>x̂|ψ</i>⟩<i>=0</i>.</p>",
   "B": "<p>Symmetric packets commonly have positive variance.</p>",
   "C": "<p>Cancellation of signed coordinates uses outcomes on both sides, not exclusively negative values.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 15,
  "why": "<p>Both operations are exponentials of the same generator, so their exponents add and the arguments shift by <i>a+b</i>. Deeper check: Check the composition directly by acting on an arbitrary function.</p>",
  "other": {
   "A": "<p>Group parameters add for successive spatial displacements.</p>",
   "C": "<p>Subtraction would require the second translation to have the opposite sign.</p>",
   "D": "<p>Any operator commutes with itself, so collinear translations compose simply.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 16,
  "why": "<p>Independent infinitesimal translations along x, y, and z supply the three gradient components. Deeper check: Extend the rule to total momentum of N particles.</p>",
  "other": {
   "A": "<p>The Laplacian enters kinetic energy and loses directional sign.</p>",
   "B": "<p>The cross product generates rotations, not translations.</p>",
   "D": "<p>Coordinate multiplication is not sensitive to phase gradients.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 16,
  "why": "<p>Equal probabilities for <i>+</i>ℏ <i>k</i> and <i>-</i>ℏ <i>k</i> cancel in the signed mean while leaving nonzero variance. Deeper check: Compute the momentum variance of the standing wave.</p>",
  "other": {
   "B": "<p>Reality does not delete the negative-momentum component.</p>",
   "C": "<p>Expectation averages signed outcomes rather than adding their magnitudes.</p>",
   "D": "<p>The Hermitian momentum expectation is real.</p>"
  }
 },
 "MCQ-44": {
  "answer": "D",
  "page": 16,
  "why": "<p>Requiring <i>e<sup>ikL</sup>=1</i> gives <i>kL=2π n</i> and <i>p=</i>ℏ <i>k</i>. Deeper check: Explain how a different boundary phase changes the allowed momentum sequence.</p>",
  "other": {
   "A": "<p>The proposed expression has incorrect momentum dimensions.</p>",
   "B": "<p>Periodic equality quantizes the accumulated phase.</p>",
   "C": "<p>Integer phase windings allow infinitely many nonzero momenta.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 16,
  "why": "<p>Use <i>[A,BC]=[A,B]C+B[A,C]</i>: each of the two p factors contributes <i>i</i>ℏ <i>p</i>. Deeper check: Use the result to derive <i>d</i>⟨ <i>x</i>⟩<i>/dt</i> for a standard kinetic Hamiltonian.</p>",
  "other": {
   "A": "<p>The result must be linear in p because both product terms leave one p.</p>",
   "B": "<p>Even powers of a noncommuting operator generally remain noncommuting.</p>",
   "C": "<p>No relation converts the remaining momentum factors into x in this calculation.</p>"
  }
 },
 "MCQ-46": {
  "answer": "B",
  "page": 17,
  "why": "<p>A z-rotation shifts the azimuthal coordinate, so its infinitesimal generator differentiates with respect to <i>φ</i>. Deeper check: Apply <i>L<sub>z</sub></i> to <i>e<sup>imφ</sup></i> and identify the eigenvalue.</p>",
  "other": {
   "A": "<p>Radial differentiation generates changes in size, not z-axis rotations.</p>",
   "C": "<p>Quantum projection is an operator and not multiplication by a classical direction cosine.</p>",
   "D": "<p>The second derivative has eigenvalue <i>m<sup>2</sup></i>ℏ<i><sup>2</sup></i> and represents the squared component.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 17,
  "why": "<p><i>L<sup>2</sup></i> commutes with every component, while distinct Cartesian components do not commute. Deeper check: Explain why specifying <i>l,m</i> does not specify sharp <i>L<sub>x</sub></i> and <i>L<sub>y</sub></i>.</p>",
  "other": {
   "A": "<p>Equal units do not imply operator compatibility.</p>",
   "C": "<p>Nonzero l does not remove the component commutators.</p>",
   "D": "<p>The angle-coordinate issue is subtler and <i>φ</i> is not a simple jointly sharp partner here.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 17,
  "why": "<p>The spatial s-state has zero orbital angular momentum, but electron spin remains a two-state intrinsic degree of freedom. Deeper check: Describe how a magnetic interaction can distinguish the two contributions.</p>",
  "other": {
   "B": "<p>For l=0, orbital <i>L<sup>2</sup></i> is zero.</p>",
   "C": "<p>A component cannot be nonzero sharply when the total orbital magnitude is zero.</p>",
   "D": "<p>The s label classifies only the orbital part and says nothing about intrinsic spin.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 18,
  "why": "<p>The commutator of the potential with momentum yields the expectation of the negative gradient, the force. Deeper check: Derive both first-moment equations from canonical commutators.</p>",
  "other": {
   "A": "<p>Mechanical force is <i>-V'</i>, not <i>+V'</i>.</p>",
   "B": "<p>Expectation and nonlinear function generally cannot be interchanged.</p>",
   "C": "<p>⟨ <i>p</i>⟩<i>/m</i> is <i>d</i>⟨ <i>x</i>⟩<i>/dt</i>, a different Ehrenfest equation.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 18,
  "why": "<p>For <i>V'=mω<sup>2</sup>x</i>, linearity gives ⟨ <i>V'</i>⟩<i>=mω<sup>2</sup></i>⟨ <i>x</i>⟩, so no higher moment enters. Deeper check: Explain why exact centroid closure still does not imply a point particle with zero wavepacket spread.</p>",
  "other": {
   "B": "<p>For quartic V the force involves ⟨ <i>x<sup>3</sup></i>⟩, which is not generally the cube of the mean.</p>",
   "C": "<p>Nonlinear functions cannot ordinarily be evaluated at the expectation.</p>",
   "D": "<p>Hard boundaries can create complex packet dynamics and do not universally close first moments.</p>"
  }
 },
 "FRQ-01": {
  "page": 19,
  "why": "<p><b>(a)</b> The image of <i>|1</i>⟩ supplies the first column <i>(2,-i)<sup>T</sup></i>, and the image of <i>|2</i>⟩ supplies <i>(3,1)<sup>T</sup></i>. Thus the rows are <i>(2,3)</i> and <i>(-i,1)</i>. Columns are indexed by input basis labels, while rows analyze output components.</p><p><b>(b)</b> Linearity gives <i>A|ψ</i>⟩<i>=[(2+6)|1</i>⟩<i>+(-i+2)|2</i>⟩<i>]/√(5)</i>. Multiplying the matrix by the component column <i>(1,2)<sup>T</sup>/√(5)</i> yields the same output <i>(8,2-i)<sup>T</sup>/√(5)</i>, confirming the representation convention.</p><p><b>(c)</b> The adjoint is obtained by conjugate transposition, so its rows are <i>(2,i)</i> and <i>(3,1)</i>. It is not equal to A: for example the conjugate partner of <i>A<sub>12</sub>=3</i> would require <i>A<sub>21</sub>=3</i>, whereas <i>A<sub>21</sub>=-i</i>.</p><p><b>(d)</b> For new basis vectors related by unitary U, components become <i>U</i><sup>†</sup><i>ψ</i> and the matrix becomes <i>U</i><sup>†</sup> <i>A U</i>. Their product is <i>U</i><sup>†</sup> <i>Aψ</i>, exactly the components of the unchanged abstract output in the new basis. Eigenvalues and quadratic forms remain invariant.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Building a matrix from an abstract map: 1 point for the relevant representation; 1 point for definitions and assumptions; 1 point for the part-(a) conclusion.</li><li><b>Part (b), 3 points:</b> For Building a matrix from an abstract map: 1 point for a valid operator or expectation equation; 1 point for ordered algebra; 1 point for the requested part-(b) result.</li><li><b>Part (c), 3 points:</b> For Building a matrix from an abstract map: 1 point for a correct evaluation; 1 point for a Hermiticity, units, or boundary check; 1 point for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Building a matrix from an abstract map: 1 point for changing the stated condition; 1 point for the justified dynamical consequence; 1 point for a measurement or limiting-case test.</li></ul><h4>Acceptable alternatives</h4><p>A solution using explicit outer products <i>A=Σ<sub>ij</sub>A<sub>ij</sub>|i</i>⟩⟨ <i>j|</i> is acceptable and makes the column rule transparent. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Common errors include putting output vectors into rows, conjugating A without transposing it, or changing the matrix while leaving state components in the old basis.</p>"
 },
 "FRQ-02": {
  "page": 20,
  "why": "<p><b>(a)</b> The diagonal entries are real and the lower off-diagonal element is the complex conjugate of the upper, so <i>B=B</i><sup>†</sup>. Its eigenvalues are real, distinct-eigenvalue eigenvectors are orthogonal, and every normalized quadratic form ⟨<i>ψ|B|ψ</i>⟩ is real.</p><p><b>(b)</b> For components a and b, the expectation is <i>|a|<sup>2</sup>+4|b|<sup>2</sup>+a<sup>*</sup>(2+i)b+b<sup>*</sup>(2-i)a</i>. The final two terms are complex conjugates and sum to twice a real part. Normalization <i>|a|<sup>2</sup>+|b|<sup>2</sup>=1</i> sets the probability scale.</p><p><b>(c)</b> Hermiticity relates reflected entries by complex conjugation; it does not eliminate their phases. State amplitudes likewise carry physically relevant relative phases. Reality emerges only after the bra-ket pairing combines conjugate terms in the complete expectation.</p><p><b>(d)</b> With <i>B<sub>21</sub>=2-2i</i>, it no longer equals <i>B<sub>12</sub><sup>*</sup>=2-i</i>. Some states can then produce a complex quadratic form, which cannot be the mean of a real-valued ideal measurement. The proposed matrix therefore fails as an observable on that space.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Hermitian observable audit: 1 point for the relevant representation; 1 point for definitions and assumptions; 1 point for the part-(a) conclusion.</li><li><b>Part (b), 3 points:</b> For Hermitian observable audit: 1 point for a valid operator or expectation equation; 1 point for ordered algebra; 1 point for the requested part-(b) result.</li><li><b>Part (c), 3 points:</b> For Hermitian observable audit: 1 point for a correct evaluation; 1 point for a Hermiticity, units, or boundary check; 1 point for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Hermitian observable audit: 1 point for changing the stated condition; 1 point for the justified dynamical consequence; 1 point for a measurement or limiting-case test.</li></ul><h4>Acceptable alternatives</h4><p>Diagonalizing B and invoking real eigenvalues is an acceptable alternative verification, although direct conjugate symmetry should still be stated. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Frequent errors are checking only real diagonals, requiring symmetric rather than conjugate-symmetric entries, or declaring every nonreal expectation physically meaningful.</p>"
 },
 "FRQ-03": {
  "page": 20,
  "why": "<p><b>(a)</b> In <i>AB|ψ</i>⟩, B acts first and A acts second; <i>BA</i> reverses the sequence. Their output difference is <i>[A,B]|ψ</i>⟩<i>=(AB-BA)|ψ</i>⟩. A nonzero commutator is an operator statement, not merely a mismatch of numerical eigenvalues.</p><p><b>(b)</b> One obtains <i>xpψ=-i</i>ℏ <i>xψ'</i> and <i>pxψ=-i</i>ℏ<i>(ψ+xψ')</i>. Subtraction cancels the derivative term and leaves <i>[x,p]ψ=i</i>ℏ<i>ψ</i>, so the commutator equals <i>i</i>ℏ times the identity.</p><p><b>(c)</b> The product identity gives <i>[x,p<sup>2</sup>]=[x,p]p+p[x,p]=i</i>ℏ <i>p+p(i</i>ℏ<i>)=2i</i>ℏ <i>p</i>. The order is retained until the known scalar commutator is substituted.</p><p><b>(d)</b> Equality on one state shows only that the commutator annihilates that input. It does not prove the operator commutator is zero on the whole domain. Demonstrating commutation requires equality for a complete spanning set or a direct operator identity.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Order of operations and commutators: 1 point for the relevant representation; 1 point for definitions and assumptions; 1 point for the part-(a) conclusion.</li><li><b>Part (b), 3 points:</b> For Order of operations and commutators: 1 point for a valid operator or expectation equation; 1 point for ordered algebra; 1 point for the requested part-(b) result.</li><li><b>Part (c), 3 points:</b> For Order of operations and commutators: 1 point for a correct evaluation; 1 point for a Hermiticity, units, or boundary check; 1 point for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Order of operations and commutators: 1 point for changing the stated condition; 1 point for the justified dynamical consequence; 1 point for a measurement or limiting-case test.</li></ul><h4>Acceptable alternatives</h4><p>Directly differentiating twice is acceptable for part (c), provided the product rule is applied to every factor. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Errors include reading products left to right, treating derivatives as commuting numbers, or inferring a global operator identity from one specially chosen state.</p>"
 },
 "FRQ-04": {
  "page": 21,
  "why": "<p><b>(a)</b> Energy outcomes <i>E<sub>1</sub></i> and <i>E<sub>2</sub></i> occur with probabilities <i>3/4</i> and <i>1/4</i>. The mean is <i>(3E<sub>1</sub>+E<sub>2</sub>)/4</i>. It need not be an allowed individual result, and it is independent of the initial relative phase.</p><p><b>(b)</b> The second moment is <i>(3E<sub>1</sub><sup>2</sup>+E<sub>2</sub><sup>2</sup>)/4</i>. Subtracting the squared mean gives <i>3(E<sub>2</sub>-E<sub>1</sub>)<sup>2</sup>/16</i>. It vanishes only if the energy values coincide or one probability becomes unity, leaving support within one eigenspace.</p><p><b>(c)</b> Evolution adds factors <span class=\"fl-inline\">e^{-iE_1 t/\\hbar}</span> and <span class=\"fl-inline\">e^{-iE_2 t/\\hbar}</span>. Their magnitudes, energy probabilities, mean, and variance remain constant. Their relative phase changes at angular frequency <i>(E<sub>2</sub>-E<sub>1</sub>)/</i>ℏ.</p><p><b>(d)</b> An observable A with ⟨ <i>E<sub>1</sub>|A|E<sub>2</sub></i>⟩<i>≠0</i> has interference cross terms sensitive to the phase. Energy itself and any function of H are diagonal here and cannot reveal that coherence through their outcome probabilities.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Two-level energy statistics: 1 point for the relevant representation; 1 point for definitions and assumptions; 1 point for the part-(a) conclusion.</li><li><b>Part (b), 3 points:</b> For Two-level energy statistics: 1 point for a valid operator or expectation equation; 1 point for ordered algebra; 1 point for the requested part-(b) result.</li><li><b>Part (c), 3 points:</b> For Two-level energy statistics: 1 point for a correct evaluation; 1 point for a Hermiticity, units, or boundary check; 1 point for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Two-level energy statistics: 1 point for changing the stated condition; 1 point for the justified dynamical consequence; 1 point for a measurement or limiting-case test.</li></ul><h4>Acceptable alternatives</h4><p>Leaving the phase evolution as <span class=\"fl-inline\">e^{-i(E_2 -E_1)t/\\hbar}</span> is acceptable regardless of which component is used as the reference phase. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Common errors are treating the expectation as a third outcome, retaining alpha in energy probabilities, or asserting that all expectations remain constant under a time-independent Hamiltonian.</p>"
 },
 "FRQ-05": {
  "page": 22,
  "why": "<p><b>(a)</b> The quotient is ⟨ <i>H</i>⟩<i>=[∫ψ<sup>*</sup>(-</i>ℏ<i><sup>2</sup>ψ''/(2m)+Vψ) dx]/[∫|ψ|<sup>2</sup>dx]</i>. The derivative term is kinetic energy, while <i>∫ V|ψ|<sup>2</sup>dx</i> is the potential contribution.</p><p><b>(b)</b> Integration by parts gives <i>∫ψ<sup>*</sup>(-ψ'')dx=∫|ψ'|<sup>2</sup>dx-[ψ<sup>*</sup>ψ']<sub>boundary</sub></i>. For bound states with adequate decay, or a compatible self-adjoint domain, the endpoint term vanishes.</p><p><b>(c)</b> The surviving kinetic numerator is ℏ<i><sup>2</sup>∫|ψ'|<sup>2</sup>dx/(2m)</i>. Its integrand and coefficient are nonnegative, and the norm denominator is positive for a nonzero state. Hence kinetic expectation cannot be negative.</p><p><b>(d)</b> Writing <i>ψ=R e<sup>iS</sup></i> gives <i>|ψ'|<sup>2</sup>=(R')<sup>2</sup>+R<sup>2</sup>(S')<sup>2</sup></i>. The density <i>R<sup>2</sup></i> is unchanged by S, but a spatially varying phase adds the positive gradient term and represents momentum flow.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Energy expectation in coordinate space: 1 point for the relevant representation; 1 point for definitions and assumptions; 1 point for the part-(a) conclusion.</li><li><b>Part (b), 3 points:</b> For Energy expectation in coordinate space: 1 point for a valid operator or expectation equation; 1 point for ordered algebra; 1 point for the requested part-(b) result.</li><li><b>Part (c), 3 points:</b> For Energy expectation in coordinate space: 1 point for a correct evaluation; 1 point for a Hermiticity, units, or boundary check; 1 point for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Energy expectation in coordinate space: 1 point for changing the stated condition; 1 point for the justified dynamical consequence; 1 point for a measurement or limiting-case test.</li></ul><h4>Acceptable alternatives</h4><p>A three-dimensional derivation with gradients and a surface integral is fully equivalent. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Errors include discarding boundary terms without naming a domain, leaving the kinetic form negative, or confusing a global phase with a spatial phase gradient.</p>"
 },
 "FRQ-06": {
  "page": 23,
  "why": "<p><b>(a)</b> The positive <i>C/a<sup>2</sup></i> term is localization kinetic energy, while <i>-D/a</i> is attractive potential energy. For every admissible normalized trial state, the Rayleigh quotient is at least the exact ground value <i>E<sub>0</sub></i>, so its optimized value is an upper bound.</p><p><b>(b)</b> Differentiation gives <i>E'(a)=-2C/a<sup>3</sup>+D/a<sup>2</sup></i>, so <i>a<sub>*</sub>=2C/D</i>. Substitution yields <i>E(a<sub>*</sub>)=D<sup>2</sup>/(4C)-D<sup>2</sup>/(2C)=-D<sup>2</sup>/(4C)</i>.</p><p><b>(c)</b> The second derivative at <i>a<sub>*</sub></i> is positive, and the energy rises toward positive infinity as <i>a→0</i> while approaching zero from below as <i>a→∞</i>. C has energy-length-squared units and D energy-length units. The spectral weighted-average proof forbids crossing below <i>E<sub>0</sub></i>.</p><p><b>(d)</b> If the expanded family includes every old trial state, minimization over the larger set can reproduce the old optimum or find a lower expectation. Thus the upper bound can improve or remain equal, never become worse solely from added freedom.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Variational estimate and upper bound: 1 point for the relevant representation; 1 point for definitions and assumptions; 1 point for the part-(a) conclusion.</li><li><b>Part (b), 3 points:</b> For Variational estimate and upper bound: 1 point for a valid operator or expectation equation; 1 point for ordered algebra; 1 point for the requested part-(b) result.</li><li><b>Part (c), 3 points:</b> For Variational estimate and upper bound: 1 point for a correct evaluation; 1 point for a Hermiticity, units, or boundary check; 1 point for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Variational estimate and upper bound: 1 point for changing the stated condition; 1 point for the justified dynamical consequence; 1 point for a measurement or limiting-case test.</li></ul><h4>Acceptable alternatives</h4><p>Completing the square in the variable <i>1/a</i> is an acceptable alternative minimization. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Typical errors are balancing magnitudes without the derivative factor two, calling the result a lower bound, or claiming more parameters automatically guarantee the exact wavefunction.</p>"
 },
 "FRQ-07": {
  "page": 24,
  "why": "<p><b>(a)</b> Since <i>x̂|x'</i>⟩<i>=x'|x'</i>⟩, the kernel is <i>x'</i>⟨ <i>x|x'</i>⟩<i>=x'δ(x-x')</i>, equivalent to <i>xδ(x-x')</i> on the delta support. It is diagonal in its eigenbasis.</p><p><b>(b)</b> Inserting two position identities gives <i>∫ dx dx' ψ<sup>*</sup>(x)xδ(x-x')ψ(x')</i>. The delta function removes the primed integral, leaving <i>∫ x|ψ(x)|<sup>2</sup>dx</i>, the first moment of the measured distribution.</p><p><b>(c)</b> The variance is <i>(Δ x)<sup>2</sup>=</i>⟨ <i>x<sup>2</sup></i>⟩<i>-</i>⟨ <i>x</i>⟩<i><sup>2</sup>=</i>⟨<i>(x-</i>⟨ <i>x</i>⟩<i>)<sup>2</sup></i>⟩. If the density is even, the first-moment integrand is odd and the mean vanishes, while the nonnegative even second-moment integrand generally remains finite and positive.</p><p><b>(d)</b> For <i>ψ<sub>a</sub>(x)=ψ(x-a)</i>, a substitution <i>u=x-a</i> gives ⟨ <i>x</i>⟩<i><sub>a</sub>=</i>⟨ <i>u</i>⟩<i>+a</i>. The centered coordinate <i>x-</i>⟨ <i>x</i>⟩<i><sub>a</sub>=u-</i>⟨ <i>u</i>⟩, so variance and standard deviation are unchanged.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Position kernel and moments: 1 point for the relevant representation; 1 point for definitions and assumptions; 1 point for the part-(a) conclusion.</li><li><b>Part (b), 3 points:</b> For Position kernel and moments: 1 point for a valid operator or expectation equation; 1 point for ordered algebra; 1 point for the requested part-(b) result.</li><li><b>Part (c), 3 points:</b> For Position kernel and moments: 1 point for a correct evaluation; 1 point for a Hermiticity, units, or boundary check; 1 point for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Position kernel and moments: 1 point for changing the stated condition; 1 point for the justified dynamical consequence; 1 point for a measurement or limiting-case test.</li></ul><h4>Acceptable alternatives</h4><p>Using the spectral-measure language instead of delta kernels is acceptable when it reproduces the same probability moments. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Common mistakes are treating <i>δ(x-x')</i> as an ordinary dimensionless number, equating zero mean with certainty, or letting rigid translation change the packet width.</p>"
 },
 "FRQ-08": {
  "page": 25,
  "why": "<p><b>(a)</b> The Taylor side is <i>ψ-aψ'+O(a<sup>2</sup>)</i>; the exponential side is <i>ψ-ia pψ/</i>ℏ<i>+O(a<sup>2</sup>)</i>. Equating first-order terms gives <i>pψ=-i</i>ℏ<i>ψ'</i>, so momentum is the infinitesimal translation generator.</p><p><b>(b)</b> If <i>ψ(x)</i> peaks at zero, then <i>ψ(x-a)</i> peaks where <i>x-a=0</i>, namely <i>x=a</i>. The apparent minus sign in the argument therefore represents a positive active displacement of the physical packet.</p><p><b>(c)</b> Both exponentials involve the same p, so they commute and combine as <span class=\"fl-inline\">e^{-i(a+b)p/\\hbar}</span>. Since p is Hermitian on its domain, the exponential is unitary; inner products and <i>∫|ψ|<sup>2</sup>dx</i> remain unchanged.</p><p><b>(d)</b> With <i>T<sub>+</sub>(a)=</i><span class=\"fl-inline\">e^{+iap/\\hbar}</span>, first-order comparison gives the opposite coordinate shift, <i>(T<sub>+</sub>(a)ψ)(x)=ψ(x+a)</i>, under the same active/passive wording. Mixing the exponent from one convention with the action from another creates a sign error.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Translation generator and sign convention: 1 point for the relevant representation; 1 point for definitions and assumptions; 1 point for the part-(a) conclusion.</li><li><b>Part (b), 3 points:</b> For Translation generator and sign convention: 1 point for a valid operator or expectation equation; 1 point for ordered algebra; 1 point for the requested part-(b) result.</li><li><b>Part (c), 3 points:</b> For Translation generator and sign convention: 1 point for a correct evaluation; 1 point for a Hermiticity, units, or boundary check; 1 point for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Translation generator and sign convention: 1 point for changing the stated condition; 1 point for the justified dynamical consequence; 1 point for a measurement or limiting-case test.</li></ul><h4>Acceptable alternatives</h4><p>A passive-coordinate convention is acceptable if its meaning is declared and every sign is transformed consistently. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Errors include believing <i>ψ(x-a)</i> moves the peak toward negative x, squaring the wavefunction during translation, or multiplying successive displacement parameters.</p>"
 },
 "FRQ-09": {
  "page": 25,
  "why": "<p><b>(a)</b> Acting with <i>-i</i>ℏ <i>d/dx</i> on <span class=\"fl-inline\">e^{ik_n x}</span> gives ℏ <i>k<sub>n</sub> </i><span class=\"fl-inline\">e^{ik_n x}</span>. Periodicity requires <i>k<sub>n</sub>=2π n/L</i>, so the allowed momentum eigenvalues are <i>p<sub>n</sub>=2π n</i>ℏ<i>/L</i>.</p><p><b>(b)</b> Orthonormal plane-wave coefficients give <i>P(p<sub>n</sub>)=|c<sub>n</sub>|<sup>2</sup></i>. Thus ⟨ <i>p</i>⟩<i>=Σ<sub>n</sub>|c<sub>n</sub>|<sup>2</sup>p<sub>n</sub></i> and <i>(Δ p)<sup>2</sup>=Σ<sub>n</sub>|c<sub>n</sub>|<sup>2</sup>p<sub>n</sub><sup>2</sup>-</i>⟨ <i>p</i>⟩<i><sup>2</sup></i>. Relative phases do not enter this diagonal distribution.</p><p><b>(c)</b> Both preparations assign one half to <i>+</i>ℏ <i>k</i> and one half to <i>-</i>ℏ <i>k</i>, so both have zero mean and variance ℏ<i><sup>2</sup>k<sup>2</sup></i>. Momentum measurement alone cannot reveal whether the alternatives retained a relative phase.</p><p><b>(d)</b> The coherent superposition has position density containing an interference cross term, producing standing-wave fringes whose location depends on relative phase. The incoherent mixture adds constant plane-wave densities and lacks those fringes, so repeated position detections distinguish them.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Momentum eigenstates and wavepackets: 1 point for the relevant representation; 1 point for definitions and assumptions; 1 point for the part-(a) conclusion.</li><li><b>Part (b), 3 points:</b> For Momentum eigenstates and wavepackets: 1 point for a valid operator or expectation equation; 1 point for ordered algebra; 1 point for the requested part-(b) result.</li><li><b>Part (c), 3 points:</b> For Momentum eigenstates and wavepackets: 1 point for a correct evaluation; 1 point for a Hermiticity, units, or boundary check; 1 point for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Momentum eigenstates and wavepackets: 1 point for changing the stated condition; 1 point for the justified dynamical consequence; 1 point for a measurement or limiting-case test.</li></ul><h4>Acceptable alternatives</h4><p>Delta-normalized waves on the infinite line may replace the periodic box if the associated distributions are handled correctly. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Common errors are assigning <i>k</i> instead of ℏ <i>k</i> as momentum, adding momentum amplitudes to get one outcome, or claiming identical momentum statistics imply identical states.</p>"
 },
 "FRQ-10": {
  "page": 26,
  "why": "<p><b>(a)</b> The difference ⟨<i>φ|pψ</i>⟩<i>-</i>⟨ <i>pφ|ψ</i>⟩ equals <i>-i</i>ℏ<i>[φ<sup>*</sup>(x)ψ(x)]<sub>0</sub><sup>L</sup></i>. Hermiticity on a domain requires this expression to vanish for every pair of allowed states, not only for one eigenfunction.</p><p><b>(b)</b> If <i>ψ(L)=ψ(0)</i> and <i>φ(L)=φ(0)</i>, then <i>φ<sup>*</sup>(L)ψ(L)=φ<sup>*</sup>(0)ψ(0)</i>, so the endpoint contribution cancels. More general common phase-twisted periodic conditions can also provide a self-adjoint domain.</p><p><b>(c)</b> An eigenfunction is <i>L<sup>−1/2</sup></i><span class=\"fl-inline\">e^{ik_n x}</span>. Periodicity gives <span class=\"fl-inline\">e^{ik_n L}</span><i>=1</i>, hence <i>k<sub>n</sub>=2π n/L</i> and <i>p<sub>n</sub>=</i>ℏ <i>k<sub>n</sub></i>. The normalization follows from integrating its constant density over length L.</p><p><b>(d)</b> A differential expression plus its domain determines an operator. Arbitrary endpoint values leave a nonzero boundary form and may destroy self-adjointness or alter the spectrum. Therefore boundary conditions are physical and mathematical data, not optional decoration.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Momentum Hermiticity and domains: 1 point for the relevant representation; 1 point for definitions and assumptions; 1 point for the part-(a) conclusion.</li><li><b>Part (b), 3 points:</b> For Momentum Hermiticity and domains: 1 point for a valid operator or expectation equation; 1 point for ordered algebra; 1 point for the requested part-(b) result.</li><li><b>Part (c), 3 points:</b> For Momentum Hermiticity and domains: 1 point for a correct evaluation; 1 point for a Hermiticity, units, or boundary check; 1 point for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Momentum Hermiticity and domains: 1 point for changing the stated condition; 1 point for the justified dynamical consequence; 1 point for a measurement or limiting-case test.</li></ul><h4>Acceptable alternatives</h4><p>A phase-twisted condition <i>ψ(L)=e<sup>iβ</sup>ψ(0)</i> is acceptable if its spectrum is shifted consistently. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Errors include checking the boundary term only with <i>φ=ψ</i>, omitting the normalization length, or treating all derivative domains as spectrally identical.</p>"
 },
 "FRQ-11": {
  "page": 27,
  "why": "<p><b>(a)</b> The products are <i>xpψ=-i</i>ℏ <i>xψ'</i> and <i>pxψ=-i</i>ℏ<i>(ψ+xψ')</i>. Their difference is <i>i</i>ℏ<i>ψ</i>. Since the equality holds for every suitable test state, the operator commutator is <i>i</i>ℏ <i>I</i>.</p><p><b>(b)</b> The Robertson inequality gives <i>Δ x Δ p≥|</i>⟨<i>[x,p]</i>⟩<i>|/2=</i>ℏ<i>/2</i>. Both standard deviations refer to statistics of identically prepared ensembles and use centered observables.</p><p><b>(c)</b> The inequality follows from state geometry and noncommutation before any sequential-measurement model is introduced. Measurement back-action can matter operationally, but it is not the sole source of the impossibility of a state with arbitrarily sharp x and p.</p><p><b>(d)</b> An exact position eigenket is delta-normalized rather than square-normalizable and has unbounded momentum spread. In the ordinary Hilbert space, <i>Δ x=0</i> would make the product violate the nonzero lower bound if <i>Δ p</i> were finite.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Canonical commutator and uncertainty: 1 point for the relevant representation; 1 point for definitions and assumptions; 1 point for the part-(a) conclusion.</li><li><b>Part (b), 3 points:</b> For Canonical commutator and uncertainty: 1 point for a valid operator or expectation equation; 1 point for ordered algebra; 1 point for the requested part-(b) result.</li><li><b>Part (c), 3 points:</b> For Canonical commutator and uncertainty: 1 point for a correct evaluation; 1 point for a Hermiticity, units, or boundary check; 1 point for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Canonical commutator and uncertainty: 1 point for changing the stated condition; 1 point for the justified dynamical consequence; 1 point for a measurement or limiting-case test.</li></ul><h4>Acceptable alternatives</h4><p>A Cauchy-Schwarz derivation of the uncertainty relation is acceptable if domains and centered operators are noted. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Common errors are using the commutator with the wrong sign, replacing standard deviations by means, or interpreting the relation as merely a defect of measuring instruments.</p>"
 },
 "FRQ-12": {
  "page": 28,
  "why": "<p><b>(a)</b> A small inverse coordinate rotation changes a scalar amplitude by <i>-δθ(x∂<sub>y</sub>-y∂<sub>x</sub>)ψ</i>, with sign matched to the active convention. Comparing with <i>1-iδθ L<sub>z</sub>/</i>ℏ identifies <i>L<sub>z</sub>=-i</i>ℏ<i>(x∂<sub>y</sub>-y∂<sub>x</sub>)</i>.</p><p><b>(b)</b> Canonical momentum components are <i>p<sub>x</sub>=-i</i>ℏ<i>∂<sub>x</sub></i> and <i>p<sub>y</sub>=-i</i>ℏ<i>∂<sub>y</sub></i>. Therefore <i>xp<sub>y</sub>-yp<sub>x</sub>=-i</i>ℏ<i>(x∂<sub>y</sub>-y∂<sub>x</sub>)</i>, the z component of <b><i>r</i></b> <i>×</i> <b><i>p</i></b>.</p><p><b>(c)</b> In cylindrical coordinates the generator is <i>-i</i>ℏ<i>∂<sub>φ</sub></i>. Acting on <i>e<sup>imφ</sup></i> gives <i>m</i>ℏ. Single-valued scalar orbital amplitudes require <i>e<sup>im(φ+2π)</sup>=e<sup>imφ</sup></i>, hence integer m.</p><p><b>(d)</b> Spin transforms under rotations and obeys angular-momentum algebra, but it is not obtained from a spatial coordinate change or <b><i>r</i></b> <i>×</i> <b><i>p</i></b>. Its two-component internal representation permits half-integer projections outside this scalar-orbital derivation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Orbital rotation generator: 1 point for the relevant representation; 1 point for definitions and assumptions; 1 point for the part-(a) conclusion.</li><li><b>Part (b), 3 points:</b> For Orbital rotation generator: 1 point for a valid operator or expectation equation; 1 point for ordered algebra; 1 point for the requested part-(b) result.</li><li><b>Part (c), 3 points:</b> For Orbital rotation generator: 1 point for a correct evaluation; 1 point for a Hermiticity, units, or boundary check; 1 point for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Orbital rotation generator: 1 point for changing the stated condition; 1 point for the justified dynamical consequence; 1 point for a measurement or limiting-case test.</li></ul><h4>Acceptable alternatives</h4><p>An opposite active/passive sign convention is acceptable if the finite rotation and generator exponential are mutually consistent. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Errors include using a plus rather than cross-product combination, identifying m with the total magnitude, or deriving spin from a literal rotating electron surface.</p>"
 },
 "FRQ-13": {
  "page": 29,
  "why": "<p><b>(a)</b> Writing <i>L<sub>x</sub>=yp<sub>z</sub>-zp<sub>y</sub></i> and <i>L<sub>y</sub>=zp<sub>x</sub>-xp<sub>z</sub></i>, expansion leaves only position-momentum pairs with matching coordinates. Canonical commutators combine to <i>i</i>ℏ<i>(xp<sub>y</sub>-yp<sub>x</sub>)=i</i>ℏ <i>L<sub>z</sub></i>; cyclic permutations supply the other two relations.</p><p><b>(b)</b> Using <i>[AB,C]=A[B,C]+[A,C]B</i>, the terms in <i>[L<sub>x</sub><sup>2</sup>+L<sub>y</sub><sup>2</sup>+L<sub>z</sub><sup>2</sup>,L<sub>z</sub>]</i> cancel pairwise because <i>[L<sub>x</sub>,L<sub>z</sub>]=-i</i>ℏ <i>L<sub>y</sub></i> and <i>[L<sub>y</sub>,L<sub>z</sub>]=i</i>ℏ <i>L<sub>x</sub></i>. Therefore total magnitude and one projection are compatible.</p><p><b>(c)</b> The eigenvalues are <i>l(l+1)</i>ℏ<i><sup>2</sup></i> and <i>m</i>ℏ, with orbital <i>l=0,1,..</i> and <i>m=-l,...,l</i>. These statements characterize a common eigenbasis after one axis is selected.</p><p><b>(d)</b> For <i>l&gt;0</i>, the magnitude is <i>√(l(l+1))</i>ℏ, while a projection is <i>m</i>ℏ; the other components remain uncertain. A classical fixed direction would assign all components simultaneously, contradicting their nonzero commutators.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Angular-momentum commutation algebra: 1 point for the relevant representation; 1 point for definitions and assumptions; 1 point for the part-(a) conclusion.</li><li><b>Part (b), 3 points:</b> For Angular-momentum commutation algebra: 1 point for a valid operator or expectation equation; 1 point for ordered algebra; 1 point for the requested part-(b) result.</li><li><b>Part (c), 3 points:</b> For Angular-momentum commutation algebra: 1 point for a correct evaluation; 1 point for a Hermiticity, units, or boundary check; 1 point for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Angular-momentum commutation algebra: 1 point for changing the stated condition; 1 point for the justified dynamical consequence; 1 point for a measurement or limiting-case test.</li></ul><h4>Acceptable alternatives</h4><p>A derivation using infinitesimal rotation composition rather than Cartesian expansion is acceptable for part (a). An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Common errors are dropping operator order during expansion, using <i>l<sup>2</sup></i>ℏ<i><sup>2</sup></i>, or treating projection eigenvalues as literal vector orientations.</p>"
 },
 "FRQ-14": {
  "page": 30,
  "why": "<p><b>(a)</b> The product rule gives <i>d</i>⟨ <i>A</i>⟩<i>/dt=</i>⟨<i>(d(ψ)/dt)|A|ψ</i>⟩<i>+</i>⟨<i>ψ|∂ A/∂ t|ψ</i>⟩<i>+</i>⟨<i>ψ|A|(d(ψ)/dt)</i>⟩. Normalization does not eliminate either state-derivative term.</p><p><b>(b)</b> The ket derivative is <i>-iH|ψ</i>⟩<i>/</i>ℏ, while the bra derivative is <i>+i</i>⟨<i>ψ|H/</i>ℏ for Hermitian H. The state terms become <i>(i/</i>ℏ<i>)</i>⟨ <i>HA-AH</i>⟩, so <i>d</i>⟨ <i>A</i>⟩<i>/dt=(i/</i>ℏ<i>)</i>⟨<i>[H,A]</i>⟩<i>+</i>⟨<i>∂ A/∂ t</i>⟩.</p><p><b>(c)</b> If A has no explicit time dependence and <i>[H,A]=0</i>, both terms vanish for every state. A constant expectation for one specially prepared state does not by itself prove the operator identity or a general conservation law.</p><p><b>(d)</b> The instantaneous derivation remains valid with <i>H(t)</i>, using the Hamiltonian at that time, provided evolution is unitary and H is Hermitian. No separate <i>∂ H/∂ t</i> term appears unless A itself is chosen as H; then <i>d</i>⟨ <i>H</i>⟩<i>/dt=</i>⟨<i>∂ H/∂ t</i>⟩.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Deriving the Ehrenfest equation: 1 point for the relevant representation; 1 point for definitions and assumptions; 1 point for the part-(a) conclusion.</li><li><b>Part (b), 3 points:</b> For Deriving the Ehrenfest equation: 1 point for a valid operator or expectation equation; 1 point for ordered algebra; 1 point for the requested part-(b) result.</li><li><b>Part (c), 3 points:</b> For Deriving the Ehrenfest equation: 1 point for a correct evaluation; 1 point for a Hermiticity, units, or boundary check; 1 point for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Deriving the Ehrenfest equation: 1 point for changing the stated condition; 1 point for the justified dynamical consequence; 1 point for a measurement or limiting-case test.</li></ul><h4>Acceptable alternatives</h4><p>Using the equivalent form <i>(1/i</i>ℏ<i>)</i>⟨<i>[A,H]</i>⟩ is acceptable because both commutator order and prefactor sign reverse. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Errors include evolving only the ket, omitting explicit operator dependence, or assuming a time-dependent Hamiltonian makes the theorem invalid.</p>"
 },
 "FRQ-15": {
  "page": 30,
  "why": "<p><b>(a)</b> The potential commutes with x. From <i>[p,x]=-i</i>ℏ, <i>[p<sup>2</sup>,x]=p[p,x]+[p,x]p=-2i</i>ℏ <i>p</i>. Hence <i>[H,x]=-i</i>ℏ <i>p/m</i> and the Ehrenfest formula gives <i>d</i>⟨ <i>x</i>⟩<i>/dt=</i>⟨ <i>p</i>⟩<i>/m</i>.</p><p><b>(b)</b> Momentum commutes with its kinetic function. Direct action or functional commutator rules give <i>[V(x),p]=i</i>ℏ <i>V'(x)</i>. Therefore <i>d</i>⟨ <i>p</i>⟩<i>/dt=(i/</i>ℏ<i>)i</i>ℏ⟨ <i>V'</i>⟩<i>=-</i>⟨ <i>V'(x)</i>⟩.</p><p><b>(c)</b> The equations read <i>(d(x̄)/dt)=p̄/m</i> and <i>(d(p̄)/dt)=</i>⟨ <i>F(x)</i>⟩. They resemble Hamilton's equations, but the second equals <i>F(x̄)</i> only for linear force or under a narrow-packet approximation.</p><p><b>(d)</b> The variables are ensemble expectations. They do not determine the variance, interference, or individual measurement sequence, and the state can spread while its centroid obeys a simple equation. Quantum noncommutation remains present in the derivation itself.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Ehrenfest position and momentum: 1 point for the relevant representation; 1 point for definitions and assumptions; 1 point for the part-(a) conclusion.</li><li><b>Part (b), 3 points:</b> For Ehrenfest position and momentum: 1 point for a valid operator or expectation equation; 1 point for ordered algebra; 1 point for the requested part-(b) result.</li><li><b>Part (c), 3 points:</b> For Ehrenfest position and momentum: 1 point for a correct evaluation; 1 point for a Hermiticity, units, or boundary check; 1 point for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Ehrenfest position and momentum: 1 point for changing the stated condition; 1 point for the justified dynamical consequence; 1 point for a measurement or limiting-case test.</li></ul><h4>Acceptable alternatives</h4><p>A coordinate-integral derivation is acceptable if integration by parts and boundary conditions are explicit. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Common errors are reversing the force sign, replacing ⟨ <i>V'</i>⟩ by <i>V'(</i>⟨ <i>x</i>⟩<i>)</i> universally, or interpreting centroids as hidden particle coordinates.</p>"
 },
 "FRQ-16": {
  "page": 31,
  "why": "<p><b>(a)</b> The force is <i>-V'=-4λ x<sup>3</sup></i>, so <i>d</i>⟨ <i>p</i>⟩<i>/dt=-4λ</i>⟨ <i>x<sup>3</sup></i>⟩. The centroid acceleration therefore depends on a third moment rather than only on mean position.</p><p><b>(b)</b> Expansion yields ⟨ <i>x<sup>3</sup></i>⟩<i>=x̄<sup>3</sup>+3x̄</i>⟨<i>(δ x)<sup>2</sup></i>⟩<i>+</i>⟨<i>(δ x)<sup>3</sup></i>⟩, since ⟨<i>δ x</i>⟩<i>=0</i>. Variance and skewness directly correct the point-particle force.</p><p><b>(c)</b> The approximation is reasonable when the packet is narrow compared with the length scale over which force curvature matters and its skewness is small. It can fail even for a zero-mean broad state, where higher moments influence later evolution.</p><p><b>(d)</b> For <i>V=mω<sup>2</sup>x<sup>2</sup>/2</i>, force is linear and ⟨ <i>F</i>⟩<i>=-mω<sup>2</sup>x̄</i> exactly, regardless of width. Measuring an increasing position variance or non-Gaussian shape while tracking the centroid reveals dynamics absent from a single classical trajectory.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Nonlinear force and moment hierarchy: 1 point for the relevant representation; 1 point for definitions and assumptions; 1 point for the part-(a) conclusion.</li><li><b>Part (b), 3 points:</b> For Nonlinear force and moment hierarchy: 1 point for a valid operator or expectation equation; 1 point for ordered algebra; 1 point for the requested part-(b) result.</li><li><b>Part (c), 3 points:</b> For Nonlinear force and moment hierarchy: 1 point for a correct evaluation; 1 point for a Hermiticity, units, or boundary check; 1 point for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Nonlinear force and moment hierarchy: 1 point for changing the stated condition; 1 point for the justified dynamical consequence; 1 point for a measurement or limiting-case test.</li></ul><h4>Acceptable alternatives</h4><p>A cumulant expansion is acceptable in place of central moments if variance and skewness contributions are identified correctly. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Errors include moving the expectation through the cubic function exactly, discarding odd central moments without a symmetry assumption, or claiming harmonic closure prevents wavepacket spreading.</p>"
 },
 "FRQ-17": {
  "page": 32,
  "why": "<p><b>(a)</b> A central potential is rotationally invariant, so the three components of orbital angular momentum and <i>L<sup>2</sup></i> commute with H. It is not invariant under arbitrary translations about a fixed center, so individual linear-momentum components need not be conserved.</p><p><b>(b)</b> The kinetic term <i>p<sup>2</sup></i> is rotationally scalar. Since <i>r</i> and any function <i>V(r)</i> are unchanged by rotations generated by L, their commutators with L vanish. Thus <i>d</i>⟨ <i>L<sub>i</sub></i>⟩<i>/dt=0</i> when the operators have no explicit time dependence.</p><p><b>(c)</b> The force is radial and position dependent, giving <i>d</i>⟨ <i>p<sub>i</sub></i>⟩<i>/dt=-</i>⟨<i>∂<sub>i</sub>V</i>⟩, generally nonzero. Translation changes distance from the fixed center, so the Hamiltonian lacks that symmetry even though torque about the center vanishes.</p><p><b>(d)</b> If V is spatially constant, H is translation invariant as well as rotation invariant. Every component of p commutes with H, so total linear momentum is conserved; angular momentum about any chosen fixed origin also remains conserved for free motion.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Conservation from symmetry: 1 point for the relevant representation; 1 point for definitions and assumptions; 1 point for the part-(a) conclusion.</li><li><b>Part (b), 3 points:</b> For Conservation from symmetry: 1 point for a valid operator or expectation equation; 1 point for ordered algebra; 1 point for the requested part-(b) result.</li><li><b>Part (c), 3 points:</b> For Conservation from symmetry: 1 point for a correct evaluation; 1 point for a Hermiticity, units, or boundary check; 1 point for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Conservation from symmetry: 1 point for changing the stated condition; 1 point for the justified dynamical consequence; 1 point for a measurement or limiting-case test.</li></ul><h4>Acceptable alternatives</h4><p>A torque-based Ehrenfest argument is acceptable if it is explicitly connected to the operator commutator and the central-force assumption. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Common errors are inferring momentum conservation from time independence alone, confusing a radial force with zero force, or claiming noncommuting L components cannot each commute with H.</p>"
 },
 "FRQ-18": {
  "page": 33,
  "why": "<p><b>(a)</b> Substitution gives <i>d</i>⟨ <i>H</i>⟩<i>/dt=(i/</i>ℏ<i>)</i>⟨<i>[H,H]</i>⟩<i>+</i>⟨<i>∂ H/∂ t</i>⟩. The first term is identically zero, leaving <i>d</i>⟨ <i>H</i>⟩<i>/dt=</i>⟨<i>∂ H/∂ t</i>⟩.</p><p><b>(b)</b> Every operator commutes with itself at one time, but explicit parameter change alters the Hamiltonian whose expectation is being evaluated. Energy conservation therefore requires time-translation symmetry, not merely the algebraic identity <i>[H,H]=0</i>.</p><p><b>(c)</b> The explicit derivative is <i>(d(λ)/dt)(t)x</i>, so <i>d</i>⟨ <i>H</i>⟩<i>/dt=(d(λ)/dt)(t)</i>⟨ <i>x</i>⟩. The sign and amount depend on both the drive protocol and the state's position centroid.</p><p><b>(d)</b> Work changes the ensemble mean because the apparatus changes the Hamiltonian. Energy uncertainty describes the distribution of possible outcomes in one preparation and can be nonzero even without driving; conversely a sharply prepared instantaneous energy can be shifted by work.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Explicit time dependence and driven energy: 1 point for the relevant representation; 1 point for definitions and assumptions; 1 point for the part-(a) conclusion.</li><li><b>Part (b), 3 points:</b> For Explicit time dependence and driven energy: 1 point for a valid operator or expectation equation; 1 point for ordered algebra; 1 point for the requested part-(b) result.</li><li><b>Part (c), 3 points:</b> For Explicit time dependence and driven energy: 1 point for a correct evaluation; 1 point for a Hermiticity, units, or boundary check; 1 point for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Explicit time dependence and driven energy: 1 point for changing the stated condition; 1 point for the justified dynamical consequence; 1 point for a measurement or limiting-case test.</li></ul><h4>Acceptable alternatives</h4><p>Writing the result as generalized force times parameter velocity is acceptable when the sign convention for the force is stated. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Errors include adding a separate <i>∂|ψ</i>⟩<i>/∂ t</i> after already using the theorem, claiming <i>[H,H]=0</i> guarantees energy conservation under driving, or equating mean change with variance.</p>"
 },
 "FRQ-19": {
  "page": 34,
  "why": "<p><b>(a)</b> Exact Ehrenfest relations are <i>d</i>⟨ <i>x</i>⟩<i>/dt=</i>⟨ <i>p</i>⟩<i>/m</i> and <i>d</i>⟨ <i>p</i>⟩<i>/dt=-</i>⟨ <i>V'(x)</i>⟩. They follow from Schrödinger evolution and the canonical commutator for any state in the relevant domains.</p><p><b>(b)</b> The force must be linear over the packet's occupied region, exactly as in a quadratic potential, or the distribution must be narrow enough that curvature and higher central moments make negligible corrections. Smoothness alone does not guarantee closure.</p><p><b>(c)</b> Different momentum components separate and nonlinear forces shear the state, increasing variance and often skewness. Then the mean force depends on those higher moments, so a point evaluation at the centroid no longer captures acceleration even though Ehrenfest's exact equation remains valid.</p><p><b>(d)</b> Repeated position measurements at successive times give the centroid; the same histograms provide variance and shape; an interferometric recombination tests phase coherence through fringes. Agreement of centroids with Newton's law can coexist with measurable spreading and interference.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Classical limit without classical paths: 1 point for the relevant representation; 1 point for definitions and assumptions; 1 point for the part-(a) conclusion.</li><li><b>Part (b), 3 points:</b> For Classical limit without classical paths: 1 point for a valid operator or expectation equation; 1 point for ordered algebra; 1 point for the requested part-(b) result.</li><li><b>Part (c), 3 points:</b> For Classical limit without classical paths: 1 point for a correct evaluation; 1 point for a Hermiticity, units, or boundary check; 1 point for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Classical limit without classical paths: 1 point for changing the stated condition; 1 point for the justified dynamical consequence; 1 point for a measurement or limiting-case test.</li></ul><h4>Acceptable alternatives</h4><p>Phase-space or Wigner-function language is acceptable if negative quasiprobability is not mistaken for negative position probability. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Common errors are calling Ehrenfest approximate, calling its classical closure exact for all potentials, or using a single recorded position as both centroid and width.</p>"
 },
 "FRQ-20": {
  "page": 35,
  "why": "<p><b>(a)</b> Since <i>A|a<sub>n</sub></i>⟩<i>=a<sub>n</sub>|a<sub>n</sub></i>⟩, repeated action gives <i>A<sup>2</sup>|a<sub>n</sub></i>⟩<i>=a<sub>n</sub><sup>2</sup>|a<sub>n</sub></i>⟩. Therefore <i>B|a<sub>n</sub></i>⟩<i>=(a<sub>n</sub><sup>2</sup>+3a<sub>n</sub>)|a<sub>n</sub></i>⟩: every A eigenvector is also a B eigenvector with the transformed eigenvalue.</p><p><b>(b)</b> In the A basis, <i>A<sub>mn</sub>=a<sub>n</sub>δ<sub>mn</sub></i>. Polynomial multiplication leaves <i>B<sub>mn</sub>=(a<sub>n</sub><sup>2</sup>+3a<sub>n</sub>)δ<sub>mn</sub></i>. Diagonality reflects <i>[A,B]=0</i> and the fact that B changes no A-basis label.</p><p><b>(c)</b> The expectation is <i>Σ<sub>n</sub>|c<sub>n</sub>|<sup>2</sup>(a<sub>n</sub><sup>2</sup>+3a<sub>n</sub>)=</i>⟨ <i>A<sup>2</sup></i>⟩<i>+3</i>⟨ <i>A</i>⟩. It generally differs from ⟨ <i>A</i>⟩<i><sup>2</sup>+3</i>⟨ <i>A</i>⟩ by <i>(Δ A)<sup>2</sup></i>, so nonlinear functions do not pass through expectations.</p><p><b>(d)</b> Coincident transformed values create a degenerate B eigenspace containing the corresponding A eigenvectors and all their superpositions. Measuring B then cannot distinguish those A outcomes, although a subsequent A measurement can. Commutation survives while spectral resolution becomes coarser.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Operator functions and basis choice: 1 point for the relevant representation; 1 point for definitions and assumptions; 1 point for the part-(a) conclusion.</li><li><b>Part (b), 3 points:</b> For Operator functions and basis choice: 1 point for a valid operator or expectation equation; 1 point for ordered algebra; 1 point for the requested part-(b) result.</li><li><b>Part (c), 3 points:</b> For Operator functions and basis choice: 1 point for a correct evaluation; 1 point for a Hermiticity, units, or boundary check; 1 point for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Operator functions and basis choice: 1 point for changing the stated condition; 1 point for the justified dynamical consequence; 1 point for a measurement or limiting-case test.</li></ul><h4>Acceptable alternatives</h4><p>A spectral-projector derivation is acceptable and handles degeneracy especially cleanly. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Common errors include replacing ⟨ <i>A<sup>2</sup></i>⟩ by ⟨ <i>A</i>⟩<i><sup>2</sup></i>, claiming B needs new unrelated eigenvectors, or assuming a degenerate B measurement resolves the original A labels.</p>"
 }
});
