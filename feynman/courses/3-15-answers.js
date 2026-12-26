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
  "why": "<p>The equal-bond model fixes the successive level spacings at <span class=\"fl-inline\">A,2A,A</span>. If two independently identified gaps imply different <span class=\"fl-inline\">A</span> values beyond the measurement uncertainty, the model has missed a contribution. Bond alternation can change relative spacings. A uniform change of <span class=\"fl-inline\">E_0</span> cancels from every gap, so multiple resolved levels can distinguish these effects.</p>",
  "other": {
   "A": "<p>Both endpoints of each transition have the same particle count. A common shift cancels.</p>",
   "C": "<p>Reversing the site order changes <span class=\"fl-inline\">s</span> to <span class=\"fl-inline\">-s</span>, leaving the cosine energy unchanged.</p>",
   "D": "<p>A change of basis within a degenerate level preserves all eigenvalues and energy differences.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 8,
  "why": "<p>The missing neighbors in the uniform chain give <span class=\"fl-inline\">a_0=a_{N+1}=0</span>. The first condition selects <span class=\"fl-inline\">a_n\\propto\\sin(knb)</span>, and the second requires <span class=\"fl-inline\">kb=j\\pi/(N+1)</span> for <span class=\"fl-inline\">1\\le j\\le N</span>. These real modes are orthogonal because the hopping matrix is symmetric and their eigenvalues are distinct for nonzero hopping. Indeed <span class=\"fl-inline\">(E_j-E_l)\\langle l|j\\rangle=0</span>.</p>",
  "other": {
   "A": "<p>This closes the chain into a ring and gives traveling Fourier modes.</p>",
   "B": "<p>Site one and site <span class=\"fl-inline\">N</span> are physical sites. Setting both amplitudes to zero and using the end equations would force the whole vector to vanish.</p>",
   "D": "<p>Reflecting the edge amplitudes into the fictitious sites changes the boundary equations and permits a constant mode.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 8,
  "why": "<p>At half filling of an even chain, the two frontier indices are <span class=\"fl-inline\">N/2</span> and <span class=\"fl-inline\">N/2+1</span>. Their cosine energies differ by</p><span class=\"fl-display\">\\Delta=4A\\sin\\frac{\\pi}{2(N+1)}.</span><p>It is positive and decreases toward <span class=\"fl-inline\">2\\pi A/(N+1)</span> for long chains. If this gap controls an allowed absorption, <span class=\"fl-inline\">\\lambda=hc/\\Delta</span> increases.</p>",
  "other": {
   "A": "<p>The allowed wave numbers become closer, with spacing <span class=\"fl-inline\">\\pi/[(N+1)b]</span>.</p>",
   "B": "<p>The two-site chain has this gap. At four sites the gap is already smaller.</p>",
   "C": "<p>For any finite positive even length the two distinct frontier indices give different cosine energies.</p>"
  }
 },
 "MCQ-14": {
  "answer": "B",
  "page": 9,
  "why": "<p>A spatial doublet can accommodate four spin-half electrons. Filling all four spin orbitals closes that group if the next energy lies above it. Removing one can leave an unpaired spin detectable through magnetic susceptibility or spin resonance. Residual interactions may still shift the spectrum.</p>",
  "other": {
   "A": "<p>The occupation count places no requirement on the interaction matrix elements.</p>",
   "C": "<p>Identical fermions can occupy each complete spin orbital at most once.</p>",
   "D": "<p>Adding an energy constant cannot create or destroy a gap.</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 9,
  "why": "<p>For a contribution proportional to <span class=\"fl-inline\">\\mathbf L\\cdot\\mathbf S</span>, the dimensionless eigenvalue is</p><span class=\"fl-display\">\\frac{j(j+1)-l(l+1)-s(s+1)}2.</span><p>For <span class=\"fl-inline\">s=1/2</span> the <span class=\"fl-inline\">j=l+1/2</span> and <span class=\"fl-inline\">j=l-1/2</span> levels split. Each holds <span class=\"fl-inline\">2j+1</span> identical nucleons of one species, so moving a level across a shell gap changes the cumulative count at closure.</p>",
  "other": {
   "A": "<p>The allowed projections remain <span class=\"fl-inline\">-j</span> through <span class=\"fl-inline\">j</span> regardless of the splitting strength.</p>",
   "B": "<p>The spin–orbit term acts on one-particle energies. Antisymmetry still limits occupations.</p>",
   "C": "<p>For <span class=\"fl-inline\">l=1</span> the two spin–orbit eigenvalues in units of <span class=\"fl-inline\">\\hbar^2</span> are <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">-1</span>, so the shifts differ.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 10,
  "why": "<p>The magnetic labels are <span class=\"fl-inline\">-5/2,-3/2,-1/2,1/2,3/2,5/2</span>. One identical fermion fits in each, giving <span class=\"fl-inline\">2j+1=6</span>. Including both proton and neutron labels doubles the count to twelve, whether those labels are treated separately or as two isospin projections.</p>",
  "other": {
   "A": "<p>Counting the five intervals between adjacent projections misses one endpoint.</p>",
   "B": "<p>The spin has already been coupled into <span class=\"fl-inline\">j</span>. The full set of magnetic projections determines the capacity.</p>",
   "D": "<p>Twelve would include both nucleon species. The question fixes one.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 10,
  "why": "<p>For independent particles <span class=\"fl-inline\">E_{ij}=\\epsilon_i+\\epsilon_j</span>. Therefore <span class=\"fl-inline\">E_{ab}+E_{cd}-E_{ac}-E_{bd}=0</span>. A measured nonzero combination rules out fixed additive orbital energies under this model. For two configurations isolated near a bare crossing, a residual off-diagonal element <span class=\"fl-inline\">V</span> opens a minimum gap <span class=\"fl-inline\">2|V|</span>.</p>",
  "other": {
   "B": "<p>A common energy offset cancels in any difference and in the four-energy test.</p>",
   "C": "<p>An overall phase has no effect on the level spacings or the measured probabilities.</p>",
   "D": "<p>Permuting particle labels changes neither occupations nor the energy of an identical-particle state.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 11,
  "why": "<p>For <span class=\"fl-inline\">H'=H+CI</span>, the identity commutes with <span class=\"fl-inline\">H</span>, so</p><span class=\"fl-display\">U'(t)=e^{-iCt/\\hbar}U(t).</span><p>The phase drops out of probabilities and <span class=\"fl-inline\">E'_f-E'_i=E_f-E_i</span>. A single-site substitution instead adds <span class=\"fl-inline\">C|n\\rangle\\langle n|</span>, which can shift different orbitals unequally.</p>",
  "other": {
   "A": "<p>Both energies acquire the same additive constant, so the difference stays fixed.</p>",
   "C": "<p>Each component gets the same extra phase. It cancels in the ratio of two components.</p>",
   "D": "<p>Within every degenerate space the added operator is a scalar multiple of the identity.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 11,
  "why": "<p>If <span class=\"fl-inline\">H|\\pm s\\rangle=E|\\pm s\\rangle</span> for distinct modes, linearity gives the same energy for any superposition. The combinations <span class=\"fl-inline\">(|s\\rangle+|-s\\rangle)/\\sqrt2</span> and <span class=\"fl-inline\">(|s\\rangle-|-s\\rangle)/(i\\sqrt2)</span> are real standing waves in the usual site convention. A specified preparation still has definite measurement probabilities in either basis.</p>",
  "other": {
   "A": "<p>A standing wave is also an energy eigenket since both components have the same energy.</p>",
   "C": "<p>Two new basis vectors spanning the old plane leave its dimension at two.</p>",
   "D": "<p>A clockwise orbital labels a mode. It cannot give an individual electron a permanent identity.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 12,
  "why": "<p>For an open chain with <span class=\"fl-inline\">N=3</span> and mode <span class=\"fl-inline\">j=2</span>, the normalized site vector is <span class=\"fl-inline\">(1,0,-1)/\\sqrt2</span>. The central site has zero probability while the other two each carry <span class=\"fl-inline\">1/2</span>. A node in one frontier orbital alone cannot determine chemical reactivity because other orbitals and the interacting partner also matter.</p>",
  "other": {
   "B": "<p>A vanishing component is a statement about a measurement probability. It specifies no trajectory.</p>",
   "C": "<p>The total norm sums contributions from every site, including those away from the node.</p>",
   "D": "<p>In the same three-site chain the lowest sine mode has nonzero amplitude at the center.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 12,
  "why": "<p>A spin reversal can be spread over many sites with a well-defined wave number and energy. Its long-wavelength dispersion gives <span class=\"fl-inline\">m^*=\\hbar^2/(2Ab^2)</span>. Two magnetic regions with the same spacing and different exchange strengths therefore give different effective masses to this collective excitation.</p>",
  "other": {
   "B": "<p>Exchange transfers the reversed orientation while the underlying atoms can stay at their lattice sites.</p>",
   "C": "<p>A Bloch superposition can have definite crystal momentum before a position measurement.</p>",
   "D": "<p>Moving one reversal to another site preserves the total spin projection in the isotropic model.</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 13,
  "why": "<p>Measure energies near <span class=\"fl-inline\">kb=0</span>, at <span class=\"fl-inline\">\\pi/2</span> and close to <span class=\"fl-inline\">\\pi</span>. The cosine predicts <span class=\"fl-inline\">0,2A,4A</span> and a vanishing slope at the edge. The small-<span class=\"fl-inline\">k</span> parabola instead gives <span class=\"fl-inline\">A\\pi^2</span> there. Fitting <span class=\"fl-inline\">A</span> near zero and checking the outer half of the zone can therefore test the assumed hopping range.</p>",
  "other": {
   "A": "<p>Both dispersions have zero energy at the origin, so that point alone cannot separate them.</p>",
   "C": "<p>A uniform energy offset does not change bandwidth or slopes.</p>",
   "D": "<p>A site count can constrain the wave-number grid but cannot determine the energy assigned to each mode.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 13,
  "why": "<p>A filled group has no vacant states within it. The least costly one-particle promotion costs <span class=\"fl-inline\">\\epsilon_{\\rm next}-\\epsilon_{\\rm last}</span> in this approximation. A marked jump in this cost at one closure differs from an alternating even–odd pattern across many adjacent particle numbers, which can signal pairing.</p>",
  "other": {
   "A": "<p>A difference between two one-particle levels does not determine the sum of all binding contributions.</p>",
   "B": "<p>Collective motion can mix configurations and have an energy different from the one-particle gap.</p>",
   "D": "<p>A repeated even–odd alternation can follow from pairing without a new shell closure at every step.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 14,
  "why": "<p>At fixed <span class=\"fl-inline\">j,m</span> one proton and one neutron can coexist because their charge labels differ. For instance, <span class=\"fl-inline\">j=3/2</span> offers four slots for each species. Isospin combines the bookkeeping, but the electric repulsion between protons breaks exact proton–neutron symmetry.</p>",
  "other": {
   "A": "<p>Within a given species two nucleons cannot occupy the same complete state.</p>",
   "B": "<p>A neutron's lack of electric charge does not remove its angular momentum projections.</p>",
   "D": "<p>Proton and neutron numbers need not agree. A paired occupation at every projection is not required.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 14,
  "why": "<p>A useful orbital model predicts several spacings or occupations with one set of parameters. Test those predictions, then mix configurations when residual interactions demand it. Distributing <span class=\"fl-inline\">N</span> fermions among <span class=\"fl-inline\">M</span> spin orbitals can require <span class=\"fl-inline\">\\binom{M}{N}</span> determinants. If the important configurations exceed the available basis size, test a controlled truncation for convergence.</p>",
  "other": {
   "A": "<p>Average interaction effects can already be included in the effective one-particle potential.</p>",
   "B": "<p>A superposition of orbital configurations can describe correlations even if one determinant is insufficient.</p>",
   "C": "<p>Independent fits to every spacing leave no common prediction to test.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 15,
  "why": "<p>With the gap included, <span class=\"fl-inline\">E(k)=\\Delta+2A[1-\\cos(kb)]</span>. At <span class=\"fl-inline\">k=0</span> only <span class=\"fl-inline\">\\Delta</span> remains. An allowed uniform resonance then occurs at angular frequency <span class=\"fl-inline\">\\Delta/\\hbar</span>, or ordinary frequency <span class=\"fl-inline\">\\Delta/h</span>.</p>",
  "other": {
   "B": "<p>The exchange contribution vanishes, but a positive anisotropy energy remains.</p>",
   "C": "<p>This is the energy at the alternating edge <span class=\"fl-inline\">kb=\\pi</span>.</p>",
   "D": "<p>The stated positive cost of leaving the easy axis raises the excitation energy.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 15,
  "why": "<p>The removed link contributed <span class=\"fl-inline\">A(|x_0\\rangle-|x_1\\rangle)(\\langle x_0|-\\langle x_1|)</span>. Deleting it removes the off-diagonal hop between 0 and 1 and reduces each endpoint's diagonal energy by <span class=\"fl-inline\">A</span>. On a nearest-neighbor line with no alternate path the probability current across the cut vanishes and a traveling packet reflects.</p>",
  "other": {
   "B": "<p>This bond connects site 0 to its remaining left neighbor.</p>",
   "C": "<p>The link between 1 and 2 sits beyond the cut and remains in the Hamiltonian.</p>",
   "D": "<p>Site 0 still couples to site <span class=\"fl-inline\">-1</span> on a long chain.</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 16,
  "why": "<p>Near <span class=\"fl-inline\">k=0</span>, <span class=\"fl-inline\">E\\simeq Ab^2k^2</span>. Doubling <span class=\"fl-inline\">A</span> doubles the curvature, so</p><span class=\"fl-display\">\\frac{m_{\\rm new}}{m_{\\rm old}}=\\frac{A}{2A}=\\frac12.</span><p>At the same nonzero small <span class=\"fl-inline\">k</span> the group velocity <span class=\"fl-inline\">\\hbar k/m^*</span> doubles.</p>",
  "other": {
   "A": "<p>The curvature doubles. The effective mass is inversely proportional to that curvature.</p>",
   "B": "<p>The spacing is fixed but the exchange energy still sets the kinetic scale.</p>",
   "D": "<p>Only the spacing enters quadratically. Exchange enters to the first power.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 16,
  "why": "<p>On a ring of <span class=\"fl-inline\">N&gt;3</span> sites there are <span class=\"fl-inline\">N</span> adjacent unordered pairs among <span class=\"fl-inline\">N(N-1)/2</span> distinct pairs. For uniformly distributed reversals the contact probability is <span class=\"fl-inline\">2/(N-1)</span>. It falls as the ring grows. A collision phase shift can still expose the interaction in an individual encounter.</p>",
  "other": {
   "A": "<p>Identical-particle symmetry is a constraint on the state at every density.</p>",
   "B": "<p>The local exchange strength was held fixed while the ring length changed.</p>",
   "C": "<p>Distinguishability is unrelated to how frequently two excitations encounter one another.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 17,
  "why": "<p>The dilute boson model admits <span class=\"fl-inline\">(a_k^\\dagger)^2|0\\rangle/\\sqrt2</span>. In a spin-half chain two reversals cannot occur on the same site. A wave with two quanta in the same extended momentum mode can still have support on distinct sites. Its exact contact amplitudes must satisfy the adjacent-bond equation.</p>",
  "other": {
   "B": "<p>Magnons in this approximation have bosonic mode occupations. A spinless-fermion occupancy rule would describe a different mode basis.</p>",
   "C": "<p>A momentum mode extends across many sites. A restriction on repeated sites is a different constraint.</p>",
   "D": "<p>At adjacency the two reversals share a bond. The separated product need not solve that equation.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 17,
  "why": "<p>Suppose two configurations share energy <span class=\"fl-inline\">E</span> and a residual interaction connects them by <span class=\"fl-inline\">V</span>. With equal diagonal corrections absorbed into <span class=\"fl-inline\">E</span>, the matrix</p><span class=\"fl-display\">\\begin{pmatrix}E&amp;V\\\\V^*&amp;E\\end{pmatrix}</span><p>has eigenvalues <span class=\"fl-inline\">E\\pm|V|</span>. Splittings that depend on which two orbitals are occupied provide evidence for corrections beyond a fixed one-particle sum.</p>",
  "other": {
   "A": "<p>Interactions between identical fermions must act within the appropriate exchange symmetry.</p>",
   "C": "<p>Adding a matrix element can rotate eigenvectors while leaving the Hilbert-space dimension unchanged.</p>",
   "D": "<p>A common shift is a special case. An allowed off-diagonal element produces an energy separation.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 18,
  "why": "<p>The occupied spin orbitals are <span class=\"fl-inline\">\\phi\\uparrow</span> and <span class=\"fl-inline\">\\phi\\downarrow</span>. The joint spatial factor <span class=\"fl-inline\">\\phi(1)\\phi(2)</span> is symmetric. Multiplying it by</p><span class=\"fl-display\">\\chi_S=\\frac{|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle}{\\sqrt2}</span><p>makes the full two-electron state antisymmetric and normalized for a normalized orbital.</p>",
  "other": {
   "A": "<p>Two copies of the same complete spin orbital yield a vanishing antisymmetrized state.</p>",
   "B": "<p>The two electrons share the same spatial probability distribution. Spin provides the distinct labels.</p>",
   "D": "<p>A symmetric spin factor times the shared symmetric spatial factor would give the wrong exchange sign.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 18,
  "why": "<p>Number the remaining sites <span class=\"fl-inline\">1</span> through <span class=\"fl-inline\">6</span>. The absent neighbors give <span class=\"fl-inline\">\\sin(0)=0</span> and <span class=\"fl-inline\">\\sin(7kb)=0</span>, so <span class=\"fl-inline\">kb=\\pi s/7</span> with <span class=\"fl-inline\">s=1,\\ldots,6</span>. The six energies are distinct for nonzero uniform hopping because cosine is strictly decreasing on <span class=\"fl-inline\">(0,\\pi)</span>. The two ring doublets are gone.</p>",
  "other": {
   "A": "<p>The ring grid requires the link that has just been removed.</p>",
   "B": "<p>The separation of the two extrapolated nodes is seven spacings. At <span class=\"fl-inline\">s=6</span> this proposed grid also gives a zero sine vector.</p>",
   "C": "<p>The <span class=\"fl-inline\">s=0</span> input vanishes on every site and cannot replace the highest sine mode.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 19,
  "why": "<p>Shift site zero by <span class=\"fl-inline\">\\delta</span> in the six-site ring. In either traveling-wave doublet, both modes have amplitude <span class=\"fl-inline\">1/\\sqrt6</span> there. The restricted perturbation is</p><span class=\"fl-display\">\\frac{\\delta}{6}\\begin{pmatrix}1&amp;1\\\\1&amp;1\\end{pmatrix}.</span><p>A combination with a node stays fixed, while the other shifts by <span class=\"fl-inline\">\\delta/3</span> to first order. In contrast, a uniform real change of all equal bonds retains translation symmetry and the opposite-wave degeneracy.</p>",
  "other": {
   "A": "<p>Degenerate perturbation theory requires the off-diagonal terms as well as the two diagonal shifts.</p>",
   "B": "<p>One linear combination has zero amplitude at the changed site and is unaffected.</p>",
   "D": "<p>The two first-order shifts sum to the trace <span class=\"fl-inline\">\\delta/3</span>, which is nonzero.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 19,
  "why": "<p>In the six-site model the promotion removes one contribution <span class=\"fl-inline\">E_0-A</span> and adds <span class=\"fl-inline\">E_0+A</span>. The increase is</p><span class=\"fl-display\">(E_0+A)-(E_0-A)=2A.</span><p>The bare orbital gap need not equal the first observed optical line because interactions can shift excited configurations and the dipole matrix element can vanish.</p>",
  "other": {
   "B": "<p>Each orbital belongs to a doublet, but the two doublets have different energies.</p>",
   "C": "<p>This is the ground-state energy of all six electrons. A promotion requires an energy difference.</p>",
   "D": "<p>The full bandwidth connects <span class=\"fl-inline\">s=0</span> and <span class=\"fl-inline\">s=3</span>, a different pair of endpoints.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 19,
  "why": "<p>Use three identical two-site cells and real positive transfers <span class=\"fl-inline\">t_1,t_2</span>. At cell phase <span class=\"fl-inline\">q=0,\\pm2\\pi/3</span> the energies are</p><span class=\"fl-display\">E_\\pm=E_0\\pm|t_1+t_2e^{iq}|.</span><p>Opposite <span class=\"fl-inline\">q</span> values still have equal energies. For <span class=\"fl-inline\">t_{1,2}=A\\pm\\delta</span> the frontier gap is <span class=\"fl-inline\">2\\sqrt{A^2+3\\delta^2}</span>. Changing only <span class=\"fl-inline\">E_0</span> could never change this measured spacing.</p>",
  "other": {
   "A": "<p>Translation by two sites remains a symmetry, and real hopping preserves equal energies for opposite cell wave numbers.</p>",
   "B": "<p>Alternation changes the magnitude of the intersite coupling in the two-site cell. The separation of the two inner energies varies with <span class=\"fl-inline\">\\delta</span>.</p>",
   "C": "<p>Three cells with two basis sites still supply exactly six spatial orbitals.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 20,
  "why": "<p>With nine physical sites, the two missing neighbors are <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">10</span>. The nonzero modes have <span class=\"fl-inline\">kb=s\\pi/10</span> for <span class=\"fl-inline\">s=1,\\ldots,9</span>. Their orthogonality follows from the finite sine sum</p><span class=\"fl-display\">\\sum_{n=1}^{9}\\sin\\frac{s\\pi n}{10}\\sin\\frac{r\\pi n}{10}=5\\delta_{sr}.</span><p>This follows by writing each product as half the difference of two cosines and summing the geometric series.</p>",
  "other": {
   "A": "<p>The zero-index sine has zero norm.</p>",
   "C": "<p>Index ten gives <span class=\"fl-inline\">\\sin(\\pi n)=0</span> on every integer site.</p>",
   "D": "<p>This wave-number spacing belongs to a periodic ring. It does not impose both open-chain nodes.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 20,
  "why": "<p>In the uniform half-filled model an even segment of length <span class=\"fl-inline\">N</span> has gap <span class=\"fl-inline\">4A\\sin[\\pi/(2N+2)]</span>. Splitting an even chain into two shorter even segments therefore increases each segment's gap. An allowed transition set by that gap moves toward shorter wavelength because <span class=\"fl-inline\">\\lambda=hc/\\Delta E</span>.</p>",
  "other": {
   "B": "<p>Shorter coherent segments have more widely spaced allowed wave numbers near the middle of the band.</p>",
   "C": "<p>Each segment now has its own boundary condition and its own level grid.</p>",
   "D": "<p>Zero transmission across a broken link is compatible with a finite internal excitation energy on either side.</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 21,
  "why": "<p>In a shell with six spin orbitals, removing two electrons leaves four particles in six slots. Before accounting for correlations there are <span class=\"fl-inline\">\\binom64=15</span> occupation patterns. A partly filled shell can admit low-energy transitions or a magnetic response from unpaired spins. The ground-state spin depends on interactions.</p>",
  "other": {
   "A": "<p>Removing particles leaves the exchange statistics of the remaining electrons unchanged.</p>",
   "C": "<p>Four electrons can form paired or unpaired configurations. Their number alone does not determine the total spin.</p>",
   "D": "<p>Six available spin orbitals with four occupants leave two vacancies.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 21,
  "why": "<p>At fixed <span class=\"fl-inline\">l&gt;0</span>, the <span class=\"fl-inline\">j=l+1/2</span> and <span class=\"fl-inline\">j=l-1/2</span> partners have capacities <span class=\"fl-inline\">2l+2</span> and <span class=\"fl-inline\">2l</span> per nucleon species. Removing the spin–orbit splitting groups these capacities together in the central-field model. A large gap that depended on moving one partner can disappear, changing predicted shell closures.</p>",
  "other": {
   "A": "<p>The removed term distinguished the two alignments of spin with orbital angular momentum.</p>",
   "B": "<p>The capacity of a complete angular momentum multiplet is <span class=\"fl-inline\">2j+1</span> for one species.</p>",
   "D": "<p>Rotational symmetry still gives magnetic substates. Without spin–orbit splitting additional states can coincide.</p>"
  }
 },
 "MCQ-41": {
  "answer": "D",
  "page": 22,
  "why": "<p>For <span class=\"fl-inline\">j=5/2</span> the allowed projections run in unit steps from <span class=\"fl-inline\">-5/2</span> to <span class=\"fl-inline\">+5/2</span>, giving six states. Each projection has a proton and a neutron slot,</p><span class=\"fl-display\">2(2j+1)=2(6)=12.</span><p>Using an isospin projection in place of the species name counts the same twelve complete states.</p>",
  "other": {
   "A": "<p>Six is the capacity of one species at this <span class=\"fl-inline\">j</span>.</p>",
   "B": "<p>The magnetic quantum number has <span class=\"fl-inline\">2j+1</span> possible values. Counting only <span class=\"fl-inline\">2j</span> omits one endpoint per species.</p>",
   "C": "<p>Total <span class=\"fl-inline\">j</span> already incorporates spin. An additional spin multiplier would count each state twice.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 22,
  "why": "<p>In a phase convention with real <span class=\"fl-inline\">V</span>, two configurations of equal diagonal energy <span class=\"fl-inline\">E_0</span> have symmetric and antisymmetric eigenstates with energies <span class=\"fl-inline\">E_0+V</span> and <span class=\"fl-inline\">E_0-V</span>. The splitting <span class=\"fl-inline\">\\Delta E=2|V|</span> measures the coupling magnitude. An avoided gap of <span class=\"fl-inline\">6\\,\\mathrm{meV}</span> at equal diagonal energies would give <span class=\"fl-inline\">|V|=3\\,\\mathrm{meV}</span>.</p>",
  "other": {
   "A": "<p>Relabeling configurations only permutes their matrix representation. It cannot create a gap.</p>",
   "B": "<p>Adding a multiple of the identity leaves the eigenvalues equal.</p>",
   "C": "<p>Different diagonal entries can separate the energies, but the original configurations would remain the eigenvectors.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 23,
  "why": "<p>In the independent model the shift is <span class=\"fl-inline\">\\delta E=n_a\\delta</span> for occupation <span class=\"fl-inline\">n_a</span> of the changed orbital. A transition that adds one occupant to it gains <span class=\"fl-inline\">\\delta</span> in energy cost. A uniform change of every site energy at fixed particle number cancels in gaps, while a local substitution can also mix orbitals.</p>",
  "other": {
   "A": "<p>Cancellation requires equal occupation of the shifted orbital at both ends of the transition.</p>",
   "C": "<p>A configuration with the orbital empty receives no direct shift from its energy.</p>",
   "D": "<p>Changing the energy of an occupied orbital can affect measurable gaps even if all quantum labels stay fixed.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 23,
  "why": "<p>For degenerate ring modes let <span class=\"fl-inline\">P</span> project onto the pair. Diagonalize <span class=\"fl-inline\">PVP</span> to find the first-order shifts. A perturbation at one site favors real combinations with a node or an antinode there. If the eigenvalues split, the perturbed patterns are fixed up to phases even though the original basis was arbitrary.</p>",
  "other": {
   "B": "<p>Off-diagonal elements can be of the same order as the diagonal shifts and must be included.</p>",
   "C": "<p>A real local defect can couple opposite traveling waves, selecting standing combinations.</p>",
   "D": "<p>First-order degenerate perturbation theory requires vectors inside the original degenerate subspace.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 24,
  "why": "<p>A strictly local coupling <span class=\"fl-inline\">V=t|R\\rangle\\langle n|+\\mathrm{h.c.}</span> connects site <span class=\"fl-inline\">n</span> to a reagent orbital <span class=\"fl-inline\">R</span>. For an initial chain orbital <span class=\"fl-inline\">|\\psi\\rangle</span> orthogonal to <span class=\"fl-inline\">R</span> the transfer amplitude is <span class=\"fl-inline\">t\\langle n|\\psi\\rangle</span>. A node cancels that contribution. Other orbitals, geometry and correlations can still affect the reaction.</p>",
  "other": {
   "A": "<p>The matrix element scales with the local amplitude, which vanishes even if the phase changes across the node.</p>",
   "B": "<p>Another orbital can have nonzero weight on the same site, and a reagent can overlap several sites.</p>",
   "D": "<p>Adding a constant to the orbital energies leaves the node position unchanged.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 24,
  "why": "<p>In two locally uniform magnetic regions the low-momentum masses satisfy</p><span class=\"fl-display\">\\frac{m_2^*}{m_1^*}=\\frac{A_1 b_1^2}{A_2 b_2^2}.</span><p>This follows from <span class=\"fl-inline\">m^*=\\hbar^2/E''(0)</span>. A different curvature changes the group velocity at given small wave number and can affect propagation across the interface.</p>",
  "other": {
   "B": "<p>The exchange energy can change while the lattice spacing and site density remain fixed.</p>",
   "C": "<p>The elementary charge is independent of the collective mode's dispersion.</p>",
   "D": "<p>Altering the energetic cost of a spin wave does not impose a new exchange symmetry.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 25,
  "why": "<p>For hopping to neighbors one and two spacings away, the excitation energy can contain the two contributions</p><span class=\"fl-display\">2A_1(1-\\cos q)+2A_2(1-\\cos 2q),</span><p>where <span class=\"fl-inline\">q=kb</span>. Near zero only the coefficient <span class=\"fl-inline\">A_1+4A_2</span> of <span class=\"fl-inline\">q^2</span> is fixed by curvature. At <span class=\"fl-inline\">q=\\pi</span> the second term vanishes. Data near that edge can test a nearest-neighbor fit made at small <span class=\"fl-inline\">q</span>.</p>",
  "other": {
   "A": "<p>Several microscopic couplings can give the same coefficient of <span class=\"fl-inline\">k^2</span>.</p>",
   "C": "<p>Higher powers of <span class=\"fl-inline\">k</span> can alter the zone edge while leaving the leading curvature unchanged.</p>",
   "D": "<p>The collision phase needs a two-excitation interaction or boundary condition that the one-magnon measurement does not determine.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 25,
  "why": "<p>Let pairing lower an even system's energy by <span class=\"fl-inline\">\\Delta_p</span> compared with a smooth reference and leave its odd neighbor unchanged. Then <span class=\"fl-inline\">E(N)-E(N-1)</span> acquires alternating corrections <span class=\"fl-inline\">-\\Delta_p,+\\Delta_p</span>. A shell closure can still produce a separate larger jump at one particular filling.</p>",
  "other": {
   "B": "<p>The correction depends on how many particles can form pairs, so it varies with occupation.</p>",
   "C": "<p>Correlations change the energies of antisymmetric many-fermion states while preserving the particle statistics.</p>",
   "D": "<p>Pairing may blur a gap signature, but a large shell spacing can still be resolved.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 26,
  "why": "<p>Label each of <span class=\"fl-inline\">2j+1</span> angular states by either isospin projection. The full capacity becomes <span class=\"fl-inline\">2(2j+1)</span> while antisymmetry still applies to the complete labels. Electric repulsion singles out proton pairs, so adding the Coulomb interaction breaks exact isospin symmetry in the physical spectrum.</p>",
  "other": {
   "A": "<p>Counting <span class=\"fl-inline\">2j+1</span> alone omits the two distinct isospin projections.</p>",
   "B": "<p>Exchange acts on spatial, spin and isospin labels together.</p>",
   "C": "<p>Isospin is a symmetry assumption for the modeled interactions. Coulomb forces distinguish the charges.</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 26,
  "why": "<p>Two configurations can form an accurate basis for a mixed state <span class=\"fl-inline\">|\\psi\\rangle=c_1|1\\rangle+c_2|2\\rangle</span>. In an isolated two-state model the measured energy separation <span class=\"fl-inline\">\\Delta E</span> gives <span class=\"fl-inline\">|V|=\\Delta E\\,|c_1 c_2|</span> for normalized components. If many other configurations carry appreciable weight, enlarge the basis and check convergence of the predicted gaps.</p>",
  "other": {
   "A": "<p>A basis is useful precisely because its vectors can be combined to describe states with correlations.</p>",
   "B": "<p>Near an avoided crossing even the smaller component can matter strongly for transition amplitudes.</p>",
   "D": "<p>A stationary eigenstate can be a superposition of configurations of the approximate Hamiltonian with one definite total energy.</p>"
  }
 },
 "FRQ-01": {
  "page": 27,
  "why": "<p><b>(a)</b> Subtract the aligned-state energy and let <span class=\"fl-inline\">P_{j,j+1}</span> exchange the two neighboring spins. With <span class=\"fl-inline\">A&gt;0</span> write <span class=\"fl-inline\">H=A\\sum_j(1-P_{j,j+1})</span>. On a ket <span class=\"fl-inline\">|n\\rangle</span> with one reversal, only its left and right bonds connect unlike spins. Hence</p><span class=\"fl-display\">H|n\\rangle=2A|n\\rangle-A|n-1\\rangle-A|n+1\\rangle.</span><p><b>(b)</b> For <span class=\"fl-inline\">N</span> sites take <span class=\"fl-inline\">C_n=e^{iknb}/\\sqrt N</span>, where <span class=\"fl-inline\">e^{ikNb}=1</span>. Dividing the site equation by <span class=\"fl-inline\">C_n</span> yields</p><span class=\"fl-display\">E=2A-A(e^{ikb}+e^{-ikb})</span><span class=\"fl-display\">=2A[1-\\cos(kb)].</span><p>Wave numbers differing by <span class=\"fl-inline\">2\\pi/b</span> give identical amplitudes. The uniform mode has zero exchange energy.</p><p><b>(c)</b> For <span class=\"fl-inline\">|kb|\\ll1</span>, <span class=\"fl-inline\">E\\simeq Ab^2k^2</span>. Comparing to <span class=\"fl-inline\">\\hbar^2k^2/(2m^*)</span> and differentiating the exact band give</p><span class=\"fl-display\">m^*=\\frac{\\hbar^2}{2Ab^2},\\qquad v_g=\\frac{2Ab}\\hbar\\sin(kb).</span><p>Thus <span class=\"fl-inline\">v_g\\simeq\\hbar k/m^*</span> near zero. The velocity has units of length per time and vanishes at the zone edge.</p><p><b>(d)</b> For a constant easy-axis gap <span class=\"fl-inline\">\\Delta&gt;0</span>, the new band is <span class=\"fl-inline\">\\Delta+2A[1-\\cos(kb)]</span>. A uniform-mode probe should find a threshold at <span class=\"fl-inline\">\\omega=\\Delta/\\hbar</span> when it couples to the mode. Momentum-resolved scattering can check that the curvature stays fixed under this simple shift.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Subtract the aligned reference. Identify the two active bonds. Get the diagonal term and both hopping signs.</li><li><b>Part (b), 3 points.</b> Choose a periodic plane wave. Evaluate the neighbor phases. Obtain the full cosine dispersion.</li><li><b>Part (c), 3 points.</b> Expand at long wavelength. Identify the effective mass. Derive and check the group velocity.</li><li><b>Part (d), 3 points.</b> Add a positive gap. Evaluate the new zero-wave-number energy. Relate the prediction to a measurement.</li></ul><h4>Alternative approach</h4><p>Equivalent exchange-Hamiltonian constants or opposite hopping-sign conventions are acceptable when the aligned state and resulting band are identified consistently.</p><h4>Common errors</h4><p>Common mistakes are counting every bond as active, losing the diagonal <i>2A</i>, or matching the cosine expansion to mass with the reciprocal inverted.</p>"
 },
 "FRQ-02": {
  "page": 28,
  "why": "<p><b>(a)</b> A fixed phase of <span class=\"fl-inline\">e^{i(kx-\\omega t)}</span> travels at <span class=\"fl-inline\">v_{\\rm ph}=\\omega/k</span> for <span class=\"fl-inline\">k\\ne0</span>. For nearby components the beat phase <span class=\"fl-inline\">\\Delta k\\,x-\\Delta\\omega\\,t</span> travels at <span class=\"fl-inline\">\\Delta\\omega/\\Delta k</span>. Its limit <span class=\"fl-inline\">v_g=d\\omega/dk</span> describes a narrow packet's envelope.</p><p><b>(b)</b> Using <span class=\"fl-inline\">\\omega=2A[1-\\cos(kb)]/\\hbar</span>,</p><span class=\"fl-display\">v_g(k_0)=\\frac{2Ab}{\\hbar}\\sin(k_0b).</span><p>For <span class=\"fl-inline\">A&gt;0</span> the largest positive speed occurs at <span class=\"fl-inline\">k_0b=\\pi/2</span> in the first zone. It vanishes at the center and edges.</p><p><b>(c)</b> Expand <span class=\"fl-inline\">E(k_0+q)=E(k_0)+E'q+E''q^2/2+\\cdots</span>. The linear term translates the packet, and the quadratic term gives a velocity spread</p><span class=\"fl-display\">\\Delta v\\simeq\\frac{|E''(k_0)|}{\\hbar}\\Delta k,</span><span class=\"fl-display\">E''(k_0)=2Ab^2\\cos(k_0b).</span><p>Reversing the curvature reverses the ordering of velocities. An initially unchirped packet can broaden for either sign. Near the inflection point higher derivatives matter.</p><p><b>(d)</b> Near zero, <span class=\"fl-inline\">v_g\\simeq2Ab^2 k_0/\\hbar</span> with positive curvature. At <span class=\"fl-inline\">k_0=\\pi/b+q_0</span>, <span class=\"fl-inline\">v_g\\simeq-2Ab^2q_0/\\hbar</span> with negative curvature. Both exact edge-centered packets have zero central velocity. Equally narrow unchirped packets near those extrema have the same leading magnitude of dispersion.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify a constant phase. Use interference of nearby modes. Distinguish the envelope velocity.</li><li><b>Part (b), 3 points.</b> Use the angular frequency. Differentiate with the spacing factor. Identify the speed extrema.</li><li><b>Part (c), 3 points.</b> Expand in deviations from the center. Find the signed curvature. Connect its magnitude to velocity spread.</li><li><b>Part (d), 3 points.</b> Derive the low-wave-number behavior. Expand around the upper edge. Compare the speeds and curvature signs.</li></ul><h4>Alternative approach</h4><p>A real-space finite-difference evolution or Fourier superposition is an acceptable derivation if it uses the same dispersion and identifies the envelope.</p><h4>Common errors</h4><p>Do not assign (dE/dk) directly as a velocity without dividing by ℏ, and do not treat a single plane wave as a localized packet.</p>"
 },
 "FRQ-03": {
  "page": 28,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">|m,n\\rangle</span> for two flipped sites with <span class=\"fl-inline\">m&lt;n</span> and set <span class=\"fl-inline\">z_j=e^{ik_jb}</span>. In this ordered region take</p><span class=\"fl-display\">a_{mn}=A_{12}z_1^mz_2^n+A_{21}z_2^mz_1^n.</span><p>Interchanging the coordinates extends the state to the other region. The coefficient ratio inside this region remains to be determined.</p><p><b>(b)</b> For <span class=\"fl-inline\">n&gt;m+1</span> each reversal has two independent active bonds. Dividing the four-hop equation by a traveling product gives</p><span class=\"fl-display\">E=4A-A\\sum_{j=1}^2(z_j+z_j^{-1})</span><span class=\"fl-display\">=2A\\sum_{j=1}^2[1-\\cos(k_jb)].</span><p>Interchanging the two wave numbers has no effect on this energy.</p><p><b>(c)</b> At adjacency the two inner spins are equal. The shared bond drops out, leaving</p><span class=\"fl-display\">(E-2A)a_{m,m+1}</span><span class=\"fl-display\">=-A(a_{m-1,m+1}+a_{m,m+2}).</span><p>Cancel <span class=\"fl-inline\">(z_1z_2)^m</span> and use the separated energy. The coefficient of <span class=\"fl-inline\">A_{12}</span> is proportional to <span class=\"fl-inline\">1+z_1z_2-2z_2</span> and that of <span class=\"fl-inline\">A_{21}</span> interchanges the labels. Thus, when the denominator is nonzero,</p><span class=\"fl-display\">\\frac{A_{21}}{A_{12}}=-\\frac{1+z_1z_2-2z_2}{1+z_1z_2-2z_1}.</span><p>For real momenta, dividing both factors by <span class=\"fl-inline\">e^{i(k_1+k_2)b/2}</span> makes them conjugates, giving unit modulus.</p><p><b>(d)</b> Real wave numbers span a scattering continuum. For a bound pair with dimensionless total phase <span class=\"fl-inline\">Q</span>, try <span class=\"fl-inline\">a_{mn}\\propto e^{iQ(m+n)/2}r^{n-m-1}</span> on a long chain. With <span class=\"fl-inline\">c=\\cos(Q/2)</span> the contact and bulk energies are <span class=\"fl-inline\">2A-2Acr</span> and <span class=\"fl-inline\">4A-2Ac(r+r^{-1})</span>. Equality yields <span class=\"fl-inline\">r=c</span> and</p><span class=\"fl-display\">E_{\\rm pair}=2A(1-c^2)=A(1-\\cos Q).</span><p>For <span class=\"fl-inline\">0&lt;|c|&lt;1</span> the relative wave decays, corresponding to complex momenta. It lies below the continuum threshold <span class=\"fl-inline\">4A(1-|c|)</span> at that momentum. Spectroscopy can look for this separate branch. At <span class=\"fl-inline\">c=0</span> the limiting state has only adjacent pairs.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use ordered distinct sites. Superpose both momentum assignments. Distinguish exchange continuation from the contact condition.</li><li><b>Part (b), 3 points.</b> Count four active bonds. Insert the forward and backward phases. Derive the additive energy.</li><li><b>Part (c), 3 points.</b> Derive the two-hop contact equation. Reduce its coefficients. Solve for the elastic ratio.</li><li><b>Part (d), 3 points.</b> Distinguish traveling and decaying relative motion. Explain the bound branch at fixed total momentum. Propose a spectral test.</li></ul><h4>Alternative approach</h4><p>An equivalent Bethe-ansatz coefficient convention earns full credit if the ordered region, coefficient ratio, and exchange continuation are defined consistently.</p><h4>Common errors</h4><p>Typical errors are setting the two coefficients equal before using the contact equation, antisymmetrizing the magnons, double counting both coordinate orderings, or interpreting a phase shift as energy nonconservation.</p>"
 },
 "FRQ-04": {
  "page": 29,
  "why": "<p><b>(a)</b> Put <span class=\"fl-inline\">u=\\phi(1)\\chi(2)</span> and <span class=\"fl-inline\">v=\\chi(1)\\phi(2)</span>. Since <span class=\"fl-inline\">\\langle u|v\\rangle=|s|^2</span>, the normalized states are</p><span class=\"fl-display\">\\Psi_\\pm=\\frac{u\\pm v}{\\sqrt{2(1\\pm|s|^2)}}.</span><p>Exchange interchanges <span class=\"fl-inline\">u</span> and <span class=\"fl-inline\">v</span>, giving parity <span class=\"fl-inline\">+1</span> or <span class=\"fl-inline\">-1</span> respectively.</p><p><b>(b)</b> For identical orbitals the plus state is <span class=\"fl-inline\">\\phi(1)\\phi(2)</span>. The antisymmetric numerator vanishes before normalization, so the repeated orbital cannot give an antisymmetric spatial state. One cannot substitute into the minus denominator and normalize the zero vector.</p><p><b>(c)</b> Electrons require antisymmetry of the complete state. Pair the symmetric spatial product with</p><span class=\"fl-display\">\\chi_S=\\frac{|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle}{\\sqrt2}.</span><p>The two spin orbitals differ. Parallel spins would instead require an antisymmetric spatial state.</p><p><b>(d)</b> For <span class=\"fl-inline\">H\\simeq h(1)+h(2)</span>, products of one-particle eigenstates have approximate energy <span class=\"fl-inline\">\\epsilon_\\phi+\\epsilon_\\chi</span>. Their permitted exchange combinations have the same sum. Particle identity and antisymmetry persist. Residual interactions can mix configurations or shift their energies.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Form both exchanged products. Choose the two exchange signs. Normalize including the overlap.</li><li><b>Part (b), 3 points.</b> Simplify the symmetric state. Show cancellation of the antisymmetric numerator. Interpret the occupancy constraint.</li><li><b>Part (c), 3 points.</b> Apply exchange to the full state. Construct the spin singlet. Explain why parallel spins cannot share the orbital.</li><li><b>Part (d), 3 points.</b> Give the independent energy rule. Retain exchange symmetry. State a limit of independence.</li></ul><h4>Alternative approach</h4><p>Slater-determinant notation or occupation-number notation earns full credit when the corresponding exchange symmetry is explicitly explained.</p><h4>Common errors</h4><p>Do not count two spin orientations again if the quoted orbital label already includes spin, and do not attribute Pauli exclusion to an assumed repulsive potential.</p>"
 },
 "FRQ-05": {
  "page": 30,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">a_n=e^{iknb}/\\sqrt6</span>. Closing the ring requires <span class=\"fl-inline\">e^{i6kb}=1</span>, so <span class=\"fl-inline\">k_s=2\\pi s/(6b)</span> for <span class=\"fl-inline\">s</span> modulo six. The two neighbors contribute <span class=\"fl-inline\">2\\cos(k_sb)a_n</span>. For hopping <span class=\"fl-inline\">-A</span> this gives</p><span class=\"fl-display\">E_s=E_0-2A\\cos(2\\pi s/6).</span><p><b>(b)</b> For <span class=\"fl-inline\">A&gt;0</span> the levels in order are <span class=\"fl-inline\">E_0-2A</span> at <span class=\"fl-inline\">s=0</span>, <span class=\"fl-inline\">E_0-A</span> at <span class=\"fl-inline\">s=\\pm1</span>, <span class=\"fl-inline\">E_0+A</span> at <span class=\"fl-inline\">s=\\pm2</span>, and <span class=\"fl-inline\">E_0+2A</span> at <span class=\"fl-inline\">s=3</span>. Spatial multiplicities are <span class=\"fl-inline\">1,2,2,1</span>. The three lowest orbitals each receive two electrons with opposite spin.</p><p><b>(c)</b> Summing the occupied energies gives</p><span class=\"fl-display\">E_{\\rm gs}=2(E_0-2A)+4(E_0-A)</span><span class=\"fl-display\">=6E_0-8A.</span><p>Promoting from <span class=\"fl-inline\">s=\\pm1</span> to <span class=\"fl-inline\">s=\\pm2</span> costs <span class=\"fl-inline\">(E_0+A)-(E_0-A)=2A</span>. This gap is independent of the on-site energy.</p><p><b>(d)</b> Electron repulsion and configuration mixing can split excitations that have equal orbital promotion costs. Bond relaxation and molecular vibration can shift lines or add sidebands. These effects can upset the fixed gap ratios even if one observed spacing determines <span class=\"fl-inline\">A</span> accurately.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Impose six-site periodicity. Give the distinct wave numbers. Insert both neighbor phases.</li><li><b>Part (b), 3 points.</b> List energies in order. Identify the two doublets and two isolated orbitals. Fill the six electrons.</li><li><b>Part (c), 3 points.</b> Weight energies by actual occupation. Evaluate the ground-state total. Compute the lowest promotion energy.</li><li><b>Part (d), 3 points.</b> Identify a many-electron limitation. Identify a structural or vibrational limitation. Relate the omissions to a spectral feature.</li></ul><h4>Alternative approach</h4><p>Using indices <i>s=0,1,2,3,4,5</i> instead of signed indices is equivalent if paired energies and occupations are mapped correctly.</p><h4>Common errors</h4><p>Common mistakes include treating energy degeneracy as one orbital, forgetting spin capacity, filling the highest level first, or retaining <i>E<sub>0</sub></i> in a transition difference.</p>"
 },
 "FRQ-06": {
  "page": 31,
  "why": "<p><b>(a)</b> Choose the substituted site as the origin. The perturbation is <span class=\"fl-inline\">V=\\delta|0\\rangle\\langle0|</span> with real <span class=\"fl-inline\">\\delta</span>. It alters only one diagonal element of the six-dimensional site Hamiltonian. It breaks one-site translation symmetry without changing the hopping terms.</p><p><b>(b)</b> A normalized traveling wave has <span class=\"fl-inline\">|\\langle0|s\\rangle|^2=1/6</span>. For either isolated level <span class=\"fl-inline\">s=0,3</span>, the shift is <span class=\"fl-inline\">\\langle s|V|s\\rangle=\\delta/6</span> to first order.</p><p><b>(c)</b> In the ordered pair <span class=\"fl-inline\">|s\\rangle,|-s\\rangle</span> with <span class=\"fl-inline\">s=1</span> or <span class=\"fl-inline\">2</span>, all four projected matrix elements equal <span class=\"fl-inline\">\\delta/6</span>. Thus</p><span class=\"fl-display\">V_{\\rm pair}=\\frac{\\delta}{6}\\begin{pmatrix}1&amp;1\\\\1&amp;1\\end{pmatrix}.</span><p>The sum and difference divided by <span class=\"fl-inline\">\\sqrt2</span> are eigenvectors. The sum has shift <span class=\"fl-inline\">\\delta/3</span> and the difference zero, since it has a node at site zero.</p><p><b>(d)</b> Splitting the two pairs changes candidate transition frequencies. The selected combinations have local weights <span class=\"fl-inline\">1/3</span> and zero at the substituted site. The first-order shifts over the six states sum to</p><span class=\"fl-display\">2(\\delta/6)+2(\\delta/3+0)=\\delta,</span><p>which matches the trace of <span class=\"fl-inline\">V</span>. Which transitions are visible still depends on the probe.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Choose or label the affected site. Construct its projector with the correct coefficient. Identify the symmetry change.</li><li><b>Part (b), 3 points.</b> Normalize the traveling mode. Evaluate its local weight. Compute the isolated-level shift.</li><li><b>Part (c), 3 points.</b> Retain both off-diagonal terms. Diagonalize the matrix in the doublet. Associate both shifts with the corresponding modes.</li><li><b>Part (d), 3 points.</b> Predict a spectral change. Resolve the density contrast. Check the total shift or qualify visibility.</li></ul><h4>Alternative approach</h4><p>Any translated choice of perturbed site or consistent real standing-wave basis is equivalent.</p><h4>Common errors</h4><p>Do not apply nondegenerate perturbation theory separately to arbitrary vectors of a degenerate subspace, and do not claim a local perturbation adds <i>δ</i> to every level.</p>"
 },
 "FRQ-07": {
  "page": 32,
  "why": "<p><b>(a)</b> On sites <span class=\"fl-inline\">1,\\ldots,N</span> use fictitious neighbors <span class=\"fl-inline\">a_0=a_{N+1}=0</span> to remove the two missing hops. The first boundary selects a sine and the second sets</p><span class=\"fl-display\">q_s=k_sb=\\frac{\\pi s}{N+1},\\quad s=1,\\ldots,N.</span><p>The normalized coefficients are <span class=\"fl-inline\">a_n^{(s)}=\\sqrt{2/(N+1)}\\sin(nq_s)</span> since the sum of the squared sines is <span class=\"fl-inline\">(N+1)/2</span>.</p><p><b>(b)</b> The identity <span class=\"fl-inline\">\\sin[(n+1)q]+\\sin[(n-1)q]=2\\cos q\\sin(nq)</span> gives</p><span class=\"fl-display\">E_s=E_0-2A\\cos\\frac{\\pi s}{N+1}.</span><p>For nonzero hopping the <span class=\"fl-inline\">N</span> distinct energies on <span class=\"fl-inline\">0&lt;q&lt;\\pi</span> give <span class=\"fl-inline\">N</span> independent modes, filling the site space.</p><p><b>(c)</b> Since <span class=\"fl-inline\">q_{N+1-s}=\\pi-q_s</span>, the paired cosine has the opposite sign. Thus <span class=\"fl-inline\">E_{N+1-s}+E_s=2E_0</span>. For odd <span class=\"fl-inline\">N</span> the central mode pairs with itself at <span class=\"fl-inline\">E_0</span>.</p><p><b>(d)</b> Closing the chain replaces the nodes by <span class=\"fl-inline\">a_{n+N}=a_n</span> and gives <span class=\"fl-inline\">kb=2\\pi s/N</span>. The ring has traveling partners at opposite wave numbers, distinct unless the wave number is its own negative modulo a reciprocal vector. The number of states stays <span class=\"fl-inline\">N</span> but the gaps and multiplicities can change.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Impose the missing-neighbor conditions. Select a sine wave. Solve for its allowed phases.</li><li><b>Part (b), 3 points.</b> Use the two-neighbor identity. Derive the energy rule. Count the independent modes.</li><li><b>Part (c), 3 points.</b> Identify the partner index. Relate the two cosines. Show the energy pairing.</li><li><b>Part (d), 3 points.</b> Replace the boundary condition. Give the periodic grid. Compare degeneracies at fixed state count.</li></ul><h4>Alternative approach</h4><p>A recursion derivation of the discrete sine modes is acceptable if endpoint nodes and normalization are stated.</p><h4>Common errors</h4><p>Do not count the two fictitious sites as orbitals or include <i>s=0</i>, whose sine state has zero norm.</p>"
 },
 "FRQ-08": {
  "page": 33,
  "why": "<p><b>(a)</b> For a uniform open chain with hopping <span class=\"fl-inline\">-A</span> and <span class=\"fl-inline\">A&gt;0</span>, the extrapolated end nodes give <span class=\"fl-inline\">q_s=\\pi s/(N+1)</span>. Therefore</p><span class=\"fl-display\">E_s^{(4)}=E_0-2A\\cos(\\pi s/5),</span><span class=\"fl-display\">E_s^{(8)}=E_0-2A\\cos(\\pi s/9).</span><p>The indices run from one to four and one to eight respectively.</p><p><b>(b)</b> There is one electron per site at half filling and room for two spins in each spatial orbital. The four-site chain fills <span class=\"fl-inline\">s=1,2</span> and first leaves <span class=\"fl-inline\">s=3</span> empty. The eight-site chain fills <span class=\"fl-inline\">s=1,\\ldots,4</span> and first leaves <span class=\"fl-inline\">s=5</span> empty.</p><p><b>(c)</b> The frontier phases are <span class=\"fl-inline\">\\pi/2\\pm\\pi/[2(N+1)]</span>. Their energy difference gives</p><span class=\"fl-display\">\\Delta_4=4A\\sin(\\pi/10),\\qquad \\Delta_8=4A\\sin(\\pi/18).</span><p>Thus <span class=\"fl-inline\">\\Delta_8&lt;\\Delta_4</span> since sine increases on this interval. Numerically the gaps are about <span class=\"fl-inline\">0.695A</span> and <span class=\"fl-inline\">1.236A</span> respectively.</p><p><b>(d)</b> For an allowed transition governed by the gap, <span class=\"fl-inline\">\\lambda=hc/\\Delta</span>. The longer chain would absorb at about <span class=\"fl-inline\">1.78</span> times the wavelength of the shorter one. Bond alternation, vibrations and electron correlations can modify the ratio, and optical selection rules determine whether the predicted transition appears.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the open boundary. Write the four-site energies. Write the eight-site energies and ranges.</li><li><b>Part (b), 3 points.</b> Apply two-electron capacity. Locate the four-site frontier. Locate the eight-site frontier.</li><li><b>Part (c), 3 points.</b> Use the two phases nearest midband. Obtain both gap formulas. Establish the ordering.</li><li><b>Part (d), 3 points.</b> Connect energy and wavelength. Predict the shift. State an optical or model limitation.</li></ul><h4>Alternative approach</h4><p>A numerical cosine evaluation is welcome but not necessary if the ordering and gap comparison are rigorous.</p><h4>Common errors</h4><p>Do not infer that twice the length gives exactly half the gap for such short chains, and do not ignore spin when identifying half filling.</p>"
 },
 "FRQ-09": {
  "page": 33,
  "why": "<p><b>(a)</b> Label the two central sites <span class=\"fl-inline\">m,m+1</span>. Reduce the relevant real matrix elements together so the Hamiltonian remains Hermitian,</p><span class=\"fl-display\">H_{m,m+1}=H_{m+1,m}=-A'.</span><p>For example, the simple overlap model <span class=\"fl-inline\">A'=A\\cos\\theta</span> gives a vanishing link at a right angle. The other links and the number of orbitals are unchanged in this model.</p><p><b>(b)</b> When <span class=\"fl-inline\">A'=0</span>, <span class=\"fl-inline\">H=H_L\\oplus H_R</span>. Each open segment has its own sine orbitals. At a shared energy, such as any level of two identical halves, arbitrary combinations across the two segments are also eigenstates. A small restored link can split the pair and permit transfer.</p><p><b>(c)</b> For a half-filled even segment of <span class=\"fl-inline\">M</span> sites the gap is</p><span class=\"fl-display\">\\Delta_M=4A\\sin\\frac{\\pi}{2(M+1)}.</span><p>An eight-site chain cut into two four-site halves goes from about <span class=\"fl-inline\">0.695A</span> to <span class=\"fl-inline\">1.236A</span>. The trend needs a filling assumption. Two odd halves each have a midband orbital at <span class=\"fl-inline\">E_0</span>, so the gap of the combined system can instead close in the decoupled limit.</p><p><b>(d)</b> For closed-shell even halves, compare absorption as the twist changes at fixed chemical composition. An allowed transition following the increasing frontier gap moves to shorter wavelength. Geometry relaxation, solvent effects and changing oscillator strengths can obscure this shift.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the central link. Reduce both conjugate matrix elements. Explain the vanishing-overlap limit.</li><li><b>Part (b), 3 points.</b> Obtain two independent blocks. Describe the segment eigenstates. Treat coincident levels and weak recoupling.</li><li><b>Part (c), 3 points.</b> Relate the gap to coherent length. Compare a specified filling or example. Account for segment degeneracy or parity.</li><li><b>Part (d), 3 points.</b> Give an optical comparison. Predict the shift for the stated filling. Identify a limitation.</li></ul><h4>Alternative approach</h4><p>A transfer proportional to a specified overlap function such as <i>Acosθ</i> is acceptable if treated as a model assumption.</p><h4>Common errors</h4><p>Do not say the chain becomes longer because the geometric path bends, and do not claim every transfer integral vanishes.</p>"
 },
 "FRQ-10": {
  "page": 34,
  "why": "<p><b>(a)</b> A closed shell fills every allowed one-particle state in a group, counting magnetic and spin degeneracies once. The lowest vacancy lies in a higher group separated by a substantial gap. Both the occupation and the separation matter.</p><p><b>(b)</b> Use the neighboring ground-state energies to define <span class=\"fl-inline\">\\mu_+=E(N+1)-E(N)</span> and <span class=\"fl-inline\">\\mu_-=E(N)-E(N-1)</span>. The discontinuity is</p><span class=\"fl-display\">G_N=\\mu_+-\\mu_-</span><span class=\"fl-display\">=E(N+1)-2E(N)+E(N-1).</span><p>For fixed independent orbitals this equals <span class=\"fl-inline\">\\epsilon_{N+1}-\\epsilon_N</span>. A common constant or a shift proportional to <span class=\"fl-inline\">N</span> cancels. A peak in <span class=\"fl-inline\">G_N</span> signals possible closure.</p><p><b>(c)</b> A filled group has no internal vacancy for a low-energy promotion. This can reduce the response to a weak perturbation. Collective excitations, rearranged orbitals or chemical interactions with the environment can still offer other responses. Closure suggests comparative stability.</p><p><b>(d)</b> An occupation-dependent residual correction <span class=\"fl-inline\">U_N</span> changes <span class=\"fl-inline\">G_N</span> by <span class=\"fl-inline\">U_{N+1}-2U_N+U_{N-1}</span>. For example, extra binding <span class=\"fl-inline\">-P</span> for even <span class=\"fl-inline\">N</span> and zero for odd <span class=\"fl-inline\">N</span> adds <span class=\"fl-inline\">+2P</span> at even fillings and <span class=\"fl-inline\">-2P</span> at odd ones. Compare several neighbors to distinguish such staggering from a large isolated shell gap.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Count complete one-particle states. Require full occupation. Locate the next empty group.</li><li><b>Part (b), 3 points.</b> Form the two signed energy differences. Compute their difference. Relate it to the one-particle gap.</li><li><b>Part (c), 3 points.</b> Apply exclusion. Connect the gap to energy cost. Identify a remaining response channel.</li><li><b>Part (d), 3 points.</b> Introduce a residual correction. Show its effect on the diagnostic. Distinguish pairing from shell structure.</li></ul><h4>Alternative approach</h4><p>Spectroscopic excitation gaps or abundance patterns can supplement addition-removal energies if their connection to occupation is explained.</p><h4>Common errors</h4><p>Do not identify closure from an absolute negative energy alone or infer that residual interactions are exactly zero.</p>"
 },
 "FRQ-11": {
  "page": 35,
  "why": "<p><b>(a)</b> For fixed <span class=\"fl-inline\">j</span> the projections <span class=\"fl-inline\">m_j=-j,-j+1,\\ldots,j</span> form a set of <span class=\"fl-inline\">2j+1</span> distinct states. In a rotationally invariant field they share one energy. One identical nucleon of the given species can occupy each full state.</p><p><b>(b)</b> For <span class=\"fl-inline\">j=1/2,3/2,5/2</span> the respective capacities are <span class=\"fl-inline\">2,4,6</span>. Cumulative counts after filling successive groups are</p><span class=\"fl-display\">2,\\quad 2+4=6,\\quad 2+4+6=12.</span><p>These are subshell counts for the given order. A strong closure also requires a significant gap above the group.</p><p><b>(c)</b> Fill the proton and neutron sets independently. Both sets together supply <span class=\"fl-inline\">2(2j+1)</span> states per spatial-angular level, or 24 across the example sequence. The isospin description counts the same states using two internal projections. Antisymmetry applies to the complete labels.</p><p><b>(d)</b> For a term <span class=\"fl-inline\">C\\mathbf L\\cdot\\mathbf S/\\hbar^2</span> the shift is</p><span class=\"fl-display\">\\frac C2[j(j+1)-l(l+1)-s(s+1)].</span><p>The two partners with <span class=\"fl-inline\">j=l\\pm1/2</span> shift differently. If the <span class=\"fl-inline\">5/2</span> group moves below <span class=\"fl-inline\">3/2</span> in the example, the second cumulative count becomes <span class=\"fl-inline\">2+6=8</span>. Reordering can move a large gap to a different particle number.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give the projection range. Count the equally spaced labels. Apply exclusion for one species.</li><li><b>Part (b), 3 points.</b> Evaluate each capacity. Sum to the three cumulative counts. Relate the counts to the assumed level order.</li><li><b>Part (c), 3 points.</b> Separate proton and neutron counts. Give the total capacity. Reconcile with isospin and exclusion.</li><li><b>Part (d), 3 points.</b> Explain alignment-dependent shifts. Connect reordering with capacities. Show how a closure changes.</li></ul><h4>Alternative approach</h4><p>Explicit lists of all <i>m</i> values are acceptable and can make the capacity argument especially clear.</p><h4>Common errors</h4><p>Do not multiply (2j+1) by another spin factor when <i>j</i> already includes spin, or treat illustrative cumulative counts as universal magic numbers.</p>"
 },
 "FRQ-12": {
  "page": 36,
  "why": "<p><b>(a)</b> Separate the reference and residual operators,</p><span class=\"fl-display\">H=H_0+V,\\qquad H_0=\\sum_i h(i).</span><p>Diagonalizing <span class=\"fl-inline\">h</span> supplies orbitals and leading energies <span class=\"fl-inline\">\\epsilon_a</span>. The residual <span class=\"fl-inline\">V</span> includes only the interaction effects missing from that average field, such as unaccounted pairing or correlations.</p><p><b>(b)</b> Use differences of measured addition and removal energies to estimate orbital spacings and gaps. The reference then predicts <span class=\"fl-inline\">E^{(0)}_{\\mathcal C}=\\sum_a n_a\\epsilon_a</span> for a configuration <span class=\"fl-inline\">\\mathcal C</span>. Test several configurations with the same orbital parameters.</p><p><b>(c)</b> Two states with identical occupations but different coupled angular momenta have the same sum in that rule. A resolved splitting therefore requires information about coupling beyond those occupation numbers. Different diagonal expectations of <span class=\"fl-inline\">V</span> or mixing with other configurations can supply it.</p><p><b>(d)</b> Choose nearby configurations with compatible conserved labels. Construct the Hermitian matrix</p><span class=\"fl-display\">H_{ij}=E_i^{(0)}\\delta_{ij}+\\langle i|V|j\\rangle.</span><p>Diagonalize it and compare both level separations and transition strengths with held-out measurements. Enlarge the retained set and check that the predictions stabilize.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Write the decomposition. Identify the orbital operator. Avoid counting the mean interaction twice.</li><li><b>Part (b), 3 points.</b> Select calibration data. Give an additive configuration rule. Test related energies without individual refits.</li><li><b>Part (c), 3 points.</b> Identify the predicted degeneracy. Compare with the splitting. Interpret the residual contribution.</li><li><b>Part (d), 3 points.</b> Choose a controlled configuration space. Form and solve the residual matrix. Test convergence and independent observables.</li></ul><h4>Alternative approach</h4><p>Density-functional or self-consistent-field language is acceptable if the residual correlations and observables are clearly separated.</p><h4>Common errors</h4><p>Refitting an independent energy for every measured state would hide the evidence for missing correlations and leave no prediction for the other multiplets.</p>"
 },
 "FRQ-13": {
  "page": 37,
  "why": "<p><b>(a)</b> If <span class=\"fl-inline\">H|n\\rangle=E_n|n\\rangle</span> and <span class=\"fl-inline\">H'=H+CI</span> with real constant <span class=\"fl-inline\">C</span>, then</p><span class=\"fl-display\">H'|n\\rangle=(E_n+C)|n\\rangle.</span><p>The entire original orthonormal eigenbasis still works, including every degenerate subspace. The aligned spin state and its excitations all shift together.</p><p><b>(b)</b> Since the identity commutes with <span class=\"fl-inline\">H</span>, the propagator factorizes,</p><span class=\"fl-display\">e^{-iH't/\\hbar}=e^{-iCt/\\hbar}e^{-iHt/\\hbar}.</span><p>The first factor multiplies every component of a closed-system state by the same phase. Its modulus is one.</p><p><b>(c)</b> For any unchanged observable <span class=\"fl-inline\">O</span> this phase cancels between the bra and ket in <span class=\"fl-inline\">\\langle O\\rangle</span>. It also cancels from transition probabilities and internal interference. Spectral gaps obey <span class=\"fl-inline\">(E_m+C)-(E_n+C)=E_m-E_n</span>, so transition frequencies agree. The numerical energy reference itself has shifted.</p><p><b>(d)</b> Instead add <span class=\"fl-inline\">V=\\delta|j\\rangle\\langle j|</span> at one site. A nondegenerate wave <span class=\"fl-inline\">u</span> shifts to first order by <span class=\"fl-inline\">\\delta|\\langle j|u\\rangle|^2</span>. Different weights yield different shifts. Within a degenerate pair this local term can have off-diagonal entries and split the pair even when its original diagonal entries agree.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Apply the shifted operator. Obtain the common energy displacement. Preserve eigenspaces and degeneracies.</li><li><b>Part (b), 3 points.</b> Use the commutator. Separate the exponentials. Identify the global phase.</li><li><b>Part (c), 3 points.</b> Cancel the phase in expectation values. Preserve interference or probabilities. Subtract energies to compare transition frequencies.</li><li><b>Part (d), 3 points.</b> Give a nonscalar diagonal perturbation. Evaluate a state-dependent correction. Explain an observable difference.</li></ul><h4>Alternative approach</h4><p>A constant per particle is also harmless within a fixed-particle-number sector, but comparisons between sectors must specify the chemical-potential convention.</p><h4>Common errors</h4><p>Do not subtract a state-dependent term as though it were a common constant, and do not claim global phase changes detector counts.</p>"
 },
 "FRQ-14": {
  "page": 37,
  "why": "<p><b>(a)</b> The site basis has <span class=\"fl-inline\">N</span> spatial vectors. Unitary diagonalization of the Hermitian hopping matrix gives <span class=\"fl-inline\">N</span> orthonormal spatial eigenvectors counting multiplicity. Independent up and down spin labels supply</p><span class=\"fl-display\">\\dim(\\mathcal H_{\\rm orbital}\\otimes\\mathbb C^2)=2N</span><p>one-electron spin orbitals.</p><p><b>(b)</b> Each complete spin orbital can hold one electron. Each spatial orbital can therefore hold two electrons of opposite spin, giving a maximum population of <span class=\"fl-inline\">2N</span> in the retained model.</p><p><b>(c)</b> If distinct spatial energies have multiplicities <span class=\"fl-inline\">g_1,\\ldots,g_r</span>, then <span class=\"fl-inline\">\\sum_i g_i=N</span> even when <span class=\"fl-inline\">r&lt;N</span>. Two orthogonal eigenvectors can share an energy and still supply different one-particle states. The multiplicities determine capacity.</p><p><b>(d)</b> Six sites supply six spatial and twelve spin orbitals. For the uniform benzene ring with ordinary bonding order the lowest energy is nondegenerate and the next is twofold. Six electrons fill these three spatial orbitals completely, leaving a gap to the next pair. The count alone would not establish a gap for an arbitrary six-site Hamiltonian.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Count the initial spatial dimension. Preserve it on diagonalization. Include the two spin choices.</li><li><b>Part (b), 3 points.</b> Apply exclusion to spin orbitals. Obtain the spatial-orbital capacity. Give the total bound.</li><li><b>Part (c), 3 points.</b> Separate an eigenvalue from its states. Sum the multiplicities. Explain why degeneracy preserves capacity.</li><li><b>Part (d), 3 points.</b> Count both six-site spaces. Fill the three bonding orbitals. Connect closure to the actual level ordering.</li></ul><h4>Alternative approach</h4><p>Occupation-number diagrams and Slater determinants are both acceptable if capacity and multiplicity are unambiguous.</p><h4>Common errors</h4><p>Do not count one state per distinct energy or multiply by spin twice after using spin-orbitals.</p>"
 },
 "FRQ-15": {
  "page": 38,
  "why": "<p><b>(a)</b> Write the normalized orbital <span class=\"fl-inline\">|\\psi\\rangle=\\sum_n a_n|n\\rangle</span> in an orthonormal site basis. The complex <span class=\"fl-inline\">a_n</span> is a probability amplitude, and <span class=\"fl-inline\">|a_n|^2</span> is the site weight with <span class=\"fl-inline\">\\sum_n|a_n|^2=1</span>. At a node <span class=\"fl-inline\">a_n=0</span> for this particular orbital.</p><p><b>(b)</b> A local energy change <span class=\"fl-inline\">V=\\delta|n\\rangle\\langle n|</span> gives the first-order correction for a nondegenerate orbital,</p><span class=\"fl-display\">\\Delta E^{(1)}=\\langle\\psi|V|\\psi\\rangle=\\delta|a_n|^2.</span><p>A reagent coupled by a hopping amplitude <span class=\"fl-inline\">t</span> instead has a direct transition amplitude proportional to <span class=\"fl-inline\">t a_n</span>.</p><p><b>(c)</b> Compare equal small site shifts at two candidate positions. For example, if <span class=\"fl-inline\">|a_i|=1/2</span> and <span class=\"fl-inline\">|a_j|=1/4</span>, the shifts are <span class=\"fl-inline\">\\delta/4</span> and <span class=\"fl-inline\">\\delta/16</span>, a fourfold contrast in magnitude. For a reagent that couples coherently to both sites, contributions such as <span class=\"fl-inline\">t_i a_i+t_j a_j</span> can interfere.</p><p><b>(d)</b> This comparison probes one orbital and a specified interaction. Competing orbitals, electronic relaxation, molecular geometry and solvent can alter the response. Reaction rates also depend on activation barriers and nuclear motion. A larger local shift alone cannot establish the faster reaction.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the complex coefficient. Interpret its normalized squared modulus. Define an orbital node.</li><li><b>Part (b), 3 points.</b> Specify a local operator. Evaluate its expectation. Identify the first-order dependence on site weight.</li><li><b>Part (c), 3 points.</b> Compare under the same perturbation. Calculate the relative response. Address relative phase for multisite coupling.</li><li><b>Part (d), 3 points.</b> State the single-orbital assumption. Identify omitted electronic or environmental effects. Distinguish an energy shift from a kinetic prediction.</li></ul><h4>Alternative approach</h4><p>A bond-order or multi-orbital argument may replace site-density language if the coupling Hamiltonian is stated.</p><h4>Common errors</h4><p>Do not square an amplitude twice, infer all orbitals share one node, or turn a first-order energetic trend into a guaranteed reaction outcome.</p>"
 },
 "FRQ-16": {
  "page": 39,
  "why": "<p><b>(a)</b> For an even uniform chain, <span class=\"fl-inline\">E_s=E_0-2A\\cos[\\pi s/(N+1)]</span> with <span class=\"fl-inline\">A&gt;0</span>. At half filling the two central phases straddle <span class=\"fl-inline\">\\pi/2</span> by <span class=\"fl-inline\">\\pi/[2(N+1)]</span>. Thus</p><span class=\"fl-display\">\\Delta E=4A\\sin\\frac{\\pi}{2(N+1)}</span><p>decreases with increasing <span class=\"fl-inline\">N</span>. For a long chain <span class=\"fl-inline\">\\Delta E\\simeq2\\pi A/(N+1)</span>.</p><p><b>(b)</b> For a photon resonant with that excitation,</p><span class=\"fl-display\">\\hbar\\omega=\\frac{hc}{\\lambda}=\\Delta E.</span><p>Reducing the gap shifts an allowed line toward longer vacuum wavelength. Such a shift can bring an ultraviolet transition into the visible range.</p><p><b>(c)</b> Each spatial orbital accommodates two electrons. The <span class=\"fl-inline\">N</span> electrons fill the first <span class=\"fl-inline\">N/2</span> orbitals. The lowest independent-particle promotion is <span class=\"fl-inline\">s=N/2\\to N/2+1</span>. Its optical intensity depends on the dipole matrix element between the relevant many-electron states.</p><p><b>(d)</b> Unequal alternating transfers <span class=\"fl-inline\">t_1,t_2</span> can leave a bulk gap <span class=\"fl-inline\">2|t_1-t_2|</span> even for a long chain. Electron–hole attraction can lower the optical excitation relative to the independent-particle cost. Vibrational sidebands can also displace the strongest observed peak from the lowest transition.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the open-chain phases. Compare the two central energies. Predict the gap trend.</li><li><b>Part (b), 3 points.</b> State the photon relation. Invert it for wavelength. Predict the shift.</li><li><b>Part (c), 3 points.</b> Count the occupied orbitals. Specify the occupied and empty indices. Qualify the optical selection rule.</li><li><b>Part (d), 3 points.</b> Describe bond alternation or another structural effect. Describe an interaction or vibrational effect. Explain the consequences for the observed spectrum.</li></ul><h4>Alternative approach</h4><p>A continuum particle-in-a-box comparison is acceptable as a trend argument if its different dispersion and domain are acknowledged.</p><h4>Common errors</h4><p>Do not reverse the energy-wavelength relation or assume every algebraically allowed promotion has nonzero optical intensity.</p>"
 },
 "FRQ-17": {
  "page": 40,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">|\\psi\\rangle=c_1|1\\rangle+c_2|2\\rangle</span> in an orthonormal configuration basis and define <span class=\"fl-inline\">V=\\langle1|H|2\\rangle</span>. Projecting onto each ket gives</p><span class=\"fl-display\">(E_1-E)c_1+Vc_2=0,</span><span class=\"fl-display\">V^*c_1+(E_2-E)c_2=0.</span><p>The complex conjugate follows from Hermiticity.</p><p><b>(b)</b> A nonzero solution requires <span class=\"fl-inline\">(E_1-E)(E_2-E)=|V|^2</span>. With <span class=\"fl-inline\">\\bar E=(E_1+E_2)/2</span> and <span class=\"fl-inline\">\\delta=E_1-E_2</span>, the roots are</p><span class=\"fl-display\">E_\\pm=\\bar E\\pm\\sqrt{(\\delta/2)^2+|V|^2}.</span><p>For fixed <span class=\"fl-inline\">V\\ne0</span> the separation is smallest at zero detuning and never vanishes.</p><p><b>(c)</b> If <span class=\"fl-inline\">E_1=E_2</span> and <span class=\"fl-inline\">V=|V|e^{i\\varphi}\\ne0</span>, the splitting is <span class=\"fl-inline\">2|V|</span>. The first row gives <span class=\"fl-inline\">c_2/c_1=\\pm e^{-i\\varphi}</span> and hence</p><span class=\"fl-display\">|\\psi_\\pm\\rangle=\\frac{|1\\rangle\\pm e^{-i\\varphi}|2\\rangle}{\\sqrt2}.</span><p>For <span class=\"fl-inline\">V=0</span> the equal uncoupled energies are degenerate and no unique pair of combinations is selected.</p><p><b>(d)</b> Let <span class=\"fl-inline\">d_j=\\langle j|D|i\\rangle</span> be a probe amplitude from an initial state. Its line strength to a mixed ket is proportional to <span class=\"fl-inline\">|c_1^*d_1+c_2^*d_2|^2</span>. For equal energies, real positive <span class=\"fl-inline\">V</span> and <span class=\"fl-inline\">d_1=d_2</span>, the minus state is dark and the plus state receives both strengths. Intensities thus reveal mixing beyond the measured gap.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the coefficients. Write both scalar equations. Place the conjugate correctly.</li><li><b>Part (b), 3 points.</b> Derive the secular equation. Solve for both eigenvalues. Explain the avoided crossing.</li><li><b>Part (c), 3 points.</b> Find the splitting. Obtain the relative phase. Normalize the two equal-weight states.</li><li><b>Part (d), 3 points.</b> Project the transition operator. Combine amplitudes before squaring. Predict a measurable redistribution.</li></ul><h4>Alternative approach</h4><p>Any consistent phase choice for <i>V</i> and the basis states is acceptable; only <i>|V|</i> enters the eigenvalues.</p><h4>Common errors</h4><p>Do not omit complex conjugation, interpret basis labels as measured particle identities, or absorb a coupling-induced splitting into one common energy constant.</p>"
 },
 "FRQ-18": {
  "page": 41,
  "why": "<p><b>(a)</b> For <span class=\"fl-inline\">M</span> reversals distributed roughly uniformly on <span class=\"fl-inline\">N</span> sites, a neighbor of a given reversal is occupied with probability <span class=\"fl-inline\">(M-1)/(N-1)</span>. This is small at low density. Most reversals then see two independent exchange bonds, giving the leading energy <span class=\"fl-inline\">\\sum_k n_k E(k)</span>.</p><p><b>(b)</b> A spin-half site has only two spin projections. Once the spin is lowered, a second lowering gives zero,</p><span class=\"fl-display\">(S_n^-)^2|\\uparrow\\rangle_n=0.</span><p>Distinct sites can both be flipped, but adjacent reversals share a bond and must satisfy the contact equation. The on-site constraint and the neighboring interaction are separate effects.</p><p><b>(c)</b> In a uniformly sampled ring there are <span class=\"fl-inline\">N</span> bonds and the chance both endpoints of one bond are occupied is <span class=\"fl-inline\">M(M-1)/[N(N-1)]</span>. Thus</p><span class=\"fl-display\">\\langle N_{\\rm adj}\\rangle=\\frac{M(M-1)}{N-1}.</span><p>More contacts can enhance scattering, shifts of excitation energies and correlations. Measured deviations from the dilute dispersion can then become appreciable.</p><p><b>(d)</b> A poor independent-magnon fit calls for the constrained many-spin Hamiltonian or a treatment with interacting modes. Both remain quantum descriptions. Compare two-spin correlation functions and the energy-resolved spectrum as density varies to establish where the dilute approximation loses accuracy.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Connect dilution to infrequent contact. Explain the separated dynamics. Give the additive approximation.</li><li><b>Part (b), 3 points.</b> State the local spin capacity. Show why a second reversal is forbidden. Identify the neighboring bond condition.</li><li><b>Part (c), 3 points.</b> Relate density to neighbor occupancy. Estimate contact growth. Predict a spectral or correlation consequence.</li><li><b>Part (d), 3 points.</b> Identify the failed assumption. Give a quantum replacement. Specify a diagnostic.</li></ul><h4>Alternative approach</h4><p>Hard-core-boson or spin-operator language is acceptable if the low-density mapping and its constraint are explicit.</p><h4>Common errors</h4><p>Do not conclude that bosonic exchange symmetry allows two spin flips on one spin-one-half site, or that interaction makes the excitations distinguishable.</p>"
 },
 "FRQ-19": {
  "page": 41,
  "why": "<p><b>(a)</b> With sites labeled <span class=\"fl-inline\">1</span> to <span class=\"fl-inline\">N</span>, a ring has <span class=\"fl-inline\">a_{n+N}=a_n</span>. The open chain has two extrapolated nodes, <span class=\"fl-inline\">a_0=a_{N+1}=0</span>. Both models retain exactly <span class=\"fl-inline\">N</span> spatial coordinates.</p><p><b>(b)</b> Traveling ring modes and standing chain modes give</p><span class=\"fl-display\">k_sb=\\frac{2\\pi s}N,\\quad 0\\le s&lt;N,</span><span class=\"fl-display\">k_jb=\\frac{\\pi j}{N+1},\\quad 1\\le j\\le N.</span><p>On the ring, <span class=\"fl-inline\">s</span> and <span class=\"fl-inline\">N-s</span> pair except at self-inverse indices. For nonzero uniform hopping the chain phases lie strictly between zero and <span class=\"fl-inline\">\\pi</span> and give distinct cosine energies.</p><p><b>(c)</b> For six sites at half filling and <span class=\"fl-inline\">A&gt;0</span>, the ring's lowest promotion costs <span class=\"fl-inline\">2A</span>. For the chain the central indices are three and four, so</p><span class=\"fl-display\">\\Delta_{\\rm chain}=4A\\sin(\\pi/14)\\simeq0.890A.</span><p>The ring's two spatial doublets also have no direct counterpart in the chain. These level differences are testable independently of the absolute site energy.</p><p><b>(d)</b> Match the local geometry and calibrate the transfers independently. Strain, bond alternation, interactions and selection rules can alter observed transitions. Compare several assigned energies and local weights rather than identifying a boundary effect from one optical line.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Set periodic closure. Set both open-chain nodes. Preserve the state count.</li><li><b>Part (b), 3 points.</b> Write the two grids. Identify ring partners and exceptions. Explain chain nondegeneracy.</li><li><b>Part (c), 3 points.</b> Compare a specific equal-size filling. Predict a gap change. Predict a multiplicity or density change.</li><li><b>Part (d), 3 points.</b> Control a local parameter. Identify competing effects. Propose a second check.</li></ul><h4>Alternative approach</h4><p>Numbering the ring wave numbers from zero to (N-1) is equivalent to signed labels.</p><h4>Common errors</h4><p>Do not reuse periodic quantization after cutting the bond or infer that equal site count forces equal spectra.</p>"
 },
 "FRQ-20": {
  "page": 42,
  "why": "<p><b>(a)</b> The same <span class=\"fl-inline\">A</span> predicts more than one line. For example, the equal-bond six-site ring has a bare frontier gap <span class=\"fl-inline\">2A</span> and an even open chain at half filling has</p><span class=\"fl-display\">\\Delta_N=4A\\sin\\frac{\\pi}{2(N+1)}.</span><p>The ratio <span class=\"fl-inline\">\\Delta_N/(2A)</span> and the ring's <span class=\"fl-inline\">1,2,2,1</span> multiplicities contain no adjustable energy scale.</p><p><b>(b)</b> Assign a calibration transition with known model coefficient <span class=\"fl-inline\">g</span> in <span class=\"fl-inline\">\\Delta=gA</span>. Estimate <span class=\"fl-inline\">A=\\Delta/g</span> and propagate its uncertainty. Reserve other transitions or molecular lengths as predictions. A common <span class=\"fl-inline\">E_0</span> cancels from fixed-particle energy gaps, so an absolute energy datum is needed to determine it.</p><p><b>(c)</b> Compare the independent estimates <span class=\"fl-inline\">\\Delta_i/g_i</span> within their measurement and assignment uncertainties. A persistent mismatch rejects a common effective transfer under the assumed model. Bond differences, correlations or vibration-induced shifts are possible explanations. Redefining the common energy zero cannot change the ratios.</p><p><b>(d)</b> Introduce alternating transfers <span class=\"fl-inline\">t_1,t_2</span> constrained by independent structural data or a calibration subset. At the edge of the two-site-cell zone the off-diagonal magnitude is <span class=\"fl-inline\">|t_1-t_2|</span>, predicting a bulk gap <span class=\"fl-inline\">2|t_1-t_2|</span>. Test whether a longer series approaches a finite gap, using lengths excluded from the calibration.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify linked observables. Eliminate the common scale in a ratio. Include a degeneracy or length prediction.</li><li><b>Part (b), 3 points.</b> Select calibration data. Estimate the transfer with an uncertainty convention. Reserve independent data and recognize the missing energy reference.</li><li><b>Part (c), 3 points.</b> Compare the inferred parameters. Interpret inconsistency beyond uncertainty. Name a physical omission and exclude a common offset.</li><li><b>Part (d), 3 points.</b> Motivate a specific correction. Derive a distinct prediction. Test it on held-out observations.</li></ul><h4>Alternative approach</h4><p>Cross-validation, uncertainty estimates, or a perturbative residual-interaction treatment are acceptable refinements.</p><h4>Common errors</h4><p>Do not assign a separate free <i>A</i> to every line and still call the model predictive, or confuse a good fit with proof of literal independence.</p>"
 }
});
