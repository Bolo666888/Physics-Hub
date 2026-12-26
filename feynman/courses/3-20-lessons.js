Feynman.add('3-20', 'lessons', [
 {
  "id": "1",
  "title": "Operations and operators",
  "page": 4,
  "groups": [
   {
    "body": "<p>How can a physical operation on a quantum state be represented independently of the basis used to write its components?</p>"
   },
   {
    "body": "<p>A linear operator <i>A</i> maps an input ket to an output ket: <i>|φ</i>⟩<i>=A|ψ</i>⟩. In a discrete orthonormal basis, <i>ψ<sub>j</sub>=</i>⟨ <i>j|ψ</i>⟩, <i>φ<sub>i</sub>=</i>⟨ <i>i|φ</i>⟩, and <i>A<sub>ij</sub>=</i>⟨ <i>i|A|j</i>⟩. The matrix is therefore a representation of the operator, not the operator itself. A change of basis alters components and matrix entries together while leaving the physical map unchanged. Operator order matters: <i>AB|ψ</i>⟩ means that <i>B</i> acts first.</p><span class=\"fl-display\">\\phi _i=\\sum_j A_{ij}\\psi _j,\\quad A_{ij}=\\langle  i|A|j\\rangle ,\\quad(A^\\dagger )_{ij}=A_{ji}^*</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Expand the input as <span class=\"fl-inline\">|\\psi\\rangle=\\sum_j|j\\rangle\\langle j|\\psi\\rangle</span>. Linearity preserves each complex coefficient as the operator acts. Project the resulting ket onto the output direction <span class=\"fl-inline\">i</span>.</p><span class=\"fl-display\">\\langle i|A|\\psi\\rangle=\\sum_j\\langle i|A|j\\rangle\\langle j|\\psi\\rangle.</span><p>Thus column <span class=\"fl-inline\">j</span> represents <span class=\"fl-inline\">A|j\\rangle</span>. The matrix product <span class=\"fl-inline\">AB</span> uses each column of <span class=\"fl-inline\">B</span> as an input to <span class=\"fl-inline\">A</span>. Taking the adjoint reverses the order of a product because conjugating an inner product exchanges the two kets.</p><p>In finite dimensions a Hermitian matrix gives a real expectation since <span class=\"fl-inline\">\\langle\\psi|A|\\psi\\rangle^*=\\langle\\psi|A^\\dagger|\\psi\\rangle</span>. For eigenvectors <span class=\"fl-inline\">u,v</span> with different eigenvalues, <span class=\"fl-inline\">(a_u-a_v)\\langle u|v\\rangle=0</span>, so the eigenvectors are orthogonal.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>An operator is a rule connecting preparations or state descriptions. Its eigenvalues are possible sharp outcomes only when the operator represents the measured observable. A matrix column records the output from one basis vector; a row label names the analyzed output component. Similarity under unitary basis change preserves eigenvalues and expectation values.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Verify dimensions of <i>A|ψ</i>⟩, confirm column-by-column matrix action, and test linearity on two basis states. For a Hermitian matrix, diagonal elements are real and <i>A<sub>ij</sub>=A<sub>ji</sub><sup>*</sup></i>. Reversing <i>AB</i> is legitimate only after checking the commutator.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Not every mathematical operator is an observable, and not every physical transformation is represented by a Hermitian operator. Time evolution is unitary, while measurement updates require additional specification of outcomes.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Calling a displayed matrix 'the operator' can hide basis dependence. The invariant object is the linear map; entries acquire meaning only after both input and output bases are named.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Operator language unifies rotations, translations, Hamiltonian evolution, measurement moments, and changes between coordinate and energy representations.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-20T-05-20.webp\" alt=\"Operator Representation Map · abstract A · basis independent · choose basis · take matrix elements · matrix Aij · basis dependent · one physical operator can have many matrices connected by basis transformations\"></button><figcaption>One abstract linear map appears as matrices, kernels, or differential rules in different bases.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>An optical device transmits a horizontal input unchanged and a vertical input with amplitude <span class=\"fl-inline\">i/2</span>. The lost channel is monitored separately. Find the transmission probability for a photon whose input column in the horizontal and vertical basis is <span class=\"fl-inline\">(1,1)/\\sqrt2</span>.</p><p>The transmission operator is <span class=\"fl-inline\">A=\\operatorname{diag}(1,i/2)</span>. It sends the input to <span class=\"fl-inline\">(1,i/2)/\\sqrt2</span>. This column carries both the success probability and the relative phase of the transmitted state.</p><span class=\"fl-display\">P_{\\rm pass}=\\langle\\psi|A^\\dagger A|\\psi\\rangle=\\frac12\\left(1+\\frac14\\right)=\\frac58.</span><p>Divide by <span class=\"fl-inline\">\\sqrt{5/8}</span> to get the normalized transmitted column <span class=\"fl-inline\">(2,i)/\\sqrt5</span>. The transmission operator alone does not preserve norm because it describes one selected outcome of the larger device.</p>",
    "heading": "Worked example - Recovering the probabilities of a lossy filter",
    "kind": "example"
   },
   {
    "body": "<p>An operator for the rejected channel has diagonal entries <span class=\"fl-inline\">0,\\sqrt3/2</span>. Show that the probabilities of transmission and rejection add to one for every normalized input.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The channel probabilities are the squared norms of <span class=\"fl-inline\">A|\\psi\\rangle</span> and <span class=\"fl-inline\">B|\\psi\\rangle</span>. For these diagonal operators the squared magnitudes add separately in the horizontal and vertical entries.</p><span class=\"fl-display\">A^\\dagger A+B^\\dagger B=\\begin{pmatrix}1&amp;0\\\\0&amp;1/4\\end{pmatrix}+\\begin{pmatrix}0&amp;0\\\\0&amp;3/4\\end{pmatrix}=I.</span><p>Taking the expectation in any normalized input gives <span class=\"fl-inline\">P_{\\rm pass}+P_{\\rm reject}=1</span>. For the equal input the rejection probability is <span class=\"fl-inline\">(1/2)(3/4)=3/8</span>, complementing the transmission probability <span class=\"fl-inline\">5/8</span>.</p>"
   },
   {
    "heading": "Self-check - Testing the phase after transmission",
    "kind": "check",
    "body": "<p>For the filter above, feed the normalized transmitted photon <span class=\"fl-inline\">(2,i)^\\mathsf T/\\sqrt5</span> to an analyzer selecting <span class=\"fl-inline\">(1,i)^\\mathsf T/\\sqrt2</span>. What fraction passes this analyzer? What fraction of the original inputs passes both devices?</p>",
    "answer": "<p>Conjugate the analyzer coefficients. The overlap is <span class=\"fl-inline\">(2+(-i)i)/\\sqrt{10}=3/\\sqrt{10}</span>. The conditional probability is <span class=\"fl-inline\">9/10</span>. The original beam also has to survive the first device, so the joint probability is <span class=\"fl-inline\">(5/8)(9/10)=9/16</span>.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Average energies",
  "page": 5,
  "groups": [
   {
    "body": "<p>How does a state expanded in energy eigenstates determine an ensemble's mean energy without asserting that each member carries the mean?</p>"
   },
   {
    "body": "<p>Choose orthonormal energy eigenkets with <span class=\"fl-inline\">H|n\\rangle=E_n|n\\rangle</span> and expand <span class=\"fl-inline\">|\\psi\\rangle=\\sum_n C_n|n\\rangle</span>. For a normalized state the basis weights sum to one. If several kets share the same energy, add their weights to get the probability for that energy outcome.</p><p>The mean is an average over repeated preparations. It can lie between allowed energies. The ratio form below also covers a nonzero unnormalized ket.</p><span class=\"fl-display\">\\langle  H\\rangle =\\frac{\\langle \\psi |H|\\psi \\rangle }{\\langle \\psi |\\psi \\rangle }=\\sum_n p_n E_n,\\quad p_n=\\frac{|C_n|^2}{\\sum_j|C_j|^2}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Expanding the bra and ket gives <span class=\"fl-inline\">\\langle m|H|n\\rangle=E_n\\delta_{mn}</span>. Only equal indices survive, so the numerator is <span class=\"fl-inline\">\\sum_n |C_n|^2E_n</span>. Rescaling the ket multiplies both parts of the ratio by the same squared magnitude.</p><p>A second application of <span class=\"fl-inline\">H</span> gives the second moment. Subtracting the squared mean yields</p><span class=\"fl-display\">(\\Delta E)^2=\\sum_n p_n(E_n-\\langle H\\rangle)^2.</span><p>The variance vanishes exactly when all populated components have one energy, including an arbitrary combination within a degenerate eigenspace. With time-independent <span class=\"fl-inline\">H</span> the coefficients acquire phases <span class=\"fl-inline\">e^{-iE_nt/\\hbar}</span>, preserving every energy weight and hence both moments.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Expectation value is an ensemble statistic predicted for many identical preparations. It is not a hidden energy assigned between eigenvalues to each atom. Coherence may be invisible in the energy probability distribution yet visible in measurements of operators not diagonal in the energy basis.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Probabilities sum to one; the mean lies between the smallest and largest occupied eigenvalues; multiplying the state by any nonzero constant leaves the ratio unchanged. Computing ⟨ <i>H<sup>2</sup></i>⟩ checks whether the mean represents a sharp value.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The formula presumes the measurement is of the Hamiltonian associated with the stated system and time. Degeneracy and continuous spectra require appropriate sums, integrals, and projectors but do not change the logic.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>An expectation value need not be an allowed individual outcome. A 50-50 superposition of two energies yields their midpoint as a mean even if no measurement can return the midpoint.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Energy expectations evaluate prepared superpositions, variational trial states, thermal mixtures, transition experiments, and energy uncertainty.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-20T-06-22.webp\" alt=\"Energy Expectation Ensemble · prepare psi · repeat identically · E1 E2 E3 · outcome frequencies · the expectation is a probability-weighted ensemble mean, not generally one allowed outcome\"></button><figcaption>Energy eigenvalue frequencies combine into an ensemble mean and variance, not a new outcome.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>An atom has ground energy 0 and its first excitation lies at 3.0 eV. All other excited states lie higher. An ensemble has mean energy 0.60 eV. What minimum fraction of energy measurements must give the ground value?</p><p>Call the total probability of an excited result <span class=\"fl-inline\">p_{\\rm exc}</span>. Each excited result contributes at least 3.0 eV, while a ground result contributes zero.</p><span class=\"fl-display\">0.60\\,\\mathrm{eV}=\\sum_n p_nE_n\\ge(3.0\\,\\mathrm{eV})p_{\\rm exc}.</span><p>Thus <span class=\"fl-inline\">p_{\\rm exc}\\le0.20</span> and the ground fraction is at least 0.80. Equality is possible if every excitation is in the first excited level. Higher-energy contributions require less total excited probability to reach the same mean.</p>",
    "heading": "Worked example - What a measured mean can say about the ground state",
    "kind": "example"
   },
   {
    "body": "<p>If the only populated excited level is instead at 6.0 eV, what ground fraction follows? Does this determine the phase between energy components?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The excited probability is <span class=\"fl-inline\">0.60/6.0=0.10</span> and the ground fraction is 0.90. Energy populations determine the mean but carry no information about a relative phase. Even an incoherent mixture could give these same statistics.</p>"
   },
   {
    "heading": "Self-check - Same mean, different spreads",
    "kind": "check",
    "body": "<p>Compare the two ways of obtaining a <span class=\"fl-inline\">0.60\\,\\mathrm{eV}</span> mean with ground energy zero. One preparation has 20% at <span class=\"fl-inline\">3.0\\,\\mathrm{eV}</span>, the other has 10% at <span class=\"fl-inline\">6.0\\,\\mathrm{eV}</span>. Each puts its remaining probability at zero. Which has the greater variance?</p>",
    "answer": "<p>For excitation energy <span class=\"fl-inline\">E_1</span> with probability <span class=\"fl-inline\">p</span> and zero energy otherwise, the two moments are <span class=\"fl-inline\">pE_1</span> and <span class=\"fl-inline\">pE_1^2</span>. The variance is therefore</p><span class=\"fl-display\">(\\Delta E)^2=pE_1^2-(pE_1)^2=p(1-p)E_1^2.</span><p>The second moments are <span class=\"fl-inline\">1.80</span> and <span class=\"fl-inline\">3.60\\,\\mathrm{eV}^2</span>. Subtracting the common squared mean <span class=\"fl-inline\">0.36\\,\\mathrm{eV}^2</span> gives variances <span class=\"fl-inline\">1.44</span> and <span class=\"fl-inline\">3.24\\,\\mathrm{eV}^2</span>. The second preparation has a greater spread because its rarer excitations reach twice the energy.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The average energy of an atom",
  "page": 6,
  "groups": [
   {
    "body": "<p>How is the energy expectation written as a spatial integral, and why can it estimate the ground energy before the exact wavefunction is known?</p>"
   },
   {
    "body": "<p>In position representation, the Hamiltonian is the differential operator <i>H=-</i>ℏ<i><sup>2</sup></i> ∇ <i><sup>2</sup>/(2m)+V(</i> <b><i>r</i></b> <i>)</i>. For a normalized amplitude, ⟨ <i>E</i>⟩<i>=∫ψ<sup>*</sup>Hψ d<sup>3</sup>r</i>. For an unnormalized trial function divide by <i>∫|ψ|<sup>2</sup>d<sup>3</sup>r</i>. Integration by parts, with vanishing boundary terms, rewrites the kinetic expectation as a manifestly nonnegative gradient integral.</p><span class=\"fl-display\">\\langle  E\\rangle =\\frac{\\int\\psi ^*[-\\frac{\\hbar ^2}{2m}\\nabla ^2+V]\\psi \\,d^3r}{\\int|\\psi |^2 d^3r},\\quad\\langle  T\\rangle =\\frac{\\hbar ^2}{2m}\\frac{\\int|\\nabla \\psi |^2 d^3r}{\\int|\\psi |^2d^3r}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>In position coordinates, integrate the second derivative term by parts. A decaying bound state or a periodic cell with matching derivatives cancels the surface contribution, leaving the nonnegative gradient integral above.</p><p>For the variational bound, resolve the normalized trial ket into energy eigenstates. Subtract the lowest energy <span class=\"fl-inline\">E_0</span> before averaging.</p><span class=\"fl-display\">\\langle H\\rangle-E_0=\\sum_n p_n(E_n-E_0)\\ge0.</span><p>Any continuum contribution is nonnegative as well. Equality requires the whole trial state to lie in the ground eigenspace. Minimizing over trial shapes therefore gives an upper bound on <span class=\"fl-inline\">E_0</span>, and adding shapes while keeping all the old choices can only maintain or improve it.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The variational principle turns expectation into a design tool: a trial function balances localization kinetic cost against potential gain. The quality of the bound depends on the flexibility and physical appropriateness of the trial family. A low expectation does not prove every local feature of the trial function is accurate.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Normalize or use the quotient, confirm the kinetic term is nonnegative after integration by parts, and verify the result has energy units. Scale the trial function to see whether the energy has a stable minimum. The reported value must not fall below a known exact ground energy.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Boundary behavior and differentiability matter. A restricted trial family can give a poor upper bound, and excited states need orthogonality constraints rather than unconstrained minimization.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The variational estimate is an upper bound on the ground energy, not necessarily on an excited energy, and a lower numerical energy is better only when all states obey the same Hamiltonian and domain.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Spatial energy functionals estimate atomic size, binding, molecular orbitals, confined states, and approximate many-body ground energies.</p>",
    "heading": "Applications"
   },
   {
    "body": "<p>For an infinite well on <span class=\"fl-inline\">0&lt;x&lt;L</span>, try the unnormalized wave function <span class=\"fl-inline\">u=x(L-x)</span>. It vanishes at both walls. How close does its energy expectation come to the true ground energy?</p><p>Inside the well <span class=\"fl-inline\">V=0</span>. Integration by parts leaves the integral of <span class=\"fl-inline\">|u'|^2</span> because the boundary values vanish. The two elementary integrals are</p><span class=\"fl-display\">\\int_0^L (L-2x)^2dx=\\frac{L^3}{3},\\qquad\\int_0^L x^2(L-x)^2dx=\\frac{L^5}{30}.</span><p>Dividing and including the kinetic coefficient gives <span class=\"fl-inline\">10\\hbar^2/(2mL^2)</span>. The exact ground coefficient is <span class=\"fl-inline\">\\pi^2\\simeq9.870</span>, so the polynomial is only about 1.3 percent high. The upper-bound property follows by expanding the trial state in exact energy eigenstates.</p>",
    "heading": "Worked example - Bounding a box ground energy with a polynomial",
    "kind": "example"
   },
   {
    "body": "<p>Would multiplying the trial function by a constant improve the estimate? What change would give the variational method more freedom?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>A nonzero constant cancels from the quotient because both integrals gain the same squared magnitude. Changing the shape can help. For instance use <span class=\"fl-inline\">u=x(L-x)[1+a x(L-x)/L^2]</span> and minimize the quotient over <span class=\"fl-inline\">a</span>. This family includes the original at <span class=\"fl-inline\">a=0</span>.</p>"
   },
   {
    "heading": "Worked example - Optimizing the box trial function",
    "kind": "example",
    "body": "<p>How much does the extra shape parameter suggested in the preceding check improve the ground energy bound? Use <span class=\"fl-inline\">y=x/L</span>, <span class=\"fl-inline\">v=y(1-y)</span> and <span class=\"fl-inline\">u=v(1+av)</span> with real <span class=\"fl-inline\">a</span>.</p><p><b>Solution.</b> The two wall values remain zero. In units of <span class=\"fl-inline\">\\hbar^2/(2mL^2)</span> the energy is <span class=\"fl-inline\">Q=\\int_0^1|u'|^2dy/\\int_0^1|u|^2dy</span>. Since <span class=\"fl-inline\">u'=(1-2y)(1+2av)</span>, integrating the polynomials gives</p><span class=\"fl-display\">\\int_0^1 |u'|^2dy=\\frac13+\\frac{2a}{15}+\\frac{2a^2}{105},</span><span class=\"fl-display\">\\int_0^1 |u|^2dy=\\frac1{30}+\\frac{a}{70}+\\frac{a^2}{630}.</span><p>Multiply both by 630 and differentiate the quotient.</p><span class=\"fl-display\">Q(a)=\\frac{12a^2+84a+210}{a^2+9a+21},</span><span class=\"fl-display\">Q'(a)=\\frac{6(4a^2+14a-21)}{(a^2+9a+21)^2}.</span><p>The derivative changes from negative to positive at <span class=\"fl-inline\">a=(-7+\\sqrt{133})/4\\simeq1.13314</span>. The other root is a maximum, and the large-<span class=\"fl-inline\">|a|</span> limit is 12. The minimum is <span class=\"fl-inline\">9.86975</span>, about <span class=\"fl-inline\">0.00147\\%</span> above <span class=\"fl-inline\">\\pi^2</span>. The original coefficient was 10. A single change in shape removes most of the energy error.</p>"
   },
   {
    "heading": "Self-check - Checking an easy trial value",
    "kind": "check",
    "body": "<p>Set <span class=\"fl-inline\">a=1</span> instead of using the optimal value. Does this already improve on the original trial function? Can this value be lower than the exact ground coefficient?</p>",
    "answer": "<p>The original trial function corresponds to <span class=\"fl-inline\">a=0</span> and gives <span class=\"fl-inline\">Q(0)=10</span>. Insert <span class=\"fl-inline\">a=1</span> into the quotient before rounding.</p><span class=\"fl-display\">Q(1)=\\frac{12+84+210}{1+9+21}=\\frac{306}{31}\\simeq9.87097.</span><p>Thus <span class=\"fl-inline\">\\pi^2&lt;Q(1)&lt;10</span>. This already improves the upper bound without optimization. The trial function obeys both wall conditions and has finite kinetic energy, so its expectation cannot lie below the exact ground energy.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The position operator",
  "page": 7,
  "groups": [
   {
    "body": "<p>What rule represents position as an operator, and how do its moments encode a measured spatial distribution?</p>"
   },
   {
    "body": "<p>In coordinate representation, <i>x̂</i> multiplies a wavefunction: <i>(x̂ψ)(x)=xψ(x)</i>. Its generalized eigenkets satisfy <i>x̂|x</i>⟩<i>=x|x</i>⟩ and ⟨ <i>x|x'</i>⟩<i>=δ(x-x')</i>. The kernel is ⟨ <i>x|x̂|x'</i>⟩<i>=xδ(x-x')</i>. Position expectation and higher moments follow from the Born density.</p><span class=\"fl-display\">\\langle  x\\rangle =\\frac{\\int x|\\psi (x)|^2dx}{\\int|\\psi (x)|^2dx},\\quad(\\Delta x)^2=\\langle  x^2\\rangle -\\langle  x\\rangle ^2</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Insert two position resolutions of the identity. The kernel contains <span class=\"fl-inline\">x\\delta(x-x')</span>, so the integral over the input coordinate selects one value of the wavefunction.</p><span class=\"fl-display\">\\int x\\delta(x-x')\\psi(x')\\,dx'=x\\psi(x).</span><p>Multiplying by <span class=\"fl-inline\">\\psi^*(x)</span> and integrating over the output coordinate gives the first moment for a normalized state. Replacing <span class=\"fl-inline\">x</span> by <span class=\"fl-inline\">x^n</span> yields the higher moments. In three dimensions a function <span class=\"fl-inline\">f(\\mathbf r)</span> acts by multiplying the wavefunction point by point. This explains why multiplication by different Cartesian components commutes.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The expectation is the center of an ensemble distribution, not generally the location obtained in one run. The standard deviation measures spread about that center. Translation of the entire packet by <i>a</i> adds <i>a</i> to ⟨ <i>x</i>⟩ but leaves <i>Δ x</i> unchanged.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>For a normalized state, verify the density integrates to one. Symmetry can make ⟨ <i>x</i>⟩<i>=0</i> even when ⟨ <i>x<sup>2</sup></i>⟩<i>&gt;0</i>. The position kernel has dimensions consistent with the delta function. Multiplication operators commute pointwise.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Position eigenkets are idealized and not square-normalizable. Relativistic localization and constrained geometries require additional care, but the nonrelativistic coordinate representation is the chapter's domain.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Zero mean position does not mean the particle is certainly at the origin; it may describe a broad symmetric or even two-peaked distribution.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Position operators describe centroids, widths, multipole moments, wavepacket motion, spatial correlations, and coordinate-dependent potentials.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-20T-09-18.webp\" alt=\"Position Momentum Actions · position action · multiply by x · momentum action · differentiate in x · multiplication and differentiation do not commute because the product rule adds a term\"></button><figcaption>Position multiplies while momentum differentiates, making their operation order observable.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A particle lies on a circular ring of radius <span class=\"fl-inline\">R</span> with uniform angular probability. A detector measures the Cartesian coordinate <span class=\"fl-inline\">x=R\\cos\\phi</span>. What mean and spread should it find?</p><p>Average the position operator and its square with measure <span class=\"fl-inline\">d\\phi/(2\\pi)</span>. The cosine integrates to zero over a turn. Its square has a constant part and a second harmonic whose integral vanishes.</p><span class=\"fl-display\">\\langle x^2\\rangle=\\frac{R^2}{2\\pi}\\int_0^{2\\pi}\\cos^2\\phi\\,d\\phi=\\frac{R^2}{2}.</span><p>Thus <span class=\"fl-inline\">\\Delta x=R/\\sqrt2</span>. A uniform angular density produces more observations per small interval of <span class=\"fl-inline\">x</span> near the extrema because the coordinate changes slowly there. The mean <span class=\"fl-inline\">x=0</span> is compatible with every particle remaining on the ring.</p>",
    "heading": "Worked example - The position spread of a particle on a ring",
    "kind": "example"
   },
   {
    "body": "<p>Shift the coordinate origin by <span class=\"fl-inline\">R/3</span> toward positive <span class=\"fl-inline\">x</span>. What are the new first and second moments, and how does the spread change?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The new coordinate is <span class=\"fl-inline\">x'=x-R/3</span>. Since <span class=\"fl-inline\">\\langle x\\rangle=0</span>, the new mean is <span class=\"fl-inline\">-R/3</span>. The cross term vanishes in the second moment.</p><span class=\"fl-display\">\\langle x'^2\\rangle=\\langle x^2\\rangle-\\frac{2R}{3}\\langle x\\rangle+\\frac{R^2}{9}=\\frac{11R^2}{18}.</span><p>Subtract <span class=\"fl-inline\">\\langle x'\\rangle^2=R^2/9</span> to get the original variance <span class=\"fl-inline\">R^2/2</span>. The spread remains <span class=\"fl-inline\">R/\\sqrt2</span> because every position and its mean shift by the same amount.</p>"
   },
   {
    "heading": "Self-check - A narrow window on the ring",
    "kind": "check",
    "body": "<p>For the uniform ring in the example, what fraction of measurements gives <span class=\"fl-inline\">|x|\\le R/2</span>? Would a uniform distribution along the diameter give the same fraction?</p>",
    "answer": "<p>The condition <span class=\"fl-inline\">|\\cos\\phi|\\le1/2</span> selects <span class=\"fl-inline\">[\\pi/3,2\\pi/3]</span> and <span class=\"fl-inline\">[4\\pi/3,5\\pi/3]</span>. Their combined length is <span class=\"fl-inline\">2\\pi/3</span>, a third of a turn. A uniform distribution along the diameter would give <span class=\"fl-inline\">1/2</span>. The projection of a uniform ring concentrates more measurements near the two extremes.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The momentum operator",
  "page": 9,
  "groups": [
   {
    "body": "<p>Why is momentum represented by a derivative, and what do translation symmetry and boundary terms contribute to that conclusion?</p>"
   },
   {
    "body": "<p>An infinitesimal translation changes a wavefunction by its spatial derivative. With the convention <i>T(a)=</i><span class=\"fl-inline\">e^{-ia\\hat p/\\hbar}</span>, its coordinate action is <i>(T(a)ψ)(x)=ψ(x-a)</i>. Expanding both sides gives <i>p̂=-i</i>ℏ <i>d/dx</i>. In three dimensions <span class=\"fl-inline\">\\hat{\\mathbf{p}}</span><i>=-i</i>ℏ ∇, and total momentum is the sum over particles.</p><span class=\"fl-display\">(\\hat p_x\\psi )(x)=-i\\hbar \\frac{d\\psi }{dx},\\quad\\langle  p_x\\rangle =\\frac{\\int\\psi ^*(-i\\hbar \\partial _x)\\psi \\,dx}{\\int|\\psi |^2dx},\\quad[\\hat x,\\hat p_x]=i\\hbar</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For a small active shift compare <span class=\"fl-inline\">\\psi(x-a)=\\psi(x)-a\\psi'(x)+O(a^2)</span> with the generator expansion <span class=\"fl-inline\">\\psi-ia\\hat p\\psi/\\hbar+O(a^2)</span>. Equating the linear terms gives <span class=\"fl-inline\">\\hat p=-i\\hbar\\partial_x</span>. On <span class=\"fl-inline\">e^{ikx}</span> the two factors of <span class=\"fl-inline\">i</span> give the real eigenvalue <span class=\"fl-inline\">\\hbar k</span>.</p><p>To test the domain, integrate by parts on an interval.</p><span class=\"fl-display\">\\langle\\phi|p\\psi\\rangle-\\langle p\\phi|\\psi\\rangle=-i\\hbar[\\phi^*\\psi]_{\\rm ends}.</span><p>The boundary form must vanish for every allowed pair for symmetry. A self-adjoint realization also requires that the adjoint have the same domain. A common phase relating the two endpoint values gives such a choice on the usual domain of absolutely continuous functions with square-integrable derivative.</p><p>On smooth functions supported away from the endpoints the product rule gives <span class=\"fl-inline\">[x,p]\\psi=-i\\hbar x\\psi'+i\\hbar(x\\psi)'=i\\hbar\\psi</span>. For periodic states, check the domain before using this identity because multiplying by <span class=\"fl-inline\">x</span> can spoil periodicity.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Momentum generates spatial translations. The derivative acts on everything to its right within its defined scope, so operator order matters. A real wavefunction can have zero mean momentum while retaining nonzero momentum spread. Hermiticity depends on both the formula and the domain.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Plane waves test the sign convention and units. Integration by parts checks real expectation values. Direct action on a test function verifies the commutator. Translating by <i>a</i> and then by <i>b</i> should equal translation by <i>a+b</i>.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Plane waves are generalized eigenstates. On a finite interval, different boundary conditions define different operator domains; a formal derivative alone does not settle self-adjointness.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The symbol <i>-i</i>ℏ<i>∂<sub>x</sub></i> is an instruction to differentiate the state on its right, not an ordinary number that can be commuted freely through <i>x</i>.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Momentum operators connect wavelength with motion, generate translations, build kinetic energy, define currents, and expose uncertainty through noncommutation.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-20T-10-20.webp\" alt=\"Translation Rotation Generators · psi psi · translation: p · rotation: L · momentum and angular momentum generate infinitesimal spatial transformations\"></button><figcaption>Infinitesimal translations and rotations expose momentum and angular-momentum generators.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>On a periodic interval of length <span class=\"fl-inline\">L</span> take the normalized functions <span class=\"fl-inline\">\\psi_\\pm=e^{\\pm i2\\pi x/L}/\\sqrt L</span>. What distinguishes their momentum measurements if their position distributions are identical?</p><p>Act with <span class=\"fl-inline\">-i\\hbar\\partial_x</span>. The two derivative signs give momenta <span class=\"fl-inline\">\\pm2\\pi\\hbar/L</span> with certainty. Now form the normalized equal sum, a standing wave. Its mean momentum is zero by the equal weights, but the squared operator gives</p><span class=\"fl-display\">\\langle p^2\\rangle=\\left(\\frac{2\\pi\\hbar}{L}\\right)^2.</span><p>The standard deviation is therefore <span class=\"fl-inline\">2\\pi\\hbar/L</span>. A zero average here conceals two possible nonzero momenta. The kinetic energy is the same for both traveling waves and their standing combination.</p>",
    "heading": "Worked example - Two equal densities carrying opposite momenta",
    "kind": "example"
   },
   {
    "body": "<p>Multiply the standing wave by <span class=\"fl-inline\">e^{i2\\pi x/L}</span>. Which momentum readings occur, and what changes in the position density at that instant?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The added phase increases each wave number by <span class=\"fl-inline\">2\\pi/L</span>. The two momenta become zero and <span class=\"fl-inline\">4\\pi\\hbar/L</span> with equal probability. The multiplying phase has unit magnitude everywhere, so the position density is unchanged.</p>"
   },
   {
    "heading": "Self-check - Energy after the phase shift",
    "kind": "check",
    "body": "<p>Let <span class=\"fl-inline\">p_0=2\\pi\\hbar/L</span>. Compare the momentum spread and mean kinetic energy before and after multiplying the standing wave by <span class=\"fl-inline\">e^{i2\\pi x/L}</span>.</p>",
    "answer": "<p>The phase factor adds <span class=\"fl-inline\">p_0</span> to each momentum. The equally weighted readings change from <span class=\"fl-inline\">(-p_0,p_0)</span> to <span class=\"fl-inline\">(0,2p_0)</span> and their mean rises from zero to <span class=\"fl-inline\">p_0</span>. The deviations stay at <span class=\"fl-inline\">\\pm p_0</span>, so <span class=\"fl-inline\">\\Delta p=p_0</span> in both states.</p><span class=\"fl-display\">\\langle K\\rangle_{\\rm before}=\\frac{p_0^2}{2m},\\qquad \\langle K\\rangle_{\\rm after}=\\frac{0^2+(2p_0)^2}{4m}=\\frac{p_0^2}{m}.</span><p>The mean kinetic energy doubles. The increase comes from the motion of the mean momentum, with no increase in its spread.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Angular momentum",
  "page": 10,
  "groups": [
   {
    "body": "<p>How does the generator of rotations become the orbital angular-momentum operator, and why are its components incompatible?</p>"
   },
   {
    "body": "<p>A small rotation changes spatial coordinates, so its generator is built from position and momentum. Orbital angular momentum is <b><i>L</i></b> <i>=</i> <b><i>r</i></b> <i>×</i> <b><i>p</i></b>. In coordinate representation, <i>L<sub>z</sub>=-i</i>ℏ<i>(x∂<sub>y</sub>-y∂<sub>x</sub>)=-i</i>ℏ<i>∂<sub>φ</sub></i>. The operator concerns orbital motion; intrinsic spin is a separate degree of freedom even though it obeys analogous rotation algebra.</p><span class=\"fl-display\">\\hat{\\mathbf L}=\\hat{\\mathbf r}\\times\\hat{\\mathbf p},\\quad[L_x,L_y]=i\\hbar  L_z,\\quad L^2|l,m\\rangle =l(l+1)\\hbar ^2|l,m\\rangle</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For an active turn through <span class=\"fl-inline\">\\delta\\theta</span> about <span class=\"fl-inline\">z</span>, the amplitude at <span class=\"fl-inline\">(x,y)</span> comes from the old point <span class=\"fl-inline\">(x+y\\delta\\theta,y-x\\delta\\theta)</span> to first order. The linear change is <span class=\"fl-inline\">-\\delta\\theta(x\\partial_y-y\\partial_x)\\psi</span>. Compare it with <span class=\"fl-inline\">-i\\delta\\theta L_z\\psi/\\hbar</span>.</p><span class=\"fl-display\">L_z=-i\\hbar(x\\partial_y-y\\partial_x)=xp_y-yp_x.</span><p>Expanding <span class=\"fl-inline\">[L_x,L_y]</span> leaves just the canonical pairs with matching coordinate labels. They give <span class=\"fl-inline\">i\\hbar(xp_y-yp_x)</span>. In <span class=\"fl-inline\">[L^2,L_z]</span> the commutator of <span class=\"fl-inline\">L_x^2</span> with <span class=\"fl-inline\">L_z</span> cancels the one from <span class=\"fl-inline\">L_y^2</span>. This permits sharp <span class=\"fl-inline\">\\ell</span> and <span class=\"fl-inline\">m</span> for one chosen axis.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Angular momentum generates rotations rather than representing a classical orbiting bead. Noncommuting components prevent a state from having three sharp Cartesian projections. Rotating the measurement axis changes projection probabilities according to unitary rotation amplitudes.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Test <i>L<sub>z</sub></i> on <i>e<sup>imφ</sup></i>, verify the units are angular momentum, and compute one commutator using canonical relations. <i>L<sub>z</sub></i> annihilates a spherically symmetric function. Cyclic permutation of x,y,z must preserve signs.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The formula <b><i>r</i></b> <i>×</i> <b><i>p</i></b> is orbital only. Spin requires its own operators, and magnetic fields may couple orbital and spin angular momenta.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A sharp <i>L<sub>z</sub></i> does not mean the angular-momentum vector points classically along z; <i>L<sup>2</sup></i> exceeds <i>L<sub>z</sub><sup>2</sup></i> except at trivial l.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Rotation generators organize atomic states, selection rules, rotational dynamics, magnetic moments, and transformation between measurement axes.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-20T-11-22.webp\" alt=\"Commutator Order · x then p · p then x · subtract · commutator · i h-bar · times state · operator order leaves a measurable quantum remainder\"></button><figcaption>Two operation sequences differ by a commutator, with canonical and angular examples.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A particle is in the orbital state <span class=\"fl-inline\">|l=2,m=2\\rangle</span>. The value of <span class=\"fl-inline\">L_z</span> is exactly <span class=\"fl-inline\">2\\hbar</span>. Can both transverse components be zero? Calculate their variances.</p><p>The state is invariant up to phase under rotations about <span class=\"fl-inline\">z</span>. Hence the two transverse means vanish and their second moments are equal. Subtract the known <span class=\"fl-inline\">z</span> contribution from <span class=\"fl-inline\">L^2</span>.</p><span class=\"fl-display\">\\langle L_x^2+L_y^2\\rangle=[2(2+1)-2^2]\\hbar^2=2\\hbar^2.</span><p>Each transverse variance is <span class=\"fl-inline\">\\hbar^2</span>. Their standard deviations multiply to <span class=\"fl-inline\">\\hbar^2</span>, exactly the commutator bound <span class=\"fl-inline\">\\hbar|\\langle L_z\\rangle|/2</span>. A sharp maximal projection still leaves a measurable transverse spread.</p>",
    "heading": "Worked example - Uncertainty in the transverse angular momentum",
    "kind": "example"
   },
   {
    "body": "<p>Repeat for <span class=\"fl-inline\">l=2,m=0</span>. Does the zero lower bound from <span class=\"fl-inline\">\\langle L_z\\rangle=0</span> require the two transverse variances to vanish?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The total squared magnitude is still <span class=\"fl-inline\">6\\hbar^2</span>, and the <span class=\"fl-inline\">z</span> component now contributes zero. Rotational symmetry about <span class=\"fl-inline\">z</span> divides the remainder equally, giving <span class=\"fl-inline\">3\\hbar^2</span> per transverse variance. The commutator gives a lower bound. The actual product can be larger.</p>"
   },
   {
    "heading": "Self-check - When is the commutator bound saturated?",
    "kind": "check",
    "body": "<p>Keep <span class=\"fl-inline\">\\ell=2</span> but now prepare <span class=\"fl-inline\">m=1</span>. Calculate the transverse uncertainty product and compare it with the commutator bound. Is the equality found for <span class=\"fl-inline\">m=2</span> automatic?</p>",
    "answer": "<p>In the state <span class=\"fl-inline\">\\ell=2,m=1</span> the transverse means vanish. Axial symmetry divides the transverse squared angular momentum equally between the two directions.</p><span class=\"fl-display\">(\\Delta L_x)^2=(\\Delta L_y)^2=\\frac{\\ell(\\ell+1)-m^2}{2}\\hbar^2=\\frac52\\hbar^2.</span><p>Their uncertainty product is <span class=\"fl-inline\">5\\hbar^2/2</span>. The commutator gives the bound <span class=\"fl-inline\">\\hbar|\\langle L_z\\rangle|/2=\\hbar^2/2</span>. The product is five times the lower limit, so the equality for the stretched state does not persist.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "The change of averages with time",
  "page": 12,
  "groups": [
   {
    "body": "<p>How does Schrödinger evolution determine the motion of expectation values, and in what sense does classical mechanics emerge?</p>"
   },
   {
    "body": "<p>For a possibly time-dependent operator <i>A</i>, differentiate ⟨ <i>A</i>⟩<i>=</i>⟨<i>ψ|A|ψ</i>⟩ and use the Schrödinger equation for ket and bra. The result is the Ehrenfest relation. The commutator measures how the observable fails to be conserved by the Hamiltonian, while explicit time dependence supplies a separate contribution.</p><span class=\"fl-display\">\\frac{d\\langle  A\\rangle }{dt}=\\frac i\\hbar \\langle [H,A]\\rangle +\\langle \\frac{\\partial  A}{\\partial t}\\rangle ,\\quad\\frac{d\\langle  x\\rangle }{dt}=\\frac{\\langle  p\\rangle }m,\\quad\\frac{d\\langle  p\\rangle }{dt}=-\\left\\langle \\frac{dV}{dx}\\right\\rangle</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The Schrödinger equation gives <span class=\"fl-inline\">|\\dot\\psi\\rangle=-iH|\\psi\\rangle/\\hbar</span>. Conjugating gives <span class=\"fl-inline\">\\langle\\dot\\psi|=i\\langle\\psi|H/\\hbar</span>. In differentiating the expectation these two contributions have opposite signs.</p><span class=\"fl-display\">\\langle\\dot\\psi|A|\\psi\\rangle+\\langle\\psi|A|\\dot\\psi\\rangle</span><span class=\"fl-display\">=\\frac{i}{\\hbar}\\langle HA-AH\\rangle.</span><p>The remaining term is <span class=\"fl-inline\">\\langle\\partial_t A\\rangle</span>. With <span class=\"fl-inline\">H=p^2/(2m)+V(x)</span> the commutators are <span class=\"fl-inline\">[H,x]=-i\\hbar p/m</span> and <span class=\"fl-inline\">[H,p]=i\\hbar V'(x)</span>. The resulting momentum derivative averages the force over the state. For a linear force it equals the force at the mean position exactly.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Ehrenfest's theorem governs ensemble centroids, not hidden point trajectories. Generally ⟨ <i>V'(x)</i>⟩<i>≠ V'(</i>⟨ <i>x</i>⟩<i>)</i>, so the means close into Newton's equation only for potentials at most quadratic or sufficiently narrow packets. If <i>[H,A]=0</i> and <i>A</i> has no explicit time dependence, its expectation is conserved.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>For a free particle, mean momentum is constant and mean position moves uniformly. For a harmonic oscillator, <i>V'=mω<sup>2</sup>x</i> closes exactly. Check the sign using force <i>F=-V'</i>, and keep the explicit partial derivative separate from state evolution.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Centroid equations do not specify wavepacket spreading or higher moments. Classical behavior requires more than similar first-moment equations, especially in nonlinear potentials.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Ehrenfest's theorem does not say every quantum particle follows Newton's law at every instant. It supplies laws for expectation values under stated closure conditions.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The theorem links quantum dynamics to forces, identifies conserved quantities, tracks wavepacket centers, and tests numerical time evolution.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-20T-13-29.webp\" alt=\"Ehrenfest Flow · Hamiltonian · expectation · commutator · expectation · time change · expectation · x-dot = p/m; p-dot = force · Ehrenfest equations connect operator dynamics to classical-looking averages without hidden trajectories\"></button><figcaption>Hamiltonian commutators drive expectation values and connect centroids to force laws.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A free particle of mass <span class=\"fl-inline\">m</span> is described relative to a marker moving with constant speed <span class=\"fl-inline\">u</span>. Its position observable is <span class=\"fl-inline\">A(t)=x-utI</span>. Find how the measured mean changes and identify which part of the general evolution law describes the moving marker.</p><p>The free Hamiltonian is <span class=\"fl-inline\">p^2/(2m)</span>. The identity commutes with it, and the canonical relation gives <span class=\"fl-inline\">[H,x]=-i\\hbar p/m</span>. The observable also depends explicitly on time.</p><span class=\"fl-display\">\\frac{d\\langle A\\rangle}{dt}=\\frac{i}{\\hbar}\\langle[H,x]\\rangle-u=\\frac{\\langle p\\rangle}{m}-u.</span><p>Choosing <span class=\"fl-inline\">u=\\langle p\\rangle/m</span> makes the measured mean constant. This agreement would be missed by keeping only the commutator term. The free momentum distribution stays fixed, so the same marker speed works at later times.</p>",
    "heading": "Worked example - The motion of a time-dependent measuring origin",
    "kind": "example"
   },
   {
    "body": "<p>If the mean is fixed in the marker frame, must the width there remain fixed too? Consider an initially uncorrelated packet with nonzero momentum variance.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Subtracting <span class=\"fl-inline\">ut</span> shifts every position by the same amount and leaves its variance unchanged at each instant. For initially zero symmetrized position-momentum covariance, free motion gives <span class=\"fl-inline\">(\\Delta x_t)^2=(\\Delta x_0)^2+t^2(\\Delta p)^2/m^2</span>. The packet spreads around its fixed relative mean.</p>"
   },
   {
    "heading": "Self-check - Following a uniformly accelerated packet",
    "kind": "check",
    "body": "<p>A particle in <span class=\"fl-inline\">V(x)=-Fx</span> starts with mean momentum <span class=\"fl-inline\">p_0</span>. Find a marker trajectory <span class=\"fl-inline\">b(t)</span> beginning at zero for which <span class=\"fl-inline\">\\langle x-b(t)\\rangle</span> is constant. Can a constant marker speed work when <span class=\"fl-inline\">F\\ne0</span>?</p>",
    "answer": "<p>The momentum equation integrates to <span class=\"fl-inline\">\\langle p(t)\\rangle=p_0+Ft</span>. The derivative of the relative position mean is <span class=\"fl-inline\">(p_0+Ft)/m-\\dot b</span>. Set it equal to zero and integrate.</p><span class=\"fl-display\">b(t)=\\frac{p_0t}{m}+\\frac{Ft^2}{2m}.</span><p>The marker must accelerate at <span class=\"fl-inline\">F/m</span>. Only in the zero-force limit does one speed suffice.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 13,
  "groups": [
   {
    "body": "<p><b>Problem.</b> In an orthonormal basis a linear operator satisfies <span class=\"fl-inline\">A|1\\rangle=2|1\\rangle-i|2\\rangle</span> and <span class=\"fl-inline\">A|2\\rangle=3|1\\rangle</span>. Construct its matrix and its adjoint. Is it Hermitian?</p><p><b>Solution.</b> The image of the first basis ket gives column one, <span class=\"fl-inline\">(2,-i)^T</span>. The second gives column two, <span class=\"fl-inline\">(3,0)^T</span>. Transpose and complex-conjugate to obtain the adjoint.</p><span class=\"fl-display\">A=\\begin{pmatrix}2&amp;3\\\\-i&amp;0\\end{pmatrix},\\qquad</span><span class=\"fl-display\">A^\\dagger=\\begin{pmatrix}2&amp;i\\\\3&amp;0\\end{pmatrix}.</span><p>The upper-right entry of <span class=\"fl-inline\">A</span> is <span class=\"fl-inline\">3</span>, whereas the conjugate of its lower-left entry is <span class=\"fl-inline\">i</span>. Hence <span class=\"fl-inline\">A^\\dagger\\ne A</span>.</p><p><b>Check.</b> Multiplication by a general column <span class=\"fl-inline\">(a,b)^T</span> gives <span class=\"fl-inline\">(2a+3b,-ia)^T</span>. Setting <span class=\"fl-inline\">(a,b)</span> equal to <span class=\"fl-inline\">(1,0)</span> or <span class=\"fl-inline\">(0,1)</span> recovers the two specified images.</p>",
    "heading": "Worked Example 1 - Columns of an operator matrix",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An energy measurement gives <span class=\"fl-inline\">E_1</span> with probability <span class=\"fl-inline\">1/4</span> and <span class=\"fl-inline\">E_2</span> with probability <span class=\"fl-inline\">3/4</span>. Find the mean and variance and interpret them if <span class=\"fl-inline\">E_1=2\\,\\mathrm{eV}</span> and <span class=\"fl-inline\">E_2=6\\,\\mathrm{eV}</span>.</p><p><b>Solution.</b> Multiply each possible energy by its probability and sum.</p><span class=\"fl-display\">\\bar E=\\tfrac14 E_1+\\tfrac34 E_2.</span><p>Let <span class=\"fl-inline\">d=E_2-E_1</span>. The two departures from the mean are <span class=\"fl-inline\">-3d/4</span> and <span class=\"fl-inline\">d/4</span>. Weight their squares by the same probabilities.</p><span class=\"fl-display\">(\\Delta E)^2=\\tfrac14(3d/4)^2+\\tfrac34(d/4)^2</span><span class=\"fl-display\">=\\frac{3d^2}{16}.</span><p><b>Numerical check.</b> The mean is <span class=\"fl-inline\">5\\,\\mathrm{eV}</span> and the variance is <span class=\"fl-inline\">3\\,\\mathrm{eV^2}</span>. The mean lies between the two energies. Individual runs still return only <span class=\"fl-inline\">2</span> or <span class=\"fl-inline\">6\\,\\mathrm{eV}</span> in this preparation.</p>",
    "heading": "Worked Example 2 - A mean that is not an outcome",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A state has amplitudes <span class=\"fl-inline\">\\sqrt3/2</span> and <span class=\"fl-inline\">1/2</span> in two orthogonal energy eigenstates. Calculate <span class=\"fl-inline\">(\\Delta E)^2</span> from the first two moments and determine whether a changing relative phase affects it.</p><p><b>Solution.</b> Square the magnitudes to get weights <span class=\"fl-inline\">3/4</span> and <span class=\"fl-inline\">1/4</span>. The two moments are</p><span class=\"fl-display\">\\langle H\\rangle=\\frac{3E_1+E_2}{4},\\qquad</span><span class=\"fl-display\">\\langle H^2\\rangle=\\frac{3E_1^2+E_2^2}{4}.</span><p>Subtracting the square of the first from the second gives</p><span class=\"fl-display\">(\\Delta E)^2=\\frac{3(E_2-E_1)^2}{16}.</span><p>Interchanging the weights changes the mean but leaves this variance unchanged. If <span class=\"fl-inline\">E_1=E_2</span>, the whole superposition belongs to one energy eigenspace and has zero spread.</p><p><b>Time check.</b> Each amplitude gains <span class=\"fl-inline\">e^{-iE_jt/\\hbar}</span> in a constant Hamiltonian. The relative phase changes by <span class=\"fl-inline\">-(E_2-E_1)t/\\hbar</span>. Both <span class=\"fl-inline\">H</span> and <span class=\"fl-inline\">H^2</span> are diagonal in this basis, so both moments and the variance remain constant.</p>",
    "heading": "Worked Example 3 - Energy variance of a two-level state",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Estimate the ground energy of a one-dimensional harmonic oscillator using <span class=\"fl-inline\">\\psi_a(x)\\propto e^{-x^2/(2a^2)}</span> with <span class=\"fl-inline\">a&gt;0</span>. Which width minimizes the energy?</p><p><b>Solution.</b> The normalized Gaussian density has <span class=\"fl-inline\">\\langle x^2\\rangle=a^2/2</span> and <span class=\"fl-inline\">\\psi'_a=-x\\psi_a/a^2</span>. Integrating the kinetic term by parts and using <span class=\"fl-inline\">V=m\\omega^2x^2/2</span> gives</p><span class=\"fl-display\">\\langle T\\rangle=\\frac{\\hbar^2}{4ma^2},\\qquad</span><span class=\"fl-display\">\\langle V\\rangle=\\frac{m\\omega^2 a^2}{4}.</span><p>Strong localization is costly in kinetic energy and large widths are costly in potential energy. Differentiate their sum.</p><span class=\"fl-display\">\\frac{dE}{da}=-\\frac{\\hbar^2}{2ma^3}+\\frac{m\\omega^2a}{2}.</span><p>The positive stationary width satisfies <span class=\"fl-inline\">a^2=\\hbar/(m\\omega)</span>. Each term then contributes <span class=\"fl-inline\">\\hbar\\omega/4</span>, giving <span class=\"fl-inline\">E_{\\min}=\\hbar\\omega/2</span>.</p><p><b>Check.</b> A normalized trial function gives an upper bound on the ground energy. Here substituting the optimized Gaussian into the Schrödinger equation cancels the <span class=\"fl-inline\">x^2</span> terms and leaves that exact eigenvalue. The nodeless Gaussian is the oscillator ground state.</p>",
    "heading": "Worked Example 4 - A Gaussian variational scale",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A normalized position density <span class=\"fl-inline\">\\rho(x)</span> is even about zero and has finite second moment. Determine its centroid and width. How do both change when the packet shifts to the right by <span class=\"fl-inline\">a</span>?</p><p><b>Solution.</b> The integrand <span class=\"fl-inline\">x\\rho(x)</span> is odd, so opposite positions give canceling contributions and <span class=\"fl-inline\">\\langle x\\rangle=0</span>. In contrast <span class=\"fl-inline\">x^2\\rho(x)</span> is even and nonnegative. Thus</p><span class=\"fl-display\">\\Delta x=\\sqrt{\\langle x^2\\rangle}</span><p>can be large even though the center is zero.</p><p><b>Translation check.</b> With <span class=\"fl-inline\">\\rho_a(x)=\\rho(x-a)</span>, let <span class=\"fl-inline\">u=x-a</span>. The new mean is <span class=\"fl-inline\">a</span> and the second moment becomes</p><span class=\"fl-display\">\\langle x^2\\rangle_a=\\langle(u+a)^2\\rangle</span><span class=\"fl-display\">=\\langle u^2\\rangle+a^2.</span><p>The cross term vanishes by the original symmetry. Subtracting the squared new mean removes <span class=\"fl-inline\">a^2</span>, leaving the original variance.</p>",
    "heading": "Worked Example 5 - Mean and width of a symmetric packet",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Apply <span class=\"fl-inline\">\\hat p=-i\\hbar\\,d/dx</span> to the two plane waves <span class=\"fl-inline\">e^{ikx}</span> and <span class=\"fl-inline\">e^{-ikx}</span> with <span class=\"fl-inline\">k&gt;0</span>. Relate the signs to active translation along <span class=\"fl-inline\">x</span>.</p><p><b>Solution.</b> Differentiation multiplies the first wave by <span class=\"fl-inline\">ik</span> and the second by <span class=\"fl-inline\">-ik</span>. Therefore</p><span class=\"fl-display\">\\hat p e^{ikx}=+\\hbar k e^{ikx},\\qquad</span><span class=\"fl-display\">\\hat p e^{-ikx}=-\\hbar k e^{-ikx}.</span><p>The densities are alike but the momentum eigenvalues are opposite. On the whole line these are idealized momentum states.</p><p><b>Translation check.</b> A shift to the right by <span class=\"fl-inline\">a</span> replaces <span class=\"fl-inline\">x</span> by <span class=\"fl-inline\">x-a</span>. The first plane wave gains <span class=\"fl-inline\">e^{-ika}</span> and the second gains <span class=\"fl-inline\">e^{ika}</span>, exactly the two factors obtained from <span class=\"fl-inline\">T(a)=e^{-ia\\hat p/\\hbar}</span>.</p>",
    "heading": "Worked Example 6 - Momentum of a plane wave",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Evaluate <span class=\"fl-inline\">[x,p]\\psi</span> on a smooth test function using <span class=\"fl-inline\">p=-i\\hbar\\,d/dx</span>. Then find <span class=\"fl-inline\">[x,p^2]</span>.</p><p><b>Solution.</b> In <span class=\"fl-inline\">xp</span> the derivative acts before multiplication. In <span class=\"fl-inline\">px</span> it acts on the entire product, producing one extra term.</p><span class=\"fl-display\">xp\\psi=-i\\hbar x\\psi',\\qquad</span><span class=\"fl-display\">px\\psi=-i\\hbar(\\psi+x\\psi').</span><p>Subtracting gives <span class=\"fl-inline\">(xp-px)\\psi=i\\hbar\\psi</span>, so <span class=\"fl-inline\">[x,p]=i\\hbar I</span> on a suitable common domain.</p><p><b>Second power.</b> Insert and subtract <span class=\"fl-inline\">pxp</span> to separate the two commutators.</p><span class=\"fl-display\">[x,p^2]=[x,p]p+p[x,p]=2i\\hbar p.</span><p>Directly differentiating <span class=\"fl-inline\">x\\psi</span> twice gives <span class=\"fl-inline\">2\\psi'+x\\psi''</span>, confirming the factor of two.</p>",
    "heading": "Worked Example 7 - Canonical commutator by direct action",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> On <span class=\"fl-inline\">[0,L]</span> determine when <span class=\"fl-inline\">p=-i\\hbar\\,d/dx</span> gives a real expectation value. Compare periodic wave functions with states that vanish at two hard walls.</p><p><b>Solution.</b> Integrate the derivative by parts for sufficiently smooth <span class=\"fl-inline\">\\phi,\\psi</span> in the chosen domain.</p><span class=\"fl-display\">\\langle\\phi|p\\psi\\rangle-\\langle p\\phi|\\psi\\rangle</span><span class=\"fl-display\">=-i\\hbar[\\phi^*(x)\\psi(x)]_0^L.</span><p>When the boundary form vanishes for all pairs, the operator is symmetric there. Taking <span class=\"fl-inline\">\\phi=\\psi</span> then equates the expectation to its complex conjugate, making it real.</p><p><b>Domain check.</b> Periodic endpoint values cancel in the bracket. Dirichlet conditions at both walls also make it zero. The latter is enough for symmetry, but requiring both values to vanish restricts the first derivative more than its adjoint. The hard-wall momentum on that domain is not self-adjoint. The second derivative defining the hard-wall kinetic energy has its own self-adjoint domain.</p>",
    "heading": "Worked Example 8 - Hermiticity needs boundaries",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Apply <span class=\"fl-inline\">L_z=-i\\hbar\\partial_\\phi</span> to <span class=\"fl-inline\">e^{im\\phi}</span>. Why must <span class=\"fl-inline\">m</span> be an integer for an ordinary scalar orbital wave function? Does the argument forbid spin-<span class=\"fl-inline\">1/2</span>?</p><p><b>Solution.</b> The phase derivative gives</p><span class=\"fl-display\">L_z e^{im\\phi}=m\\hbar e^{im\\phi}.</span><p>At fixed radius and polar angle, <span class=\"fl-inline\">\\phi</span> and <span class=\"fl-inline\">\\phi+2\\pi</span> describe the same position. A single-valued scalar orbital requires <span class=\"fl-inline\">e^{2\\pi im}=1</span>, so <span class=\"fl-inline\">m</span> must be an integer. One extra phase winding increases the projection by <span class=\"fl-inline\">\\hbar</span>.</p><p><b>Spin check.</b> Spin acts on internal components through a spin matrix. Its generator is independent of the orbital derivative on spatial coordinates. A spinor can acquire a minus sign under a physical <span class=\"fl-inline\">2\\pi</span> rotation while its orbital dependence is single-valued. The integer condition just derived constrains orbital <span class=\"fl-inline\">L_z</span>.</p>",
    "heading": "Worked Example 9 - Rotation generator about z",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the motion of the position centroid for <span class=\"fl-inline\">V=m\\omega^2x^2/2</span>. What prevents the same argument from closing on the mean position for <span class=\"fl-inline\">V=\\lambda x^4</span>?</p><p><b>Solution.</b> Write <span class=\"fl-inline\">X=\\langle x\\rangle</span> and <span class=\"fl-inline\">P=\\langle p\\rangle</span>. The first-moment equations are <span class=\"fl-inline\">\\dot X=P/m</span> and <span class=\"fl-inline\">\\dot P=-\\langle V'(x)\\rangle</span>. For the oscillator the force is linear, so <span class=\"fl-inline\">\\langle V'(x)\\rangle=m\\omega^2X</span>. Hence</p><span class=\"fl-display\">\\ddot X=-\\omega^2X,</span><span class=\"fl-display\">X(t)=X(0)\\cos\\omega t+\\frac{P(0)}{m\\omega}\\sin\\omega t.</span><p>This equation holds for broad packets as well as narrow ones when the required moments exist.</p><p><b>Quartic check.</b> The force is now <span class=\"fl-inline\">-4\\lambda x^3</span>. Put <span class=\"fl-inline\">\\xi=x-X</span>, so <span class=\"fl-inline\">\\langle\\xi\\rangle=0</span>. Expanding the cube gives</p><span class=\"fl-display\">\\langle x^3\\rangle=X^3+3X(\\Delta x)^2+\\langle\\xi^3\\rangle.</span><p>The centroid acceleration depends on the width and third central moment. Knowing <span class=\"fl-inline\">X</span> and <span class=\"fl-inline\">P</span> alone is insufficient in general.</p>",
    "heading": "Worked Example 10 - Ehrenfest motion in a harmonic potential",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An operator <span class=\"fl-inline\">A</span> has no explicit time dependence and commutes with <span class=\"fl-inline\">H</span>. Determine the rate of change of its expectation. Does a constant expectation in one state prove that the operators commute?</p><p><b>Solution.</b> Differentiate both the bra and ket using the Schrödinger equation, including a possible explicit change of the operator.</p><span class=\"fl-display\">\\frac{d\\langle A\\rangle}{dt}</span><span class=\"fl-display\">=\\frac{i}{\\hbar}\\langle[H,A]\\rangle+\\left\\langle\\frac{\\partial A}{\\partial t}\\right\\rangle.</span><p>Under the stated assumptions both contributions vanish in every state, including coherent superpositions.</p><p><b>Converse check.</b> Choose <span class=\"fl-inline\">H=E_0\\sigma_z</span> with <span class=\"fl-inline\">E_0\\ne0</span> and <span class=\"fl-inline\">A=\\sigma_x</span>. The commutator is <span class=\"fl-inline\">2iE_0\\sigma_y</span>, which is nonzero. Yet an initial <span class=\"fl-inline\">|+z\\rangle</span> only acquires a phase, so <span class=\"fl-inline\">\\langle\\sigma_x\\rangle=0</span> at all times. One preparation cannot establish an operator identity.</p>",
    "heading": "Worked Example 11 - A conserved expectation",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Which information fixes the matrix of an operator in an orthonormal basis?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Choose the ordered basis and expand the image of each basis ket in that same basis. Those expansion coefficients are the matrix columns. A different basis can change every entry while representing the same linear map.</p>"
   },
   {
    "body": "<p><b>Question.</b> Can the expectation of an energy measurement be absent from its list of possible outcomes?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. Equal probabilities for <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">2\\,\\mathrm{eV}</span> give a mean of <span class=\"fl-inline\">1\\,\\mathrm{eV}</span>. The mean describes a repeated measurement on identically prepared systems. Neither individual outcome in this example equals the mean.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is the variational result an upper bound?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Expand a normalized trial state in exact energy eigenstates. The mean energy is <span class=\"fl-inline\">\\sum_n p_nE_n</span> with nonnegative weights summing to one. Since each energy is at least <span class=\"fl-inline\">E_{\\rm ground}</span>, the average cannot be smaller. Equality requires all weight in the ground eigenspace.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does momentum differentiate?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Expand a rightward translation as <span class=\"fl-inline\">\\psi(x-a)\\simeq\\psi(x)-a\\psi'(x)</span>. The operator form is <span class=\"fl-inline\">T(a)\\simeq I-ia p/\\hbar</span>. Equating the first-order terms identifies <span class=\"fl-inline\">p\\psi=-i\\hbar\\psi'</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Which term is missed if <span class=\"fl-inline\">px</span> is treated as identical to <span class=\"fl-inline\">xp</span> on a wave function?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In <span class=\"fl-inline\">px\\psi</span>, momentum differentiates <span class=\"fl-inline\">x</span> as well as <span class=\"fl-inline\">\\psi</span>. The product rule gives the extra term <span class=\"fl-inline\">-i\\hbar\\psi</span>. Subtracting <span class=\"fl-inline\">px</span> from <span class=\"fl-inline\">xp</span> leaves <span class=\"fl-inline\">+i\\hbar\\psi</span> even though the two terms containing <span class=\"fl-inline\">x\\psi'</span> cancel.</p>"
   },
   {
    "body": "<p><b>Question.</b> What operator conditions guarantee that an expectation is constant for every state?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A sufficient pair of conditions is <span class=\"fl-inline\">\\partial A/\\partial t=0</span> and <span class=\"fl-inline\">[H,A]=0</span>. They remove the explicit and dynamical contributions to <span class=\"fl-inline\">d\\langle A\\rangle/dt</span>. A stationary value for one particular preparation can occur under weaker conditions.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does the Ehrenfest equation for the mean position determine a single particle's trajectory?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. It relates ensemble averages of position, momentum and force. Two wave packets with the same centroid can have different spreads or multiple separated peaks. Even a centroid that follows the classical oscillator equation does not specify individual position measurements.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 24,
  "groups": [
   {
    "body": "<p>An operator is not tied to one matrix. Hermitian operators describe observables, while unitary operators describe reversible transformations. An expectation is not necessarily an outcome. The variational quotient requires a valid domain and bounds the ground energy from above. Position multiplication and momentum differentiation cannot be reordered freely. A derivative acts on its full operand, and Hermiticity depends on boundary conditions. Orbital angular momentum is distinct from spin. A vanishing commutator is a conservation statement only when explicit time dependence is also absent. Ehrenfest equations govern ensemble averages, not hidden Newtonian trajectories.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>A linear operator maps kets and acquires matrices or kernels only in chosen bases. Hermitian operators have the structure required of observables. Expanding in energy eigenstates gives ⟨ <i>H</i>⟩<i>=Σ p<sub>n</sub>E<sub>n</sub></i>, while coordinate representation gives a spatial energy functional and the variational upper bound. Position multiplies; momentum differentiates because it generates translations, producing <i>[x,p]=i</i>ℏ. Orbital angular momentum generates rotations and satisfies noncommuting component algebra. Differentiating an expectation under Schrödinger evolution yields <i>d</i>⟨ <i>A</i>⟩<i>/dt=(i/</i>ℏ<i>)</i>⟨<i>[H,A]</i>⟩<i>+</i>⟨<i>∂ A/∂ t</i>⟩. Position and momentum means then resemble classical mechanics, with exact closure only under appropriate potentials or narrow-state approximations.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\phi _i=\\sum_j A_{ij}\\psi _j,\\quad A_{ij}=\\langle  i|A|j\\rangle ,\\quad(A^\\dagger )_{ij}=A_{ji}^*</span>",
    "heading": "20-1 Operations and operators"
   },
   {
    "body": "<span class=\"fl-display\">\\langle  H\\rangle =\\frac{\\langle \\psi |H|\\psi \\rangle }{\\langle \\psi |\\psi \\rangle }=\\sum_n p_n E_n,\\quad p_n=\\frac{|C_n|^2}{\\sum_j|C_j|^2}</span>",
    "heading": "20-2 Average energies"
   },
   {
    "body": "<span class=\"fl-display\">\\langle  E\\rangle =\\frac{\\int\\psi ^*[-\\frac{\\hbar ^2}{2m}\\nabla ^2+V]\\psi \\,d^3r}{\\int|\\psi |^2 d^3r},\\quad\\langle  T\\rangle =\\frac{\\hbar ^2}{2m}\\frac{\\int|\\nabla \\psi |^2 d^3r}{\\int|\\psi |^2d^3r}</span>",
    "heading": "20-3 The average energy of an atom"
   },
   {
    "body": "<span class=\"fl-display\">\\langle  x\\rangle =\\frac{\\int x|\\psi (x)|^2dx}{\\int|\\psi (x)|^2dx},\\quad(\\Delta x)^2=\\langle  x^2\\rangle -\\langle  x\\rangle ^2</span>",
    "heading": "20-4 The position operator"
   },
   {
    "body": "<span class=\"fl-display\">(\\hat p_x\\psi )(x)=-i\\hbar \\frac{d\\psi }{dx},\\quad\\langle  p_x\\rangle =\\frac{\\int\\psi ^*(-i\\hbar \\partial _x)\\psi \\,dx}{\\int|\\psi |^2dx},\\quad[\\hat x,\\hat p_x]=i\\hbar</span>",
    "heading": "20-5 The momentum operator"
   },
   {
    "body": "<span class=\"fl-display\">\\hat{\\mathbf L}=\\hat{\\mathbf r}\\times\\hat{\\mathbf p},\\quad[L_x,L_y]=i\\hbar  L_z,\\quad L^2|l,m\\rangle =l(l+1)\\hbar ^2|l,m\\rangle</span>",
    "heading": "20-6 Angular momentum"
   },
   {
    "body": "<span class=\"fl-display\">\\frac{d\\langle  A\\rangle }{dt}=\\frac i\\hbar \\langle [H,A]\\rangle +\\langle \\frac{\\partial  A}{\\partial t}\\rangle ,\\quad\\frac{d\\langle  x\\rangle }{dt}=\\frac{\\langle  p\\rangle }m,\\quad\\frac{d\\langle  p\\rangle }{dt}=-\\left\\langle \\frac{dV}{dx}\\right\\rangle</span>",
    "heading": "20-7 The change of averages with time"
   },
   {
    "body": "<ul><li><b>Linear operator.</b> Map preserving superposition.</li><li><b>Representation.</b> Components of an abstract object in a chosen basis.</li><li><b>Matrix element.</b> Amplitude ⟨ <i>i|A|j</i>⟩ connecting basis states.</li><li><b>Adjoint.</b> Bra-ket reversed, complex-conjugated operator.</li><li><b>Hermitian operator.</b> Operator equal to its adjoint on the stated domain.</li><li><b>Expectation value.</b> Ensemble mean predicted for repeated preparations.</li><li><b>Variance.</b> Mean squared deviation from an expectation.</li><li><b>Rayleigh quotient.</b> Normalized quadratic form for an operator.</li><li><b>Variational principle.</b> Ground-energy upper bound from trial states.</li><li><b>Position operator.</b> Coordinate multiplication in position representation.</li><li><b>Momentum operator.</b> Translation generator <i>-i</i>ℏ ∇.</li><li><b>Commutator.</b> Ordered difference <i>AB-BA</i>.</li><li><b>Generator.</b> Operator producing an infinitesimal continuous transformation.</li><li><b>Orbital angular momentum.</b> Rotation generator <b><i>r</i></b> <i>×</i> <b><i>p</i></b>.</li><li><b>Operator domain.</b> States on which an operator and boundary conditions are defined.</li><li><b>Ehrenfest theorem.</b> Equation governing time derivatives of expectations.</li><li><b>Conserved observable.</b> Time-independent operator commuting with the Hamiltonian.</li><li><b>Centroid.</b> Expectation of position or momentum.</li><li><b>Kernel.</b> Continuous-basis matrix element.</li><li><b>Completeness.</b> Resolution of identity by a full basis.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
