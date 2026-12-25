Feynman.add('3-15', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 3,
  "why": "<p>In the isotropic model the uniform lowering operator commutes with exchange. Applying it to the aligned ground state produces the equal-amplitude one-reversal state. Its energy above the ground state is</p><span class=\"fl-display\">E(0)=2A[1-\\cos(0)]=0.</span><p>Exchange alone therefore gives no finite uniform-mode resonance gap. A field or anisotropy can introduce one.</p>",
  "other": {
   "A": "<p>The diagonal contribution <span class=\"fl-inline\">2A</span> is canceled by the two in-phase hopping terms at zero wave number.</p>",
   "B": "<p>The maximum <span class=\"fl-inline\">4A</span> occurs at the alternating pattern <span class=\"fl-inline\">kb=\\pi</span>.</p>",
   "C": "<p>This is the energy at the smallest positive wave number of a periodic ring. Periodicity also permits <span class=\"fl-inline\">k=0</span>.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>Start from a reversal at <span class=\"fl-inline\">n</span>. Short-time evolution <span class=\"fl-inline\">I-iH\\Delta t/\\hbar</span> gives</p><span class=\"fl-display\">C_{n\\pm1}(\\Delta t)\\simeq iA\\Delta t/\\hbar.</span><p>Only the off-diagonal hopping creates these new amplitudes. Removing a bond eliminates that direct step and reflects an incident packet at a completely severed infinite chain.</p>",
  "other": {
   "A": "<p>A diagonal term multiplies the occupied component by a phase and leaves initially empty sites empty.</p>",
   "C": "<p>A measurement can localize the state. It is absent from the exchange Hamiltonian that spreads the amplitudes.</p>",
   "D": "<p>A common shift generates only a common phase, which cancels from the site probabilities.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 4,
  "why": "<p>For <span class=\"fl-inline\">|kb|\\ll1</span>, the leading term is <span class=\"fl-inline\">E\\simeq Ab^2k^2</span>. Comparing with <span class=\"fl-inline\">\\hbar^2 k^2/(2m_{\\rm eff})</span> gives</p><span class=\"fl-display\">m_{\\rm eff}=\\frac{\\hbar^2}{2Ab^2}.</span><p>The group velocity is <span class=\"fl-inline\">2Ab^2k/\\hbar</span>, so increasing the mass lowers the speed at fixed small <span class=\"fl-inline\">k</span>.</p>",
  "other": {
   "A": "<p>Differentiating <span class=\"fl-inline\">\\cos(kb)</span> twice with respect to <span class=\"fl-inline\">k</span> contributes two powers of <span class=\"fl-inline\">b</span> in the numerator.</p>",
   "B": "<p>The number of sites changes the sampling of <span class=\"fl-inline\">k</span> on a ring. It does not set the curvature of the underlying dispersion.</p>",
   "C": "<p>A constant offset disappears under differentiation with respect to <span class=\"fl-inline\">k</span>.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>Counting the active bonds gives four when the two reversals are well separated. At contact the shared pair has equal spins, so <span class=\"fl-inline\">1-P</span> annihilates it. Only two outer bonds remain active. Even infrequent encounters can leave a measurable scattering phase in the outgoing wave packets.</p>",
  "other": {
   "A": "<p>The boundary around the whole ring is unchanged. The exceptional equation is local to the pair.</p>",
   "C": "<p>Ordered site coordinates avoid double counting. Exchange symmetry is still required at contact.</p>",
   "D": "<p>Each outer bond still connects a reversed spin to an aligned neighbor and can move a reversal outward.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 5,
  "why": "<p>For <span class=\"fl-inline\">m&lt;n</span> let <span class=\"fl-inline\">z_j=e^{ik_j b}</span>. The two possible assignments give</p><span class=\"fl-display\">a_{mn}=A_{12}z_1^mz_2^n+A_{21}z_2^mz_1^n.</span><p>Both have the same separated energy. The contact equation fixes their relative amplitude. Exchange symmetry then extends the result to the other coordinate region without forcing the two coefficients here to be identical.</p>",
  "other": {
   "A": "<p>A lone product solves the separated recurrence but generally fails the shared-bond equation.</p>",
   "B": "<p>Spin reversals are not an antisymmetric pair of spinless fermions. The shared bond can give a momentum-dependent scattering phase.</p>",
   "D": "<p>Extending the ordered-region amplitude symmetrically does not force equal coefficients inside that region.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 5,
  "why": "<p>Each one-particle eigenvalue contributes once per occupation. For occupations <span class=\"fl-inline\">n_\\alpha</span> the leading energy is</p><span class=\"fl-display\">E\\simeq\\sum_\\alpha n_\\alpha\\epsilon_\\alpha.</span><p>Exchange symmetry still constrains the allowed states. A spectral shift that depends on which second orbital is occupied can reveal residual pair interactions.</p>",
  "other": {
   "B": "<p>Orbital labels describe occupied states. Swapping identical particle labels still imposes the same symmetry.</p>",
   "C": "<p>An effective operator can include averaged interactions while omitting residual correlations that have nonzero matrix elements.</p>",
   "D": "<p>Transferring a particle between orbitals with different energies changes the sum by their energy difference.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 6,
  "why": "<p>Inserting the same orbital in both slots gives</p><span class=\"fl-display\">\\phi(1)\\phi(2)-\\phi(2)\\phi(1)=0.</span><p>No normalization can turn the zero vector into a state. Two spin-half electrons can share a spatial orbital because their spin singlet <span class=\"fl-inline\">(|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle)/\\sqrt2</span> supplies antisymmetry.</p>",
  "other": {
   "B": "<p>The exclusion persists when the interaction is set to zero.</p>",
   "C": "<p>The product of two copies of one orbital is symmetric because the two scalar factors commute.</p>",
   "D": "<p>Antisymmetrization cancels identically for any orbital energy, including zero.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 6,
  "why": "<p>The site ratio is <span class=\"fl-inline\">e^{ikb}</span>. Periodicity gives <span class=\"fl-inline\">e^{i6kb}=1</span> and hence <span class=\"fl-inline\">kb=2\\pi s/6</span>. Cutting a single bond gives an open chain with nodes beyond its ends. The grid becomes <span class=\"fl-inline\">kb=j\\pi/7</span> for <span class=\"fl-inline\">j=1,\\ldots,6</span>, resolving the ring's opposite-wave degeneracies.</p>",
  "other": {
   "A": "<p>Those nodes give the standing waves of an open six-site chain.</p>",
   "B": "<p>Fermion statistics constrain how the orbitals are filled after solving the one-particle problem.</p>",
   "D": "<p>Shifting the same site energy everywhere shifts every eigenvalue equally and leaves the boundary condition unchanged.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 7,
  "why": "<p>For <span class=\"fl-inline\">s=0,\\pm1,\\pm2,3</span> the distinct cosines are <span class=\"fl-inline\">1,1/2,-1/2,-1</span>. Hence the increasing energies for hopping <span class=\"fl-inline\">-A</span> with <span class=\"fl-inline\">A&gt;0</span> have spatial multiplicities</p><span class=\"fl-display\">1+2+2+1=6.</span><p>The opposite traveling modes in each pair remain degenerate under a real, translation-invariant change in hopping that preserves <span class=\"fl-inline\">E(k)=E(-k)</span>.</p>",
  "other": {
   "A": "<p>Both extreme energies correspond to self-inverse wave numbers and are nondegenerate.</p>",
   "B": "<p>The alternating mode <span class=\"fl-inline\">s=3</span> is identical to <span class=\"fl-inline\">s=-3</span> modulo six. The pair at <span class=\"fl-inline\">s=\\pm2</span> is distinct.</p>",
   "C": "<p>The uniform state occurs once at a band edge. Both interior levels require two independent modes.</p>"
  }
 },
 "MCQ-10": {
  "answer": "B",
  "page": 7,
  "why": "<p>Each spatial orbital holds two opposite spins. For positive <span class=\"fl-inline\">A</span> the six electrons fill the nondegenerate bottom level and the first doublet, giving</p><span class=\"fl-display\">E_\\pi=2(E_0-2A)+4(E_0-A)</span><span class=\"fl-display\">=6E_0-8A.</span><p>The next spatial doublet lies <span class=\"fl-inline\">2A</span> above the occupied pair. Interaction shifts or optical selection rules can change the observed absorption onset.</p>",
  "other": {
   "A": "<p>This promotes three electrons into higher spatial levels while lower spin states remain available.</p>",
   "C": "<p>The <span class=\"fl-inline\">s=0</span> spatial orbital supplies only two different spin states.</p>",
   "D": "<p>These are the highest three orbitals for the stated negative hopping.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 7,
  "why": "<p>A single-parameter model predicts rigid ratios among several gaps. Failure of those ratios diagnoses missing physics rather than a freedom to redefine one parameter for every line. Deeper check: Name data needed to distinguish bond alternation from a uniform shift in <i>E<sub>0</sub></i>.</p>",
  "other": {
   "A": "<p>The absolute wording in \"Energy differences may use independently chosen units for different lines of the same molecule, so every fitted transfer is equally valid\" overreaches: the limited one-parameter molecular Hamiltonian changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"The equal-bond independent-electron model omits correlation, other orbitals, geometry changes, and vibronic effects.\"</p>",
   "C": "<p>For \"The cosine function has no definite numerical values,\" the named mechanism is absent from the limited one-parameter molecular Hamiltonian or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"The equal-bond independent-electron model omits correlation, other orbitals, geometry changes, and vibronic effects.\"</p>",
   "D": "<p>For \"Each electron has a legally different Planck constant,\" the named mechanism is absent from the limited one-parameter molecular Hamiltonian or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"The equal-bond independent-electron model omits correlation, other orbitals, geometry changes, and vibronic effects.\"</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 8,
  "why": "<p>A linear combination (sin(kbn)) automatically vanishes at <i>n=0</i>; requiring it to vanish at <i>n=N+1</i> gives the allowed discrete values. Deeper check: Prove orthogonality for two different sine indices.</p>",
  "other": {
   "A": "<p>For \"The amplitude and its derivative are periodic after <i>N</i> sites, so cutting the chain would leave its ring boundary condition unchanged,\" the named mechanism is absent from the open-chain endpoint conditions or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"The amplitudes vanish at fictitious sites just outside both ends.\"</p>",
   "B": "<p>The absolute wording in \"Every physical site must have zero amplitude\" overreaches: the open-chain endpoint conditions changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"The amplitudes vanish at fictitious sites just outside both ends.\"</p>",
   "D": "<p>For \"The first and last sites are identified as one site,\" the named mechanism is absent from the open-chain endpoint conditions or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"The amplitudes vanish at fictitious sites just outside both ends.\"</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 8,
  "why": "<p>The open-chain spacing scales roughly as (1/(N+1)). The cosine band is sampled more densely, so nearby occupied and empty frontier levels approach one another, though finite chains retain a nonzero gap. Deeper check: Connect the gap change to the absorption wavelength.</p>",
  "other": {
   "A": "<p>The absolute wording in \"The frontier gap must grow linearly with site number because adding orbitals supposedly forces every allowed wave number farther apart\" overreaches: open-chain level spacing and coherent conjugation changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"The gap decreases because allowed wave numbers become more closely spaced.\"</p>",
   "B": "<p>The absolute wording in \"The gap is exactly <i>2A</i> for every length and filling\" overreaches: open-chain level spacing and coherent conjugation changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"The gap decreases because allowed wave numbers become more closely spaced.\"</p>",
   "C": "<p>For \"The gap vanishes immediately once a fifth site is added,\" the named mechanism is absent from open-chain level spacing and coherent conjugation or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"The gap decreases because allowed wave numbers become more closely spaced.\"</p>"
  }
 },
 "MCQ-14": {
  "answer": "B",
  "page": 9,
  "why": "<p>Closure is an occupation-and-gap statement. It often enhances stability, but neither removes residual forces nor fixes the arbitrary zero of energy. Deeper check: Give one atomic or molecular measurement sensitive to an open shell.</p>",
  "other": {
   "A": "<p>The absolute wording in \"Every interaction between particles is exactly absent, including residual correlations, solely because the occupied one-particle group is filled\" overreaches: the filled-level-plus-gap definition of shell closure changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"All states in a group are filled and the next available state lies across an energy gap.\"</p>",
   "C": "<p>The claim \"All particles occupy one identical fermion state\" assigns the wrong exchange rule. The filled-level-plus-gap definition of shell closure changes the dynamics or occupation pattern, not the Bose or Fermi symmetry; that is why the result is \"All states in a group are filled and the next available state lies across an energy gap.\"</p>",
   "D": "<p>The absolute wording in \"The absolute total energy is necessarily zero\" overreaches: the filled-level-plus-gap definition of shell closure changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"All states in a group are filled and the next available state lies across an energy gap.\"</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 9,
  "why": "<p>A term coupling orbital and spin angular momenta depends on their relative alignment, so different <i>j</i> values shift unequally. That rearrangement is essential, not a harmless energy-origin change. Deeper check: Explain how (2j+1) affects the count between closures.</p>",
  "other": {
   "A": "<p>The claim \"It turns protons and neutrons into classical distinguishable beads whose shell order is set by trajectories rather than angular-momentum coupling\" assigns the wrong exchange rule. Spin-orbit reordering in the nuclear mean field changes the dynamics or occupation pattern, not the Bose or Fermi symmetry; that is why the result is \"It strongly splits and reorders levels, enabling the observed sequence of major shell closures.\"</p>",
   "B": "<p>For \"It removes the need for antisymmetry,\" the named mechanism is absent from spin-orbit reordering in the nuclear mean field or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"It strongly splits and reorders levels, enabling the observed sequence of major shell closures.\"</p>",
   "C": "<p>The absolute wording in \"It changes every level by one identical constant only\" overreaches: spin-orbit reordering in the nuclear mean field changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"It strongly splits and reorders levels, enabling the observed sequence of major shell closures.\"</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 10,
  "why": "<p>Angular momentum <i>j</i> has <i>m=-j,...,j</i>, giving <i>2j+1=6</i> complete substates. Pauli filling permits one identical nucleon in each. Deeper check: State when an isospin formulation changes the bookkeeping but not the total dimension.</p>",
  "other": {
   "A": "<p>Substituting the candidate \"Five, because the numerator of <i>5/2</i> is five and the magnetic substates at both projection endpoints are omitted\" into the equation or state count in the (2j+1) degeneracy rule fails its stated check. Direct evaluation gives \"Six, one for each magnetic substate.\"</p>",
   "B": "<p>The absolute wording in \"Two, because every particle has spin one-half\" overreaches: the (2j+1) degeneracy rule changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"Six, one for each magnetic substate.\"</p>",
   "D": "<p>The claim \"Twelve, without distinguishing proton and neutron species\" assigns the wrong exchange rule. The (2j+1) degeneracy rule changes the dynamics or occupation pattern, not the Bose or Fermi symmetry; that is why the result is \"Six, one for each magnetic substate.\"</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 10,
  "why": "<p>Pair-dependent splittings carry information beyond <i>Σ<sub>i</sub> ε<sub>i</sub></i>. Common constants and basis conventions do not change relative spectra and therefore cannot diagnose interaction. Deeper check: Infer the coupling magnitude from a simple two-level avoided crossing.</p>",
  "other": {
   "B": "<p>The option \"Every level shifts by the same chosen zero of energy\" confuses an energy reference with an observable difference. A common shift cancels from transition energies under occupation-dependent residual interaction, whereas the stated result is \"The energy correction depends on which pair of orbitals is occupied and cannot be absorbed into fixed one-particle energies.\"</p>",
   "C": "<p>For \"A ring wave acquires an equivalent global phase,\" the named mechanism is absent from occupation-dependent residual interaction or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"The energy correction depends on which pair of orbitals is occupied and cannot be absorbed into fixed one-particle energies.\"</p>",
   "D": "<p>The mechanism \"The notation for particle labels is permuted\" replaces a coherent state description by a classical label or path. Under occupation-dependent residual interaction, amplitudes propagate and the valid conclusion is \"The energy correction depends on which pair of orbitals is occupied and cannot be absorbed into fixed one-particle energies.\"</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 11,
  "why": "<p>The time evolution gains one common phase <span class=\"fl-inline\">e^{-iCt/\\hbar}</span>, which cancels from probabilities. Energy differences subtract the same constant. Deeper check: Distinguish a uniform site-energy shift from a single-site substitution in a ring.</p>",
  "other": {
   "A": "<p>The option \"All transition frequencies increase by <i>C/</i>ℏ\" confuses an energy reference with an observable difference. A common shift cancels from transition energies under energy differences and identity shifts, whereas the stated result is \"Transition energies and dynamics are unchanged; only an overall phase and absolute energy reference shift.\"</p>",
   "C": "<p>The claim \"Fermionic occupations become bosonic\" assigns the wrong exchange rule. Energy differences and identity shifts changes the dynamics or occupation pattern, not the Bose or Fermi symmetry; that is why the result is \"Transition energies and dynamics are unchanged; only an overall phase and absolute energy reference shift.\"</p>",
   "D": "<p>For \"The number of orbitals changes,\" the named mechanism is absent from energy differences and identity shifts or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"Transition energies and dynamics are unchanged; only an overall phase and absolute energy reference shift.\"</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 11,
  "why": "<p>Degeneracy means the Hamiltonian is proportional to the identity inside that subspace. A unitary basis change preserves dimension, energy, and all predictions when observables are transformed consistently. Deeper check: Explain why basis freedom is not experimental indeterminacy.</p>",
  "other": {
   "A": "<p>For \"Only the complex traveling waves are physical,\" the named mechanism is absent from unitary freedom inside a degenerate subspace or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"Any orthonormal linear combinations, including real standing waves, span the same energy eigenspace.\"</p>",
   "C": "<p>For \"Choosing real combinations creates two extra orbitals,\" the named mechanism is absent from unitary freedom inside a degenerate subspace or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"Any orthonormal linear combinations, including real standing waves, span the same energy eigenspace.\"</p>",
   "D": "<p>The claim \"The particles become distinguishable by assigning clockwise labels\" assigns the wrong exchange rule. Unitary freedom inside a degenerate subspace changes the dynamics or occupation pattern, not the Bose or Fermi symmetry; that is why the result is \"Any orthonormal linear combinations, including real standing waves, span the same energy eigenspace.\"</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 12,
  "why": "<p>A node is a property of one state amplitude. It suppresses the probability density at that location but does not by itself describe a classical path or invalidate normalization elsewhere. Deeper check: Name a limitation of predicting full chemical reactivity from one frontier orbital.</p>",
  "other": {
   "B": "<p>The absolute wording in \"The particle must classically bounce from that site on every trial\" overreaches: the operational meaning of orbital amplitude and nodes changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"The wavefunction amplitude is zero there, with a phase sign change possible across the node.\"</p>",
   "C": "<p>The option \"The total orbital has zero norm\" confuses a local amplitude statement with normalization of the whole state. Under the operational meaning of orbital amplitude and nodes, a node suppresses only the named local contribution, giving \"The wavefunction amplitude is zero there, with a phase sign change possible across the node.\"</p>",
   "D": "<p>The absolute wording in \"Every other orbital also vanishes there\" overreaches: the operational meaning of orbital amplitude and nodes changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"The wavefunction amplitude is zero there, with a phase sign change possible across the node.\"</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 12,
  "why": "<p>The many-body spin system supports normal modes that can be counted and scattered as excitations. Their parameters depend on the medium, distinguishing quasiparticles from elementary particles. Deeper check: Compare a magnon's effective mass in two regions of an inhomogeneous magnet.</p>",
  "other": {
   "B": "<p>For \"It is an elementary point particle permanently stored inside each atom,\" the named mechanism is absent from the collective and medium-dependent nature of a quasiparticle or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"A collective many-spin excitation propagates with a particle-like energy and momentum relation.\"</p>",
   "C": "<p>The mechanism \"It exists only after a detector assigns a classical trajectory\" replaces a coherent state description by a classical label or path. Under the collective and medium-dependent nature of a quasiparticle, amplitudes propagate and the valid conclusion is \"A collective many-spin excitation propagates with a particle-like energy and momentum relation.\"</p>",
   "D": "<p>For \"It violates conservation of angular momentum,\" the named mechanism is absent from the collective and medium-dependent nature of a quasiparticle or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"A collective many-spin excitation propagates with a particle-like energy and momentum relation.\"</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 13,
  "why": "<p>The parabolic approximation and cosine agree near zero. Large wave number data reveal periodicity, flattening, and the <i>4A</i> band width that distinguish the lattice model. Deeper check: Design a momentum range that could falsify nearest-neighbor exchange.</p>",
  "other": {
   "A": "<p>Substituting the candidate \"Only a single <i>k=0</i> measurement\" into the equation or state count in the distinction between cosine dispersion and its quadratic limit fails its stated check. Direct evaluation gives \"Measurements extending toward the Brillouin-zone edge and showing band flattening and finite width.\"</p>",
   "C": "<p>For \"A measurement of the arbitrary energy origin,\" the named mechanism is absent from the distinction between cosine dispersion and its quadratic limit or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"Measurements extending toward the Brillouin-zone edge and showing band flattening and finite width.\"</p>",
   "D": "<p>For \"Counting atoms without resolving momentum or energy,\" the named mechanism is absent from the distinction between cosine dispersion and its quadratic limit or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"Measurements extending toward the Brillouin-zone edge and showing band flattening and finite width.\"</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 13,
  "why": "<p>A gap raises the energy cost of changing occupation across the closure. It supports comparative stability but does not suppress every excitation or make the approximation exact. Deeper check: Separate a mean-field gap signature from an even-odd pairing signature in hypothetical data.</p>",
  "other": {
   "A": "<p>For \"An exactly infinite binding energy,\" the named mechanism is absent from the comparative prediction of a shell gap or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"Extra stability against low-energy particle rearrangement or removal relative to nearby occupations.\"</p>",
   "B": "<p>For \"No excited states of any kind,\" the named mechanism is absent from the comparative prediction of a shell gap or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"Extra stability against low-energy particle rearrangement or removal relative to nearby occupations.\"</p>",
   "D": "<p>The absolute wording in \"The disappearance of all collective motion\" overreaches: the comparative prediction of a shell gap changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"Extra stability against low-energy particle rearrangement or removal relative to nearby occupations.\"</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 14,
  "why": "<p>Within each species the Pauli principle limits occupancy. Treating the species separately prevents incorrectly making them compete for one identical set of complete states, while isospin can organize the relation more abstractly. Deeper check: Explain where Coulomb forces break exact isospin symmetry.</p>",
  "other": {
   "A": "<p>The mechanism \"They are classical particles with no antisymmetry within each species\" replaces a coherent state description by a classical label or path. Under species-resolved shell occupation, amplitudes propagate and the valid conclusion is \"They are different charge states with separate occupation numbers and generally different effective potentials.\"</p>",
   "B": "<p>For \"A <i>j</i> level has no magnetic substates for neutrons,\" the named mechanism is absent from species-resolved shell occupation or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"They are different charge states with separate occupation numbers and generally different effective potentials.\"</p>",
   "D": "<p>For \"Each proton occupies the identical complete state as a neutron by necessity,\" the named mechanism is absent from species-resolved shell occupation or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"They are different charge states with separate occupation numbers and generally different effective potentials.\"</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 14,
  "why": "<p>A useful approximation makes linked predictions and exposes structured failures. Orbitals can remain an efficient basis even when exact eigenstates mix several configurations. Deeper check: State a criterion for when configuration expansion becomes impractically large.</p>",
  "other": {
   "A": "<p>The absolute wording in \"Declare all interactions unreal because the first spectrum looks plausible\" overreaches: the approximation as a tested reference representation changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"Treat it as a reference basis, test its spectra and occupations, and organize residual discrepancies.\"</p>",
   "B": "<p>The absolute wording in \"Reject every orbital concept before comparing with data\" overreaches: the approximation as a tested reference representation changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"Treat it as a reference basis, test its spectra and occupations, and organize residual discrepancies.\"</p>",
   "C": "<p>The absolute wording in \"Adjust a different arbitrary parameter for every observation without prediction\" overreaches: the approximation as a tested reference representation changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"Treat it as a reference basis, test its spectra and occupations, and organize residual discrepancies.\"</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 15,
  "why": "<p>The modified dispersion is <i>E(k)=Δ+2A(1-cos kb)</i>. Setting <i>k=0</i> leaves the gap, which is precisely the energetic cost of rotating away from the preferred axis. Deeper check: Relate the gap to the frequency threshold of a magnetic-resonance measurement.</p>",
  "other": {
   "B": "<p>The absolute wording in \"It remains exactly zero for every anisotropic magnet\" overreaches: the one-magnon dispersion and rotational symmetry changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"<i>Δ</i>, because the anisotropy removes the zero-cost global rotation.\"</p>",
   "C": "<p>Substituting the candidate \"It becomes <i>4A+Δ</i>, as though the zero-momentum state moved from the band minimum to its exchange maximum\" into the equation or state count in the one-magnon dispersion and rotational symmetry fails its stated check. Direct evaluation gives \"<i>Δ</i>, because the anisotropy removes the zero-cost global rotation.\"</p>",
   "D": "<p>For \"It becomes negative because anisotropy reverses time,\" the named mechanism is absent from the one-magnon dispersion and rotational symmetry or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"<i>Δ</i>, because the anisotropy removes the zero-cost global rotation.\"</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 15,
  "why": "<p>The exchange-to-hopping map is local. Removing one exchange bond deletes its corresponding off-diagonal matrix element and changes nearby diagonal bookkeeping, producing reflection and altered eigenmodes. Deeper check: Sketch the qualitative scattering of a long-wavelength packet at the broken bond.</p>",
  "other": {
   "B": "<p>The absolute wording in \"Every hopping matrix element everywhere vanishes\" overreaches: the discrete hopping equation changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"The Hamiltonian no longer couples <i>|x<sub>0</sub></i>⟩ directly to <i>|x<sub>1</sub></i>⟩ across that bond.\"</p>",
   "C": "<p>For \"Only the diagonal energy at a distant site changes,\" the named mechanism is absent from the discrete hopping equation or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"The Hamiltonian no longer couples <i>|x<sub>0</sub></i>⟩ directly to <i>|x<sub>1</sub></i>⟩ across that bond.\"</p>",
   "D": "<p>The option \"The defect forces a magnon to cross with unit probability\" confuses a local amplitude statement with normalization of the whole state. Under the discrete hopping equation, a node suppresses only the named local contribution, giving \"The Hamiltonian no longer couples <i>|x<sub>0</sub></i>⟩ directly to <i>|x<sub>1</sub></i>⟩ across that bond.\"</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 16,
  "why": "<p>Because <i>m<sub>eff</sub> ∝ 1/A</i>, a steeper band corresponds to a lighter quasiparticle. No change of energy origin can alter that curvature. Deeper check: Connect the mass change to the small-<i>k</i> group velocity at fixed <i>k</i>.</p>",
  "other": {
   "A": "<p>For \"It doubles,\" the named mechanism is absent from the curvature relation for effective mass or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"It is halved.\"</p>",
   "B": "<p>The absolute wording in \"It is unchanged because mass is never an effective parameter\" overreaches: the curvature relation for effective mass changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"It is halved.\"</p>",
   "D": "<p>The absolute wording in \"It becomes zero at every finite <i>A</i>\" overreaches: the curvature relation for effective mass changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"It is halved.\"</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 16,
  "why": "<p>Dilution suppresses encounters but does not change symmetry. The separated equation occupies most of configuration space, making additive energies and weak scattering an accurate leading description. Deeper check: Describe one observation that would still reveal a rare contact interaction.</p>",
  "other": {
   "A": "<p>The claim \"Their exchange statistics disappear\" assigns the wrong exchange rule. The special adjacency equation for two magnons changes the dynamics or occupation pattern, not the Bose or Fermi symmetry; that is why the result is \"Their wavefunction samples the adjacency region less often, so contact corrections contribute less.\"</p>",
   "B": "<p>For \"The lattice spacing becomes exactly zero,\" the named mechanism is absent from the special adjacency equation for two magnons or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"Their wavefunction samples the adjacency region less often, so contact corrections contribute less.\"</p>",
   "C": "<p>The mechanism \"Each magnon acquires a permanent particle label\" replaces a coherent state description by a classical label or path. Under the special adjacency equation for two magnons, amplitudes propagate and the valid conclusion is \"Their wavefunction samples the adjacency region less often, so contact corrections contribute less.\"</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 17,
  "why": "<p>The independent bosonic Fock state is allowed; the hard-core and adjacency constraints affect its exact eigenstate content rather than converting magnons into fermions. Deeper check: Explain why the exact contact-compatible eigenstate need not be the naive equal-weight product.</p>",
  "other": {
   "B": "<p>The claim \"Yes; Pauli exclusion forbids it\" assigns the wrong exchange rule. Bosonic exchange symmetry plus the two-magnon contact boundary changes the dynamics or occupation pattern, not the Bose or Fermi symmetry; that is why the result is \"No. Bosonic exchange symmetry allows repeated momentum-mode occupation, although the exact interacting state must still satisfy the contact equation.\"</p>",
   "C": "<p>The mechanism \"Yes; one excitation must acquire a permanent label and a different momentum\" replaces a coherent state description by a classical label or path. Under bosonic exchange symmetry plus the two-magnon contact boundary, amplitudes propagate and the valid conclusion is \"No. Bosonic exchange symmetry allows repeated momentum-mode occupation, although the exact interacting state must still satisfy the contact equation.\"</p>",
   "D": "<p>The assertion \"No state can be discussed until energy conservation is abandoned\" invokes a prohibition that the Hamiltonian does not contain. Applying bosonic exchange symmetry plus the two-magnon contact boundary conserves the appropriate quantity and yields \"No. Bosonic exchange symmetry allows repeated momentum-mode occupation, although the exact interacting state must still satisfy the contact equation.\"</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 17,
  "why": "<p>A residual interaction has matrix elements between occupation configurations. It can shift different configurations unequally and create superpositions, while the independent basis may remain a useful reference. Deeper check: Give a spectroscopic pattern that would identify pair-dependent residual energy.</p>",
  "other": {
   "A": "<p>For \"Permutation symmetry is abolished,\" the named mechanism is absent from the sum-Hamiltonian approximation and its residual term or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"Configurations with the same independent-particle energy can split or mix according to their correlations.\"</p>",
   "C": "<p>The absolute wording in \"Every one-particle orbital ceases to be a useful basis automatically\" overreaches: the sum-Hamiltonian approximation and its residual term changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"Configurations with the same independent-particle energy can split or mix according to their correlations.\"</p>",
   "D": "<p>The absolute wording in \"All spectra shift by one identical unobservable constant only\" overreaches: the sum-Hamiltonian approximation and its residual term changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"Configurations with the same independent-particle energy can split or mix according to their correlations.\"</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 18,
  "why": "<p>Antisymmetry concerns complete one-electron labels. The spatial factor may match when the spin factor forms the appropriate antisymmetric combination. Deeper check: Write the spin singlet associated with a shared spatial orbital.</p>",
  "other": {
   "A": "<p>The claim \"Electrons cease to be fermions inside molecules\" assigns the wrong exchange rule. Antisymmetry of complete spin-orbitals changes the dynamics or occupation pattern, not the Bose or Fermi symmetry; that is why the result is \"Their opposite spin states make the complete spin-orbitals different, so the total state can still be antisymmetric.\"</p>",
   "B": "<p>For \"The spatial orbital secretly becomes two different positions,\" the named mechanism is absent from antisymmetry of complete spin-orbitals or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"Their opposite spin states make the complete spin-orbitals different, so the total state can still be antisymmetric.\"</p>",
   "D": "<p>The claim \"Pauli exclusion applies only when no Hamiltonian is present\" assigns the wrong exchange rule. Antisymmetry of complete spin-orbitals changes the dynamics or occupation pattern, not the Bose or Fermi symmetry; that is why the result is \"Their opposite spin states make the complete spin-orbitals different, so the total state can still be antisymmetric.\"</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 18,
  "why": "<p>Fictitious nodes at sites <i>0</i> and <i>7</i> select sine modes. Cutting one bond changes the topology and boundary condition even if all remaining transfers are equal. Deeper check: Compare the degeneracies before and after cutting the ring.</p>",
  "other": {
   "A": "<p>Substituting the candidate \"<i>kb=2π s/6</i> remains mandatory\" into the equation or state count in boundary-condition quantization fails its stated check. Direct evaluation gives \"<i>kb=π s/7</i> for <i>s=1,...,6</i>.\"</p>",
   "B": "<p>Substituting the candidate \"Only <i>k=0</i> is permitted\" into the equation or state count in boundary-condition quantization fails its stated check. Direct evaluation gives \"<i>kb=π s/7</i> for <i>s=1,...,6</i>.\"</p>",
   "C": "<p>The absolute wording in \"Every real <i>k</i> is a normalizable bound orbital\" overreaches: boundary-condition quantization changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"<i>kb=π s/7</i> for <i>s=1,...,6</i>.\"</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 19,
  "why": "<p>The original degeneracy was protected by ring symmetry. A local perturbation has a nontrivial matrix inside the pair and ordinarily selects and separates new linear combinations. Deeper check: Identify a symmetry that could preserve a degeneracy after a different perturbation.</p>",
  "other": {
   "A": "<p>The absolute wording in \"It must remain degenerate because cosine values never change\" overreaches: the six-state ring spectrum and symmetry degeneracy changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"It splits into combinations with different amplitude at the perturbed site.\"</p>",
   "B": "<p>For \"Both states disappear from the Hilbert space,\" the named mechanism is absent from the six-state ring spectrum and symmetry degeneracy or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"It splits into combinations with different amplitude at the perturbed site.\"</p>",
   "D": "<p>For \"The pair becomes fourfold degenerate,\" the named mechanism is absent from the six-state ring spectrum and symmetry degeneracy or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"It splits into combinations with different amplitude at the perturbed site.\"</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 19,
  "why": "<p>The occupied <i>s=1</i> energy is <i>E<sub>0</sub>-A</i>; the destination <i>s=2</i> energy is <i>E<sub>0</sub>+A</i>. Their difference is <i>2A</i>, independent of the energy origin. Deeper check: Discuss why an observed optical line may differ from this bare gap.</p>",
  "other": {
   "B": "<p>For \"Zero because the states are both twofold degenerate,\" the named mechanism is absent from Aufbau filling of the benzene ring spectrum or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"<i>2A</i>.\"</p>",
   "C": "<p>Substituting the candidate \"<i>6E<sub>0</sub>-8A</i>, the entire ground energy\" into the equation or state count in Aufbau filling of the benzene ring spectrum fails its stated check. Direct evaluation gives \"<i>2A</i>.\"</p>",
   "D": "<p>Substituting the candidate \"<i>4A</i>, the full band width regardless of endpoints\" into the equation or state count in Aufbau filling of the benzene ring spectrum fails its stated check. Direct evaluation gives \"<i>2A</i>.\"</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 19,
  "why": "<p>Changing matrix elements changes the eigenvalue problem while preserving its dimension and fermionic filling. Reduced symmetry removes some degeneracies and modifies gaps. Deeper check: Name data needed to distinguish bond alternation from a uniform shift in <i>E<sub>0</sub></i>.</p>",
  "other": {
   "A": "<p>The absolute wording in \"All eigenstates remain exactly the same by definition\" overreaches: the limited one-parameter molecular Hamiltonian changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"Previously symmetry-related levels can shift or split and the frontier gap can change.\"</p>",
   "B": "<p>The claim \"Electron statistics switches from Fermi to Bose\" assigns the wrong exchange rule. The limited one-parameter molecular hamiltonian changes the dynamics or occupation pattern, not the Bose or Fermi symmetry; that is why the result is \"Previously symmetry-related levels can shift or split and the frontier gap can change.\"</p>",
   "C": "<p>For \"The number of spatial orbitals doubles without adding sites,\" the named mechanism is absent from the limited one-parameter molecular Hamiltonian or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"Previously symmetry-related levels can shift or split and the frontier gap can change.\"</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 20,
  "why": "<p>The Hilbert-space dimension is the number of physical sites, so exactly nine orthogonal sine modes occur. Larger integer indices repeat or change sign rather than add states. Deeper check: Prove orthogonality for two different sine indices.</p>",
  "other": {
   "A": "<p>Substituting the candidate \"<i>s=0</i> only\" into the equation or state count in the open-chain endpoint conditions fails its stated check. Direct evaluation gives \"<i>s=1,2,...,9</i> with <i>kb=π s/10</i>.\"</p>",
   "C": "<p>For \"Ten distinct indices because there are ten fictitious intervals,\" the named mechanism is absent from the open-chain endpoint conditions or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"<i>s=1,2,...,9</i> with <i>kb=π s/10</i>.\"</p>",
   "D": "<p>The absolute wording in \"All integer <i>s</i> correspond to different physical orbitals\" overreaches: the open-chain endpoint conditions changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"<i>s=1,2,...,9</i> with <i>kb=π s/10</i>.\"</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 20,
  "why": "<p>Coherence requires orbital overlap across each link. Breaking one link changes the boundary problem from one long chain to shorter pieces with wider level spacing. Deeper check: Connect the gap change to the absorption wavelength.</p>",
  "other": {
   "B": "<p>For \"It makes a longer single coherent box,\" the named mechanism is absent from open-chain level spacing and coherent conjugation or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"It divides the effective conjugation into shorter segments, increasing their characteristic gaps relative to the uninterrupted chain.\"</p>",
   "C": "<p>For \"It has no effect because only the number of atoms matters,\" the named mechanism is absent from open-chain level spacing and coherent conjugation or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"It divides the effective conjugation into shorter segments, increasing their characteristic gaps relative to the uninterrupted chain.\"</p>",
   "D": "<p>For \"It guarantees metallic conduction at zero temperature,\" the named mechanism is absent from open-chain level spacing and coherent conjugation or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"It divides the effective conjugation into shorter segments, increasing their characteristic gaps relative to the uninterrupted chain.\"</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 21,
  "why": "<p>A shell label may persist, but its occupation is no longer complete. Low-energy ways of arranging holes create new moments, transitions, and correlation effects. Deeper check: Give one atomic or molecular measurement sensitive to an open shell.</p>",
  "other": {
   "A": "<p>The claim \"The remaining particles become distinguishable\" assigns the wrong exchange rule. The filled-level-plus-gap definition of shell closure changes the dynamics or occupation pattern, not the Bose or Fermi symmetry; that is why the result is \"Holes and accessible rearrangements appear in the formerly filled group, often increasing reactivity or response.\"</p>",
   "C": "<p>For \"The one-particle spectrum must vanish,\" the named mechanism is absent from the filled-level-plus-gap definition of shell closure or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"Holes and accessible rearrangements appear in the formerly filled group, often increasing reactivity or response.\"</p>",
   "D": "<p>For \"The system is still closed by the same occupation count,\" the named mechanism is absent from the filled-level-plus-gap definition of shell closure or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"Holes and accessible rearrangements appear in the formerly filled group, often increasing reactivity or response.\"</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 21,
  "why": "<p>Without the differential splitting, the occupancy sequence changes. Comparing the resulting closures with separation-energy evidence is a direct diagnostic of the term. Deeper check: Explain how (2j+1) affects the count between closures.</p>",
  "other": {
   "A": "<p>The absolute wording in \"All shell closures remain exactly fixed by mathematics\" overreaches: spin-orbit reordering in the nuclear mean field changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"Several predicted level orderings and magic-number gaps will disagree with nuclear data.\"</p>",
   "B": "<p>For \"Nuclear binding becomes independent of particle number,\" the named mechanism is absent from spin-orbit reordering in the nuclear mean field or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"Several predicted level orderings and magic-number gaps will disagree with nuclear data.\"</p>",
   "D": "<p>The absolute wording in \"The degeneracy of every state becomes one\" overreaches: spin-orbit reordering in the nuclear mean field changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"Several predicted level orderings and magic-number gaps will disagree with nuclear data.\"</p>"
  }
 },
 "MCQ-41": {
  "answer": "D",
  "page": 22,
  "why": "<p>The species have separate occupation sets in the usual shell model. Since <i>j</i> already includes intrinsic spin, multiplying by another factor of two would double-count it. Deeper check: State when an isospin formulation changes the bookkeeping but not the total dimension.</p>",
  "other": {
   "A": "<p>The absolute wording in \"Six total because protons and neutrons must share every state\" overreaches: the (2j+1) degeneracy rule changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"Twelve: six protons plus six neutrons.\"</p>",
   "B": "<p>Substituting the candidate \"Ten total from <i>2j</i> for each species\" into the equation or state count in the (2j+1) degeneracy rule fails its stated check. Direct evaluation gives \"Twelve: six protons plus six neutrons.\"</p>",
   "C": "<p>For \"Twenty-four because spin must be counted again after <i>j</i>,\" the named mechanism is absent from the (2j+1) degeneracy rule or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"Twelve: six protons plus six neutrons.\"</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 22,
  "why": "<p>Diagonalizing a two-state matrix with nonzero coupling produces level repulsion and mixed eigenvectors. This is a standard observable footprint of omitted correlations. Deeper check: Infer the coupling magnitude from a simple two-level avoided crossing.</p>",
  "other": {
   "A": "<p>For \"The arbitrary naming order of the configurations,\" the named mechanism is absent from occupation-dependent residual interaction or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"An off-diagonal residual-interaction matrix element between the configurations.\"</p>",
   "B": "<p>The assertion \"A failure of energy conservation\" invokes a prohibition that the Hamiltonian does not contain. Applying occupation-dependent residual interaction conserves the appropriate quantity and yields \"An off-diagonal residual-interaction matrix element between the configurations.\"</p>",
   "C": "<p>The claim \"Fermions turning into distinguishable particles\" assigns the wrong exchange rule. Occupation-dependent residual interaction changes the dynamics or occupation pattern, not the Bose or Fermi symmetry; that is why the result is \"An off-diagonal residual-interaction matrix element between the configurations.\"</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 23,
  "why": "<p>An orbital-specific perturbation is not proportional to the identity on configuration space. Its observable effect depends on the occupation number of that orbital. Deeper check: Distinguish a uniform site-energy shift from a single-site substitution in a ring.</p>",
  "other": {
   "A": "<p>The absolute wording in \"Nothing, because every energy change is conventional\" overreaches: energy differences and identity shifts changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"Configurations occupying that orbital shift relative to those that do not, so transitions and filling order may change.\"</p>",
   "C": "<p>The absolute wording in \"Every configuration shifts by the same <i>δ</i> regardless of occupation\" overreaches: energy differences and identity shifts changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"Configurations occupying that orbital shift relative to those that do not, so transitions and filling order may change.\"</p>",
   "D": "<p>The mechanism \"Only the names of particle labels change\" replaces a coherent state description by a classical label or path. Under energy differences and identity shifts, amplitudes propagate and the valid conclusion is \"Configurations occupying that orbital shift relative to those that do not, so transitions and filling order may change.\"</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 23,
  "why": "<p>Degenerate perturbation theory requires diagonalizing the added operator in the original subspace. Its eigenvectors identify the physical first-order patterns and shifts. Deeper check: Explain why basis freedom is not experimental indeterminacy.</p>",
  "other": {
   "B": "<p>For \"A basis chosen without evaluating the perturbation must remain optimal,\" the named mechanism is absent from unitary freedom inside a degenerate subspace or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"The combinations that diagonalize the perturbation within the degenerate subspace, frequently real standing waves.\"</p>",
   "C": "<p>For \"Both states must be deleted to avoid ambiguity,\" the named mechanism is absent from unitary freedom inside a degenerate subspace or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"The combinations that diagonalize the perturbation within the degenerate subspace, frequently real standing waves.\"</p>",
   "D": "<p>For \"The perturbation cannot split a degenerate pair,\" the named mechanism is absent from unitary freedom inside a degenerate subspace or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"The combinations that diagonalize the perturbation within the degenerate subspace, frequently real standing waves.\"</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 24,
  "why": "<p>A local matrix element is proportional to the relevant orbital amplitude or density. A node weakens that particular channel, though other orbitals and interactions may still contribute. Deeper check: Name a limitation of predicting full chemical reactivity from one frontier orbital.</p>",
  "other": {
   "A": "<p>The absolute wording in \"The reaction rate is necessarily infinite\" overreaches: the operational meaning of orbital amplitude and nodes changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"That coupling through this orbital is suppressed at that site relative to sites with large amplitude.\"</p>",
   "B": "<p>The absolute wording in \"All chemical channels are forbidden everywhere\" overreaches: the operational meaning of orbital amplitude and nodes changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"That coupling through this orbital is suppressed at that site relative to sites with large amplitude.\"</p>",
   "D": "<p>For \"The orbital energy is automatically zero,\" the named mechanism is absent from the operational meaning of orbital amplitude and nodes or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"That coupling through this orbital is suppressed at that site relative to sites with large amplitude.\"</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 24,
  "why": "<p>The dispersion is derived from the material Hamiltonian. Modifying exchange changes the collective mode while leaving the underlying spin degrees of freedom and exchange symmetry logic intact. Deeper check: Compare a magnon's effective mass in two regions of an inhomogeneous magnet.</p>",
  "other": {
   "B": "<p>The absolute wording in \"Nothing can change because its mass is a universal vacuum constant\" overreaches: the collective and medium-dependent nature of a quasiparticle changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"Its effective mass and propagation change because quasiparticle properties are medium dependent.\"</p>",
   "C": "<p>The mechanism \"The magnon becomes a named atom\" replaces a coherent state description by a classical label or path. Under the collective and medium-dependent nature of a quasiparticle, amplitudes propagate and the valid conclusion is \"Its effective mass and propagation change because quasiparticle properties are medium dependent.\"</p>",
   "D": "<p>The absolute wording in \"Its Bose symmetry necessarily becomes Fermi symmetry\" overreaches: the collective and medium-dependent nature of a quasiparticle changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"Its effective mass and propagation change because quasiparticle properties are medium dependent.\"</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 25,
  "why": "<p>Low-<i>k</i> data determine only the local Taylor coefficients. Many microscopic dispersions can share the same curvature but differ far from the origin. Deeper check: Design a momentum range that could falsify nearest-neighbor exchange.</p>",
  "other": {
   "A": "<p>The absolute wording in \"Every higher-neighbor exchange term uniquely and separately\" overreaches: the distinction between cosine dispersion and its quadratic limit changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"The curvature <i>Ab<sup>2</sup></i>, or equivalently the low-energy effective mass.\"</p>",
   "C": "<p>For \"The exact zone-edge energy without any model assumption,\" the named mechanism is absent from the distinction between cosine dispersion and its quadratic limit or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"The curvature <i>Ab<sup>2</sup></i>, or equivalently the low-energy effective mass.\"</p>",
   "D": "<p>For \"The two-magnon contact phase from one-magnon curvature alone,\" the named mechanism is absent from the distinction between cosine dispersion and its quadratic limit or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"The curvature <i>Ab<sup>2</sup></i>, or equivalently the low-energy effective mass.\"</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 25,
  "why": "<p>Pairing is an occupation-dependent residual term. It can strengthen or weaken local separation-energy signatures without invalidating the use of shell labels as a reference. Deeper check: Separate a mean-field gap signature from an even-odd pairing signature in hypothetical data.</p>",
  "other": {
   "B": "<p>The claim \"It erases fermion statistics\" assigns the wrong exchange rule. The comparative prediction of a shell gap changes the dynamics or occupation pattern, not the Bose or Fermi symmetry; that is why the result is \"It adds even-odd and configuration-dependent corrections while the underlying mean-field closure may remain visible.\"</p>",
   "C": "<p>The absolute wording in \"It shifts every nucleus by an identical unobservable constant\" overreaches: the comparative prediction of a shell gap changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"It adds even-odd and configuration-dependent corrections while the underlying mean-field closure may remain visible.\"</p>",
   "D": "<p>The absolute wording in \"It forces all single-particle gaps to zero\" overreaches: the comparative prediction of a shell gap changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"It adds even-odd and configuration-dependent corrections while the underlying mean-field closure may remain visible.\"</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 26,
  "why": "<p>Repackaging species as an internal quantum number changes notation, not the requirement that complete one-nucleon states be distinct and antisymmetrized. Deeper check: Explain where Coulomb forces break exact isospin symmetry.</p>",
  "other": {
   "A": "<p>For \"The total Hilbert-space dimension must halve,\" the named mechanism is absent from species-resolved shell occupation or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"One may describe a common spatial-spin shell with an additional two-valued isospin label, yielding the same total state count.\"</p>",
   "B": "<p>The claim \"Pauli antisymmetry ceases to apply\" assigns the wrong exchange rule. Species-resolved shell occupation changes the dynamics or occupation pattern, not the Bose or Fermi symmetry; that is why the result is \"One may describe a common spatial-spin shell with an additional two-valued isospin label, yielding the same total state count.\"</p>",
   "C": "<p>The absolute wording in \"Electric charge becomes experimentally unmeasurable in all settings\" overreaches: species-resolved shell occupation changes only the specified energy, bond, boundary, or occupation. The restricted conclusion is \"One may describe a common spatial-spin shell with an additional two-valued isospin label, yielding the same total state count.\"</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 26,
  "why": "<p>Basis states need not be exact eigenstates to organize a calculation. A small matrix in the relevant configuration space often captures the correction transparently. Deeper check: State a criterion for when configuration expansion becomes impractically large.</p>",
  "other": {
   "A": "<p>For \"Yes, any superposition proves the basis has zero mathematical value,\" the named mechanism is absent from the approximation as a tested reference representation or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"No; the mixing coefficients and splitting can quantify the residual coupling in that basis.\"</p>",
   "B": "<p>The mechanism \"The state must be forced into whichever configuration has the shorter label\" replaces a coherent state description by a classical label or path. Under the approximation as a tested reference representation, amplitudes propagate and the valid conclusion is \"No; the mixing coefficients and splitting can quantify the residual coupling in that basis.\"</p>",
   "D": "<p>For \"Mixing means energy is not conserved,\" the named mechanism is absent from the approximation as a tested reference representation or changes a quantity held fixed by the preparation. Evaluating the relevant Hamiltonian, boundary, or occupation rule gives \"No; the mixing coefficients and splitting can quantify the residual coupling in that basis.\"</p>"
  }
 },
 "FRQ-01": {
  "page": 27,
  "why": "<p><b>(a)</b> After subtracting the aligned-state constant, only the two bonds touching site <i>n</i> fail to cancel. Each can move the reversal to a neighbor, while the identity pieces supply the diagonal term. This gives the discrete Laplacian acting on <i>|x<sub>n</sub></i>⟩.</p><p><b>(b)</b> For coefficients <i>e<sup>iknb</sup></i>, shifts by one site multiply the amplitude by <i>e<sup>± ikb</sup></i>. The eigenvalue is <i>-A(e<sup>ikb</sup>+e<sup>−ikb</sup>-2)=2A(1-cos kb)</i>. Periodicity identifies wave numbers modulo <i>2π/b</i>.</p><p><b>(c)</b> Expanding gives <i>E ≈ Ab<sup>2</sup>k<sup>2</sup></i>, hence <i>m<sub>eff</sub>=</i>ℏ<i><sup>2</sup>/(2Ab<sup>2</sup>)</i>. Differentiation gives <i>v<sub>g</sub>=(2Ab/</i>ℏ<i>)sin kb</i>; its dimensions and zeros at the band edges are independent checks.</p><p><b>(d)</b> An easy-axis term can add <i>Δ</i>, so <i>E(0)=Δ</i> rather than zero. Momentum-resolved neutron scattering or resonance should then show a nonzero frequency threshold while retaining the exchange-controlled curvature.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Deriving the one-magnon band: 1 point for the requested physical principle; 1 point for defining the relevant state, labels, or boundary; 1 point for stating the assumption used in part (a).</li><li><b>Part (b), 3 points:</b> For Deriving the one-magnon band: 1 point for the correct starting relation; 1 point for algebra that follows part (b)'s requested construction; 1 point for the resulting equation with symbols defined.</li><li><b>Part (c), 3 points:</b> For Deriving the one-magnon band: 1 point for the requested evaluation; 1 point for a normalization, units, degeneracy, or limiting check suited to part (c); 1 point for its physical interpretation.</li><li><b>Part (d), 3 points:</b> For Deriving the one-magnon band: 1 point for isolating the changed condition; 1 point for a justified new prediction; 1 point for the specific test or limitation requested in part (d).</li></ul><h4>Acceptable alternatives</h4><p>Equivalent exchange-Hamiltonian constants or opposite hopping-sign conventions are acceptable when the aligned state and resulting band are identified consistently. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Common mistakes are counting every bond as active, losing the diagonal <i>2A</i>, or matching the cosine expansion to mass with the reciprocal inverted.</p>"
 },
 "FRQ-02": {
  "page": 28,
  "why": "<p><b>(a)</b> Individual plane-wave phases advance at <i>E/(</i>ℏ <i>k)</i>, but the envelope carrying localization and information moves at <i>d(E/</i>ℏ<i>)/dk</i>. Only the latter is requested for a narrow packet.</p><p><b>(b)</b> Differentiating <i>2A(1-cos kb)</i> yields <i>v<sub>g</sub>=(2Ab/</i>ℏ<i>)sin(kb)</i>. It is largest at <i>kb=π/2</i> and zero at the center and edge of the band.</p><p><b>(c)</b> Different components have slightly different group velocities. The rate and sign of spreading are governed locally by <i>d<sup>2</sup>E/dk<sup>2</sup>=2Ab<sup>2</sup>cos kb</i>; an exactly linear local dispersion would preserve the envelope more closely.</p><p><b>(d)</b> Near zero, velocity grows linearly with <i>k</i> and curvature is positive. Near <i>π/b</i>, velocity again approaches zero but curvature is negative, so an effective-mass description has opposite sign and lattice effects cannot be ignored.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Wave-packet propagation: 1 point for the requested physical principle; 1 point for defining the relevant state, labels, or boundary; 1 point for stating the assumption used in part (a).</li><li><b>Part (b), 3 points:</b> For Wave-packet propagation: 1 point for the correct starting relation; 1 point for algebra that follows part (b)'s requested construction; 1 point for the resulting equation with symbols defined.</li><li><b>Part (c), 3 points:</b> For Wave-packet propagation: 1 point for the requested evaluation; 1 point for a normalization, units, degeneracy, or limiting check suited to part (c); 1 point for its physical interpretation.</li><li><b>Part (d), 3 points:</b> For Wave-packet propagation: 1 point for isolating the changed condition; 1 point for a justified new prediction; 1 point for the specific test or limitation requested in part (d).</li></ul><h4>Acceptable alternatives</h4><p>A real-space finite-difference evolution or Fourier superposition is an acceptable derivation if it uses the same dispersion and identifies the envelope. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Do not assign (dE/dk) directly as a velocity without dividing by ℏ, and do not treat a single plane wave as a localized packet.</p>"
 },
 "FRQ-03": {
  "page": 28,
  "why": "<p><b>(a)</b> Use <i>|x<sub>m</sub>,x<sub>n</sub></i>⟩ with <i>m&lt;n</i> to avoid double counting and write <i>a<sub>mn</sub>=A<sub>12</sub></i><span class=\"fl-inline\">e^{i(k_1 x_m +k_2 x_n)}</span><i>+A<sub>21</sub></i><span class=\"fl-inline\">e^{i(k_2 x_m +k_1 x_n)}</span>. Bose symmetry fixes the continuation under exchanged coordinates; it does not require <i>A<sub>12</sub>=A<sub>21</sub></i> inside the ordered wedge.</p><p><b>(b)</b> For <i>n&gt;m+1</i>, each reversal has its own two active outer bonds. Substitution into the four-neighbor difference equation gives <i>E=2A[1-cos(k<sub>1</sub>b)]+2A[1-cos(k<sub>2</sub>b)]</i>, independently for both momentum assignments.</p><p><b>(c)</b> For adjacent reversals, the down-down bond cannot hop either spin, so <i>Ea<sub>m,m+1</sub>=-A[a<sub>m-1,m+1</sub>+a<sub>m,m+2</sub>-2a<sub>m,m+1</sub>]</i>. With <i>z<sub>r</sub>=</i><span class=\"fl-inline\">e^{ik_r b}</span>, substitution gives <i>A<sub>21</sub>/A<sub>12</sub>=-(1+z<sub>1</sub>z<sub>2</sub>-2z<sub>2</sub>)/(1+z<sub>1</sub>z<sub>2</sub>-2z<sub>1</sub>)</i>. For real momenta this ratio is a phase, as required for elastic scattering.</p><p><b>(d)</b> Real <i>k<sub>1</sub>,k<sub>2</sub></i> describe the two-magnon continuum and contact phase shifts. Complex-conjugate momenta with real total momentum can make amplitude decay with separation and yield a discrete bound branch outside that continuum. Momentum-resolved two-excitation spectroscopy can distinguish the continuum, its phase-sensitive line shapes, and a bound branch.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Two-magnon contact: 1 point for the requested physical principle; 1 point for defining the relevant state, labels, or boundary; 1 point for stating the assumption used in part (a).</li><li><b>Part (b), 3 points:</b> For Two-magnon contact: 1 point for the correct starting relation; 1 point for algebra that follows part (b)'s requested construction; 1 point for the resulting equation with symbols defined.</li><li><b>Part (c), 3 points:</b> For Two-magnon contact: 1 point for the requested evaluation; 1 point for a normalization, units, degeneracy, or limiting check suited to part (c); 1 point for its physical interpretation.</li><li><b>Part (d), 3 points:</b> For Two-magnon contact: 1 point for isolating the changed condition; 1 point for a justified new prediction; 1 point for the specific test or limitation requested in part (d).</li></ul><h4>Acceptable alternatives</h4><p>An equivalent Bethe-ansatz coefficient convention earns full credit if the ordered region, coefficient ratio, and exchange continuation are defined consistently. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Typical errors are setting the two coefficients equal before using the contact equation, antisymmetrizing the magnons, double counting both coordinate orderings, or interpreting a phase shift as energy nonconservation.</p>"
 },
 "FRQ-04": {
  "page": 29,
  "why": "<p><b>(a)</b> For distinct normalized orbitals, use sums and differences of <i>ϕ(1)χ(2)</i> and <i>χ(1)ϕ(2)</i>, with normalization adjusted for overlap. The plus state is symmetric; the minus state is antisymmetric.</p><p><b>(b)</b> If the orbitals coincide, the antisymmetric numerator cancels and no fermion state exists, whereas the symmetric terms reinforce and a boson double occupation is allowed. This is a Hilbert-space statement, not a collision model.</p><p><b>(c)</b> Two electrons may share one spatial orbital if their spin factor is the antisymmetric singlet, making the total spatial-times-spin state antisymmetric. Parallel spins would require an antisymmetric spatial factor and cannot share the identical orbital.</p><p><b>(d)</b> Approximating <i>H</i> by (sum h(i)) makes energies additive at leading order. It does not make identical particles distinguishable, remove exchange symmetry, or guarantee residual correlations are negligible in every state.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Bosons versus fermions: 1 point for the requested physical principle; 1 point for defining the relevant state, labels, or boundary; 1 point for stating the assumption used in part (a).</li><li><b>Part (b), 3 points:</b> For Bosons versus fermions: 1 point for the correct starting relation; 1 point for algebra that follows part (b)'s requested construction; 1 point for the resulting equation with symbols defined.</li><li><b>Part (c), 3 points:</b> For Bosons versus fermions: 1 point for the requested evaluation; 1 point for a normalization, units, degeneracy, or limiting check suited to part (c); 1 point for its physical interpretation.</li><li><b>Part (d), 3 points:</b> For Bosons versus fermions: 1 point for isolating the changed condition; 1 point for a justified new prediction; 1 point for the specific test or limitation requested in part (d).</li></ul><h4>Acceptable alternatives</h4><p>Slater-determinant notation or occupation-number notation earns full credit when the corresponding exchange symmetry is explicitly explained. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Do not count two spin orientations again if the quoted orbital label already includes spin, and do not attribute Pauli exclusion to an assumed repulsive potential.</p>"
 },
 "FRQ-05": {
  "page": 30,
  "why": "<p><b>(a)</b> Periodicity gives <i>e<sup>i6kb</sup>=1</i>, so <i>k<sub>s</sub>=2π s/(6b)</i>. Substitution into the hopping equation gives <i>E<sub>s</sub>=E<sub>0</sub>-2Acos(2π s/6)</i>.</p><p><b>(b)</b> The distinct levels have spatial degeneracies (1,2,2,1) and energies <i>E<sub>0</sub>-2A,E<sub>0</sub>-A,E<sub>0</sub>+A,E<sub>0</sub>+2A</i>. Occupy the first singlet and first pair with two opposite-spin electrons per spatial orbital.</p><p><b>(c)</b> The total is <i>2(E<sub>0</sub>-2A)+4(E<sub>0</sub>-A)=6E<sub>0</sub>-8A</i>. Promoting from <i>s=±1</i> to <i>s=±2</i> costs <i>2A</i> before correlation and selection-rule corrections.</p><p><b>(d)</b> A one-parameter independent-electron model omits electron repulsion and configuration interaction, and equal fixed transfers omit bond relaxation and vibrations. Failure of predicted gap ratios is therefore meaningful evidence, not a new energy-origin choice.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Benzene spectrum: 1 point for the requested physical principle; 1 point for defining the relevant state, labels, or boundary; 1 point for stating the assumption used in part (a).</li><li><b>Part (b), 3 points:</b> For Benzene spectrum: 1 point for the correct starting relation; 1 point for algebra that follows part (b)'s requested construction; 1 point for the resulting equation with symbols defined.</li><li><b>Part (c), 3 points:</b> For Benzene spectrum: 1 point for the requested evaluation; 1 point for a normalization, units, degeneracy, or limiting check suited to part (c); 1 point for its physical interpretation.</li><li><b>Part (d), 3 points:</b> For Benzene spectrum: 1 point for isolating the changed condition; 1 point for a justified new prediction; 1 point for the specific test or limitation requested in part (d).</li></ul><h4>Acceptable alternatives</h4><p>Using indices <i>s=0,1,2,3,4,5</i> instead of signed indices is equivalent if paired energies and occupations are mapped correctly. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Common mistakes include treating energy degeneracy as one orbital, forgetting spin capacity, filling the highest level first, or retaining <i>E<sub>0</sub></i> in a transition difference.</p>"
 },
 "FRQ-06": {
  "page": 31,
  "why": "<p><b>(a)</b> The added operator is <i>V=δ|n<sub>0</sub></i>⟩⟨ <i>n<sub>0</sub>|</i>. It is Hermitian and local, and it breaks translation symmetry while preserving the six-dimensional one-particle space.</p><p><b>(b)</b> Every normalized ring traveling wave has probability <i>1/6</i> at <i>n<sub>0</sub></i>, so its diagonal expectation is <i>δ/6</i>. This result alone is insufficient for a degenerate pair because off-diagonal matrix elements also matter.</p><p><b>(c)</b> Restrict <i>V</i> to the (+s,-s) subspace and diagonalize the two-by-two matrix. One standing-wave combination can have enhanced weight at the site and shift, while an orthogonal combination can have a node and a different, possibly zero, first-order shift.</p><p><b>(d)</b> The split degeneracies create additional or shifted transition lines, and eigenstate densities become nonuniform around the ring. The sum of all one-particle shifts equals <i>δ</i>, providing a trace check.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Perturbed benzene ring: 1 point for the requested physical principle; 1 point for defining the relevant state, labels, or boundary; 1 point for stating the assumption used in part (a).</li><li><b>Part (b), 3 points:</b> For Perturbed benzene ring: 1 point for the correct starting relation; 1 point for algebra that follows part (b)'s requested construction; 1 point for the resulting equation with symbols defined.</li><li><b>Part (c), 3 points:</b> For Perturbed benzene ring: 1 point for the requested evaluation; 1 point for a normalization, units, degeneracy, or limiting check suited to part (c); 1 point for its physical interpretation.</li><li><b>Part (d), 3 points:</b> For Perturbed benzene ring: 1 point for isolating the changed condition; 1 point for a justified new prediction; 1 point for the specific test or limitation requested in part (d).</li></ul><h4>Acceptable alternatives</h4><p>Any translated choice of perturbed site or consistent real standing-wave basis is equivalent. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Do not apply nondegenerate perturbation theory separately to arbitrary vectors of a degenerate subspace, and do not claim a local perturbation adds <i>δ</i> to every level.</p>"
 },
 "FRQ-07": {
  "page": 32,
  "why": "<p><b>(a)</b> Choose <i>a<sub>n</sub>=Ksin(kbn)</i>. The left fictitious node is automatic; <i>a<sub>N+1</sub>=0</i> requires <i>kb=π s/(N+1)</i> for <i>s=1,...,N</i>.</p><p><b>(b)</b> Substitution gives <i>E<sub>s</sub>=E<sub>0</sub>-2Acos[π s/(N+1)]</i>. Exactly <i>N</i> indices occur, matching the dimension of the one-orbital-per-site Hilbert space.</p><p><b>(c)</b> For <i>s'=N+1-s</i>, the cosine changes sign, so <i>E<sub>s'</sub>-E<sub>0</sub>=-(E<sub>s</sub>-E<sub>0</sub>)</i>. This is a useful arithmetic and state-counting check.</p><p><b>(d)</b> A ring instead imposes <i>kb=2π s/N</i>, supports traveling-wave pairs, and can have different degeneracies and gaps. Cutting one bond changes global boundary information without changing every interior transfer.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Open-chain quantization: 1 point for the requested physical principle; 1 point for defining the relevant state, labels, or boundary; 1 point for stating the assumption used in part (a).</li><li><b>Part (b), 3 points:</b> For Open-chain quantization: 1 point for the correct starting relation; 1 point for algebra that follows part (b)'s requested construction; 1 point for the resulting equation with symbols defined.</li><li><b>Part (c), 3 points:</b> For Open-chain quantization: 1 point for the requested evaluation; 1 point for a normalization, units, degeneracy, or limiting check suited to part (c); 1 point for its physical interpretation.</li><li><b>Part (d), 3 points:</b> For Open-chain quantization: 1 point for isolating the changed condition; 1 point for a justified new prediction; 1 point for the specific test or limitation requested in part (d).</li></ul><h4>Acceptable alternatives</h4><p>A recursion derivation of the discrete sine modes is acceptable if endpoint nodes and normalization are stated. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Do not count the two fictitious sites as orbitals or include <i>s=0</i>, whose sine state has zero norm.</p>"
 },
 "FRQ-08": {
  "page": 33,
  "why": "<p><b>(a)</b> For each length use <i>E<sub>s</sub>=E<sub>0</sub>-2Acos[π s/(N+1)]</i>. Four sites permit <i>s=1,...,4</i>; eight permit <i>s=1,...,8</i>.</p><p><b>(b)</b> At half filling with two spins per spatial orbital, the four-site chain fills <i>s=1,2</i>, while the eight-site chain fills <i>s=1,2,3,4</i>. The corresponding lowest empty states are <i>s=3</i> and <i>s=5</i>.</p><p><b>(c)</b> The angle spacing is smaller for <i>N=8</i>, so the central occupied and empty cosine samples lie closer. Its frontier gap is therefore smaller than the four-site gap.</p><p><b>(d)</b> A smaller energy gap corresponds to a longer absorption wavelength and helps extended conjugated molecules reach visible color. Quantitative spectra require selection rules, electron correlation, unequal bonds, and vibronic effects.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Butadiene and a longer polyene: 1 point for the requested physical principle; 1 point for defining the relevant state, labels, or boundary; 1 point for stating the assumption used in part (a).</li><li><b>Part (b), 3 points:</b> For Butadiene and a longer polyene: 1 point for the correct starting relation; 1 point for algebra that follows part (b)'s requested construction; 1 point for the resulting equation with symbols defined.</li><li><b>Part (c), 3 points:</b> For Butadiene and a longer polyene: 1 point for the requested evaluation; 1 point for a normalization, units, degeneracy, or limiting check suited to part (c); 1 point for its physical interpretation.</li><li><b>Part (d), 3 points:</b> For Butadiene and a longer polyene: 1 point for isolating the changed condition; 1 point for a justified new prediction; 1 point for the specific test or limitation requested in part (d).</li></ul><h4>Acceptable alternatives</h4><p>A numerical cosine evaluation is welcome but not necessary if the ordering and gap comparison are rigorous. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Do not infer that twice the length gives exactly half the gap for such short chains, and do not ignore spin when identifying half filling.</p>"
 },
 "FRQ-09": {
  "page": 33,
  "why": "<p><b>(a)</b> Orbital overlap controls the transfer matrix element, so replace the central (-A) by a smaller (-A'), approaching zero at a ninety-degree idealization. Site count alone is unchanged.</p><p><b>(b)</b> As <i>A'→0</i>, the Hamiltonian separates into two open-chain blocks. Eigenstates localize on one segment or form degenerate combinations if the segments are identical.</p><p><b>(c)</b> Each segment is shorter than the original coherent chain, so its level spacing and typical frontier gap are larger. For identical halves, degeneracy between left and right copies may appear, then split when weak (A') is restored.</p><p><b>(d)</b> Increasing twist should generally shift the lowest conjugation-dominated absorption to higher energy and reduce coupling across the bond. Geometry relaxation, solvent, and other orbitals complicate a precise wavelength prediction.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Twist-induced conjugation break: 1 point for the requested physical principle; 1 point for defining the relevant state, labels, or boundary; 1 point for stating the assumption used in part (a).</li><li><b>Part (b), 3 points:</b> For Twist-induced conjugation break: 1 point for the correct starting relation; 1 point for algebra that follows part (b)'s requested construction; 1 point for the resulting equation with symbols defined.</li><li><b>Part (c), 3 points:</b> For Twist-induced conjugation break: 1 point for the requested evaluation; 1 point for a normalization, units, degeneracy, or limiting check suited to part (c); 1 point for its physical interpretation.</li><li><b>Part (d), 3 points:</b> For Twist-induced conjugation break: 1 point for isolating the changed condition; 1 point for a justified new prediction; 1 point for the specific test or limitation requested in part (d).</li></ul><h4>Acceptable alternatives</h4><p>A transfer proportional to a specified overlap function such as <i>Acosθ</i> is acceptable if treated as a model assumption. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Do not say the chain becomes longer because the geometric path bends, and do not claim every transfer integral vanishes.</p>"
 },
 "FRQ-10": {
  "page": 34,
  "why": "<p><b>(a)</b> A shell is closed when every available state in a group is occupied according to statistics and the next unoccupied state lies across a sizable energy gap. The definition depends on complete-state degeneracies.</p><p><b>(b)</b> Compare total-energy differences (E(N+1)-E(N)) and (E(N)-E(N-1)), or corresponding ionization and separation energies. A sudden change across <i>N</i> reveals the cost of crossing the one-particle gap while canceling arbitrary energy origins.</p><p><b>(c)</b> Low-energy rearrangements within a filled group are blocked, so response or chemical attack may cost more energy. Yet collective excitations, other orbital sectors, and environmental reactions remain possible; stability is comparative.</p><p><b>(d)</b> Pairing, exchange, or configuration mixing adds occupation-dependent corrections and even-odd staggering. If the mean-field gap is robust it survives as a broader discontinuity beneath those fine structures.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Closed-shell stability: 1 point for the requested physical principle; 1 point for defining the relevant state, labels, or boundary; 1 point for stating the assumption used in part (a).</li><li><b>Part (b), 3 points:</b> For Closed-shell stability: 1 point for the correct starting relation; 1 point for algebra that follows part (b)'s requested construction; 1 point for the resulting equation with symbols defined.</li><li><b>Part (c), 3 points:</b> For Closed-shell stability: 1 point for the requested evaluation; 1 point for a normalization, units, degeneracy, or limiting check suited to part (c); 1 point for its physical interpretation.</li><li><b>Part (d), 3 points:</b> For Closed-shell stability: 1 point for isolating the changed condition; 1 point for a justified new prediction; 1 point for the specific test or limitation requested in part (d).</li></ul><h4>Acceptable alternatives</h4><p>Spectroscopic excitation gaps or abundance patterns can supplement addition-removal energies if their connection to occupation is explained. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Do not identify closure from an absolute negative energy alone or infer that residual interactions are exactly zero.</p>"
 },
 "FRQ-11": {
  "page": 35,
  "why": "<p><b>(a)</b> For fixed <i>j</i>, the magnetic quantum number takes every unit step from (-j) to (+j), producing (2j+1) complete substates. One identical nucleon occupies each substate.</p><p><b>(b)</b> The capacities are (2,4,6), so cumulative closures in this illustrative ordering occur after (2,6,12) particles of that species. These are model counts, not a claim about the full empirical sequence.</p><p><b>(c)</b> Protons and neutrons are filled separately in species-resolved diagrams. In an isospin description they supply two internal states, but antisymmetry still applies to complete labels and the total dimension agrees.</p><p><b>(d)</b> Spin-orbit coupling shifts levels according to relative orbital and spin alignment, changing which <i>j</i> enters next and how large the gap is. Strong splitting is necessary to reproduce major observed nuclear magic numbers.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Nuclear subshell counting: 1 point for the requested physical principle; 1 point for defining the relevant state, labels, or boundary; 1 point for stating the assumption used in part (a).</li><li><b>Part (b), 3 points:</b> For Nuclear subshell counting: 1 point for the correct starting relation; 1 point for algebra that follows part (b)'s requested construction; 1 point for the resulting equation with symbols defined.</li><li><b>Part (c), 3 points:</b> For Nuclear subshell counting: 1 point for the requested evaluation; 1 point for a normalization, units, degeneracy, or limiting check suited to part (c); 1 point for its physical interpretation.</li><li><b>Part (d), 3 points:</b> For Nuclear subshell counting: 1 point for isolating the changed condition; 1 point for a justified new prediction; 1 point for the specific test or limitation requested in part (d).</li></ul><h4>Acceptable alternatives</h4><p>Explicit lists of all <i>m</i> values are acceptable and can make the capacity argument especially clear. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Do not multiply (2j+1) by another spin factor when <i>j</i> already includes spin, or treat illustrative cumulative counts as universal magic numbers.</p>"
 },
 "FRQ-12": {
  "page": 36,
  "why": "<p><b>(a)</b> Write <i>H=Σ<sub>i</sub> h(i)+H<sub>residual</sub></i>. The first term defines orbitals and leading configuration energies; the second contains pairing, exchange, and correlations not absorbed into the average field.</p><p><b>(b)</b> One-particle addition or removal data can calibrate orbital spacings and shell gaps. A uniform energy constant is irrelevant, so fits should emphasize differences and linked predictions across several configurations.</p><p><b>(c)</b> If states with the same occupations of one-particle energies split according to coupled angular momentum or pairing, no fixed list of <i>ε<sub>α</sub></i> can explain the pattern. Nonzero diagonal or off-diagonal residual matrix elements are required.</p><p><b>(d)</b> Retain a small set of nearby configurations, compute a Hermitian residual-interaction matrix, and diagonalize it. Test both energies and transition strengths so a parameter fit does not merely relabel levels.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Testing a mean field: 1 point for the requested physical principle; 1 point for defining the relevant state, labels, or boundary; 1 point for stating the assumption used in part (a).</li><li><b>Part (b), 3 points:</b> For Testing a mean field: 1 point for the correct starting relation; 1 point for algebra that follows part (b)'s requested construction; 1 point for the resulting equation with symbols defined.</li><li><b>Part (c), 3 points:</b> For Testing a mean field: 1 point for the requested evaluation; 1 point for a normalization, units, degeneracy, or limiting check suited to part (c); 1 point for its physical interpretation.</li><li><b>Part (d), 3 points:</b> For Testing a mean field: 1 point for isolating the changed condition; 1 point for a justified new prediction; 1 point for the specific test or limitation requested in part (d).</li></ul><h4>Acceptable alternatives</h4><p>Density-functional or self-consistent-field language is acceptable if the residual correlations and observables are clearly separated. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Do not refit every final-state energy as an independent orbital energy; that eliminates predictive content and hides configuration mixing.</p>"
 },
 "FRQ-13": {
  "page": 37,
  "why": "<p><b>(a)</b> If <i>H'=H+C I</i>, every eigenvector is unchanged and every eigenvalue becomes <i>E<sub>n</sub>+C</i>. The identity commutes with all operators and cannot change relative level structure.</p><p><b>(b)</b> Evolution is <span class=\"fl-inline\">e^{-iH't/\\hbar}</span><i>=</i><span class=\"fl-inline\">e^{-iCt/\\hbar}</span><span class=\"fl-inline\">e^{-iHt/\\hbar}</span>. The new factor is a global phase for a closed fixed-particle system.</p><p><b>(c)</b> Probabilities, expectation values, interference within the system, energy gaps, and transition frequencies are unchanged. Reporting absolute values without specifying the chosen reference can create a false disagreement.</p><p><b>(d)</b> A perturbation such as <i>δ|n<sub>0</sub></i>⟩⟨ <i>n<sub>0</sub>|</i> is not proportional to the identity. Its shifts depend on state density at that site and it can mix or split states, yielding observable changes.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Energy-origin audit: 1 point for the requested physical principle; 1 point for defining the relevant state, labels, or boundary; 1 point for stating the assumption used in part (a).</li><li><b>Part (b), 3 points:</b> For Energy-origin audit: 1 point for the correct starting relation; 1 point for algebra that follows part (b)'s requested construction; 1 point for the resulting equation with symbols defined.</li><li><b>Part (c), 3 points:</b> For Energy-origin audit: 1 point for the requested evaluation; 1 point for a normalization, units, degeneracy, or limiting check suited to part (c); 1 point for its physical interpretation.</li><li><b>Part (d), 3 points:</b> For Energy-origin audit: 1 point for isolating the changed condition; 1 point for a justified new prediction; 1 point for the specific test or limitation requested in part (d).</li></ul><h4>Acceptable alternatives</h4><p>A constant per particle is also harmless within a fixed-particle-number sector, but comparisons between sectors must specify the chemical-potential convention. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Do not subtract a state-dependent term as though it were a common constant, and do not claim global phase changes detector counts.</p>"
 },
 "FRQ-14": {
  "page": 37,
  "why": "<p><b>(a)</b> Diagonalizing an <i>N× N</i> Hermitian matrix yields <i>N</i> orthonormal spatial eigenstates including multiplicity. Combining each with spin up or down gives <i>2N</i> complete spin-orbitals.</p><p><b>(b)</b> Pauli exclusion allows one electron per complete spin-orbital, so the model space holds at most <i>2N</i> electrons. Two may share a spatial orbital only with different spin states.</p><p><b>(c)</b> Degenerate eigenstates share an energy but remain linearly independent. The number of distinct numerical eigenvalues can be less than <i>N</i> without reducing the Hilbert-space dimension.</p><p><b>(d)</b> Six sites give six spatial orbitals and twelve spin-orbitals. Six electrons at the benzene-like ordering fill three spatial orbitals, producing a closed π shell rather than one electron in every spatial state.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Molecular state counting: 1 point for the requested physical principle; 1 point for defining the relevant state, labels, or boundary; 1 point for stating the assumption used in part (a).</li><li><b>Part (b), 3 points:</b> For Molecular state counting: 1 point for the correct starting relation; 1 point for algebra that follows part (b)'s requested construction; 1 point for the resulting equation with symbols defined.</li><li><b>Part (c), 3 points:</b> For Molecular state counting: 1 point for the requested evaluation; 1 point for a normalization, units, degeneracy, or limiting check suited to part (c); 1 point for its physical interpretation.</li><li><b>Part (d), 3 points:</b> For Molecular state counting: 1 point for isolating the changed condition; 1 point for a justified new prediction; 1 point for the specific test or limitation requested in part (d).</li></ul><h4>Acceptable alternatives</h4><p>Occupation-number diagrams and Slater determinants are both acceptable if capacity and multiplicity are unambiguous. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Do not count one state per distinct energy or multiply by spin twice after using spin-orbitals.</p>"
 },
 "FRQ-15": {
  "page": 38,
  "why": "<p><b>(a)</b> The coefficient <i>a<sub>n</sub></i> is a complex amplitude in the site basis; <i>|a<sub>n</sub>|<sup>2</sup></i> is the normalized site probability within the one-electron model. A node has <i>a<sub>n</sub>=0</i>, not a classical forbidden trajectory for every electronic state.</p><p><b>(b)</b> For <i>V=δ|n</i>⟩⟨ <i>n|</i>, a nondegenerate orbital shifts by <i>δ|a<sub>n</sub>|<sup>2</sup></i> to first order. A local coupling matrix element can likewise scale with the relevant amplitude.</p><p><b>(c)</b> The site with larger frontier-orbital density is more strongly affected by that specified local perturbation. Relative phase can also matter when a reagent couples coherently to more than one site.</p><p><b>(d)</b> Actual reaction rates involve many-electron rearrangement, activation barriers, geometry, solvent, competing orbitals, and nuclear motion. Frontier density is an organizing clue rather than a complete kinetic calculation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Orbital nodes and reactivity: 1 point for the requested physical principle; 1 point for defining the relevant state, labels, or boundary; 1 point for stating the assumption used in part (a).</li><li><b>Part (b), 3 points:</b> For Orbital nodes and reactivity: 1 point for the correct starting relation; 1 point for algebra that follows part (b)'s requested construction; 1 point for the resulting equation with symbols defined.</li><li><b>Part (c), 3 points:</b> For Orbital nodes and reactivity: 1 point for the requested evaluation; 1 point for a normalization, units, degeneracy, or limiting check suited to part (c); 1 point for its physical interpretation.</li><li><b>Part (d), 3 points:</b> For Orbital nodes and reactivity: 1 point for isolating the changed condition; 1 point for a justified new prediction; 1 point for the specific test or limitation requested in part (d).</li></ul><h4>Acceptable alternatives</h4><p>A bond-order or multi-orbital argument may replace site-density language if the coupling Hamiltonian is stated. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Do not square an amplitude twice, infer all orbitals share one node, or turn a first-order energetic trend into a guaranteed reaction outcome.</p>"
 },
 "FRQ-16": {
  "page": 39,
  "why": "<p><b>(a)</b> Allowed angles are separated by <i>π/(N+1)</i>. Increasing <i>N</i> samples the cosine band more densely near the frontier, generally reducing the energy difference between the highest occupied and lowest empty orbitals.</p><p><b>(b)</b> Photon energy is <i>E<sub>γ</sub>=</i>ℏ<i>ω=hc/λ</i>. A smaller electronic gap therefore corresponds to a longer absorption wavelength, moving from ultraviolet toward visible colors as conjugation extends.</p><p><b>(c)</b> With <i>N</i> even and one π electron per site, the lowest (N/2) spatial orbitals are doubly occupied. The simplest promotion is from <i>s=N/2</i> to <i>s=N/2+1</i>, subject to symmetry and oscillator-strength selection rules.</p><p><b>(d)</b> Unequal alternating bonds can maintain a finite bulk gap, while electron-hole attraction, configuration interaction, vibrations, torsion, and solvent shift and broaden observed lines. A one-electron gap is not automatically the optical peak.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Conjugated absorption: 1 point for the requested physical principle; 1 point for defining the relevant state, labels, or boundary; 1 point for stating the assumption used in part (a).</li><li><b>Part (b), 3 points:</b> For Conjugated absorption: 1 point for the correct starting relation; 1 point for algebra that follows part (b)'s requested construction; 1 point for the resulting equation with symbols defined.</li><li><b>Part (c), 3 points:</b> For Conjugated absorption: 1 point for the requested evaluation; 1 point for a normalization, units, degeneracy, or limiting check suited to part (c); 1 point for its physical interpretation.</li><li><b>Part (d), 3 points:</b> For Conjugated absorption: 1 point for isolating the changed condition; 1 point for a justified new prediction; 1 point for the specific test or limitation requested in part (d).</li></ul><h4>Acceptable alternatives</h4><p>A continuum particle-in-a-box comparison is acceptable as a trend argument if its different dispersion and domain are acknowledged. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Do not reverse the energy-wavelength relation or assume every algebraically allowed promotion has nonzero optical intensity.</p>"
 },
 "FRQ-17": {
  "page": 40,
  "why": "<p><b>(a)</b> For coefficients <i>c<sub>1</sub>,c<sub>2</sub></i>, the equations are <i>(E<sub>1</sub>-E)c<sub>1</sub>+Vc<sub>2</sub>=0</i> and <i>V<sup>*</sup>c<sub>1</sub>+(E<sub>2</sub>-E)c<sub>2</sub>=0</i>. Hermiticity requires the conjugate pair of off-diagonal elements.</p><p><b>(b)</b> The eigenvalues are the average <i>(E<sub>1</sub>+E<sub>2</sub>)/2</i> plus or minus the square root of <i>[(E<sub>1</sub>-E<sub>2</sub>)/2]<sup>2</sup>+|V|<sup>2</sup></i>. They repel and never cross as one diagonal energy is tuned through the other when <i>V≠0</i>.</p><p><b>(c)</b> If <i>E<sub>1</sub>=E<sub>2</sub></i>, the splitting is <i>2|V|</i> and, after choosing a phase convention, the eigenstates are equal-magnitude symmetric and antisymmetric combinations.</p><p><b>(d)</b> A transition operator couples to the mixed coefficients, redistributing intensity between the two observed lines. Measuring both energies and strengths can determine mixing more reliably than energies alone.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Two-level configuration mixing: 1 point for the requested physical principle; 1 point for defining the relevant state, labels, or boundary; 1 point for stating the assumption used in part (a).</li><li><b>Part (b), 3 points:</b> For Two-level configuration mixing: 1 point for the correct starting relation; 1 point for algebra that follows part (b)'s requested construction; 1 point for the resulting equation with symbols defined.</li><li><b>Part (c), 3 points:</b> For Two-level configuration mixing: 1 point for the requested evaluation; 1 point for a normalization, units, degeneracy, or limiting check suited to part (c); 1 point for its physical interpretation.</li><li><b>Part (d), 3 points:</b> For Two-level configuration mixing: 1 point for isolating the changed condition; 1 point for a justified new prediction; 1 point for the specific test or limitation requested in part (d).</li></ul><h4>Acceptable alternatives</h4><p>Any consistent phase choice for <i>V</i> and the basis states is acceptable; only <i>|V|</i> enters the eigenvalues. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Do not omit complex conjugation, interpret basis labels as measured particle identities, or absorb a coupling-induced splitting into one common energy constant.</p>"
 },
 "FRQ-18": {
  "page": 41,
  "why": "<p><b>(a)</b> When reversed spins are typically far apart, most configuration-space amplitude obeys the separated equation, so energies and propagation approximately sum over one-magnon modes.</p><p><b>(b)</b> A spin-one-half site cannot be reversed twice. Adjacent reversals also share an exchange bond, so ideal unrestricted boson occupation is corrected by contact conditions.</p><p><b>(c)</b> As density rises, adjacency probability, scattering, energy shifts, damping, and multi-magnon correlations grow. A single renormalized dispersion may no longer describe all observations.</p><p><b>(d)</b> The failure is of a dilute independent-quasiparticle representation, not of unitary quantum dynamics. One expands the Hilbert-space treatment or chooses interacting collective variables and tests them against correlation measurements.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Magnon statistics and density: 1 point for the requested physical principle; 1 point for defining the relevant state, labels, or boundary; 1 point for stating the assumption used in part (a).</li><li><b>Part (b), 3 points:</b> For Magnon statistics and density: 1 point for the correct starting relation; 1 point for algebra that follows part (b)'s requested construction; 1 point for the resulting equation with symbols defined.</li><li><b>Part (c), 3 points:</b> For Magnon statistics and density: 1 point for the requested evaluation; 1 point for a normalization, units, degeneracy, or limiting check suited to part (c); 1 point for its physical interpretation.</li><li><b>Part (d), 3 points:</b> For Magnon statistics and density: 1 point for isolating the changed condition; 1 point for a justified new prediction; 1 point for the specific test or limitation requested in part (d).</li></ul><h4>Acceptable alternatives</h4><p>Hard-core-boson or spin-operator language is acceptable if the low-density mapping and its constraint are explicit. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Do not conclude that bosonic exchange symmetry allows two spin flips on one spin-one-half site, or that interaction makes the excitations distinguishable.</p>"
 },
 "FRQ-19": {
  "page": 41,
  "why": "<p><b>(a)</b> The ring requires <i>a<sub>n+N</sub>=a<sub>n</sub></i>, giving <i>kb=2π s/N</i>. The chain uses endpoint nodes <i>a<sub>0</sub>=a<sub>N+1</sub>=0</i>, giving <i>kb=π s/(N+1)</i>.</p><p><b>(b)</b> Ring modes can be traveling-wave pairs (+s,-s) protected by translation and reflection symmetry. Open-chain sine modes are generally nondegenerate and have position-dependent nodes.</p><p><b>(c)</b> Because the sampled cosine energies and degeneracies differ, frontier gaps and transition multiplicities can differ even with the same local transfer <i>A</i>. A local probe can also see uniform ring densities versus structured chain standing waves.</p><p><b>(d)</b> Geometry, strain, unequal bonds, correlation, and selection rules must be controlled before attributing every spectral difference to topology. The comparison is strongest when several linked level and density predictions agree.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Ring versus chain experiment: 1 point for the requested physical principle; 1 point for defining the relevant state, labels, or boundary; 1 point for stating the assumption used in part (a).</li><li><b>Part (b), 3 points:</b> For Ring versus chain experiment: 1 point for the correct starting relation; 1 point for algebra that follows part (b)'s requested construction; 1 point for the resulting equation with symbols defined.</li><li><b>Part (c), 3 points:</b> For Ring versus chain experiment: 1 point for the requested evaluation; 1 point for a normalization, units, degeneracy, or limiting check suited to part (c); 1 point for its physical interpretation.</li><li><b>Part (d), 3 points:</b> For Ring versus chain experiment: 1 point for isolating the changed condition; 1 point for a justified new prediction; 1 point for the specific test or limitation requested in part (d).</li></ul><h4>Acceptable alternatives</h4><p>Numbering the ring wave numbers from zero to (N-1) is equivalent to signed labels. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Do not reuse periodic quantization after cutting the bond or infer that equal site count forces equal spectra.</p>"
 },
 "FRQ-20": {
  "page": 42,
  "why": "<p><b>(a)</b> The ring or chain model predicts ratios among multiple gaps, degeneracy patterns, orbital densities, and length trends. Those linked consequences provide more information than fitting one transition.</p><p><b>(b)</b> Fit <i>A</i> and any common <i>E<sub>0</sub></i> to a designated subset, noting that <i>E<sub>0</sub></i> cancels from transition energies. Reserve other transitions or molecular lengths for validation.</p><p><b>(c)</b> If different gaps demand incompatible <i>A</i>, the one-parameter Hamiltonian lacks relevant state dependence. The discrepancy may reflect unequal bonds, electron correlation, geometry, or coupling to vibrations; it is not repaired by changing an overall energy zero.</p><p><b>(d)</b> Add the smallest physically motivated term, such as alternating transfer or a residual electron-hole interaction. Predict a new splitting, length dependence, or intensity pattern and test it on data not used in the fit.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For From model to falsifiable test: 1 point for the requested physical principle; 1 point for defining the relevant state, labels, or boundary; 1 point for stating the assumption used in part (a).</li><li><b>Part (b), 3 points:</b> For From model to falsifiable test: 1 point for the correct starting relation; 1 point for algebra that follows part (b)'s requested construction; 1 point for the resulting equation with symbols defined.</li><li><b>Part (c), 3 points:</b> For From model to falsifiable test: 1 point for the requested evaluation; 1 point for a normalization, units, degeneracy, or limiting check suited to part (c); 1 point for its physical interpretation.</li><li><b>Part (d), 3 points:</b> For From model to falsifiable test: 1 point for isolating the changed condition; 1 point for a justified new prediction; 1 point for the specific test or limitation requested in part (d).</li></ul><h4>Acceptable alternatives</h4><p>Cross-validation, uncertainty estimates, or a perturbative residual-interaction treatment are acceptable refinements. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>Do not assign a separate free <i>A</i> to every line and still call the model predictive, or confuse a good fit with proof of literal independence.</p>"
 }
});
