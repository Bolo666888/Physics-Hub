Feynman.add('3-09', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>With <span class=\"fl-inline\">A&gt;0</span> the localized Hamiltonian has row sums <span class=\"fl-inline\">E_0-A</span>. Acting on the equal-component column therefore gives</p><span class=\"fl-display\">H|II\\rangle=(E_0-A)|II\\rangle.</span><p>The opposite-sign column has energy <span class=\"fl-inline\">E_0+A</span>, larger by <span class=\"fl-inline\">2A</span>.</p>",
  "other": {
   "A": "<p>The opposite signs of its components reverse the sign of the tunneling contribution, giving <span class=\"fl-inline\">E_0+A</span>.</p>",
   "B": "<p>Acting on a localized state produces an amplitude <span class=\"fl-inline\">-A</span> in the other configuration. The resulting vector is not parallel to the initial one.</p>",
   "D": "<p>The two diagonal entries are equal in the localized basis, but a nonzero tunneling matrix element splits the parity states by <span class=\"fl-inline\">2A</span>.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>The phases of the two energy amplitudes separate at an angular rate given by the level spacing divided by <span class=\"fl-inline\">\\hbar</span>.</p><span class=\"fl-display\">\\omega_0=\\frac{(E_0+A)-(E_0-A)}{\\hbar}=\\frac{2A}{\\hbar}.</span><p>The ordinary line frequency in cycles per second is <span class=\"fl-inline\">2A/h</span>.</p>",
  "other": {
   "A": "<p>Each level shifts by <span class=\"fl-inline\">A</span> from the midpoint. The transition spans both shifts.</p>",
   "C": "<p>Dividing the gap by <span class=\"fl-inline\">h</span> gives cycles per second. The angular frequency is larger by a factor of <span class=\"fl-inline\">2\\pi</span>.</p>",
   "D": "<p>This is the phase rate in magnitude of the upper level for a particular energy origin. The lower level also accumulates phase.</p>"
  }
 },
 "MCQ-03": {
  "answer": "C",
  "page": 3,
  "why": "<p>In either parity state the two opposite localized orientations have probabilities <span class=\"fl-inline\">1/2</span> each. Their dipole contributions sum to <span class=\"fl-inline\">\\mu/2-\\mu/2=0</span> despite the finite dipole magnitude in each configuration.</p>",
  "other": {
   "A": "<p>Each state contains equal weights of the two opposite dipoles. The positive orientation contributes just <span class=\"fl-inline\">+\\mu/2</span> and the negative orientation cancels it.</p>",
   "B": "<p>The change between the two parity eigenvectors is a relative sign. Their localized populations and mean dipoles are identical.</p>",
   "D": "<p>The energy eigenstate acquires one common phase. Dipole oscillations require a coherent combination of both parity eigenstates.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>Subtract <span class=\"fl-inline\">E_0 I</span> and denote the remaining eigenvalue by <span class=\"fl-inline\">x</span>. Setting the determinant of the shifted matrix to zero gives</p><span class=\"fl-display\">(\\mu E-x)(-\\mu E-x)-A^2=0.</span><p>Thus <span class=\"fl-inline\">x=\\pm\\sqrt{A^2+\\mu^2E^2}</span>. Add the common energy back to obtain the two branches.</p>",
  "other": {
   "A": "<p>Interchanging the direction of the bias interchanges the two localized configurations and leaves the spectrum invariant. This linear shift fails that test.</p>",
   "C": "<p>These are the diagonal entries before mixing. At zero field they coincide even though tunneling gives a gap of <span class=\"fl-inline\">2A</span>.</p>",
   "D": "<p>The secular determinant contains <span class=\"fl-inline\">x^2-\\mu^2E^2-A^2</span>. A negative bias contribution inside the root would make the energies complex at large real fields.</p>"
  }
 },
 "MCQ-05": {
  "answer": "A",
  "page": 4,
  "why": "<p>For <span class=\"fl-inline\">|\\mu E|\\ll A</span>, factor <span class=\"fl-inline\">A&gt;0</span> from the exact square root and expand in <span class=\"fl-inline\">(\\mu E/A)^2</span>.</p><span class=\"fl-display\">\\sqrt{A^2+\\mu^2E^2}\\simeq A+\\frac{\\mu^2E^2}{2A}.</span><p>Relative to zero field the upper level rises by the second term, and the lower falls by the same amount.</p>",
  "other": {
   "B": "<p>This is the scale of the localized-state bias. The zero-field parity states have zero diagonal dipole, so their first-order shifts vanish.</p>",
   "C": "<p>Expanding <span class=\"fl-inline\">\\sqrt{1+x}</span> gives <span class=\"fl-inline\">1+x/2</span> at first order. The missing half would give the change in the full gap as the shift of each level.</p>",
   "D": "<p>This is the leading correction to the magnitude of the strong-field bias. It diverges in the weak-field limit of the question.</p>"
  }
 },
 "MCQ-06": {
  "answer": "D",
  "page": 4,
  "why": "<p>For a molecule following a local internal eigenstate, the branch energy <span class=\"fl-inline\">U_j(\\mathbf r)</span> acts as a potential. Its center-of-mass force is <span class=\"fl-inline\">\\mathbf F_j=-\\nabla U_j</span>. A uniform shift has zero slope even when it is large.</p>",
  "other": {
   "A": "<p>A spatially constant energy can alter the phase accumulated in time. Its position derivative vanishes.</p>",
   "B": "<p>The field-free molecule already has an inversion gap <span class=\"fl-inline\">2A</span>. That gap is the same everywhere, so it produces no force.</p>",
   "C": "<p>In a uniform field the forces on the positive and negative charges cancel in the sum. A torque can still be possible for a misaligned dipole.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 5,
  "why": "<p>The lower branch has weak-field shift <span class=\"fl-inline\">-\\mu^2E^2/(2A)</span>. Taking the negative spatial gradient gives</p><span class=\"fl-display\">\\mathbf F_-=\\frac{\\mu^2}{2A}\\nabla E^2.</span><p>This points toward increasing field magnitude. The upper branch has the opposite slope and force.</p>",
  "other": {
   "A": "<p>The upper branch rises by <span class=\"fl-inline\">\\mu^2E^2/(2A)</span>. Its force points toward a decrease in that energy.</p>",
   "C": "<p>The shifts of the two energies have equal magnitudes and opposite signs. Taking their gradients preserves this opposition.</p>",
   "D": "<p>Neutrality cancels the forces in a uniform field. A gradient allows the two ends of a dipole to experience unequal forces.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 5,
  "why": "<p>The two rotating pieces of <span class=\"fl-inline\">2E_d\\cos\\omega t</span> each have amplitude <span class=\"fl-inline\">E_d</span>. Matching the retained coupling to the conventional Rabi Hamiltonian gives</p><span class=\"fl-display\">\\mu E_d=\\frac{\\hbar\\Omega}{2},\\quad\\Omega=\\frac{2\\mu E_d}{\\hbar}.</span>",
  "other": {
   "A": "<p>This is the off-diagonal element in frequency units. The convention in the question designates that element as <span class=\"fl-inline\">\\Omega/2</span>.</p>",
   "B": "<p>This is the angular frequency of the undriven inversion line. Reducing the field amplitude slows the Rabi oscillations while leaving that line unchanged.</p>",
   "C": "<p>The real sinusoid divides into two rotating components. Taking the entire peak field as the amplitude of the retained component doubles the coupling.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 5,
  "why": "<p>Multiplying the raising phase by the negative-frequency drive term gives <span class=\"fl-inline\">e^{i\\omega_0t}e^{-i\\omega t}=e^{-i\\Delta t}</span>. Thus <span class=\"fl-inline\">\\Delta=\\omega-\\omega_0</span> is positive for a drive above resonance.</p>",
  "other": {
   "B": "<p>Multiplying the raising phase by the positive-frequency exponential gives a rapid oscillation at the sum. The retained term uses the other exponential.</p>",
   "C": "<p>This sign would fit a raising term written with <span class=\"fl-inline\">e^{+i\\Delta t}</span>. The specified negative exponent fixes the sign here.</p>",
   "D": "<p>The magnitude gives a beat rate, but it loses the direction in which the phase winds below resonance.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 6,
  "why": "<p>In the interaction picture the drive produces factors <span class=\"fl-inline\">e^{-i\\Delta t}</span> and <span class=\"fl-inline\">e^{i(\\omega+\\omega_0)t}</span>. With weak near-resonant driving the second rapidly averages over many cycles while the first builds amplitude over a longer time.</p>",
  "other": {
   "A": "<p>For small detuning the phase changes little in one drive period, so successive contributions build up over many periods.</p>",
   "B": "<p>The off-diagonal term contains a slow component that transfers population. Removing it would also remove the resonant response.</p>",
   "C": "<p>Transforming to the interaction picture uses the gap to set the free phase rate. The gap still determines which part of the field varies slowly in that frame.</p>"
  }
 },
 "MCQ-11": {
  "answer": "A",
  "page": 6,
  "why": "<p>In the resonant rotating frame choose the drive phase so <span class=\"fl-inline\">H_{\\rm eff}=\\hbar\\Omega\\sigma_x/2</span>. Since <span class=\"fl-inline\">\\sigma_x^2=I</span>, the state initially in the lower level <span class=\"fl-inline\">|l\\rangle</span> evolves to</p><span class=\"fl-display\">\\cos(\\Omega t/2)|l\\rangle-i\\sin(\\Omega t/2)|u\\rangle.</span><p>The upper population is the squared modulus of the second coefficient.</p>",
  "other": {
   "B": "<p>This would return the entire population at pulse area <span class=\"fl-inline\">\\pi</span>, precisely where the stated coupling gives complete transfer.</p>",
   "C": "<p>This starts at one because it measures survival in the initial lower state.</p>",
   "D": "<p>This is a signed amplitude factor. Taking the squared magnitude gives a probability even after the sine becomes negative.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 6,
  "why": "<p>For pulse area <span class=\"fl-inline\">\\theta=\\int\\Omega(t)\\,dt</span> and fixed drive phase, the two amplitude magnitudes are <span class=\"fl-inline\">|\\cos(\\theta/2)|</span> and <span class=\"fl-inline\">|\\sin(\\theta/2)|</span>. When <span class=\"fl-inline\">\\theta=\\pi/2</span>, each is <span class=\"fl-inline\">1/\\sqrt2</span> and the drive fixes their relative phase. A second pulse can reveal the coherence.</p>",
  "other": {
   "A": "<p>Complete transfer requires <span class=\"fl-inline\">\\cos(\\theta/2)=0</span>. Its first occurrence is at pulse area <span class=\"fl-inline\">\\theta=\\pi</span>.</p>",
   "B": "<p>A mixture would have equal populations too, but a second pulse would show no interference with the phase of the first one.</p>",
   "C": "<p>At this pulse area the lower-state amplitude has magnitude <span class=\"fl-inline\">1/\\sqrt2</span>, reducing its population to one half.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 7,
  "why": "<p>A resonant pulse of area <span class=\"fl-inline\">2\\pi</span> has transfer probability <span class=\"fl-inline\">\\sin^2\\pi=0</span> and return probability <span class=\"fl-inline\">\\cos^2\\pi=1</span>. The returning amplitude can have the opposite sign in the rotating frame.</p>",
  "other": {
   "A": "<p>The molecule reaches the upper level midway through the pulse. The second half drives the population back.</p>",
   "B": "<p>Equal populations first occur at area <span class=\"fl-inline\">\\pi/2</span> and recur at <span class=\"fl-inline\">3\\pi/2</span>. Continuing to <span class=\"fl-inline\">2\\pi</span> restores the initial populations.</p>",
   "C": "<p>Changing the fixed drive phase rotates the transverse axis of the state rotation. A full turn around any of these axes restores the populations.</p>"
  }
 },
 "MCQ-14": {
  "answer": "B",
  "page": 7,
  "why": "<p>Set <span class=\"fl-inline\">R=\\sqrt{\\Omega^2+\\Delta^2}</span>. The traceless rotating-frame matrix <span class=\"fl-inline\">K=(\\Omega\\sigma_x-\\Delta\\sigma_z)/2</span> in frequency units satisfies <span class=\"fl-inline\">K^2=R^2 I/4</span>. Its exponential has transition element</p><span class=\"fl-display\">U_{ul}=-i\\frac{\\Omega}{R}\\sin(RT/2).</span><p>Squaring gives the prefactor <span class=\"fl-inline\">\\Omega^2/R^2</span> as well as the changed oscillation frequency.</p>",
  "other": {
   "A": "<p>The oscillation rate contains the detuning, but the rotation axis also tilts. Without the prefactor, even an arbitrarily weak detuned drive could give complete transfer.</p>",
   "C": "<p>The transition matrix element contains the transverse coupling <span class=\"fl-inline\">\\Omega</span>. Putting <span class=\"fl-inline\">\\Delta</span> in the numerator predicts zero transfer on resonance.</p>",
   "D": "<p>The reduction in peak height is correct. Detuning also shortens the time to the first maximum because it increases the angular frequency of oscillation.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 8,
  "why": "<p>At fixed <span class=\"fl-inline\">\\Omega</span> and <span class=\"fl-inline\">\\Delta</span>, vary only the pulse length. The first maximum is at <span class=\"fl-inline\">T=\\pi/\\sqrt{\\Omega^2+\\Delta^2}</span> when the sine squared reaches one. The prefactor remains</p><span class=\"fl-display\">P_{\\max}=\\frac{\\Omega^2}{\\Omega^2+\\Delta^2}&lt;1</span><p>for nonzero detuning.</p>",
  "other": {
   "B": "<p>This is the minimum lower-state survival probability when the molecule starts in the lower level. The excited-state probability is its complement at that instant.</p>",
   "C": "<p>Choosing the duration can make the oscillatory factor reach one. A constant nonzero detuning still leaves a prefactor below one.</p>",
   "D": "<p>This gives the largest magnitude of the transition amplitude. A population measurement requires its square.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 8,
  "why": "<p>For a weak rectangular pulse the amplitude is proportional to a time integral. Divide by its value at resonance to get</p><span class=\"fl-display\">\\frac1T\\int_0^T e^{-i\\Delta t}dt=e^{-ix}\\frac{\\sin x}{x},\\qquad x=\\Delta T/2.</span><p>Taking the squared modulus removes the phase. At <span class=\"fl-inline\">x=0</span> the continuous limit is one.</p>",
  "other": {
   "A": "<p>This is a real amplitude factor. Its negative sidelobes cannot be transition probabilities.</p>",
   "B": "<p>A Lorentzian describes an exponentially decaying amplitude. The sharp beginning and end of the rectangle produce exact zeros.</p>",
   "C": "<p>This would arise from interference of two short equal contributions spaced by <span class=\"fl-inline\">T</span>. A continuous pulse includes all intervening phases.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 8,
  "why": "<p>The weak rectangular-pulse response first vanishes on either side when <span class=\"fl-inline\">|\\Delta|T/2=\\pi</span>. The angular-frequency separation of these zeros is <span class=\"fl-inline\">4\\pi/T</span>, so doubling the pulse length halves this width.</p>",
  "other": {
   "A": "<p>At this positive detuning the phase sweeps only half a turn during the pulse. The integrated amplitude remains nonzero.</p>",
   "B": "<p>This is the distance from resonance to one first zero. The interval in the question extends to the matching zero on the other side.</p>",
   "D": "<p>The endpoints here would be <span class=\"fl-inline\">\\Delta=\\pm4\\pi/T</span>, the second zeros on the two sides.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 9,
  "why": "<p>Two equal contributions separated by <span class=\"fl-inline\">\\tau</span> have relative phase <span class=\"fl-inline\">\\Delta\\tau</span>. When that phase reaches <span class=\"fl-inline\">\\pi</span>, they cancel. On resonance the phase stays fixed and all corresponding contributions add with the same sign.</p>",
  "other": {
   "A": "<p>The molecular transition dipole stays finite. The zero moves when the experimenter changes the pulse duration.</p>",
   "B": "<p>A weak pulse has <span class=\"fl-inline\">\\Omega T\\ll1</span>. The full turn here is the relative phase of detuned amplitude contributions.</p>",
   "C": "<p>The weak-drive approximation keeps that amplitude constant to leading order. Suppressed excitation leaves the molecule in the lower state.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 9,
  "why": "<p>For weak radiation the line samples a narrow band of the spectrum. If spectral intensity <span class=\"fl-inline\">I_\\omega</span> is smooth across that band, it can be evaluated at <span class=\"fl-inline\">\\omega_0</span> in the line integral.</p><span class=\"fl-display\">W_{\\rm abs}\\propto |\\langle u|d|l\\rangle|^2 I_\\omega(\\omega_0).</span><p>Here <span class=\"fl-inline\">d</span> is the dipole component along the polarization.</p>",
  "other": {
   "A": "<p>Two sources can have equal total power and very different intensity near the line. Contributions from far outside the transition band cancel over many cycles.</p>",
   "C": "<p>Each zero-field parity state has zero mean dipole. Absorption probes the matrix element between opposite parity states.</p>",
   "D": "<p>This would predict the same absorption when all the intensity is shifted far away from resonance. The molecule selects a narrow frequency band.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 9,
  "why": "<p>The dipole component <span class=\"fl-inline\">d</span> is Hermitian. Reversing the transition conjugates its matrix element,</p><span class=\"fl-display\">\\langle l|d|u\\rangle=\\langle u|d|l\\rangle^*.</span><p>Both squared magnitudes are equal. For a pair of nondegenerate states in the same radiation field the stimulated rates per available molecule therefore match.</p>",
  "other": {
   "A": "<p>An allowed choice of phases makes the transition dipole real. The two elements are then equal, so a universal minus sign would forbid a nonzero transition.</p>",
   "B": "<p>Populations count how many molecules are available. They do not rescale the dipole operator acting on a single molecule.</p>",
   "D": "<p>Rephasing just the upper state multiplies the two elements by opposite phase factors. Equality of magnitudes is preserved.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 10,
  "why": "<p>Let <span class=\"fl-inline\">S</span> measure the signal intensity. For two nondegenerate levels the stimulated coefficients are equal, so the small-signal equation is</p><span class=\"fl-display\">\\dot S=[g(N_u-N_l)-\\ell]S.</span><p>The signal grows exponentially at first only when the coefficient is positive. With finite cavity loss a small positive inversion can still fall short.</p>",
  "other": {
   "A": "<p>An excess of molecules below the transition favors absorption. Losses then add to the reduction of the signal.</p>",
   "B": "<p>Gain just balances loss here. The linearized signal has zero growth rate at threshold.</p>",
   "C": "<p>The sum counts available molecules for both stimulated processes. Absorption and emission change the signal with opposite signs.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 10,
  "why": "<p>A prescribed field set to zero leaves no time-dependent drive in the molecular equations. Quantizing the radiation lets <span class=\"fl-inline\">|u,0\\rangle</span> couple to <span class=\"fl-inline\">|l,1\\rangle</span>, providing a channel into initially empty modes. That is the origin of spontaneous emission in this description.</p>",
  "other": {
   "B": "<p>A prescribed oscillating field already provides a time-dependent off-diagonal coupling. That is enough for Rabi oscillations.</p>",
   "C": "<p>Diagonalizing the two-state Hamiltonian with a classical static bias produces the quadratic energy shift.</p>",
   "D": "<p>The off-diagonal term <span class=\"fl-inline\">-A</span> in the molecular Hamiltonian already causes oscillation between the localized states in zero applied field.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 11,
  "why": "<p>The weak approximation holds the initial population nearly fixed. Once the pulse area is appreciable, transfer changes that population and stimulated emission competes with absorption. With relaxation under sustained drive the response can saturate and its linewidth can increase with power.</p>",
  "other": {
   "A": "<p>The matrix element can stay fixed while the lower-state excess falls. The fraction of the incident power absorbed then decreases.</p>",
   "B": "<p>Increasing <span class=\"fl-inline\">\\Omega</span> at fixed detuning increases the fraction <span class=\"fl-inline\">\\Omega^2/(\\Omega^2+\\Delta^2)</span>. Stronger coupling allows transitions over a wider frequency range.</p>",
   "D": "<p>The same field stimulates downward transitions. For ordinary relaxation toward the lower level, strong driving tends to equalize populations.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 11,
  "why": "<p>A static bias changes the eigenvectors and the gap. A drive near the gap frequency supplies a slowly varying term in the interaction picture, so its contributions can accumulate into a large transition amplitude. Switching a static field suddenly can also create a superposition.</p>",
  "other": {
   "B": "<p>A spatially uniform bias has no energy gradient. Its internal dipole coupling still changes the inversion spectrum.</p>",
   "C": "<p>In a time-independent Hamiltonian the energy eigenstate amplitudes acquire phases but keep their magnitudes.</p>",
   "D": "<p>The dipole operator has an off-diagonal entry between parity states. That entry drives a population change which a common phase cannot produce.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 11,
  "why": "<p>For a weak rectangular pulse the first response zero lies at <span class=\"fl-inline\">|\\Delta|=2\\pi/T</span>. Changing the duration shifts that zero even if the ideal levels have no intrinsic width and the molecule itself is unchanged.</p>",
  "other": {
   "A": "<p>The Hamiltonian fixes the splitting <span class=\"fl-inline\">2A</span> before any pulse is applied. Changing the duration changes the ability to resolve it.</p>",
   "B": "<p>The dipole depends on the two chosen eigenstates. Pulse length alters how their transition amplitudes build up.</p>",
   "D": "<p>A radiative lifetime is an intrinsic property of the emitter and its environment. Finite interrogation can broaden a line even with no such decay.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 12,
  "why": "<p>Rephasing gives <span class=\"fl-inline\">H'=S^\\dagger H S</span> with <span class=\"fl-inline\">S=\\operatorname{diag}(1,-1)</span>. Each original eigenvector <span class=\"fl-inline\">v</span> becomes <span class=\"fl-inline\">S^\\dagger v</span> at the same eigenvalue, even though the coupling now reads <span class=\"fl-inline\">+A</span>.</p>",
  "other": {
   "A": "<p>The components of the physical parity states transform with the matrix. The same lower state acquires opposite component signs.</p>",
   "B": "<p>Rephasing changes both off-diagonal entries in sign, preserving their product <span class=\"fl-inline\">A^2</span> in the secular equation.</p>",
   "C": "<p>The probability of a localized outcome is the modulus squared of its coefficient, which is unchanged by a minus sign.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 12,
  "why": "<p>At zero field the line frequency is <span class=\"fl-inline\">\\nu_0=2A/h</span>. Replacing <span class=\"fl-inline\">A</span> by <span class=\"fl-inline\">A/3</span> gives <span class=\"fl-inline\">\\nu_0/3</span>, so a line initially at <span class=\"fl-inline\">24\\,\\mathrm{GHz}</span> would move to <span class=\"fl-inline\">8\\,\\mathrm{GHz}</span> in this model.</p>",
  "other": {
   "A": "<p>A smaller tunneling matrix element reduces the splitting. This prediction uses the inverse dependence appropriate to the oscillation period.</p>",
   "C": "<p>The line measures the splitting <span class=\"fl-inline\">2A</span>. Holding the mean energy <span class=\"fl-inline\">E_0</span> fixed does not hold this difference fixed.</p>",
   "D": "<p>This would follow from a transition frequency proportional to <span class=\"fl-inline\">A^2</span>. At zero bias the two level shifts are linear in <span class=\"fl-inline\">A</span>.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 12,
  "why": "<p>In the chapter convention the field interaction is <span class=\"fl-inline\">\\mu E(t)D</span>, where <span class=\"fl-inline\">D=\\operatorname{diag}(1,-1)</span> in the localized basis. Acting on the symmetric ket gives</p><span class=\"fl-display\">D|II\\rangle=|I\\rangle,\\quad\\langle I|D|II\\rangle=1.</span><p>A time-varying field can transfer amplitude between the two parity states through this matrix element.</p>",
  "other": {
   "A": "<p>Each parity eigenstate separately contains equal localized probabilities and has zero dipole expectation. No statistical averaging is required.</p>",
   "C": "<p>A term proportional to the identity changes only the common phase, leaving energy populations fixed.</p>",
   "D": "<p>A Hamiltonian diagonal at all times in the same basis can change a relative phase. Transferring population requires a coupling between the two levels.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 13,
  "why": "<p>Substituting zero field into <span class=\"fl-inline\">E_\\pm=E_0\\pm\\sqrt{A^2+\\mu^2E^2}</span> leaves the two levels <span class=\"fl-inline\">E_0\\pm A</span> for <span class=\"fl-inline\">A&gt;0</span>. Removing the external bias leaves tunneling intact.</p>",
  "other": {
   "A": "<p>The trace of the Hamiltonian is <span class=\"fl-inline\">2E_0</span>. Lowering one level by <span class=\"fl-inline\">A</span> requires raising the other by the same amount.</p>",
   "B": "<p>The quantity <span class=\"fl-inline\">2A</span> is the full gap between the branches. The shift from the midpoint is half the gap.</p>",
   "C": "<p>Setting the field to zero cancels the localized energy bias. The coupling <span class=\"fl-inline\">-A</span> still splits the parity states.</p>"
  }
 },
 "MCQ-30": {
  "answer": "B",
  "page": 13,
  "why": "<p>Replacing <span class=\"fl-inline\">E</span> by <span class=\"fl-inline\">-E</span> preserves <span class=\"fl-inline\">(\\mu E)^2</span>. Each branch therefore retains its quadratic energy shift. Reversal exchanges the favored localized side, even though both energies stay fixed.</p>",
  "other": {
   "A": "<p>The term that changes sign is the bias of a localized configuration. The leading energy shift of either parity branch is proportional to <span class=\"fl-inline\">E^2</span>.</p>",
   "C": "<p>The field reversal preserves the small ratio <span class=\"fl-inline\">|\\mu E|/A</span>. The weak-field expansion still starts at second order.</p>",
   "D": "<p>Reversal swaps the weights of the orientations. The eigenvalues still depend on the same nonzero field magnitude.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 14,
  "why": "<p>A sudden change leaves the ket continuous at the switch, but can change its components in the new energy basis. The phases of those components then evolve differently. A spatially uniform internal Hamiltonian has zero spatial derivative throughout the pulse.</p>",
  "other": {
   "A": "<p>The force operator contains the spatial derivative of the Hamiltonian. A time-dependent but spatially uniform bias gives zero gradient.</p>",
   "B": "<p>Uniformity removes a force, yet the bias changes the internal Hamiltonian and its eigenvectors.</p>",
   "D": "<p>The sudden switch changes the Hamiltonian while leaving the state continuous at that instant. Coherent evolution can then change the localized populations.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 14,
  "why": "<p>At fixed local field magnitude <span class=\"fl-inline\">F_j=-(dU_j/d|E|)\\,\\partial_x|E|</span>. Reversing the spatial slope alone reverses the force on each branch while keeping its magnitude fixed.</p>",
  "other": {
   "B": "<p>The energy at the point is fixed. The force depends on its spatial slope, which changes sign when the field gradient reverses.</p>",
   "C": "<p>Both energy derivatives with respect to field strength remain fixed. The same reversed spatial gradient multiplies each derivative.</p>",
   "D": "<p>The magnitude of the field gradient remains nonzero, as do the assumed branch slopes. Only the sign of each product changes.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 14,
  "why": "<p>The physical field has peak amplitude <span class=\"fl-inline\">E_{\\rm peak}=2E_d</span>. Substitution in <span class=\"fl-inline\">\\Omega=2\\mu E_d/\\hbar</span> gives <span class=\"fl-inline\">\\Omega=\\mu E_{\\rm peak}/\\hbar</span>. Relabeling the same pulse cannot change its observed oscillation period.</p>",
  "other": {
   "A": "<p>The peak field already includes the factor of two from <span class=\"fl-inline\">2E_d</span>. Doubling it again predicts twice the observed oscillation rate.</p>",
   "B": "<p>This equals the rotating matrix element divided by <span class=\"fl-inline\">\\hbar</span>. In the stated convention it is <span class=\"fl-inline\">\\Omega/2</span>.</p>",
   "C": "<p>This is the bare transition frequency. It fixes the resonant carrier while the pulse amplitude determines the Rabi rate.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 15,
  "why": "<p>With <span class=\"fl-inline\">\\Delta=\\omega-\\omega_0</span>, the three drive frequencies <span class=\"fl-inline\">\\omega_0-\\delta</span>, <span class=\"fl-inline\">\\omega_0</span> and <span class=\"fl-inline\">\\omega_0+\\delta</span> give detunings <span class=\"fl-inline\">-\\delta</span>, <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">+\\delta</span> for <span class=\"fl-inline\">\\delta&gt;0</span>. The sign keeps track of the side of resonance.</p>",
  "other": {
   "B": "<p>Taking an absolute value gives the distance from resonance. The signed difference is negative for the starting frequency.</p>",
   "C": "<p>That sign sequence would describe the alternative convention <span class=\"fl-inline\">\\omega_0-\\omega</span>, which has the opposite sign.</p>",
   "D": "<p>Zero detuning requires the drive to match the fixed transition. This occurs at the crossing only.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 15,
  "why": "<p>The rotating-wave approximation needs the envelope to evolve slowly compared with the sum-frequency oscillation. If <span class=\"fl-inline\">\\Omega</span> becomes comparable to <span class=\"fl-inline\">\\omega_0</span>, the rapidly rotating component can appreciably change the dynamics and shift the apparent resonance.</p>",
  "other": {
   "B": "<p>Averaging works best when many sum-frequency cycles fit inside one Rabi period. Raising <span class=\"fl-inline\">\\Omega</span> reduces the available number.</p>",
   "C": "<p>Raising the microwave amplitude changes the drive strength. The parameter <span class=\"fl-inline\">2A</span> of the field-free Hamiltonian remains finite.</p>",
   "D": "<p>The response can be appreciable within one drive cycle. The small transfer required by a first-order expansion then fails.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 15,
  "why": "<p>A resonant pulse of area <span class=\"fl-inline\">\\pi</span> gives an opposite-state amplitude with magnitude <span class=\"fl-inline\">\\sin(\\pi/2)=1</span>. Its squared magnitude is one, so the initial level is empty.</p>",
  "other": {
   "A": "<p>A return needs a pulse area of <span class=\"fl-inline\">2\\pi</span>. At <span class=\"fl-inline\">\\pi</span> the amplitude of the initial state reaches zero instead.</p>",
   "C": "<p>An equal split first occurs at area <span class=\"fl-inline\">\\pi/2</span> because the amplitude angle is half the pulse area.</p>",
   "D": "<p>An amplitude of magnitude <span class=\"fl-inline\">1/2</span> would give this probability. Here the amplitude magnitude is <span class=\"fl-inline\">\\sin(\\pi/2)</span>.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 16,
  "why": "<p>The second pulse mixes the two components before counting. For equal weights, an effective test onto <span class=\"fl-inline\">(|l\\rangle+e^{i\\alpha}|u\\rangle)/\\sqrt2</span> gives</p><span class=\"fl-display\">P=\\frac{1+\\cos(\\phi-\\alpha)}2</span><p>when the superposition has relative phase <span class=\"fl-inline\">\\phi</span>. Scanning <span class=\"fl-inline\">\\alpha</span> measures the fringe offset.</p>",
  "other": {
   "A": "<p>Both components accumulate the same phase from <span class=\"fl-inline\">E_0</span>. That factor cancels when taking the squared magnitude of the projection onto the reference state.</p>",
   "C": "<p>Multiplying both amplitudes by <span class=\"fl-inline\">e^{i\\chi}</span> multiplies each output amplitude by that same factor, leaving the fringe position unchanged.</p>",
   "D": "<p>The interference requires two coherent contributions. A definite intermediate level recorded by a measurement would remove their relative-phase information.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 16,
  "why": "<p>In the resonant rotating frame the coherent pulse has <span class=\"fl-inline\">U=\\cos(\\theta/2)I-i\\sin(\\theta/2)\\sigma_x</span>. At area <span class=\"fl-inline\">\\theta=2\\pi</span> the result is <span class=\"fl-inline\">-I</span>. A separate reference path that skipped the pulse could reveal that sign.</p>",
  "other": {
   "B": "<p>The propagator at <span class=\"fl-inline\">2\\pi</span> acts as <span class=\"fl-inline\">-I</span> on the whole doublet, so it preserves the relative sign of the two components.</p>",
   "C": "<p>A pulse with known phase gives a deterministic unitary transformation. Applying it to a coherent superposition preserves the coherence.</p>",
   "D": "<p>Returning populations alone cannot distinguish <span class=\"fl-inline\">I</span> from <span class=\"fl-inline\">-I</span>. The amplitude factor <span class=\"fl-inline\">\\cos(\\theta/2)</span> is negative at <span class=\"fl-inline\">\\theta=2\\pi</span>.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 16,
  "why": "<p>On resonance <span class=\"fl-inline\">R=\\sqrt{\\Omega^2+\\Delta^2}=|\\Omega|</span>. The factor <span class=\"fl-inline\">\\Omega^2/R^2</span> becomes one, leaving <span class=\"fl-inline\">\\sin^2(\\Omega T/2)</span>. This starts at zero and first reaches one when <span class=\"fl-inline\">|\\Omega|T=\\pi</span>.</p>",
  "other": {
   "A": "<p>This vanishes for every duration on resonance, including a pulse that transfers all the population. The coupling still sets a nonzero oscillation rate.</p>",
   "B": "<p>The cosine squared measures survival in the starting state. It equals one before any transition has occurred.</p>",
   "C": "<p>This approximation follows by linearizing the sine. It fails once the pulse area is large enough for the population to return.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 17,
  "why": "<p>The maximum over pulse lengths is <span class=\"fl-inline\">[1+(\\Delta/\\Omega)^2]^{-1}</span>. Increasing <span class=\"fl-inline\">|\\Omega|</span> at fixed detuning drives the ratio toward zero. The maximum approaches one, though a fixed pulse length can still miss it.</p>",
  "other": {
   "B": "<p>Suppression to zero occurs for <span class=\"fl-inline\">|\\Delta|\\gg|\\Omega|</span>. Here the detuning is the smaller frequency.</p>",
   "C": "<p>A maximum of one half occurs at <span class=\"fl-inline\">|\\Omega|=|\\Delta|</span>. Increasing the coupling further raises the achievable transfer.</p>",
   "D": "<p>A fixed-duration measurement can oscillate with increasing coupling. The question maximizes over duration, so the sine squared can always reach one.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 17,
  "why": "<p>In weak excitation the amplitude is the Fourier transform of the pulse envelope. For an ideal Gaussian proportional to <span class=\"fl-inline\">e^{-t^2/(2\\sigma^2)}</span>, the amplitude scales as <span class=\"fl-inline\">e^{-\\sigma^2\\Delta^2/2}</span> and the probability as <span class=\"fl-inline\">e^{-\\sigma^2\\Delta^2}</span>. Abrupt rectangular edges produce the usual sidelobes.</p>",
  "other": {
   "A": "<p>Exact sidelobe zeros come from the sharp edges of a rectangular pulse. A Gaussian transform has no such zeros.</p>",
   "B": "<p>This is the normalized amplitude. Squaring its magnitude doubles the exponent.</p>",
   "D": "<p>This Lorentzian results from an amplitude that decays exponentially after a sharp turn-on. The Gaussian falls much faster in the wings.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 17,
  "why": "<p>For cavity length <span class=\"fl-inline\">L</span> along the beam, the transit time is <span class=\"fl-inline\">T=L/v</span>. At fixed length the width scales as <span class=\"fl-inline\">1/T=v/L</span>. Doubling the speed therefore doubles the transit-time contribution.</p>",
  "other": {
   "A": "<p>The duration halves. The width varies inversely with that duration, so the change is in the opposite direction.</p>",
   "C": "<p>Holding the cavity length fixed keeps the spatial profile unchanged. Traversing it faster shortens the time over which amplitudes can accumulate.</p>",
   "D": "<p>The peak probability at weak drive has a quadratic dependence on duration. The positions of the first zeros follow <span class=\"fl-inline\">|\\Delta|T=2\\pi</span> instead.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 18,
  "why": "<p>At fixed detuning the phase spread is <span class=\"fl-inline\">|\\Delta|T</span>. Shortening the pulse keeps the contributions nearer alignment across the central lobe. Larger detunings are then required to reach its first zeros, even as the peak probability falls for fixed weak drive.</p>",
  "other": {
   "A": "<p>The unnormalized peak falls by a factor of four. Dividing by the new peak removes that change without restoring the original zero positions.</p>",
   "C": "<p>The shorter pulse spans a smaller range of phases <span class=\"fl-inline\">|\\Delta|T</span>. The contributions then point more nearly in the same direction.</p>",
   "D": "<p>Rescaling the vertical axis cannot move the response zeros. Halving <span class=\"fl-inline\">T</span> moves both first zeros twice as far from resonance.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 18,
  "why": "<p>Holding the transition dipole and populations fixed, <span class=\"fl-inline\">W_{\\rm abs}\\propto I_\\omega(\\omega_0)</span>. Doubling the intensity doubles the weak-field rate. Quadrupling would correspond to doubling the field amplitude under the same conditions.</p>",
  "other": {
   "A": "<p>A factor of four would follow from doubling the field amplitude, which quadruples intensity. Here the intensity itself is doubled.</p>",
   "B": "<p>The populations stay fixed, but each available molecule experiences twice the spectral intensity at the transition.</p>",
   "D": "<p>The field amplitude grows by this factor. The weak absorption rate depends on its square.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 19,
  "why": "<p>With equal nonzero stimulated rates <span class=\"fl-inline\">W</span> per molecule, the net number of photons added per time is <span class=\"fl-inline\">W(N_u-N_l)</span>. Equal populations give zero net gain even though both individual rates are nonzero. This balance excludes spontaneous emission.</p>",
  "other": {
   "B": "<p>Maximum net absorption requires an excess in the lower state. With equal occupations, stimulated emission replaces the photons removed by absorption.</p>",
   "C": "<p>Positive gain requires an excess in the upper state. Equal populations give equal rates in opposite directions.</p>",
   "D": "<p>The rates are <span class=\"fl-inline\">WN_l</span> upward and <span class=\"fl-inline\">WN_u</span> downward. Each is positive when the populations and coupling are nonzero.</p>"
  }
 },
 "MCQ-46": {
  "answer": "C",
  "page": 19,
  "why": "<p>Write <span class=\"fl-inline\">D=N_u-N_l</span> for the inversion. At threshold the stimulated gain <span class=\"fl-inline\">gD</span> balances the cavity loss rate <span class=\"fl-inline\">\\kappa</span>. Dividing the new balance by the old one removes the unknown gain coefficient.</p><span class=\"fl-display\">D'=\\frac{\\kappa'}{\\kappa}D=1.25(4.0\\times10^5)=5.0\\times10^5.</span><p>The pump must supply an additional inversion of <span class=\"fl-inline\">10^5</span> molecules.</p>",
  "other": {
   "A": "<p>This supplies the old gain, which falls short of the larger loss rate. The signal would decay.</p>",
   "B": "<p>Dividing by <span class=\"fl-inline\">1.25</span> would apply if the gain per unit inversion increased by <span class=\"fl-inline\">25\\%</span> at fixed loss.</p>",
   "D": "<p>This is the additional inversion needed to offset the loss increase. The original inversion is still needed to balance the original loss.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 19,
  "why": "<p>In a quantized mode the photon creation operator acts as</p><span class=\"fl-display\">a^\\dagger|n\\rangle=\\sqrt{n+1}\\,|n+1\\rangle.</span><p>Emission from <span class=\"fl-inline\">|u,n\\rangle</span> therefore couples to <span class=\"fl-inline\">|l,n+1\\rangle</span> with a photon-number-dependent amplitude. At <span class=\"fl-inline\">n=0</span> the matrix element remains nonzero.</p>",
  "other": {
   "A": "<p>This factor belongs to annihilating a photon from a mode containing <span class=\"fl-inline\">n</span>. Emission raises the photon number and can occur even from vacuum.</p>",
   "C": "<p>This factor appears in the squared magnitude of the matrix element. The question asks for the amplitude coupling the states.</p>",
   "D": "<p>The molecular matrix element is fixed. The field creation operator has a different matrix element on each photon-number state.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 20,
  "why": "<p>On resonance the exact rotating-wave probability is <span class=\"fl-inline\">\\sin^2(\\Omega T/2)</span>. Replacing the sine by its argument requires small pulse area. A large-area pulse can give a small final probability by returning to the start after substantial intermediate transfer.</p>",
  "other": {
   "B": "<p>A <span class=\"fl-inline\">2\\pi</span> pulse has zero final transfer but takes all the population out of the initial level halfway through.</p>",
   "C": "<p>A small ratio to the carrier frequency helps justify the rotating-wave approximation. A long weak resonant pulse can still invert the molecule.</p>",
   "D": "<p>Counting carrier cycles constrains the rapid phase. It does not limit the accumulated resonant amplitude <span class=\"fl-inline\">|\\Omega|T/2</span>.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 20,
  "why": "<p>As the bias varies, the instantaneous eigenvectors rotate. Adiabatic following requires their mixing rate <span class=\"fl-inline\">|\\langle +|\\dot -\\rangle|</span> to be small compared with <span class=\"fl-inline\">(E_+-E_-)/\\hbar</span>. The smallest avoided-crossing gap often gives the most demanding part of the ramp.</p>",
  "other": {
   "A": "<p>Two sweeps with identical endpoints can rotate the eigenvectors at very different rates near the minimum gap. The final projection then differs.</p>",
   "B": "<p>Adding a multiple of the identity changes neither the instantaneous eigenvectors nor their energy difference. Its common phase cannot affect branch populations.</p>",
   "D": "<p>The final direction sets the new energy basis. The probability of following it depends on how rapidly the basis rotated during the passage.</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 20,
  "why": "<p>For unit peak height the weak-pulse kernel is <span class=\"fl-inline\">K_T=(\\sin x/x)^2</span> with <span class=\"fl-inline\">x=\\Delta T/2</span>. Its area over all angular detunings is</p><span class=\"fl-display\">\\int_{-\\infty}^{\\infty}K_T\\,d\\Delta=\\frac2T\\int_{-\\infty}^{\\infty}\\frac{\\sin^2 x}{x^2}\\,dx=\\frac{2\\pi}{T}.</span><p>Thus <span class=\"fl-inline\">T K_T/(2\\pi)</span> has unit area and narrows toward a delta distribution. Reducing <span class=\"fl-inline\">\\Omega</span> keeps the weak-pulse derivation valid.</p>",
  "other": {
   "A": "<p>The unnormalized weak-response kernel contains a factor <span class=\"fl-inline\">T^2</span>. Dividing by its peak removes that factor, changing the area scaling.</p>",
   "B": "<p>The first zeros lie at <span class=\"fl-inline\">\\pm2\\pi/T</span>. They move toward the origin as the pulse length increases.</p>",
   "D": "<p>A unit-area peak must grow in height as it narrows. The normalization in the question keeps its height fixed at one.</p>"
  }
 },
 "FRQ-01": {
  "page": 21,
  "why": "<p><b>(a)</b> In the localized basis take <span class=\"fl-inline\">H_0=E_0 I-A\\sigma_x</span> with <span class=\"fl-inline\">A&gt;0</span>. The exchange matrix <span class=\"fl-inline\">\\sigma_x</span> has eigenvalues <span class=\"fl-inline\">-1,+1</span> on the normalized parity combinations</p><span class=\"fl-display\">|I\\rangle=\\frac{|1\\rangle-|2\\rangle}{\\sqrt2},\\quad E_I=E_0+A,</span><span class=\"fl-display\">|II\\rangle=\\frac{|1\\rangle+|2\\rangle}{\\sqrt2},\\quad E_{II}=E_0-A.</span><p><b>(b)</b> Let <span class=\"fl-inline\">D=|1\\rangle\\langle1|-|2\\rangle\\langle2|</span>. For the chapter's interaction <span class=\"fl-inline\">+\\mu\\mathcal E D=-\\hat p\\mathcal E</span>, the physical dipole is <span class=\"fl-inline\">-\\mu D</span>. Since <span class=\"fl-inline\">D|II\\rangle=|I\\rangle</span> and <span class=\"fl-inline\">D|I\\rangle=|II\\rangle</span>, in parity order <span class=\"fl-inline\">(I,II)</span></p><span class=\"fl-display\">\\hat p=-\\mu\\begin{pmatrix}0&amp;1\\\\1&amp;0\\end{pmatrix}.</span><p>Reversing the chosen dipole axis reverses the overall sign.</p><p><b>(c)</b> Each diagonal expectation vanishes, but <span class=\"fl-inline\">|\\langle I|\\hat p|II\\rangle|=\\mu</span>. The field can therefore drive the transition at <span class=\"fl-inline\">\\omega_0=2A/\\hbar</span>. The corresponding ordinary frequency <span class=\"fl-inline\">\\nu_0=2A/h</span> is about <span class=\"fl-inline\">24\\,\\mathrm{GHz}</span> for the line discussed here.</p><p><b>(d)</b> Changing <span class=\"fl-inline\">|2\\rangle</span> to <span class=\"fl-inline\">-|2\\rangle</span> reverses the coupling sign and the second coordinate of each state. The spectrum and squared transition dipole <span class=\"fl-inline\">\\mu^2</span> are invariant, so the resonance and all probabilities are unchanged.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Normalize both states. Apply the exchange operation. Assign the upper and lower energies.</li><li><b>Part (b), 3 points.</b> State the localized dipole convention. Apply it to both parity kets. Obtain the transformed matrix.</li><li><b>Part (c), 3 points.</b> Distinguish the vanishing diagonal entries. Identify the nonzero transition magnitude. Convert the gap to a resonance frequency.</li><li><b>Part (d), 3 points.</b> Transform the basis consistently. Preserve the energy ordering. Preserve transition strengths.</li></ul><h4>Alternative approach</h4><p>Computing the four matrix elements by bra-ket expansion gives the same diagonal zeros and transition magnitude for either consistent axis convention.</p><h4>Common errors</h4><p>The dipole expectation in one parity state cannot predict a transition by itself. Check the matrix element between the two states.</p>"
 },
 "FRQ-02": {
  "page": 22,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">\\mathcal E</span> for the signed field and <span class=\"fl-inline\">E</span> for energy. With <span class=\"fl-inline\">\\mu,A&gt;0</span>, assign the positive shift to side 1.</p><span class=\"fl-display\">H=\\begin{pmatrix}E_0+\\mu\\mathcal E&amp;-A\\\\-A&amp;E_0-\\mu\\mathcal E\\end{pmatrix}.</span><p><b>(b)</b> A nonzero eigenvector requires</p><span class=\"fl-display\">0=\\det(H-EI)=(E_0-E)^2-\\mu^2\\mathcal E^2-A^2.</span><span class=\"fl-display\">E_\\pm=E_0\\pm\\sqrt{A^2+\\mu^2\\mathcal E^2}.</span><p>The first row gives <span class=\"fl-inline\">r=C_2/C_1=(E_0+\\mu\\mathcal E-E_\\pm)/A</span>. Normalize the column <span class=\"fl-inline\">(1,r)^T</span> by <span class=\"fl-inline\">\\sqrt{1+|r|^2}</span>.</p><p><b>(c)</b> Set <span class=\"fl-inline\">b=\\mu\\mathcal E</span>. For <span class=\"fl-inline\">|b|\\ll A</span> expand in <span class=\"fl-inline\">b^2/A^2</span>. For <span class=\"fl-inline\">|b|\\gg A</span> factor out <span class=\"fl-inline\">|b|</span> instead.</p><span class=\"fl-display\">E_\\pm-E_0\\simeq\\begin{cases}\\pm(A+b^2/2A)&amp;|b|\\ll A,\\\\\\pm(|b|+A^2/2|b|)&amp;|b|\\gg A.\\end{cases}</span><p>The lower weak-field shift is <span class=\"fl-inline\">-\\alpha\\mathcal E^2/2</span> with <span class=\"fl-inline\">\\alpha=\\mu^2/A</span>. Strong bias nearly localizes the states.</p><p><b>(d)</b> Field reversal exchanges the two diagonal entries. Both energies are even in the field, but the probability weights of sides 1 and 2 exchange within each branch, reversing its mean orientation.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the field sign. Assign both diagonal energies. Include the tunneling pair.</li><li><b>Part (b), 3 points.</b> Form the determinant. Solve for both branches. Relate each branch to its eigenvector.</li><li><b>Part (c), 3 points.</b> Give the quadratic weak shift. Identify the dominant strong-field term. Interpret the response in each limit.</li><li><b>Part (d), 3 points.</b> Exchange the diagonal entries. Check unchanged energies. Reverse the orientation.</li></ul><h4>Alternative approach</h4><p>One may square <span class=\"fl-inline\">H-E_0 I</span> to obtain a scalar matrix and use the zero trace of the shifted Hamiltonian to fix opposite roots.</p><h4>Common errors</h4><p>Use the absolute value when factoring the field out of a square root. Otherwise a field reversal would spuriously interchange the upper and lower energies.</p>"
 },
 "FRQ-03": {
  "page": 23,
  "why": "<p><b>(a)</b> Assume that molecules adiabatically follow one of the branches <span class=\"fl-inline\">E_\\pm=E_0\\pm\\sqrt{A^2+\\mu^2\\mathcal E^2}</span>. Deflection requires a transverse gradient of the occupied energy. A nonzero level splitting alone provides no directional push.</p><p><b>(b)</b> The position dependence enters through the field. The chain rule gives</p><span class=\"fl-display\">\\mathbf F_\\pm=-\\frac{dE_\\pm}{d\\mathcal E}\\nabla\\mathcal E</span><span class=\"fl-display\">=\\mp\\frac{\\mu^2\\mathcal E}{\\sqrt{A^2+\\mu^2\\mathcal E^2}}\\nabla\\mathcal E.</span><p><b>(c)</b> For <span class=\"fl-inline\">|\\mu\\mathcal E|\\ll A</span>, the denominator is approximately <span class=\"fl-inline\">A</span>. Hence</p><span class=\"fl-display\">\\mathbf F_\\pm\\simeq\\mp\\frac{\\mu^2}{2A}\\nabla\\mathcal E^2.</span><p>When field magnitude increases upward, the upper state deflects downward and the lower state upward.</p><p><b>(d)</b> With no gradient the transverse impulse in the uniform region vanishes for both states. The energy gap and mixing can still differ from their zero-field values. A superposition can accumulate a relative phase while crossing the region.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify both branches. Specify adiabatic following. Require an energy gradient.</li><li><b>Part (b), 3 points.</b> Write the negative energy gradient. Differentiate the square root. Include the spatial derivative.</li><li><b>Part (c), 3 points.</b> Take the weak-field limit. Assign the upper direction. Assign the lower direction.</li><li><b>Part (d), 3 points.</b> Set the force to zero. Explain the absence of beam splitting. Retain an internal effect.</li></ul><h4>Alternative approach</h4><p>Inferring force direction from the slopes of the two energy curves is equivalent when the field gradient is included.</p><h4>Common errors</h4><p>The sign of the electric field alone does not select the force direction. Use the spatial change in its squared magnitude.</p>"
 },
 "FRQ-04": {
  "page": 24,
  "why": "<p><b>(a)</b> Follow one energy branch as the signed field <span class=\"fl-inline\">\\mathcal E</span> changes. The work relation <span class=\"fl-inline\">dE_\\pm=-p_\\pm\\,d\\mathcal E</span> defines the dipole component <span class=\"fl-inline\">p_\\pm</span> as the negative slope of the measured curve.</p><p><b>(b)</b> With <span class=\"fl-inline\">E_\\pm=E_0\\pm\\sqrt{A^2+\\mu^2\\mathcal E^2}</span>, the constant drops out. The chain rule yields</p><span class=\"fl-display\">p_\\pm=-\\frac{dE_\\pm}{d\\mathcal E}=\\mp\\frac{\\mu^2\\mathcal E}{\\sqrt{A^2+\\mu^2\\mathcal E^2}}.</span><p><b>(c)</b> At weak field <span class=\"fl-inline\">p_\\pm\\simeq\\mp\\mu^2\\mathcal E/A</span>. The lower branch aligns with the field. At strong field the denominator approaches <span class=\"fl-inline\">\\mu|\\mathcal E|</span>, so <span class=\"fl-inline\">p_\\pm\\to\\mp\\mu\\,\\operatorname{sgn}\\mathcal E</span>. The magnitude saturates at the localized value.</p><p><b>(d)</b> The energy depends on <span class=\"fl-inline\">\\mathcal E^2</span> and is even. Its derivative is odd, so <span class=\"fl-inline\">p_\\pm(-\\mathcal E)=-p_\\pm(\\mathcal E)</span> and both dipoles vanish at zero field for <span class=\"fl-inline\">A&gt;0</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Hold the branch fixed. Specify the field component. Define the signed response.</li><li><b>Part (b), 3 points.</b> Start with both energies. Differentiate the inner square. Include the minus sign and branch labels.</li><li><b>Part (c), 3 points.</b> Extract the linear slope. Identify the alignment. Derive the saturation magnitude.</li><li><b>Part (d), 3 points.</b> Use the even energy. Derive odd dipoles. Check zero field.</li></ul><h4>Alternative approach</h4><p>Taking the expectation of the localized dipole operator in the normalized field-dependent eigenvectors gives the same slopes.</p><h4>Common errors</h4><p>Extending the linear response to arbitrarily large fields would give a dipole larger than either localized value.</p>"
 },
 "FRQ-05": {
  "page": 25,
  "why": "<p><b>(a)</b> The localized basis has biases <span class=\"fl-inline\">\\pm\\mu E(t)</span> and tunneling element <span class=\"fl-inline\">-A</span>. The field-free gap <span class=\"fl-inline\">2A</span> gives <span class=\"fl-inline\">\\omega_0=2A/\\hbar</span>. Define <span class=\"fl-inline\">\\Delta=\\omega-\\omega_0</span>. Each rotating component of the field has magnitude <span class=\"fl-inline\">E_d</span>, so the retained coupling <span class=\"fl-inline\">\\mu E_d=\\hbar\\Omega/2</span> gives <span class=\"fl-inline\">\\Omega=2\\mu E_d/\\hbar</span> for a positive drive convention.</p><p><b>(b)</b> Write <span class=\"fl-inline\">a_j=\\gamma_j e^{-iE_jt/\\hbar}</span>. Differentiation cancels the diagonal energies in the Schrödinger equation. The first amplitude obeys</p><span class=\"fl-display\">i\\hbar\\dot\\gamma_{\\rm I}=\\mu E(t)e^{i\\omega_0t}\\gamma_{\\rm II}.</span><p>The reverse equation has the conjugate coupling. Expanding <span class=\"fl-inline\">2\\cos\\omega t=e^{i\\omega t}+e^{-i\\omega t}</span> gives</p><span class=\"fl-display\">i\\dot\\gamma_{\\rm I}=\\frac{\\Omega}{2}\\left(e^{-i\\Delta t}+e^{i(\\omega_0+\\omega)t}\\right)\\gamma_{\\rm II}.</span><p>The second equation contains <span class=\"fl-inline\">e^{i\\Delta t}</span> and <span class=\"fl-inline\">e^{-i(\\omega_0+\\omega)t}</span> multiplying <span class=\"fl-inline\">\\gamma_{\\rm I}</span>.</p><p><b>(c)</b> Near resonance require <span class=\"fl-inline\">|\\Delta|,|\\Omega|\\ll\\omega_0</span>. Average over many carrier cycles but a time short compared with population transfer and phase slip. The sum-frequency term largely cancels in that interval, leaving the slow component. At exact resonance the effective off-diagonal element is <span class=\"fl-inline\">\\hbar\\Omega/2</span>, giving transition probability <span class=\"fl-inline\">\\sin^2(\\Omega t/2)</span> from either initial level.</p><p><b>(d)</b> For strong drive the counter-rotating part no longer averages away during a population change. It produces fast modulation and can shift the resonance. While perturbation theory remains accurate the shift has a scale of order <span class=\"fl-inline\">\\Omega^2/\\omega_0</span>. At comparable frequencies, integrate the full two-component equations and check whether other levels are still negligible.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the zero-field splitting. Define the detuning sign. Account for the factor of two in the drive.</li><li><b>Part (b), 3 points.</b> Factor out both stationary phases. Derive the slowly varying term. Include the sum-frequency term and reverse coupling.</li><li><b>Part (c), 3 points.</b> State the frequency hierarchy. Explain the averaging interval. Retain the correct resonant coupling.</li><li><b>Part (d), 3 points.</b> Identify the lost separation of scales. Predict modulation and a resonance shift. Specify an appropriate calculation beyond weak drive.</li></ul><h4>Alternative approach</h4><p>A frame rotating with the drive yields a constant detuning term and a counter-rotating term at twice the drive frequency.</p><h4>Common errors</h4><p>Using the peak field as the amplitude of each exponential doubles the retained coupling. The detuning phase must reverse in the reverse equation.</p>"
 },
 "FRQ-06": {
  "page": 26,
  "why": "<p><b>(a)</b> In the ordered parity basis <span class=\"fl-inline\">(I,II)</span>, remove the common energy and choose the resonant drive phase for a real positive coupling. The rotating-wave Hamiltonian and lower-state input are</p><span class=\"fl-display\">H_r=\\frac{\\hbar\\Omega}{2}\\sigma_x,\\quad c(0)=\\binom01.</span><p><b>(b)</b> With <span class=\"fl-inline\">u=\\Omega t/2</span>, separate even and odd powers in the exponential using <span class=\"fl-inline\">\\sigma_x^2=I</span>.</p><span class=\"fl-display\">U=\\cos u\\,I-i\\sin u\\,\\sigma_x,\\quad c(t)=\\binom{-i\\sin u}{\\cos u}.</span><p><b>(c)</b> The populations are <span class=\"fl-inline\">P_I=\\sin^2u</span> and <span class=\"fl-inline\">P_{II}=\\cos^2u</span>. Their sum is one, the transition begins quadratically in time and <span class=\"fl-inline\">\\Omega t=\\pi</span> gives complete transfer.</p><p><b>(d)</b> For <span class=\"fl-inline\">\\Omega=2\\mu E_d/\\hbar</span>, doubling <span class=\"fl-inline\">E_d</span> doubles <span class=\"fl-inline\">\\Omega</span>. Halve <span class=\"fl-inline\">t</span> to keep the rotating-frame state fixed. More generally hold <span class=\"fl-inline\">\\int\\Omega(t)dt</span> fixed for constant drive phase. To match a laboratory relative phase, also match the reference phase at readout.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify basis and drive phase. Give the resonant matrix. Set the lower-state column.</li><li><b>Part (b), 3 points.</b> Use the Pauli square. Exponentiate to sine and cosine. Apply to both components.</li><li><b>Part (c), 3 points.</b> Compute both probabilities. Check the sum and initial behavior. Verify the first full transfer.</li><li><b>Part (d), 3 points.</b> Scale the Rabi frequency. Adjust the pulse duration. State the pulse-area and phase conditions.</li></ul><h4>Alternative approach</h4><p>Exponentiation in the eigenbasis of <span class=\"fl-inline\">\\sigma_x</span> yields the same two phase factors and their recombination.</p><h4>Common errors</h4><p>A population oscillation uses the half-angle inside the squared sine. Dropping it gives the wrong transfer time.</p>"
 },
 "FRQ-07": {
  "page": 27,
  "why": "<p><b>(a)</b> Starting in the lower level, <span class=\"fl-inline\">P_I=\\sin^2(\\Theta/2)</span> for resonant area <span class=\"fl-inline\">\\Theta=\\int\\Omega(t)dt</span> at fixed phase. The shortest positive areas for full transfer and equal populations are <span class=\"fl-inline\">\\pi</span> and <span class=\"fl-inline\">\\pi/2</span> respectively.</p><p><b>(b)</b> For the square field <span class=\"fl-inline\">2E_d\\cos\\omega t</span>, use <span class=\"fl-inline\">\\Omega=2\\mu E_d/\\hbar</span>.</p><span class=\"fl-display\">t_\\pi=\\frac{\\pi\\hbar}{2\\mu E_d},\\qquad t_{\\pi/2}=\\frac{\\pi\\hbar}{4\\mu E_d}.</span><p><b>(c)</b> A first half pulse gives <span class=\"fl-inline\">(|II\\rangle-i|I\\rangle)/\\sqrt2</span> in the rotating frame. Its density matrix has upper-right element <span class=\"fl-inline\">-i/2</span>. An equal incoherent mixture has the same diagonal entries but zero off-diagonal entries.</p><p><b>(d)</b> Suppose the upper component gains <span class=\"fl-inline\">e^{i\\phi}</span> during a delay. Choose the second half pulse with upper row <span class=\"fl-inline\">(1,-ie^{-i\\alpha})/\\sqrt2</span>. The final upper amplitude and probability are</p><span class=\"fl-display\">c_I=-\\tfrac i2(e^{i\\phi}+e^{-i\\alpha}),\\quad P_I=\\tfrac{1+\\cos(\\phi+\\alpha)}2.</span><p>Scanning <span class=\"fl-inline\">\\alpha</span> gives full modulation for this pure state and a flat one-half result for the equal mixture.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define area. Locate full transfer. Locate equal splitting.</li><li><b>Part (b), 3 points.</b> Match the amplitude convention. Compute the full pulse time. Compute the half pulse time.</li><li><b>Part (c), 3 points.</b> Write the coherent state. Compute a coherence. Compare with the mixture.</li><li><b>Part (d), 3 points.</b> Declare the phase convention. Add the two routes. Predict the phase scan.</li></ul><h4>Alternative approach</h4><p>Two quarter turns about specified transverse Bloch axes reproduce the same phase-dependent populations.</p><h4>Common errors</h4><p>Equal populations after one pulse do not establish that the relative phase was lost. Use a second pulse to test it.</p>"
 },
 "FRQ-08": {
  "page": 28,
  "why": "<p><b>(a)</b> Use order <span class=\"fl-inline\">(I,II)</span>, upper first, and <span class=\"fl-inline\">\\Delta=\\omega-\\omega_0</span>. Choose the rotating frame where a positive detuning lowers the upper diagonal entry.</p><span class=\"fl-display\">H_r=\\frac{\\hbar}2(\\Omega\\sigma_x-\\Delta\\sigma_z).</span><p>The axis points along <span class=\"fl-inline\">(\\Omega,0,-\\Delta)</span>. Prepare the lower level and take <span class=\"fl-inline\">\\Omega&gt;0</span>.</p><p><b>(b)</b> The Pauli matrices anticommute, so <span class=\"fl-inline\">K=2H_r/\\hbar</span> obeys <span class=\"fl-inline\">K^2=(\\Omega^2+\\Delta^2)I</span>. With <span class=\"fl-inline\">R=\\sqrt{\\Omega^2+\\Delta^2}</span>,</p><span class=\"fl-display\">U=\\cos(RT/2)I-i\\frac{K}{R}\\sin(RT/2).</span><span class=\"fl-display\">P_{II\\to I}=|U_{12}|^2=\\frac{\\Omega^2}{R^2}\\sin^2(RT/2).</span><p><b>(c)</b> Setting <span class=\"fl-inline\">RT=\\pi</span> first makes the sine squared unity. The largest possible transfer is <span class=\"fl-inline\">\\Omega^2/(\\Omega^2+\\Delta^2)</span>. A tilted axis prevents full inversion for a single detuned square pulse.</p><p><b>(d)</b> On resonance the law reduces to <span class=\"fl-inline\">\\sin^2(\\Omega T/2)</span>. For <span class=\"fl-inline\">|\\Delta|\\gg\\Omega</span> the oscillation frequency approaches <span class=\"fl-inline\">|\\Delta|</span> and the peak probability falls as <span class=\"fl-inline\">(\\Omega/\\Delta)^2</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the detuning and basis. Give the effective Hamiltonian. Identify the axis.</li><li><b>Part (b), 3 points.</b> Square the generator. Obtain the generalized frequency and exponential. Extract the transition probability.</li><li><b>Part (c), 3 points.</b> Find a maximizing time. Give the upper bound. Explain the incomplete transfer.</li><li><b>Part (d), 3 points.</b> Recover the resonant result. Estimate the far-detuned rate. Estimate the far-detuned maximum.</li></ul><h4>Alternative approach</h4><p>Reversing the order of the levels reverses the longitudinal Pauli sign. The same transition probability follows with the initial and final indices exchanged.</p><h4>Common errors</h4><p>Replacing the resonant frequency by <span class=\"fl-inline\">R</span> without changing the prefactor misses the reduction in peak height.</p>"
 },
 "FRQ-09": {
  "page": 28,
  "why": "<p><b>(a)</b> Define <span class=\"fl-inline\">\\Delta=\\omega-\\omega_0</span>. Work near resonance in the rotating-wave regime, starting from <span class=\"fl-inline\">|II\\rangle</span>. Require <span class=\"fl-inline\">|\\Omega|T\\ll1</span> so the lower amplitude remains nearly one throughout the pulse.</p><p><b>(b)</b> Integrate the raising term in the interaction picture. With <span class=\"fl-inline\">x=\\Delta T/2</span>,</p><span class=\"fl-display\">\\begin{aligned}a_I(T)&amp;\\simeq-\\frac{i\\Omega}2\\int_0^T e^{-i\\Delta t}\\,dt\\\\&amp;=-\\frac{i\\Omega T}2e^{-ix}\\frac{\\sin x}{x}.\\end{aligned}</span><span class=\"fl-display\">P_I\\simeq\\left(\\frac{\\mu E_d T}{\\hbar}\\right)^2\\left(\\frac{\\sin x}{x}\\right)^2.</span><p>The limit at resonance follows from <span class=\"fl-inline\">\\sin x/x\\to1</span>.</p><p><b>(c)</b> The nearest zeros are <span class=\"fl-inline\">x=\\pm\\pi</span>, or <span class=\"fl-inline\">\\Delta=\\pm2\\pi/T</span>. The full central width between zeros is <span class=\"fl-inline\">4\\pi/T</span> in angular frequency, or <span class=\"fl-inline\">2/T</span> in cycles per second.</p><p><b>(d)</b> Replace the abrupt pulse by <span class=\"fl-inline\">\\Omega(t)=\\Omega_p e^{-t^2/(2\\sigma^2)}</span> with small total area. Integrating over the whole pulse gives an amplitude proportional to <span class=\"fl-inline\">e^{-\\sigma^2\\Delta^2/2}</span>. The probability envelope is <span class=\"fl-inline\">e^{-\\sigma^2\\Delta^2}</span> relative to its peak, without the rectangular sidelobes.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define signed detuning. Specify the initial state and approximation. Control depletion during the pulse.</li><li><b>Part (b), 3 points.</b> Set up the time integral. Evaluate it with phase. Square it with the correct field factor.</li><li><b>Part (c), 3 points.</b> Locate the two zeros. Calculate the full width. Give the inverse-duration scaling with units.</li><li><b>Part (d), 3 points.</b> Define a Gaussian envelope. Transform its amplitude. State the squared line shape.</li></ul><h4>Alternative approach</h4><p>Centering the time interval about zero removes the overall Fourier phase while preserving the line shape.</p><h4>Common errors</h4><p>The first zero is a half-width from the center. The distance between the two nearest zeros is twice as large.</p>"
 },
 "FRQ-10": {
  "page": 29,
  "why": "<p><b>(a)</b> Suppose both beams cross the same interaction length <span class=\"fl-inline\">L</span> with constant speeds and the same spatial field profile. Their transit times are</p><span class=\"fl-display\">T_1=L/v,\\qquad T_2=L/(2v)=T_1/2.</span><p><b>(b)</b> For a weak square pulse the zeros nearest resonance satisfy <span class=\"fl-inline\">\\Delta T/2=\\pm\\pi</span>. Taking the angular width between these zeros gives</p><span class=\"fl-display\">W_1=4\\pi/T_1,\\quad W_2=4\\pi/T_2=2W_1.</span><p>Conversion to ordinary frequency divides both widths by <span class=\"fl-inline\">2\\pi</span> and preserves the ratio.</p><p><b>(c)</b> At a fixed detuning the contributing phasor rotates through <span class=\"fl-inline\">\\Delta T</span> during transit. The faster molecules accumulate half the angle. They require twice the detuning to sweep a full circle and give the first complete cancellation.</p><p><b>(d)</b> A spread of velocities along the radiation direction produces a spread of Doppler shifts. Collisions can interrupt phase accumulation and broaden each molecule's response. Either effect can obscure the transit-time scaling.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify a common path length. Calculate the first time. Obtain the second time.</li><li><b>Part (b), 3 points.</b> Define a width convention. Apply the inverse-time formula. Obtain the factor of two.</li><li><b>Part (c), 3 points.</b> Relate phase span to transit time. Compare phase spans. Connect one turn to cancellation.</li><li><b>Part (d), 3 points.</b> Identify two independent effects. Explain the frequency spread. Explain the finite coherence time.</li></ul><h4>Alternative approach</h4><p>The full width at half maximum gives the same ratio when the pulse profile and definition of width are held fixed.</p><h4>Common errors</h4><p>A broader normalized line for the faster beam does not imply a larger peak. The weak resonant probability falls with the square of the transit time at fixed drive.</p>"
 },
 "FRQ-11": {
  "page": 30,
  "why": "<p><b>(a)</b> First-order theory holds the lower amplitude fixed. On resonance it predicts <span class=\"fl-inline\">P\\simeq(\\Omega T/2)^2</span>, which requires small pulse area. A large <span class=\"fl-inline\">\\Omega</span> relative to the scanned detunings alone does not force depletion if <span class=\"fl-inline\">T</span> is very short.</p><p><b>(b)</b> For constant drive in the rotating-wave regime, <span class=\"fl-inline\">R=\\sqrt{\\Omega^2+\\Delta^2}</span> gives</p><span class=\"fl-display\">P(T)=\\frac{\\Omega^2}{R^2}\\sin^2(RT/2).</span><p>The envelope over pulse durations falls to half its resonant value at <span class=\"fl-inline\">|\\Delta|=|\\Omega|</span>. The field amplitude therefore sets a detuning scale.</p><p><b>(c)</b> The transition probability is bounded by one. At fixed duration the resonant peak oscillates with area and can even return to zero. The envelope broadens with <span class=\"fl-inline\">|\\Omega|</span>. Under sustained drive with relaxation, population saturation can accompany power broadening.</p><p><b>(d)</b> A strong drive can couple an omitted rotational or vibrational level, requiring a larger basis. If <span class=\"fl-inline\">|\\Omega|</span> approaches the carrier frequency, the counter-rotating term can also shift the resonance. To measure Fourier narrowing alone, reduce the drive as <span class=\"fl-inline\">T</span> grows.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the constant-amplitude assumption. Give the weak limit. Check the duration as well as the coupling.</li><li><b>Part (b), 3 points.</b> Give the exact two-level response. Separate the envelope. Locate its half-height scale.</li><li><b>Part (c), 3 points.</b> Bound the probability. Distinguish fixed-duration oscillations. Explain the broadening trend.</li><li><b>Part (d), 3 points.</b> Name an omitted channel. Explain the model change. Distinguish a rotating-wave or pulse-area limit.</li></ul><h4>Alternative approach</h4><p>A steady-state Bloch-equation calculation with declared decay and coherence times can quantify a measured power-broadened linewidth.</p><h4>Common errors</h4><p>The width of the maximum over all durations is not generally the half-maximum width of one fixed-duration scan.</p>"
 },
 "FRQ-12": {
  "page": 31,
  "why": "<p><b>(a)</b> For one aligned polarization, use statistically independent frequency components with intensity <span class=\"fl-inline\">I_\\omega(\\omega)d\\omega</span>. Averaging random relative phases removes cross terms between components. The rectangular time integral gives</p><span class=\"fl-display\">K_T(\\Delta)=\\left|\\int_0^T e^{-i\\Delta t}dt\\right|^2=\\frac{4\\sin^2(\\Delta T/2)}{\\Delta^2},</span><p>where <span class=\"fl-inline\">\\Delta=\\omega-\\omega_0</span>. The traveling-wave convention <span class=\"fl-inline\">I=2\\epsilon_0 c E_d^2</span> gives</p><span class=\"fl-display\">P\\simeq\\frac{\\mu^2}{2\\epsilon_0 c\\hbar^2}\\int I_\\omega(\\omega)K_T(\\Delta)\\,d\\omega.</span><p><b>(b)</b> Assume <span class=\"fl-inline\">\\omega_0 T\\gg1</span> and a spectrum smooth across the response. Pull out <span class=\"fl-inline\">I_\\omega(\\omega_0)</span> and extend the detuning integral over the real line. With <span class=\"fl-inline\">x=\\Delta T/2</span>,</p><span class=\"fl-display\">\\int K_T\\,d\\Delta=2T\\int_{-\\infty}^{\\infty}\\frac{\\sin^2 x}{x^2}\\,dx=2\\pi T.</span><p>The peak grows as <span class=\"fl-inline\">T^2</span> while its width shrinks as <span class=\"fl-inline\">1/T</span>.</p><p><b>(c)</b> Dividing by <span class=\"fl-inline\">T</span> yields the lower-state absorption rate</p><span class=\"fl-display\">R_{\\rm abs}=\\frac{\\pi\\mu^2 I_\\omega(\\omega_0)}{\\epsilon_0 c\\hbar^2}.</span><p>Writing this as <span class=\"fl-inline\">B_{12}u_\\omega(\\omega_0)</span> uses spectral energy density with matching polarization and frequency conventions.</p><p><b>(d)</b> If the spectrum is narrower than <span class=\"fl-inline\">1/T</span>, retain the integral. For radiation concentrated at resonance, <span class=\"fl-inline\">K_T\\simeq T^2</span> over its support, giving quadratic early growth at fixed total intensity. For a sustained coherent tone use Rabi evolution once depletion matters.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define spectral intensity and averaging. Derive the finite-time kernel. Give the polarization-dependent prefactor.</li><li><b>Part (b), 3 points.</b> Justify the smooth-spectrum approximation. Change variables. Obtain the linear area.</li><li><b>Part (c), 3 points.</b> Extract a rate. Retain the squared transition dipole. Evaluate spectral weight at the gap.</li><li><b>Part (d), 3 points.</b> Compare the two bandwidths. Retain the correct spectral overlap. Predict the narrow-source limit.</li></ul><h4>Alternative approach</h4><p>A frequency density per hertz is equally valid if <span class=\"fl-inline\">I_\\nu\\,d\\nu=I_\\omega\\,d\\omega</span> is used throughout.</p><h4>Common errors</h4><p>A line shape normalized to unit peak has area <span class=\"fl-inline\">2\\pi/T</span>. The dimensional probability kernel contains an extra factor <span class=\"fl-inline\">T^2</span>.</p>"
 },
 "FRQ-13": {
  "page": 32,
  "why": "<p><b>(a)</b> A transition <span class=\"fl-inline\">II\\to I</span> absorbs a photon, and <span class=\"fl-inline\">I\\to II</span> can add a photon by stimulated emission. The dipole matrix elements are conjugates, giving equal stimulated rates <span class=\"fl-inline\">W</span> per molecule for this nondegenerate pair in the same field.</p><p><b>(b)</b> Count positive energy flowing into the field. Each transition contributes one quantum with the corresponding sign, so</p><span class=\"fl-display\">\\dot U_{\\rm field}=\\hbar\\omega_0 W(N_I-N_{II}).</span><p>Net absorption by the matter has the opposite sign.</p><p><b>(c)</b> For <span class=\"fl-inline\">N_I=N_{II}</span> the two nonzero rates cancel in the net energy balance. Inversion <span class=\"fl-inline\">N_I&gt;N_{II}</span> gives stimulated gain. A lower-state excess produces absorption.</p><p><b>(d)</b> Define <span class=\"fl-inline\">g</span> so the stimulated contribution is <span class=\"fl-inline\">g(N_I-N_{II})U_{\\rm field}</span>. With cavity energy loss rate <span class=\"fl-inline\">\\kappa</span>,</p><span class=\"fl-display\">\\dot U_{\\rm field}=[g(N_I-N_{II})-\\kappa]U_{\\rm field}.</span><p>The small signal grows when <span class=\"fl-inline\">g(N_I-N_{II})&gt;\\kappa</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify absorption. Identify stimulated emission. Use Hermitian conjugacy.</li><li><b>Part (b), 3 points.</b> Choose the field-energy sign. Weight each direction by population. Multiply by photon energy.</li><li><b>Part (c), 3 points.</b> Evaluate equality. Identify inversion. Check the absorbing case.</li><li><b>Part (d), 3 points.</b> Express gain as a rate. Subtract loss in the same units. State the growth condition.</li></ul><h4>Alternative approach</h4><p>The same sign follows by counting the net change in photons per second and then multiplying by <span class=\"fl-inline\">\\hbar\\omega_0</span>.</p><h4>Common errors</h4><p>Inversion sets the sign of the molecular contribution. Oscillation also requires gain sufficient to overcome loss.</p>"
 },
 "FRQ-14": {
  "page": 33,
  "why": "<p><b>(a)</b> With no prescribed field, the semiclassical interaction proportional to <span class=\"fl-inline\">E(t)</span> vanishes. An initially upper energy eigenstate only acquires <span class=\"fl-inline\">e^{-iE_I t/\\hbar}</span>, so its population remains one in this closed molecular model.</p><p><b>(b)</b> A quantized mode has photon states and a creation operator. The coupling can connect <span class=\"fl-inline\">|I,n\\rangle</span> to <span class=\"fl-inline\">|II,n+1\\rangle</span> because</p><span class=\"fl-display\">\\langle n+1|a^\\dagger|n\\rangle=\\sqrt{n+1}.</span><p>Even the initial vacuum gives a unit photon factor.</p><p><b>(c)</b> Squaring gives an emission factor <span class=\"fl-inline\">n+1</span>. The part proportional to <span class=\"fl-inline\">n</span> is stimulated and the constant part is spontaneous. Absorption instead involves <span class=\"fl-inline\">\\langle n-1|a|n\\rangle=\\sqrt n</span> and vanishes at zero occupation.</p><p><b>(d)</b> In the weak-coupling decay regime the rate sums over available resonant modes, weighted by their local dipole coupling. Increasing the coupled mode density can enhance decay, while suppressing those modes can inhibit it. In a perfectly isolated single resonant mode the excitation can return coherently, so a constant irreversible decay rate need not apply.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Set the drive to zero. Evolve the excited component. Identify the fixed population.</li><li><b>Part (b), 3 points.</b> Introduce a quantized mode. Specify the connected states. Evaluate the vacuum matrix element.</li><li><b>Part (c), 3 points.</b> Square the matrix element. Separate stimulated and spontaneous terms. Compare absorption.</li><li><b>Part (d), 3 points.</b> Relate the rate to allowed modes. Predict enhancement or inhibition. State when a decay-rate picture applies.</li></ul><h4>Alternative approach</h4><p>A joint-state argument using the nonzero vacuum-to-one-photon transition is sufficient without summing the entire mode spectrum.</p><h4>Common errors</h4><p>Empty means zero initial photons. It does not remove the final one-photon state or the matrix element that connects it.</p>"
 },
 "FRQ-15": {
  "page": 34,
  "why": "<p><b>(a)</b> Suppose the molecule follows its local Stark branch. Since <span class=\"fl-inline\">E_\\pm=E_0\\pm\\sqrt{A^2+\\mu^2\\mathcal E^2}</span>,</p><span class=\"fl-display\">\\mathbf F_\\pm=\\mp\\frac{\\mu^2\\nabla\\mathcal E^2}{2\\sqrt{A^2+\\mu^2\\mathcal E^2}}.</span><p>The upper branch goes toward weaker field magnitude and the lower toward stronger, allowing a spatial aperture to select one beam.</p><p><b>(b)</b> Pass the upper branch <span class=\"fl-inline\">I</span> and reject the lower <span class=\"fl-inline\">II</span>. Adiabatic removal of the bias brings the selected molecules into the upper zero-field state, giving <span class=\"fl-inline\">N_I&gt;N_{II}</span> in the cavity.</p><p><b>(c)</b> A cavity mode near <span class=\"fl-inline\">\\omega_0=2A/\\hbar</span> stimulates downward transitions. Each adds energy <span class=\"fl-inline\">\\hbar\\omega_0</span> to the mode. Feedback stores the field for further interaction and oscillation grows if gain exceeds losses.</p><p><b>(d)</b> Reversing which branch the aperture transmits gives a lower-state excess. The beam now absorbs net energy from a weak test field. Keep the beam speed distribution fixed so a changed interaction time cannot mimic a change in state selection.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give the branch energies. Apply the energy gradient. Explain the two deflections.</li><li><b>Part (b), 3 points.</b> Choose the upper trajectory. Connect it to the zero-field state. Check inversion.</li><li><b>Part (c), 3 points.</b> Tune the mode. Describe stimulated energy transfer. Identify feedback and threshold.</li><li><b>Part (d), 3 points.</b> Select lower-state excess. Predict net absorption. Control transit-time effects.</li></ul><h4>Alternative approach</h4><p>A trajectory sketch based on the branch slopes can replace direct differentiation if it labels the field gradient and aperture.</p><h4>Common errors</h4><p>Reversing field polarity at fixed spatial profile of its magnitude leaves both energy curves unchanged. Switching the selected branch requires a change in which trajectory is transmitted.</p>"
 },
 "FRQ-16": {
  "page": 35,
  "why": "<p><b>(a)</b> The inverted beam must overlap a resonant cavity mode with the correct polarization. Enough molecules must interact for long enough, and feedback and continued injection must replenish field and inversion as the cavity loses energy.</p><p><b>(b)</b> Write <span class=\"fl-inline\">U</span> for stored mode energy, <span class=\"fl-inline\">G</span> for its small-signal gain rate and <span class=\"fl-inline\">\\kappa</span> for its total energy loss rate, including output coupling. Ignoring the seed term,</p><span class=\"fl-display\">\\dot U=(G-\\kappa)U,\\quad U(t)=U(0)e^{(G-\\kappa)t}.</span><p>Growth requires <span class=\"fl-inline\">G&gt;\\kappa</span>. An inverted beam can still give <span class=\"fl-inline\">0&lt;G&lt;\\kappa</span>.</p><p><b>(c)</b> Monitor the field after a weak seed. Below threshold it decays toward the background. Above threshold a resonant signal builds up and then saturates as the gain falls toward the loss rate. Measure the output spectrum and power as the pump is increased.</p><p><b>(d)</b> For a loaded quality factor <span class=\"fl-inline\">Q=\\omega_c U/P_{\\rm loss}</span> the loss rate is <span class=\"fl-inline\">\\kappa=\\omega_c/Q</span>. Halving <span class=\"fl-inline\">Q</span> at fixed resonance doubles the required threshold gain. Increase the inversion or the coupling to compensate.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Establish resonance and overlap. Identify the interaction requirement. Provide feedback and replenishment.</li><li><b>Part (b), 3 points.</b> Use consistent gain and loss rates. Solve for initial growth. State the threshold inequality.</li><li><b>Part (c), 3 points.</b> Identify observables. Predict subthreshold decay. Predict buildup and saturation.</li><li><b>Part (d), 3 points.</b> Relate <span class=\"fl-inline\">Q</span> to stored energy and loss. Calculate the threshold change. Identify a compensating change.</li></ul><h4>Alternative approach</h4><p>Round-trip multiplication of stored energy gives the same threshold when the gain and loss factors have product one.</p><h4>Common errors</h4><p>An amplitude decay rate is half the corresponding energy decay rate. Compare gain and loss using the same quantity.</p>"
 },
 "FRQ-17": {
  "page": 36,
  "why": "<p><b>(a)</b> The two fields agree point by point if <span class=\"fl-inline\">E_{\\rm peak}=2E_d</span>. In a cosine wave <span class=\"fl-inline\">E_d</span> is the magnitude of each of the two complex rotating components.</p><p><b>(b)</b> The near-resonant component has coupling <span class=\"fl-inline\">\\mu E_d=\\mu E_{\\rm peak}/2</span>. Matching it to <span class=\"fl-inline\">\\hbar\\Omega/2</span> gives</p><span class=\"fl-display\">\\Omega=\\frac{\\mu E_{\\rm peak}}{\\hbar}=\\frac{2\\mu E_d}{\\hbar}.</span><p><b>(c)</b> The first transfer requires <span class=\"fl-inline\">\\Omega t_\\pi=\\pi</span>, hence</p><span class=\"fl-display\">t_\\pi=\\frac{\\pi\\hbar}{\\mu E_{\\rm peak}}=\\frac{\\pi\\hbar}{2\\mu E_d}.</span><p>A separate intensity check gives <span class=\"fl-inline\">I=\\epsilon_0 c E_{\\rm peak}^2/2=2\\epsilon_0 c E_d^2</span> for a traveling wave.</p><p><b>(d)</b> Confusing the peak with <span class=\"fl-inline\">E_d</span> doubles the predicted <span class=\"fl-inline\">\\Omega</span> and halves the fitted pulse duration. An actual molecule would see a half pulse at that predicted transfer time, giving <span class=\"fl-inline\">P=1/2</span>. The unperturbed resonance frequency remains <span class=\"fl-inline\">2A/\\hbar</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the peak. Define the rotating amplitude. Relate the two symbols.</li><li><b>Part (b), 3 points.</b> Resolve the cosine. Match the rotating coupling. Give both forms of the rate.</li><li><b>Part (c), 3 points.</b> Use the first maximum. Compute both durations. Verify equality after substitution.</li><li><b>Part (d), 3 points.</b> Track the rate error. Give a count or timing prediction. Distinguish the unperturbed line frequency.</li></ul><h4>Alternative approach</h4><p>Measuring the full population oscillation period gives the same amplitude calibration because its duration is <span class=\"fl-inline\">2t_\\pi</span>.</p><h4>Common errors</h4><p>A cosine amplitude and a single rotating Fourier coefficient differ by two. Converting an intensity introduces a square as well.</p>"
 },
 "FRQ-18": {
  "page": 37,
  "why": "<p><b>(a)</b> Treat the molecular levels and scattering partners as a closed joint system. For record states <span class=\"fl-inline\">|r_I\\rangle,|r_{II}\\rangle</span>, tracing them out changes the molecular coherence according to</p><span class=\"fl-display\">\\rho_{I,II}\\longmapsto\\rho_{I,II}\\langle r_{II}|r_I\\rangle.</span><p>The full state retains unit norm even when this overlap is small.</p><p><b>(b)</b> The ideal resonant signal from the lower state is <span class=\"fl-inline\">[1-\\cos(\\Omega t)]/2</span>. Random phases interrupt coherent transfer, reducing the oscillation contrast. For instance, if complete energy dephasing occurs halfway through a nominal <span class=\"fl-inline\">\\pi</span> pulse, the first half has produced equal populations. The second half acts on <span class=\"fl-inline\">I/2</span> and leaves <span class=\"fl-inline\">P_I=1/2</span>.</p><p><b>(c)</b> Pure dephasing directly damps off-diagonal elements at fixed populations. With the drive still present the changed coherence alters later population transfer. Relaxation also redistributes the populations when the drive is off.</p><p><b>(d)</b> If collisions dominate, reducing pressure lengthens the coherence time and narrows collision broadening. Measure Rabi contrast as a function of delay and separately track upper-level population with no drive to test whether relaxation also changed.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the joint system. Reduce to molecular variables. Give the overlap multiplier.</li><li><b>Part (b), 3 points.</b> State the ideal oscillation. Identify the contrast loss. Predict a pulse outcome.</li><li><b>Part (c), 3 points.</b> Describe the direct dephasing effect. Explain the driven consequence. Identify relaxation through populations.</li><li><b>Part (d), 3 points.</b> Predict the pressure dependence. Relate coherence to spectral width. Propose distinct measurements.</li></ul><h4>Alternative approach</h4><p>A Bloch-equation treatment can assign separate decay times to longitudinal population imbalance and transverse coherence.</p><h4>Common errors</h4><p>Vanishing coherence is compatible with unit molecular probability. It need not represent particle loss.</p>"
 },
 "FRQ-19": {
  "page": 38,
  "why": "<p><b>(a)</b> Set <span class=\"fl-inline\">b=\\mu E</span> and <span class=\"fl-inline\">D=\\sqrt{b^2+A^2}</span>. Squaring <span class=\"fl-inline\">H-E_0 I</span> gives <span class=\"fl-inline\">D^2I</span>, so <span class=\"fl-inline\">E_\\pm=E_0\\pm D</span>. The branches come closest at zero field with gap <span class=\"fl-inline\">2A</span>. At zero field the lower state <span class=\"fl-inline\">|{\\rm II}\\rangle=(|1\\rangle+|2\\rangle)/\\sqrt2</span> is even, and the upper state <span class=\"fl-inline\">|{\\rm I}\\rangle=(|1\\rangle-|2\\rangle)/\\sqrt2</span> is odd.</p><p><b>(b)</b> Choose <span class=\"fl-inline\">0&lt;2\\theta&lt;\\pi</span> with <span class=\"fl-inline\">\\cos2\\theta=b/D</span> and <span class=\"fl-inline\">\\sin2\\theta=A/D</span>. The upper and lower columns are <span class=\"fl-inline\">(\\cos\\theta,-\\sin\\theta)^T</span> and <span class=\"fl-inline\">(\\sin\\theta,\\cos\\theta)^T</span>. Their mixing rate is <span class=\"fl-inline\">|\\dot\\theta|=A|\\dot b|/(2D^2)</span>. To suppress branch transitions require <span class=\"fl-inline\">\\hbar|\\dot\\theta|\\ll2D</span>, equivalently</p><span class=\"fl-display\">\\hbar|\\langle-|\\dot H|+\\rangle|\\ll(E_+-E_-)^2.</span><p>Adiabatic evolution preserves the branch up to phase. For a fixed bias rate the condition is most demanding near zero bias.</p><p><b>(c)</b> For large positive <span class=\"fl-inline\">E</span>, <span class=\"fl-inline\">\\theta\\to0</span>. The lower branch approaches <span class=\"fl-inline\">|2\\rangle</span> with energy near <span class=\"fl-inline\">E_0-\\mu E</span> and aligned dipole. The upper approaches <span class=\"fl-inline\">|1\\rangle</span> with antialigned dipole. For a large negative field the localized states interchange. Equivalently the branch dipoles are <span class=\"fl-inline\">-\\partial E_\\pm/\\partial E=\\mp\\mu b/D</span>.</p><p><b>(d)</b> A fast ramp can populate both instantaneous branches. In the sudden limit the ket initially remains the zero-field parity state, with nearly equal probabilities in the two final localized states. The two energies then accumulate relative phase at <span class=\"fl-inline\">2D/\\hbar</span>, visible in a measurement mixing the branches. A ramp starting at zero bias requires its own initial conditions and does not automatically realize a full sweep from large negative to large positive bias.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Calculate both branches. Give the minimum gap. Assign the two initial parity states.</li><li><b>Part (b), 3 points.</b> Choose normalized instantaneous eigenvectors. Derive a gap-dependent rate test. Identify the most sensitive part of the ramp.</li><li><b>Part (c), 3 points.</b> Track the lower branch. Track the upper branch. Reverse the field and identify the dipoles.</li><li><b>Part (d), 3 points.</b> Explain the origin of transitions. Give the sudden-limit populations. Identify a possible beat measurement.</li></ul><h4>Alternative approach</h4><p>An instantaneous Bloch-vector calculation uses the effective vector <span class=\"fl-inline\">(-A,0,b)</span> and the same gap. Either eigenvector may be multiplied by an overall phase.</p><h4>Common errors</h4><p>Following the lower energy state keeps the branch label, not the zero-field parity. A large signed bias selects one end of the localized basis only for a sufficiently slow ramp.</p>"
 },
 "FRQ-20": {
  "page": 39,
  "why": "<p><b>(a)</b> The parity states <span class=\"fl-inline\">(|1\\rangle\\pm|2\\rangle)/\\sqrt2</span> have equal probabilities for the two orientations, so <span class=\"fl-inline\">\\langle\\hat p\\rangle=(\\mu-\\mu)/2=0</span>. The dipole operator maps one parity to the other with transition magnitude <span class=\"fl-inline\">\\mu</span>.</p><p><b>(b)</b> In an adiabatic beam the local potential is the Stark energy. Ignoring fringe regions,</p><span class=\"fl-display\">\\mathbf F_\\pm=-\\nabla\\!\\left(E_0\\pm\\sqrt{A^2+\\mu^2\\mathcal E^2}\\right).</span><p>A uniform field shifts the energies without a splitting force. A transverse gradient of <span class=\"fl-inline\">\\mathcal E^2</span> drives the two branches oppositely.</p><p><b>(c)</b> For a weak square interaction <span class=\"fl-inline\">T=L/v</span>. The peak-normalized line has area <span class=\"fl-inline\">2\\pi/T</span> in angular frequency and first zeros at <span class=\"fl-inline\">\\Delta=\\pm2\\pi/T</span>. Doubling <span class=\"fl-inline\">L</span> at fixed speed halves the width between zeros if coherence is maintained.</p><p><b>(d)</b> Send a velocity-selected beam through electrodes with adjustable uniform bias and gradient, then through a weak microwave cavity. Measure spectra for both signs of a weak bias. A vanishing zero-field slope with a visible transition tests the parity prediction. Reverse the gradient at fixed local field to test beam deflections, then compare linewidths for lengths <span class=\"fl-inline\">L</span> and <span class=\"fl-inline\">2L</span> at the same speed and low pulse area.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Resolve the parity states. Cancel their mean dipoles. Retain the transition element.</li><li><b>Part (b), 3 points.</b> Use both branch energies. Take the negative spatial gradient. Contrast uniform and graded regions.</li><li><b>Part (c), 3 points.</b> Relate length and time. Specify a width measure. Predict the doubling result.</li><li><b>Part (d), 3 points.</b> Test the permanent and transition dipoles. Control the transverse gradient. Compare coherent spectra at fixed velocity.</li></ul><h4>Alternative approach</h4><p>Measuring the half-maximum width also tests the inverse-length law when the same weak spatial envelope is scaled to the new length.</p><h4>Common errors</h4><p>Reversing every field component can leave the force unchanged because it preserves the squared field profile. Reverse the gradient of field magnitude to test the deflection.</p>"
 }
});
