Feynman.add('3-09', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>With <span class=\"fl-inline\">A&gt;0</span> the localized Hamiltonian has row sums <span class=\"fl-inline\">E_0-A</span>. Acting on the equal-component column therefore gives</p><span class=\"fl-display\">H|II\\rangle=(E_0-A)|II\\rangle.</span><p>The opposite-sign column has energy <span class=\"fl-inline\">E_0+A</span>, larger by <span class=\"fl-inline\">2A</span>.</p>",
  "other": {
   "A": "<p>The antisymmetric state has energy <i>E<sub>0</sub>+A</i>.</p>",
   "B": "<p>Localized states are not energy eigenstates when <i>A≠0</i>.</p>",
   "D": "<p>Tunneling lifts the degeneracy.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>The phases of the two energy amplitudes separate at an angular rate given by the level spacing divided by <span class=\"fl-inline\">\\hbar</span>.</p><span class=\"fl-display\">\\omega_0=\\frac{(E_0+A)-(E_0-A)}{\\hbar}=\\frac{2A}{\\hbar}.</span><p>The ordinary line frequency in cycles per second is <span class=\"fl-inline\">2A/h</span>.</p>",
  "other": {
   "A": "<p>This uses only half the gap.</p>",
   "C": "<p>The common energy origin is not the transition gap.</p>",
   "D": "<p>The absolute energy does not set the line.</p>"
  }
 },
 "MCQ-03": {
  "answer": "C",
  "page": 3,
  "why": "<p>In either parity state the two opposite localized orientations have probabilities <span class=\"fl-inline\">1/2</span> each. Their dipole contributions sum to <span class=\"fl-inline\">\\mu/2-\\mu/2=0</span> despite the finite dipole magnitude in each configuration.</p>",
  "other": {
   "A": "<p>Opposite localized contributions cancel.</p>",
   "B": "<p>Neither parity state has one definite localized orientation.</p>",
   "D": "<p>All expectations of fixed operators are constant in a single stationary state.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>Subtract <span class=\"fl-inline\">E_0 I</span> and denote the remaining eigenvalue by <span class=\"fl-inline\">x</span>. Setting the determinant of the shifted matrix to zero gives</p><span class=\"fl-display\">(\\mu E-x)(-\\mu E-x)-A^2=0.</span><p>Thus <span class=\"fl-inline\">x=\\pm\\sqrt{A^2+\\mu^2E^2}</span>. Add the common energy back to obtain the two branches.</p>",
  "other": {
   "A": "<p>Adding the magnitudes would introduce a spurious linear shift at weak field. The bias and coupling enter different matrix entries.</p>",
   "C": "<p>It omits tunneling coupling.</p>",
   "D": "<p>The square-root argument has wrong dimensions.</p>"
  }
 },
 "MCQ-05": {
  "answer": "A",
  "page": 4,
  "why": "<p>For <span class=\"fl-inline\">|\\mu E|\\ll A</span>, factor <span class=\"fl-inline\">A&gt;0</span> from the exact square root and expand in <span class=\"fl-inline\">(\\mu E/A)^2</span>.</p><span class=\"fl-display\">\\sqrt{A^2+\\mu^2E^2}\\simeq A+\\frac{\\mu^2E^2}{2A}.</span><p>Relative to zero field the upper level rises by the second term, and the lower falls by the same amount.</p>",
  "other": {
   "B": "<p>The first-order term vanishes by parity.</p>",
   "C": "<p>This expression is dimensionless.</p>",
   "D": "<p>This is a strong-field-style inverse expansion.</p>"
  }
 },
 "MCQ-06": {
  "answer": "D",
  "page": 4,
  "why": "<p>For a molecule following a local internal eigenstate, the branch energy <span class=\"fl-inline\">U_j(\\mathbf r)</span> acts as a potential. Its center-of-mass force is <span class=\"fl-inline\">\\mathbf F_j=-\\nabla U_j</span>. A uniform shift has zero slope even when it is large.</p>",
  "other": {
   "A": "<p>Uniform internal shifts produce no center-of-mass force.</p>",
   "B": "<p>Frequency alone does not specify force.</p>",
   "C": "<p>A universal constant has zero gradient.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 5,
  "why": "<p>The lower branch has weak-field shift <span class=\"fl-inline\">-\\mu^2E^2/(2A)</span>. Taking the negative spatial gradient gives</p><span class=\"fl-display\">\\mathbf F_-=\\frac{\\mu^2}{2A}\\nabla E^2.</span><p>This points toward increasing field magnitude. The upper branch has the opposite slope and force.</p>",
  "other": {
   "A": "<p>The upper level rises with field magnitude.</p>",
   "C": "<p>Their opposite energy slopes give opposite forces.</p>",
   "D": "<p>Neutral objects with dipoles can feel gradient forces.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 5,
  "why": "<p>The two rotating pieces of <span class=\"fl-inline\">2E_d\\cos\\omega t</span> each have amplitude <span class=\"fl-inline\">E_d</span>. Matching the retained coupling to the conventional Rabi Hamiltonian gives</p><span class=\"fl-display\">\\mu E_d=\\frac{\\hbar\\Omega}{2},\\quad\\Omega=\\frac{2\\mu E_d}{\\hbar}.</span>",
  "other": {
   "A": "<p>With this field definition <span class=\"fl-inline\">\\mu E_d/\\hbar</span> is the coefficient of a rotating amplitude equation, equal to half the Rabi angular frequency.</p>",
   "B": "<p>This is the bare molecular frequency, not the drive strength.</p>",
   "C": "<p>Rabi rate is linear in field amplitude.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 5,
  "why": "<p>Multiplying the raising phase by the negative-frequency drive term gives <span class=\"fl-inline\">e^{i\\omega_0t}e^{-i\\omega t}=e^{-i\\Delta t}</span>. Thus <span class=\"fl-inline\">\\Delta=\\omega-\\omega_0</span> is positive for a drive above resonance.</p>",
  "other": {
   "B": "<p>The sum labels the rapidly rotating counter-rotating term.</p>",
   "C": "<p>Both <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">\\mu E_d</span> have units of energy. Their difference is neither an angular frequency nor the mismatch between drive and transition.</p>",
   "D": "<p>A product has wrong units.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 6,
  "why": "<p>In the interaction picture the drive produces factors <span class=\"fl-inline\">e^{-i\\Delta t}</span> and <span class=\"fl-inline\">e^{i(\\omega+\\omega_0)t}</span>. With weak near-resonant driving the second rapidly averages over many cycles while the first builds amplitude over a longer time.</p>",
  "other": {
   "A": "<p>Slow terms accumulate coherently.</p>",
   "B": "<p>Removing all coupling removes the transition.</p>",
   "C": "<p>The gap is required to define resonance.</p>"
  }
 },
 "MCQ-11": {
  "answer": "A",
  "page": 6,
  "why": "<p>In the resonant rotating frame choose the drive phase so <span class=\"fl-inline\">H_{\\rm eff}=\\hbar\\Omega\\sigma_x/2</span>. Since <span class=\"fl-inline\">\\sigma_x^2=I</span>, the state initially in the lower level <span class=\"fl-inline\">|l\\rangle</span> evolves to</p><span class=\"fl-display\">\\cos(\\Omega t/2)|l\\rangle-i\\sin(\\Omega t/2)|u\\rangle.</span><p>The upper population is the squared modulus of the second coefficient.</p>",
  "other": {
   "B": "<p>This loses the two-level rotation half-angle.</p>",
   "C": "<p>Closed coherent driving is not irreversible exponential loss.</p>",
   "D": "<p>The early rise is quadratic, <span class=\"fl-inline\">P\\simeq(\\Omega t/2)^2</span>. A linear law also fails the probability bound at large time.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 6,
  "why": "<p>For pulse area <span class=\"fl-inline\">\\theta=\\int\\Omega(t)\\,dt</span> and fixed drive phase, the two amplitude magnitudes are <span class=\"fl-inline\">|\\cos(\\theta/2)|</span> and <span class=\"fl-inline\">|\\sin(\\theta/2)|</span>. When <span class=\"fl-inline\">\\theta=\\pi/2</span>, each is <span class=\"fl-inline\">1/\\sqrt2</span> and the drive fixes their relative phase. A second pulse can reveal the coherence.</p>",
  "other": {
   "A": "<p>Complete transfer needs area <i>π</i>.</p>",
   "B": "<p>A unitary pulse preserves coherence.</p>",
   "C": "<p>Zero-area evolution would leave the state unchanged.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 7,
  "why": "<p>A resonant pulse of area <span class=\"fl-inline\">2\\pi</span> has transfer probability <span class=\"fl-inline\">\\sin^2\\pi=0</span> and return probability <span class=\"fl-inline\">\\cos^2\\pi=1</span>. The returning amplitude can have the opposite sign in the rotating frame.</p>",
  "other": {
   "A": "<p>Complete transfer occurs at <i>π</i>, not <i>2π</i>.</p>",
   "B": "<p>Unitary evolution alone does not create a mixture.</p>",
   "C": "<p>Normalization always gives total probability one.</p>"
  }
 },
 "MCQ-14": {
  "answer": "B",
  "page": 7,
  "why": "<p>Set <span class=\"fl-inline\">R=\\sqrt{\\Omega^2+\\Delta^2}</span>. The traceless rotating-frame matrix <span class=\"fl-inline\">K=(\\Omega\\sigma_x-\\Delta\\sigma_z)/2</span> in frequency units satisfies <span class=\"fl-inline\">K^2=R^2 I/4</span>. Its exponential has transition element</p><span class=\"fl-display\">U_{ul}=-i\\frac{\\Omega}{R}\\sin(RT/2).</span><p>Squaring gives the prefactor <span class=\"fl-inline\">\\Omega^2/R^2</span> as well as the changed oscillation frequency.</p>",
  "other": {
   "A": "<p>No transition occurs without coupling <i>Ω</i>.</p>",
   "C": "<p>This can exceed one and has the wrong resonance limit.</p>",
   "D": "<p>Coherent detuning produces oscillatory cancellation, not universal exponential decay.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 8,
  "why": "<p>At fixed <span class=\"fl-inline\">\\Omega</span> and <span class=\"fl-inline\">\\Delta</span>, vary only the pulse length. The first maximum is at <span class=\"fl-inline\">T=\\pi/\\sqrt{\\Omega^2+\\Delta^2}</span> when the sine squared reaches one. The prefactor remains</p><span class=\"fl-display\">P_{\\max}=\\frac{\\Omega^2}{\\Omega^2+\\Delta^2}&lt;1</span><p>for nonzero detuning.</p>",
  "other": {
   "B": "<p>This is the complementary geometric factor.</p>",
   "C": "<p>Detuning prevents complete inversion with a simple constant pulse.</p>",
   "D": "<p>This expression can exceed one.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 8,
  "why": "<p>For a weak rectangular pulse the amplitude is proportional to a time integral. Divide by its value at resonance to get</p><span class=\"fl-display\">\\frac1T\\int_0^T e^{-i\\Delta t}dt=e^{-ix}\\frac{\\sin x}{x},\\qquad x=\\Delta T/2.</span><p>Taking the squared modulus removes the phase. At <span class=\"fl-inline\">x=0</span> the continuous limit is one.</p>",
  "other": {
   "A": "<p>Hyperbolic growth is not coherent phase cancellation.</p>",
   "B": "<p>A delta function is only an infinite-time idealization.</p>",
   "C": "<p>This grows off resonance rather than cancelling.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 8,
  "why": "<p>The weak rectangular-pulse response first vanishes on either side when <span class=\"fl-inline\">|\\Delta|T/2=\\pi</span>. The angular-frequency separation of these zeros is <span class=\"fl-inline\">4\\pi/T</span>, so doubling the pulse length halves this width.</p>",
  "other": {
   "A": "<p>This reverses time-frequency scaling.</p>",
   "B": "<p>Finite duration cannot produce an ideal delta line.</p>",
   "D": "<p>The absolute energy origin is irrelevant.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 9,
  "why": "<p>Two equal contributions separated by <span class=\"fl-inline\">\\tau</span> have relative phase <span class=\"fl-inline\">\\Delta\\tau</span>. When that phase reaches <span class=\"fl-inline\">\\pi</span>, they cancel. On resonance the phase stays fixed and all corresponding contributions add with the same sign.</p>",
  "other": {
   "A": "<p>Finite pulses possess a range of frequencies.</p>",
   "B": "<p>The drive supplies energy. Cancellation follows directly from integrating the time-dependent amplitude.</p>",
   "C": "<p>Unitary evolution preserves norm.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 9,
  "why": "<p>For weak radiation the line samples a narrow band of the spectrum. If spectral intensity <span class=\"fl-inline\">I_\\omega</span> is smooth across that band, it can be evaluated at <span class=\"fl-inline\">\\omega_0</span> in the line integral.</p><span class=\"fl-display\">W_{\\rm abs}\\propto |\\langle u|d|l\\rangle|^2 I_\\omega(\\omega_0).</span><p>Here <span class=\"fl-inline\">d</span> is the dipole component along the polarization.</p>",
  "other": {
   "A": "<p>Far-detuned components largely cancel.</p>",
   "C": "<p>The relevant quantity is an off-diagonal transition dipole.</p>",
   "D": "<p>Only energy differences enter resonance.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 9,
  "why": "<p>The dipole component <span class=\"fl-inline\">d</span> is Hermitian. Reversing the transition conjugates its matrix element,</p><span class=\"fl-display\">\\langle l|d|u\\rangle=\\langle u|d|l\\rangle^*.</span><p>Both squared magnitudes are equal. For a pair of nondegenerate states in the same radiation field the stimulated rates per available molecule therefore match.</p>",
  "other": {
   "A": "<p>Both directions use the light-matter interaction.</p>",
   "B": "<p>A driven upper state can emit coherently.</p>",
   "D": "<p>Net rates depend crucially on populations.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 10,
  "why": "<p>With matched stimulated coefficients for two nondegenerate levels, the field gain is proportional to <span class=\"fl-inline\">N_u-N_l</span>. To amplify a small signal after losses, this difference must be positive and large enough for the gain to exceed the loss.</p>",
  "other": {
   "A": "<p>Ordinary thermal populations produce net absorption.</p>",
   "B": "<p>Equal populations give no net stimulated gain.</p>",
   "C": "<p>The transition dipole, not a permanent parity dipole, couples the states.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 10,
  "why": "<p>A prescribed field set to zero leaves no time-dependent drive in the molecular equations. Quantizing the radiation lets <span class=\"fl-inline\">|u,0\\rangle</span> couple to <span class=\"fl-inline\">|l,1\\rangle</span>, providing a channel into initially empty modes. That is the origin of spontaneous emission in this description.</p>",
  "other": {
   "B": "<p>Semiclassical theory captures coherent driving.</p>",
   "C": "<p>No radiation dynamics is needed for a static shift.</p>",
   "D": "<p>Molecular diagonalization precedes field quantization.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 11,
  "why": "<p>The weak approximation holds the initial population nearly fixed. Once the pulse area is appreciable, transfer changes that population and stimulated emission competes with absorption. With relaxation under sustained drive the response can saturate and its linewidth can increase with power.</p>",
  "other": {
   "A": "<p>The reservoir approximation fails as population moves.</p>",
   "B": "<p>Strong coupling broadens rather than guarantees narrowing.</p>",
   "D": "<p>Unitarity bounds probabilities.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 11,
  "why": "<p>A static bias changes the eigenvectors and the gap. A drive near the gap frequency supplies a slowly varying term in the interaction picture, so its contributions can accumulate into a large transition amplitude. Switching a static field suddenly can also create a superposition.</p>",
  "other": {
   "B": "<p>Beam acceleration requires gradients.</p>",
   "C": "<p>Static fields do not imply irreversible photon emission.</p>",
   "D": "<p>Off-diagonal resonant coupling changes populations.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 11,
  "why": "<p>For a weak rectangular pulse the first response zero lies at <span class=\"fl-inline\">|\\Delta|=2\\pi/T</span>. Changing the duration shifts that zero even if the ideal levels have no intrinsic width and the molecule itself is unchanged.</p>",
  "other": {
   "A": "<p>The gap remains as <i>T</i> changes.</p>",
   "B": "<p>The matrix element is a molecular property.</p>",
   "D": "<p>Hermiticity is structural, not a linewidth.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 12,
  "why": "<p>Rephasing gives <span class=\"fl-inline\">H'=S^\\dagger H S</span> with <span class=\"fl-inline\">S=\\operatorname{diag}(1,-1)</span>. Each original eigenvector <span class=\"fl-inline\">v</span> becomes <span class=\"fl-inline\">S^\\dagger v</span> at the same eigenvalue, even though the coupling now reads <span class=\"fl-inline\">+A</span>.</p>",
  "other": {
   "A": "<p>A basis rephasing cannot exchange physical levels.</p>",
   "B": "<p>Unitary rephasing does not remove coupling.</p>",
   "C": "<p>All observables, including spectra, remain invariant.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 12,
  "why": "<p>At zero field the line frequency is <span class=\"fl-inline\">\\nu_0=2A/h</span>. Replacing <span class=\"fl-inline\">A</span> by <span class=\"fl-inline\">A/3</span> gives <span class=\"fl-inline\">\\nu_0/3</span>, so a line initially at <span class=\"fl-inline\">24\\,\\mathrm{GHz}</span> would move to <span class=\"fl-inline\">8\\,\\mathrm{GHz}</span> in this model.</p>",
  "other": {
   "A": "<p>The splitting is proportional to <i>A</i>.</p>",
   "C": "<p>The line measures the coupling.</p>",
   "D": "<p>No square dependence applies.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 12,
  "why": "<p>In the chapter convention the field interaction is <span class=\"fl-inline\">\\mu E(t)D</span>, where <span class=\"fl-inline\">D=\\operatorname{diag}(1,-1)</span> in the localized basis. Acting on the symmetric ket gives</p><span class=\"fl-display\">D|II\\rangle=|I\\rangle,\\quad\\langle I|D|II\\rangle=1.</span><p>A time-varying field can transfer amplitude between the two parity states through this matrix element.</p>",
  "other": {
   "A": "<p>Parity-state diagonal dipoles vanish.</p>",
   "C": "<p>Energy comes from the driven field, not a global phase.</p>",
   "D": "<p>The interaction Hamiltonian remains Hermitian.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 13,
  "why": "<p>Substituting zero field into <span class=\"fl-inline\">E_\\pm=E_0\\pm\\sqrt{A^2+\\mu^2E^2}</span> leaves the two levels <span class=\"fl-inline\">E_0\\pm A</span> for <span class=\"fl-inline\">A&gt;0</span>. Removing the external bias leaves tunneling intact.</p>",
  "other": {
   "A": "<p>The bias vanishes at zero field.</p>",
   "B": "<p>The unperturbed eigenvalues differ by <i>2A</i>, not <i>4A</i>.</p>",
   "C": "<p>Tunneling removes degeneracy.</p>"
  }
 },
 "MCQ-30": {
  "answer": "B",
  "page": 13,
  "why": "<p>Replacing <span class=\"fl-inline\">E</span> by <span class=\"fl-inline\">-E</span> preserves <span class=\"fl-inline\">(\\mu E)^2</span>. Each branch therefore retains its quadratic energy shift. Reversal exchanges the favored localized side, even though both energies stay fixed.</p>",
  "other": {
   "A": "<p>The quadratic branch shift is even.</p>",
   "C": "<p>Weak parity-state shift has no linear term.</p>",
   "D": "<p>Both branches persist.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 14,
  "why": "<p>A sudden change leaves the ket continuous at the switch, but can change its components in the new energy basis. The phases of those components then evolve differently. A spatially uniform internal Hamiltonian has zero spatial derivative throughout the pulse.</p>",
  "other": {
   "A": "<p>Force needs a gradient.</p>",
   "B": "<p>A switched field can change internal amplitudes.</p>",
   "D": "<p>Coherent dynamics is not an automatic projection.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 14,
  "why": "<p>At fixed local field magnitude <span class=\"fl-inline\">F_j=-(dU_j/d|E|)\\,\\partial_x|E|</span>. Reversing the spatial slope alone reverses the force on each branch while keeping its magnitude fixed.</p>",
  "other": {
   "B": "<p>Force follows the signed spatial gradient.</p>",
   "C": "<p>Both energy gradients reverse.</p>",
   "D": "<p>Each branch still has a nonzero energy slope and the gradient has the same magnitude.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 14,
  "why": "<p>The physical field has peak amplitude <span class=\"fl-inline\">E_{\\rm peak}=2E_d</span>. Substitution in <span class=\"fl-inline\">\\Omega=2\\mu E_d/\\hbar</span> gives <span class=\"fl-inline\">\\Omega=\\mu E_{\\rm peak}/\\hbar</span>. Relabeling the same pulse cannot change its observed oscillation period.</p>",
  "other": {
   "A": "<p>This double-counts the peak convention.</p>",
   "B": "<p>This is too small by a factor of two.</p>",
   "C": "<p>That is the bare transition frequency.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 15,
  "why": "<p>With <span class=\"fl-inline\">\\Delta=\\omega-\\omega_0</span>, the three drive frequencies <span class=\"fl-inline\">\\omega_0-\\delta</span>, <span class=\"fl-inline\">\\omega_0</span> and <span class=\"fl-inline\">\\omega_0+\\delta</span> give detunings <span class=\"fl-inline\">-\\delta</span>, <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">+\\delta</span> for <span class=\"fl-inline\">\\delta&gt;0</span>. The sign keeps track of the side of resonance.</p>",
  "other": {
   "B": "<p>The definition changes sign at resonance.</p>",
   "C": "<p>That ordering would follow for the opposite convention <span class=\"fl-inline\">\\omega_0-\\omega</span>.</p>",
   "D": "<p>Only one point has zero detuning.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 15,
  "why": "<p>The rotating-wave approximation needs the envelope to evolve slowly compared with the sum-frequency oscillation. If <span class=\"fl-inline\">\\Omega</span> becomes comparable to <span class=\"fl-inline\">\\omega_0</span>, the rapidly rotating component can appreciably change the dynamics and shift the apparent resonance.</p>",
  "other": {
   "B": "<p>They become more important, not zero.</p>",
   "C": "<p>The molecular gap remains.</p>",
   "D": "<p>Strong drive still couples states.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 15,
  "why": "<p>A resonant pulse of area <span class=\"fl-inline\">\\pi</span> gives an opposite-state amplitude with magnitude <span class=\"fl-inline\">\\sin(\\pi/2)=1</span>. Its squared magnitude is one, so the initial level is empty.</p>",
  "other": {
   "A": "<p>A pi pulse gives transfer, not return.</p>",
   "C": "<p>Half transfer is a half-pi result.</p>",
   "D": "<p>Unitarity bounds probability.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 16,
  "why": "<p>The second pulse mixes the two components before counting. For equal weights, an effective test onto <span class=\"fl-inline\">(|l\\rangle+e^{i\\alpha}|u\\rangle)/\\sqrt2</span> gives</p><span class=\"fl-display\">P=\\frac{1+\\cos(\\phi-\\alpha)}2</span><p>when the superposition has relative phase <span class=\"fl-inline\">\\phi</span>. Scanning <span class=\"fl-inline\">\\alpha</span> measures the fringe offset.</p>",
  "other": {
   "A": "<p>Ramsey interference reads relative phase.</p>",
   "C": "<p>Unitary pulses preserve normalization.</p>",
   "D": "<p>Parity states do not carry a fixed classical orientation.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 16,
  "why": "<p>In the resonant rotating frame the coherent pulse has <span class=\"fl-inline\">U=\\cos(\\theta/2)I-i\\sin(\\theta/2)\\sigma_x</span>. At area <span class=\"fl-inline\">\\theta=2\\pi</span> the result is <span class=\"fl-inline\">-I</span>. A separate reference path that skipped the pulse could reveal that sign.</p>",
  "other": {
   "B": "<p>A common sign is global without a reference.</p>",
   "C": "<p>A coherent full rotation does not dephase.</p>",
   "D": "<p>The Hamiltonian spectrum is unchanged.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 16,
  "why": "<p>On resonance <span class=\"fl-inline\">R=\\sqrt{\\Omega^2+\\Delta^2}=|\\Omega|</span>. The factor <span class=\"fl-inline\">\\Omega^2/R^2</span> becomes one, leaving <span class=\"fl-inline\">\\sin^2(\\Omega T/2)</span>. This starts at zero and first reaches one when <span class=\"fl-inline\">|\\Omega|T=\\pi</span>.</p>",
  "other": {
   "A": "<p>The resonant limit depends on <i>Ω</i>, not detuning oscillation.</p>",
   "B": "<p>Coherent closed dynamics is not exponential.</p>",
   "C": "<p>Even the short-time expansion is <span class=\"fl-inline\">\\Omega^2 T^2/4</span>. Omitting the half-angle introduces a factor of four.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 17,
  "why": "<p>The maximum over pulse lengths is <span class=\"fl-inline\">[1+(\\Delta/\\Omega)^2]^{-1}</span>. Increasing <span class=\"fl-inline\">|\\Omega|</span> at fixed detuning drives the ratio toward zero. The maximum approaches one, though a fixed pulse length can still miss it.</p>",
  "other": {
   "B": "<p>The transverse coupling dominates at strong drive.</p>",
   "C": "<p>No universal half bound remains.</p>",
   "D": "<p>Probabilities cannot exceed one.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 17,
  "why": "<p>In weak excitation the amplitude is the Fourier transform of the pulse envelope. For an ideal Gaussian proportional to <span class=\"fl-inline\">e^{-t^2/(2\\sigma^2)}</span>, the amplitude scales as <span class=\"fl-inline\">e^{-\\sigma^2\\Delta^2/2}</span> and the probability as <span class=\"fl-inline\">e^{-\\sigma^2\\Delta^2}</span>. Abrupt rectangular edges produce the usual sidelobes.</p>",
  "other": {
   "A": "<p>Pulse shape changes its Fourier transform.</p>",
   "B": "<p>Finite duration cannot give an exact delta.</p>",
   "D": "<p>Gaussian time dependence does not create hyperbolic growth.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 17,
  "why": "<p>For cavity length <span class=\"fl-inline\">L</span> along the beam, the transit time is <span class=\"fl-inline\">T=L/v</span>. At fixed length the width scales as <span class=\"fl-inline\">1/T=v/L</span>. Doubling the speed therefore doubles the transit-time contribution.</p>",
  "other": {
   "A": "<p>Width scales inversely with time.</p>",
   "C": "<p>Interaction time has changed.</p>",
   "D": "<p>The ratio is two, not four.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 18,
  "why": "<p>At fixed detuning the phase spread is <span class=\"fl-inline\">|\\Delta|T</span>. Shortening the pulse keeps the contributions nearer alignment across the central lobe. Larger detunings are then required to reach its first zeros, even as the peak probability falls for fixed weak drive.</p>",
  "other": {
   "A": "<p>Shorter time means poorer resolution.</p>",
   "C": "<p>There is less phasor cancellation.</p>",
   "D": "<p>The molecular gap is independent of transit time.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 18,
  "why": "<p>Holding the transition dipole and populations fixed, <span class=\"fl-inline\">W_{\\rm abs}\\propto I_\\omega(\\omega_0)</span>. Doubling the intensity doubles the weak-field rate. Quadrupling would correspond to doubling the field amplitude under the same conditions.</p>",
  "other": {
   "A": "<p>Rate is linear in intensity.</p>",
   "B": "<p>Spectral intensity enters directly.</p>",
   "D": "<p>A doubled intensity does not mean a halved rate.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 19,
  "why": "<p>With equal nonzero stimulated rates <span class=\"fl-inline\">W</span> per molecule, the net number of photons added per time is <span class=\"fl-inline\">W(N_u-N_l)</span>. Equal populations give zero net gain even though both individual rates are nonzero. This balance excludes spontaneous emission.</p>",
  "other": {
   "B": "<p>Equal opposite rates cancel in the net.</p>",
   "C": "<p>Gain needs upper excess.</p>",
   "D": "<p>Microscopic stimulated transitions still occur.</p>"
  }
 },
 "MCQ-46": {
  "answer": "C",
  "page": 19,
  "why": "<p>At threshold the stimulated gain rate balances the cavity loss rate. In a linear model <span class=\"fl-inline\">g(N_u-N_l)=\\kappa</span> with fixed <span class=\"fl-inline\">g&gt;0</span>, so the required population difference rises proportionally with <span class=\"fl-inline\">\\kappa</span>.</p>",
  "other": {
   "A": "<p>Loss directly raises threshold.</p>",
   "B": "<p>A smaller upper-state population at fixed lower population would decrease gain.</p>",
   "D": "<p>A zero dipole would eliminate gain.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 19,
  "why": "<p>In a quantized mode the photon creation operator acts as</p><span class=\"fl-display\">a^\\dagger|n\\rangle=\\sqrt{n+1}\\,|n+1\\rangle.</span><p>Emission from <span class=\"fl-inline\">|u,n\\rangle</span> therefore couples to <span class=\"fl-inline\">|l,n+1\\rangle</span> with a photon-number-dependent amplitude. At <span class=\"fl-inline\">n=0</span> the matrix element remains nonzero.</p>",
  "other": {
   "A": "<p>Quantization introduces photon-number matrix elements.</p>",
   "C": "<p>An empty mode can receive a photon. In an ideal single mode the emitted excitation can also return coherently to the molecule.</p>",
   "D": "<p>Field quantization does not alter the isolated molecular gap.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 20,
  "why": "<p>On resonance the exact rotating-wave probability is <span class=\"fl-inline\">\\sin^2(\\Omega T/2)</span>. Replacing the sine by its argument requires small pulse area. A large-area pulse can give a small final probability by returning to the start after substantial intermediate transfer.</p>",
  "other": {
   "B": "<p>A small final value after many coherent oscillations does not justify expanding about zero pulse area.</p>",
   "C": "<p>The product <i>Ω T</i> controls depletion.</p>",
   "D": "<p>Long duration can invalidate perturbation theory.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 20,
  "why": "<p>As the bias varies, the instantaneous eigenvectors rotate. Adiabatic following requires their mixing rate <span class=\"fl-inline\">|\\langle +|\\dot -\\rangle|</span> to be small compared with <span class=\"fl-inline\">(E_+-E_-)/\\hbar</span>. The smallest avoided-crossing gap often gives the most demanding part of the ramp.</p>",
  "other": {
   "A": "<p>Adiabaticity compares ramp rate with level-gap dynamics.</p>",
   "B": "<p>Energy origin is irrelevant.</p>",
   "D": "<p>Gradient direction is a separate force question.</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 20,
  "why": "<p>For unit peak height the weak-pulse kernel is <span class=\"fl-inline\">K_T=(\\sin x/x)^2</span> with <span class=\"fl-inline\">x=\\Delta T/2</span>. Its area over all angular detunings is</p><span class=\"fl-display\">\\int_{-\\infty}^{\\infty}K_T\\,d\\Delta=\\frac2T\\int_{-\\infty}^{\\infty}\\frac{\\sin^2 x}{x^2}\\,dx=\\frac{2\\pi}{T}.</span><p>Thus <span class=\"fl-inline\">T K_T/(2\\pi)</span> has unit area and narrows toward a delta distribution. Reducing <span class=\"fl-inline\">\\Omega</span> keeps the weak-pulse derivation valid.</p>",
  "other": {
   "A": "<p>The dimensionless sinc area decreases as <i>1/T</i>.</p>",
   "B": "<p>The central response narrows.</p>",
   "D": "<p>The line-shape limit requires weak transfer as <i>T</i> grows.</p>"
  }
 },
 "FRQ-01": {
  "page": 21,
  "why": "<p><b>(a)</b> Apply the Hamiltonian to <i>(1,-1)<sup>T</sup>/√(2)</i> and <i>(1,1)<sup>T</sup>/√(2)</i>: <i>|I</i>⟩<i>=(|1</i>⟩<i>-|2</i>⟩<i>)/√(2)</i> has <i>E<sub>0</sub>+A</i>, while <i>|II</i>⟩<i>=(|1</i>⟩<i>+|2</i>⟩<i>)/√(2)</i> has <i>E<sub>0</sub>-A</i>. Their gap is <i>2A</i>.</p><p><b>(b)</b> In the localized basis <i>μ̂=μ(|1</i>⟩⟨<i>1|-|2</i>⟩⟨<i>2|)</i>. Direct expansion gives both diagonal parity expectations zero, while <i>μ̂|II</i>⟩<i>=μ|I</i>⟩, so ⟨ <i>I|μ̂|II</i>⟩<i>=μ</i>.</p><p><b>(c)</b> The off-diagonal element couples the levels even though neither parity state is permanently oriented. Resonance occurs at <i>ω<sub>0</sub>=2A/</i>ℏ, about <i>24 GHz</i> for the ammonia line.</p><p><b>(d)</b> Under <i>|2</i>⟩<i>→-|2</i>⟩, coupling and component signs transform together. The eigenvalues, <i>|</i>⟨ <i>I|μ̂|II</i>⟩<i>|<sup>2</sup></i>, transition frequency, and every probability remain invariant.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Parity states and transition dipole setup; 1 point for every definition or convention requested in part (a); 1 point for a conclusion consistent with: Apply the Hamiltonian to <i>(1,-1)<sup>T</sup>/√(2)</i> and <i>(1,1)<sup>T</sup>/√(2)</i>: <i>|I</i>⟩<i>=(|1</i>⟩<i>-|2</i>⟩<i>)/√(2)</i> has <i>E<sub>0</sub>+A</i>, while <i>|II</i>⟩<i>=(|1</i>⟩<i>+|2</i>⟩<i>)/√(2)</i> has <i>E<sub>0</sub>-A</i>. Their gap is <i>2A</i>.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation specific to Parity states and transition dipole; 1 point for the required intermediate algebra; 1 point for the derived result: In the localized basis <i>μ̂=μ(|1</i>⟩⟨<i>1|-|2</i>⟩⟨<i>2|)</i>. Direct expansion gives both diagonal parity expectations zero, while <i>μ̂|II</i>⟩<i>=μ|I</i>⟩, so ⟨ <i>I|μ̂|II</i>⟩<i>=μ</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the part (c) prediction; 1 point for its normalization, units, sign, or limiting check; 1 point for the physical interpretation: The off-diagonal element couples the levels even though neither parity state is permanently oriented. Resonance occurs at <i>ω<sub>0</sub>=2A/</i>ℏ, about <i>24 GHz</i> for the ammonia line.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition in part (d); 1 point for a justified new prediction; 1 point for the stated diagnostic or limit: Under <i>|2</i>⟩<i>→-|2</i>⟩, coupling and component signs transform together. The eigenvalues, <i>|</i>⟨ <i>I|μ̂|II</i>⟩<i>|<sup>2</sup></i>, transition frequency, and every probability remain invariant.</li></ul><h4>Acceptable alternatives</h4><p>A direct unitary transformation of both Hamiltonian and dipole matrices is equivalent to expanding every bra and ket. A reversal of every dipole or state label is acceptable if all energies, forces, and probabilities remain consistent. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not omit normalization, swap upper/lower parity energies, or confuse a zero diagonal dipole with a zero transition dipole. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-02": {
  "page": 22,
  "why": "<p><b>(a)</b> <i>H<sub>11</sub>=E<sub>0</sub>+μE</i>, <i>H<sub>22</sub>=E<sub>0</sub>-μE</i>, and <i>H<sub>12</sub>=H<sub>21</sub>=-A</i>; <i>μ&gt;0</i> labels the localized dipole magnitude.</p><p><b>(b)</b> Set the characteristic expression to zero: <i>(E<sub>0</sub>+μE-E)(E<sub>0</sub>-μE-E)-A<sup>2</sup>=0</i>. Therefore <i>(E-E<sub>0</sub>)<sup>2</sup>=A<sup>2</sup>+μ<sup>2</sup>E<sup>2</sup></i>, giving <i>E<sub>±</sub>=E<sub>0</sub>±√(A<sup>2</sup>+μ<sup>2</sup>E<sup>2</sup>)</i>. The ratio is <i>C<sub>2</sub>/C<sub>1</sub>=(E<sub>0</sub>+μE-E)/A</i>, followed by normalization.</p><p><b>(c)</b> For <i>|μE|&lt;&lt; A</i>, expand to <i>E<sub>±</sub> ≈ E<sub>0</sub>± A±μ<sup>2</sup>E<sup>2</sup>/(2A)</i>. For <i>|μE|&gt;&gt; A</i>, <i>E<sub>±</sub> ≈ E<sub>0</sub>±|μE|</i> with nearly localized eigenvectors. The lower weak branch has polarizability <i>μ<sup>2</sup>/A</i>.</p><p><b>(d)</b> The energy branches are even under <i>E→-E</i>, but each normalized coefficient ratio changes so the preferred localized orientation swaps.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Static Stark spectrum setup; 1 point for every definition or convention requested in part (a); 1 point for a conclusion consistent with: <i>H<sub>11</sub>=E<sub>0</sub>+μE</i>, <i>H<sub>22</sub>=E<sub>0</sub>-μE</i>, and <i>H<sub>12</sub>=H<sub>21</sub>=-A</i>; <i>μ&gt;0</i> labels the localized dipole magnitude.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation specific to Static Stark spectrum; 1 point for the required intermediate algebra; 1 point for the derived result: Set the characteristic expression to zero: <i>(E<sub>0</sub>+μE-E)(E<sub>0</sub>-μE-E)-A<sup>2</sup>=0</i>. Therefore <i>(E-E<sub>0</sub>)<sup>2</sup>=A<sup>2</sup>+μ<sup>2</sup>E<sup>2</sup></i>, giving <i>E<sub>±</sub>=E<sub>0</sub>±√(A<sup>2</sup>+μ<sup>2</sup>E<sup>2</sup>)</i>. The ratio is <i>C<sub>2</sub>/C<sub>1</sub>=(E<sub>0</sub>+μE-E)/A</i>, followed by normalization.</li><li><b>Part (c), 3 points:</b> 1 point for the part (c) prediction; 1 point for its normalization, units, sign, or limiting check; 1 point for the physical interpretation: For <i>|μE|&lt;&lt; A</i>, expand to <i>E<sub>±</sub> ≈ E<sub>0</sub>± A±μ<sup>2</sup>E<sup>2</sup>/(2A)</i>. For <i>|μE|&gt;&gt; A</i>, <i>E<sub>±</sub> ≈ E<sub>0</sub>±|μE|</i> with nearly localized eigenvectors. The lower weak branch has polarizability <i>μ<sup>2</sup>/A</i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition in part (d); 1 point for a justified new prediction; 1 point for the stated diagnostic or limit: The energy branches are even under <i>E→-E</i>, but each normalized coefficient ratio changes so the preferred localized orientation swaps.</li></ul><h4>Acceptable alternatives</h4><p>A mixing-angle diagonalization with <i>tan 2θ=A/(μE)</i> is equivalent to the coefficient-ratio method. A reversal of every dipole or state label is acceptable if all energies, forces, and probabilities remain consistent. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not write linear weak-field shifts or leave eigenvectors unnormalized. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-03": {
  "page": 23,
  "why": "<p><b>(a)</b> Use <i>E<sub>±</sub>(E)</i> and <b><i>F</i></b><i><sub>±</sub>=-</i> ∇ <i>E<sub>±</sub></i>; a uniform field alone supplies no spatial force.</p><p><b>(b)</b> <b><i>F</i></b><i><sub>±</sub>=-/+[μ<sup>2</sup>E/√(A<sup>2</sup>+μ<sup>2</sup>E<sup>2</sup>)]</i> ∇ <i>E</i>.</p><p><b>(c)</b> The lower state moves toward stronger field and the upper toward weaker field under the chosen labels.</p><p><b>(d)</b> Deflection vanishes, though energies, mixing, and internal phases can still change.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Molecular beam selector setup; 1 point for every definition or convention requested in part (a); 1 point for a conclusion consistent with: Use <i>E<sub>±</sub>(E)</i> and <b><i>F</i></b><i><sub>±</sub>=-</i> ∇ <i>E<sub>±</sub></i>; a uniform field alone supplies no spatial force.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation specific to Molecular beam selector; 1 point for the required intermediate algebra; 1 point for the derived result: <b><i>F</i></b><i><sub>±</sub>=-/+[μ<sup>2</sup>E/√(A<sup>2</sup>+μ<sup>2</sup>E<sup>2</sup>)]</i> ∇ <i>E</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the part (c) prediction; 1 point for its normalization, units, sign, or limiting check; 1 point for the physical interpretation: The lower state moves toward stronger field and the upper toward weaker field under the chosen labels.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition in part (d); 1 point for a justified new prediction; 1 point for the stated diagnostic or limit: Deflection vanishes, though energies, mixing, and internal phases can still change.</li></ul><h4>Acceptable alternatives</h4><p>Either exact-branch derivatives or the weak-field quadratic expansion may be used in their stated regimes. A reversal of every dipole or state label is acceptable if all energies, forces, and probabilities remain consistent. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not infer force from a uniform field or lose the minus sign in <b><i>F</i></b> <i>=-</i> ∇ <i>E</i>. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-04": {
  "page": 24,
  "why": "<p><b>(a)</b> For a chosen branch, <i>p<sub>ind</sub>=-∂ E/∂E</i>. The energy branch, field sign, and definition <i>p=-∂ E/∂E</i> must be declared together.</p><p><b>(b)</b> <i>p<sub>±</sub>=-/+μ<sup>2</sup>E/√(A<sup>2</sup>+μ<sup>2</sup>E<sup>2</sup>)</i>. Differentiating the exact square root gives a response that is linear only in the weak-field expansion, not at every field.</p><p><b>(c)</b> It is linear and small at weak field, then approaches magnitude <i>μ</i> at strong field. The zero-field and strong-field limits check odd response under field reversal and saturation at the permanent-dipole magnitude.</p><p><b>(d)</b> The dipole derivative is odd in field while the energy is even. Changing the sign of <i>E</i> swaps the preferred orientation while leaving the energy gap even.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Induced dipole setup; 1 point for every definition or convention requested in part (a); 1 point for a conclusion consistent with: For a chosen branch, <i>p<sub>ind</sub>=-∂ E/∂E</i>. The energy branch, field sign, and definition <i>p=-∂ E/∂E</i> must be declared together.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation specific to Induced dipole; 1 point for the required intermediate algebra; 1 point for the derived result: <i>p<sub>±</sub>=-/+μ<sup>2</sup>E/√(A<sup>2</sup>+μ<sup>2</sup>E<sup>2</sup>)</i>. Differentiating the exact square root gives a response that is linear only in the weak-field expansion, not at every field.</li><li><b>Part (c), 3 points:</b> 1 point for the part (c) prediction; 1 point for its normalization, units, sign, or limiting check; 1 point for the physical interpretation: It is linear and small at weak field, then approaches magnitude <i>μ</i> at strong field. The zero-field and strong-field limits check odd response under field reversal and saturation at the permanent-dipole magnitude.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition in part (d); 1 point for a justified new prediction; 1 point for the stated diagnostic or limit: The dipole derivative is odd in field while the energy is even. Changing the sign of <i>E</i> swaps the preferred orientation while leaving the energy gap even.</li></ul><h4>Acceptable alternatives</h4><p>Hellmann-Feynman differentiation or an explicit dipole expectation in the normalized eigenvector is acceptable. A reversal of every dipole or state label is acceptable if all energies, forces, and probabilities remain consistent. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not differentiate with respect to position when calculating the dipole or miss odd/even field symmetry. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-05": {
  "page": 25,
  "why": "<p><b>(a)</b> The localized basis has biases <span class=\"fl-inline\">\\pm\\mu E(t)</span> and tunneling element <span class=\"fl-inline\">-A</span>. The field-free gap <span class=\"fl-inline\">2A</span> gives <span class=\"fl-inline\">\\omega_0=2A/\\hbar</span>. Define <span class=\"fl-inline\">\\Delta=\\omega-\\omega_0</span>. Each rotating component of the field has magnitude <span class=\"fl-inline\">E_d</span>, so the retained coupling <span class=\"fl-inline\">\\mu E_d=\\hbar\\Omega/2</span> gives <span class=\"fl-inline\">\\Omega=2\\mu E_d/\\hbar</span> for a positive drive convention.</p><p><b>(b)</b> Write <span class=\"fl-inline\">a_j=\\gamma_j e^{-iE_jt/\\hbar}</span>. Differentiation cancels the diagonal energies in the Schrödinger equation. The first amplitude obeys</p><span class=\"fl-display\">i\\hbar\\dot\\gamma_{\\rm I}=\\mu E(t)e^{i\\omega_0t}\\gamma_{\\rm II}.</span><p>The reverse equation has the conjugate coupling. Expanding <span class=\"fl-inline\">2\\cos\\omega t=e^{i\\omega t}+e^{-i\\omega t}</span> gives</p><span class=\"fl-display\">i\\dot\\gamma_{\\rm I}=\\frac{\\Omega}{2}\\left(e^{-i\\Delta t}+e^{i(\\omega_0+\\omega)t}\\right)\\gamma_{\\rm II}.</span><p>The second equation contains <span class=\"fl-inline\">e^{i\\Delta t}</span> and <span class=\"fl-inline\">e^{-i(\\omega_0+\\omega)t}</span> multiplying <span class=\"fl-inline\">\\gamma_{\\rm I}</span>.</p><p><b>(c)</b> Near resonance require <span class=\"fl-inline\">|\\Delta|,|\\Omega|\\ll\\omega_0</span>. Average over many carrier cycles but a time short compared with population transfer and phase slip. The sum-frequency term largely cancels in that interval, leaving the slow component. At exact resonance the effective off-diagonal element is <span class=\"fl-inline\">\\hbar\\Omega/2</span>, giving transition probability <span class=\"fl-inline\">\\sin^2(\\Omega t/2)</span> from either initial level.</p><p><b>(d)</b> For strong drive the counter-rotating part no longer averages away during a population change. It produces fast modulation and can shift the resonance. While perturbation theory remains accurate the shift has a scale of order <span class=\"fl-inline\">\\Omega^2/\\omega_0</span>. At comparable frequencies, integrate the full two-component equations and check whether other levels are still negligible.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the zero-field splitting. Define the detuning sign. Account for the factor of two in the drive.</li><li><b>Part (b), 3 points.</b> Factor out both stationary phases. Derive the slowly varying term. Include the sum-frequency term and reverse coupling.</li><li><b>Part (c), 3 points.</b> State the frequency hierarchy. Explain the averaging interval. Retain the correct resonant coupling.</li><li><b>Part (d), 3 points.</b> Identify the lost separation of scales. Predict modulation and a resonance shift. Specify an appropriate calculation beyond weak drive.</li></ul><h4>Alternative approach</h4><p>A frame rotating with the drive yields a constant detuning term and a counter-rotating term at twice the drive frequency.</p><h4>Common errors</h4><p>Using the peak field as the amplitude of each exponential doubles the retained coupling. The detuning phase must reverse in the reverse equation.</p>"
 },
 "FRQ-06": {
  "page": 26,
  "why": "<p><b>(a)</b> At resonance use <i>H<sub>rot</sub>=(</i>ℏ<i>Ω/2)σ<sub>x</sub></i>, apart from a removable identity term, with initial column <i>(0,1)<sup>T</sup></i>.</p><p><b>(b)</b> Because <i>σ<sub>x</sub><sup>2</sup>=I</i>, <i>U=cos(Ω t/2)I-isin(Ω t/2)σ<sub>x</sub></i>. Acting on the initial column gives <i>a<sub>I</sub>=-isin(Ω t/2)</i> and <i>a<sub>II</sub>=cos(Ω t/2)</i>.</p><p><b>(c)</b> Thus <i>P<sub>I</sub>=sin<sup>2</sup>(Ω t/2)</i> and <i>P<sub>II</sub>=cos<sup>2</sup>(Ω t/2)</i>; the sum is one, the initial derivative of probability is zero, and a pi pulse transfers completely.</p><p><b>(d)</b> Doubling <i>E<sub>d</sub></i> doubles <i>Ω</i>; halve the duration or, for a varying cavity mode, keep <i>∫Ω(t)dt</i> fixed.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Resonant Rabi flopping setup; 1 point for every definition or convention requested in part (a); 1 point for a conclusion consistent with: At resonance use <i>H<sub>rot</sub>=(</i>ℏ<i>Ω/2)σ<sub>x</sub></i>, apart from a removable identity term, with initial column <i>(0,1)<sup>T</sup></i>.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation specific to Resonant Rabi flopping; 1 point for the required intermediate algebra; 1 point for the derived result: Because <i>σ<sub>x</sub><sup>2</sup>=I</i>, <i>U=cos(Ω t/2)I-isin(Ω t/2)σ<sub>x</sub></i>. Acting on the initial column gives <i>a<sub>I</sub>=-isin(Ω t/2)</i> and <i>a<sub>II</sub>=cos(Ω t/2)</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the part (c) prediction; 1 point for its normalization, units, sign, or limiting check; 1 point for the physical interpretation: Thus <i>P<sub>I</sub>=sin<sup>2</sup>(Ω t/2)</i> and <i>P<sub>II</sub>=cos<sup>2</sup>(Ω t/2)</i>; the sum is one, the initial derivative of probability is zero, and a pi pulse transfers completely.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition in part (d); 1 point for a justified new prediction; 1 point for the stated diagnostic or limit: Doubling <i>E<sub>d</sub></i> doubles <i>Ω</i>; halve the duration or, for a varying cavity mode, keep <i>∫Ω(t)dt</i> fixed.</li></ul><h4>Acceptable alternatives</h4><p>Matrix exponentiation, coupled-ODE solution, or Bloch rotation earns full credit. A reversal of every dipole or state label is acceptable if all energies, forces, and probabilities remain consistent. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not confuse <i>Ω</i> with <i>Ω/2</i> in the amplitude or ignore pulse area. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-07": {
  "page": 27,
  "why": "<p><b>(a)</b> A pi pulse has <i>Θ=∫Ω dt=π</i>; a half-pi pulse has <i>Θ=π/2</i>.</p><p><b>(b)</b> For a square field, <i>t<sub>π</sub>=π/Ω=π</i>ℏ<i>/(2μE<sub>d</sub>)</i> and <i>t<sub>π/2</sub>=t<sub>π</sub>/2</i>.</p><p><b>(c)</b> After a half-pi pulse the amplitudes have equal magnitudes but a definite relative phase, for example <i>(|II</i>⟩<i>-i|I</i>⟩<i>)/√(2)</i>. Its density matrix has nonzero off-diagonal terms, unlike a 50-50 mixture.</p><p><b>(d)</b> After free phase <i>φ</i>, a second half-pi pulse makes a final population proportional to <i>[1+cos(φ+φ<sub>drive</sub>)]/2</i>, with sign set by pulse convention. Scanning pulse phase reveals coherence.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Pi and half-pi pulses setup; 1 point for every definition or convention requested in part (a); 1 point for a conclusion consistent with: A pi pulse has <i>Θ=∫Ω dt=π</i>; a half-pi pulse has <i>Θ=π/2</i>.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation specific to Pi and half-pi pulses; 1 point for the required intermediate algebra; 1 point for the derived result: For a square field, <i>t<sub>π</sub>=π/Ω=π</i>ℏ<i>/(2μE<sub>d</sub>)</i> and <i>t<sub>π/2</sub>=t<sub>π</sub>/2</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the part (c) prediction; 1 point for its normalization, units, sign, or limiting check; 1 point for the physical interpretation: After a half-pi pulse the amplitudes have equal magnitudes but a definite relative phase, for example <i>(|II</i>⟩<i>-i|I</i>⟩<i>)/√(2)</i>. Its density matrix has nonzero off-diagonal terms, unlike a 50-50 mixture.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition in part (d); 1 point for a justified new prediction; 1 point for the stated diagnostic or limit: After free phase <i>φ</i>, a second half-pi pulse makes a final population proportional to <i>[1+cos(φ+φ<sub>drive</sub>)]/2</i>, with sign set by pulse convention. Scanning pulse phase reveals coherence.</li></ul><h4>Acceptable alternatives</h4><p>Pulse-area integration may replace a square-pulse duration when the cavity field varies. A reversal of every dipole or state label is acceptable if all energies, forces, and probabilities remain consistent. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not call an equal coherent superposition an incoherent mixture. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-08": {
  "page": 28,
  "why": "<p><b>(a)</b> <i>H<sub>rot</sub>=(</i>ℏ<i>/2)(Δσ<sub>z</sub>+Ωσ<sub>x</sub>)</i>, up to a declared detuning sign; its effective axis is proportional to <i>(Ω,0,Δ)</i>.</p><p><b>(b)</b> Since <i>(Δσ<sub>z</sub>+Ωσ<sub>x</sub>)<sup>2</sup>=(Δ<sup>2</sup>+Ω<sup>2</sup>)I</i>, exponentiation gives <i>U=cos(Ω<sub>eff</sub>T/2)I-isin(Ω<sub>eff</sub>T/2)(Δσ<sub>z</sub>+Ωσ<sub>x</sub>)/Ω<sub>eff</sub></i>. Therefore <i>P=Ω<sup>2</sup>sin<sup>2</sup>(Ω<sub>eff</sub>T/2)/Ω<sub>eff</sub><sup>2</sup></i>.</p><p><b>(c)</b> The sine is at most one, so <i>P<sub>max</sub>=Ω<sup>2</sup>/(Ω<sup>2</sup>+Δ<sup>2</sup>)</i>; detuning tilts the axis toward the initial pole and prevents full inversion.</p><p><b>(d)</b> At <i>Δ=0</i> recover <i>sin<sup>2</sup>(Ω T/2)</i>. For <i>|Δ|&gt;&gt;Ω</i>, the probability is bounded by <i>(Ω/Δ)<sup>2</sup></i> and oscillates rapidly.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Detuned constant pulse setup; 1 point for every definition or convention requested in part (a); 1 point for a conclusion consistent with: <i>H<sub>rot</sub>=(</i>ℏ<i>/2)(Δσ<sub>z</sub>+Ωσ<sub>x</sub>)</i>, up to a declared detuning sign; its effective axis is proportional to <i>(Ω,0,Δ)</i>.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation specific to Detuned constant pulse; 1 point for the required intermediate algebra; 1 point for the derived result: Since <i>(Δσ<sub>z</sub>+Ωσ<sub>x</sub>)<sup>2</sup>=(Δ<sup>2</sup>+Ω<sup>2</sup>)I</i>, exponentiation gives <i>U=cos(Ω<sub>eff</sub>T/2)I-isin(Ω<sub>eff</sub>T/2)(Δσ<sub>z</sub>+Ωσ<sub>x</sub>)/Ω<sub>eff</sub></i>. Therefore <i>P=Ω<sup>2</sup>sin<sup>2</sup>(Ω<sub>eff</sub>T/2)/Ω<sub>eff</sub><sup>2</sup></i>.</li><li><b>Part (c), 3 points:</b> 1 point for the part (c) prediction; 1 point for its normalization, units, sign, or limiting check; 1 point for the physical interpretation: The sine is at most one, so <i>P<sub>max</sub>=Ω<sup>2</sup>/(Ω<sup>2</sup>+Δ<sup>2</sup>)</i>; detuning tilts the axis toward the initial pole and prevents full inversion.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition in part (d); 1 point for a justified new prediction; 1 point for the stated diagnostic or limit: At <i>Δ=0</i> recover <i>sin<sup>2</sup>(Ω T/2)</i>. For <i>|Δ|&gt;&gt;Ω</i>, the probability is bounded by <i>(Ω/Δ)<sup>2</sup></i> and oscillates rapidly.</li></ul><h4>Acceptable alternatives</h4><p>Diagonalizing the rotating-frame matrix or rotating about its effective axis is equivalent. A reversal of every dipole or state label is acceptable if all energies, forces, and probabilities remain consistent. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not omit the prefactor <i>Ω<sup>2</sup>/(Ω<sup>2</sup>+Δ<sup>2</sup>)</i>. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-09": {
  "page": 28,
  "why": "<p><b>(a)</b> Require transition probability well below one and use <i>Δ=ω-ω<sub>0</sub></i>.</p><p><b>(b)</b> The amplitude is proportional to <i>μE<sub>d</sub>∫<sub>0</sub><sup>T</sup> e<sup>iΔ t</sup>dt/</i>ℏ, giving <i>P ≈ (μE<sub>d</sub>T/</i>ℏ<i>)<sup>2</sup>[sin(Δ T/2)/(Δ T/2)]<sup>2</sup></i>.</p><p><b>(c)</b> Zeros occur at <i>Δ T/2=±π</i>, so width scales as <i>1/T</i>.</p><p><b>(d)</b> A Gaussian time envelope gives a Gaussian-like spectrum with reduced rectangular sidelobes.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Weak-pulse sinc line setup; 1 point for every definition or convention requested in part (a); 1 point for a conclusion consistent with: Require transition probability well below one and use <i>Δ=ω-ω<sub>0</sub></i>.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation specific to Weak-pulse sinc line; 1 point for the required intermediate algebra; 1 point for the derived result: The amplitude is proportional to <i>μE<sub>d</sub>∫<sub>0</sub><sup>T</sup> e<sup>iΔ t</sup>dt/</i>ℏ, giving <i>P ≈ (μE<sub>d</sub>T/</i>ℏ<i>)<sup>2</sup>[sin(Δ T/2)/(Δ T/2)]<sup>2</sup></i>.</li><li><b>Part (c), 3 points:</b> 1 point for the part (c) prediction; 1 point for its normalization, units, sign, or limiting check; 1 point for the physical interpretation: Zeros occur at <i>Δ T/2=±π</i>, so width scales as <i>1/T</i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition in part (d); 1 point for a justified new prediction; 1 point for the stated diagnostic or limit: A Gaussian time envelope gives a Gaussian-like spectrum with reduced rectangular sidelobes.</li></ul><h4>Acceptable alternatives</h4><p>A Fourier-transform derivation is equivalent to direct integration of the interaction-picture ODE. A reversal of every dipole or state label is acceptable if all energies, forces, and probabilities remain consistent. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not use the perturbative line when <i>Ω T</i> or population transfer is large. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-10": {
  "page": 29,
  "why": "<p><b>(a)</b> For cavity length <i>L</i>, the times are <i>T=L/v</i> and <i>T/2</i>. The interaction time is fixed by apparatus length and molecular speed, <i>T=L/v</i>, before any spectral width is inferred.</p><p><b>(b)</b> The faster beam has about twice the transit-time width. A square interaction window gives a sinc-squared response with first zeros at detuning <i>Δ=±2π/T</i>.</p><p><b>(c)</b> Detuned phasors have half as long to cancel in the faster beam. The central-lobe angular-frequency scale therefore varies as <i>1/T</i>, while ordinary-frequency width differs by <i>2π</i>.</p><p><b>(d)</b> Doppler spread, collisions, finite lifetime, field inhomogeneity, or power broadening can dominate. A velocity distribution averages different <i>T</i> values and pulse areas, broadening and reducing the observed coherent contrast.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Transit-time broadening setup; 1 point for every definition or convention requested in part (a); 1 point for a conclusion consistent with: For cavity length <i>L</i>, the times are <i>T=L/v</i> and <i>T/2</i>. The interaction time is fixed by apparatus length and molecular speed, <i>T=L/v</i>, before any spectral width is inferred.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation specific to Transit-time broadening; 1 point for the required intermediate algebra; 1 point for the derived result: The faster beam has about twice the transit-time width. A square interaction window gives a sinc-squared response with first zeros at detuning <i>Δ=±2π/T</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the part (c) prediction; 1 point for its normalization, units, sign, or limiting check; 1 point for the physical interpretation: Detuned phasors have half as long to cancel in the faster beam. The central-lobe angular-frequency scale therefore varies as <i>1/T</i>, while ordinary-frequency width differs by <i>2π</i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition in part (d); 1 point for a justified new prediction; 1 point for the stated diagnostic or limit: Doppler spread, collisions, finite lifetime, field inhomogeneity, or power broadening can dominate. A velocity distribution averages different <i>T</i> values and pulse areas, broadening and reducing the observed coherent contrast.</li></ul><h4>Acceptable alternatives</h4><p>First-zero, half-maximum, or normalized-kernel area widths are acceptable when named. A reversal of every dipole or state label is acceptable if all energies, forces, and probabilities remain consistent. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not confuse angular-frequency zeros with ordinary-frequency widths. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-11": {
  "page": 30,
  "why": "<p><b>(a)</b> Substantial population transfer invalidates the undepleted lower-state assumption. The on-resonance coupling scale is the Rabi frequency <i>Ω</i>, proportional to field amplitude rather than intensity.</p><p><b>(b)</b> The response depends on <i>√(Ω<sup>2</sup>+Δ<sup>2</sup>)</i>, so <i>Ω</i> itself broadens the range of appreciable excitation. Weak-pulse perturbation requires both <i>Ω T&lt;&lt;1</i> and predicted transition probability much less than one.</p><p><b>(c)</b> The peak can saturate near unity while the frequency response broadens and oscillates with pulse area. At stronger drive exact two-level evolution is bounded and develops a generalized width controlled by both detuning and <i>Ω</i>.</p><p><b>(d)</b> Strong fields can activate counter-rotating terms or couple other rotational-vibrational states. To isolate Fourier narrowing while increasing <i>T</i>, reduce <i>Ω</i> so the pulse remains in the unsaturated regime.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Power broadening setup; 1 point for every definition or convention requested in part (a); 1 point for a conclusion consistent with: Substantial population transfer invalidates the undepleted lower-state assumption. The on-resonance coupling scale is the Rabi frequency <i>Ω</i>, proportional to field amplitude rather than intensity.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation specific to Power broadening; 1 point for the required intermediate algebra; 1 point for the derived result: The response depends on <i>√(Ω<sup>2</sup>+Δ<sup>2</sup>)</i>, so <i>Ω</i> itself broadens the range of appreciable excitation. Weak-pulse perturbation requires both <i>Ω T&lt;&lt;1</i> and predicted transition probability much less than one.</li><li><b>Part (c), 3 points:</b> 1 point for the part (c) prediction; 1 point for its normalization, units, sign, or limiting check; 1 point for the physical interpretation: The peak can saturate near unity while the frequency response broadens and oscillates with pulse area. At stronger drive exact two-level evolution is bounded and develops a generalized width controlled by both detuning and <i>Ω</i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition in part (d); 1 point for a justified new prediction; 1 point for the stated diagnostic or limit: Strong fields can activate counter-rotating terms or couple other rotational-vibrational states. To isolate Fourier narrowing while increasing <i>T</i>, reduce <i>Ω</i> so the pulse remains in the unsaturated regime.</li></ul><h4>Acceptable alternatives</h4><p>A Bloch-equation steady-state treatment is acceptable when its relaxation assumptions are stated. A reversal of every dipole or state label is acceptable if all energies, forces, and probabilities remain consistent. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not allow a perturbative probability above one or ignore saturation. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-12": {
  "page": 31,
  "why": "<p><b>(a)</b> Use intensity per angular frequency <i>I<sub>ω</sub></i> and <i>P=[μ<sup>2</sup>/(2ε<sub>0</sub>c</i>ℏ<i><sup>2</sup>)]∫ dω I<sub>ω</sub>(ω) 4sin<sup>2</sup>[(ω-ω<sub>0</sub>)T/2]/(ω-ω<sub>0</sub>)<sup>2</sup></i>.</p><p><b>(b)</b> For slowly varying <i>I<sub>ω</sub></i>, take it outside at <i>ω<sub>0</sub></i>. The remaining dimensional kernel has integral <i>2π T</i>, so <i>P=T πμ<sup>2</sup>I<sub>ω</sub>(ω<sub>0</sub>)/(ε<sub>0</sub>c</i>ℏ<i><sup>2</sup>)</i>.</p><p><b>(c)</b> The aligned-polarization rate is <i>R<sub>abs</sub>=πμ<sup>2</sup>I<sub>ω</sub>(ω<sub>0</sub>)/(ε<sub>0</sub>c</i>ℏ<i><sup>2</sup>)</i>. Rewriting intensity as spectral energy density defines the Einstein coefficient in <i>R=B<sub>12</sub>u(ω<sub>0</sub>)</i>.</p><p><b>(d)</b> If the source is narrower than <i>1/T</i>, its spectrum cannot be treated as constant across the kernel; retain the convolution and, for a coherent mode, solve Rabi dynamics rather than a constant-rate law.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Broadband absorption rate setup; 1 point for every definition or convention requested in part (a); 1 point for a conclusion consistent with: Use intensity per angular frequency <i>I<sub>ω</sub></i> and <i>P=[μ<sup>2</sup>/(2ε<sub>0</sub>c</i>ℏ<i><sup>2</sup>)]∫ dω I<sub>ω</sub>(ω) 4sin<sup>2</sup>[(ω-ω<sub>0</sub>)T/2]/(ω-ω<sub>0</sub>)<sup>2</sup></i>.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation specific to Broadband absorption rate; 1 point for the required intermediate algebra; 1 point for the derived result: For slowly varying <i>I<sub>ω</sub></i>, take it outside at <i>ω<sub>0</sub></i>. The remaining dimensional kernel has integral <i>2π T</i>, so <i>P=T πμ<sup>2</sup>I<sub>ω</sub>(ω<sub>0</sub>)/(ε<sub>0</sub>c</i>ℏ<i><sup>2</sup>)</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the part (c) prediction; 1 point for its normalization, units, sign, or limiting check; 1 point for the physical interpretation: The aligned-polarization rate is <i>R<sub>abs</sub>=πμ<sup>2</sup>I<sub>ω</sub>(ω<sub>0</sub>)/(ε<sub>0</sub>c</i>ℏ<i><sup>2</sup>)</i>. Rewriting intensity as spectral energy density defines the Einstein coefficient in <i>R=B<sub>12</sub>u(ω<sub>0</sub>)</i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition in part (d); 1 point for a justified new prediction; 1 point for the stated diagnostic or limit: If the source is narrower than <i>1/T</i>, its spectrum cannot be treated as constant across the kernel; retain the convolution and, for a coherent mode, solve Rabi dynamics rather than a constant-rate law.</li></ul><h4>Acceptable alternatives</h4><p>Angular-frequency or ordinary-frequency spectral densities are acceptable after all <i>2π</i> factors are declared. A reversal of every dipole or state label is acceptable if all energies, forces, and probabilities remain consistent. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not mix field amplitude, intensity, and spectral density or lose Fourier <i>2π</i> factors. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-13": {
  "page": 32,
  "why": "<p><b>(a)</b> Lower-to-upper transitions absorb; upper-to-lower transitions stimulate emission, with equal coupling magnitude. The same off-diagonal dipole matrix element governs the two reverse transitions by Hermitian conjugation.</p><p><b>(b)</b> Net stimulated gain is proportional to <i>N<sub>I</sub>-N<sub>II</sub></i> under equal line factors. Absorption is weighted by lower-state population and stimulated emission by upper-state population at the resonant spectral density.</p><p><b>(c)</b> Equal populations give zero net stimulated effect; inversion gives amplification. With the declared sign, net absorption is proportional to <i>N<sub>II</sub>-N<sub>I</sub></i>; population inversion makes it negative, which is gain.</p><p><b>(d)</b> The positive stimulated gain coefficient must exceed the cavity loss rate. Equal populations cancel the two stimulated rates even though each microscopic transition rate remains nonzero.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Absorption versus stimulated emission setup; 1 point for every definition or convention requested in part (a); 1 point for a conclusion consistent with: Lower-to-upper transitions absorb; upper-to-lower transitions stimulate emission, with equal coupling magnitude. The same off-diagonal dipole matrix element governs the two reverse transitions by Hermitian conjugation.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation specific to Absorption versus stimulated emission; 1 point for the required intermediate algebra; 1 point for the derived result: Net stimulated gain is proportional to <i>N<sub>I</sub>-N<sub>II</sub></i> under equal line factors. Absorption is weighted by lower-state population and stimulated emission by upper-state population at the resonant spectral density.</li><li><b>Part (c), 3 points:</b> 1 point for the part (c) prediction; 1 point for its normalization, units, sign, or limiting check; 1 point for the physical interpretation: Equal populations give zero net stimulated effect; inversion gives amplification. With the declared sign, net absorption is proportional to <i>N<sub>II</sub>-N<sub>I</sub></i>; population inversion makes it negative, which is gain.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition in part (d); 1 point for a justified new prediction; 1 point for the stated diagnostic or limit: The positive stimulated gain coefficient must exceed the cavity loss rate. Equal populations cancel the two stimulated rates even though each microscopic transition rate remains nonzero.</li></ul><h4>Acceptable alternatives</h4><p>Einstein-rate equations or microscopic conjugate transition amplitudes are equivalent. A reversal of every dipole or state label is acceptable if all energies, forces, and probabilities remain consistent. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not reverse the upper/lower population sign for net absorption versus gain. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-14": {
  "page": 33,
  "why": "<p><b>(a)</b> Setting the prescribed classical <i>E(t)</i> to zero removes the off-diagonal drive, so the isolated semiclassical two-state populations stay fixed.</p><p><b>(b)</b> Quantization replaces field amplitude by creation and annihilation operators. The emission matrix element contains ⟨ <i>n+1|a</i><sup>†</sup><i>|n</i>⟩<i>=√(n+1)</i>, which remains one at <i>n=0</i>; vacuum modes therefore permit spontaneous emission.</p><p><b>(c)</b> The <i>n</i> portion of <i>n+1</i> gives stimulated emission proportional to existing occupation, while the remaining one is spontaneous. Absorption contains <i>√(n)</i> and vanishes for vacuum.</p><p><b>(d)</b> Changing resonant mode density changes the sum over available final photon states, enhancing or suppressing decay; a high-quality resonant cavity can produce the Purcell effect.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Spontaneous emission boundary setup; 1 point for every definition or convention requested in part (a); 1 point for a conclusion consistent with: Setting the prescribed classical <i>E(t)</i> to zero removes the off-diagonal drive, so the isolated semiclassical two-state populations stay fixed.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation specific to Spontaneous emission boundary; 1 point for the required intermediate algebra; 1 point for the derived result: Quantization replaces field amplitude by creation and annihilation operators. The emission matrix element contains ⟨ <i>n+1|a</i><sup>†</sup><i>|n</i>⟩<i>=√(n+1)</i>, which remains one at <i>n=0</i>; vacuum modes therefore permit spontaneous emission.</li><li><b>Part (c), 3 points:</b> 1 point for the part (c) prediction; 1 point for its normalization, units, sign, or limiting check; 1 point for the physical interpretation: The <i>n</i> portion of <i>n+1</i> gives stimulated emission proportional to existing occupation, while the remaining one is spontaneous. Absorption contains <i>√(n)</i> and vanishes for vacuum.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition in part (d); 1 point for a justified new prediction; 1 point for the stated diagnostic or limit: Changing resonant mode density changes the sum over available final photon states, enhancing or suppressing decay; a high-quality resonant cavity can produce the Purcell effect.</li></ul><h4>Acceptable alternatives</h4><p>A qualitative quantized-mode argument is acceptable without a full field-mode sum. A reversal of every dipole or state label is acceptable if all energies, forces, and probabilities remain consistent. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not claim a zero classical field forbids quantum vacuum emission. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-15": {
  "page": 34,
  "why": "<p><b>(a)</b> State-dependent Stark energies yield opposite gradient forces and spatially separate the beam. The selector uses a spatial field gradient, because a uniform Stark shift changes internal energy but supplies no transverse force.</p><p><b>(b)</b> Send the upper maser state so the active ensemble is inverted relative to the lower state. For each adiabatic branch use <b><i>F</i></b> <i>=-</i> ∇ <i>E<sub>±</sub>(E)</i> to determine the deflection direction.</p><p><b>(c)</b> The resonant cavity stores the mode, and stimulated emissions add coherently when gain exceeds loss. Aperture placement must transmit the upper maser state and reject the lower state that would preferentially absorb cavity photons.</p><p><b>(d)</b> Selecting the lower state produces absorption rather than amplification. Velocity selection also controls residence time, so state purity and pulse area must be audited together.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Maser state selection setup; 1 point for every definition or convention requested in part (a); 1 point for a conclusion consistent with: State-dependent Stark energies yield opposite gradient forces and spatially separate the beam. The selector uses a spatial field gradient, because a uniform Stark shift changes internal energy but supplies no transverse force.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation specific to Maser state selection; 1 point for the required intermediate algebra; 1 point for the derived result: Send the upper maser state so the active ensemble is inverted relative to the lower state. For each adiabatic branch use <b><i>F</i></b> <i>=-</i> ∇ <i>E<sub>±</sub>(E)</i> to determine the deflection direction.</li><li><b>Part (c), 3 points:</b> 1 point for the part (c) prediction; 1 point for its normalization, units, sign, or limiting check; 1 point for the physical interpretation: The resonant cavity stores the mode, and stimulated emissions add coherently when gain exceeds loss. Aperture placement must transmit the upper maser state and reject the lower state that would preferentially absorb cavity photons.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition in part (d); 1 point for a justified new prediction; 1 point for the stated diagnostic or limit: Selecting the lower state produces absorption rather than amplification. Velocity selection also controls residence time, so state purity and pulse area must be audited together.</li></ul><h4>Acceptable alternatives</h4><p>A Stern-Gerlach-like force diagram or an energy-gradient derivation is acceptable. A reversal of every dipole or state label is acceptable if all energies, forces, and probabilities remain consistent. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not select the lower state when claiming amplification. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-16": {
  "page": 35,
  "why": "<p><b>(a)</b> A resonant mode, sufficient interaction, feedback, phase-coherent stimulated coupling, and pumping or beam replenishment are needed.</p><p><b>(b)</b> Round-trip or temporal small-signal gain must exceed total cavity and output losses.</p><p><b>(c)</b> Above threshold a narrow coherent field grows and then saturates; below threshold only weak spontaneous or injected response appears.</p><p><b>(d)</b> More loss demands larger inversion, coupling, density, or interaction time.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Maser threshold audit setup; 1 point for every definition or convention requested in part (a); 1 point for a conclusion consistent with: A resonant mode, sufficient interaction, feedback, phase-coherent stimulated coupling, and pumping or beam replenishment are needed.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation specific to Maser threshold audit; 1 point for the required intermediate algebra; 1 point for the derived result: Round-trip or temporal small-signal gain must exceed total cavity and output losses.</li><li><b>Part (c), 3 points:</b> 1 point for the part (c) prediction; 1 point for its normalization, units, sign, or limiting check; 1 point for the physical interpretation: Above threshold a narrow coherent field grows and then saturates; below threshold only weak spontaneous or injected response appears.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition in part (d); 1 point for a justified new prediction; 1 point for the stated diagnostic or limit: More loss demands larger inversion, coupling, density, or interaction time.</li></ul><h4>Acceptable alternatives</h4><p>Round-trip gain or continuous-time gain-rate notation is acceptable. A reversal of every dipole or state label is acceptable if all energies, forces, and probabilities remain consistent. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not equate inversion alone with above-threshold oscillation. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-17": {
  "page": 36,
  "why": "<p><b>(a)</b> <i>E<sub>peak</sub>=2E<sub>d</sub></i>. Declare whether <i>E<sub>d</sub></i> is the positive-frequency amplitude in <i>2E<sub>d</sub>cosω t</i> or the full peak cosine amplitude.</p><p><b>(b)</b> <i>Ω=μE<sub>peak</sub>/</i>ℏ<i>=2μE<sub>d</sub>/</i>ℏ. Under the positive-frequency convention, <i>Ω=2μE<sub>d</sub>/</i>ℏ; changing convention rescales the symbol, not the physical pulse.</p><p><b>(c)</b> Both give <i>t<sub>π</sub>=π/Ω</i>. The cycle-averaged intensity is <i>I=2ε<sub>0</sub>cE<sub>d</sub><sup>2</sup></i> in that same convention.</p><p><b>(d)</b> A factor-of-two error predicts the wrong oscillation period or pulse area while resonance frequency remains unchanged. Converting both formulas to one field definition makes their predicted pulse area and transition probability identical.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Field-amplitude convention audit setup; 1 point for every definition or convention requested in part (a); 1 point for a conclusion consistent with: <i>E<sub>peak</sub>=2E<sub>d</sub></i>. Declare whether <i>E<sub>d</sub></i> is the positive-frequency amplitude in <i>2E<sub>d</sub>cosω t</i> or the full peak cosine amplitude.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation specific to Field-amplitude convention audit; 1 point for the required intermediate algebra; 1 point for the derived result: <i>Ω=μE<sub>peak</sub>/</i>ℏ<i>=2μE<sub>d</sub>/</i>ℏ. Under the positive-frequency convention, <i>Ω=2μE<sub>d</sub>/</i>ℏ; changing convention rescales the symbol, not the physical pulse.</li><li><b>Part (c), 3 points:</b> 1 point for the part (c) prediction; 1 point for its normalization, units, sign, or limiting check; 1 point for the physical interpretation: Both give <i>t<sub>π</sub>=π/Ω</i>. The cycle-averaged intensity is <i>I=2ε<sub>0</sub>cE<sub>d</sub><sup>2</sup></i> in that same convention.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition in part (d); 1 point for a justified new prediction; 1 point for the stated diagnostic or limit: A factor-of-two error predicts the wrong oscillation period or pulse area while resonance frequency remains unchanged. Converting both formulas to one field definition makes their predicted pulse area and transition probability identical.</li></ul><h4>Acceptable alternatives</h4><p>Either peak field or positive-frequency amplitude may be primary if translated exactly. A reversal of every dipole or state label is acceptable if all energies, forces, and probabilities remain consistent. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not compare two Rabi formulas before translating peak-amplitude notation. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-18": {
  "page": 37,
  "why": "<p><b>(a)</b> The enlarged state evolves unitarily while collision records reduce off-diagonal molecular density components. Pure dephasing damps the off-diagonal density-matrix elements while leaving instantaneous energy-basis populations unchanged.</p><p><b>(b)</b> Oscillations lose contrast and a perfect pi pulse no longer gives unit transfer. The coherent Rabi signal therefore acquires a decaying contrast envelope rather than a simple loss of total probability.</p><p><b>(c)</b> Pure dephasing erases phase without directly changing populations; relaxation changes upper and lower occupations. Population relaxation changes the diagonal entries as well and approaches a state-dependent equilibrium.</p><p><b>(d)</b> Fewer collisions extend coherence and narrow collision broadening, restoring clearer flops. Separate the mechanisms by measuring both oscillation contrast and long-time populations over the same delay range.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Decohering Rabi experiment setup; 1 point for every definition or convention requested in part (a); 1 point for a conclusion consistent with: The enlarged state evolves unitarily while collision records reduce off-diagonal molecular density components. Pure dephasing damps the off-diagonal density-matrix elements while leaving instantaneous energy-basis populations unchanged.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation specific to Decohering Rabi experiment; 1 point for the required intermediate algebra; 1 point for the derived result: Oscillations lose contrast and a perfect pi pulse no longer gives unit transfer. The coherent Rabi signal therefore acquires a decaying contrast envelope rather than a simple loss of total probability.</li><li><b>Part (c), 3 points:</b> 1 point for the part (c) prediction; 1 point for its normalization, units, sign, or limiting check; 1 point for the physical interpretation: Pure dephasing erases phase without directly changing populations; relaxation changes upper and lower occupations. Population relaxation changes the diagonal entries as well and approaches a state-dependent equilibrium.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition in part (d); 1 point for a justified new prediction; 1 point for the stated diagnostic or limit: Fewer collisions extend coherence and narrow collision broadening, restoring clearer flops. Separate the mechanisms by measuring both oscillation contrast and long-time populations over the same delay range.</li></ul><h4>Acceptable alternatives</h4><p>Density-matrix or Bloch-equation descriptions are equivalent. A reversal of every dipole or state label is acceptable if all energies, forces, and probabilities remain consistent. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not identify pure dephasing with population decay. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-19": {
  "page": 38,
  "why": "<p><b>(a)</b> Set <span class=\"fl-inline\">b=\\mu E</span> and <span class=\"fl-inline\">D=\\sqrt{b^2+A^2}</span>. Squaring <span class=\"fl-inline\">H-E_0 I</span> gives <span class=\"fl-inline\">D^2I</span>, so <span class=\"fl-inline\">E_\\pm=E_0\\pm D</span>. The branches come closest at zero field with gap <span class=\"fl-inline\">2A</span>. At zero field the lower state <span class=\"fl-inline\">|{\\rm II}\\rangle=(|1\\rangle+|2\\rangle)/\\sqrt2</span> is even, and the upper state <span class=\"fl-inline\">|{\\rm I}\\rangle=(|1\\rangle-|2\\rangle)/\\sqrt2</span> is odd.</p><p><b>(b)</b> Choose <span class=\"fl-inline\">0&lt;2\\theta&lt;\\pi</span> with <span class=\"fl-inline\">\\cos2\\theta=b/D</span> and <span class=\"fl-inline\">\\sin2\\theta=A/D</span>. The upper and lower columns are <span class=\"fl-inline\">(\\cos\\theta,-\\sin\\theta)^T</span> and <span class=\"fl-inline\">(\\sin\\theta,\\cos\\theta)^T</span>. Their mixing rate is <span class=\"fl-inline\">|\\dot\\theta|=A|\\dot b|/(2D^2)</span>. To suppress branch transitions require <span class=\"fl-inline\">\\hbar|\\dot\\theta|\\ll2D</span>, equivalently</p><span class=\"fl-display\">\\hbar|\\langle-|\\dot H|+\\rangle|\\ll(E_+-E_-)^2.</span><p>Adiabatic evolution preserves the branch up to phase. For a fixed bias rate the condition is most demanding near zero bias.</p><p><b>(c)</b> For large positive <span class=\"fl-inline\">E</span>, <span class=\"fl-inline\">\\theta\\to0</span>. The lower branch approaches <span class=\"fl-inline\">|2\\rangle</span> with energy near <span class=\"fl-inline\">E_0-\\mu E</span> and aligned dipole. The upper approaches <span class=\"fl-inline\">|1\\rangle</span> with antialigned dipole. For a large negative field the localized states interchange. Equivalently the branch dipoles are <span class=\"fl-inline\">-\\partial E_\\pm/\\partial E=\\mp\\mu b/D</span>.</p><p><b>(d)</b> A fast ramp can populate both instantaneous branches. In the sudden limit the ket initially remains the zero-field parity state, with nearly equal probabilities in the two final localized states. The two energies then accumulate relative phase at <span class=\"fl-inline\">2D/\\hbar</span>, visible in a measurement mixing the branches. A ramp starting at zero bias requires its own initial conditions and does not automatically realize a full sweep from large negative to large positive bias.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Calculate both branches. Give the minimum gap. Assign the two initial parity states.</li><li><b>Part (b), 3 points.</b> Choose normalized instantaneous eigenvectors. Derive a gap-dependent rate test. Identify the most sensitive part of the ramp.</li><li><b>Part (c), 3 points.</b> Track the lower branch. Track the upper branch. Reverse the field and identify the dipoles.</li><li><b>Part (d), 3 points.</b> Explain the origin of transitions. Give the sudden-limit populations. Identify a possible beat measurement.</li></ul><h4>Alternative approach</h4><p>An instantaneous Bloch-vector calculation uses the effective vector <span class=\"fl-inline\">(-A,0,b)</span> and the same gap. Either eigenvector may be multiplied by an overall phase.</p><h4>Common errors</h4><p>Following the lower energy state keeps the branch label, not the zero-field parity. A large signed bias selects one end of the localized basis only for a sufficiently slow ramp.</p>"
 },
 "FRQ-20": {
  "page": 39,
  "why": "<p><b>(a)</b> Expand <i>|I</i>⟩<i>,|II</i>⟩ in localized states: their diagonal dipole expectations cancel, while ⟨ <i>I|μ̂|II</i>⟩<i>=μ</i>. The label <i>+μ</i> belongs to a localized configuration.</p><p><b>(b)</b> Use <b><i>F</i></b><i><sub>±</sub>=-</i> ∇ <i>[E<sub>0</sub>±√(A<sup>2</sup>+μ<sup>2</sup>E<sup>2</sup>)]</i>. A uniform field shifts and mixes but has zero force; a gradient produces opposite branch deflections.</p><p><b>(c)</b> For a rectangular interaction the dimensionless kernel has area <i>2π/T</i> and width of order <i>1/T</i>. Doubling cavity length at fixed velocity doubles <i>T</i> and roughly halves the transit-time width, provided coherence survives.</p><p><b>(d)</b> First measure deflection versus ∇ <i>E</i> at fixed local field, then measure microwave line shape with selected upper and lower branches for two cavity lengths. Correlating branch label, gradient reversal, and inverse-length linewidth tests all three claims without changing molecular species.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Integrated maser diagnosis setup; 1 point for every definition or convention requested in part (a); 1 point for a conclusion consistent with: Expand <i>|I</i>⟩<i>,|II</i>⟩ in localized states: their diagonal dipole expectations cancel, while ⟨ <i>I|μ̂|II</i>⟩<i>=μ</i>. The label <i>+μ</i> belongs to a localized configuration.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation specific to Integrated maser diagnosis; 1 point for the required intermediate algebra; 1 point for the derived result: Use <b><i>F</i></b><i><sub>±</sub>=-</i> ∇ <i>[E<sub>0</sub>±√(A<sup>2</sup>+μ<sup>2</sup>E<sup>2</sup>)]</i>. A uniform field shifts and mixes but has zero force; a gradient produces opposite branch deflections.</li><li><b>Part (c), 3 points:</b> 1 point for the part (c) prediction; 1 point for its normalization, units, sign, or limiting check; 1 point for the physical interpretation: For a rectangular interaction the dimensionless kernel has area <i>2π/T</i> and width of order <i>1/T</i>. Doubling cavity length at fixed velocity doubles <i>T</i> and roughly halves the transit-time width, provided coherence survives.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition in part (d); 1 point for a justified new prediction; 1 point for the stated diagnostic or limit: First measure deflection versus ∇ <i>E</i> at fixed local field, then measure microwave line shape with selected upper and lower branches for two cavity lengths. Correlating branch label, gradient reversal, and inverse-length linewidth tests all three claims without changing molecular species.</li></ul><h4>Acceptable alternatives</h4><p>A combined energy-curve, force, and Fourier-linewidth argument is acceptable. A reversal of every dipole or state label is acceptable if all energies, forces, and probabilities remain consistent. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not use a parity label as a localized orientation or claim longer time broadens the Fourier limit. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 }
});
