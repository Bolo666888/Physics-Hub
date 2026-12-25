Feynman.add('3-03', 'answers', {
 "MCQ-01": {
  "answer": "A",
  "page": 3,
  "why": "<p>A complete chain needs both transitions, so its amplitude is <span class=\"fl-inline\">b_ja_j</span>. When no record distinguishes the chains ending at the same detector, their complex contributions add. The mixed term in <span class=\"fl-inline\">|b_1a_1+b_2a_2|^2</span> allows the probability to decrease even when an extra route opens.</p>",
  "other": {
   "B": "<p>This sum has no dependence on the phase between the two complete chains.</p>",
   "C": "<p>The two stages of one route are successive steps. Adding them would treat the stages as alternatives.</p>",
   "D": "<p>This product would require both alternative chains to occur consecutively.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>Resolve the identity between the two stages as <span class=\"fl-inline\">I=\\sum_j|j\\rangle\\langle j|</span>. The matrix element of the combined evolution becomes</p><span class=\"fl-display\">\\langle f|VU|i\\rangle=\\sum_j\\langle f|V|j\\rangle\\langle j|U|i\\rangle.</span><p>The shared index <span class=\"fl-inline\">j</span> ensures the second transition starts where the first ends. The probability is the squared magnitude of the complete matrix element.</p>",
  "other": {
   "A": "<p>This real expression is a probability sum. It cannot serve as the complex amplitude needed for later interference.</p>",
   "B": "<p>Independent indices include histories with no connection between the intermediate states.</p>",
   "C": "<p>The directed transition <span class=\"fl-inline\">V_{fj}</span> already has the appropriate bra and ket. Conjugating it changes its phase.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 4,
  "why": "<p>With stages <span class=\"fl-inline\">U,V,W</span> in time order, each history <span class=\"fl-inline\">i\\to j\\to k\\to f</span> contributes <span class=\"fl-inline\">W_{fk}V_{kj}U_{ji}</span>. Sum over the two possible values of each unobserved index.</p><span class=\"fl-display\">A(f\\leftarrow i)=\\sum_{j,k}W_{fk}V_{kj}U_{ji}=(WVU)_{fi}.</span><p>There are four terms before any zero or cancelling contributions are removed.</p>",
  "other": {
   "B": "<p>Matrix multiplication acts on a column from the right. This order would apply <span class=\"fl-inline\">W</span> first.</p>",
   "C": "<p>Adding matrices would combine alternative transformations instead of applying each stage.</p>",
   "D": "<p>Keeping only <span class=\"fl-inline\">V_{jj}</span> removes the histories that change the intermediate label.</p>"
  }
 },
 "MCQ-04": {
  "answer": "D",
  "page": 5,
  "why": "<p>Set <span class=\"fl-inline\">|\\psi'\\rangle=U|\\psi\\rangle</span>. The sum of probabilities over an exhaustive output basis is the squared norm,</p><span class=\"fl-display\">\\sum_f|\\psi'_f|^2=\\langle\\psi|U^\\dagger U|\\psi\\rangle=\\langle\\psi|\\psi\\rangle=1.</span><p>Individual bins can change through interference. The identity <span class=\"fl-inline\">U^\\dagger U=I</span> guarantees the cancellation of cross terms in the total.</p>",
  "other": {
   "A": "<p>A unitary operation can put all weight into a different output while preserving the sum.</p>",
   "B": "<p>Amplitude sums can have phases and need not equal one. Orthogonality and norm are the relevant conditions.</p>",
   "C": "<p>A matrix that interchanges two channels is unitary and has off-diagonal entries.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 6,
  "why": "<p>A submatrix keeping only transmitted outcomes may reduce the norm. For example, a transmitted amplitude <span class=\"fl-inline\">0.8</span> accounts for probability <span class=\"fl-inline\">0.64</span>. A reflected amplitude of magnitude <span class=\"fl-inline\">0.6</span> in an orthogonal output accounts for the missing <span class=\"fl-inline\">0.36</span>. A complete description must include every accessible final channel, including environmental records.</p>",
  "other": {
   "A": "<p>Bounded matrix entries do not guarantee orthonormal columns.</p>",
   "C": "<p>Renormalizing is legitimate for a sample conditioned on survival. It no longer describes the probability of survival.</p>",
   "D": "<p>Loss into another channel is distinguished by its final state. It cannot be added as a coherent amplitude for the retained outcome.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 7,
  "why": "<p>The first route requires both steps, giving <span class=\"fl-inline\">ab=(1/\\sqrt2)(i/\\sqrt2)=i/2</span>. The second route contributes <span class=\"fl-inline\">c=-i/2</span> to the same unmarked event. Add the two complex numbers to obtain <span class=\"fl-inline\">A=ab+c=0</span>. The two chains cancel exactly at this output.</p>",
  "other": {
   "A": "<p>The two stages <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">b</span> must both occur along the first route. Their amplitudes multiply.</p>",
   "C": "<p>This would place the third amplitude after the first two as a third stage.</p>",
   "D": "<p>Squaring the alternatives separately removes the opposite phases that make the event dark.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 7,
  "why": "<p>For two amplitudes <span class=\"fl-inline\">a_1e^{i\\theta}</span> and <span class=\"fl-inline\">a_2e^{i(\\theta+\\pi)}</span> the sum is <span class=\"fl-inline\">(a_1-a_2)e^{i\\theta}</span>. The probability is therefore <span class=\"fl-inline\">(a_1-a_2)^2</span>. Nearly equal magnitudes give very few counts even where the separate path probabilities are appreciable.</p>",
  "other": {
   "A": "<p>Nonzero one-slit counts establish that both routes can contribute at that point.</p>",
   "B": "<p>Each one-route probability is nonnegative. The signed contribution comes from interference.</p>",
   "C": "<p>Orthogonal records would remove the very cross term needed for destructive cancellation.</p>"
  }
 },
 "MCQ-08": {
  "answer": "B",
  "page": 8,
  "why": "<p>Express each path amplitude as <span class=\"fl-inline\">\\sqrt{P_j}e^{i\\theta_j}</span>. The two mixed products in the absolute square are complex conjugates. Their sum gives</p><span class=\"fl-display\">P=P_1+P_2+2\\sqrt{P_1P_2}\\cos(\\theta_2-\\theta_1).</span><p>For <span class=\"fl-inline\">P_1=P_2</span> and opposite phases the probability vanishes, checking the sign and factor of two.</p>",
  "other": {
   "A": "<p>The mixed term multiplies two amplitudes, each of magnitude <span class=\"fl-inline\">\\sqrt{P_j}</span>.</p>",
   "C": "<p>The real part of the conjugate pair selects cosine and gives maximal reinforcement at zero phase.</p>",
   "D": "<p>The proposed term cannot become negative and would remain nonzero in some one-slit limits.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 9,
  "why": "<p>The far-field path difference is <span class=\"fl-inline\">d\\sin\\theta\\simeq dx/L</span>. Consecutive bright fringes differ by one wavelength of path difference, so</p><span class=\"fl-display\">\\frac{d\\,\\Delta x}{L}\\simeq\\lambda,\\qquad \\Delta x\\simeq\\frac{\\lambda L}{d}.</span><p>Increasing the opening separation makes the path difference vary more rapidly across the screen and brings the fringes closer.</p>",
  "other": {
   "A": "<p>This would make the pattern shrink when the screen is moved farther away.</p>",
   "C": "<p>The phase difference between adjacent maxima is already <span class=\"fl-inline\">2\\pi</span>, corresponding to one wavelength.</p>",
   "D": "<p>Longer wavelength makes the spacing larger. The proposed expression has the opposite dependence.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 10,
  "why": "<p>For identical slits with single-slit amplitude <span class=\"fl-inline\">F(\\theta)</span> and center phase difference <span class=\"fl-inline\">\\delta</span>, the intensity is</p><span class=\"fl-display\">|F(1+e^{i\\delta})|^2=4|F|^2\\cos^2(\\delta/2).</span><p>Closing one slit leaves <span class=\"fl-inline\">|F|^2</span>. A zero of the single-slit envelope suppresses even a maximum of the two-slit factor.</p>",
  "other": {
   "A": "<p>The remaining slit still transmits a wave through a finite aperture.</p>",
   "B": "<p>Taking away one amplitude eliminates the cross term that generated those fine fringes.</p>",
   "D": "<p>Different points in one finite opening can still interfere, producing angular structure.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 11,
  "why": "<p>For stationary fields with mean intensities <span class=\"fl-inline\">I_j</span>, write <span class=\"fl-inline\">\\langle h_1^* h_2\\rangle=\\gamma\\sqrt{I_1I_2}</span>. A phase scan then gives</p><span class=\"fl-display\">\\mathcal V=\\frac{2|\\gamma|\\sqrt{I_1I_2}}{I_1+I_2}.</span><p>Equal intensities give <span class=\"fl-inline\">\\mathcal V=|\\gamma|</span>. A finite source can average out part of the cross term without eliminating either one-route intensity.</p>",
  "other": {
   "A": "<p>A common rescaling cancels out of the visibility ratio and misses the contrast loss.</p>",
   "B": "<p>The loss of coherence comes from the distribution of phases and need not change the slit positions.</p>",
   "D": "<p>Equal arm intensities maximize the possible contrast, but they cannot compensate for an incoherent source.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 11,
  "why": "<p>If the two photon outcomes have electron amplitudes <span class=\"fl-inline\">u_A=a\\phi_1+b\\phi_2</span> and <span class=\"fl-inline\">u_B=b\\phi_1+a\\phi_2</span>, the joint state at the screen is <span class=\"fl-inline\">u_A|A\\rangle+u_B|B\\rangle</span>. Orthogonality gives</p><span class=\"fl-display\">P(x)=|u_A|^2+|u_B|^2.</span><p>Each absolute square may still contain interference between slit contributions leading to that same photon record.</p>",
  "other": {
   "A": "<p>This would add an interference term between orthogonal final records.</p>",
   "C": "<p>The photon need not produce both mutually exclusive outcomes.</p>",
   "D": "<p>The extra term <span class=\"fl-inline\">2|u_Au_B|</span> would imply constructive interference between distinct records.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 12,
  "why": "<p>At a reciprocal vector <span class=\"fl-inline\">\\mathbf G</span>, every lattice translation satisfies <span class=\"fl-inline\">\\mathbf G\\cdot\\mathbf R_n=2\\pi m_n</span> with integer <span class=\"fl-inline\">m_n</span>. Thus all <span class=\"fl-inline\">N</span> unit cells contribute in phase. A single cell contributes <span class=\"fl-inline\">F(\\mathbf G)</span>, giving <span class=\"fl-inline\">\\mathcal A(\\mathbf G)=NF(\\mathbf G)</span>. The peak is enhanced unless the internal structure factor vanishes.</p>",
  "other": {
   "A": "<p>The experiment supplies no site record. The directions reflect the periodicity of many cells.</p>",
   "C": "<p>Adding intensities alone eliminates the dependence on the relative phases of distinct cells.</p>",
   "D": "<p>Phase increments depend on momentum transfer and align only at selected directions in the ideal periodic model.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 13,
  "why": "<p>A scatterer at <span class=\"fl-inline\">\\mathbf R_n+\\mathbf r_s</span> contributes <span class=\"fl-inline\">f_s e^{-i\\mathbf q\\cdot\\mathbf R_n}e^{-i\\mathbf q\\cdot\\mathbf r_s}</span>. For identical repeated cells the two sums separate.</p><span class=\"fl-display\">\\mathcal A=\\left(\\sum_n e^{-i\\mathbf q\\cdot\\mathbf R_n}\\right)\\left(\\sum_s f_s e^{-i\\mathbf q\\cdot\\mathbf r_s}\\right).</span><p>The first factor is the lattice sum <span class=\"fl-inline\">L</span> and the second is the basis factor <span class=\"fl-inline\">F</span>. The intensity is proportional to <span class=\"fl-inline\">|L|^2|F|^2</span>.</p>",
  "other": {
   "A": "<p>Each cell contains all basis sites. Adding the factors separately would miss the combinations of site and cell.</p>",
   "B": "<p>This is proportional to the intensity. The requested complex amplitude still carries phase.</p>",
   "D": "<p>Conjugating the basis reverses its phases and generally changes the complex scattering amplitude.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 14,
  "why": "<p>Summing the terms <span class=\"fl-inline\">e^{-inqa}</span> for <span class=\"fl-inline\">n=0,\\ldots,N-1</span> gives</p><span class=\"fl-display\">L_N=e^{-i(N-1)qa/2}\\frac{\\sin(Nqa/2)}{\\sin(qa/2)}.</span><p>At a reciprocal peak the original sum has magnitude <span class=\"fl-inline\">N</span>. The intensity factor is <span class=\"fl-inline\">N^2</span>. The nearest numerator zero lies <span class=\"fl-inline\">2\\pi/(Na)</span> from the peak on either side, so the full zero-to-zero width is <span class=\"fl-inline\">4\\pi/(Na)</span>.</p>",
  "other": {
   "B": "<p><span class=\"fl-inline\">N</span> is the peak amplitude factor. Intensity is its squared magnitude.</p>",
   "C": "<p>This is the separation of the zeros on opposite sides, twice the requested distance.</p>",
   "D": "<p>This is the distance between adjacent lattice peaks, independent of chain length.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 14,
  "why": "<p>At the stated reciprocal vector the lattice sum is large, but the two sites in each unit cell contribute <span class=\"fl-inline\">F=f+fe^{i\\pi}=0</span>. Hence <span class=\"fl-inline\">LF=0</span> for any number of repeated cells. This is a basis extinction even though the lattice phase condition is satisfied.</p>",
  "other": {
   "A": "<p>Doubling would require equal phases as well as equal magnitudes.</p>",
   "B": "<p>The set of reciprocal vectors is fixed by translations. A zero of the basis factor leaves that set intact.</p>",
   "D": "<p>Each new cell contributes the same internal cancellation.</p>"
  }
 },
 "MCQ-17": {
  "answer": "B",
  "page": 15,
  "why": "<p>A displacement <span class=\"fl-inline\">\\mathbf u_n</span> adds a phase <span class=\"fl-inline\">e^{-i\\mathbf q\\cdot\\mathbf u_n}</span> to a site contribution. If different scattering sites also leave crystal states <span class=\"fl-inline\">|D_n\\rangle</span>, the intensity for fixed displacements becomes</p><span class=\"fl-display\">I\\propto\\sum_{m,n} A_m^* A_n\\langle D_m|D_n\\rangle.</span><p>Average over the displacement distribution as appropriate. Thermal phase variation and an orthogonal spin record can each suppress a cross term by different mechanisms.</p>",
  "other": {
   "A": "<p>Thermal displacements change relative phases and need not scale every intensity identically.</p>",
   "C": "<p>A normalized record has unit self-overlap. Its individual scattering probability remains in the diagonal sum.</p>",
   "D": "<p>A common phase cancels from every intensity and cannot represent loss of coherence.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 16,
  "why": "<p>The final state is <span class=\"fl-inline\">\\sum_n A_n|D_n\\rangle</span>, where <span class=\"fl-inline\">|D_n\\rangle</span> labels the nucleus that flipped. Orthogonality removes terms with <span class=\"fl-inline\">m\\ne n</span> in the squared norm. For equal in-phase amplitudes <span class=\"fl-inline\">A</span>, the marked intensity is <span class=\"fl-inline\">N|A|^2</span> and the unmarked one is <span class=\"fl-inline\">N^2|A|^2</span>.</p>",
  "other": {
   "B": "<p>Identical neutron outcomes do not erase orthogonal final states of the crystal.</p>",
   "C": "<p>Unobserved crystal states must be included when summing possible final outcomes.</p>",
   "D": "<p>The neutron flips one site in this example. The different possible sites are alternative outcomes.</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 17,
  "why": "<p>Let <span class=\"fl-inline\">D</span> and <span class=\"fl-inline\">X</span> be direct and exchanged amplitudes for the same coincidence. If unobserved final states differ, the cross term contains their overlap <span class=\"fl-inline\">s</span>.</p><span class=\"fl-display\">P=|D|^2+|X|^2\\pm2\\operatorname{Re}(D^*Xs).</span><p>A nonzero overlap and stable relative phase allow exchange interference. The particles need never collide. A fully distinguishing record makes <span class=\"fl-inline\">s=0</span>.</p>",
  "other": {
   "A": "<p>Exchange follows from the symmetry of amplitudes for the complete event, even for independently propagating particles.</p>",
   "B": "<p>Orthogonal origin states suppress the cross term when the record is ignored.</p>",
   "D": "<p>Each mixed product contains both amplitudes, so a single surviving assignment has no exchange interference.</p>"
  }
 },
 "MCQ-20": {
  "answer": "D",
  "page": 18,
  "why": "<p>For two noninteracting particles in distinct input modes <span class=\"fl-inline\">a,b</span> and distinct output modes <span class=\"fl-inline\">c,d</span>, the direct product is <span class=\"fl-inline\">D=A(c\\leftarrow a)A(d\\leftarrow b)</span>. The exchange product is <span class=\"fl-inline\">X=A(d\\leftarrow a)A(c\\leftarrow b)</span>. For indistinguishable assignments with the same internal state,</p><span class=\"fl-display\">\\mathcal A_{\\rm B}=D+X,\\qquad \\mathcal A_{\\rm F}=D-X.</span><p>Bose symmetry and Fermi antisymmetry apply to the complete states. This ordinary sign rule assumes the three-dimensional setting of the lesson.</p>",
  "other": {
   "A": "<p>This reverses the exchange symmetries. Bosons are symmetric under particle interchange.</p>",
   "B": "<p>The requested quantities are complex amplitudes. Squaring products separately removes the exchange phase.</p>",
   "C": "<p>Multiplying the two alternatives would require both assignments at once.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 18,
  "why": "<p>Each assignment is a joint event. For independent propagation, <span class=\"fl-inline\">a\\to d</span> <b>and</b> <span class=\"fl-inline\">b\\to c</span> give the product of the two amplitudes. The direct <b>or</b> exchanged assignment can produce the same final record. At that step the amplitudes combine with the statistics sign before taking the absolute square.</p>",
  "other": {
   "A": "<p>One detection alone does not specify the coincidence. Both particles must reach their assigned outputs.</p>",
   "C": "<p>Prematurely squaring the individual amplitudes would erase the relative phase between assignments.</p>",
   "D": "<p>The direct and exchanged assignments are alternative ways to obtain one outcome.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 19,
  "why": "<p>A swap of the dummy labels exchanges <span class=\"fl-inline\">D</span> and <span class=\"fl-inline\">X</span>. The symmetric sum <span class=\"fl-inline\">D+X</span> stays fixed, while the antisymmetric difference becomes <span class=\"fl-inline\">X-D=-(D-X)</span>. Both absolute squares stay fixed. A change of a dummy label cannot create a new detector event.</p>",
  "other": {
   "B": "<p>The antisymmetric amplitude is required to acquire a minus sign under interchange.</p>",
   "C": "<p>The squared magnitude of a negative amplitude is the same as before and remains nonnegative.</p>",
   "D": "<p>Counting a second event for a dummy relabeling would double-count the same physical detection.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 20,
  "why": "<p>For a spin-preserving apparatus, the assignments can end in <span class=\"fl-inline\">|\\uparrow_c\\downarrow_d\\rangle</span> and <span class=\"fl-inline\">|\\downarrow_c\\uparrow_d\\rangle</span>. These detector spin states are orthogonal. Even without reading the spins one obtains <span class=\"fl-inline\">P=|D|^2+|X|^2</span> for this pair. The particles still obey their original exchange statistics.</p>",
  "other": {
   "A": "<p>A change in distinguishability does not change the particle species or its statistics.</p>",
   "C": "<p>Ignoring an outcome means summing probabilities over the orthogonal records.</p>",
   "D": "<p>The exchange product can remain nonzero. Its overlap with the other final spin assignment vanishes.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 21,
  "why": "<p>At <span class=\"fl-inline\">90^\\circ</span> both assignments have amplitude <span class=\"fl-inline\">f</span>. For spinless bosons the amplitude is <span class=\"fl-inline\">f+f</span> and for parallel-spin fermions it is <span class=\"fl-inline\">f-f</span>. Distinguishable alternatives contribute separate intensities. The three values are therefore <span class=\"fl-inline\">4|f|^2</span>, zero and <span class=\"fl-inline\">2|f|^2</span> respectively.</p>",
  "other": {
   "A": "<p>Adding probabilities for every pair misses Bose enhancement and Fermi cancellation.</p>",
   "C": "<p>This assigns the antisymmetric combination to bosons and the symmetric one to parallel-spin fermions.</p>",
   "D": "<p>The origin labels distinguish the last pair, so those two contributions add as intensities.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 22,
  "why": "<p>Equal <b>complex</b> products mean that <span class=\"fl-inline\">D=X=A</span>, including their phases. Thus <span class=\"fl-inline\">\\mathcal A_{\\rm B}=A+A=2A</span> and <span class=\"fl-inline\">\\mathcal A_{\\rm F}=A-A=0</span>. For fermions, attempts to occupy the very same complete one-particle state likewise cancel by antisymmetry. Equal spatial orbitals with different spins are distinct complete states.</p>",
  "other": {
   "B": "<p>The first quantity is an intensity, whereas the question asks for amplitudes.</p>",
   "C": "<p>Fermions take the relative minus sign for the stated spin preparation.</p>",
   "D": "<p>Equal nonzero amplitudes for both species would give the same intensity and miss the exchange term.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 22,
  "why": "<p>For a continuous intermediate position the completeness relation is <span class=\"fl-inline\">I=\\int |x\\rangle\\langle x|\\,dx</span>. A chain sum then becomes an integral. If the environment can distinguish the alternatives, keep the corresponding final environment vectors. Sum the probabilities over an orthonormal set of those unobserved outcomes, or trace them out to obtain the system’s reduced state.</p>",
  "other": {
   "A": "<p>Selecting one path cannot in general reproduce interference between paths.</p>",
   "B": "<p>Unread records can still reduce coherence through correlations with the system.</p>",
   "D": "<p>A continuous basis requires an integral over amplitudes with a consistent measure. Infinitesimal route probabilities need not even be defined for coherent histories.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 23,
  "why": "<p>A basis change <span class=\"fl-inline\">|j\\rangle\\to e^{i\\chi_j}|j\\rangle</span> changes the bra by the conjugate factor. In the product along that chain the factors cancel,</p><span class=\"fl-display\">\\langle f|V|j\\rangle e^{i\\chi_j}e^{-i\\chi_j}\\langle j|U|i\\rangle.</span><p>The transition amplitude is unchanged term by term. Physically inserting a phase plate in one arm would have a different effect.</p>",
  "other": {
   "B": "<p>This treats a bra as though it transformed like a ket. Its phase is conjugated.</p>",
   "C": "<p>Each intermediate projector is unchanged independently of the phase chosen for any other projector.</p>",
   "D": "<p>Changing mathematical labels without changing the apparatus leaves observables fixed.</p>"
  }
 },
 "MCQ-28": {
  "answer": "A",
  "page": 24,
  "why": "<p>With the input represented by a column, the first matrix to act is on the right. Inserting <span class=\"fl-inline\">G</span> after <span class=\"fl-inline\">U</span> and before <span class=\"fl-inline\">V</span> replaces <span class=\"fl-inline\">VU</span> with <span class=\"fl-inline\">VGU</span>. For each output,</p><span class=\"fl-display\">(VGU)_{fi}=\\sum_{j,k}V_{fk}G_{kj}U_{ji}.</span><p>The two sums are coherent because neither intermediate stage records its result.</p>",
  "other": {
   "B": "<p>This reverses the order of the first and last gates for column states.</p>",
   "C": "<p>Addition would describe a superposition of different operations and misses the inserted stage.</p>",
   "D": "<p>Here <span class=\"fl-inline\">G</span> would act after both original gates.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 24,
  "why": "<p>First specify the recorded outcome. A pair of successive transitions in one history contributes a product. Different histories arriving at that same complete final state contribute a coherent sum. If a detector ignores a label that is physically recorded in orthogonal states, sum the corresponding probabilities over that label.</p>",
  "other": {
   "A": "<p>Some arrows belong to alternative histories. Their simultaneous occurrence is not required.</p>",
   "B": "<p>This invents cross terms between orthogonal final states.</p>",
   "C": "<p>Squaring every transition prematurely can erase interference between unmeasured branches.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 25,
  "why": "<p>To isolate the effect of recording, keep the preparation, route dynamics and specified detector event fixed while adding the marker interaction. The final amplitude at that event becomes a record-space vector <span class=\"fl-inline\">a|D_1\\rangle+b|D_2\\rangle</span>. In its norm squared, <span class=\"fl-inline\">2\\operatorname{Re}(a^*b\\langle D_1|D_2\\rangle)</span> tests how much interference remains.</p>",
  "other": {
   "A": "<p>A new source can change the incident route weights and phases independently of recording.</p>",
   "B": "<p>Renormalizing each branch can eliminate real changes in the relative populations.</p>",
   "C": "<p>A different bin can have different propagation phases and probabilities even with no marker.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 26,
  "why": "<p>For an unobserved position <span class=\"fl-inline\">x</span> at an intermediate time, the propagation kernel obeys</p><span class=\"fl-display\">K(f,i)=\\int K(f,x)K(x,i)\\,dx.</span><p>The first and second parts of a path still contribute a product. The integral sums amplitudes over all intermediate positions. Repeating these insertions gives the composition underlying a path integral.</p>",
  "other": {
   "A": "<p>Probabilities inside the integral would describe an intermediate position record, losing coherent cross terms.</p>",
   "C": "<p>The same intermediate point must connect the two propagation stages.</p>",
   "D": "<p>A large individual amplitude can be cancelled by neighboring contributions. The full coherent integral is required.</p>"
  }
 },
 "MCQ-32": {
  "answer": "D",
  "page": 27,
  "why": "<p>A near-field calculation retains the propagation phase across each finite aperture. An ordinary pixel then collects event probability over its active area. In one dimension, with a unit-efficiency pixel of width <span class=\"fl-inline\">w</span>,</p><span class=\"fl-display\">P_{\\rm pixel}=\\int_{x_0-w/2}^{x_0+w/2}|\\psi(x)|^2\\,dx.</span><p>A pixel spanning many oscillations can erase the measured contrast even when the underlying wave is fully coherent.</p>",
  "other": {
   "A": "<p>This misses both the changed diffraction geometry and the detector’s spatial average.</p>",
   "B": "<p>Combining route intensities at the source removes the phase needed for propagation and interference.</p>",
   "C": "<p>A wide pixel can average out an intact pattern without any loss of source coherence.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 27,
  "why": "<p>With full path coherence the visibility is</p><span class=\"fl-display\">\\mathcal V=\\frac{2\\sqrt{P_1P_2}}{P_1+P_2}.</span><p>Closing slit two sets the numerator to zero if the first slit remains illuminated. Setting <span class=\"fl-inline\">P_1=P_2&gt;0</span> instead gives one. The one-slit diffraction envelope can still vary across the screen.</p>",
  "other": {
   "B": "<p>With one path absent the two-route cross term is zero.</p>",
   "C": "<p>Equal coherent paths can cancel completely at a dark fringe, reaching full contrast.</p>",
   "D": "<p>In the balanced case the numerator and denominator are equal, giving one.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 28,
  "why": "<p>The near-axis far-field expression <span class=\"fl-inline\">\\Delta x=\\lambda L/d</span> is linear in wavelength and distance, and inversely proportional to separation. Doubling <span class=\"fl-inline\">L</span> or <span class=\"fl-inline\">\\lambda</span> doubles the spacing. Doubling <span class=\"fl-inline\">d</span> halves it. Wider fringes redistribute the normalized counts over space without changing their total probability.</p>",
  "other": {
   "A": "<p>Moving the screen farther away enlarges the spacing. Increasing slit separation has the opposite effect.</p>",
   "B": "<p>Longer wavelengths require a larger angular change to accumulate a full cycle of relative phase.</p>",
   "C": "<p>Doubling the slit separation doubles the phase gradient and halves the spacing.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 29,
  "why": "<p>Call the route amplitudes at a detector <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">-a</span>. Together they give zero probability. Blocking one route while preserving the other gives <span class=\"fl-inline\">|a|^2&gt;0</span>. This prediction explains how removing a path can brighten a bin with no need for a mechanical repulsion at that location.</p>",
  "other": {
   "A": "<p>Positive single-route counts demonstrate that the detector responds.</p>",
   "B": "<p>A zero contribution from either individual route would give no counts when only that route was open.</p>",
   "D": "<p>The summed amplitude already predicts the disappearance and restoration of counts with no added interaction.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 29,
  "why": "<p>At a chosen screen distance, calculate the same bin probability from the same incident state and slit transmission function with two propagation kernels. For instance, compare <span class=\"fl-inline\">\\int_B|\\psi_{\\rm Fresnel}|^2dx</span> and <span class=\"fl-inline\">\\int_B|\\psi_{\\rm far}|^2dx</span>. Matching <span class=\"fl-inline\">B</span>, exposure and normalization makes the residual a test of the propagation approximation.</p>",
  "other": {
   "A": "<p>Changing the slit widths also changes the diffraction envelope.</p>",
   "B": "<p>A different prepared state can change the phase and coherence of illumination.</p>",
   "C": "<p>A density and a finite-bin probability are different quantities with different units in one dimension.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 30,
  "why": "<p>Two unmarked control sequences with amplitudes <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">be^{i\\chi}</span> give a chosen output probability</p><span class=\"fl-display\">P(\\chi)=|a|^2+|b|^2+2\\operatorname{Re}(a^*be^{i\\chi}).</span><p>Adding <span class=\"fl-inline\">\\pi</span> to <span class=\"fl-inline\">\\chi</span> reverses only the cross term. Averaging the two settings recovers <span class=\"fl-inline\">|a|^2+|b|^2</span>, a useful check on the phase scan.</p>",
  "other": {
   "A": "<p>Each sequence is an alternative way to reach the output. The output does not require both to occur successively.</p>",
   "B": "<p>The separate probabilities do not contain the relative phase.</p>",
   "C": "<p>A common phase factors out of the sum with unit modulus.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 31,
  "why": "<p>The simple factorization sums one scattering event per history under the same incident illumination at every repeated cell. In a thick sample a wave can scatter at one site and then at another. Attenuation also changes the amplitude reaching deeper cells. These additional paths and loss channels can modify peak strengths beyond the first Born result.</p>",
  "other": {
   "A": "<p>Repeated scattering introduces new phases and site sequences. A single universal power of the cell count cannot describe them.</p>",
   "C": "<p>A unit phase cannot reduce the transmitted flux.</p>",
   "D": "<p>The lattice can stay geometrically fixed while the wave field inside it changes.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 32,
  "why": "<p>For a translated site <span class=\"fl-inline\">\\mathbf r_j+\\mathbf r_0</span>, the extra factor <span class=\"fl-inline\">e^{-i\\mathbf q\\cdot\\mathbf r_0}</span> is independent of <span class=\"fl-inline\">j</span>. Pull it out of the sum. At fixed <span class=\"fl-inline\">\\mathbf q</span>,</p><span class=\"fl-display\">\\frac{A'}{A}=e^{-i\\mathbf q\\cdot\\mathbf r_0}\\quad(A\\ne0),\\qquad |A'|^2=|A|^2.</span><p>The phase may be observable against a separate reference even when the isolated crystal’s intensity is unchanged.</p>",
  "other": {
   "A": "<p>Only shifts with <span class=\"fl-inline\">\\mathbf q\\cdot\\mathbf r_0</span> an integer multiple of <span class=\"fl-inline\">2\\pi</span> leave a nonzero amplitude itself unchanged.</p>",
   "B": "<p>All displacements are identical, so the relative phases between sites are preserved.</p>",
   "D": "<p>Conjugation removes the phase from the intensity.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 32,
  "why": "<p>For a repeated two-atom basis,</p><span class=\"fl-display\">F(\\mathbf G)=f_1+f_2 e^{-i\\mathbf G\\cdot\\mathbf d}.</span><p>Changing the relative position <span class=\"fl-inline\">\\mathbf d</span> alters <span class=\"fl-inline\">|F|^2</span>. It can turn a zero into a peak or suppress a previous peak. If the Bravais lattice is fixed, the allowed reciprocal vectors calculated from its translations stay in place.</p>",
  "other": {
   "A": "<p>The translation vectors have not changed. They determine the reciprocal lattice.</p>",
   "B": "<p>A relative shift of one atom changes its phase relative to the other, unlike a translation of the entire crystal.</p>",
   "C": "<p>Equal amplitudes with relative phase <span class=\"fl-inline\">\\pi</span> can cancel within a cell.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 33,
  "why": "<p>Two equal scatterers with relative phase <span class=\"fl-inline\">\\pi</span> contribute <span class=\"fl-inline\">f-f=0</span> at a selected reciprocal vector. At a different vector they may give <span class=\"fl-inline\">f+f=2f</span>. The absence is evidence about a particular Fourier component. Multiple reflections and a model of the basis are needed to infer which atoms are present.</p>",
  "other": {
   "A": "<p>One missing order is compatible with strong peaks at other orders in the same specimen.</p>",
   "B": "<p>A uniform translation gives a phase of unit modulus and leaves every isolated intensity unchanged.</p>",
   "D": "<p>Complex numbers can sum to zero although each has nonzero magnitude.</p>"
  }
 },
 "MCQ-42": {
  "answer": "A",
  "page": 34,
  "why": "<p>Keep the incident neutron state and chosen momentum transfer fixed. With a target spin state <span class=\"fl-inline\">|s_n\\rangle</span> left by scattering at site <span class=\"fl-inline\">n</span>, the cross term for two sites is proportional to <span class=\"fl-inline\">A_m^*A_n\\langle s_m|s_n\\rangle</span>. Orthogonal spin records therefore convert those interfering alternatives into separate probability contributions.</p>",
  "other": {
   "B": "<p>Spin labels alone do not set the detector geometry. For an inelastic process apply the energy and momentum constraints for its channel.</p>",
   "C": "<p>Even when the target is unobserved, its final states can carry distinct records.</p>",
   "D": "<p>Orthogonal final states have zero inner product and therefore give no mixed term.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 34,
  "why": "<p>Write a repeated object as translated copies of a motif <span class=\"fl-inline\">g</span>. In coherent single-scattering imaging, translating each copy contributes a Fourier phase. The total amplitude is</p><span class=\"fl-display\">\\widetilde g(\\mathbf q)\\sum_n e^{-i\\mathbf q\\cdot\\mathbf R_n}.</span><p>The translation sum sets the array maxima. The motif’s Fourier transform weights them and can suppress some completely.</p>",
  "other": {
   "A": "<p>This would discard the interference between copies.</p>",
   "B": "<p>The repeat translations determine the positions at which the array factor reinforces.</p>",
   "C": "<p>A zero of the motif amplitude can remove an otherwise allowed peak.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 35,
  "why": "<p>Identical composite particles in three dimensions still have an exchange symmetry. The simple two-mode calculation assumes that both assignments lead to matching internal states. If the apparatus resolves an excitation or breakup, include the final internal states or constituents and apply the symmetry rules to the complete state. A distinguishing label can remove interference without changing the particle statistics.</p>",
  "other": {
   "B": "<p>Resolving a state does not change the species of an intact particle.</p>",
   "C": "<p>Identical constituents still require the appropriate exchange symmetry.</p>",
   "D": "<p>Spatial coincidence alone cannot guarantee overlap of the complete states.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 36,
  "why": "<p>For identical fermions in the same complete one-particle state, exchanging the labels leaves the state unchanged geometrically but requires a minus sign. This demands <span class=\"fl-inline\">A=-A</span>, hence <span class=\"fl-inline\">A=0</span>. Bosons can occupy that state together, with the occupation-number normalization appropriate to repeated modes.</p>",
  "other": {
   "A": "<p>Symmetric states permit repeated occupation of the same mode.</p>",
   "B": "<p>The full state, including spin, has been specified to be the same. The antisymmetric combination therefore vanishes.</p>",
   "D": "<p>Fermion antisymmetry gives precisely the prohibition on double occupation of one complete state.</p>"
  }
 },
 "MCQ-46": {
  "answer": "C",
  "page": 36,
  "why": "<p>The matrix gives <span class=\"fl-inline\">D=(1/\\sqrt2)^2=1/2</span> for direct transmission and <span class=\"fl-inline\">X=(i/\\sqrt2)^2=-1/2</span> for the exchanged assignment. With indistinguishable internal states the coincidence probabilities are</p><span class=\"fl-display\">P_{\\rm B}=|D+X|^2=0,\\qquad P_{\\rm F}=|D-X|^2=1.</span><p>Distinguishable inputs would give <span class=\"fl-inline\">|D|^2+|X|^2=1/2</span>.</p>",
  "other": {
   "A": "<p>These are the probabilities obtained if origin labels distinguish the assignments.</p>",
   "B": "<p>This overlooks the minus sign from two factors of <span class=\"fl-inline\">i</span> in the exchanged route.</p>",
   "D": "<p>Each individual product has squared magnitude <span class=\"fl-inline\">1/4</span>. Both products must contribute to the coincidence.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 37,
  "why": "<p>Even with a Hamiltonian that contains no interparticle force, the detection amplitudes have the form <span class=\"fl-inline\">D\\pm X</span>. The coincidence rate contains <span class=\"fl-inline\">\\pm2\\operatorname{Re}(D^*X)</span>. The cross term follows from exchange symmetry and overlap of the complete final assignments. No exchange of mechanical momentum through a collision is required.</p>",
  "other": {
   "A": "<p>The sign and result depend on statistics and the phases of the two amplitudes. A universal repulsive interaction cannot explain both.</p>",
   "C": "<p>The relative propagation phases and record overlaps enter the event probability directly.</p>",
   "D": "<p>Noninteracting identical particles still obey the exchange condition.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 38,
  "why": "<p>Write the two final internal assignments as <span class=\"fl-inline\">|u\\rangle_c|v\\rangle_d</span> and <span class=\"fl-inline\">|v\\rangle_c|u\\rangle_d</span>. Their overlap is <span class=\"fl-inline\">\\langle u|v\\rangle\\langle v|u\\rangle=|\\langle u|v\\rangle|^2</span>. With spin-independent propagation and normalized labels,</p><span class=\"fl-display\">P=|D|^2+|X|^2\\pm2|\\langle u|v\\rangle|^2\\operatorname{Re}(D^*X).</span><p>Only the mixed contribution is weighted by the overlap. The limiting cases are full interference and an incoherent sum.</p>",
  "other": {
   "B": "<p>Each assignment has two output labels. Their inner products contribute conjugate factors.</p>",
   "C": "<p>This vanishes for identical internal states, the case of maximum indistinguishability.</p>",
   "D": "<p>The individual record vectors have unit norm even when they are mutually orthogonal.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 38,
  "why": "<p>Before the mixer, the inputs can remain spatially disjoint. After mixing, a coincidence may be reached by both <span class=\"fl-inline\">a\\to c,b\\to d</span> and <span class=\"fl-inline\">a\\to d,b\\to c</span>. If their arrival times, internal states and other records overlap, the two histories interfere with the statistics sign.</p>",
  "other": {
   "B": "<p>Input separation need not leave a readable output label. Both input modes can feed both detectors.</p>",
   "C": "<p>Single-particle mixing amplitudes already supply the two products entering exchange.</p>",
   "D": "<p>A probability sum describes distinct final records or phase averaging. It misses coherent coincidence interference.</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 39,
  "why": "<p>Orthogonal internal states have <span class=\"fl-inline\">\\langle u|v\\rangle=0</span>. Taking the norm of the full final state therefore gives <span class=\"fl-inline\">P=|D|^2+|X|^2</span>. The labels need not be read. For the balanced mixer with <span class=\"fl-inline\">|D|=|X|=1/2</span>, the unsorted coincidence probability is <span class=\"fl-inline\">1/2</span> for either species.</p>",
  "other": {
   "A": "<p>Orthogonal labels do not block either particle’s propagation to either detector.</p>",
   "B": "<p>An orthogonal pair of nonzero vectors has a positive summed squared norm.</p>",
   "D": "<p>The overlap multiplies the interference term by zero. It does not introduce a relative phase of <span class=\"fl-inline\">\\pi</span>.</p>"
  }
 },
 "FRQ-01": {
  "page": 40,
  "why": "<p><b>(a)</b> Sketch <span class=\"fl-inline\">i\\to1\\to f</span> and <span class=\"fl-inline\">i\\to2\\to f</span>. On route <span class=\"fl-inline\">j</span> both stages must happen in succession, so its contribution is the product <span class=\"fl-inline\">C_j=b_j a_j</span>. If no record distinguishes the routes and they end in the same complete final state, the alternatives contribute to a single amplitude.</p><p><b>(b)</b> The final amplitude is <span class=\"fl-inline\">A_f=C_1+C_2</span>. Multiply it by its conjugate before grouping terms.</p><span class=\"fl-display\">P_f=|C_1|^2+|C_2|^2+C_1C_2^*+C_1^*C_2.</span><p>Writing <span class=\"fl-inline\">C_j=r_j e^{i\\phi_j}</span> gives</p><span class=\"fl-display\">P_f=r_1^2+r_2^2+2r_1r_2\\cos(\\phi_1-\\phi_2).</span><p><b>(c)</b> In phase, the contributions give the maximum <span class=\"fl-inline\">(r_1+r_2)^2</span>. A phase difference of <span class=\"fl-inline\">\\pi</span> modulo <span class=\"fl-inline\">2\\pi</span> gives the minimum <span class=\"fl-inline\">(r_1-r_2)^2</span>. Exact cancellation therefore also requires equal magnitudes. Setting <span class=\"fl-inline\">C_2=0</span> recovers the single-chain probability <span class=\"fl-inline\">|b_1a_1|^2</span>.</p><p><b>(d)</b> With orthonormal records <span class=\"fl-inline\">|R_j\\rangle</span> the final apparatus amplitude is <span class=\"fl-inline\">C_1|R_1\\rangle+C_2|R_2\\rangle</span>. Its squared norm is <span class=\"fl-inline\">|C_1|^2+|C_2|^2</span> even if nobody reads the record. For an unrecorded continuous intermediate coordinate write</p><span class=\"fl-display\">C(x)=\\langle f|U_2|x\\rangle\\langle x|U_1|i\\rangle,\\qquad P_f=\\left|\\int C(x)\\,dx\\right|^2.</span><p>For resolved records sum probabilities over the detector bins instead. In a continuum description with record amplitude density <span class=\"fl-inline\">B(x)</span> normalized per square root of the record measure, this is <span class=\"fl-inline\">\\int |B(x)|^2\\,dx</span>. The detector resolution determines that density.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify both chains. Multiply the two steps in each. Explain why the final contributions add coherently.</li><li><b>Part (b), 3 points:</b> 1 point for <i>A<sub>f</sub>=C<sub>1</sub>+C<sub>2</sub></i>; 1 point for expanding all self and conjugate cross terms; 1 point for the relative-phase form <i>2|C<sub>1</sub>||C<sub>2</sub>|cos(φ<sub>1</sub>-φ<sub>2</sub>)</i>.</li><li><b>Part (c), 3 points.</b> Find the constructive phase and maximum. State both requirements for cancellation. Check the one-chain limit.</li><li><b>Part (d), 3 points:</b> 1 point for the incoherent sum produced by orthogonal intermediate records; 1 point for replacing an unrecorded discrete sum by the continuous propagator integral; 1 point for contrasting the absolute square of that integral with the integral of absolute squares for resolved records.</li></ul><h4>Acceptable alternatives</h4><p>Matrix multiplication is an equivalent derivation.</p><h4>Common errors</h4><p>Do not form intermediate probabilities before coherent recombination.</p>"
 },
 "FRQ-02": {
  "page": 41,
  "why": "<p><b>(a)</b> Label the output of <span class=\"fl-inline\">U</span> by <span class=\"fl-inline\">j</span> and the output of <span class=\"fl-inline\">V</span> by <span class=\"fl-inline\">k</span>. Acting on an input column, <span class=\"fl-inline\">U</span> acts first, <span class=\"fl-inline\">V</span> transforms that result, and <span class=\"fl-inline\">W</span> acts last. Thus <span class=\"fl-inline\">W(V(U|i\\rangle))</span> has the order <span class=\"fl-inline\">WVU</span>.</p><p><b>(b)</b> The first two steps give <span class=\"fl-inline\">(VU)_{ki}=\\sum_j V_{kj}U_{ji}</span>. Applying the last matrix yields</p><span class=\"fl-display\">A(f\\leftarrow i)=(WVU)_{fi}=\\sum_{j,k} W_{fk}V_{kj}U_{ji}.</span><p>For example the term <span class=\"fl-inline\">W_{f1}V_{10}U_{0i}</span> represents <span class=\"fl-inline\">i\\to0\\to1\\to f</span>.</p><p><b>(c)</b> All chains ending in the same <span class=\"fl-inline\">f</span> interfere if the apparatus leaves no distinguishing record. Choose <span class=\"fl-inline\">U=W=H</span>, <span class=\"fl-inline\">V=I</span>, where</p><span class=\"fl-display\">H=\\frac1{\\sqrt2}\\begin{pmatrix}1&amp;1\\\\1&amp;-1\\end{pmatrix}.</span><p>For input 0, the contributions to output 0 are <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">1/2</span>. Those to output 1 are <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">-1/2</span>. Direct multiplication gives <span class=\"fl-inline\">HIH=I</span>, so the probabilities are <span class=\"fl-inline\">(1,0)</span> and sum to one.</p><p><b>(d)</b> For a binary label use a controlled flip <span class=\"fl-inline\">|j,r\\rangle\\mapsto |j,r\\oplus j\\rangle</span> of a record initialized at 0. This permutation is unitary. For orthogonal record states the norm at output <span class=\"fl-inline\">f</span> becomes</p><span class=\"fl-display\">P_f=\\sum_j\\left|\\sum_k W_{fk}V_{kj}U_{ji}\\right|^2.</span><p>Chains with the same <span class=\"fl-inline\">j</span> can still interfere. For three consecutive filters label each transmission or rejection by its own index. Multiply the three stage elements, sum unrecorded indices within each record, and add the probabilities of distinct records. Include rejected ports for a complete unitary model.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Assign both intermediate labels. Act on the column in time order. Obtain the ordered product.</li><li><b>Part (b), 3 points.</b> Combine the first two matrices. Expand both sums. Trace one complete term.</li><li><b>Part (c), 3 points:</b> 1 point for identifying which double-sum chains interfere; 1 point for the stated two-state Hadamard chain amplitudes and cancellation; 1 point for verifying <i>WVU=HH=I</i>, probabilities <i>(1,0)</i>, and normalization.</li><li><b>Part (d), 3 points:</b> 1 point for a unitary record-state map in the enlarged space; 1 point for showing which cross terms survive or vanish in its unsorted norm; 1 point for extending the matrix/index construction consistently to three filters.</li></ul><h4>Acceptable alternatives</h4><p>Index or diagrammatic notation is acceptable.</p><h4>Common errors</h4><p>Do not reverse matrix order relative to temporal order.</p>"
 },
 "FRQ-03": {
  "page": 43,
  "why": "<p><b>(a)</b> Choose <span class=\"fl-inline\">|j\\rangle'=e^{i\\chi_j}|j\\rangle</span>, so <span class=\"fl-inline\">\\langle j|'=e^{-i\\chi_j}\\langle j|</span>. The entering element uses the bra and the leaving element uses the ket.</p><span class=\"fl-display\">U'_{ji}=e^{-i\\chi_j}U_{ji},\\qquad V'_{fj}=e^{i\\chi_j}V_{fj}.</span><p><b>(b)</b> For each intermediate label separately,</p><span class=\"fl-display\">V'_{fj}U'_{ji}=e^{i\\chi_j}e^{-i\\chi_j}V_{fj}U_{ji}=V_{fj}U_{ji}.</span><p>This holds for every phase choice, so adding all chains and squaring leaves the detection probability unchanged.</p><p><b>(c)</b> In operator language the inserted completeness relation is independent of the phases because <span class=\"fl-inline\">|j\\rangle'\\langle j|'=|j\\rangle\\langle j|</span>. Thus</p><span class=\"fl-display\">\\sum_j V'_{fj}U'_{ji}=\\langle f|VIU|i\\rangle.</span><p>The probability <span class=\"fl-inline\">|\\langle f|VU|i\\rangle|^2</span> depends on the physical transformations and endpoints.</p><p><b>(d)</b> A plate in one route can multiply its contribution by <span class=\"fl-inline\">e^{i\\delta}</span> with no compensating phase. It alters interference with a second route. In contrast, rephasing the labels in the closed product <span class=\"fl-inline\">U_{ij}V_{jk}W_{ki}</span> multiplies it by</p><span class=\"fl-display\">e^{i(\\chi_j-\\chi_i)}e^{i(\\chi_k-\\chi_j)}e^{i(\\chi_i-\\chi_k)}=1.</span><p>Every label appears once as a ket and once as a bra.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points:</b> 1 point for the primed ket and bra phases; 1 point for <i>U'<sub>ji</sub>=</i><span class=\"fl-inline\">e^{-i\\chi_j}</span><i>U<sub>ji</sub></i>; 1 point for <i>V'<sub>fj</sub>=</i><span class=\"fl-inline\">e^{i\\chi_j}</span><i>V<sub>fj</sub></i>, with entering and leaving elements identified.</li><li><b>Part (b), 3 points:</b> 1 point for multiplying the two primed elements; 1 point for explicit cancellation of <span class=\"fl-inline\">e^{i\\chi_j}</span><span class=\"fl-inline\">e^{-i\\chi_j}</span>; 1 point for extending the result to every term in the intermediate-state sum and the detector probability.</li><li><b>Part (c), 3 points.</b> Show the intermediate projectors are invariant. Use completeness to recover the amplitude. Give the invariant probability.</li><li><b>Part (d), 3 points.</b> Identify an uncompensated physical phase. Write a closed product. Cancel the phase at each label.</li></ul><h4>Acceptable alternatives</h4><p>Any consistent bra-ket phase accounting is acceptable.</p><h4>Common errors</h4><p>Do not treat an intermediate basis phase as an observable global apparatus phase.</p>"
 },
 "FRQ-04": {
  "page": 44,
  "why": "<p><b>(a)</b> Label the input columns by <span class=\"fl-inline\">i,j</span> and the output rows by <span class=\"fl-inline\">f</span>. Unit column norms and vanishing overlaps of different columns give</p><span class=\"fl-display\">\\sum_f U_{fi}^*U_{fj}=\\delta_{ij},\\qquad U^\\dagger U=I.</span><p>For a square matrix this is unitarity. A rectangular matrix with this property is an isometry on the input space.</p><p><b>(b)</b> Insert <span class=\"fl-inline\">\\psi'_f=\\sum_i U_{fi}\\psi_i</span> in the sum over all outputs. Expand before applying orthonormality.</p><span class=\"fl-display\">\\sum_f|\\psi'_f|^2=\\sum_{i,j}\\psi_i^*\\psi_j\\sum_f U_{fi}^*U_{fj}</span><span class=\"fl-display\">=\\sum_i|\\psi_i|^2=1.</span><p>The last equality uses the stated input normalization.</p><p><b>(c)</b> A balanced mixer maps <span class=\"fl-inline\">(a,b)</span> to <span class=\"fl-inline\">(a+b,a-b)/\\sqrt2</span>. The port probabilities are <span class=\"fl-inline\">(|a|^2+|b|^2)/2\\pm\\operatorname{Re}(a^*b)</span>. Changing the phase can transfer all the weight from one port to the other for equal magnitudes. The cross terms cancel in the sum.</p><p><b>(d)</b> For a retained fraction <span class=\"fl-inline\">\\eta</span> with <span class=\"fl-inline\">0\\le\\eta\\le1</span>, set <span class=\"fl-inline\">r=\\sqrt\\eta</span>, <span class=\"fl-inline\">s=\\sqrt{1-\\eta}</span> and include a loss port. For square unitary <span class=\"fl-inline\">U</span> choose</p><span class=\"fl-display\">\\mathcal U=\\begin{pmatrix}rU&amp;-sU\\\\sU&amp;rU\\end{pmatrix}.</span><p>The block columns have squared norm <span class=\"fl-inline\">r^2+s^2=1</span> and overlap <span class=\"fl-inline\">-rs+sr=0</span>. Input <span class=\"fl-inline\">(\\psi,0)</span> leaves as <span class=\"fl-inline\">(rU\\psi,sU\\psi)</span>, with probabilities <span class=\"fl-inline\">\\eta</span> and <span class=\"fl-inline\">1-\\eta</span>. Conditioning on success requires dividing the first component by <span class=\"fl-inline\">\\sqrt\\eta</span> if <span class=\"fl-inline\">\\eta&gt;0</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Form the conjugated column product. Impose diagonal and off-diagonal values. State the matrix identity.</li><li><b>Part (b), 3 points.</b> Expand both factors. Collapse the column sum. Use the normalized input.</li><li><b>Part (c), 3 points.</b> Give an explicit mixing example. Track opposite cross terms. Check the exhaustive sum.</li><li><b>Part (d), 3 points.</b> Supply the omitted port and enlarged matrix. Verify orthonormal columns. Distinguish total probability from a conditioned state.</li></ul><h4>Acceptable alternatives</h4><p>A component-sum proof is acceptable.</p><h4>Common errors</h4><p>Do not demand conservation at one output instead of across exhaustive outputs.</p>"
 },
 "FRQ-05": {
  "page": 45,
  "why": "<p><b>(a)</b> Put slit 1 at <span class=\"fl-inline\">+d/2</span> and slit 2 at <span class=\"fl-inline\">-d/2</span>. The distances are</p><span class=\"fl-display\">r_1=\\sqrt{L^2+(x-d/2)^2},\\qquad r_2=\\sqrt{L^2+(x+d/2)^2}.</span><p>Define <span class=\"fl-inline\">\\Delta r=r_2-r_1</span> and <span class=\"fl-inline\">\\delta=(2\\pi/\\lambda)\\Delta r</span>. Interchanging labels reverses the sign but leaves the cosine unchanged.</p><p><b>(b)</b> For <span class=\"fl-inline\">|x\\pm d/2|\\ll L</span> use <span class=\"fl-inline\">\\sqrt{L^2+y^2}\\simeq L+y^2/(2L)</span>. Subtracting the squares gives <span class=\"fl-inline\">\\Delta r\\simeq xd/L</span>, so</p><span class=\"fl-display\">\\delta(x)\\simeq\\frac{2\\pi dx}{\\lambda L},\\qquad \\Delta x=\\frac{\\lambda L}{d}.</span><p>Adjacent bright fringes differ by <span class=\"fl-inline\">2\\pi</span> in phase.</p><p><b>(c)</b> For equal slit intensities <span class=\"fl-inline\">I_0</span> and equal initial phases, <span class=\"fl-inline\">I=4I_0\\cos^2(\\delta/2)</span>. Maxima have <span class=\"fl-inline\">\\delta=2\\pi m</span> and minima have <span class=\"fl-inline\">\\delta=(2m+1)\\pi</span>, so</p><span class=\"fl-display\">x_{\\max}=m\\frac{\\lambda L}{d},\\qquad x_{\\min}=(m+\\tfrac12)\\frac{\\lambda L}{d}.</span><p>Larger <span class=\"fl-inline\">L</span> or <span class=\"fl-inline\">\\lambda</span> spreads the fringes. Increasing <span class=\"fl-inline\">d</span> reduces their spacing.</p><p><b>(d)</b> Rationalizing the exact difference gives <span class=\"fl-inline\">\\Delta r=2xd/(r_1+r_2)</span>. Keeping the next distance term <span class=\"fl-inline\">-y^4/(8L^3)</span> gives</p><span class=\"fl-display\">\\Delta r=\\frac{xd}{L}-\\frac{xd(4x^2+d^2)}{8L^3}+\\cdots.</span><p>For aperture coordinate <span class=\"fl-inline\">u</span>, Fresnel propagation retains the quadratic phase <span class=\"fl-inline\">k(x-u)^2/(2L)</span>. Its <span class=\"fl-inline\">u^2</span> term matters across a finite aperture at shorter range but cancels between symmetric point slits. The correction above is beyond that quadratic approximation. If its phase is appreciable, use more terms or the exact distances.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points:</b> 1 point for both exact slit-to-screen distances; 1 point for defining their signed path difference; 1 point for <i>δ=(2π/λ)Δ r</i> and the slit-label sign convention.</li><li><b>Part (b), 3 points.</b> Expand the two distances. Obtain the spatial phase. Require one full cycle between maxima.</li><li><b>Part (c), 3 points:</b> 1 point for equal-amplitude maxima and minima from <i>δ</i>; 1 point for <i>x<sub>m</sub>=mλ L/d</i> and <i>Δ x=λ L/d</i>; 1 point for the correct dependence on <i>L</i>, <i>λ</i>, and <i>d</i>.</li><li><b>Part (d), 3 points.</b> Rationalize the difference. Obtain the first nonlinear correction. Distinguish quadratic Fresnel phase from higher orders.</li></ul><h4>Acceptable alternatives</h4><p>Using <i>dsinθ</i> is equivalent.</p><h4>Common errors</h4><p>Do not confuse slit width with separation.</p>"
 },
 "FRQ-06": {
  "page": 47,
  "why": "<p><b>(a)</b> In the far field let <span class=\"fl-inline\">q=(2\\pi/\\lambda)\\sin\\theta</span> where <span class=\"fl-inline\">\\theta</span> is measured from the normal. A uniformly illuminated slit centered at zero contributes</p><span class=\"fl-display\">S(q)=\\int_{-a/2}^{a/2}e^{iqu}\\,du=\\frac{2\\sin(qa/2)}q.</span><p>Translating the aperture by <span class=\"fl-inline\">\\pm d/2</span> multiplies this integral by <span class=\"fl-inline\">e^{\\pm iqd/2}</span>, so identical apertures share one envelope.</p><p><b>(b)</b> Define <span class=\"fl-inline\">\\beta=qa/2=\\pi a\\sin\\theta/\\lambda</span> and <span class=\"fl-inline\">\\alpha=qd/2=\\pi d\\sin\\theta/\\lambda</span>. With <span class=\"fl-inline\">\\operatorname{sinc}z=\\sin z/z</span> and its limiting value one at zero, the amplitude is proportional to <span class=\"fl-inline\">2a\\,\\operatorname{sinc}\\beta\\cos\\alpha</span>. Squaring gives</p><span class=\"fl-display\">I(\\theta)=I(0)\\operatorname{sinc}^2\\beta\\cos^2\\alpha.</span><p><b>(c)</b> The envelope vanishes for <span class=\"fl-inline\">a\\sin\\theta=m\\lambda</span>, <span class=\"fl-inline\">m\\ne0</span>. The two-center factor peaks when <span class=\"fl-inline\">d\\sin\\theta=n\\lambda</span>. Coincidence requires <span class=\"fl-inline\">n=md/a</span> to be an accessible integer order. For instance <span class=\"fl-inline\">d=3a</span> extinguishes every third noncentral order within reach.</p><p><b>(d)</b> For widths <span class=\"fl-inline\">w_j</span> keep <span class=\"fl-inline\">\\alpha</span> fixed by the center separation and let <span class=\"fl-inline\">\\beta_j=\\pi w_j\\sin\\theta/\\lambda</span>. Under equal illumination write <span class=\"fl-inline\">B_j=w_j\\operatorname{sinc}\\beta_j</span>. Then</p><span class=\"fl-display\">E\\propto B_1 e^{i\\alpha}+B_2 e^{-i\\alpha},</span><span class=\"fl-display\">I\\propto B_1^2+B_2^2+2B_1B_2\\cos(2\\alpha).</span><p>For a phase scan at fixed angle the visibility is <span class=\"fl-inline\">2|B_1B_2|/(B_1^2+B_2^2)</span> where the total signal is nonzero. A zero of one envelope generally leaves light from the other, so previously missing orders may return. Common zeros or exact amplitude cancellations are exceptions.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Set up the single-slit integral. Evaluate it. Apply the translation phases.</li><li><b>Part (b), 3 points.</b> Define both angular variables. Add the two phasors. Normalize and square the amplitude.</li><li><b>Part (c), 3 points.</b> Exclude the central order from the sinc zeros. Locate the two-center maxima. Eliminate angle to find missing orders.</li><li><b>Part (d), 3 points:</b> 1 point for retaining <i>α=π dsinθ/λ</i> as the center phase and defining <i>β<sub>j</sub>=π w<sub>j</sub>sinθ/λ</i>; 1 point for the two unequal sinc-envelope amplitudes and their cross term; 1 point for the position-dependent visibility and lifted missing-order prediction.</li></ul><h4>Acceptable alternatives</h4><p>A Fourier-transform derivation is acceptable.</p><h4>Common errors</h4><p>Do not add the envelope intensity and fringe intensity; they multiply in this ideal geometry.</p>"
 },
 "FRQ-07": {
  "page": 48,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">P_j=\\langle |a_j|^2\\rangle</span> and impose a controlled phase <span class=\"fl-inline\">\\delta</span> on arm 2. For nonzero arm strengths define</p><span class=\"fl-display\">\\gamma=\\frac{\\langle a_1^*a_2\\rangle}{\\sqrt{P_1P_2}}=|\\gamma|e^{i\\chi}.</span><p>The bound <span class=\"fl-inline\">|\\gamma|\\le1</span> follows from Cauchy–Schwarz. This factor multiplies the two-arm cross term while each arm measured alone retains its own probability.</p><p><b>(b)</b> Average <span class=\"fl-inline\">|a_1+e^{i\\delta}a_2|^2</span> over source fluctuations.</p><span class=\"fl-display\">P=P_1+P_2+2\\sqrt{P_1P_2}|\\gamma|\\cos(\\delta+\\chi).</span><p>The maximum occurs at <span class=\"fl-inline\">\\delta=-\\chi</span> modulo <span class=\"fl-inline\">2\\pi</span>. Taking the difference of the extrema divided by their sum gives</p><span class=\"fl-display\">V=\\frac{2\\sqrt{P_1P_2}}{P_1+P_2}|\\gamma|.</span><p>Balanced arms therefore have <span class=\"fl-inline\">V=|\\gamma|</span>.</p><p><b>(c)</b> At zero coherence the rate is <span class=\"fl-inline\">P_1+P_2</span> for every phase. At unit coherence the minimum is <span class=\"fl-inline\">(\\sqrt{P_1}-\\sqrt{P_2})^2</span>. It can be positive even for perfectly coherent illumination. Measure the arms separately to determine the imbalance factor.</p><p><b>(d)</b> A pixel of width <span class=\"fl-inline\">w</span> averages a fringe of spatial wave number <span class=\"fl-inline\">K</span>. Integrating <span class=\"fl-inline\">\\cos(Kx+\\chi)</span> over the pixel and dividing by <span class=\"fl-inline\">w</span> multiplies it by <span class=\"fl-inline\">\\operatorname{sinc}(Kw/2)</span>. Calibrate that response with a known pattern and repeat at several binnings. Then vary source separation at fixed detector settings. Measure <span class=\"fl-inline\">K</span> and the one-arm strengths each time, and divide out the imbalance and absolute response factors away from their zeros.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the averaged one-arm strengths. Normalize the complex correlation. Explain which term is affected.</li><li><b>Part (b), 3 points.</b> Expand and average the intensity. Identify the fringe phase. Use both extrema for balanced visibility.</li><li><b>Part (c), 3 points.</b> Give the incoherent limit. Compute the coherent minimum. Separate imbalance from loss of coherence.</li><li><b>Part (d), 3 points.</b> Give a detector averaging model. Calibrate at several pixel widths. Vary the source and correct for detector and arm effects.</li></ul><h4>Acceptable alternatives</h4><p>A density-matrix off-diagonal element is equivalent.</p><h4>Common errors</h4><p>Do not use <i>γ</i> itself as a probability.</p>"
 },
 "FRQ-08": {
  "page": 49,
  "why": "<p><b>(a)</b> Draw equal arrows of length <span class=\"fl-inline\">|A|</span> at angles <span class=\"fl-inline\">0,2\\pi/3,4\\pi/3</span> after dropping a common phase. Placed tip to tail, they close an equilateral triangle. With no distinguishing records, the detector samples the squared magnitude of their vector sum.</p><p><b>(b)</b> Let <span class=\"fl-inline\">z=e^{2\\pi i/3}</span>. Since <span class=\"fl-inline\">z^3=1</span> and <span class=\"fl-inline\">z\\ne1</span>, the event amplitude and probability are</p><span class=\"fl-display\">A_f=A\\frac{1-z^3}{1-z}=0,\\qquad P_f=|A_f|^2=0.</span><p><b>(c)</b> Opening a single route removes the other amplitudes and gives <span class=\"fl-inline\">|A|^2</span> at this detector. With all three present each pair contributes <span class=\"fl-inline\">2|A|^2\\cos(2\\pi/3)=-|A|^2</span>. The three pair terms cancel the three positive diagonal terms. The cancellation concerns one output setting.</p><p><b>(d)</b> Mark the phase-zero route with an orthogonal record. The unmarked sum is <span class=\"fl-inline\">A(z+z^2)=-A</span>, so the unsorted probability is <span class=\"fl-inline\">|-A|^2+|A|^2=2|A|^2</span>. More generally for <span class=\"fl-inline\">N&gt;1</span>,</p><span class=\"fl-display\">\\sum_{j=0}^{N-1}e^{2\\pi i j/N}=0.</span><p>Removing any one phasor leaves its negative. A perfect mark therefore again gives <span class=\"fl-inline\">2|A|^2</span> if the individual amplitudes are unchanged.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Set the three phases. Describe the closed triangle. Apply the coherent addition rule.</li><li><b>Part (b), 3 points.</b> Introduce a nontrivial cube root. Sum the progression. Calculate the event probability.</li><li><b>Part (c), 3 points.</b> Give the one-path probability. Evaluate the pair terms. Account for the complete cancellation.</li><li><b>Part (d), 3 points.</b> Keep the unmarked pair coherent. Add the marked probability explicitly. Generalize using the finite root sum.</li></ul><h4>Acceptable alternatives</h4><p>An equilateral phasor triangle is acceptable.</p><h4>Common errors</h4><p>Do not add one-path probabilities in the coherent case.</p>"
 },
 "FRQ-09": {
  "page": 51,
  "why": "<p><b>(a)</b> Choose the site at zero as the reference and the transfer sign giving <span class=\"fl-inline\">A_n=f e^{-iqna}</span>. Neighboring sites differ by a factor <span class=\"fl-inline\">r=e^{-iqa}</span>. Factoring out the common single-site amplitude leaves</p><span class=\"fl-display\">A=f L_N(q),\\qquad L_N(q)=\\sum_{n=0}^{N-1}r^n.</span><p><b>(b)</b> Subtracting <span class=\"fl-inline\">rL_N</span> from <span class=\"fl-inline\">L_N</span> leaves only <span class=\"fl-inline\">1-r^N</span>. For <span class=\"fl-inline\">r\\ne1</span> this gives</p><span class=\"fl-display\">L_N=\\frac{1-e^{-iNqa}}{1-e^{-iqa}}=e^{-i(N-1)qa/2}\\frac{\\sin(Nqa/2)}{\\sin(qa/2)}.</span><p>Here the exponential is the phase of a scatterer at the chain midpoint. The sine ratio is real and may change sign.</p><p><b>(c)</b> At <span class=\"fl-inline\">q=G=2\\pi m/a</span> every term in the original series is one. This removes any apparent sign ambiguity of the sine ratio. The amplitude is <span class=\"fl-inline\">Nf</span> and the peak intensity is <span class=\"fl-inline\">N^2|f|^2</span>. For <span class=\"fl-inline\">N&gt;1</span> the adjacent zeros obey <span class=\"fl-inline\">N(q-G)a/2=\\pm\\pi</span>, so</p><span class=\"fl-display\">|q-G|=\\frac{2\\pi}{Na},\\qquad \\Delta q_{\\rm full}=\\frac{4\\pi}{Na}.</span><p>Both widths have units of inverse length.</p><p><b>(d)</b> A displacement <span class=\"fl-inline\">u_n</span> adds a factor <span class=\"fl-inline\">e^{-iqu_n}</span>. For independent zero-mean Gaussian displacements of variance <span class=\"fl-inline\">\\sigma^2</span>, its mean is <span class=\"fl-inline\">e^{-q^2\\sigma^2/2}</span>. Squaring this mean gives the coherent intensity factor <span class=\"fl-inline\">e^{-q^2\\sigma^2}</span>. The remaining diagonal contribution is diffuse, <span class=\"fl-inline\">N|f|^2(1-e^{-q^2\\sigma^2})</span>. If phase coherence extends only over <span class=\"fl-inline\">N_d</span> sites, the first zero occurs at an offset of order <span class=\"fl-inline\">2\\pi/(N_d a)</span>. Correct for strain and resolution before using that width to estimate domain length.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points:</b> 1 point for the site amplitude <i>f e<sup>−iqna</sup></i>; 1 point for the finite sum over <i>n=0,...,N-1</i>; 1 point for identifying the geometric ratio <i>e<sup>−iqa</sup></i> and a consistent transfer-sign convention.</li><li><b>Part (b), 3 points.</b> Subtract the shifted sum. Convert both differences to sines. Include the midpoint phase.</li><li><b>Part (c), 3 points:</b> 1 point for the reciprocal-point amplitude limit <i>N</i>; 1 point for coherent peak intensity <i>N<sup>2</sup>|f|<sup>2</sup></i>; 1 point for first-zero width <i>2π/(Na)</i>, or zero-to-zero width <i>4π/(Na)</i>, with dimensions stated.</li><li><b>Part (d), 3 points.</b> Average a displaced-site amplitude. Distinguish weakened peaks from diffuse intensity. Use the coherent length to interpret reciprocal width.</li></ul><h4>Acceptable alternatives</h4><p>A recursive or phasor derivation is acceptable.</p><h4>Common errors</h4><p>Do not claim intensity scales as <i>N<sup>2</sup></i> away from peaks.</p>"
 },
 "FRQ-10": {
  "page": 52,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">\\mathbf q=\\mathbf k_f-\\mathbf k_i</span>. Coherent peaks require identical phases from sites related by every lattice translation. Elastic free-particle scattering separately requires equal initial and final energies, hence <span class=\"fl-inline\">|\\mathbf k_f|=|\\mathbf k_i|</span> for the same particle.</p><p><b>(b)</b> For primitive translations <span class=\"fl-inline\">\\mathbf a_j</span> the conditions are <span class=\"fl-inline\">\\mathbf q\\cdot\\mathbf a_j=2\\pi n_j</span>. With reciprocal basis <span class=\"fl-inline\">\\mathbf b_l\\cdot\\mathbf a_j=2\\pi\\delta_{lj}</span> this gives</p><span class=\"fl-display\">\\mathbf k_f-\\mathbf k_i=\\sum_j n_j\\mathbf b_j=\\mathbf G,\\qquad \\Delta\\mathbf p=\\hbar\\mathbf G.</span><p>Substitution into <span class=\"fl-inline\">|\\mathbf k_f|^2=|\\mathbf k_i|^2</span> leaves <span class=\"fl-inline\">2\\mathbf k_i\\cdot\\mathbf G+G^2=0</span>. In particular <span class=\"fl-inline\">G</span> cannot exceed <span class=\"fl-inline\">2|\\mathbf k_i|</span>.</p><p><b>(c)</b> In transfer space the locus <span class=\"fl-inline\">|\\mathbf q+\\mathbf k_i|=|\\mathbf k_i|</span> is a sphere centered at <span class=\"fl-inline\">-\\mathbf k_i</span> through zero. Rotating the crystal rotates the grid of reciprocal points relative to that sphere. A point crossing it has the required incident-beam projection. The vector from the sphere center to the point gives the outgoing direction, provided the basis amplitude is nonzero.</p><p><b>(d)</b> Suppose the crystal gains an excitation with wave vector <span class=\"fl-inline\">\\mathbf K</span> and energy <span class=\"fl-inline\">\\hbar\\Omega(\\mathbf K)</span>. For a nonrelativistic projectile</p><span class=\"fl-display\">|\\mathbf k_f|^2=|\\mathbf k_i|^2-\\frac{2m}{\\hbar}\\Omega(\\mathbf K).</span><p>The outgoing radius decreases. Simultaneously require <span class=\"fl-inline\">\\mathbf q=\\mathbf G-\\mathbf K</span> with this convention. For annihilation the signs reverse. The excitation dispersion links the allowed radius to the momentum carried by the crystal.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the signed transfer. Require translation phase alignment. State elastic energy conservation.</li><li><b>Part (b), 3 points.</b> Derive the reciprocal-basis expansion. Convert to the particle momentum change. Enforce the elastic magnitude condition.</li><li><b>Part (c), 3 points.</b> Construct the sphere in transfer coordinates. Rotate the grid at fixed beam. Extract the diffracted direction at an intersection.</li><li><b>Part (d), 3 points.</b> Balance energy including the excitation. Determine the changed radius. Impose crystal momentum and the excitation dispersion.</li></ul><h4>Acceptable alternatives</h4><p>A Bragg-plane derivation is acceptable.</p><h4>Common errors</h4><p>Do not omit ℏ when converting wave vector to momentum.</p>"
 },
 "FRQ-11": {
  "page": 53,
  "why": "<p><b>(a)</b> In the chosen cell of length <span class=\"fl-inline\">a</span>, identical sites have a common strength <span class=\"fl-inline\">f</span>. The first is at the origin. The second lies at <span class=\"fl-inline\">a/2</span> and its amplitude is advanced by a signed phase <span class=\"fl-inline\">-Ga/2</span> under the convention <span class=\"fl-inline\">e^{-iGx}</span>. Thus <span class=\"fl-inline\">F=f+f e^{-iGa/2}</span>.</p><p><b>(b)</b> Insert the reciprocal order <span class=\"fl-inline\">G=2\\pi m/a</span>. The exponential becomes a real alternating sign.</p><span class=\"fl-display\">F_m=f(1+e^{-i\\pi m})=\\begin{cases}2f&amp;m\\ \\text{even},\\\\0&amp;m\\ \\text{odd}.\\end{cases}</span><p>The first two positive orders therefore give zero and <span class=\"fl-inline\">2f</span>, respectively.</p><p><b>(c)</b> Even orders give <span class=\"fl-inline\">4|f|^2</span> per squared cell amplitude and odd orders give zero. For <span class=\"fl-inline\">N</span> coherently illuminated cells the corresponding amplitudes are <span class=\"fl-inline\">2Nf</span> and zero, so the peak intensities scale as <span class=\"fl-inline\">4N^2|f|^2</span> and zero. In both cases translations by <span class=\"fl-inline\">a</span> contribute unity. The odd-order cancellation occurs inside the chosen cell, consistent with the smaller repeat <span class=\"fl-inline\">a/2</span> if the sites are truly identical.</p><p><b>(d)</b> Unequal strengths leave <span class=\"fl-inline\">F_{\\rm odd}=f_1-f_2</span>, so the odd intensity factor becomes <span class=\"fl-inline\">|f_1-f_2|^2</span>. Even orders give <span class=\"fl-inline\">|f_1+f_2|^2</span>. For general separation <span class=\"fl-inline\">\\rho</span> and known strengths, a zero requires</p><span class=\"fl-display\">e^{-iG\\rho}=-f_1/f_2.</span><p>Exact extinction requires equal magnitudes for nonzero scatterers. For equal positive strengths <span class=\"fl-inline\">G\\rho</span> is an odd multiple of <span class=\"fl-inline\">\\pi</span>. Compare several orders to constrain <span class=\"fl-inline\">\\rho</span>, allowing for translations and possible inversion ambiguities. Use intensity minima if exact zeros are absent.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Locate both basis sites. Compute the phase difference. Sum complex amplitudes.</li><li><b>Part (b), 3 points.</b> Substitute the reciprocal vector. Evaluate even orders. Evaluate odd orders.</li><li><b>Part (c), 3 points.</b> Square the surviving amplitude. Include the coherent cell factor. Locate the odd-order cancellation within a cell.</li><li><b>Part (d), 3 points.</b> Predict the residual odd intensity. Derive the general phase and magnitude condition. Explain inference from several orders and its ambiguity.</li></ul><h4>Acceptable alternatives</h4><p>Changing the coordinate origin adds only a common phase.</p><h4>Common errors</h4><p>Do not add the two basis intensities.</p>"
 },
 "FRQ-12": {
  "page": 55,
  "why": "<p><b>(a)</b> With a common incident wave and unchanged illumination across the specimen, write <span class=\"fl-inline\">A(\\mathbf q)=\\sum_s f_s e^{-i\\mathbf q\\cdot\\mathbf r_s}</span>. Translating every site by <span class=\"fl-inline\">\\mathbf r_0</span> gives</p><span class=\"fl-display\">A'(\\mathbf q)=\\sum_s f_s e^{-i\\mathbf q\\cdot(\\mathbf r_s+\\mathbf r_0)}.</span><p><b>(b)</b> The extra phase is independent of the site label. Write <span class=\"fl-inline\">\\theta=\\mathbf q\\cdot\\mathbf r_0</span>, so <span class=\"fl-inline\">A'=e^{-i\\theta}A</span>. Multiplying by the conjugate gives</p><span class=\"fl-display\">I'=e^{-i\\theta}A\\,e^{i\\theta}A^*=|A|^2.</span><p><b>(c)</b> Expanding the intensity shows why the origin drops out.</p><span class=\"fl-display\">I=\\sum_{s,t}f_s f_t^*e^{-i\\mathbf q\\cdot(\\mathbf r_s-\\mathbf r_t)}.</span><p>Only separation vectors occur, and translating both endpoints leaves those vectors unchanged. The data constrain relative structure and can be consistent with more than one structure.</p><p><b>(d)</b> Keep a coherent reference amplitude <span class=\"fl-inline\">R</span> fixed while translating the sample. The observed intensity is</p><span class=\"fl-display\">|R+A'|^2=|R|^2+|A|^2+2\\operatorname{Re}(R^*Ae^{-i\\theta}).</span><p>The cross term oscillates as the sample moves along <span class=\"fl-inline\">\\mathbf q</span>. The reference provides a phase origin, so the former common phase is now relative. Moving both waves by the same phase would again leave the intensity unchanged.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the original amplitude. Apply the same displacement to each site. Keep the transfer and strengths fixed.</li><li><b>Part (b), 3 points.</b> Factor the common phase. Form the complex conjugate. Recover the initial intensity.</li><li><b>Part (c), 3 points.</b> Expand the intensity in pairs. Identify only coordinate differences. Explain the lost origin information.</li><li><b>Part (d), 3 points.</b> Add a fixed coherent reference. Expose the translation-dependent cross term. Explain why a relative displacement is detectable.</li></ul><h4>Acceptable alternatives</h4><p>A structure-factor derivation is acceptable.</p><h4>Common errors</h4><p>Do not conclude phase is always unobservable; only common phase in intensity is.</p>"
 },
 "FRQ-13": {
  "page": 56,
  "why": "<p><b>(a)</b> Replacing equilibrium position <b><i>R</i></b><i><sub>n</sub></i> by <b><i>R</i></b><i><sub>n</sub>+</i> <b><i>u</i></b><i><sub>n</sub></i> changes the site phase to <span class=\"fl-inline\">e^{-i\\mathbf{q}\\cdot\\mathbf{R}_n}</span><span class=\"fl-inline\">e^{-i\\mathbf{q}\\cdot\\mathbf{u}_n}</span>. The coherent lattice amplitude is therefore multiplied by the characteristic-function average ⟨ <span class=\"fl-inline\">e^{-i\\mathbf{q}\\cdot\\mathbf{u}}</span> ⟩; fluctuations around that average supply diffuse rather than coherent Bragg intensity. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> For Gaussian displacement, ⟨ <span class=\"fl-inline\">e^{-i\\mathbf{q}\\cdot\\mathbf{u}}</span> ⟩<i>=</i><span class=\"fl-inline\">e^{-\\langle(\\mathbf q\\cdot\\mathbf u)^2\\rangle/2}</span>, so coherent intensity gains its squared magnitude. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> High transfer and large thermal motion suppress peaks most strongly and redistribute scattering diffusely. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> Gaussian thermal displacement gives coherent intensity a factor such as <span class=\"fl-inline\">e^{-q^2\\langle u^2\\rangle}</span>, with directional generalization understood. Cooling a harmonic crystal lowers the thermal part of ⟨ <i>u<sup>2</sup></i>⟩, so high-<i>q</i> peaks strengthen most. Measuring <i>ln[I(T)/I(T<sub>0</sub>)]</i> versus <i>q<sup>2</sup></i> estimates the change in mean-square displacement; a realistic low-temperature fit retains zero-point motion. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for replacing <b><i>R</i></b><i><sub>n</sub></i> by <b><i>R</i></b><i><sub>n</sub>+</i> <b><i>u</i></b><i><sub>n</sub></i>; 1 point for separating equilibrium and displacement phase factors; 1 point for identifying ⟨ <span class=\"fl-inline\">e^{-i\\mathbf{q}\\cdot\\mathbf{u}}</span> ⟩ as the coherent-amplitude multiplier and fluctuations as diffuse scattering.</li><li><b>Part (b), 3 points:</b> 1 point for the correct Debye-Waller reasoning starting principle; 1 point for explicitly establishing this item-specific element-For Gaussian displacement, ⟨ <span class=\"fl-inline\">e^{-i\\mathbf{q}\\cdot\\mathbf{u}}</span> ⟩<i>=</i><span class=\"fl-inline\">e^{-\\langle(\\mathbf q\\cdot\\mathbf u)^2\\rangle/2}</span>, so coherent intensity gains its squared magnitude.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (c), 3 points:</b> 1 point for the correct Debye-Waller reasoning starting principle; 1 point for explicitly establishing this item-specific element-High transfer and large thermal motion suppress peaks most strongly and redistribute scattering diffusely.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (d), 3 points:</b> 1 point for the correct Debye-Waller reasoning starting principle; 1 point for explicitly establishing this item-specific element-Gaussian thermal displacement gives coherent intensity a factor such as <span class=\"fl-inline\">e^{-q^2\\langle u^2\\rangle}</span>, with directional generalization understood.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li></ul><h4>Acceptable alternatives</h4><p>A qualitative phase-averaging derivation is acceptable.</p><p>For Debye-Waller reasoning, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not say atoms cease scattering when Bragg intensity falls.</p><p>For FRQ-13, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-14": {
  "page": 57,
  "why": "<p><b>(a)</b> Products form direct and exchange assignments; indistinguishable assignments combine with statistics sign. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> <i>A=A<sub>ca</sub>A<sub>db</sub>± A<sub>da</sub>A<sub>cb</sub></i>. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> Probability contains self terms plus a positive or negative exchange cross term. Persistent particle names are not physical labels. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> Orthogonal internal origin records make direct and exchanged final states orthogonal, so their probabilities add and the exchange cross term disappears. For three identical particles the amplitude is a sum over all <i>3!</i> assignments: every permutation enters with plus sign for bosons and with its parity sign for fermions. Partial labels weight cross terms according to the corresponding internal-state overlaps rather than deleting all exchange at once. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Direct and exchange assignments starting principle; 1 point for explicitly establishing this item-specific element-Products form direct and exchange assignments; indistinguishable assignments combine with statistics sign.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (b), 3 points:</b> 1 point for the correct Direct and exchange assignments starting principle; 1 point for explicitly establishing this item-specific element-<i>A=A<sub>ca</sub>A<sub>db</sub>± A<sub>da</sub>A<sub>cb</sub></i>.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (c), 3 points:</b> 1 point for the correct Direct and exchange assignments starting principle; 1 point for explicitly establishing this item-specific element-Probability contains self terms plus a positive or negative exchange cross term.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (d), 3 points:</b> 1 point for the correct Direct and exchange assignments starting principle; 1 point for explicitly establishing this item-specific element-Orthogonal internal origin records make direct and exchanged final states orthogonal, so their probabilities add and the exchange cross term disappears.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li></ul><h4>Acceptable alternatives</h4><p>Swapped notation is acceptable if direct and exchange are clear.</p><p>For Direct and exchange assignments, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not add assignment probabilities for complete identical states.</p><p>For FRQ-14, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-15": {
  "page": 58,
  "why": "<p><b>(a)</b> The first column is <i>(1,i)/√(2)</i> and the second is <i>(i,1)/√(2)</i>. Each has norm one, while their inner product is <i>(i-i)/2=0</i>. Without the relative <i>i</i> phases the columns would not be orthogonal and the proposed balanced device would violate unitarity. Different phase conventions are possible, but they must preserve this orthogonality. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> The input is <i>a</i><sup>†</sup> <i>b</i><sup>†</sup><i>|0</i>⟩. Substitution gives</p><span class=\"fl-display\">\\begin{aligned}&amp;\\frac12 (c^\\dagger+i d^\\dagger)(i c^\\dagger+d^\\dagger)|0\\rangle\\\\&amp;=\\frac12 \\big[i(c^\\dagger)^2+c^\\dagger d^\\dagger\\\\&amp;\\qquad{}-d^\\dagger c^\\dagger+i(d^\\dagger)^2\\big]|0\\rangle.\\end{aligned}</span><p>Bosonic creation operators in different modes commute, so <i>c</i><sup>†</sup> <i>d</i><sup>†</sup><i>=d</i><sup>†</sup> <i>c</i><sup>†</sup> and the coincidence terms cancel. Since <i>(c</i><sup>†</sup><i>)<sup>2</sup>|0</i>⟩<i>=√(2)|2,0</i>⟩, the normalized output is <i>i(|2,0</i>⟩<i>+|0,2</i>⟩<i>)/√(2)</i>. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> The coefficient of <i>|1,1</i>⟩ is zero, so the coincidence probability is zero. Each bunched output has probability one half, and the exhaustive probabilities sum to one. Nothing in the derivation invokes a force between particles: the cancellation is between the reflected-transmitted and transmitted-reflected assignments for one complete coincidence event. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> With orthogonal labels <i>α</i> and <i>β</i>, the apparent cross terms create <i>c<sub>α</sub></i><sup>†</sup> <i>d<sub>β</sub></i><sup>†</sup><i>|0</i>⟩ and <i>d<sub>α</sub></i><sup>†</sup> <i>c<sub>β</sub></i><sup>†</sup><i>|0</i>⟩. They are orthogonal complete states and cannot cancel when labels are ignored; their probabilities add to one half. For pure internal states with overlap <i>s</i>, the ideal coincidence probability is <i>P<sub>coin</sub>=(1-|s|<sup>2</sup>)/2</i>. It interpolates from zero for identical internal states to one half for orthogonal labels. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Hong-Ou-Mandel cancellation from a unitary mixer starting principle; 1 point for explicitly establishing this item-specific element-The first column is <i>(1,i)/√(2)</i> and the second is <i>(i,1)/√(2)</i>.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (b), 3 points:</b> 1 point for the correct Hong-Ou-Mandel cancellation from a unitary mixer starting principle; 1 point for explicitly establishing this item-specific element-The input is <i>a</i><sup>†</sup> <i>b</i><sup>†</sup><i>|0</i>⟩.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (c), 3 points:</b> 1 point for the correct Hong-Ou-Mandel cancellation from a unitary mixer starting principle; 1 point for explicitly establishing this item-specific element-The coefficient of <i>|1,1</i>⟩ is zero, so the coincidence probability is zero.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (d), 3 points:</b> 1 point for the correct Hong-Ou-Mandel cancellation from a unitary mixer starting principle; 1 point for explicitly establishing this item-specific element-With orthogonal labels <i>α</i> and <i>β</i>, the apparent cross terms create <i>c<sub>α</sub></i><sup>†</sup> <i>d<sub>β</sub></i><sup>†</sup><i>|0</i>⟩ and <i>d<sub>α</sub></i><sup>†</sup> <i>c<sub>β</sub></i><sup>†</sup><i>|0</i>⟩.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li></ul><h4>Acceptable alternatives</h4><p>Any balanced two-by-two unitary convention earns full credit if the operator algebra, normalization, and physical probabilities are internally consistent.</p><p>For Hong-Ou-Mandel cancellation from a unitary mixer, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not omit the reflection phase, treat commuting bosonic cross terms as anticommuting, forget the square-root normalization of two-boson Fock states, or call cancellation an attractive force.</p><p>For FRQ-15, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-16": {
  "page": 60,
  "why": "<p><b>(a)</b> Apply the antisymmetrizer to the product: <i>|Ψ<sub>-</sub></i>⟩<i>=(|u</i>⟩<i><sub>1</sub>|u</i>⟩<i><sub>2</sub>-|u</i>⟩<i><sub>1</sub>|u</i>⟩<i><sub>2</sub>)/√(2)=0</i>. The prefactor is the usual two-state antisymmetrizer coefficient, but the resulting zero vector cannot be normalized; therefore no physical two-fermion state with duplicate complete spin-orbitals exists. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> <i>|u</i>⟩<i>|u</i>⟩<i>-|u</i>⟩<i>|u</i>⟩<i>=0</i>. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> The state has zero norm and is forbidden; exclusion concerns the complete state, including spin. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> Two fermions may occupy the same spatial orbital when their spin states are orthogonal, because the complete spin-orbitals differ. The normalized two-electron state is the antisymmetrized product of spatial-orbital-plus-spin labels; equivalently, a symmetric shared spatial factor is paired with the antisymmetric spin singlet. This permits the familiar two-electron closed shell while still forbidding duplicate complete one-particle states. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for applying the two-particle antisymmetrizer; 1 point for writing the two identical product terms with their minus sign; 1 point for obtaining the zero vector and explaining that it cannot be normalized.</li><li><b>Part (b), 3 points:</b> 1 point for the correct Fermion exclusion starting principle; 1 point for explicitly establishing this item-specific element-<i>|u</i>⟩<i>|u</i>⟩<i>-|u</i>⟩<i>|u</i>⟩<i>=0</i>.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (c), 3 points:</b> 1 point for the correct Fermion exclusion starting principle; 1 point for explicitly establishing this item-specific element-The state has zero norm and is forbidden; exclusion concerns the complete state, including spin.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (d), 3 points:</b> 1 point for the correct Fermion exclusion starting principle; 1 point for explicitly establishing this item-specific element-Two fermions may occupy the same spatial orbital when their spin states are orthogonal, because the complete spin-orbitals differ.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li></ul><h4>Acceptable alternatives</h4><p>A Slater determinant argument without using a determinant command is acceptable in prose.</p><p>For Fermion exclusion, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not say fermions can never share position space.</p><p>For FRQ-16, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-17": {
  "page": 61,
  "why": "<p><b>(a)</b> Internal-state overlap multiplies the exchange coherence between assignments. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> Let <i>D</i> and <i>X</i> be the direct and exchange spatial assignment amplitudes. Their internal final states are <i>|α</i>⟩<i><sub>c</sub>|β</i>⟩<i><sub>d</sub></i> and <i>|β</i>⟩<i><sub>c</sub>|α</i>⟩<i><sub>d</sub></i>. The inner product between those records is ⟨<i>α|β</i>⟩<i><sub>c</sub></i>⟨<i>β|α</i>⟩<i><sub>d</sub>=|s|<sup>2</sup></i>. Tracing over the internal states therefore gives <i>P=|D|<sup>2</sup>+|X|<sup>2</sup>±2|s|<sup>2</sup>Re(DX<sup>*</sup>)</i>, with plus for bosons and minus for the corresponding antisymmetric fermion sector. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> <i>|s|=1</i> gives maximal exchange, while <i>|s|=0</i> gives distinguishable statistics. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> For mixed internal states <i>ρ<sub>1</sub>,ρ<sub>2</sub></i>, the pure-state factor <i>|</i>⟨<i>α|β</i>⟩<i>|<sup>2</sup></i> is replaced in the ideal exchange term by the Hilbert-Schmidt overlap <i>Tr(ρ<sub>1</sub>ρ<sub>2</sub>)</i>. A calibrated bunching or antibunching visibility can therefore infer this overlap, though it need not determine the full density matrices. Mode mismatch and detector effects must be constrained separately before assigning the entire contrast loss to internal mixedness. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Partial internal distinguishability starting principle; 1 point for explicitly establishing this item-specific element-Internal-state overlap multiplies the exchange coherence between assignments.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (b), 3 points:</b> 1 point for defining direct and exchange spatial amplitudes and their internal records; 1 point for deriving the record overlap <i>|s|<sup>2</sup></i>; 1 point for <i>P=|D|<sup>2</sup>+|X|<sup>2</sup>±2|s|<sup>2</sup>Re(DX<sup>*</sup>)</i> with the statistics sign.</li><li><b>Part (c), 3 points:</b> 1 point for the correct Partial internal distinguishability starting principle; 1 point for explicitly establishing this item-specific element-<i>|s|=1</i> gives maximal exchange, while <i>|s|=0</i> gives distinguishable statistics.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (d), 3 points:</b> 1 point for replacing the pure overlap by <i>Tr(ρ<sub>1</sub>ρ<sub>2</sub>)</i>; 1 point for connecting that overlap to calibrated bunching or antibunching visibility; 1 point for noting that mode mismatch and detector effects must be separated and full states are not inferred.</li></ul><h4>Acceptable alternatives</h4><p>An explicit tensor-product expansion is acceptable.</p><p>For Partial internal distinguishability, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not equate partial distinguishability with a classical probability of identity.</p><p>For FRQ-17, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-18": {
  "page": 63,
  "why": "<p><b>(a)</b> Performing the same exchange twice restores the original configuration in ordinary three-dimensional exchange topology. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> Consistency gives <i>η<sup>2</sup>=1</i>, hence <i>η=+1</i> or <i>-1</i>. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> The signs define bosonic symmetry and fermionic antisymmetry. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> In two dimensions exchanges belong to distinct braid classes, allowing phases beyond <i>±1</i>; that is outside the chapter's ordinary three-dimensional argument. A tightly bound composite of an even number of fermionic constituents has integer total spin and behaves bosonically at exchange scales that do not resolve its structure, whereas an odd number gives fermionic behavior. Internal excitations or resolved constituents mark the boundary of this effective classification. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Exchange twice starting principle; 1 point for explicitly establishing this item-specific element-Performing the same exchange twice restores the original configuration in ordinary three-dimensional exchange topology.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (b), 3 points:</b> 1 point for the correct Exchange twice starting principle; 1 point for explicitly establishing this item-specific element-Consistency gives <i>η<sup>2</sup>=1</i>, hence <i>η=+1</i> or <i>-1</i>.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (c), 3 points:</b> 1 point for the correct Exchange twice starting principle; 1 point for explicitly establishing this item-specific element-The signs define bosonic symmetry and fermionic antisymmetry.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (d), 3 points:</b> 1 point for explaining two-dimensional braid classes and phases beyond <i>±1</i>; 1 point for the even/odd constituent-fermion exchange rule for unresolved tightly bound composites; 1 point for naming resolved structure or internal excitation as the boundary of that effective classification.</li></ul><h4>Acceptable alternatives</h4><p>A permutation-group explanation is acceptable.</p><p>For Exchange twice, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not infer plus or minus from a force law.</p><p>For FRQ-18, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-19": {
  "page": 64,
  "why": "<p><b>(a)</b> Exchange interference depends on indistinguishable complete assignments, not spatial collision. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> The total amplitude is the statistics-signed sum of the two assignment products even if arms never overlap locally, provided records cannot identify origins. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> Coincidence probabilities can show exchange effects generated at final mixing and detection. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> Orthogonal source labels make the direct and exchanged complete states distinguishable, so the unsorted coincidence probability is the sum of their absolute squares. Measuring the labels later in a superposition basis may sort joint data into conditional subsets with opposite exchange-sensitive cross terms. Those conditional terms cancel when all label outcomes are recombined, so neither delayed choice nor sorting restores interference in the already fixed unsorted marginal. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Exchange without collision starting principle; 1 point for explicitly establishing this item-specific element-Exchange interference depends on indistinguishable complete assignments, not spatial collision.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (b), 3 points:</b> 1 point for the correct Exchange without collision starting principle; 1 point for explicitly establishing this item-specific element-The total amplitude is the statistics-signed sum of the two assignment products even if arms never overlap locally, provided records cannot identify origins.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (c), 3 points:</b> 1 point for the correct Exchange without collision starting principle; 1 point for explicitly establishing this item-specific element-Coincidence probabilities can show exchange effects generated at final mixing and detection.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (d), 3 points:</b> 1 point for the unsorted probability sum with orthogonal source labels; 1 point for conditional superposition-basis subsets with opposite exchange cross terms; 1 point for proving cancellation on recombination and rejecting retroactive change of the unsorted marginal.</li></ul><h4>Acceptable alternatives</h4><p>A spacetime-path diagram is acceptable.</p><p>For Exchange without collision, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not introduce a fictitious exchange force.</p><p>For FRQ-19, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-20": {
  "page": 65,
  "why": "<p><b>(a)</b> The complete state includes marker records; their overlaps decide cross terms. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> <i>P(f)=Σ<sub>j,k</sub>A<sub>j</sub>A<sub>k</sub><sup>*</sup></i>⟨ <i>D<sub>k</sub>|D<sub>j</sub></i>⟩, where <i>A<sub>j</sub></i> is the chain amplitude. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> Identical records recover coherent sum; orthogonal records give <i>Σ<sub>j</sub>|A<sub>j</sub>|<sup>2</sup></i>. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> Projection of the marker onto a superposition basis produces conditional system amplitudes, so complementary subsets can display interference even when the unsorted marginal does not. Completeness of the marker basis guarantees that summing those conditional joint probabilities reproduces the original overlap-weighted marginal. For two balanced alternatives the residual unsorted visibility is <i>|</i>⟨ <i>D<sub>1</sub>|D<sub>2</sub></i>⟩<i>|</i>; conditional contrasts depend on the chosen projection and their weighted cross terms cancel appropriately in the full sum. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Recorded versus unrecorded alternative starting principle; 1 point for explicitly establishing this item-specific element-The complete state includes marker records; their overlaps decide cross terms.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (b), 3 points:</b> 1 point for the correct Recorded versus unrecorded alternative starting principle; 1 point for explicitly establishing this item-specific element-<i>P(f)=Σ<sub>j,k</sub>A<sub>j</sub>A<sub>k</sub><sup>*</sup></i>⟨ <i>D<sub>k</sub>|D<sub>j</sub></i>⟩, where <i>A<sub>j</sub></i> is the chain amplitude.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (c), 3 points:</b> 1 point for the correct Recorded versus unrecorded alternative starting principle; 1 point for explicitly establishing this item-specific element-Identical records recover coherent sum; orthogonal records give <i>Σ<sub>j</sub>|A<sub>j</sub>|<sup>2</sup></i>.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (d), 3 points:</b> 1 point for conditional system amplitudes after marker projection; 1 point for using marker-basis completeness to recover the original unsorted marginal; 1 point for balanced residual visibility <i>|</i>⟨ <i>D<sub>1</sub>|D<sub>2</sub></i>⟩<i>|</i> and cancellation of weighted conditional cross terms.</li></ul><h4>Acceptable alternatives</h4><p>A reduced-density-matrix derivation is acceptable.</p><p>For Recorded versus unrecorded alternative, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not erase a physical record merely by ignoring its displayed value.</p><p>For FRQ-20, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 }
});
