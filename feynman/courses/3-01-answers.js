Feynman.add('3-01', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 3,
  "why": "<p>One run records a single detector outcome. Repeating the same preparation and measurement samples a distribution, with <span class=\"fl-inline\">N_a/N</span> approaching the predicted probability of outcome <span class=\"fl-inline\">a</span>. In a coherent experiment several amplitudes can contribute to that one outcome, so their relative phase can shape the histogram. A single spot does not reveal which route was used.</p>",
  "other": {
   "A": "<p>A larger probability means a larger expected fraction of hits over many runs. Other outcomes can still occur.</p>",
   "C": "<p>A fractional histogram height describes the frequency over trials. It does not split a single recorded event.</p>",
   "D": "<p>The location of an impact and the history leading to it are different questions. Interference can affect the former without leaving a record of the latter.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 4,
  "why": "<p>Multiply each component by its complex conjugate. This gives a real nonnegative number and the squared components sum to the norm squared of the state.</p><span class=\"fl-display\">P(a)=\\psi_a^*\\psi_a,\\qquad \\sum_aP(a)=1.</span><p>For <span class=\"fl-inline\">\\psi=(1,i)/\\sqrt2</span>, the two probabilities are <span class=\"fl-inline\">1/2</span> each even though the second amplitude is imaginary.</p>",
  "other": {
   "B": "<p>An amplitude can be negative or imaginary. An event frequency cannot.</p>",
   "C": "<p>Squaring <span class=\"fl-inline\">i/\\sqrt2</span> gives <span class=\"fl-inline\">-1/2</span>. The conjugate in the absolute square prevents this.</p>",
   "D": "<p>For two components of magnitude <span class=\"fl-inline\">1/\\sqrt2</span>, the proposed probabilities sum to <span class=\"fl-inline\">\\sqrt2</span>.</p>"
  }
 },
 "MCQ-03": {
  "answer": "C",
  "page": 4,
  "why": "<p>Give paths to the same unmarked event complex amplitudes and retain their relative phase through the sum. If their contributions are <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">ae^{i\\delta}</span>, then</p><span class=\"fl-display\">|a+ae^{i\\delta}|^2=2|a|^2(1+\\cos\\delta).</span><p>This is nonnegative for every phase. The complete set of detector amplitudes must be normalized across all possible outcomes.</p>",
  "other": {
   "A": "<p>Frequencies are real numbers between zero and one. Complex phases enter the amplitude calculation.</p>",
   "B": "<p>Magnitudes alone cannot distinguish relative phases of zero and <span class=\"fl-inline\">\\pi</span>.</p>",
   "D": "<p>An ordinary complex square can be negative or imaginary, even when its input is a valid amplitude.</p>"
  }
 },
 "MCQ-04": {
  "answer": "A",
  "page": 5,
  "why": "<p>Each bullet produces one impact through one of the two routes. At a given bin, both populations can contribute counts. For <span class=\"fl-inline\">N</span> shots the expected count there is <span class=\"fl-inline\">N(w_1p_1+w_2p_2)</span> with <span class=\"fl-inline\">p_j</span> the bin probability conditional on route <span class=\"fl-inline\">j</span>. Strong overlap can merge two broad humps into one visible peak.</p>",
  "other": {
   "B": "<p>Each contribution is nonnegative. Overlap adds counts in the same bin.</p>",
   "C": "<p>Even a sum of two broad curves can be single-peaked if the centers are close.</p>",
   "D": "<p>The less frequent route still contributes its weighted share of impacts.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 6,
  "why": "<p>Multiply each conditional density by the chance of using its route. Integrating the resulting mixture is a direct normalization check.</p><span class=\"fl-display\">\\int P_{12}(x)\\,dx=w_1\\int q_1\\,dx+w_2\\int q_2\\,dx=w_1+w_2=1.</span><p>If the first opening is blocked and the second takes every shot, this reduces to <span class=\"fl-inline\">q_2</span>.</p>",
  "other": {
   "A": "<p>Integrating this sum gives two. Each conditional distribution has already been normalized to one.</p>",
   "B": "<p>The average is normalized, but it assumes equal route fractions for distinct curves.</p>",
   "D": "<p>The product even has the wrong units for a one-dimensional density. The routes describe mutually exclusive classes of bullets.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 7,
  "why": "<p>Let <span class=\"fl-inline\">B</span> denote an impact in the chosen bin and <span class=\"fl-inline\">S_j</span> passage through opening <span class=\"fl-inline\">j</span>. The events <span class=\"fl-inline\">B\\cap S_1</span> and <span class=\"fl-inline\">B\\cap S_2</span> are disjoint and together exhaust <span class=\"fl-inline\">B</span>. Therefore</p><span class=\"fl-display\">P(B)=P(B\\cap S_1)+P(B\\cap S_2).</span><p>For example, if 15 and 25 of 200 shots reach that bin by the two routes, the observed fraction is <span class=\"fl-inline\">40/200=0.20</span>.</p>",
  "other": {
   "A": "<p>A product would suggest a joint occurrence. A single bullet cannot take both routes in this model.</p>",
   "C": "<p>The conditional probabilities refer to different subpopulations. Each needs the fraction of bullets using that opening.</p>",
   "D": "<p>Spatial overlap does not double-count any one bullet. The two route labels remain disjoint.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 8,
  "why": "<p>The sensor responds to the squared magnitude of the total field. In common units let <span class=\"fl-inline\">h_1=1</span> and <span class=\"fl-inline\">h_2=-0.6</span>. The first route alone gives intensity one, while both give <span class=\"fl-inline\">|1-0.6|^2=0.16</span>. Opposing phases reduce the local signal. Energy can still flow into regions of constructive interference.</p>",
  "other": {
   "B": "<p>The second route carries a positive intensity <span class=\"fl-inline\">|-0.6|^2=0.36</span> on its own.</p>",
   "C": "<p>Adding two positive numbers cannot reduce the first one. The fields interfere before the intensity is formed.</p>",
   "D": "<p>Relative phase can change through path length alone with the same propagation speed.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 9,
  "why": "<p>Choose units in which <span class=\"fl-inline\">I_j=|h_j|^2</span>. Multiply the total field by its conjugate. The mixed products <span class=\"fl-inline\">h_1^*h_2</span> and <span class=\"fl-inline\">h_2^*h_1</span> are conjugate to each other, so their sum is real.</p><span class=\"fl-display\">I_{12}=I_1+I_2+2\\operatorname{Re}(h_1^*h_2).</span><p>For a relative phase of <span class=\"fl-inline\">\\pi/2</span> the cross term vanishes even though the fields are coherent.</p>",
  "other": {
   "A": "<p>This sum misses the relative phase and cannot predict coherent cancellation in general.</p>",
   "B": "<p>Adding magnitudes gives the constructive maximum for every phase.</p>",
   "C": "<p>Omitting the conjugate makes the term depend on the sum of phases. A common phase shift would then alter the intensity.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 9,
  "why": "<p>Take equal fields of magnitude <span class=\"fl-inline\">H</span>. Adding the two one-route intensities always gives <span class=\"fl-inline\">2H^2</span>. Adding the fields first gives</p><span class=\"fl-display\">|H+He^{i\\delta}|^2=4H^2\\cos^2(\\delta/2).</span><p>The minimum at <span class=\"fl-inline\">\\delta=\\pi</span> is zero, and the maximum at <span class=\"fl-inline\">\\delta=0</span> is <span class=\"fl-inline\">4H^2</span>. The relative phase had been lost during the premature squaring.</p>",
  "other": {
   "A": "<p>The product retains no relative phase and has units of intensity squared.</p>",
   "C": "<p>A common phase cannot reconstruct a missing relative phase. Intensities are real detector readings.</p>",
   "D": "<p>A single field with an averaged phase still has magnitude <span class=\"fl-inline\">H</span> and cannot give the required zero.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 10,
  "why": "<p>Separation in time rules out the need for collisions between different electrons in the apparatus. Each electron yields a localized hit. Repeating the preparation samples a screen probability shaped by the coherent alternatives available to each electron. The varying relative phase accounts for the fringes.</p>",
  "other": {
   "B": "<p>The preparation explicitly removes the temporal overlap needed for these collisions.</p>",
   "C": "<p>The full spatial distribution appears after many detections. A single run supplies one recorded position.</p>",
   "D": "<p>Which alternatives can interfere depends on the route records and coherence, even when the apparatus contains only one electron.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 11,
  "why": "<p>The alternatives lead to the same screen event with no distinguishing record. Their amplitudes combine before the probability is calculated.</p><span class=\"fl-display\">P_{12}(x)=|\\phi_1(x)+\\phi_2(x)|^2.</span><p>If <span class=\"fl-inline\">\\phi_2=-\\phi_1</span> at one point, both paths separately give nonzero densities there yet the combined density vanishes. The source normalization must be consistent across the two contributions.</p>",
  "other": {
   "A": "<p>This applies when the cross term is absent, for example because the routes carry orthogonal records.</p>",
   "B": "<p>Products join successive stages of one route. These amplitudes describe alternative routes to the same point.</p>",
   "D": "<p>Taking magnitudes discards the phase, and their sum is not a probability density.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 12,
  "why": "<p>Consistently normalized one-slit data give <span class=\"fl-inline\">P_j=|\\phi_j|^2</span>. They determine magnitudes but leave the relative phase <span class=\"fl-inline\">\\delta</span> unknown. For unchanged route amplitudes the missing term is</p><span class=\"fl-display\">P_{12}-P_1-P_2=2\\sqrt{P_1P_2}\\cos\\delta.</span><p>A phase model or an additional interference measurement is needed to predict it at each point.</p>",
  "other": {
   "A": "<p>A constant multiplier cannot create alternating maxima and minima from a smooth sum.</p>",
   "C": "<p>A product of probabilities cannot distinguish constructive and destructive phases at fixed magnitudes.</p>",
   "D": "<p>A simple difference can be negative. It also vanishes at equal one-slit probabilities even when the phases reinforce.</p>"
  }
 },
 "MCQ-13": {
  "answer": "C",
  "page": 13,
  "why": "<p>At fixed nonzero magnitudes <span class=\"fl-inline\">a_1,a_2</span>, varying the relative angle changes the count density between <span class=\"fl-inline\">(a_1-a_2)^2</span> and <span class=\"fl-inline\">(a_1+a_2)^2</span>. Their difference divided by their sum gives the ideal visibility,</p><span class=\"fl-display\">\\mathcal V=\\frac{2a_1a_2}{a_1^2+a_2^2}.</span><p>The ratio of the magnitudes sets this contrast. Sweeping the relative phase selects a point between the extremes.</p>",
  "other": {
   "A": "<p>Rotating the two phasors together preserves the length of their sum.</p>",
   "B": "<p>A maximum requires alignment of the phasors, which depends on their relative angle.</p>",
   "D": "<p>The magnitude sum sets the largest possible resultant, leaving the minimum unspecified.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 13,
  "why": "<p>Factor out the common phase <span class=\"fl-inline\">e^{i\\theta_1}</span>. Its absolute square is one, leaving <span class=\"fl-inline\">|a_1+a_2e^{i\\delta}|^2</span> with <span class=\"fl-inline\">\\delta=\\theta_2-\\theta_1</span>. Expanding gives</p><span class=\"fl-display\">P=a_1^2+a_2^2+2a_1a_2\\cos\\delta.</span><p>For equal magnitudes opposite phases give zero and aligned phases give four times the one-path value.</p>",
  "other": {
   "B": "<p>A common phase shift would change the phase sum and make the result depend on an arbitrary choice of reference.</p>",
   "C": "<p>At zero relative angle the paths reinforce maximally. A sine term would be zero there.</p>",
   "D": "<p>Both conjugate cross products contribute. Omitting the factor of two prevents complete cancellation for equal opposite phasors.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 14,
  "why": "<p>Multiplication by the conjugate gives the cross term <span class=\"fl-inline\">\\phi_1^*\\phi_2+\\phi_2^*\\phi_1=2a_1a_2\\cos\\delta</span>. For a magnitude ratio <span class=\"fl-inline\">2:1</span>, the maximum and minimum densities are proportional to <span class=\"fl-inline\">9</span> and <span class=\"fl-inline\">1</span>. The visibility is <span class=\"fl-inline\">(9-1)/(9+1)=0.8</span>.</p>",
  "other": {
   "B": "<p>This gives the background density without the cross term.</p>",
   "C": "<p>The ratio contains relative phase but gives no total detector density and is undefined if the second path is closed.</p>",
   "D": "<p>A common phase rotation can change the real part. Probability is invariant under that rotation.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 15,
  "why": "<p>The interference term in the electron distribution is proportional to the overlap between the two outgoing photon states. Orthogonality makes that overlap zero. For the unsorted electron counts,</p><span class=\"fl-display\">P(x)=|\\phi_1(x)|^2+|\\phi_2(x)|^2.</span><p>Correlations with the photon remain in the joint state, even when the electron histogram alone shows no fringes.</p>",
  "other": {
   "A": "<p>Full interference would require indistinguishable photon records for the two routes up to a phase.</p>",
   "B": "<p>A sign reversal could follow a relative phase of <span class=\"fl-inline\">\\pi</span>. Orthogonal records suppress the term instead.</p>",
   "C": "<p>The photon state labels which path an electron took. It is not an extra route to the electron detector.</p>"
  }
 },
 "MCQ-17": {
  "answer": "B",
  "page": 16,
  "why": "<p>At a fixed electron position, the remaining record state is <span class=\"fl-inline\">\\phi_1|D_1\\rangle+\\phi_2|D_2\\rangle</span>. Its norm squared gives the electron density. With <span class=\"fl-inline\">S=|\\phi_1|^2+|\\phi_2|^2</span> and <span class=\"fl-inline\">s=\\langle D_1|D_2\\rangle</span> this becomes</p><span class=\"fl-display\">P(x)=S+2\\operatorname{Re}(\\phi_1^*\\phi_2s).</span><p>The magnitude of <span class=\"fl-inline\">s</span> reduces the fringe contrast, while its phase can shift the fringes.</p>",
  "other": {
   "A": "<p>With orthogonal records this would remove all hits. Only the interference term disappears.</p>",
   "C": "<p>The mixed terms are linear in the complex overlap and can be negative. Taking magnitudes loses their phase.</p>",
   "D": "<p>This is the special case <span class=\"fl-inline\">s=1</span> and overlooks distinguishable records.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 17,
  "why": "<p>Sum over all possible record outcomes. In an orthonormal record basis <span class=\"fl-inline\">|r\\rangle</span> the two-route cross term contains</p><span class=\"fl-display\">\\sum_r\\langle D_1|r\\rangle\\langle r|D_2\\rangle=\\langle D_1|D_2\\rangle=0.</span><p>Leaving the display unread performs this unsorted sum. Selecting a subset of records would define a different measurement.</p>",
  "other": {
   "B": "<p>Reading a display does not set the overlap. The physical interaction has already produced the two orthogonal states.</p>",
   "C": "<p>The squared norm already yields a probability. Squaring probabilities again gives a different prediction.</p>",
   "D": "<p>Removing the coupling changes the experiment. Ignoring a record after it is formed leaves the coupling in place.</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 17,
  "why": "<p>With coherent routes and no record, the probability is <span class=\"fl-inline\">|a+b|^2</span>. Orthogonal records remove the cross term from the unsorted result, leaving <span class=\"fl-inline\">|a|^2+|b|^2</span>. For route amplitudes <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">-1/2</span>, these predictions are zero and <span class=\"fl-inline\">1/2</span>, respectively.</p>",
  "other": {
   "A": "<p>With no distinguishing record the interference term survives and can cancel the separate contributions.</p>",
   "B": "<p>The two final states include the apparatus records. Orthogonal states cannot be treated as the same final state.</p>",
   "D": "<p>Multiplication would describe a joint requirement. The recorded routes are alternatives.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 18,
  "why": "<p>Insert a complete intermediate basis. Following one chain from <span class=\"fl-inline\">i</span> to <span class=\"fl-inline\">j</span> and then <span class=\"fl-inline\">j</span> to <span class=\"fl-inline\">f</span> multiplies the two transition amplitudes. Sum these products for the same final event.</p><span class=\"fl-display\">A_f=\\sum_j A(f\\leftarrow j)A(j\\leftarrow i),\\qquad P(f)=|A_f|^2.</span><p>Squaring the whole sum retains interference between different chains.</p>",
  "other": {
   "B": "<p>This would be appropriate for distinguishable intermediate records. It omits interference between unrecorded alternatives.</p>",
   "C": "<p>The two factors are successive transitions along each route. Both must occur for that chain to contribute.</p>",
   "D": "<p>Separate sums would connect the first stage ending at one state to a second stage beginning at another.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 19,
  "why": "<p>Pair the amplitudes with matching intermediate labels first. In this example the two chain contributions are <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">i/2</span>, so the total is <span class=\"fl-inline\">(1+i)/2</span>. Multiplying by the conjugate gives</p><span class=\"fl-display\">P=\\frac{(1+i)(1-i)}4=\\frac12.</span><p>The quarter-cycle phase difference makes the cross term zero in this particular case.</p>",
  "other": {
   "B": "<p>Adding magnitudes assumes aligned contributions. These two differ in phase by <span class=\"fl-inline\">\\pi/2</span>.</p>",
   "C": "<p>The experiment does not require transit through both complete chains in succession.</p>",
   "D": "<p>The ordinary square of a complex number need not be real. A probability requires the absolute square.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 20,
  "why": "<p>For a uniformly illuminated slit of width <span class=\"fl-inline\">a</span>, the first diffraction minimum satisfies <span class=\"fl-inline\">a\\sin\\theta=\\lambda</span>. At fixed incident momentum, <span class=\"fl-inline\">\\lambda=h/p</span> stays fixed. Halving <span class=\"fl-inline\">a</span> doubles <span class=\"fl-inline\">\\sin\\theta</span> for that minimum while it exists. The narrower aperture prepares a broader range of transverse momenta.</p>",
  "other": {
   "A": "<p>A changed mean forward momentum is unnecessary. Diffraction follows from the transverse aperture at fixed wavelength.</p>",
   "B": "<p>Compressing the transverse wave profile broadens its Fourier spectrum.</p>",
   "D": "<p>The aperture already changes the prepared state. No later position measurement is required to form the diffraction pattern.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 21,
  "why": "<p>The standard-deviation bound is <span class=\"fl-inline\">\\Delta A\\,\\Delta B\\ge|\\langle[A,B]\\rangle|/2</span>. Insert <span class=\"fl-inline\">[x,p_x]=i\\hbar</span> to get</p><span class=\"fl-display\">\\Delta x\\,\\Delta p_x\\ge\\frac{\\hbar}{2}.</span><p>A minimum-uncertainty Gaussian can attain equality. The bound concerns the spreads of outcomes over repeated preparations.</p>",
  "other": {
   "A": "<p>The commutator contains <span class=\"fl-inline\">\\hbar=h/(2\\pi)</span> and the uncertainty inequality introduces a further factor of one half.</p>",
   "B": "<p>A minimum-uncertainty Gaussian has half this product. This proposed bound is too strong.</p>",
   "D": "<p>Positivity alone misses the nonzero bound imposed by the canonical commutator.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 22,
  "why": "<p>A single wave number has constant magnitude throughout space. Confinement requires many components to cancel outside a short region. For a normalized compression <span class=\"fl-inline\">\\psi_s(x)=\\sqrt{s}\\,\\psi(sx)</span> with <span class=\"fl-inline\">s&gt;1</span>, the Fourier transform becomes</p><span class=\"fl-display\">\\widetilde\\psi_s(k)=s^{-1/2}\\widetilde\\psi(k/s).</span><p>The spatial width shrinks by <span class=\"fl-inline\">s</span> and the wave-number width grows by <span class=\"fl-inline\">s</span>. This is a property of the prepared state.</p>",
  "other": {
   "B": "<p>A common phase leaves the magnitude of a plane wave constant everywhere.</p>",
   "C": "<p>The Fourier relation uses only the initial state and predicts its momentum statistics before any later measurement.</p>",
   "D": "<p>Multiplying by <span class=\"fl-inline\">e^{ik_0x}</span> moves the mean wave number without changing the spatial probability density.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 22,
  "why": "<p>A classical mixture with known route fractions has <span class=\"fl-inline\">P=w_1q_1+w_2q_2</span>. It cannot vanish where both weighted contributions are positive. Coherent electron amplitudes can cancel there. Compare the patterns at the same incident flux and check that opening the second slit has not changed the individual transmission profiles.</p>",
  "other": {
   "A": "<p>Individual classical bullets also make localized impacts.</p>",
   "B": "<p>Sampling uncertainty occurs in both classical and quantum histograms.</p>",
   "C": "<p>Both models require an open route for transmission in this setup.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 23,
  "why": "<p>The probability rule specifies how to use amplitudes once they have been calculated. It does not determine which final states are possible or how amplitudes evolve. If particle creation is appreciable, the model must allow different particle numbers and use relativistic dynamics. One still calculates probabilities for the complete final detector outcomes.</p>",
  "other": {
   "A": "<p>A model with a fixed number of particles cannot describe production of additional particles.</p>",
   "B": "<p>Opening a new channel does not give its transition amplitude the same size as the old ones.</p>",
   "D": "<p>High energy alone does not eliminate coherent alternatives or interference.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 24,
  "why": "<p>For any measurement vector <span class=\"fl-inline\">|a\\rangle</span> the transformed amplitude is <span class=\"fl-inline\">e^{i\\chi}\\langle a|\\psi\\rangle</span>. Its absolute square is</p><span class=\"fl-display\">|e^{i\\chi}\\langle a|\\psi\\rangle|^2=|\\langle a|\\psi\\rangle|^2.</span><p>Every bin retains its probability. Changing one branch alone could alter a relative phase and move the fringes.</p>",
  "other": {
   "B": "<p>Complex conjugation supplies <span class=\"fl-inline\">e^{-i\\chi}</span> in the probability, cancelling the first factor.</p>",
   "C": "<p>A common rotation leaves the angle between the contributing amplitudes unchanged.</p>",
   "D": "<p>The multiplier has magnitude one for every real <span class=\"fl-inline\">\\chi</span>.</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 25,
  "why": "<p>For an ideal two-channel spin filter along axis <span class=\"fl-inline\">\\mathbf n</span>, expand the prepared state in the two eigenstates of that filter. The probabilities are</p><span class=\"fl-display\">P_\\pm=|\\langle\\pm_{\\mathbf n}|\\psi\\rangle|^2,\\qquad P_++P_-=1.</span><p>Rotating the filter changes the projections. The absolute-square rule and normalization apply for each orientation.</p>",
  "other": {
   "A": "<p>A spot identifies the channel of the selected filter. A different orientation can yield different probabilities.</p>",
   "B": "<p>Different filter orientations define different measurements. Their outcomes do not form one set of mutually exclusive channels.</p>",
   "D": "<p>The amplitude predicts event probabilities and can be complex. It is not a material density.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 25,
  "why": "<p>The partition by actual route is still valid because each bullet uses exactly one opening. What changed is the conditional distribution for route one, and possibly the route fractions. With primes denoting measurements on the changed apparatus, use</p><span class=\"fl-display\">P'_{12}(x)=w'_1q'_1(x)+w'_2q'_2(x).</span><p>A mismatch with the old curves alone does not establish interference.</p>",
  "other": {
   "A": "<p>Exclusivity determines how the populations combine. It does not protect their shape from a changed aperture.</p>",
   "B": "<p>Different geometry already accounts for a changed single-route curve without introducing coherent amplitudes.</p>",
   "D": "<p>Fixed weights cannot in general correct a change in the shape of a conditional density.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 26,
  "why": "<p>Before blocking, the route-one contribution integrates to <span class=\"fl-inline\">w_1</span> across all detected bullets. Conditional on transmission through the first slit its density is <span class=\"fl-inline\">(w_1q_1)/w_1=q_1</span>. For example, if <span class=\"fl-inline\">w_1=0.4</span>, normalizing that contribution alone multiplies it by <span class=\"fl-inline\">2.5</span>.</p>",
  "other": {
   "A": "<p>The old integral is only the former fraction <span class=\"fl-inline\">w_1</span>, not the total probability of the new sample.</p>",
   "B": "<p>A blocked route has zero weight among transmitted shots.</p>",
   "C": "<p>The function <span class=\"fl-inline\">q_1</span> is already a density. Squaring it would change both its shape and units.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 27,
  "why": "<p>For unchanged classical routes the prediction in each bin is a calibrated nonnegative weighted sum. Compare it with the observed both-open data, allowing for counting uncertainty. A reproducible oscillating residual after controlling the aperture and source settings tests the missing phase-sensitive contribution.</p>",
  "other": {
   "A": "<p>Localization of individual events occurs in both experiments.</p>",
   "C": "<p>The two route populations can reach the same detector bins while remaining exclusive histories.</p>",
   "D": "<p>Classical mixture weights are real probabilities. Introducing a phase would change the control model.</p>"
  }
 },
 "MCQ-32": {
  "answer": "B",
  "page": 27,
  "why": "<p>For fixed route magnitudes, the interference term is proportional to <span class=\"fl-inline\">\\operatorname{Re}\\langle e^{i\\delta}\\rangle</span>. If a long exposure samples phases whose unit phasors nearly cancel, this average is small. The individual route intensities remain, so the time-averaged pattern approaches their sum.</p>",
  "other": {
   "A": "<p>The individual intensities are nonnegative and do not depend on the relative phase.</p>",
   "C": "<p>Full reinforcement everywhere would require aligned phasors throughout the measurement.</p>",
   "D": "<p>Visibility is the difference of two nonnegative extrema divided by their sum, so it cannot exceed one.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 28,
  "why": "<p>For equal route magnitudes <span class=\"fl-inline\">A</span>, the instantaneous intensity is <span class=\"fl-inline\">2A^2(1+\\cos\\delta)</span>. Average over uniformly distributed phase.</p><span class=\"fl-display\">\\langle I\\rangle=\\frac1{2\\pi}\\int_0^{2\\pi}2A^2(1+\\cos\\delta)\\,d\\delta=2A^2.</span><p>The same result comes from averaging the four phases <span class=\"fl-inline\">0,\\pi/2,\\pi,3\\pi/2</span>, which give <span class=\"fl-inline\">4A^2,2A^2,0,2A^2</span>.</p>",
  "other": {
   "A": "<p>Averaging the complex field first and then squaring can falsely predict zero. The sensor averages intensity.</p>",
   "B": "<p>The two paths each retain their own contribution after averaging.</p>",
   "C": "<p>This is the peak value for aligned phases. A uniform phase distribution also samples destructive interference.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 29,
  "why": "<p>The same identity <span class=\"fl-inline\">|a+b|^2=|a|^2+|b|^2+2\\operatorname{Re}(a^*b)</span> applies to both systems. For a classical wave the square can represent intensity. For electrons the normalized result gives a probability per detector bin, estimated by counting localized events.</p>",
  "other": {
   "A": "<p>The distribution is built from many detected electrons. Individual events need not deposit charge in all bins.</p>",
   "B": "<p>A localized final event can receive contributions from indistinguishable routes.</p>",
   "C": "<p>Probabilities have already lost the relative phase that creates the interference term.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 29,
  "why": "<p>A random shift <span class=\"fl-inline\">\\xi</span> changes the relative phase to <span class=\"fl-inline\">\\delta+\\xi</span>. Averaging independent trials multiplies the fringe amplitude by <span class=\"fl-inline\">|\\langle e^{i\\xi}\\rangle|</span>. Equal sampling of shifts <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">\\pi</span> gives zero contrast. Smaller phase fluctuations typically give partial loss even with a single electron in flight.</p>",
  "other": {
   "A": "<p>The average of unit phasors has magnitude at most one. Combining misaligned patterns cannot increase ideal contrast.</p>",
   "B": "<p>A phase change can redistribute clicks between bins while leaving the total event rate unchanged.</p>",
   "D": "<p>The shifts can vary from trial to trial even when only one electron is present.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 30,
  "why": "<p>For source rate <span class=\"fl-inline\">r</span> and fixed detection probability <span class=\"fl-inline\">P_j</span> per emitted electron, the expected bin rate is <span class=\"fl-inline\">rP_j</span>. Reducing <span class=\"fl-inline\">r</span> by a factor of 100 multiplies every bin rate by <span class=\"fl-inline\">0.01</span>. Normalizing by the total rate cancels that factor, so the ideal fringe spacing and visibility stay fixed.</p>",
  "other": {
   "A": "<p>Fringe positions depend on wavelength and geometry. The time between emissions does not set the wavelength.</p>",
   "B": "<p>The visibility ratio scales both its numerator and denominator by the same count factor.</p>",
   "C": "<p>Fewer counts make an observed pattern noisier. They do not force its expected shape to become uniform.</p>"
  }
 },
 "MCQ-37": {
  "answer": "B",
  "page": 31,
  "why": "<p>Let the original phase difference on the screen be <span class=\"fl-inline\">\\delta(x)=Kx</span>. A phase plate adding <span class=\"fl-inline\">\\alpha</span> to the second arm changes the maximum condition to</p><span class=\"fl-display\">Kx+\\alpha=2\\pi n,\\qquad \\Delta x=-\\alpha/K.</span><p>A shift of <span class=\"fl-inline\">\\pi</span> therefore interchanges maxima and minima. The magnitude in each arm can stay fixed.</p>",
  "other": {
   "A": "<p>The absolute squares of the individual amplitudes can remain unchanged throughout the shift.</p>",
   "C": "<p>A common phase cancels in the final absolute square. Only one arm was modified here.</p>",
   "D": "<p>A shift redistributes intensity across the screen and need not change the total rate.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 32,
  "why": "<p>The familiar estimate sets the path difference between slit centers to <span class=\"fl-inline\">dx/L</span>. In the near field, points <span class=\"fl-inline\">x'</span> across a finite aperture have different propagation distances <span class=\"fl-inline\">\\sqrt{L^2+(x-x')^2}</span>. Even the paraxial expansion retains a quadratic phase,</p><span class=\"fl-display\">kR\\simeq kL+\\frac{k(x-x')^2}{2L}.</span><p>Sum these complex contributions over the apertures before squaring. Dropping the <span class=\"fl-inline\">x'^2</span> term requires an additional far-field approximation.</p>",
  "other": {
   "A": "<p>The center-to-center spacing law assumes a far-field geometry near the axis.</p>",
   "B": "<p>Width and separation set different features of the pattern. Substituting one for the other omits propagation across each slit.</p>",
   "C": "<p>The phase differences between aperture points are precisely what the near-field calculation needs.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 32,
  "why": "<p>The de Broglie wavelength is <span class=\"fl-inline\">\\lambda=h/p</span>. At fixed slit separation <span class=\"fl-inline\">d</span> and screen distance <span class=\"fl-inline\">L</span>, compare the two far-field spacings.</p><span class=\"fl-display\">\\frac{\\Delta x'}{\\Delta x}=\\frac{hL/(2pd)}{hL/(pd)}=\\frac12.</span><p>For example, a spacing of <span class=\"fl-inline\">40\\,\\mu\\mathrm m</span> becomes <span class=\"fl-inline\">20\\,\\mu\\mathrm m</span>.</p>",
  "other": {
   "A": "<p>The spacing is proportional to wavelength. It does not scale as the square of momentum.</p>",
   "B": "<p>Doubling momentum halves the de Broglie wavelength.</p>",
   "C": "<p>The geometry is fixed, but the wavelength entering the phase difference has changed.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 33,
  "why": "<p>For equal path contributions <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">e^{i\\alpha}/2</span> to one output, the click probability is</p><span class=\"fl-display\">P=\\tfrac14|1+e^{i\\alpha}|^2=\\cos^2(\\alpha/2).</span><p>Increasing the phase from zero to <span class=\"fl-inline\">\\pi</span> switches this output from bright to dark. The response repeats after <span class=\"fl-inline\">2\\pi</span>, so a phase-sensitive device can convert a field change into a change of count rate.</p>",
  "other": {
   "B": "<p>The cosine squared stays between zero and one at all phase settings.</p>",
   "C": "<p>Applying the same phase to every route leaves all relative phases unchanged.</p>",
   "D": "<p>The single-arm intensities in the example both remain <span class=\"fl-inline\">1/4</span> as the combined signal changes.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 34,
  "why": "<p>The relevant overlap concerns <b>all</b> unobserved records. If route <span class=\"fl-inline\">j</span> leaves a product state <span class=\"fl-inline\">|D_j\\rangle|E_j\\rangle</span> of detector and environment, the interference term contains</p><span class=\"fl-display\">\\langle D_1|D_2\\rangle\\langle E_1|E_2\\rangle.</span><p>An unobserved recoil can suppress interference even on a trial without a detector click. A realistic model must distinguish efficiencies, noise and correlations in the selected sample.</p>",
  "other": {
   "B": "<p>A missed click can coexist with an environmental state that distinguishes the routes.</p>",
   "C": "<p>Efficiency describes which events are registered. Coherence depends on distinguishability of the complete states.</p>",
   "D": "<p>Unobserved environmental states still enter the joint-state norm.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 34,
  "why": "<p>For equal magnitudes <span class=\"fl-inline\">a</span> and overlap <span class=\"fl-inline\">s=\\langle D_1|D_2\\rangle</span>, a relative phase scan gives extrema <span class=\"fl-inline\">P_{\\max,\\min}=2a^2(1\\pm|s|)</span>. Thus</p><span class=\"fl-display\">\\mathcal V=\\frac{P_{\\max}-P_{\\min}}{P_{\\max}+P_{\\min}}=|s|.</span><p>Identical records give unit visibility, orthogonal records give zero, and <span class=\"fl-inline\">|s|=1/2</span> gives half contrast.</p>",
  "other": {
   "A": "<p>This reverses the limiting cases. Identical markers retain full coherence.</p>",
   "C": "<p>The cross term is linear in the overlap. At <span class=\"fl-inline\">r=1/2</span> a squared rule would predict only one quarter.</p>",
   "D": "<p>Orthogonal records can remove the entire cross term even with balanced path intensities.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 35,
  "why": "<p>For orthogonal route markers project onto <span class=\"fl-inline\">(|D_1\\rangle\\pm|D_2\\rangle)/\\sqrt2</span>. The joint densities for the two selected outcomes are</p><span class=\"fl-display\">P_\\pm(x)=\\tfrac12|\\phi_1(x)\\pm\\phi_2(x)|^2.</span><p>The cross terms have opposite signs. Their sum is <span class=\"fl-inline\">|\\phi_1|^2+|\\phi_2|^2</span>, so sorting reveals complementary fringes without changing the unsorted screen distribution.</p>",
  "other": {
   "A": "<p>The minus sign exchanges maxima and minima of the two selected patterns.</p>",
   "B": "<p>Sorting changes which joint events are compared. Summing over all outcomes returns the original screen counts.</p>",
   "C": "<p>A projected marker outcome can receive amplitudes from both routes, so the selected events can interfere.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 36,
  "why": "<p>The combination rules tell us how to use amplitudes, but they do not supply their values. For a prepared state <span class=\"fl-inline\">|i\\rangle</span>, evolution <span class=\"fl-inline\">U</span> and a projective detector outcome <span class=\"fl-inline\">|f\\rangle</span>, the prediction is</p><span class=\"fl-display\">P(f|i)=|\\langle f|U|i\\rangle|^2.</span><p>A model must specify the states, the dynamics for the duration of the experiment and what the detector measures, or supply equivalent calibrated transition amplitudes.</p>",
  "other": {
   "A": "<p>Two routes can produce enhancement or cancellation depending on their phases and magnitudes.</p>",
   "C": "<p>Normalization constrains the sum of probabilities, leaving the distribution among channels undetermined.</p>",
   "D": "<p>A global phase convention cancels from probabilities and cannot determine a matrix element.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 36,
  "why": "<p>For one chain with amplitude <span class=\"fl-inline\">a</span>, the event probability is <span class=\"fl-inline\">|a|^2</span>. Add a second coherent chain of the same magnitude and a relative phase of <span class=\"fl-inline\">\\pi</span>. The result changes to</p><span class=\"fl-display\">|a+ae^{i\\pi}|^2=|a-a|^2=0.</span><p>This cancellation concerns one output. The total probability over a complete set of outputs remains one.</p>",
  "other": {
   "A": "<p>This would be the sum for distinguishable alternatives.</p>",
   "B": "<p>A factor of four comes from equal amplitudes in phase, whereas these are opposite.</p>",
   "D": "<p>The quantities <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">-a</span> can be complex and are the supplied amplitudes.</p>"
  }
 },
 "MCQ-46": {
  "answer": "B",
  "page": 37,
  "why": "<p>For two Hadamard gates and input <span class=\"fl-inline\">|0\\rangle</span>, the paths back to <span class=\"fl-inline\">|0\\rangle</span> each contribute <span class=\"fl-inline\">1/2</span>. Those ending at <span class=\"fl-inline\">|1\\rangle</span> contribute <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">-1/2</span>. Thus <span class=\"fl-inline\">P(0)=|1/2+1/2|^2=1</span> and <span class=\"fl-inline\">P(1)=0</span>. The relative signs matter until readout.</p>",
  "other": {
   "A": "<p>That intermediate step would model an extra measurement or loss of coherence.</p>",
   "C": "<p>A chain requires each successive transition and therefore contributes a product. Alternatives to the same outcome supply the sum.</p>",
   "D": "<p>Mutually exclusive readout labels correspond to different final events. Calculate their probabilities separately.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 38,
  "why": "<p>A particle in an angular momentum eigenstate on a ring can have definite <span class=\"fl-inline\">L_z</span> and a uniform angular density. On any chosen interval of length <span class=\"fl-inline\">2\\pi</span> the angle has finite spread, yet <span class=\"fl-inline\">\\Delta L_z=0</span>. The periodic boundary and the cut in the angle coordinate matter when defining a commutator and its domain.</p>",
  "other": {
   "A": "<p>An angular momentum eigenstate has zero spread in angular momentum.</p>",
   "C": "<p>Angular momentum has the same units as action. Dimensional compatibility alone cannot establish an uncertainty inequality.</p>",
   "D": "<p>Angles differing by <span class=\"fl-inline\">2\\pi</span> label the same position. An interval representation introduces a cut that affects ordinary position statistics.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 39,
  "why": "<p>For an unchirped Gaussian <span class=\"fl-inline\">\\psi(x)\\propto e^{-x^2/(4s^2)}</span>, the density has standard deviation <span class=\"fl-inline\">s</span>. Fourier transformation gives a momentum standard deviation <span class=\"fl-inline\">\\hbar/(2s)</span>.</p><span class=\"fl-display\">\\Delta x\\,\\Delta p_x=s\\,\\frac{\\hbar}{2s}=\\frac{\\hbar}{2}.</span><p>The product has units of action. Halving <span class=\"fl-inline\">s</span> doubles the momentum width. A quadratic phase can broaden momentum without changing the position density.</p>",
  "other": {
   "A": "<p>Vanishing position and momentum spreads together would violate the bound.</p>",
   "B": "<p>Momentum times length has units of energy times time.</p>",
   "C": "<p>A spatially varying phase can change momentum statistics while preserving the position density.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 39,
  "why": "<p>For an electron localized on a scale <span class=\"fl-inline\">a</span>, estimate <span class=\"fl-inline\">p\\sim\\hbar/a</span>. Write <span class=\"fl-inline\">C=e^2/(4\\pi\\epsilon_0)</span>. The competing energies give</p><span class=\"fl-display\">E(a)\\sim\\frac{\\hbar^2}{2ma^2}-\\frac{C}{a}.</span><p>Differentiation gives a minimum near <span class=\"fl-inline\">a=\\hbar^2/(mC)</span>. The positive kinetic term dominates as <span class=\"fl-inline\">a\\to0</span>. The estimate fixes a scale and does not determine the full quantum state.</p>",
  "other": {
   "A": "<p>The momentum scale varies as <span class=\"fl-inline\">1/a</span>, and kinetic energy depends on its square.</p>",
   "B": "<p>Tighter position localization requires a broader momentum distribution.</p>",
   "C": "<p>The positive <span class=\"fl-inline\">1/a^2</span> term grows faster than <span class=\"fl-inline\">1/a</span> at short distances.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 40,
  "why": "<p>For fixed efficiency and geometry the expected count in a given bin is proportional to rate times exposure. A 100-fold rate reduction takes <span class=\"fl-inline\">10\\,000</span> expected counts down to <span class=\"fl-inline\">100</span> in the same time. With Poisson fluctuations the fractional uncertainty is <span class=\"fl-inline\">1/\\sqrt N</span>, so it rises from <span class=\"fl-inline\">1\\%</span> to <span class=\"fl-inline\">10\\%</span>. The normalized pattern remains unchanged on average.</p>",
  "other": {
   "A": "<p>Ten times longer gives only <span class=\"fl-inline\">1000</span> expected counts and about <span class=\"fl-inline\">3.2\\%</span> fractional uncertainty.</p>",
   "C": "<p>The unchanged ideal distribution does not keep the statistical uncertainty fixed when fewer events are recorded.</p>",
   "D": "<p>A shorter exposure lowers the absolute noise but increases its size relative to the recorded count.</p>"
  }
 },
 "FRQ-01": {
  "page": 41,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">J</span> for the route. Its probabilities are <span class=\"fl-inline\">P(J=1)=f</span> and <span class=\"fl-inline\">P(J=2)=1-f</span> with <span class=\"fl-inline\">0\\le f\\le1</span>. The conditional densities <span class=\"fl-inline\">q_j(x)=p(x\\mid J=j)</span> each integrate to one. A detected bullet in this model uses exactly one opening, so the route labels are mutually exclusive.</p><p><b>(b)</b> For a small screen bin <span class=\"fl-inline\">dx</span>, the two joint probabilities are <span class=\"fl-inline\">fq_1(x)\\,dx</span> and <span class=\"fl-inline\">(1-f)q_2(x)\\,dx</span>. Add them and divide by <span class=\"fl-inline\">dx</span>.</p><span class=\"fl-display\">P_{12}(x)=fq_1(x)+(1-f)q_2(x).</span><span class=\"fl-display\">\\int P_{12}\\,dx=f\\int q_1\\,dx+(1-f)\\int q_2\\,dx=1.</span><p><b>(c)</b> Both populations can reach the same bin. Counts add there without any phase term. With unchanged scattering, blocking slit 2 gives the normalized transmitted density <span class=\"fl-inline\">q_1</span>, whereas <span class=\"fl-inline\">fq_1</span> integrated to only <span class=\"fl-inline\">f</span> in the original run. Blocking slit 1 gives <span class=\"fl-inline\">q_2</span> in the same way.</p><p><b>(d)</b> The assumption that fails is the equality of a route’s impact law across apparatus settings. Tag the routes without disturbing the bullets while both openings are present. Estimate <span class=\"fl-inline\">f^{(12)}</span> from route counts and normalize the two sorted histograms separately. The repaired prediction is</p><span class=\"fl-display\">P_{12}=f^{(12)}q_1^{(12)}+(1-f^{(12)})q_2^{(12)}.</span><p>Compare each conditional curve with its own one-slit run, especially <span class=\"fl-inline\">q_1^{(12)}</span> with <span class=\"fl-inline\">q_1^{(1)}</span>. An independent unsorted run tests the recalibrated mixture.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for defining <i>q<sub>j</sub>(x)=p(x| J=j)</i> and <i>∫ q<sub>j</sub> dx=1</i>; 1 point for defining <i>f=P(J=1)</i> and <i>1-f=P(J=2)</i>; 1 point for identifying the two route labels as mutually exclusive classical alternatives.</li><li><b>Part (b), 3 points:</b> 1 point for <i>P<sub>12</sub>=fq<sub>1</sub>+(1-f)q<sub>2</sub></i>; 1 point for integrating both normalized conditional densities; 1 point for explicitly obtaining <i>f+(1-f)=1</i>.</li><li><b>Part (c), 3 points:</b> 1 point for allowing spatial overlap without a phase cross term; 1 point for recovering normalized <i>q<sub>1</sub></i> or <i>q<sub>2</sub></i> when the other slit is blocked; 1 point for distinguishing those curves from the subnormalized both-open contributions.</li><li><b>Part (d), 3 points:</b> 1 point for naming the failed context-independence assumption; 1 point for proposing route-tagged, both-open remeasurement of the conditional curves and route weights; 1 point for comparing with one-slit controls and writing the repaired weighted mixture.</li></ul><h4>Acceptable alternatives</h4><p>Discrete detector bins and the law of total probability are equivalent.</p><h4>Common errors</h4><p>Do not square probabilities or omit source fractions.</p>"
 },
 "FRQ-02": {
  "page": 42,
  "why": "<p><b>(a)</b> Add the fields at the same point. For <span class=\"fl-inline\">A\\ge0</span> and <span class=\"fl-inline\">\\delta=\\theta_2-\\theta_1</span>,</p><span class=\"fl-display\">h=Ae^{i\\theta_1}+Ae^{i\\theta_2}=Ae^{i\\theta_1}(1+e^{i\\delta}).</span><p>The common factor <span class=\"fl-inline\">e^{i\\theta_1}</span> has unit magnitude. Only the relative phase affects the intensity.</p><p><b>(b)</b> Choose units with <span class=\"fl-inline\">I=h^*h</span>. Multiplying out gives one diagonal term for each path and a conjugate pair of cross terms.</p><span class=\"fl-display\">\\begin{aligned}I&amp;=A^2(1+e^{-i\\delta})(1+e^{i\\delta})\\\\&amp;=A^2(2+e^{i\\delta}+e^{-i\\delta})\\\\&amp;=2A^2(1+\\cos\\delta)=4A^2\\cos^2(\\delta/2).\\end{aligned}</span><p><b>(c)</b> At <span class=\"fl-inline\">\\delta=0</span> modulo <span class=\"fl-inline\">2\\pi</span>, <span class=\"fl-inline\">I_{\\max}=4A^2</span>. This is four times the one-path value and twice the incoherent sum. At <span class=\"fl-inline\">\\delta=\\pi</span> modulo <span class=\"fl-inline\">2\\pi</span>, <span class=\"fl-inline\">I_{\\min}=0</span>, below both comparison values when <span class=\"fl-inline\">A&gt;0</span>. The negative interference term exactly cancels the two positive contributions.</p><p><b>(d)</b> Uniform phase averaging gives <span class=\"fl-inline\">\\langle\\cos\\delta\\rangle=0</span>, so <span class=\"fl-inline\">\\langle I\\rangle=2A^2</span>. For unequal magnitudes,</p><span class=\"fl-display\">I=a^2+b^2+2ab\\cos\\delta,\\qquad I_{\\max,\\min}=(a\\pm b)^2.</span><p>The average is <span class=\"fl-inline\">a^2+b^2</span>. The unmatched amplitude <span class=\"fl-inline\">|a-b|</span> prevents a fully dark minimum even with perfect coherence.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Add the two complex fields. Define their relative phase. Explain why the overall phase cancels.</li><li><b>Part (b), 3 points.</b> Use the complex conjugate. Exhibit both mixed exponentials. Reduce the pair to the cosine term.</li><li><b>Part (c), 3 points.</b> Locate and evaluate the maximum. Locate and evaluate the minimum. Compare both with <span class=\"fl-inline\">A^2</span> and <span class=\"fl-inline\">2A^2</span>.</li><li><b>Part (d), 3 points:</b> 1 point for ⟨ <i>I</i>⟩<i>=2A<sup>2</sup></i> under uniform phase; 1 point for deriving <i>I<sub>max</sub>=(a+b)<sup>2</sup></i> and <i>I<sub>min</sub>=(a-b)<sup>2</sup></i> for unequal magnitudes; 1 point for explaining that phase averaging leaves <i>a<sup>2</sup>+b<sup>2</sup></i> and imbalance limits contrast.</li></ul><h4>Acceptable alternatives</h4><p>A trigonometric or phasor derivation is acceptable.</p><h4>Common errors</h4><p>Do not interpret a negative cross term as negative total intensity.</p>"
 },
 "FRQ-03": {
  "page": 44,
  "why": "<p><b>(a)</b> Measure the distributions <span class=\"fl-inline\">P_1(x)</span> with only slit 1 open, <span class=\"fl-inline\">P_2(x)</span> with only slit 2 open and <span class=\"fl-inline\">P_{12}(x)</span> with both open. Compare counts per incident electron under the same illumination. If each transit ends before the next begins, electron–electron collisions in the apparatus cannot be needed to create the pattern.</p><p><b>(b)</b> For coherent unmarked routes with unchanged contributions <span class=\"fl-inline\">\\phi_j</span> and <span class=\"fl-inline\">P_j=|\\phi_j|^2</span>,</p><span class=\"fl-display\">\\begin{aligned}P_{12}&amp;=(\\phi_1^*+\\phi_2^*)(\\phi_1+\\phi_2)\\\\&amp;=P_1+P_2+2\\operatorname{Re}(\\phi_1^*\\phi_2).\\end{aligned}</span><p>The mixed term can have either sign. An exclusive classical mixture contains only the two weighted probabilities.</p><p><b>(c)</b> Each individual event makes a localized spot. Across many such events the both-open distribution develops alternating excesses and deficits relative to the calibrated sum. A nearly dark bin with appreciable counts in both one-slit controls is especially diagnostic.</p><p><b>(d)</b> With the spectrum, geometry and coherence fixed, a hundredfold flux reduction leaves the normalized distribution unchanged. At rate <span class=\"fl-inline\">r</span>, collecting <span class=\"fl-inline\">N</span> events takes about <span class=\"fl-inline\">N/r</span>, so the time for the same count grows by 100. Interleave short reference exposures and monitor a fringe position to detect vibration or slow drift during the longer run.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Name the three aperture settings. Specify consistent source normalization. Explain why isolated transits exclude collisions.</li><li><b>Part (b), 3 points.</b> Add the route amplitudes. Expand the squared magnitude. Identify the mixed term absent in the exclusive mixture.</li><li><b>Part (c), 3 points.</b> Identify localized single events. Describe the accumulated fringes. Compare a minimum or maximum with the calibrated sum.</li><li><b>Part (d), 3 points.</b> Keep the normalized pattern fixed. Give the factor of 100 for equal counts. Propose a control for drift over the longer run.</li></ul><h4>Acceptable alternatives</h4><p>A density-matrix pure-state account is acceptable.</p><h4>Common errors</h4><p>Do not infer a pre-existing slit trajectory from a final click.</p>"
 },
 "FRQ-04": {
  "page": 45,
  "why": "<p><b>(a)</b> The de Broglie wavelength is <span class=\"fl-inline\">\\lambda=h/p</span>. With coherent illumination in phase at the slits, maxima occur at path differences <span class=\"fl-inline\">m\\lambda</span>. Consecutive maxima therefore require a path difference change of <span class=\"fl-inline\">\\lambda</span>.</p><p><b>(b)</b> In the paraxial far field <span class=\"fl-inline\">\\Delta\\ell\\simeq d\\sin\\theta\\simeq dx/L</span>. Set <span class=\"fl-inline\">\\Delta\\ell=m\\lambda</span> and subtract the positions of consecutive maxima.</p><span class=\"fl-display\">x_m\\simeq\\frac{m\\lambda L}{d},\\qquad \\Delta x\\simeq\\frac{\\lambda L}{d}=\\frac{hL}{pd}.</span><p><b>(c)</b> Increasing <span class=\"fl-inline\">L</span> magnifies the spacing linearly. Increasing either <span class=\"fl-inline\">p</span> or <span class=\"fl-inline\">d</span> reduces it inversely. Equal fractional changes of <span class=\"fl-inline\">p</span> and <span class=\"fl-inline\">d</span> therefore have equal effects when varied separately. The ratio <span class=\"fl-inline\">h/p</span> has length units and <span class=\"fl-inline\">L/d</span> is dimensionless.</p><p><b>(d)</b> At momentum <span class=\"fl-inline\">2p</span>, the fine interference spacing becomes <span class=\"fl-inline\">hL/(2pd)</span>. For identical rectangular slits of width <span class=\"fl-inline\">a</span>, the first envelope minimum lies approximately at <span class=\"fl-inline\">|x|=\\lambda' L/a</span> with <span class=\"fl-inline\">\\lambda'=h/(2p)</span>. The finite width suppresses distant fringes and can extinguish particular orders. At fixed width the envelope scale also halves when momentum doubles.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Relate wavelength to momentum. State the integer-order condition. Identify the one-wavelength increment.</li><li><b>Part (b), 3 points.</b> Use the small-angle path difference. Obtain the positions of maxima. Subtract them and substitute <span class=\"fl-inline\">h/p</span>.</li><li><b>Part (c), 3 points.</b> State the dependence on <span class=\"fl-inline\">L</span>. Compare the inverse effects of <span class=\"fl-inline\">d</span> and <span class=\"fl-inline\">p</span>. Check the dimensions.</li><li><b>Part (d), 3 points.</b> Halve the fine spacing. Relate the envelope to the slit width. Distinguish the envelope suppression from the period set by separation.</li></ul><h4>Acceptable alternatives</h4><p>Using <i>dsinθ=mλ</i> is equivalent.</p><h4>Common errors</h4><p>Do not confuse slit width and separation.</p>"
 },
 "FRQ-05": {
  "page": 46,
  "why": "<p><b>(a)</b> For the same detector outcome the coherent contributions add as <span class=\"fl-inline\">a+be^{i\\delta}</span> up to an overall phase. Visibility compares the largest and smallest rates during a phase scan with both paths open. Measuring the paths separately fixes <span class=\"fl-inline\">a^2,b^2</span> but supplies no direct test of the cross term.</p><p><b>(b)</b> The extrema of <span class=\"fl-inline\">P=a^2+b^2+2ab\\cos\\delta</span> occur when <span class=\"fl-inline\">\\cos\\delta=\\pm1</span>. Therefore <span class=\"fl-inline\">P_{\\max}=(a+b)^2</span> and <span class=\"fl-inline\">P_{\\min}=(a-b)^2</span>. Subtract and add the extrema to find</p><span class=\"fl-display\">\\mathcal V=\\frac{P_{\\max}-P_{\\min}}{P_{\\max}+P_{\\min}}=\\frac{2ab}{a^2+b^2}.</span><p><b>(c)</b> Unit visibility requires <span class=\"fl-inline\">a=b&gt;0</span>, because the minimum then vanishes. Unequal nonzero amplitudes give a positive minimum and <span class=\"fl-inline\">0&lt;\\mathcal V&lt;1</span>. If one path vanishes, both extrema equal the surviving path’s probability and <span class=\"fl-inline\">\\mathcal V=0</span>. With both paths closed the ratio is undefined.</p><p><b>(d)</b> A uniform incoherent background <span class=\"fl-inline\">B</span> adds equally to both extrema. It leaves the numerator unchanged and adds <span class=\"fl-inline\">2B</span> to the denominator.</p><span class=\"fl-display\">\\mathcal V_B=\\frac{2ab}{a^2+b^2+B}.</span><p>Measure <span class=\"fl-inline\">B</span> with both paths blocked and each separate rate with the other blocked. Subtract <span class=\"fl-inline\">B</span> to infer <span class=\"fl-inline\">a^2,b^2</span> and predict the visibility. If a balanced, background-corrected scan still has reduced contrast, test for lost coherence after checking phase stability and detector resolution.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Add amplitudes for one outcome. Define the phase scan at fixed magnitudes. Explain what separate counts omit.</li><li><b>Part (b), 3 points.</b> Find both extremal probabilities. Form the difference-to-sum ratio. Simplify to <span class=\"fl-inline\">2ab/(a^2+b^2)</span>.</li><li><b>Part (c), 3 points.</b> Identify perfect balance. Relate a positive minimum to imbalance. Check the one-open-path limit.</li><li><b>Part (d), 3 points.</b> Shift both extrema by <span class=\"fl-inline\">B</span>. Derive the modified visibility. Use blocked-path calibrations to separate imbalance from lost contrast.</li></ul><h4>Acceptable alternatives</h4><p>An intensity-ratio derivation is acceptable.</p><h4>Common errors</h4><p>Do not set the unequal-path minimum to zero.</p>"
 },
 "FRQ-06": {
  "page": 47,
  "why": "<p><b>(a)</b> At screen point <span class=\"fl-inline\">x</span> the joint amplitude is the marker-space vector</p><span class=\"fl-display\">|\\Psi(x)\\rangle=\\phi_1(x)|D_1\\rangle+\\phi_2(x)|D_2\\rangle.</span><p>The normalized records <span class=\"fl-inline\">|D_1\\rangle,|D_2\\rangle</span> describe the path interaction. The unsorted electron density is the squared norm of this vector whether or not anyone reads the marker.</p><p><b>(b)</b> Put <span class=\"fl-inline\">\\gamma=\\langle D_1|D_2\\rangle</span>. Expanding the norm and collecting conjugate terms gives</p><span class=\"fl-display\">\\begin{aligned}P(x)&amp;=|\\phi_1|^2+|\\phi_2|^2+\\phi_1^*\\phi_2\\gamma+\\phi_2^*\\phi_1\\gamma^*\\\\&amp;=|\\phi_1|^2+|\\phi_2|^2+2\\operatorname{Re}(\\gamma\\phi_1^*\\phi_2).\\end{aligned}</span><p><b>(c)</b> For equal magnitudes <span class=\"fl-inline\">a</span> and relative phase <span class=\"fl-inline\">\\delta</span>, the result is <span class=\"fl-inline\">2a^2[1+|\\gamma|\\cos(\\delta+\\arg\\gamma)]</span> for <span class=\"fl-inline\">\\gamma\\ne0</span>. Identical markers retain full visibility. Intermediate overlap reduces the contrast and its phase shifts the fringes. Orthogonal markers remove the mixed term, leaving <span class=\"fl-inline\">2a^2</span>.</p><p><b>(d)</b> Plot visibility against <span class=\"fl-inline\">|\\gamma|</span>. The extrema <span class=\"fl-inline\">2a^2(1\\pm|\\gamma|)</span> give a straight line from <span class=\"fl-inline\">(0,0)</span> to <span class=\"fl-inline\">(1,1)</span>. With balanced pure records and optimal path discrimination, define <span class=\"fl-inline\">D=2P_{\\rm guess}-1</span> for optimal success probability <span class=\"fl-inline\">P_{\\rm guess}</span>. The ideal prediction is</p><span class=\"fl-display\">\\mathcal V=|\\gamma|,\\qquad D=\\sqrt{1-|\\gamma|^2},\\qquad \\mathcal V^2+D^2=1.</span><p>Estimate visibility by a phase scan and distinguishability by a separate path-guessing test. Additional mixing or averaging can reduce the sum below one.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the joint state <i>φ<sub>1</sub>|D<sub>1</sub></i>⟩<i>+φ<sub>2</sub>|D<sub>2</sub></i>⟩; 1 point for identifying normalized marker records correlated with the paths; 1 point for using the unread marker-space norm and rejecting awareness as the physical criterion.</li><li><b>Part (b), 3 points:</b> 1 point for defining <i>γ=</i>⟨ <i>D<sub>1</sub>|D<sub>2</sub></i>⟩; 1 point for expanding both cross terms in the joint norm; 1 point for combining them as <i>2Re(γφ<sub>1</sub><sup>*</sup>φ<sub>2</sub>)</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the <i>|γ|=1</i> full-visibility limit; 1 point for the <i>γ=0</i> incoherent-sum limit; 1 point for explaining that <i>|γ|</i> reduces contrast while <i>argγ</i> shifts phase.</li><li><b>Part (d), 3 points:</b> 1 point for <i>V=|γ|</i>; 1 point for <i>D=√(1-|γ|<sup>2</sup>)</i>; 1 point for <i>V<sup>2</sup>+D<sup>2</sup>=1</i> with the balanced-pure-marker assumptions or the appropriate inequality outside them.</li></ul><h4>Acceptable alternatives</h4><p>Tracing a density matrix over the marker is equivalent.</p><h4>Common errors</h4><p>Do not replace complex overlap by a classical probability before deriving.</p>"
 },
 "FRQ-07": {
  "page": 49,
  "why": "<p><b>(a)</b> Define <span class=\"fl-inline\">|D_\\pm\\rangle=(|D_1\\rangle\\pm|D_2\\rangle)/\\sqrt2</span>. These orthonormal states resolve the same marker identity as the original pair. Summing the two marker outcomes must therefore recover the same electron marginal for any complete basis.</p><p><b>(b)</b> Write the state at <span class=\"fl-inline\">x</span> as <span class=\"fl-inline\">\\phi_1|D_1\\rangle+\\phi_2|D_2\\rangle</span>. Invert the basis transformation to obtain</p><span class=\"fl-display\">|\\Psi(x)\\rangle=\\frac{\\phi_1+\\phi_2}{\\sqrt2}|D_+\\rangle+\\frac{\\phi_1-\\phi_2}{\\sqrt2}|D_-\\rangle.</span><p>These coefficients <span class=\"fl-inline\">u_\\pm</span> are joint amplitudes. For a selected subset divide <span class=\"fl-inline\">u_\\pm</span> by <span class=\"fl-inline\">\\sqrt{P(D_\\pm)}</span>, where <span class=\"fl-inline\">P(D_\\pm)=\\int|u_\\pm(x)|^2\\,dx</span> is nonzero.</p><p><b>(c)</b> Set <span class=\"fl-inline\">S=|\\phi_1|^2+|\\phi_2|^2</span>. The two <b>joint</b> densities are <span class=\"fl-inline\">S/2\\pm\\operatorname{Re}(\\phi_1^*\\phi_2)</span>. A maximum of one subset coincides with a minimum of the other for balanced slowly varying envelopes. Recombine the conditional histograms with their observed subset weights to recover <span class=\"fl-inline\">S</span>.</p><p><b>(d)</b> Write <span class=\"fl-inline\">c=\\cos\\alpha</span> and <span class=\"fl-inline\">s=\\sin\\alpha</span>. Choose the marker basis with columns <span class=\"fl-inline\">(c,e^{i\\chi}s)</span> and <span class=\"fl-inline\">(-e^{-i\\chi}s,c)</span> in the original basis. Project with the conjugate rows.</p><span class=\"fl-display\">u_+=c\\phi_1+e^{-i\\chi}s\\phi_2,\\qquad u_-=-e^{i\\chi}s\\phi_1+c\\phi_2.</span><p>For balanced paths both contrasts equal <span class=\"fl-inline\">2|sc|=|\\sin2\\alpha|</span>. They peak at <span class=\"fl-inline\">\\alpha=\\pi/4</span>. The opposite cross terms still cancel in the unsorted density. Later sorting labels existing hits and cannot alter their recorded positions.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give both normalized superpositions. Check orthogonality or completeness. Connect summing over the basis to the unchanged marginal.</li><li><b>Part (b), 3 points.</b> Expand the initial marker vector. Give both coefficients with the factor <span class=\"fl-inline\">1/\\sqrt2</span>. Relate the coefficients to normalized conditional amplitudes.</li><li><b>Part (c), 3 points.</b> Exhibit the opposite cross terms. Explain the complementary fringes. Recombine with the correct subset weights.</li><li><b>Part (d), 3 points:</b> 1 point for a normalized unequal marker basis and its orthogonal partner; 1 point for the projected amplitudes and contrast <i>2|sinαcosα|</i>; 1 point for cancellation in the unsorted marginal and a correct no-retrocausation explanation.</li></ul><h4>Acceptable alternatives</h4><p>Any consistent orthonormal superposition basis is acceptable.</p><h4>Common errors</h4><p>Do not claim erasure alone sends a signal.</p>"
 },
 "FRQ-08": {
  "page": 50,
  "why": "<p><b>(a)</b> The squared norm is <span class=\"fl-inline\">|2|^2+|1+i|^2=4+2=6</span>. Multiplying the vector by <span class=\"fl-inline\">1/\\sqrt6</span> makes the total probability of the two exhaustive outcomes one.</p><p><b>(b)</b> In the original basis the normalized state and probabilities are</p><span class=\"fl-display\">|\\psi\\rangle=\\frac{2|1\\rangle+(1+i)|2\\rangle}{\\sqrt6},\\qquad P_1=\\frac46,\\quad P_2=\\frac26.</span><p>The imaginary part of the second component contributes one of its two units of squared magnitude before normalization.</p><p><b>(c)</b> The sum <span class=\"fl-inline\">2/3+1/3=1</span> checks normalization. These probabilities sample the component magnitudes only. A detector basis that superposes the two states produces a term containing the real part of the product of one conjugated coefficient and the other coefficient. This can reveal the relative phase.</p><p><b>(d)</b> Choose <span class=\"fl-inline\">|\\pm\\rangle=(|1\\rangle\\pm|2\\rangle)/\\sqrt2</span>. The projected amplitudes are <span class=\"fl-inline\">[2\\pm(1+i)]/\\sqrt{12}</span>, giving</p><span class=\"fl-display\">P_+=\\frac{|3+i|^2}{12}=\\frac56,\\qquad P_-=\\frac{|1-i|^2}{12}=\\frac16.</span><p>Multiplying the state by <span class=\"fl-inline\">e^{i\\chi}</span> multiplies both projected amplitudes by the same number of modulus one, preserving each probability.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points:</b> 1 point for the squared norm <i>4+2=6</i>; 1 point for the normalization factor <i>1/√(6)</i>; 1 point for the normalized state and the resulting exhaustive probabilities summing to one.</li><li><b>Part (b), 3 points.</b> Write both normalized coefficients. Obtain <span class=\"fl-inline\">P_1=2/3</span>. Obtain <span class=\"fl-inline\">P_2=1/3</span> using the complex modulus.</li><li><b>Part (c), 3 points.</b> Sum the two probabilities. Explain why the original basis omits phase. Identify interference in a mixed basis.</li><li><b>Part (d), 3 points:</b> 1 point for defining the <i>|+</i>⟩<i>,|-</i>⟩ basis; 1 point for <i>P<sub>±</sub>=|a± b|<sup>2</sup>/2</i> and its relative-phase dependence; 1 point for proving that a common unit phase cancels from both probabilities.</li></ul><h4>Acceptable alternatives</h4><p>A polar representation of <i>1+i</i> is acceptable.</p><h4>Common errors</h4><p>Do not normalize by amplitude sum or omit complex modulus.</p>"
 },
 "FRQ-09": {
  "page": 51,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">i</span> denote the prepared state. The two possible histories are</p><span class=\"fl-display\">i\\xrightarrow{a_1}1\\xrightarrow{b_1}f,\\qquad i\\xrightarrow{a_2}2\\xrightarrow{b_2}f.</span><p>Both transitions in a history must occur, giving a product <span class=\"fl-inline\">c_j=b_ja_j</span>. The complete final state is the same for either route, so the products can interfere.</p><p><b>(b)</b> Add the products, then multiply the sum by its conjugate.</p><span class=\"fl-display\">\\begin{aligned}A_f&amp;=b_1a_1+b_2a_2,\\\\P(f)&amp;=|c_1|^2+|c_2|^2+2\\operatorname{Re}(c_1^*c_2).\\end{aligned}</span><p>Squaring first would remove the term containing the relative phase.</p><p><b>(c)</b> For <span class=\"fl-inline\">\\delta=\\arg c_2-\\arg c_1</span> the cross term is <span class=\"fl-inline\">2|c_1||c_2|\\cos\\delta</span>. At zero phase it enhances the rate and at <span class=\"fl-inline\">\\pi</span> it suppresses it. Equal magnitudes in opposition give a dark output. With normalized input and unitary stages, check <span class=\"fl-inline\">\\sum_f|A_f|^2=1</span> over every final channel, including any other ports.</p><p><b>(d)</b> Orthogonal marker states give the joint amplitude <span class=\"fl-inline\">c_1|D_1\\rangle+c_2|D_2\\rangle</span>. Since <span class=\"fl-inline\">\\langle D_1|D_2\\rangle=0</span>, its squared norm is <span class=\"fl-inline\">|c_1|^2+|c_2|^2</span>. For <span class=\"fl-inline\">N</span> intermediates the two predictions are</p><span class=\"fl-display\">P_{\\rm coh}=\\left|\\sum_{j=1}^{N} b_ja_j\\right|^2,\\qquad P_{\\rm marked}=\\sum_{j=1}^{N}|b_ja_j|^2.</span>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Show both chains. Multiply amplitudes within each history. Identify the common unmarked final state.</li><li><b>Part (b), 3 points.</b> Obtain <span class=\"fl-inline\">A_f</span>. Take the absolute square. Display the conjugate cross term.</li><li><b>Part (c), 3 points.</b> Define the phase difference between complete products. Explain both extrema. Give the exhaustive normalization check.</li><li><b>Part (d), 3 points.</b> Include the orthogonal record. Show why the unsorted cross term vanishes. Generalize the coherent result to <span class=\"fl-inline\">N</span> routes.</li></ul><h4>Acceptable alternatives</h4><p>A matrix multiplication representation is acceptable.</p><h4>Common errors</h4><p>Do not add intermediate probabilities before unobserved recombination.</p>"
 },
 "FRQ-10": {
  "page": 53,
  "why": "<p><b>(a)</b> A global factor <span class=\"fl-inline\">e^{i\\chi}</span> rotates both components by the same phase. It cancels from every projection probability. The ratio of the second component to the first remains <span class=\"fl-inline\">e^{i\\delta}</span>. Varying <span class=\"fl-inline\">\\delta</span> instead changes this ratio while leaving the two path probabilities equal to <span class=\"fl-inline\">1/2</span>.</p><p><b>(b)</b> Each projection supplies a factor <span class=\"fl-inline\">1/\\sqrt2</span> in addition to the state’s normalization. Hence</p><span class=\"fl-display\">\\langle\\pm|\\psi\\rangle=\\frac{1\\pm e^{i\\delta}}{2},\\qquad P_\\pm=\\frac{1\\pm\\cos\\delta}{2}.</span><p>The signs are opposite because the second basis ket reverses the sign of one component.</p><p><b>(c)</b> In the order <span class=\"fl-inline\">(P_+,P_-)</span> the pairs are <span class=\"fl-inline\">(1,0)</span> at zero phase, <span class=\"fl-inline\">(0,1)</span> at <span class=\"fl-inline\">\\pi</span> and <span class=\"fl-inline\">(1/2,1/2)</span> at <span class=\"fl-inline\">\\pi/2</span>. Adding the formulas cancels the two cosine terms at any phase, giving one.</p><p><b>(d)</b> A uniform phase distribution has <span class=\"fl-inline\">\\langle\\cos\\delta\\rangle=0</span> so both outputs average to <span class=\"fl-inline\">1/2</span>. For unequal positive magnitudes <span class=\"fl-inline\">a,b</span> with <span class=\"fl-inline\">a^2+b^2=1</span>, each projection becomes <span class=\"fl-inline\">(a\\pm b e^{i\\delta})/\\sqrt2</span>. Thus</p><span class=\"fl-display\">P_\\pm=\\frac{1\\pm2ab\\cos\\delta}{2},\\qquad \\mathcal V=2ab.</span><p>Imbalance reduces the depth of each phase scan. Uniform phase averaging still gives equal output means.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define a global phase. Identify the relative phase in the ratio. Explain why a path measurement alone cannot reveal it.</li><li><b>Part (b), 3 points.</b> Compute the two overlaps. Retain the normalization. Obtain the two probability formulas.</li><li><b>Part (c), 3 points.</b> Evaluate the two fully constructive settings. Evaluate the quarter-cycle setting. Verify normalization for arbitrary phase.</li><li><b>Part (d), 3 points.</b> Perform the uniform phase average. Project the unequal normalized state. Determine how visibility changes with imbalance.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent beamsplitter phase conventions are acceptable.</p><h4>Common errors</h4><p>Do not confuse path-basis and recombination-basis probabilities.</p>"
 },
 "FRQ-11": {
  "page": 54,
  "why": "<p><b>(a)</b> For either observable <span class=\"fl-inline\">A=x</span> or <span class=\"fl-inline\">p_x</span>, define the spread by <span class=\"fl-inline\">(\\Delta A)^2=\\langle A^2\\rangle-\\langle A\\rangle^2</span>. The canonical pair satisfies <span class=\"fl-inline\">\\Delta x\\,\\Delta p_x\\ge\\hbar/2</span>. The bound uses deviations from the means, so translating the packet or shifting its mean momentum need not change the product.</p><p><b>(b)</b> Convert the position width to <span class=\"fl-inline\">5.0\\times10^{-9}\\,\\mathrm m</span>. The minimum momentum standard deviation is</p><span class=\"fl-display\">\\begin{aligned}\\Delta p_{x,\\min}&amp;=\\frac{1.055\\times10^{-34}\\,\\mathrm{J\\,s}}{2(5.0\\times10^{-9}\\,\\mathrm m)}\\\\&amp;\\simeq1.06\\times10^{-26}\\,\\mathrm{kg\\,m\\,s^{-1}}.\\end{aligned}</span><p>Dividing action by length supplies the required momentum units.</p><p><b>(c)</b> Repeating the preparation yields a distribution of transverse momenta with at least this spread, even when the mean is zero and the analyzer is ideal. Equality requires a minimum-uncertainty state such as an unchirped Gaussian. Other packets with the same position spread can have larger momentum variance.</p><p><b>(d)</b> At <span class=\"fl-inline\">2.5\\,\\mathrm{nm}</span> the minimum doubles to <span class=\"fl-inline\">2.11\\times10^{-26}\\,\\mathrm{kg\\,m\\,s^{-1}}</span>. For a paraxial beam with nearly fixed <span class=\"fl-inline\">p_z</span>, <span class=\"fl-inline\">\\Delta\\theta\\simeq\\Delta p_x/p_z</span>. Taking <span class=\"fl-inline\">p_z=1.0\\times10^{-23}\\,\\mathrm{kg\\,m\\,s^{-1}}</span> gives</p><span class=\"fl-display\">\\Delta\\theta_{\\min}\\simeq2.11\\times10^{-3}\\,\\mathrm{rad}.</span><p>This small value is consistent with the angular approximation. The prediction is a lower bound under those beam assumptions.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define both spreads as standard deviations. State the canonical bound. Explain the independence from the means.</li><li><b>Part (b), 3 points.</b> Convert nanometers to meters. Include the factor of two. Evaluate the momentum with SI units.</li><li><b>Part (c), 3 points.</b> Interpret the bound across repeated preparations. Distinguish spread from apparatus error. Give a condition for equality.</li><li><b>Part (d), 3 points:</b> 1 point for showing that halving <i>Δ x</i> doubles the momentum lower bound; 1 point for <i>Δθ ≈ Δ p<sub>x</sub>/p<sub>z</sub></i> and the resulting angular bound; 1 point for retaining the minimum-uncertainty/equality caveat and consistent width definitions.</li></ul><h4>Acceptable alternatives</h4><p>An order estimate using a clearly defined width is acceptable.</p><h4>Common errors</h4><p>Do not call the bound an instrument calibration error.</p>"
 },
 "FRQ-12": {
  "page": 55,
  "why": "<p><b>(a)</b> Immediately after the ideal slit take <span class=\"fl-inline\">\\psi(x)=1/\\sqrt a</span> on <span class=\"fl-inline\">|x|&lt;a/2</span> and zero elsewhere. Its squared magnitude integrates to one. Each transverse wave number samples the Fourier projection</p><span class=\"fl-display\">\\widetilde\\psi(k_x)=\\frac1{\\sqrt{2\\pi a}}\\int_{-a/2}^{a/2}e^{-ik_x x}\\,dx=\\sqrt{\\frac a{2\\pi}}\\frac{\\sin u}{u},</span><p>where <span class=\"fl-inline\">u=k_xa/2</span>. The far-field density is proportional to the squared sinc function.</p><p><b>(b)</b> The first noncentral zero occurs at <span class=\"fl-inline\">|u|=\\pi</span>. Use <span class=\"fl-inline\">p_x=\\hbar k_x</span> to convert its distance from the center into momentum.</p><span class=\"fl-display\">|p_x|_{\\rm first}=\\frac{2\\pi\\hbar}{a}=\\frac ha,\\qquad a|p_x|_{\\rm first}=h.</span><p>This is a first-minimum scale. It does not define the root-mean-square spread.</p><p><b>(c)</b> Replacing <span class=\"fl-inline\">a</span> by <span class=\"fl-inline\">a/2</span> doubles the first-zero wave number from <span class=\"fl-inline\">2\\pi/a</span> to <span class=\"fl-inline\">4\\pi/a</span>. For <span class=\"fl-inline\">p_x\\ll p</span> and <span class=\"fl-inline\">\\lambda=h/p</span>, the corresponding angular scale doubles from <span class=\"fl-inline\">\\lambda/a</span> to <span class=\"fl-inline\">2\\lambda/a</span>. This inverse scaling illustrates the localization tradeoff without assigning a finite momentum variance to a hard edge.</p><p><b>(d)</b> The rectangular aperture gives probability tails proportional to <span class=\"fl-inline\">\\sin^2(k_xa/2)/k_x^2</span>. Multiplying by <span class=\"fl-inline\">k_x^2</span> leaves an oscillating nonnegative integrand with nonzero mean, so its second moment diverges. A Gaussian aperture can instead produce</p><span class=\"fl-display\">\\psi(x)\\propto e^{-(x-x_0)^2/(4\\sigma_x^2)}e^{ik_0 x},\\qquad \\sigma_{p_x}=\\frac{\\hbar}{2\\sigma_x}.</span><p>This unchirped amplitude has Gaussian momentum tails and attains <span class=\"fl-inline\">\\sigma_x\\sigma_{p_x}=\\hbar/2</span>. A quadratic phase generally increases the product.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for a normalized rectangular aperture amplitude; 1 point for Fourier transforming it to a sinc amplitude; 1 point for identifying the sinc-squared far-field probability and transverse wave-number spread.</li><li><b>Part (b), 3 points:</b> 1 point for the first zero <i>|k<sub>x</sub>|=2π/a</i>; 1 point for <i>|p<sub>x</sub>|~ h/a</i> and <i>a|p<sub>x</sub>|~ h</i>; 1 point for stating that this is a first-minimum scale rather than the hard-edge standard deviation.</li><li><b>Part (c), 3 points:</b> 1 point for showing that <i>a→ a/2</i> doubles the wave-number and momentum widths; 1 point for doubling the small-angle diffraction width; 1 point for relating the inverse scaling to uncertainty without claiming an exact variance product.</li><li><b>Part (d), 3 points:</b> 1 point for sinc-squared hard-edge tails; 1 point for explaining the divergent ideal top-hat momentum variance despite finite first-minimum width; 1 point for the unchirped-Gaussian condition and <i>σ<sub>x</sub>σ<sub>p</sub>=</i>ℏ<i>/2</i>, including the chirp caveat.</li></ul><h4>Acceptable alternatives</h4><p>A Fourier or first-minimum derivation is acceptable.</p><h4>Common errors</h4><p>Do not claim exact equality to <i>h</i> for every width definition.</p>"
 },
 "FRQ-13": {
  "page": 57,
  "why": "<p><b>(a)</b> The ensemble probability is an average of phase-dependent absolute-square probabilities. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> With <i>P=½[1+cosδ]</i>, ⟨ <i>P</i>⟩<i>=½[1+Re</i>⟨ <i>e<sup>iδ</sup></i>⟩<i>]</i>. Coherence magnitude is <i>|</i>⟨ <i>e<sup>iδ</sup></i>⟩<i>|</i>. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> Uniform phase gives zero visibility; a narrow distribution leaves partial visibility. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> For Gaussian phase variance <i>s<sup>2</sup></i>, visibility is multiplied by <span class=\"fl-inline\">e^{-s^2/2}</span>. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Phase averaging starting principle; 1 point for explicitly establishing this item-specific element-The ensemble probability is an average of phase-dependent absolute-square probabilities.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (b), 3 points:</b> 1 point for the correct Phase averaging starting principle; 1 point for explicitly establishing this item-specific element-With <i>P=½[1+cosδ]</i>, ⟨ <i>P</i>⟩<i>=½[1+Re</i>⟨ <i>e<sup>iδ</sup></i>⟩<i>]</i>.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (c), 3 points:</b> 1 point for the correct Phase averaging starting principle; 1 point for explicitly establishing this item-specific element-Uniform phase gives zero visibility; a narrow distribution leaves partial visibility.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (d), 3 points:</b> 1 point for the correct Phase averaging starting principle; 1 point for explicitly establishing this item-specific element-For Gaussian phase variance <i>s<sup>2</sup></i>, visibility is multiplied by <span class=\"fl-inline\">e^{-s^2/2}</span>.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li></ul><h4>Acceptable alternatives</h4><p>A discrete phase-jump average is acceptable.</p><p>For Phase averaging, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not average amplitudes and square unless the ensemble physically justifies it.</p><p>For FRQ-13, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-14": {
  "page": 58,
  "why": "<p><b>(a)</b> A finite pixel records probability convolved with its spatial response. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> A rectangular pixel gives <i>V<sub>meas</sub>=V|sin(π w/s)/(π w/s)|</i>. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> Small pixels preserve contrast; a pixel one period wide averages a full oscillation to zero. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> A Gaussian point-spread function gives a Gaussian contrast factor, illustrating blur versus decoherence. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Detector resolution starting principle; 1 point for explicitly establishing this item-specific element-A finite pixel records probability convolved with its spatial response.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (b), 3 points:</b> 1 point for the correct Detector resolution starting principle; 1 point for explicitly establishing this item-specific element-A rectangular pixel gives <i>V<sub>meas</sub>=V|sin(π w/s)/(π w/s)|</i>.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (c), 3 points:</b> 1 point for the correct Detector resolution starting principle; 1 point for explicitly establishing this item-specific element-Small pixels preserve contrast; a pixel one period wide averages a full oscillation to zero.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (d), 3 points:</b> 1 point for the correct Detector resolution starting principle; 1 point for explicitly establishing this item-specific element-A Gaussian point-spread function gives a Gaussian contrast factor, illustrating blur versus decoherence.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li></ul><h4>Acceptable alternatives</h4><p>A qualitative convolution with correct limits is acceptable.</p><p>For Detector resolution, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not call every visibility loss decoherence.</p><p>For FRQ-14, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-15": {
  "page": 59,
  "why": "<p><b>(a)</b> Path resolution requires spatial resolving power comparable to <i>d</i>, linking short wavelength, photon momentum, and distinguishable outgoing states. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> With <i>δ x~λ<sub>γ</sub>/(2NA)</i>, resolution needs <i>λ<sub>γ</sub>≤sssim2d NA</i>. Photon momentum is <i>h/λ<sub>γ</sub></i>, and scattering correlates photon states with paths. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> As photon states separate, their overlap and electron visibility fall; momentum transfer and information come from the same coupling. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> Longer wavelength makes path records less distinguishable and can restore partial interference but sacrifices resolution. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Which-path photon resolution starting principle; 1 point for explicitly establishing this item-specific element-Path resolution requires spatial resolving power comparable to <i>d</i>, linking short wavelength, photon momentum, and distinguishable outgoing states.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (b), 3 points:</b> 1 point for the correct Which-path photon resolution starting principle; 1 point for explicitly establishing this item-specific element-With <i>δ x~λ<sub>γ</sub>/(2NA)</i>, resolution needs <i>λ<sub>γ</sub>≤sssim2d NA</i>.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (c), 3 points:</b> 1 point for the correct Which-path photon resolution starting principle; 1 point for explicitly establishing this item-specific element-As photon states separate, their overlap and electron visibility fall; momentum transfer and information come from the same coupling.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (d), 3 points:</b> 1 point for the correct Which-path photon resolution starting principle; 1 point for explicitly establishing this item-specific element-Longer wavelength makes path records less distinguishable and can restore partial interference but sacrifices resolution.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li></ul><h4>Acceptable alternatives</h4><p>An overlap-state argument without a numerical diffraction coefficient is acceptable.</p><p>For Which-path photon resolution, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not assume any photon resolves paths perfectly.</p><p>For FRQ-15, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-16": {
  "page": 60,
  "why": "<p><b>(a)</b> Write each environmental record as a tensor product, displayed explicitly as <i>|E<sub>1</sub></i>⟩<i>=|e<sub>1</sub><sup>(1)</sup></i>⟩ <i>|e<sub>1</sub><sup>(2)</sup></i>⟩<i>...|e<sub>1</sub><sup>(N)</sup></i>⟩ and <i>|E<sub>2</sub></i>⟩<i>=|e<sub>2</sub><sup>(1)</sup></i>⟩ <i>|e<sub>2</sub><sup>(2)</sup></i>⟩<i>...|e<sub>2</sub><sup>(N)</sup></i>⟩, with juxtaposition denoting tensor multiplication. The joint state has the form <i>φ<sub>1</sub>|1</i>⟩<i>|E<sub>1</sub></i>⟩<i>+φ<sub>2</sub>|2</i>⟩<i>|E<sub>2</sub></i>⟩. Defining <i>γ<sub>n</sub>=</i>⟨ <i>e<sub>1</sub><sup>(n)</sup>|e<sub>2</sub><sup>(n)</sup></i>⟩, the overlap multiplying the subsystem cross term is <i>Γ=</i>⟨ <i>E<sub>1</sub>|E<sub>2</sub></i>⟩<i>=γ<sub>1</sub>γ<sub>2</sub>...γ<sub>N</sub></i>. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> If every overlap is <i>0.999</i>, then <span class=\"fl-inline\">|\\Gamma|=0.999^{10^6}=\\exp[10^6\\ln(0.999)]</span>. Since <i>ln(0.999)≈-0.0010005</i>, <i>|Γ|≈ e<sup>−1000.5</sup>≈3.1×10<sup>−435</sup></i>. Each individual record is only slightly path-sensitive, yet their product suppresses the local interference cross term to an astronomically small value. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> After the environment is ignored, the reduced path density matrix keeps its diagonal path probabilities but multiplies the off-diagonal elements by <i>Γ</i> and <i>Γ<sup>*</sup></i>. When <i>|Γ|</i> is tiny, local path or screen statistics are practically those of an incoherent mixture. The full system-environment state remains a coherent entangled state, however, so this local appearance does not by itself select a definite classical trajectory or solve the outcome problem. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> A genuine coherent reversal must control every environmental subsystem that stores path information and undo its path-dependent evolution, including all relative dynamical phases. It must map the two complete records back to the same state, or otherwise restore their overlap, while preserving the interferometer phase. Reversing only the visible apparatus leaves uncollected photons, collisions, vibrations, and internal records entangled; one uncontrolled factor can keep the product overlap negligible. Reversal is allowed in principle by unitary dynamics but becomes practically prohibitive for macroscopic records. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for both explicit tensor-product environmental records; 1 point for the entangled path-environment state; 1 point for <i>Γ=γ<sub>1</sub>γ<sub>2</sub>...γ<sub>N</sub></i> with each subsystem overlap defined.</li><li><b>Part (b), 3 points:</b> 1 point for <span class=\"fl-inline\">0.999^{10^6}=\\exp[10^6\\ln(0.999)]</span>; 1 point for the exponent <i>-1000.5</i>; 1 point for the numerical scale <i>3.1×10<sup>−435</sup></i> and its cross-term interpretation.</li><li><b>Part (c), 3 points:</b> 1 point for multiplying reduced-state off-diagonal elements by <i>Γ</i>; 1 point for the locally incoherent-mixture limit; 1 point for retaining the coherent global state and not inferring a selected trajectory.</li><li><b>Part (d), 3 points:</b> 1 point for requiring control of every path-correlated record; 1 point for undoing all relative phases and restoring record overlap; 1 point for explaining why any uncontrolled macroscopic record obstructs practical reversal.</li></ul><h4>Acceptable alternatives</h4><p>A density-matrix off-diagonal decay derivation is acceptable.</p><p>For Classical limit through decoherence, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not claim decoherence alone settles definite outcomes.</p><p>For FRQ-16, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-17": {
  "page": 62,
  "why": "<p><b>(a)</b> All indistinguishable amplitudes sum before the absolute square. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> The cube-root phasors sum to zero: <i>a[1+e<sup>2π i/3</sup>+e<sup>4π i/3</sup>]=0</i>. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> Each path alone has probability <i>a<sup>2</sup></i>, so zero is coherent cancellation rather than absent routes. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> If path 3 carries an orthogonal record while paths 1 and 2 do not, the unsorted probability is <i>|A<sub>1</sub>+A<sub>2</sub>|<sup>2</sup>+|A<sub>3</sub>|<sup>2</sup></i>, not <i>|A<sub>1</sub>+A<sub>2</sub>+A<sub>3</sub>|<sup>2</sup></i>. For equal magnitudes at phases <i>0,2π/3,4π/3</i>, the remaining pair has magnitude one path amplitude, so the marked contribution adds separately. In general <i>Σ<sub>j=0</sub><sup>N-1</sup>e<sup>2π ij/N</sup>=0</i>: the geometric-series numerator vanishes while its denominator is nonzero. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Three coherent alternatives starting principle; 1 point for explicitly establishing this item-specific element-All indistinguishable amplitudes sum before the absolute square.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (b), 3 points:</b> 1 point for the correct Three coherent alternatives starting principle; 1 point for explicitly establishing this item-specific element-The cube-root phasors sum to zero: <i>a[1+e<sup>2π i/3</sup>+e<sup>4π i/3</sup>]=0</i>.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (c), 3 points:</b> 1 point for the correct Three coherent alternatives starting principle; 1 point for explicitly establishing this item-specific element-Each path alone has probability <i>a<sup>2</sup></i>, so zero is coherent cancellation rather than absent routes.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (d), 3 points:</b> 1 point for the correct Three coherent alternatives starting principle; 1 point for explicitly establishing this item-specific element-If path 3 carries an orthogonal record while paths 1 and 2 do not, the unsorted probability is <i>|A<sub>1</sub>+A<sub>2</sub>|<sup>2</sup>+|A<sub>3</sub>|<sup>2</sup></i>, not <i>|A<sub>1</sub>+A<sub>2</sub>+A<sub>3</sub>|<sup>2</sup></i>.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li></ul><h4>Acceptable alternatives</h4><p>An equilateral phasor diagram is acceptable.</p><p>For Three coherent alternatives, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not add one-path probabilities for indistinguishable paths.</p><p>For FRQ-17, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-18": {
  "page": 63,
  "why": "<p><b>(a)</b> Let <i>X</i> be the number of electrons registered in the chosen bin. Independent identical trials give <i>X~Bin(N,p)</i>, with <i>P(X=k)=C(N,k) p<sup>k</sup>(1-p)<sup>N-k</sup></i>, <i>E(X)=Np</i>, and <i>Var(X)=Np(1-p)</i>. These sampling fluctuations describe repeated counts around a fixed Born probability <i>p</i>. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> For <i>N=1600</i> and <i>p=0.25</i>, the mean count is <i>Np=400</i> and the variance is <i>Np(1-p)=300</i>. Thus <i>σ<sub>X</sub>=√(300)≈17.3</i>. The detected fraction <i>p̂=X/N</i> has standard error <i>σ<sub>p̂</sub>=√(p(1-p)/N)=√(0.1875/1600)≈0.0108</i>. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> A count of 440 is <i>40</i> above the mean, so <i>z=(440-400)/√(300)≈2.31</i>. A normal approximation gives a two-sided tail probability <i>2[1-Φ(2.31)]≈0.021</i>, about <i>2.1%</i>. The result is moderately unusual but entirely possible under the stated binomial model; it is evidence to monitor or combine with other runs, not a change in the underlying Born probability. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> For <i>N'=6400</i>, the mean is <i>N'p=1600</i>, the count variance is <i>1200</i>, and the count standard deviation is <i>√(1200)≈34.6</i>, twice the old value. The fraction standard error is <i>√(0.1875/6400)≈0.00541</i>, half the old value. For multiple exhaustive bins, use expected counts <i>E<sub>j</sub>=N'p<sub>j</sub></i> and a statistic such as <i>χ<sup>2</sup>=Σ<sub>j</sub>(O<sub>j</sub>-E<sub>j</sub>)<sup>2</sup>/E<sub>j</sub></i>, with suitable treatment of small expected counts and the correct degrees of freedom. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for <i>X~Bin(N,p)</i>; 1 point for <i>E(X)=Np</i>; 1 point for <i>Var(X)=Np(1-p)</i>, with a correct binomial probability statement.</li><li><b>Part (b), 3 points:</b> 1 point for mean <i>400</i> and variance <i>300</i>; 1 point for count standard deviation <i>17.3</i>; 1 point for fraction standard error <i>0.0108</i>.</li><li><b>Part (c), 3 points:</b> 1 point for <i>z=(440-400)/√(300)≈2.31</i>; 1 point for an approximately <i>2.1%</i> two-sided normal tail; 1 point for interpreting the count as moderately unusual but possible without changing <i>p</i>.</li><li><b>Part (d), 3 points:</b> 1 point for mean <i>1600</i> and count standard deviation <i>34.6</i> at <i>N=6400</i>; 1 point for the halved fraction error <i>0.00541</i>; 1 point for a valid multi-bin goodness-of-fit statistic with expected counts and degrees of freedom.</li></ul><h4>Acceptable alternatives</h4><p>An exact binomial statement is acceptable.</p><p>For Probability statistics, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not confuse amplitude with expected count.</p><p>For FRQ-18, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-19": {
  "page": 64,
  "why": "<p><b>(a)</b> Probabilities depend on measurement basis; a state is not one pre-existing answer list for all apparatus choices. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> For <i>(|1</i>⟩<i>+e<sup>iδ</sup>|2</i>⟩<i>)/√(2)</i>, path probabilities are one half, while recombination probabilities are <i>(1±cosδ)/2</i>. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> For <i>δ=0</i>, the path probabilities are <i>(1/2,1/2)</i>, while the recombination probabilities are <i>(P<sub>+</sub>,P<sub>-</sub>)=(1,0)</i>. For <i>δ=π/2</i>, the path probabilities remain <i>(1/2,1/2)</i>, and the recombination probabilities become <i>(1/2,1/2)</i>. Each pair sums to one within its own experiment; the different lists answer different basis questions and are not marginals of one assumed classical joint assignment. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> An orthogonal path record changes the recombination probability to an incoherent sum; for a balanced device each output is one half. If the path-record overlap is <i>γ</i>, the output cross term is multiplied by <i>γ</i>, so balanced visibility is <i>|γ|</i>. The limits <i>|γ|=1</i> and <i>0</i> recover coherent recombination and complete unsorted path marking, respectively, with partial marking interpolating continuously. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Context and event definition starting principle; 1 point for explicitly establishing this item-specific element-Probabilities depend on measurement basis; a state is not one pre-existing answer list for all apparatus choices.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (b), 3 points:</b> 1 point for the correct Context and event definition starting principle; 1 point for explicitly establishing this item-specific element-For <i>(|1</i>⟩<i>+e<sup>iδ</sup>|2</i>⟩<i>)/√(2)</i>, path probabilities are one half, while recombination probabilities are <i>(1±cosδ)/2</i>.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (c), 3 points:</b> 1 point for both path and recombination probabilities at <i>δ=0</i>; 1 point for both sets at <i>δ=π/2</i>; 1 point for verifying normalization separately and explaining that the bases define different experiments.</li><li><b>Part (d), 3 points:</b> 1 point for the correct Context and event definition starting principle; 1 point for explicitly establishing this item-specific element-An orthogonal path record changes the recombination probability to an incoherent sum; for a balanced device each output is one half.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li></ul><h4>Acceptable alternatives</h4><p>A beamsplitter matrix derivation is acceptable.</p><p>For Context and event definition, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not combine incompatible-basis outcomes as one classical joint distribution.</p><p>For FRQ-19, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-20": {
  "page": 66,
  "why": "<p><b>(a)</b> The uncertainty relation constrains centered variances, not expectation values. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> Translations and momentum boosts change ⟨ <i>x</i>⟩ and ⟨ <i>p</i>⟩ while preserving widths and their bound. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> Well-specified means are compatible with nonzero spreads; uncertainty does not make centers unknowable. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> For an initially unchirped minimum-width Gaussian with width <i>σ<sub>0</sub></i>, free evolution gives <i>σ<sub>x</sub>(t)=σ<sub>0</sub>√(1+[</i>ℏ <i>t/(2mσ<sub>0</sub><sup>2</sup>)]<sup>2</sup>)</i>. The momentum width stays <i>σ<sub>p</sub>=</i>ℏ<i>/(2σ<sub>0</sub>)</i>, so <i>σ<sub>x</sub>(t)σ<sub>p</sub>=(</i>ℏ<i>/2)√(1+[</i>ℏ <i>t/(2mσ<sub>0</sub><sup>2</sup>)]<sup>2</sup>)≥</i>ℏ<i>/2</i>. Spreading therefore enlarges the position width without violating the canonical uncertainty bound. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Uncertainty means and spreads starting principle; 1 point for explicitly establishing this item-specific element-The uncertainty relation constrains centered variances, not expectation values.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (b), 3 points:</b> 1 point for the correct Uncertainty means and spreads starting principle; 1 point for explicitly establishing this item-specific element-Translations and momentum boosts change ⟨ <i>x</i>⟩ and ⟨ <i>p</i>⟩ while preserving widths and their bound.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (c), 3 points:</b> 1 point for the correct Uncertainty means and spreads starting principle; 1 point for explicitly establishing this item-specific element-Well-specified means are compatible with nonzero spreads; uncertainty does not make centers unknowable.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (d), 3 points:</b> 1 point for the free unchirped-Gaussian width <i>σ<sub>x</sub>(t)</i>; 1 point for the constant <i>σ<sub>p</sub>=</i>ℏ<i>/(2σ<sub>0</sub>)</i>; 1 point for calculating <i>σ<sub>x</sub>(t)σ<sub>p</sub>≥</i>ℏ<i>/2</i> and interpreting packet spreading correctly.</li></ul><h4>Acceptable alternatives</h4><p>A Gaussian phase-space calculation is acceptable.</p><p>For Uncertainty means and spreads, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not substitute means for standard deviations.</p><p>For FRQ-20, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 }
});
