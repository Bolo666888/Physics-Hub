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
    "body": "<p>Split the evolution between preparation <span class=\"fl-inline\">i</span> and detection <span class=\"fl-inline\">f</span> into two stages <span class=\"fl-inline\">U_1</span> and <span class=\"fl-inline\">U_2</span>. Insert the identity <span class=\"fl-inline\">\\sum_j|j\\rangle\\langle j|=I</span> between them.</p><span class=\"fl-display\">\\langle f|U_2 U_1|i\\rangle</span><span class=\"fl-display\">=\\sum_j\\langle f|U_2|j\\rangle\\langle j|U_1|i\\rangle.</span><p>This is matrix multiplication. Each product <span class=\"fl-inline\">A_j</span> is the amplitude for one chain. When the chains end with different detector records <span class=\"fl-inline\">|D_j\\rangle</span>, the final record state for outcome <span class=\"fl-inline\">f</span> is <span class=\"fl-inline\">\\sum_j A_j|D_j\\rangle</span>. Its squared length gives</p><span class=\"fl-display\">P(f)=\\sum_{k,j}A_k^* A_j\\langle D_k|D_j\\rangle.</span><p>Identical records give the coherent sum. Orthogonal records remove all terms with <span class=\"fl-inline\">j\\ne k</span>, leaving a sum of probabilities even if the experimenter reads only <span class=\"fl-inline\">f</span>.</p>",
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
    "body": "<p>For a continuous intermediate position at a fixed time, the sum becomes an integral over that position. Each integrand is still a product of amplitudes for the successive stages.</p><span class=\"fl-display\">\\langle f|U_2U_1|i\\rangle</span><span class=\"fl-display\">=\\int d^3r\\,\\langle f|U_2|\\mathbf r\\rangle\\langle\\mathbf r|U_1|i\\rangle.</span><p>A related spatial amplitude is the outgoing spherical wave from a localized source at fixed energy. In three dimensions its far-field form for momentum magnitude <span class=\"fl-inline\">p</span> is</p><span class=\"fl-display\">\\mathcal A(\\mathbf r_f\\leftarrow\\mathbf r_i)\\propto\\frac{e^{ip|\\mathbf r_f-\\mathbf r_i|/\\hbar }}{|\\mathbf r_f-\\mathbf r_i|}</span><p>Increasing the distance <span class=\"fl-inline\">r</span> by <span class=\"fl-inline\">\\Delta r</span> advances the phase by <span class=\"fl-inline\">p\\Delta r/\\hbar</span>. The <span class=\"fl-inline\">1/r</span> amplitude makes the radial flux per unit area fall as <span class=\"fl-inline\">1/r^2</span>, exactly compensating the growth of a sphere's area. This fixed-energy expression has different boundary conditions from a propagation kernel for a prescribed elapsed time.</p><p>For two particles, <span class=\"fl-inline\">\\Psi(\\mathbf r_1,\\mathbf r_2)</span> has six spatial arguments even before including spin. Distinguishable particles prepared independently and evolving independently can have the product amplitude <span class=\"fl-inline\">\\psi(\\mathbf r_1)\\chi(\\mathbf r_2)</span>. Interactions can produce correlations that no such product describes. Identical particles also require the appropriate exchange symmetry.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-03T-05-23.webp\" alt=\"Amplitude Rules · Alternative paths · add amplitudes · Successive steps · multiply amplitudes · a · b\"></button><figcaption>Sequential stages multiply while indistinguishable alternative chains add before probability is formed.</figcaption></figure><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-03T-05-24.webp\" alt=\"Probability Tree Quantum · start · a · b · c · d · e · event · multiply along each history, add across alternatives, then take magnitude squared\"></button><figcaption>A quantum alternative tree distinguishes coherent branches from branches carrying orthogonal records.</figcaption></figure>",
    "heading": "From intermediate positions to two particles"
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
   },
   {
    "heading": "Worked example - When two individual histograms hide a correlation",
    "kind": "example",
    "body": "<p>Two distinguishable particles can each arrive at <span class=\"fl-inline\">L</span> or <span class=\"fl-inline\">R</span>. Only the amplitudes for <span class=\"fl-inline\">LL</span> and <span class=\"fl-inline\">RR</span> are nonzero, and both equal <span class=\"fl-inline\">1/\\sqrt2</span>. Could the state consist of two independent particles, each equally likely to go left or right?</p><p><b>Solution.</b> The joint probabilities in the order <span class=\"fl-inline\">LL,LR,RL,RR</span> are</p><span class=\"fl-display\">\\left(\\frac12,0,0,\\frac12\\right).</span><p>Either particle alone goes left with probability <span class=\"fl-inline\">1/2</span>. Independence would give <span class=\"fl-inline\">P(LR)=P_1(L)P_2(R)=1/4</span>, contradicting the observed zero. The one-particle histograms miss the perfect agreement of the two outcomes.</p><p>For a product amplitude <span class=\"fl-inline\">A_{ij}=u_i v_j</span> the two products <span class=\"fl-inline\">A_{LL}A_{RR}</span> and <span class=\"fl-inline\">A_{LR}A_{RL}</span> must agree. Here they are <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">0</span>. Thus the given pure state cannot be factored.</p>"
   },
   {
    "heading": "Self-check · What the counters cannot tell you",
    "kind": "check",
    "body": "<p>Replace the <span class=\"fl-inline\">RR</span> amplitude by <span class=\"fl-inline\">-1/\\sqrt2</span>. Does a left-right coincidence measurement see the change? What if both detectors instead project onto <span class=\"fl-inline\">|+\\rangle=(|L\\rangle+|R\\rangle)/\\sqrt2</span>?</p>",
    "answer": "<p>In the left–right basis the sign of the <span class=\"fl-inline\">RR</span> coefficient disappears when the magnitudes are squared. In the new basis each detector contributes a projection <span class=\"fl-inline\">1/\\sqrt2</span> for either path. Thus both <span class=\"fl-inline\">LL</span> and <span class=\"fl-inline\">RR</span> contribute to the <b>same</b> coincidence,</p><span class=\"fl-display\">P_{++}=\\left|\\frac{1\\pm1}{2\\sqrt2}\\right|^2.</span><p>The original plus sign gives <span class=\"fl-inline\">1/2</span>. The changed sign gives zero. Mixing the paths before detection converts a relative sign into a count difference.</p>"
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
    "body": "<p>A monochromatic coherent source illuminates two narrow slits separated by <span class=\"fl-inline\">d</span>. Let <span class=\"fl-inline\">L</span> be the distance to the screen and <span class=\"fl-inline\">x</span> the transverse coordinate. The two complex amplitudes at <span class=\"fl-inline\">x</span> have relative phase <span class=\"fl-inline\">\\delta(x)</span>. A finite slit width <span class=\"fl-inline\">a</span> adds a diffraction envelope. Unequal illumination and incomplete coherence can both reduce the contrast.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">P(x)=|\\phi _1(x)+\\phi _2(x)|^2=P_1+P_2+2\\sqrt{P_1P_2}\\cos \\delta (x),\\quad\\Delta x\\approx\\frac{\\lambda  L}d</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Write <span class=\"fl-inline\">\\phi_j=\\sqrt{P_j}e^{i\\theta_j}</span>. Expanding the squared amplitude gives a cross term <span class=\"fl-inline\">2\\operatorname{Re}(\\phi_1^*\\phi_2)</span>. With coherent illumination and equal input phases, choose the direction of <span class=\"fl-inline\">x</span> so that in the paraxial far field</p><span class=\"fl-display\">\\delta(x)\\simeq\\frac{2\\pi d x}{\\lambda L}.</span><p>Moving by <span class=\"fl-inline\">\\lambda L/d</span> advances the phase by <span class=\"fl-inline\">2\\pi</span>. For equal uniformly illuminated rectangular slits the single-slit factor and the two-slit modulation combine to give</p><span class=\"fl-display\">\\frac{P(x)}{P(0)}</span><span class=\"fl-display\">=\\left(\\frac{\\sin\\beta}{\\beta}\\right)^2\\cos^2\\!\\left(\\frac{\\pi d x}{\\lambda L}\\right),</span><p>where <span class=\"fl-inline\">\\beta=\\pi ax/(\\lambda L)</span>. At the center use the limit <span class=\"fl-inline\">\\sin\\beta/\\beta\\to1</span>. If the relative phase also fluctuates by <span class=\"fl-inline\">\\eta</span>, the interference term is multiplied inside the real part by the average phasor <span class=\"fl-inline\">\\gamma=\\langle e^{i\\eta}\\rangle</span>.</p>",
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
    "body": "<p>Let the photon records <span class=\"fl-inline\">A,B</span> be orthogonal and the response to slit 1 be <span class=\"fl-inline\">(a,b)</span> in that basis. Take the response to slit 2 to be <span class=\"fl-inline\">(b,a)</span>, with <span class=\"fl-inline\">|a|^2+|b|^2=1</span>. For a detected electron at <span class=\"fl-inline\">x</span> and photon at <span class=\"fl-inline\">A</span>, add the two amplitudes <span class=\"fl-inline\">a\\phi_1+b\\phi_2</span>. For a photon at <span class=\"fl-inline\">B</span> the analogous sum is <span class=\"fl-inline\">b\\phi_1+a\\phi_2</span>.</p><p>The electron histogram without sorting by the photon record adds the two probabilities.</p><span class=\"fl-display\">P(x)=|a\\phi _1+b\\phi _2|^2+|b\\phi _1+a\\phi _2|^2</span><p>The coefficient multiplying <span class=\"fl-inline\">\\phi_1^*\\phi_2</span> in the expansion is the record overlap</p><span class=\"fl-display\">\\gamma=a^*b+b^*a=2\\operatorname{Re}(a^*b).</span><p>For <span class=\"fl-inline\">a=b</span> the overlap is one. When <span class=\"fl-inline\">b=0</span> each photon result identifies one slit, and the interference term vanishes. An unequal pair of nonzero real amplitudes generally leaves some interference. The relative phase of complex coefficients also matters.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-03T-09-19.webp\" alt=\"Phasor Interference · Re · Im · a1 · a2 · Re · Im · total · relative phase controls the length of the resultant amplitude\"></button><figcaption>Complex phasors show how relative phase controls enhancement and cancellation.</figcaption></figure><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-03T-09-20.webp\" alt=\"Two Slit Pattern · S · screen · P · the screen pattern is the squared magnitude of the path-amplitude sum\"></button><figcaption>Fine two-slit fringes lie inside a finite-aperture diffraction envelope.</figcaption></figure>",
    "heading": "What a photon record does to the fringes"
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
   },
   {
    "heading": "Worked example - Lost fringes with equal photon counts",
    "kind": "example",
    "body": "<p>Suppose the amplitudes of the photon marker are <span class=\"fl-inline\">a=1/\\sqrt2</span> and <span class=\"fl-inline\">b=i/\\sqrt2</span>. For each slit separately the photon is equally likely to be recorded at <span class=\"fl-inline\">A</span> or <span class=\"fl-inline\">B</span>. What happens to electron fringes when the photon records are combined?</p><p><b>Solution.</b> The overlap is <span class=\"fl-inline\">i/2-i/2=0</span>. To see the cancellation directly, let <span class=\"fl-inline\">\\phi_1=u</span> and <span class=\"fl-inline\">\\phi_2=ue^{i\\delta}</span> at a given screen position. The two joint densities are</p><span class=\"fl-display\">P_A=\\frac{|u|^2}2|1+ie^{i\\delta}|^2</span><span class=\"fl-display\">=|u|^2(1-\\sin\\delta),</span><span class=\"fl-display\">P_B=\\frac{|u|^2}2|i+e^{i\\delta}|^2</span><span class=\"fl-display\">=|u|^2(1+\\sin\\delta).</span><p>A maximum in either channel coincides with a minimum in the other. Their sum is <span class=\"fl-inline\">2|u|^2</span>, independent of <span class=\"fl-inline\">\\delta</span>. Equal counts in this photon basis conceal the phase difference between the two orthogonal marker states.</p>"
   },
   {
    "heading": "Self-check · Recovering path information",
    "kind": "check",
    "body": "<p>In the previous example, a different photon analyzer projects onto the normalized states <span class=\"fl-inline\">(1,i)/\\sqrt2</span> and <span class=\"fl-inline\">(i,1)/\\sqrt2</span>. What information does this reveal? Does the unsorted electron pattern change?</p>",
    "answer": "<p>These are the two photon records correlated with slits 1 and 2. Conjugate the first vector when taking the inner product,</p><span class=\"fl-display\">\\frac12(1,-i)\\binom{i}{1}=\\frac{i-i}{2}=0.</span><p>The records are orthogonal, so this analyzer identifies the path. Its output channels have joint densities <span class=\"fl-inline\">|\\phi_1|^2</span> and <span class=\"fl-inline\">|\\phi_2|^2</span>. Their sum is unchanged. The analyzer changes which correlations one can read from the joint data.</p>"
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
    "body": "<p>Let <span class=\"fl-inline\">\\mathbf R_n</span> locate a crystal cell and <span class=\"fl-inline\">\\mathbf r_s</span> locate atom <span class=\"fl-inline\">s</span> within it. Assume weak elastic single scattering of a plane wave. A site at <span class=\"fl-inline\">\\mathbf R_n+\\mathbf r_s</span> contributes a phase set by the transfer <span class=\"fl-inline\">\\mathbf q=\\mathbf k_f-\\mathbf k_i</span>. Site amplitudes add coherently when the crystal and detector end in the same complete state for every alternative.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">\\mathcal A(\\mathbf q)=\\sum_{n,s}f_s(\\mathbf q)e^{-i\\mathbf q\\cdot (\\mathbf R_n+\\mathbf r_s)}=L(\\mathbf q)F(\\mathbf q),\\quad I(\\mathbf q)\\propto|\\mathcal A(\\mathbf q)|^2</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>The displacement from the origin to a site is a sum of a cell vector and an internal offset. The exponential of the sum factors, giving two independent sums.</p><span class=\"fl-display\">L(\\mathbf q)=\\sum_n e^{-i\\mathbf q\\cdot\\mathbf R_n},</span><span class=\"fl-display\">F(\\mathbf q)=\\sum_s f_s(\\mathbf q)e^{-i\\mathbf q\\cdot\\mathbf r_s}.</span><p>For <span class=\"fl-inline\">N</span> equivalent cells and a reciprocal vector <span class=\"fl-inline\">\\mathbf G</span>, all cell phases agree. At the center of that peak,</p><span class=\"fl-display\">I(\\mathbf G)\\propto N^2|F(\\mathbf G)|^2.</span><p>The internal sum can still vanish. Peak height and integrated intensity also differ. Across a crystal of length <span class=\"fl-inline\">D</span>, changing the corresponding component of <span class=\"fl-inline\">\\mathbf q</span> by about <span class=\"fl-inline\">2\\pi/D</span> gives a full turn of relative phase from one end to the other. Larger crystals have narrower peaks.</p>",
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
    "body": "<p>A neutron can scatter while leaving the target in the same internal state for every candidate site. Then the site amplitudes can reinforce at a Bragg peak. For comparison, suppose a spin transfer flips one localized nuclear spin in an initially polarized product state. Flips at distinct sites leave orthogonal final crystal states.</p><span class=\"fl-display\">P_\\mathrm{coherent}=\\left|\\sum_n A_n\\right|^2,\\quad P_\\mathrm{marked}=\\sum_n |A_n|^2</span><p>The first expression applies when the complete final states coincide. The second applies to orthogonal records, even if nobody inspects the nuclei. For equal in-phase amplitudes <span class=\"fl-inline\">A</span> they give <span class=\"fl-inline\">N^2|A|^2</span> and <span class=\"fl-inline\">N|A|^2</span>, respectively.</p><p>The deciding factor is the overlap of the final crystal states. A neutron spin change alone need not identify one particular site. Scattering that creates the same collective excitation by different routes can still be coherent.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-03T-12-13.webp\" alt=\"Crystal Scattering Paths · S D · every indistinguishable scattering site contributes a phase-dependent amplitude\"></button><figcaption>Lattice-site paths align at reciprocal vectors while basis amplitudes set peak strengths.</figcaption></figure>",
    "heading": "When the crystal records the site"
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
   },
   {
    "heading": "Self-check · Four domains",
    "kind": "check",
    "body": "<p>A peak would have intensity proportional to <span class=\"fl-inline\">100^2|A|^2</span> from 100 identical scatterers in phase. They form four groups of 25. All phases agree within each group, but the four group phases vary independently and uniformly between trials. What is the mean intensity at this angle?</p>",
    "answer": "<p>First add the amplitudes <b>within</b> each group. Each group gives <span class=\"fl-inline\">25Ae^{i\\phi_j}</span>. Independent uniform phases make every cross term between different groups average to zero,</p><span class=\"fl-display\">\\left\\langle\\left|\\sum_{j=1}^4 25Ae^{i\\phi_j}\\right|^2\\right\\rangle=4(25)^2|A|^2=2500|A|^2.</span><p>This is one quarter of the fully coherent peak <span class=\"fl-inline\">10{,}000|A|^2</span> and <span class=\"fl-inline\">25</span> times the uncorrelated-site result <span class=\"fl-inline\">100|A|^2</span>.</p>"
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
    "body": "<p>For distinct input modes <span class=\"fl-inline\">a,b</span> and distinct output modes <span class=\"fl-inline\">c,d</span>, call the direct two-particle product <span class=\"fl-inline\">D</span> and the exchanged product <span class=\"fl-inline\">X</span>. When the internal states agree, add with exchange sign <span class=\"fl-inline\">\\eta</span>. In the ordinary three-dimensional setting exchanging twice returns the original state, so <span class=\"fl-inline\">\\eta^2=1</span>.</p><span class=\"fl-display\">P_{cd}=|D+\\eta X|^2=|D|^2+|X|^2+2\\eta\\operatorname{Re}(D^*X)</span><p>For equal nonzero products the boson amplitude doubles and the fermion contributions cancel. If <span class=\"fl-inline\">D</span> and <span class=\"fl-inline\">X</span> have opposite signs, the interference in this particular coincidence channel reverses. The exchange sign alone does not fix whether a pair of detectors registers many coincidences.</p><p>Two fermions cannot occupy the same complete one-particle state because the antisymmetric combination would vanish. When counting two bosons in one mode, normalize that repeated-mode state separately. The displayed coincidence formula assumes two distinct output modes.</p>",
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
    "body": "<p>For spin-independent elastic scattering in the center-of-mass frame let <span class=\"fl-inline\">D=f(\\theta)</span> and <span class=\"fl-inline\">X=f(\\pi-\\theta)</span>. If either assignment is accepted but physical labels distinguish them, the intensity is proportional to <span class=\"fl-inline\">|D|^2+|X|^2</span>. For spinless identical bosons the spatial combination is <span class=\"fl-inline\">D+X</span>. Parallel-spin identical fermions have a symmetric spin state and the spatial combination <span class=\"fl-inline\">D-X</span>.</p><p>At <span class=\"fl-inline\">90^\\circ</span>, <span class=\"fl-inline\">D=X</span>. For <span class=\"fl-inline\">D\\ne0</span> the boson signal is twice the distinguishable signal and the parallel-spin fermion signal vanishes. Opposite-spin product states can label the routes. Selecting a spin singlet instead requires symmetric spatial amplitudes, while a triplet requires antisymmetric ones.</p><p>For independent unpolarized spin-half inputs, the four spin states in an orthonormal basis have equal weight. There is one singlet and there are three triplets. With spin unobserved, average their intensities.</p><span class=\"fl-display\">I_\\mathrm{unpol}=\\frac14|f(\\theta )+f(\\pi-\\theta )|^2+\\frac34|f(\\theta )-f(\\pi-\\theta )|^2</span><p>At <span class=\"fl-inline\">90^\\circ</span> this leaves <span class=\"fl-inline\">\\tfrac14|2D|^2=|D|^2</span>, half the distinguishable signal. The same particle species can therefore give different angular coincidences under different spin preparations.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-03T-16-20.webp\" alt=\"Identical Exchange Paths · 1 · 2 · A · B · direct · 1 · 2 · A · B · exchange · when labels cannot be observed, direct and exchanged alternatives interfere\"></button><figcaption>Direct and exchanged assignments interfere with bosonic plus or fermionic minus symmetry.</figcaption></figure>",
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
   },
   {
    "heading": "Worked Example · Partly distinguishable particles at the splitter",
    "kind": "example",
    "body": "<p>One packet enters each port of the balanced splitter. Their normalized internal states are <span class=\"fl-inline\">|u\\rangle</span> and <span class=\"fl-inline\">|v\\rangle</span>, with <span class=\"fl-inline\">|\\langle u|v\\rangle|=0.60</span>. Assume perfect temporal overlap and a splitter that leaves the internal states unchanged. Find the probability of one count at each output for bosons and for fermions.</p><p><b>Solution.</b> In the two output ports the two assignments carry states <span class=\"fl-inline\">|u,v\\rangle</span> and <span class=\"fl-inline\">|v,u\\rangle</span>. Each output contributes one overlap, giving</p><span class=\"fl-display\">\\langle u,v|v,u\\rangle=\\langle u|v\\rangle\\langle v|u\\rangle=0.36.</span><p>The transmission product is <span class=\"fl-inline\">1/2</span> and the reflection product is <span class=\"fl-inline\">-1/2</span>. Include the exchange sign before taking the norm.</p><span class=\"fl-display\">P_{cd}=\\left\\|\\tfrac12|u,v\\rangle-\\tfrac{\\eta}{2}|v,u\\rangle\\right\\|^2=\\tfrac12(1-0.36\\eta)</span><p>For bosons <span class=\"fl-inline\">\\eta=+1</span> gives <span class=\"fl-inline\">0.32</span>. For fermions <span class=\"fl-inline\">\\eta=-1</span> gives <span class=\"fl-inline\">0.68</span>. Orthogonal internal labels would reduce both to <span class=\"fl-inline\">1/2</span>.</p>"
   },
   {
    "heading": "Self-check · Recover a single-particle overlap",
    "kind": "check",
    "body": "<p>In that balanced experiment a bosonic coincidence probability of <span class=\"fl-inline\">0.18</span> is measured. If internal-state mismatch is the only source of distinguishability, what overlap magnitude does it imply? Can the coincidence probability determine the phase of the overlap?</p>",
    "answer": "<p>At a balanced splitter the bosonic coincidence rate is suppressed by the product of the two internal-state overlaps. Rearranging gives</p><span class=\"fl-display\">|\\langle u|v\\rangle|^2=1-2P_{cd}=1-2(0.18)=0.64.</span><p>The magnitude is <span class=\"fl-inline\">\\sqrt{0.64}=0.80</span>. The product <span class=\"fl-inline\">\\langle u|v\\rangle\\langle v|u\\rangle</span> cancels the phase. Multiplying one input state by an overall phase leaves this coincidence probability unchanged.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 17,
  "groups": [
   {
    "body": "<p><b>Problem.</b> An input reaches intermediate states 1 and 2 with amplitudes <span class=\"fl-inline\">a_1,a_2</span>. From them the amplitudes to output <span class=\"fl-inline\">f</span> are <span class=\"fl-inline\">b_1,b_2</span>. Find <span class=\"fl-inline\">P_f</span> when no path record survives.</p><p><b>Solution.</b> Both stages are required on each route, so multiply along a route. The two routes end in the same state, so add their products before squaring.</p><span class=\"fl-display\">\\begin{aligned}A_f&amp;=b_1a_1+b_2a_2,\\\\P_f&amp;=|b_1a_1|^2+|b_2a_2|^2+2\\operatorname{Re}[(b_1a_1)^*b_2a_2].\\end{aligned}</span><p><b>Check.</b> Blocking either route leaves the squared modulus of the other product. Keeping both open but storing orthogonal records removes only the last term, the one sensitive to their relative phase.</p>",
    "heading": "Worked Example 1 - Two-stage amplitude",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Rephase one intermediate basis state by <span class=\"fl-inline\">|j'\\rangle=e^{i\\chi_j}|j\\rangle</span>. Does the two-stage prediction change?</p><p><b>Solution.</b> The entering amplitude uses a bra, while the leaving amplitude uses a ket. With <span class=\"fl-inline\">U</span> the first stage and <span class=\"fl-inline\">V</span> the second,</p><span class=\"fl-display\">\\begin{aligned}\\langle j'|U|i\\rangle&amp;=e^{-i\\chi_j}\\langle j|U|i\\rangle,\\\\\\langle f|V|j'\\rangle&amp;=e^{i\\chi_j}\\langle f|V|j\\rangle.\\end{aligned}</span><p>Multiplication cancels both factors for each <span class=\"fl-inline\">j</span>, leaving <span class=\"fl-inline\">A(f\\leftarrow i)=\\sum_j V_{fj}U_{ji}</span> unchanged.</p><p><b>Check.</b> A physical phase plate on route <span class=\"fl-inline\">j</span> contributes a single factor <span class=\"fl-inline\">e^{i\\chi_j}</span> to its product. It can therefore change interference with a second route.</p>",
    "heading": "Worked Example 2 - Intermediate rephasing",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> In a lossless balanced two-path interferometer, two equal-magnitude route amplitudes reach one port with relative phase <span class=\"fl-inline\">\\pi</span>. Find both output probabilities. What if the paths are marked?</p><p><b>Solution.</b> Each balanced splitter contributes a magnitude <span class=\"fl-inline\">1/\\sqrt2</span> on a given route. Choose phases so the two route products at the first port are <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">-1/2</span>.</p><span class=\"fl-display\">P_1=\\left|\\tfrac12-\\tfrac12\\right|^2=0,\\qquad P_2=\\left|\\tfrac12+\\tfrac12\\right|^2=1.</span><p>The first output is dark even though both routes reach it. The total remains one.</p><p><b>Extension.</b> Orthogonal path records make the unsorted probability at each port <span class=\"fl-inline\">|1/2|^2+|1/2|^2=1/2</span>. The destructive and constructive terms disappear together.</p>",
    "heading": "Worked Example 3 - Mach-Zehnder cancellation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Light of wavelength <span class=\"fl-inline\">500\\,\\mathrm{nm}</span> passes through two narrow slits separated by <span class=\"fl-inline\">0.50\\,\\mathrm{mm}</span>. Estimate the central fringe spacing at <span class=\"fl-inline\">L=2.0\\,\\mathrm m</span>.</p><p><b>Solution.</b> In the small-angle far-field approximation the phase difference is <span class=\"fl-inline\">2\\pi dx/(\\lambda L)</span>. Increase it by one full cycle to reach the next maximum.</p><span class=\"fl-display\">\\Delta x=\\frac{\\lambda L}{d}=\\frac{(5.0\\times10^{-7})(2.0)}{5.0\\times10^{-4}}\\,\\mathrm m=2.0\\,\\mathrm{mm}.</span><p><b>Check.</b> The first minimum lies halfway to the next maximum, just <span class=\"fl-inline\">1.0\\,\\mathrm{mm}</span> from the center. The detector should resolve distances well below this. For extended apertures in the near field, retain the variation in path length across each opening.</p>",
    "heading": "Worked Example 4 - Two-slit spacing",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> One slit alone gives four times the count density of the other at a point in the envelope. Find the ideal visibility as the relative phase varies.</p><p><b>Solution.</b> Taking square roots gives magnitudes <span class=\"fl-inline\">2a</span> and <span class=\"fl-inline\">a</span>. With phases aligned or opposed, the extrema are <span class=\"fl-inline\">9a^2</span> and <span class=\"fl-inline\">a^2</span>.</p><span class=\"fl-display\">V=\\frac{9a^2-a^2}{9a^2+a^2}=\\frac45=0.80.</span><p><b>Extension.</b> If coherence is reduced by the complex factor <span class=\"fl-inline\">\\gamma</span>, the background remains <span class=\"fl-inline\">5a^2</span> and the oscillation amplitude becomes <span class=\"fl-inline\">4a^2|\\gamma|</span>. Then <span class=\"fl-inline\">V=0.80|\\gamma|</span> and complete distinguishability gives zero visibility.</p>",
    "heading": "Worked Example 5 - Unequal two-slit visibility",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the first far-field envelope zero of a uniformly illuminated rectangular slit of width <span class=\"fl-inline\">a</span>. When can this suppress a two-slit order?</p><p><b>Solution.</b> Contributions across the slit span phase <span class=\"fl-inline\">2\\beta=2\\pi a\\sin\\theta/\\lambda</span>. When the phase spans one full turn, each point in the first half cancels the point half a slit width away.</p><span class=\"fl-display\">a\\sin\\theta_1=\\lambda,\\qquad x_1\\simeq\\frac{\\lambda L}{a}.</span><p>A wider slit narrows the central lobe. The zero needs <span class=\"fl-inline\">a\\ge\\lambda</span>, and the screen estimate assumes a small angle.</p><p><b>Extension.</b> At the first zero a double slit with center spacing <span class=\"fl-inline\">d</span> would have interference order <span class=\"fl-inline\">m=d\\sin\\theta_1/\\lambda=d/a</span>. For <span class=\"fl-inline\">d=3a</span> the third bright order is missing.</p>",
    "heading": "Worked Example 6 - Finite slit envelope",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Three equal route amplitudes of magnitude <span class=\"fl-inline\">a</span> have phases <span class=\"fl-inline\">0,2\\pi/3,4\\pi/3</span>. Find the event probability with and without an identifying record for the first route.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">z=e^{2\\pi i/3}</span>. Since <span class=\"fl-inline\">z^3=1</span> and <span class=\"fl-inline\">z\\ne1</span>,</p><span class=\"fl-display\">A=a(1+z+z^2)=a\\frac{1-z^3}{1-z}=0.</span><p>A common phase rotates the triangle of amplitudes without opening it, so the probability stays zero.</p><p><b>Extension.</b> Mark only the first route with an orthogonal record. The other two still combine to <span class=\"fl-inline\">a(z+z^2)=-a</span>. The unsorted probability becomes <span class=\"fl-inline\">|a|^2+|-a|^2=2a^2</span>. Marking every route separately would give <span class=\"fl-inline\">3a^2</span>.</p>",
    "heading": "Worked Example 7 - Three coherent routes",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the amplitude sum from <span class=\"fl-inline\">N</span> equally weighted sites at <span class=\"fl-inline\">x_n=na</span> for wave-vector transfer <span class=\"fl-inline\">q</span>. Where are the peaks?</p><p><b>Solution.</b> Each step contributes the same multiplier <span class=\"fl-inline\">z=e^{-iqa}</span>. Subtract <span class=\"fl-inline\">zL</span> from <span class=\"fl-inline\">L</span> to cancel all terms except the endpoints.</p><span class=\"fl-display\">\\begin{aligned}L&amp;=\\sum_{n=0}^{N-1}z^n=\\frac{1-z^N}{1-z}\\\\&amp;=e^{-i(N-1)qa/2}\\frac{\\sin(Nqa/2)}{\\sin(qa/2)}.\\end{aligned}</span><p>At <span class=\"fl-inline\">qa=2\\pi m</span> the fraction has a removable singularity. Return to the sum, where all <span class=\"fl-inline\">N</span> terms equal one. The peak intensity factor is <span class=\"fl-inline\">N^2</span>.</p><p><b>Check.</b> For <span class=\"fl-inline\">N&gt;1</span> the nearest zeros occur at phase offsets <span class=\"fl-inline\">\\pm2\\pi/N</span>. Larger arrays give narrower peaks. Random relative displacements add different phases and can reduce peak coherence.</p>",
    "heading": "Worked Example 8 - One-dimensional lattice factor",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Equal scatterers at <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">a/2</span> form the basis of a one-dimensional cell. Evaluate its factor at <span class=\"fl-inline\">G=2\\pi m/a</span>.</p><p><b>Solution.</b> The second contribution acquires phase <span class=\"fl-inline\">-Ga/2=-\\pi m</span>. Hence</p><span class=\"fl-display\">F(G)=f[1+e^{-iGa/2}]=f[1+(-1)^m].</span><p>Even orders, including <span class=\"fl-inline\">m=0</span>, have amplitude <span class=\"fl-inline\">2f</span>. At odd orders the two terms cancel exactly even though neighboring cells are in phase.</p><p><b>Extension.</b> For unequal scatterers <span class=\"fl-inline\">F_{\\rm odd}=f_1-f_2</span> and <span class=\"fl-inline\">F_{\\rm even}=f_1+f_2</span>. Taking constant amplitudes <span class=\"fl-inline\">f_2=0.9f_1</span> gives an odd-to-even intensity ratio <span class=\"fl-inline\">(0.1/1.9)^2=1/361</span> before other geometric factors.</p>",
    "heading": "Worked Example 9 - Two-atom structure-factor extinction",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Translate every scatterer by <span class=\"fl-inline\">\\mathbf r_0</span> under uniform plane-wave illumination. What happens to the diffraction intensity?</p><p><b>Solution.</b> Write each translated position as <span class=\"fl-inline\">\\mathbf r_n+\\mathbf r_0</span>. The extra factor is common to all terms at a given transfer.</p><span class=\"fl-display\">\\begin{aligned}A'&amp;=\\sum_n f_n e^{-i\\mathbf q\\cdot(\\mathbf r_n+\\mathbf r_0)}\\\\&amp;=e^{-i\\mathbf q\\cdot\\mathbf r_0}A.\\end{aligned}</span><p>Since the multiplier has unit modulus, <span class=\"fl-inline\">|A'|^2=|A|^2</span>.</p><p><b>Extension.</b> A fixed coherent reference <span class=\"fl-inline\">B</span> changes the measured quantity to <span class=\"fl-inline\">|B+A'|^2</span>. Its term <span class=\"fl-inline\">2\\operatorname{Re}(B^*A')</span> makes the translation phase measurable relative to the reference.</p>",
    "heading": "Worked Example 10 - Crystal translation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two particles start in distinct input modes. At a coincidence in distinct output modes, direct and exchange amplitudes are both <span class=\"fl-inline\">A</span>. Compare identical bosons and distinguishable particles.</p><p><b>Solution.</b> Identical bosons give the same complete event either way. If permanent labels distinguish the assignments, the corresponding final states are orthogonal. Thus</p><span class=\"fl-display\">P_{\\rm B}=|A+A|^2=4|A|^2,\\qquad P_{\\rm labeled}=|A|^2+|A|^2=2|A|^2.</span><p>For <span class=\"fl-inline\">A\\ne0</span> the local enhancement factor is two. It comes entirely from the exchange cross term.</p><p><b>Check.</b> Opposite phases would give cancellation at this output. A complete balance of probability must include every other output as well.</p>",
    "heading": "Worked Example 11 - Boson exchange enhancement",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Can two identical fermions occupy the same complete one-particle output state <span class=\"fl-inline\">|u\\rangle</span>?</p><p><b>Solution.</b> Exchange leaves <span class=\"fl-inline\">|u\\rangle|u\\rangle</span> unchanged, while a fermionic state must acquire a minus sign. Antisymmetrizing gives</p><span class=\"fl-display\">\\frac{|u\\rangle|u\\rangle-|u\\rangle|u\\rangle}{\\sqrt2}=0.</span><p>No normalization can turn this zero vector into a physical state. Equivalently, the two equal assignment amplitudes cancel.</p><p><b>Check.</b> Opposite spin projections give distinct complete states even in the same spatial orbital. Their antisymmetrized product has unit norm for normalized orthogonal spin states.</p>",
    "heading": "Worked Example 12 - Fermion same-state cancellation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two particles carry pure internal states <span class=\"fl-inline\">|u\\rangle,|v\\rangle</span> with overlap magnitude <span class=\"fl-inline\">s</span>. Find how the exchange term changes when the detector ignores those states.</p><p><b>Solution.</b> Let <span class=\"fl-inline\">D</span> and <span class=\"fl-inline\">E</span> be the direct and exchanged amplitudes to two distinct outputs. Assume propagation leaves the internal states unchanged. The outputs carry tags <span class=\"fl-inline\">|uv\\rangle</span> or <span class=\"fl-inline\">|vu\\rangle</span>, whose inner product is <span class=\"fl-inline\">\\langle u|v\\rangle\\langle v|u\\rangle=s^2</span>.</p><span class=\"fl-display\">\\|D|uv\\rangle\\pm E|vu\\rangle\\|^2=|D|^2+|E|^2\\pm2s^2\\operatorname{Re}(D^*E).</span><p>Use plus for bosons and minus for fermions. Orthogonal tags remove interference, while identical tags restore it. An overlap of <span class=\"fl-inline\">1/2</span> leaves one quarter of the full cross term.</p><p><b>Extension.</b> For independently prepared mixed tags, averaging this squared overlap over pure-state pairs gives <span class=\"fl-inline\">\\operatorname{Tr}(\\rho_1\\rho_2)</span>.</p>",
    "heading": "Worked Example 13 - Partial distinguishability of identical particles",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two identical particles travel separately and reach two detectors without colliding. Can their assignments still interfere?</p><p><b>Solution.</b> Suppose both assignments produce the same complete record. With <span class=\"fl-inline\">D=A_{ca}A_{db}</span> and <span class=\"fl-inline\">E=A_{da}A_{cb}</span>, the coincidence probability is</p><span class=\"fl-display\">|D\\pm E|^2=|D|^2+|E|^2\\pm2\\operatorname{Re}(D^*E).</span><p>The last term needs coherent alternatives and overlapping final states. No collision enters the calculation.</p><p><b>Check.</b> If routing permits only <span class=\"fl-inline\">a\\to c</span> and <span class=\"fl-inline\">b\\to d</span>, then <span class=\"fl-inline\">E=0</span> and no exchange fringe is possible. Persistent source labels also remove the cross term, even if both assignments remain possible.</p>",
    "heading": "Worked Example 14 - Exchange is not collision",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> When do amplitudes multiply?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Multiply the stage amplitudes when all stages must occur in one specified route. For <span class=\"fl-inline\">i\\to j\\to f</span> the product is <span class=\"fl-inline\">A(f\\leftarrow j)A(j\\leftarrow i)</span>, with the earliest step on the right.</p>"
   },
   {
    "body": "<p><b>Question.</b> When do amplitudes add?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Add amplitudes across coherent routes that end in the same complete final state. For products <span class=\"fl-inline\">u</span> and <span class=\"fl-inline\">v</span> the probability is <span class=\"fl-inline\">|u+v|^2</span>, so even two individually nonzero routes can cancel.</p>"
   },
   {
    "body": "<p><b>Question.</b> What changes if an intermediate outcome is recorded?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> With perfectly distinguishable records the route vectors are orthogonal, and ignoring the record gives <span class=\"fl-inline\">|u|^2+|v|^2</span>. If the records overlap, part of the interference can survive.</p>"
   },
   {
    "body": "<p><b>Question.</b> What fixes two-slit spacing?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Neighboring maxima differ by a phase of <span class=\"fl-inline\">2\\pi</span>. Dividing that change by the local phase gradient <span class=\"fl-inline\">2\\pi d/(\\lambda L)</span> gives <span class=\"fl-inline\">\\Delta x\\simeq\\lambda L/d</span> near the axis.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can a lattice peak scale strongly with cell count?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> At a reciprocal-lattice vector each cell contributes the same phase. For cell amplitude <span class=\"fl-inline\">F</span> the sum is <span class=\"fl-inline\">NF</span>, so the ideal peak height scales as <span class=\"fl-inline\">N^2|F|^2</span>. The peak also narrows as the array grows.</p>"
   },
   {
    "body": "<p><b>Question.</b> What causes systematic absences?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A lattice can align all cells while contributions within each cell cancel. Two equal scatterers half a period apart give <span class=\"fl-inline\">F=f[1+(-1)^m]</span>, removing every odd order.</p>"
   },
   {
    "body": "<p><b>Question.</b> What are the two assignments for identical particles?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> For inputs <span class=\"fl-inline\">a,b</span> and outputs <span class=\"fl-inline\">c,d</span>, the direct assignment sends <span class=\"fl-inline\">a\\to c</span> and <span class=\"fl-inline\">b\\to d</span>. Exchange sends <span class=\"fl-inline\">a\\to d</span> and <span class=\"fl-inline\">b\\to c</span>. If no label distinguishes them, combine the two products with the statistics sign.</p>"
   },
   {
    "body": "<p><b>Question.</b> When does fermionic exchange cancel?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The fermion amplitude <span class=\"fl-inline\">D-E</span> vanishes when the two complex products are equal. Identical complete final states guarantee this equality. Equal spatial orbitals with opposite spins are distinct states, so that argument alone cannot exclude them.</p>"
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
    "body": "<ul><li><b>3-1 The laws for combining amplitudes:</b> For coherent alternatives <span class=\"fl-inline\">A(f\\leftarrow i)=\\sum_j A(f\\leftarrow j)A(j\\leftarrow i)</span> and <span class=\"fl-inline\">P(f\\mid i)=|A(f\\leftarrow i)|^2</span>.</li><li><b>3-2 The two-slit interference pattern:</b> <span class=\"fl-inline\">P(x)=|\\phi_1(x)+\\phi_2(x)|^2</span>. This is <span class=\"fl-inline\">P_1+P_2+2\\sqrt{P_1P_2}\\cos\\delta(x)</span>. At small angles the fringe spacing is <span class=\"fl-inline\">\\Delta x\\approx\\lambda L/d</span>.</li><li><b>3-3 Scattering from a crystal:</b> Sum over cells <span class=\"fl-inline\">n</span> and basis sites <span class=\"fl-inline\">s</span>. Each term is <span class=\"fl-inline\">f_s(\\mathbf q)e^{-i\\mathbf q\\cdot(\\mathbf R_n+\\mathbf r_s)}</span>. For identical cells <span class=\"fl-inline\">A(\\mathbf q)=L(\\mathbf q)F(\\mathbf q)</span>, <span class=\"fl-inline\">I(\\mathbf q)\\propto|A(\\mathbf q)|^2</span>.</li><li><b>3-4 Identical particles:</b> For distinct output modes <span class=\"fl-inline\">c,d</span>, let <span class=\"fl-inline\">D=A(a\\to c)A(b\\to d)</span> and <span class=\"fl-inline\">X=A(a\\to d)A(b\\to c)</span>. Indistinguishable alternatives give <span class=\"fl-inline\">A_{cd}=D\\pm X</span>, <span class=\"fl-inline\">P_{cd}=|A_{cd}|^2</span>. Use the plus sign for bosons and the minus sign for fermions with the full states specified.</li></ul>",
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
