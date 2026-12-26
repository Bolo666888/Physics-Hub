Feynman.add('3-18', 'lessons', [
 {
  "id": "1",
  "title": "Electric dipole radiation",
  "page": 3,
  "groups": [
   {
    "body": "<p>What photon helicity amplitudes and angular pattern follow when an initial <i>j=1,m=+1</i> state radiates to <i>j=0</i>?</p>"
   },
   {
    "body": "<p>Choose the initial quantization axis and a photon emitted at polar angle <i>θ</i>. Angular momentum along the photon direction is represented by right or left helicity; the final material state has no angular momentum.</p><span class=\"fl-display\">A_R=a\\frac{1+\\cos \\theta }2,\\quad A_L=-a\\frac{1-\\cos \\theta }2,\\quad I(\\theta )\\propto1+\\cos ^2\\theta</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Resolve the prepared <span class=\"fl-inline\">|1,1\\rangle</span> along the emission direction. The spin-zero daughter takes no projection, so the transverse photon picks out the extreme rows of the rotation column. They have magnitudes <span class=\"fl-inline\">\\cos^2(\\theta/2)</span> and <span class=\"fl-inline\">\\sin^2(\\theta/2)</span>. The E1 coupling fixes the relative sign in the chosen polarization basis.</p><p>For a detector that accepts both polarizations, the final helicities are orthogonal. With <span class=\"fl-inline\">u=\\cos\\theta</span> the sum is</p><span class=\"fl-display\">I=|a|^2\\frac{(1+u)^2+(1-u)^2}{4}</span><span class=\"fl-display\">=\\tfrac12|a|^2(1+u^2).</span><p>The odd terms cancel only in the sum. Each circular output has a preferred direction. Material parity gives a separate test because the electric dipole reverses under inversion, while the magnetic dipole is unchanged.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The forward direction selects one helicity, the backward direction selects the other, and the equatorial direction gives equal magnitudes. The angular distribution is even under <i>θ maps to π-θ</i>.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Check <i>I(0)=I(π)</i>, <i>I(π/2)</i> is half the axial value, and the two probabilities add without a cross term. Reverse initial <i>m</i> and verify helicities exchange.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The ideal transition has sharp <i>j,m</i>, no multipole mixing, and a fixed quantization axis. Atomic structure and detector acceptance set the scale and may add higher multipoles.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The two polarization amplitudes do not interfere in a polarization-insensitive detector because they end in orthogonal photon states.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Use polarization-resolved angular counts to identify multipole content and test electric-versus-magnetic parity selection.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-18T-05-16.webp\" alt=\"Dipole Parity States · odd-parity excited state · even-parity ground state · electric-dipole emission changes atomic parity while the photon carries angular momentum\"></button><figcaption>Helicity-resolved electric-dipole emission versus angle and the associated material parity change.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>An excited <span class=\"fl-inline\">j=1,m=+1</span> atom decays to <span class=\"fl-inline\">j=0</span>. A small detector at <span class=\"fl-inline\">\\theta=60^\\circ</span> selects a narrow cone. Given that a photon enters it, what fraction has right helicity?</p><p>Use the two helicity amplitudes at <span class=\"fl-inline\">\\cos\\theta=1/2</span>. They are <span class=\"fl-inline\">3a/4</span> and <span class=\"fl-inline\">-a/4</span>. Squaring separately gives relative intensities <span class=\"fl-inline\">9|a|^2/16</span> and <span class=\"fl-inline\">|a|^2/16</span>. The total at this direction is their sum because the helicities are orthogonal.</p><span class=\"fl-display\">P(R\\mid60^\\circ)=\\frac{9}{9+1}=0.90.</span><p>The normalized circular polarization difference <span class=\"fl-inline\">(I_R-I_L)/(I_R+I_L)</span> is 0.80. Dividing by the intensity at the observed angle is essential for a probability conditioned on entering that detector.</p>",
    "heading": "Worked example - How circular is the light at sixty degrees?",
    "kind": "example"
   },
   {
    "body": "<p>Move the detector to <span class=\"fl-inline\">120^\\circ</span> with the same acceptance. What changes in the total flux and in the helicity fractions?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The cosine changes sign, so the magnitudes of the two helicity amplitudes interchange. The total intensity stays fixed because it depends on <span class=\"fl-inline\">\\cos^2\\theta</span>. The right fraction becomes 0.10 and the left fraction 0.90.</p>"
   },
   {
    "heading": "Self-check - Collecting a whole hemisphere",
    "kind": "check",
    "body": "<p>For the same prepared emitter, a detector covers the entire forward hemisphere with uniform efficiency and selects right helicity. What fraction of all forward photons passes the filter?</p>",
    "answer": "<p>Weight by solid angle, so the integration variable is <span class=\"fl-inline\">u=\\cos\\theta</span> on <span class=\"fl-inline\">[0,1]</span>. Dropping common factors, the two integrated weights are</p><span class=\"fl-display\">\\int_0^1(1+u)^2\\,du=7/3,\\quad \\int_0^1(1-u)^2\\,du=1/3.</span><p>The right fraction is <span class=\"fl-inline\">7/(7+1)=7/8</span>. A detector aimed exactly forward would instead pass the full signal.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Light scattering",
  "page": 5,
  "groups": [
   {
    "body": "<p>How do absorption and re-emission amplitudes combine to predict polarization-dependent dipole scattering?</p>"
   },
   {
    "body": "<p>Let the incident photon travel along <span class=\"fl-inline\">+z</span> with <span class=\"fl-inline\">\\boldsymbol\\epsilon_{\\rm in}=\\hat{\\mathbf x}</span>. In the scattering plane take <span class=\"fl-inline\">\\hat{\\mathbf k}'=(\\sin\\theta,0,\\cos\\theta)</span>. Two orthonormal analyzer vectors transverse to that direction are <span class=\"fl-inline\">\\boldsymbol\\epsilon_\\parallel=(\\cos\\theta,0,-\\sin\\theta)</span> and <span class=\"fl-inline\">\\boldsymbol\\epsilon_\\perp=\\hat{\\mathbf y}</span>.</p><p>For an isotropic dipole scatterer, a <span class=\"fl-inline\">j=0</span> ground state couples through a virtual <span class=\"fl-inline\">j=1</span> level and returns to <span class=\"fl-inline\">j=0</span>. The two polarization amplitudes share the same reduced factor <span class=\"fl-inline\">ac</span>.</p><span class=\"fl-display\">A_{x\\to\\parallel}=ac\\boldsymbol\\varepsilon_\\parallel^*\\cdot \\hat{\\mathbf x}=ac\\cos \\theta ,\\quad A_{x\\to\\perp}=ac\\boldsymbol\\varepsilon_\\perp^*\\cdot \\hat{\\mathbf x}=0,\\quad I_{x\\to\\parallel}\\propto\\cos ^2\\theta</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The incident <span class=\"fl-inline\">x</span> polarization excites an equal superposition of <span class=\"fl-inline\">\\mathbf e_\\pm=(\\hat{\\mathbf x}\\pm i\\hat{\\mathbf y})/\\sqrt2</span>. The two routes are indistinguishable in a specified output channel. Each brings an absorption coefficient <span class=\"fl-inline\">1/\\sqrt2</span> times its projection onto the outgoing analyzer.</p><span class=\"fl-display\">A_\\parallel=ac(\\cos\\theta/2+\\cos\\theta/2),</span><span class=\"fl-display\">A_\\perp=ac(i/2-i/2).</span><p>The perpendicular amplitudes cancel. The parallel ones give a rate proportional to <span class=\"fl-inline\">\\cos^2\\theta</span>. The same addition in a linear basis gives the shorter rule <span class=\"fl-inline\">A=ac\\,\\boldsymbol\\epsilon_{\\rm out}^*\\cdot\\boldsymbol\\epsilon_{\\rm in}</span>. Light can reach other directions even when the selected channel is dark.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Quantum angular-momentum amplitudes reproduce the classical transverse-dipole radiation pattern while retaining single-photon detections and polarization correlations.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>At <i>θ=0</i>, the parallel amplitude is maximal; at <i>π/2</i>, it vanishes. Sum over a complete outgoing polarization basis and compare with the unpolarized pattern. Keep intermediate alternatives coherent.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The model neglects resonance denominators, frequency shifts, recoil, multiple scattering, and detailed atomic levels. Near resonance, the reduced factor <i>c</i> is complex and frequency dependent.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>One must add intermediate amplitudes before squaring but add probabilities only after outgoing polarization records are distinguished.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Use polarization nulls and angular dependence to calibrate scatterers, analyze atmospheric polarization, or identify anisotropic corrections.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-18T-06-20.webp\" alt=\"One incident wave reaches a scatterer. Two waves on the right indicate the parallel and crossed analyzer channels.\"></button><figcaption>The outgoing waves label the analyzer directions. For the incident polarization in the scattering plane, the parallel amplitude is <span class=\"fl-inline\">ac\\cos\\theta</span>. The crossed analyzer sees zero amplitude.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Unpolarized light travels along <span class=\"fl-inline\">z</span> and scatters from an isotropic dipole into the <span class=\"fl-inline\">xz</span> plane at <span class=\"fl-inline\">60^\\circ</span> to the incident beam. Which polarization dominates the scattered light?</p><p>Treat the incident light as an equal mixture of <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> polarization. The <span class=\"fl-inline\">x</span> component drives a dipole in the scattering plane and projects onto the outgoing parallel polarization with amplitude <span class=\"fl-inline\">\\cos\\theta</span>. The <span class=\"fl-inline\">y</span> dipole projects fully onto the perpendicular polarization. With a common intensity scale removed,</p><span class=\"fl-display\">I_\\parallel=\\tfrac12\\cos^2\\theta=\\tfrac18,\\qquad I_\\perp=\\tfrac12.</span><p>The perpendicular component carries four fifths of the scattered intensity. The degree of linear polarization is <span class=\"fl-inline\">(I_\\perp-I_\\parallel)/(I_\\perp+I_\\parallel)=3/5</span>. A random incident mixture can therefore give a polarized scattered beam.</p>",
    "heading": "Worked example - Measuring the polarization of scattered unpolarized light",
    "kind": "example"
   },
   {
    "body": "<p>Which observation direction gives complete linear polarization in this ideal model? What is the relative total intensity there compared with forward scattering?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>At <span class=\"fl-inline\">90^\\circ</span> the parallel amplitude vanishes and only the perpendicular component survives. The total is <span class=\"fl-inline\">1/2</span> in the chosen units, half of the forward intensity. The two independent incident polarizations have different radiation patterns in the selected plane.</p>"
   },
   {
    "heading": "Self-check - Turning the incident polarization",
    "kind": "check",
    "body": "<p>At <span class=\"fl-inline\">\\theta=60^\\circ</span>, rotate the incident linear polarization from <span class=\"fl-inline\">x</span> toward <span class=\"fl-inline\">y</span> by <span class=\"fl-inline\">45^\\circ</span>. What are the parallel and perpendicular intensities in units of <span class=\"fl-inline\">|ac|^2</span>? What if the perpendicular output is blocked?</p>",
    "answer": "<p>The incident unit vector is <span class=\"fl-inline\">(\\hat{\\mathbf x}+\\hat{\\mathbf y})/\\sqrt2</span>. The in-plane analyzer picks up the extra projection <span class=\"fl-inline\">\\cos60^\\circ</span>, while the perpendicular analyzer keeps the full <span class=\"fl-inline\">y</span> component.</p><span class=\"fl-display\">\\frac{I_\\parallel}{|ac|^2}=\\frac{\\cos^2 60^\\circ}{2}=\\frac18,\\qquad \\frac{I_\\perp}{|ac|^2}=\\frac12.</span><p>The orthogonal outputs contribute <span class=\"fl-inline\">5/8</span> in total in these units. Blocking the perpendicular output leaves <span class=\"fl-inline\">1/8</span>, one-fifth of the previously collected intensity.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The annihilation of positronium",
  "page": 6,
  "groups": [
   {
    "body": "<p>Why does singlet positronium decay to two photons with entangled polarizations while triplet positronium requires at least three photons?</p>"
   },
   {
    "body": "<p>Work in the positronium rest frame with photon 1 along <span class=\"fl-inline\">+z</span> and photon 2 along <span class=\"fl-inline\">-z</span>. Define helicity along each momentum. Laboratory linear analyzers at angles <span class=\"fl-inline\">\\alpha,\\beta</span> then have opposite phase conventions in their local circular bases.</p><span class=\"fl-display\">|\\alpha\\rangle_1=(e^{-i\\alpha}|R\\rangle_1+e^{i\\alpha}|L\\rangle_1)/\\sqrt2</span><span class=\"fl-display\">|\\beta\\rangle_2=(e^{i\\beta}|R\\rangle_2+e^{-i\\beta}|L\\rangle_2)/\\sqrt2</span><p>The spin singlet produces the following two-photon state and joint probabilities, where each total includes both output pairs of the specified type.</p><span class=\"fl-display\">|\\Psi_{2\\gamma }\\rangle =\\frac{|RR\\rangle -|LL\\rangle }{\\sqrt2},\\quad P_\\mathrm{same}(\\alpha ,\\beta )=\\sin ^2(\\alpha -\\beta ),\\quad P_\\mathrm{crossed}(\\alpha ,\\beta )=\\cos ^2(\\alpha -\\beta )</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Equal helicities on the opposite beams give zero net axial projection. For the singlet the annihilation amplitudes select the coherent difference of <span class=\"fl-inline\">RR</span> and <span class=\"fl-inline\">LL</span>. Label the two analyzer ports <span class=\"fl-inline\">s,t=\\pm1</span>, putting a minus sign on the <span class=\"fl-inline\">L</span> term for each orthogonal port. Projecting with the two bras gives, for <span class=\"fl-inline\">\\delta=\\alpha-\\beta</span>,</p><span class=\"fl-display\">A_{st}=\\frac{e^{i\\delta}-st\\,e^{-i\\delta}}{2\\sqrt2}.</span><p>For <span class=\"fl-inline\">st=1</span> the exponentials subtract and each port pair has probability <span class=\"fl-inline\">\\sin^2\\delta/2</span>. For <span class=\"fl-inline\">st=-1</span> they add, giving <span class=\"fl-inline\">\\cos^2\\delta/2</span> each. Either port on one side alone has probability <span class=\"fl-inline\">1/2</span> after summing over its partner, in agreement with the reduced state <span class=\"fl-inline\">I/2</span>.</p><p>For a spin-one triplet, opposite local helicities would require <span class=\"fl-inline\">|M|=2</span>. Equal ones would require <span class=\"fl-inline\">M=0</span>, whose triplet amplitude changes sign under a transverse half-turn that simply exchanges the two identical photons. Bose symmetry forces that amplitude to vanish. Three photons avoid this two-body constraint.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The pair is entangled: it has definite joint correlations but neither photon alone possesses a pure polarization state. A classical mixture of <i>RR</i> and <i>LL</i> lacks the phase-dependent linear correlations.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Normalize the state, trace out one photon to get an unpolarized marginal, and rotate both analyzers to verify basis-independent joint structure. Keep each helicity relative to its own momentum.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Real decays include angular acceptance, detector inefficiency, higher-order corrections, and finite positronium motion. The selection argument assumes the relevant discrete symmetries and identical-photon exchange.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Entanglement is not ignorance about which pre-existing polarization pair was emitted; the relative minus sign changes measurable joint outcomes.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Predict coincidence curves for chosen analyzers and use them to distinguish a coherent pair from a statistical mixture.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-18T-07-17.webp\" alt=\"Positronium Correlations · Ps · the two photons form one entangled polarization state with correlated analyzer outcomes\"></button><figcaption>Back-to-back positronium photons with circular and linear analyzer coincidence correlations.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A singlet positronium source produces 2400 detected photon pairs in an ideal experiment. The two linear analyzers differ in orientation by <span class=\"fl-inline\">30^\\circ</span> under the convention used here. How many pairs should give each combination of the two binary output labels?</p><p>The probability of matching labels is <span class=\"fl-inline\">\\sin^2(30^\\circ)=1/4</span>, shared equally between the two matching combinations. The crossed probability is <span class=\"fl-inline\">3/4</span>, also divided equally.</p><span class=\"fl-display\">\\begin{aligned}N_{++}=N_{--}&amp;=2400/8=300,\\\\ N_{+-}=N_{-+}&amp;=2400(3/8)=900.\\end{aligned}</span><p>At either station, adding over the other detector gives 1200 positive and 1200 negative records. The angular correlation appears only when the records are paired. No local count alone reveals the distant analyzer setting.</p>",
    "heading": "Worked example - Predicting four coincidence counts",
    "kind": "example"
   },
   {
    "body": "<p>Rotate the second analyzer to match the first. What changes in the coincidences and in the local positive rate?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The angular difference is zero, so the matching combinations disappear. Each crossed combination now has 1200 expected pairs. Summing either local positive result over the other station still gives 1200 detections. Only the joint distribution changes.</p>"
   },
   {
    "heading": "Self-check - Losing coherence in some pairs",
    "kind": "check",
    "body": "<p>Suppose three-quarters of the pairs retain the singlet correlation and the rest form an equal incoherent mixture of <span class=\"fl-inline\">RR</span> and <span class=\"fl-inline\">LL</span>. What fraction gives matching labels at equal linear analyzer angles? Do the single counts change?</p>",
    "answer": "<p>At equal angles the singlet always gives opposite labels. For either circular product state, the two linear outcomes are independent and equally likely. The two possibilities for matching therefore contribute <span class=\"fl-inline\">1/4+1/4=1/2</span> in that part of the ensemble.</p><span class=\"fl-display\">P_{\\rm match}=\\frac34(0)+\\frac14\\left(\\frac12\\right)=\\frac18.</span><p>Each local port still receives half the photons in either preparation. Only the coincidence counts reveal this change.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Rotation matrix for any spin",
  "page": 8,
  "groups": [
   {
    "body": "<p>How can a finite rotation amplitude be computed for arbitrary <i>j,m,m'</i>?</p>"
   },
   {
    "body": "<p>Use <span class=\"fl-inline\">d^j_{m'm}(\\theta)=\\langle j,m'|R_y(\\theta)|j,m\\rangle</span> for a change of axes. The input <span class=\"fl-inline\">m</span> labels a column and the output <span class=\"fl-inline\">m'</span> a row. The total <span class=\"fl-inline\">j</span> is unchanged. Set <span class=\"fl-inline\">c=\\cos(\\theta/2)</span> and <span class=\"fl-inline\">s=\\sin(\\theta/2)</span>. The spinor rule <span class=\"fl-inline\">R_y|+\\rangle=c|+\\rangle-s|-\\rangle</span> and <span class=\"fl-inline\">R_y|-\\rangle=s|+\\rangle+c|-\\rangle</span> fixes the signs in the general sum.</p><span class=\"fl-display\">d^j_{m',m}(\\theta)=N_m N_{m'}\\sum_t\\frac{(-1)^t c^{2j+m-m'-2t}s^{m'-m+2t}}{D_t},</span><span class=\"fl-display\">N_q=\\sqrt{(j+q)!(j-q)!},\\quad D_t=(j+m-t)!\\,t!\\allowbreak\\,(m'-m+t)!\\,(j-m'-t)!</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>List the conditions <span class=\"fl-inline\">t\\ge0</span>, <span class=\"fl-inline\">t\\ge m-m'</span>, <span class=\"fl-inline\">t\\le j+m</span> and <span class=\"fl-inline\">t\\le j-m'</span> from the four factorials. Their intersection gives the complete integer range</p><span class=\"fl-display\">\\max(0,m-m')\\le t\\le\\min(j+m,j-m').</span><p>Each flip from up to down brings a minus sign. For <span class=\"fl-inline\">j=m=1/2</span> and <span class=\"fl-inline\">m'=-1/2</span> only <span class=\"fl-inline\">t=1</span> remains and the matrix entry is <span class=\"fl-inline\">-s</span>, as required by the defining spinor. A basis rephasing can move signs between entries without altering probabilities.</p><p>For integer <span class=\"fl-inline\">j</span> and <span class=\"fl-inline\">m=m'=0</span> the sum reduces to <span class=\"fl-inline\">P_j(\\cos\\theta)</span>. A turn about <span class=\"fl-inline\">z</span> is simpler because each magnetic ket only acquires the factor <span class=\"fl-inline\">e^{im\\phi}</span>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The formula is a representation of rotations, not an additional force law. It packages the same group composition and unitarity seen in low-spin tables.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Test <i>d<sup>j</sup>(0)</i> as the identity, column normalization, composition, and the known spin-half and spin-one cases. Factorial bounds prevent nonexistent magnetic states.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Basis phases can alter signs, and very large <i>j</i> needs stable numerical evaluation. Half-integer factorial expressions are interpreted through integer-valued combinations because <i>j± m</i> are integers.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Do not sum over illegal <i>t</i> values or mistake a component amplitude for its squared probability.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Compute analyzer probabilities, semiclassical angular patterns, and coupling coefficients across atomic and nuclear systems.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-18T-09-17.webp\" alt=\"General Spin Rotation · m=j · m=0 · m=-j · Wigner rotation amplitudes give every projection-to-projection transition for spin j\"></button><figcaption>Magnetic substates mixed by an arbitrary-spin rotation, highlighting the zero-to-zero Legendre-polynomial path.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Prepare <span class=\"fl-inline\">j=3/2,m=1/2</span> and calculate the amplitude to find <span class=\"fl-inline\">m'=1/2</span> after a turn by <span class=\"fl-inline\">\\theta</span>. Can the original component disappear before a full reversal?</p><p>Here <span class=\"fl-inline\">j+m=2</span> and <span class=\"fl-inline\">j-m=1</span>. The factorials permit <span class=\"fl-inline\">t=0</span> and <span class=\"fl-inline\">t=1</span>. The common normalization is <span class=\"fl-inline\">2</span>, while the denominators of the two terms are 2 and 1. Writing <span class=\"fl-inline\">c=\\cos(\\theta/2)</span> and <span class=\"fl-inline\">s=\\sin(\\theta/2)</span> gives</p><span class=\"fl-display\">d^{3/2}_{1/2,1/2}=c^3-2cs^2=c(1-3s^2).</span><p>In addition to <span class=\"fl-inline\">c=0</span>, the return amplitude vanishes at <span class=\"fl-inline\">s^2=1/3</span>. This is <span class=\"fl-inline\">\\cos\\theta=1/3</span>, or about <span class=\"fl-inline\">70.5^\\circ</span>. The two allowed contributions cancel even though neither separately vanishes.</p>",
    "heading": "Worked example - A zero of a spin-three-halves rotation amplitude",
    "kind": "example"
   },
   {
    "body": "<p>At a right angle, what is the signed return amplitude and what fraction returns? Why is the minus sign useful?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>With <span class=\"fl-inline\">c=s=1/\\sqrt2</span> the amplitude is <span class=\"fl-inline\">-1/(2\\sqrt2)</span> and the probability is <span class=\"fl-inline\">1/8</span>. The sign drops out of this one probability but is required when combining this amplitude coherently with other components in a subsequent rotation.</p>"
   },
   {
    "heading": "Self-check - Counting the terms before calculating",
    "kind": "check",
    "body": "<p>For <span class=\"fl-inline\">j=2</span>, <span class=\"fl-inline\">m=1</span> and <span class=\"fl-inline\">m'=-1</span>, which terms survive? Find the signed amplitude at <span class=\"fl-inline\">\\theta=\\pi/2</span>.</p>",
    "answer": "<p>The bounds give <span class=\"fl-inline\">2\\le t\\le3</span> and <span class=\"fl-inline\">N_1N_{-1}=6</span>. At a right angle <span class=\"fl-inline\">c=s=1/\\sqrt2</span>, so every monomial of degree four is <span class=\"fl-inline\">1/4</span>. The denominator products are <span class=\"fl-inline\">2</span> and <span class=\"fl-inline\">6</span>, with opposite signs for the two terms.</p><span class=\"fl-display\">d^2_{-1,1}(\\pi/2)=\\frac64\\left(\\frac12-\\frac16\\right)=\\frac12.</span>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Measuring a nuclear spin",
  "page": 9,
  "groups": [
   {
    "body": "<p>How can a gamma-ray angular distribution reveal an aligned nucleus's spin?</p>"
   },
   {
    "body": "<p>Prepare an excited nucleus with integer <i>j≥1</i> in <i>m=0</i> relative to an alignment axis and observe a pure order-<i>j</i> gamma transition to a <i>j<sub>f</sub>=0</i> daughter. A real photon has only helicities <i>λ=+1,-1</i>, so the directional amplitudes are proportional to <span class=\"fl-inline\">d^{j}_{\\lambda,0}</span><i>(θ)</i>; there is no longitudinal <i>λ=0</i> photon channel.</p><span class=\"fl-display\">I_\\gamma (\\theta )\\propto|d^j_{1,0}(\\theta )|^2+|d^j_{-1,0}(\\theta )|^2=\\frac{2(1-x^2)}{j(j+1)}[P'_j(x)]^2,\\quad x=\\cos \\theta</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Rotate <span class=\"fl-inline\">|j,0\\rangle</span> to the photon axis. A spin-zero daughter leaves the two photon helicities <span class=\"fl-inline\">\\lambda=\\pm1</span> as the only possible final projections. For <span class=\"fl-inline\">x=\\cos\\theta</span>, each rotation overlap has magnitude <span class=\"fl-inline\">|P_j^1(x)|/\\sqrt{j(j+1)}</span>. The identity</p><span class=\"fl-display\">P_j^1(x)=-\\sqrt{1-x^2}\\,P'_j(x)</span><p>supplies the transverse factor. Summing two equal squared magnitudes gives the factor of two in the rate.</p><p>For <span class=\"fl-inline\">j=1</span>, <span class=\"fl-inline\">P'_1=1</span> and the shape is <span class=\"fl-inline\">\\sin^2\\theta</span>. For <span class=\"fl-inline\">j=2</span>, <span class=\"fl-inline\">P'_2=3x</span> introduces an additional <span class=\"fl-inline\">\\cos^2\\theta</span> and an equatorial node. Using <span class=\"fl-inline\">[P_j(x)]^2</span> as a squared return amplitude would test a longitudinal projection absent for a real photon.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Every ideal pattern in this aligned, spin-zero-daughter experiment has axial zeros. Additional dark cones locate roots of <span class=\"fl-inline\">P'_j</span>. In a transition that admits several radiation orders, overlapping amplitudes can interfere within each helicity. A polarization analyzer can also reveal the relative phase between helicity components that the summed intensity discards.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">x=\\cos\\theta</span>. At either pole, <span class=\"fl-inline\">1-x^2=0</span> forces both helicity amplitudes to vanish. At the equator, <span class=\"fl-inline\">P'_1(0)=1</span> but <span class=\"fl-inline\">P'_2(0)=0</span>. Thus a dipole peaks there while a quadrupole has its third angular zero, in addition to the two poles.</p><p>To compare shapes with the same total count, integrate over solid angle. With azimuthal symmetry a strip of width <span class=\"fl-inline\">dx</span> subtends <span class=\"fl-inline\">2\\pi\\,dx</span> when the integration runs from <span class=\"fl-inline\">x=-1</span> to <span class=\"fl-inline\">1</span>.</p>",
    "heading": "Checks at the axis and equator"
   },
   {
    "body": "<p>Incomplete alignment, mixed <i>m</i> populations, multipole mixing, cascades, and detector geometry modify the ideal squared-polynomial curve.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The rotation element <span class=\"fl-inline\">d^j_{00}=P_j(\\cos\\theta)</span> projects back onto zero angular momentum along the new axis. A real photon has no helicity-zero channel. Its intensity requires the two transverse projections.</p>",
    "heading": "A misleading return probability",
    "kind": "alert"
   },
   {
    "body": "<p>Start with the scalar return probabilities in the graph. Both reach unity at the ends of the horizontal axis. That single feature rules out either curve as the photon distribution for this aligned source.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-18T-10-20.webp\" alt=\"The scalar spin-one curve vanishes at the center. The spin-two curve has two symmetric zeros. Both rise to the same height at the ends.\"></button><figcaption>These curves show the scalar return probabilities <span class=\"fl-inline\">P_j(x)^2</span> for <span class=\"fl-inline\">j=1,2</span>, with <span class=\"fl-inline\">x=\\cos\\theta</span>. Use them for comparison. An aligned source emitting a real photon to a spin-zero daughter has a dark axis even at <span class=\"fl-inline\">x=\\pm1</span>.</figcaption></figure><p>For photon counts, integrate <span class=\"fl-inline\">|d^j_{1,0}|^2+|d^j_{-1,0}|^2</span> over each detector bin with its measured efficiency. Test the inferred spin against imperfect alignment. If the final spin permits multiple radiation orders, also test for mixing.</p>",
    "heading": "Comparing angular distributions"
   },
   {
    "body": "<p>An aligned sample is prepared in <span class=\"fl-inline\">|j,0\\rangle</span> and decays by emission of one photon to a spin-zero state. In addition to zeros on the axis, the detector sees dark cones at approximately <span class=\"fl-inline\">63^\\circ</span> and <span class=\"fl-inline\">117^\\circ</span> with a nonzero equatorial count. Test a candidate <span class=\"fl-inline\">j=3</span>.</p><p>The angular intensity is proportional to <span class=\"fl-inline\">(1-x^2)[P'_j(x)]^2</span> with <span class=\"fl-inline\">x=\\cos\\theta</span>. Differentiate <span class=\"fl-inline\">P_3(x)=(5x^3-3x)/2</span>.</p><span class=\"fl-display\">I_3(\\theta)\\propto(1-x^2)(5x^2-1)^2.</span><p>The internal zeros occur at <span class=\"fl-inline\">x=\\pm1/\\sqrt5</span>, corresponding to <span class=\"fl-inline\">63.4^\\circ</span> and <span class=\"fl-inline\">116.6^\\circ</span>. At the equator <span class=\"fl-inline\">x=0</span> the expression remains positive. This matches the observation under the assumed pure alignment and transition.</p>",
    "heading": "Worked example - Identifying a third-order angular pattern from its zeros",
    "kind": "example"
   },
   {
    "body": "<p>Could a pure <span class=\"fl-inline\">j=2,m=0</span> sample under the same assumptions imitate this pattern? What experimental imperfections could partly fill a predicted zero?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>For <span class=\"fl-inline\">j=2</span> the derivative is <span class=\"fl-inline\">3x</span>, so the equatorial intensity would vanish and the two internal cones would be absent. A detector with finite angular acceptance samples nearby nonzero angles. Incomplete alignment or background can also fill a minimum.</p>"
   },
   {
    "heading": "Self-check - A finite equatorial aperture",
    "kind": "check",
    "body": "<p>A detector bins the interval <span class=\"fl-inline\">-h&lt;x&lt;h</span> uniformly in <span class=\"fl-inline\">x=\\cos\\theta</span>. For a spin-two pattern scaled to <span class=\"fl-inline\">I=x^2(1-x^2)</span>, what mean intensity does this equatorial bin report? How does a narrow bin respond when its width is halved?</p>",
    "answer": "<p>Divide the integral by the bin width. Symmetry turns the integral into twice the positive half.</p><span class=\"fl-display\">\\bar I=\\frac1h\\int_0^h(x^2-x^4)\\,dx=\\frac{h^2}{3}-\\frac{h^4}{5}.</span><p>The leading term is quadratic, so halving a small width reduces the mean to about one-quarter. The exact point at the equator is dark even though this bin has counts.</p>"
   },
   {
    "heading": "Worked example · A dark band in a scalar pattern",
    "kind": "example",
    "body": "<p><b>Problem.</b> A nucleus in <span class=\"fl-inline\">j=2,m=0</span> emits a photon to a spin-zero daughter. A narrow detector points at <span class=\"fl-inline\">x=\\cos\\theta=1/\\sqrt3</span>, a zero of the scalar curve. What fraction of the peak photon intensity should it see in the small-aperture limit?</p><p><b>Solution.</b> At this angle <span class=\"fl-inline\">P_2(x)=(3x^2-1)/2</span> vanishes, but <span class=\"fl-inline\">P'_2(x)=3x</span> does not. Sum over the two transverse photon polarizations and suppress the common strength.</p><span class=\"fl-display\">I_2(x)=3x^2(1-x^2).</span><span class=\"fl-display\">I_2(1/\\sqrt3)=3\\cdot\\frac13\\cdot\\frac23=\\frac23.</span><p>Write <span class=\"fl-inline\">u=x^2</span>. Completing the square locates both bright cones and gives the peak height.</p><span class=\"fl-display\">I_2=\\frac34-3\\left(u-\\frac12\\right)^2.</span><p>The detector sees <span class=\"fl-inline\">(2/3)/(3/4)=8/9</span> of the peak at equal solid angle and efficiency. A node of the scalar return probability can lie in a bright part of the photon pattern.</p>"
   },
   {
    "heading": "Self-check · Equal counts from two pure multipoles",
    "kind": "check",
    "body": "<p>Two aligned sources emit the same total number of photons, one in a dipole transition and the other in a quadrupole transition, each to spin zero. At which nonaxial directions would identical narrow detectors record equal rates?</p>",
    "answer": "<p>Normalize each intensity over <span class=\"fl-inline\">-1\\le x\\le1</span>. The azimuthal factor cancels, but the two integrals are different.</p><span class=\"fl-display\">\\int_{-1}^{1}(1-x^2)\\,dx=\\frac43,</span><span class=\"fl-display\">\\int_{-1}^{1}3x^2(1-x^2)\\,dx=\\frac45.</span><p>Away from the poles the common factor <span class=\"fl-inline\">1-x^2</span> cancels. Equate the remaining factors.</p><span class=\"fl-display\">\\frac34=\\frac{15}{4}x^2\\quad\\Rightarrow\\quad x=\\pm\\frac1{\\sqrt5}.</span><p>The angles are approximately <span class=\"fl-inline\">63.4^\\circ</span> and <span class=\"fl-inline\">116.6^\\circ</span>. The two patterns also agree at the poles, where both rates vanish.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Composition of angular momentum",
  "page": 10,
  "groups": [
   {
    "body": "<p>Which total angular momenta can arise from two subsystems, and how are coupled states built from product states?</p>"
   },
   {
    "body": "<p>Start with product labels <i>m<sub>a</sub>,m<sub>b</sub></i>, whose sum fixes total <i>M</i>. Ladder operators and normalization generate irreducible total-<i>J</i> multiplets. Clebsch-Gordan coefficients implement the unitary basis change.</p><span class=\"fl-display\">J=j_a+j_b,j_a+j_b-1,\\ldots,|j_a-j_b|,\\quad M=m_a+m_b</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Only one product reaches <span class=\"fl-inline\">M=j_a+j_b</span>. Lowering that stretched state generates the entire largest multiplet. At the next projection, choose a normalized vector orthogonal to the one just generated. It is the highest weight for the next <span class=\"fl-inline\">J</span>. Repeat until the dimensions add to <span class=\"fl-inline\">(2j_a+1)(2j_b+1)</span>.</p><p>For <span class=\"fl-inline\">j_a\\ge j_b</span>, counting the endpoints gives</p><span class=\"fl-display\">(j_a+j_b)-(j_a-j_b)+1=2j_b+1</span><p>distinct multiplets. Interchanging the labels gives <span class=\"fl-inline\">2\\min(j_a,j_b)+1</span> in general.</p><p>For two spin halves the middle sum belongs to the symmetric triplet and the difference to the antisymmetric singlet. For spin one and spin one-half the first lowering coefficients have ratio <span class=\"fl-inline\">\\sqrt2:1</span>. Unit normalization therefore gives <span class=\"fl-inline\">\\sqrt{2/3}</span> and <span class=\"fl-inline\">\\sqrt{1/3}</span> in the quartet, with the orthogonal combination in the doublet.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Total angular momentum is not obtained by adding magnitudes like ordinary scalars; magnetic projections add directly, while allowed total magnitudes form a discrete triangle range.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Count dimensions: <i>(2j<sub>a</sub>+1)(2j<sub>b</sub>+1)=Σ<sub>J</sub>(2J+1)</i>. Verify normalization, orthogonality, ladder coefficients, and consistent phase choice.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>If subsystems are identical, exchange symmetry imposes additional restrictions. Coupling order and coefficient signs are conventional, though measurable probabilities are invariant.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A Clebsch-Gordan coefficient is an amplitude, not a probability, and one overall sign choice propagates through a whole multiplet.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Build hyperfine, atomic, and nuclear coupled states and predict selection rules or analyzer probabilities.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-18T-11-25.webp\" alt=\"Clebsch Gordan Ladder · + · 0 · - · +2 · +1 · 0 · -1 · -2 · Clebsch-Gordan coupling · ladder operations and normalization construct the allowed total-angular-momentum combinations\"></button><figcaption>Product-state lattice, fixed-M diagonals, and ladder construction of total-J multiplets.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Couple <span class=\"fl-inline\">j_a=1</span> and <span class=\"fl-inline\">j_b=1/2</span>. Write <span class=\"fl-inline\">|m_a,m_b\\rangle</span> for product states. Find the <span class=\"fl-inline\">J=3/2,M=1/2</span> state by lowering the unique stretched state <span class=\"fl-inline\">|1,1/2\\rangle</span> once.</p><p>The total lowering operator is <span class=\"fl-inline\">J_-=J_{a-}+J_{b-}</span>. Its coefficient on the stretched state is <span class=\"fl-inline\">\\hbar\\sqrt3</span>. Lowering the spin-one factor gives <span class=\"fl-inline\">\\hbar\\sqrt2</span>, and lowering the spin-half factor gives <span class=\"fl-inline\">\\hbar</span>. Cancel the common <span class=\"fl-inline\">\\hbar</span> and normalize.</p><span class=\"fl-display\">|3/2,1/2\\rangle_{\\rm coupled}=\\sqrt{\\tfrac23}|0,1/2\\rangle+\\sqrt{\\tfrac13}|1,-1/2\\rangle.</span><p>Each product has <span class=\"fl-inline\">M=1/2</span>, and the probabilities for the first subsystem to have projection zero or one are <span class=\"fl-inline\">2/3</span> and <span class=\"fl-inline\">1/3</span>. They add to one.</p>",
    "heading": "Worked example - Lowering a stretched state of spin one and spin one half",
    "kind": "example"
   },
   {
    "body": "<p>Construct the orthogonal combination with the same total projection. Which total angular momentum must it have?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Exchange the two real coefficients of the lowered state and reverse one sign. In the product basis this gives the normalized combination</p><span class=\"fl-display\">|\\psi\\rangle=\\sqrt{\\frac13}|0,1/2\\rangle-\\sqrt{\\frac23}|1,-1/2\\rangle.</span><p>The squared norm is <span class=\"fl-inline\">1/3+2/3=1</span> and the overlap with the <span class=\"fl-inline\">J=3/2</span> state is <span class=\"fl-inline\">\\sqrt2/3-\\sqrt2/3=0</span>. Both products have <span class=\"fl-inline\">M=1/2</span>. Since <span class=\"fl-inline\">1\\otimes1/2</span> permits only <span class=\"fl-inline\">J=3/2</span> and <span class=\"fl-inline\">J=1/2</span>, this orthogonal state has <span class=\"fl-inline\">J=1/2</span>.</p>"
   },
   {
    "heading": "Self-check - Separating projection and total spin",
    "kind": "check",
    "body": "<p>Two spin-one systems have total projection <span class=\"fl-inline\">M=0</span>. How many independent product states are possible? If one of these products is chosen uniformly at random and the label is hidden, what is the chance that a total-spin measurement gives <span class=\"fl-inline\">J=2</span>?</p>",
    "answer": "<p>The possible projection pairs are <span class=\"fl-inline\">(1,-1)</span>, <span class=\"fl-inline\">(0,0)</span> and <span class=\"fl-inline\">(-1,1)</span>. Their uniform mixture is the identity divided by three on this subspace. The coupled basis has one <span class=\"fl-inline\">M=0</span> ket from each of <span class=\"fl-inline\">J=2,1,0</span>, so the probability of <span class=\"fl-inline\">J=2</span> is <span class=\"fl-inline\">1/3</span>. The other four members of the quintet lie outside the prepared subspace.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "Added Note 1: Derivation of the rotation matrix",
  "page": 12,
  "groups": [
   {
    "body": "<p>How does a symmetric collection of <i>2j</i> spin-one-half factors derive the maximal-<i>j</i> rotation coefficients?</p>"
   },
   {
    "body": "<p>Use the spin-<i>j</i> representation as the completely symmetric subspace of <i>2j</i> abstract spinors. This is a representation construction and does not assert that every physical spin-<i>j</i> object is composite.</p><span class=\"fl-display\">r=j+m,\\quad s=j-m,\\quad N_{r,s}=\\frac{(2j)!}{r!\\,s!}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>To keep the count <span class=\"fl-inline\">s</span> separate from the sine, write <span class=\"fl-inline\">C=\\cos(\\theta/2)</span> and <span class=\"fl-inline\">S=\\sin(\\theta/2)</span>. Rotate every up spinor to <span class=\"fl-inline\">C|+\\rangle-S|-\\rangle</span> and every down spinor to <span class=\"fl-inline\">S|+\\rangle+C|-\\rangle</span>.</p><p>If <span class=\"fl-inline\">t</span> ups turn down and <span class=\"fl-inline\">u</span> downs turn up, the new up count is <span class=\"fl-inline\">r'=r-t+u</span>. Thus <span class=\"fl-inline\">u=m'-m+t</span> and <span class=\"fl-inline\">s'=2j-r'</span>. For each initial placement, the contribution at these flip counts is</p><span class=\"fl-display\">\\binom rt\\binom su(-1)^t C^{2j-t-u}S^{t+u}.</span><p>Sum over the integers with <span class=\"fl-inline\">0\\le t\\le r</span> and <span class=\"fl-inline\">0\\le u\\le s</span>. There are <span class=\"fl-inline\">N_{r,s}</span> initial placements with equal weight. The initial ket and final bra contribute normalization factors <span class=\"fl-inline\">1/\\sqrt{N_{r,s}}</span> and <span class=\"fl-inline\">1/\\sqrt{N_{r',s'}}</span>, leaving a factor <span class=\"fl-inline\">\\sqrt{N_{r,s}/N_{r',s'}}</span> multiplying the sum. Expanding the binomial coefficients gives the factorials in the rotation matrix.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The derivation explains factorials as combinatorics, half angles as spinor rotations, and the finite sum as all indistinguishable ways to reach the same final magnetic count.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Recover spin-half and spin-one tables, verify the number of symmetric basis states is <i>2j+1</i>, and check every rotation column is normalized.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The constituent spinors are mathematical carriers of the representation. Interpreting them as literal internal particles without independent evidence is unwarranted.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The construction proves a representation identity, not the physical compositeness of nuclei, atoms, or elementary particles.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Use the combinatorial method to derive selected high-spin coefficients and implement stable numerical rotations.</p>",
    "heading": "Applications"
   },
   {
    "body": "<p>Represent <span class=\"fl-inline\">j=2,m=2</span> by four plus spinors. Rotate each as <span class=\"fl-inline\">|+\\rangle\\mapsto c|+\\rangle-s_\\theta|-\\rangle</span> with <span class=\"fl-inline\">c=\\cos(\\theta/2)</span> and <span class=\"fl-inline\">s_\\theta=\\sin(\\theta/2)</span>. Determine the amplitude for the symmetric <span class=\"fl-inline\">m'=0</span> state.</p><p>Exactly two of the four spinors must flip. There are <span class=\"fl-inline\">\\binom42=6</span> placements of those flips and every product term has amplitude <span class=\"fl-inline\">c^2s_\\theta^2</span>. The normalized target is a sum of six orthogonal products with coefficient <span class=\"fl-inline\">1/\\sqrt6</span> each.</p><span class=\"fl-display\">d^2_{0,2}=\\frac6{\\sqrt6}c^2s_\\theta^2=\\sqrt6\\,c^2s_\\theta^2.</span><p>At a right angle <span class=\"fl-inline\">c^2=s_\\theta^2=1/2</span>. The probability is <span class=\"fl-inline\">6/16=3/8</span>. The normalization of the final symmetric state accounts for the square root in the amplitude.</p>",
    "heading": "Worked example - Why six indistinguishable placements give a square root",
    "kind": "example"
   },
   {
    "body": "<p>At the same right angle, what probabilities belong to the other four magnetic projections? Verify normalization by counting placements.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Each ordered product has probability <span class=\"fl-inline\">1/16</span> and products with the same number of flips appear symmetrically. Zero or four flips each give <span class=\"fl-inline\">1/16</span>. One or three flips each give <span class=\"fl-inline\">4/16</span>. Including two flips gives <span class=\"fl-inline\">(1+4+6+4+1)/16=1</span>.</p>"
   },
   {
    "heading": "Self-check - How can every route be present at a zero?",
    "kind": "check",
    "body": "<p>Start with <span class=\"fl-inline\">j=3,m=0</span> and turn the axes through <span class=\"fl-inline\">\\pi/2</span> about <span class=\"fl-inline\">y</span>. Use flip counts to find the amplitude to return to <span class=\"fl-inline\">m'=0</span>.</p>",
    "answer": "<p>The initial and final counts are the same, so the normalization ratio is one and <span class=\"fl-inline\">t=u</span>. Each route has magnitude <span class=\"fl-inline\">1/8</span> from six half-angle factors. The four classes contribute</p><span class=\"fl-display\">d^3_{00}(\\pi/2)=\\tfrac18(1-9+9-1)=0.</span><p>The two middle classes each have <span class=\"fl-inline\">\\binom31^2=9</span> placements per initial string. The zero comes from the relative signs, in agreement with <span class=\"fl-inline\">P_3(0)=0</span>.</p>"
   }
  ]
 },
 {
  "id": "8",
  "title": "Added Note 2: Conservation of parity in photon emission",
  "page": 13,
  "groups": [
   {
    "body": "<p>How can photon emission conserve parity when a directional circular-helicity state is not itself a parity eigenstate?</p>"
   },
   {
    "body": "<p>Parity reverses photon momentum while angular momentum, as an axial quantity, is unchanged. Therefore a helicity label relative to momentum changes when direction reverses. Complete states must include both direction and polarization.</p><span class=\"fl-display\">P|R,\\uparrow \\rangle =\\eta _\\gamma |L,\\downarrow \\rangle ,\\quad |\\gamma _\\pm\\rangle =\\frac{|R,\\uparrow \\rangle \\pm|L,\\downarrow \\rangle }{\\sqrt2}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Call the upward right-helicity mode <span class=\"fl-inline\">|a\\rangle</span> and the downward left-helicity mode <span class=\"fl-inline\">|b\\rangle</span>. Choose phases so parity exchanges them with the same sign <span class=\"fl-inline\">\\eta_\\gamma=\\pm1</span> in both directions. Then <span class=\"fl-inline\">P^2=I</span> and</p><span class=\"fl-display\">P|\\gamma_\\pm\\rangle=\\pm\\eta_\\gamma|\\gamma_\\pm\\rangle.</span><p>The other pair consists of upward left and downward right helicity. With a general complex phase for the first exchange, the reverse exchange uses its conjugate and the partner term in each eigenket carries the first phase.</p><p>For emission into a complete radiation mode of definite parity, conservation requires <span class=\"fl-inline\">\\pi_i=\\pi_f\\pi_\\gamma</span>. Electric multipoles have <span class=\"fl-inline\">\\pi_\\gamma=(-1)^L</span> and magnetic multipoles have <span class=\"fl-inline\">\\pi_\\gamma=(-1)^{L+1}</span>. Thus the two dipole types impose opposite requirements on the material states. One traveling photon mode alone supplies no parity eigenvalue.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Parity is a property of a complete transformation orbit, not of an incompletely specified helicity with one fixed direction. This resolves the apparent conflict between directional photons and parity-conserving electromagnetic emission.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Apply parity twice, verify the paired combinations return with eigenvalues, and check that direction and helicity are both transformed. Connect the material parity change to electric versus magnetic multipoles.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Weak interactions can violate parity, and detector geometry may select one direction. The note concerns electromagnetic emission under the stated symmetry, not every photon-producing process.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A single circular photon traveling in one chosen direction has no definite parity by itself; completing the state with its inverted partner is essential.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Build parity-adapted photon bases for transition selection rules and distinguish genuine violation from incomplete state labelling.</p>",
    "heading": "Applications"
   },
   {
    "body": "<p>An excited atomic level has <span class=\"fl-inline\">J_i=1</span> and odd parity. It decays to a <span class=\"fl-inline\">J_f=0</span> level of even parity in a parity-conserving electromagnetic transition. Which photon multipole is allowed by angular momentum and parity?</p><p>The angular-momentum triangle forces the radiation to carry multipole order <span class=\"fl-inline\">L=1</span>. Parity conservation requires <span class=\"fl-inline\">\\pi_i=\\pi_f\\pi_\\gamma</span>, so the radiation must have odd parity. Electric multipoles have parity <span class=\"fl-inline\">(-1)^L</span> and magnetic multipoles <span class=\"fl-inline\">(-1)^{L+1}</span>. Thus</p><span class=\"fl-display\">\\pi(E1)=-1,\\qquad \\pi(M1)=+1.</span><p>The electric dipole channel satisfies both conditions. This statement concerns a photon mode of definite angular momentum and parity, obtained from a superposition of directions and helicities. A single directional helicity measurement alone does not define the parity.</p>",
    "heading": "Worked example - Choosing between electric and magnetic dipole radiation",
    "kind": "example"
   },
   {
    "body": "<p>Keep the same angular momenta but make the initial parity even. What channel survives these two tests? Does permission guarantee an observable rate?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The angular momenta <span class=\"fl-inline\">J_i=1</span> and <span class=\"fl-inline\">J_f=0</span> still require <span class=\"fl-inline\">L=1</span>. Both atomic parities are now even, so the radiation must have parity <span class=\"fl-inline\">\\pi_\\gamma=\\pi_i/\\pi_f=+1</span>.</p><span class=\"fl-display\">\\pi(E1)=(-1)^1=-1,\\qquad \\pi(M1)=(-1)^2=+1.</span><p>The magnetic dipole channel survives both tests. An observable rate also requires a sufficiently large transition matrix element, which other selection rules may force to vanish.</p>"
   },
   {
    "heading": "Self-check - Equal populations with a phase delay",
    "kind": "check",
    "body": "<p>Take <span class=\"fl-inline\">P|a\\rangle=|b\\rangle</span> and <span class=\"fl-inline\">P|b\\rangle=|a\\rangle</span>. A phase shifter prepares <span class=\"fl-inline\">(|a\\rangle+i|b\\rangle)/\\sqrt2</span>. What probabilities would an ideal even-odd parity analyzer give? What happens if the delay is removed?</p>",
    "answer": "<p>Project onto the normalized sum and difference. The coefficients are <span class=\"fl-inline\">(1+i)/2</span> and <span class=\"fl-inline\">(1-i)/2</span>, each of squared magnitude <span class=\"fl-inline\">1/2</span>. Removing the relative phase prepares the even state with certainty. The two directional intensities remain equal throughout.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 14,
  "groups": [
   {
    "body": "<p><b>Problem.</b> An electric-dipole transition has helicity amplitudes <span class=\"fl-inline\">A_R=a(1+\\cos\\theta)/2</span> and <span class=\"fl-inline\">A_L=-a(1-\\cos\\theta)/2</span>. Which polarization is emitted at each pole for this initial magnetic projection? What changes if that projection reverses?</p><p><b>Solution.</b> At <span class=\"fl-inline\">\\theta=0</span> the cosine is <span class=\"fl-inline\">+1</span>. The two amplitudes become <span class=\"fl-inline\">a</span> and zero. At <span class=\"fl-inline\">\\theta=\\pi</span> the cosine is <span class=\"fl-inline\">-1</span>, so they become zero and <span class=\"fl-inline\">-a</span>.</p><span class=\"fl-display\">(A_R,A_L)_{0}=(a,0),</span><span class=\"fl-display\">(A_R,A_L)_{\\pi}=(0,-a).</span><p>The surviving channel changes because the helicity is referred to the outgoing direction. At either pole the summed intensity is proportional to <span class=\"fl-inline\">|a|^2</span>.</p><p><b>Reversal check.</b> Reversing the initial projection interchanges the preferred helicities at fixed direction for the corresponding opposite transition. The polar intensities are equal for equal reduced strengths. A detector that sums polarizations misses the reversal.</p>",
    "heading": "Worked Example 1 - Dipole helicity endpoints",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Derive the angular intensity of the same electric-dipole transition when polarization is unobserved. Then find the fraction transmitted by an ideal right-circular analyzer.</p><p><b>Solution.</b> The two helicities are orthogonal final states. Put <span class=\"fl-inline\">u=\\cos\\theta</span> and add squared amplitudes.</p><span class=\"fl-display\">I(\\theta)\\propto\\frac{|a|^2}{4}[(1+u)^2+(1-u)^2]</span><span class=\"fl-display\">=\\frac{|a|^2}{2}(1+u^2).</span><p>The terms linear in <span class=\"fl-inline\">u</span> cancel. An equatorial detector therefore measures half the polar intensity for the same acceptance.</p><p><b>Analyzer check.</b> Select only the <span class=\"fl-inline\">R</span> term and divide by the unfiltered intensity in that direction. The transmitted fraction is</p><span class=\"fl-display\">P(R\\mid\\theta)=\\frac{(1+u)^2}{2(1+u^2)}.</span><p>It is one at the forward pole, one half at the equator and zero at the backward pole. The analyzer resolves information absent from the total pattern.</p>",
    "heading": "Worked Example 2 - Unpolarized dipole intensity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A photon polarized along <span class=\"fl-inline\">x</span> travels in the <span class=\"fl-inline\">+z</span> direction and scatters in the <span class=\"fl-inline\">xz</span> plane. For an isotropic electric-dipole scatterer, find the amplitude in the outgoing <span class=\"fl-inline\">y</span> channel. What happens if the analyzer is tilted or the response is anisotropic?</p><p><b>Solution.</b> The outgoing transverse basis can be chosen as <span class=\"fl-inline\">\\hat{\\mathbf y}</span> and <span class=\"fl-inline\">\\boldsymbol\\epsilon_\\parallel=(\\cos\\theta,0,-\\sin\\theta)</span>. Isotropy makes the scattering amplitude proportional to the projection of the incident polarization onto the analyzer. For a common factor <span class=\"fl-inline\">K</span>,</p><span class=\"fl-display\">A_\\perp=K\\hat{\\mathbf y}\\cdot\\hat{\\mathbf x}=0,\\qquad</span><span class=\"fl-display\">A_\\parallel=K\\cos\\theta.</span><p>In a route-by-route description the intermediate amplitudes in the crossed channel cancel coherently. Excitation of the scatterer can still occur.</p><p><b>Null check.</b> Tilt the analyzer from <span class=\"fl-inline\">y</span> toward <span class=\"fl-inline\">\\boldsymbol\\epsilon_\\parallel</span> through a small angle <span class=\"fl-inline\">\\epsilon</span>. The amplitude becomes <span class=\"fl-inline\">K\\sin\\epsilon\\cos\\theta</span>, linear in the tilt when <span class=\"fl-inline\">\\cos\\theta\\ne0</span>. The intensity starts quadratically. An anisotropic response with a nonzero <span class=\"fl-inline\">yx</span> matrix element can produce a signal even at zero tilt.</p>",
    "heading": "Worked Example 3 - Scattering null",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Normalize the two-photon ket <span class=\"fl-inline\">|RR\\rangle-|LL\\rangle</span>. What can one photon reveal about the relative phase? Predict the effect on linear coincidences if the second term gains a phase <span class=\"fl-inline\">e^{i\\delta}</span>.</p><p><b>Solution.</b> The two joint basis kets are orthogonal and each has unit norm. Their difference has squared norm two. The normalized family is</p><span class=\"fl-display\">|\\Psi_\\delta\\rangle=\\frac{|RR\\rangle-e^{i\\delta}|LL\\rangle}{\\sqrt2}.</span><p>The possible circular coincidences <span class=\"fl-inline\">RR</span> and <span class=\"fl-inline\">LL</span> each have probability <span class=\"fl-inline\">1/2</span>. Tracing over either photon removes the cross term because <span class=\"fl-inline\">\\langle L|R\\rangle=0</span>. The other photon alone has density matrix <span class=\"fl-inline\">I/2</span> for every <span class=\"fl-inline\">\\delta</span>.</p><p><b>Linear check.</b> Use the chapter's opposite transverse phase conventions for the counterpropagating photons. With <span class=\"fl-inline\">u=\\alpha-\\beta</span>, the amplitude for both positive analyzer ports is</p><span class=\"fl-display\">\\mathcal A_{++}=\\frac{e^{iu}-e^{i\\delta}e^{-iu}}{2\\sqrt2}.</span><p>Its probability is <span class=\"fl-inline\">\\sin^2(u-\\delta/2)/2</span>. The two negative ports give the same probability, so the total same-label probability is <span class=\"fl-inline\">\\sin^2(u-\\delta/2)</span>. A change in relative phase shifts the coincidence pattern.</p>",
    "heading": "Worked Example 4 - Positronium normalization",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Distinguish the coherent positronium state <span class=\"fl-inline\">(|RR\\rangle-|LL\\rangle)/\\sqrt2</span> from an equal incoherent mixture of <span class=\"fl-inline\">RR</span> and <span class=\"fl-inline\">LL</span>. Which linear-analyzer settings give the greatest contrast?</p><p><b>Solution.</b> The circular coincidence probabilities and each photon's reduced state are identical in the two preparations. For the coherent state, projection onto the linear ports adds the two amplitudes before squaring. Summing the two same-label outcomes gives</p><span class=\"fl-display\">P_{\\rm same}=\\sin^2(\\alpha-\\beta).</span><p>For the mixture each circular product state gives independent half probabilities at each linear analyzer, so <span class=\"fl-inline\">P_{++}=P_{--}=1/4</span> and <span class=\"fl-inline\">P_{\\rm same}=1/2</span> at every setting.</p><p><b>Contrast check.</b> Parallel analyzer axes give same-label fractions zero and <span class=\"fl-inline\">1/2</span>, respectively. Axes differing by <span class=\"fl-inline\">90^\\circ</span> give one and <span class=\"fl-inline\">1/2</span>. Both settings maximize the absolute difference. A <span class=\"fl-inline\">45^\\circ</span> separation gives <span class=\"fl-inline\">1/2</span> for either preparation and would fail this test.</p>",
    "heading": "Worked Example 5 - Entanglement versus mixture",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the ideal angular pattern for an aligned <span class=\"fl-inline\">j=2,m=0</span> nucleus emitting a photon to a <span class=\"fl-inline\">j_f=0</span> state. Locate its nodes and maxima. How could incomplete alignment alter the pattern?</p><p><b>Solution.</b> Put <span class=\"fl-inline\">x=\\cos\\theta</span>. The two transverse helicities give a combined angular factor <span class=\"fl-inline\">2(1-x^2)[P'_j(x)]^2/[j(j+1)]</span>. For <span class=\"fl-inline\">j=2</span>, <span class=\"fl-inline\">P_2(x)=(3x^2-1)/2</span>, so <span class=\"fl-inline\">P'_2(x)=3x</span>. The shape is</p><span class=\"fl-display\">I_\\gamma(\\theta)\\propto (1-x^2)x^2</span><span class=\"fl-display\">=\\sin^2\\theta\\cos^2\\theta.</span><p>There are nodes at both poles and at the equator. Since the shape is <span class=\"fl-inline\">\\sin^2(2\\theta)/4</span>, maxima occur at <span class=\"fl-inline\">45^\\circ</span> and <span class=\"fl-inline\">135^\\circ</span>. The pattern is unchanged under front-to-back reversal.</p><p><b>Alignment check.</b> An incoherent population of other initial <span class=\"fl-inline\">m</span> states adds their angular intensities with nonnegative weights. An isotropic unaligned fraction adds a constant background and fills the ideal nodes. A scalar <span class=\"fl-inline\">P_2^2</span> pattern would already be wrong at the poles.</p>",
    "heading": "Worked Example 6 - Spin-two gamma pattern",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Couple <span class=\"fl-inline\">j_a=2</span> to <span class=\"fl-inline\">j_b=1/2</span>. Find the allowed total angular momenta, list their magnetic projections and check the number of independent states.</p><p><b>Solution.</b> The largest total is the sum <span class=\"fl-inline\">5/2</span> and the smallest is the absolute difference <span class=\"fl-inline\">3/2</span>. Descend by integers between them. Each <span class=\"fl-inline\">J</span> multiplet contains <span class=\"fl-inline\">M=-J,-J+1,\\ldots,J</span>. Thus</p><span class=\"fl-display\">J=\\tfrac52:\\quad M=\\pm\\tfrac52,\\pm\\tfrac32,\\pm\\tfrac12,</span><span class=\"fl-display\">J=\\tfrac32:\\quad M=\\pm\\tfrac32,\\pm\\tfrac12.</span><p>There are two multiplets with six and four states. The product basis contains <span class=\"fl-inline\">(2j_a+1)(2j_b+1)=5\\times2=10</span> states, so the counts agree.</p><p><b>Projection check.</b> The value <span class=\"fl-inline\">M=5/2</span> can arise only from <span class=\"fl-inline\">(m_a,m_b)=(2,1/2)</span>. At <span class=\"fl-inline\">M=3/2</span> there are two possible assignments, consistent with one state in each multiplet.</p>",
    "heading": "Worked Example 7 - Angular-momentum triangle",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Construct the normalized <span class=\"fl-inline\">M=0</span> triplet and singlet of two spin halves. Use the total raising operator to distinguish them.</p><p><b>Solution.</b> The two product kets with zero projection are <span class=\"fl-inline\">|{+}{-}\\rangle</span> and <span class=\"fl-inline\">|{-}{+}\\rangle</span>. Their normalized exchange-even and exchange-odd combinations are</p><span class=\"fl-display\">|1,0\\rangle=\\frac{|{+}{-}\\rangle+|{-}{+}\\rangle}{\\sqrt2},</span><span class=\"fl-display\">|0,0\\rangle=\\frac{|{+}{-}\\rangle-|{-}{+}\\rangle}{\\sqrt2}.</span><p>Orthogonality of the product kets gives unit norms and zero mutual overlap.</p><p><b>Ladder check.</b> Write <span class=\"fl-inline\">J_+=J_{a+}+J_{b+}</span>. Each product ket is taken to <span class=\"fl-inline\">\\hbar|{+}{+}\\rangle</span> because just its downward spin can be raised. The two paths add for the triplet and cancel for the singlet.</p><span class=\"fl-display\">J_+|1,0\\rangle=\\sqrt2\\,\\hbar|1,1\\rangle,</span><span class=\"fl-display\">J_+|0,0\\rangle=0.</span><p>This identifies total angular momentum even though both input states have the same <span class=\"fl-inline\">M</span>.</p>",
    "heading": "Worked Example 8 - Two spin halves",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Build <span class=\"fl-inline\">|j=3/2,m=1/2\\rangle</span> as a symmetric product of spin halves. Count the placements of the two spin labels and normalize the sum.</p><p><b>Solution.</b> The number of factors is <span class=\"fl-inline\">2j=3</span>. The up and down counts must satisfy <span class=\"fl-inline\">r+s=3</span> and <span class=\"fl-inline\">(r-s)/2=1/2</span>. Thus <span class=\"fl-inline\">r=2</span> and <span class=\"fl-inline\">s=1</span>. Choosing the down position gives <span class=\"fl-inline\">3!/(2!1!)=3</span> orthogonal product terms. Denote them by <span class=\"fl-inline\">u_1=|{-}{+}{+}\\rangle</span>, <span class=\"fl-inline\">u_2=|{+}{-}{+}\\rangle</span> and <span class=\"fl-inline\">u_3=|{+}{+}{-}\\rangle</span>. Then</p><span class=\"fl-display\">|\\tfrac32,\\tfrac12\\rangle=\\frac{u_1+u_2+u_3}{\\sqrt3}.</span><p><b>Check.</b> Any permutation only rearranges the terms. Each placement has probability <span class=\"fl-inline\">1/3</span>. Allowing zero through three downward factors gives one symmetric state at each of the four projections <span class=\"fl-inline\">3/2,1/2,-1/2,-3/2</span>.</p>",
    "heading": "Worked Example 9 - Symmetric-spin count",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A parity operation exchanges <span class=\"fl-inline\">|R,\\uparrow\\rangle</span> and <span class=\"fl-inline\">|L,\\downarrow\\rangle</span> with the same convention factor <span class=\"fl-inline\">\\eta_\\gamma=\\pm1</span>. Construct parity eigenstates and relate the result to electric- and magnetic-dipole emission.</p><p><b>Solution.</b> The two direction-helicity states are orthogonal. Normalize their sum and difference as</p><span class=\"fl-display\">|\\gamma_\\pm\\rangle=\\frac{|R,\\uparrow\\rangle\\pm|L,\\downarrow\\rangle}{\\sqrt2}.</span><p>Inverting both terms interchanges them, so <span class=\"fl-inline\">P|\\gamma_\\pm\\rangle=\\pm\\eta_\\gamma|\\gamma_\\pm\\rangle</span>. Inverting again returns the original state. A single directional ket is not an eigenstate since the momentum and helicity both reverse.</p><p><b>Selection check.</b> For parity-conserving emission the initial material parity is the product of final material parity and radiation multipole parity. Electric dipole radiation has parity <span class=\"fl-inline\">-1</span>, so an E1 transition changes material parity. Magnetic dipole radiation has parity <span class=\"fl-inline\">+1</span>, so an M1 transition preserves it. A full multipole state includes the required angular dependence as well as the paired directions.</p>",
    "heading": "Worked Example 10 - Photon parity pair",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why do the two helicity probabilities add for an electric-dipole measurement with no polarization analyzer?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Right and left helicities are orthogonal photon states. A detector that accepts both outcomes sums their probabilities. A linear polarizer instead projects both helicity amplitudes onto one common output, where a phase-dependent cross term can remain.</p>"
   },
   {
    "body": "<p><b>Question.</b> What produces the crossed-polarizer scattering null?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In the isotropic dipole model the different intermediate amplitudes for the crossed output cancel. The resulting amplitude contains the dot product of the <span class=\"fl-inline\">x</span> input polarization with the selected <span class=\"fl-inline\">y</span> output. It is zero by orthogonality, even if the scatterer responds strongly in another channel.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is the positronium pair entangled?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A product ket with nonzero <span class=\"fl-inline\">RR</span> and <span class=\"fl-inline\">LL</span> amplitudes would also have nonzero <span class=\"fl-inline\">RL</span> and <span class=\"fl-inline\">LR</span> amplitudes. The coherent difference has neither crossed circular amplitude. Its joint linear correlations depend on a relative phase that neither local measurement can reveal.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is two-photon annihilation of ground-state triplet positronium forbidden in the ideal vacuum problem?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The two real photons are identical bosons and their combined state must be symmetric on exchange. For a spin-one parent the allowed helicity amplitudes cannot satisfy both that exchange symmetry and the rotation rule for the back-to-back pair. The two-photon amplitude vanishes. Three photons can carry the required symmetry.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does the aligned gamma-ray distribution involve <span class=\"fl-inline\">P'_j</span> instead of just <span class=\"fl-inline\">P_j^2</span>?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A real photon supplies helicities <span class=\"fl-inline\">+1</span> and <span class=\"fl-inline\">-1</span>. Sum the two squared rotation elements <span class=\"fl-inline\">|d^j_{1,0}|^2</span> and <span class=\"fl-inline\">|d^j_{-1,0}|^2</span>. Each contains the associated angular factor built from <span class=\"fl-inline\">P'_j</span>. Using <span class=\"fl-inline\">d^j_{0,0}=P_j</span> would select a longitudinal photon channel that is absent.</p>"
   },
   {
    "body": "<p><b>Question.</b> What adds directly when angular momenta are composed?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The projection operators add, giving <span class=\"fl-inline\">M=m_a+m_b</span> on each product ket. The total quantum number <span class=\"fl-inline\">J</span> instead ranges from <span class=\"fl-inline\">|j_a-j_b|</span> to <span class=\"fl-inline\">j_a+j_b</span> in unit steps. More than one allowed <span class=\"fl-inline\">J</span> can share the same <span class=\"fl-inline\">M</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> What do the fictitious spin halves in Added Note 1 mean?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The symmetric sector of <span class=\"fl-inline\">2j</span> spin-half factors has <span class=\"fl-inline\">2j+1</span> possible projections. Their products provide a way to build the spin-<span class=\"fl-inline\">j</span> rotation matrix and its normalization factors. The construction makes no claim about the particle's physical constituents.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does a photon of definite direction and helicity lack definite parity?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Parity reverses the momentum while leaving angular momentum, an axial vector, unchanged. The helicity relative to the new momentum therefore reverses. The transformed ket has a different direction and polarization. Combining it with its parity partner can give a parity eigenstate.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 25,
  "groups": [
   {
    "body": "<p>Do not add probabilities before combining coherent intermediate scattering routes, and do not add amplitudes across orthogonal detected photon polarizations. The positronium state is not a hidden classical choice between <i>RR</i> and <i>LL</i>; its relative phase controls linear correlations. Helicity is defined relative to each photon's own momentum. A rotation coefficient is an amplitude, but a real gamma ray requires the transverse <i>m'=±1</i> coefficients rather than <span class=\"fl-inline\">d^{j}_{00}</span>. Angular-momentum projections add directly, but magnitudes follow the triangle range and Clebsch-Gordan coefficients must be normalized. The symmetric spinor construction does not prove compositeness. Finally, one directional photon state has no definite parity; the inverted direction-helicity partner is part of the complete parity eigenstate.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Electric-dipole emission from <i>j=1,m=1</i> to <i>j=0</i> has helicity amplitudes proportional to <i>(1±cosθ)/2</i> and unobserved-polarization intensity <i>1+cos<sup>2</sup>θ</i>. Combining absorption and emission gives the polarization-dependent <i>cos<sup>2</sup>θ</i> light-scattering law. Singlet positronium decays into the entangled state <i>(|RR</i>⟩<i>-|LL</i>⟩<i>)/√(2)</i>; exchange and rotation forbid a triplet two-photon final state. Arbitrary-spin rotations use Wigner coefficients, with <span class=\"fl-inline\">d^{j}_{00}</span><i>=P<sub>j</sub>(cosθ)</i>. For an aligned <i>m=0</i> nucleus emitting a real gamma ray to spin zero, summing helicities gives <i>I<sub>γ</sub> ∝ 2(1-x<sup>2</sup>)[P'<sub>j</sub>(x)]<sup>2</sup>/[j(j+1)]</i>, not <i>[P<sub>j</sub>(x)]<sup>2</sup></i>. Coupling <i>j<sub>a</sub>,j<sub>b</sub></i> produces every <i>J</i> from the sum down to the absolute difference and normalized Clebsch-Gordan amplitudes. Symmetric spinors derive the general rotation formula, while complete counterpropagating photon combinations restore definite parity for electromagnetic selection rules.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">A_R=a\\frac{1+\\cos \\theta }2,\\quad A_L=-a\\frac{1-\\cos \\theta }2,\\quad I(\\theta )\\propto1+\\cos ^2\\theta</span>",
    "heading": "18-1 Electric dipole radiation"
   },
   {
    "body": "<span class=\"fl-display\">A_{x\\to\\parallel}=ac\\boldsymbol\\varepsilon_\\parallel^*\\cdot \\hat{\\mathbf x}=ac\\cos \\theta ,\\quad A_{x\\to\\perp}=ac\\boldsymbol\\varepsilon_\\perp^*\\cdot \\hat{\\mathbf x}=0,\\quad I_{x\\to\\parallel}\\propto\\cos ^2\\theta</span>",
    "heading": "18-2 Light scattering"
   },
   {
    "body": "<span class=\"fl-display\">|\\Psi_{2\\gamma }\\rangle =\\frac{|RR\\rangle -|LL\\rangle }{\\sqrt2},\\quad P_\\mathrm{same}(\\alpha ,\\beta )=\\sin ^2(\\alpha -\\beta ),\\quad P_\\mathrm{crossed}(\\alpha ,\\beta )=\\cos ^2(\\alpha -\\beta )</span>",
    "heading": "18-3 The annihilation of positronium"
   },
   {
    "body": "<span class=\"fl-display\">d^j_{m',m}(\\theta)=N_m N_{m'}\\sum_t\\frac{(-1)^t c^{2j+m-m'-2t}s^{m'-m+2t}}{D_t},</span><span class=\"fl-display\">N_q=\\sqrt{(j+q)!(j-q)!},\\quad D_t=(j+m-t)!\\,t!\\allowbreak\\,(m'-m+t)!\\,(j-m'-t)!</span>",
    "heading": "18-4 Rotation matrix for any spin"
   },
   {
    "body": "<span class=\"fl-display\">I_\\gamma (\\theta )\\propto|d^j_{1,0}(\\theta )|^2+|d^j_{-1,0}(\\theta )|^2=\\frac{2(1-x^2)}{j(j+1)}[P'_j(x)]^2,\\quad x=\\cos \\theta</span>",
    "heading": "18-5 Measuring a nuclear spin"
   },
   {
    "body": "<span class=\"fl-display\">J=j_a+j_b,j_a+j_b-1,\\ldots,|j_a-j_b|,\\quad M=m_a+m_b</span>",
    "heading": "18-6 Composition of angular momentum"
   },
   {
    "body": "<span class=\"fl-display\">r=j+m,\\quad s=j-m,\\quad N_{r,s}=\\frac{(2j)!}{r!\\,s!}</span>",
    "heading": "18-7 Added Note 1: Derivation of the rotation matrix"
   },
   {
    "body": "<span class=\"fl-display\">P|R,\\uparrow \\rangle =\\eta _\\gamma |L,\\downarrow \\rangle ,\\quad |\\gamma _\\pm\\rangle =\\frac{|R,\\uparrow \\rangle \\pm|L,\\downarrow \\rangle }{\\sqrt2}</span>",
    "heading": "18-8 Added Note 2: Conservation of parity in photon emission"
   },
   {
    "body": "<ul><li><b>electric-dipole transition.</b> A parity-changing radiation transition governed by a polar-vector operator.</li><li><b>magnetic-dipole transition.</b> A same-parity radiation transition governed by an axial magnetic operator.</li><li><b>reduced amplitude.</b> A direction-independent dynamical factor separated from rotation geometry.</li><li><b>positronium.</b> A bound electron-positron system with singlet and triplet spin configurations.</li><li><b>Wigner coefficient.</b> A component amplitude for rotating <i>|j,m</i>⟩ into <i>|j,m'</i>⟩.</li><li><b>Legendre polynomial.</b> The <i>m=m'=0</i> integer-spin rotation function.</li><li><b>Clebsch-Gordan coefficient.</b> A basis-change amplitude between product and total-angular-momentum states.</li><li><b>stretched state.</b> The unique maximum-<i>M</i> product state of a coupled multiplet.</li><li><b>multiplet.</b> The <i>2J+1</i> magnetic states sharing one total <i>J</i>.</li><li><b>parity-adapted photon state.</b> A superposition of direction-helicity partners that is an inversion eigenstate.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
