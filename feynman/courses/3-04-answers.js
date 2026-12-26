Feynman.add('3-04', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>The detectors record an unordered pair. One assignment has amplitude <span class=\"fl-inline\">f(\\theta)</span> and exchanging the two outgoing particles gives <span class=\"fl-inline\">f(\\pi-\\theta)</span>. For identical spin-zero bosons the complete state is symmetric, so</p><span class=\"fl-display\">\\mathcal A_B=f(\\theta)+f(\\pi-\\theta).</span><p>The rate is proportional to <span class=\"fl-inline\">|\\mathcal A_B|^2</span>. Squaring the terms separately would discard their interference.</p>",
  "other": {
   "A": "<p>Adding the two route probabilities describes distinguishable assignments. It loses the relative phase that governs the boson coincidence.</p>",
   "B": "<p>The minus sign makes the spatial amplitude antisymmetric under exchange. These spin-zero bosons require the symmetric combination.</p>",
   "D": "<p>A product would join successive steps of one route. The two assignments are alternatives connecting the same initial and final states.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>Remove the common phase so that the two amplitudes are <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">ae^{i\\delta}</span>. Their coherent sum gives the rate factor</p><span class=\"fl-display\">|a+ae^{i\\delta}|^2</span><span class=\"fl-display\">=a^2(1+e^{i\\delta})(1+e^{-i\\delta})</span><span class=\"fl-display\">=2a^2(1+\\cos\\delta).</span><p>The result ranges from <span class=\"fl-inline\">4a^2</span> at equal phase to zero at opposite phase. Exchange fixes the plus sign, while the relative phase determines enhancement or suppression.</p>",
  "other": {
   "A": "<p>This would cancel the coincidence when the two amplitudes agree. Symmetric exchange reinforces them at <span class=\"fl-inline\">\\delta=0</span>.</p>",
   "B": "<p>This result drops the cross term. It would describe distinguishable paths or an average over uniformly random phases.</p>",
   "C": "<p>At <span class=\"fl-inline\">\\delta=0</span> the sum has magnitude <span class=\"fl-inline\">2a</span>. A sine squared predicts zero at that point.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 3,
  "why": "<p>For two identical composites in the same internal state, each of the six corresponding fermion pairs contributes a minus sign under interchange. The total exchange sign is</p><span class=\"fl-display\">(-1)^6=+1.</span><p>The intact composites thus exchange as bosons. Resolving or exciting internal degrees of freedom can require a more detailed model.</p>",
  "other": {
   "A": "<p>One minus sign belongs to each corresponding constituent exchange. Six such exchanges give an even number of sign reversals.</p>",
   "B": "<p>The internal states are the same. No degree of freedom in the setup identifies which composite went to which output.</p>",
   "C": "<p>Temperature can alter which internal states are populated. The specified intact composites have a fixed exchange sign.</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 4,
  "why": "<p>Suppose interchange in ordinary three-dimensional space multiplies this state by a scalar phase <span class=\"fl-inline\">\\eta</span>. Two interchanges restore the original assignment, so</p><span class=\"fl-display\">\\eta^2=1,\\qquad \\eta=\\pm1.</span><p>These signs distinguish symmetric and antisymmetric states. This reasoning alone supplies no rule relating the chosen sign to spin.</p>",
  "other": {
   "A": "<p>The spin-statistics theorem needs relativity and locality.</p>",
   "B": "<p>Statistics constrains amplitudes and is not an attraction.</p>",
   "D": "<p>Ordinary three-dimensional exchanges do not permit arbitrary phases.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 4,
  "why": "<p>Write <span class=\"fl-inline\">|ab\\rangle=|a\\rangle|b\\rangle</span>. Orthogonality gives <span class=\"fl-inline\">\\langle ab|ba\\rangle=0</span>, so the unsigned sum of the two normalized products has squared norm <span class=\"fl-inline\">1+1=2</span>. The unit symmetric state is</p><span class=\"fl-display\">|\\psi\\rangle=\\frac{|ab\\rangle+|ba\\rangle}{\\sqrt2}.</span><p>Swapping the slots leaves it unchanged.</p>",
  "other": {
   "A": "<p>The minus sign reverses the ket under a swap. The two complete boson states require a symmetric sum.</p>",
   "C": "<p>Dividing by two gives squared norm <span class=\"fl-inline\">2/4=1/2</span>. The norm itself would be <span class=\"fl-inline\">1/\\sqrt2</span>.</p>",
   "D": "<p>A single labelled product is not exchange symmetric.</p>"
  }
 },
 "MCQ-06": {
  "answer": "D",
  "page": 4,
  "why": "<p>In the two-assignment convention call each contribution <span class=\"fl-inline\">a</span>. Add the probabilities for distinguishable records and the amplitudes for identical bosons,</p><span class=\"fl-display\">P_D=2|a|^2,\\qquad P_B=|a+a|^2=4|a|^2.</span><p>The ratio is two. Equivalently, for a single normalized final mode the second boson contributes a creation factor <span class=\"fl-inline\">\\sqrt2</span> to the amplitude. Its square gives the same enhancement.</p>",
  "other": {
   "A": "<p>Four compares <i>P<sub>B</sub></i> with one assignment <i>|a|<sup>2</sup></i>, not with the requested distinguishable reference <i>2|a|<sup>2</sup></i>.</p>",
   "B": "<p>No enhancement discards the constructive exchange cross term.</p>",
   "C": "<p>One half reverses the enhancement and has no basis in the defined coarse-grained event.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 5,
  "why": "<p>Let <span class=\"fl-inline\">N=n!</span> and let each assignment contribute the same complex amplitude <span class=\"fl-inline\">a</span> in a common counting convention. The distinguishable sum is <span class=\"fl-inline\">N|a|^2</span>. The coherent boson sum has weight <span class=\"fl-inline\">|Na|^2</span>, so</p><span class=\"fl-display\">\\frac{P_B}{P_D}=\\frac{N^2|a|^2}{N|a|^2}=n!.</span><p>For three particles the ratio is six. This requires equal phases as well as equal magnitudes.</p>",
  "other": {
   "A": "<p>The number of permutations is factorial, not linear.</p>",
   "C": "<p>The square root is an amplitude-scale description, not the probability ratio.</p>",
   "D": "<p>Unchanged probability would ignore permutation interference.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 5,
  "why": "<p>A normalized number state satisfies <span class=\"fl-inline\">a^\\dagger|n\\rangle=\\sqrt{n+1}\\,|n+1\\rangle</span>. Insert the initial occupation eight,</p><span class=\"fl-display\">a^\\dagger|8\\rangle=\\sqrt9\\,|9\\rangle=3|9\\rangle.</span><p>The new occupation is nine and the coefficient of its normalized ket is three.</p>",
  "other": {
   "B": "<p>Eight is the annihilation rate factor, not the creation amplitude.</p>",
   "C": "<p>Nine is the creation rate factor.</p>",
   "D": "<p>The square root of eight is the annihilation amplitude.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 6,
  "why": "<p>Emission creates one photon, taking the mode from five to six. The field part of the matrix element is</p><span class=\"fl-display\">\\langle6|a^\\dagger|5\\rangle=\\sqrt6.</span><p>The transition rate uses the modulus squared, so its field factor is six. Of this factor, one remains even in an initially empty mode.</p>",
  "other": {
   "A": "<p>The stimulated term alone contributes five. A nonzero emission rate survives even for an initially empty mode.</p>",
   "C": "<p>Acting with the annihilation operator would give <span class=\"fl-inline\">\\sqrt5</span> in an absorption amplitude. Emission adds one photon to the mode.</p>",
   "D": "<p>The creation operator gives <span class=\"fl-inline\">\\sqrt6</span> in the amplitude. Squaring that coefficient gives the field factor in the rate.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 6,
  "why": "<p>Absorption removes a photon from the occupied mode. The annihilation rule gives</p><span class=\"fl-display\">a|4\\rangle=\\sqrt4\\,|3\\rangle=2|3\\rangle.</span><p>The question asks for the amplitude coefficient, two. Squaring that coefficient would give the absorption rate factor four.</p>",
  "other": {
   "A": "<p>Four is the absorption rate factor.</p>",
   "B": "<p>The plus one belongs to emission.</p>",
   "C": "<p>Five is neither the absorption amplitude nor its rate.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 6,
  "why": "<p>Divide the balance equation by <span class=\"fl-inline\">N_g</span>. The emission factor includes the extra photon-creation term, so</p><span class=\"fl-display\">\\bar n=e^{-x}(\\bar n+1),</span><span class=\"fl-display\">(e^x-1)\\bar n=1,\\qquad\\bar n=\\frac1{e^x-1}.</span><p>As <span class=\"fl-inline\">x</span> becomes large the excitation ratio and the mean photon occupation both become small.</p>",
  "other": {
   "A": "<p>This expression is bounded by one half for <span class=\"fl-inline\">x&gt;0</span>. The balance equation permits many photons per mode as <span class=\"fl-inline\">x</span> approaches zero.</p>",
   "C": "<p>Rearrangement gives <span class=\"fl-inline\">(e^x-1)\\bar n=1</span>. The occupation is the reciprocal of this growing factor.</p>",
   "D": "<p>This is the population ratio. It approximates the occupation for large <span class=\"fl-inline\">x</span> when stimulated emission is weak.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 7,
  "why": "<p>With periodic boundaries each allowed wave vector occupies <span class=\"fl-inline\">(2\\pi)^3/V</span> in wave-vector space. Take a spherical shell and count both transverse polarizations,</p><span class=\"fl-display\">\\frac{dN}{V}=\\frac{2(4\\pi k^2\\,dk)}{(2\\pi)^3}.</span><p>Using <span class=\"fl-inline\">k=\\omega/c</span> and <span class=\"fl-inline\">dk=d\\omega/c</span> then gives <span class=\"fl-inline\">g(\\omega)=\\omega^2/(\\pi^2 c^3)</span> per unit volume per angular-frequency interval.</p>",
  "other": {
   "A": "<p>The spherical shell of wave vectors alone gives this count. Each vector supports two independent polarizations.</p>",
   "B": "<p>The shell contributes <span class=\"fl-inline\">4\\pi</span> from its solid angle. One power of <span class=\"fl-inline\">\\pi</span> therefore cancels from the phase-space cell volume.</p>",
   "C": "<p>The full spherical shell already includes opposite wave vectors. Doubling the two-polarization result counts those directions twice.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 7,
  "why": "<p>In an interval <span class=\"fl-inline\">d\\omega</span> there are <span class=\"fl-inline\">g(\\omega)d\\omega</span> modes per volume. Multiply by the mean number of photons per mode and then the energy <span class=\"fl-inline\">\\hbar\\omega</span> per photon,</p><span class=\"fl-display\">u_\\omega=g(\\omega)\\bar n(\\omega)\\hbar\\omega</span><span class=\"fl-display\">=\\frac{\\hbar\\omega^3}{\\pi^2c^3(e^{\\hbar\\omega/(k_BT)}-1)}.</span><p>This is the thermal part of the spectral energy density.</p>",
  "other": {
   "B": "<p>The extra unit occurs in the emission rate. It would give thermal radiation even at zero temperature in this formula.</p>",
   "C": "<p>The energy of one photon is <span class=\"fl-inline\">\\hbar\\omega</span>. The quantity <span class=\"fl-inline\">k_BT</span> approximates the energy per mode only in the low-frequency limit.</p>",
   "D": "<p>Multiplication by a single photon energy assumes exactly one photon in each mode. The mean occupation varies with frequency and temperature.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 7,
  "why": "<p>Let <span class=\"fl-inline\">x=\\hbar\\omega/(k_BT)</span>. Factor the large exponential out of the denominator,</p><span class=\"fl-display\">\\frac1{e^x-1}=\\frac{e^{-x}}{1-e^{-x}}\\simeq e^{-x}.</span><p>The radiation energy per angular frequency also contains a factor <span class=\"fl-inline\">\\omega^3</span>, but the exponential ultimately dominates this power at high frequency.</p>",
  "other": {
   "A": "<p>Expanding <span class=\"fl-inline\">e^x-1</span> as <span class=\"fl-inline\">x</span> requires <span class=\"fl-inline\">x\\ll1</span>. At high frequency the exponential suppresses the occupation much faster than this power law.</p>",
   "B": "<p>The growing exponential appears in the denominator of the occupation. Large photon energies make occupancy less likely.</p>",
   "C": "<p>A first-order expansion about <span class=\"fl-inline\">x=0</span> does not apply in this tail. It would also predict a growing occupation.</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 8,
  "why": "<p>A small wavelength interval and its corresponding angular-frequency interval contain the same energy per volume. Since <span class=\"fl-inline\">\\omega=2\\pi c/\\lambda</span>, their widths satisfy</p><span class=\"fl-display\">|d\\omega|=\\frac{2\\pi c}{\\lambda^2}|d\\lambda|.</span><p>Consequently <span class=\"fl-inline\">u_\\lambda=u_\\omega|d\\omega/d\\lambda|</span>. The absolute value keeps the density positive as increasing wavelength reverses the frequency ordering.</p>",
  "other": {
   "A": "<p>The derivative is negative for positive wavelengths. A spectral energy density must use the positive interval width.</p>",
   "B": "<p>A density cannot be relabelled without changing its interval.</p>",
   "C": "<p>This uses the inverse Jacobian for the stated direction.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 8,
  "why": "<p>A neutral helium-4 atom contains two protons, two neutrons and two electrons. Exchanging two intact atoms swaps six fermion pairs and yields</p><span class=\"fl-display\">(-1)^{2+2+2}=+1.</span><p>The positive sign is the bosonic exchange rule for identical atoms in the low-energy description.</p>",
  "other": {
   "A": "<p>A particular electronic configuration is not the general statistics argument.</p>",
   "B": "<p>Its nucleus carries charge <span class=\"fl-inline\">+2e</span>. The sign under exchange is set by constituent statistics.</p>",
   "D": "<p>Neutral atoms can be bosons or fermions.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 9,
  "why": "<p>With number density and mass fixed, the thermal wavelength <span class=\"fl-inline\">\\lambda_{\\rm th}=h/\\sqrt{2\\pi m k_BT}</span> doubles when <span class=\"fl-inline\">T</span> becomes <span class=\"fl-inline\">T/4</span>. Thus</p><span class=\"fl-display\">\\frac{n\\lambda_{\\rm new}^3}{n\\lambda_{\\rm old}^3}=2^3=8.</span><p>The overlap parameter grows with the cube of a length because the gas occupies three spatial dimensions.</p>",
  "other": {
   "B": "<p>Two is the wavelength factor before cubing.</p>",
   "C": "<p>Cooling increases rather than decreases overlap.</p>",
   "D": "<p>The parameter depends strongly on temperature.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 9,
  "why": "<p>A two-fermion ket changes sign under exchange. Repeating the same complete state <span class=\"fl-inline\">|a\\rangle</span> would give an antisymmetric numerator</p><span class=\"fl-display\">|a\\rangle|a\\rangle-|a\\rangle|a\\rangle=0.</span><p>No normalized state remains. Two electrons can share the same spatial wavefunction if the full spin-orbitals are different.</p>",
  "other": {
   "A": "<p>Position alone is not a complete one-particle state.</p>",
   "B": "<p>Exclusion is a state-space constraint, not an added potential.</p>",
   "D": "<p>Opposite spins make two complete states distinct.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 9,
  "why": "<p>For a factorized spin and spatial wavefunction, exchange multiplies the two signs together. The triplet has spin sign <span class=\"fl-inline\">+1</span>. The total electron state must have sign <span class=\"fl-inline\">-1</span>, so</p><span class=\"fl-display\">(+1)\\eta_{\\rm space}=-1.</span><p>A spatial difference of the two orbital assignments has this required negative sign.</p>",
  "other": {
   "B": "<p>Symmetric times symmetric would give a forbidden symmetric total state.</p>",
   "C": "<p>Identical-fermion states require definite total antisymmetry.</p>",
   "D": "<p>Separation does not change the exchange requirement.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 10,
  "why": "<p>In the simplest ground-state shell description helium has configuration <span class=\"fl-inline\">1s^2</span>. Lithium has <span class=\"fl-inline\">1s^2\\,2s</span> because both spin choices of the lowest orbital are occupied. The more extended <span class=\"fl-inline\">2s</span> electron is shielded by the core pair and is less tightly bound than an electron in helium's <span class=\"fl-inline\">1s</span> shell.</p>",
  "other": {
   "A": "<p>The <span class=\"fl-inline\">1s</span> orbital has only two independent spin states. There is no third spin projection available to the outer electron.</p>",
   "C": "<p>The Coulomb interaction depends on the charges and separation. Opposite spin projections allow shared orbital occupancy without removing electric repulsion.</p>",
   "D": "<p>The bare nuclear charges are <span class=\"fl-inline\">+3e</span> and <span class=\"fl-inline\">+2e</span>, respectively. Shielding by the core reduces the effective attraction for lithium's outer electron.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 10,
  "why": "<p>In a pair with parallel spins the spin state is symmetric, so the orbital part must be antisymmetric. This changes how often the electrons are close together and hence their interaction energy. Spin alignment is favored only if the full energy balance in the material rewards it.</p>",
  "other": {
   "B": "<p>There is no universal Pauli force independent of the Hamiltonian.</p>",
   "C": "<p>Parallel-spin electrons remain limited by exclusion.</p>",
   "D": "<p>Electronic spins can order ferromagnetically while every electron still obeys fermionic exchange.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 10,
  "why": "<p>For the deuteron's even-parity spatial state the spin triplet is symmetric and the isospin singlet is antisymmetric. Their product has the required negative exchange sign. Two protons have symmetric isospin, so an even orbital requires a spin singlet. The nuclear interaction determines binding within the allowed channels.</p>",
  "other": {
   "B": "<p>Both proton and neutron are fermions.</p>",
   "C": "<p>The nuclear interaction remains present; exclusion constrains states.</p>",
   "D": "<p>Coulomb repulsion matters for protons but does not replace the symmetry argument.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 11,
  "why": "<p>Each momentum state holds two spin projections. At zero temperature the occupied states fill a sphere of radius <span class=\"fl-inline\">p_F</span> with</p><span class=\"fl-display\">n=\\frac{p_F^3}{3\\pi^2\\hbar^3}.</span><p>On compression the available states below a fixed momentum decrease, so the same particles must occupy higher momenta. Their greater momentum flux raises the pressure even at zero temperature.</p>",
  "other": {
   "A": "<p>The classical expression <i>nk<sub>B</sub>T</i> vanishes at zero temperature and cannot explain degeneracy pressure.</p>",
   "C": "<p>Exclusion changes state filling rather than adding a potential.</p>",
   "D": "<p>A single momentum state provides just two spin slots for this gas. A macroscopic number of identical fermions must fill many states.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 11,
  "why": "<p>With indistinguishable particles and overlapping inputs, the equal positive exchange contributions add coherently for the same output mode. For two different occupied input modes the normalized creation step from one to two particles in that output has amplitude factor <span class=\"fl-inline\">\\sqrt2</span>, so the probability is enhanced by two.</p>",
  "other": {
   "B": "<p>For these independent input occupations the two exchange assignments into one mode reinforce. Antibunching would require different conditions.</p>",
   "C": "<p>Exchange can change coincidences when wave packets overlap.</p>",
   "D": "<p>The effect is interference, not a new force.</p>"
  }
 },
 "MCQ-25": {
  "answer": "B",
  "page": 12,
  "why": "<p>In a number state the field factors in the rates are <span class=\"fl-inline\">n</span> for absorption and <span class=\"fl-inline\">n+1</span> for emission. Both are linear in <span class=\"fl-inline\">n</span>, so averaging a thermal distribution gives</p><span class=\"fl-display\">\\langle n\\rangle=3,\\qquad \\langle n+1\\rangle=4.</span><p>The extra one represents spontaneous emission and survives even for an empty mode.</p>",
  "other": {
   "A": "<p>This places the extra unit on absorption. Absorption must vanish in the vacuum, while spontaneous emission is still possible there.</p>",
   "C": "<p>Equal factors count stimulated processes alone. Total emission also includes the spontaneous contribution of one.</p>",
   "D": "<p>Square roots appear in number-state matrix elements. The rates use their squared magnitudes before averaging over the thermal distribution.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 12,
  "why": "<p>A common spin state is symmetric, so the spatial amplitude for identical fermions is antisymmetric. At <span class=\"fl-inline\">90^\\circ</span> the exchanged angle is also <span class=\"fl-inline\">90^\\circ</span>. Thus</p><span class=\"fl-display\">P_F\\propto|a-a|^2=0.</span><p>This cancellation requires indistinguishable alternatives and equal complex amplitudes. A distinguishable spin record would change the comparison.</p>",
  "other": {
   "A": "<p>Both assignments contribute to the same observed event. Retaining only the direct route misses the cancellation at this angle.</p>",
   "B": "<p>This incoherent sum would require some way of distinguishing the two routes. The common spin state leaves no such label.</p>",
   "D": "<p>Constructive addition gives this enhancement. A symmetric common spin state requires the fermions' spatial amplitudes to subtract.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 13,
  "why": "<p>Write the state for the event as <span class=\"fl-inline\">a|m_1\\rangle+b|m_2\\rangle</span> with normalized marker states. Its squared norm contains the interference contribution</p><span class=\"fl-display\">2\\operatorname{Re}[a^*b\\langle m_1|m_2\\rangle].</span><p>Orthogonal markers give zero overlap even if nobody reads the record. The remaining count is proportional to <span class=\"fl-inline\">|a|^2+|b|^2</span>.</p>",
  "other": {
   "B": "<p>Distinguishability removes rather than enhances interference.</p>",
   "C": "<p>A negative relative phase could reverse a coherent cross term. Orthogonal markers instead multiply it by zero.</p>",
   "D": "<p>A physical record distinguishes alternatives; it is not a common phase.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 13,
  "why": "<p>Count the nucleons and the two bound electrons of each neutral atom. Helium-3 gives <span class=\"fl-inline\">3+2=5</span> fermions and exchange sign <span class=\"fl-inline\">(-1)^5=-1</span>. Helium-4 gives <span class=\"fl-inline\">4+2=6</span> and sign <span class=\"fl-inline\">+1</span>. Thus two intact helium-3 atoms obey Fermi statistics.</p>",
  "other": {
   "A": "<p>The four nucleons and two electrons in a helium-4 atom give six fermion exchanges, an even count.</p>",
   "C": "<p>The two bound electrons contribute a positive combined sign in each isotope. The different neutron counts still matter.</p>",
   "D": "<p>Being a composite does not fix the exchange symmetry. The odd total of five constituent fermions gives helium-3 a negative exchange sign.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 13,
  "why": "<p>Two successive exchanges can restore the particle positions in a plane yet leave one trajectory winding around the other. That winding cannot be removed continuously without crossing the excluded coincidence. The path can therefore carry a phase beyond the ordinary three-dimensional signs.</p>",
  "other": {
   "B": "<p>Restricting the available paths can preserve a winding around the other particle. A phase can depend on that winding.</p>",
   "C": "<p>No new internal label is needed. The different histories trace different paths of the same indistinguishable particles.</p>",
   "D": "<p>A double exchange can wind one trajectory around the other. Unwinding it in the plane would require passing through the excluded coincidence.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 14,
  "why": "<p>The two products have unit norm. Their cross overlap is <span class=\"fl-inline\">\\langle ab|ba\\rangle=\\langle a|b\\rangle\\langle b|a\\rangle=|s|^2</span>, so</p><span class=\"fl-display\">\\big\\||ab\\rangle+|ba\\rangle\\big\\|^2=2+2|s|^2.</span><p>Divide by the square root. For identical states the denominator becomes two, exactly canceling the doubled numerator.</p>",
  "other": {
   "A": "<p>Subtracting the product overlap normalizes the antisymmetric difference for distinct states. The symmetric sum keeps both cross terms positive.</p>",
   "B": "<p>At zero overlap the two product states are orthogonal. The unnormalized sum then has norm <span class=\"fl-inline\">\\sqrt2</span>, while this expression gives one.</p>",
   "D": "<p>This works when the product states are orthogonal. For identical one-particle states the two terms coincide and give a norm of two.</p>"
  }
 },
 "MCQ-31": {
  "answer": "D",
  "page": 14,
  "why": "<p>The specified probabilities refer to one unordered outcome. The two terms inside <span class=\"fl-inline\">|a+a|^2</span> are alternatives leading to that event. A factor <span class=\"fl-inline\">1/2</span> could correct a later sum over both ordered copies of an outcome, but no such duplicate entries occur in this comparison.</p>",
  "other": {
   "A": "<p>Boson states and probabilities still require normalization under the stated convention.</p>",
   "B": "<p>Each detection is a whole event, not half a particle.</p>",
   "C": "<p>Random phase averaging would remove interference rather than justify the stated coherent sum.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 15,
  "why": "<p>The enhancement for <span class=\"fl-inline\">n</span> particles is <span class=\"fl-inline\">n!</span> relative to the distinguishable reference. To isolate the extra factor from the next addition, divide consecutive enhancements,</p><span class=\"fl-display\">\\frac{(n+1)!}{n!}=\\frac{(n+1)n!}{n!}=n+1.</span><p>For the first particle <span class=\"fl-inline\">n=0</span>, giving a factor of one.</p>",
  "other": {
   "B": "<p>This misses the newly available assignment.</p>",
   "C": "<p>The common <i>n!</i> cancels in the conditional comparison.</p>",
   "D": "<p>The square root is the corresponding amplitude factor.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 15,
  "why": "<p>The operator for mode <span class=\"fl-inline\">a</span> acts only on the first occupation and leaves the five bosons in <span class=\"fl-inline\">b</span> in place,</p><span class=\"fl-display\">a^\\dagger|2,5\\rangle=\\sqrt{2+1}\\,|3,5\\rangle.</span><p>The coefficient is <span class=\"fl-inline\">\\sqrt3</span>. Its squared magnitude three would enter a rate for the process.</p>",
  "other": {
   "A": "<p>This uses the occupation of mode <i>b</i>.</p>",
   "B": "<p>This incorrectly uses total particle number.</p>",
   "D": "<p>Three is the rate factor, not the amplitude.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 15,
  "why": "<p>With the same atomic transition and mode coupling, the emission rate has the form <span class=\"fl-inline\">R_n=C(n+1)</span>. The common coefficient cancels,</p><span class=\"fl-display\">\\frac{R_{20}}{R_0}=\\frac{20+1}{0+1}=21.</span><p>The constant term accounts for spontaneous emission into an empty mode and remains present in an occupied one.</p>",
  "other": {
   "A": "<p>This omits spontaneous emission from the occupied-mode comparison.</p>",
   "C": "<p>The rate uses the squared ladder coefficient.</p>",
   "D": "<p>This squares the occupation alone. The emission amplitude contains <span class=\"fl-inline\">\\sqrt{n+1}</span>, whose square gives a single factor of <span class=\"fl-inline\">n+1</span>.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 16,
  "why": "<p>Complex conjugation of a matrix element reverses the states and takes the adjoint. For <span class=\"fl-inline\">H^\\dagger=H</span> this means</p><span class=\"fl-display\">\\langle i|H|f\\rangle^*=\\langle f|H^\\dagger|i\\rangle</span><span class=\"fl-display\">=\\langle f|H|i\\rangle.</span><p>The two amplitudes have equal magnitudes. Different populations or available final states can still give different observed rates.</p>",
  "other": {
   "B": "<p>A minus sign is not the Hermiticity rule.</p>",
   "C": "<p>One side is an amplitude, not a probability.</p>",
   "D": "<p>Reverse transitions are generally allowed when selection rules permit.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 16,
  "why": "<p>Here the photon energy equals the thermal scale, so <span class=\"fl-inline\">x=\\hbar\\omega/(k_BT)=1</span>. Substitute into the exact Bose factor,</p><span class=\"fl-display\">\\bar n=\\frac1{e-1}=\\frac1{1.71828\\ldots}\\simeq0.582.</span><p>A fractional mean is consistent with observing only integer photon counts in individual trials.</p>",
  "other": {
   "A": "<p>This replaces the Planck denominator by one.</p>",
   "B": "<p>This is <i>e-1</i>, not its reciprocal.</p>",
   "D": "<p>This is <i>e</i>, not the occupation.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 16,
  "why": "<p>Each wave vector in the three-dimensional shell originally supported two independent transverse polarizations. Selecting one keeps the shell unchanged and divides the count by two,</p><span class=\"fl-display\">g_{\\rm one}(\\omega)=\\frac{\\omega^2}{2\\pi^2c^3}.</span><p>The quadratic frequency dependence comes from the shell area and survives this selection.</p>",
  "other": {
   "A": "<p>Fewer polarizations cannot increase the count.</p>",
   "B": "<p>The factor two is explicitly polarization degeneracy.</p>",
   "D": "<p>Polarization removal does not erase the <i>k</i>-space shell dependence.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 17,
  "why": "<p>For <span class=\"fl-inline\">x=\\hbar\\omega/(k_BT)\\ll1</span> the leading term is <span class=\"fl-inline\">e^x-1\\simeq x</span>. Each mode then carries mean thermal energy <span class=\"fl-inline\">\\hbar\\omega/x=k_BT</span>. Multiplying by the mode density gives the Rayleigh–Jeans limit,</p><span class=\"fl-display\">u_\\omega\\simeq\\frac{k_BT\\,\\omega^2}{\\pi^2c^3}.</span><p>The cancellation of <span class=\"fl-inline\">\\hbar</span> is a useful check on this classical limit.</p>",
  "other": {
   "A": "<p>This assigns one photon to each mode. A small photon energy compared with <span class=\"fl-inline\">k_BT</span> permits a mean occupation much larger than one.</p>",
   "B": "<p>This counts only one polarization. The two allowed transverse polarizations contribute equally at a given frequency.</p>",
   "C": "<p>The exponential occupation factor describes the high-frequency tail. At low frequency the occupation grows as <span class=\"fl-inline\">k_BT/(\\hbar\\omega)</span>.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 17,
  "why": "<p>Substitute <span class=\"fl-inline\">x=\\hbar\\omega/(k_BT)</span> in the integral of <span class=\"fl-inline\">u_\\omega</span> over all positive frequencies. Three powers of <span class=\"fl-inline\">T</span> arise from <span class=\"fl-inline\">\\omega^3</span> and one from <span class=\"fl-inline\">d\\omega</span>,</p><span class=\"fl-display\">u(T)=\\frac{(k_BT)^4}{\\pi^2c^3\\hbar^3}</span><span class=\"fl-display\">\\quad\\times\\int_0^\\infty\\frac{x^3\\,dx}{e^x-1}.</span><p>The dimensionless integral is constant. Doubling the temperature multiplies the energy density by sixteen.</p>",
  "other": {
   "A": "<p>Each mode in the classical limit has energy proportional to <span class=\"fl-inline\">T</span>. The range of significantly populated modes grows with temperature too.</p>",
   "B": "<p>The spherical shell supplies two powers of frequency, but the photon energy and the width of the populated band also vary with temperature.</p>",
   "C": "<p>This is the scaling of the total photon number density. Weighting the photons by their energies adds one more power of <span class=\"fl-inline\">T</span>.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 17,
  "why": "<p>The graph per unit wavelength has height</p><span class=\"fl-display\">u_\\lambda(\\lambda)=u_\\omega(2\\pi c/\\lambda)\\frac{2\\pi c}{\\lambda^2}.</span><p>Even at the wavelength corresponding to the peak of <span class=\"fl-inline\">u_\\omega</span>, the factor <span class=\"fl-inline\">\\lambda^{-2}</span> still has a nonzero slope. The product therefore peaks elsewhere, although matching intervals still contain the same energy.</p>",
  "other": {
   "A": "<p>A photon still has energy <span class=\"fl-inline\">\\hbar\\omega=hc/\\lambda</span>. Only the widths of the spectral bins change under conversion.</p>",
   "B": "<p>Both spectra describe the same cavity at the same temperature. Integrating over corresponding bands gives exactly the same energy.</p>",
   "D": "<p>Both spectra can include both polarizations. Even a constant factor of two would change the height without moving the maximum.</p>"
  }
 },
 "MCQ-41": {
  "answer": "D",
  "page": 18,
  "why": "<p>An intact helium-3 atom has an odd number of constituent fermions. Its superfluid order involves correlated pairs of atoms. The weak pairing interaction sets a small characteristic energy, so thermal agitation must be very low for this order to persist. Helium-4 atoms already exchange as bosons.</p>",
  "other": {
   "A": "<p>Intact helium-3 atoms exchange as fermions. Ignoring their internal detail still leaves a degenerate Fermi liquid at sufficiently low temperature.</p>",
   "B": "<p>The thermal wavelength varies as <span class=\"fl-inline\">1/\\sqrt{mT}</span>. At fixed temperature the lighter isotope actually has a longer wavelength.</p>",
   "C": "<p>Each helium-4 atom already behaves as a boson. The pairing requirement in this comparison concerns helium-3 atoms.</p>"
  }
 },
 "MCQ-42": {
  "answer": "A",
  "page": 18,
  "why": "<p>The typical spacing is <span class=\"fl-inline\">d\\sim n^{-1/3}</span>. Express the degeneracy estimate as</p><span class=\"fl-display\">n\\lambda_{\\rm th}^3\\sim(\\lambda_{\\rm th}/d)^3.</span><p>A value near unity means the thermal wave packets overlap appreciably. Computing a transition temperature in a strongly interacting liquid also requires its correlations and interactions.</p>",
  "other": {
   "B": "<p>Overlap makes exchange relevant. It gives no reason to neglect interactions or to assign the entire liquid to one orbital.</p>",
   "C": "<p>This estimate compares two lengths. An actual transition depends on statistics and on the correlations in the liquid.</p>",
   "D": "<p>Large separation compared with the thermal wavelength would require <span class=\"fl-inline\">n\\lambda_{\\rm th}^3\\ll1</span>, the dilute limit.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 18,
  "why": "<p>The spatial product <span class=\"fl-inline\">1s(1)1s(2)</span> is symmetric. Pair it with the spin singlet</p><span class=\"fl-display\">\\chi_s=\\frac{|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle}{\\sqrt2}.</span><p>The spin factor changes sign when the electron slots are exchanged, so the total state satisfies Pauli exclusion.</p>",
  "other": {
   "A": "<p>Interchanging the spin slots leaves this state unchanged. The common orbital also stays symmetric, so their product has the wrong exchange sign.</p>",
   "C": "<p>This triplet has zero total spin projection but is symmetric. Opposite projections alone do not establish the required exchange sign.</p>",
   "D": "<p>Both the spatial and spin quantum numbers would coincide. Antisymmetrizing two copies of the same complete one-electron state gives zero.</p>"
  }
 },
 "MCQ-44": {
  "answer": "D",
  "page": 19,
  "why": "<p>For the same pair of distinct orthonormal orbitals, a spin-independent Coulomb interaction has a common direct integral <span class=\"fl-inline\">J</span> and an exchange integral <span class=\"fl-inline\">K</span>. The symmetric and antisymmetric spatial states give</p><span class=\"fl-display\">\\langle V\\rangle_{\\pm}=J\\pm K.</span><p>The singlet requires the plus spatial state and the triplet the minus state. The difference <span class=\"fl-inline\">2K</span> arises from the interference of exchanged assignments.</p>",
  "other": {
   "A": "<p>Both particles are electrons with the same charge.</p>",
   "B": "<p>There is no universal added Pauli potential.</p>",
   "C": "<p>The level splitting belongs to the atom, not the detector.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 19,
  "why": "<p>Write the occupied bonding orbital as <span class=\"fl-inline\">\\phi_b</span>. The product <span class=\"fl-inline\">\\phi_b(1)\\phi_b(2)</span> is symmetric under interchange. Multiplying it by a spin singlet gives an antisymmetric total wavefunction. Each of the two spin-orbitals is occupied just once, as exclusion requires.</p>",
  "other": {
   "A": "<p>Chemical bonding does not suspend antisymmetry.</p>",
   "C": "<p>The spin parts make the complete states distinct.</p>",
   "D": "<p>Electrons remain identical across the molecule.</p>"
  }
 },
 "MCQ-46": {
  "answer": "C",
  "page": 20,
  "why": "<p>Compare the energy of an aligned state with that of a competing spin arrangement using the same material Hamiltonian. Changing band occupation or orbital overlap changes the kinetic and exchange contributions. Fermi statistics restricts both trial states, yet their energy ordering depends on the solid.</p>",
  "other": {
   "A": "<p>Parity alone cannot determine a band-structure energy.</p>",
   "B": "<p>Charge sign is shared by magnetic and nonmagnetic solids.</p>",
   "D": "<p>Temperature matters after the underlying energy competition is known.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 20,
  "why": "<p>Write the total sign as <span class=\"fl-inline\">\\eta_{\\rm space}\\eta_{\\rm spin,isospin}=-1</span>. For a symmetric orbital, <span class=\"fl-inline\">\\eta_{\\rm space}=+1</span> and the internal sign must be negative. Two protons in such an orbital have symmetric isospin and therefore require an antisymmetric spin singlet.</p>",
  "other": {
   "B": "<p>Symmetric times symmetric violates total antisymmetry.</p>",
   "C": "<p>Exchange symmetry fixes the combined sign.</p>",
   "D": "<p>Allowed antisymmetric internal combinations need not vanish.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 20,
  "why": "<p>In three dimensions the radius of the occupied momentum sphere scales as <span class=\"fl-inline\">p_F\\propto n^{1/3}</span>. For a nonrelativistic gas <span class=\"fl-inline\">E_F=p_F^2/(2m)</span>, giving</p><span class=\"fl-display\">P=\\frac25 nE_F\\propto n^{5/3}.</span><p>Increasing the density by a factor of eight therefore raises the degeneracy pressure by a factor of 32.</p>",
  "other": {
   "A": "<p>Linear scaling omits the increasing Fermi energy.</p>",
   "B": "<p>The <i>n<sup>4/3</sup></i> form is the ultrarelativistic limit.</p>",
   "D": "<p>Quadratic scaling is not the ideal three-dimensional Fermi result.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 21,
  "why": "<p>If the two polarization states are <span class=\"fl-inline\">|u\\rangle</span> and <span class=\"fl-inline\">|v\\rangle</span>, the exchanged two-slot records have overlap</p><span class=\"fl-display\">\\langle uv|vu\\rangle=|\\langle u|v\\rangle|^2.</span><p>Orthogonal input polarizations make this factor zero. An unsorted measurement that preserves those records has no exchange interference even though the particles remain identical bosons.</p>",
  "other": {
   "A": "<p>Complete visibility would require indistinguishable records as well as matching path magnitudes. Here the two records have zero overlap.</p>",
   "C": "<p>A factor of one half would require partial overlap of the two recorded assignments. Their polarization states are exactly orthogonal.</p>",
   "D": "<p>A projection onto a diagonal polarization can produce this single-particle overlap. The measurement here sums over both polarizations without such selection.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 21,
  "why": "<p>Evaluate the occupation at <span class=\"fl-inline\">x=\\hbar\\omega/(k_BT)=3</span> and expose the leading exponential,</p><span class=\"fl-display\">\\bar n=\\frac{e^{-3}}{1-e^{-3}}\\simeq0.0524.</span><p>The Wien estimate <span class=\"fl-inline\">e^{-3}\\simeq0.0498</span> is about five percent low. The low-frequency prediction <span class=\"fl-inline\">1/3</span> is far too large at this energy.</p>",
  "other": {
   "A": "<p>The classical estimate <span class=\"fl-inline\">1/x</span> assumes <span class=\"fl-inline\">x\\ll1</span>. At <span class=\"fl-inline\">x=3</span> this gives more than six times the actual occupation.</p>",
   "C": "<p>The Boltzmann factor for an energy cost of <span class=\"fl-inline\">3k_BT</span> decays with the energy. A growing exponential predicts a highly occupied mode.</p>",
   "D": "<p>A single mode can have zero, one or several photons. Here the energy cost of even one photon makes the empty state most probable.</p>"
  }
 },
 "FRQ-01": {
  "page": 22,
  "why": "<p><b>(a)</b> Label incoming modes <span class=\"fl-inline\">1,2</span> and counters <span class=\"fl-inline\">A,B</span>. The two assignments are</p><span class=\"fl-display\">\\begin{array}{c|cc}\\text{direct }a&amp;1\\to A&amp;2\\to B\\\\\\text{exchange }b&amp;1\\to B&amp;2\\to A\\end{array}</span><p>Both give one count at each counter. Their relative exchange sign is positive for the bosons and negative for fermions with a symmetric spin state. The input labels do not survive as measured particle identities.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-3-04-01.svg\" width=\"720\" height=\"557\" alt=\"One assignment takes inputs 1 and 2 to A and B. The other interchanges A and B. For the given amplitudes the distinguishable count weight is 8, the boson result is 12 and the common-spin fermion result is 4.\"></button><figcaption>The two drawings label the same final coincidence. For these amplitudes, adding the exchange term raises the relative count weight by four and subtracting it lowers the weight by four.</figcaption></figure><p><b>(b)</b> Expanding the coherent sums gives</p><span class=\"fl-display\">P_B=|a+b|^2=P_D+2\\operatorname{Re}(a^*b),</span><span class=\"fl-display\">P_F=|a-b|^2=P_D-2\\operatorname{Re}(a^*b).</span><p>Distinguishable assignments leave separate records, so <span class=\"fl-inline\">P_D=|a|^2+|b|^2</span>. These are relative count weights in the given units.</p><p><b>(c)</b> Each squared amplitude is four. The interference term is</p><span class=\"fl-display\">2\\operatorname{Re}(a^*b)=8\\cos(\\pi/3)=4.</span><p>Thus <span class=\"fl-inline\">P_B=12</span>, <span class=\"fl-inline\">P_D=8</span> and <span class=\"fl-inline\">P_F=4</span>. Subtract the distinguishable reference at the same incident flux to isolate a gain of four or a loss of four.</p><p><b>(d)</b> With records <span class=\"fl-inline\">|d\\rangle,|e\\rangle</span> the count is the squared norm of <span class=\"fl-inline\">a|d\\rangle\\pm b|e\\rangle</span>. The interference term now contains <span class=\"fl-inline\">\\langle d|e\\rangle</span>. For orthogonal records it vanishes, yielding eight for either sign in the unsorted sample. The different records remove interference without changing the particle statistics or introducing a force.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for both assignments; 1 for identifying one complete final event; 1 for the plus/minus exchange signs.</li><li><b>Part (b), 3 points:</b> 1 point for each of the boson, fermion, and distinguishable formulas, including the correct cross-term sign.</li><li><b>Part (c), 3 points:</b> 1 point each for 12, 8, and 4 with a clear link to counter rates.</li><li><b>Part (d), 3 points:</b> 1 point for orthogonal records; 1 for removing the cross term and obtaining 8; 1 for distinguishing decoherence from a force.</li></ul><h4>Acceptable alternatives</h4><p>A phasor construction or direct complex-number multiplication earns full credit.</p><h4>Common errors</h4><p>Do not add boson or fermion probabilities before combining the two assignment amplitudes.</p>"
 },
 "FRQ-02": {
  "page": 23,
  "why": "<p><b>(a)</b> Both parallel preparations, <span class=\"fl-inline\">|++\\rangle</span> and <span class=\"fl-inline\">|--\\rangle</span>, give the same spin record for the two assignments. For an opposite-spin input the assignments give <span class=\"fl-inline\">|+-\\rangle</span> and <span class=\"fl-inline\">|-+\\rangle</span> at the counters, whose overlap is zero. Ignoring the spins still requires summing over those orthogonal outcomes.</p><p><b>(b)</b> Parallel spin leaves the antisymmetric spatial amplitude <span class=\"fl-inline\">a-a</span>. Opposite spin gives a final amplitude vector <span class=\"fl-inline\">a|+-\\rangle-a|-+\\rangle</span> or its negative. Thus the relative counts are</p><span class=\"fl-display\">P_{++}=P_{--}=|a-a|^2=0,</span><span class=\"fl-display\">P_{+-}=P_{-+}=2|a|^2.</span><p><b>(c)</b> The four preparations form a mixture. Average their probabilities with weight <span class=\"fl-inline\">1/4</span> each,</p><span class=\"fl-display\">P_{\\rm unpol}=\\frac{0+2|a|^2+2|a|^2+0}{4}=|a|^2.</span><p>This is half the distinguishable count <span class=\"fl-inline\">2|a|^2</span>. An effective spinless fermion model with only one internal state has complete cancellation at this angle.</p><p><b>(d)</b> Full polarization selects a parallel preparation and gives zero. For independent inputs with identical up fraction <span class=\"fl-inline\">p</span>, opposite spins occur with probability <span class=\"fl-inline\">2p(1-p)</span>, so</p><span class=\"fl-display\">P(90^\\circ)=4p(1-p)|a|^2.</span><p>Measure <span class=\"fl-inline\">p</span> independently and compare normalized coincidence counts while changing the degree of polarization. Rotating both fully polarized spins together should leave the cancellation intact.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the two parallel sectors; 1 for the two opposite sectors; 1 for explaining record orthogonality.</li><li><b>Part (b), 3 points:</b> 1 point for zero in parallel sectors; 1 for <i>2|a|<sup>2</sup></i> in opposite sectors; 1 for the correct addition rule.</li><li><b>Part (c), 3 points:</b> 1 point for the one-quarter average; 1 for <i>|a|<sup>2</sup></i>; 1 for both requested comparisons.</li><li><b>Part (d), 3 points:</b> 1 point for selecting a parallel sector; 1 for zero; 1 for a measurable polarization scan.</li></ul><h4>Acceptable alternatives</h4><p>A density-matrix trace over spin is an acceptable equivalent derivation.</p><h4>Common errors</h4><p>Do not average spin amplitudes from mutually exclusive source preparations.</p>"
 },
 "FRQ-03": {
  "page": 23,
  "why": "<p><b>(a)</b> Swapping identical intact composites exchanges their corresponding fermion pairs. With <span class=\"fl-inline\">N</span> such pairs the product sign is <span class=\"fl-inline\">(-1)^N</span>, giving</p><span class=\"fl-display\">\\eta_A=(-1)^4=+1,\\qquad \\eta_B=(-1)^5=-1.</span><p>Composite A exchanges as a boson and B as a fermion in this unresolved description.</p><p><b>(b)</b> An alpha particle has two protons and two neutrons, so its four-fermion nuclear exchange parity is even. A neutral helium-4 atom adds two electrons for six total and remains bosonic. Helium-3 has three nucleons plus two electrons, an odd total, and is fermionic.</p><p><b>(c)</b> The constituent calculation starts with each fermion's exchange sign already known. Applying an ordinary swap twice gives <span class=\"fl-inline\">P_{12}^2=I</span> and eigenvalues <span class=\"fl-inline\">\\pm1</span>, but cannot assign a sign to each elementary spin. That connection requires additional assumptions such as relativistic locality.</p><p><b>(d)</b> Resolved excitation, breakup, or distinct internal records can make different exchange histories distinguishable or populate several channels. Energy-dependent loss of bunching or the opening of breakup products would signal failure of the single-composite model.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for one sign per constituent exchange; 1 for even parity; 1 for odd parity.</li><li><b>Part (b), 3 points:</b> 1 point each for alpha, helium-4, and helium-3 with correct constituent counts.</li><li><b>Part (c), 3 points:</b> 1 point for stating the result is composite-level; 1 for the theorem's relativistic scope; 1 for avoiding circular derivation.</li><li><b>Part (d), 3 points:</b> 1 point for resolved structure; 1 for distinguishability or breakup; 1 for a concrete observable.</li></ul><h4>Acceptable alternatives</h4><p>Counting total half-integer-spin constituents rather than naming nucleons and electrons is acceptable.</p><h4>Common errors</h4><p>Do not classify a composite from only its electrons or only its nucleus when the whole atom is exchanged.</p>"
 },
 "FRQ-04": {
  "page": 24,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">|ab\\rangle=|a\\rangle|b\\rangle</span> and <span class=\"fl-inline\">|\\Phi\\rangle=|ab\\rangle+|ba\\rangle</span>. The four terms in its squared norm are</p><span class=\"fl-display\">\\langle ab|ab\\rangle=\\langle ba|ba\\rangle=1,</span><span class=\"fl-display\">\\langle ab|ba\\rangle=s s^*=|s|^2,</span><span class=\"fl-display\">\\langle ba|ab\\rangle=s^*s=|s|^2.</span><p>The two different slot assignments need not be orthogonal.</p><p><b>(b)</b> Summing gives <span class=\"fl-inline\">\\langle\\Phi|\\Phi\\rangle=2+2|s|^2</span>. Divide by its positive square root to obtain the unit symmetric ket</p><span class=\"fl-display\">|\\Psi_B\\rangle=\\frac{|ab\\rangle+|ba\\rangle}{\\sqrt{2(1+|s|^2)}}.</span><p><b>(c)</b> For <span class=\"fl-inline\">s=1/2</span> the squared norm before normalization is <span class=\"fl-inline\">2+2/4=5/2</span>. The coefficient is <span class=\"fl-inline\">\\sqrt{2/5}\\simeq0.6325</span>. At <span class=\"fl-inline\">s=0</span> it returns to <span class=\"fl-inline\">1/\\sqrt2</span>. At <span class=\"fl-inline\">s=1</span> the two products coincide and the factor <span class=\"fl-inline\">1/2</span> exactly cancels the two identical terms.</p><p><b>(d)</b> Label the two packets by orthogonal internal states <span class=\"fl-inline\">|u\\rangle,|v\\rangle</span>. The complete one-particle overlap is now <span class=\"fl-inline\">s\\langle u|v\\rangle=0</span>. The normalization becomes <span class=\"fl-inline\">1/\\sqrt2</span> and the unsorted coincidence loses its exchange cross term. Spatial overlap is still one half. Selecting a common superposition of the markers can restore interference in a conditional sample.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the symmetric numerator; 1 for two self-products; 1 for two cross-products.</li><li><b>Part (b), 3 points:</b> 1 point for each self contribution; 1 for <i>2|s|<sup>2</sup></i>; 1 for the final square-root denominator.</li><li><b>Part (c), 3 points:</b> 1 point for <i>√(2/5)</i>; 1 for the orthogonal limit; 1 for the identical-state limit.</li><li><b>Part (d), 3 points:</b> 1 point for complete-state overlap; 1 for a zero cross term; 1 for a conditional marker test.</li></ul><h4>Acceptable alternatives</h4><p>A creation-operator construction in nonorthogonal modes is acceptable if commutators and normalization are handled explicitly.</p><h4>Common errors</h4><p>Do not substitute <i>s=1/2</i> after using an orthogonal-mode normalization.</p>"
 },
 "FRQ-05": {
  "page": 25,
  "why": "<p><b>(a)</b> Count one click in each detector element once, independent of ordering. Two assignments lead to this pair. Distinguishable particles leave orthogonal records of the assignment, so</p><span class=\"fl-display\">P_D=|a|^2+|a|^2=2|a|^2.</span><p><b>(b)</b> With identical bosons and no record, add the two equal complex amplitudes for this same event,</p><span class=\"fl-display\">\\mathcal A_B=a+a=2a,\\qquad P_B=4|a|^2.</span><p>The event is already counted once. An extra division by two would mix the unordered calculation with a convention that counts both orders of the detector pair.</p><p><b>(c)</b> Divide by the full distinguishable reference. The enhancement is <span class=\"fl-inline\">4|a|^2/(2|a|^2)=2</span>. With the specified single-assignment weight <span class=\"fl-inline\">0.01</span>,</p><span class=\"fl-display\">P_D=0.02,\\qquad P_B=0.04.</span><p><b>(d)</b> At two different directions the assignment amplitudes <span class=\"fl-inline\">A=a_1b_2</span> and <span class=\"fl-inline\">B=a_2b_1</span> may differ. Without markers the correct expression is <span class=\"fl-inline\">P_B=|A+B|^2</span>. With normalized records of overlap <span class=\"fl-inline\">s</span>, the cross term becomes</p><span class=\"fl-display\">2\\operatorname{Re}(A^*Bs).</span><p>Separated directions alone may still leave both assignments indistinguishable. Orthogonal records set <span class=\"fl-inline\">s=0</span> for every phase. With <span class=\"fl-inline\">s=1</span> and nonzero amplitudes in quadrature the real part also vanishes at that setting, but varying the relative phase restores an interference signal.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the unordered outcome. Identify the two exclusive assignments. Compute their probability sum.</li><li><b>Part (b), 3 points.</b> Add the amplitudes. Square the sum. Explain the absence of another counting factor.</li><li><b>Part (c), 3 points.</b> Obtain the ratio. Calculate the distinguishable weight. Calculate the boson weight.</li><li><b>Part (d), 3 points.</b> Write both unequal assignment terms. Distinguish detector separation from assignment information. Contrast zero record overlap with a single phase zero.</li></ul><h4>Alternative approach</h4><p>A normalized correlation-function derivation of the same factor is acceptable.</p><h4>Common errors</h4><p>Four is the ratio to a single assignment. The distinguishable reference has two assignments. Also, a single zero of the cross term does not establish that a record was made.</p>"
 },
 "FRQ-06": {
  "page": 26,
  "why": "<p><b>(a)</b> There are <span class=\"fl-inline\">4!=24</span> permutations. For common complex amplitude <span class=\"fl-inline\">a</span> and the same unordered event, distinguishable weights give <span class=\"fl-inline\">24|a|^2</span> while the coherent sum gives <span class=\"fl-inline\">|24a|^2</span>. The enhancement relative to the first is therefore <span class=\"fl-inline\">24</span>.</p><p><b>(b)</b> The first three particles already carry the factor <span class=\"fl-inline\">3!</span>. Comparing the next addition with that preparation gives</p><span class=\"fl-display\">\\frac{4!}{3!}=\\frac{4\\cdot3!}{3!}=4.</span><p>This is the extra probability or rate factor for adding the fourth boson under the stated conditions.</p><p><b>(c)</b> A rate factor of four means a number-state amplitude factor of two. Thus <span class=\"fl-inline\">a^\\dagger|3\\rangle=2|4\\rangle</span>. Starting in the vacuum, multiply the four successive coefficients,</p><span class=\"fl-display\">(a^\\dagger)^4|0\\rangle</span><span class=\"fl-display\">=\\sqrt{1\\cdot2\\cdot3\\cdot4}\\,|4\\rangle=\\sqrt{4!}\\,|4\\rangle.</span><p><b>(d)</b> For independent modes the creation operators commute. The normalized state is</p><span class=\"fl-display\">|3,2\\rangle=\\frac{(a_a^\\dagger)^3(a_b^\\dagger)^2}{\\sqrt{3!\\,2!}}|0,0\\rangle.</span><p>Acting once more gives <span class=\"fl-inline\">a_a^\\dagger|3,2\\rangle=2|4,2\\rangle</span> or <span class=\"fl-inline\">a_b^\\dagger|3,2\\rangle=\\sqrt3\\,|3,3\\rangle</span>. Only the selected occupation enters its coefficient.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for 24 permutations; 1 for coherent addition; 1 for the enhancement ratio 24.</li><li><b>Part (b), 3 points:</b> 1 point for the factorial ratio; 1 for cancellation of <i>3!</i>; 1 for rate factor four.</li><li><b>Part (c), 3 points:</b> 1 point for amplitude two; 1 for the product of square roots; 1 for <i>√(4!)</i>.</li><li><b>Part (d), 3 points:</b> 1 point for the two-mode state; 1 for coefficient two; 1 for coefficient <i>√(3)</i>.</li></ul><h4>Acceptable alternatives</h4><p>An induction using the bosonic commutator is acceptable for part (c).</p><h4>Common errors</h4><p>Do not use <i>n+1</i> as an amplitude or <i>√(n+1)</i> as a rate.</p>"
 },
 "FRQ-07": {
  "page": 27,
  "why": "<p><b>(a)</b> The atom loses excitation when the field gains a photon. The process and its exact reverse are</p><span class=\"fl-display\">|e,8\\rangle\\longrightarrow|g,9\\rangle,</span><span class=\"fl-display\">|g,9\\rangle\\longrightarrow|e,8\\rangle.</span><p>Reversing swaps the <b>entire</b> initial and final states, including the mode occupations.</p><p><b>(b)</b> The field factors are <span class=\"fl-inline\">\\langle9|a^\\dagger|8\\rangle=\\sqrt9</span> and <span class=\"fl-inline\">\\langle8|a|9\\rangle=\\sqrt9</span>. If the matter part of emission is <span class=\"fl-inline\">M</span>, Hermiticity gives</p><span class=\"fl-display\">\\langle g,9|H|e,8\\rangle=3M,</span><span class=\"fl-display\">\\langle e,8|H|g,9\\rangle=3M^*.</span><p><b>(c)</b> The two coefficients are both three. Squaring yields the same rate factor nine, or <span class=\"fl-inline\">9|M|^2</span> with the common matter factor. Absorption <b>from eight</b> would instead end at seven and have coefficient <span class=\"fl-inline\">\\sqrt8</span>, giving a different comparison.</p><p><b>(d)</b> Emission from occupation eight splits as <span class=\"fl-inline\">9=1+8</span>, one spontaneous and eight stimulated units. For large occupation the relative difference between <span class=\"fl-inline\">n+1</span> and <span class=\"fl-inline\">n</span> is <span class=\"fl-inline\">1/n</span> compared with <span class=\"fl-inline\">n</span>. Induced emission and absorption then share the classical scaling with field intensity.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the emission state pair; 1 for the reverse pair; 1 for recognizing they connect 8 and 9.</li><li><b>Part (b), 3 points:</b> 1 point for each ladder action; 1 for the conjugate matrix-element relation.</li><li><b>Part (c), 3 points:</b> 1 point for amplitude three; 1 for rate nine; 1 for distinguishing absorption from an eight-photon initial state.</li><li><b>Part (d), 3 points:</b> 1 point for the spontaneous one; 1 for eight stimulated units; 1 for the <i>1/n</i> relative difference.</li></ul><h4>Acceptable alternatives</h4><p>A diagram with correctly labelled number states and conjugate arrows is acceptable.</p><h4>Common errors</h4><p>Do not compare emission from <i>n</i> with absorption from <i>n</i>; exact reverse processes connect <i>n</i> and <i>n+1</i>.</p>"
 },
 "FRQ-08": {
  "page": 28,
  "why": "<p><b>(a)</b> Each upper atom contributes <span class=\"fl-inline\">n</span> stimulated units and one spontaneous unit into the chosen mode. Each lower atom contributes <span class=\"fl-inline\">n</span> absorption units. At <span class=\"fl-inline\">n=25</span>,</p><span class=\"fl-display\">R_{\\rm stim}=600(25)=15{,}000,</span><span class=\"fl-display\">R_{\\rm abs}=400(25)=10{,}000,</span><span class=\"fl-display\">R_{\\rm spont}=600.</span><p><b>(b)</b> The stimulated excess is <span class=\"fl-inline\">15{,}000-10{,}000=5{,}000</span>. Including spontaneous emission gives <span class=\"fl-inline\">15{,}600</span> downward units and</p><span class=\"fl-display\">R_{\\rm net}=15{,}600-10{,}000=5{,}600.</span><p><b>(c)</b> The no-loss balance is <span class=\"fl-inline\">R_{\\rm net}=(N_e-N_g)n+N_e</span>. For equal transition strengths and nondegenerate levels, the coefficient of the existing occupation is positive when <span class=\"fl-inline\">N_e&gt;N_g</span>. The additive spontaneous term can seed the field even at <span class=\"fl-inline\">n=0</span>.</p><p><b>(d)</b> The loss coefficient is <span class=\"fl-inline\">6{,}000/25=240</span> per photon, larger than the stimulated gain coefficient <span class=\"fl-inline\">600-400=200</span>. In common rate units,</p><span class=\"fl-display\">R_{\\rm net,loss}=(200-240)n+600.</span><p>The coefficient is negative, so the mode is below threshold. At <span class=\"fl-inline\">n=25</span> the total rate is <span class=\"fl-inline\">-400</span>, consistent with subtracting <span class=\"fl-inline\">6{,}000</span> from <span class=\"fl-inline\">5{,}600</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point each for 15,000 stimulated emission, 10,000 absorption, and 600 spontaneous units.</li><li><b>Part (b), 3 points:</b> 1 point for 5,000; 1 for 15,600 downward total; 1 for 5,600 net total.</li><li><b>Part (c), 3 points:</b> 1 point for positive gain; 1 for <i>N<sub>e</sub>&gt;N<sub>g</sub></i>; 1 for separating seed from intensity gain.</li><li><b>Part (d), 3 points:</b> 1 point for comparison with 6,000; 1 for below threshold; 1 for the common-rate qualification.</li></ul><h4>Acceptable alternatives</h4><p>Including explicit Einstein coefficients is acceptable if the same coefficient is used consistently.</p><h4>Common errors</h4><p>Do not square the occupation rate factors or count spontaneous emission as proportional to <i>n</i>.</p>"
 },
 "FRQ-09": {
  "page": 29,
  "why": "<p><b>(a)</b> Absorption from occupation <span class=\"fl-inline\">n</span> has field coefficient <span class=\"fl-inline\">\\sqrt n</span>, while emission into that mode has coefficient <span class=\"fl-inline\">\\sqrt{n+1}</span>. Hermitian conjugacy makes the reverse coupling strengths equal. Square, average and multiply by the available atom counts to obtain <span class=\"fl-inline\">N_g\\bar n</span> upward and <span class=\"fl-inline\">N_e(\\bar n+1)</span> downward.</p><p><b>(b)</b> Equate these factors and insert <span class=\"fl-inline\">N_e/N_g=e^{-x}</span>. Rearranging gives</p><span class=\"fl-display\">\\bar n=e^{-x}(\\bar n+1),</span><span class=\"fl-display\">\\bar n(1-e^{-x})=e^{-x},</span><span class=\"fl-display\">\\bar n=\\frac{e^{-x}}{1-e^{-x}}=\\frac1{e^x-1}.</span><p><b>(c)</b> At <span class=\"fl-inline\">x=\\ln3</span> the result is <span class=\"fl-inline\">1/(3-1)=1/2</span>. Independently let <span class=\"fl-inline\">q=e^{-x}=1/3</span>. The sum <span class=\"fl-inline\">\\sum_{n=0}^\\infty q^n=(1-q)^{-1}</span> normalizes <span class=\"fl-inline\">P_n=(1-q)q^n</span>. Differentiate the sum to find the mean,</p><span class=\"fl-display\">\\sum_n nP_n=(1-q)q\\frac{d}{dq}\\frac1{1-q}</span><span class=\"fl-display\">=\\frac{q}{1-q}=\\frac12.</span><p><b>(d)</b> Deleting the spontaneous term leaves <span class=\"fl-inline\">(N_g-N_e)\\bar n=0</span>. At finite positive temperature and nonzero level spacing <span class=\"fl-inline\">N_g&gt;N_e</span>, forcing the trivial empty-mode solution. Even if the populations were equal, the equation would leave the occupation undetermined. The extra one is essential to obtain the finite thermal mean.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for photon-dependent absorption; 1 for stimulated emission; 1 for the spontaneous one.</li><li><b>Part (b), 3 points:</b> 1 point for the balance equation; 1 for collecting <i>n̄</i>; 1 for the Planck result.</li><li><b>Part (c), 3 points:</b> 1 point for one half; 1 for the normalized geometric distribution; 1 for its mean.</li><li><b>Part (d), 3 points:</b> 1 point for the altered equation; 1 for its incorrect population demand; 1 for explaining the trivial zero solution.</li></ul><h4>Acceptable alternatives</h4><p>A partition-function derivation may replace the geometric-series calculation in part (c).</p><h4>Common errors</h4><p>Do not use the Fermi-Dirac plus sign in the denominator.</p>"
 },
 "FRQ-10": {
  "page": 29,
  "why": "<p><b>(a)</b> Translating a mode along direction <span class=\"fl-inline\">i</span> by the box length must reproduce its phase. Thus <span class=\"fl-inline\">e^{ik_iL}=1</span>, or <span class=\"fl-inline\">k_i=2\\pi n_i/L</span> with integer <span class=\"fl-inline\">n_i</span>. With three independent directions, the wave-vector cell for each polarization has volume</p><span class=\"fl-display\">\\Delta^3 k=(2\\pi/L)^3=(2\\pi)^3/V.</span><p><b>(b)</b> The full shell of thickness <span class=\"fl-inline\">dk</span> has volume <span class=\"fl-inline\">4\\pi k^2\\,dk</span>. Divide by the cell volume and multiply by two independent transverse polarizations,</p><span class=\"fl-display\">dN=2\\frac{4\\pi k^2\\,dk}{(2\\pi)^3/V},</span><span class=\"fl-display\">\\frac{dN}{V}=\\frac{k^2}{\\pi^2}\\,dk.</span><p>Both signs of each component are already included by integrating over the full shell.</p><p><b>(c)</b> The two powers of <span class=\"fl-inline\">k</span> supply <span class=\"fl-inline\">\\omega^2/c^2</span> and <span class=\"fl-inline\">dk</span> gives another factor <span class=\"fl-inline\">1/c</span>,</p><span class=\"fl-display\">g(\\omega)=\\frac1V\\frac{dN}{d\\omega}=\\frac{\\omega^2}{\\pi^2c^3}.</span><p>Its units are <span class=\"fl-inline\">\\mathrm{s^{-2}}/(\\mathrm{m/s})^3=\\mathrm{s/m^3}</span>. Multiplying by volume and an angular-frequency interval gives a pure count.</p><p><b>(d)</b> For standing waves the typical spacing in each direction is <span class=\"fl-inline\">\\pi/L</span>. The grid is eight times as dense but the positive octant uses one eighth of the shell. This restores the same bulk count with two polarizations. Boundary and zero-index corrections matter in a small cavity, where individual resonances and mode shapes are resolved.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for each component spacing; 1 for multiplying three spacings; 1 for <i>(2π)<sup>3</sup>/V</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the shell; 1 for two polarizations; 1 for <i>k<sup>2</sup>dk/π<sup>2</sup></i>.</li><li><b>Part (c), 3 points:</b> 1 point for substituting <i>k</i>; 1 for substituting <i>dk</i>; 1 for formula and dimensions.</li><li><b>Part (d), 3 points:</b> 1 point for consistent standing-wave counting; 1 for the bulk-limit agreement; 1 for discrete small-cavity modes.</li></ul><h4>Acceptable alternatives</h4><p>Counting an octant of standing-wave <i>k</i>-space is acceptable when all degeneracy factors are explicit.</p><h4>Common errors</h4><p>Do not omit polarization or mix angular frequency with ordinary frequency without a <i>2π</i> conversion.</p>"
 },
 "FRQ-11": {
  "page": 30,
  "why": "<p><b>(a)</b> For each angular-frequency interval multiply the number of modes per unit volume, the energy of one photon and the mean number per mode,</p><span class=\"fl-display\">u_\\omega=\\frac{\\omega^2}{\\pi^2 c^3}\\,\\hbar\\omega\\,\\frac1{e^x-1}.</span><p>The mode count includes both polarizations. Only the occupation factor depends on temperature at fixed <span class=\"fl-inline\">\\omega</span>.</p><p><b>(b)</b> For <span class=\"fl-inline\">x\\ll1</span>, <span class=\"fl-inline\">e^x-1=x+O(x^2)</span>. Inserting the leading term gives</p><span class=\"fl-display\">u_{\\rm RJ}\\simeq\\frac{\\hbar\\omega^3}{\\pi^2 c^3 x}</span><span class=\"fl-display\">=\\frac{k_BT\\,\\omega^2}{\\pi^2 c^3}.</span><p>Thus each mode contributes approximately <span class=\"fl-inline\">k_BT</span> and <span class=\"fl-inline\">\\hbar</span> cancels.</p><p><b>(c)</b> For <span class=\"fl-inline\">x\\gg1</span> the occupation is <span class=\"fl-inline\">e^{-x}/(1-e^{-x})\\simeq e^{-x}</span>, giving <span class=\"fl-inline\">u_{\\rm W}\\simeq\\hbar\\omega^3e^{-x}/(\\pi^2c^3)</span>. Compare the dimensionless factors multiplying the common prefactor. At <span class=\"fl-inline\">x=0.05</span> the exact value is <span class=\"fl-inline\">19.504</span>, the low-frequency estimate <span class=\"fl-inline\">20</span> and the Wien estimate <span class=\"fl-inline\">0.9512</span>. At <span class=\"fl-inline\">x=8</span> the exact value is <span class=\"fl-inline\">0.00033558</span>, the low-frequency estimate <span class=\"fl-inline\">0.125</span> and the Wien estimate <span class=\"fl-inline\">0.00033546</span>. Only the first approximation works well at the first point and only the second at the second point.</p><p><b>(d)</b> With classical equipartition the integrated spectrum up to a cutoff grows as <span class=\"fl-inline\">\\int_0^\\Omega\\omega^2\\,d\\omega=\\Omega^3/3</span>. Removing the cutoff would give infinite energy. Quantization supplies the Bose occupation <span class=\"fl-inline\">(e^{\\hbar\\omega/(k_BT)}-1)^{-1}</span>, whose exponential tail makes the integral of <span class=\"fl-inline\">\\omega^3</span> times that factor converge.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point each for mode density, photon energy, and occupation.</li><li><b>Part (b), 3 points:</b> 1 point for the expansion; 1 for substitution; 1 for the final Rayleigh-Jeans form.</li><li><b>Part (c), 3 points:</b> 1 point for the Wien form; 1 for the <i>x=0.05</i> comparison; 1 for the <i>x=8</i> comparison.</li><li><b>Part (d), 3 points:</b> 1 point for equipartition; 1 for growing mode count and divergence; 1 for exponential occupation suppression.</li></ul><h4>Acceptable alternatives</h4><p>Comparisons may use ratios to the exact Planck function rather than the quoted decimal estimates.</p><h4>Common errors</h4><p>Do not use the small-<i>x</i> expansion in the high-frequency tail.</p>"
 },
 "FRQ-12": {
  "page": 31,
  "why": "<p><b>(a)</b> Differentiate the relation between angular frequency and wavelength,</p><span class=\"fl-display\">\\frac{d\\omega}{d\\lambda}=-\\frac{2\\pi c}{\\lambda^2}.</span><p>Wavelength orders the bins oppositely to frequency. For a positive bin width use <span class=\"fl-inline\">|d\\omega|=(2\\pi c/\\lambda^2)|d\\lambda|</span>.</p><p><b>(b)</b> Equal energy in corresponding bins gives <span class=\"fl-inline\">u_\\lambda=u_\\omega(2\\pi c/\\lambda)\\,2\\pi c/\\lambda^2</span>. The cubic frequency prefactor contributes three powers of inverse wavelength and conversion adds two. With <span class=\"fl-inline\">2\\pi\\hbar=h</span>,</p><span class=\"fl-display\">u_\\lambda(\\lambda)=\\frac{8\\pi hc}{\\lambda^5}</span><span class=\"fl-display\">\\quad\\times\\frac1{e^{hc/(\\lambda k_BT)}-1}.</span><p><b>(c)</b> Write <span class=\"fl-inline\">J=2\\pi c/\\lambda^2</span> and differentiate the product,</p><span class=\"fl-display\">\\frac{du_\\lambda}{d\\lambda}</span><span class=\"fl-display\">=J\\frac{du_\\omega}{d\\omega}\\frac{d\\omega}{d\\lambda}+u_\\omega J'.</span><p>At the mapped frequency peak the first term vanishes. The second is negative because <span class=\"fl-inline\">J'=-4\\pi c/\\lambda^3</span>. This point cannot be the wavelength peak.</p><p><b>(d)</b> For bin edges <span class=\"fl-inline\">\\lambda_1&lt;\\lambda_2</span> the angular-frequency width is</p><span class=\"fl-display\">\\Delta\\omega=2\\pi c(1/\\lambda_1-1/\\lambda_2).</span><p>Equal wavelength widths therefore span different angular-frequency widths. Convert calibrated counts to the intended quantity, divide by each actual width or rebin while conserving the bin totals. Reporting energy requires energy calibration if the detector counts photons.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for differentiation; 1 for the minus sign; 1 for the absolute Jacobian.</li><li><b>Part (b), 3 points:</b> 1 point for interval conservation; 1 for substitution; 1 for the <i>λ<sup>−5</sup></i> Planck form.</li><li><b>Part (c), 3 points:</b> 1 point for the Jacobian shape change; 1 for distinct derivative conditions; 1 for rejecting reciprocal peak mapping.</li><li><b>Part (d), 3 points:</b> 1 point for unequal mapped bins; 1 for dividing by bin width; 1 for the distortion explanation.</li></ul><h4>Acceptable alternatives</h4><p>A derivation beginning with ordinary-frequency radiance is acceptable if its measure and constants are consistent.</p><h4>Common errors</h4><p>Do not merely replace <i>ω</i> by <i>2π c/λ</i> while leaving the density unchanged.</p>"
 },
 "FRQ-13": {
  "page": 32,
  "why": "<p><b>(a)</b> At fixed positive temperature let <span class=\"fl-inline\">x=\\hbar\\omega/(k_BT)</span>. Then <span class=\"fl-inline\">\\omega=(k_BT/\\hbar)x</span> and <span class=\"fl-inline\">d\\omega=(k_BT/\\hbar)dx</span>. The numerator and integration measure transform together,</p><span class=\"fl-display\">\\hbar\\omega^3\\,d\\omega=\\frac{(k_BT)^4}{\\hbar^3}x^3\\,dx.</span><p>Both limits, zero and infinity, remain unchanged.</p><p><b>(b)</b> Substitution separates the dimensional prefactor from a pure number,</p><span class=\"fl-display\">u=\\frac UV=\\frac{(k_BT)^4}{\\pi^2\\hbar^3 c^3}\\int_0^\\infty\\frac{x^3\\,dx}{e^x-1}.</span><p>The integrand behaves as <span class=\"fl-inline\">x^2</span> near zero and as <span class=\"fl-inline\">x^3e^{-x}</span> at large <span class=\"fl-inline\">x</span>, so the integral converges independently of <span class=\"fl-inline\">T</span>.</p><p><b>(c)</b> Thus <span class=\"fl-inline\">u\\propto T^4</span>. For isotropic radiation the energy per unit solid angle is <span class=\"fl-inline\">u/(4\\pi)</span>. Project the velocity onto the surface normal and integrate over the outward hemisphere,</p><span class=\"fl-display\">F=\\frac{cu}{4\\pi}2\\pi\\int_0^{\\pi/2}\\cos\\theta\\sin\\theta\\,d\\theta</span><span class=\"fl-display\">=\\frac{cu}{4}.</span><p>This is the one-way flux through a small opening. It scales as <span class=\"fl-inline\">T^4</span> even though the net flux across an interior plane is zero in equilibrium.</p><p><b>(d)</b> In a fixed detector band the transformed integration limits depend on <span class=\"fl-inline\">T</span>. A frequency-dependent emissivity also gives the integrand a weight <span class=\"fl-inline\">\\epsilon(xk_BT/\\hbar)</span>. As the peak moves across that band, the fraction detected changes, so the integral multiplying <span class=\"fl-inline\">T^4</span> is no longer constant.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for <i>ω(x)</i>; 1 for <i>dω</i>; 1 for the four extracted temperature factors.</li><li><b>Part (b), 3 points:</b> 1 point for the full prefactor; 1 for the correct dimensionless integrand; 1 for temperature independence of the integral.</li><li><b>Part (c), 3 points:</b> 1 point for <i>T<sup>4</sup></i>; 1 for isotropic angular averaging; 1 for the <i>c/4</i> flux relation.</li><li><b>Part (d), 3 points:</b> 1 point for frequency-dependent emissivity; 1 for peak shifting; 1 for band-limited effective scaling.</li></ul><h4>Acceptable alternatives</h4><p>The exact integral <i>π<sup>4</sup>/15</i> may be supplied but is not required.</p><h4>Common errors</h4><p>Do not infer <i>T<sup>4</sup></i> from dimensional analysis while omitting the dimensionless change of variable.</p>"
 },
 "FRQ-14": {
  "page": 33,
  "why": "<p><b>(a)</b> For fixed mass and density the temperature dependence of the overlap parameter <span class=\"fl-inline\">D</span> follows from</p><span class=\"fl-display\">\\lambda_{\\rm th}=\\frac h{\\sqrt{2\\pi m k_BT}}\\propto T^{-1/2},</span><span class=\"fl-display\">D=n\\lambda_{\\rm th}^3\\propto T^{-3/2}.</span><p>The extra power of three reflects the volume occupied by a thermal packet.</p><p><b>(b)</b> On cooling the wavelength doubles. The degeneracy parameter becomes</p><span class=\"fl-display\">D_2=D_1(T_1/T_2)^{3/2}</span><span class=\"fl-display\">=0.30(4.0/1.0)^{3/2}=2.4.</span><p>The thermal wavelength now exceeds the spacing estimate <span class=\"fl-inline\">n^{-1/3}</span>. Exchange should matter.</p><p><b>(c)</b> Liquid helium is dense and strongly interacting. The overlap parameter is a diagnostic, not an equality defining the transition. Correlations deplete the simple condensate, and the phase boundary depends on the full many-body free energy and excitation spectrum.</p><p><b>(d)</b> One observable is the speed at which flow begins losing energy. The excitation spectrum sets a kinematic scale <span class=\"fl-inline\">v_L=\\min_{p&gt;0}\\epsilon(p)/p</span>, and vortex creation can lower the actual threshold. Another is heat capacity. The energy cost and number of thermally accessible collective modes control its variation with temperature. Both probe more than single-particle occupation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for <i>T<sup>−1/2</sup></i>; 1 for cubing; 1 for <i>T<sup>−3/2</sup></i>.</li><li><b>Part (b), 3 points:</b> 1 point for factor eight; 1 for 2.4; 1 for the order-one overlap interpretation.</li><li><b>Part (c), 3 points:</b> 1 point for strong interactions; 1 for nonexact threshold; 1 for nonunit condensate/correlations.</li><li><b>Part (d), 3 points:</b> 1 point for each of two valid observables; 1 point for connecting at least one to the excitation spectrum.</li></ul><h4>Acceptable alternatives</h4><p>A different conventional thermal-wavelength factor is acceptable if the same scaling is retained.</p><h4>Common errors</h4><p>Do not write <i>nλ<sup>3</sup>=1</i> as an exact interacting-liquid transition law.</p>"
 },
 "FRQ-15": {
  "page": 34,
  "why": "<p><b>(a)</b> On a closed path outside the core <span class=\"fl-inline\">|\\Psi|</span> is nonzero and the final complex phase must equal the initial one,</p><span class=\"fl-display\">e^{i\\Delta\\phi}=1,\\qquad \\Delta\\phi=2\\pi\\ell,\\quad\\ell\\in\\mathbb Z.</span><p>A noninteger winding would give two order parameter values at the same point.</p><p><b>(b)</b> Integrate the phase gradient along the path,</p><span class=\"fl-display\">\\Gamma=\\oint\\mathbf v\\cdot d\\boldsymbol\\ell</span><span class=\"fl-display\">=\\frac{\\hbar}{m}\\Delta\\phi=\\ell\\frac{h}{m}.</span><p>The circulation quantum is <span class=\"fl-inline\">h/m</span>. On a circle centered on a straight isolated vortex, <span class=\"fl-inline\">2\\pi r v_\\varphi=\\Gamma</span>. For unit winding the speed is <span class=\"fl-inline\">h/(2\\pi mr)</span>.</p><p><b>(c)</b> Inserting <span class=\"fl-inline\">r=1.0\\times10^{-3}\\,\\mathrm m</span> gives</p><span class=\"fl-display\">\\frac h{m_4}\\simeq9.969\\times10^{-8}\\,\\mathrm{m^2/s},</span><span class=\"fl-display\">v=\\frac{h/m_4}{2\\pi r}\\simeq1.59\\times10^{-5}\\,\\mathrm{m/s}.</span><p>Outside the core, doubling <span class=\"fl-inline\">r</span> halves the speed. The inverse-radius law cannot be extrapolated through the center where the order parameter vanishes.</p><p><b>(d)</b> A vortex core allows the order parameter to vanish locally. When a vortex crosses the flow path the phase can slip by <span class=\"fl-inline\">2\\pi</span>, changing the winding number. Once nucleation is accessible, energy from the organized flow can pass into vortex motion and other excitations. The actual threshold depends on geometry, boundaries and interactions.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for single-valuedness; 1 for <i>2πℓ</i>; 1 for integer winding.</li><li><b>Part (b), 3 points:</b> 1 point for integrating the gradient; 1 for <i>ℓ h/m</i>; 1 for the circular speed.</li><li><b>Part (c), 3 points:</b> 1 point for substituting <i>r</i> and <i>m<sub>4</sub></i>; 1 for <i>1.59×10<sup>−5</sup> m/s</i> within rounding; 1 for <i>1/r</i> scaling.</li><li><b>Part (d), 3 points:</b> 1 point for excitation threshold; 1 for vortex or phase-slip production; 1 for the dissipation mechanism.</li></ul><h4>Acceptable alternatives</h4><p>A result between <i>1.58×10<sup>−5</sup></i> and <i>1.60×10<sup>−5</sup> m/s</i> earns full numerical credit.</p><h4>Common errors</h4><p>Do not claim zero viscosity forbids every possible dissipative excitation.</p>"
 },
 "FRQ-16": {
  "page": 34,
  "why": "<p><b>(a)</b> Count protons, neutrons and electrons in a neutral atom. For helium-3 there are <span class=\"fl-inline\">2+1+2=5</span> fermions, giving exchange sign <span class=\"fl-inline\">(-1)^5=-1</span>. For helium-4 there are <span class=\"fl-inline\">2+2+2=6</span>, giving <span class=\"fl-inline\">(-1)^6=+1</span>. Unresolved helium-3 atoms are fermions and helium-4 atoms are bosons.</p><p><b>(b)</b> Bosonic symmetry permits many helium-4 atoms to participate in one coherent order parameter. Identical unpaired helium-3 atoms must occupy distinct complete states and form a Fermi system instead.</p><p><b>(c)</b> At low temperature an effective attraction allows helium-3 atoms near the Fermi surface to form correlated pairs. Pairs have even fermion parity and can establish a common phase. The weak pairing scale is much smaller than the ordering scale of bosonic helium-4, which can develop superfluid order without pairing atoms first.</p><p><b>(d)</b> Compare heat capacity and flow onset versus temperature in matched cells at controlled pressure. Record the densities and account for the different masses using each sample's thermal wavelength. Look for a much lower onset and evidence of a pairing gap in helium-3. The similar electronic interactions make this a useful comparison, but mass and density differences prevent a transition-temperature measurement alone from isolating statistics.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for each constituent count; 1 for both classifications.</li><li><b>Part (b), 3 points:</b> 1 point for helium-4 common occupation; 1 for helium-3 exclusion; 1 for distinct-state filling.</li><li><b>Part (c), 3 points:</b> 1 point for fermion pairing; 1 for even composite parity; 1 for the lower energy scale.</li><li><b>Part (d), 3 points:</b> 1 point for a controlled isotope comparison; 1 for a measurable transition/flow response; 1 for the statistics inference.</li></ul><h4>Acceptable alternatives</h4><p>Nuclear-spin language is acceptable if total atomic statistics remains correct.</p><h4>Common errors</h4><p>Do not call an individual helium-3 atom a boson merely because helium-3 can become superfluid.</p>"
 },
 "FRQ-17": {
  "page": 35,
  "why": "<p><b>(a)</b> Choose one spin axis. A possible set of occupied spin-orbitals for each ground configuration is</p><span class=\"fl-display\">\\begin{aligned}\\mathrm H&amp;:\\ 1s{\\uparrow},\\\\\\mathrm{He}&amp;:\\ 1s{\\uparrow},1s{\\downarrow},\\\\\\mathrm{Li}&amp;:\\ 1s{\\uparrow},1s{\\downarrow},2s{\\uparrow}.\\end{aligned}</span><p>One may reverse the unpaired spin in zero field. The entries specify occupied states in the antisymmetric many-electron wavefunction.</p><p><b>(b)</b> The spatial <span class=\"fl-inline\">1s</span> orbital has a two-dimensional spin space. The two opposite spin choices are orthogonal, so two electrons can occupy that orbital in a spin singlet. No third independent spin state exists there. Placing a third electron in the same spatial orbital would give a vanishing Slater determinant.</p><p><b>(c)</b> Lithium's <span class=\"fl-inline\">2s</span> orbital extends beyond the <span class=\"fl-inline\">1s</span> pair, which partly screens the nuclear charge. Exclusion and screening put the outer electron in a less tightly bound state. The model explains the increase in first ionization energy from hydrogen to helium and the pronounced decrease from helium to lithium.</p><p><b>(d)</b> Neon fills the next shell with <span class=\"fl-inline\">1s^2\\,2s^2\\,2p^6</span>. The three <span class=\"fl-inline\">2p</span> spatial orbitals each admit two spin states. Sodium adds one <span class=\"fl-inline\">3s</span> electron outside this closed core. Correlations, self-consistent changes of the orbitals and relativistic corrections limit the quantitative accuracy of independent-orbital estimates.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for hydrogen; 1 for opposite-spin helium occupation; 1 for promoted lithium occupation.</li><li><b>Part (b), 3 points:</b> 1 point for distinct spin-orbitals; 1 for two allowed states; 1 for exclusion of the third.</li><li><b>Part (c), 3 points:</b> 1 point for higher orbital; 1 for spatial extension/screening; 1 for weaker binding.</li><li><b>Part (d), 3 points:</b> 1 point for the neon closed shell <i>1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup></i>; 1 for sodium's new <i>3s</i> valence electron and the recurring pattern; 1 for a named model limitation.</li></ul><h4>Acceptable alternatives</h4><p>Spectroscopic orbital notation with magnetic quantum numbers is acceptable.</p><h4>Common errors</h4><p>Do not say exclusion forbids two electrons from sharing a spatial function when their spins differ.</p>"
 },
 "FRQ-18": {
  "page": 36,
  "why": "<p><b>(a)</b> Use the singlet and the zero-projection triplet,</p><span class=\"fl-display\">\\chi_S=\\frac{|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle}{\\sqrt2},</span><span class=\"fl-display\">\\chi_T=\\frac{|\\uparrow\\downarrow\\rangle+|\\downarrow\\uparrow\\rangle}{\\sqrt2}.</span><p>The spin products are orthogonal. Exchange gives a minus sign on the singlet and a plus sign on the triplet.</p><p><b>(b)</b> For the distinct orthonormal orbitals the direct and exchanged products have zero overlap. Thus the unit spatial combinations are</p><span class=\"fl-display\">\\Phi_\\pm=\\frac{|a,b\\rangle\\pm|b,a\\rangle}{\\sqrt2}.</span><p>Swapping the slots leaves <span class=\"fl-inline\">\\Phi_+</span> unchanged and reverses <span class=\"fl-inline\">\\Phi_-</span>.</p><p><b>(c)</b> Total exchange must be negative, selecting <span class=\"fl-inline\">\\Phi_+\\chi_S</span> and <span class=\"fl-inline\">\\Phi_-\\chi_T</span>. With fixed orthonormal orbitals let <span class=\"fl-inline\">J</span> be the direct Coulomb integral and <span class=\"fl-inline\">K</span> the real matrix element between exchanged products. Expanding the spatial expectations yields</p><span class=\"fl-display\">E_S=E_{\\rm orb}+J+K,</span><span class=\"fl-display\">E_T=E_{\\rm orb}+J-K.</span><p>The difference <span class=\"fl-inline\">2K</span> comes from the exchange terms already in the interaction expectation.</p><p><b>(d)</b> With <span class=\"fl-inline\">a=b</span>, form the numerator again before normalizing. The antisymmetric spatial difference vanishes and the normalized symmetric state is simply <span class=\"fl-inline\">|a,a\\rangle</span>. Only the singlet survives. Two electrons can therefore occupy a common low-energy covalent bonding orbital without repeating a complete spin-orbital.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for normalized singlet; 1 for a valid triplet; 1 for both exchange signs.</li><li><b>Part (b), 3 points:</b> 1 point for each spatial combination; 1 for normalization/orthogonality assumptions.</li><li><b>Part (c), 3 points:</b> 1 point for correct pairing; 1 for total antisymmetry; 1 for the interaction-energy explanation.</li><li><b>Part (d), 3 points:</b> 1 point for vanishing antisymmetric product; 1 for singlet survival; 1 for the bonding connection.</li></ul><h4>Acceptable alternatives</h4><p>Any triplet component may be used in part (a).</p><h4>Common errors</h4><p>Do not assign a symmetric spatial function to a symmetric spin triplet for identical electrons.</p>"
 },
 "FRQ-19": {
  "page": 37,
  "why": "<p><b>(a)</b> A parallel pair is in the symmetric triplet and requires an antisymmetric spatial factor. A single opposite-spin product includes both spin symmetries,</p><span class=\"fl-display\">|\\uparrow\\downarrow\\rangle=\\frac{\\chi_T+\\chi_S}{\\sqrt2},</span><p>where <span class=\"fl-inline\">\\chi_T</span> is the zero-projection triplet. Each sector must be paired with the opposite spatial symmetry. The two possible spatial correlations give different interaction energies.</p><p><b>(b)</b> Statistics supplies allowed symmetry sectors, but band structure, orbital overlap, screening, and interactions determine their energies. Only when the aligned-spin sector lowers the total energy enough does ferromagnetic order become favorable.</p><p><b>(c)</b> Treat proton and neutron as isospin states of a nucleon. Total exchange requires</p><span class=\"fl-display\">\\eta_{\\rm space}\\eta_{\\rm spin}\\eta_{\\rm iso}=-1.</span><p>With a symmetric orbital, the combined spin–isospin sign must be negative. Spin triplet with isospin singlet and spin singlet with isospin triplet are both allowed.</p><p><b>(d)</b> The deuteron has even orbital parity, a spin triplet and isospin zero. A proton pair has symmetric isospin, so its low-energy even orbital permits a spin singlet instead. The different nuclear interaction strengths in these channels determine binding, with additional Coulomb repulsion for the protons. Symmetry alone cannot determine a binding energy.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for spin symmetry; 1 for opposite spatial symmetry; 1 for changed interaction expectation.</li><li><b>Part (b), 3 points:</b> 1 point for allowed sectors; 1 for material-dependent Hamiltonian; 1 for a correct ferromagnetic condition.</li><li><b>Part (c), 3 points:</b> 1 point for identical-nucleon antisymmetry; 1 for a symmetric spatial state; 1 for antisymmetric spin-isospin complement.</li><li><b>Part (d), 3 points:</b> 1 point for an allowed deuteron channel; 1 for diproton restrictions/Coulomb; 1 for the need for nuclear-force details.</li></ul><h4>Acceptable alternatives</h4><p>A more formal exchange-integral treatment or explicit isospin kets is acceptable.</p><h4>Common errors</h4><p>Do not claim Pauli exclusion alone predicts the sign of every exchange energy or the existence of a nuclear bound state.</p>"
 },
 "FRQ-20": {
  "page": 38,
  "why": "<p><b>(a)</b> Each momentum cell occupies <span class=\"fl-inline\">(2\\pi\\hbar)^3/V</span> and admits two spins. Filling a sphere of radius <span class=\"fl-inline\">p_F</span> gives</p><span class=\"fl-display\">n=\\frac{2}{(2\\pi\\hbar)^3}\\frac{4\\pi p_F^3}{3}</span><span class=\"fl-display\">=\\frac{p_F^3}{3\\pi^2\\hbar^3}.</span><p>Solving yields <span class=\"fl-inline\">p_F=\\hbar(3\\pi^2n)^{1/3}</span>.</p><p><b>(b)</b> For <span class=\"fl-inline\">E=p^2/(2m)</span> the highest occupied energy is <span class=\"fl-inline\">E_F=p_F^2/(2m)\\propto n^{2/3}</span>. Each shell contributes states in proportion to <span class=\"fl-inline\">p^2\\,dp</span>. The average energy is</p><span class=\"fl-display\">\\frac UN=\\frac{\\int_0^{p_F}p^4\\,dp}{2m\\int_0^{p_F}p^2\\,dp}=\\frac35 E_F.</span><p>Hence the energy density <span class=\"fl-inline\">u=U/V=(3/5)nE_F</span> scales as <span class=\"fl-inline\">n^{5/3}</span>.</p><p><b>(c)</b> At fixed <span class=\"fl-inline\">N</span>, <span class=\"fl-inline\">U=Vu(N/V)</span>, giving</p><span class=\"fl-display\">P=-\\left(\\frac{\\partial U}{\\partial V}\\right)_N=nu'(n)-u</span><span class=\"fl-display\">=\\frac23u=\\frac25 nE_F\\propto n^{5/3}.</span><p>Shrinking the volume forces occupation up to larger momenta. This pressure remains at zero temperature even for a gas of noninteracting fermions.</p><p><b>(d)</b> For <span class=\"fl-inline\">E\\simeq pc</span> the count is unchanged and the mean becomes <span class=\"fl-inline\">3p_Fc/4</span> from the ratio of the <span class=\"fl-inline\">p^3</span> and <span class=\"fl-inline\">p^2</span> integrals. Then <span class=\"fl-inline\">u=(3/4)np_Fc\\propto n^{4/3}</span>. The same volume derivative gives</p><span class=\"fl-display\">P=\\frac13u=\\frac14np_Fc\\propto n^{4/3}.</span><p>The different exponent comes from the linear energy–momentum relation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the Fermi sphere; 1 for spin degeneracy and phase-space cell; 1 for the <i>n<sup>1/3</sup></i> result.</li><li><b>Part (b), 3 points:</b> 1 point for <i>E<sub>F</sub> ∝ n<sup>2/3</sup></i>; 1 for multiplying by <i>n</i>; 1 for <i>n<sup>5/3</sup></i> energy density.</li><li><b>Part (c), 3 points:</b> 1 point for <i>n<sup>5/3</sup></i> pressure; 1 for zero-temperature state filling; 1 for rejecting a fictitious pair force.</li><li><b>Part (d), 3 points:</b> 1 point for <i>E ∝ p<sub>F</sub></i>; 1 for energy density; 1 for <i>n<sup>4/3</sup></i> pressure.</li></ul><h4>Acceptable alternatives</h4><p>Exact numerical coefficients beyond <i>p<sub>F</sub></i> are optional if the state count and all scalings are correct.</p><h4>Common errors</h4><p>Do not use Maxwell-Boltzmann thermal pressure at zero temperature.</p>"
 }
});
