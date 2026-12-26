Feynman.add('3-16', 'lessons', [
 {
  "id": "1",
  "title": "Amplitudes on a line",
  "page": 3,
  "groups": [
   {
    "body": "<p>How does a chain of discrete site amplitudes approach a continuous spatial amplitude without leaving an infinite or vanishing kinetic term?</p>"
   },
   {
    "body": "<p>Let sites <i>x<sub>n</sub>=nb</i> carry amplitudes <i>C(x<sub>n</sub>,t)</i>. Neighboring sites have transfer magnitude <i>A</i> and a removable on-site reference <i>E<sub>0</sub></i>. A smooth-amplitude assumption permits a second-order finite-difference expansion as <i>b</i> shrinks.</p><span class=\"fl-display\">i\\hbar \\frac{\\partial  C(x,t)}{\\partial t}=(E_0-2A)C(x,t)-Ab^2\\frac{\\partial ^2 C(x,t)}{\\partial x^2}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Let the sites have spacing <span class=\"fl-inline\">b</span> with <span class=\"fl-inline\">x_n=nb</span> and write <span class=\"fl-inline\">C_n=C(x_n,t)</span> for a smooth envelope. The two adjacent hopping elements are both <span class=\"fl-inline\">-A</span>, so the site equation is</p><span class=\"fl-display\">i\\hbar\\dot C_n=E_0 C_n-A(C_{n+1}+C_{n-1}).</span><p>Add and subtract <span class=\"fl-inline\">2AC_n</span> on the right. This isolates a common energy <span class=\"fl-inline\">(E_0-2A)C_n</span> and a second difference. Taylor expansion about <span class=\"fl-inline\">x_n</span> cancels the odd derivatives,</p><span class=\"fl-display\">C_{n+1}-2C_n+C_{n-1}=b^2\\partial_x^2 C+O(b^4).</span><p>For wavelengths long compared with <span class=\"fl-inline\">b</span>, keep <span class=\"fl-inline\">Ab^2</span> finite and identify it with <span class=\"fl-inline\">\\hbar^2/(2m)</span>. Removing the common energy by a phase gives</p><span class=\"fl-display\">i\\hbar\\partial_t\\psi=-\\frac{\\hbar^2}{2m}\\partial_x^2\\psi.</span><p>For a normalized continuum packet <span class=\"fl-inline\">C_n\\simeq\\sqrt b\\,\\psi(x_n)</span> up to that phase. Then <span class=\"fl-inline\">\\sum_n|C_n|^2</span> approaches <span class=\"fl-inline\">\\int|\\psi|^2 dx</span>. This limit explains the second derivative in a continuum model without assuming that free space is a physical array of sites.</p>",
    "heading": "From neighboring sites to a spatial derivative"
   },
   {
    "body": "<p>The second derivative measures local curvature of amplitude. The factor <i>i</i> makes evolution unitary and wave-like rather than smoothing probabilities as a diffusion equation would. A plane wave has energy proportional to <i>k<sup>2</sup></i> in the long-wave regime.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Insert <i>e<sup>i(kx-ω t)</sup></i> and recover ℏ<i>ω=</i>ℏ<i><sup>2</sup>k<sup>2</sup>/(2m)</i>. Verify <i>Ab<sup>2</sup></i> and ℏ<i><sup>2</sup>/(2m)</i> share units. A spatially constant amplitude has zero kinetic curvature.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The expansion requires wavelengths much larger than <i>b</i>. A true lattice retains a periodic cosine band; relativistic motion, spin, magnetic fields, and microscopic material structure need additional terms.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The continuum equation is not ordinary diffusion with a complex decoration: its imaginary time coefficient preserves norm and permits reversible interference.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Use a measured low-momentum dispersion to infer <i>m</i>, and quantify finite-lattice corrections through the next term in the cosine expansion.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-16T-05-17.webp\" alt=\"Lattice Continuum Limit · spacing tends to zero · nearest-neighbor differences become the second derivative in the continuum limit\"></button><figcaption>Discrete amplitudes, their second difference, and the smooth continuum curvature limit.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Use a smooth wave <span class=\"fl-inline\">C_n=e^{iknb}</span> as a probe of the discrete kinetic energy. If <span class=\"fl-inline\">Ab^2=\\hbar^2/(2m)</span>, how close is the lattice energy above the band bottom to the continuum value at <span class=\"fl-inline\">kb=0.20</span>?</p><p>The exact shift is <span class=\"fl-inline\">2A[1-\\cos(kb)]</span>. Expand the cosine far enough to see the first term dropped by the differential equation.</p><span class=\"fl-display\">E-E_{\\min}=Ab^2k^2\\left[1-\\frac{(kb)^2}{12}+\\cdots\\right].</span><p>The leading factor is the continuum kinetic energy. At <span class=\"fl-inline\">kb=0.20</span> the relative correction is <span class=\"fl-inline\">-0.04/12\\simeq-0.0033</span>. The lattice prediction is about one third of a percent lower. This comparison expresses the smoothness requirement as a test on the phase accumulated between neighbors.</p>",
    "heading": "Worked example - Quantifying the error in the continuum approximation",
    "kind": "example"
   },
   {
    "body": "<p>Halve <span class=\"fl-inline\">b</span> at fixed physical <span class=\"fl-inline\">k</span> and keep the same continuum mass. How must <span class=\"fl-inline\">A</span> change, and what happens to the leading relative error?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The product <span class=\"fl-inline\">Ab^2</span> must stay fixed, so <span class=\"fl-inline\">A</span> quadruples. The leading relative correction scales with <span class=\"fl-inline\">b^2</span> and falls to one quarter of its old magnitude, about 0.083 percent. Reference all energies to the corresponding band bottom.</p>"
   },
   {
    "heading": "Self-check - Where the continuum approximation fails",
    "kind": "check",
    "body": "<p>For a component <span class=\"fl-inline\">C_n=e^{iknb}</span>, compare the exact kinetic energy relative to the band bottom with <span class=\"fl-inline\">Ab^2 k^2</span> at <span class=\"fl-inline\">kb=\\pi</span>. Why do they differ?</p>",
    "answer": "<p>For the plane wave the neighboring amplitudes are <span class=\"fl-inline\">C_ne^{\\pm ikb}</span>. Combining their contributions with the central term gives</p><span class=\"fl-display\">E-E_{\\min}=A(2-e^{ikb}-e^{-ikb})=2A[1-\\cos(kb)].</span><p>At <span class=\"fl-inline\">kb=\\pi</span> the exact result is <span class=\"fl-inline\">4A</span>. The quadratic estimate <span class=\"fl-inline\">Ab^2k^2=\\pi^2A</span> is too large by a factor <span class=\"fl-inline\">\\pi^2/4\\simeq2.47</span>. Adjacent amplitudes have opposite signs here, far outside the slowly varying regime <span class=\"fl-inline\">|kb|\\ll1</span>.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The wave function",
  "page": 5,
  "groups": [
   {
    "body": "<p>What precisely does a position wavefunction predict, and why is its absolute square a density rather than the probability of an exact point?</p>"
   },
   {
    "body": "<p>Resolve the state in a continuous position basis. A small detector interval <i>[x,x+dx]</i> records probability <i>|ψ(x)|<sup>2</sup>dx</i>, and normalized states satisfy an integral rather than a sum.</p><span class=\"fl-display\">\\psi (x)=\\langle  x|\\psi \\rangle ,\\quad P(x\\text{ to }x+dx)=|\\psi (x)|^2 dx,\\quad\\int|\\psi (x)|^2dx=1</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>From bins to density.</b> Partition the line into cells of width <span class=\"fl-inline\">b</span>. For a smooth packet and a consistent phase convention, <span class=\"fl-inline\">C_n\\simeq\\sqrt b\\,\\psi(x_n)</span>. A narrower cell then carries a smaller probability even when the density is unchanged.</p><span class=\"fl-display\">\\sum_n|C_n|^2\\simeq\\sum_n|\\psi(x_n)|^2 b</span><span class=\"fl-display\">\\longrightarrow \\int|\\psi(x)|^2dx.</span><p>A normalized packet gives one in the limit. The dimensionless cell amplitude carries a factor <span class=\"fl-inline\">\\sqrt b</span>, so the pointwise wavefunction has units <span class=\"fl-inline\">L^{-1/2}</span>.</p><p><b>Inner products.</b> Apply the same conversion separately to each member of a discrete inner product. With one of the amplitudes conjugated, the two square-root factors give the integration width,</p><span class=\"fl-display\">\\langle\\varphi|\\psi\\rangle=\\int\\varphi^*(x)\\psi(x)\\,dx.</span>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The phase and sign of <i>ψ</i> influence later interference, while a direct position histogram samples only <i>|ψ|<sup>2</sup></i>. Probability belongs to a finite region; a mathematical point has zero probability for a regular continuous density.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Check that <span class=\"fl-inline\">|\\psi(x)|^2dx</span> is dimensionless and has unit integral over the line. Multiplying the entire state by <span class=\"fl-inline\">e^{i\\alpha}</span> preserves every position probability <b>and</b> every relative phase. Changing only one component's phase can alter interference when the components overlap.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Ideal one-dimensional position ignores transverse structure and detector resolution. Collapse language does not replace modelling the detector basis, efficiency, and finite bins.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The graph height <i>|ψ(x)|<sup>2</sup></i> can exceed one in inverse-length units without violating probability bounds; only its integral over a region is a probability.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Convert a normalized analytical wavefunction into predicted histogram counts for finite detector bins and compare with sampling uncertainty.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-16T-06-21.webp\" alt=\"Wavefunction Density · position x · amplitude / density · wave function · probability density · phase lives in the wave function; outcome frequencies come from its squared magnitude\"></button><figcaption>A complex wavefunction, its density, and finite detector bins whose areas are probabilities.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>On <span class=\"fl-inline\">0&lt;x&lt;L</span> let <span class=\"fl-inline\">\\psi(x)=C x</span> with real positive <span class=\"fl-inline\">C</span>, and take the wave function zero elsewhere. Treat this as an ideal position distribution at one instant. Where must a dividing line be drawn so that half the detections lie on either side?</p><p>Normalize the squared amplitude and then integrate only up to the unknown position <span class=\"fl-inline\">a</span>.</p><span class=\"fl-display\">\\begin{aligned}1&amp;=C^2\\int_0^L x^2\\,dx=C^2L^3/3,\\\\P(x&lt;a)&amp;=C^2a^3/3=(a/L)^3.\\end{aligned}</span><p>Setting the probability to one half gives <span class=\"fl-inline\">a=L\\,2^{-1/3}\\simeq0.794L</span>. The rightmost 20.6 percent of the interval contains half the probability. It is the area under the squared amplitude that divides the outcomes equally.</p>",
    "heading": "Worked example - Finding the median position in a tilted probability density",
    "kind": "example"
   },
   {
    "body": "<p>What probability lies between <span class=\"fl-inline\">L/2</span> and <span class=\"fl-inline\">3L/4</span>? Would integrating the amplitude over that interval and then squaring give the same answer?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Subtract the two cumulative probabilities to get <span class=\"fl-inline\">(3/4)^3-(1/2)^3=19/64</span>. Different resolved positions are orthogonal outcomes of a position measurement. Summing amplitudes across them before squaring would describe a different coherent projection and would also require a properly normalized test function.</p>"
   },
   {
    "heading": "Self-check - Global and relative phase",
    "kind": "check",
    "body": "<p>At one detector position two coherent contributions are both <span class=\"fl-inline\">a</span>. How does the local density change if both acquire the factor <span class=\"fl-inline\">i</span>? What if just one acquires it?</p>",
    "answer": "<p>Initially the two contributions add to <span class=\"fl-inline\">2a</span> and the local density is <span class=\"fl-inline\">4|a|^2</span>. Compare the amplitude sums after applying the phase factor.</p><span class=\"fl-display\">|ia+ia|^2=4|a|^2,\\qquad |ia+a|^2=|1+i|^2|a|^2=2|a|^2.</span><p>A common phase leaves the density unchanged. A relative quarter-turn makes the cross term <span class=\"fl-inline\">2|a|^2\\cos(\\pi/2)</span> vanish, halving the density at this detector.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "States of definite momentum",
  "page": 6,
  "groups": [
   {
    "body": "<p>How are momentum amplitudes encoded in the spatial phase pattern, and where must normalization factors be placed?</p>"
   },
   {
    "body": "<p>Translation eigenstates have spatial amplitude <span class=\"fl-inline\">e^{ipx/\\hbar}</span> up to convention. The position and momentum representations are Fourier transforms. Plane waves extend over all space and use delta normalization.</p><span class=\"fl-display\">\\phi (p)=\\int e^{-ipx/\\hbar }\\psi (x)\\,dx,\\quad \\psi (x)=\\int\\frac{dp}{2\\pi\\hbar }e^{ipx/\\hbar }\\phi (p),\\quad \\int\\frac{dp}{2\\pi\\hbar }|p\\rangle \\langle  p|=I,\\quad\\langle  p'|p\\rangle =2\\pi\\hbar \\delta (p-p')</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Projection.</b> Insert <span class=\"fl-inline\">\\int |x\\rangle\\langle x|\\,dx=I</span> in <span class=\"fl-inline\">\\langle p|\\psi\\rangle</span>. The conjugate overlap <span class=\"fl-inline\">\\langle p|x\\rangle=e^{-ipx/\\hbar}</span> gives the negative sign in the forward transform. Reconstructing <span class=\"fl-inline\">\\psi(x)</span> inserts momentum completeness with a positive phase and the measure <span class=\"fl-inline\">dp/(2\\pi\\hbar)</span>.</p><p><b>Why the measure matters.</b> Composing the transforms returns the input because the inner integral is</p><span class=\"fl-display\">\\int e^{ip(x-x')/\\hbar}\\frac{dp}{2\\pi\\hbar}=\\delta(x-x').</span><p>Integrating two momentum waves over position instead gives <span class=\"fl-inline\">\\langle p'|p\\rangle=2\\pi\\hbar\\delta(p-p')</span>. The momentum probability element is <span class=\"fl-inline\">|\\phi(p)|^2dp/(2\\pi\\hbar)</span>.</p><p><b>Translation and impulse.</b> Change variables in the forward integral to obtain</p><span class=\"fl-display\">\\psi(x-x_0)\\ \\longleftrightarrow\\ e^{-ipx_0/\\hbar}\\phi(p),</span><span class=\"fl-display\">e^{ip_0x/\\hbar}\\psi(x)\\ \\longleftrightarrow\\ \\phi(p-p_0).</span><p>The first transformation leaves momentum weights unchanged. The second moves their center by <span class=\"fl-inline\">p_0</span>.</p><p><b>A Gaussian check.</b> A wave proportional to <span class=\"fl-inline\">e^{-x^2/(4\\sigma^2)}</span> has position variance <span class=\"fl-inline\">\\sigma^2</span>. Completing the Fourier square gives <span class=\"fl-inline\">\\phi(p)\\propto e^{-\\sigma^2p^2/\\hbar^2}</span>. Squaring the modulus gives <span class=\"fl-inline\">\\Delta p=\\hbar/(2\\sigma)</span> and <span class=\"fl-inline\">\\Delta x\\Delta p=\\hbar/2</span>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A rapid spatial phase variation signals large momentum. Localization requires many momentum components; it is not ignorance about a pre-existing exact momentum but a property of the prepared state.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Insert the momentum identity between the bra and ket of a normalized packet. The two representations give the same norm,</p><span class=\"fl-display\">\\int |\\psi|^2 dx=\\int|\\phi|^2\\frac{dp}{2\\pi\\hbar}=1.</span><p>Here <span class=\"fl-inline\">[\\phi]=L^{1/2}</span>. The overlap <span class=\"fl-inline\">2\\pi\\hbar\\delta(p-p')</span> has units of <b>length</b> because the momentum delta carries inverse momentum. Integrating it with <span class=\"fl-inline\">dp/(2\\pi\\hbar)</span> gives a dimensionless unit weight.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>A canonical momentum transform is simplest without electromagnetic vector potentials. Exact plane waves are not normalizable packets; finite boxes or wave packets regularize them.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Do not mix a symmetric <i>1/√(2π</i>ℏ<i>)</i> transform convention with the chapter's asymmetric probability measure.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Predict how narrowing a Gaussian source changes its momentum histogram and verify the uncertainty product.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-16T-07-22.webp\" alt=\"Gaussian Fourier Pair · x · psi · p · phi · Fourier pair · narrow position and broad momentum widths multiply to the uncertainty scale\"></button><figcaption>A broad position Gaussian paired with a narrow momentum Gaussian and vice versa.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>At one instant take <span class=\"fl-inline\">\\psi(x)=e^{ip_0x/\\hbar}/\\sqrt L</span> for <span class=\"fl-inline\">|x|&lt;L/2</span> and zero outside. Find the first zeros of its momentum distribution using this chapter's Fourier convention.</p><p>The forward integral contains <span class=\"fl-inline\">e^{-i(p-p_0)x/\\hbar}</span>. The odd sine part integrates to zero. Writing <span class=\"fl-inline\">u=(p-p_0)L/(2\\hbar)</span> and evaluating the cosine integral gives</p><span class=\"fl-display\">\\phi(p)=\\sqrt L\\,\\frac{\\sin u}{u}.</span><p>The central value is <span class=\"fl-inline\">\\sqrt L</span> by continuity. The first zeros occur at <span class=\"fl-inline\">u=\\pm\\pi</span>, hence <span class=\"fl-inline\">p=p_0\\pm h/L</span>. The probability measure is <span class=\"fl-inline\">|\\phi(p)|^2\\,dp/(2\\pi\\hbar)</span>. Doubling the train length narrows the central peak while raising its height.</p>",
    "heading": "Worked example - A finite train of matter waves",
    "kind": "example"
   },
   {
    "body": "<p>Can you identify <span class=\"fl-inline\">h/L</span> with the momentum standard deviation of this abruptly truncated train? Check the tails of the squared transform.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>No. The quantity <span class=\"fl-inline\">h/L</span> measures the location of a first zero. The probability density has oscillatory tails falling only as <span class=\"fl-inline\">1/(p-p_0)^2</span>, so its second moment diverges. Smoothing the spatial edges can suppress these high-momentum tails.</p>"
   },
   {
    "heading": "Self-check - Moving the Fourier prefactor",
    "kind": "check",
    "body": "<p>A classmate writes <span class=\"fl-inline\">\\tilde\\phi=\\phi/\\sqrt{2\\pi\\hbar}</span> and integrates <span class=\"fl-inline\">|\\tilde\\phi|^2</span> directly against <span class=\"fl-inline\">dp</span>. What inverse transform recovers the same packet? Does a given momentum interval have the same probability?</p>",
    "answer": "<p>Substitute <span class=\"fl-inline\">\\phi=\\sqrt{2\\pi\\hbar}\\,\\tilde\\phi</span> in the original inverse. One square root remains in the denominator,</p><span class=\"fl-display\">\\psi(x)=\\frac{1}{\\sqrt{2\\pi\\hbar}}\\int e^{ipx/\\hbar}\\tilde\\phi(p)\\,dp.</span><p>The probability elements agree point by point because <span class=\"fl-inline\">|\\tilde\\phi|^2dp=|\\phi|^2dp/(2\\pi\\hbar)</span>.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Normalization of the states in x",
  "page": 7,
  "groups": [
   {
    "body": "<p>How can exact position states be useful when no normalizable state can occupy one mathematical point?</p>"
   },
   {
    "body": "<p>Continuous basis kets are generalized vectors whose inner product is a Dirac delta. Integrals, not ordinary sums, resolve the identity. The delta has inverse-coordinate units.</p><span class=\"fl-display\">\\langle  x'|x\\rangle =\\delta (x-x'),\\quad\\int|x\\rangle \\langle  x|\\,dx=I,\\quad\\int f(x)\\delta (x-a)\\,dx=f(a)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Scale the basis.</b> In a discrete grid <span class=\"fl-inline\">\\langle m|n\\rangle=\\delta_{mn}</span>. Define the continuum labels by <span class=\"fl-inline\">|x_n\\rangle\\simeq|n\\rangle/\\sqrt b</span> for spacing <span class=\"fl-inline\">b</span>. Then</p><span class=\"fl-display\">\\langle x_m|x_n\\rangle\\simeq\\frac{\\delta_{mn}}b,</span><span class=\"fl-display\">\\sum_n b\\,|x_n\\rangle\\langle x_n|\\simeq I.</span><p><b>Test the limit.</b> For any smooth test function, the weighted discrete sum returns a single sampled value,</p><span class=\"fl-display\">\\sum_n b\\,\\frac{\\delta_{mn}}b f(x_n)=f(x_m).</span><p>In the continuum this becomes the sifting integral. This action under an integral defines the delta without assigning a pointwise height. In three Cartesian dimensions one independent delta for each coordinate gives the required inverse-volume factor.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Delta normalization makes expansion coefficients and completeness consistent while allowing ideal measurement labels. A physical narrow packet approximates an exact position state only relative to coarser experimental resolution.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Integrate the delta against a smooth test function and verify the correct value and units. Ensure <i>∫δ(x-a)dx=1</i>, and never square a delta as though it were an ordinary probability density.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The delta is a distribution. Products such as <i>δ<sup>2</sup></i> require regularization or a finite-resolution model; they are not automatically meaningful.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The delta is not a very tall finite spike with a uniquely defined height. Only its action under integration defines it.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Use delta-normalized kernels to change bases and replace an ideal point detector by a normalized resolution function.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-16T-09-19.webp\" alt=\"Delta Normalization · x · kernel · unit area, shrinking width · continuum basis states use delta normalization rather than ordinary unit norm\"></button><figcaption>A narrowing normalized sequence illustrating delta sifting rather than an ordinary infinite height.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A second observer labels each point by <span class=\"fl-inline\">y=2x</span>. How must the delta distribution and the wave function be rescaled so that both observers predict the same probability for a physical interval?</p><p>The delta must supply unit area when integrated over the variable used. Substituting <span class=\"fl-inline\">u=2(x-a)</span> in a test integral gives</p><span class=\"fl-display\">\\int f(x)\\delta(2x-2a)\\,dx=\\tfrac12 f(a).</span><p>Thus <span class=\"fl-inline\">\\delta(2x-2a)=\\delta(x-a)/2</span>. For ordinary normalized packets the same Jacobian enters the density. Since <span class=\"fl-inline\">dy=2dx</span>, equality of probabilities gives <span class=\"fl-inline\">\\psi_y(y)=\\psi_x(y/2)/\\sqrt2</span> with a common phase convention. The square root appears because probability is quadratic in amplitude.</p>",
    "heading": "Worked example - Rescaling an exact position label",
    "kind": "example"
   },
   {
    "body": "<p>If the coordinate instead changes as <span class=\"fl-inline\">y=-3x</span>, does reversing the axis produce a negative probability density or a negative delta normalization?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Neither quantity becomes negative. When <span class=\"fl-inline\">y=-3x</span>, the integration limits reverse, cancelling the sign of <span class=\"fl-inline\">dx/dy</span>. An interval of length <span class=\"fl-inline\">|dy|</span> covers length <span class=\"fl-inline\">|dy|/3</span> on the original axis.</p><span class=\"fl-display\">|\\psi_y(y)|^2=\\frac13|\\psi_x(-y/3)|^2,\\qquad \\delta(-3x+3a)=\\frac13\\delta(x-a).</span><p>The amplitude magnitude acquires the square root <span class=\"fl-inline\">1/\\sqrt3</span>. Both transformations use an absolute Jacobian, preserving positive probability and unit area for the delta in its own coordinate.</p>"
   },
   {
    "heading": "Self-check - What happens when a bin narrows?",
    "kind": "check",
    "body": "<p>A unit-area response is uniform over a width <span class=\"fl-inline\">b</span> and zero elsewhere. What happens to its height and the integral of its square when <span class=\"fl-inline\">b</span> is halved? Why does this matter for an exact position ket?</p>",
    "answer": "<p>Its height is <span class=\"fl-inline\">1/b</span> and its squared integral is <span class=\"fl-inline\">b(1/b)^2=1/b</span>. Both double. The area remains one but the squared integral diverges as the width shrinks. A unit-area delta approximation cannot double as an ordinary unit-norm wavefunction.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The Schrödinger equation",
  "page": 9,
  "groups": [
   {
    "body": "<p>How does a local potential act in position representation, and how does the equation generalize to several particles?</p>"
   },
   {
    "body": "<p>A general Hamiltonian has a kernel <i>H(x,x')=</i>⟨ <i>x|H|x'</i>⟩. A local potential contributes <i>V(x)δ(x-x')</i>; the nonrelativistic kinetic term becomes a second derivative. A two-particle state depends on both positions simultaneously.</p><span class=\"fl-display\">i\\hbar \\frac{\\partial \\psi }{\\partial t}=-\\frac{\\hbar ^2}{2m}\\frac{\\partial ^2\\psi }{\\partial x^2}+V(x)\\psi ,\\quad\\psi =\\psi (\\mathbf r_1,\\mathbf r_2,t)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Project <span class=\"fl-inline\">i\\hbar|\\dot\\psi\\rangle=H|\\psi\\rangle</span> onto <span class=\"fl-inline\">\\langle x|</span> and insert the position identity on the right. With <span class=\"fl-inline\">H(x,x')=\\langle x|H|x'\\rangle</span>,</p><span class=\"fl-display\">i\\hbar\\partial_t\\psi(x,t)=\\int H(x,x')\\psi(x',t)\\,dx'.</span><p>A local potential has kernel <span class=\"fl-inline\">V(x)\\delta(x-x')</span>, so it multiplies <span class=\"fl-inline\">\\psi(x,t)</span> by <span class=\"fl-inline\">V(x)</span>. For the kinetic term the second derivative acts on the position argument of the delta function. Carry it outside the integral to obtain <span class=\"fl-inline\">-(\\hbar^2/2m)\\partial_x^2\\psi</span>.</p><p>For two particles, each kinetic operator differentiates its own coordinate. A potential <span class=\"fl-inline\">V(\\mathbf r_1-\\mathbf r_2)</span> generally couples the coordinates. The joint amplitude <span class=\"fl-inline\">\\psi(\\mathbf r_1,\\mathbf r_2,t)</span> then lives on configuration space and in general cannot be written as a product of independent one-particle waves.</p>",
    "heading": "Representing the Hamiltonian in position space"
   },
   {
    "body": "<p>The equation evolves amplitudes linearly and preserves inner products when <i>H</i> is Hermitian. Entanglement appears naturally when the configuration-space amplitude cannot be written as a product.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Differentiate the norm and integrate by parts; suitable boundary behavior makes the surface term vanish. Check that every Hamiltonian term has energy units and that a constant potential produces only a common phase and energy shift.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The displayed scalar equation omits spin components, magnetic vector potentials, relativity, particle creation, and measurement apparatus. Singular potentials may require domain and boundary specifications.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A two-particle wavefunction is not generally two independent one-particle probability clouds. Its joint density can contain correlations invisible in either marginal.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Write and interpret joint, marginal, and conditional probabilities for an interacting two-particle state.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-16T-10-20.webp\" alt=\"Many Particle Configuration Space · x1 · x2 · one point = one joint configuration · a many-particle wave function lives on configuration space, not ordinary three-space\"></button><figcaption>Two position coordinates forming configuration space, with joint and marginal distributions.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>For a real potential in one dimension, multiply the Schrödinger equation by <span class=\"fl-inline\">\\psi^*</span> and its conjugate by <span class=\"fl-inline\">\\psi</span>. Subtract the second equation from the first. The potential terms cancel point by point, and the second derivatives combine into a spatial derivative.</p><span class=\"fl-display\">\\begin{aligned}\\partial_t|\\psi|^2&amp;=-\\partial_x j,\\\\j&amp;=\\frac{\\hbar}{m}\\operatorname{Im}(\\psi^*\\partial_x\\psi).\\end{aligned}</span><p>Integration from <span class=\"fl-inline\">a</span> to <span class=\"fl-inline\">b</span> leaves <span class=\"fl-inline\">j(a)-j(b)</span> as the rate at which probability in the interval increases. This is the continuum counterpart of the incoming and outgoing link currents in the lattice model.</p>",
    "heading": "A local conservation check"
   },
   {
    "body": "<p>In a region of constant potential take a stationary scattering wave with spatial factor <span class=\"fl-inline\">\\psi(x)=A e^{ikx}+B e^{-ikx}</span>, <span class=\"fl-inline\">k&gt;0</span>. Can a density with fixed maxima and minima still transport probability?</p><p>Differentiate the two terms. The right-moving contribution brings down <span class=\"fl-inline\">ik</span> and the left-moving one <span class=\"fl-inline\">-ik</span>. In <span class=\"fl-inline\">\\psi^*\\partial_x\\psi</span> the cross terms combine to a real quantity and disappear on taking the imaginary part.</p><span class=\"fl-display\">j=\\frac{\\hbar k}{m}(|A|^2-|B|^2).</span><p>With <span class=\"fl-inline\">B=A/2</span> the net current is three quarters of the incident current. The density fringes stay in place because both components share the same time phase. A constant nonzero current enters and leaves any interval at equal rates.</p>",
    "heading": "Worked example - A standing pattern with a nonzero current",
    "kind": "example"
   },
   {
    "body": "<p>Double the reflected amplitude from <span class=\"fl-inline\">A/2</span> to <span class=\"fl-inline\">A</span>. What happens to the current and to the density at a constructive maximum?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The two traveling contributions now carry equal and opposite currents. The net is zero. At a constructive maximum the density rises from <span class=\"fl-inline\">|3A/2|^2</span> to <span class=\"fl-inline\">|2A|^2=4|A|^2</span>. A large local density alone does not indicate a large flow.</p>"
   },
   {
    "heading": "Worked Example · A phase that position counts cannot see",
    "kind": "example",
    "body": "<p>Two distinguishable particles each have two orthonormal, well-separated position packets <span class=\"fl-inline\">L,R</span>. The rows of a joint amplitude matrix label particle 1 and the columns label particle 2. Compare the two normalized pure states</p><span class=\"fl-display\">A=\\frac12\\begin{pmatrix}1&amp;1\\\\1&amp;1\\end{pmatrix},\\qquad B=\\frac12\\begin{pmatrix}1&amp;1\\\\1&amp;-1\\end{pmatrix}.</span><p>Can either state be written as a product of one-particle amplitudes? What do position measurements of the two particles reveal?</p><p><b>Solution.</b> Every entry of either matrix has squared magnitude <span class=\"fl-inline\">1/4</span>. Each particle therefore has left and right probabilities <span class=\"fl-inline\">1/2</span>, and even the joint position probabilities coincide.</p><p>For a product state the entries have the form <span class=\"fl-inline\">a_{ij}=u_i v_j</span>. Both rows would then be multiples of the same row vector. Test this by taking the determinant.</p><span class=\"fl-display\">\\det A=0,\\qquad \\det B=-\\tfrac12</span><p>State A is a product of two copies of <span class=\"fl-inline\">(|L\\rangle+|R\\rangle)/\\sqrt2</span>. The two rows of B are independent, so its joint amplitude cannot factor. A phase change of one entry has created entanglement without changing these position probabilities.</p>"
   },
   {
    "heading": "Self-check · Recombine the first particle’s two packets",
    "kind": "check",
    "body": "<p>A coherent analyzer on particle 1 now tests for <span class=\"fl-inline\">|+\\rangle=(|L\\rangle+|R\\rangle)/\\sqrt2</span>. Particle 2 is left unmeasured. Calculate <span class=\"fl-inline\">P_1(+)</span> for each state by using the amplitude matrix. For B, where would particle 2 be found conditional on the positive result?</p>",
    "answer": "<p>Add the two rows and divide by <span class=\"fl-inline\">\\sqrt2</span>. The resulting vector contains the joint amplitudes for the positive result and either of the two orthogonal positions of particle 2.</p><span class=\"fl-display\">\\langle +|A\\rangle=\\frac{1}{\\sqrt2}(1,1),\\qquad \\langle +|B\\rangle=\\frac{1}{\\sqrt2}(1,0)</span><p>Summing squared magnitudes across the columns gives <span class=\"fl-inline\">P_1(+)=1</span> for A and <span class=\"fl-inline\">1/2</span> for B. In B the positive result occurs only with particle 2 on the left. A basis change on the first particle reveals information absent from the original position counts.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Quantized energy levels",
  "page": 10,
  "groups": [
   {
    "body": "<p>Why do some potentials admit only selected normalizable stationary energies while others allow a continuum?</p>"
   },
   {
    "body": "<p>For a time-independent potential, substitute <span class=\"fl-inline\">\\psi(x,t)=a(x)e^{-iEt/\\hbar}</span> into the evolution equation. The time derivative brings down <span class=\"fl-inline\">-iE/\\hbar</span>, leaving a boundary-value problem for the spatial amplitude.</p><span class=\"fl-display\">\\frac{d^2a}{dx^2}=\\frac{2m}{\\hbar ^2}[V(x)-E]a,\\quad\\psi (x,t)=a(x)e^{-iEt/\\hbar }</span><p>For constant <span class=\"fl-inline\">V</span>, the solutions are oscillatory when <span class=\"fl-inline\">E&gt;V</span>, exponential when <span class=\"fl-inline\">E&lt;V</span> and linear at equality. If <span class=\"fl-inline\">V(x)</span> varies, the equation still fixes the local curvature, but the wave generally has to be integrated across the region.</p>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Match at the boundaries.</b> In a finite well, let the potential approach a common constant <span class=\"fl-inline\">V_\\infty</span> at both ends of the line. For <span class=\"fl-inline\">E&lt;V_\\infty</span> the exterior decay rate is <span class=\"fl-inline\">\\kappa=\\sqrt{2m(V_\\infty-E)}/\\hbar</span>. A normalizable solution must behave as <span class=\"fl-inline\">e^{\\kappa x}</span> on the far left and <span class=\"fl-inline\">e^{-\\kappa x}</span> on the far right when those exterior regions are constant.</p><p>Start with a solution that decays on one side. Across a finite step at constant mass the function and its first derivative must remain continuous. These conditions generally produce a mixture of decaying and growing terms on the other side. Only selected energies cancel the growing part. Above the exterior threshold, oscillating waves can carry flux in from infinity, and the scattering energy can vary continuously.</p><p><b>Find a root.</b> For a symmetric well choose an even or odd solution <span class=\"fl-inline\">u</span> at the center. Integrate an exterior decaying solution <span class=\"fl-inline\">v</span> inward. The two solutions match up to scale at <span class=\"fl-inline\">x_m</span> when</p><span class=\"fl-display\">F(E)=u(x_m)v'(x_m)-u'(x_m)v(x_m)=0.</span><p>This test stays finite at a node where a logarithmic derivative would divide by zero. Scan the energy, bracket roots and check that the calculated levels stabilize as the domain and step size change.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Quantization arises from wave dynamics plus global boundary and normalizability requirements, not from arbitrarily declaring energy to come in packets. Tunneling tails remain where classical motion is forbidden.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Count integration constants and boundary conditions. Verify bound <i>E</i> lies below the asymptotic potential, match both <i>a</i> and <i>a'</i> at finite steps, and check node number increases with energy.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Discontinuous infinite walls alter derivative conditions; delta potentials impose derivative jumps. Resonances are not truly normalizable bound states and have finite lifetimes.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p><i>V&gt;E</i> does not force the wavefunction to be zero; it produces an evanescent exponential whose growing branch is excluded only by the relevant boundary.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Use numerical shooting to locate energy eigenvalues, then test them by normalization, nodes, and stability under step-size refinement.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-16T-11-23.webp\" alt=\"Bound State Shooting · x · energy · E1 · E2 · E3 · only selected energies match both boundary conditions with a normalizable tail\"></button><figcaption>Oscillatory interior solutions, evanescent tails, and discrete energies selected by two-sided decay.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A symmetric finite well has <span class=\"fl-inline\">V=0</span> for <span class=\"fl-inline\">|x|&lt;a</span> and <span class=\"fl-inline\">V=V_0</span> outside. Seek an even state with <span class=\"fl-inline\">0&lt;E&lt;V_0</span>. Inside, use <span class=\"fl-inline\">C\\cos(kx)</span> with <span class=\"fl-inline\">k=\\sqrt{2mE}/\\hbar</span>. Outside on the right only the decaying exponential <span class=\"fl-inline\">D e^{-\\kappa(x-a)}</span> is admissible, with <span class=\"fl-inline\">\\kappa=\\sqrt{2m(V_0-E)}/\\hbar</span>.</p><p>Continuity at <span class=\"fl-inline\">a</span> gives <span class=\"fl-inline\">C\\cos(ka)=D</span>. Continuity of the derivative gives <span class=\"fl-inline\">-Ck\\sin(ka)=-\\kappa D</span>. Divide to eliminate the unknown magnitudes.</p><span class=\"fl-display\">k\\tan(ka)=\\kappa,\\qquad k^2+\\kappa^2=\\frac{2mV_0}{\\hbar^2}.</span><p>Only energies satisfying both equations work. Even parity supplies the matching condition at the other wall automatically. The exterior tail has a particular slope that a generic interior trial energy will miss.</p>",
    "heading": "Worked example - Finding a bound-state condition by matching slopes",
    "kind": "example"
   },
   {
    "body": "<p>Use an odd interior wave <span class=\"fl-inline\">C\\sin(kx)</span> instead. What replaces the matching condition? Why is there no odd solution with <span class=\"fl-inline\">0&lt;ka&lt;\\pi/2</span>?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The logarithmic derivative just inside is <span class=\"fl-inline\">k\\cot(ka)</span>, and outside it is <span class=\"fl-inline\">-\\kappa</span>. Hence <span class=\"fl-inline\">-k\\cot(ka)=\\kappa</span>. Below <span class=\"fl-inline\">\\pi/2</span> the cotangent is positive, so the left side is negative and cannot equal a positive decay constant.</p>"
   },
   {
    "heading": "Worked example - Testing a numerical energy with an oscillator",
    "kind": "example",
    "body": "<p>In units <span class=\"fl-inline\">\\hbar=m=\\omega=1</span>, a shooting calculation for <span class=\"fl-inline\">V(x)=x^2/2</span> finds an even level near <span class=\"fl-inline\">E=0.50</span>. Can we verify this value without trusting the outer boundary of the numerical grid?</p><p><b>Solution.</b> The equation is <span class=\"fl-inline\">a''=(x^2-2E)a</span>. Try <span class=\"fl-inline\">a(x)=e^{-x^2/2}</span>, which decays at both ends and has <span class=\"fl-inline\">a'(0)=0</span>. Differentiate twice,</p><span class=\"fl-display\">a'=-xa,\\qquad a''=(x^2-1)a.</span><p>Matching the constant terms gives <span class=\"fl-inline\">2E=1</span>, so <span class=\"fl-inline\">E=1/2</span>. The state has no nodes, placing it at the bottom of this one-dimensional well. Its normalized spatial wave is <span class=\"fl-inline\">\\pi^{-1/4}e^{-x^2/2}</span>.</p><p><b>Numerical check.</b> Start the even solution at the origin with <span class=\"fl-inline\">(u,u')=(1,0)</span>. Start the inward solution at <span class=\"fl-inline\">R</span> with <span class=\"fl-inline\">v=1</span> and <span class=\"fl-inline\">v'=-\\sqrt{R^2-2E}</span>, an approximate decaying slope there. Match at <span class=\"fl-inline\">x_m=1.24</span>. Changing the cutoff from <span class=\"fl-inline\">8</span> to <span class=\"fl-inline\">10</span> and the maximum step from <span class=\"fl-inline\">0.22</span> to <span class=\"fl-inline\">0.11</span> gives <span class=\"fl-inline\">E=0.500000</span> to six decimal places in both runs. The exact substitution checks the accuracy of that convergence.</p>"
   },
   {
    "heading": "Self-check - The first odd trial wave",
    "kind": "check",
    "body": "<p>In the same units, test <span class=\"fl-inline\">a(x)=xe^{-x^2/2}</span>. Which energy makes it a stationary solution? How many interior nodes distinguish it from the even ground state?</p>",
    "answer": "<p>Differentiate once to get <span class=\"fl-inline\">a'=(1-x^2)e^{-x^2/2}</span>. Differentiating again gives a multiple of the trial state.</p><span class=\"fl-display\">a''=(x^3-3x)e^{-x^2/2}=(x^2-3)a.</span><p>Comparing with <span class=\"fl-inline\">a''=(x^2-2E)a</span> gives <span class=\"fl-inline\">E=3/2</span>. The exponential is positive for every finite <span class=\"fl-inline\">x</span>, so the factor <span class=\"fl-inline\">x</span> supplies the only interior node, at the origin. The even ground state has none.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 11,
  "groups": [
   {
    "body": "<p><b>Problem.</b> Apply the lattice difference <span class=\"fl-inline\">2C(x)-C(x+b)-C(x-b)</span> to <span class=\"fl-inline\">C(x)=e^{ikx}</span>. Find the continuum approximation and estimate its fractional error at <span class=\"fl-inline\">kb=0.3</span>.</p><p><b>Solution.</b> Each shift multiplies the wave by <span class=\"fl-inline\">e^{\\pm ikb}</span>. The difference is <span class=\"fl-inline\">2[1-\\cos(kb)]C(x)</span>. Write <span class=\"fl-inline\">u=kb</span> and expand the multiplier.</p><span class=\"fl-display\">2(1-\\cos u)=u^2-\\frac{u^4}{12}+O(u^6).</span><p>Since <span class=\"fl-inline\">C''=-k^2C</span>, the first term gives <span class=\"fl-inline\">-b^2 C''</span>. The next term reduces the magnitude for small nonzero <span class=\"fl-inline\">u</span>.</p><p><b>Numerical check.</b> At <span class=\"fl-inline\">u=0.3</span> the continuum multiplier is <span class=\"fl-inline\">0.0900</span>, while the exact multiplier is about <span class=\"fl-inline\">0.089327</span>. Relative to the continuum term, the difference is <span class=\"fl-inline\">0.748\\%</span>, close to the leading estimate <span class=\"fl-inline\">u^2/12=0.0075</span>. The relevant small parameter is wavelength-dependent.</p>",
    "heading": "Worked Example 1 - Finite difference curvature",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Reduce the lattice spacing <span class=\"fl-inline\">b</span> while keeping the long-wave mass <span class=\"fl-inline\">m</span> fixed. How must the hopping strength <span class=\"fl-inline\">A</span> scale? What becomes of the next correction to the continuum dispersion?</p><p><b>Solution.</b> Measured from the band minimum, the lattice energy is <span class=\"fl-inline\">2A[1-\\cos(kb)]</span>. Its leading term is <span class=\"fl-inline\">Ab^2 k^2</span>. Match this to <span class=\"fl-inline\">\\hbar^2 k^2/(2m)</span>.</p><span class=\"fl-display\">Ab^2=\\frac{\\hbar^2}{2m},\\quad A=\\frac{\\hbar^2}{2mb^2}.</span><p>Halving <span class=\"fl-inline\">b</span> requires four times the hopping strength. The common band edge <span class=\"fl-inline\">E_0-2A</span> can be subtracted as an energy reference. The finite coefficient <span class=\"fl-inline\">Ab^2</span> has units of energy times length squared.</p><p><b>Correction check.</b> The next energy term is</p><span class=\"fl-display\">-\\frac{Ab^4 k^4}{12}=-\\frac{\\hbar^2 b^2 k^4}{24m}.</span><p>It vanishes as <span class=\"fl-inline\">b^2</span> at fixed physical wave number. For <span class=\"fl-inline\">k</span> increasing like <span class=\"fl-inline\">1/b</span>, the long-wave expansion need not be accurate.</p>",
    "heading": "Worked Example 2 - Continuum scaling",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A normalized wave function has nearly constant position density <span class=\"fl-inline\">\\rho_0</span> across a detector bin from <span class=\"fl-inline\">x_0</span> to <span class=\"fl-inline\">x_0+\\Delta x</span>. Find the detection probability and its first correction if the density has a slope.</p><p><b>Solution.</b> Sum the probability density over the detector interval.</p><span class=\"fl-display\">P=\\int_{x_0}^{x_0+\\Delta x}|\\psi(x)|^2\\,dx</span><span class=\"fl-display\">\\simeq\\rho_0\\Delta x.</span><p>For <span class=\"fl-inline\">\\rho_0=2.0\\,\\mathrm{m^{-1}}</span> and <span class=\"fl-inline\">\\Delta x=0.030\\,\\mathrm m</span> the probability is <span class=\"fl-inline\">0.060</span>. A density can have a numerical value above one because it has inverse-length units. The dimensionless probability lies between zero and one.</p><p><b>Slope check.</b> If <span class=\"fl-inline\">\\rho(x)=\\rho_0+s(x-x_0)</span> throughout the bin, integration gives <span class=\"fl-inline\">P=\\rho_0\\Delta x+s(\\Delta x)^2/2</span>. Using the midpoint density times the width is exact for a linear profile. Probabilities for disjoint bins covering the whole line sum to one.</p>",
    "heading": "Worked Example 3 - Density in a short interval",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Normalize <span class=\"fl-inline\">\\psi(x)=K e^{-|x|/a}</span> on the real line for <span class=\"fl-inline\">a&gt;0</span>. Find the probability of detecting the particle at <span class=\"fl-inline\">|x|&gt;a</span>.</p><p><b>Solution.</b> The squared magnitude is even. Integrate the positive half and multiply by two.</p><span class=\"fl-display\">1=2|K|^2\\int_0^\\infty e^{-2x/a}\\,dx</span><span class=\"fl-display\">=|K|^2a.</span><p>Thus <span class=\"fl-inline\">K=1/\\sqrt a</span> up to a common phase. Its units are inverse square root of length, which makes <span class=\"fl-inline\">|\\psi|^2dx</span> dimensionless.</p><p><b>Tail check.</b> Start the same integral at <span class=\"fl-inline\">a</span> on the positive side and include the reflected tail.</p><span class=\"fl-display\">P(|x|&gt;a)=\\frac2a\\int_a^\\infty e^{-2x/a}\\,dx</span><span class=\"fl-display\">=e^{-2}\\approx0.135.</span><p>The central interval contains the remaining probability <span class=\"fl-inline\">1-e^{-2}</span>. Squaring the amplitude before integration is what doubles the decay exponent.</p>",
    "heading": "Worked Example 4 - Normalizing an exponential",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Translate a normalized packet from <span class=\"fl-inline\">\\psi(x)</span> to <span class=\"fl-inline\">\\psi(x-x_0)</span>. How do its momentum amplitudes change? Find the interference spacing for a coherent sum of two copies separated by distance <span class=\"fl-inline\">d</span>.</p><p><b>Solution.</b> Use the chapter transform <span class=\"fl-inline\">\\phi(p)=\\int e^{-ipx/\\hbar}\\psi(x)\\,dx</span>. Set <span class=\"fl-inline\">u=x-x_0</span>. The phase separates, giving</p><span class=\"fl-display\">\\phi_{\\rm shifted}(p)=e^{-ipx_0/\\hbar}\\phi(p).</span><p>The factor has unit magnitude. The momentum probability <span class=\"fl-inline\">|\\phi(p)|^2dp/(2\\pi\\hbar)</span> and its normalization remain unchanged for a single shifted packet.</p><p><b>Two packets.</b> Add copies centered at <span class=\"fl-inline\">\\pm d/2</span> with equal phases and a common normalization factor <span class=\"fl-inline\">\\mathcal N</span>. Their momentum amplitude is</p><span class=\"fl-display\">2\\mathcal N\\cos(pd/2\\hbar)\\,\\phi(p).</span><p>The squared cosine has period <span class=\"fl-inline\">2\\pi\\hbar/d</span> in momentum. The normalization depends on the spatial overlap of the two copies, but the fringe spacing comes from their relative phase.</p>",
    "heading": "Worked Example 5 - Translated packet",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A kick multiplies <span class=\"fl-inline\">\\psi(x)</span> by <span class=\"fl-inline\">e^{ip_0x/\\hbar}</span>. Find the new momentum distribution and compare applying the kick before or after a spatial translation by <span class=\"fl-inline\">x_0</span>.</p><p><b>Solution.</b> Combine the kick factor with the Fourier kernel.</p><span class=\"fl-display\">e^{-ipx/\\hbar}e^{ip_0x/\\hbar}=e^{-i(p-p_0)x/\\hbar}.</span><p>The transformed amplitude is <span class=\"fl-inline\">\\phi(p-p_0)</span>. Its distribution shifts by <span class=\"fl-inline\">p_0</span>, its width is unchanged and the original state returns for <span class=\"fl-inline\">p_0=0</span>.</p><p><b>Order check.</b> Write <span class=\"fl-inline\">K</span> for the kick and <span class=\"fl-inline\">T</span> for the translation. Acting on the position wave function gives</p><span class=\"fl-display\">(KT\\psi)(x)=e^{ip_0x/\\hbar}\\psi(x-x_0),</span><span class=\"fl-display\">(TK\\psi)(x)=e^{ip_0(x-x_0)/\\hbar}\\psi(x-x_0).</span><p>Thus <span class=\"fl-inline\">KT=e^{ip_0x_0/\\hbar}TK</span>. The two orders differ by a common phase for one isolated packet. Comparing paths that experience different orders can reveal that phase.</p>",
    "heading": "Worked Example 6 - Momentum kick",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A real Gaussian wave packet has position density of standard deviation <span class=\"fl-inline\">\\sigma</span>. Find its momentum spread and determine how the product of spreads changes after adding a quadratic phase <span class=\"fl-inline\">e^{iax^2}</span> with real <span class=\"fl-inline\">a</span>.</p><p><b>Solution.</b> Center the packet at zero. Its amplitude is proportional to <span class=\"fl-inline\">e^{-x^2/(4\\sigma^2)}</span>. The Fourier amplitude is proportional to <span class=\"fl-inline\">e^{-\\sigma^2p^2/\\hbar^2}</span>, so the momentum density has twice that exponent. Comparing with <span class=\"fl-inline\">e^{-p^2/[2(\\Delta p)^2]}</span> gives</p><span class=\"fl-display\">\\Delta p=\\frac{\\hbar}{2\\sigma},\\qquad</span><span class=\"fl-display\">\\Delta x\\,\\Delta p=\\frac{\\hbar}{2}.</span><p><b>Phase check.</b> The new position density is unchanged. Differentiating the rephased packet with <span class=\"fl-inline\">-i\\hbar\\partial_x</span> multiplies it by <span class=\"fl-inline\">\\hbar x[2a+i/(2\\sigma^2)]</span>. The mean momentum remains zero by symmetry. The squared norm of that derivative gives</p><span class=\"fl-display\">(\\Delta p)^2=\\hbar^2\\left(4a^2\\sigma^2+\\frac1{4\\sigma^2}\\right).</span><p>Consequently the product is <span class=\"fl-inline\">(\\hbar/2)\\sqrt{1+16a^2\\sigma^4}</span>. A nonzero quadratic phase increases it despite leaving the position density unchanged.</p>",
    "heading": "Worked Example 7 - Gaussian uncertainty",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For dimensionless <span class=\"fl-inline\">x</span> and a point <span class=\"fl-inline\">a</span> strictly inside the integration interval, evaluate <span class=\"fl-inline\">\\int(x^2+3x)\\delta(x-a)\\,dx</span>. Then replace the delta function by <span class=\"fl-inline\">\\delta(cx-a)</span> with real <span class=\"fl-inline\">c\\ne0</span>.</p><p><b>Solution.</b> The delta distribution samples the test function <span class=\"fl-inline\">f(x)=x^2+3x</span> at the zero of its argument. For the original integral this gives</p><span class=\"fl-display\">\\int f(x)\\delta(x-a)\\,dx=a^2+3a.</span><p>If the point lies outside the interval the integral is zero.</p><p><b>Scale check.</b> Substitute <span class=\"fl-inline\">u=cx-a</span>. The zero lies at <span class=\"fl-inline\">x=a/c</span>. If <span class=\"fl-inline\">c&lt;0</span>, reversing the integration limits supplies the sign needed to produce the absolute Jacobian. For a root inside the interval,</p><span class=\"fl-display\">\\int f(x)\\delta(cx-a)\\,dx=\\frac{f(a/c)}{|c|}</span><span class=\"fl-display\">=\\frac{(a/c)^2+3a/c}{|c|}.</span><p>When <span class=\"fl-inline\">c=1</span> this returns the original result. A root outside the interval contributes nothing.</p>",
    "heading": "Worked Example 8 - Delta sifting",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Determine the units of a normalized three-dimensional position wave function and a three-dimensional delta distribution. Generalize the normalization to two particles in space.</p><p><b>Solution.</b> A volume element has units <span class=\"fl-inline\">L^3</span>. The probability <span class=\"fl-inline\">|\\psi(\\mathbf r)|^2d^3r</span> must be dimensionless, and the integral of a delta distribution over a volume containing its support is one. Thus</p><span class=\"fl-display\">[\\psi]=L^{-3/2},\\qquad [\\delta^{(3)}]=L^{-3}.</span><p>The delta distribution itself has inverse-volume units because it is integrated directly. The wave function is squared in the normalization integral.</p><p><b>Two-particle check.</b> A joint wave function has</p><span class=\"fl-display\">\\int|\\Psi(\\mathbf r_1,\\mathbf r_2)|^2\\,d^3r_1\\,d^3r_2=1.</span><p>The measure has units <span class=\"fl-inline\">L^6</span>, so <span class=\"fl-inline\">[\\Psi]=L^{-3}</span>. Integrating out particle 2 gives a one-particle probability density of units <span class=\"fl-inline\">L^{-3}</span> as well, although it is a different quantity.</p>",
    "heading": "Worked Example 9 - Three-dimensional normalization",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For positive <span class=\"fl-inline\">a,b</span> consider two distinguishable particles on a line with joint amplitude</p><span class=\"fl-display\">\\Psi=K e^{-(x_1-x_2)^2/a^2}e^{-(x_1+x_2)^2/b^2}.</span><p>When can this factor into separate functions of <span class=\"fl-inline\">x_1</span> and <span class=\"fl-inline\">x_2</span>? If <span class=\"fl-inline\">x_1</span> is measured near <span class=\"fl-inline\">X</span>, where is <span class=\"fl-inline\">x_2</span> most likely?</p><p><b>Solution.</b> Put <span class=\"fl-inline\">u=1/a^2</span> and <span class=\"fl-inline\">v=1/b^2</span>. The exponent expands to</p><span class=\"fl-display\">-(u+v)(x_1^2+x_2^2)+2(u-v)x_1x_2.</span><p>A product would have a logarithm that is a sum of separate functions. The cross term prevents this unless <span class=\"fl-inline\">u=v</span>, or <span class=\"fl-inline\">a=b</span>. In that case the exponent separates immediately.</p><p><b>Conditional check.</b> Fix <span class=\"fl-inline\">x_1=X</span> and maximize the squared magnitude as a function of <span class=\"fl-inline\">x_2</span>. The stationarity condition is <span class=\"fl-inline\">(u+v)x_2=(u-v)X</span>. The conditional peak is therefore</p><span class=\"fl-display\">x_{2,\\rm peak}=\\frac{b^2-a^2}{b^2+a^2}X.</span><p>For <span class=\"fl-inline\">a\\ll b</span> the two positions are likely to be close. For <span class=\"fl-inline\">b\\ll a</span> they are likely to be opposite. At <span class=\"fl-inline\">a=b</span> the peak is independent of the measured <span class=\"fl-inline\">X</span>.</p>",
    "heading": "Worked Example 10 - A correlated pair",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the spatial dependence of a stationary state with <span class=\"fl-inline\">E&lt;V_0</span> in a region of constant potential <span class=\"fl-inline\">V_0</span>. Which solution can survive at each infinity? What happens when <span class=\"fl-inline\">E</span> rises toward <span class=\"fl-inline\">V_0</span>?</p><p><b>Solution.</b> Substituting <span class=\"fl-inline\">\\psi(x,t)=a(x)e^{-iEt/\\hbar}</span> into the Schrödinger equation gives</p><span class=\"fl-display\">a''=\\kappa^2 a,\\quad \\kappa=\\frac{\\sqrt{2m(V_0-E)}}{\\hbar}.</span><p>Since the curvature coefficient is positive, the two independent solutions are <span class=\"fl-inline\">e^{\\kappa x}</span> and <span class=\"fl-inline\">e^{-\\kappa x}</span>. Differentiating either twice returns <span class=\"fl-inline\">\\kappa^2</span> times the original function. A bound state on a right-hand exterior region keeps only <span class=\"fl-inline\">e^{-\\kappa x}</span>. A left-hand exterior region keeps <span class=\"fl-inline\">e^{\\kappa x}</span> instead.</p><p><b>Threshold check.</b> The amplitude decay length <span class=\"fl-inline\">1/\\kappa</span> grows as <span class=\"fl-inline\">E</span> approaches <span class=\"fl-inline\">V_0</span> from below. At equality the equation is <span class=\"fl-inline\">a''=0</span>, with constant and linear solutions. Neither nonzero branch is square-integrable over an entire half-line.</p>",
    "heading": "Worked Example 11 - Forbidden-region decay",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A symmetric potential well becomes constant at <span class=\"fl-inline\">V_\\infty</span> for <span class=\"fl-inline\">|x|&gt;L</span>. How can a shooting calculation select bound energies <span class=\"fl-inline\">E&lt;V_\\infty</span> and distinguish them from scattering energies?</p><p><b>Solution.</b> At <span class=\"fl-inline\">x=0</span> choose <span class=\"fl-inline\">a(0)=1</span>, <span class=\"fl-inline\">a'(0)=0</span> for even parity or <span class=\"fl-inline\">a(0)=0</span>, <span class=\"fl-inline\">a'(0)=1</span> for odd parity in chosen units. Integrate the stationary equation to <span class=\"fl-inline\">L</span> at each trial energy. Outside the well the right tail is a sum of growing and decaying exponentials. Eliminate the growing one by requiring</p><span class=\"fl-display\">a'(L)+\\kappa a(L)=0,\\qquad</span><span class=\"fl-display\">\\kappa=\\frac{\\sqrt{2m(V_\\infty-E)}}{\\hbar}.</span><p>Search for zeros of the left side as a function of energy, then use parity to construct the other half and normalize. This matching condition avoids following a tiny numerical error into an exponentially growing tail.</p><p><b>Checks.</b> Refine the integration step and check that each energy and node count stabilize. For <span class=\"fl-inline\">E&gt;V_\\infty</span> the exterior waves oscillate. Specifying an incoming wave and finding reflected and transmitted waves gives scattering solutions over a continuous range of energies.</p>",
    "heading": "Worked Example 12 - Why energies become discrete",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why must <span class=\"fl-inline\">Ab^2</span> stay fixed in the continuum limit?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The term <span class=\"fl-inline\">-Ab^2\\partial_x^2\\psi</span> becomes the kinetic-energy operator. Keeping <span class=\"fl-inline\">Ab^2=\\hbar^2/(2m)</span> preserves the particle mass. With <span class=\"fl-inline\">A</span> fixed the curvature coefficient would shrink to zero as the spacing vanished.</p>"
   },
   {
    "body": "<p><b>Question.</b> What probability does the position density <span class=\"fl-inline\">|\\psi(x)|^2</span> predict for a finite detector bin?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Integrate the density over the bin. For a smooth finite density the probability scales with the bin width and tends to zero as the width shrinks to zero. The value at one point alone is a density, with units of inverse length.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does translating a packet do to its momentum distribution?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Each momentum component is multiplied by <span class=\"fl-inline\">e^{-ipx_0/\\hbar}</span>. This phase has unit magnitude, so the momentum probabilities of a single translated packet are unchanged. In a coherent sum of different translations the relative phases can produce fringes.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can two Fourier conventions both be correct?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> This chapter uses <span class=\"fl-inline\">\\phi(p)=\\int e^{-ipx/\\hbar}\\psi(x)\\,dx</span> with probability measure <span class=\"fl-inline\">|\\phi|^2dp/(2\\pi\\hbar)</span>. Another convention divides the amplitude by <span class=\"fl-inline\">\\sqrt{2\\pi\\hbar}</span> and uses <span class=\"fl-inline\">dp</span>. The probabilities agree when the transform and measure are paired consistently.</p>"
   },
   {
    "body": "<p><b>Question.</b> What defines the delta distribution?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Its defining property is <span class=\"fl-inline\">\\int f(x)\\delta(x-a)\\,dx=f(a)</span> for suitable test functions on the whole line. The delta is specified by this action under integration. Treating its value at a single point as an ordinary finite number cannot reproduce that rule.</p>"
   },
   {
    "body": "<p><b>Question.</b> Where does a two-particle wavefunction live?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A joint state in three-dimensional space uses six position coordinates, three for each particle. Its squared magnitude gives a density on configuration space. Integrating over the unobserved particle's coordinates predicts the other particle's position distribution in ordinary space.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is <span class=\"fl-inline\">V&gt;E</span> compatible with a nonzero wave function?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In a constant region with <span class=\"fl-inline\">V&gt;E</span> the stationary equation gives positive curvature coefficient <span class=\"fl-inline\">2m(V-E)/\\hbar^2</span>. Its exponential solutions can join smoothly to an oscillatory wave in a neighboring region. Normalizability in a semi-infinite exterior selects the decaying tail.</p>"
   },
   {
    "body": "<p><b>Question.</b> What selects discrete bound energies?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The interior solution must satisfy the differential equation, match the exterior solution and decay at both infinities. Most trial energies leave a growing component on at least one side. Removing it selects isolated energies whose wave functions can be normalized.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 24,
  "groups": [
   {
    "body": "<p>A continuum limit does not mean simply replacing an index by a real number; the amplitude normalization and coefficient scaling must change together. The Schrödinger equation is not a diffusion equation for probability. A wavefunction value is an amplitude density, so its absolute square needs a measure. Exact position and momentum kets are generalized states, not infinitely precise laboratory wave packets. Fourier signs and prefactors are conventions only when used consistently. A delta is defined by integration, not by an assignable infinite height. A two-particle state is a joint configuration-space amplitude and need not factorize. Finally, forbidden regions can contain evanescent tails, while energy quantization follows from normalizability and boundary matching rather than from a blanket rule that every quantum system has discrete energy.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>A discrete hopping equation approaches the free Schrödinger equation when smooth amplitudes are assumed and <i>Ab<sup>2</sup>=</i>ℏ<i><sup>2</sup>/(2m)</i> is held fixed. The continuous state is represented by <i>ψ(x)=</i>⟨ <i>x|ψ</i>⟩, normalized with <i>∫|ψ|<sup>2</sup>dx=1</i>. Momentum components are its Fourier transform; in the official convention their probability measure is <i>dp/(2π</i>ℏ<i>)</i>. Delta normalization makes exact basis labels and completeness precise, while finite packets describe preparations. A local Hamiltonian yields the position-space Schrödinger equation, and several particles require one joint function on configuration space. Separating stationary time dependence turns spectral questions into boundary-value problems: oscillatory and exponential regions must match, two-sided decay selects discrete bound energies, and oscillatory asymptotes support scattering continua.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">i\\hbar \\frac{\\partial  C(x,t)}{\\partial t}=(E_0-2A)C(x,t)-Ab^2\\frac{\\partial ^2 C(x,t)}{\\partial x^2}</span>",
    "heading": "16-1 Amplitudes on a line"
   },
   {
    "body": "<span class=\"fl-display\">\\psi (x)=\\langle  x|\\psi \\rangle ,\\quad P(x\\text{ to }x+dx)=|\\psi (x)|^2 dx,\\quad\\int|\\psi (x)|^2dx=1</span>",
    "heading": "16-2 The wave function"
   },
   {
    "body": "<span class=\"fl-display\">\\phi (p)=\\int e^{-ipx/\\hbar }\\psi (x)\\,dx,\\quad \\psi (x)=\\int\\frac{dp}{2\\pi\\hbar }e^{ipx/\\hbar }\\phi (p),\\quad \\int\\frac{dp}{2\\pi\\hbar }|p\\rangle \\langle  p|=I,\\quad\\langle  p'|p\\rangle =2\\pi\\hbar \\delta (p-p')</span>",
    "heading": "16-3 States of definite momentum"
   },
   {
    "body": "<span class=\"fl-display\">\\langle  x'|x\\rangle =\\delta (x-x'),\\quad\\int|x\\rangle \\langle  x|\\,dx=I,\\quad\\int f(x)\\delta (x-a)\\,dx=f(a)</span>",
    "heading": "16-4 Normalization of the states in x"
   },
   {
    "body": "<span class=\"fl-display\">i\\hbar \\frac{\\partial \\psi }{\\partial t}=-\\frac{\\hbar ^2}{2m}\\frac{\\partial ^2\\psi }{\\partial x^2}+V(x)\\psi ,\\quad\\psi =\\psi (\\mathbf r_1,\\mathbf r_2,t)</span>",
    "heading": "16-5 The Schrödinger equation"
   },
   {
    "body": "<span class=\"fl-display\">\\frac{d^2a}{dx^2}=\\frac{2m}{\\hbar ^2}[V(x)-E]a,\\quad\\psi (x,t)=a(x)e^{-iEt/\\hbar }</span>",
    "heading": "16-6 Quantized energy levels"
   },
   {
    "body": "<ul><li><b>wavefunction.</b> The amplitude density of a state in a continuous basis.</li><li><b>probability density.</b> A quantity whose integral over a region is a probability.</li><li><b>continuum limit.</b> A coordinated small-spacing limit that preserves finite physical coefficients and norms.</li><li><b>Fourier transform.</b> The basis change between position and momentum amplitude representations.</li><li><b>plane wave.</b> A translation eigenfunction with definite canonical momentum and delta normalization.</li><li><b>Dirac delta.</b> A distribution defined by unit integral and the sifting property.</li><li><b>configuration space.</b> The space of all simultaneous coordinates of a multiparticle system.</li><li><b>local potential.</b> A position-representation operator multiplying the wavefunction at the same point.</li><li><b>stationary state.</b> A state with one energy and time dependence <span class=\"fl-inline\">e^{-iEt/\\hbar}</span>.</li><li><b>evanescent.</b> Exponentially varying rather than oscillatory in a region with <i>V&gt;E</i>.</li><li><b>bound state.</b> A normalizable stationary state localized by a potential.</li><li><b>scattering state.</b> A generalized stationary state with oscillatory asymptotic behavior.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
