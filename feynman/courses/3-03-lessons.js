Feynman.add('3-03', 'lessons', [
 {
  "id": "1",
  "title": "The laws for combining amplitudes",
  "page": 3,
  "groups": [
   {
    "body": "<p>What composition rules determine the amplitude for a process with sequential stages and alternative indistinguishable routes?</p>"
   },
   {
    "body": "<p>A specified preparation <i>i</i> and detected outcome <i>f</i> are connected through possible intermediate alternatives <i>j</i>. Each elementary transition has a complex amplitude. Along a particular sequence, transition amplitudes multiply. Across alternative unrecorded sequences producing the same complete final event, chain amplitudes add. The final probability is the absolute square. If an intermediate result is physically recorded, the complete alternatives are distinct and their probabilities add.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">\\mathcal A(f\\leftarrow i)=\\sum_j\\mathcal A(f\\leftarrow j)\\mathcal A(j\\leftarrow i),\\quad P(f\\mid i)=|\\mathcal A(f\\leftarrow i)|^2</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Insert a complete set of intermediate states between preparation and detection. The amplitude for the chain <i>i→ j→ f</i> is a product because both transitions must occur in order. If <i>j</i> is not measured, the chains cannot be distinguished in the final event, so sum their complex products. Expanding the final absolute square produces self terms and interference between chains. If an apparatus correlates each <i>j</i> with an orthogonal record <i>|D<sub>j</sub></i>⟩, cross terms contain ⟨ <i>D<sub>k</sub>|D<sub>j</sub></i>⟩ and vanish for distinct records. Matrix multiplication is precisely this product-and-sum law in component form.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The laws are a quantum version of logical \"and\" and \"or,\" but with complex amplitudes rather than ordinary probabilities whenever alternatives remain coherent. They specify calculations without requiring an unobserved trajectory. The event definition includes every retained record, so changing the apparatus can change which alternatives are summed.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>With one intermediate state, the expression reduces to a simple product. Rephasing any intermediate basis state changes one entering amplitude and the opposite phase in the leaving amplitude, so their product and final prediction are invariant. Unitary transition matrices preserve the sum of exhaustive outcome probabilities.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The simple discrete sum assumes a complete orthonormal intermediate basis and closed coherent evolution between stages. Continuous alternatives require integrals, interactions require a Hamiltonian, and uncontrolled environments require density matrices or enlarged state spaces.</p>",
    "heading": "Where the approximation holds"
   },
   {
    "body": "<p>One must not decide \"add or multiply\" by looking only at a diagram. Multiply stages within one alternative, add amplitudes across indistinguishable alternatives, and add probabilities only across distinguishable complete outcomes.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>These rules underlie optical networks, quantum circuits, path integrals, perturbation theory, scattering, spectroscopy, and every multistep quantum process.</p>",
    "heading": "Application"
   },
   {
    "body": "<p>For free propagation in three dimensions, the far-field amplitude from a localized source has the characteristic form <i>A(r) ∝ </i><span class=\"fl-inline\">e^{ipr/\\hbar}</span><i>/r</i>. The exponential advances phase by momentum times path length divided by ℏ; the factor <i>1/r</i> makes the probability flux spread over an area proportional to <i>r<sup>2</sup></i>. Sequential propagation amplitudes multiply, while amplitudes associated with indistinguishable intermediate positions are integrated. This is the continuous version of matrix multiplication.</p><span class=\"fl-display\">\\mathcal A(\\mathbf r_f\\leftarrow\\mathbf r_i)\\propto\\frac{e^{ip|\\mathbf r_f-\\mathbf r_i|/\\hbar }}{|\\mathbf r_f-\\mathbf r_i|}</span><p>A two-particle amplitude is not generally two separate waves in ordinary three-space. It is a function on configuration space, <i>Ψ(</i> <b><i>r</i></b><i><sub>1</sub>,</i> <b><i>r</i></b><i><sub>2</sub>)</i>, with six spatial variables before spin is included. When two particles are independently prepared and do not interact, a product <i>ψ(</i> <b><i>r</i></b><i><sub>1</sub>)χ(</i> <b><i>r</i></b><i><sub>2</sub>)</i> is possible, and independent transition amplitudes multiply. Interaction or exchange symmetry can make the total state nonfactorizable. Treating one six-variable amplitude as two permanently labelled classical waves would lose precisely the correlations the formalism is designed to predict.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-03T-05-23.webp\" alt=\"Amplitude Rules · Alternative paths · add amplitudes · Successive steps · multiply amplitudes · a · b\"></button><figcaption>Sequential stages multiply while indistinguishable alternative chains add before probability is formed.</figcaption></figure><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-03T-05-24.webp\" alt=\"Probability Tree Quantum · start · a · b · c · d · e · event · multiply along each history, add across alternatives, then take magnitude squared\"></button><figcaption>A quantum alternative tree distinguishes coherent branches from branches carrying orthogonal records.</figcaption></figure>",
    "heading": "Working through the argument"
   },
   {
    "body": "<p>A photon polarized horizontally meets a vertical analyzer. Transmission is zero because their polarization vectors have zero overlap. Insert an ideal polarizer at angle <span class=\"fl-inline\">\\theta</span> to the horizontal between them. What is the probability that a photon passes both of the final two filters?</p><p>The middle filter transmits with amplitude <span class=\"fl-inline\">\\cos\\theta</span> and prepares polarization along its own axis. The last filter contributes <span class=\"fl-inline\">\\cos(90^\\circ-\\theta)=\\sin\\theta</span>. Multiply the amplitudes along the one transmitted history.</p><span class=\"fl-display\">P=|\\cos\\theta\\sin\\theta|^2=\\tfrac14\\sin^2(2\\theta).</span><p>At <span class=\"fl-inline\">45^\\circ</span>, half the photons pass the middle filter and half of those pass the last one. One quarter of the original photons emerge. The intervening filter has changed the state reaching the analyzer.</p>",
    "heading": "Worked example - A middle filter that lets light through crossed filters",
    "kind": "example"
   },
   {
    "body": "<p>Replace the middle filter with a lossless splitter that separates the two diagonal polarizations and then recombines them coherently with no relative phase. How many photons pass the vertical analyzer now?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Both diagonal alternatives now reach the analyzer. Their horizontal-to-vertical amplitudes are <span class=\"fl-inline\">+1/2</span> and <span class=\"fl-inline\">-1/2</span> for a consistent choice of axes. They cancel when the paths are perfectly recombined, so the initial horizontal polarization is recovered and transmission is zero.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The two-slit interference pattern",
  "page": 7,
  "groups": [
   {
    "body": "<p>How do propagation amplitudes from two apertures determine the shape, spacing, envelope, and visibility of a measured two-slit distribution?</p>"
   },
   {
    "body": "<p>A monochromatic coherent source illuminates two narrow slits separated by <i>d</i>. At screen coordinate <i>x</i> a propagation amplitude comes from each slit. In the Fraunhofer and paraxial approximations, the relative phase is <i>δ(x)≈ kdx/L</i>. Finite slit width <i>a</i> contributes a single-slit diffraction envelope. Unequal illumination and partial coherence modify visibility.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">P(x)=|\\phi _1(x)+\\phi _2(x)|^2=P_1+P_2+2\\sqrt{P_1P_2}\\cos \\delta (x),\\quad\\Delta x\\approx\\frac{\\lambda  L}d</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Write <i>φ<sub>j</sub>=√(P<sub>j</sub>)</i><span class=\"fl-inline\">e^{i\\theta_j}</span> and expand the absolute square. The phase difference follows from path difference <i>r<sub>2</sub>-r<sub>1</sub>≈ dx/L</i>, so adjacent maxima occur when <i>δ</i> changes by <i>2π</i>. For equal narrow-slit contributions the interference factor is proportional to <i>cos<sup>2</sup>(π dx/(λ L))</i>. A rectangular slit of width <i>a</i> multiplies this by an envelope proportional to <i>[sinβ/β]<sup>2</sup></i>, with <i>β=π ax/(λ L)</i>. A complex coherence factor <i>γ</i> multiplies the cross term in a partially coherent source.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The pattern is a map of phase difference, not a classical histogram of pre-existing slit choices. Dark fringes are locations where the two event amplitudes cancel. The envelope records the continuum of alternative points across each finite slit; the rapid fringes record interference between slit centers.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Closing one slit removes the cross term and leaves its diffraction pattern. Equal balanced paths allow unit visibility; path imbalance or <i>|γ|&lt;1</i> reduces it. Increasing <i>L</i> or <i>λ</i> increases spacing; increasing <i>d</i> decreases spacing. Total normalized probability remains one after the full aperture propagation is normalized.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The stated formulas assume far-field, scalar, monochromatic, stable geometry, and detector resolution finer than the fringes. Near-field Fresnel diffraction, vector polarization, finite source extent, path records, and detector convolution require refinements.</p>",
    "heading": "Where the approximation holds"
   },
   {
    "body": "<p>A dark fringe is not a forbidden geometric path or a repulsive-force region. It is a low probability produced by cancellation of complete event amplitudes.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Two-slit phasors provide a universal model for interferometers, coherent imaging, phase sensing, and quantum-control sequences.</p>",
    "heading": "Application"
   },
   {
    "body": "<p>The chapter's photon-marker algebra is more revealing than an ordinary fringe-spacing calculation. Let <i>φ<sub>1</sub>(x)</i> and <i>φ<sub>2</sub>(x)</i> be electron amplitudes for the two slits. Suppose a photon detector outcome <i>A</i> has response amplitudes <i>a</i> for light from slit 1 and <i>b</i> for light from slit 2. The amplitude for the complete event \"electron at <i>x</i>, photon at <i>A</i>\" is <i>aφ<sub>1</sub>+bφ<sub>2</sub></i>. A complementary photon outcome <i>B</i> can have amplitude <i>bφ<sub>1</sub>+aφ<sub>2</sub></i>. Because <i>A</i> and <i>B</i> are distinct final photon records, an unsorted electron histogram is</p><span class=\"fl-display\">P(x)=|a\\phi _1+b\\phi _2|^2+|b\\phi _1+a\\phi _2|^2</span><p>If <i>a≈ b</i>, the photon outcomes carry little path information and strong interference can remain. If one coefficient dominates in each detector channel, the photon resolves the slit and the unsorted cross term disappears after summing the distinct record probabilities. Ignoring a photon readout does not authorize adding its amplitudes: physically different final states require a probability sum. Partial optical resolution yields intermediate visibility and can produce complementary conditional patterns in the two sorted photon channels.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-03T-09-19.webp\" alt=\"Phasor Interference · Re · Im · a1 · a2 · Re · Im · total · relative phase controls the length of the resultant amplitude\"></button><figcaption>Complex phasors show how relative phase controls enhancement and cancellation.</figcaption></figure><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-03T-09-20.webp\" alt=\"Two Slit Pattern · S · screen · P · the screen pattern is the squared magnitude of the path-amplitude sum\"></button><figcaption>Fine two-slit fringes lie inside a finite-aperture diffraction envelope.</figcaption></figure>",
    "heading": "Working through the argument"
   },
   {
    "body": "<p>A screen has probability density <span class=\"fl-inline\">p(x)=p_0[1+\\cos(2\\pi x/d)]</span> over a region with almost constant envelope. A detector centered at <span class=\"fl-inline\">x_0</span> averages uniformly across width <span class=\"fl-inline\">w</span>. What contrast remains when <span class=\"fl-inline\">w=d/2</span>?</p><p>Integrate between <span class=\"fl-inline\">x_0-w/2</span> and <span class=\"fl-inline\">x_0+w/2</span>, then divide by the width. The constant part stays fixed. The difference of the sine at the two edges gives</p><span class=\"fl-display\">\\bar p=p_0\\left[1+\\frac{\\sin(\\pi w/d)}{\\pi w/d}\\cos\\left(\\frac{2\\pi x_0}{d}\\right)\\right].</span><p>For half a fringe the coefficient is <span class=\"fl-inline\">2/\\pi\\simeq0.637</span>. The measured minimum is now about <span class=\"fl-inline\">0.363p_0</span>, even if the actual density vanishes exactly at its center. Limited resolution alone can reduce fringe visibility.</p>",
    "heading": "Worked example - Why a broad detector washes out narrow fringes",
    "kind": "example"
   },
   {
    "body": "<p>What happens for a detector one full period wide? How could you distinguish this effect from loss of coherence at the source?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Averaging one period gives a zero cosine contribution for every detector position. Repeat with a narrower detector under the same source conditions. Recovery of contrast following the width factor supports spatial averaging as the cause. A completely incoherent source would still show no such fringes.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Scattering from a crystal",
  "page": 11,
  "groups": [
   {
    "body": "<p>How do the amplitude sum rules turn a periodic array of scattering centers into sharp diffraction peaks and systematic absences?</p>"
   },
   {
    "body": "<p>An incident plane-wave amplitude scatters weakly and elastically from lattice sites <b><i>R</i></b><i><sub>n</sub></i> and basis positions <b><i>r</i></b><i><sub>s</sub></i>. In the first Born or single-scattering approximation, each site contributes an amplitude with phase set by wave-vector transfer <b><i>q</i></b> <i>=</i> <b><i>k</i></b><i><sub>f</sub>-</i> <b><i>k</i></b><i><sub>i</sub></i>. The total is a coherent sum because the final detector event does not reveal which identical site scattered the particle.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">\\mathcal A(\\mathbf q)=\\sum_{n,s}f_s(\\mathbf q)e^{-i\\mathbf q\\cdot (\\mathbf R_n+\\mathbf r_s)}=L(\\mathbf q)F(\\mathbf q),\\quad I(\\mathbf q)\\propto|\\mathcal A(\\mathbf q)|^2</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Factor the sum into a lattice factor <i>L=Σ<sub>n</sub></i><span class=\"fl-inline\">e^{-i\\mathbf{q}\\cdot\\mathbf{R}_n}</span> and a basis structure factor <i>F=Σ<sub>s</sub>f<sub>s</sub></i><span class=\"fl-inline\">e^{-i\\mathbf{q}\\cdot\\mathbf{r}_s}</span>. Translational periodicity makes the lattice phasors align when <b><i>q</i></b> <i>=</i> <b><i>G</i></b>, a reciprocal-lattice vector. At those transfers, the amplitude grows roughly with the number of coherent cells and the local peak intensity roughly with its square. The basis factor can reinforce or cancel a permitted lattice peak. Finite size replaces ideal delta peaks by narrow functions whose widths scale inversely with crystal dimensions.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Diffraction applies the sum rule across spatial alternatives. A single count transfers a definite measured momentum, but the probability of that count is controlled by a coherent amplitude from many sites. Systematic absences reveal relative basis positions because amplitudes, not intensities, cancel.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>A one-site crystal has no sharp lattice selection. Increasing coherent cell count sharpens peaks. Translating the entire crystal multiplies amplitude by one phase and changes no intensity. At <b><i>q</i></b> <i>=0</i>, identical positive scattering strengths add constructively. Momentum and energy conservation must hold for elastic scattering.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Multiple scattering, absorption, inelastic phonons, thermal motion, disorder, finite coherence, and spin-dependent scattering can invalidate the simple factorization or alter intensities.</p>",
    "heading": "Where the approximation holds"
   },
   {
    "body": "<p>A diffraction spot does not identify a particular atom as the scatterer. If the atom were reliably tagged, the alternatives would become distinguishable and the coherent lattice cross terms would change.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The lattice-basis separation is central to crystallography, neutron scattering, electron diffraction, condensed-matter band structure, and coherent imaging.</p>",
    "heading": "Application"
   },
   {
    "body": "<p>Neutron scattering adds an internal marker to the crystal sum. A neutron can scatter without flipping its spin, leaving the target nuclei in the same internal state for all candidate lattice sites. Those site alternatives remain indistinguishable and their amplitudes reinforce into sharp coherent Bragg peaks. In a spin-flip event, angular momentum is transferred to a particular nucleus. The final crystal states corresponding to different flipped nuclei are orthogonal site records, so their probabilities add and the scattering is spread into a diffuse background instead of the same <i>N<sup>2</sup></i>-enhanced peaks.</p><span class=\"fl-display\">P_\\mathrm{coherent}=\\left|\\sum_n A_n\\right|^2,\\quad P_\\mathrm{marked}=\\sum_n |A_n|^2</span><p>The distinction persists even if the experimenter never reads which nucleus flipped: the information resides in the crystal state. A later coherent manipulation could in principle test the record overlap. The example exposes the physical meaning of \"which atom scattered\" and shows why spin-dependent neutron data can separate coherent structure from incoherent background.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-03T-12-13.webp\" alt=\"Crystal Scattering Paths · S D · every indistinguishable scattering site contributes a phase-dependent amplitude\"></button><figcaption>Lattice-site paths align at reciprocal vectors while basis amplitudes set peak strengths.</figcaption></figure>",
    "heading": "Working through the argument"
   },
   {
    "body": "<p>Eight identical equally spaced scattering centers contribute amplitudes <span class=\"fl-inline\">f e^{in\\delta}</span> for <span class=\"fl-inline\">n=0</span> through 7. At an angle where <span class=\"fl-inline\">\\delta=\\pi/2</span>, what happens to the intensity if one center is removed? Assume weak single scattering and unchanged amplitudes at the remaining sites.</p><p>Each group of four contributes <span class=\"fl-inline\">f(1+i-1-i)=0</span>. With all eight present this is an exact minimum. If the missing center is site <span class=\"fl-inline\">m</span>, subtract its contribution from the original zero.</p><span class=\"fl-display\">\\mathcal A_{\\rm defect}=-f e^{im\\pi/2},\\qquad I_{\\rm defect}\\propto |f|^2.</span><p>At a principal maximum all seven remaining contributions are in phase and the intensity is proportional to <span class=\"fl-inline\">49|f|^2</span>. The old minimum therefore has one forty-ninth of the new peak intensity. Its intensity alone cannot locate the missing site because <span class=\"fl-inline\">m</span> enters only through a phase.</p>",
    "heading": "Worked example - One missing scatterer at a diffraction minimum",
    "kind": "example"
   },
   {
    "body": "<p>Remove two centers separated by two lattice spacings. What is the intensity at this same angle? What if their separation is four spacings?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>For separation two, the missing phasors differ by <span class=\"fl-inline\">\\pi</span> and cancel, leaving zero intensity. For separation four they differ by <span class=\"fl-inline\">2\\pi</span> and add, leaving a residual amplitude of magnitude <span class=\"fl-inline\">2|f|</span> and an intensity proportional to <span class=\"fl-inline\">4|f|^2</span>.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Identical particles",
  "page": 14,
  "groups": [
   {
    "body": "<p>Why do two-particle processes acquire exchange interference when no physical measurement can label which identical particle is which?</p>"
   },
   {
    "body": "<p>Prepare two identical particles in single-particle input states <i>a,b</i> and detect one particle in each output state <i>c,d</i>. There are two alternatives: direct assignment <i>a→ c,b→ d</i> and exchange assignment <i>a→ d,b→ c</i>. If no complete internal or environmental record distinguishes them, their amplitudes combine. In three-dimensional ordinary quantum mechanics, exchange twice must return the original amplitude, leading to a relative factor <i>+1</i> for bosons or <i>-1</i> for fermions.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">\\mathcal A_{cd}=\\mathcal A(a\\to c)\\mathcal A(b\\to d)\\pm\\mathcal A(a\\to d)\\mathcal A(b\\to c),\\quad P_{cd}=|\\mathcal A_{cd}|^2</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Use the product rule within each two-particle assignment and the sum rule across indistinguishable assignments. The probability includes an exchange cross term. If every one-particle transition amplitude is the same, the boson plus sign doubles total amplitude and enhances coincidence relative to distinguishable particles, whereas the fermion minus sign cancels occupation of the same complete one-particle state. Exchanging labels twice multiplies the state by <i>η<sup>2</sup></i>; consistency requires <i>η<sup>2</sup>=1</i>, hence <i>η=±1</i> in this setting. A hidden distinguishing degree of freedom makes the complete states different and reduces or removes exchange interference.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Exchange is not a force and does not require the particles to collide. It is a consequence of the state space for identical objects and the impossibility of attaching persistent physical names to them. Only complete states matter: two electrons with orthogonal spin states can be distinguishable in a spin-resolving context even if spatial wave packets overlap.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Relabelling dummy particle indices cannot change predictions. The fermionic amplitude vanishes when both final complete one-particle states are identical. If input or output internal states become orthogonal records, the probability approaches the distinguishable direct-plus-exchange probability sum without a cross term.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The <i>±</i> classification applies to ordinary bosons and fermions in three spatial dimensions. Two-dimensional systems permit anyonic exchange phases. Composite particles behave bosonically or fermionically only within regimes where internal structure is not resolved.</p>",
    "heading": "Where the approximation holds"
   },
   {
    "body": "<p>\"Identical\" means identical in all intrinsic properties; it does not mean two prepared wave packets occupy the same state. Exchange interference depends on overlap of the complete alternatives.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Exchange amplitudes explain bunching, antibunching, Pauli exclusion, chemical structure, quantum statistics, and two-particle interferometry.</p>",
    "heading": "Application"
   },
   {
    "body": "<p>For elastic scattering of two identical particles, let <i>f(θ)</i> be the direct scattering amplitude and <i>f(π-θ)</i> the exchanged assignment. Spinless bosons require the symmetric probability <i>|f(θ)+f(π-θ)|<sup>2</sup></i>. Parallel-spin identical fermions have a symmetric spin state, so their spatial amplitude is antisymmetric and the probability is <i>|f(θ)-f(π-θ)|<sup>2</sup></i>. Distinguishable particles instead give <i>|f(θ)|<sup>2</sup>+|f(π-θ)|<sup>2</sup></i> because the assignments lead to distinguishable complete outcomes.</p><p>At <i>90<sup>°</sup></i>, the direct and exchange amplitudes are equal. Bosons are enhanced by a factor of two relative to the distinguishable probability, while parallel-spin fermions are completely suppressed. Opposite-spin product states can label the assignments if spin is resolved; singlet and triplet postselection instead selects symmetric and antisymmetric spatial combinations. For an unpolarized spin-one-half fermion beam, one quarter of pairs are in the singlet sector and three quarters in triplet sectors, giving</p><span class=\"fl-display\">I_\\mathrm{unpol}=\\frac14|f(\\theta )+f(\\pi-\\theta )|^2+\\frac34|f(\\theta )-f(\\pi-\\theta )|^2</span><p>These weights make exchange statistics an experimentally testable angular pattern rather than an abstract relabelling rule.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-03T-16-20.webp\" alt=\"Identical Exchange Paths · 1 · 2 · A · B · direct · 1 · 2 · A · B · exchange · when labels cannot be observed, direct and exchanged alternatives interfere\"></button><figcaption>Direct and exchanged assignments interfere with bosonic plus or fermionic minus symmetry.</figcaption></figure>",
    "heading": "Working through the argument"
   },
   {
    "body": "<p>One particle enters each input of a symmetric lossless splitter. Each transmission amplitude is <span class=\"fl-inline\">1/\\sqrt2</span> and each reflection amplitude is <span class=\"fl-inline\">i/\\sqrt2</span>. Find the probability of one particle at each output when the two incident packets overlap perfectly.</p><p>Two assignments give that final count. Both particles may transmit, with product <span class=\"fl-inline\">1/2</span>, or both reflect, with product <span class=\"fl-inline\">-1/2</span>. For identical bosons in the same internal state the assignments add. For identical spin-polarized fermions they subtract.</p><span class=\"fl-display\">P_{\\rm B}=|1/2-1/2|^2=0,\\qquad P_{\\rm F}=|1/2+1/2|^2=1.</span><p>The relative sign comes from exchange symmetry. If internal labels identify the two assignments, their probabilities add instead, giving <span class=\"fl-inline\">1/4+1/4=1/2</span>. No interaction between particles is required.</p>",
    "heading": "Worked example - Exchange interference at a balanced splitter",
    "kind": "example"
   },
   {
    "body": "<p>Delay one incident packet until there is no temporal overlap, and let each counting window still contain both arrivals. Does a counter that ignores arrival time restore the simultaneous-packet result?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>No. Early and late outgoing wave packets occupy distinguishable temporal modes. Summing over unread arrival times adds probabilities for orthogonal records. In the nonoverlap limit either species gives one particle per output in half the trials.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 17,
  "groups": [
   {
    "body": "<p><b>Problem.</b> An input reaches output <i>f</i> through intermediate states 1 and 2 with amplitudes <i>a<sub>1</sub>,a<sub>2</sub></i> and <i>b<sub>1</sub>,b<sub>2</sub></i>.</p><p><b>Representation choice.</b> Multiply along each chain and add the unobserved chains.</p><p><b>Worked solution.</b> <i>A<sub>f</sub>=b<sub>1</sub>a<sub>1</sub>+b<sub>2</sub>a<sub>2</sub></i>, so <i>P<sub>f</sub>=|b<sub>1</sub>a<sub>1</sub>+b<sub>2</sub>a<sub>2</sub>|<sup>2</sup></i>.</p><p><b>Interpretation.</b> Relative phase between products controls interference.</p><p><b>Independent verification.</b> If either chain vanishes the single-chain result is recovered.</p><p><b>Extension.</b> A measured intermediate state changes the unsorted result to a probability sum.</p><p><b>Blank-page replay.</b> For Example 1, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Multiply along each chain and add the unobserved chains.-and obtain the result with units or normalization visible. Next explain why the interpretation, Relative phase between products controls interference., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 1 - Two-stage amplitude",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Change basis state <i>|j</i>⟩<i>→ </i><span class=\"fl-inline\">e^{i\\chi_j}</span><i>|j</i>⟩. Show a two-stage prediction is invariant.</p><p><b>Representation choice.</b> Track phases in entering and leaving matrix elements.</p><p><b>Worked solution.</b> <span class=\"fl-inline\">A(j\\leftarrow i)</span> gains <span class=\"fl-inline\">e^{-i\\chi_j}</span> or the consistent conjugate factor, while <span class=\"fl-inline\">A(f\\leftarrow j)</span> gains the inverse, so their product is unchanged.</p><p><b>Interpretation.</b> Intermediate basis phase is convention, not observable.</p><p><b>Independent verification.</b> The final chain product is exactly invariant.</p><p><b>Extension.</b> A relative physical phase plate is different because it changes propagation, not merely labels.</p><p><b>Blank-page replay.</b> For Example 2, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Track phases in entering and leaving matrix elements.-and obtain the result with units or normalization visible. Next explain why the interpretation, Intermediate basis phase is convention, not observable., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 2 - Intermediate rephasing",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two equal chain amplitudes reach one output with relative phase <i>π</i>.</p><p><b>Representation choice.</b> Add chain amplitudes before squaring.</p><p><b>Worked solution.</b> <i>A=A-A=0</i>, so that output probability is zero; unitarity directs probability to the complementary output.</p><p><b>Interpretation.</b> An unavailable detector count can be caused by alternative cancellation.</p><p><b>Independent verification.</b> Total output probabilities remain one.</p><p><b>Extension.</b> Marking a path removes perfect cancellation in the unsorted data.</p><p><b>Blank-page replay.</b> For Example 3, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Add chain amplitudes before squaring.-and obtain the result with units or normalization visible. Next explain why the interpretation, An unavailable detector count can be caused by alternative cancellation., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 3 - Mach-Zehnder cancellation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Use <i>λ=500 nm</i>, <i>L=2.0 m</i>, and <i>d=0.50 mm</i>.</p><p><b>Representation choice.</b> Apply <i>Δ x=λ L/d</i>.</p><p><b>Worked solution.</b> <i>Δ x=2.0×10<sup>−3</sup> m=2.0 mm</i>.</p><p><b>Interpretation.</b> The detector must resolve submillimeter-to-millimeter structure.</p><p><b>Independent verification.</b> Spacing scales correctly with all three parameters.</p><p><b>Extension.</b> Near-field placement requires Fresnel propagation.</p><p><b>Blank-page replay.</b> For Example 4, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Apply <i>Δ x=λ L/d</i>.-and obtain the result with units or normalization visible. Next explain why the interpretation, The detector must resolve submillimeter-to-millimeter structure., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 4 - Two-slit spacing",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> One slit contributes probability four times the other at a point in the envelope. Find ideal visibility.</p><p><b>Representation choice.</b> Amplitude magnitudes are in ratio two to one.</p><p><b>Worked solution.</b> <i>V=2ab/(a<sup>2</sup>+b<sup>2</sup>)=4/5=0.80</i>.</p><p><b>Interpretation.</b> Intensity imbalance prevents zero minima.</p><p><b>Independent verification.</b> The result lies between zero and one.</p><p><b>Extension.</b> Partial coherence multiplies the numerator by <i>|γ|</i>.</p><p><b>Blank-page replay.</b> For Example 5, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Amplitude magnitudes are in ratio two to one.-and obtain the result with units or normalization visible. Next explain why the interpretation, Intensity imbalance prevents zero minima., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 5 - Unequal two-slit visibility",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A rectangular slit has width <i>a</i>. Locate first far-field envelope zero.</p><p><b>Representation choice.</b> Set <i>β=π asinθ/λ=π</i>.</p><p><b>Worked solution.</b> <i>asinθ=λ</i>, or <i>x≈λ L/a</i> for small angle.</p><p><b>Interpretation.</b> Interference fringes outside this envelope are suppressed.</p><p><b>Independent verification.</b> Wider slit makes narrower envelope.</p><p><b>Extension.</b> Missing orders occur when a two-slit maximum coincides with an envelope zero.</p><p><b>Blank-page replay.</b> For Example 6, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Set <i>β=π asinθ/λ=π</i>.-and obtain the result with units or normalization visible. Next explain why the interpretation, Interference fringes outside this envelope are suppressed., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 6 - Finite slit envelope",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Equal route amplitudes have phases <i>0,2π/3,4π/3</i>.</p><p><b>Representation choice.</b> Draw three phasors or sum roots of unity.</p><p><b>Worked solution.</b> The amplitude sum is zero and so is the event probability.</p><p><b>Interpretation.</b> Adding a third available route can eliminate, not merely increase, a probability.</p><p><b>Independent verification.</b> Rotating all phases together preserves cancellation.</p><p><b>Extension.</b> Marking one route changes the complete event structure and spoils full cancellation.</p><p><b>Blank-page replay.</b> For Example 7, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Draw three phasors or sum roots of unity.-and obtain the result with units or normalization visible. Next explain why the interpretation, Adding a third available route can eliminate, not merely increase, a probability., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 7 - Three coherent routes",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Sum amplitudes from <i>N</i> sites separated by <i>a</i> for transfer <i>q</i>.</p><p><b>Representation choice.</b> Use a finite geometric series with phase <i>qa</i>.</p><p><b>Worked solution.</b> <i>L=e<sup>−i(N-1)qa/2</sup>sin(Nqa/2)/sin(qa/2)</i>. Peaks occur at <i>qa=2π m</i>.</p><p><b>Interpretation.</b> Peak sharpness comes from many phasors maintaining alignment.</p><p><b>Independent verification.</b> The limiting peak amplitude is <i>N</i>.</p><p><b>Extension.</b> Random site displacements reduce coherent peaks.</p><p><b>Blank-page replay.</b> For Example 8, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Use a finite geometric series with phase <i>qa</i>.-and obtain the result with units or normalization visible. Next explain why the interpretation, Peak sharpness comes from many phasors maintaining alignment., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 8 - One-dimensional lattice factor",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Equal scatterers sit at <i>0</i> and <i>a/2</i> in a one-dimensional cell. Evaluate basis factor at <i>G=2π m/a</i>.</p><p><b>Representation choice.</b> Add two basis amplitudes.</p><p><b>Worked solution.</b> <i>F=f[1+e<sup>−iπ m</sup>]=f[1+(-1)<sup>m</sup>]</i>, so odd <i>m</i> peaks vanish and even <i>m</i> peaks have amplitude <i>2f</i>.</p><p><b>Interpretation.</b> Systematic absence is coherent cancellation inside the cell.</p><p><b>Independent verification.</b> At <i>m=0</i>, amplitudes add.</p><p><b>Extension.</b> Unequal scatterers make odd peaks weak rather than zero.</p><p><b>Blank-page replay.</b> For Example 9, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Add two basis amplitudes.-and obtain the result with units or normalization visible. Next explain why the interpretation, Systematic absence is coherent cancellation inside the cell., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 9 - Two-atom structure-factor extinction",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Translate every scatterer by <b><i>r</i></b><i><sub>0</sub></i>. What happens to intensity?</p><p><b>Representation choice.</b> Factor the common phase from the amplitude sum.</p><p><b>Worked solution.</b> <i>A' =</i><span class=\"fl-inline\">e^{-i\\mathbf{q}\\cdot\\mathbf{r}_0}</span><i>A</i>, so <i>|A'|<sup>2</sup>=|A|<sup>2</sup></i>.</p><p><b>Interpretation.</b> Absolute crystal origin is a phase convention for intensity diffraction.</p><p><b>Independent verification.</b> The multiplier has unit magnitude.</p><p><b>Extension.</b> Interferometric comparison with an external reference can make translation phase observable.</p><p><b>Blank-page replay.</b> For Example 10, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Factor the common phase from the amplitude sum.-and obtain the result with units or normalization visible. Next explain why the interpretation, Absolute crystal origin is a phase convention for intensity diffraction., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 10 - Crystal translation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Direct and exchange two-particle amplitudes are both <i>A</i>. Compare bosons with distinguishable particles.</p><p><b>Representation choice.</b> Bosons add amplitudes; distinguishable assignments add probabilities.</p><p><b>Worked solution.</b> Bosons give <i>|A+A|<sup>2</sup>=4|A|<sup>2</sup></i>. Distinguishable alternatives give <i>|A|<sup>2</sup>+|A|<sup>2</sup>=2|A|<sup>2</sup></i>, so the local coincidence weight is enhanced by factor two.</p><p><b>Interpretation.</b> Enhancement is exchange interference, not an attractive force.</p><p><b>Independent verification.</b> The comparison uses the same single-assignment amplitude.</p><p><b>Extension.</b> Normalization across all outputs must accompany a full experimental prediction.</p><p><b>Blank-page replay.</b> For Example 11, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Bosons add amplitudes; distinguishable assignments add probabilities.-and obtain the result with units or normalization visible. Next explain why the interpretation, Enhancement is exchange interference, not an attractive force., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 11 - Boson exchange enhancement",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two identical fermions are proposed to occupy the same complete one-particle output state.</p><p><b>Representation choice.</b> Direct and exchange assignments are equal but enter with opposite signs.</p><p><b>Worked solution.</b> <i>A=A-A=0</i>. The state is excluded.</p><p><b>Interpretation.</b> Pauli exclusion follows from antisymmetry of complete states.</p><p><b>Independent verification.</b> Exchanging twice restores the original sign.</p><p><b>Extension.</b> Orthogonal spin states are different complete states and need not be excluded from the same spatial orbital.</p><p><b>Blank-page replay.</b> For Example 12, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Direct and exchange assignments are equal but enter with opposite signs.-and obtain the result with units or normalization visible. Next explain why the interpretation, Pauli exclusion follows from antisymmetry of complete states., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 12 - Fermion same-state cancellation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two particles have internal states with overlap magnitude <i>s</i>. How does exchange interference change qualitatively?</p><p><b>Representation choice.</b> Keep internal-state overlap in the direct-exchange cross term.</p><p><b>Worked solution.</b> The cross term is reduced by the appropriate overlap product, often <i>|s|<sup>2</sup></i> for pure internal states. It vanishes for orthogonal internal labels and is maximal for identical internal states.</p><p><b>Interpretation.</b> Distinguishability is continuous when internal states partially overlap.</p><p><b>Independent verification.</b> The zero- and unit-overlap limits recover distinguishable and identical behavior.</p><p><b>Extension.</b> Mixed internal states require density-matrix overlap measures.</p><p><b>Blank-page replay.</b> For Example 13, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Keep internal-state overlap in the direct-exchange cross term.-and obtain the result with units or normalization visible. Next explain why the interpretation, Distinguishability is continuous when internal states partially overlap., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 13 - Partial distinguishability of identical particles",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two identical particles use spatially separated paths that later meet only at detectors. Can exchange interference occur?</p><p><b>Representation choice.</b> Ask whether final assignments are distinguishable, not whether trajectories collide.</p><p><b>Worked solution.</b> If direct and exchanged assignments lead to the same complete detection record, their amplitudes combine even without a localized collision.</p><p><b>Interpretation.</b> Exchange is state-space symmetry, not a new force.</p><p><b>Independent verification.</b> Adding a persistent path label removes the cross term.</p><p><b>Extension.</b> Two-particle interferometers test this through coincidence statistics.</p><p><b>Blank-page replay.</b> For Example 14, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Ask whether final assignments are distinguishable, not whether trajectories collide.-and obtain the result with units or normalization visible. Next explain why the interpretation, Exchange is state-space symmetry, not a new force., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 14 - Exchange is not collision",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> When do amplitudes multiply?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Along successive stages that must all occur in one alternative chain.</p>"
   },
   {
    "body": "<p><b>Question.</b> When do amplitudes add?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Across indistinguishable alternatives leading to the same complete final event.</p>"
   },
   {
    "body": "<p><b>Question.</b> What changes if an intermediate outcome is recorded?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Different record states make complete alternatives distinguishable, so unsorted probabilities add.</p>"
   },
   {
    "body": "<p><b>Question.</b> What fixes two-slit spacing?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Relative phase gradient, giving approximately <i>λ L/d</i> in the far field.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can a lattice peak scale strongly with cell count?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Site amplitudes align at reciprocal vectors before the absolute square.</p>"
   },
   {
    "body": "<p><b>Question.</b> What causes systematic absences?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Cancellation among basis amplitudes inside the unit cell.</p>"
   },
   {
    "body": "<p><b>Question.</b> What are the two assignments for identical particles?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Direct and exchange mappings between two input and two output one-particle states.</p>"
   },
   {
    "body": "<p><b>Question.</b> When does fermionic exchange cancel?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> When direct and exchange amplitudes are equal for the same complete one-particle final state.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 26,
  "groups": [
   {
    "body": "<p>The most common procedural mistake is to square each coherent route before summing; that deletes the interference cross terms. A related mistake is to sum amplitudes from alternatives carrying distinguishable records. In diffraction, a peak is not proof that one known site scattered the particle; it is generated by many site amplitudes. A structure-factor absence is cancellation, not missing atoms. For identical particles, exchange is neither a mechanical force nor a physical swapping motion. It is interference between complete direct and exchange assignments. Orthogonal spin or internal labels can make assignments distinguishable, and fermionic exclusion applies to the complete one-particle state rather than spatial position alone.</p>",
    "heading": "Misconception repair across the chapter",
    "kind": "alert"
   },
   {
    "body": "<p>Quantum composition follows three ordered operations: multiply amplitudes along each sequential chain, add chain amplitudes across indistinguishable alternatives, and take the absolute square for the specified final event. Physical records alter the event definition and therefore the sum rule. Two-slit fringes, crystal peaks, and identical-particle exchange are all manifestations of this same grammar. Aperture geometry controls phase and envelopes; lattice periodicity controls reciprocal-vector reinforcement; exchange symmetry supplies plus or minus signs to direct and exchange products. Normalization and basis-phase invariance provide essential checks.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "body": "<ul><li><b>3-1 The laws for combining amplitudes:</b> <span class=\"fl-inline\">A(f\\leftarrow i)=\\sum_j A(f\\leftarrow j)A(j\\leftarrow i)</span>, <span class=\"fl-inline\">P(f\\mid i)=|A(f\\leftarrow i)|^2</span></li><li><b>3-2 The two-slit interference pattern:</b> <i>P(x)=|φ<sub>1</sub>(x)+φ<sub>2</sub>(x)|<sup>2</sup>=P<sub>1</sub>+P<sub>2</sub>+2√(P<sub>1</sub>P<sub>2</sub>)cosδ(x), Δ x≈(λ L)/(d)</i></li><li><b>3-3 Scattering from a crystal:</b> <i>A(</i> <b><i>q</i></b> <i>)=Σ<sub>n,s</sub>f<sub>s</sub>(</i> <b><i>q</i></b> <i>)</i><span class=\"fl-inline\">e^{-i\\mathbf{q}\\cdot(\\mathbf{R}_n +\\mathbf{r}_s)}</span><i>=L(</i> <b><i>q</i></b> <i>)F(</i> <b><i>q</i></b> <i>), I(</i> <b><i>q</i></b> <i>) ∝ |A(</i> <b><i>q</i></b> <i>)|<sup>2</sup></i></li><li><b>3-4 Identical particles:</b> <i>A<sub>cd</sub>=A(a→ c)A(b→ d)±A(a→ d)A(b→ c), P<sub>cd</sub>=|A<sub>cd</sub>|<sup>2</sup></i></li></ul>",
    "heading": "Formula sheet",
    "major": true
   },
   {
    "body": "<ul><li><b>Transition amplitude.</b> A complex number connecting a specified preparation and outcome.</li><li><b>Product rule.</b> Multiply amplitudes for successive stages within one chain.</li><li><b>Sum rule.</b> Add amplitudes for indistinguishable alternatives leading to one complete event.</li><li><b>Complete event.</b> The detector outcome together with every physical record retained in the description.</li><li><b>Intermediate basis.</b> A complete set of alternatives inserted between preparation and final detection.</li><li><b>Coherence factor.</b> A complex multiplier quantifying surviving phase relation between alternatives.</li><li><b>Fraunhofer regime.</b> The far-field approximation in which aperture patterns are Fourier transforms.</li><li><b>Diffraction envelope.</b> The broad single-aperture modulation containing finer multi-aperture fringes.</li><li><b>Lattice factor.</b> The coherent sum over unit-cell translations.</li><li><b>Structure factor.</b> The coherent sum over scatterers inside a unit cell.</li><li><b>Reciprocal vector.</b> A wave vector producing phase closure under every lattice translation.</li><li><b>Direct assignment.</b> The two-particle mapping <i>a→ c,b→ d</i>.</li><li><b>Exchange assignment.</b> The mapping <i>a→ d,b→ c</i>.</li><li><b>Boson.</b> An identical particle whose state is symmetric under exchange.</li><li><b>Fermion.</b> An identical particle whose state is antisymmetric under exchange.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
