Feynman.add('3-02', 'lessons', [
 {
  "id": "1",
  "title": "Probability wave amplitudes",
  "page": 3,
  "groups": [
   {
    "body": "<p>How are the wave and particle viewpoints joined by a complex amplitude whose phase propagates but whose absolute square predicts localized detection statistics?</p>"
   },
   {
    "body": "<p>Consider a free particle with a definite momentum. Choose the plane-wave phase <span class=\"fl-inline\">\\omega t-\\mathbf k\\cdot\\mathbf r</span>, with <span class=\"fl-inline\">E=\\hbar\\omega</span> and <span class=\"fl-inline\">\\mathbf p=\\hbar\\mathbf k</span>. The opposite phase convention gives the same probabilities when used consistently, including the corresponding changes to the operators.</p><p>A single plane wave has constant density <span class=\"fl-inline\">|A|^2</span> throughout space. A nonzero constant cannot integrate to one over infinite space. Wave packets describe localized preparations by superposing different wave vectors.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">\\psi (\\mathbf r,t)=Ae^{i(\\omega  t-\\mathbf k\\cdot \\mathbf r)},\\quad E=\\hbar \\omega ,\\quad\\mathbf p=\\hbar \\mathbf k,\\quad P(\\mathbf r,t)=|\\psi |^2</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Compare the same plane wave at two events. A time increment advances the phase by <span class=\"fl-inline\">\\omega\\Delta t</span> and a displacement changes it by <span class=\"fl-inline\">-\\mathbf k\\cdot\\Delta\\mathbf r</span>. The measured energy and momentum relations combine them into one dimensionless phase change.</p><span class=\"fl-display\">\\Delta\\phi=\\frac{E\\Delta t-\\mathbf p\\cdot\\Delta\\mathbf r}{\\hbar}.</span><p>Both terms in the numerator have units of action. For a packet in one dimension, absorb the Fourier normalization into the coefficients <span class=\"fl-inline\">a(k)</span> and add the amplitudes.</p><span class=\"fl-display\">\\psi(x,t)=\\int a(k)e^{i[\\omega(k)t-kx]}\\,dk.</span><p>At <span class=\"fl-inline\">t=0</span>, choosing <span class=\"fl-inline\">a(k)=b(k)e^{ikx_0}</span> with <span class=\"fl-inline\">b(k)</span> real and nonnegative lines up the phases at <span class=\"fl-inline\">x_0</span>. Farther away the phases differ, so components can cancel. As time passes, the dependence of <span class=\"fl-inline\">\\omega</span> on <span class=\"fl-inline\">k</span> determines how the packet travels and whether it spreads.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A localized detector event is predicted statistically by the integral of <span class=\"fl-inline\">|\\psi|^2</span> over the sensitive region. The amplitude describes the possible events for one particle. The detector records its full charge in an ideal capture. Relative phase affects the distribution when alternative amplitudes overlap.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>A common phase factor cancels in <span class=\"fl-inline\">|\\psi|^2</span>. Reversing <span class=\"fl-inline\">\\mathbf k</span> reverses the momentum. For packets with finite variances, <span class=\"fl-inline\">\\Delta x\\,\\Delta k\\ge1/2</span>. Narrowing the position distribution raises the lower bound on the wave-number spread. A packet that already exceeds this bound can narrow without increasing its actual momentum spread.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>For a nonrelativistic free electron, <span class=\"fl-inline\">E=p^2/(2m)</span> gives <span class=\"fl-inline\">\\omega=\\hbar k^2/(2m)</span>. Photons and relativistic particles have different dispersion relations. This scalar amplitude also leaves out spin and internal structure.</p>",
    "heading": "Where the approximation holds"
   },
   {
    "body": "<p>For a normalized continuous position wave function, <span class=\"fl-inline\">|\\psi|^2</span> is a probability density. Integrating it over the region covered by a detector gives the probability of a click there in an ideal position measurement. Predicting what happens when two alternatives recombine also requires their relative phase.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Probability-wave amplitudes support electron optics, neutron interferometry, wave-packet dynamics, scattering, and the state-vector language used throughout quantum mechanics.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-02T-05-14.webp\" alt=\"Amplitude Probability Map · Re · Im · amplitude · magnitude squared · probability P · phase affects combination; the squared magnitude predicts event frequency\"></button><figcaption>Complex phase carries energy-momentum information, while its absolute square maps to detector probability.</figcaption></figure>",
    "heading": "Application"
   },
   {
    "body": "<p>Two free matter waves have the same amplitude and nearby wave numbers <span class=\"fl-inline\">k_1</span> and <span class=\"fl-inline\">k_2</span>. Their angular frequencies obey <span class=\"fl-inline\">\\omega=\\hbar k^2/(2m)</span>. How fast does a maximum of their combined probability density travel?</p><p>A maximum occurs when their relative phase <span class=\"fl-inline\">\\Delta\\omega\\,t-\\Delta k\\,x</span> is a multiple of <span class=\"fl-inline\">2\\pi</span>. Holding that multiple fixed as time advances gives</p><span class=\"fl-display\">\\begin{aligned}v_{\\rm beat}&amp;=\\frac{\\omega_2-\\omega_1}{k_2-k_1}\\\\&amp;=\\frac{\\hbar(k_2+k_1)}{2m}=\\frac{\\bar p}{m}.\\end{aligned}</span><p>Here <span class=\"fl-inline\">\\bar p</span> is the mean of the two momenta. In the limit of many components close to one wave number, the same derivative <span class=\"fl-inline\">d\\omega/dk</span> gives the group speed of a narrow packet. Two components alone produce a repeating pattern. Localization requires a range of wave numbers.</p>",
    "heading": "Worked example - How quickly does an interference maximum travel?",
    "kind": "example"
   },
   {
    "body": "<p>Compare the speed of a constant-phase crest of one component at <span class=\"fl-inline\">k=\\bar k</span> with the beat speed. Which speed agrees with the usual particle velocity?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>A crest of a single component keeps <span class=\"fl-inline\">kx-\\omega t</span> constant. The beats instead keep the phase difference of the two components fixed. With <span class=\"fl-inline\">\\omega(k)=\\hbar k^2/(2m)</span> and <span class=\"fl-inline\">\\bar k=(k_1+k_2)/2</span>,</p><span class=\"fl-display\">v_{\\rm phase}=\\frac{\\omega(\\bar k)}{\\bar k}=\\frac{\\hbar\\bar k}{2m},</span><span class=\"fl-display\">v_{\\rm beat}=\\frac{\\omega_2-\\omega_1}{k_2-k_1}=\\frac{\\hbar(k_2+k_1)}{2m}=\\frac{\\bar p}{m}.</span><p>The beat speed is the particle velocity in this nonrelativistic model. A single crest at the mean wave number moves at half that speed.</p>"
   },
   {
    "heading": "Self-check · Translating a wave packet",
    "kind": "check",
    "body": "<p>In the phase convention above, every Fourier coefficient is multiplied by <span class=\"fl-inline\">e^{-ikb}</span>, where <span class=\"fl-inline\">b&gt;0</span>. Does the packet move to the right or left? Does its momentum distribution change?</p>",
    "answer": "<p>Combine the new factor with the spatial exponential to obtain <span class=\"fl-inline\">e^{-ik(x+b)}</span>. The new wave function at <span class=\"fl-inline\">x</span> equals the old one at <span class=\"fl-inline\">x+b</span>, so its center moves left by <span class=\"fl-inline\">b</span>. The factor has unit magnitude for each <span class=\"fl-inline\">k</span>, leaving the momentum probabilities unchanged.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Measurement of position and momentum",
  "page": 7,
  "groups": [
   {
    "body": "<p>Why do increasingly precise position preparations require increasingly broad momentum distributions, and how does the apparatus define which distribution is observed?</p>"
   },
   {
    "body": "<p>Represent a one-dimensional packet as a Fourier superposition <i>ψ(x)=∫ a(k)e<sup>−ikx</sup> dk/√(2π)</i> in the chapter's phase convention. Position detection samples <i>|ψ(x)|<sup>2</sup></i>; momentum analysis samples <i>|a(k)|<sup>2</sup></i> with <i>p=</i>ℏ <i>k</i>. An aperture, microscope, grating, or time-of-flight device implements a physical measurement with finite resolution.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">\\psi (x)=\\frac1{\\sqrt{2\\pi}}\\int a(k)e^{-ikx}\\,dk,\\quad\\Delta x\\Delta k\\ge\\frac12,\\quad\\Delta x\\Delta p\\ge\\frac\\hbar 2</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Fourier inversion expresses one state in two bases. An amplitude <span class=\"fl-inline\">a(k)</span> concentrated in a narrow range of wave numbers gives an extended, nearly sinusoidal position amplitude. A narrow position packet requires many <span class=\"fl-inline\">k</span> components.</p><p>To see the width relation, prepare a Gaussian with a carrier wave using this section's phase convention.</p><span class=\"fl-display\">\\psi(x)\\propto e^{-x^2/(4\\sigma_x^2)}e^{-ik_0x}.</span><p>Its squared magnitude has position variance <span class=\"fl-inline\">\\sigma_x^2</span>. In the inverse Fourier integral for <span class=\"fl-inline\">a(k)</span> the combined linear term in the exponent is <span class=\"fl-inline\">i(k-k_0)x</span>. Completing the square leaves a factor independent of <span class=\"fl-inline\">x</span> and the same Gaussian integral for each <span class=\"fl-inline\">k</span>.</p><span class=\"fl-display\">a(k)\\propto e^{-\\sigma_x^2(k-k_0)^2}.</span><p>Squaring doubles the exponent. Comparing with a Gaussian density gives <span class=\"fl-inline\">\\sigma_k=1/(2\\sigma_x)</span>, attaining the uncertainty bound. In an experiment, include the detector response when comparing these intrinsic widths with the spread of recorded results.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Position and momentum are not two simultaneous photographs of a classical point. They are probability distributions for different experimental arrangements. The transformation between them preserves all state information, including phase, but direct measurement of one distribution does not reveal the phase of its amplitude.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Fourier normalization makes the integrated probabilities agree. Translating the packet shifts mean position without changing momentum probability; multiplying by <span class=\"fl-inline\">e^{-ik_0 x}</span> shifts mean momentum without changing position probability. A Gaussian supplies equality; other shapes have a larger product.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Exact position eigenstates and momentum eigenstates are non-normalizable limits. Real apparatus has finite aperture, acceptance, efficiency, and back-action. Relativistic localization and particle creation require field theory at sufficiently small scales.</p>",
    "heading": "Where the approximation holds"
   },
   {
    "body": "<p>The uncertainty tradeoff is not created solely by a clumsy first measurement; it is already present in the Fourier structure of a prepared state, although actual devices add further error and disturbance.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Fourier-limited imaging, electron microscopes, momentum spectroscopy, atom cooling, and coherent pulse design all use the position-momentum representation change.</p>",
    "heading": "Application"
   },
   {
    "body": "<p>Finite trains make the resolution estimates concrete. A nearly monochromatic wave observed over a spatial length <i>L</i> contains about one independent wave-number interval <i>Δ k≈2π/L</i>. A signal observed for time <i>T</i> has frequency resolution <i>Δω≈2π/T</i>. For a diffraction grating with <i>N</i> illuminated grooves used in spectral order <i>m</i>, the resolving power is approximately <i>λ/Δλ=Nm</i>, or <i>Δλ/λ≈1/(Nm)</i>. These are width estimates for finite interference sums: more coherent cycles create a narrower peak in the conjugate variable.</p><span class=\"fl-display\">\\Delta k\\approx\\frac{2\\pi}L,\\quad\\Delta\\omega \\approx\\frac{2\\pi}T,\\quad\\frac{\\Delta\\lambda }\\lambda \\approx\\frac1{Nm}</span><p>One must also distinguish prediction from reconstruction after the fact. A prepared plane wave permits a sharp momentum prediction before detection but supplies no localized position. A localized click followed by a distant click can be used to infer an average momentum along the interval, yet that retrospective inference is not the same as having prepared simultaneous sharp values at the earlier time. Changing the aperture, flight path, grating, or detector changes the state and the probability question. Uncertainty concerns the distributions generated by specified preparations and measurement arrangements, not a prohibition against computing a classical-looking quotient from two completed records.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-02T-08-13.webp\" alt=\"Position Momentum Measurement · position narrowed momentum broadened · the preparation apparatus, not hidden ignorance, sets the tradeoff\"></button><figcaption>Fourier-related position and momentum distributions broaden reciprocally under localization.</figcaption></figure>",
    "heading": "Working through the argument"
   },
   {
    "body": "<p>A packet of neutral atoms is released with transverse position standard deviation <span class=\"fl-inline\">0.30</span> mm, zero mean transverse velocity and an unknown velocity spread. After 0.20 s of free expansion the transverse standard deviation is 0.50 mm. Assume no initial position-velocity correlation and negligible imaging blur.</p><p>Free motion gives <span class=\"fl-inline\">x(t)=x(0)+v_x t</span>. Squaring deviations from the mean and averaging removes the cross term under the stated assumption. Thus the variances add.</p><span class=\"fl-display\">\\sigma_v=\\frac{\\sqrt{(0.50)^2-(0.30)^2}}{0.20}\\,\\mathrm{mm/s}=2.0\\,\\mathrm{mm/s}.</span><p>For atomic mass <span class=\"fl-inline\">1.4\\times10^{-25}</span> kg the inferred momentum width is <span class=\"fl-inline\">2.8\\times10^{-28}\\,\\mathrm{kg\\,m/s}</span>. Subtracting the two measured widths directly would underestimate it.</p>",
    "heading": "Worked example - Seeing a momentum spread after free flight",
    "kind": "example"
   },
   {
    "body": "<p>Could the width initially decrease for a freely evolving packet? Which term would you have to restore to model that behavior?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Yes. Restore <span class=\"fl-inline\">2t\\,\\mathrm{Cov}(x,v_x)</span> in the variance, using the symmetrized covariance for quantum operators. With a negative covariance, components farther to the right tend to move left relative to the mean. The packet can contract before it spreads.</p>"
   },
   {
    "heading": "Worked Example · Reconstruct a contracting packet from three images",
    "kind": "example",
    "body": "<p>Independent copies of one preparation are imaged after free flight. The position standard deviations are <span class=\"fl-inline\">0.30</span>, <span class=\"fl-inline\">0.20</span> and <span class=\"fl-inline\">0.30\\,\\mathrm{mm}</span> at times <span class=\"fl-inline\">0</span>, <span class=\"fl-inline\">0.10</span> and <span class=\"fl-inline\">0.20\\,\\mathrm s</span>. Ignore imaging blur. Determine the velocity spread, the initial symmetrized position–velocity covariance <span class=\"fl-inline\">C</span> and the time of minimum width.</p><p><b>Solution.</b> For <span class=\"fl-inline\">x(t)=x_0+v_xt</span>, expand the square about the moving mean. The two mixed terms give the symmetrized covariance.</p><span class=\"fl-display\">\\sigma_x^2(t)=\\sigma_x^2(0)+2Ct+\\sigma_v^2t^2</span><p>With times in seconds and distances in millimeters the last two images give</p><span class=\"fl-display\">-0.05=0.20C+0.01\\sigma_v^2,\\qquad 0=0.40C+0.04\\sigma_v^2.</span><p>Subtract twice the first equation from the second. The covariance cancels, leaving <span class=\"fl-inline\">\\sigma_v^2=5.0\\,\\mathrm{mm^2/s^2}</span>. Substitution gives <span class=\"fl-inline\">C=-0.50\\,\\mathrm{mm^2/s}</span> and <span class=\"fl-inline\">\\sigma_v\\simeq2.24\\,\\mathrm{mm/s}</span>. Differentiating the variance gives <span class=\"fl-inline\">t_{\\min}=-C/\\sigma_v^2=0.10\\,\\mathrm s</span>.</p>"
   },
   {
    "heading": "Self-check · Predict a fourth image",
    "kind": "check",
    "body": "<p>At <span class=\"fl-inline\">0.30\\,\\mathrm s</span>, what width should the contracting packet have? If only the two equal widths at zero and <span class=\"fl-inline\">0.20\\,\\mathrm s</span> were known, would they imply a vanishing velocity spread?</p>",
    "answer": "<p>Use the minimum as the time origin. The linear term then vanishes and</p><span class=\"fl-display\">\\sigma_x(0.30\\,\\mathrm s)=\\sqrt{0.20^2+5.0(0.30-0.10)^2}\\,\\mathrm{mm}\\simeq0.490\\,\\mathrm{mm}.</span><p>Equal endpoint widths give only one equation relating <span class=\"fl-inline\">C</span> and <span class=\"fl-inline\">\\sigma_v^2</span>. The third image reveals the intervening contraction. No force is needed for a packet with initial position–velocity anticorrelation to narrow.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Crystal diffraction",
  "page": 10,
  "groups": [
   {
    "body": "<p>How does a periodic crystal convert the de Broglie wavelength of a particle into sharply selected scattering directions?</p>"
   },
   {
    "body": "<p>Treat the atoms on parallel lattice planes separated by <span class=\"fl-inline\">d</span> as coherent scattering centers. Elastic scattering changes the direction of the wave vector while preserving its magnitude, <span class=\"fl-inline\">|\\mathbf k_f|=|\\mathbf k_i|=2\\pi/\\lambda</span>. Measure the glancing angle <span class=\"fl-inline\">\\theta</span> from a plane. A large peak requires nearly equal phases for contributions from many equivalent planes.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">2d\\sin \\theta =n\\lambda ,\\quad\\mathbf q=\\mathbf k_f-\\mathbf k_i=\\mathbf G,\\quad\\Delta\\mathbf p=\\hbar \\mathbf G</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>The path via the next plane gains <span class=\"fl-inline\">d\\sin\\theta</span> on each leg. Its excess phase is therefore <span class=\"fl-inline\">(2\\pi/\\lambda)2d\\sin\\theta</span>. When this equals <span class=\"fl-inline\">2\\pi n</span>, contributions from successive planes reinforce.</p><p>The same geometry fixes the magnitude of the change in wave vector.</p><span class=\"fl-display\">|\\mathbf q|=2|\\mathbf k_i|\\sin\\theta</span><span class=\"fl-display\">=\\frac{4\\pi}{\\lambda}\\sin\\theta=\\frac{2\\pi n}{d}.</span><p>The last equality holds at a Bragg peak. The phase factors <span class=\"fl-inline\">e^{-i\\mathbf q\\cdot\\mathbf R}</span> at equivalent lattice sites <span class=\"fl-inline\">\\mathbf R</span> then agree for a reciprocal lattice vector <span class=\"fl-inline\">\\mathbf q=\\mathbf G</span>. The particle gains momentum <span class=\"fl-inline\">\\hbar\\mathbf q</span>. Finite crystal size broadens these peaks, and interference among atoms within the cell can suppress an otherwise allowed peak.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Each detector event is one scattered particle, yet peak directions come from coherent addition over many indistinguishable scattering sites. The crystal is both specimen and interferometer. The peak angle measures wavelength or lattice spacing, while intensity contains information about the unit-cell arrangement.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Setting <i>n=1</i> gives the longest wavelength allowed for a chosen <i>d</i> and geometry. If <i>λ&gt;2d</i>, no first-order Bragg solution exists. Reversing the reciprocal vector corresponds to the symmetry-related momentum transfer. Peak width shrinks as the number of coherently illuminated planes grows.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Bragg's scalar condition assumes elastic scattering and an ideal family of planes. Thermal motion, defects, absorption, multiple scattering, finite domains, and inelastic processes alter intensity or broaden peaks.</p>",
    "heading": "Where the approximation holds"
   },
   {
    "body": "<p>A diffraction peak does not mean a particle bounced from one known lattice plane; alternatives from many indistinguishable sites contribute to the amplitude.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Electron, neutron, and x-ray diffraction determine structures, strains, domain sizes, surface order, and matter-wave wavelengths.</p>",
    "heading": "Application"
   },
   {
    "body": "<p>A crystal can select wavelengths as well as reveal them. In the historical slow-neutron arrangement, a polycrystalline graphite block acts as a long-pass wavelength filter. For shorter wavelengths, the many crystallite orientations ensure that some planes satisfy a Bragg condition, so those neutrons are coherently side-scattered and removed from the forward beam. If the wavelength exceeds twice the largest relevant plane spacing, <i>λ&gt;2d<sub>max</sub></i>, even first-order Bragg diffraction would require <i>sinθ&gt;1</i>; those longer-wavelength neutrons cannot be removed by this Bragg mechanism and preferentially remain in transmission. Cooling or moderating the source first supplies slow neutrons whose de Broglie wavelengths are comparable with interplanar spacings.</p><p>The filter is not a row of mechanical slots that measures which atom scattered each neutron. Its selectivity comes from a coherent amplitude sum over lattice sites and the geometric Bragg cutoff. A detector still records one neutron at a time. Rotating a single crystal selects a direction; using many graphite crystallites supplies many possible plane orientations, efficiently scatters Bragg-eligible shorter wavelengths out of the forward beam, and transmits the long-wavelength tail.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-02T-11-14.webp\" alt=\"Crystal Bragg Diffraction · reflections from successive planes reinforce when their path difference is integral\"></button><figcaption>Path differences across lattice planes select Bragg angles and reciprocal-lattice momentum transfers.</figcaption></figure>",
    "heading": "Working through the argument"
   },
   {
    "body": "<p>At fixed incident wavelength a crystal's first-order diffraction maximum moves from a glancing angle of <span class=\"fl-inline\">30.00^\\circ</span> to <span class=\"fl-inline\">29.90^\\circ</span> as the crystal is warmed. By approximately what fraction has the plane spacing changed?</p><p>For a given order and wavelength, Bragg's condition keeps <span class=\"fl-inline\">d\\sin\\theta</span> fixed. Differentiate that product and divide through by <span class=\"fl-inline\">d\\sin\\theta</span>.</p><span class=\"fl-display\">\\frac{\\Delta d}{d}\\simeq-\\cot\\theta\\,\\Delta\\theta.</span><p>The change in angle is <span class=\"fl-inline\">-0.10\\pi/180\\simeq-0.001745</span> radians. At <span class=\"fl-inline\">30^\\circ</span> the cotangent is <span class=\"fl-inline\">\\sqrt3</span>, giving a positive change of about <span class=\"fl-inline\">0.00302</span>, or 0.30 percent. A larger spacing needs a smaller angle to keep the same path difference.</p>",
    "heading": "Worked example - Reading lattice expansion from a moving peak",
    "kind": "example"
   },
   {
    "body": "<p>An instrument instead reports the angle between incident and scattered beams, and that reading falls by <span class=\"fl-inline\">0.10^\\circ</span> from <span class=\"fl-inline\">60.00^\\circ</span>. Does the inferred expansion stay the same?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The scattering angle in this geometry is <span class=\"fl-inline\">2\\theta</span>. Now the glancing angle changes by only <span class=\"fl-inline\">-0.05^\\circ</span>, so the inferred fractional expansion is about 0.00151, or 0.15 percent. Both the factor of two and the conversion to radians matter.</p>"
   },
   {
    "heading": "Self-check · A missing reflection",
    "kind": "check",
    "body": "<p>A candidate plane spacing is <span class=\"fl-inline\">0.20\\,\\mathrm{nm}</span> and the incident wavelength is <span class=\"fl-inline\">0.30\\,\\mathrm{nm}</span>. Which positive orders are geometrically possible? Would a missing first-order peak disprove this spacing?</p>",
    "answer": "<p>The path difference between adjacent reflecting planes is <span class=\"fl-inline\">2d\\sin\\theta</span>. For constructive interference it must equal <span class=\"fl-inline\">n\\lambda</span>. Hence</p><span class=\"fl-display\">\\sin\\theta=\\frac{n(0.30\\,\\mathrm{nm})}{2(0.20\\,\\mathrm{nm})}=0.75n.</span><p>Only <span class=\"fl-inline\">n=1</span> is possible among positive integers, giving <span class=\"fl-inline\">\\theta\\simeq48.6^\\circ</span>. At <span class=\"fl-inline\">n=2</span> the required sine is already <span class=\"fl-inline\">1.5</span>. A unit cell can give zero net scattering amplitude even at an allowed angle, so a missing first-order peak cannot by itself exclude the spacing.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The size of an atom",
  "page": 13,
  "groups": [
   {
    "body": "<p>Why does an electron not collapse indefinitely toward a Coulomb-attracting nucleus, and what scale follows from balancing confinement with attraction?</p>"
   },
   {
    "body": "<p>Use a nonrelativistic one-electron estimate. Localizing the electron to radius <i>a</i> requires momentum of order ℏ<i>/a</i>, giving kinetic energy of order ℏ<i><sup>2</sup>/(2ma<sup>2</sup>)</i>. Coulomb attraction contributes approximately <i>-e<sup>2</sup>/(4πε<sub>0</sub>a)</i>. The estimate ignores numerical shape factors but correctly identifies the Bohr scale.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">E(a)\\sim\\frac{\\hbar ^2}{2ma^2}-\\frac{e^2}{4\\pi\\epsilon_0a},\\quad a_0=\\frac{4\\pi\\epsilon_0\\hbar ^2}{me^2}</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Write <span class=\"fl-inline\">K=e^2/(4\\pi\\epsilon_0)</span> and estimate <span class=\"fl-inline\">E(a)=\\hbar^2/(2ma^2)-K/a</span>. The kinetic term estimates the cost of momentum spread on localizing a state to size <span class=\"fl-inline\">a</span>. The Coulomb term lowers the energy.</p><span class=\"fl-display\">\\frac{dE}{da}=-\\frac{\\hbar^2}{ma^3}+\\frac{K}{a^2}=\\frac{K}{a^3}(a-a_0),\\qquad a_0=\\frac{\\hbar^2}{mK}</span><p>For <span class=\"fl-inline\">0&lt;a&lt;a_0</span> the slope is negative. Above <span class=\"fl-inline\">a_0</span> it is positive, giving a minimum. At very small <span class=\"fl-inline\">a</span> the inverse-square kinetic term dominates the inverse-radius attraction. Far away the energy approaches zero from below. The exact hydrogen wavefunction determines the distribution of radii around the characteristic scale.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Atomic size is a dynamical quantum balance, not a hard shell or a miniature planetary orbit. The uncertainty argument explains the scale because squeezing a state raises its momentum content. Stability does not require radiation from a classically accelerating orbit because a stationary quantum state is not such an orbit.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>The expression has energy dimensions. The stationary scale decreases with electron mass and increases with ℏ<i><sup>2</sup></i>. Substitution yields approximately <i>5.29×10<sup>−11</sup> m</i>. At the optimum, the virial relation makes potential energy about minus twice kinetic energy for a Coulomb potential.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Finite nuclear mass replaces <i>m</i> by reduced mass. Multi-electron atoms require antisymmetry, screening, and electron-electron repulsion. Relativistic and quantum-electrodynamic corrections matter for high nuclear charge or precision spectroscopy.</p>",
    "heading": "Where the approximation holds"
   },
   {
    "body": "<p>The electron is not held up by a literal uncertainty force. The kinetic-energy cost follows from the momentum distribution required by localization.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Scaling arguments estimate atoms, excitons, quantum dots, gravitational bound states, and the onset of relativistic behavior without solving a full differential equation.</p>",
    "heading": "Application"
   },
   {
    "body": "<p>At the stationary point <span class=\"fl-inline\">K/a_0=\\hbar^2/(ma_0^2)</span>. The attractive potential term is twice the kinetic term in magnitude. This is the Coulomb virial relation <span class=\"fl-inline\">2\\langle T\\rangle=-\\langle V\\rangle</span> for a bound stationary state.</p><span class=\"fl-display\">E_0=-\\frac{\\hbar^2}{2ma_0^2}=-\\frac{mK^2}{2\\hbar^2}</span><p>The nonrelativistic fixed-nucleus hydrogen ground state gives about <span class=\"fl-inline\">-13.6\\,\\mathrm{eV}</span>. The ionization energy measured up to the zero-energy threshold is positive, about one Rydberg.</p><p>Compressing a wavefunction broadens its momentum distribution and raises kinetic energy. In many-electron matter the Pauli principle also prevents identical electrons from occupying the same complete low-energy state. The need to fill distinct states contributes to degeneracy pressure and the stiffness of matter. The pressure is obtained from the energy cost of compression.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-02T-15-13.webp\" alt=\"Atomic Confinement Scale · radius · energy · confinement · attraction · balancing localization energy against attraction selects the atomic scale\"></button><figcaption>Confinement energy rising as inverse radius squared balances Coulomb attraction rising as inverse radius.</figcaption></figure>",
    "heading": "Working through the argument"
   },
   {
    "body": "<p>Replace the electron in a hydrogen-like Coulomb model by a negative particle with 200 times the electron mass and the same charge. First suppose the positive nucleus is fixed. How do the preferred radius and binding energy change?</p><p>Write <span class=\"fl-inline\">K=e^2/(4\\pi\\epsilon_0)</span>. The localization estimate is <span class=\"fl-inline\">E(a)=\\hbar^2/(2ma^2)-K/a</span>. Setting its slope to zero and substituting back gives</p><span class=\"fl-display\">a_*=\\frac{\\hbar^2}{mK},\\qquad E_*=-\\frac{mK^2}{2\\hbar^2}.</span><p>Increasing mass lowers the kinetic cost at a fixed radius, so the atom contracts to about <span class=\"fl-inline\">0.053/200=0.000265</span> nm. The binding magnitude becomes roughly <span class=\"fl-inline\">200(13.6)=2720</span> eV in the point-nucleus model.</p>",
    "heading": "Worked example - Shrinking the orbit scale with a heavier particle",
    "kind": "example"
   },
   {
    "body": "<p>Let the nucleus move and give it mass <span class=\"fl-inline\">1800m_e</span> while the negative particle has mass <span class=\"fl-inline\">200m_e</span>. What replaces the factor of 200 in the comparison with a fixed-nucleus electron?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The relative coordinate has reduced mass <span class=\"fl-inline\">\\mu=mM/(m+M)=180m_e</span>. The radius is therefore about <span class=\"fl-inline\">1/180</span> of the reference radius and the binding magnitude about 180 times the reference value. Recoil makes the atom less tightly bound than the fixed-nucleus calculation predicts.</p>"
   },
   {
    "heading": "Self-check · Two sizes with the same energy",
    "kind": "check",
    "body": "<p>Within the one-scale hydrogen estimate, write <span class=\"fl-inline\">u=a_0/a</span>. Show that <span class=\"fl-inline\">a=2a_0</span> and <span class=\"fl-inline\">a=2a_0/3</span> have the same estimated energy. Do they have the same kinetic energy?</p>",
    "answer": "<p>Divide the energy by the magnitude of the minimum and complete the square.</p><span class=\"fl-display\">\\frac{E(a)}{|E_0|}=u^2-2u=(u-1)^2-1</span><p>Both <span class=\"fl-inline\">u=1/2</span> and <span class=\"fl-inline\">u=3/2</span> give <span class=\"fl-inline\">E=-3|E_0|/4</span>. Their kinetic terms are <span class=\"fl-inline\">|E_0|/4</span> and <span class=\"fl-inline\">9|E_0|/4</span>. The compressed state has nine times the kinetic energy and a more negative potential energy. These are trial sizes, not two distinct stationary hydrogen levels.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Energy levels",
  "page": 16,
  "groups": [
   {
    "body": "<p>How do stationary states, temporal phase, and boundary conditions produce discrete atomic energies and spectral transition frequencies?</p>"
   },
   {
    "body": "<p>For this section use the Schrödinger time dependence <span class=\"fl-inline\">e^{-iEt/\\hbar}</span>. The plane-wave convention used earlier reverses the phase sign consistently. A single energy eigenstate acquires only a common phase, so the spatial probability density stays fixed. A superposition of different energies can develop measurable relative phases.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">H|n\\rangle =E_n|n\\rangle ,\\quad|n,t\\rangle =e^{-iE_nt/\\hbar }|n\\rangle ,\\quad\\omega _{fi}^\\mathrm{signed}=\\frac{E_f-E_i}\\hbar</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Boundary conditions and normalizability restrict the allowed bound-state solutions of <span class=\"fl-inline\">H|n\\rangle=E_n|n\\rangle</span>. Consider a superposition of two such states. For a time-independent observable <span class=\"fl-inline\">A</span> the cross terms in its mean are</p><span class=\"fl-display\">2\\operatorname{Re}\\!\\left[c_m^* c_n A_{mn}e^{i(E_m-E_n)t/\\hbar}\\right],</span><p>with <span class=\"fl-inline\">A_{mn}=\\langle m|A|n\\rangle</span>. Oscillations require both components, a nonzero energy difference and a nonzero matrix element. The angular frequency is <span class=\"fl-inline\">|E_m-E_n|/\\hbar</span>.</p><p>For an upward transition the atom gains energy <span class=\"fl-inline\">E_f-E_i</span>. For downward emission it loses <span class=\"fl-inline\">E_i-E_f</span>. Neglecting recoil, a single photon in either process has positive energy</p><span class=\"fl-display\">\\hbar\\omega_\\gamma=|E_f-E_i|.</span>",
    "heading": "Derivation"
   },
   {
    "body": "<p>An energy level is an allowed eigenvalue of the full bound-system Hamiltonian, not a circular track. Spectral lines measure energy differences rather than absolute energy zero. A stationary state's unchanging density is consistent with nonzero kinetic energy and internal phase evolution.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Adding a constant to every energy changes only one global time phase and leaves transition frequencies unchanged. Downward transitions emit positive photon energy; upward transitions require absorption. Bound levels approach a continuum threshold as ionization is approached.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Real levels have finite lifetimes, widths, fine and hyperfine structure, external-field shifts, and selection rules. A closed time-independent Hamiltonian idealizes coupling to the radiation field and environment.</p>",
    "heading": "Where the approximation holds"
   },
   {
    "body": "<p>\"Stationary\" does not mean the state vector has no time dependence; its phase evolves, while all probabilities for time-independent observables in that eigenstate remain fixed.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Energy levels explain line spectra, lasers, clocks, resonance, chemical bonding, quantum dots, and controlled transitions in quantum technologies.</p>",
    "heading": "Application"
   },
   {
    "body": "<p>Define the signed angular frequency <span class=\"fl-inline\">\\omega_{fi}^{\\rm signed}=(E_f-E_i)/\\hbar</span>. Reversing the transition changes its sign. To relate three lines, add the changes in energy for <span class=\"fl-inline\">0\\to1</span> and <span class=\"fl-inline\">1\\to3</span>. The intermediate energy cancels.</p><span class=\"fl-display\">\\omega _{30}^\\mathrm{signed}=\\frac{E_3-E_0}\\hbar =\\omega _{31}^\\mathrm{signed}+\\omega _{10}^\\mathrm{signed}</span><p>This is the Ritz combination principle. Adding the same constant to every energy leaves all the line frequencies intact. A discrepancy larger than the measurement uncertainty and known line shifts calls the proposed assignment into question.</p><p>For a cascade with two downward steps, both signed differences are negative. Taking their magnitudes gives two positive photon frequencies that add to the direct frequency. For steps in opposite directions, keep the signs until after combining them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-02T-18-15.webp\" alt=\"Energy Levels · n=1 · n=2 · n=3 · n=4 · boundary conditions permit discrete stationary energies and transition frequencies\"></button><figcaption>Normalizable boundary conditions select discrete energies whose differences determine transition frequencies.</figcaption></figure>",
    "heading": "Combining spectral lines"
   },
   {
    "body": "<p>An excited atom can fall through an intermediate level. The upper step emits a 620 nm photon and the lower step emits a 1240 nm photon. What wavelength would correspond to a direct transition from the top to the bottom, if allowed? Neglect recoil.</p><p>The level differences telescope. A direct transition has the sum of the two step energies. Use <span class=\"fl-inline\">hc\\simeq1240\\,\\mathrm{eV\\,nm}</span> to find 2.0 eV for the first step and 1.0 eV for the second.</p><span class=\"fl-display\">\\frac1{\\lambda_{\\rm direct}}=\\frac1{620\\,\\mathrm{nm}}+\\frac1{1240\\,\\mathrm{nm}}.</span><p>The resulting wavelength is about 413 nm. Frequencies add because photon energy is proportional to frequency. The inverse relation between energy and wavelength explains why the direct photon has a shorter wavelength than either step photon.</p>",
    "heading": "Worked example - Rebuilding a three-level ladder from two lines",
    "kind": "example"
   },
   {
    "body": "<p>If no 413 nm line is observed, does that rule out the proposed level spacing? What else sets whether a line appears?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>No. Energy conservation fixes the photon energy for a particular transition. The transition amplitude can vanish by symmetry or be too small to resolve, and the upper level must be populated. The two-step cascade can be strong even when the direct line is absent.</p>"
   },
   {
    "heading": "Self-check · Two lines ending on the same level",
    "kind": "check",
    "body": "<p>Two transitions to the ground state emit photons of <span class=\"fl-inline\">3.1</span> and <span class=\"fl-inline\">2.2\\,\\mathrm{eV}</span>. What photon energy would connect the two upper levels if that transition were allowed? Why does summing the two measured photon energies fail here?</p>",
    "answer": "<p>Call the ground energy <span class=\"fl-inline\">E_g</span> and the two upper energies <span class=\"fl-inline\">E_h&gt;E_m</span>. Subtract the measured photon energies to cancel the common endpoint,</p><span class=\"fl-display\">E_h-E_m=(E_h-E_g)-(E_m-E_g)</span><span class=\"fl-display\">=(3.1-2.2)\\,\\mathrm{eV}=0.9\\,\\mathrm{eV}.</span><p>An allowed direct drop would emit a <span class=\"fl-inline\">0.9\\,\\mathrm{eV}</span> photon, neglecting recoil. To trace a route from the higher level via the ground state to the middle level we must reverse the second measured transition. Adding the two energies would describe two downward transitions from different starting levels.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Philosophical implications",
  "page": 20,
  "groups": [
   {
    "body": "<p>What conceptual commitments follow from the experimental amplitude rules, and which additional interpretive claims go beyond what the equations directly test?</p>"
   },
   {
    "body": "<p>Use an operational core: a preparation defines a quantum state, unitary dynamics propagates amplitudes, a measurement arrangement defines possible outcomes, and the Born rule predicts their probabilities. Complementary arrangements can reveal interference or path information, but not both without a tradeoff. Interpretations may describe the state and outcomes differently while agreeing on these laboratory probabilities.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">P(a\\mid\\mathcal P,\\mathcal M)=|\\langle  a|\\psi _{\\mathcal P}\\rangle |^2,\\quad\\sum_a P(a\\mid\\mathcal P,\\mathcal M)=1</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Start with a testable claim. If a two-path experiment were an ordinary mixture of exclusive alternatives with the same path weights and conditional response as in the single-path calibrations, its prediction would be <span class=\"fl-inline\">P_1+P_2</span> per launch. For coherent amplitudes <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">b</span> the prediction is</p><span class=\"fl-display\">|a+b|^2=P_1+P_2+2\\operatorname{Re}(a^* b).</span><p>A controlled phase shift changes the last term while keeping <span class=\"fl-inline\">P_1</span> and <span class=\"fl-inline\">P_2</span> fixed. This tests the mixture hypothesis. Creating distinguishable records changes the experiment and can make the mixture rule appropriate.</p><p>The uncertainty and complementarity results specify which distributions can be prepared or revealed together. The calculations require no assumption about a conscious observer. Accounts of the state, collapse, branching or hidden variables must agree with the measured statistics. To distinguish two such accounts experimentally one would need a prediction on which they differ.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Quantum theory is objective in the sense that a fully specified preparation and apparatus give reproducible statistical predictions. Context dependence does not mean personal whim: apparatus settings are physical conditions. Probabilities need not be mere ignorance about classical variables because coherent alternatives violate ordinary probability additivity.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>All predicted outcome probabilities must normalize and agree across equivalent representations. No-signalling checks prevent local choice of measurement from controlling a distant marginal distribution. Classical behavior should be recovered under suitable coarse graining or decoherence.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Philosophical language can outrun the chapter's mathematics. The simplified account does not prove a unique interpretation, and nonrelativistic examples do not address every issue in quantum field theory, gravity, or cosmology.</p>",
    "heading": "Where the approximation holds"
   },
   {
    "body": "<p>\"The observer creates reality\" is not an experimental result of the two-slit setup. A measuring device is a physical system whose coupling and record distinguishability can be modeled.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Careful separation of formal prediction, operational statement, and interpretation improves reasoning about quantum information, measurement, causality, and scientific explanation.</p>",
    "heading": "Application"
   },
   {
    "body": "<p>The methodological point is subtler than the slogan that only directly observable things may be discussed. Science routinely introduces fields, atoms, wavefunctions, and other constructs that are not observed in the same manner as a pointer reading. They earn their place by organizing experience and generating precise new predictions. An unmeasurable classical trajectory is not forbidden by decree; it is unhelpful if it has no independent predictive role, and a classical exclusive-path version is wrong if it predicts the additive distribution contradicted by interference.</p><p>Quantum indeterminacy should also be separated from practical unpredictability. A classical system can be deterministic yet impossible to forecast in detail because initial data are finite and chaotic dynamics amplify small errors. Quantum mechanics adds a different statement: even an ideal state specification generally assigns probabilities to the possible outcomes of a chosen measurement. Both theories can make statistical predictions, but the sources of their probability are not automatically the same. Careful reasoning therefore states what the formalism predicts, what is experimentally controllable, and what additional interpretation is being proposed.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-02T-21-17.webp\" alt=\"Complementarity Map · amplitude · wave aspect particle event · apparatus + question · complementary descriptions answer different experimental questions\"></button><figcaption>Preparation, evolution, measurement basis, and outcome statistics are separated from interpretive additions.</figcaption></figure>",
    "heading": "Working through the argument"
   },
   {
    "body": "<p>Preparation A produces the coherent state <span class=\"fl-inline\">(|0\\rangle+|1\\rangle)/\\sqrt2</span>. Preparation B uses a fair coin to choose either <span class=\"fl-inline\">|0\\rangle</span> or <span class=\"fl-inline\">|1\\rangle</span>. An instrument reading in the <span class=\"fl-inline\">0,1</span> basis gives equal frequencies for both preparations. How could an experiment distinguish them?</p><p>Use a second instrument with a positive output corresponding to <span class=\"fl-inline\">|+\\rangle=(|0\\rangle+|1\\rangle)/\\sqrt2</span>. Preparation A matches that state, so it gives the positive result with certainty. For B, each coin outcome separately gives probability <span class=\"fl-inline\">1/2</span>.</p><span class=\"fl-display\">P_B(+)=\\tfrac12|\\langle+|0\\rangle|^2+\\tfrac12|\\langle+|1\\rangle|^2=\\tfrac12.</span><p>The first measurement missed the phase relation, while the second tests it directly. These predictions depend on how the states are prepared and measured. One can test them without specifying an unseen route for each individual event.</p>",
    "heading": "Worked example - Two preparations that agree on one measurement",
    "kind": "example"
   },
   {
    "body": "<p>If the positive result occurs on eight independent trials, how likely is that sequence for preparation B? Does it logically exclude B?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The likelihood is <span class=\"fl-inline\">(1/2)^8=1/256</span>. The sequence is more likely under A, which predicts it with certainty in the ideal experiment, but B still assigns it nonzero probability. A probability for the preparation itself would also require prior information.</p>"
   },
   {
    "heading": "Self-check · Does agreement in two bases settle the question?",
    "kind": "check",
    "body": "<p>The source now prepares either the coherent state <span class=\"fl-inline\">(|0\\rangle+i|1\\rangle)/\\sqrt2</span> or the fair mixture of <span class=\"fl-inline\">|0\\rangle</span> and <span class=\"fl-inline\">|1\\rangle</span>. Compare the probabilities for <span class=\"fl-inline\">|0\\rangle</span> and <span class=\"fl-inline\">|+\\rangle=(|0\\rangle+|1\\rangle)/\\sqrt2</span>. Which additional measurement distinguishes the preparations?</p>",
    "answer": "<p>Both preparations give <span class=\"fl-inline\">P(0)=1/2</span>. In the coherent case the amplitude for <span class=\"fl-inline\">+</span> is <span class=\"fl-inline\">(1+i)/2</span>, so <span class=\"fl-inline\">P(+)=1/2</span> as well. The mixture gives the same value because each component gives <span class=\"fl-inline\">1/2</span>.</p><p>Project instead onto <span class=\"fl-inline\">|+i\\rangle=(|0\\rangle+i|1\\rangle)/\\sqrt2</span>. The bra conjugates the phase.</p><span class=\"fl-display\">P_{\\rm coherent}(+i)=\\left|\\frac{1-i^2}{2}\\right|^2=1,\\qquad P_{\\rm mixture}(+i)=\\tfrac12</span><p>The first two settings missed the imaginary part of the relative amplitude. The third converts it into a difference in counts.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 23,
  "groups": [
   {
    "body": "<p><b>Problem.</b> A free amplitude is <span class=\"fl-inline\">\\psi=Ae^{i(\\omega t-kx)}</span>. Find its phase changes under translations in time and position.</p><p><b>Solution.</b> Subtract the phase at <span class=\"fl-inline\">(x,t)</span> from the phase at <span class=\"fl-inline\">(x+\\Delta x,t+\\Delta t)</span>. The terms at the original point cancel.</p><span class=\"fl-display\">\\Delta\\phi=\\omega\\Delta t-k\\Delta x=\\frac{E\\Delta t-p\\Delta x}{\\hbar}.</span><p>At fixed position the shift is <span class=\"fl-inline\">E\\Delta t/\\hbar</span>. At fixed time it is <span class=\"fl-inline\">-p\\Delta x/\\hbar</span>. The signs follow from the stated exponential convention. Both numerators have units of action.</p><p><b>Check.</b> A translation by one wavelength gives <span class=\"fl-inline\">-2\\pi</span> and leaves the wave unchanged. If <span class=\"fl-inline\">p</span> varies slowly with position, the corresponding semiclassical spatial phase is <span class=\"fl-inline\">-\\int p(x)\\,dx/\\hbar</span> at fixed time.</p>",
    "heading": "Worked Example 1 - Plane-wave phase translation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the wavelength of an electron with momentum <span class=\"fl-inline\">2.0\\times10^{-24}\\,\\mathrm{kg\\,m/s}</span>.</p><p><b>Solution.</b> One spatial cycle gives <span class=\"fl-inline\">k\\lambda=2\\pi</span>. Combining this with <span class=\"fl-inline\">p=\\hbar k</span> yields</p><span class=\"fl-display\">\\lambda=\\frac{h}{p}=\\frac{6.626\\times10^{-34}\\,\\mathrm{J\\,s}}{2.0\\times10^{-24}\\,\\mathrm{kg\\,m/s}}\\simeq0.331\\,\\mathrm{nm}.</span><p>This wavelength is comparable to atomic spacings, making crystal diffraction plausible.</p><p><b>Check.</b> Action divided by momentum has units of length. Doubling <span class=\"fl-inline\">p</span> halves <span class=\"fl-inline\">\\lambda</span>. At high speeds the same wavelength rule applies with <span class=\"fl-inline\">p=\\gamma mv</span>.</p>",
    "heading": "Worked Example 2 - de Broglie wavelength",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A Gaussian wave packet has <span class=\"fl-inline\">\\Delta x=0.20\\,\\mathrm{nm}</span> and saturates the uncertainty relation. Find <span class=\"fl-inline\">\\Delta p</span>.</p><p><b>Solution.</b> Saturation lets us use equality. Convert the spatial standard deviation to <span class=\"fl-inline\">2.0\\times10^{-10}\\,\\mathrm m</span> before dividing.</p><span class=\"fl-display\">\\Delta p=\\frac{\\hbar}{2\\Delta x}=\\frac{1.055\\times10^{-34}}{4.0\\times10^{-10}}\\,\\mathrm{kg\\,m/s}\\simeq2.64\\times10^{-25}\\,\\mathrm{kg\\,m/s}.</span><p><b>Check.</b> Multiplying back gives <span class=\"fl-inline\">5.28\\times10^{-35}\\,\\mathrm{J\\,s}</span>, about <span class=\"fl-inline\">\\hbar/2</span>. A different packet with the same <span class=\"fl-inline\">\\Delta x</span> could have more momentum spread. This minimum already applies before any detector blur.</p>",
    "heading": "Worked Example 3 - Gaussian width product",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A Gaussian position distribution has standard deviation <span class=\"fl-inline\">3\\,\\mu\\mathrm m</span>. An independent Gaussian detector error has standard deviation <span class=\"fl-inline\">4\\,\\mu\\mathrm m</span>. Find the measured width.</p><p><b>Solution.</b> The reported position is <span class=\"fl-inline\">X_{\\rm meas}=X+\\epsilon</span>. Independence makes the covariance zero, so the variances add.</p><span class=\"fl-display\">\\sigma_{\\rm meas}=\\sqrt{\\sigma_X^2+\\sigma_\\epsilon^2}=\\sqrt{3^2+4^2}\\,\\mu\\mathrm m=5\\,\\mu\\mathrm m.</span><p><b>Check.</b> A calibrated detector lets us reverse the calculation. Subtract its variance and take the square root to recover <span class=\"fl-inline\">\\sqrt{25-16}=3</span> micrometers.</p><p><b>Extension.</b> For independent, non-Gaussian errors with finite variances, the same addition rule holds for standard deviations in quadrature. The full measured shape requires convolving the distributions.</p>",
    "heading": "Worked Example 4 - Separate intrinsic and detector widths",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Particles of wavelength <span class=\"fl-inline\">0.10\\,\\mathrm{nm}</span> scatter from planes spaced <span class=\"fl-inline\">0.20\\,\\mathrm{nm}</span> apart. Find the first-order Bragg angle.</p><p><b>Solution.</b> Measure <span class=\"fl-inline\">\\theta</span> from the planes. A ray reflecting from the next plane travels an extra <span class=\"fl-inline\">d\\sin\\theta</span> on each leg. A first-order maximum requires one extra wavelength.</p><span class=\"fl-display\">2d\\sin\\theta=\\lambda,\\qquad \\theta=\\sin^{-1}\\!\\left(\\frac{0.10}{2(0.20)}\\right)\\simeq14.5^\\circ.</span><p>The angle between incident and diffracted beams in this geometry is <span class=\"fl-inline\">2\\theta\\simeq29.0^\\circ</span>.</p><p><b>Check.</b> Order <span class=\"fl-inline\">n</span> requires <span class=\"fl-inline\">n\\lambda\\le2d</span>, here <span class=\"fl-inline\">n\\le4</span>. At fixed mean spacing, thermal displacements can weaken a peak by spoiling phase alignment without moving its ideal angle.</p>",
    "heading": "Worked Example 5 - First-order Bragg angle",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A plane spacing is <span class=\"fl-inline\">0.15\\,\\mathrm{nm}</span> and the wavelength is <span class=\"fl-inline\">0.40\\,\\mathrm{nm}</span>. Can first-order Bragg reflection occur?</p><p><b>Solution.</b> Even at <span class=\"fl-inline\">\\theta=90^\\circ</span> the extra path cannot exceed <span class=\"fl-inline\">2d=0.30\\,\\mathrm{nm}</span>. The first order would require</p><span class=\"fl-display\">\\sin\\theta=\\frac{\\lambda}{2d}=\\frac{0.40}{0.30}=\\frac43&gt;1.</span><p>There is no real angle for this order or any higher one in this family. Scattering from other plane families or inelastic processes can still occur.</p><p><b>Extension.</b> Shortening the wavelength to <span class=\"fl-inline\">0.15\\,\\mathrm{nm}</span> gives <span class=\"fl-inline\">\\sin\\theta=1/2</span>, hence a first-order geometry at <span class=\"fl-inline\">30^\\circ</span>. The crystal basis determines whether the peak has appreciable intensity.</p>",
    "heading": "Worked Example 6 - No Bragg solution",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Evaluate the hydrogen length scale <span class=\"fl-inline\">a_0=4\\pi\\epsilon_0\\hbar^2/(m_e e^2)</span> in SI units.</p><p><b>Solution.</b> Group the Coulomb constants as <span class=\"fl-inline\">K=e^2/(4\\pi\\epsilon_0)\\simeq2.307\\times10^{-28}\\,\\mathrm{J\\,m}</span>. The balance between confinement and Coulomb attraction then gives</p><span class=\"fl-display\">a_0=\\frac{\\hbar^2}{m_eK}\\simeq\\frac{(1.055\\times10^{-34})^2}{(9.109\\times10^{-31})(2.307\\times10^{-28})}\\,\\mathrm m\\simeq5.30\\times10^{-11}\\,\\mathrm m.</span><p>Using unrounded constants gives <span class=\"fl-inline\">5.29\\times10^{-11}\\,\\mathrm m</span>. This is a characteristic radius of the probability cloud.</p><p><b>Extension.</b> For a moving nucleus of mass <span class=\"fl-inline\">M</span>, use <span class=\"fl-inline\">1/\\mu=1/m_e+1/M</span>. The new length is <span class=\"fl-inline\">a_0(1+m_e/M)</span>, slightly larger for a lighter isotope.</p>",
    "heading": "Worked Example 7 - Estimate atomic radius",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A confinement estimate is <span class=\"fl-inline\">E(a)=C/a^2-D/a</span> with <span class=\"fl-inline\">a,C,D&gt;0</span>. Find the stable scale and the sign of the energy.</p><p><b>Solution.</b> Differentiate and solve for the stationary point.</p><span class=\"fl-display\">E'(a)=\\frac{Da-2C}{a^3},\\qquad a_*=\\frac{2C}{D}.</span><span class=\"fl-display\">E(a_*)=-\\frac{D^2}{4C},\\qquad E''(a_*)=\\frac{2C}{a_*^4}&gt;0.</span><p>The energy falls to this minimum from positive infinity and rises toward zero from below as <span class=\"fl-inline\">a</span> grows. The <span class=\"fl-inline\">1/a^2</span> term prevents collapse.</p><p><b>Extension.</b> If the attraction also scaled as <span class=\"fl-inline\">1/a^2</span>, the energy would be <span class=\"fl-inline\">(C-D)/a^2</span>. No isolated minimum would remain, and <span class=\"fl-inline\">D&gt;C</span> would make the model unbounded below.</p>",
    "heading": "Worked Example 8 - Minimize a confinement energy",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An atom drops from <span class=\"fl-inline\">-3.4\\,\\mathrm{eV}</span> to <span class=\"fl-inline\">-13.6\\,\\mathrm{eV}</span>. Neglect recoil and find the photon energy and wavelength.</p><p><b>Solution.</b> The atom loses energy. The photon carries away the positive difference.</p><span class=\"fl-display\">E_\\gamma=E_i-E_f=(-3.4+13.6)\\,\\mathrm{eV}=10.2\\,\\mathrm{eV}.</span><span class=\"fl-display\">\\lambda=\\frac{hc}{E_\\gamma}\\simeq\\frac{1240\\,\\mathrm{eV\\,nm}}{10.2\\,\\mathrm{eV}}\\simeq121.6\\,\\mathrm{nm}.</span><p><b>Check.</b> Shifting both levels by a constant leaves the ultraviolet wavelength unchanged. A finite excited-state lifetime gives the spectral line a width around this central value.</p>",
    "heading": "Worked Example 9 - Spectral transition",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two energy eigenstates in a superposition are separated by <span class=\"fl-inline\">2.0\\,\\mathrm{eV}</span>. Find the relative-phase angular frequency.</p><p><b>Solution.</b> Dividing the two factors <span class=\"fl-inline\">e^{-iE_jt/\\hbar}</span> leaves <span class=\"fl-inline\">e^{-i(E_2-E_1)t/\\hbar}</span>. The magnitude of its phase rate is</p><span class=\"fl-display\">\\omega=\\frac{|\\Delta E|}{\\hbar}=\\frac{3.204\\times10^{-19}\\,\\mathrm J}{1.055\\times10^{-34}\\,\\mathrm{J\\,s}}\\simeq3.04\\times10^{15}\\,\\mathrm{rad/s}.</span><p><b>Check.</b> One cycle takes <span class=\"fl-inline\">T=2\\pi/\\omega\\simeq2.07\\,\\mathrm{fs}</span>. Observables with a nonzero matrix element between the two states can show this beat. Dephasing can damp it even at fixed energy separation.</p>",
    "heading": "Worked Example 10 - Two-energy beat frequency",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why is a plane wave not a localized particle state?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A nonzero plane wave has constant <span class=\"fl-inline\">|\\psi|^2=|A|^2</span>. Its norm over an interval of length <span class=\"fl-inline\">L</span> grows as <span class=\"fl-inline\">L|A|^2</span> without bound. Combining different wave numbers allows cancellation outside a localized packet.</p>"
   },
   {
    "body": "<p><b>Question.</b> What information does <span class=\"fl-inline\">|\\psi(x)|^2</span> omit?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> It discards the phase. Opposite traveling waves <span class=\"fl-inline\">Ae^{ikx}</span> and <span class=\"fl-inline\">Ae^{-ikx}</span> give the same density but opposite momenta. Recombining amplitudes can make their relative phase visible.</p>"
   },
   {
    "body": "<p><b>Question.</b> How are position and momentum amplitudes related?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> With this section’s sign convention the spatial and wave-number amplitudes form a Fourier pair.</p><span class=\"fl-display\">\\psi(x)=\\frac1{\\sqrt{2\\pi}}\\int a(k)e^{-ikx}\\,dk.</span><p>A component labeled <span class=\"fl-inline\">k</span> has momentum <span class=\"fl-inline\">p=\\hbar k</span>. For a normalized packet the corresponding probability elements satisfy <span class=\"fl-inline\">|\\phi(p)|^2\\,dp=|a(k)|^2\\,dk</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> What creates a Bragg peak?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Each successive plane adds a phase <span class=\"fl-inline\">2\\pi(2d\\sin\\theta)/\\lambda</span>. When that is a multiple of <span class=\"fl-inline\">2\\pi</span>, <span class=\"fl-inline\">N</span> equal amplitudes add to <span class=\"fl-inline\">N</span> times one amplitude, giving <span class=\"fl-inline\">N^2</span> times one plane’s peak intensity in the single-scattering model.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does confinement resist atomic collapse?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Confinement on a scale <span class=\"fl-inline\">a</span> implies a momentum spread of order <span class=\"fl-inline\">\\hbar/a</span>. As <span class=\"fl-inline\">a</span> shrinks the kinetic cost grows as <span class=\"fl-inline\">1/a^2</span>, eventually exceeding the Coulomb energy gain proportional to <span class=\"fl-inline\">1/a</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why are bound energies discrete?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A bound-state eigenfunction must satisfy the boundary conditions and be normalizable. For example, in a box of length <span class=\"fl-inline\">L</span>, vanishing at both walls requires <span class=\"fl-inline\">\\sin(kL)=0</span>. The allowed positive wave numbers are <span class=\"fl-inline\">n\\pi/L</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does a stationary state stop evolving?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The vector acquires the phase <span class=\"fl-inline\">e^{-iEt/\\hbar}</span>. This common factor cancels in <span class=\"fl-inline\">|\\langle a|\\psi(t)\\rangle|^2</span>, so a fixed measurement has time-independent probabilities in that state.</p>"
   },
   {
    "body": "<p><b>Question.</b> What is operationally objective about quantum probability?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Specify the preparation and the measurement, then repeat them. Independent observers can compare predicted probabilities with frequencies and their sampling uncertainties, even when they cannot predict a particular click.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 29,
  "groups": [
   {
    "body": "<p>A plane wave is not a little classical ripple carrying fractionated charge, and <i>|ψ|<sup>2</sup></i> is not the whole state because it omits phase. Position and momentum distributions are Fourier-related state descriptions, not noisy readouts of two hidden sharp values. A Bragg peak is a coherent lattice sum rather than proof of reflection from one known plane. Atomic stability is not an uncertainty force holding an orbit up; localization raises kinetic energy. An energy level is an eigenvalue, not a circular track, and a stationary state still accumulates phase. Finally, apparatus context is physical and objective; it does not make predictions depend on a person's awareness.</p>",
    "heading": "Misconception repair across the chapter",
    "kind": "alert"
   },
   {
    "body": "<p>Temporal and spatial phase rates encode energy and momentum through Planck's constant. Localized particles require wave packets, and the Fourier relation between packet position and momentum produces uncertainty. Periodic crystals coherently select reciprocal-lattice momentum transfer, yielding Bragg peaks made of localized scattering events. Confinement kinetic energy prevents Coulomb collapse and sets the atomic length scale. Bound-state boundary conditions generate discrete energies, while their differences set transition and beat frequencies. These results are operationally precise even though different interpretations may attach different stories to the quantum state.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "body": "<ul><li><b>2-1 Probability wave amplitudes:</b> In the chapter's plane-wave convention <span class=\"fl-inline\">\\psi(\\mathbf r,t)=Ae^{i(\\omega t-\\mathbf k\\cdot\\mathbf r)}</span>, <span class=\"fl-inline\">E=\\hbar\\omega</span>, <span class=\"fl-inline\">\\mathbf p=\\hbar\\mathbf k</span>, <span class=\"fl-inline\">P(\\mathbf r,t)=|\\psi|^2</span>.</li><li><b>2-2 Measurement of position and momentum:</b> <span class=\"fl-inline\">\\psi(x)=\\frac1{\\sqrt{2\\pi}}\\int a(k)e^{-ikx}\\,dk</span>, <span class=\"fl-inline\">\\Delta x\\,\\Delta k\\ge\\frac12</span>, <span class=\"fl-inline\">\\Delta x\\,\\Delta p\\ge\\frac{\\hbar}{2}</span>.</li><li><b>2-3 Crystal diffraction:</b> <span class=\"fl-inline\">2d\\sin\\theta=n\\lambda</span>, <span class=\"fl-inline\">\\mathbf q=\\mathbf k_f-\\mathbf k_i=\\mathbf G</span>, <span class=\"fl-inline\">\\Delta\\mathbf p=\\hbar\\mathbf G</span>.</li><li><b>2-4 The size of an atom:</b> <span class=\"fl-inline\">E(a)\\sim\\frac{\\hbar^2}{2ma^2}-\\frac{e^2}{4\\pi\\epsilon_0a}</span>, <span class=\"fl-inline\">a_0=\\frac{4\\pi\\epsilon_0\\hbar^2}{me^2}</span>.</li><li><b>2-5 Energy levels:</b> <span class=\"fl-inline\">H|n\\rangle=E_n|n\\rangle</span>. With the usual Schrödinger phase convention <span class=\"fl-inline\">|n,t\\rangle=e^{-iE_nt/\\hbar}|n\\rangle</span>. The signed frequency is <span class=\"fl-inline\">\\omega_{fi}=(E_f-E_i)/\\hbar</span>. A photon has <span class=\"fl-inline\">\\omega_\\gamma=|\\omega_{fi}|</span>.</li><li><b>2-6 Philosophical implications:</b> For a complete orthonormal measurement basis, <span class=\"fl-inline\">P(a\\mid P,M)=|\\langle a|\\psi_P\\rangle|^2</span> and <span class=\"fl-inline\">\\sum_aP(a\\mid P,M)=1</span>.</li></ul>",
    "heading": "Formula sheet",
    "major": true
   },
   {
    "body": "<ul><li><b>Plane wave.</b> An ideal definite-wave-vector amplitude with uniform position probability over infinite space.</li><li><b>Wave packet.</b> A superposition of wave vectors producing a localized probability amplitude.</li><li><b>Wave vector.</b> The spatial phase-gradient vector <b><i>k</i></b>, related to momentum by <b><i>p</i></b> <i>=</i>ℏ <b><i>k</i></b>.</li><li><b>Angular frequency.</b> Temporal phase rate <i>ω</i>, related to energy by <i>E=</i>ℏ<i>ω</i>.</li><li><b>Fourier transform.</b> The unitary change between position and wave-number amplitude representations.</li><li><b>Group velocity.</b> The packet-envelope velocity <i>dω/dk</i>.</li><li><b>Bragg condition.</b> The constructive-interference relation <i>2dsinθ=nλ</i>.</li><li><b>Reciprocal lattice.</b> The set of wave vectors compatible with crystal translational periodicity.</li><li><b>Structure factor.</b> The coherent amplitude sum from the basis inside one unit cell.</li><li><b>Bohr radius.</b> The natural hydrogenic length <i>4πε<sub>0</sub></i>ℏ<i><sup>2</sup>/(me<sup>2</sup>)</i>.</li><li><b>Energy eigenstate.</b> A state satisfying <i>H|n</i>⟩<i>=E<sub>n</sub>|n</i>⟩.</li><li><b>Stationary state.</b> An energy eigenstate whose time dependence is a global phase for time-independent measurements.</li><li><b>Bound state.</b> A normalizable localized energy eigenstate, usually below a continuum threshold.</li><li><b>Complementarity.</b> The operational tradeoff between experimental arrangements revealing incompatible aspects such as path and phase.</li><li><b>Instrument response.</b> The conditional distribution mapping a true system event into a recorded outcome.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
