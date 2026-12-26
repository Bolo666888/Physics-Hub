Feynman.add('3-15', 'lessons', [
 {
  "id": "1",
  "title": "Spin waves",
  "page": 3,
  "groups": [
   {
    "body": "<p>How can a single local spin reversal move through a ferromagnet even though the microscopic Hamiltonian only exchanges neighboring spins?</p>"
   },
   {
    "body": "<p>Use a periodic chain of spin-one-half sites with nearest-neighbor isotropic exchange. The fully aligned ferromagnet defines the zero of excitation energy. In the one-reversal sector, only two exchange bonds adjacent to the reversed spin act nontrivially, so the many-body Hamiltonian becomes a discrete hopping operator on the label <i>n</i>.</p><span class=\"fl-display\">H|x_n\\rangle =-A(|x_{n+1}\\rangle +|x_{n-1}\\rangle -2|x_n\\rangle ),\\quad E(k)=2A[1-\\cos (kb)]</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>From exchange to hopping.</b> For a pair of spin-half sites, <span class=\"fl-inline\">\\boldsymbol\\sigma_i\\cdot\\boldsymbol\\sigma_j=2P_{ij}-I</span>, where <span class=\"fl-inline\">P_{ij}</span> interchanges their spin states. Subtract the aligned energy and choose <span class=\"fl-inline\">A&gt;0</span>. The exchange operator becomes</p><span class=\"fl-display\">H=A\\sum_n(I-P_{n,n+1}).</span><p>On a state <span class=\"fl-inline\">|x_n\\rangle</span> with one reversed spin, every distant exchange leaves the ket unchanged. Each of the two touching bonds contributes <span class=\"fl-inline\">A|x_n\\rangle</span> and a neighboring ket with coefficient <span class=\"fl-inline\">-A</span>.</p><p><b>Fourier modes.</b> Put <span class=\"fl-inline\">x_n=nb</span>. On a ring of <span class=\"fl-inline\">N</span> sites the normalized wave is</p><span class=\"fl-display\">|k\\rangle=\\frac1{\\sqrt N}\\sum_n e^{ikx_n}|x_n\\rangle,</span><p>with <span class=\"fl-inline\">e^{ikNb}=1</span>. Shifting the summation index in the two hopping terms brings out opposite phases. The eigenvalue is</p><span class=\"fl-display\">E(k)=A(2-e^{ikb}-e^{-ikb})</span><span class=\"fl-display\">=2A[1-\\cos(kb)].</span><p><b>Mass and motion.</b> For <span class=\"fl-inline\">|kb|\\ll1</span> the two constant terms cancel, leaving <span class=\"fl-inline\">E\\simeq Ab^2k^2</span>. Comparing with <span class=\"fl-inline\">\\hbar^2k^2/(2m^*)</span> gives <span class=\"fl-inline\">m^*=\\hbar^2/(2Ab^2)</span>. For a narrow packet the exact group velocity is</p><span class=\"fl-display\">v_g=\\frac{1}{\\hbar}\\frac{dE}{dk}=\\frac{2Ab}{\\hbar}\\sin(kb).</span><p>The maximum speed occurs halfway from the center to the edge of the zone.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The magnon is a delocalized collective excitation, not a tiny bead occupying a particular bond. A localized reversal is a superposition of all crystal momenta and therefore spreads. The quadratic low-<i>k</i> dispersion predicts slow, particle-like long-wavelength modes, while the full cosine reveals the lattice and its finite Brillouin zone.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>At <i>k=0</i>, every amplitude is equal and the energy is zero, as required by rotational degeneracy of the aligned ferromagnet. The band is periodic under <i>k maps to k+2π/b</i>, and its width is <i>4A</i>. Expanding the cosine checks the effective mass and units.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The result assumes a one-dimensional, isotropic, nearest-neighbor, perfectly periodic ferromagnet and exactly one reversed spin. Anisotropy, longer-range exchange, defects, boundaries, or high magnon density alter the dispersion.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A spin wave is not the classical trajectory of the original reversed spin. Exchange makes the location label propagate coherently, and measuring one site destroys that momentum eigenstate.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Infer <i>A</i> from a measured long-wavelength curvature, predict a group velocity <i>v<sub>g</sub>=(2Ab/</i>ℏ<i>)sin kb</i>, and identify where continuum reasoning fails near the zone edge.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-15T-05-12.webp\" alt=\"Spin Wave Chain · a slowly varying phase pattern makes one overturned spin propagate as a magnon\"></button><figcaption>A localized spin reversal and its two exchange-mediated hopping alternatives on a periodic chain.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A localized group of spin waves has wave numbers narrowly distributed around <span class=\"fl-inline\">k_0b=\\pi/3</span>. Take the exchange scale <span class=\"fl-inline\">A=10</span> meV and lattice spacing <span class=\"fl-inline\">b=0.30</span> nm. Estimate the time for its center to travel one micrometer in an ideal uniform chain.</p><p>The wave packet moves with the derivative of angular frequency, so differentiate <span class=\"fl-inline\">E(k)=2A[1-\\cos(kb)]</span> before inserting the central wave number.</p><span class=\"fl-display\">v_g=\\frac{2Ab}{\\hbar}\\sin(k_0b)=\\frac{\\sqrt3 Ab}{\\hbar}.</span><p>Using <span class=\"fl-inline\">\\hbar\\simeq0.658\\,\\mathrm{meV\\,ps}</span> gives <span class=\"fl-inline\">v_g\\simeq7.90</span> nm/ps. The transit time is <span class=\"fl-inline\">1000/7.90\\simeq127</span> ps. The excitation travels along the chain even though the atoms remain near their own sites.</p>",
    "heading": "Worked example - Timing a spin-wave pulse along a chain",
    "kind": "example"
   },
   {
    "body": "<p>Change the packet center to <span class=\"fl-inline\">k_0b=2\\pi/3</span>. Do the energy and group speed change by the same factor?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The sine is the same, so the group speed and transit time are unchanged. The cosine changes sign. The excitation energy increases from <span class=\"fl-inline\">A</span> to <span class=\"fl-inline\">3A</span>. Motion is governed by the slope of the band, which can agree at points with different energies.</p>"
   },
   {
    "heading": "Self-check - Inferring exchange from speed",
    "kind": "check",
    "body": "<p>Two chains have the same spacing. At the same small nonzero wave number the group speed in chain B is three times that in chain A. In this exchange model how do the effective masses and bandwidths compare?</p>",
    "answer": "<p>At fixed spacing and wave number, the two chains share the factor <span class=\"fl-inline\">2b|\\sin(kb)|/\\hbar</span> in their group speeds. For positive exchange strengths the speed ratio therefore fixes <span class=\"fl-inline\">A_B/A_A=3</span>.</p><span class=\"fl-display\">\\frac{m_B^*}{m_A^*}=\\frac{A_A}{A_B}=\\frac13,\\qquad \\frac{W_B}{W_A}=\\frac{4A_B}{4A_A}=3.</span><p>The stronger exchange makes the band wider and its minimum more sharply curved, giving the smaller effective mass.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Two spin waves",
  "page": 5,
  "groups": [
   {
    "body": "<p>When can two spin deviations be treated as independent magnons, and what unmistakable feature reveals their residual interaction?</p>"
   },
   {
    "body": "<p>Label configurations by <i>|x<sub>m</sub>,x<sub>n</sub></i>⟩ with <i>m&lt;n</i>. For nonadjacent reversals, exchange acts around each location independently. In the ordered region the two plane-wave assignments therefore need independent coefficients <i>A<sub>12</sub></i> and <i>A<sub>21</sub></i>; Bose symmetry relates the continuation into the exchanged region but does not force those scattering coefficients to be equal. When <i>n=m+1</i>, the shared down-down bond removes two hopping routes and supplies a contact equation.</p><span class=\"fl-display\">a_{mn}=A_{12}e^{i(k_1x_m+k_2x_n)}+A_{21}e^{i(k_2x_m+k_1x_n)},\\quad E=E(k_1)+E(k_2),\\quad\\frac{A_{21}}{A_{12}}=-\\frac{1+z_1z_2-2z_2}{1+z_1z_2-2z_1},\\quad z_r=e^{ik_r b}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Separated sites.</b> When <span class=\"fl-inline\">n&gt;m+1</span> each reversal has two active bonds. Collect the four neighboring configurations in the equation for <span class=\"fl-inline\">a_{mn}</span>,</p><span class=\"fl-display\">(E-4A)a_{mn}=-A(a_{m-1,n}+a_{m+1,n})</span><span class=\"fl-display\">\\qquad{}-A(a_{m,n-1}+a_{m,n+1}).</span><p>For <span class=\"fl-inline\">z_r=e^{ik_rb}</span> a product <span class=\"fl-inline\">z_1^mz_2^n</span> gives <span class=\"fl-inline\">E=4A-A(z_1+z_1^{-1}+z_2+z_2^{-1})</span>. Swapping the momenta gives the same sum <span class=\"fl-inline\">E(k_1)+E(k_2)</span>.</p><p><b>Contact.</b> For <span class=\"fl-inline\">n=m+1</span> the shared bond links equal spins and makes no contribution. Only two moves remain,</p><span class=\"fl-display\">(E-2A)a_{m,m+1}</span><span class=\"fl-display\">=-A(a_{m-1,m+1}+a_{m,m+2}).</span><p>Insert both traveling products and divide by the common factor <span class=\"fl-inline\">(z_1z_2)^m</span>. With <span class=\"fl-inline\">D_j=1+z_1z_2-2z_j</span> the resulting equation is</p><span class=\"fl-display\">D_2 A_{12}+D_1 A_{21}=0.</span><p>Thus <span class=\"fl-inline\">A_{21}/A_{12}=-D_2/D_1</span> when <span class=\"fl-inline\">D_1\\ne0</span>. For real wave numbers the two <span class=\"fl-inline\">D</span> factors differ only by phase. Contact changes how the assignments interfere without changing the incoming energy.</p><p><b>Bound pairs.</b> At fixed total momentum the relative separation can instead have an exponentially decaying amplitude. Opposite imaginary parts of <span class=\"fl-inline\">k_1,k_2</span> keep their sum real. Only a combination that satisfies the contact equation and decays at large separation represents a bound pair.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Independence holds in the separated configuration-space region, not at its boundary. The hard-core fact that a spin-one-half site cannot be flipped twice and the changed adjacent-bond count create residual interaction. At low density, contact is sampled rarely and the independent-magnon approximation becomes accurate, while phase shifts or bound branches retain information about the exact interaction.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Continue the ordered-region wavefunction into the exchanged region and verify Bose symmetry without setting <i>A<sub>12</sub>=A<sub>21</sub></i> by assumption. Substitute into both the separated and adjacent equations. For real momenta, check that the contact ratio has unit magnitude and hence conserves probability flux. Count probability over <i>m&lt;n</i> only, or compensate if both orderings are used.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The two-magnon description neglects damping, magnon creation and annihilation, and coupling to phonons. At larger densities, contact effects and collective correlations invalidate a dilute independent gas.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Symmetric does not mean the two momenta label distinguishable magnons. They label a symmetrized state; asking which magnon has <i>k<sub>1</sub></i> has no physical answer.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Use two-pulse spin dynamics or neutron spectra to look for phase shifts, continua, or bound features that differ from a simple sum of two dispersions.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-15T-06-18.webp\" alt=\"Two Magnon Configuration · separated · adjacent · two magnons are nearly independent except when their overturned spins become neighbors\"></button><figcaption>The separated two-magnon region and the special adjacency boundary where contact corrections enter.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Choose <span class=\"fl-inline\">k_1b=\\pi/2</span> and <span class=\"fl-inline\">k_2b=-\\pi/2</span> for two spin deviations on a long chain. Their one-wave energies add to <span class=\"fl-inline\">4A</span>. Does the contact condition also permit equal coefficients for the two plane-wave assignments in the ordered region?</p><p>Insert <span class=\"fl-inline\">z_1=i</span>, <span class=\"fl-inline\">z_2=-i</span> and <span class=\"fl-inline\">z_1z_2=1</span> into the contact relation.</p><span class=\"fl-display\">\\frac{A_{21}}{A_{12}}=-\\frac{2+2i}{2-2i}=-i.</span><p>The coefficients have equal magnitudes but differ by a quarter turn in phase. The relative phase changes how the two waves interfere at a specified separation. Additive energy away from contact therefore does not imply that the two excitations propagate independently through an encounter.</p>",
    "heading": "Worked example - Detecting interaction in the phase of two spin waves",
    "kind": "example"
   },
   {
    "body": "<p>Keep <span class=\"fl-inline\">z_1=i</span> and put the other wave at <span class=\"fl-inline\">k_2=0</span>. What ratio follows, and what does the zero wave number mean for the energy?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>With <span class=\"fl-inline\">z_2=1</span> the ratio is <span class=\"fl-inline\">-(i-1)/(1-i)=1</span>. The uniform reversal amplitude carries zero excitation energy in this isotropic model. Adding that uniform mode leaves the total energy at the first wave's value <span class=\"fl-inline\">2A</span>.</p>"
   },
   {
    "heading": "Self-check - A decaying separation",
    "kind": "check",
    "body": "<p>A two-spin state has amplitude proportional to <span class=\"fl-inline\">(1/2)^{d-1}</span> for integer separation <span class=\"fl-inline\">d\\ge1</span> on a long chain. Once normalized over separation, what fraction of measurements finds the spins adjacent?</p>",
    "answer": "<p>An extra site of separation halves the amplitude, so the next probability weight is a quarter as large. Use the long-chain limit to sum the weights.</p><span class=\"fl-display\">\\sum_{d=1}^\\infty\\left(\\frac14\\right)^{d-1}=\\frac{1}{1-1/4}=\\frac43.</span><p>The adjacent pair has weight one. After normalization <span class=\"fl-inline\">P(d=1)=1/(4/3)=3/4</span>. The remaining quarter includes all separations of two or more sites.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Independent particles",
  "page": 6,
  "groups": [
   {
    "body": "<p>What does an independent-particle description really assert, and how do identical-particle statistics survive the approximation?</p>"
   },
   {
    "body": "<p>Approximate the many-body Hamiltonian by a sum <i>H ≈ Σ<sub>i</sub> h(i)</i>. One-particle orbitals diagonalize <i>h</i>, but the total state must still occupy the correct symmetric or antisymmetric sector. Bosons permit repeated occupation of one orbital; fermions require antisymmetry and obey exclusion.</p><span class=\"fl-display\">H\\simeq\\sum_i h(i),\\quad E_{\\{n_\\alpha \\}}=\\sum_\\alpha  n_\\alpha \\varepsilon_\\alpha</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Add the orbital energies.</b> For orthonormal eigenstates <span class=\"fl-inline\">h|\\alpha\\rangle=\\epsilon_\\alpha|\\alpha\\rangle</span>, the sum <span class=\"fl-inline\">h(1)+h(2)</span> gives the product <span class=\"fl-inline\">|\\alpha\\beta\\rangle</span> energy <span class=\"fl-inline\">\\epsilon_\\alpha+\\epsilon_\\beta</span>. Interchanging the labels leaves that energy unchanged.</p><p><b>Enforce the exchange rule.</b> For distinct orbitals a normalized state of either exchange parity is</p><span class=\"fl-display\">|\\Psi_\\pm\\rangle=\\frac{|\\alpha\\beta\\rangle\\pm|\\beta\\alpha\\rangle}{\\sqrt2}.</span><p>The plus state is symmetric and the minus state antisymmetric. With more particles, sum over all permutations, using equal signs for bosons and the sign of the permutation for fermions.</p><p>If the two complete fermion labels coincide, the difference vanishes. Two electrons sharing one spatial orbital can still occupy distinct spin orbitals. The symmetric spatial product must be multiplied by the antisymmetric spin singlet. The additive energy assumption and this exchange rule answer different questions.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The approximation converts an exponential many-body problem into orbital energies and occupation numbers. Its success rests on choosing an effective <i>h</i> that already captures much of the average interaction. Residual interactions then appear as corrections, scattering, correlation energy, or collective modes.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Exchange two particle labels and check the total state gains the required sign. Count occupations rather than named particles. For fermions, verify no complete spin-orbital is doubly occupied. Confirm that a constant added to every one-particle level changes total absolute energy but not fixed-particle-number transition differences.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Strong entanglement, nearly degenerate configurations, short-range correlations, or rapidly changing particle number can make one orbital configuration inadequate. The approximation is a starting representation, not a universal ontology.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Independent particles are not distinguishable particles. Permutation symmetry remains exact even when the interaction term is approximated away.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Construct ground configurations and low excitations for bosons or fermions, then use discrepancies with spectra to diagnose which residual interaction matters.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-15T-08-19.webp\" alt=\"Boson Fermion Symmetry · symmetric amplitude · bosons: plus on exchange · antisymmetric amplitude · fermions: minus on exchange · swap particle labels · independent-particle orbitals still require the correct exchange symmetry\"></button><figcaption>Symmetrized boson and antisymmetrized fermion two-orbital states, with the exclusion case highlighted.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Two distinct orbitals can each contain zero or one spin-polarized fermion. A measured system has ground energies <span class=\"fl-inline\">E_{00}=0</span>, <span class=\"fl-inline\">E_{10}=2</span>, <span class=\"fl-inline\">E_{01}=5</span> and <span class=\"fl-inline\">E_{11}=8</span> meV for those occupations. Can fixed independent orbital energies fit all four measurements?</p><p>The separate additions determine the orbital energies uniquely as 2 and 5 meV. The model would then predict 7 meV for double occupation of the pair. A useful comparison that also cancels any common background energy is</p><span class=\"fl-display\">U=E_{11}-E_{10}-E_{01}+E_{00}=1\\,\\mathrm{meV}.</span><p>Adding the second fermion costs an extra 1 meV when the other orbital is occupied. A term <span class=\"fl-inline\">Un_1n_2</span> accounts for this residual in the two-orbital model. The measurement alone does not determine its microscopic origin.</p>",
    "heading": "Worked example - Testing an independent-particle spectrum with four measurements",
    "kind": "example"
   },
   {
    "body": "<p>If each recorded energy included a common 30 meV offset, what would the inferred orbital addition energies and interaction term become?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The first two addition energies are differences relative to <span class=\"fl-inline\">E_{00}</span>, so they remain 2 and 5 meV. The signs in <span class=\"fl-inline\">U</span> sum to zero and cancel the offset. The extra 1 meV is independent of the energy origin.</p>"
   },
   {
    "heading": "Self-check - Counting two-electron states",
    "kind": "check",
    "body": "<p>Two spatial orbitals <span class=\"fl-inline\">a,b</span> each admit both spin directions. How many independent two-electron occupation patterns exist, and how many have both electrons in one spatial orbital?</p>",
    "answer": "<p>There are four spin orbitals. Choosing a different spin orbital for each electron and removing the double count from swapping their labels gives</p><span class=\"fl-display\">\\binom{4}{2}=\\frac{4\\cdot3}{2}=6.</span><p>Two patterns occupy both spin directions in the same spatial orbital, one in <span class=\"fl-inline\">a</span> and one in <span class=\"fl-inline\">b</span>. The other <span class=\"fl-inline\">2\\times2=4</span> patterns place one electron in each spatial orbital.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The benzene molecule",
  "page": 8,
  "groups": [
   {
    "body": "<p>How does a six-site ring model explain benzene's closed shell and characteristic hierarchy of orbital gaps?</p>"
   },
   {
    "body": "<p>Represent one π electron by six carbon <i>p<sub>z</sub></i> orbitals on a periodic ring. Retain an on-site energy <i>E<sub>0</sub></i> and equal nearest-neighbor transfer (-A). Periodicity restricts the wave number to six values; each spatial orbital can hold two opposite-spin electrons.</p><span class=\"fl-display\">E_s=E_0-2A\\cos \\left(\\frac{2\\pi s}6\\right),\\quad E_\\mathrm{ground}=6E_0-8A</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Close the ring.</b> Let <span class=\"fl-inline\">a_n=e^{iknb}/\\sqrt6</span> with site spacing <span class=\"fl-inline\">b</span>. The one-electron recurrence reads <span class=\"fl-inline\">(E-E_0)a_n=-A(a_{n-1}+a_{n+1})</span>. At a site the two neighbor ratios are <span class=\"fl-inline\">e^{\\pm ikb}</span>, giving the cosine dispersion. Closing the sixth bond requires</p><span class=\"fl-display\">e^{6ikb}=1,\\qquad k_sb=2\\pi s/6.</span><p><b>Count the orbitals.</b> For <span class=\"fl-inline\">A&gt;0</span> the levels rise in the order</p><span class=\"fl-display\">\\begin{aligned}s=0 &amp;: E_0-2A,\\\\s=\\pm1 &amp;: E_0-A,\\\\s=\\pm2 &amp;: E_0+A,\\\\s=3 &amp;: E_0+2A.\\end{aligned}</span><p>There are six spatial orbitals. The label <span class=\"fl-inline\">-3</span> repeats <span class=\"fl-inline\">3</span> because the site phases differ only by integer full turns.</p><p><b>Fill the levels.</b> Six electrons doubly occupy <span class=\"fl-inline\">s=0,+1,-1</span>, with the two spins in each orbital opposite. The ground-state energy and the least costly promotion are</p><span class=\"fl-display\">E_{\\rm gs}=2(E_0-2A)+4(E_0-A)=6E_0-8A,</span><span class=\"fl-display\">\\Delta E=(E_0+A)-(E_0-A)=2A.</span><p>Only the total has a dependence on the common energy reference. The optical strength of a promotion also depends on the transition operator.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The filled, gapped π shell is a compact explanation of unusual stability. Degenerate (+s) and (-s) waves are traveling-wave choices; real standing-wave combinations describe the same subspace. Predicted transition spacings of <i>2A</i>, <i>3A</i>, and <i>4A</i> provide more demanding tests than merely fitting one line.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>List six orthogonal wave numbers and count twelve spin-orbitals. Sum their occupied energies explicitly. Confirm degeneracies under <i>s→-s</i>, and verify that changing the sign convention for hopping consistently reverses which phase pattern is bonding.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Equal bonds, one orbital per carbon, independent electrons, and a single transfer integral omit geometry relaxation, electron repulsion, σ bonding, and environmental shifts. Different observed gaps need not yield one identical fitted <i>A</i>.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The ring has six spatial orbitals, not six energy values with no degeneracy; and six electrons do not occupy all twelve spin-orbitals.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Use the level diagram to predict shell closure, excitation destinations, and how bond alternation or a substituted site splits degeneracies.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-15T-09-27.webp\" alt=\"Six sites form a ring. The four energy levels at left have one, two, two and one spatial orbitals from bottom to top.\"></button><figcaption>The six <span class=\"fl-inline\">\\pi</span> electrons fill three orbitals. Two occupy the lowest level and four share the next pair of equal-energy orbitals.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>In the six-site ring model each occupied orbital has amplitude <span class=\"fl-inline\">c_{ns}=e^{2\\pi ins/6}/\\sqrt6</span> at site <span class=\"fl-inline\">n</span>. The three occupied spatial orbitals have <span class=\"fl-inline\">s=0,+1,-1</span>, each filled by two spins. Evaluate the adjacent-site pi bond order, defined by the occupied sum of <span class=\"fl-inline\">c_{ns}^*c_{n+1,s}</span> including spin.</p><p>In each product the phase depending on the starting site cancels. The one-step phase for the positive wave number and its conjugate then add to a cosine.</p><span class=\"fl-display\">B_{n,n+1}=\\frac26\\left[1+2\\cos(\\pi/3)\\right]=\\frac23.</span><p>The same result holds on every bond, including the one closing the ring. This is the pi contribution in the simplified orbital model. A separate sigma bond also connects each carbon pair.</p>",
    "heading": "Worked example - Calculating the pi bond order around a benzene ring",
    "kind": "example"
   },
   {
    "body": "<p>Remove one electron from either traveling orbital with <span class=\"fl-inline\">s=\\pm1</span>. What happens to the real part of the adjacent-site bond order if the other orbitals are held fixed?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The removed contribution has real part <span class=\"fl-inline\">\\cos(\\pi/3)/6=1/12</span> on each bond. The real part falls uniformly to <span class=\"fl-inline\">2/3-1/12=7/12</span>. This estimate neglects relaxation and any choice of a different linear combination in the degenerate pair.</p>"
   },
   {
    "heading": "Self-check - Weighing a doublet at one site",
    "kind": "check",
    "body": "<p>A weak perturbation adds <span class=\"fl-inline\">\\delta</span> to the energy of site zero. Each wave in the <span class=\"fl-inline\">s=\\pm1</span> pair has amplitude <span class=\"fl-inline\">1/\\sqrt6</span> there. What are the first-order shifts of the normalized sum and difference of these two waves?</p>",
    "answer": "<p>Restrict the site perturbation <span class=\"fl-inline\">\\delta|0\\rangle\\langle0|</span> to the two traveling waves. Every matrix element contains the product of their two amplitudes at site zero.</p><span class=\"fl-display\">V=\\frac{\\delta}{6}\\begin{pmatrix}1&amp;1\\\\1&amp;1\\end{pmatrix}.</span><p>The normalized sum has site amplitude <span class=\"fl-inline\">1/\\sqrt3</span> and shift <span class=\"fl-inline\">\\delta/3</span>. The difference has a node at the changed site and shift zero. These shifts add to <span class=\"fl-inline\">\\delta/3</span>, the original matrix trace.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "More organic chemistry",
  "page": 9,
  "groups": [
   {
    "body": "<p>How do open-chain boundary conditions turn the same hopping model into a practical language for conjugated molecules, color, and reactivity?</p>"
   },
   {
    "body": "<p>Use <i>N</i> conjugated sites with zero amplitudes just beyond the two ends. The interior hopping equation is unchanged, but the allowed waves are standing sines rather than periodic exponentials. Fill the resulting levels with the available π electrons.</p><span class=\"fl-display\">a_n\\propto\\sin (kbn),\\quad kb=\\frac{\\pi s}{N+1},\\quad E_s=E_0-2A\\cos \\left(\\frac{\\pi s}{N+1}\\right)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Where the nodes go.</b> For the first site the missing left neighbor is equivalent to <span class=\"fl-inline\">a_0=0</span>. The sine already has that node. At the far end, <span class=\"fl-inline\">\\sin[kb(N+1)]=0</span> leaves the <span class=\"fl-inline\">N</span> nonzero modes <span class=\"fl-inline\">s=1,\\ldots,N</span>. Each is normalized by</p><span class=\"fl-display\">a_n^{(s)}=\\sqrt{\\frac{2}{N+1}}\\sin\\frac{\\pi sn}{N+1}.</span><p>Inserting the sum of its two neighboring amplitudes into the hopping equation gives the stated energies.</p><p><b>Four sites.</b> Butadiene samples the cosine at <span class=\"fl-inline\">\\pi/5,2\\pi/5,3\\pi/5,4\\pi/5</span>. Its four electrons fill the first two spatial orbitals. The energy needed to move one electron from <span class=\"fl-inline\">s=2</span> to <span class=\"fl-inline\">s=3</span> is</p><span class=\"fl-display\">E_3-E_2=4A\\cos(2\\pi/5)\\simeq1.236A.</span><p><b>Longer chains.</b> At half filling of a uniform even chain, the frontier phases are <span class=\"fl-inline\">\\pi/2\\pm\\pi/[2(N+1)]</span>. Their separation narrows with length. If the transition is allowed, its absorption moves toward longer wavelength. The sine amplitudes also locate nodes where a strictly local perturbation has no direct coupling to that orbital.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Boundary conditions are physical information: cutting a ring changes allowed phases even if each interior bond is identical. Conjugation length controls spectral color because a longer effective box has closer energy levels. The same orbitals can organize qualitative reasoning about bond order and reactive sites.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Check the sine vanishes at both fictitious endpoints and that the <i>N</i> modes are orthogonal. Pair levels using <i>s→ N+1-s</i>, whose energies lie symmetrically around <i>E<sub>0</sub></i>. Fill electrons with spin and compare the gap trend as <i>N</i> grows.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Real molecules have unequal transfers, torsion, electron correlation, vibronic coupling, solvent effects, and finite lifetimes. The model predicts trends more reliably than precise colors or reaction rates.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A long molecule is not automatically conjugated: the relevant <i>p</i> orbitals must overlap coherently, and a twist or saturated bond can shorten the electronic chain.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Compare butadiene with longer polyenes, explain why chlorophyll-like and carotenoid-like systems absorb visible light, and locate qualitative frontier-orbital density maxima.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-15T-10-17.webp\" alt=\"Butadiene Open Chain · C C C C · open-chain boundary conditions set standing molecular orbitals and the optical gap\"></button><figcaption>Open-chain sine orbitals and occupations for a four-site butadiene model.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Consider five equally spaced conjugated sites with open ends. The allowed amplitudes are proportional to <span class=\"fl-inline\">\\sin(\\pi sn/6)</span> for <span class=\"fl-inline\">n=1,\\ldots,5</span>. Find an orbital with energy exactly equal to the site energy <span class=\"fl-inline\">E_0</span> and identify the sites where it vanishes.</p><p>The energy shift <span class=\"fl-inline\">-2A\\cos(\\pi s/6)</span> vanishes at <span class=\"fl-inline\">s=3</span>. Evaluating the sine at successive sites and normalizing gives</p><span class=\"fl-display\">\\mathbf c=\\frac1{\\sqrt3}(1,0,-1,0,1).</span><p>At each even site the two neighboring amplitudes cancel their contributions to the hopping equation. The odd sites have only zero neighbors. This pattern makes the energy independent of the common hopping magnitude. For five pi electrons this middle orbital would be singly occupied in the simplest filling picture.</p>",
    "heading": "Worked example - A nonbonding orbital on an odd chain",
    "kind": "example"
   },
   {
    "body": "<p>A weak perturbation raises only the site energy at site 2 by <span class=\"fl-inline\">\\delta</span>. What shift does this orbital have? What happens for the same perturbation at site 3 to first order?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The site-2 perturbation annihilates this vector because the amplitude there is zero, so the given orbital remains an exact eigenstate at <span class=\"fl-inline\">E_0</span>. At site 3 the probability is <span class=\"fl-inline\">1/3</span>. Its first-order energy shift is <span class=\"fl-inline\">\\delta/3</span>.</p>"
   },
   {
    "heading": "Self-check - Translating a gap into a color shift",
    "kind": "check",
    "body": "<p>For two chains with the same hopping strength, the eight-site gap is about <span class=\"fl-inline\">0.695A</span> and the four-site gap is <span class=\"fl-inline\">1.236A</span>. If both transitions are allowed and the shorter chain absorbs at <span class=\"fl-inline\">260\\,\\mathrm{nm}</span>, what wavelength does the model predict for the longer chain?</p>",
    "answer": "<p>At fixed hopping strength the factor <span class=\"fl-inline\">A</span> cancels from the gap ratio. Since <span class=\"fl-inline\">\\Delta E=hc/\\lambda</span>, the larger gap goes in the numerator when scaling up the wavelength.</p><span class=\"fl-display\">\\lambda_8=\\lambda_4\\frac{\\Delta E_4}{\\Delta E_8}=260\\,\\mathrm{nm}\\times\\frac{1.236}{0.695}\\simeq462\\,\\mathrm{nm}.</span><p>This uses the rounded gaps in the question. Keeping the open-chain values <span class=\"fl-inline\">\\Delta E_N=4A\\sin[\\pi/(2(N+1))]</span> for even <span class=\"fl-inline\">N</span> gives <span class=\"fl-inline\">462.69\\,\\mathrm{nm}</span>, or <span class=\"fl-inline\">463\\,\\mathrm{nm}</span> to the nearest nanometer. Both estimates predict a shift to longer wavelength for the allowed transition.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Other uses of the approximation",
  "page": 11,
  "groups": [
   {
    "body": "<p>Why does the same independent-particle logic organize atomic and nuclear shells despite very different forces and length scales?</p>"
   },
   {
    "body": "<p>Replace detailed interparticle forces by a self-consistent or phenomenological average potential, solve one-particle orbitals, and fill them subject to statistics. Atomic electrons feel nuclear attraction plus an averaged electronic field. Nucleons move in a nuclear mean field with strong spin-orbit structure.</p><span class=\"fl-display\">H_\\mathrm{eff}=\\sum_i\\left[\\frac{p_i^2}{2m}+V_\\mathrm{mean}(\\mathbf r_i)+V_\\mathrm{so}(i)\\right]+H_\\mathrm{residual}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>From angular momentum to capacity.</b> Diagonalize the one-particle part first. A level with total angular momentum <span class=\"fl-inline\">j</span> has <span class=\"fl-inline\">2j+1</span> magnetic projections. In a rotationally symmetric field, an unsplit orbital level with angular momentum <span class=\"fl-inline\">l</span> and two spin choices gives</p><span class=\"fl-display\">g_l=2(2l+1)=2,6,10,14,\\ldots</span><p>for <span class=\"fl-inline\">l=0,1,2,3,\\ldots</span>. These numbers count the capacities of individual subshells. To find a closure one also needs the order of the levels, the cumulative occupation and the next energy gap.</p><p><b>What spin–orbit coupling changes.</b> For <span class=\"fl-inline\">l&gt;0</span> the projections separate into groups with <span class=\"fl-inline\">j=l+1/2</span> and <span class=\"fl-inline\">j=l-1/2</span>. Their capacities are <span class=\"fl-inline\">2l+2</span> and <span class=\"fl-inline\">2l</span>. A strong splitting can reorder neighboring groups and move a large shell gap to a different particle number. This mechanism matters in nuclear shell models, where protons and neutrons have separate occupation counts.</p><p><b>Test the approximation.</b> In a fixed-orbital model the difference between successive addition energies is the spacing at the next vacancy,</p><span class=\"fl-display\">E(N+1)-2E(N)+E(N-1)</span><span class=\"fl-display\">=\\epsilon_{N+1}-\\epsilon_N.</span><p>Residual interactions can add pairing corrections, split configurations into multiplets or generate collective motion. Comparing several adjacent particle numbers helps separate such effects from a single large shell gap.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The transferable structure is orbital spectrum plus statistics plus shell gap, not a claim that atoms, molecules, and nuclei have identical potentials. Closed shells tend to be comparatively stable and less reactive; partially filled shells carry accessible rearrangements and moments.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Count the degeneracy (2j+1) of each angular-momentum level, include proton and neutron occupations separately, and test predicted closures against separation energies or abundance patterns. Removing spin-orbit splitting should visibly spoil the nuclear sequence.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Mean fields can miss deformation, pairing, collective rotation, configuration mixing, and short-range correlation. Shell labels remain useful even when the exact state is a superposition of configurations.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A magic number is empirical evidence for a shell gap, not proof that residual interactions vanish or that every nucleus with that count is spherical and inert.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Use spectroscopic gaps, ionization trends, magnetic moments, and nucleon separation energies to test a chosen mean field and identify required residual terms.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-15T-12-26.webp\" alt=\"Shell Closures · atomic shell · mean field levels · molecular shell · mean field levels · nuclear shell · mean field levels · a self-consistent average potential can organize complex many-body systems into useful orbitals\"></button><figcaption>Mean-field levels, degeneracies, and the shell-gap logic shared by molecular, atomic, and nuclear examples.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A particle has orbital angular momentum <span class=\"fl-inline\">l=2</span> and spin <span class=\"fl-inline\">s=1/2</span>. Add a mean-field term <span class=\"fl-inline\">\\lambda\\,\\mathbf L\\cdot\\mathbf S/\\hbar^2</span>. How does it split the ten states of the unsplit shell?</p><p>Use <span class=\"fl-inline\">\\mathbf J=\\mathbf L+\\mathbf S</span> and expand its square. The energy shift for a state of total angular momentum <span class=\"fl-inline\">j</span> is</p><span class=\"fl-display\">\\Delta E_j=\\frac{\\lambda}{2}[j(j+1)-l(l+1)-s(s+1)].</span><p>For <span class=\"fl-inline\">j=5/2</span> the shift is <span class=\"fl-inline\">+\\lambda</span> with six magnetic states. For <span class=\"fl-inline\">j=3/2</span> it is <span class=\"fl-inline\">-3\\lambda/2</span> with four. Their degeneracy-weighted shifts sum to <span class=\"fl-inline\">6\\lambda-6\\lambda=0</span>. The center of the shell stays fixed while new gaps can influence the filling order.</p>",
    "heading": "Worked example - Resolving a shell with a spin-orbit term",
    "kind": "example"
   },
   {
    "body": "<p>If <span class=\"fl-inline\">\\lambda&lt;0</span>, which level fills first? How many identical particles of one species can occupy it before the next level is required?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The <span class=\"fl-inline\">j=5/2</span> level moves downward and the <span class=\"fl-inline\">j=3/2</span> level moves upward. There are <span class=\"fl-inline\">2j+1=6</span> distinct complete states in the lower multiplet for this fixed radial and orbital shell. Exclusion allows one identical fermion in each.</p>"
   },
   {
    "heading": "Self-check - A pairing contribution to a shell gap",
    "kind": "check",
    "body": "<p>In a simplified model the residual term lowers the energy of each even population by <span class=\"fl-inline\">P&gt;0</span> and leaves the odd populations unchanged. How does this change the difference of successive addition energies at an even <span class=\"fl-inline\">N</span>? What about an odd <span class=\"fl-inline\">N</span>?</p>",
    "answer": "<p>Write <span class=\"fl-inline\">r_N</span> for the residual energy of the <span class=\"fl-inline\">N</span>-particle system. Subtracting successive addition energies gives a second difference.</p><span class=\"fl-display\">(r_{N+1}-r_N)-(r_N-r_{N-1})=r_{N+1}-2r_N+r_{N-1}.</span><p>For even <span class=\"fl-inline\">N</span> only the center term contributes, giving <span class=\"fl-inline\">-2(-P)=2P</span>. For odd <span class=\"fl-inline\">N</span> the two neighbors each contribute <span class=\"fl-inline\">-P</span>, giving <span class=\"fl-inline\">-2P</span>. This alternation can make an even filling look particularly stable even with smooth orbital spacings.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 12,
  "groups": [
   {
    "body": "<p><b>Problem.</b> For a spin wave with <span class=\"fl-inline\">E(k)=2A[1-\\cos(kb)]</span>, <span class=\"fl-inline\">A&gt;0</span>, find the extrema, bandwidth and maximum group speed. Describe one period of the velocity curve.</p><p><b>Solution.</b> In the zone <span class=\"fl-inline\">-\\pi\\le kb\\le\\pi</span> the cosine ranges from <span class=\"fl-inline\">+1</span> at zero to <span class=\"fl-inline\">-1</span> at either edge. Thus <span class=\"fl-inline\">E_{\\min}=0</span>, <span class=\"fl-inline\">E_{\\max}=4A</span> and the bandwidth is <span class=\"fl-inline\">4A</span>. The zone ends describe the same discrete phase pattern because adding <span class=\"fl-inline\">2\\pi/b</span> to <span class=\"fl-inline\">k</span> adds <span class=\"fl-inline\">2\\pi n</span> to the phase at site <span class=\"fl-inline\">n</span>.</p><p><b>Velocity check.</b> The slope of the band gives</p><span class=\"fl-display\">v_g=\\frac1\\hbar\\frac{dE}{dk}=\\frac{2Ab}{\\hbar}\\sin(kb).</span><p>Moving across the zone from left to right, the velocity starts at zero, reaches <span class=\"fl-inline\">-2Ab/\\hbar</span> at <span class=\"fl-inline\">kb=-\\pi/2</span>, passes through zero, reaches <span class=\"fl-inline\">+2Ab/\\hbar</span> at <span class=\"fl-inline\">kb=\\pi/2</span> and returns to zero. The fastest packets are centered between the extrema of the energy.</p>",
    "heading": "Worked Example 1 - One-magnon band edges",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Extract the effective mass of a long-wavelength magnon with energy <span class=\"fl-inline\">2A[1-\\cos(kb)]</span>. What changes if an anisotropy adds a constant gap <span class=\"fl-inline\">\\Delta</span>?</p><p><b>Solution.</b> Expand the cosine near <span class=\"fl-inline\">k=0</span>. The constant terms cancel and the leading contribution is quadratic.</p><span class=\"fl-display\">E(k)=Ab^2k^2-\\frac{Ab^4 k^4}{12}+\\cdots.</span><p>Comparing the first term with <span class=\"fl-inline\">\\hbar^2 k^2/(2m^*)</span> gives</p><span class=\"fl-display\">m^*=\\frac{\\hbar^2}{2Ab^2}.</span><p>The units are action squared divided by energy times length squared, or mass. Increasing <span class=\"fl-inline\">A</span> increases curvature and lowers the effective mass.</p><p><b>Gap check.</b> For <span class=\"fl-inline\">E(k)=\\Delta+2A[1-\\cos(kb)]</span> the zero-wave-number excitation now costs <span class=\"fl-inline\">\\Delta</span>. The second derivative stays <span class=\"fl-inline\">2Ab^2</span> at zero, so this constant gap alone has no effect on <span class=\"fl-inline\">m^*</span>.</p>",
    "heading": "Worked Example 2 - Effective magnon mass",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A single reversed spin starts at site zero in the isotropic chain. Show how amplitudes appear on adjacent sites and check probability conservation through second order in time.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">|n\\rangle</span> for the site of the reversal. The Hamiltonian gives <span class=\"fl-inline\">H|0\\rangle=A(2|0\\rangle-|1\\rangle-|-1\\rangle)</span>. With <span class=\"fl-inline\">u=At/\\hbar</span> the first-order evolution produces amplitudes <span class=\"fl-inline\">iu</span> at each neighboring site. The original ket is therefore not stationary.</p><p><b>Norm check.</b> The diagonal element of <span class=\"fl-inline\">H^2</span> at site zero is <span class=\"fl-inline\">\\|H|0\\rangle\\|^2=6A^2</span>. Including the second-order term in <span class=\"fl-inline\">e^{-iHt/\\hbar}</span> gives</p><span class=\"fl-display\">C_0=1-2iu-3u^2+O(u^3),</span><span class=\"fl-display\">|C_0|^2=1-2u^2+O(u^3).</span><p>The two neighbors each gain <span class=\"fl-inline\">u^2</span> to this order. The loss and gains cancel. Exact unitary evolution preserves the norm at every time.</p><p><b>Boundary check.</b> Repeated hopping can reach more distant sites. At a lossless end there is no bond to carry current beyond the chain, so a traveling packet reflects. The reflection phase depends on the end coupling.</p>",
    "heading": "Worked Example 3 - A localized reversal spreads",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two spin reversals occupy sites <span class=\"fl-inline\">m&lt;n</span> on a long chain. Find the energy for separated waves with wave numbers <span class=\"fl-inline\">k_1,k_2</span> and show how the adjacent-bond equation can instead support a bound pair.</p><p><b>Solution.</b> When <span class=\"fl-inline\">n&gt;m+1</span>, hopping changes one coordinate at a time. Each plane-wave assignment gives the same bulk energy,</p><span class=\"fl-display\">E=2A[1-\\cos(k_1b)]</span><span class=\"fl-display\">\\qquad+2A[1-\\cos(k_2b)].</span><p>The bulk equation therefore permits a sum of the two assignments. Their coefficient ratio, and hence the scattering phase, must be fixed at <span class=\"fl-inline\">n=m+1</span>, where the shared bond eliminates two hopping routes.</p><p><b>Bound branch.</b> Factor out the center phase <span class=\"fl-inline\">e^{iKb(m+n)/2}</span> with <span class=\"fl-inline\">K=k_1+k_2</span>. Let <span class=\"fl-inline\">f_r</span> describe separation <span class=\"fl-inline\">r=n-m</span> and set <span class=\"fl-inline\">c=\\cos(Kb/2)</span> with <span class=\"fl-inline\">0&lt;c&lt;1</span>. The bulk and contact equations reduce to</p><span class=\"fl-display\">E f_r=4Af_r-2Ac(f_{r+1}+f_{r-1}),</span><span class=\"fl-display\">E f_1=2Af_1-2Ac f_2.</span><p>Try <span class=\"fl-inline\">f_r=q^{r-1}</span> with <span class=\"fl-inline\">|q|&lt;1</span>. Equate the two energies <span class=\"fl-inline\">4A-2Ac(q+q^{-1})</span> and <span class=\"fl-inline\">2A-2Acq</span> to obtain <span class=\"fl-inline\">q=c</span> and <span class=\"fl-inline\">E_b=2A(1-c^2)</span>.</p><p><b>Check.</b> At fixed <span class=\"fl-inline\">K</span> the lowest energy of the separated waves is <span class=\"fl-inline\">4A(1-c)</span>, obtained for equal wave numbers. It exceeds <span class=\"fl-inline\">E_b</span> by <span class=\"fl-inline\">2A(1-c)^2</span>. The decaying separation amplitude and this gap identify a bound pair. As <span class=\"fl-inline\">c\\to1</span> the gap vanishes and the pair spreads out.</p>",
    "heading": "Worked Example 4 - Separated two-magnon energy",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Why can two identical spinless fermions not occupy the same orbital <span class=\"fl-inline\">\\phi</span>? Explain how two electrons with opposite spin projections can nevertheless share a spatial orbital.</p><p><b>Solution.</b> Antisymmetrizing a product of two copies of the same orbital gives a numerator</p><span class=\"fl-display\">\\phi(1)\\phi(2)-\\phi(2)\\phi(1)=0.</span><p>The result has zero norm, so there is no normalized two-fermion state of that form. No short-range force is needed for the exclusion argument.</p><p><b>Spin check.</b> For electrons the spin is also part of the one-particle label. The spatial product <span class=\"fl-inline\">\\phi(1)\\phi(2)</span> can multiply the antisymmetric spin singlet</p><span class=\"fl-display\">\\frac{|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle}{\\sqrt2}.</span><p>The total state changes sign under exchange and the occupied spin orbitals are distinct. Merely naming the spins separately without antisymmetrizing would miss this condition.</p>",
    "heading": "Worked Example 5 - Fermion exclusion from antisymmetry",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the six spatial energies of an equal-bond ring with site energy <span class=\"fl-inline\">E_0</span> and nearest-neighbor hopping <span class=\"fl-inline\">-A</span>. How can the degenerate traveling waves be combined into real orbitals?</p><p><b>Solution.</b> Closing the ring requires the phase gained after six steps to be a multiple of <span class=\"fl-inline\">2\\pi</span>. Write <span class=\"fl-inline\">q_s=2\\pi s/6</span> with <span class=\"fl-inline\">s=0,\\pm1,\\pm2,3</span>. The neighbor sum gives <span class=\"fl-inline\">E_s=E_0-2A\\cos q_s</span>, so</p><span class=\"fl-display\">E_{0\\ {\\rm mode}}=E_0-2A,\\quad E_{\\pm1}=E_0-A,</span><span class=\"fl-display\">E_{\\pm2}=E_0+A,\\qquad E_3=E_0+2A.</span><p>Counting <span class=\"fl-inline\">1+2+2+1</span> gives six independent spatial states. Each can accommodate two opposite spin projections.</p><p><b>Real basis.</b> At site <span class=\"fl-inline\">n</span> the normalized pair has amplitudes <span class=\"fl-inline\">e^{\\pm iq_s n}/\\sqrt6</span>. Add the pair and divide by <span class=\"fl-inline\">\\sqrt2</span>, or subtract and divide by <span class=\"fl-inline\">i\\sqrt2</span>. The resulting amplitudes <span class=\"fl-inline\">\\cos(q_s n)/\\sqrt3</span> and <span class=\"fl-inline\">\\sin(q_s n)/\\sqrt3</span> have the same energy for <span class=\"fl-inline\">s=1,2</span>. They are orthogonal over the six sites.</p>",
    "heading": "Worked Example 6 - Benzene orbital table",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Fill the six-site equal-bond ring with six independent <span class=\"fl-inline\">\\pi</span> electrons for <span class=\"fl-inline\">A&gt;0</span>. Find the ground energy and the energy of the simplest one-electron promotion.</p><p><b>Solution.</b> The <span class=\"fl-inline\">s=0</span> spatial orbital lies lowest and takes two electrons. The pair <span class=\"fl-inline\">s=\\pm1</span> each takes two more. All six occupied spin orbitals are distinct. The total is</p><span class=\"fl-display\">E_{\\rm g}=2(E_0-2A)+4(E_0-A)</span><span class=\"fl-display\">=6E_0-8A.</span><p>The highest occupied energy is <span class=\"fl-inline\">E_0-A</span> and the lowest empty energy is <span class=\"fl-inline\">E_0+A</span>. A promotion across that gap costs <span class=\"fl-inline\">2A</span> in this model.</p><p><b>Check.</b> The promoted configuration therefore has total energy <span class=\"fl-inline\">6E_0-6A</span>. Filling only half of the twelve available spin orbitals still closes a shell because the occupied group is completely filled and separated from the next group by a gap. An optical intensity would also require a transition matrix element.</p>",
    "heading": "Worked Example 7 - Benzene ground energy",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find all four spatial energies of an open four-site chain with hopping <span class=\"fl-inline\">-A</span> and site energy <span class=\"fl-inline\">E_0</span>. Fill it with four electrons and compare the gap between the highest occupied and lowest empty orbitals with the corresponding gap of a six-site open chain.</p><p><b>Solution.</b> Impose zero amplitude at the fictitious sites <span class=\"fl-inline\">n=0,5</span>. The four standing waves are proportional to <span class=\"fl-inline\">\\sin(s\\pi n/5)</span> for <span class=\"fl-inline\">s=1,2,3,4</span>. Their energies are</p><span class=\"fl-display\">E_s=E_0-2A\\cos(s\\pi/5).</span><p>For <span class=\"fl-inline\">A&gt;0</span> the four offsets from <span class=\"fl-inline\">E_0</span>, in units of <span class=\"fl-inline\">A</span>, are approximately <span class=\"fl-inline\">-1.618,-0.618,+0.618,+1.618</span>. The energies occur in opposite pairs because <span class=\"fl-inline\">\\cos(\\pi-x)=-\\cos x</span>. Two electrons fit in each of the two lowest orbitals, so the gap is <span class=\"fl-inline\">E_3-E_2\\simeq1.236A</span>.</p><p><b>Six-site check.</b> With six electrons the first three orbitals are full and <span class=\"fl-inline\">s=4</span> is the next available one. The corresponding gap is</p><span class=\"fl-display\">E_4-E_3=4A\\sin(\\pi/14)\\simeq0.890A.</span><p>The longer chain has a smaller gap even though the hopping strength is unchanged.</p>",
    "heading": "Worked Example 8 - Butadiene levels",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> In the equal-bond open-chain model, predict the absorption trend as the conjugated chain lengthens at one electron per site. What could twisting a central bond through <span class=\"fl-inline\">90^\\circ</span> do?</p><p><b>Solution.</b> For even <span class=\"fl-inline\">N</span> the occupied spatial levels end at <span class=\"fl-inline\">s=N/2</span>. The neighboring phase angles straddle <span class=\"fl-inline\">\\pi/2</span> by <span class=\"fl-inline\">\\pi/[2(N+1)]</span>. Subtract their cosine energies to find the gap</p><span class=\"fl-display\">\\Delta E=4A\\sin\\left(\\frac{\\pi}{2(N+1)}\\right)</span><span class=\"fl-display\">\\simeq\\frac{2\\pi A}{N+1}\\quad(N\\gg1).</span><p>If this transition is optically allowed, its wavelength <span class=\"fl-inline\">hc/\\Delta E</span> grows with chain length. A longer conjugated system can therefore absorb at lower photon energy.</p><p><b>Twist check.</b> In a simple overlap model the hopping across a twisted bond scales as <span class=\"fl-inline\">\\cos\\theta</span>. At a right angle that link disappears, leaving shorter segments. For example, cutting an eight-site chain into two four-site chains increases the model gap. Actual spectra also depend on bond alternation, electron correlation, geometry and vibrational coupling.</p>",
    "heading": "Worked Example 9 - Conjugation and color",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Raise the site energy at <span class=\"fl-inline\">n=0</span> of a six-site ring by a small <span class=\"fl-inline\">\\delta</span>. Find the first-order changes to a nondegenerate orbital and to a degenerate traveling-wave pair.</p><p><b>Solution.</b> The perturbation is <span class=\"fl-inline\">V=\\delta|0\\rangle\\langle0|</span>, with <span class=\"fl-inline\">|0\\rangle</span> the site ket. Each unperturbed traveling wave has amplitude <span class=\"fl-inline\">1/\\sqrt6</span> at that site. Its diagonal matrix element is <span class=\"fl-inline\">\\delta/6</span>, which gives the first-order shift for either nondegenerate level.</p><p><b>Degenerate pair.</b> The off-diagonal elements are also <span class=\"fl-inline\">\\delta/6</span> in the pair basis, so the projected perturbation is</p><span class=\"fl-display\">V_{\\rm pair}=\\frac{\\delta}{6}\\begin{pmatrix}1&amp;1\\\\1&amp;1\\end{pmatrix}.</span><p>Its symmetric combination shifts by <span class=\"fl-inline\">\\delta/3</span>. The antisymmetric combination has a node at site zero and zero shift. Up to an overall phase the latter is the real sine orbital.</p><p><b>Trace check.</b> Two nondegenerate levels each shift by <span class=\"fl-inline\">\\delta/6</span>, and each of two pairs contributes <span class=\"fl-inline\">\\delta/3</span>. The total shift is <span class=\"fl-inline\">\\delta</span>, equal to the change in the on-site trace.</p>",
    "heading": "Worked Example 10 - A substituted ring",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> How many nucleons of one species can occupy a <span class=\"fl-inline\">j=5/2</span> subshell with the other orbital labels fixed? What changes when protons and neutrons are both counted?</p><p><b>Solution.</b> The magnetic projection runs from <span class=\"fl-inline\">-j</span> to <span class=\"fl-inline\">+j</span> in unit steps. Here the allowed values are</p><span class=\"fl-display\">m_j=-\\tfrac52,-\\tfrac32,-\\tfrac12,\\tfrac12,\\tfrac32,\\tfrac52.</span><p>There are <span class=\"fl-inline\">2j+1=6</span> states. Each complete one-particle state can contain one identical fermion. The spin is already included in <span class=\"fl-inline\">j</span>, so an additional spin factor of two would overcount.</p><p><b>Species check.</b> Six protons and six neutrons could occupy the corresponding two sets of labels. If the model assigns equal energies to the two species this gives a combined degeneracy of twelve. If their energies differ, count their separate six-state subshells when identifying a closure.</p>",
    "heading": "Worked Example 11 - Shell degeneracy count",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A two-particle energy differs from the sum of the corresponding one-particle energies. How can measurements distinguish a pairing effect from a constant correction or a refit of the one-particle energies?</p><p><b>Solution.</b> A constant offset in every two-particle configuration cancels in energy differences. To cancel separate one-particle shifts too, compare four allowed configurations built from distinct labels <span class=\"fl-inline\">a,b,c,d</span>. If <span class=\"fl-inline\">E_{ij}=\\epsilon_i+\\epsilon_j+C</span>, then</p><span class=\"fl-display\">D=E_{ab}+E_{cd}-E_{ac}-E_{bd}=0.</span><p>Each one-particle contribution occurs once with each sign. A nonzero <span class=\"fl-inline\">D</span> cannot be removed by changing the four one-particle energies independently within this additive model.</p><p><b>Pairing check.</b> Take <span class=\"fl-inline\">a,b</span> and <span class=\"fl-inline\">c,d</span> as time-reversed pairs. If each such pair is lowered by <span class=\"fl-inline\">P&gt;0</span> while the mixed configurations are unchanged, the difference becomes <span class=\"fl-inline\">D=-2P</span>. Repeat with other pairs and compare configurations of similar orbital character. A pattern tied to time-reversed partners supports pairing, though configuration mixing can also cause nonadditive shifts.</p>",
    "heading": "Worked Example 12 - Diagnosing the approximation",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why does the <i>k=0</i> magnon cost zero energy in the isotropic model?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> At <span class=\"fl-inline\">k=0</span> all site amplitudes have the same phase. In <span class=\"fl-inline\">2C_n-C_{n+1}-C_{n-1}</span> the terms then cancel. This collective change belongs to a uniform rotation of the fully aligned state, which costs no exchange energy in the isotropic model.</p>"
   },
   {
    "body": "<p><b>Question.</b> When is a two-magnon energy approximately additive?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> For separated spin reversals the hopping equation is a sum of independent one-magnon operators. Dilute packets rarely reach the adjacency condition, so their energies are well described by the separated sum. A collision can still produce a phase shift or contribute to a bound pair.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does the independent-particle approximation make identical particles distinguishable?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Writing <span class=\"fl-inline\">H\\simeq\\sum_i h(i)</span> simplifies the energy operator. The many-particle ket must still have the required exchange symmetry. For electrons, occupation numbers describe which spin orbitals are filled without assigning permanent identities to individual electrons.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why do the <span class=\"fl-inline\">+s</span> and <span class=\"fl-inline\">-s</span> benzene orbitals have equal energies in the equal-bond model?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Their phase advances have opposite signs. The two neighbor contributions add to <span class=\"fl-inline\">2\\cos(2\\pi s/6)</span>, an even function of <span class=\"fl-inline\">s</span>. When the two phase patterns are distinct, any orthonormal pair of combinations spans the same degenerate subspace.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why are sine waves convenient for an open chain with no hopping beyond its ends?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Setting the amplitude to zero at the fictitious site <span class=\"fl-inline\">n=0</span> selects a sine combination of the two traveling waves. The other condition at <span class=\"fl-inline\">N+1</span> quantizes <span class=\"fl-inline\">kb</span> to <span class=\"fl-inline\">s\\pi/(N+1)</span>. One traveling exponential by itself cannot vanish at the boundary.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is one fitted transfer integral not expected to reproduce every molecular line?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> One fitted hopping energy sets the band scale of an equal-bond, one-orbital model. Different transitions can depend differently on bond angles, additional orbitals, electron correlations and molecular vibrations. Matching one gap therefore does not fix the entire spectrum.</p>"
   },
   {
    "body": "<p><b>Question.</b> What is the physical content of a shell closure?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A closure occurs when a group of available states is filled and adding another particle of the same species requires crossing a significant energy gap. The gap can appear as a marked change in the energy needed to add or remove a particle.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is nuclear spin-orbit coupling essential?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Coupling orbital and spin angular momentum splits states with the same orbital label into levels with different <span class=\"fl-inline\">j</span> values. Their energies and capacities then change the order in which subshells fill. This helps the shell model account for the observed large gaps at nuclear magic numbers.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 23,
  "groups": [
   {
    "body": "<p>Do not equate a magnon with a permanently tagged reversed atom: the excitation is a coherent amplitude over sites. Do not extend the separated two-magnon equation through adjacency without checking the changed bond count. Do not call product factors distinguishable particles; the total state still requires Bose or Fermi symmetry. Fermionic exclusion applies to complete one-particle states, so two electrons of opposite spin may share a spatial orbital. Degenerate traveling waves are not extra levels beyond the dimension of their subspace. A Hamiltonian's additive constant is conventional, but gaps and occupation-dependent differences are observable. A fitted <i>A</i> is an effective parameter, not a universal chemical constant. Longer chains narrow level spacings only when coherent conjugation persists. Finally, shell closure means a comparative energy gap; it does not make residual interactions, deformation, or correlation disappear.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Nearest-neighbor exchange turns one spin reversal into a lattice wave with <i>E=2A(1-cos kb)</i> and long-wave effective mass ℏ<i><sup>2</sup>/(2Ab<sup>2</sup>)</i>. Two such waves have additive energy only away from their contact boundary. This motivates the independent-particle approximation: replace the many-body Hamiltonian by a sum of effective one-particle operators, while retaining exact permutation symmetry. Applied to a six-site ring, the method explains benzene's <i>s=0,±1,±2,3</i> orbital pattern and closed π shell. Applied to open conjugated chains, it gives sine orbitals, length-dependent gaps, and qualitative color and reactivity trends. Applied to atoms and nuclei, it becomes a mean-field shell model whose successes are shell gaps and whose discrepancies expose spin-orbit structure and residual interactions. Its value lies not in pretending particles never interact, but in choosing a transparent reference description and testing exactly where it fails.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">H|x_n\\rangle =-A(|x_{n+1}\\rangle +|x_{n-1}\\rangle -2|x_n\\rangle ),\\quad E(k)=2A[1-\\cos (kb)]</span>",
    "heading": "15-1 Spin waves"
   },
   {
    "body": "<span class=\"fl-display\">a_{mn}=A_{12}e^{i(k_1x_m+k_2x_n)}+A_{21}e^{i(k_2x_m+k_1x_n)},\\quad E=E(k_1)+E(k_2),\\quad\\frac{A_{21}}{A_{12}}=-\\frac{1+z_1z_2-2z_2}{1+z_1z_2-2z_1},\\quad z_r=e^{ik_r b}</span>",
    "heading": "15-2 Two spin waves"
   },
   {
    "body": "<span class=\"fl-display\">H\\simeq\\sum_i h(i),\\quad E_{\\{n_\\alpha \\}}=\\sum_\\alpha  n_\\alpha \\varepsilon_\\alpha</span>",
    "heading": "15-3 Independent particles"
   },
   {
    "body": "<span class=\"fl-display\">E_s=E_0-2A\\cos \\left(\\frac{2\\pi s}6\\right),\\quad E_\\mathrm{ground}=6E_0-8A</span>",
    "heading": "15-4 The benzene molecule"
   },
   {
    "body": "<span class=\"fl-display\">a_n\\propto\\sin (kbn),\\quad kb=\\frac{\\pi s}{N+1},\\quad E_s=E_0-2A\\cos \\left(\\frac{\\pi s}{N+1}\\right)</span>",
    "heading": "15-5 More organic chemistry"
   },
   {
    "body": "<span class=\"fl-display\">H_\\mathrm{eff}=\\sum_i\\left[\\frac{p_i^2}{2m}+V_\\mathrm{mean}(\\mathbf r_i)+V_\\mathrm{so}(i)\\right]+H_\\mathrm{residual}</span>",
    "heading": "15-6 Other uses of the approximation"
   },
   {
    "body": "<ul><li><b>exchange operator.</b> An operator that swaps the states attached to two particle or site labels.</li><li><b>magnon.</b> A quantized collective spin-wave excitation of an ordered magnetic system.</li><li><b>dispersion.</b> The relation between an excitation's energy and wave number.</li><li><b>effective mass.</b> The mass parameter inferred from the local curvature of an energy band.</li><li><b>contact condition.</b> The special equation that applies when two lattice excitations occupy neighboring positions.</li><li><b>independent-particle approximation.</b> A representation in which the effective Hamiltonian is a sum of one-particle operators.</li><li><b>occupation number.</b> The number of particles assigned to a one-particle state.</li><li><b>spin-orbital.</b> A complete one-electron state containing both spatial and spin dependence.</li><li><b>transfer integral.</b> A matrix element coupling orbitals on neighboring sites.</li><li><b>closed shell.</b> A filled group of levels separated from the next available level by a gap.</li><li><b>conjugation.</b> Coherent overlap of adjacent orbitals that supports delocalized electronic states.</li><li><b>mean field.</b> An effective one-particle potential representing the average action of other particles.</li><li><b>residual interaction.</b> The interaction left after the chosen independent-particle Hamiltonian is removed.</li><li><b>magic number.</b> A particle count associated with enhanced nuclear stability from a major shell closure.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
