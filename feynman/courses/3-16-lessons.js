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
    "body": "<p>Start with <i>i</i>ℏ<i>(d(C)/dt)<sub>n</sub>=E<sub>0</sub>C<sub>n</sub>-A(C<sub>n+1</sub>+C<sub>n-1</sub>)</i>. Add and subtract <i>2AC<sub>n</sub></i>, then use <i>C<sub>n+1</sub>-2C<sub>n</sub>+C<sub>n-1</sub> ≈ b<sup>2</sup>C''(x<sub>n</sub>)</i>. A meaningful continuum kinetic energy requires <i>Ab<sup>2</sup></i> to approach a finite constant, identified as ℏ<i><sup>2</sup>/(2m)</i>. The common term <i>E<sub>0</sub>-2A</i> can be absorbed into the energy zero, leaving the free Schrödinger equation. This is a motivating construction: it fixes the spatial derivative structure but does not derive all nonrelativistic quantum mechanics from a literal microscopic lattice.</p>",
    "heading": "Derivation"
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
    "body": "<p>Partition a line into cells of width <i>b</i>. If <i>C<sub>n</sub></i> is a discrete normalized amplitude, define <i>ψ(x<sub>n</sub>) ≈ C<sub>n</sub>/√(b)</i>. Then <i>Σ<sub>n</sub>|C<sub>n</sub>|<sup>2</sup> ≈ Σ<sub>n</sub>|ψ(x<sub>n</sub>)|<sup>2</sup>b→∫|ψ|<sup>2</sup>dx</i>. The factor <i>√(b)</i> explains why a continuous wavefunction has units. Inner products similarly become ⟨<i>φ|ψ</i>⟩<i>=∫φ<sup>*</sup>(x)ψ(x)dx</i>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The phase and sign of <i>ψ</i> influence later interference, while a direct position histogram samples only <i>|ψ|<sup>2</sup></i>. Probability belongs to a finite region; a mathematical point has zero probability for a regular continuous density.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Check units: <i>|ψ|<sup>2</sup>dx</i> is dimensionless. Check normalization before interpreting density. Multiplying <i>ψ</i> by one global phase leaves every position probability unchanged but not the relative phase between different state components.</p>",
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
    "body": "<p>Translation eigenstates have spatial amplitude <i>e<sup>ipx/</sup></i><sup>ℏ</sup> up to convention. The position and momentum representations are Fourier transforms. Plane waves extend over all space and use delta normalization.</p><span class=\"fl-display\">\\phi (p)=\\int e^{-ipx/\\hbar }\\psi (x)\\,dx,\\quad \\psi (x)=\\int\\frac{dp}{2\\pi\\hbar }e^{ipx/\\hbar }\\phi (p),\\quad \\int\\frac{dp}{2\\pi\\hbar }|p\\rangle \\langle  p|=I,\\quad\\langle  p'|p\\rangle =2\\pi\\hbar \\delta (p-p')</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Insert position completeness into ⟨ <i>p|ψ</i>⟩ to obtain the forward transform. Insert momentum completeness into ⟨ <i>x|ψ</i>⟩ to obtain the inverse. Combining them uses <i>∫ e<sup>ip(x-x')/</sup></i><sup>ℏ</sup><i>dp/(2π</i>ℏ<i>)=δ(x-x')</i>, which also fixes ⟨ <i>p'|p</i>⟩<i>=2π</i>ℏ<i>δ(p-p')</i>. Thus <i>P(dp)=|φ(p)|<sup>2</sup>dp/(2π</i>ℏ<i>)</i> and Parseval's relation carry the same measure. A spatial translation multiplies <i>φ(p)</i> by a unit phase, while multiplication by a spatial phase shifts its momentum distribution. For a Gaussian <i>ψ=K e<sup>−x</sup><sub>2</sub><sup>/(4σ</sup><sub>2</sub><sup>)</sup></i>, completing the square yields <i>Δ p=</i>ℏ<i>/(2σ)</i>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A rapid spatial phase variation signals large momentum. Localization requires many momentum components; it is not ignorance about a pre-existing exact momentum but a property of the prepared state.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Compose the forward and inverse transforms and recover the delta kernel. Use Parseval's relation: <i>∫|ψ|<sup>2</sup>dx=∫|φ|<sup>2</sup>dp/(2π</i>ℏ<i>)</i>. Translating the packet must not change <i>|φ|<sup>2</sup></i>. Dimensional analysis confirms <i>φ</i> has units <i>L<sup>1/2</sup></i>, while <i>2π</i>ℏ<i>δ(p-p')</i> is dimensionless.</p>",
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
    "body": "<p>Begin with discrete orthogonality ⟨ <i>n'|n</i>⟩<i>=δ<sub>n'n</sub></i> and scale <i>|x<sub>n</sub></i>⟩ <i>≈ |n</i>⟩<i>/√(b)</i>. The Kronecker delta divided by <i>b</i> approaches a distribution concentrated at equal coordinates. Its defining content is the sifting integral, not an infinite ordinary function value. In three dimensions, <i>δ<sup>3</sup>(</i> <b><i>r</i></b> <i>-</i> <b><i>r</i></b> <i>')</i> is the product of three coordinate deltas.</p>",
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
    "answer": "<p>Neither. Reversing the integration limits cancels the sign of the coordinate derivative. The density contains <span class=\"fl-inline\">|dx/dy|=1/3</span> and the amplitude magnitude acquires <span class=\"fl-inline\">1/\\sqrt3</span>. In general the delta scaling factor uses the absolute value of the derivative.</p>"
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
    "body": "<p>The abstract rule <i>i</i>ℏ<i>|(d(ψ)/dt)</i>⟩<i>=H|ψ</i>⟩ gives <i>i</i>ℏ<i>∂<sub>t</sub>ψ(x)=∫ H(x,x')ψ(x')dx'</i>. Locality collapses the potential integral through the delta. For several particles, each kinetic operator differentiates its own coordinate and an interaction such as <i>V(</i> <b><i>r</i></b><i><sub>1</sub>-</i> <b><i>r</i></b><i><sub>2</sub>)</i> prevents generic factorization. The single complex function lives on configuration space, not as separate waves assigned independently to ordinary three-space.</p>",
    "heading": "Derivation"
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
    "body": "<p>Separate time as <i>ψ(x,t)=a(x)e<sup>−iEt/</sup></i><sup>ℏ</sup>. The stationary equation is a boundary-value problem. In classically forbidden regions <i>V&gt;E</i>, solutions are exponential; in allowed regions <i>E&gt;V</i>, they are oscillatory.</p><span class=\"fl-display\">\\frac{d^2a}{dx^2}=\\frac{2m}{\\hbar ^2}[V(x)-E]a,\\quad\\psi (x,t)=a(x)e^{-iEt/\\hbar }</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For a bound potential, start with a trial <i>E</i>, integrate or match the stationary equation, and demand decay at both infinities plus continuity conditions. Most trial energies contain an exponentially growing component on one side; only discrete values eliminate it. For scattering, oscillatory behavior remains at infinity and a continuous energy parameter is possible. A finite square well makes the mechanism explicit: sine and cosine solutions inside match exponential tails outside.</p>",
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
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 11,
  "groups": [
   {
    "body": "<p><b>Problem.</b> For <i>C(x)=e<sup>ikx</sup></i>, evaluate <i>2C-C(x+b)-C(x-b)</i>.</p><p><b>Representation.</b> Factor out the central amplitude and combine exponentials.</p><p><b>Solution.</b> The result is <i>2[1-cos(kb)]C</i>, which becomes <i>(kb)<sup>2</sup>C</i> for <i>kb&lt;&lt;1</i>. Since <i>C''=-k<sup>2</sup>C</i>, it equals <i>-b<sup>2</sup>C''</i> to leading order.</p><p><b>Physical interpretation.</b> The discrete Laplacian approaches the continuum curvature only for smooth waves.</p><p><b>Verification.</b> The next correction is of order <i>b<sup>4</sup>k<sup>4</sup></i>.</p><p><b>Extension.</b> Estimate the fractional error at <i>kb=0.3</i>.</p><p><b>Why this solution is trustworthy.</b> The independent check is: The next correction is of order <i>b<sup>4</sup>k<sup>4</sup></i>. For the extension-Estimate the fractional error at <i>kb=0.3</i>.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 1 - Finite difference curvature",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> What must happen to <i>A</i> as <i>b→0</i> for fixed mass?</p><p><b>Representation.</b> Hold the coefficient of the second derivative constant.</p><p><b>Solution.</b> From <i>Ab<sup>2</sup>=</i>ℏ<i><sup>2</sup>/(2m)</i>, <i>A</i> must grow as <i>1/b<sup>2</sup></i>. The separately divergent diagonal reference is removed with the energy zero.</p><p><b>Physical interpretation.</b> A continuum limit is a coordinated scaling, not simply setting the spacing to zero.</p><p><b>Verification.</b> The product <i>Ab<sup>2</sup></i> retains energy-length-squared units.</p><p><b>Extension.</b> Keep the next lattice correction and show it vanishes.</p><p><b>Why this solution is trustworthy.</b> The independent check is: The product <i>Ab<sup>2</sup></i> retains energy-length-squared units. For the extension-Keep the next lattice correction and show it vanishes.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 2 - Continuum scaling",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A normalized state has nearly constant <i>|ψ|<sup>2</sup>=ρ</i> across width <i>Δ x</i>. Find the detection probability.</p><p><b>Representation.</b> Integrate the density over the detector bin.</p><p><b>Solution.</b> <i>P ≈ ρΔ x</i>. The density may exceed one numerically if inverse-length units are used, while the integrated probability remains at most one.</p><p><b>Physical interpretation.</b> Resolution is part of the experimental question.</p><p><b>Verification.</b> Summing disjoint-bin probabilities approximates the normalization integral.</p><p><b>Extension.</b> Include a linearly varying density correction.</p><p><b>Why this solution is trustworthy.</b> The independent check is: Summing disjoint-bin probabilities approximates the normalization integral. For the extension-Include a linearly varying density correction.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 3 - Density in a short interval",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Normalize <i>ψ(x)=K e<sup>−|x|/a</sup></i>.</p><p><b>Representation.</b> Use evenness and integrate on the positive half-line.</p><p><b>Solution.</b> <i>1=2|K|<sup>2</sup>∫<sub>0</sub><sup>∞</sup> e<sup>−2x/a</sup>dx=|K|<sup>2</sup>a</i>, so <i>K=1/√(a)</i> up to one global phase.</p><p><b>Physical interpretation.</b> The amplitude has units <i>L<sup>−1/2</sup></i>.</p><p><b>Verification.</b> Direct substitution returns unit norm.</p><p><b>Extension.</b> Find the probability outside <i>|x|&gt;a</i>.</p><p><b>Why this solution is trustworthy.</b> The independent check is: Direct substitution returns unit norm. For the extension-Find the probability outside <i>|x|&gt;a</i>.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 4 - Normalizing an exponential",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> How does <i>ψ(x-x<sub>0</sub>)</i> change the momentum amplitude?</p><p><b>Representation.</b> Shift the integration variable in the chapter Fourier convention.</p><p><b>Solution.</b> The new amplitude is <i>e<sup>−ipx</sup><sub>0</sub><sup>/</sup></i><sup>ℏ</sup><i>φ(p)</i>, so its momentum probability density is unchanged.</p><p><b>Physical interpretation.</b> Location is encoded in momentum phase, not momentum magnitude.</p><p><b>Verification.</b> The phase has unit magnitude and Parseval normalization survives.</p><p><b>Extension.</b> Superpose two translated packets and predict fringes in momentum.</p><p><b>Why this solution is trustworthy.</b> The independent check is: The phase has unit magnitude and Parseval normalization survives. For the extension-Superpose two translated packets and predict fringes in momentum.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 5 - Translated packet",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Multiply a packet by <i>e<sup>ip</sup><sub>0</sub><sup>x/</sup></i><sup>ℏ</sup>. What happens in momentum space?</p><p><b>Representation.</b> Combine the new phase with the Fourier kernel.</p><p><b>Solution.</b> The transform becomes <i>φ(p-p<sub>0</sub>)</i>; the entire momentum distribution shifts by <i>p<sub>0</sub></i> without changing its shape.</p><p><b>Physical interpretation.</b> A spatial phase gradient represents a momentum displacement.</p><p><b>Verification.</b> Set <i>p<sub>0</sub>=0</i> and recover the original state.</p><p><b>Extension.</b> Combine a translation and a kick, noting their phase order.</p><p><b>Why this solution is trustworthy.</b> The independent check is: Set <i>p<sub>0</sub>=0</i> and recover the original state. For the extension-Combine a translation and a kick, noting their phase order.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 6 - Momentum kick",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A position density has standard deviation <i>σ</i> for the chapter Gaussian. Find <i>Δ p</i>.</p><p><b>Representation.</b> Fourier transform or use the stated Gaussian pair.</p><p><b>Solution.</b> The momentum density is Gaussian with <i>Δ p=</i>ℏ<i>/(2σ)</i>, hence <i>Δ xΔ p=</i>ℏ<i>/2</i>.</p><p><b>Physical interpretation.</b> The minimum product is a property of the prepared wavefunction.</p><p><b>Verification.</b> Dimensions are momentum and the product is action.</p><p><b>Extension.</b> Add a quadratic phase and determine whether the product increases.</p><p><b>Why this solution is trustworthy.</b> The independent check is: Dimensions are momentum and the product is action. For the extension-Add a quadratic phase and determine whether the product increases.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 7 - Gaussian uncertainty",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Evaluate <i>∫(x<sup>2</sup>+3x)δ(x-a)dx</i>.</p><p><b>Representation.</b> Use the defining action of the delta distribution.</p><p><b>Solution.</b> The value is <i>a<sup>2</sup>+3a</i>, provided the integration interval contains <i>a</i>.</p><p><b>Physical interpretation.</b> The delta selects a test-function value; it is not substituted as an ordinary number.</p><p><b>Verification.</b> If <i>a</i> lies outside the interval the integral is zero.</p><p><b>Extension.</b> Evaluate a scaled delta <i>δ(cx-a)</i>.</p><p><b>Why this solution is trustworthy.</b> The independent check is: If <i>a</i> lies outside the interval the integral is zero. For the extension-Evaluate a scaled delta <i>δ(cx-a)</i>.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 8 - Delta sifting",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> State the units of <i>ψ(</i> <b><i>r</i></b> <i>)</i> and <i>δ<sup>3</sup>(</i> <b><i>r</i></b> <i>)</i>.</p><p><b>Representation.</b> Require both probability and sifting integrals to be dimensionless.</p><p><b>Solution.</b> <i>ψ</i> has units <i>L<sup>−3/2</sup></i>, while <i>δ<sup>3</sup></i> has units <i>L<sup>−3</sup></i>.</p><p><b>Physical interpretation.</b> Continuous basis normalization changes with dimension.</p><p><b>Verification.</b> Then <i>|ψ|<sup>2</sup>d<sup>3</sup>r</i> and <i>δ<sup>3</sup>d<sup>3</sup>r</i> are dimensionless.</p><p><b>Extension.</b> Generalize to a two-particle wavefunction.</p><p><b>Why this solution is trustworthy.</b> The independent check is: Then <i>|ψ|<sup>2</sup>d<sup>3</sup>r</i> and <i>δ<sup>3</sup>d<sup>3</sup>r</i> are dimensionless. For the extension-Generalize to a two-particle wavefunction.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 9 - Three-dimensional normalization",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Is <i>ψ(x<sub>1</sub>,x<sub>2</sub>)=K e<sup>−(x</sup><sub>1</sub><sup>−x</sup><sub>2</sub><sup>)</sup><sub>2</sub><sup>/a</sup><sub>2</sub></i> <i>e<sup>−(x</sup><sub>1</sub><sup>+x</sup><sub>2</sub><sup>)</sup><sub>2</sub><sup>/b</sup><sub>2</sub></i> generally factorable?</p><p><b>Representation.</b> Compare the quadratic form with a sum of a function of each coordinate.</p><p><b>Solution.</b> Expanding creates a cross term unless <i>a=b</i>. A nonzero <i>x<sub>1</sub>x<sub>2</sub></i> term prevents product factorization in the original particle coordinates.</p><p><b>Physical interpretation.</b> Joint correlations can exist even when each marginal is broad.</p><p><b>Verification.</b> At <i>a=b</i>, the cross term cancels and factorization becomes possible.</p><p><b>Extension.</b> Describe conditional localization after measuring <i>x<sub>1</sub></i>.</p><p><b>Why this solution is trustworthy.</b> The independent check is: At <i>a=b</i>, the cross term cancels and factorization becomes possible. For the extension-Describe conditional localization after measuring <i>x<sub>1</sub></i>.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 10 - A correlated pair",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For constant <i>V<sub>0</sub>&gt;E</i>, find the spatial forms.</p><p><b>Representation.</b> Define a positive decay constant.</p><p><b>Solution.</b> The equation is <i>a''=κ<sup>2</sup>a</i> with <i>κ=√(2m(V<sub>0</sub>-E))/</i>ℏ, giving <i>e<sup>±κ x</sup></i>. A bound-state tail keeps only the branch decaying toward the relevant infinity.</p><p><b>Physical interpretation.</b> Classically forbidden does not mean exactly absent.</p><p><b>Verification.</b> Substitution verifies the sign and decay length.</p><p><b>Extension.</b> Predict the tail change as <i>E</i> approaches <i>V<sub>0</sub></i>.</p><p><b>Why this solution is trustworthy.</b> The independent check is: Substitution verifies the sign and decay length. For the extension-Predict the tail change as <i>E</i> approaches <i>V<sub>0</sub></i>.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 11 - Forbidden-region decay",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Explain shooting for a symmetric bound potential.</p><p><b>Representation.</b> Start at the symmetry point with even or odd initial data and vary <i>E</i>.</p><p><b>Solution.</b> Most trial energies acquire a growing exponential at large <i>x</i>. Isolated energies make its coefficient vanish and leave a square-integrable tail; parity supplies the other half-line.</p><p><b>Physical interpretation.</b> Quantization is a global compatibility condition.</p><p><b>Verification.</b> Node count and stable decay distinguish eigenvalues from numerical near misses.</p><p><b>Extension.</b> Describe scattering boundary data that instead permit continuous energy.</p><p><b>Why this solution is trustworthy.</b> The independent check is: Node count and stable decay distinguish eigenvalues from numerical near misses. For the extension-Describe scattering boundary data that instead permit continuous energy.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 12 - Why energies become discrete",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why must <i>Ab<sup>2</sup></i> stay fixed in the continuum limit?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> It is the finite coefficient of spatial curvature and becomes ℏ<i><sup>2</sup>/(2m)</i>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is <i>|ψ(x)|<sup>2</sup></i> not the probability of one exact point?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> It is a density; probability requires integration over a finite region.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does translating a packet do to its momentum distribution?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> It changes only momentum-space phase, leaving <i>|φ(p)|<sup>2</sup></i> unchanged.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can two Fourier conventions both be correct?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Their prefactors and integration measures differ consistently while probabilities and inverse transforms agree.</p>"
   },
   {
    "body": "<p><b>Question.</b> What defines the delta distribution?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Its sifting action under integration against suitable test functions.</p>"
   },
   {
    "body": "<p><b>Question.</b> Where does a two-particle wavefunction live?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> On configuration space with one coordinate for each particle, even though detectors occupy ordinary space.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is <i>V&gt;E</i> compatible with nonzero amplitude?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The stationary solution is evanescent rather than oscillatory, and a decaying tail can penetrate the region.</p>"
   },
   {
    "body": "<p><b>Question.</b> What selects discrete bound energies?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The simultaneous differential equation, matching, decay, and normalization conditions.</p>"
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
    "body": "<ul><li><b>wavefunction.</b> The amplitude density of a state in a continuous basis.</li><li><b>probability density.</b> A quantity whose integral over a region is a probability.</li><li><b>continuum limit.</b> A coordinated small-spacing limit that preserves finite physical coefficients and norms.</li><li><b>Fourier transform.</b> The basis change between position and momentum amplitude representations.</li><li><b>plane wave.</b> A translation eigenfunction with definite canonical momentum and delta normalization.</li><li><b>Dirac delta.</b> A distribution defined by unit integral and the sifting property.</li><li><b>configuration space.</b> The space of all simultaneous coordinates of a multiparticle system.</li><li><b>local potential.</b> A position-representation operator multiplying the wavefunction at the same point.</li><li><b>stationary state.</b> A state with one energy and time dependence <i>e<sup>−iEt/</sup></i><sup>ℏ</sup>.</li><li><b>evanescent.</b> Exponentially varying rather than oscillatory in a region with <i>V&gt;E</i>.</li><li><b>bound state.</b> A normalizable stationary state localized by a potential.</li><li><b>scattering state.</b> A generalized stationary state with oscillatory asymptotic behavior.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
