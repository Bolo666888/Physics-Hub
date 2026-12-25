Feynman.add('1-38', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 3,
  "why": "<p>Write the original amplitude as <span class=\"fl-inline\">\\psi=Ae^{i\\phi}</span>. Its phase cancels in <span class=\"fl-inline\">\\psi^*\\psi</span>. Doubling the amplitude before any overall renormalization gives</p><span class=\"fl-display\">|2\\psi|^2=(2\\psi)^*(2\\psi)=4A^2.</span>",
  "other": {
   "A": "<p>Two is the multiplier for the field amplitude. The complex conjugate also acquires that factor.</p>",
   "B": "<p>Halving the density would require a reduction of the amplitude magnitude to <span class=\"fl-inline\">A/\\sqrt2</span>.</p>",
   "C": "<p>A factor of eight would come from cubing the multiplier. The probability density contains two factors.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>For <span class=\"fl-inline\">\\psi=Ae^{i\\mathbf k\\cdot\\mathbf r}</span> the exponent changes with position while <span class=\"fl-inline\">|\\psi|^2=|A|^2</span> everywhere. This ideal momentum eigenstate has <span class=\"fl-inline\">\\mathbf p=\\hbar\\mathbf k</span>. In unbounded space it is a limiting description of a wide packet, since a nonzero constant density cannot integrate to one.</p>",
  "other": {
   "A": "<p>A wavelength is the distance for the phase to repeat. The wave continues through many such intervals.</p>",
   "B": "<p>The wave vector may be nonzero, and changing frames can also change the momentum.</p>",
   "C": "<p>The real part of a plane wave oscillates. Its absolute square is nonnegative and constant.</p>"
  }
 },
 "MCQ-03": {
  "answer": "B",
  "page": 4,
  "why": "<p>One wavelength corresponds to <span class=\"fl-inline\">2\\pi</span> radians, so <span class=\"fl-inline\">k=2\\pi/\\lambda</span>. Combining this with <span class=\"fl-inline\">p=h/\\lambda</span> fixes the constant of proportionality, and the momentum points along the wave vector.</p><span class=\"fl-display\">\\mathbf p=\\frac{h}{2\\pi}\\mathbf k=\\hbar\\mathbf k.</span>",
  "other": {
   "A": "<p>Multiplying by <span class=\"fl-inline\">h</span> works for spatial frequency in cycles per length. A wave number in radians per length is larger by <span class=\"fl-inline\">2\\pi</span>.</p>",
   "C": "<p>Momentum times length has units of action. This expression would give inverse action for that product.</p>",
   "D": "<p>The product <span class=\"fl-inline\">\\hbar\\omega</span> gives energy. Momentum is a vector and requires the spatial wave vector.</p>"
  }
 },
 "MCQ-04": {
  "answer": "D",
  "page": 5,
  "why": "<p>The phase difference of two components changes by <span class=\"fl-inline\">(k_2-k_1)x</span> over distance <span class=\"fl-inline\">x</span>. A range of wave numbers lets the terms reinforce near the packet center and cancel elsewhere. A single wave number gives no spatial change in magnitude.</p>",
  "other": {
   "A": "<p>The preparation sets the wave-number spread. The value of <span class=\"fl-inline\">\\hbar</span> stays fixed.</p>",
   "B": "<p>A single wave number describes a perfectly good ideal momentum eigenstate, but its density is uniform.</p>",
   "C": "<p>Superposition predicts a distribution of momentum outcomes without assigning simultaneous definite classical values.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 5,
  "why": "<p>The two routes end in the same complete state, so add the amplitudes and take the squared magnitude of the result.</p><span class=\"fl-display\">P=|a+(-a)|^2=0.</span><p>Each route could produce counts alone. The relative phase <span class=\"fl-inline\">\\pi</span> cancels them at this outcome when both are open.</p>",
  "other": {
   "A": "<p>Adding the two route probabilities would apply if distinguishable records removed the interference term.</p>",
   "B": "<p>Four times the single-route probability requires equal amplitudes in phase.</p>",
   "D": "<p>This is the weight for one route alone. The other amplitude is equally large here.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 6,
  "why": "<p>For a uniformly illuminated slit of width <span class=\"fl-inline\">B</span> the first diffraction minimum satisfies <span class=\"fl-inline\">B\\sin\\theta=\\lambda</span>. In the small-angle regime the central peak has angular width about <span class=\"fl-inline\">2\\lambda/B</span>. Halving the slit width doubles this spread and increases the range of transverse momenta.</p>",
  "other": {
   "A": "<p>Narrowing the position interval increases the angle needed for a wavelength of path difference across it.</p>",
   "C": "<p>The width depends on the ratio <span class=\"fl-inline\">\\lambda/B</span>. Holding the wavelength fixed leaves the aperture dependence.</p>",
   "D": "<p>A narrower opening can reduce transmitted power, but the angular distribution of the transmitted wave still has finite width.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 6,
  "why": "<p>The commutator <span class=\"fl-inline\">[x,p_x]=i\\hbar</span> sets a lower bound on the product of the two standard deviations in a prepared state.</p><span class=\"fl-display\">\\Delta x\\,\\Delta p_x\\ge\\frac{\\hbar}{2}.</span><p>A minimum-uncertainty Gaussian attains equality. Other states can have larger products.</p>",
  "other": {
   "A": "<p>Both spreads cannot be finite with one exactly zero in a normalizable free-space state.</p>",
   "B": "<p>This would make <span class=\"fl-inline\">\\hbar/2</span> an upper limit and exclude states with large spreads in both variables.</p>",
   "C": "<p>A length and a momentum have different dimensions. Their product has units of action.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 7,
  "why": "<p>For a train of length <span class=\"fl-inline\">L</span>, a wave-number mismatch <span class=\"fl-inline\">\\delta k</span> produces a phase drift <span class=\"fl-inline\">\\delta k L</span>. Doubling <span class=\"fl-inline\">L</span> halves the mismatch needed for the same drift. For example, a rectangular train has its first spectral zero at <span class=\"fl-inline\">|\\delta k|=2\\pi/L</span>.</p>",
  "other": {
   "B": "<p>A longer observation resolves more closely spaced wave numbers, which narrows the peak.</p>",
   "C": "<p>Squaring the amplitude to get intensity leaves the locations of spectral zeros unchanged.</p>",
   "D": "<p>The central wave number can stay fixed while the envelope length changes the width around it.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 8,
  "why": "<p>Prepare many identical packets. Measure position on one set and momentum on another. Their standard deviations obey <span class=\"fl-inline\">\\Delta x\\,\\Delta p_x\\ge\\hbar/2</span> even though no particle undergoes both measurements. A detector can also disturb a state, which is a separate physical effect.</p>",
  "other": {
   "B": "<p>Removing calibration errors still leaves the spread of outcomes for a fixed quantum state.</p>",
   "C": "<p>Perfect resolution cannot turn a finite packet into a state with sharp position and momentum together.</p>",
   "D": "<p>Momentum transfer depends on physical interactions. A stored record has the same effect before anyone reads it.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 8,
  "why": "<p>The inequality gives a floor for momentum spread at each specified position spread.</p><span class=\"fl-display\">(\\Delta p_x)_{\\min}=\\frac{\\hbar}{2\\Delta x}.</span><p>Halving <span class=\"fl-inline\">\\Delta x</span> doubles this floor. Two arbitrary packets can both lie above their respective bounds, so their actual momentum widths need not follow the same ratio.</p>",
  "other": {
   "A": "<p>The product of two widths that both shrink in proportion would eventually fall below the required minimum.</p>",
   "B": "<p>A finite position spread requires a strictly positive lower bound on momentum spread.</p>",
   "C": "<p>Charge does not enter the position–momentum commutator. The relevant constant is <span class=\"fl-inline\">\\hbar</span>.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 9,
  "why": "<p>For two rays reflected by adjacent planes, each extra path segment is the projection of the spacing <span class=\"fl-inline\">d</span> along the ray. Measuring <span class=\"fl-inline\">\\theta</span> up from the plane gives <span class=\"fl-inline\">d\\sin\\theta</span> on each leg and</p><span class=\"fl-display\">2d\\sin\\theta=n\\lambda.</span><p>The angle between incident and diffracted propagation directions is <span class=\"fl-inline\">2\\theta</span>.</p>",
  "other": {
   "A": "<p>An angle <span class=\"fl-inline\">\\alpha</span> measured from the normal would give <span class=\"fl-inline\">2d\\cos\\alpha</span> for the path difference.</p>",
   "C": "<p>The angle between beams is twice the glancing angle in this geometry.</p>",
   "D": "<p>Tilting the apparatus changes its relation to the vertical while leaving the ray-to-plane angle fixed if beam and crystal rotate together.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 9,
  "why": "<p>Before using the inverse sine, check whether the path difference can reach the desired number of wavelengths. Its maximum is <span class=\"fl-inline\">2d</span>, so <span class=\"fl-inline\">n\\lambda&gt;2d</span> excludes that order for the given spacing at every angle.</p>",
  "other": {
   "A": "<p>A glancing angle of <span class=\"fl-inline\">90^\\circ</span> gives a ratio exactly equal to one.</p>",
   "B": "<p>Both the wavelength and the spacing are positive. The inequality limits the order.</p>",
   "D": "<p>Tilting a fixed crystal changes the path projection, without changing its lattice spacing.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 10,
  "why": "<p>Translating from one cell to the next by <span class=\"fl-inline\">\\mathbf R</span> changes the scattering phase by <span class=\"fl-inline\">\\mathbf q\\cdot\\mathbf R</span>, with <span class=\"fl-inline\">\\mathbf q</span> the change in wave vector. Constructive addition across cells requires</p><span class=\"fl-display\">\\mathbf q\\cdot\\mathbf R=2\\pi m</span><p>for each lattice translation, with <span class=\"fl-inline\">m</span> an integer. This selects the possible spot positions. The contents of each cell can suppress some of them.</p>",
  "other": {
   "A": "<p>Detector brightness controls how faint a spot can be seen. It cannot impose a periodic set of phase conditions.</p>",
   "B": "<p>More unit cells can sharpen peaks. Samples of equal mass can still have different spacings and diffraction patterns.</p>",
   "C": "<p>Neutral particles can also show the diffraction pattern of a periodic lattice.</p>"
  }
 },
 "MCQ-14": {
  "answer": "B",
  "page": 11,
  "why": "<p>At an allowed scattering vector <span class=\"fl-inline\">\\mathbf q</span> the cells add in phase. The amplitudes from different sites <span class=\"fl-inline\">\\mathbf r_j</span> within one cell must still be combined.</p><span class=\"fl-display\">F(\\mathbf q)=\\sum_j f_j e^{i\\mathbf q\\cdot\\mathbf r_j}.</span><p>In the single-scattering approximation the intensity after geometric corrections is proportional to <span class=\"fl-inline\">|F|^2</span>. Both site positions and scattering strengths matter.</p>",
  "other": {
   "A": "<p>An order label alone gives no atom positions or scattering strengths for the sum.</p>",
   "C": "<p>Wavelength sets part of the geometry. Changing the arrangement within a cell can change the intensity at the same wavelength.</p>",
   "D": "<p>Visible color depends on optical response and does not specify the phases of the diffracted waves.</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 11,
  "why": "<p>Suppose two sites contribute equal amplitudes with relative phase <span class=\"fl-inline\">\\pi</span>. Even at a Bragg angle the unit-cell sum is</p><span class=\"fl-display\">F=f+fe^{i\\pi}=0.</span><p>Repeating the cell reinforces that zero. A missing reflection can therefore give information about the positions of the scatterers.</p>",
  "other": {
   "A": "<p>Complex amplitudes with opposite phase cancel exactly when they have equal magnitudes.</p>",
   "B": "<p>Both electrons and neutrons can satisfy the Bragg condition at appropriate wavelengths.</p>",
   "C": "<p>Finite scattering strengths are sufficient for cancellation. No singular density is required.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 12,
  "why": "<p>A neutron of momentum <span class=\"fl-inline\">p</span> has wavelength <span class=\"fl-inline\">h/p</span> and can scatter elastically from nuclei. A beam with sufficient coherence and <span class=\"fl-inline\">\\lambda</span> comparable to the plane spacing can produce sharp angular maxima satisfying Bragg’s law, just as suitable electron or x-ray beams can.</p>",
  "other": {
   "A": "<p>Visible wavelengths are ordinarily much larger than atomic spacings. Waves at other wavelengths also diffract.</p>",
   "C": "<p>Neutrons have no net charge, yet interactions with nuclei supply scattering amplitudes.</p>",
   "D": "<p>A model with only independent classical trajectories lacks the relative phases needed for this interference pattern.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 12,
  "why": "<p>The largest path difference between neighboring planes is <span class=\"fl-inline\">2d</span>. If <span class=\"fl-inline\">\\lambda&gt;2d</span>, that is less than one wavelength. All nonzero orders are excluded even though a transmitted forward beam may remain.</p>",
  "other": {
   "A": "<p>For photons, momentum <span class=\"fl-inline\">h/\\lambda</span> decreases as wavelength grows.</p>",
   "B": "<p>The same lattice is present when the illumination wavelength changes.</p>",
   "C": "<p>The geometric restriction holds even in the absence of absorption.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 13,
  "why": "<p>In a simple cubic crystal a cube of side <span class=\"fl-inline\">a</span> can serve as a unit cell. Translating it by multiples of <span class=\"fl-inline\">a</span> along the three axes fills space. The lattice describes translations, the unit cell specifies a repeating region and the basis describes the atomic motif attached to a lattice point.</p>",
  "other": {
   "B": "<p>Arbitrary distant planes need not bound a region that tiles space by translations.</p>",
   "C": "<p>A specimen typically contains many unit cells and can change shape without changing the cell.</p>",
   "D": "<p>A unit cell accounts for the atoms in its region, with boundary sites shared between neighboring cells.</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 13,
  "why": "<p>Confinement to a radius of order <span class=\"fl-inline\">a</span> gives a momentum scale <span class=\"fl-inline\">p\\sim\\hbar/a</span>. Use the square of that momentum in the nonrelativistic energy.</p><span class=\"fl-display\">K\\sim\\frac{\\hbar^2}{2m_e a^2}.</span><p>A trial radius half as large costs about four times the kinetic energy.</p>",
  "other": {
   "A": "<p>Kinetic energy <span class=\"fl-inline\">p^2/(2m_e)</span> is nonnegative.</p>",
   "B": "<p>This is the dependence of the momentum scale. The energy involves its square.</p>",
   "D": "<p>This would make the localization cost smaller in a tighter space, reversing the effect of confinement.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 14,
  "why": "<p>With zero energy at infinite separation, the electrostatic energy at distance <span class=\"fl-inline\">a</span> is proportional to the product of the charges.</p><span class=\"fl-display\">U(a)=\\frac{(+e)(-e)}{4\\pi\\epsilon_0 a}.</span><p>At half the separation the potential energy is twice as negative.</p>",
  "other": {
   "A": "<p>Equal-sign charges have a positive product. The proton and electron have opposite signs.</p>",
   "B": "<p>The Coulomb force varies as inverse distance squared. Integrating it to obtain energy removes one inverse power.</p>",
   "D": "<p>The work needed to separate the charges depends on how far apart they begin.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 15,
  "why": "<p>Write the estimated energy as <span class=\"fl-inline\">E(a)=A/a^2-B/a</span> with positive <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">B</span>. At small <span class=\"fl-inline\">a</span> the kinetic term drives the energy upward. At large <span class=\"fl-inline\">a</span> the energy approaches zero from below. The balance occurs where</p><span class=\"fl-display\">\\frac{dE}{da}=\\frac{Ba-2A}{a^3}=0.</span><p>The derivative changes from negative to positive at <span class=\"fl-inline\">a=2A/B</span>, giving a minimum.</p>",
  "other": {
   "B": "<p>Two constants would give no preferred radius at all.</p>",
   "C": "<p>Comparing energies of trial states uses a fixed energy function. The system does not have to lose energy at the minimum.</p>",
   "D": "<p>Both gravity and electrostatic attraction pull these particles together. The opposing energy cost comes from localization.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 15,
  "why": "<p>Taking the separated particles at rest as the zero of internal energy, the threshold energy supplied is</p><span class=\"fl-display\">\\Delta E=0-(-13.6\\,\\mathrm{eV})=13.6\\,\\mathrm{eV}.</span><p>This is the ideal ionization energy in the model. Additional energy can appear as kinetic energy of the separated particles.</p>",
  "other": {
   "A": "<p>The internal energy is measured relative to separated constituents. Their rest energies remain much larger and positive.</p>",
   "B": "<p>A stationary ground state has no lower hydrogen state available for continuous radiative decay.</p>",
   "D": "<p>The attractive potential energy is negative enough to outweigh the positive kinetic energy.</p>"
  }
 },
 "MCQ-23": {
  "answer": "A",
  "page": 16,
  "why": "<p>A given one-electron spatial orbital accommodates at most two electrons with opposite spins. Filling many distinct states requires higher momentum components. Compressing the available volume pushes these occupied energies upward and contributes to the resistance of matter to compression.</p>",
  "other": {
   "B": "<p>Electron spin controls the number of states available per spatial orbital. Removing it would change that counting.</p>",
   "C": "<p>Unrestricted occupation of one state would remove the energy cost associated with filling higher states.</p>",
   "D": "<p>Gravity is much too weak at atomic scales to account for the structure of ordinary matter.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 16,
  "why": "<p>Minimize the estimate <span class=\"fl-inline\">E(a)=\\hbar^2/(2m_e a^2)-e^2/(4\\pi\\epsilon_0 a)</span>. Set the derivative to zero. Use <span class=\"fl-inline\">\\hbar=h/(2\\pi)</span> with the tabulated <span class=\"fl-inline\">h</span> to keep extra digits in this squared factor. The atomic length scale is</p><span class=\"fl-display\">a_0=\\frac{4\\pi\\epsilon_0\\hbar^2}{m_e e^2}</span><span class=\"fl-display\">\\simeq5.29\\times10^{-11}\\,\\mathrm m.</span><p>This is <span class=\"fl-inline\">0.0529\\,\\mathrm{nm}</span>, a fraction of a nanometer.</p>",
  "other": {
   "A": "<p>This is several millimeters. An ordinary atom is about eight orders of magnitude smaller.</p>",
   "B": "<p>This is eight orders of magnitude below the electronic length scale and much smaller than a proton.</p>",
   "D": "<p>The positive exponent gives a distance comparable to planetary orbital dimensions.</p>"
  }
 },
 "MCQ-25": {
  "answer": "B",
  "page": 17,
  "why": "<p>The estimate substitutes <span class=\"fl-inline\">p\\sim\\hbar/a</span> and <span class=\"fl-inline\">r\\sim a</span>. To obtain the coefficients from a wave function one would need a normalized state and the expectations of <span class=\"fl-inline\">p^2</span> and <span class=\"fl-inline\">1/r</span>. Different choices of shape can give different coefficients while preserving the same powers of <span class=\"fl-inline\">a</span>.</p>",
  "other": {
   "A": "<p>Minimizing the energy expectation of a trial state is a valid variational method. The issue here is how the expectation was estimated.</p>",
   "C": "<p>The constant <span class=\"fl-inline\">\\hbar</span> is known. The relation between a vaguely specified size and a precise statistical width is the approximation.</p>",
   "D": "<p>The attractive Coulomb term is essential. With the kinetic term alone the estimate would favor infinitely large <span class=\"fl-inline\">a</span>.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 18,
  "why": "<p>A bound atomic wave function must remain well behaved near the nucleus and be normalizable at large distance. Only selected energies satisfy both conditions. In a stationary state the spatial probability density stays fixed while the amplitude acquires a phase <span class=\"fl-inline\">e^{-iEt/\\hbar}</span>.</p>",
  "other": {
   "B": "<p>A stationary energy eigenstate yields one energy on measurement. A uniform probability over all real energies could not be normalized.</p>",
   "C": "<p>The density is time independent because the time-dependent phase cancels in the absolute square.</p>",
   "D": "<p>An energy eigenvalue does not specify a particle orbit. The position can have a broad distribution.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 18,
  "why": "<p>For emission, the initial atomic energy supplies both the final atomic energy and the energy of the photon. Ignoring recoil,</p><span class=\"fl-display\">E_i=E_f+\\hbar\\omega,\\qquad \\omega=\\frac{E_i-E_f}{\\hbar}.</span><p>The numerator is positive for a downward transition.</p>",
  "other": {
   "A": "<p>This subtraction gives the negative energy change of the atom divided by <span class=\"fl-inline\">\\hbar</span>.</p>",
   "B": "<p>The sum depends on the chosen energy zero. Also, dividing an energy gap by <span class=\"fl-inline\">h</span> gives cycles per second.</p>",
   "D": "<p>The product divided by <span class=\"fl-inline\">\\hbar</span> still carries an extra factor of energy.</p>"
  }
 },
 "MCQ-28": {
  "answer": "A",
  "page": 19,
  "why": "<p>Add a constant <span class=\"fl-inline\">C</span> to both level energies. The energy released in a transition becomes</p><span class=\"fl-display\">(E_i+C)-(E_f+C)=E_i-E_f.</span><p>Energy conservation therefore predicts the same photon frequency for either choice of zero, with the same recoil correction if included.</p>",
  "other": {
   "B": "<p>A reference such as the ionization threshold lets us quote individual level energies consistently.</p>",
   "C": "<p>A photon of nonzero frequency has energy <span class=\"fl-inline\">h\\nu</span>.</p>",
   "D": "<p>At least two atomic states are needed for a line between bound levels. Different atoms have different sets of gaps.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 20,
  "why": "<p>Take three levels in descending order <span class=\"fl-inline\">E_3&gt;E_2&gt;E_1</span>. The intermediate level cancels when its two gaps are added.</p><span class=\"fl-display\">h\\nu_{32}+h\\nu_{21}=E_3-E_1=h\\nu_{31}.</span><p>For a common set of levels this predicts candidate frequencies, whether or not the direct line is intense enough to observe.</p>",
  "other": {
   "A": "<p>The two smaller gaps may be unequal. Only their sum is fixed by the outer levels.</p>",
   "B": "<p>A frequency relation contains no transition matrix element and cannot predict equal intensities.</p>",
   "C": "<p>A combination relation is useful precisely because several lines can share energy levels.</p>"
  }
 },
 "MCQ-30": {
  "answer": "B",
  "page": 20,
  "why": "<p>Matching a photon energy to a gap fixes the possible frequency. For an electric dipole process the strength also depends on the square of the transition amplitude <span class=\"fl-inline\">\\langle f|\\mathbf d\\cdot\\boldsymbol\\epsilon|i\\rangle</span>. A symmetry can make this vanish even for a positive gap.</p>",
  "other": {
   "A": "<p>A missing line is compatible with exact energy conservation. The coupling can forbid a transition at the required energy.</p>",
   "C": "<p>The initial and final levels can both be measured through other transitions.</p>",
   "D": "<p>A positive real gap gives a real frequency. It does not guarantee a nonzero emission probability.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 21,
  "why": "<p>Set the energy of a separated ion and electron at rest to zero. An electron escaping to infinity can carry kinetic energy <span class=\"fl-inline\">p^2/(2m_e)</span> with continuously variable momentum. These scattering states form the continuum above the threshold.</p>",
  "other": {
   "A": "<p>The boundary condition of spatial confinement no longer applies to the outgoing electron.</p>",
   "C": "<p>Vanishing asymptotic kinetic energy describes the threshold itself. Extra supplied energy can increase the outgoing speed.</p>",
   "D": "<p>With this energy reference the continuum lies at and above zero.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 21,
  "why": "<p>With atomic energy defined to include recoil, total energy before and after emission is the same. Hence</p><span class=\"fl-display\">\\Delta E_{\\rm atom}+E_\\gamma=0,</span><p>so the atom’s total energy changes by <span class=\"fl-inline\">-3.0\\,\\mathrm{eV}</span>. The photon carries the missing energy.</p>",
  "other": {
   "A": "<p>A positive change of this size would describe energy entering the atom during absorption.</p>",
   "B": "<p>The total for atom plus radiation is constant. The atom alone supplies the emitted energy.</p>",
   "D": "<p>The photon and the atomic energy loss describe one transfer. Counting both as losses doubles it.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 22,
  "why": "<p>For example, a wave confined by two nodes a distance <span class=\"fl-inline\">L</span> apart can fit <span class=\"fl-inline\">n</span> half-wavelengths, so <span class=\"fl-inline\">k_n=n\\pi/L</span>. For a nonrelativistic particle in an infinite well,</p><span class=\"fl-display\">E_n=\\frac{\\hbar^2 k_n^2}{2m}.</span><p>The boundary conditions permit a sequence of modes, and <span class=\"fl-inline\">E_n=\\hbar\\omega_n</span> links each temporal phase frequency to an energy.</p>",
  "other": {
   "A": "<p>A vibrating string supports many harmonics. The restriction is to a discrete set.</p>",
   "B": "<p>Standing waves arise from superposition and are evidence of wave behavior under confinement.</p>",
   "D": "<p>The relation between energy and angular frequency is what makes this mode analogy useful.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 23,
  "why": "<p>A theory can specify an intermediate quantity through observable consequences. For instance, evolve a proposed wave function through a pair of slits and calculate the probability in each detector bin. Repeated measurements can test the predicted positions and contrasts of the fringes.</p>",
  "other": {
   "B": "<p>A quantity can be inferred from many measurements or tested through its consequences without a single direct reading.</p>",
   "C": "<p>A wave function can be complex and supplies amplitudes for outcomes. A visible fluid would imply additional material properties.</p>",
   "D": "<p>Changing relative phases can move an interference maximum to a minimum.</p>"
  }
 },
 "MCQ-35": {
  "answer": "B",
  "page": 23,
  "why": "<p>If a preparation predicts probability <span class=\"fl-inline\">p</span> for a specified outcome, then <span class=\"fl-inline\">N</span> independent trials give an expected count <span class=\"fl-inline\">Np</span>. The standard deviation is</p><span class=\"fl-display\">\\sigma_N=\\sqrt{Np(1-p)}.</span><p>For <span class=\"fl-inline\">p=0.25</span> and <span class=\"fl-inline\">N=400</span>, one expects <span class=\"fl-inline\">100</span> counts with a spread of about <span class=\"fl-inline\">8.7</span>. These numbers can be checked experimentally.</p>",
  "other": {
   "A": "<p>Both the mean count and the fluctuations are quantitative predictions.</p>",
   "C": "<p>A counter can store the outcomes without a person present.</p>",
   "D": "<p>Conservation laws restrict which final states are possible, even when several allowed outcomes have nonzero probability.</p>"
  }
 },
 "MCQ-36": {
  "answer": "A",
  "page": 24,
  "why": "<p>In <span class=\"fl-inline\">\\Delta x\\,\\Delta p_x\\ge\\hbar/2</span> the two widths refer to measured distributions for a specified state. Ordinary indecision supplies neither a pair of such observables nor a prediction for their statistics.</p>",
  "other": {
   "B": "<p>The slit width and far-field distribution provide concrete preparation and measurement scales.</p>",
   "C": "<p>A spectrum gives measurable frequencies and widths against which a model can be tested.</p>",
   "D": "<p>Comparing packet spreads with relevant distances and momenta is a physical way to assess trajectory accuracy.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 24,
  "why": "<p>A narrow packet in a slowly varying force field can follow the classical trajectory over the observation time. Large action compared with <span class=\"fl-inline\">\\hbar</span> can put interference features below the detector’s resolution. Environmental records can also suppress interference between separated paths.</p>",
  "other": {
   "A": "<p>A small relative spread can be experimentally negligible while still satisfying the quantum bound.</p>",
   "C": "<p>Mass changes the wavelength at a given speed. Planck’s constant stays the same.</p>",
   "D": "<p>The amplitudes continue to evolve even when the recorded trajectory is well approximated by classical mechanics.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 25,
  "why": "<p>An energy eigenstate satisfies <span class=\"fl-inline\">H\\psi=E\\psi</span>. Acting twice gives <span class=\"fl-inline\">H^2\\psi=E^2\\psi</span>, so the energy variance vanishes.</p><span class=\"fl-display\">(\\Delta H)^2=\\langle H^2\\rangle-\\langle H\\rangle^2=0.</span><p>The same state can still have a nonzero position spread.</p>",
  "other": {
   "B": "<p>A finite position width and momentum width must have product at least <span class=\"fl-inline\">\\hbar/2</span>.</p>",
   "C": "<p>The eigenvalue equation for <span class=\"fl-inline\">H</span> alone gives no common eigenstate for all other observables.</p>",
   "D": "<p>A stationary state can be specified without any orbital phase along a classical path.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 26,
  "why": "<p>Probabilities of mutually exclusive detector regions add. Covering the entire allowed domain with those regions and shrinking the bin size gives</p><span class=\"fl-display\">\\int |\\psi(\\mathbf r,t)|^2\\,d^3r=1.</span><p>The integrand is a density, so the factor of volume is essential.</p>",
  "other": {
   "B": "<p>The integrated probability is dimensionless. A momentum value also requires a physical unit.</p>",
   "C": "<p>Distinct phase profiles can have identical density and normalization.</p>",
   "D": "<p>States of different energies can all be normalized to the same total probability.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 26,
  "why": "<p>A global phase multiplies every outcome amplitude by the same unit complex number. In any measurement basis,</p><span class=\"fl-display\">|e^{i\\phi}a_j|^2=e^{-i\\phi}e^{i\\phi}|a_j|^2=|a_j|^2.</span><p>All relative phases between alternatives are preserved, so interference patterns are also unchanged.</p>",
  "other": {
   "A": "<p>The complex exponential has magnitude one for any real phase angle.</p>",
   "B": "<p>Multiplication by a common phase cannot alter the charge associated with a state.</p>",
   "D": "<p>Integrating the unchanged probability density still gives one.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 27,
  "why": "<p>For coherent alternatives write <span class=\"fl-inline\">a_j=A_j e^{i\\phi_j}</span>. Expanding the absolute square gives</p><span class=\"fl-display\">|a_1+a_2|^2=A_1^2+A_2^2</span><span class=\"fl-display\">\\qquad{}+2A_1A_2\\cos(\\phi_1-\\phi_2).</span><p>The relative phase controls whether the extra term raises or lowers the probability at this detector.</p>",
  "other": {
   "A": "<p>Matching the final state permits interference. It does not determine which phase is accumulated on either path.</p>",
   "B": "<p>A consistent change of units leaves the phase difference in radians unchanged.</p>",
   "D": "<p>Separate probabilities contain no phase information and cannot reproduce the cross term.</p>"
  }
 },
 "MCQ-42": {
  "answer": "A",
  "page": 27,
  "why": "<p>Each electron gives a single localized record. Repeating the preparation samples the density <span class=\"fl-inline\">|\\psi_1+\\psi_2|^2</span>, so a histogram of many records can resolve fringes even when only one electron is in flight at a time.</p>",
  "other": {
   "B": "<p>A permanently distributed charge would fail to account for the localized deposition of a whole electron charge in each ideal event.</p>",
   "C": "<p>In the dilute limit the alternatives for one electron interfere even when successive electrons are well separated in time.</p>",
   "D": "<p>A probability distribution may have peaks and zeros. They are predicted by the phase-dependent amplitude sum.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 28,
  "why": "<p>For a pulse of duration <span class=\"fl-inline\">T</span>, two frequencies separated by <span class=\"fl-inline\">\\Delta f</span> slip by <span class=\"fl-inline\">\\Delta f T</span> cycles across the pulse. Shorten the pulse and a larger frequency separation is needed for the same phase slip. Rescaling a fixed envelope gives <span class=\"fl-inline\">\\Delta f\\propto1/T</span>.</p>",
  "other": {
   "A": "<p>Frequency counts cycles per unit time. The envelope duration tells how long those cycles persist.</p>",
   "C": "<p>A short pulse can carry finite energy. Its duration restricts how sharply frequency can be specified.</p>",
   "D": "<p>The bandwidth follows from the Fourier transform of the pulse before any detector response is included.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 29,
  "why": "<p>Consider an excited population decaying as <span class=\"fl-inline\">e^{-t/\\tau}</span>. The corresponding amplitude decays as <span class=\"fl-inline\">e^{-t/(2\\tau)}</span>. Its Fourier intensity is proportional to</p><span class=\"fl-display\">\\frac{1}{(\\omega-\\omega_0)^2+(1/2\\tau)^2}.</span><p>The full width at half maximum is <span class=\"fl-inline\">1/\\tau</span> in angular frequency, giving <span class=\"fl-inline\">\\Delta E=\\hbar/\\tau</span> for this line and width convention.</p>",
  "other": {
   "B": "<p>A lifetime and a full spectral width have different definitions from the standard deviations of two canonical observables.</p>",
   "C": "<p>The distribution of transition energies is compatible with conservation for the full system.</p>",
   "D": "<p>Here time labels the evolution and the lifetime characterizes the decay. This argument requires no time operator.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 29,
  "why": "<p>At the original wavelength the neutron momentum is <span class=\"fl-inline\">p=h/\\lambda</span>. After the wavelength doubles,</p><span class=\"fl-display\">p'=\\frac{h}{2\\lambda}=\\frac p2.</span><p>For comparison the nonrelativistic kinetic energy <span class=\"fl-inline\">p^2/(2m)</span> falls to a quarter.</p>",
  "other": {
   "A": "<p>A larger wavelength means a smaller wave number and hence a smaller momentum.</p>",
   "B": "<p>A square enters the kinetic energy, while momentum itself scales inversely with wavelength.</p>",
   "C": "<p>A fixed neutron mass still allows the speed and momentum to change.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 30,
  "why": "<p>At fixed lattice spacing, first-order peaks obey <span class=\"fl-inline\">\\sin\\theta=\\lambda/(2d)</span>. Changing neutron speed changes <span class=\"fl-inline\">\\lambda=h/(mv)</span> and shifts the peaks by a predictable amount. This angular pattern tests phase interference even if every neutron is counted separately.</p>",
  "other": {
   "A": "<p>Zero net charge tells us about electric coupling and gives no test of spatial phase.</p>",
   "B": "<p>Both classical and quantum objects can have mass.</p>",
   "C": "<p>Localized counts by themselves also occur for classical projectiles. The distribution across angles provides the additional evidence.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 31,
  "why": "<p>In the hydrogen estimate the kinetic cost is <span class=\"fl-inline\">A/a^2</span> and the attractive potential is <span class=\"fl-inline\">-B/a</span>. Replacing <span class=\"fl-inline\">a</span> by <span class=\"fl-inline\">a/2</span> gives</p><span class=\"fl-display\">K'=4K,\\qquad U'=2U.</span><p>The potential becomes more negative. The kinetic cost grows faster under repeated compression.</p>",
  "other": {
   "A": "<p>Only the inverse-first-power contribution doubles. The kinetic term depends on inverse radius squared.</p>",
   "B": "<p>A tighter packet raises the kinetic energy, and the Coulomb potential has only one inverse power of radius.</p>",
   "D": "<p>Both terms depend on the assumed size of the electron distribution.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 31,
  "why": "<p>The two gaps share level 1. Its energy cancels when the downward transition energies are added.</p><span class=\"fl-display\">h f_{30}=(E_3-E_1)+(E_1-E_0).</span><p>Thus <span class=\"fl-inline\">f_{30}=f_{31}+f_{10}=5+2=7</span> in the given units, regardless of whether a direct transition is strong enough to see.</p>",
  "other": {
   "A": "<p>Subtracting these adjacent gaps would count the shared intermediate energy twice with the same sign.</p>",
   "C": "<p>Multiplying the frequencies would give squared frequency units. The gaps combine by addition.</p>",
   "D": "<p>The common intermediate level gives exactly the relation needed to eliminate its unknown absolute energy.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 32,
  "why": "<p>A double slit gives a useful test. Localized detection events are easy to describe in particle language. Predicting the distribution of those events requires interference between path amplitudes. The rule <span class=\"fl-inline\">P=|a_1+a_2|^2</span> accounts for both observations in the coherent case.</p>",
  "other": {
   "A": "<p>An ordinary mixture of definite classical routes misses the phase-dependent minima in the count distribution.</p>",
   "C": "<p>A classical mechanical wave alone does not explain why an ideal electron detector records individual quanta of charge.</p>",
   "D": "<p>Adding classical route probabilities and coherent amplitudes for the same pair of alternatives would give conflicting predictions.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 32,
  "why": "<p>For independent repetitions with fixed outcome probability <span class=\"fl-inline\">p</span>, the observed fraction has standard deviation</p><span class=\"fl-display\">\\sigma_{\\hat p}=\\sqrt{\\frac{p(1-p)}{N}}.</span><p>Increasing the sample size by a factor of four halves this sampling uncertainty. Persistent deviations larger than the expected fluctuations invite a test of the preparation, apparatus and prediction.</p>",
  "other": {
   "A": "<p>Repetition sharpens an estimate of the distribution. Individual results can continue to vary.</p>",
   "B": "<p>The same quantum constants enter every trial, however many trials are collected.</p>",
   "C": "<p>Detector settings and efficiency still affect measured frequencies and must be kept under control.</p>"
  }
 },
 "FRQ-01": {
  "page": 33,
  "why": "<p><b>(a)</b> Both routes reach the same pixel with no distinguishable record. Their amplitude is <span class=\"fl-inline\">A=a(1+e^{i\\phi})</span>. Multiply by the complex conjugate for the unnormalized weight.</p><span class=\"fl-display\">W=|a|^2(1+e^{i\\phi})(1+e^{-i\\phi})</span><span class=\"fl-display\">=2|a|^2(1+\\cos\\phi)</span><span class=\"fl-display\">=4|a|^2\\cos^2(\\phi/2).</span><p><b>(b)</b> For <span class=\"fl-inline\">\\phi=0</span> the amplitudes point together and <span class=\"fl-inline\">W=4|a|^2</span>. For <span class=\"fl-inline\">\\phi=\\pi</span> they point in opposite directions and <span class=\"fl-inline\">W=0</span>. These are weights at a single pixel, so their absolute scale still depends on normalization.</p><p><b>(c)</b> If mutually orthogonal marker states <span class=\"fl-inline\">D_1,D_2</span> record the alternatives, their inner product vanishes. Summing over the unobserved marker eliminates the interference term, leaving <span class=\"fl-inline\">W=|a|^2+|a|^2=2|a|^2</span> at every phase.</p><p><b>(d)</b> Change one optical path by <span class=\"fl-inline\">\\Delta L</span> to scan <span class=\"fl-inline\">\\phi</span> by <span class=\"fl-inline\">2\\pi\\Delta L/\\lambda</span> and record counts at fixed exposure. If transmission through the two routes is unequal, the minimum becomes <span class=\"fl-inline\">(|a_1|-|a_2|)^2</span> and need not reach zero.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Add the complex amplitudes. Include the conjugate in the square. Obtain the phase-dependent weight including the cross term.</li><li><b>Part (b), 3 points.</b> Identify alignment and opposition. Give the constructive weight. Give the zero at destructive interference.</li><li><b>Part (c), 3 points.</b> Specify physically distinct records. Explain why the cross term disappears. Obtain the phase-independent sum.</li><li><b>Part (d), 3 points.</b> Name a physical phase control. Specify a measured signal. Relate a real limitation to the observed contrast.</li></ul><h4>Alternative approach</h4><p>Draw two equal phasors and bisect their angle. The resultant length is <span class=\"fl-inline\">2|a||\\cos(\\phi/2)|</span>, whose square gives the same weight.</p><h4>Common errors</h4><p>A sum of two probabilities from the outset predicts no dark fringe. A result above one for a raw weight calls for normalizing over all outcomes.</p>"
 },
 "FRQ-02": {
  "page": 34,
  "why": "<p><b>(a)</b> Express the given standard deviation as <span class=\"fl-inline\">5.0\\times10^{-10}\\,\\mathrm m</span>. The smallest allowed momentum spread comes from equality in the uncertainty relation.</p><span class=\"fl-display\">\\Delta p_x\\ge\\frac{\\hbar}{2\\Delta x}</span><span class=\"fl-display\">=\\frac{1.055\\times10^{-34}}{1.0\\times10^{-9}}</span><span class=\"fl-display\">\\simeq1.06\\times10^{-25}\\,\\mathrm{kg\\,m/s}.</span><p><b>(b)</b> Since <span class=\"fl-inline\">p_x=m_e v_x</span>, dividing a distribution of momentum values by <span class=\"fl-inline\">m_e</span> divides its standard deviation by the same factor.</p><span class=\"fl-display\">(\\Delta v_x)_{\\min}=\\frac{(\\Delta p_x)_{\\min}}{m_e}</span><span class=\"fl-display\">\\simeq1.16\\times10^5\\,\\mathrm{m/s}.</span><p><b>(c)</b> At <span class=\"fl-inline\">0.25\\,\\mathrm{nm}</span> the two lower bounds double. Using the same constants before rounding gives <span class=\"fl-inline\">2.11\\times10^{-25}\\,\\mathrm{kg\\,m/s}</span> and <span class=\"fl-inline\">2.32\\times10^5\\,\\mathrm{m/s}</span>.</p><p><b>(d)</b> Equality requires a minimum-uncertainty state, such as a Gaussian with no position–momentum correlation. Release identically prepared packets and record their positions after a long free flight of known duration <span class=\"fl-inline\">T</span>. If initial size is negligible compared with the spreading distance, the measured width gives <span class=\"fl-inline\">\\Delta p_x\\simeq m_e\\Delta x(T)/T</span> after correcting for detector resolution.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Convert nanometers to meters. Use the standard-deviation bound with the factor two. Evaluate the minimum in momentum units.</li><li><b>Part (b), 3 points.</b> Relate velocity and momentum widths. Divide by the electron mass. Give the minimum velocity width in meters per second.</li><li><b>Part (c), 3 points.</b> Apply inverse scaling to the bounds. Give the new momentum scale. Give the corresponding velocity scale.</li><li><b>Part (d), 3 points.</b> Identify why the bound need not be attained. Specify repeated free-flight or momentum measurements. Relate the measured distribution to its momentum width.</li></ul><h4>Alternative approach</h4><p>A calibrated far-field angular distribution with known longitudinal momentum gives the transverse distribution through <span class=\"fl-inline\">p_x\\simeq p_z\\theta</span> for small angles.</p><h4>Common errors</h4><p>The inequality constrains the spread. It leaves the mean momentum unspecified. A velocity component can have both signs, so its standard deviation need not equal that of its absolute value.</p>"
 },
 "FRQ-03": {
  "page": 35,
  "why": "<p><b>(a)</b> For a uniformly illuminated slit of width <span class=\"fl-inline\">B</span>, the phase difference across the aperture reaches a full turn at the first zero of the far-field amplitude. Hence <span class=\"fl-inline\">B\\sin\\theta_1=\\lambda</span>. Here the angle is small.</p><span class=\"fl-display\">\\theta_1\\simeq\\frac{0.080\\,\\mathrm{nm}}{20\\,\\mathrm{nm}}</span><span class=\"fl-display\">=4.0\\times10^{-3}\\,\\mathrm{rad}.</span><p><b>(b)</b> The first minimum is <span class=\"fl-inline\">L\\tan\\theta_1\\simeq8.0\\,\\mathrm{mm}</span> from the center. There is another equally far away on the other side, so the peak spans <span class=\"fl-inline\">16\\,\\mathrm{mm}</span> between first minima.</p><p><b>(c)</b> The transverse momentum at the first zero sets a useful spread scale. Since <span class=\"fl-inline\">p=h/\\lambda</span>,</p><span class=\"fl-display\">|p_{y,1}|=p\\sin\\theta_1=\\frac hB</span><span class=\"fl-display\">\\simeq3.31\\times10^{-26}\\,\\mathrm{kg\\,m/s}.</span><p>The product of the aperture width and this one-sided momentum scale is <span class=\"fl-inline\">h</span>.</p><p><b>(d)</b> A uniform position distribution over the slit has standard deviation <span class=\"fl-inline\">B/\\sqrt{12}</span>. The distance to the first diffraction zero is likewise a different statistic from the rms momentum spread. The ideal sharp-edged slit even gives long momentum tails, so the product of these two characteristic widths cannot be identified with the minimum standard-deviation product.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> State the slit minimum condition. Use the small-angle limit with consistent lengths. Find the one-sided angle in radians.</li><li><b>Part (b), 3 points.</b> Project to the screen. Find the one-sided distance. Double it for the width between minima.</li><li><b>Part (c), 3 points.</b> Use <span class=\"fl-inline\">p=h/\\lambda</span>. Resolve the transverse component. Relate the first-zero scale to <span class=\"fl-inline\">h/B</span>.</li><li><b>Part (d), 3 points.</b> Distinguish slit width from position deviation. Distinguish first-zero scale from momentum deviation. Explain why the product is only a scale estimate.</li></ul><h4>Alternative approach</h4><p>Pair points separated by half the slit width. Their waves cancel pairwise when the relative path is half a wavelength.</p><h4>Common errors</h4><p>Using <span class=\"fl-inline\">8.0\\,\\mathrm{mm}</span> as the full width misses the second side of the peak. The first-zero calculation uses <span class=\"fl-inline\">h</span> because the edge-to-edge phase shift is <span class=\"fl-inline\">2\\pi</span>.</p>"
 },
 "FRQ-04": {
  "page": 36,
  "why": "<p><b>(a)</b> A wave-number offset <span class=\"fl-inline\">\\delta k</span> changes phase by <span class=\"fl-inline\">\\delta k L</span> along the train. A full cycle of relative phase gives the requested resolution estimate.</p><span class=\"fl-display\">\\Delta k\\sim\\frac{2\\pi}{5.0\\times10^{-6}\\,\\mathrm m}</span><span class=\"fl-display\">\\simeq1.26\\times10^6\\,\\mathrm{m^{-1}}.</span><p><b>(b)</b> Since <span class=\"fl-inline\">k=2\\pi/\\lambda</span>, small fractional widths obey <span class=\"fl-inline\">|\\delta k|/k\\simeq|\\delta\\lambda|/\\lambda</span>. Using the width above gives</p><span class=\"fl-display\">\\frac{\\Delta\\lambda}{\\lambda}\\sim\\frac{\\lambda}{L}</span><span class=\"fl-display\">=\\frac{10^{-10}}{5.0\\times10^{-6}}=2.0\\times10^{-5}.</span><p>The grating samples a path span <span class=\"fl-inline\">Nm\\lambda</span>, so <span class=\"fl-inline\">Nm=L/\\lambda=5.0\\times10^4</span> and the fractional width is <span class=\"fl-inline\">1/(Nm)</span>.</p><p><b>(c)</b> Each component has momentum <span class=\"fl-inline\">\\hbar k</span>. Its width on this same first-zero scale is</p><span class=\"fl-display\">\\Delta p\\sim\\hbar\\Delta k=\\frac hL</span><span class=\"fl-display\">\\simeq1.33\\times10^{-28}\\,\\mathrm{kg\\,m/s}.</span><p><b>(d)</b> Stretching any fixed envelope shape by a factor of two halves its spectral width. A rectangular envelope has a first zero, while a Gaussian has none and can be described by its half-maximum width. The numerical coefficients depend on that choice of shape and width.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Express the train length in meters. Use a <span class=\"fl-inline\">2\\pi</span> phase slip. Obtain the wave-number width in inverse meters.</li><li><b>Part (b), 3 points.</b> Relate the small fractional widths. Calculate the fractional wavelength resolution. Connect it to the product of order and illuminated line count.</li><li><b>Part (c), 3 points.</b> Use the reduced Planck constant with wave number. Simplify the scale to <span class=\"fl-inline\">h/L</span>. Give the numerical momentum width.</li><li><b>Part (d), 3 points.</b> Explain inverse scaling under stretching. Give a concrete distinction between envelopes. State how the width convention affects the prefactor.</li></ul><h4>Alternative approach</h4><p>Count the <span class=\"fl-inline\">50{,}000</span> carrier wavelengths in the pulse. A fractional shift of one part in that count accumulates one cycle of phase slip.</p><h4>Common errors</h4><p>Treating <span class=\"fl-inline\">1/L</span> as the angular wave-number width loses <span class=\"fl-inline\">2\\pi</span> in the specified convention. Using <span class=\"fl-inline\">h\\Delta k</span> then conceals the error in the momentum estimate.</p>"
 },
 "FRQ-05": {
  "page": 37,
  "why": "<p><b>(a)</b> Bragg's law gives <i>λ=2dsinθ=0.152 nm</i>.</p><p><b>(b)</b> Using <i>E=hc/λ</i>, <i>E=1240/0.152=8.16×10<sup>3</sup> eV</i>.</p><p><b>(c)</b> Second order needs <i>sinθ<sub>2</sub>=2λ/(2d)=0.845</i>, so <i>θ<sub>2</sub>=57.7<sup>°</sup></i>; it is allowed.</p><p><b>(d)</b> Finite crystal size, mosaic spread, strain, wavelength bandwidth, beam divergence, and detector angular resolution can broaden a peak.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Find the wavelength.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Find the photon energy in electron-volts.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Decide whether second order exists at the same wavelength and find its angle if it does.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"State two instrumental effects that broaden the reflection.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-06": {
  "page": 38,
  "why": "<p><b>(a)</b> The cell amplitude is <i>F<sub>n</sub>=f[1+e<sup>inπ</sup>]=f[1+(-1)<sup>n</sup>]</i>.</p><p><b>(b)</b> Odd <i>n</i> gives zero; even <i>n</i> gives amplitude <i>2f</i> and four times one-scatterer intensity.</p><p><b>(c)</b> The lattice selects candidate reciprocal vectors, but amplitudes from the basis must be summed with phase. That sum controls observed intensity.</p><p><b>(d)</b> With amplitudes <i>f<sub>1</sub></i> and <i>f<sub>2</sub></i>, an odd order becomes <i>f<sub>1</sub>-f<sub>2</sub></i>, generally nonzero. Composition can turn a systematic absence into a weak line.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Write the two-scatterer amplitude factor.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Determine which integer orders vanish.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Explain why lattice geometry alone is insufficient for intensity prediction.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Describe how unequal scatterers modify the extinction.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-07": {
  "page": 39,
  "why": "<p><b>(a)</b> First order requires <i>λ≤2d</i>, so the cutoff is <i>0.40 nm</i>.</p><p><b>(b)</b> At the cutoff, <i>v=h/(m<sub>n</sub>λ)=9.89×10<sup>2</sup> m s<sup>−1</sup></i>.</p><p><b>(c)</b> Longer wavelengths cannot meet a side-reflection condition for those planes and are less likely to be scattered out of the forward beam.</p><p><b>(d)</b> Real crystals have many plane families, incoherent nuclear scattering, absorption, defects, finite thickness, and a distribution of orientations.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Find the wavelength above which first-order Bragg reflection is impossible.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Convert that wavelength to neutron speed.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Explain qualitatively why long-wavelength neutrons are preferentially transmitted.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Give two limitations of a one-plane filtering model.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-08": {
  "page": 40,
  "why": "<p><b>(a)</b> Setting <i>dE/da=-</i>ℏ<i><sup>2</sup>/(ma<sup>3</sup>)+e<sup>2</sup>/(4πε<sub>0</sub>a<sup>2</sup>)=0</i> gives <i>a<sub>0</sub>=4πε<sub>0</sub></i>ℏ<i><sup>2</sup>/(me<sup>2</sup>)</i>.</p><p><b>(b)</b> The energy diverges positively as <i>a→0</i> and approaches zero from below as <i>a→∞</i>; also the second derivative is positive at <i>a<sub>0</sub></i>.</p><p><b>(c)</b> The stationary condition makes the attraction magnitude twice the kinetic term, so <i>E<sub>0</sub>=-e<sup>2</sup>/(8πε<sub>0</sub>a<sub>0</sub>)=-13.6 eV</i>.</p><p><b>(d)</b> No normalized trial wave function or exact Schrödinger equation was used, so coefficients and uncertainty width conventions are assumed. It correctly reveals competing scales.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Differentiate and derive the minimizing radius.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Show the stationary point is a minimum.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Evaluate the energy algebraically at that radius.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"State why the argument is insightful but not a complete quantum solution.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-09": {
  "page": 41,
  "why": "<p><b>(a)</b> The kinetic scale rises by <i>1/0.80<sup>2</sup>=1.5625</i>.</p><p><b>(b)</b> The magnitude of Coulomb attraction rises only by <i>1/0.80=1.25</i>, so the localization penalty grows faster under strong compression.</p><p><b>(c)</b> At sufficiently small spacing the positive inverse-square term dominates the negative inverse-linear term, producing resistance and a finite-energy minimum.</p><p><b>(d)</b> Pauli exclusion forces fermions into different states. Real solidity also requires band structure, ion repulsion, bonding, and collective electrostatics beyond a one-radius estimate.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Find the energy factor when spacing changes from <i>a</i> to <i>0.80a</i>.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Compare with a Coulomb term proportional to <i>-1/a</i>.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Explain why the total need not decrease without bound.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Identify the additional many-electron principle and one model limitation.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-10": {
  "page": 42,
  "why": "<p><b>(a)</b> The gaps are <i>E<sub>2</sub>-E<sub>1</sub>=4.0 eV</i>, <i>E<sub>1</sub>-E<sub>0</sub>=4.0 eV</i>, and <i>E<sub>2</sub>-E<sub>0</sub>=8.0 eV</i>.</p><p><b>(b)</b> The wavelengths are <i>310 nm</i> for each 4-eV transition and <i>155 nm</i> for the 8-eV transition.</p><p><b>(c)</b> Frequency is proportional to energy, so <i>f<sub>20</sub>=f<sub>21</sub>+f<sub>10</sub></i>; here the outer frequency is twice either adjacent one.</p><p><b>(d)</b> Transition amplitudes, selection rules, state populations, lifetimes, and detector response determine intensity. Energy arithmetic supplies only possible frequencies. Here the two distinct <i>4.0 eV</i> transitions have the same ideal wavelength and may be unresolved, so their measured contributions can overlap rather than appear as two separate lines.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"List the three downward photon energies.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Find their wavelengths using <i>hc=1240 eV nm</i>.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Verify a Ritz combination relation.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Explain why energy arithmetic does not determine line intensities, and note how the two equal <i>4.0 eV</i> gaps affect the observed spectrum.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-11": {
  "page": 43,
  "why": "<p><b>(a)</b> No. The ground state lies <i>13.6 eV</i> below the continuum threshold, so <i>12.0 eV</i> is insufficient for one-photon ionization. An isolated atom also need not absorb this off-resonant photon into a bound state; illumination does not by itself guarantee absorption.</p><p><b>(b)</b> The shortage is <i>1.6 eV</i>. A separate process could supply it, but one isolated 12-eV photon cannot.</p><p><b>(c)</b> Excess energy is approximately <i>15.0-13.6=1.4 eV</i>, shared mostly as electron kinetic energy when proton recoil is neglected.</p><p><b>(d)</b> A nonzero transition matrix element, polarization, angular-momentum rules, linewidth, flux, and competing channels also affect whether absorption occurs.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Can one photon ionize the atom? Explain.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"What minimum extra energy would be required?\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"If a <i>15.0 eV</i> photon ionizes it, estimate electron kinetic energy ignoring recoil.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Discuss why a real absorption probability is not determined by energy conservation alone.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-12": {
  "page": 44,
  "why": "<p><b>(a)</b> The order-of-magnitude angular width is <i>1.0×10<sup>8</sup> s<sup>−1</sup></i>. Different linewidth conventions may include factors of two.</p><p><b>(b)</b> The energy scale is <i>1.055×10<sup>−26</sup> J=6.58×10<sup>−8</sup> eV</i>.</p><p><b>(c)</b> Halving lifetime doubles the Fourier width and energy linewidth.</p><p><b>(d)</b> Natural width follows finite coherent lifetime; instrumental width comes from spectrometer response. Doppler, collision, and field inhomogeneity provide additional physical broadening.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Estimate its angular-frequency width as <i>1/τ</i>.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Estimate energy width ℏ<i>/τ</i> in joules and electron-volts.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Predict the effect of halving lifetime.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Distinguish natural broadening from instrumental broadening.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-13": {
  "page": 45,
  "why": "<p><b>(a)</b> Every amplitude gains the same unit-magnitude factor, so <i>|e<sup>iβ</sup>ψ|<sup>2</sup>=|ψ|<sup>2</sup></i>. Global phase cancels, independent of the normalization factor <i>N</i>.</p><p><b>(b)</b> The density contains the cross term <i>2|N|<sup>2</sup>Re[e<sup>iα</sup>φ<sub>2</sub>φ<sub>1</sub><sup>*</sup>]</i>. It changes with relative phase. If the components are not orthogonal, <i>N</i> can also depend on <i>α</i>, which is why it was left explicit.</p><p><b>(c)</b> Where the supports do not overlap, the cross term is locally zero and a position measurement cannot reveal relative phase there.</p><p><b>(d)</b> Recombine the components in an interferometer or apply a mixing operation so they overlap, then scan counts as a controllable phase is varied.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Show why multiplying all of <i>ψ</i> by <i>e<sup>iβ</sup></i> changes no probability.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Identify the interference term that depends on <i>α</i>.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"State what happens if the components have disjoint support.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Propose a measurement that can reveal relative phase.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-14": {
  "page": 46,
  "why": "<p><b>(a)</b> The bound is ℏ<i>/(2Δ x)=5.27×10<sup>−29</sup> kg m s<sup>−1</sup></i>.</p><p><b>(b)</b> Dividing by <i>2.0×10<sup>−3</sup> kg</i> gives <i>2.64×10<sup>−26</sup> m s<sup>−1</sup></i>.</p><p><b>(c)</b> The quantum lower scale is twenty orders of magnitude smaller than the stated resolution and is experimentally irrelevant in that context.</p><p><b>(d)</b> Finite but unresolvable packet widths, large action scales, and environmental decoherence allow robust trajectories as approximations. The quantum framework remains underlying.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Compute the minimum momentum spread.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Compute the corresponding speed spread.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Compare with a typical laboratory speed resolution of <i>10<sup>−6</sup> m s<sup>−1</sup></i>.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Explain why classical mechanics works without claiming exact zero uncertainty.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-15": {
  "page": 47,
  "why": "<p><b>(a)</b> One common definition is <i>V=(I<sub>max</sub>-I<sub>min</sub>)/(I<sub>max</sub>+I<sub>min</sub>)</i>, bounded from zero to one.</p><p><b>(b)</b> Perfect route distinguishability removes the coherent cross term in the unconditioned pattern, so ideal visibility falls to zero.</p><p><b>(c)</b> If probe outcomes are measured in a basis that does not distinguish paths and data are sorted conditionally, relative-phase correlations can reappear without changing earlier recorded events.</p><p><b>(d)</b> Block one arm to measure backgrounds and individual envelopes. A common error is claiming that human knowledge rather than physical entanglement controls the pattern.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Define an observable measure of interference visibility.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Predict visibility as perfectly distinguishable route records develop.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Explain why erasing an accessible route record can restore conditional interference.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Identify one control and one common interpretive error.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-16": {
  "page": 48,
  "why": "<p><b>(a)</b> A unit-magnitude phase factor leaves the instantaneous <i>|ψ(x)|<sup>2</sup></i> unchanged.</p><p><b>(b)</b> A spatial phase gradient changes local wave number and momentum content; subsequent evolution or recombination can convert that phase into a changed position distribution.</p><p><b>(c)</b> Measure momentum or allow the state to propagate and compare later interference fringes with the unmodified preparation.</p><p><b>(d)</b> If every possible observable distribution remains identical, the descriptions are physically equivalent; if any controlled experiment differs, the phase operation has empirical content.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Explain why position probabilities at that instant may be unchanged.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Explain how later momentum or interference data can change.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"State a falsifiable test of the claim.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Give a criterion for whether the modification is physically distinct.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-17": {
  "page": 49,
  "why": "<p><b>(a)</b> Width might mean full aperture, first-zero distance, full width at half maximum, or standard deviation. Fourier transforms attach different constants to each definition and shape.</p><p><b>(b)</b> For standard deviations of canonical position and momentum, <i>σ<sub>x</sub>σ<sub>p</sub>≥</i>ℏ<i>/2</i>.</p><p><b>(c)</b> A sharp-edged rectangular aperture produces a sinc-like momentum amplitude with slowly decaying tails; some moments can be sensitive or divergent under idealization.</p><p><b>(d)</b> State the envelope, define each width mathematically, report the corresponding transform convention, and distinguish an order estimate from a rigorous bound.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Explain why their numerical uncertainty products differ.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"State the rigorous inequality using standard deviations.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Explain why the slit may have troublesome momentum variance.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Design a reporting convention that avoids false precision.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-18": {
  "page": 50,
  "why": "<p><b>(a)</b> For fixed mass, <i>λ=h/(mv)</i>, so faster particles have shorter wavelengths.</p><p><b>(b)</b> Bragg's law gives smaller <i>sinθ=nλ/(2d)</i>; allowed spots shift toward smaller glancing angles.</p><p><b>(c)</b> Each detection is localized, while the probability amplitude across repeated identical particles interferes to determine the spot distribution.</p><p><b>(d)</b> Control electromagnetic deflection for charged particles, detector geometry, multiple scattering, sample orientation, beam energy spread, and background scattering.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Relate particle speed to de Broglie wavelength in the nonrelativistic regime.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Predict the angular trend when speed increases at fixed lattice spacing and order.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Explain why localized detector hits do not refute diffraction.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"List two alternative causes to control experimentally.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-19": {
  "page": 51,
  "why": "<p><b>(a)</b> Choose <i>E<sub>0</sub>=0</i>, <i>E<sub>1</sub>=</i>ℏ<i>(1.0)</i>, and <i>E<sub>2</sub>=</i>ℏ<i>(2.5)</i>; then the <i>1.5</i> angular-frequency line is the difference between levels two and one through <i>Δ E=</i>ℏ<i>ω</i>.</p><p><b>(b)</b> Adding a level <i>E<sub>3</sub>=</i>ℏ<i>(4.0)</i> makes its gap to <i>E<sub>2</sub></i> equal <i>1.5</i>, or other assignments are possible. The four values can fit more than one graph.</p><p><b>(c)</b> Spectral lines provide pairwise differences, not absolute energies or unique labels; missing and coincident transitions create ambiguity.</p><p><b>(d)</b> Measure line correlations in controlled excitation, polarization selection rules, Zeeman splitting, absorption from a known initial state, or additional combination frequencies.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Construct one possible set of levels consistent with three of the lines.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Use the Ritz principle to place the fourth line if possible.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Explain nonuniqueness of the reconstruction.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Propose one further observation that would constrain the scheme.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-20": {
  "page": 52,
  "why": "<p><b>(a)</b> Localized source and detector events, conserved charge, and approximate packet centers justify particle language in suitable contexts.</p><p><b>(b)</b> A pre-existing classical path with ordinary probabilities cannot reproduce coherent addition, diffraction, or complementary preparations without adding the quantum amplitude structure.</p><p><b>(c)</b> Apparatus becomes physically correlated or entangled with alternatives; recorded distinctions change which amplitudes interfere. This is a dynamical interaction, not a mental act.</p><p><b>(d)</b> Use trajectories when wave-packet spreads and interference features are far below resolution, actions are large relative to ℏ, and environmental decoherence is rapid compared with the experiment. Even then, deterministic classical dynamics can become practically unpredictable when tiny initial-condition errors are rapidly amplified; that epistemic limitation is distinct from a quantum state specifying only probabilities for individual outcomes.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Identify what is useful in the particle language.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Identify what the claim misses about amplitudes and interference.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Explain the role of measurement coupling without appealing to consciousness.\"</li><li><b>(d), 3 points:</b> one point for a valid scale-based trajectory criterion; one for distinguishing classical error amplification from quantum indeterminacy; one for a concrete physical interpretation corresponding to \"Give a scale-based criterion for when a trajectory model is adequate, and contrast quantum indeterminacy with classical sensitivity to initial conditions.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 }
});
