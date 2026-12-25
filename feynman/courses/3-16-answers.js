Feynman.add('3-16', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 3,
  "why": "<p>The second difference contributes <i>b<sup>2</sup>∂<sub>x</sub><sup>2</sup></i>, so its hopping coefficient must compensate. Matching the kinetic term fixes both magnitude and units. Deeper check: Find the leading finite-spacing error.</p>",
  "other": {
   "A": "<p>Substitution exposes the algebraic error in \"Only <i>A/b</i>, regardless of dimensions.\" Evaluating continuum coefficient matching with its units and boundary conditions produces \"<i>Ab<sup>2</sup>=</i>ℏ<i><sup>2</sup>/(2m)</i>.\"</p>",
   "C": "<p>The mechanism proposed in \"The separate divergent on-site reference must be observable\" does not follow from continuum coefficient matching: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"<i>Ab<sup>2</sup>=</i>ℏ<i><sup>2</sup>/(2m)</i>.\"</p>",
   "D": "<p>Substitution exposes the algebraic error in \"No parameter needs scaling when <i>b</i> changes.\" Evaluating continuum coefficient matching with its units and boundary conditions produces \"<i>Ab<sup>2</sup>=</i>ℏ<i><sup>2</sup>/(2m)</i>.\"</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>Diffusion has a real decay generator that smooths a density. Schrödinger evolution is unitary; curvature changes complex phase and amplitude while preserving total norm. Deeper check: Show which negative-real substitution gives ordinary diffusion decay.</p>",
  "other": {
   "A": "<p>The statement \"It always makes every density uniform\" mishandles measure or normalization. With the signed imaginary-versus-real time generator, the normalized and dimensionally consistent result is \"Its imaginary time coefficient generates norm-preserving reversible phase evolution.\"</p>",
   "B": "<p>The mechanism proposed in \"Its second derivative has no spatial units\" does not follow from the signed imaginary-versus-real time generator: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Its imaginary time coefficient generates norm-preserving reversible phase evolution.\"</p>",
   "C": "<p>The mechanism proposed in \"It forbids interference between different spatial regions\" does not follow from the signed imaginary-versus-real time generator: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Its imaginary time coefficient generates norm-preserving reversible phase evolution.\"</p>"
  }
 },
 "MCQ-03": {
  "answer": "C",
  "page": 3,
  "why": "<p>The wavefunction is an amplitude density with units <i>L<sup>−1/2</sup></i>; squaring and multiplying by <i>dx</i> produces a dimensionless probability. Deeper check: Estimate the correction when density has a slope.</p>",
  "other": {
   "A": "<p>Substitution exposes the algebraic error in \"<i>|ψ(x)|<sup>2</sup></i> without a spatial measure.\" Evaluating the position probability measure with its units and boundary conditions produces \"<i>|ψ(x)|<sup>2</sup>dx</i> to first order.\"</p>",
   "B": "<p>Substitution exposes the algebraic error in \"<i>ψ(x)dx</i>, even when complex.\" Evaluating the position probability measure with its units and boundary conditions produces \"<i>|ψ(x)|<sup>2</sup>dx</i> to first order.\"</p>",
   "D": "<p>The statement \"Exactly one whenever the density exceeds one numerically\" mishandles measure or normalization. With the position probability measure, the normalized and dimensionally consistent result is \"<i>|ψ(x)|<sup>2</sup>dx</i> to first order.\"</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 4,
  "why": "<p>Probabilities add over disjoint intervals, producing an integral of density. Pointwise amplitude bounds are neither required nor sufficient. Deeper check: Explain how normalization changes in three dimensions.</p>",
  "other": {
   "A": "<p>The absolute claim \"<i>∫ψ(x)dx=1</i> for every complex state\" extends beyond the stated model. Continuous-state normalization supports only the restricted conclusion \"<i>∫<sub>-∞</sub><sup>∞</sup>|ψ(x)|<sup>2</sup>dx=1</i>.\"</p>",
   "B": "<p>The absolute claim \"<i>|ψ(x)|≤1</i> at every point\" extends beyond the stated model. Continuous-state normalization supports only the restricted conclusion \"<i>∫<sub>-∞</sub><sup>∞</sup>|ψ(x)|<sup>2</sup>dx=1</i>.\"</p>",
   "D": "<p>Substitution exposes the algebraic error in \"<i>Σ<sub>x</sub>|ψ(x)|<sup>2</sup>=1</i> over uncountably many points.\" Evaluating continuous-state normalization with its units and boundary conditions produces \"<i>∫<sub>-∞</sub><sup>∞</sup>|ψ(x)|<sup>2</sup>dx=1</i>.\"</p>"
  }
 },
 "MCQ-05": {
  "answer": "A",
  "page": 4,
  "why": "<p>The product <i>|ψ|<sup>2</sup>dx</i> must be dimensionless, so <i>|ψ|<sup>2</sup></i> has inverse-length units. Deeper check: Generalize to <i>N</i> particles in three dimensions.</p>",
  "other": {
   "B": "<p>Substitution exposes the algebraic error in \"<i>L<sup>−1</sup></i>.\" Evaluating normalization with the integration measure with its units and boundary conditions produces \"<i>L<sup>−1/2</sup></i>.\"</p>",
   "C": "<p>The absolute claim \"Dimensionless in every continuous basis\" extends beyond the stated model. Normalization with the integration measure supports only the restricted conclusion \"<i>L<sup>−1/2</sup></i>.\"</p>",
   "D": "<p>Substitution exposes the algebraic error in \"<i>L<sup>1/2</sup></i>.\" Evaluating normalization with the integration measure with its units and boundary conditions produces \"<i>L<sup>−1/2</sup></i>.\"</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 5,
  "why": "<p>Inserting position completeness into ⟨ <i>p|ψ</i>⟩ gives the overlap ⟨ <i>p|x</i>⟩<i>=</i><span class=\"fl-inline\">e^{-ipx/\\hbar}</span> and integration over <i>x</i>. Deeper check: Derive the inverse transform.</p>",
  "other": {
   "A": "<p>Substitution exposes the algebraic error in \"<i>∫|ψ(x)|<sup>2</sup></i><span class=\"fl-inline\">e^{-ipx/\\hbar}</span><i>dx</i>.\" Evaluating the declared position-momentum Fourier convention with its units and boundary conditions produces \"<i>φ(p)=∫ </i><span class=\"fl-inline\">e^{-ipx/\\hbar}</span><i>ψ(x)dx</i>.\"</p>",
   "B": "<p>Substitution exposes the algebraic error in \"<i>∫ </i><span class=\"fl-inline\">e^{+ipx/\\hbar}</span><i>ψ(x)dp</i>.\" Evaluating the declared position-momentum Fourier convention with its units and boundary conditions produces \"<i>φ(p)=∫ </i><span class=\"fl-inline\">e^{-ipx/\\hbar}</span><i>ψ(x)dx</i>.\"</p>",
   "D": "<p>Substitution exposes the algebraic error in \"<i>ψ(p)</i> with no basis transformation.\" Evaluating the declared position-momentum Fourier convention with its units and boundary conditions produces \"<i>φ(p)=∫ </i><span class=\"fl-inline\">e^{-ipx/\\hbar}</span><i>ψ(x)dx</i>.\"</p>"
  }
 },
 "MCQ-07": {
  "answer": "C",
  "page": 5,
  "why": "<p>The unnormalized plane-wave overlap places the completeness factor in the momentum measure. This makes Parseval normalization match the position norm. Deeper check: Check dimensions of both momentum amplitudes.</p>",
  "other": {
   "A": "<p>Substitution exposes the algebraic error in \"<i>|φ(p)|<sup>2</sup>dp</i> with no prefactor.\" Evaluating Parseval normalization in one convention with its units and boundary conditions produces \"<i>|φ(p)|<sup>2</sup>dp/(2π</i>ℏ<i>)</i>.\"</p>",
   "B": "<p>Substitution exposes the algebraic error in \"<i>φ(p)dp/(2π</i>ℏ<i>)</i>.\" Evaluating Parseval normalization in one convention with its units and boundary conditions produces \"<i>|φ(p)|<sup>2</sup>dp/(2π</i>ℏ<i>)</i>.\"</p>",
   "D": "<p>Substitution exposes the algebraic error in \"<i>|φ(p)|<sup>2</sup>dx</i>.\" Evaluating Parseval normalization in one convention with its units and boundary conditions produces \"<i>|φ(p)|<sup>2</sup>dp/(2π</i>ℏ<i>)</i>.\"</p>"
  }
 },
 "MCQ-08": {
  "answer": "B",
  "page": 5,
  "why": "<p>A change of variable gives <span class=\"fl-inline\">e^{-ipx_0 /\\hbar}</span><i>φ(p)</i>. This phase has unit modulus. Deeper check: Relate fringe spacing to separation.</p>",
  "other": {
   "A": "<p>The claim \"It shifts every momentum by <i>x<sub>0</sub></i>\" uses the wrong Fourier phase, measure, or observable. Keeping the convention fixed through Fourier translation phase gives \"It multiplies the momentum amplitude by a phase and leaves its absolute square unchanged.\"</p>",
   "C": "<p>The statement \"It narrows the momentum density by <i>x<sub>0</sub></i>\" mishandles measure or normalization. With Fourier translation phase, the normalized and dimensionally consistent result is \"It multiplies the momentum amplitude by a phase and leaves its absolute square unchanged.\"</p>",
   "D": "<p>The mechanism proposed in \"It destroys normalization because position changed\" does not follow from Fourier translation phase: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"It multiplies the momentum amplitude by a phase and leaves its absolute square unchanged.\"</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 6,
  "why": "<p>The added phase combines with the Fourier kernel as <i>p-p<sub>0</sub></i>, translating <i>φ</i> in momentum. Deeper check: Predict the position fringes after overlap.</p>",
  "other": {
   "A": "<p>Substitution exposes the algebraic error in \"It translates the packet in position by <i>p<sub>0</sub></i>.\" Evaluating spatial phase gradients and momentum displacement with its units and boundary conditions produces \"It shifts the momentum distribution by <i>p<sub>0</sub></i>.\"</p>",
   "C": "<p>The claim \"It changes only a global phase\" uses the wrong Fourier phase, measure, or observable. Keeping the convention fixed through spatial phase gradients and momentum displacement gives \"It shifts the momentum distribution by <i>p<sub>0</sub></i>.\"</p>",
   "D": "<p>The mechanism proposed in \"It forces exact position localization\" does not follow from spatial phase gradients and momentum displacement: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"It shifts the momentum distribution by <i>p<sub>0</sub></i>.\"</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 6,
  "why": "<p>Fourier transformation gives <i>Δ p=</i>ℏ<i>/(2σ)</i> when <i>Δ x=σ</i>. Prefactor conventions do not change physical widths. Deeper check: Explain how a chirp raises the product.</p>",
  "other": {
   "A": "<p>Substitution exposes the algebraic error in \"ℏ.\" Evaluating the Gaussian Fourier-width product with its units and boundary conditions produces \"ℏ<i>/2</i>.\"</p>",
   "B": "<p>The mechanism proposed in \"Zero because both distributions are Gaussian\" does not follow from the Gaussian Fourier-width product: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"ℏ<i>/2</i>.\"</p>",
   "D": "<p>The absolute claim \"<i>2π</i>ℏ for every transform convention\" extends beyond the stated model. The gaussian fourier-width product supports only the restricted conclusion \"ℏ<i>/2</i>.\"</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 6,
  "why": "<p>The delta is a distribution characterized by its action under integration and unit total weight. Deeper check: Approximate the delta by a normalized narrow Gaussian.</p>",
  "other": {
   "A": "<p>Substitution exposes the algebraic error in \"It is an ordinary function equal to infinity only at <i>a</i>.\" Evaluating delta sifting and scaling with its units and boundary conditions produces \"<i>∫ f(x)δ(x-a)dx=f(a)</i> for suitable test functions.\"</p>",
   "B": "<p>The mechanism proposed in \"Its integral is zero because one point has zero width\" does not follow from delta sifting and scaling: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"<i>∫ f(x)δ(x-a)dx=f(a)</i> for suitable test functions.\"</p>",
   "C": "<p>The absolute claim \"It is a normalizable wavefunction whose square is always meaningful\" extends beyond the stated model. Delta sifting and scaling supports only the restricted conclusion \"<i>∫ f(x)δ(x-a)dx=f(a)</i> for suitable test functions.\"</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 7,
  "why": "<p>Continuous labels require delta normalization so completeness and coefficient extraction work under integration. Deeper check: Compare box-normalized and delta-normalized plane waves.</p>",
  "other": {
   "A": "<p>The mechanism proposed in \"Each ket has ordinary finite norm one at an exact point\" does not follow from continuous-basis orthogonality: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Exact position basis kets are orthogonal in the distributional continuous-basis sense.\"</p>",
   "B": "<p>The statement \"The two positions have equal probability in every state\" mishandles measure or normalization. With continuous-basis orthogonality, the normalized and dimensionally consistent result is \"Exact position basis kets are orthogonal in the distributional continuous-basis sense.\"</p>",
   "C": "<p>The statement \"The delta is the physical detector response of every apparatus\" mishandles measure or normalization. With continuous-basis orthogonality, the normalized and dimensionally consistent result is \"Exact position basis kets are orthogonal in the distributional continuous-basis sense.\"</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 7,
  "why": "<p>Its integral against <i>dx</i> is dimensionless and equals one. Deeper check: Find units in momentum space.</p>",
  "other": {
   "A": "<p>The mechanism proposed in \"Dimensionless\" does not follow from delta normalization and dimensionality: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"<i>L<sup>−1</sup></i>.\"</p>",
   "C": "<p>Substitution exposes the algebraic error in \"<i>L</i>.\" Evaluating delta normalization and dimensionality with its units and boundary conditions produces \"<i>L<sup>−1</sup></i>.\"</p>",
   "D": "<p>Substitution exposes the algebraic error in \"<i>L<sup>−1/2</sup></i>.\" Evaluating delta normalization and dimensionality with its units and boundary conditions produces \"<i>L<sup>−1</sup></i>.\"</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 7,
  "why": "<p>The product delta sifts all three Cartesian coordinates and is also written <i>δ<sup>3</sup>(</i> <b><i>r</i></b> <i>-</i> <b><i>r</i></b> <i>')</i>. Deeper check: Write the radial delta consistent with spherical integration.</p>",
  "other": {
   "A": "<p>The statement \"A single dimensionless Kronecker delta for continuous vectors\" mishandles measure or normalization. With three-dimensional completeness and measure, the normalized and dimensionally consistent result is \"⟨ <b><i>r</i></b> <i>'|</i> <b><i>r</i></b> ⟩<i>=δ(x-x')δ(y-y')δ(z-z')</i>.\"</p>",
   "B": "<p>The statement \"<i>δ(x+y+z)</i> independent of the primed point\" mishandles measure or normalization. With three-dimensional completeness and measure, the normalized and dimensionally consistent result is \"⟨ <b><i>r</i></b> <i>'|</i> <b><i>r</i></b> ⟩<i>=δ(x-x')δ(y-y')δ(z-z')</i>.\"</p>",
   "D": "<p>The mechanism proposed in \"One ordinary Gaussian with unspecified width\" does not follow from three-dimensional completeness and measure: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"⟨ <b><i>r</i></b> <i>'|</i> <b><i>r</i></b> ⟩<i>=δ(x-x')δ(y-y')δ(z-z')</i>.\"</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 8,
  "why": "<p>A joint amplitude assigns one complex number to every simultaneous pair of positions, requiring six real coordinate labels. Deeper check: Contrast conditional and marginal distributions.</p>",
  "other": {
   "A": "<p>The mechanism proposed in \"One three-dimensional point shared by both particles\" does not follow from multiparticle configuration-space probability: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Six-dimensional, with coordinates <i>(</i> <b><i>r</i></b><i><sub>1</sub>,</i> <b><i>r</i></b><i><sub>2</sub>)</i>.\"</p>",
   "B": "<p>The mechanism proposed in \"Twelve-dimensional because amplitudes are complex\" does not follow from multiparticle configuration-space probability: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Six-dimensional, with coordinates <i>(</i> <b><i>r</i></b><i><sub>1</sub>,</i> <b><i>r</i></b><i><sub>2</sub>)</i>.\"</p>",
   "C": "<p>The absolute claim \"Two unrelated wavefunctions that can never be correlated\" extends beyond the stated model. Multiparticle configuration-space probability supports only the restricted conclusion \"Six-dimensional, with coordinates <i>(</i> <b><i>r</i></b><i><sub>1</sub>,</i> <b><i>r</i></b><i><sub>2</sub>)</i>.\"</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 8,
  "why": "<p>Factorization is a special rank-one structure. Normalization and linearity alone do not guarantee it. Deeper check: Give a separability check for a sampled amplitude table.</p>",
  "other": {
   "A": "<p>The statement \"Whenever its joint density is normalized\" mishandles measure or normalization. With factorization versus entanglement, the normalized and dimensionally consistent result is \"When it can be written <i>φ(x<sub>1</sub>)χ(x<sub>2</sub>)</i> up to particle-symmetry requirements.\"</p>",
   "B": "<p>The absolute claim \"Whenever the particles are far apart at one instant\" extends beyond the stated model. Factorization versus entanglement supports only the restricted conclusion \"When it can be written <i>φ(x<sub>1</sub>)χ(x<sub>2</sub>)</i> up to particle-symmetry requirements.\"</p>",
   "C": "<p>The absolute claim \"For every solution of a linear Schrödinger equation\" extends beyond the stated model. Factorization versus entanglement supports only the restricted conclusion \"When it can be written <i>φ(x<sub>1</sub>)χ(x<sub>2</sub>)</i> up to particle-symmetry requirements.\"</p>"
  }
 },
 "MCQ-17": {
  "answer": "B",
  "page": 9,
  "why": "<p>The delta collapses the kernel integral to multiplication by <i>V(x)ψ(x)</i>. Deeper check: State the Hermiticity condition on <i>W</i>.</p>",
  "other": {
   "A": "<p>The absolute claim \"It couples every <i>x</i> equally to every <i>x'</i>\" extends beyond the stated model. Hamiltonian kernels and locality supports only the restricted conclusion \"⟨ <i>x|V|x'</i>⟩<i>=V(x)δ(x-x')</i>.\"</p>",
   "C": "<p>The mechanism proposed in \"It differentiates the wavefunction twice by itself\" does not follow from Hamiltonian kernels and locality: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"⟨ <i>x|V|x'</i>⟩<i>=V(x)δ(x-x')</i>.\"</p>",
   "D": "<p>The statement \"It is a probability density rather than an energy operator\" mishandles measure or normalization. With Hamiltonian kernels and locality, the normalized and dimensionally consistent result is \"⟨ <i>x|V|x'</i>⟩<i>=V(x)δ(x-x')</i>.\"</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 9,
  "why": "<p>Acting on <i>e<sup>ikx</sup></i>, the negative second derivative gives the positive kinetic energy ℏ<i><sup>2</sup>k<sup>2</sup>/(2m)</i>. Deeper check: Derive the momentum operator and square it.</p>",
  "other": {
   "B": "<p>Substitution exposes the algebraic error in \"<i>+</i>ℏ<i><sup>2</sup>∂<sub>x</sub><sup>2</sup>/(2m)</i>.\" Evaluating the kinetic-energy curvature operator with its units and boundary conditions produces \"<i>-</i>ℏ<i><sup>2</sup>∂<sub>x</sub><sup>2</sup>/(2m)</i>.\"</p>",
   "C": "<p>Substitution exposes the algebraic error in \"<i>-i</i>ℏ<i>∂<sub>x</sub><sup>2</sup></i> with no mass.\" Evaluating the kinetic-energy curvature operator with its units and boundary conditions produces \"<i>-</i>ℏ<i><sup>2</sup>∂<sub>x</sub><sup>2</sup>/(2m)</i>.\"</p>",
   "D": "<p>The claim \"A sign chosen separately for each state\" uses the wrong Fourier phase, measure, or observable. Keeping the convention fixed through the kinetic-energy curvature operator gives \"<i>-</i>ℏ<i><sup>2</sup>∂<sub>x</sub><sup>2</sup>/(2m)</i>.\"</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 9,
  "why": "<p>Separation in the time-dependent equation gives a pure phase whose angular frequency is <i>E/</i>ℏ. Deeper check: Relate a beat frequency to spectroscopy.</p>",
  "other": {
   "A": "<p>Substitution exposes the algebraic error in \"<span class=\"fl-inline\">e^{+Et/\\hbar}</span> with exponential growth.\" Evaluating stationary-state time evolution with its units and boundary conditions produces \"<span class=\"fl-inline\">e^{-iEt/\\hbar}</span>.\"</p>",
   "B": "<p>Substitution exposes the algebraic error in \"<span class=\"fl-inline\">e^{-ixt/\\hbar}</span>.\" Evaluating stationary-state time evolution with its units and boundary conditions produces \"<span class=\"fl-inline\">e^{-iEt/\\hbar}</span>.\"</p>",
   "D": "<p>The absolute claim \"A real cosine only for every state\" extends beyond the stated model. Stationary-state time evolution supports only the restricted conclusion \"<span class=\"fl-inline\">e^{-iEt/\\hbar}</span>.\"</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 10,
  "why": "<p>The stationary equation has positive <i>a''/a</i>, producing real exponentials. Boundary conditions decide which branch is retained. Deeper check: Compare with <i>E&gt;V</i>.</p>",
  "other": {
   "A": "<p>Substitution exposes the algebraic error in \"Oscillations with real wave number <i>√(2m(V-E))/</i>ℏ.\" Evaluating the sign of the stationary curvature with its units and boundary conditions produces \"Exponential or evanescent solutions with decay constant <i>√(2m(V-E))/</i>ℏ.\"</p>",
   "C": "<p>The mechanism proposed in \"The wavefunction is identically zero throughout the region\" does not follow from the sign of the stationary curvature: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Exponential or evanescent solutions with decay constant <i>√(2m(V-E))/</i>ℏ.\"</p>",
   "D": "<p>The mechanism proposed in \"A time-growing solution required by energy conservation\" does not follow from the sign of the stationary curvature: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Exponential or evanescent solutions with decay constant <i>√(2m(V-E))/</i>ℏ.\"</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 10,
  "why": "<p>The stationary equation has <i>a''=-k<sup>2</sup>a</i>, giving sine, cosine, or traveling waves. Deeper check: Relate local wavelength to semiclassical motion.</p>",
  "other": {
   "B": "<p>The mechanism proposed in \"Only decaying exponentials\" does not follow from allowed-region oscillation: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Oscillatory waves with <i>k=√(2m(E-V))/</i>ℏ.\"</p>",
   "C": "<p>The statement \"A delta function at each turning point\" mishandles measure or normalization. With allowed-region oscillation, the normalized and dimensionally consistent result is \"Oscillatory waves with <i>k=√(2m(E-V))/</i>ℏ.\"</p>",
   "D": "<p>The mechanism proposed in \"No solution because classical motion is allowed\" does not follow from allowed-region oscillation: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Oscillatory waves with <i>k=√(2m(E-V))/</i>ℏ.\"</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 11,
  "why": "<p>A second-order equation has limited constants; imposing acceptable behavior at both ends overconstrains generic trial energies. Deeper check: Use node counting to order bound levels.</p>",
  "other": {
   "A": "<p>The absolute claim \"Quantum theory declares every energy discrete before a potential is specified\" extends beyond the stated model. Global boundary selection of eigenvalues supports only the restricted conclusion \"Only isolated energies satisfy the differential equation, matching, decay, and normalization conditions simultaneously.\"</p>",
   "B": "<p>The mechanism proposed in \"The energy zero can be chosen only at integers\" does not follow from global boundary selection of eigenvalues: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Only isolated energies satisfy the differential equation, matching, decay, and normalization conditions simultaneously.\"</p>",
   "C": "<p>The option \"A finite detector rounds every continuum into exact bound levels\" applies the wrong boundary or asymptotic condition. Under global boundary selection of eigenvalues, the sign of (E-V) and the stated matching conditions instead require \"Only isolated energies satisfy the differential equation, matching, decay, and normalization conditions simultaneously.\"</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 11,
  "why": "<p>Integrating the Schrödinger equation across an infinitesimal interval leaves no finite source for a derivative jump. Deeper check: Derive the jump coefficient for strength <i>g</i>.</p>",
  "other": {
   "A": "<p>The absolute claim \"The wavefunction must vanish at every step\" extends beyond the stated model. Boundary matching from the differential equation supports only the restricted conclusion \"Both the wavefunction and its first derivative are continuous.\"</p>",
   "B": "<p>The mechanism proposed in \"Both quantities may jump arbitrarily\" does not follow from boundary matching from the differential equation: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Both the wavefunction and its first derivative are continuous.\"</p>",
   "C": "<p>The statement \"Only probability density, not amplitude, is matched\" mishandles measure or normalization. With boundary matching from the differential equation, the normalized and dimensionally consistent result is \"Both the wavefunction and its first derivative are continuous.\"</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 11,
  "why": "<p>The distinction concerns asymptotic boundary conditions and normalization relative to the potential reference. Deeper check: Relate resonance width to lifetime.</p>",
  "other": {
   "B": "<p>The option \"A bound state always has positive energy and a scattering state negative energy\" applies the wrong boundary or asymptotic condition. Under asymptotic normalization classes, the sign of (E-V) and the stated matching conditions instead require \"A bound state is square integrable and decays asymptotically; a scattering state is delta normalized with oscillatory asymptotes.\"</p>",
   "C": "<p>The option \"Only scattering states obey the Schrödinger equation\" applies the wrong boundary or asymptotic condition. Under asymptotic normalization classes, the sign of (E-V) and the stated matching conditions instead require \"A bound state is square integrable and decays asymptotically; a scattering state is delta normalized with oscillatory asymptotes.\"</p>",
   "D": "<p>The option \"A bound state has exactly zero amplitude in every forbidden region\" applies the wrong boundary or asymptotic condition. Under asymptotic normalization classes, the sign of (E-V) and the stated matching conditions instead require \"A bound state is square integrable and decays asymptotically; a scattering state is delta normalized with oscillatory asymptotes.\"</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 12,
  "why": "<p>The scalar nonrelativistic local equation has a declared domain; its success does not make omitted degrees of freedom nonexistent. Deeper check: Name an experiment requiring spin components.</p>",
  "other": {
   "B": "<p>The mechanism proposed in \"No physical extension is ever needed\" does not follow from the domain of the scalar position equation: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Spin, magnetic vector-potential coupling, relativity, and particle creation require additional structure.\"</p>",
   "C": "<p>The mechanism proposed in \"Position dependence itself is absent\" does not follow from the domain of the scalar position equation: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Spin, magnetic vector-potential coupling, relativity, and particle creation require additional structure.\"</p>",
   "D": "<p>The mechanism proposed in \"Normalization cannot be represented\" does not follow from the domain of the scalar position equation: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Spin, magnetic vector-potential coupling, relativity, and particle creation require additional structure.\"</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 12,
  "why": "<p>Keeping <i>Ab<sup>2</sup></i> constant means <i>A' (b/2)<sup>2</sup>=Ab<sup>2</sup></i>, hence <i>A'=4A</i>. Deeper check: Find the leading finite-spacing error.</p>",
  "other": {
   "A": "<p>The mechanism proposed in \"It must be halved\" does not follow from continuum coefficient matching: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"It must increase by a factor of four.\"</p>",
   "C": "<p>The mechanism proposed in \"It remains unchanged\" does not follow from continuum coefficient matching: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"It must increase by a factor of four.\"</p>",
   "D": "<p>The mechanism proposed in \"It must decrease by a factor of four\" does not follow from continuum coefficient matching: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"It must increase by a factor of four.\"</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 13,
  "why": "<p>For <i>e<sup>ikx</sup></i>, the right side is <i>+Kk<sup>2</sup>ψ</i>, so <i>C(d(ψ)/dt)<sub>k</sub>=Kk<sup>2</sup>ψ<sub>k</sub></i>. Ordinary diffusion would require <i>i</i>ℏ to be replaced by <i>-C</i>, or an explicitly defined imaginary-time rotation with the decay sign. Deeper check: Show which negative-real substitution gives ordinary diffusion decay.</p>",
  "other": {
   "B": "<p>Substitution exposes the algebraic error in \"It decays as <span class=\"fl-inline\">e^{-(K/C)k^2t}</span>.\" Evaluating the signed imaginary-versus-real time generator with its units and boundary conditions produces \"It grows as <span class=\"fl-inline\">e^{+(K/C)k^2t}</span>; this is backward diffusion, not smoothing.\"</p>",
   "C": "<p>The mechanism proposed in \"It keeps constant magnitude by unitarity\" does not follow from the signed imaginary-versus-real time generator: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"It grows as <span class=\"fl-inline\">e^{+(K/C)k^2t}</span>; this is backward diffusion, not smoothing.\"</p>",
   "D": "<p>The option \"It becomes relativistic because the coefficient is real\" introduces or omits physics not contained in the scalar position equation. Keeping the model boundary in the signed imaginary-versus-real time generator gives \"It grows as <span class=\"fl-inline\">e^{+(K/C)k^2t}</span>; this is backward diffusion, not smoothing.\"</p>"
  }
 },
 "MCQ-28": {
  "answer": "A",
  "page": 13,
  "why": "<p>Integrating a nearly constant density gives <i>ρΔ x</i>, so bin width enters linearly. Deeper check: Estimate the correction when density has a slope.</p>",
  "other": {
   "B": "<p>The statement \"They are unchanged because density is local\" mishandles measure or normalization. With the position probability measure, the normalized and dimensionally consistent result is \"They approximately double.\"</p>",
   "C": "<p>The mechanism proposed in \"They quadruple because amplitude is squared again\" does not follow from the position probability measure: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"They approximately double.\"</p>",
   "D": "<p>The statement \"They become invalid whenever the density has units\" mishandles measure or normalization. With the position probability measure, the normalized and dimensionally consistent result is \"They approximately double.\"</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 14,
  "why": "<p>The norm becomes <i>|c|<sup>2</sup></i>; unit modulus changes only global phase. Deeper check: Explain how normalization changes in three dimensions.</p>",
  "other": {
   "A": "<p>Substitution exposes the algebraic error in \"<i>c=0</i>.\" Evaluating continuous-state normalization with its units and boundary conditions produces \"<i>|c|=1</i>.\"</p>",
   "C": "<p>Substitution exposes the algebraic error in \"<i>|c|=2</i>.\" Evaluating continuous-state normalization with its units and boundary conditions produces \"<i>|c|=1</i>.\"</p>",
   "D": "<p>The absolute claim \"Every complex <i>c</i> preserves the norm\" extends beyond the stated model. Continuous-state normalization supports only the restricted conclusion \"<i>|c|=1</i>.\"</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 14,
  "why": "<p>The joint measure is <i>dx<sub>1</sub>dx<sub>2</sub></i>, so the squared amplitude has units <i>L<sup>−2</sup></i> and the amplitude has units <i>L<sup>−1</sup></i>. Deeper check: Generalize to <i>N</i> particles in three dimensions.</p>",
  "other": {
   "B": "<p>Substitution exposes the algebraic error in \"<i>L<sup>−1/2</sup></i>.\" Evaluating normalization with the integration measure with its units and boundary conditions produces \"<i>L<sup>−1</sup></i>.\"</p>",
   "C": "<p>Substitution exposes the algebraic error in \"<i>L<sup>−2</sup></i>.\" Evaluating normalization with the integration measure with its units and boundary conditions produces \"<i>L<sup>−1</sup></i>.\"</p>",
   "D": "<p>The mechanism proposed in \"Dimensionless because there are two particles\" does not follow from normalization with the integration measure: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"<i>L<sup>−1</sup></i>.\"</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 14,
  "why": "<p>Prefactors can be redistributed between forward transform, inverse transform, and measure without changing inner products. Deeper check: Derive the inverse transform.</p>",
  "other": {
   "A": "<p>The absolute claim \"Whenever only the forward formula is changed\" extends beyond the stated model. The declared position-momentum fourier convention supports only the restricted conclusion \"When the inverse transform and momentum probability measure are changed consistently.\"</p>",
   "C": "<p>Substitution exposes the algebraic error in \"Only if ℏ is set to zero.\" Evaluating the declared position-momentum Fourier convention with its units and boundary conditions produces \"When the inverse transform and momentum probability measure are changed consistently.\"</p>",
   "D": "<p>The claim \"Never; Fourier conventions alter experiments\" uses the wrong Fourier phase, measure, or observable. Keeping the convention fixed through the declared position-momentum Fourier convention gives \"When the inverse transform and momentum probability measure are changed consistently.\"</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 15,
  "why": "<p>With symmetric normalized transform amplitudes, the ordinary <i>dp</i> norm already equals the position norm. Deeper check: Check dimensions of both momentum amplitudes.</p>",
  "other": {
   "A": "<p>Substitution exposes the algebraic error in \"<i>|φ̃|<sup>2</sup>dp/(2π</i>ℏ<i>)</i> as well.\" Evaluating Parseval normalization in one convention with its units and boundary conditions produces \"<i>|φ̃(p)|<sup>2</sup>dp</i>.\"</p>",
   "B": "<p>Substitution exposes the algebraic error in \"<i>φ̃ dx</i>.\" Evaluating Parseval normalization in one convention with its units and boundary conditions produces \"<i>|φ̃(p)|<sup>2</sup>dp</i>.\"</p>",
   "D": "<p>The mechanism proposed in \"No normalization measure is possible\" does not follow from Parseval normalization in one convention: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"<i>|φ̃(p)|<sup>2</sup>dp</i>.\"</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 15,
  "why": "<p>Each copy has the same envelope but their amplitudes add with a <i>p</i>-dependent relative phase, generating cross terms. Deeper check: Relate fringe spacing to separation.</p>",
  "other": {
   "A": "<p>The mechanism proposed in \"No change is possible for any superposition\" does not follow from Fourier translation phase: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Interference fringes from their relative translation phase.\"</p>",
   "B": "<p>The mechanism proposed in \"A classical mixture fringe with no cross term\" does not follow from Fourier translation phase: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Interference fringes from their relative translation phase.\"</p>",
   "C": "<p>The statement \"A momentum delta at zero for every separation\" mishandles measure or normalization. With Fourier translation phase, the normalized and dimensionally consistent result is \"Interference fringes from their relative translation phase.\"</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 16,
  "why": "<p>Unitary kick operators act on amplitudes; their coherent superposition contains relative phase information. Deeper check: Predict the position fringes after overlap.</p>",
  "other": {
   "A": "<p>The mechanism proposed in \"One unchanged packet because probabilities cancel\" does not follow from spatial phase gradients and momentum displacement: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"A superposition of two momentum-shifted packets that can later interfere.\"</p>",
   "B": "<p>The mechanism proposed in \"A classical label selecting one kick before measurement\" does not follow from spatial phase gradients and momentum displacement: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"A superposition of two momentum-shifted packets that can later interfere.\"</p>",
   "C": "<p>The mechanism proposed in \"A state with both kicks erased by normalization\" does not follow from spatial phase gradients and momentum displacement: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"A superposition of two momentum-shifted packets that can later interfere.\"</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 16,
  "why": "<p>The reciprocal Fourier-width relation keeps the product at ℏ<i>/2</i>. Deeper check: Explain how a chirp raises the product.</p>",
  "other": {
   "B": "<p>The mechanism proposed in \"It halves\" does not follow from the Gaussian Fourier-width product: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"It doubles.\"</p>",
   "C": "<p>The mechanism proposed in \"It is unchanged\" does not follow from the Gaussian Fourier-width product: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"It doubles.\"</p>",
   "D": "<p>The absolute claim \"It becomes exactly zero\" extends beyond the stated model. The gaussian fourier-width product supports only the restricted conclusion \"It doubles.\"</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 16,
  "why": "<p>Changing variables gives <i>δ[c(x-a)]=δ(x-a)/|c|</i>. Deeper check: Approximate the delta by a normalized narrow Gaussian.</p>",
  "other": {
   "A": "<p>Substitution exposes the algebraic error in \"<i>|c|f(a)</i>.\" Evaluating delta sifting and scaling with its units and boundary conditions produces \"<i>f(a)/|c|</i>.\"</p>",
   "C": "<p>The absolute claim \"Zero for every <i>c</i>\" extends beyond the stated model. Delta sifting and scaling supports only the restricted conclusion \"<i>f(a)/|c|</i>.\"</p>",
   "D": "<p>Substitution exposes the algebraic error in \"<i>f(ca)</i> with no scale factor.\" Evaluating delta sifting and scaling with its units and boundary conditions produces \"<i>f(a)/|c|</i>.\"</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 17,
  "why": "<p>Finite apparatus resolution corresponds to overlap with a spread of position basis states. Deeper check: Compare box-normalized and delta-normalized plane waves.</p>",
  "other": {
   "A": "<p>The statement \"Square the delta until it becomes finite\" mishandles measure or normalization. With continuous-basis orthogonality, the normalized and dimensionally consistent result is \"Use a normalized wave packet or measurement kernel built from <i>g</i>, not an exact delta response.\"</p>",
   "B": "<p>The claim \"Keep an exact point but assign it a classical width\" uses the wrong Fourier phase, measure, or observable. Keeping the convention fixed through continuous-basis orthogonality gives \"Use a normalized wave packet or measurement kernel built from <i>g</i>, not an exact delta response.\"</p>",
   "D": "<p>The mechanism proposed in \"Remove position amplitudes entirely\" does not follow from continuous-basis orthogonality: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Use a normalized wave packet or measurement kernel built from <i>g</i>, not an exact delta response.\"</p>"
  }
 },
 "MCQ-38": {
  "answer": "C",
  "page": 17,
  "why": "<p>Three coordinate deltas multiply, and <i>d<sup>3</sup>r</i> supplies <i>L<sup>3</sup></i>. Deeper check: Find units in momentum space.</p>",
  "other": {
   "A": "<p>Substitution exposes the algebraic error in \"<i>L<sup>−1</sup></i>.\" Evaluating delta normalization and dimensionality with its units and boundary conditions produces \"<i>L<sup>−3</sup></i>.\"</p>",
   "B": "<p>Substitution exposes the algebraic error in \"<i>L<sup>−3/2</sup></i>.\" Evaluating delta normalization and dimensionality with its units and boundary conditions produces \"<i>L<sup>−3</sup></i>.\"</p>",
   "D": "<p>The mechanism proposed in \"Dimensionless in Cartesian coordinates\" does not follow from delta normalization and dimensionality: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"<i>L<sup>−3</sup></i>.\"</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 17,
  "why": "<p>Basis normalization and delta expressions must transform with the coordinate Jacobian so integrated probabilities stay invariant. Deeper check: Write the radial delta consistent with spherical integration.</p>",
  "other": {
   "B": "<p>The statement \"No Jacobian can appear in a probability integral\" mishandles measure or normalization. With three-dimensional completeness and measure, the normalized and dimensionally consistent result is \"<i>r<sup>2</sup>sinθ</i>.\"</p>",
   "C": "<p>The absolute claim \"<i>1/r<sup>2</sup></i> in every expression\" extends beyond the stated model. Three-dimensional completeness and measure supports only the restricted conclusion \"<i>r<sup>2</sup>sinθ</i>.\"</p>",
   "D": "<p>The mechanism proposed in \"A factor depending only on energy\" does not follow from three-dimensional completeness and measure: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"<i>r<sup>2</sup>sinθ</i>.\"</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 18,
  "why": "<p>Conditioning fixes the recorded coordinate and renormalizes the remaining joint density. Deeper check: Contrast conditional and marginal distributions.</p>",
  "other": {
   "A": "<p>The mechanism proposed in \"The original marginal regardless of correlations\" does not follow from multiparticle configuration-space probability: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"A normalized slice proportional to <i>|ψ(</i> <b><i>r</i></b><i><sub>1</sub><sup>0</sup>,</i> <b><i>r</i></b><i><sub>2</sub>)|<sup>2</sup></i>.\"</p>",
   "C": "<p>The mechanism proposed in \"A classical trajectory connecting the detections\" does not follow from multiparticle configuration-space probability: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"A normalized slice proportional to <i>|ψ(</i> <b><i>r</i></b><i><sub>1</sub><sup>0</sup>,</i> <b><i>r</i></b><i><sub>2</sub>)|<sup>2</sup></i>.\"</p>",
   "D": "<p>The statement \"A delta at the same point for every state\" mishandles measure or normalization. With multiparticle configuration-space probability, the normalized and dimensionally consistent result is \"A normalized slice proportional to <i>|ψ(</i> <b><i>r</i></b><i><sub>1</sub><sup>0</sup>,</i> <b><i>r</i></b><i><sub>2</sub>)|<sup>2</sup></i>.\"</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 18,
  "why": "<p>A coordinate-coupling phase or amplitude cannot generally be assigned to either factor separately. Deeper check: Give a separability check for a sampled amplitude table.</p>",
  "other": {
   "B": "<p>The mechanism proposed in \"The wavefunction must remain a product by definition\" does not follow from factorization versus entanglement: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"An initially factorized state can become entangled and no longer separate.\"</p>",
   "C": "<p>The claim \"Only a global phase can ever appear\" uses the wrong Fourier phase, measure, or observable. Keeping the convention fixed through factorization versus entanglement gives \"An initially factorized state can become entangled and no longer separate.\"</p>",
   "D": "<p>The mechanism proposed in \"The particles become experimentally distinguishable\" does not follow from factorization versus entanglement: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"An initially factorized state can become entangled and no longer separate.\"</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 19,
  "why": "<p>Nonlocality is represented precisely by off-diagonal kernel support; Hermiticity can still preserve norm. Deeper check: State the Hermiticity condition on <i>W</i>.</p>",
  "other": {
   "A": "<p>The statement \"It still reduces to pointwise multiplication without a delta\" mishandles measure or normalization. With Hamiltonian kernels and locality, the normalized and dimensionally consistent result is \"The evolution at <i>x</i> involves an integral over amplitudes at other <i>x'</i>.\"</p>",
   "B": "<p>The mechanism proposed in \"The kinetic term must vanish\" does not follow from Hamiltonian kernels and locality: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"The evolution at <i>x</i> involves an integral over amplitudes at other <i>x'</i>.\"</p>",
   "D": "<p>The mechanism proposed in \"Normalization is automatically lost\" does not follow from Hamiltonian kernels and locality: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"The evolution at <i>x</i> involves an integral over amplitudes at other <i>x'</i>.\"</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 19,
  "why": "<p>The plane-wave eigenvalue is a decisive sign check. Deeper check: Derive the momentum operator and square it.</p>",
  "other": {
   "B": "<p>The mechanism proposed in \"The same positive spectrum appears\" does not follow from the kinetic-energy curvature operator: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Plane-wave kinetic energies become negative and decrease without bound as <i>k<sup>2</sup></i> grows.\"</p>",
   "C": "<p>The claim \"Only global phases change\" uses the wrong Fourier phase, measure, or observable. Keeping the convention fixed through the kinetic-energy curvature operator gives \"Plane-wave kinetic energies become negative and decrease without bound as <i>k<sup>2</sup></i> grows.\"</p>",
   "D": "<p>The claim \"Momentum becomes discrete on an infinite line\" uses the wrong Fourier phase, measure, or observable. Keeping the convention fixed through the kinetic-energy curvature operator gives \"Plane-wave kinetic energies become negative and decrease without bound as <i>k<sup>2</sup></i> grows.\"</p>"
  }
 },
 "MCQ-44": {
  "answer": "D",
  "page": 19,
  "why": "<p>Global phase cancels, while energy differences drive relative phase. Deeper check: Relate a beat frequency to spectroscopy.</p>",
  "other": {
   "A": "<p>The statement \"Each component probability grows exponentially\" mishandles measure or normalization. With stationary-state time evolution, the normalized and dimensionally consistent result is \"Their relative phase, which can make interference observables oscillate at <i>(E<sub>2</sub>-E<sub>1</sub>)/</i>ℏ.\"</p>",
   "B": "<p>The mechanism proposed in \"The common energy zero creates a new beat\" does not follow from stationary-state time evolution: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Their relative phase, which can make interference observables oscillate at <i>(E<sub>2</sub>-E<sub>1</sub>)/</i>ℏ.\"</p>",
   "C": "<p>The mechanism proposed in \"No observable can ever depend on time\" does not follow from stationary-state time evolution: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Their relative phase, which can make interference observables oscillate at <i>(E<sub>2</sub>-E<sub>1</sub>)/</i>ℏ.\"</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 20,
  "why": "<p>The tail length is <i>1/κ</i>; reducing <i>V-E</i> makes the tail broader. Deeper check: Compare with <i>E&gt;V</i>.</p>",
  "other": {
   "A": "<p>The mechanism proposed in \"It shrinks to zero\" does not follow from the sign of the stationary curvature: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"It increases because the decay constant approaches zero.\"</p>",
   "C": "<p>The absolute claim \"It remains exactly fixed by normalization\" extends beyond the stated model. The sign of the stationary curvature supports only the restricted conclusion \"It increases because the decay constant approaches zero.\"</p>",
   "D": "<p>Substitution exposes the algebraic error in \"It becomes imaginary while still below <i>V</i>.\" Evaluating the sign of the stationary curvature with its units and boundary conditions produces \"It increases because the decay constant approaches zero.\"</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 20,
  "why": "<p>The kinetic energy <i>E-V</i> shrinks, so momentum and wave number shrink. Deeper check: Relate local wavelength to semiclassical motion.</p>",
  "other": {
   "B": "<p>Substitution exposes the algebraic error in \"It decreases because <i>k</i> increases.\" Evaluating allowed-region oscillation with its units and boundary conditions produces \"It increases because <i>k</i> decreases.\"</p>",
   "C": "<p>The mechanism proposed in \"It stays fixed by the energy zero\" does not follow from allowed-region oscillation: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"It increases because <i>k</i> decreases.\"</p>",
   "D": "<p>The mechanism proposed in \"Oscillation immediately becomes impossible for any raised potential\" does not follow from allowed-region oscillation: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"It increases because <i>k</i> decreases.\"</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 21,
  "why": "<p>Oscillatory asymptotic boundary conditions admit continuous wave numbers rather than two-sided decay. Deeper check: Use node counting to order bound levels.</p>",
  "other": {
   "A": "<p>The absolute claim \"All energies remain discrete by the same argument\" extends beyond the stated model. Global boundary selection of eigenvalues supports only the restricted conclusion \"A scattering continuum, possibly together with remaining bound states or resonances.\"</p>",
   "C": "<p>The statement \"Every previous bound wavefunction becomes a delta at the wall\" mishandles measure or normalization. With global boundary selection of eigenvalues, the normalized and dimensionally consistent result is \"A scattering continuum, possibly together with remaining bound states or resonances.\"</p>",
   "D": "<p>The mechanism proposed in \"Energy conservation ceases at infinity\" does not follow from global boundary selection of eigenvalues: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"A scattering continuum, possibly together with remaining bound states or resonances.\"</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 21,
  "why": "<p>Integrating across the delta retains its finite area and yields the derivative discontinuity. Deeper check: Derive the jump coefficient for strength <i>g</i>.</p>",
  "other": {
   "A": "<p>The absolute claim \"The same smooth derivative rule always holds\" extends beyond the stated model. Boundary matching from the differential equation supports only the restricted conclusion \"The wavefunction remains continuous but its derivative has a calculable jump.\"</p>",
   "B": "<p>The mechanism proposed in \"The wavefunction must become infinite\" does not follow from boundary matching from the differential equation: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"The wavefunction remains continuous but its derivative has a calculable jump.\"</p>",
   "D": "<p>The option \"No boundary condition is needed\" applies the wrong boundary or asymptotic condition. Under boundary matching from the differential equation, the sign of (E-V) and the stated matching conditions instead require \"The wavefunction remains continuous but its derivative has a calculable jump.\"</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 22,
  "why": "<p>Resonances interpolate operationally through poles or peaks with nonzero width. Deeper check: Relate resonance width to lifetime.</p>",
  "other": {
   "A": "<p>The option \"It is an exact bound state with infinite lifetime\" applies the wrong boundary or asymptotic condition. Under asymptotic normalization classes, the sign of (E-V) and the stated matching conditions instead require \"It has scattering-like outgoing behavior with a long-lived localized enhancement, not a true normalizable stationary bound state.\"</p>",
   "B": "<p>The mechanism proposed in \"It is merely an arbitrary energy-zero shift\" does not follow from asymptotic normalization classes: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"It has scattering-like outgoing behavior with a long-lived localized enhancement, not a true normalizable stationary bound state.\"</p>",
   "C": "<p>The mechanism proposed in \"It requires probabilities above one\" does not follow from asymptotic normalization classes: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"It has scattering-like outgoing behavior with a long-lived localized enhancement, not a true normalizable stationary bound state.\"</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 22,
  "why": "<p>Magnetic coupling changes canonical-versus-kinetic momentum and may act on spin. Deeper check: Name an experiment requiring spin components.</p>",
  "other": {
   "A": "<p>The option \"Keep the bare canonical-gradient operator unchanged in every gauge\" introduces or omits physics not contained in the scalar position equation. Keeping the model boundary in the domain of the scalar position equation gives \"Use gauge-covariant momentum and, when relevant, spinor components and magnetic moments.\"</p>",
   "B": "<p>The statement \"Replace probability amplitudes by classical paths\" mishandles measure or normalization. With the domain of the scalar position equation, the normalized and dimensionally consistent result is \"Use gauge-covariant momentum and, when relevant, spinor components and magnetic moments.\"</p>",
   "C": "<p>The mechanism proposed in \"Make energy complex solely because the field is present\" does not follow from the domain of the scalar position equation: it changes a quantity that the stated operation leaves fixed. Applying the actual transform, Hamiltonian, or boundary rule gives \"Use gauge-covariant momentum and, when relevant, spinor components and magnetic moments.\"</p>"
  }
 },
 "FRQ-01": {
  "page": 23,
  "why": "<p><b>(a)</b> Smooth amplitudes permit Taylor expansion; the on-site term minus twice the transfer is a common energy reference, not a kinetic observable.</p><p><b>(b)</b> The neighbor sum is <i>2C+b<sup>2</sup>C''+b<sup>4</sup>C''''/12+..</i>, so the shifted hopping term begins as <i>-Ab<sup>2</sup>C''</i>.</p><p><b>(c)</b> Matching <i>-Ab<sup>2</sup>C''</i> to <i>-</i>ℏ<i><sup>2</sup>C''/(2m)</i> gives <i>Ab<sup>2</sup>=</i>ℏ<i><sup>2</sup>/(2m)</i>, with units energy times length squared.</p><p><b>(d)</b> The correction is <i>-Ab<sup>4</sup>C''''/12</i>; it becomes important for <i>kb</i> not small and signals the return of lattice dispersion. A plane-wave substitution independently gives the lattice correction proportional to <i>k<sup>4</sup>b<sup>2</sup></i> relative to the continuum term. This shows that refining the grid at fixed physical wavelength improves the approximation, whereas increasing the wave number at fixed grid eventually exposes the full cosine band.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Continuum-limit derivation, award one point for the governing idea, one for defining the prepared state and measure, and one for the explicit assumption requested in part (a).</li><li><b>Part (b), 3 points:</b> For Continuum-limit derivation, award one point for a valid starting relation, one for the algebra or transform in part (b), and one for the resulting expression with constants defined.</li><li><b>Part (c), 3 points:</b> For Continuum-limit derivation, award one point for the numerical or qualitative prediction, one for a normalization or dimensional check, and one for connecting part (c) to an observable.</li><li><b>Part (d), 3 points:</b> For Continuum-limit derivation, award one point for isolating the changed condition, one for propagating it through the mathematics, and one for the stated diagnostic or model boundary.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent derivations for Continuum-limit derivation are acceptable when the chapter Fourier convention and boundary conditions are declared. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>For Continuum-limit derivation, do not omit the integration measure, confuse amplitude with density, or impose a boundary condition from a different physical problem.</p>"
 },
 "FRQ-02": {
  "page": 24,
  "why": "<p><b>(a)</b> Schrödinger evolution propagates a complex amplitude with a Hermitian generator; diffusion evolves a real density or concentration with a dissipative generator.</p><p><b>(b)</b> A <i>k</i> mode gains <span class=\"fl-inline\">e^{-i\\hbar k^2t/(2m)}</span> in the quantum case but <span class=\"fl-inline\">e^{-Dk^2t}</span> in diffusion.</p><p><b>(c)</b> The quantum mode preserves magnitude and total norm, whereas diffusion suppresses high-<i>k</i> structure and increases entropy under its usual boundary conditions.</p><p><b>(d)</b> Reverse-time phase evolution can refocus coherent amplitudes, while ordinary diffusion cannot reconstruct erased fine structure without external information. The distinction can also be measured through a two-path revival: complex phase evolution can undo a known unitary interval and reconstruct contrast, while a diffused density has lost high-spatial-frequency information. Merely changing the coefficient from imaginary to positive real produces unstable backward diffusion, so its sign must be audited explicitly.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Unitarity versus diffusion, award one point for the governing idea, one for defining the prepared state and measure, and one for the explicit assumption requested in part (a).</li><li><b>Part (b), 3 points:</b> For Unitarity versus diffusion, award one point for a valid starting relation, one for the algebra or transform in part (b), and one for the resulting expression with constants defined.</li><li><b>Part (c), 3 points:</b> For Unitarity versus diffusion, award one point for the numerical or qualitative prediction, one for a normalization or dimensional check, and one for connecting part (c) to an observable.</li><li><b>Part (d), 3 points:</b> For Unitarity versus diffusion, award one point for isolating the changed condition, one for propagating it through the mathematics, and one for the stated diagnostic or model boundary.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent derivations for Unitarity versus diffusion are acceptable when the chapter Fourier convention and boundary conditions are declared. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>For Unitarity versus diffusion, do not omit the integration measure, confuse amplitude with density, or impose a boundary condition from a different physical problem.</p>"
 },
 "FRQ-03": {
  "page": 24,
  "why": "<p><b>(a)</b> The probability in cell <i>n</i> is <i>|C<sub>n</sub>|<sup>2</sup> ≈ |ψ(x<sub>n</sub>)|<sup>2</sup>b</i>, so <i>C<sub>n</sub> ≈ √(b) ψ(x<sub>n</sub>)</i>.</p><p><b>(b)</b> Then <i>Σ<sub>n</sub>|C<sub>n</sub>|<sup>2</sup> ≈ Σ<sub>n</sub>|ψ(x<sub>n</sub>)|<sup>2</sup>b→∫|ψ|<sup>2</sup>dx=1</i>.</p><p><b>(c)</b> Because the integral is dimensionless, <i>ψ</i> has units <i>L<sup>−1/2</sup></i> and <i>|ψ|<sup>2</sup></i> is an inverse-length density.</p><p><b>(d)</b> A regular density integrated over a shrinking interval tends to zero even though its local value can be finite or numerically larger than one. For a finite interval of length <i>L</i>, roughly <i>L/b</i> cells contribute. The <i>√(b)</i> scaling makes the typical cell probability proportional to <i>b</i>, so the growing number of cells and shrinking probability per cell cancel. This is a direct finite-grid check of the continuum normalization.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Discrete-to-continuous normalization, award one point for the governing idea, one for defining the prepared state and measure, and one for the explicit assumption requested in part (a).</li><li><b>Part (b), 3 points:</b> For Discrete-to-continuous normalization, award one point for a valid starting relation, one for the algebra or transform in part (b), and one for the resulting expression with constants defined.</li><li><b>Part (c), 3 points:</b> For Discrete-to-continuous normalization, award one point for the numerical or qualitative prediction, one for a normalization or dimensional check, and one for connecting part (c) to an observable.</li><li><b>Part (d), 3 points:</b> For Discrete-to-continuous normalization, award one point for isolating the changed condition, one for propagating it through the mathematics, and one for the stated diagnostic or model boundary.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent derivations for Discrete-to-continuous normalization are acceptable when the chapter Fourier convention and boundary conditions are declared. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>For Discrete-to-continuous normalization, do not omit the integration measure, confuse amplitude with density, or impose a boundary condition from a different physical problem.</p>"
 },
 "FRQ-04": {
  "page": 25,
  "why": "<p><b>(a)</b> For a normalized packet, the probability density is <span class=\"fl-inline\">\\rho(x)=|\\psi(x)|^2</span>. A bin <span class=\"fl-inline\">B_j</span> records any arrival in its interval, so its probability is</p><span class=\"fl-display\">P_j=\\int_{B_j}|\\psi(x)|^2\\,dx.</span><p><b>(b)</b> Taylor-expand around the bin center <span class=\"fl-inline\">x_j</span>. The linear term integrates to zero across a symmetric interval of width <span class=\"fl-inline\">\\Delta x_j</span>. For smooth density,</p><span class=\"fl-display\">P_j\\simeq \\rho(x_j)\\Delta x_j+\\frac{\\rho''(x_j)}{24}(\\Delta x_j)^3.</span><p>The first term alone is the midpoint rule. The leading absolute error depends on curvature and the cube of the bin width.</p><p><b>(c)</b> For complete coverage <span class=\"fl-inline\">\\sum_j P_j=1</span>. With <span class=\"fl-inline\">N</span> independent detections expect <span class=\"fl-inline\">NP_j</span> counts and marginal standard deviation <span class=\"fl-inline\">\\sqrt{NP_j(1-P_j)}</span>. Compare counts using the actual widths. To plot a density divide each observed count by <span class=\"fl-inline\">N\\Delta x_j</span>.</p><p><b>(d)</b> Halving each bin width approximately halves its expected count in a smooth region and reduces the leading midpoint error by a factor of eight per bin. Relative counting noise grows by about <span class=\"fl-inline\">\\sqrt2</span> for small probabilities. Summing the two new bin probabilities recovers the original probability exactly. Near sharp features include the detector response before integrating.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Position histogram, award one point for the governing idea, one for defining the prepared state and measure, and one for the explicit assumption requested in part (a).</li><li><b>Part (b), 3 points:</b> For Position histogram, award one point for a valid starting relation, one for the algebra or transform in part (b), and one for the resulting expression with constants defined.</li><li><b>Part (c), 3 points:</b> For Position histogram, award one point for the numerical or qualitative prediction, one for a normalization or dimensional check, and one for connecting part (c) to an observable.</li><li><b>Part (d), 3 points:</b> For Position histogram, award one point for isolating the changed condition, one for propagating it through the mathematics, and one for the stated diagnostic or model boundary.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent derivations for Position histogram are acceptable when the chapter Fourier convention and boundary conditions are declared. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>For Position histogram, do not omit the integration measure, confuse amplitude with density, or impose a boundary condition from a different physical problem.</p>"
 },
 "FRQ-05": {
  "page": 26,
  "why": "<p><b>(a)</b> Evenness gives <i>1=2|K|<sup>2</sup>∫<sub>0</sub><sup>∞</sup> e<sup>−2x/a</sup>dx=|K|<sup>2</sup>a</i>, so <i>|K|=a<sup>−1/2</sup></i>.</p><p><b>(b)</b> The two tails give <i>P=2|K|<sup>2</sup>∫<sub>a</sub><sup>∞</sup> e<sup>−2x/a</sup>dx=e<sup>−2</sup></i>.</p><p><b>(c)</b> The amplitude has units <i>L<sup>−1/2</sup></i>; it is continuous at zero but its first derivative has a cusp.</p><p><b>(d)</b> The cusp supplies higher spatial frequencies, so its momentum distribution has a slower algebraic tail than the transform of a smooth Gaussian. The cusp can be diagnosed by integrating the stationary equation across the origin: a derivative discontinuity requires a singular source if this packet is an exact eigenstate. As a prepared packet no such eigenvalue claim is needed, but the cusp still predicts a slower Fourier tail than an analytic Gaussian.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Exponential packet, award one point for the governing idea, one for defining the prepared state and measure, and one for the explicit assumption requested in part (a).</li><li><b>Part (b), 3 points:</b> For Exponential packet, award one point for a valid starting relation, one for the algebra or transform in part (b), and one for the resulting expression with constants defined.</li><li><b>Part (c), 3 points:</b> For Exponential packet, award one point for the numerical or qualitative prediction, one for a normalization or dimensional check, and one for connecting part (c) to an observable.</li><li><b>Part (d), 3 points:</b> For Exponential packet, award one point for isolating the changed condition, one for propagating it through the mathematics, and one for the stated diagnostic or model boundary.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent derivations for Exponential packet are acceptable when the chapter Fourier convention and boundary conditions are declared. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>For Exponential packet, do not omit the integration measure, confuse amplitude with density, or impose a boundary condition from a different physical problem.</p>"
 },
 "FRQ-06": {
  "page": 27,
  "why": "<p><b>(a)</b> This chapter uses <i>φ(p)=∫ </i><span class=\"fl-inline\">e^{-ipx/\\hbar}</span><i>ψ(x)dx</i> and ⟨ <i>p|x</i>⟩<i>=</i><span class=\"fl-inline\">e^{-ipx/\\hbar}</span>.</p><p><b>(b)</b> Completeness is <i>∫|p</i>⟩⟨ <i>p|dp/(2π</i>ℏ<i>)=I</i>, so <i>ψ(x)=∫ </i><span class=\"fl-inline\">e^{ipx/\\hbar}</span><i>φ(p)dp/(2π</i>ℏ<i>)</i>.</p><p><b>(c)</b> Substituting both transforms and using <i>∫ </i><span class=\"fl-inline\">e^{ip(x-x')/\\hbar}</span><i>dp/(2π</i>ℏ<i>)=δ(x-x')</i> proves equal norms.</p><p><b>(d)</b> Define <i>φ̃=φ/√(2π</i>ℏ<i>)</i>; then both transform kernels receive reciprocal square-root factors and probability becomes <i>|φ̃|<sup>2</sup>dp</i>. A dimensional check reinforces Parseval: in the asymmetric convention <i>φ</i> has units of <i>ψ</i> times length, and the factor <i>dp/(2π</i>ℏ<i>)</i> restores a dimensionless norm. If only one prefactor is moved, this units check and reconstruction of <i>ψ</i> both fail.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Fourier convention audit, award one point for the governing idea, one for defining the prepared state and measure, and one for the explicit assumption requested in part (a).</li><li><b>Part (b), 3 points:</b> For Fourier convention audit, award one point for a valid starting relation, one for the algebra or transform in part (b), and one for the resulting expression with constants defined.</li><li><b>Part (c), 3 points:</b> For Fourier convention audit, award one point for the numerical or qualitative prediction, one for a normalization or dimensional check, and one for connecting part (c) to an observable.</li><li><b>Part (d), 3 points:</b> For Fourier convention audit, award one point for isolating the changed condition, one for propagating it through the mathematics, and one for the stated diagnostic or model boundary.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent derivations for Fourier convention audit are acceptable when the chapter Fourier convention and boundary conditions are declared. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>For Fourier convention audit, do not omit the integration measure, confuse amplitude with density, or impose a boundary condition from a different physical problem.</p>"
 },
 "FRQ-07": {
  "page": 28,
  "why": "<p><b>(a)</b> A displacement by <span class=\"fl-inline\">x_0</span> toward positive <span class=\"fl-inline\">x</span> sends a peak originally at zero to <span class=\"fl-inline\">x_0</span>. Thus <span class=\"fl-inline\">\\psi_{x_0}(x)=\\psi(x-x_0)</span>. A shift of the integration variable leaves its norm unchanged.</p><p><b>(b)</b> Use the Fourier kernel <span class=\"fl-inline\">e^{-ipx/\\hbar}</span> and substitute <span class=\"fl-inline\">u=x-x_0</span>. The shifted kernel contributes a common factor at fixed momentum.</p><span class=\"fl-display\">\\begin{aligned}\\phi_{x_0}(p)&amp;=\\frac{\\int e^{-ip(u+x_0)/\\hbar}\\psi(u)\\,du}{\\sqrt{2\\pi\\hbar}}\\\\&amp;=e^{-ipx_0/\\hbar}\\phi(p).\\end{aligned}</span><p><b>(c)</b> Since the new factor has unit modulus, the momentum density <span class=\"fl-inline\">|\\phi(p)|^2</span> is unchanged. A detector measuring only momentum cannot locate a single displaced packet.</p><p><b>(d)</b> Two coherent copies separated by <span class=\"fl-inline\">d</span> give a momentum amplitude proportional to <span class=\"fl-inline\">\\phi(p)(1+e^{-ipd/\\hbar})</span> for equal amplitudes and zero initial relative phase. Squaring yields the modulation <span class=\"fl-inline\">2+2\\cos(pd/\\hbar)</span>. Fringe spacing is <span class=\"fl-inline\">2\\pi\\hbar/d</span>. Doubling separation halves that spacing. Translating both copies together leaves it unchanged.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Translation and momentum phase, award one point for the governing idea, one for defining the prepared state and measure, and one for the explicit assumption requested in part (a).</li><li><b>Part (b), 3 points:</b> For Translation and momentum phase, award one point for a valid starting relation, one for the algebra or transform in part (b), and one for the resulting expression with constants defined.</li><li><b>Part (c), 3 points:</b> For Translation and momentum phase, award one point for the numerical or qualitative prediction, one for a normalization or dimensional check, and one for connecting part (c) to an observable.</li><li><b>Part (d), 3 points:</b> For Translation and momentum phase, award one point for isolating the changed condition, one for propagating it through the mathematics, and one for the stated diagnostic or model boundary.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent derivations for Translation and momentum phase are acceptable when the chapter Fourier convention and boundary conditions are declared. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>For Translation and momentum phase, do not omit the integration measure, confuse amplitude with density, or impose a boundary condition from a different physical problem.</p>"
 },
 "FRQ-08": {
  "page": 29,
  "why": "<p><b>(a)</b> The impulse operator multiplies the state by <span class=\"fl-inline\">e^{ip_0 x/\\hbar}</span>, a unit-modulus spatial phase.</p><p><b>(b)</b> The Fourier exponent becomes <i>-i(p-p<sub>0</sub>)x/</i>ℏ, so <i>φ<sub>new</sub>(p)=φ(p-p<sub>0</sub>)</i>.</p><p><b>(c)</b> The distribution translates without changing area; its mean increases by <i>p<sub>0</sub></i>, and its variance is unchanged.</p><p><b>(d)</b> A coherent pair retains cross terms that can form position or momentum interference after evolution, whereas a mixture adds the two shifted probabilities. The inverse operation with <i>-p<sub>0</sub></i> restores the original amplitude, verifying unitarity. Free propagation can convert the relative phase of two opposite kicks into spatial fringes; phase randomization removes the cross term but leaves the two shifted momentum envelopes as an incoherent sum.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Momentum kick, award one point for the governing idea, one for defining the prepared state and measure, and one for the explicit assumption requested in part (a).</li><li><b>Part (b), 3 points:</b> For Momentum kick, award one point for a valid starting relation, one for the algebra or transform in part (b), and one for the resulting expression with constants defined.</li><li><b>Part (c), 3 points:</b> For Momentum kick, award one point for the numerical or qualitative prediction, one for a normalization or dimensional check, and one for connecting part (c) to an observable.</li><li><b>Part (d), 3 points:</b> For Momentum kick, award one point for isolating the changed condition, one for propagating it through the mathematics, and one for the stated diagnostic or model boundary.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent derivations for Momentum kick are acceptable when the chapter Fourier convention and boundary conditions are declared. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>For Momentum kick, do not omit the integration measure, confuse amplitude with density, or impose a boundary condition from a different physical problem.</p>"
 },
 "FRQ-09": {
  "page": 29,
  "why": "<p><b>(a)</b> For <i>ψ=K </i><span class=\"fl-inline\">e^{-x^2/(4\\sigma^2)}</span>, the Gaussian integral gives <i>K=(2πσ<sup>2</sup>)<sup>−1/4</sup></i> up to phase.</p><p><b>(b)</b> Completing the square in the Fourier integral gives a momentum density with <i>Δ p=</i>ℏ<i>/(2σ)</i>.</p><p><b>(c)</b> Thus <i>Δ xΔ p=σ</i>ℏ<i>/(2σ)=</i>ℏ<i>/2</i>, independent of transform-prefactor placement.</p><p><b>(d)</b> A factor <span class=\"fl-inline\">e^{ip_0 x/\\hbar}</span> shifts the mean momentum to <i>p<sub>0</sub></i> while leaving both widths and their product unchanged. The quoted minimum product assumes no quadratic position-dependent phase. Adding a chirp leaves the instantaneous position density unchanged but correlates position and momentum, increasing <i>Δ p</i> above ℏ<i>/(2σ)</i>. Thus equality is a property of the full complex amplitude, not of a Gaussian-looking density alone.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Gaussian transform, award one point for the governing idea, one for defining the prepared state and measure, and one for the explicit assumption requested in part (a).</li><li><b>Part (b), 3 points:</b> For Gaussian transform, award one point for a valid starting relation, one for the algebra or transform in part (b), and one for the resulting expression with constants defined.</li><li><b>Part (c), 3 points:</b> For Gaussian transform, award one point for the numerical or qualitative prediction, one for a normalization or dimensional check, and one for connecting part (c) to an observable.</li><li><b>Part (d), 3 points:</b> For Gaussian transform, award one point for isolating the changed condition, one for propagating it through the mathematics, and one for the stated diagnostic or model boundary.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent derivations for Gaussian transform are acceptable when the chapter Fourier convention and boundary conditions are declared. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>For Gaussian transform, do not omit the integration measure, confuse amplitude with density, or impose a boundary condition from a different physical problem.</p>"
 },
 "FRQ-10": {
  "page": 30,
  "why": "<p><b>(a)</b> The family approaches <i>δ(x-a)</i> in distribution, meaning convergence is tested only after integration.</p><p><b>(b)</b> For smooth <i>f</i>, the narrowing weighted average tends to <i>f(a)</i>, which is the sifting property.</p><p><b>(c)</b> Every approximant has unit area; its height grows as inverse width, consistent with delta units <i>L<sup>−1</sup></i>.</p><p><b>(d)</b> The squared family has an integral that diverges as width shrinks, so <i>δ<sup>2</sup></i> has no automatic distributional meaning without a regulator. Different normalized peak shapes approach the same delta if their width shrinks, area stays one, and distant weight vanishes. Their pointwise heights and squared integrals need not agree. This demonstrates why distributional convergence is tested only under integration rather than by assigning a limiting value at the peak.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Delta sequence, award one point for the governing idea, one for defining the prepared state and measure, and one for the explicit assumption requested in part (a).</li><li><b>Part (b), 3 points:</b> For Delta sequence, award one point for a valid starting relation, one for the algebra or transform in part (b), and one for the resulting expression with constants defined.</li><li><b>Part (c), 3 points:</b> For Delta sequence, award one point for the numerical or qualitative prediction, one for a normalization or dimensional check, and one for connecting part (c) to an observable.</li><li><b>Part (d), 3 points:</b> For Delta sequence, award one point for isolating the changed condition, one for propagating it through the mathematics, and one for the stated diagnostic or model boundary.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent derivations for Delta sequence are acceptable when the chapter Fourier convention and boundary conditions are declared. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>For Delta sequence, do not omit the integration measure, confuse amplitude with density, or impose a boundary condition from a different physical problem.</p>"
 },
 "FRQ-11": {
  "page": 31,
  "why": "<p><b>(a)</b> The identity is <i>∫|x</i>⟩⟨ <i>x|dx=I</i>, giving <i>|ψ</i>⟩<i>=∫|x</i>⟩<i>ψ(x)dx</i>.</p><p><b>(b)</b> Taking ⟨ <i>x'|</i> yields <i>∫δ(x'-x)ψ(x)dx=ψ(x')</i>.</p><p><b>(c)</b> The exact kets are generalized basis elements whose overlaps are distributions; they are not ordinary unit-norm prepared packets.</p><p><b>(d)</b> A resolution function defines a normalized superposition or positive measurement kernel over nearby <i>|x</i>⟩, producing finite probabilities for detector bins. Applying the identity twice changes nothing, which can be checked by two delta integrations. With finite resolution the corresponding measurement operators must sum to the identity over all outcomes; otherwise missing acceptance, rather than quantum normalization, accounts for a deficit in observed probabilities.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Position-basis completeness, award one point for the governing idea, one for defining the prepared state and measure, and one for the explicit assumption requested in part (a).</li><li><b>Part (b), 3 points:</b> For Position-basis completeness, award one point for a valid starting relation, one for the algebra or transform in part (b), and one for the resulting expression with constants defined.</li><li><b>Part (c), 3 points:</b> For Position-basis completeness, award one point for the numerical or qualitative prediction, one for a normalization or dimensional check, and one for connecting part (c) to an observable.</li><li><b>Part (d), 3 points:</b> For Position-basis completeness, award one point for isolating the changed condition, one for propagating it through the mathematics, and one for the stated diagnostic or model boundary.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent derivations for Position-basis completeness are acceptable when the chapter Fourier convention and boundary conditions are declared. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>For Position-basis completeness, do not omit the integration measure, confuse amplitude with density, or impose a boundary condition from a different physical problem.</p>"
 },
 "FRQ-12": {
  "page": 32,
  "why": "<p><b>(a)</b> The overlap is <i>δ<sup>3</sup>(</i> <b><i>r</i></b> <i>-</i> <b><i>r</i></b> <i>')=δ(x-x')δ(y-y')δ(z-z')</i>.</p><p><b>(b)</b> Integration with <i>d<sup>3</sup>r</i> sets all three coordinates and returns <i>f(</i> <b><i>r</i></b> <i>')</i>.</p><p><b>(c)</b> The delta has units <i>L<sup>−3</sup></i>; a normalized three-dimensional wavefunction has units <i>L<sup>−3/2</sup></i>.</p><p><b>(d)</b> In spherical coordinates the measure <i>r<sup>2</sup>sinθ dr dθ dφ</i> requires corresponding Jacobian factors in coordinate delta expressions. In spherical variables the radial delta is paired with the <i>r<sup>2</sup></i> measure and angular deltas with <i>sinθ</i>. Writing a Cartesian product delta unchanged beside the spherical measure double-counts or omits a Jacobian. Testing the expression on an arbitrary smooth function fixes the correct factors unambiguously.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Three-dimensional delta, award one point for the governing idea, one for defining the prepared state and measure, and one for the explicit assumption requested in part (a).</li><li><b>Part (b), 3 points:</b> For Three-dimensional delta, award one point for a valid starting relation, one for the algebra or transform in part (b), and one for the resulting expression with constants defined.</li><li><b>Part (c), 3 points:</b> For Three-dimensional delta, award one point for the numerical or qualitative prediction, one for a normalization or dimensional check, and one for connecting part (c) to an observable.</li><li><b>Part (d), 3 points:</b> For Three-dimensional delta, award one point for isolating the changed condition, one for propagating it through the mathematics, and one for the stated diagnostic or model boundary.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent derivations for Three-dimensional delta are acceptable when the chapter Fourier convention and boundary conditions are declared. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>For Three-dimensional delta, do not omit the integration measure, confuse amplitude with density, or impose a boundary condition from a different physical problem.</p>"
 },
 "FRQ-13": {
  "page": 33,
  "why": "<p><b>(a)</b> The joint probability is <i>|ψ(x<sub>1</sub>,x<sub>2</sub>)|<sup>2</sup>dx<sub>1</sub>dx<sub>2</sub></i>; integrating over <i>x<sub>2</sub></i> yields the first marginal and vice versa.</p><p><b>(b)</b> A product state has all amplitude-table rows proportional, or equivalently a rank-one coefficient matrix in chosen discrete bases; generic correlated states fail this.</p><p><b>(c)</b> Conditioning on outcome <i>x<sub>1</sub><sup>0</sup></i> gives a distribution proportional to <i>|ψ(x<sub>1</sub><sup>0</sup>,x<sub>2</sub>)|<sup>2</sup></i>, normalized over <i>x<sub>2</sub></i>.</p><p><b>(d)</b> The unconditional distant marginal is obtained by summing all local outcomes and cannot be changed merely by choosing how to sort them; correlations alone do not provide controllable signalling. Conditioning and signalling are separated by summation. Sorting joint records after one outcome changes the conditional subset, but summing over every local outcome recovers the same distant marginal. A sampled coefficient matrix with rank greater than one provides a basis-independent obstruction to writing the pure state as one product.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Entangled configuration-space state, award one point for the governing idea, one for defining the prepared state and measure, and one for the explicit assumption requested in part (a).</li><li><b>Part (b), 3 points:</b> For Entangled configuration-space state, award one point for a valid starting relation, one for the algebra or transform in part (b), and one for the resulting expression with constants defined.</li><li><b>Part (c), 3 points:</b> For Entangled configuration-space state, award one point for the numerical or qualitative prediction, one for a normalization or dimensional check, and one for connecting part (c) to an observable.</li><li><b>Part (d), 3 points:</b> For Entangled configuration-space state, award one point for isolating the changed condition, one for propagating it through the mathematics, and one for the stated diagnostic or model boundary.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent derivations for Entangled configuration-space state are acceptable when the chapter Fourier convention and boundary conditions are declared. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>For Entangled configuration-space state, do not omit the integration measure, confuse amplitude with density, or impose a boundary condition from a different physical problem.</p>"
 },
 "FRQ-14": {
  "page": 34,
  "why": "<p><b>(a)</b> The local potential has <i>V(x,x')=V(x)δ(x-x')</i>.</p><p><b>(b)</b> Integrating <i>V(x)δ(x-x')ψ(x')</i> over <i>x'</i> yields <i>V(x)ψ(x)</i>.</p><p><b>(c)</b> Together with <i>-</i>ℏ<i><sup>2</sup>∂<sub>x</sub><sup>2</sup>/(2m)</i>, this gives the standard local Schrödinger equation and a Hermitian generator under suitable boundaries.</p><p><b>(d)</b> A nonlocal kernel retains an integral over <i>x'</i>; it can still be Hermitian if <i>W(x,x')=W<sup>*</sup>(x',x)</i>. Hermiticity requires <i>W(x,x')=W<sup>*</sup>(x',x)</i>, so nonlocality does not automatically imply loss of probability. A delta-supported kernel is local because it samples only <i>x'=x</i>; derivatives of a delta can represent local differential operators and must be handled by integration by parts with boundary terms checked.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Local Hamiltonian kernel, award one point for the governing idea, one for defining the prepared state and measure, and one for the explicit assumption requested in part (a).</li><li><b>Part (b), 3 points:</b> For Local Hamiltonian kernel, award one point for a valid starting relation, one for the algebra or transform in part (b), and one for the resulting expression with constants defined.</li><li><b>Part (c), 3 points:</b> For Local Hamiltonian kernel, award one point for the numerical or qualitative prediction, one for a normalization or dimensional check, and one for connecting part (c) to an observable.</li><li><b>Part (d), 3 points:</b> For Local Hamiltonian kernel, award one point for isolating the changed condition, one for propagating it through the mathematics, and one for the stated diagnostic or model boundary.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent derivations for Local Hamiltonian kernel are acceptable when the chapter Fourier convention and boundary conditions are declared. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>For Local Hamiltonian kernel, do not omit the integration measure, confuse amplitude with density, or impose a boundary condition from a different physical problem.</p>"
 },
 "FRQ-15": {
  "page": 34,
  "why": "<p><b>(a)</b> The Hamiltonian contains <i>-</i>ℏ<i><sup>2</sup></i> ∇ <i><sub>1</sub><sup>2</sup>/(2m<sub>1</sub>)-</i>ℏ<i><sup>2</sup></i> ∇ <i><sub>2</sub><sup>2</sup>/(2m<sub>2</sub>)+U(</i> <b><i>r</i></b><i><sub>1</sub>-</i> <b><i>r</i></b><i><sub>2</sub>)</i> acting on one joint amplitude.</p><p><b>(b)</b> The interaction couples both coordinates, so applying it to a product generally creates dependence that cannot be assigned to either factor alone.</p><p><b>(c)</b> Translation invariance permits separation into center-of-mass free motion and a relative-coordinate problem with reduced mass.</p><p><b>(d)</b> The relative wavefunction predicts separation statistics and conditional positions; a bound relative state can coexist with a delocalized center of mass. For an interaction depending only on separation, total momentum is conserved and the center coordinate separates. The relative equation contains the reduced mass <i>μ=m<sub>1</sub>m<sub>2</sub>/(m<sub>1</sub>+m<sub>2</sub>)</i>. This supplies independent checks on translation symmetry, the equal-mass limit, and the predicted distribution of particle separation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Two-particle Schrödinger equation, award one point for the governing idea, one for defining the prepared state and measure, and one for the explicit assumption requested in part (a).</li><li><b>Part (b), 3 points:</b> For Two-particle Schrödinger equation, award one point for a valid starting relation, one for the algebra or transform in part (b), and one for the resulting expression with constants defined.</li><li><b>Part (c), 3 points:</b> For Two-particle Schrödinger equation, award one point for the numerical or qualitative prediction, one for a normalization or dimensional check, and one for connecting part (c) to an observable.</li><li><b>Part (d), 3 points:</b> For Two-particle Schrödinger equation, award one point for isolating the changed condition, one for propagating it through the mathematics, and one for the stated diagnostic or model boundary.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent derivations for Two-particle Schrödinger equation are acceptable when the chapter Fourier convention and boundary conditions are declared. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>For Two-particle Schrödinger equation, do not omit the integration measure, confuse amplitude with density, or impose a boundary condition from a different physical problem.</p>"
 },
 "FRQ-16": {
  "page": 35,
  "why": "<p><b>(a)</b> Assume <i>ψ(x,t)=a(x)T(t)</i>; separation gives <i>T=</i><span class=\"fl-inline\">e^{-iEt/\\hbar}</span>.</p><p><b>(b)</b> The spatial factor obeys <i>-</i>ℏ<i><sup>2</sup>a''/(2m)+Va=Ea</i>, or <i>a''=2m(V-E)a/</i>ℏ<i><sup>2</sup></i>.</p><p><b>(c)</b> One energy has stationary density, but a coherent two-energy superposition carries a relative phase oscillating at the energy difference divided by ℏ.</p><p><b>(d)</b> Adding a constant to both <i>V</i> and <i>E</i> changes only the common time phase; densities, wave numbers, and transition frequencies remain. A global shift <i>V→ V+V<sub>0</sub></i>, <i>E→ E+V<sub>0</sub></i> leaves the spatial equation unchanged and adds only a common time phase. By contrast, changing <i>V-E</i> in one region alters its wave number or decay length and therefore changes matching and measurable interference.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Stationary separation, award one point for the governing idea, one for defining the prepared state and measure, and one for the explicit assumption requested in part (a).</li><li><b>Part (b), 3 points:</b> For Stationary separation, award one point for a valid starting relation, one for the algebra or transform in part (b), and one for the resulting expression with constants defined.</li><li><b>Part (c), 3 points:</b> For Stationary separation, award one point for the numerical or qualitative prediction, one for a normalization or dimensional check, and one for connecting part (c) to an observable.</li><li><b>Part (d), 3 points:</b> For Stationary separation, award one point for isolating the changed condition, one for propagating it through the mathematics, and one for the stated diagnostic or model boundary.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent derivations for Stationary separation are acceptable when the chapter Fourier convention and boundary conditions are declared. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>For Stationary separation, do not omit the integration measure, confuse amplitude with density, or impose a boundary condition from a different physical problem.</p>"
 },
 "FRQ-17": {
  "page": 36,
  "why": "<p><b>(a)</b> Outside the barrier the state is oscillatory; inside it is a combination of growing and decaying exponentials matched at both interfaces.</p><p><b>(b)</b> The decay scale is <i>κ=√(2m(V<sub>0</sub>-E))/</i>ℏ.</p><p><b>(c)</b> The finite evanescent amplitude reaches the second interface and couples to an outgoing wave, so transmission is small but not zero.</p><p><b>(d)</b> For large <i>κ L</i>, transmission falls approximately exponentially like <i>e<sup>−2κ L</sup></i>, apart from interface prefactors. Probability-current conservation provides the decisive check: the incoming flux must equal reflected plus transmitted flux. The growing exponential inside a finite barrier cannot simply be discarded, because both interface conditions determine its coefficient; only in a semi-infinite forbidden region is an asymptotically growing branch excluded outright.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Finite barrier, award one point for the governing idea, one for defining the prepared state and measure, and one for the explicit assumption requested in part (a).</li><li><b>Part (b), 3 points:</b> For Finite barrier, award one point for a valid starting relation, one for the algebra or transform in part (b), and one for the resulting expression with constants defined.</li><li><b>Part (c), 3 points:</b> For Finite barrier, award one point for the numerical or qualitative prediction, one for a normalization or dimensional check, and one for connecting part (c) to an observable.</li><li><b>Part (d), 3 points:</b> For Finite barrier, award one point for isolating the changed condition, one for propagating it through the mathematics, and one for the stated diagnostic or model boundary.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent derivations for Finite barrier are acceptable when the chapter Fourier convention and boundary conditions are declared. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>For Finite barrier, do not omit the integration measure, confuse amplitude with density, or impose a boundary condition from a different physical problem.</p>"
 },
 "FRQ-18": {
  "page": 37,
  "why": "<p><b>(a)</b> Inside, <i>E&gt;V</i> gives sine or cosine solutions; outside, bound <i>E</i> below the asymptote gives decaying exponentials.</p><p><b>(b)</b> Even states have zero derivative at the center and odd states have zero amplitude there, reducing the calculation to one half-line.</p><p><b>(c)</b> Continuity of the function and derivative at the edge produces transcendental conditions satisfied only at isolated energies.</p><p><b>(d)</b> As depth or width decreases, levels rise and can merge into the continuum; the highest, most weakly bound state disappears first. Node counting orders the accepted levels and guards against duplicate numerical roots. Near threshold the outer decay length becomes large, making the highest state most sensitive to extending the computational domain. When that root reaches the continuum edge, its unit-normalized bound-state description ceases to apply.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Finite-well quantization, award one point for the governing idea, one for defining the prepared state and measure, and one for the explicit assumption requested in part (a).</li><li><b>Part (b), 3 points:</b> For Finite-well quantization, award one point for a valid starting relation, one for the algebra or transform in part (b), and one for the resulting expression with constants defined.</li><li><b>Part (c), 3 points:</b> For Finite-well quantization, award one point for the numerical or qualitative prediction, one for a normalization or dimensional check, and one for connecting part (c) to an observable.</li><li><b>Part (d), 3 points:</b> For Finite-well quantization, award one point for isolating the changed condition, one for propagating it through the mathematics, and one for the stated diagnostic or model boundary.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent derivations for Finite-well quantization are acceptable when the chapter Fourier convention and boundary conditions are declared. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>For Finite-well quantization, do not omit the integration measure, confuse amplitude with density, or impose a boundary condition from a different physical problem.</p>"
 },
 "FRQ-19": {
  "page": 38,
  "why": "<p><b>(a)</b> At the symmetry point, even solutions use <i>a(0)=1,a'(0)=0</i>, and odd solutions use the opposite pattern up to scale.</p><p><b>(b)</b> Integrate outward for trial energies and monitor the coefficient of the growing asymptotic branch; its sign changes can bracket eigenvalues.</p><p><b>(c)</b> Refine step size and domain, normalize the accepted state, compare node count, and verify residuals in the differential equation.</p><p><b>(d)</b> A near miss may look decaying over a short domain but eventually grows; stability under extending the boundary is the decisive test. A trustworthy eigenvalue is stable when the step is reduced and the endpoint moved outward, and its residual <i>Ha-Ea</i> remains small throughout the domain. Rescaling the trial solution is harmless because the equation is linear; changing the ratio of growing and decaying asymptotic components is not.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Numerical shooting, award one point for the governing idea, one for defining the prepared state and measure, and one for the explicit assumption requested in part (a).</li><li><b>Part (b), 3 points:</b> For Numerical shooting, award one point for a valid starting relation, one for the algebra or transform in part (b), and one for the resulting expression with constants defined.</li><li><b>Part (c), 3 points:</b> For Numerical shooting, award one point for the numerical or qualitative prediction, one for a normalization or dimensional check, and one for connecting part (c) to an observable.</li><li><b>Part (d), 3 points:</b> For Numerical shooting, award one point for isolating the changed condition, one for propagating it through the mathematics, and one for the stated diagnostic or model boundary.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent derivations for Numerical shooting are acceptable when the chapter Fourier convention and boundary conditions are declared. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>For Numerical shooting, do not omit the integration measure, confuse amplitude with density, or impose a boundary condition from a different physical problem.</p>"
 },
 "FRQ-20": {
  "page": 39,
  "why": "<p><b>(a)</b> Below the asymptote, acceptable two-sided decay can produce discrete normalizable bound states; above it, oscillatory asymptotes allow continuous energy.</p><p><b>(b)</b> Bound states have unit integral norm, while scattering states use delta or flux normalization because plane waves are not square integrable.</p><p><b>(c)</b> Reflection and transmission probabilities compare probability currents, including velocity factors when asymptotic wave numbers differ.</p><p><b>(d)</b> A resonance is a temporary localized enhancement embedded in scattering, seen as a finite-width energy feature rather than a true normalizable stationary level. For unequal asymptotic wave numbers, transmission is not simply the squared transmitted amplitude; the velocity or current ratio is essential. Resonance width supplies a lifetime scale through <i>τ~</i>ℏ<i>/Γ</i>, while a true bound state corresponds to a real discrete energy and square-integrable two-sided decay.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Bound versus scattering spectrum, award one point for the governing idea, one for defining the prepared state and measure, and one for the explicit assumption requested in part (a).</li><li><b>Part (b), 3 points:</b> For Bound versus scattering spectrum, award one point for a valid starting relation, one for the algebra or transform in part (b), and one for the resulting expression with constants defined.</li><li><b>Part (c), 3 points:</b> For Bound versus scattering spectrum, award one point for the numerical or qualitative prediction, one for a normalization or dimensional check, and one for connecting part (c) to an observable.</li><li><b>Part (d), 3 points:</b> For Bound versus scattering spectrum, award one point for isolating the changed condition, one for propagating it through the mathematics, and one for the stated diagnostic or model boundary.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent derivations for Bound versus scattering spectrum are acceptable when the chapter Fourier convention and boundary conditions are declared. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>For Bound versus scattering spectrum, do not omit the integration measure, confuse amplitude with density, or impose a boundary condition from a different physical problem.</p>"
 }
});
