Feynman.add('3-20', 'practice', {
 "questions": [
  {
   "id": "MCQ-01",
   "page": 4,
   "prompt": "<p>Which description of a quantum operator is independent of the chosen basis?</p>",
   "choices": [
    "A fixed array of numbers whose entries remain unchanged after every unitary basis transformation.",
    "A list containing only the possible measurement outcomes and no information about eigenvectors.",
    "A linear map from input states to output states.",
    "A classical instruction applied separately to probabilities after all amplitudes have been squared."
   ]
  },
  {
   "id": "MCQ-02",
   "page": 4,
   "prompt": "<p>Which equation expresses linearity of an operator <i>A</i>?</p>",
   "choices": [
    "<i>A(c<sub>1</sub>|ψ</i>⟩<i>+c<sub>2</sub>|φ</i>⟩<i>)=c<sub>1</sub>A|ψ</i>⟩<i>+c<sub>2</sub>A|φ</i>⟩.",
    "<i>A(c<sub>1</sub>|ψ</i>⟩<i>+c<sub>2</sub>|φ</i>⟩<i>)=|c<sub>1</sub>|<sup>2</sup>A|ψ</i>⟩<i>+|c<sub>2</sub>|<sup>2</sup>A|φ</i>⟩.",
    "<i>A(c<sub>1</sub>|ψ</i>⟩<i>+c<sub>2</sub>|φ</i>⟩<i>)=A|ψ</i>⟩<i>+A|φ</i>⟩ for arbitrary coefficients.",
    "<i>A(c<sub>1</sub>|ψ</i>⟩<i>+c<sub>2</sub>|φ</i>⟩<i>)=c<sub>1</sub>c<sub>2</sub>A|ψ+φ</i>⟩ whenever the states overlap."
   ]
  },
  {
   "id": "MCQ-03",
   "page": 4,
   "prompt": "<p>For matrix elements <i>A<sub>ij</sub>=</i>⟨ <i>i|A|j</i>⟩, what is <i>(A</i><sup>†</sup><i>)<sub>ij</sub></i>?</p>",
   "choices": [
    "<i>A<sub>ij</sub><sup>*</sup></i>, with no interchange of the input and output labels.",
    "<i>A<sub>ji</sub><sup>*</sup></i>.",
    "<i>A<sub>ji</sub></i>, with indices exchanged but every complex phase retained unchanged.",
    "<i>-A<sub>ij</sub></i>, because taking an adjoint always reverses the physical operation's sign."
   ]
  },
  {
   "id": "MCQ-04",
   "page": 4,
   "prompt": "<p>Why must the expectation of a Hermitian observable be real?</p>",
   "choices": [
    "Every state component and every matrix entry of a Hermitian operator is individually real.",
    "Its expectation equals its own complex conjugate.",
    "Hermiticity forces the observable to have one identical eigenvalue in every prepared state.",
    "The imaginary part is removed by taking an absolute square of the operator before measurement."
   ]
  },
  {
   "id": "MCQ-05",
   "page": 5,
   "prompt": "<p>In the product <i>AB|ψ</i>⟩, which operation acts on the state first?</p>",
   "choices": [
    "<i>A</i> acts first because written symbols must be executed from left to right.",
    "Both act simultaneously, so the product is always equal to the symmetrized sum <i>(AB+BA)/2</i>.",
    "The order is meaningless for every pair of quantum operators because matrices are ordinary numbers.",
    "<i>B</i> acts first."
   ]
  },
  {
   "id": "MCQ-06",
   "page": 5,
   "prompt": "<p>A normalized state is <i>|ψ</i>⟩<i>=Σ<sub>n</sub> C<sub>n</sub>|E<sub>n</sub></i>⟩. Which formula gives its mean energy?</p>",
   "choices": [
    "⟨ <i>E</i>⟩<i>=Σ<sub>n</sub> C<sub>n</sub>E<sub>n</sub></i>, retaining unpaired complex amplitudes as probabilities.",
    "⟨ <i>E</i>⟩<i>=|Σ<sub>n</sub> C<sub>n</sub>E<sub>n</sub>|<sup>2</sup></i>, squaring an energy-weighted amplitude.",
    "⟨ <i>E</i>⟩<i>=Σ<sub>n</sub>|C<sub>n</sub>|<sup>2</sup>E<sub>n</sub></i>.",
    "⟨ <i>E</i>⟩<i>=Σ<sub>n</sub> E<sub>n</sub>/N</i>, averaging every Hamiltonian eigenvalue regardless of preparation."
   ]
  },
  {
   "id": "MCQ-07",
   "page": 5,
   "prompt": "<p>How is ⟨ <i>A</i>⟩ computed for a nonzero but unnormalized state <i>|χ</i>⟩?</p>",
   "choices": [
    "⟨<i>χ|A|χ</i>⟩ alone, regardless of how the vector is rescaled.",
    "⟨<i>χ|χ</i>⟩<i>/</i>⟨<i>χ|A|χ</i>⟩, because normalization requires reversing the quotient.",
    "⟨<i>χ|A|χ</i>⟩<i>/</i>⟨<i>χ|χ</i>⟩.",
    "⟨<i>χ|A|χ</i>⟩<i>/|</i>⟨<i>χ|A|χ</i>⟩<i>|</i>, which keeps only the phase of the numerator."
   ]
  },
  {
   "id": "MCQ-08",
   "page": 5,
   "prompt": "<p>Which quantity tests whether an energy expectation is also a sharp energy?</p>",
   "choices": [
    "⟨ <i>H</i>⟩<i><sup>2</sup>+</i>⟨ <i>H<sup>2</sup></i>⟩, which vanishes for every normalized eigenstate.",
    "<i>|</i>⟨ <i>H</i>⟩<i>|</i>, because only zero mean energy can be sharp.",
    "⟨<i>ψ|ψ</i>⟩<i>-1</i>, which measures energy spread after normalization.",
    "<i>(Δ E)<sup>2</sup>=</i>⟨ <i>H<sup>2</sup></i>⟩<i>-</i>⟨ <i>H</i>⟩<i><sup>2</sup></i>."
   ]
  },
  {
   "id": "MCQ-09",
   "page": 5,
   "prompt": "<p>A time-independent Hamiltonian evolves a coherent superposition of distinct energy eigenstates. Which quantity stays constant?</p>",
   "choices": [
    "The relative phase between every pair of occupied energy components.",
    "The expectation of every observable, including those with off-diagonal energy-basis elements.",
    "The probability of each energy outcome.",
    "The position probability density for every possible superposition of stationary states."
   ]
  },
  {
   "id": "MCQ-10",
   "page": 6,
   "prompt": "<p>What is the coordinate-space Hamiltonian for one nonrelativistic particle in a scalar potential?</p>",
   "choices": [
    "<i>H=-i</i>ℏ ∇ <i>+V(</i> <b><i>r</i></b> <i>)</i>, using momentum rather than kinetic energy.",
    "<i>H=+</i>ℏ<i><sup>2</sup></i> ∇ <i><sup>2</sup>/(2m)-V(</i> <b><i>r</i></b> <i>)</i>, reversing both physical signs.",
    "<i>H=-</i>ℏ<i><sup>2</sup></i> ∇ <i><sup>2</sup>/(2m)+V(</i> <b><i>r</i></b> <i>)</i>.",
    "<i>H=x</i> ∇ <i>V</i>, omitting the state-independent kinetic operator entirely."
   ]
  },
  {
   "id": "MCQ-11",
   "page": 6,
   "prompt": "<p>After integration by parts, which expression represents the kinetic-energy expectation of a bound state?</p>",
   "choices": [
    "<i>-</i>ℏ<i><sup>2</sup>∫|</i> ∇ <i>ψ|<sup>2</sup>d<sup>3</sup>r/(2m)</i>, so localization lowers kinetic energy without limit.",
    "<i>-i</i>ℏ<i>∫ψ<sup>*</sup></i> ∇ <i>ψ d<sup>3</sup>r/(2m)</i>, which is the kinetic energy itself.",
    "<i>∫ V|ψ|<sup>2</sup>d<sup>3</sup>r</i>, because integration by parts converts all kinetic terms into potential terms.",
    "ℏ<i><sup>2</sup>∫|</i> ∇ <i>ψ|<sup>2</sup>d<sup>3</sup>r/(2m)</i> for a normalized state."
   ]
  },
  {
   "id": "MCQ-12",
   "page": 6,
   "prompt": "<p>What does the variational principle guarantee for a normalized trial state <i>|χ</i>⟩?</p>",
   "choices": [
    "⟨<i>χ|H|χ</i>⟩<i>≤ E<sub>0</sub></i>, so every guess improves on the exact ground energy.",
    "⟨<i>χ|H|χ</i>⟩<i>=E<sub>0</sub></i> for any square-integrable function with no nodes.",
    "⟨<i>χ|H|χ</i>⟩<i>≥ E<sub>0</sub></i>.",
    "⟨<i>χ|H|χ</i>⟩ equals the first excited energy whenever the trial state is even."
   ]
  },
  {
   "id": "MCQ-13",
   "page": 6,
   "prompt": "<p>Why does an extremely narrow trial wavefunction usually have a large kinetic expectation?</p>",
   "choices": [
    "Its normalization integral becomes negative as the spatial support shrinks.",
    "Its gradients scale inversely with its width.",
    "Its potential energy must be positive for every attractive potential at small radius.",
    "Hermiticity forces the particle to acquire a single infinitely large position eigenvalue."
   ]
  },
  {
   "id": "MCQ-14",
   "page": 6,
   "prompt": "<p>How does the position operator <i>x̂</i> act on a coordinate wavefunction?</p>",
   "choices": [
    "It differentiates the wavefunction and multiplies the derivative by <i>-i</i>ℏ.",
    "It shifts the wavefunction by one fixed unit regardless of the desired displacement.",
    "It replaces the entire wavefunction by its mean position before normalization.",
    "It multiplies the wavefunction by <i>x</i>."
   ]
  },
  {
   "id": "MCQ-15",
   "page": 7,
   "prompt": "<p>A normalized spatial distribution is even about the origin. What must its mean position be?</p>",
   "choices": [
    "⟨ <i>x</i>⟩<i>=Δ x</i>, because the average distance and signed coordinate are identical.",
    "⟨ <i>x</i>⟩<i>&gt;0</i>, because probability density cannot carry a negative sign.",
    "⟨ <i>x</i>⟩<i>=0</i>.",
    "⟨ <i>x</i>⟩ is undefined whenever the wavefunction itself has complex phase."
   ]
  },
  {
   "id": "MCQ-16",
   "page": 7,
   "prompt": "<p>Using <i>T(a)=</i><span class=\"fl-inline\">e^{-ia\\hat p/\\hbar}</span>, how does translation act on a coordinate wavefunction?</p>",
   "choices": [
    "<i>(T(a)ψ)(x)=ψ(x+a)</i> under the same active-translation convention and exponent sign.",
    "<i>(T(a)ψ)(x)=ψ(x-a)</i>.",
    "<i>(T(a)ψ)(x)=</i><span class=\"fl-inline\">e^{-iax/\\hbar}</span><i>ψ(x)</i>, multiplying by a position-dependent translation probability.",
    "<i>(T(a)ψ)(x)=|ψ(x-a)|<sup>2</sup></i>, converting the amplitude into density during unitary motion."
   ]
  },
  {
   "id": "MCQ-17",
   "page": 7,
   "prompt": "<p>Which operator generates infinitesimal translations in one spatial dimension?</p>",
   "choices": [
    "<i>p̂=-i</i>ℏ <i>d/dx</i>.",
    "<i>x̂=x</i>, because multiplying by position physically moves the packet through space.",
    "<i>p̂=+</i>ℏ <i>d/dx</i>, which lacks the imaginary unit needed for Hermitian momentum.",
    "<i>p̂=-i</i>ℏ <i>x d/dx</i>, which generates scale changes rather than uniform translations."
   ]
  },
  {
   "id": "MCQ-18",
   "page": 7,
   "prompt": "<p>What momentum eigenvalue belongs to the plane wave <i>e<sup>ikx</sup></i>?</p>",
   "choices": [
    "<i>p=-</i>ℏ <i>k</i>, because the factor <i>-i</i> in the operator always reverses the wavevector.",
    "<i>p=</i>ℏ <i>k<sup>2</sup></i>, because every momentum measurement applies two spatial derivatives.",
    "<i>p=</i>ℏ <i>k</i>.",
    "<i>p=ik</i>, with no ℏ and an imaginary measured momentum."
   ]
  },
  {
   "id": "MCQ-19",
   "page": 7,
   "prompt": "<p>When is the formal derivative momentum operator Hermitian on a finite interval?</p>",
   "choices": [
    "When its domain makes the endpoint boundary form vanish.",
    "Whenever the wavefunction is differentiable, regardless of its values at either endpoint.",
    "Only when every allowed state is real, so complex boundary phases are prohibited.",
    "Whenever the interval length equals an integer multiple of Planck's constant."
   ]
  },
  {
   "id": "MCQ-20",
   "page": 8,
   "prompt": "<p>What is the canonical position-momentum commutator in one dimension?</p>",
   "choices": [
    "<i>[x̂,p̂]=i</i>ℏ.",
    "<i>[x̂,p̂]=0</i>, because position and momentum are both ordinary real-valued observables.",
    "<i>[x̂,p̂]=-i</i>ℏ<i>x̂</i>, leaving a position operator in the result.",
    "<i>[x̂,p̂]=</i>ℏ<i><sup>2</sup></i>, a real scalar obtained by multiplying their physical units."
   ]
  },
  {
   "id": "MCQ-21",
   "page": 8,
   "prompt": "<p>Which coordinate expression represents orbital <i>L<sub>z</sub></i>?</p>",
   "choices": [
    "<i>L<sub>z</sub>=-i</i>ℏ<i>(x∂<sub>x</sub>+y∂<sub>y</sub>)</i>, which generates radial scaling in the xy-plane.",
    "<i>L<sub>z</sub>=-i</i>ℏ<i>(x∂<sub>y</sub>-y∂<sub>x</sub>)</i>.",
    "<i>L<sub>z</sub>=-</i>ℏ<i><sup>2</sup>(∂<sub>x</sub><sup>2</sup>+∂<sub>y</sub> <sup>2</sup>)</i>, which is planar kinetic energy.",
    "<i>L<sub>z</sub>=xp<sub>x</sub>+yp<sub>y</sub></i>, using a dot product rather than the rotational cross product."
   ]
  },
  {
   "id": "MCQ-22",
   "page": 8,
   "prompt": "<p>Which commutator belongs to orbital angular momentum?</p>",
   "choices": [
    "<i>[L<sub>x</sub>,L<sub>y</sub>]=i</i>ℏ <i>L<sub>z</sub></i>.",
    "<i>[L<sub>x</sub>,L<sub>y</sub>]=0</i>, because all three components describe one conserved vector.",
    "<i>[L<sub>x</sub>,L<sub>y</sub>]=i</i>ℏ, omitting the third component required by rotational algebra.",
    "<i>[L<sub>x</sub>,L<sub>y</sub>]=i</i>ℏ <i>L<sub>x</sub>L<sub>y</sub></i>, making the commutator quadratic in its inputs."
   ]
  },
  {
   "id": "MCQ-23",
   "page": 8,
   "prompt": "<p>Which statement correctly distinguishes orbital angular momentum from electron spin?</p>",
   "choices": [
    "Spin is the classical rotation of a finite electron surface and equals <b><i>r</i></b> <i>×</i> <b><i>p</i></b> internally.",
    "Orbital angular momentum permits half-integer l for a single-valued spatial wavefunction.",
    "Orbital angular momentum is <b><i>r</i></b> <i>×</i> <b><i>p</i></b>; spin is intrinsic.",
    "Spin and orbital angular momentum commute component by component because both are the same operator."
   ]
  },
  {
   "id": "MCQ-24",
   "page": 8,
   "prompt": "<p>Which equation gives the time derivative of an expectation for a possibly explicit-time-dependent operator <i>A</i>?</p>",
   "choices": [
    "<i>d</i>⟨ <i>A</i>⟩<i>/dt=</i>⟨ <i>HA</i>⟩, omitting bra evolution, order reversal, and explicit dependence.",
    "<i>d</i>⟨ <i>A</i>⟩<i>/dt=(1/i</i>ℏ<i>)</i>⟨<i>[A,H]</i>⟩<i>-</i>⟨<i>∂ A/∂ t</i>⟩, reversing both terms inconsistently.",
    "<i>d</i>⟨ <i>A</i>⟩<i>/dt=0</i> for every Hermitian operator because observable outcomes are real.",
    "<i>d</i>⟨ <i>A</i>⟩<i>/dt=(i/</i>ℏ<i>)</i>⟨<i>[H,A]</i>⟩<i>+</i>⟨<i>∂ A/∂ t</i>⟩."
   ]
  },
  {
   "id": "MCQ-25",
   "page": 9,
   "prompt": "<p>When is the expectation of an operator <i>A</i> guaranteed to be conserved for every evolving state?</p>",
   "choices": [
    "Whenever A is Hermitian, even if it fails to commute with the Hamiltonian.",
    "Whenever one selected initial state has ⟨ <i>A</i>⟩<i>=0</i>.",
    "Whenever A and H have the same physical units, regardless of their ordered products.",
    "When <i>[H,A]=0</i> and <i>∂ A/∂ t=0</i>."
   ]
  },
  {
   "id": "MCQ-26",
   "page": 9,
   "prompt": "<p>A spin operator is written in two different orthonormal bases. Which feature must agree between the two matrices?</p>",
   "choices": [
    "Their eigenvalues.",
    "Every entry in the same row and column position, including all off-diagonal phases.",
    "The numerical components of an unchanged ket without transforming the component vector.",
    "The physical units of basis coefficients, which must become different under a unitary change."
   ]
  },
  {
   "id": "MCQ-27",
   "page": 9,
   "prompt": "<p>If the action of a linear operator is known on every basis ket, how is its action on an arbitrary ket found?</p>",
   "choices": [
    "Measure the basis label first and discard every coefficient except one random outcome.",
    "Expand the ket and apply the operator term by term.",
    "Average all basis outputs with equal weights regardless of the input components.",
    "Diagonalize the input ket, because a state vector is itself an operator with eigenvalues."
   ]
  },
  {
   "id": "MCQ-28",
   "page": 9,
   "prompt": "<p>A matrix is Hermitian and has entry <i>A<sub>12</sub>=3+2i</i>. What must <i>A<sub>21</sub></i> equal?</p>",
   "choices": [
    "<i>3+2i</i>, because Hermiticity requires reflection without complex conjugation.",
    "<i>-3-2i</i>, because the off-diagonal partner must be the negative original entry.",
    "<i>3-2i</i>.",
    "<i>2+3i</i>, because the real and imaginary coefficients exchange under transposition."
   ]
  },
  {
   "id": "MCQ-29",
   "page": 9,
   "prompt": "<p>Which matrix feature proves a proposed finite-dimensional observable is not Hermitian?</p>",
   "choices": [
    "It has two different real eigenvalues associated with orthogonal eigenvectors.",
    "It has a nonreal diagonal entry.",
    "It contains a nonzero complex off-diagonal entry paired with its conjugate.",
    "Its expectation varies between different normalized preparations."
   ]
  },
  {
   "id": "MCQ-30",
   "page": 10,
   "prompt": "<p>Which quantity directly measures the difference between applying <i>AB</i> and applying <i>BA</i>?</p>",
   "choices": [
    "The commutator <i>[A,B]=AB-BA</i>.",
    "The anticommutator <i>AB+BA</i>, which records only their ordered difference.",
    "The product of eigenvalue lists, even when the operators have no common eigenvectors.",
    "The norm of the input ket, which changes sign whenever the order is reversed."
   ]
  },
  {
   "id": "MCQ-31",
   "page": 10,
   "prompt": "<p>A state has equal probabilities at energies <i>E<sub>1</sub></i> and <i>E<sub>2</sub></i>. What results can one ideal energy measurement return?</p>",
   "choices": [
    "Only <i>E<sub>1</sub></i> or <i>E<sub>2</sub></i>.",
    "Only <i>(E<sub>1</sub>+E<sub>2</sub>)/2</i>, because the expectation is the energy of each ensemble member.",
    "Every real value between the two eigenvalues with a uniform distribution.",
    "The complex amplitude <i>E<sub>1</sub>+iE<sub>2</sub></i>, because phase and energy are measured together."
   ]
  },
  {
   "id": "MCQ-32",
   "page": 10,
   "prompt": "<p>If an unnormalized trial wavefunction is multiplied by <i>7i</i>, what happens to its Rayleigh quotient?</p>",
   "choices": [
    "It is multiplied by <i>7i</i>, because expectation values preserve every global amplitude factor.",
    "It is multiplied by 49, because both numerator and denominator increase by the same factor.",
    "It remains unchanged.",
    "It changes sign, because a purely imaginary global phase reverses Hermitian eigenvalues."
   ]
  },
  {
   "id": "MCQ-33",
   "page": 10,
   "prompt": "<p>A state has zero energy variance but lies in a degenerate energy subspace. What follows?</p>",
   "choices": [
    "The state must equal one uniquely selected basis ket inside the degenerate subspace.",
    "Every occupied component has the same energy eigenvalue.",
    "The state must have zero energy and therefore no time-dependent phase.",
    "All observables must have zero variance because energy is sharp."
   ]
  },
  {
   "id": "MCQ-34",
   "page": 10,
   "prompt": "<p>Which measurement can reveal the evolving relative phase of two energy components?</p>",
   "choices": [
    "Energy itself, whose diagonal measurement probabilities directly include the relative phase.",
    "An observable with a nonzero off-diagonal matrix element between them.",
    "The state norm alone, because normalization oscillates at the Bohr frequency.",
    "Any operator proportional to the identity, whose expectation distinguishes all coherent phases."
   ]
  },
  {
   "id": "MCQ-35",
   "page": 11,
   "prompt": "<p>For a free particle, which coordinate operator is the Hamiltonian?</p>",
   "choices": [
    "<i>-</i>ℏ<i><sup>2</sup></i> ∇ <i><sup>2</sup>/(2m)</i>.",
    "<i>-i</i>ℏ ∇ <i>/m</i>, which is velocity rather than kinetic energy.",
    "<i>m</i> ∇ <i><sup>2</sup>/2</i>, with no Planck constant and incorrect physical dimensions.",
    "The zero operator, because a free particle has no potential energy."
   ]
  },
  {
   "id": "MCQ-36",
   "page": 11,
   "prompt": "<p>Why are boundary conditions essential in a proof of momentum or kinetic-energy Hermiticity?</p>",
   "choices": [
    "They determine whether the integration-by-parts boundary term vanishes.",
    "They decide the numerical value of Planck's constant within the integration region.",
    "They force every acceptable wavefunction to be real and remove all momentum phases.",
    "They are needed only for potential energy, since derivatives have no endpoint contributions."
   ]
  },
  {
   "id": "MCQ-37",
   "page": 11,
   "prompt": "<p>Two trial families give minima <i>-4.8 eV</i> and <i>-5.1 eV</i> for the same ground-state Hamiltonian. Which is the better upper bound?</p>",
   "choices": [
    "<i>-4.8 eV</i>, because a larger numerical energy is always closer to a lower bound.",
    "Both are identical bounds because variational energies cannot depend on trial-family flexibility.",
    "Neither can be compared without measuring the exact wavefunction's global phase.",
    "<i>-5.1 eV</i>."
   ]
  },
  {
   "id": "MCQ-38",
   "page": 11,
   "prompt": "<p>A trial state's width is doubled while its shape is rescaled and normalized. How does its kinetic scale change?</p>",
   "choices": [
    "It doubles because the wavefunction occupies twice as much space.",
    "It is unchanged because normalization cancels every dependence on width.",
    "It changes sign because derivatives reverse under spatial dilation.",
    "It falls by a factor of four."
   ]
  },
  {
   "id": "MCQ-39",
   "page": 11,
   "prompt": "<p>What is the continuous-basis kernel ⟨ <i>x|x̂|x'</i>⟩?</p>",
   "choices": [
    "<i>-i</i>ℏ<i>δ'(x-x')</i>, which is the position kernel rather than a momentum-related derivative.",
    "<i>xδ(x-x')</i>.",
    "<i>δ(x+x')</i>, which reflects the state across the origin before measuring position.",
    "A constant <i>1</i>, which assigns every pair of positions equal transition amplitude."
   ]
  },
  {
   "id": "MCQ-40",
   "page": 12,
   "prompt": "<p>Does ⟨ <i>x</i>⟩<i>=0</i> imply a position measurement certainly returns zero?</p>",
   "choices": [
    "Yes; every zero expectation is an eigenvalue equation with eigenstate <i>|x=0</i>⟩.",
    "Yes; variance must vanish whenever the first moment vanishes.",
    "No; position outcomes must instead all be negative so their mean cancels probability.",
    "No; a broad symmetric distribution can have zero mean."
   ]
  },
  {
   "id": "MCQ-41",
   "page": 12,
   "prompt": "<p>Apply translations by <i>a</i> and then <i>b</i>. What single translation gives the same result?</p>",
   "choices": [
    "A translation by <i>ab</i>, because exponential operator parameters multiply directly.",
    "A translation by <i>a+b</i>.",
    "A translation by <i>a-b</i>, regardless of which displacement is applied first.",
    "No single translation, because one-dimensional translation generators never commute with themselves."
   ]
  },
  {
   "id": "MCQ-42",
   "page": 12,
   "prompt": "<p>What is the three-dimensional momentum operator in coordinate representation?</p>",
   "choices": [
    "<i>-</i>ℏ<i><sup>2</sup></i> ∇ <i><sup>2</sup></i>, which is proportional to momentum squared rather than momentum.",
    "<b><i>r</i></b> <i>×(-i</i>ℏ ∇ <i>)</i>, which is orbital angular momentum.",
    "<i>-i</i>ℏ ∇.",
    "<i>-i</i>ℏ <b><i>r</i></b>, which multiplies rather than differentiates spatial phase."
   ]
  },
  {
   "id": "MCQ-43",
   "page": 12,
   "prompt": "<p>A normalized standing wave combines equal amplitudes <i>e<sup>ikx</sup></i> and <i>e<sup>−ikx</sup></i>. What is its mean momentum?</p>",
   "choices": [
    "Zero.",
    "ℏ <i>k</i>, because only the positive traveling component contributes to a real wavefunction.",
    "<i>2</i>ℏ <i>k</i>, because the magnitudes of the two momenta add before averaging.",
    "An imaginary value, because the two derivative eigenvalues have opposite signs."
   ]
  },
  {
   "id": "MCQ-44",
   "page": 12,
   "prompt": "<p>Periodic wavefunctions satisfy <i>ψ(0)=ψ(L)</i>. Which momenta are compatible with single-valued plane waves?</p>",
   "choices": [
    "<i>p<sub>n</sub>=n</i>ℏ <i>L</i>, multiplying rather than dividing by the system size.",
    "Every real p, because periodic boundaries impose no phase restriction.",
    "Only <i>p=0</i>, because any nonzero phase winding breaks endpoint equality.",
    "<i>p<sub>n</sub>=2π n</i>ℏ<i>/L</i>."
   ]
  },
  {
   "id": "MCQ-45",
   "page": 13,
   "prompt": "<p>Which result follows from the canonical relation for <i>[x,p<sup>2</sup>]</i>?</p>",
   "choices": [
    "<i>[x,p<sup>2</sup>]=i</i>ℏ <i>p<sup>2</sup></i>, because one commutator contributes no product rule term.",
    "<i>[x,p<sup>2</sup>]=0</i>, because squaring momentum removes its incompatibility with position.",
    "<i>[x,p<sup>2</sup>]=-2</i>ℏ<i><sup>2</sup>x</i>, replacing both momenta by coordinates.",
    "<i>[x,p<sup>2</sup>]=2i</i>ℏ <i>p</i>."
   ]
  },
  {
   "id": "MCQ-46",
   "page": 13,
   "prompt": "<p>In spherical coordinates, how does <i>L<sub>z</sub></i> act on an orbital wavefunction?</p>",
   "choices": [
    "<i>L<sub>z</sub>=-i</i>ℏ<i>∂<sub>r</sub></i>, differentiating radial distance instead of azimuth.",
    "<i>L<sub>z</sub>=-i</i>ℏ<i>∂<sub>φ</sub></i>.",
    "<i>L<sub>z</sub>=</i>ℏ<i>cosθ</i>, multiplying by a classical vector projection.",
    "<i>L<sub>z</sub>=-</i>ℏ<i><sup>2</sup>∂<sub>φ</sub><sup>2</sup></i>, which measures <i>L<sub>z</sub><sup>2</sup></i> rather than <i>L<sub>z</sub></i>."
   ]
  },
  {
   "id": "MCQ-47",
   "page": 13,
   "prompt": "<p>Which pair of angular-momentum observables can have simultaneous sharp values?</p>",
   "choices": [
    "<i>L<sub>x</sub></i> and <i>L<sub>y</sub></i> for every state, because they share the same physical units.",
    "<i>L<sup>2</sup></i> and one chosen component such as <i>L<sub>z</sub></i>.",
    "All three components whenever <i>l&gt;0</i>, since a larger vector supports more projections.",
    "<i>L<sup>2</sup></i> and the azimuthal coordinate <i>φ</i> as ordinary commuting numbers."
   ]
  },
  {
   "id": "MCQ-48",
   "page": 13,
   "prompt": "<p>An s-orbital electron has <i>l=0</i>. What can still be nonzero?</p>",
   "choices": [
    "Its intrinsic spin angular momentum.",
    "Its orbital <i>L<sup>2</sup></i>, because every electron must orbit the nucleus with at least one unit.",
    "Its orbital <i>L<sub>z</sub></i> alone, while <i>L<sup>2</sup></i> remains exactly zero.",
    "No angular momentum of any kind, because s labels a complete absence of rotation generators."
   ]
  },
  {
   "id": "MCQ-49",
   "page": 13,
   "prompt": "<p>For <i>H=p<sup>2</sup>/(2m)+V(x)</i>, what does Ehrenfest's theorem give for mean momentum?</p>",
   "choices": [
    "<i>d</i>⟨ <i>p</i>⟩<i>/dt=+</i>⟨ <i>V'(x)</i>⟩, reversing the force sign.",
    "<i>d</i>⟨ <i>p</i>⟩<i>/dt=-V'(</i>⟨ <i>x</i>⟩<i>)</i> for every state and every potential.",
    "<i>d</i>⟨ <i>p</i>⟩<i>/dt=</i>⟨ <i>p</i>⟩<i>/m</i>, confusing force with mean velocity.",
    "<i>d</i>⟨ <i>p</i>⟩<i>/dt=-</i>⟨ <i>V'(x)</i>⟩."
   ]
  },
  {
   "id": "MCQ-50",
   "page": 14,
   "prompt": "<p>For which potential does the pair of first-moment equations close exactly as a classical oscillator for every state?</p>",
   "choices": [
    "A quadratic harmonic potential.",
    "A quartic potential, because ⟨ <i>x<sup>3</sup></i>⟩ always equals ⟨ <i>x</i>⟩<i><sup>3</sup></i>.",
    "Every differentiable potential, since expectations can always be moved through nonlinear functions.",
    "A discontinuous infinite barrier only, because boundaries erase all higher moments."
   ]
  },
  {
   "id": "FRQ-01",
   "page": 14,
   "title": "Building a matrix from an abstract map",
   "prompt": "<p>In the ordered orthonormal basis <i>(|1</i>⟩<i>,|2</i>⟩<i>)</i>, an operator obeys <i>A|1</i>⟩<i>=2|1</i>⟩<i>-i|2</i>⟩ and <i>A|2</i>⟩<i>=3|1</i>⟩<i>+|2</i>⟩.</p><p><b>(a) (3 points)</b> Construct the matrix <i>A<sub>ij</sub>=</i>⟨ <i>i|A|j</i>⟩ and explain the column convention.</p><p><b>(b) (3 points)</b> Apply A to <i>|ψ</i>⟩<i>=(|1</i>⟩<i>+2|2</i>⟩<i>)/√(5)</i> by both linearity and matrix multiplication.</p><p><b>(c) (3 points)</b> Find <i>A</i><sup>†</sup> and determine whether A is Hermitian.</p><p><b>(d) (3 points)</b> Describe how A and the state components change under a unitary basis transformation while the physical output remains invariant.</p>"
  },
  {
   "id": "FRQ-02",
   "page": 14,
   "title": "Hermitian observable audit",
   "prompt": "<p>A proposed observable has matrix <i>B</i> with diagonal entries 1 and 4 and off-diagonal entries <i>2+i</i> and <i>2-i</i>.</p><p><b>(a) (3 points)</b> Verify Hermiticity directly and state the consequences for its eigenvalues and expectations.</p><p><b>(b) (3 points)</b> Evaluate ⟨ <i>B</i>⟩ for a general normalized two-component state and show why the result is real.</p><p><b>(c) (3 points)</b> Explain why Hermiticity does not require every matrix entry or state component to be real.</p><p><b>(d) (3 points)</b> Perturb the lower off-diagonal entry to <i>2-2i</i>; identify the failed condition and an observable warning sign.</p>"
  },
  {
   "id": "FRQ-03",
   "page": 14,
   "title": "Order of operations and commutators",
   "prompt": "<p>Two operations A and B act on a state, and the laboratory can implement either sequence <i>AB</i> or <i>BA</i>.</p><p><b>(a) (3 points)</b> State the action order in each product and define the commutator operationally.</p><p><b>(b) (3 points)</b> For <i>A=x</i> and <i>B=p=-i</i>ℏ <i>d/dx</i>, calculate both sequences on an arbitrary test function.</p><p><b>(c) (3 points)</b> Use the result to derive <i>[x,p<sup>2</sup>]</i> without expanding every derivative.</p><p><b>(d) (3 points)</b> Explain what can and cannot be inferred if one particular input gives identical outputs for the two sequences.</p>"
  },
  {
   "id": "FRQ-04",
   "page": 15,
   "title": "Two-level energy statistics",
   "prompt": "<p>A normalized state is <i>|ψ</i>⟩<i>=√(3/4)|E<sub>1</sub></i>⟩<i>+e<sup>iα</sup>√(1/4)|E<sub>2</sub></i>⟩, with <i>E<sub>2</sub>&gt;E<sub>1</sub></i>.</p><p><b>(a) (3 points)</b> Give the outcome probabilities and compute the mean energy.</p><p><b>(b) (3 points)</b> Calculate the variance and identify when it would vanish.</p><p><b>(c) (3 points)</b> Evolve the state under a time-independent Hamiltonian and determine which energy statistics change.</p><p><b>(d) (3 points)</b> Name a type of observable that can reveal the relative phase <i>α-(E<sub>2</sub>-E<sub>1</sub>)t/</i>ℏ.</p>"
  },
  {
   "id": "FRQ-05",
   "page": 15,
   "title": "Energy expectation in coordinate space",
   "prompt": "<p>A particle in one dimension has a differentiable, normalizable trial wavefunction <i>ψ(x)</i> and Hamiltonian <i>H=-</i>ℏ<i><sup>2</sup>d<sup>2</sup>/(2m dx<sup>2</sup>)+V(x)</i>.</p><p><b>(a) (3 points)</b> Write the normalized Rayleigh quotient and identify the kinetic and potential pieces.</p><p><b>(b) (3 points)</b> Integrate the kinetic piece by parts and state the required boundary condition.</p><p><b>(c) (3 points)</b> Prove the resulting kinetic expectation is nonnegative.</p><p><b>(d) (3 points)</b> Explain why a complex local phase can increase kinetic energy without altering position density.</p>"
  },
  {
   "id": "FRQ-06",
   "page": 15,
   "title": "Variational estimate and upper bound",
   "prompt": "<p>A one-parameter normalized trial family <i>ψ<sub>a</sub></i> gives <i>E(a)=C/a<sup>2</sup>-D/a</i>, with <i>C,D&gt;0</i>, for an attractive atomic Hamiltonian.</p><p><b>(a) (3 points)</b> Interpret the two scaling terms physically and state the variational guarantee.</p><p><b>(b) (3 points)</b> Find the optimal a and minimum trial energy.</p><p><b>(c) (3 points)</b> Check the stationary point and dimensions, and explain why the result cannot lie below the exact ground energy.</p><p><b>(d) (3 points)</b> Describe how enlarging the trial family with an additional shape parameter affects the best bound.</p>"
  },
  {
   "id": "FRQ-07",
   "page": 15,
   "title": "Position kernel and moments",
   "prompt": "<p>A normalized one-dimensional wavefunction is measured repeatedly for position, and the operator is represented in the continuous position basis.</p><p><b>(a) (3 points)</b> Derive the kernel ⟨ <i>x|x̂|x'</i>⟩ from the position eigenvalue relation.</p><p><b>(b) (3 points)</b> Use the kernel to reduce the double-integral expression for ⟨ <i>x</i>⟩.</p><p><b>(c) (3 points)</b> Define variance and show why an even density can have zero mean but nonzero width.</p><p><b>(d) (3 points)</b> Translate the packet by a and determine the new mean and variance.</p>"
  },
  {
   "id": "FRQ-08",
   "page": 16,
   "title": "Translation generator and sign convention",
   "prompt": "<p>Adopt <i>T(a)=</i><span class=\"fl-inline\">e^{-iap/\\hbar}</span> and the active translation rule <i>(T(a)ψ)(x)=ψ(x-a)</i>.</p><p><b>(a) (3 points)</b> Expand both sides to first order in a and derive the momentum operator.</p><p><b>(b) (3 points)</b> Apply the finite translation to a Gaussian centered at zero and locate its new center.</p><p><b>(c) (3 points)</b> Prove <i>T(a)T(b)=T(a+b)</i> and state why unitarity preserves normalization.</p><p><b>(d) (3 points)</b> Reverse the sign in the exponential and explain how the coordinate action must change for consistency.</p>"
  },
  {
   "id": "FRQ-09",
   "page": 16,
   "title": "Momentum eigenstates and wavepackets",
   "prompt": "<p>A wavepacket on a long periodic interval is a normalized superposition of plane waves with coefficients <i>c<sub>n</sub></i>.</p><p><b>(a) (3 points)</b> Show that each plane wave is a momentum eigenfunction and identify its eigenvalue.</p><p><b>(b) (3 points)</b> Write the momentum probabilities, mean, and variance in terms of <i>c<sub>n</sub></i>.</p><p><b>(c) (3 points)</b> Compare an equal coherent superposition of <i>+k</i> and <i>-k</i> with an incoherent mixture for momentum measurements.</p><p><b>(d) (3 points)</b> Identify a position-space measurement capable of distinguishing the coherent standing wave from the mixture.</p>"
  },
  {
   "id": "FRQ-10",
   "page": 16,
   "title": "Momentum Hermiticity and domains",
   "prompt": "<p>On the interval <i>[0,L]</i>, consider the formal operator <i>p=-i</i>ℏ <i>d/dx</i>.</p><p><b>(a) (3 points)</b> Integrate by parts to obtain the boundary form measuring failure of Hermiticity.</p><p><b>(b) (3 points)</b> Show that periodic boundary conditions make the boundary form vanish.</p><p><b>(c) (3 points)</b> Find the periodic momentum spectrum and normalize its eigenfunctions.</p><p><b>(d) (3 points)</b> Explain why merely writing the same derivative formula with arbitrary endpoint values does not define the same observable.</p>"
  },
  {
   "id": "FRQ-11",
   "page": 16,
   "title": "Canonical commutator and uncertainty",
   "prompt": "<p>A normalized state lies in a domain where both <i>x</i> and <i>p</i> and their products are well defined.</p><p><b>(a) (3 points)</b> Verify <i>[x,p]=i</i>ℏ by acting on the state.</p><p><b>(b) (3 points)</b> Use the commutator to state the position-momentum uncertainty lower bound.</p><p><b>(c) (3 points)</b> Explain why the bound concerns preparation spreads rather than instrumental disturbance alone.</p><p><b>(d) (3 points)</b> Analyze whether a state with both <i>Δ x=0</i> and finite <i>Δ p</i> can belong to the ordinary Hilbert space.</p>"
  },
  {
   "id": "FRQ-12",
   "page": 17,
   "title": "Orbital rotation generator",
   "prompt": "<p>A scalar wavefunction is actively rotated by a small angle <i>δθ</i> about the z-axis.</p><p><b>(a) (3 points)</b> Derive the infinitesimal coordinate change and obtain <i>L<sub>z</sub></i> as its generator.</p><p><b>(b) (3 points)</b> Show the equality of <i>L<sub>z</sub>=-i</i>ℏ<i>(x∂<sub>y</sub>-y∂<sub>x</sub>)</i> and <i>xp<sub>y</sub>-yp<sub>x</sub></i>.</p><p><b>(c) (3 points)</b> Apply <i>L<sub>z</sub></i> to <i>e<sup>imφ</sup></i> and explain orbital m quantization.</p><p><b>(d) (3 points)</b> Distinguish the derivation from intrinsic spin angular momentum.</p>"
  },
  {
   "id": "FRQ-13",
   "page": 17,
   "title": "Angular-momentum commutation algebra",
   "prompt": "<p>Use <b><i>L</i></b> <i>=</i> <b><i>r</i></b> <i>×</i> <b><i>p</i></b> and the canonical commutators to analyze compatible angular observables.</p><p><b>(a) (3 points)</b> Derive one cyclic relation, <i>[L<sub>x</sub>,L<sub>y</sub>]=i</i>ℏ <i>L<sub>z</sub></i>.</p><p><b>(b) (3 points)</b> Show or explain why <i>L<sup>2</sup></i> commutes with <i>L<sub>z</sub></i>.</p><p><b>(c) (3 points)</b> State the simultaneous eigenvalues of <i>L<sup>2</sup></i> and <i>L<sub>z</sub></i> and their allowed labels.</p><p><b>(d) (3 points)</b> Explain why sharp <i>L<sup>2</sup>,L<sub>z</sub></i> does not define a classical vector pointing at a fixed polar angle.</p>"
  },
  {
   "id": "FRQ-14",
   "page": 17,
   "title": "Deriving the Ehrenfest equation",
   "prompt": "<p>A normalized state obeys <span class=\"fl-inline\">i\\hbar\\lvert\\dot\\psi\\rangle=H\\lvert\\psi\\rangle</span>. The observable <span class=\"fl-inline\">A</span> may depend explicitly on time.</p><p><b>(a) (3 points)</b> Differentiate <span class=\"fl-inline\">\\langle A\\rangle</span> into bra, operator, and ket contributions.</p><p><b>(b) (3 points)</b> Substitute Schrödinger evolution and obtain the commutator form with the correct sign.</p><p><b>(c) (3 points)</b> State the complete condition for a conserved expectation for every state.</p><p><b>(d) (3 points)</b> Explain how the equation changes if the Hamiltonian itself is time dependent.</p>",
   "section": "7"
  },
  {
   "id": "FRQ-15",
   "page": 17,
   "title": "Ehrenfest position and momentum",
   "prompt": "<p>For <i>H=p<sup>2</sup>/(2m)+V(x)</i>, derive the first-moment equations without using a coordinate-space wavefunction.</p><p><b>(a) (3 points)</b> Use commutator identities to evaluate <i>[H,x]</i>.</p><p><b>(b) (3 points)</b> Evaluate <i>[H,p]</i> for a differentiable potential.</p><p><b>(c) (3 points)</b> Combine the results into centroid equations and compare them with Hamilton's equations.</p><p><b>(d) (3 points)</b> State why the comparison does not assign a Newtonian path to each quantum particle.</p>",
   "section": "7"
  },
  {
   "id": "FRQ-16",
   "page": 17,
   "title": "Nonlinear force and moment hierarchy",
   "prompt": "<p>A particle evolves in <i>V(x)=λ x<sup>4</sup></i>, and its initial wavepacket has mean <i>x̄</i> and finite width.</p><p><b>(a) (3 points)</b> Write the Ehrenfest force equation and identify the moment it requires.</p><p><b>(b) (3 points)</b> Expand ⟨ <i>x<sup>3</sup></i>⟩ about the mean using <i>x=x̄+δ x</i>.</p><p><b>(c) (3 points)</b> Determine when the classical-looking approximation ⟨ <i>x<sup>3</sup></i>⟩<i>≈x̄<sup>3</sup></i> is reasonable.</p><p><b>(d) (3 points)</b> Compare the situation with a harmonic potential and state one experimental signature of quantum spreading.</p>"
  },
  {
   "id": "FRQ-17",
   "page": 18,
   "title": "Conservation from symmetry",
   "prompt": "<p>A three-dimensional Hamiltonian is <i>H=p<sup>2</sup>/(2m)+V(r)</i>, with no explicit time dependence.</p><p><b>(a) (3 points)</b> Use translation and rotation ideas to predict which momenta or angular momenta may be conserved.</p><p><b>(b) (3 points)</b> Show why a central potential commutes with total orbital angular momentum.</p><p><b>(c) (3 points)</b> Explain why individual Cartesian momentum is generally not conserved in the central potential.</p><p><b>(d) (3 points)</b> Change to a constant potential and state the enlarged set of conserved generators.</p>"
  },
  {
   "id": "FRQ-18",
   "page": 18,
   "title": "Explicit time dependence and driven energy",
   "prompt": "<p>A Hamiltonian depends on an externally controlled parameter <i>λ(t)</i>, and the observable under study is the Hamiltonian itself.</p><p><b>(a) (3 points)</b> Apply the general expectation-derivative theorem with <i>A=H(t)</i>.</p><p><b>(b) (3 points)</b> Explain why the commutator term vanishes but mean energy need not be conserved.</p><p><b>(c) (3 points)</b> For <i>H=p<sup>2</sup>/(2m)+λ(t)x</i>, express the rate of change of mean energy.</p><p><b>(d) (3 points)</b> Distinguish externally supplied work from uncertainty in an energy measurement.</p>",
   "section": "7"
  },
  {
   "id": "FRQ-19",
   "page": 18,
   "title": "Classical limit without classical paths",
   "prompt": "<p>A narrow wavepacket moves in a smooth potential, and its centroid initially follows Newton-like equations.</p><p><b>(a) (3 points)</b> List the precise expectation equations that hold without approximation.</p><p><b>(b) (3 points)</b> State the additional condition needed to replace ⟨ <i>V'(x)</i>⟩ by <i>V'(</i>⟨ <i>x</i>⟩<i>)</i>.</p><p><b>(c) (3 points)</b> Explain how packet spreading can eventually invalidate the approximation.</p><p><b>(d) (3 points)</b> Design three simultaneous observations that would test centroid motion, spreading, and nonclassical interference separately.</p>"
  },
  {
   "id": "FRQ-20",
   "page": 18,
   "title": "Operator functions and basis choice",
   "prompt": "<p>An observable A has orthonormal eigenstates <i>|a<sub>n</sub></i>⟩ and nondegenerate eigenvalues <i>a<sub>n</sub></i>. A second operator is defined as <i>B=A<sup>2</sup>+3A</i>.</p><p><b>(a) (3 points)</b> Determine the eigenvectors and eigenvalues of B from those of A.</p><p><b>(b) (3 points)</b> Write the matrix of B in the A-eigenbasis and explain why it is diagonal.</p><p><b>(c) (3 points)</b> Compute ⟨ <i>B</i>⟩ for <i>|ψ</i>⟩<i>=Σ<sub>n</sub>c<sub>n</sub>|a<sub>n</sub></i>⟩ and compare it with ⟨ <i>A</i>⟩<i><sup>2</sup>+3</i>⟨ <i>A</i>⟩.</p><p><b>(d) (3 points)</b> Explain what changes if two different <i>a<sub>n</sub></i> values yield the same value of <i>a<sub>n</sub><sup>2</sup>+3a<sub>n</sub></i>.</p>"
  }
 ]
});
