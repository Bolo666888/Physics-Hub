Feynman.add('3-13', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>In the orthonormal site basis <span class=\"fl-inline\">|\\psi\\rangle=\\sum_n C_n|n\\rangle</span>, projection gives <span class=\"fl-inline\">C_n=\\langle n|\\psi\\rangle</span>. A site measurement returns <span class=\"fl-inline\">n</span> with probability <span class=\"fl-inline\">|C_n|^2</span>. The relative phases still affect the current between sites.</p>",
  "other": {
   "A": "<p>A bond current is a bilinear flow between neighboring amplitudes, not the coefficient of one site ket.</p>",
   "B": "<p>The one-orbital model retains only a site label; sub-cell continuous position was projected out.</p>",
   "D": "<p>An energy eigenvalue belongs to a stationary state, whereas <i>C<sub>n</sub></i> is one component of that state.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>Project the Schrödinger equation onto site <span class=\"fl-inline\">n</span>. The diagonal entry supplies <span class=\"fl-inline\">E_0 C_n</span> and the two identical hopping entries each supply <span class=\"fl-inline\">-A</span> times a neighboring amplitude.</p><span class=\"fl-display\">i\\hbar\\dot C_n=E_0C_n-A(C_{n+1}+C_{n-1}).</span><p>For a uniform amplitude the two neighbor terms add to <span class=\"fl-inline\">-2AC_n</span>, fixing the sign and factor of two.</p>",
  "other": {
   "A": "<p>Removing the neighbor terms describes <i>A=0</i>, not a chain with nonzero hopping.</p>",
   "C": "<p>A modulus-squared term would make the evolution nonlinear and has the wrong Hamiltonian form.</p>",
   "D": "<p>A difference of neighbors is antisymmetric and does not reproduce the declared Hermitian hopping matrix.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 3,
  "why": "<p>For real <span class=\"fl-inline\">k</span> the phase of the site pattern <span class=\"fl-inline\">C_n=C_0e^{iknb}</span> advances by <span class=\"fl-inline\">kb</span> per step. The factor <span class=\"fl-inline\">e^{ikb}</span> has unit modulus, so each site has the same probability even when the amplitudes differ.</p>",
  "other": {
   "B": "<p>A complex Bloch phase multiplies an amplitude; a probability cannot acquire that complex factor.</p>",
   "C": "<p>The ratio k over b is not a unit phase and has the wrong dimensions.</p>",
   "D": "<p>Adding an energy to an amplitude is dimensionally and linearly invalid.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>The right and left neighbors supply opposite phases. Divide the stationary equation by <span class=\"fl-inline\">C_n</span> and combine the exponentials.</p><span class=\"fl-display\">E=E_0-A(e^{ikb}+e^{-ikb})=E_0-2A\\cos(kb).</span><p>Reversing <span class=\"fl-inline\">k</span> exchanges the neighbors and leaves the energy unchanged.</p>",
  "other": {
   "A": "<p>A parabola can describe the band locally near <span class=\"fl-inline\">k=0</span> after shifting its minimum to <span class=\"fl-inline\">E_0-2A</span>. It cannot repeat under <span class=\"fl-inline\">k\\to k+2\\pi/b</span>.</p>",
   "C": "<p>The sine term changes sign when the neighbors exchange places. Equal hopping to the left and right requires an even dispersion.</p>",
   "D": "<p>Cosine squared has the wrong period and band extrema for nearest-neighbor hopping.</p>"
  }
 },
 "MCQ-05": {
  "answer": "D",
  "page": 4,
  "why": "<p>The extra phase at site <span class=\"fl-inline\">n</span> is <span class=\"fl-inline\">e^{i\\Delta k\\,nb}</span>. For <span class=\"fl-inline\">\\Delta k=2\\pi/b</span> it equals one for <b>every</b> integer <span class=\"fl-inline\">n</span>. A half-sized shift instead gives <span class=\"fl-inline\">(-1)^n</span> and changes the relative sign of neighboring amplitudes.</p>",
  "other": {
   "A": "<p>An extra phase <span class=\"fl-inline\">\\pi</span> per step multiplies site <span class=\"fl-inline\">n</span> by <span class=\"fl-inline\">(-1)^n</span>. It preserves the even sites and flips the odd ones.</p>",
   "B": "<p>Doubling <i>k</i> is not a reciprocal translation except at isolated special values.</p>",
   "C": "<p>Adding <i>b</i> to <i>k</i> is dimensionally invalid because <i>b</i> has units of length.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 4,
  "why": "<p>The cosine ranges from <span class=\"fl-inline\">-1</span> to <span class=\"fl-inline\">+1</span>. The on-site energy shifts both extrema equally and cancels in their difference.</p><span class=\"fl-display\">W=(E_0+2A)-(E_0-2A)=4A.</span><p>This is the full infinite-chain width. An odd finite ring can miss the upper extremum.</p>",
  "other": {
   "A": "<p><i>2A</i> is the half-width from <i>E<sub>0</sub></i> to one edge, not the full edge-to-edge span.</p>",
   "B": "<p>The hopping strength alone omits the two neighbors and the change of sign between the extrema.</p>",
   "D": "<p>The separation already counts the excursions above and below <span class=\"fl-inline\">E_0</span>. Doubling that separation counts them twice.</p>"
  }
 },
 "MCQ-07": {
  "answer": "C",
  "page": 5,
  "why": "<p>The envelope follows the slope of <span class=\"fl-inline\">\\omega(k)=E(k)/\\hbar</span>. Differentiate the band energy, keeping the lattice spacing <span class=\"fl-inline\">b</span> from the chain rule.</p><span class=\"fl-display\">v_g=\\frac1\\hbar\\frac{d}{dk}\\big[E_0-2A\\cos(kb)\\big]=\\frac{2Ab}{\\hbar}\\sin(kb).</span><p>The result reverses sign under <span class=\"fl-inline\">k\\to-k</span> and has units of length per time.</p>",
  "other": {
   "A": "<p><i>E/(</i>ℏ <i>k)</i> is a phase velocity and does not track a narrow packet envelope.</p>",
   "B": "<p>Differentiating the cosine gives a sine and supplies the missing factor <i>b</i>.</p>",
   "D": "<p>That expression is neither the exact derivative nor dimensionally a velocity over the full zone.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 5,
  "why": "<p>Expand <span class=\"fl-inline\">\\cos(kb)</span> through second order about <span class=\"fl-inline\">k=0</span>. The energy measured up from the minimum is</p><span class=\"fl-display\">E-E_{\\min}\\simeq Ab^2k^2=\\frac{\\hbar^2k^2}{2m^*}.</span><p>Thus <span class=\"fl-inline\">m^*=\\hbar^2/(2Ab^2)</span>. Stronger hopping increases the curvature and reduces the mass.</p>",
  "other": {
   "A": "<p><i>2Ab<sup>2</sup>/</i>ℏ<i><sup>2</sup></i> is the inverse mass, not the mass.</p>",
   "B": "<p>The units of <span class=\"fl-inline\">A/b^2</span> are mass per time squared. Matching the coefficient of <span class=\"fl-inline\">k^2</span> requires a factor of <span class=\"fl-inline\">\\hbar^2</span>.</p>",
   "C": "<p>ℏ<i>/(Ab)</i> has time per length rather than mass units.</p>"
  }
 },
 "MCQ-09": {
  "answer": "C",
  "page": 5,
  "why": "<p>For hopping <span class=\"fl-inline\">-A</span> the slope is <span class=\"fl-inline\">dE/dk=2Ab\\sin(kb)</span>. At <span class=\"fl-inline\">kb=\\pi</span> this is zero, although <span class=\"fl-inline\">E=E_0+2A</span>. Group velocity measures the slope divided by <span class=\"fl-inline\">\\hbar</span>, so a state can have high energy and zero velocity.</p>",
  "other": {
   "A": "<p>The alternating upper-edge Bloch amplitudes are nonzero even though their envelope velocity vanishes.</p>",
   "B": "<p>The upper-edge energy is <i>E<sub>0</sub>+2A</i> and is not generally zero.</p>",
   "D": "<p>The zone-boundary wave number is an allowed translation eigenvalue.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 5,
  "why": "<p>A single Bloch state has constant site probability along a uniform chain. To localize a packet, arrange the relative phases of several wave numbers so the amplitudes reinforce near one site and cancel farther away.</p><span class=\"fl-display\">C_n(t)=\\sum_k a_k e^{i(knb-E(k)t/\\hbar)}.</span><p>The different energy phases then move or reshape the packet.</p>",
  "other": {
   "B": "<p>Discarding phases creates a mixture and cannot reproduce coherent packet translation or interference.</p>",
   "C": "<p>A single-<i>k</i> Bloch state has stationary site probabilities and is not a localized packet.</p>",
   "D": "<p>A packet on a finite lattice can be normalized by summing its site probabilities.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 6,
  "why": "<p>Two narrow parts of a packet separated by <span class=\"fl-inline\">\\Delta k</span> acquire a relative velocity <span class=\"fl-inline\">\\Delta v\\simeq E''(k_0)\\Delta k/\\hbar</span>. Over time <span class=\"fl-inline\">t</span> they separate by about <span class=\"fl-inline\">t\\Delta v</span>. A perfectly linear dispersion would move every part together and preserve the shape.</p>",
  "other": {
   "A": "<p>Hermitian hopping conserves total probability; it redistributes rather than loses norm.</p>",
   "C": "<p>A phase common to every <i>k</i> component cannot change their relative phases or packet width.</p>",
   "D": "<p>Initial normalization fixes total probability but does not cause later spreading.</p>"
  }
 },
 "MCQ-12": {
  "answer": "A",
  "page": 6,
  "why": "<p>Along each axis <span class=\"fl-inline\">i</span> the two neighbors give <span class=\"fl-inline\">-A(e^{ik_i b}+e^{-ik_i b})=-2A\\cos(k_i b)</span>. Add the three pairs. At <span class=\"fl-inline\">\\mathbf k=0</span> the total is <span class=\"fl-inline\">E_0-6A</span>, counting all six nearest neighbors once.</p>",
  "other": {
   "B": "<p>Keeping only the <i>x</i> cosine omits the four neighbors along <i>y</i> and <i>z</i>.</p>",
   "C": "<p>Separate neighbor pairs generate a sum of cosines, not one cosine of the component sum.</p>",
   "D": "<p>A linear function of <b><i>k</i></b> is not reciprocal-periodic and is not the tight-binding spectrum.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 7,
  "why": "<p>Write <span class=\"fl-inline\">\\mathbf q=\\mathbf k-\\mathbf k_0</span> near a smooth extremum. Its first derivatives vanish, so the leading energy change is generally quadratic.</p><span class=\"fl-display\">(m^{*-1})_{ij}=\\frac1{\\hbar^2}\\frac{\\partial^2 E}{\\partial k_i\\partial k_j}\\bigg|_{\\mathbf k_0}.</span><p>This symmetric tensor records both the principal curvatures and their directions. A single number cannot encode three different curvatures.</p>",
  "other": {
   "A": "<p>A single scalar cannot encode direction-dependent curvature in an anisotropic crystal.</p>",
   "C": "<p>A position-probability tensor contains no second derivatives of band energy.</p>",
   "D": "<p>Integer site labels alone do not determine dynamical mass response.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 7,
  "why": "<p>With <span class=\"fl-inline\">\\Delta E=E-E_{\\min}&gt;0</span>, the isotropic approximation gives</p><span class=\"fl-display\">|\\mathbf k-\\mathbf k_0|^2=\\frac{2m^*\\Delta E}{\\hbar^2}.</span><p>All allowed wave vectors are the same distance from <span class=\"fl-inline\">\\mathbf k_0</span>. The surface is a sphere that contracts to a point at the minimum.</p>",
  "other": {
   "B": "<p>A real-space sample cube is unrelated to the constant-energy surface in k space.</p>",
   "C": "<p>Only the exact minimum is one point; energies just above it form a finite surface.</p>",
   "D": "<p>A hyperbola or hyperboloid arises from mixed-sign curvature, not a positive isotropic minimum.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 7,
  "why": "<p>Each retained orbital in a unit cell supplies one independent Bloch basis vector for a given <span class=\"fl-inline\">\\mathbf k</span>. With two orbitals the Hamiltonian at each <span class=\"fl-inline\">\\mathbf k</span> is a two-by-two matrix. Its two eigenvalues trace two bands as <span class=\"fl-inline\">\\mathbf k</span> varies, allowing for degeneracies.</p>",
  "other": {
   "A": "<p>One retained orbital supplies one Bloch state per k before spin, not unlimited unrelated values.</p>",
   "C": "<p>A reciprocal-lattice shift relabels the same Bloch pattern and cannot create another band.</p>",
   "D": "<p>Normalization changes amplitudes, not the number of Hamiltonian eigenvalue branches.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 8,
  "why": "<p>Let <span class=\"fl-inline\">E_v</span> be the highest valence energy and <span class=\"fl-inline\">E_c</span> the lowest conduction energy in an ideal two-band crystal. For <span class=\"fl-inline\">E_c&gt;E_v</span> no bulk Bloch state has <span class=\"fl-inline\">E_v&lt;E&lt;E_c</span>. The gap width is <span class=\"fl-inline\">E_c-E_v</span>, independent of whether an available state is occupied.</p>",
  "other": {
   "A": "<p>A spatial crack is a structural defect, whereas a band gap is an interval in the energy spectrum.</p>",
   "B": "<p>Finite-ring k spacing occurs among allowed band states and is not a macroscopic forbidden interval.</p>",
   "D": "<p>A filled band contains allowed occupied states; it is not itself an empty energy interval.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 8,
  "why": "<p>Start with a full band whose opposite velocities cancel. Leave one Bloch state empty. Instead of tracking every occupied state, subtract that missing electron’s contribution from the filled-band total. The vacancy and its transport response are described as a hole.</p>",
  "other": {
   "B": "<p>A positron is a distinct antiparticle; a hole is missing occupancy relative to a filled band.</p>",
   "C": "<p>A hole is a state-space vacancy with measurable transport response, not a literal cavity.</p>",
   "D": "<p>Adding a conduction electron changes charge in the opposite direction from removing a valence electron.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 8,
  "why": "<p>A local perturbation <span class=\"fl-inline\">F|0\\rangle\\langle0|</span> has only one nonzero matrix element in the site basis. The equation at the defect becomes</p><span class=\"fl-display\">EC_0=(E_0+F)C_0-A(C_{-1}+C_1).</span><p>All other sites keep the original on-site energy and the bonds retain their hopping strength.</p>",
  "other": {
   "A": "<p>Changing every site would create a new periodic crystal rather than one local impurity.</p>",
   "B": "<p>The defect changes on-site energy, not the geometric lattice spacing.</p>",
   "D": "<p>State normalization remains the usual sum of squared amplitudes.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 9,
  "why": "<p>For <span class=\"fl-inline\">0&lt;kb&lt;\\pi</span> and hopping <span class=\"fl-inline\">-A</span> with <span class=\"fl-inline\">A&gt;0</span>, the <span class=\"fl-inline\">+k</span> wave has positive velocity and the <span class=\"fl-inline\">-k</span> wave has negative velocity. For unit incidence from the left the left lead carries both contributions,</p><span class=\"fl-display\">C_n=e^{iknb}+\\beta e^{-iknb}\\quad(n&lt;0).</span><p>The reflected amplitude <span class=\"fl-inline\">\\beta</span> can vanish when the defect is absent.</p>",
  "other": {
   "A": "<p>Without an incident component, the left-side ansatz cannot represent the stated scattering preparation.</p>",
   "C": "<p>Exponentially growing or decaying tails describe complex-k bound solutions, not a real-k incident beam.</p>",
   "D": "<p>Scattering alternatives reaching one site must be combined as amplitudes before probabilities are formed.</p>"
  }
 },
 "MCQ-20": {
  "answer": "D",
  "page": 9,
  "why": "<p>The ordinary hopping equations at <span class=\"fl-inline\">n=-1</span> and <span class=\"fl-inline\">n=1</span> extend both lead solutions to site zero. There the phase factors equal one. The left continuation gives <span class=\"fl-inline\">C_0=1+\\beta</span>, while the right gives <span class=\"fl-inline\">C_0=\\gamma</span>. They must coincide.</p>",
  "other": {
   "A": "<p><i>1+β</i> is an amplitude relation; replacing <i>β</i> by <i>R</i> confuses complex amplitudes with probabilities.</p>",
   "B": "<p>The Hamiltonian trace imposes no local matching identity between scattering coefficients.</p>",
   "C": "<p>The unique defect-site amplitude couples <i>β</i> and <i>γ</i>, so they are not independent.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 10,
  "why": "<p>Use <span class=\"fl-inline\">C_0=1+\\beta=\\gamma</span> at the shifted site. Substituting the neighbors and <span class=\"fl-inline\">E-E_0=-2A\\cos(kb)</span> leaves</p><span class=\"fl-display\">2iA\\sin(kb)\\,\\beta=F(1+\\beta).</span><p>Collecting the terms in <span class=\"fl-inline\">\\beta</span> gives <span class=\"fl-inline\">\\beta=-F/[F-2iA\\sin(kb)]</span>. The reflected probability is the squared magnitude of this complex ratio.</p>",
  "other": {
   "A": "<p>That real expression is <i>R=|β|<sup>2</sup></i>, not <i>β</i> itself.</p>",
   "B": "<p>An energy shift cannot be added to a dimensionless one. The scattering solution also depends on the wave number.</p>",
   "D": "<p>A bare Bloch phase ignores the defect strength and matching equation.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 10,
  "why": "<p>For real <span class=\"fl-inline\">F</span> and identical leads, put <span class=\"fl-inline\">s=2A\\sin(kb)</span>. The squared amplitudes give</p><span class=\"fl-display\">R=\\frac{F^2}{F^2+s^2},\\qquad T=\\frac{s^2}{F^2+s^2}.</span><p>Their numerators add to the common denominator, so the outgoing flux accounts for the full incident flux. With <span class=\"fl-inline\">F=0</span> the entire flux is transmitted.</p>",
  "other": {
   "A": "<p><i>R-T=1</i> already fails the zero-defect limit <i>R=0</i>, <i>T=1</i>.</p>",
   "B": "<p>The energy <span class=\"fl-inline\">|F|</span> has units, whereas the sum of current fractions is dimensionless.</p>",
   "D": "<p>Unit reflection and unit transmission together would require twice the available incident current.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 10,
  "why": "<p>Put <span class=\"fl-inline\">u=\\kappa b&gt;0</span> for the decaying tail. The bulk equation gives <span class=\"fl-inline\">E-E_0=-2A\\cosh u</span>, while matching requires <span class=\"fl-inline\">F=-2A\\sinh u</span>. Eliminate <span class=\"fl-inline\">u</span> with <span class=\"fl-inline\">\\cosh^2u-\\sinh^2u=1</span>.</p><span class=\"fl-display\">(E-E_0)^2=4A^2+F^2.</span><p>Only the negative root lies below the lower band edge, as an attractive shift requires.</p>",
  "other": {
   "A": "<p>Real <i>k</i> in the band produces an extended propagating state, not a normalizable impurity state.</p>",
   "B": "<p>The plus square-root energy is the repulsive above-band state for <i>F&gt;0</i>.</p>",
   "C": "<p><i>E<sub>0</sub>+F</i> is only a strong-defect approximation, not the exact eigenvalue.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 11,
  "why": "<p>Use the outward form <span class=\"fl-inline\">e^{ik|n|b}</span> so both sides use the distance from the origin. With <span class=\"fl-inline\">k=i\\kappa</span> this becomes <span class=\"fl-inline\">e^{-\\kappa |n|b}</span>. For <span class=\"fl-inline\">\\kappa&gt;0</span> the sum of squared amplitudes converges and <span class=\"fl-inline\">E=E_0-2A\\cosh(\\kappa b)</span> lies below the band.</p>",
  "other": {
   "A": "<p>A real Brillouin-zone <i>k</i> gives oscillatory propagation rather than exponential localization.</p>",
   "C": "<p>With the absolute distance in the exponent, a negative imaginary part produces exponential growth on <b>both</b> sides.</p>",
   "D": "<p>Analytic continuation is precisely how the decaying lattice solution is obtained.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 11,
  "why": "<p>At a physical bound-state pole the matching equations have a nonzero solution even after the incoming wave is set to zero. The outgoing waves have continued into decaying tails. This gives a normalizable eigenstate of the same defect Hamiltonian.</p>",
  "other": {
   "B": "<p>A denominator zero on a growing branch violates the bound-state boundary condition.</p>",
   "C": "<p>At a pole the scattering representation is singular; it does not require both physical probabilities to vanish.</p>",
   "D": "<p>A reciprocal-lattice relabeling is not a defect-induced spectral pole.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 11,
  "why": "<p>The overlap <span class=\"fl-inline\">\\langle m|n\\rangle=\\delta_{mn}</span> removes all cross terms from the norm. For example, amplitudes <span class=\"fl-inline\">1/\\sqrt2</span> and <span class=\"fl-inline\">i/\\sqrt2</span> give two probabilities of <span class=\"fl-inline\">1/2</span>, even though the unconjugated squares add to zero.</p><span class=\"fl-display\">\\langle\\psi|\\psi\\rangle=\\sum_n C_n^*C_n=\\sum_n |C_n|^2=1.</span>",
  "other": {
   "A": "<p>Adding unsquared amplitudes tests interference and is not a normalized total probability.</p>",
   "B": "<p>Without complex conjugation, the sum can be complex and is not a norm.</p>",
   "C": "<p>The number of bonds is a property of the graph, not the packet's probability.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 12,
  "why": "<p>Without hopping, each site solves <span class=\"fl-inline\">i\\hbar\\dot C_n=E_0C_n</span> independently. Its amplitude becomes <span class=\"fl-inline\">C_n(0)e^{-iE_0t/\\hbar}</span>, so a site initially empty stays empty and every site probability stays fixed.</p>",
  "other": {
   "B": "<p>With <i>A=0</i>, no off-diagonal term can spread amplitude between sites.</p>",
   "C": "<p>The bandwidth is <i>4A</i>, so it collapses rather than grows when <i>A→0</i>.</p>",
   "D": "<p>The lattice spacing <i>b</i> is a geometric parameter and is not set to zero by removing hopping.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 12,
  "why": "<p>Each step contributes the same multiplicative factor. Iterating gives <span class=\"fl-inline\">C_{n+N}=(e^{ikb})^NC_n=e^{ikNb}C_n</span>. At <span class=\"fl-inline\">kb=\\pi</span> an even number of steps restores the amplitude, while an odd number reverses its sign.</p>",
  "other": {
   "A": "<p>N translations multiply the one-cell phase N times, producing the exponential shown.</p>",
   "C": "<p>N plus ikb is a truncated algebraic expression, not exact translation composition.</p>",
   "D": "<p>The factor equals one when <span class=\"fl-inline\">kNb</span> is an integer multiple of <span class=\"fl-inline\">2\\pi</span>. A general wave number need not satisfy this condition.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 12,
  "why": "<p>At <span class=\"fl-inline\">k=0</span> all site amplitudes are in phase. Each of the two neighbors lowers the energy by <span class=\"fl-inline\">A</span>, giving <span class=\"fl-inline\">E_0-2A</span>. For positive <span class=\"fl-inline\">A</span> this is the band minimum.</p>",
  "other": {
   "B": "<p>The upper edge <span class=\"fl-inline\">E_0+2A</span> occurs for alternating signs at <span class=\"fl-inline\">kb=\\pi</span>.</p>",
   "C": "<p>The band center <span class=\"fl-inline\">E_0</span> occurs when the two neighbor terms cancel at <span class=\"fl-inline\">kb=\\pi/2</span>.</p>",
   "D": "<p>The shift would be <span class=\"fl-inline\">-A</span> with one equal neighbor. There are two such terms in the bulk.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 13,
  "why": "<p>Closing the ring requires <span class=\"fl-inline\">e^{ikNb}=1</span>, so <span class=\"fl-inline\">k_m=2\\pi m/(Nb)</span>. Increasing <span class=\"fl-inline\">m</span> by <span class=\"fl-inline\">N</span> adds one reciprocal lattice vector <span class=\"fl-inline\">2\\pi/b</span>. Hence <span class=\"fl-inline\">m=0,\\ldots,N-1</span> supplies exactly <span class=\"fl-inline\">N</span> different patterns.</p>",
  "other": {
   "B": "<p>An <i>N</i>-dimensional site space supplies only <i>N</i> independent translation eigenvectors.</p>",
   "C": "<p>Two <i>k</i> values suffice only for a two-site ring, not arbitrary <i>N</i>.</p>",
   "D": "<p>Equivalent sites do not collapse the Hilbert space; translation symmetry organizes its <i>N</i> states.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 13,
  "why": "<p>Both extrema move toward the unchanged center because <span class=\"fl-inline\">E(k)-E_0=-2A\\cos(kb)</span>. Halving <span class=\"fl-inline\">A</span> halves each energy offset and reduces the width from <span class=\"fl-inline\">4A</span> to <span class=\"fl-inline\">2A</span>. In the zero-hopping limit all site energies coincide.</p>",
  "other": {
   "A": "<p>Changing <i>A</i> changes curvature and width, not merely the common band center.</p>",
   "B": "<p>Because the width is <i>4A</i>, reducing <i>A</i> cannot widen the band.</p>",
   "D": "<p>The <i>N</i> stationary states remain; their energies become degenerate when <i>A→0</i>.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 13,
  "why": "<p>In the first zone <span class=\"fl-inline\">-\\pi\\le kb\\le\\pi</span> the speed is <span class=\"fl-inline\">(2Ab/\\hbar)|\\sin(kb)|</span>. Its maximum occurs where the sine has magnitude one, at <span class=\"fl-inline\">kb=\\pm\\pi/2</span>. The two packets move in opposite directions at equal speed.</p>",
  "other": {
   "A": "<p>At both edges <i>sin(kb)=0</i>, so neither edge gives the maximum speed.</p>",
   "B": "<p>At <i>k=0</i> the lower-edge group velocity vanishes.</p>",
   "D": "<p><i>sin(kb)</i> varies across the zone, so the speed cannot be uniform.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 14,
  "why": "<p>Differentiating twice gives <span class=\"fl-inline\">d^2E/dk^2=2Ab^2\\cos(kb)</span>. At the upper edge <span class=\"fl-inline\">kb=\\pi</span> this becomes <span class=\"fl-inline\">-2Ab^2</span>. A small displacement in either direction lowers the energy, as a maximum requires.</p>",
  "other": {
   "A": "<p>The upper cosine-band edge has negative second derivative for <i>A&gt;0</i>.</p>",
   "B": "<p>Curvature vanishes only at inflection points, not throughout the band.</p>",
   "C": "<p>A real Hermitian band has real curvature; no imaginary mass is required.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 14,
  "why": "<p>Insert <span class=\"fl-inline\">k=\\pi/b</span> into the translation rule. Then <span class=\"fl-inline\">C_{n+1}=e^{i\\pi}C_n=-C_n</span>. Probabilities are equal on neighboring sites, while the amplitudes return to their original phase after two steps.</p>",
  "other": {
   "B": "<p>At the upper edge, neighboring amplitudes differ by a phase <i>π</i> and therefore alternate sign.</p>",
   "C": "<p>A nonzero Bloch eigenstate cannot have every amplitude zero.</p>",
   "D": "<p>Ring parity affects whether the exact boundary <i>k</i> is sampled, not the local phase relation when it is present.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 14,
  "why": "<p>Write <span class=\"fl-inline\">q=k-k_0</span>. Keeping the linear change in energy makes the varying part of the phase</p><span class=\"fl-display\">qx-qE'(k_0)t/\\hbar=q(x-v_gt).</span><p>The envelope therefore translates at <span class=\"fl-inline\">v_g=E'(k_0)/\\hbar</span> to this order. A common energy shift changes the overall phase only.</p>",
  "other": {
   "A": "<p><i>E<sub>0</sub>/b</i> is not an energy derivative and has the wrong velocity dependence.</p>",
   "B": "<p>A common phase changes no envelope position.</p>",
   "D": "<p>Bandwidth limits possible speeds but does not select the speed of a chosen central <i>k</i>.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 15,
  "why": "<p>Over a narrow interval <span class=\"fl-inline\">|k-k_0|\\lesssim\\Delta k</span>, the first neglected energy term in a quadratic expansion is typically <span class=\"fl-inline\">E'''(k_0)(\\Delta k)^3/6</span>. A useful time-dependent test is</p><span class=\"fl-display\">\\frac{|E'''(k_0)|(\\Delta k)^3t}{6\\hbar}\\ll1.</span><p>Even a small energy error can accumulate a large phase over a long time. If the third derivative vanishes, check the next nonzero term.</p>",
  "other": {
   "A": "<p>A broad distribution samples nonquadratic dispersion and defeats one local Taylor expansion.</p>",
   "B": "<p>With <i>A=0</i> the band is flat, so no dispersion-induced spreading occurs.</p>",
   "C": "<p>One site has no spatial envelope or range of <i>k</i> velocities to compare.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 15,
  "why": "<p>A narrow packet samples the change <span class=\"fl-inline\">\\delta E=\\nabla_{\\mathbf k}E\\cdot\\delta\\mathbf k</span>. In the wave phase this combines with <span class=\"fl-inline\">\\delta\\mathbf k\\cdot\\mathbf r</span> to translate the envelope with</p><span class=\"fl-display\">\\mathbf v_g=\\frac1\\hbar\\nabla_{\\mathbf k}E.</span><p>For the cubic cosine band each component is <span class=\"fl-inline\">v_i=(2Ab/\\hbar)\\sin(k_i b)</span>.</p>",
  "other": {
   "A": "<p>Multiplying probabilities gives a dimensionless number. A velocity needs both a direction and units of length per time.</p>",
   "B": "<p>A position-space gradient gives force from a potential, not band velocity.</p>",
   "C": "<p>Componentwise <i>E/</i> <b><i>k</i></b> is a phase-velocity construction, not the vector derivative.</p>"
  }
 },
 "MCQ-38": {
  "answer": "C",
  "page": 15,
  "why": "<p>When the three principal curvatures are nearly equal and nonzero, the quadratic energy change is approximately <span class=\"fl-inline\">\\hbar^2|\\mathbf q|^2/(2m^*)</span>. Rotating <span class=\"fl-inline\">\\mathbf q</span> then leaves the energy nearly unchanged. A saddle has curvatures of opposite signs and fails this test.</p>",
  "other": {
   "A": "<p>A saddle has mixed curvature signs and cannot be represented by one scalar effective mass.</p>",
   "B": "<p>Outside a band there is no propagating local extremum to approximate this way.</p>",
   "D": "<p>Zero hopping makes a flat band with divergent, not ordinary finite, effective mass.</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 16,
  "why": "<p>With positive principal masses <span class=\"fl-inline\">m_i^*</span>, the energy above the minimum is <span class=\"fl-inline\">\\Delta E=\\sum_i\\hbar^2q_i^2/(2m_i^*)</span>. The intercept along axis <span class=\"fl-inline\">i</span> is <span class=\"fl-inline\">\\sqrt{2m_i^*\\Delta E}/\\hbar</span>. Unequal intercepts turn the sphere into an ellipsoid, longest along the heaviest mass.</p>",
  "other": {
   "A": "<p>Unequal positive principal curvatures give an ellipsoid.</p>",
   "C": "<p>Away from the exact extremum, the energy gradient and velocity are generally nonzero.</p>",
   "D": "<p>Anisotropic curvature does not by itself destroy lattice translation symmetry.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 16,
  "why": "<p>At a crossing of two bare bands at energy <span class=\"fl-inline\">E_*</span>, a nonzero coupling <span class=\"fl-inline\">V</span> between the states changes the eigenvalue condition to</p><span class=\"fl-display\">(E_*-E)^2-|V|^2=0.</span><p>The roots <span class=\"fl-inline\">E_*\\pm|V|</span> are split by <span class=\"fl-inline\">2|V|</span>. This avoided crossing opens a local gap, although other states may still occur at those energies elsewhere.</p>",
  "other": {
   "A": "<p>Compatible-state coupling causes level repulsion rather than forcing an exact crossing.</p>",
   "C": "<p>Hybridization preserves the underlying lattice periodicity.</p>",
   "D": "<p>Bloch hybrid states remain extended in a perfect crystal; coupling alone does not pin them to one site.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 16,
  "why": "<p>In the nearest-neighbor chain, <span class=\"fl-inline\">|\\cos(kb)|\\le1</span> confines the energy to <span class=\"fl-inline\">[E_0-2A,E_0+2A]</span> for real <span class=\"fl-inline\">k</span>. Changing <span class=\"fl-inline\">k</span> by <span class=\"fl-inline\">2\\pi/b</span> repeats the same energy. A decaying state in a gap would require different conditions, such as a defect.</p>",
  "other": {
   "B": "<p>Adding a reciprocal-lattice vector leaves both the site pattern and energy unchanged.</p>",
   "C": "<p>Within one isolated band, every k maps to an energy between that band's edges.</p>",
   "D": "<p>Renormalization rescales a state and cannot move its eigenvalue into a gap.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 17,
  "why": "<p>Measure the charge relative to a filled band. Removing one electron changes the charge by <span class=\"fl-inline\">-(-e)=+e</span>. If the missing electron had velocity <span class=\"fl-inline\">\\mathbf v</span>, deleting its current contribution leaves <span class=\"fl-inline\">+e\\mathbf v/\\mathcal V</span> in volume <span class=\"fl-inline\">\\mathcal V</span>.</p>",
  "other": {
   "A": "<p>Removing a negative electron contribution leaves a positive charge response relative to the full band.</p>",
   "B": "<p>A valence hole contributes to current and is not transport-neutral.</p>",
   "C": "<p>The hole charge is real in response measurements even though the hole is a quasiparticle.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 17,
  "why": "<p>For a normalized state the impurity contributes <span class=\"fl-inline\">\\Delta\\langle H\\rangle=F|C_0|^2</span> at fixed amplitudes. The defect lowers the energy when <span class=\"fl-inline\">F&lt;0</span>, favoring a state near site zero. Its bound energy lies below the lower band edge.</p>",
  "other": {
   "A": "<p>Positive F produces an above-band alternating bound state, not the below-band attractive state.</p>",
   "C": "<p>The two signs localize states at opposite band extrema rather than giving identical below-band solutions.</p>",
   "D": "<p>Negative F supplies the attractive on-site shift required for the lower bound state.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 17,
  "why": "<p>With the source on the left, no wave arrives from the right. The transmitted lead therefore carries <span class=\"fl-inline\">C_n=\\gamma e^{iknb}</span> for <span class=\"fl-inline\">n&gt;0</span> in the positive-velocity branch. Adding <span class=\"fl-inline\">e^{-iknb}</span> there would introduce a second incoming beam.</p>",
  "other": {
   "A": "<p>A second incident wave would be a different two-sided preparation.</p>",
   "C": "<p>A left-moving wave on the right side travels toward the defect rather than away from it.</p>",
   "D": "<p>In a lead with nonzero nearest-neighbor hopping, the stationary equation at a neighboring empty site would require the isolated amplitude to vanish as well.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 18,
  "why": "<p>With identical leads, take the modulus squared <b>after</b> adding the amplitudes.</p><span class=\"fl-display\">T=|1+\\beta|^2=1+R+2\\operatorname{Re}\\beta.</span><p>For a real lossless defect, flux conservation requires <span class=\"fl-inline\">T=1-R</span>, so <span class=\"fl-inline\">\\operatorname{Re}\\beta=-R</span>. The expression <span class=\"fl-inline\">1+R</span> misses the interference term whenever there is reflection.</p>",
  "other": {
   "A": "<p>The cross term in <i>|1+β|<sup>2</sup></i> prevents <i>T</i> from equaling <i>1+R</i>.</p>",
   "B": "<p>Amplitudes can be complex and signed, whereas probabilities are nonnegative modulus squares.</p>",
   "C": "<p>For a very large shift <span class=\"fl-inline\">\\beta\\to-1</span>, so <span class=\"fl-inline\">T\\to0</span> whereas <span class=\"fl-inline\">1+R\\to2</span>.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 18,
  "why": "<p>With <span class=\"fl-inline\">F=0</span> the chain is periodic through the origin. The matching equation becomes <span class=\"fl-inline\">2iA\\sin(kb)\\,\\beta=0</span>. Inside the band the prefactor is nonzero, forcing <span class=\"fl-inline\">\\beta=0</span> and <span class=\"fl-inline\">\\gamma=1</span>. At an exact band edge the incoming flux would vanish.</p>",
  "other": {
   "B": "<p>Substituting <i>F=0</i> makes the numerator vanish, so <i>β</i> cannot become one.</p>",
   "C": "<p>Zero defect removes rather than creates a scattering pole, so <i>β</i> cannot diverge.</p>",
   "D": "<p><i>β</i> is the reflected amplitude, not the transmitted probability.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 19,
  "why": "<p>With the same density normalization, a traveling wave carries current proportional to its group velocity times its squared amplitude. Thus <span class=\"fl-inline\">T=(|v_{\\rm out}|/|v_{\\rm in}|)|\\gamma|^2</span>. A local defect leaves the two leads identical, giving equal speeds at the same energy and a ratio of one.</p>",
  "other": {
   "A": "<p>Velocity is essential to probability current in general interfaces.</p>",
   "C": "<p>A stationary scattering state can carry current. The velocity vanishes at the band edges, where ordinary incident flux ratios need special care.</p>",
   "D": "<p>The defect does not set every channel velocity to an arbitrary unit value.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 19,
  "why": "<p>For <span class=\"fl-inline\">|F|\\ll A</span>, expand the bound energy about zero shift.</p><span class=\"fl-display\">E_b=E_0-\\sqrt{4A^2+F^2}\\simeq E_0-2A-\\frac{F^2}{4A}.</span><p>The last term is negative and tends to zero quadratically. The state approaches the bottom of the band from below.</p>",
  "other": {
   "B": "<p>The upper edge belongs to the positive-<i>F</i> alternating branch, not weak negative <i>F</i>.</p>",
   "C": "<p>The binding energy vanishes at the lower edge, not at the band center.</p>",
   "D": "<p>The level remains finite rather than running to negative infinity as <i>F→0<sup>−</sup></i>.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 19,
  "why": "<p>In the shallow limit <span class=\"fl-inline\">2A\\sinh(\\kappa b)=|F|</span> reduces to <span class=\"fl-inline\">2A\\kappa b\\simeq|F|</span>. The amplitude decay length is therefore</p><span class=\"fl-display\">\\xi=1/\\kappa\\simeq2Ab/|F|.</span><p>Halving a small attraction roughly doubles the distance over which the amplitude falls by a factor of <span class=\"fl-inline\">e</span>.</p>",
  "other": {
   "A": "<p>Weak attraction gives <i>κ→0</i> and therefore a diverging localization length <i>1/κ</i>.</p>",
   "B": "<p>Localization length changes continuously with <i>F</i>.</p>",
   "C": "<p>The decay length is a real positive spatial scale on the physical branch.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 20,
  "why": "<p>Check the sign of <span class=\"fl-inline\">\\operatorname{Im}k</span> in the outward factor <span class=\"fl-inline\">e^{ik|n|b}</span>. Only a positive imaginary part makes both tails decay. Then verify the sign of <span class=\"fl-inline\">F</span> in <span class=\"fl-inline\">F=2iA\\sin(kb)</span> to distinguish the lower and upper bound states.</p>",
  "other": {
   "A": "<p>Every complex root still requires a normalizability and sheet test.</p>",
   "B": "<p>Real <i>k</i> inside the band describes scattering continuum states rather than a bound pole.</p>",
   "C": "<p>The defect equation is the condition that connects the pole to the Hamiltonian and cannot be discarded.</p>"
  }
 },
 "FRQ-01": {
  "page": 20,
  "why": "<p><b>(a)</b> Take localized orthonormal states with <span class=\"fl-inline\">\\langle n|m\\rangle=\\delta_{nm}</span>. Initially neglect overlap with other bands and all hopping beyond adjacent sites. For a normalizable packet,</p><span class=\"fl-display\">|\\psi(t)\\rangle=\\sum_n C_n(t)|n\\rangle,\\qquad \\sum_n|C_n(t)|^2=1.</span><p>The infinite plane-wave trial used for the dispersion can be understood in a large periodic box.</p><p><b>(b)</b> The projected evolution is <span class=\"fl-inline\">i\\hbar\\dot C_n=\\sum_m H_{nm}C_m</span>. The diagonal element is <span class=\"fl-inline\">E_0</span> and the two equal adjacent elements are <span class=\"fl-inline\">-A</span>. Thus</p><span class=\"fl-display\">i\\hbar\\dot C_n=E_0 C_n-A(C_{n-1}+C_{n+1}).</span><p>Starting at one site, both empty adjacent sites initially acquire the same derivative <span class=\"fl-inline\">iA/\\hbar</span> times the occupied amplitude.</p><p><b>(c)</b> Use <span class=\"fl-inline\">\\dot\\rho_n=2\\operatorname{Re}(C_n^*\\dot C_n)</span>. The real on-site energy gives only a phase. Substitution of the neighbors gives</p><span class=\"fl-display\">\\dot\\rho_n=-\\frac{2A}{\\hbar}\\operatorname{Im}\\left[C_n^*(C_{n-1}+C_{n+1})\\right].</span><p>Define the current as positive for transport to the right,</p><span class=\"fl-display\">J_{n\\to n+1}=\\frac{2A}{\\hbar}\\operatorname{Im}(C_n^* C_{n+1}).</span><p>Since conjugation reverses the imaginary part, the first neighbor term is <span class=\"fl-inline\">+J_{n-1\\to n}</span> and the second is <span class=\"fl-inline\">-J_{n\\to n+1}</span>. Internal bond currents cancel in the total sum, conserving probability with no boundary loss.</p><p><b>(d)</b> Extra hopping adds <span class=\"fl-inline\">-B(C_{n-2}+C_{n+2})</span> to the right side of part (b). For <span class=\"fl-inline\">C_n\\propto e^{i(knb-Et/\\hbar)}</span> the ratios at the two new neighbors are <span class=\"fl-inline\">e^{\\pm 2ikb}</span>. Their sum gives</p><span class=\"fl-display\">E(k)=E_0-2A\\cos(kb)-2B\\cos(2kb).</span><p>A local continuity equation with <span class=\"fl-inline\">B\\ne0</span> must also include currents carried by bonds that skip a site.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the site basis. State the coupling range. Expand and normalize the packet.</li><li><b>Part (b), 3 points.</b> Project onto one site. Use the three nonzero entries. Give the signed recurrence.</li><li><b>Part (c), 3 points.</b> Differentiate the site probability. Derive the directed bond current with its sign. Form the local balance and sum over sites.</li><li><b>Part (d), 3 points.</b> Add both second neighbors. Evaluate their phase shifts. Obtain the extra cosine term.</li></ul><h4>Alternative approach</h4><p>The continuity relation also follows from the commutator of the Hamiltonian with the site projector <span class=\"fl-inline\">|n\\rangle\\langle n|</span>. A reversed current convention requires reversing the stated balance.</p><h4>Common errors</h4><p>Conservation of the total norm alone does not identify the directed current. Reversing the order of the two amplitudes inside the conjugate product changes its sign.</p>"
 },
 "FRQ-02": {
  "page": 21,
  "why": "<p><b>(a)</b> A translation eigenmode has <span class=\"fl-inline\">C_n=C_0e^{iknb}</span> for integer <span class=\"fl-inline\">n</span>. Advancing the site index by one gives <span class=\"fl-inline\">C_{n+1}=e^{ikb}C_n</span>. For a finite ring the common magnitude can be fixed to <span class=\"fl-inline\">1/\\sqrt N</span> before taking a large-system limit.</p><p><b>(b)</b> In the stationary equation <span class=\"fl-inline\">(E-E_0)C_n=-A(C_{n+1}+C_{n-1})</span>, divide by <span class=\"fl-inline\">C_n</span>. The neighbor phases are reciprocal, so</p><span class=\"fl-display\">E=E_0-A(e^{ikb}+e^{-ikb})</span><span class=\"fl-display\">=E_0-2A\\cos(kb).</span><p><b>(c)</b> Adding <span class=\"fl-inline\">2\\pi/b</span> to <span class=\"fl-inline\">k</span> multiplies the amplitude by <span class=\"fl-inline\">e^{2\\pi in}=1</span> at every site. For <span class=\"fl-inline\">A&gt;0</span>, <span class=\"fl-inline\">k=0</span> gives the lower edge <span class=\"fl-inline\">E_0-2A</span> and <span class=\"fl-inline\">k=\\pi/b</span> gives the upper edge <span class=\"fl-inline\">E_0+2A</span>.</p><p><b>(d)</b> Choose the twist convention <span class=\"fl-inline\">C_{n+N}=e^{i\\phi}C_n</span>. The phase condition <span class=\"fl-inline\">e^{ikNb}=e^{i\\phi}</span> now yields</p><span class=\"fl-display\">k_m=\\frac{2\\pi m+\\phi}{Nb}.</span><p>The entire grid shifts by <span class=\"fl-inline\">\\phi/(Nb)</span> while the dispersion stays fixed. A <span class=\"fl-inline\">2\\pi</span> increase in twist relabels <span class=\"fl-inline\">m</span> by one.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify a plane wave in the site label. Include the spacing in the phase. Give the forward index phase factor.</li><li><b>Part (b), 3 points.</b> Set up both hopping terms. Substitute the two opposite phases. Obtain the cosine dispersion.</li><li><b>Part (c), 3 points.</b> Show phase equivalence for every integer site. Evaluate the lower edge. Evaluate the upper edge.</li><li><b>Part (d), 3 points.</b> Define the twisted boundary condition. Solve it up to integer multiples of a full turn. Give the shift of the allowed wave numbers.</li></ul><h4>Alternative approach</h4><p>Diagonalize the one-step translation on a twisted ring. Its eigenvalues are the <span class=\"fl-inline\">N</span> roots of <span class=\"fl-inline\">e^{i\\phi}</span> in the forward index convention.</p><h4>Common errors</h4><p>A twist is the phase accumulated around the whole ring. Assigning that same phase to every bond overcounts it by a factor of <span class=\"fl-inline\">N</span>.</p>"
 },
 "FRQ-03": {
  "page": 22,
  "why": "<p><b>(a)</b> From <span class=\"fl-inline\">C_{n+N}=C_n</span> obtain <span class=\"fl-inline\">e^{ikNb}=1</span>. Thus <span class=\"fl-inline\">k_m=2\\pi m/(Nb)</span> with <span class=\"fl-inline\">m=0,\\ldots,N-1</span> as a complete set of representatives.</p><p><b>(b)</b> On the ring the normalized vector and its energy are</p><span class=\"fl-display\">C_n^{(m)}=\\frac{e^{2\\pi imn/N}}{\\sqrt N},</span><span class=\"fl-display\">E_m=E_0-2A\\cos(2\\pi m/N).</span><p>Summing the cosines gives zero for <span class=\"fl-inline\">N&gt;1</span>, in agreement with the trace <span class=\"fl-inline\">NE_0</span> for a ring without self-links.</p><p><b>(c)</b> The overlap of modes <span class=\"fl-inline\">m</span> and <span class=\"fl-inline\">r</span> is <span class=\"fl-inline\">N^{-1}\\sum_{n=0}^{N-1}e^{2\\pi i(m-r)n/N}</span>. It is one for equal indices and zero otherwise by the geometric sum. These <span class=\"fl-inline\">N</span> orthogonal modes exhaust the site space. Partners <span class=\"fl-inline\">m</span> and <span class=\"fl-inline\">N-m</span> share an energy. Only <span class=\"fl-inline\">m=0</span> and, for even <span class=\"fl-inline\">N</span>, <span class=\"fl-inline\">m=N/2</span> are self-inverse.</p><p><b>(d)</b> An open uniform chain lacks translation symmetry. Label its sites <span class=\"fl-inline\">1,\\ldots,N</span> and set the fictitious end amplitudes <span class=\"fl-inline\">C_0=C_{N+1}=0</span>. The first node selects a sine, and the second requires</p><span class=\"fl-display\">C_n\\propto\\sin(knb),\\quad k_j=\\frac{j\\pi}{(N+1)b},</span><p>where <span class=\"fl-inline\">j=1,\\ldots,N</span>. The endpoints of the actual chain need not have zero amplitude.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Impose periodicity over <span class=\"fl-inline\">Nb</span>. Solve for the allowed wave numbers. Choose one full set of representatives.</li><li><b>Part (b), 3 points.</b> Use the ring phases. Substitute into the nearest-neighbor energy. Give all <span class=\"fl-inline\">N</span> energies including degeneracy.</li><li><b>Part (c), 3 points.</b> Verify orthogonality and count. Pair opposite wave numbers. Identify both possible exceptions with the parity condition.</li><li><b>Part (d), 3 points.</b> Identify the lost symmetry. Derive the standing waves from the boundary nodes. Give the open-chain grid and index range.</li></ul><h4>Alternative approach</h4><p>Diagonalize the adjacency matrices for the ring and the open chain. Compare the full spectra including repeated energies.</p><h4>Common errors</h4><p>For the open chain the imposed nodes are one step beyond each end. Using <span class=\"fl-inline\">Nb</span> for their separation gives the wrong grid.</p>"
 },
 "FRQ-04": {
  "page": 23,
  "why": "<p><b>(a)</b> For <span class=\"fl-inline\">A&gt;0</span> and <span class=\"fl-inline\">|kb|\\ll1</span>, insert <span class=\"fl-inline\">\\cos(kb)=1-(kb)^2/2+O((kb)^4)</span> into the band energy. This yields</p><span class=\"fl-display\">E(k)=E_0-2A+Ab^2k^2+O(k^4).</span><p><b>(b)</b> Comparing the curvature term with <span class=\"fl-inline\">\\hbar^2 k^2/(2m^*)</span> gives</p><span class=\"fl-display\">m^*=\\frac{\\hbar^2}{2Ab^2}.</span><p>The mass decreases as hopping grows because a larger hopping amplitude makes the band more strongly curved.</p><p><b>(c)</b> Differentiation gives <span class=\"fl-inline\">v_g=2Ab\\sin(kb)/\\hbar\\simeq2Ab^2k/\\hbar=\\hbar k/m^*</span>. The units of <span class=\"fl-inline\">\\hbar^2/(Ab^2)</span> are <span class=\"fl-inline\">\\mathrm{J\\,s^2/m^2}=\\mathrm{kg}</span>. Positive curvature at the minimum gives a positive mass.</p><p><b>(d)</b> Put <span class=\"fl-inline\">k=\\pi/b+q</span> with <span class=\"fl-inline\">|qb|\\ll1</span>. Since <span class=\"fl-inline\">\\cos(\\pi+qb)=-\\cos(qb)</span>,</p><span class=\"fl-display\">E=E_0+2A-Ab^2q^2+O(q^4).</span><p>The electron mass there is <span class=\"fl-inline\">-\\hbar^2/(2Ab^2)</span>. The sign describes the response near a maximum.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> State the small dimensionless parameter. Expand the cosine. Keep the lower edge and the quadratic correction.</li><li><b>Part (b), 3 points.</b> Match quadratic coefficients. Solve for the mass. Retain the factor of two and the spacing squared.</li><li><b>Part (c), 3 points.</b> Differentiate the exact dispersion. Recover the low-wave-number velocity. Verify dimensions and curvature sign.</li><li><b>Part (d), 3 points.</b> Shift the expansion point. Obtain the negative quadratic term. Infer the signed upper-edge mass.</li></ul><h4>Alternative approach</h4><p>Use <span class=\"fl-inline\">1/m^*=E''(k)/\\hbar^2</span> at both stationary points and integrate the local curvature to recover the expansions.</p><h4>Common errors</h4><p>A small speed at each edge does not imply equal masses. The slopes of the velocity have opposite signs.</p>"
 },
 "FRQ-05": {
  "page": 23,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">N</span> periodic sites and normalized Fourier modes. Choose <span class=\"fl-inline\">f_m=\\mathcal N e^{-(k_m-k_0)^2/(4s^2)}</span> on a zone centered near <span class=\"fl-inline\">k_0</span>, with <span class=\"fl-inline\">\\sum_m|f_m|^2=1</span> and <span class=\"fl-inline\">sb\\ll1</span>. The evolving packet is</p><span class=\"fl-display\">C_n(t)=\\frac1{\\sqrt N}\\sum_m f_m e^{ik_mnb-iE_m t/\\hbar}.</span><p>Take the large-ring limit for a continuous distribution.</p><p><b>(b)</b> Set <span class=\"fl-inline\">q=k-k_0</span> and evaluate derivatives at <span class=\"fl-inline\">k_0</span>. Then</p><span class=\"fl-display\">E(k)=E(k_0)+E'q+\\tfrac12E''q^2+\\cdots.</span><p>The constant produces a common phase. The linear phase combines with <span class=\"fl-inline\">iqnb</span> to translate the envelope at <span class=\"fl-inline\">v_g=E'/\\hbar</span>. The quadratic phase gives the leading spreading when <span class=\"fl-inline\">E''\\ne0</span>.</p><p><b>(c)</b> For a narrow packet <span class=\"fl-inline\">v_g=2Ab\\sin(k_0 b)/\\hbar</span>. It vanishes at either edge and has magnitude <span class=\"fl-inline\">2Ab/\\hbar</span> at <span class=\"fl-inline\">|k_0b|=\\pi/2</span> for <span class=\"fl-inline\">A&gt;0</span>. Orthogonality of the Fourier modes gives <span class=\"fl-inline\">\\sum_n|C_n(t)|^2=\\sum_m|f_m|^2=1</span> because each energy phase has unit modulus.</p><p><b>(d)</b> A wide distribution can cover both signs of the curvature <span class=\"fl-inline\">2Ab^2\\cos(kb)</span>. One constant mass cannot capture the corresponding variation in speed and spreading. Propagate each mode with its exact cosine energy and compare both the center and width to the narrow-packet prediction.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Choose a narrow Gaussian in wave number. Normalize the Fourier weights. Combine site and time phases with normalized modes.</li><li><b>Part (b), 3 points.</b> Expand around the packet center. Extract translation from the linear term. Explain the role of the quadratic phase.</li><li><b>Part (c), 3 points.</b> Compute the edge velocity. Find the midband speed. Verify norm conservation using orthogonality.</li><li><b>Part (d), 3 points.</b> Identify the failure of a local Taylor series. Explain the variation of curvature across the zone. Describe the exact evolution.</li></ul><h4>Alternative approach</h4><p>Use a continuous Fourier integral over one Brillouin zone with matching normalization. The center velocity is the weighted mean of the mode velocities.</p><h4>Common errors</h4><p>Midband has maximum speed and zero quadratic dispersion. Higher derivatives can still distort a packet of finite width.</p>"
 },
 "FRQ-06": {
  "page": 24,
  "why": "<p><b>(a)</b> With real on-site energy and hopping <span class=\"fl-inline\">-A</span>, multiply the time equation by <span class=\"fl-inline\">C_n^*</span> and add the conjugate. The on-site term cancels. The two neighbor terms give</p><span class=\"fl-display\">\\frac{d|C_n|^2}{dt}=J_{n-1,n}-J_{n,n+1},</span><span class=\"fl-display\">J_{n,n+1}=\\frac{2A}{\\hbar}\\operatorname{Im}(C_n^*C_{n+1}).</span><p>The sign defines positive current toward increasing <span class=\"fl-inline\">n</span>.</p><p><b>(b)</b> Since <span class=\"fl-inline\">C_n^*C_{n+1}=|C_0|^2e^{ikb}</span>,</p><span class=\"fl-display\">J=\\frac{2A}{\\hbar}|C_0|^2\\sin(kb)</span><span class=\"fl-display\">=\\frac{|C_0|^2}{b}v_g.</span><p>Here <span class=\"fl-inline\">v_g=(1/\\hbar)dE/dk</span>. The first factor in the last line is probability per unit length.</p><p><b>(c)</b> The sine makes <span class=\"fl-inline\">J(-k)=-J(k)</span> and gives zero at <span class=\"fl-inline\">k=0,\\pi/b</span>. The phase speed <span class=\"fl-inline\">E/(\\hbar k)</span> can change under an arbitrary energy offset. Probability transport is independent of that offset.</p><p><b>(d)</b> Transmission is the outgoing to incoming flux ratio. For amplitudes normalized per unit length,</p><span class=\"fl-display\">T=\\frac{|v_{\\rm out}|}{|v_{\\rm in}|}|t|^2.</span><p>With amplitudes per site and unequal spacings multiply this by <span class=\"fl-inline\">b_{\\rm in}/b_{\\rm out}</span>. A propagating incident channel with nonzero flux is required.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Differentiate the site probability. Cancel the on-site contribution. Identify incoming and outgoing currents with a consistent sign.</li><li><b>Part (b), 3 points.</b> Evaluate the neighboring product. Compute its imaginary part. Relate the flux to group velocity times linear density.</li><li><b>Part (c), 3 points.</b> Reverse the wave number. Test both edges. Explain why phase speed does not give current.</li><li><b>Part (d), 3 points.</b> Form the current ratio. Include the speed ratio. Match the convention for site or length normalization.</li></ul><h4>Alternative approach</h4><p>Follow the probability in a block of sites. Interior bond currents cancel pairwise and the two boundary currents remain.</p><h4>Common errors</h4><p>The density per site and density per unit length differ by a lattice spacing. Omitting that spacing makes the current have the wrong dimensions.</p>"
 },
 "FRQ-07": {
  "page": 25,
  "why": "<p><b>(a)</b> On a simple cubic lattice of spacing <span class=\"fl-inline\">b</span>, label each site by <span class=\"fl-inline\">\\mathbf n=(n_x,n_y,n_z)</span>. With periodic boundaries and <span class=\"fl-inline\">N</span> sites an extended state of wave vector <span class=\"fl-inline\">\\mathbf k</span> can be normalized as</p><span class=\"fl-display\">C_{n_x n_y n_z}=\\frac{e^{ib(k_xn_x+k_yn_y+k_zn_z)}}{\\sqrt N}.</span><p>The phase changes by <span class=\"fl-inline\">\\pm k_i b</span> on stepping to either neighbor along axis <span class=\"fl-inline\">i</span>.</p><p><b>(b)</b> Each opposite pair contributes <span class=\"fl-inline\">(e^{ik_i b}+e^{-ik_i b})C_{\\mathbf n}=2\\cos(k_i b)C_{\\mathbf n}</span>. With site energy <span class=\"fl-inline\">E_0</span> and hopping matrix element <span class=\"fl-inline\">-A</span>, sum the three pairs and divide by the site amplitude. Differentiating the band energy gives the group velocity.</p><span class=\"fl-display\">\\begin{aligned}E&amp;=E_0-2A\\sum_{i=x,y,z}\\cos(k_i b),\\\\v_i&amp;=\\frac1\\hbar\\frac{\\partial E}{\\partial k_i}=\\frac{2Ab}{\\hbar}\\sin(k_i b).\\end{aligned}</span><p><b>(c)</b> At the zone center all cosines equal one, so <span class=\"fl-inline\">E=E_0-6A</span> and the velocity vanishes. At the corner all cosines are minus one and <span class=\"fl-inline\">E=E_0+6A</span>. The total bandwidth is <span class=\"fl-inline\">12|A|</span>.</p><p><b>(d)</b> If <span class=\"fl-inline\">A_z=0</span>, only the <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> cosines remain. The band is independent of <span class=\"fl-inline\">k_z</span>, so <span class=\"fl-inline\">v_z=0</span> while <span class=\"fl-inline\">v_x</span> and <span class=\"fl-inline\">v_y</span> are unchanged. The planes behave as independent two-dimensional lattices with bandwidth <span class=\"fl-inline\">8|A|</span>. A numerical scan along <span class=\"fl-inline\">k_z</span> at fixed <span class=\"fl-inline\">k_x,k_y</span> should be flat.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> For Three-dimensional cubic band: 1 point for the declared lattice basis, 1 for the governing approximation, and 1 for boundary or normalization data.</li><li><b>Part (b), 3 points:</b> For Three-dimensional cubic band: 1 point for a valid difference or eigenvalue equation, 1 for correct algebra, and 1 for the explicit derived relation.</li><li><b>Part (c), 3 points:</b> For Three-dimensional cubic band: 1 point for the observable, 1 for a flux, units, or band-edge check, and 1 for physical interpretation.</li><li><b>Part (d), 3 points:</b> For Three-dimensional cubic band: 1 point for implementing the altered condition, 1 for the resulting trend, and 1 for a stated model boundary.</li></ul><h4>Acceptable alternatives</h4><p>For Three-dimensional cubic band, Bloch-phase algebra, direct recurrence methods, transfer matrices, or current conservation are acceptable when their wave-number branch and site convention are explicit. An equivalent convention, basis, diagram, or normalized representation earns full credit when it is declared and used consistently.</p><h4>Common errors</h4><p>In Three-dimensional cubic band, common failures are reversing the hopping sign, confusing phase and group velocities, extending a small-k approximation across the band, or calling an exponentially growing lattice solution a normalized bound state.</p>"
 },
 "FRQ-08": {
  "page": 26,
  "why": "<p><b>(a)</b> At a smooth band minimum <span class=\"fl-inline\">\\mathbf k_*</span> let <span class=\"fl-inline\">\\mathbf q=\\mathbf k-\\mathbf k_*</span>. The gradient vanishes, so define the symmetric inverse-mass tensor by</p><span class=\"fl-display\">(M^{-1})_{ij}=\\left.\\frac1{\\hbar^2}\\frac{\\partial^2 E}{\\partial k_i\\partial k_j}\\right|_{\\mathbf k_*}.</span><p><b>(b)</b> For <span class=\"fl-inline\">E=E_0-2\\sum_i A_i\\cos(k_i b_i)</span> with <span class=\"fl-inline\">A_i&gt;0</span> the minimum is at the origin. There are no mixed derivatives. Each principal value is <span class=\"fl-inline\">1/m_i=2A_i b_i^2/\\hbar^2</span>, so</p><span class=\"fl-display\">E-E_{\\min}\\simeq\\frac{\\hbar^2}2\\sum_{i=x,y,z}\\frac{q_i^2}{m_i}.</span><p>At fixed positive excess energy the surface is an ellipsoid. Its velocity field is <span class=\"fl-inline\">\\mathbf v=\\hbar M^{-1}\\mathbf q</span> in this approximation.</p><p><b>(c)</b> For a nondegenerate quadratic extremum all curvatures have the same sign, positive at a minimum and negative at a maximum. Mixed signs give a saddle, while a zero eigenvalue requires higher orders. If the three products <span class=\"fl-inline\">A_i b_i^2</span> coincide, all three masses are equal and the ellipsoid becomes a sphere.</p><p><b>(d)</b> If coordinates transform as <span class=\"fl-inline\">\\mathbf q'=R\\mathbf q</span> with orthogonal <span class=\"fl-inline\">R</span>, then <span class=\"fl-inline\">M'^{-1}=RM^{-1}R^T</span>. A rotated axis generally samples several distinct principal curvatures, yielding mixed entries. Similarity preserves eigenvalues and hence the principal masses.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Measure displacement from the stationary point. Use the full Hessian. Divide by <span class=\"fl-inline\">\\hbar^2</span> to obtain inverse mass.</li><li><b>Part (b), 3 points.</b> Differentiate each cosine. Give all principal inverse masses and zero mixed entries. Obtain the quadratic ellipsoid.</li><li><b>Part (c), 3 points.</b> State the nondegenerate sign test. Identify a saddle. Derive the spherical limit.</li><li><b>Part (d), 3 points.</b> State the coordinate convention. Rotate the tensor on both indices. Explain the unchanged principal values.</li></ul><h4>Alternative approach</h4><p>Diagonalize the quadratic energy form in laboratory coordinates and extract the three response coefficients along its eigenvectors.</p><h4>Common errors</h4><p>Different spacings can compensate unequal hopping energies. Isotropy depends on the products <span class=\"fl-inline\">A_i b_i^2</span>.</p>"
 },
 "FRQ-09": {
  "page": 27,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">N</span> cells, each orbital supplies <span class=\"fl-inline\">N</span> Bloch states before including spin. The two bands together have <span class=\"fl-inline\">2N</span> states. For a nearest-neighbor example take <span class=\"fl-inline\">\\epsilon_j(k)=E_j-2A_j\\cos(kb)</span>. Each band is centered on <span class=\"fl-inline\">E_j</span> and has width <span class=\"fl-inline\">4|A_j|</span>.</p><p>For a concrete sketch choose <span class=\"fl-inline\">E_1=-E_2=0.50</span> and <span class=\"fl-inline\">A_1=-A_2=1</span> in common energy units. Then</p><span class=\"fl-display\">\\epsilon_1=0.50-2\\cos(kb),\\qquad\\epsilon_2=-\\epsilon_1.</span><p>They cross where <span class=\"fl-inline\">\\cos(kb)=1/4</span>. The positive crossing lies at <span class=\"fl-inline\">kb\\simeq1.32</span> and its partner is at the opposite wave number.</p><p><b>(b)</b> At a fixed wave number put <span class=\"fl-inline\">\\delta=\\epsilon_1-\\epsilon_2</span> and <span class=\"fl-inline\">\\bar E=(\\epsilon_1+\\epsilon_2)/2</span>. The Hermitian off-diagonal pair is <span class=\"fl-inline\">V,V^*</span>. The determinant equation gives</p><span class=\"fl-display\">(E-\\epsilon_1)(E-\\epsilon_2)=|V|^2,</span><span class=\"fl-display\">E_\\pm=\\bar E\\pm\\sqrt{\\delta^2/4+|V|^2}.</span><p>For a constant coupling near a bare crossing, the squared separation is <span class=\"fl-inline\">\\delta^2+4|V|^2</span>. It is minimized at <span class=\"fl-inline\">\\delta=0</span> and the direct gap is <span class=\"fl-inline\">2|V|</span>. For <span class=\"fl-inline\">|V|=0.45</span> in the sketch the two levels at the crossing move from zero to <span class=\"fl-inline\">+0.45</span> and <span class=\"fl-inline\">-0.45</span>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-3-13-09.svg\" width=\"720\" height=\"498\" alt=\"The two bare bands cross at kb approximately 1.32. With coupling of magnitude 0.45, the upper and lower levels separate by 0.90 at that wave number.\"></button><figcaption>Positive half of the first zone, with <span class=\"fl-inline\">b</span> the lattice spacing. The panels share an energy scale. In the right panel the upper state changes from mostly orbital 2 to mostly orbital 1.</figcaption></figure><p><b>(c)</b> For nonzero <span class=\"fl-inline\">V</span>, the upper state's first-orbital weight is</p><span class=\"fl-display\">w_1=\\frac12\\left(1+\\frac{\\delta}{\\sqrt{\\delta^2+4|V|^2}}\\right).</span><p>The other weight is <span class=\"fl-inline\">1-w_1</span>. As <span class=\"fl-inline\">\\delta</span> changes from large negative to large positive, the upper branch changes from orbital two to orbital one through equal mixing. The lower branch changes oppositely. The unitary diagonalization preserves all <span class=\"fl-inline\">2N</span> states.</p><p><b>(d)</b> At <span class=\"fl-inline\">V=0</span> the two bare energies remain distinct except where they coincide exactly. If opposite mirror parity protects the crossing, a distortion that breaks that mirror symmetry can generate a nonzero matrix element and open a gap.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Count both orbital families. Describe or sketch both dispersions. Give their centers and widths for a concrete model.</li><li><b>Part (b), 3 points.</b> Use conjugate couplings. Solve the quadratic. Find the minimum gap under the crossing assumption.</li><li><b>Part (c), 3 points.</b> Normalize the orbital weights. Track both branch characters through the crossing. Preserve the state count.</li><li><b>Part (d), 3 points.</b> Explain the zero coupling. Identify the exact crossing. Give a perturbation that can mix the two orbitals.</li></ul><h4>Alternative approach</h4><p>Use a mixing angle with a separately specified phase for <span class=\"fl-inline\">V</span>. Track the two normalized projectors as the sign of the detuning changes.</p><h4>Common errors</h4><p>The gap is the difference between the two eigenvalues. Each one moves by <span class=\"fl-inline\">|V|</span> away from the bare crossing energy.</p>"
 },
 "FRQ-10": {
  "page": 28,
  "why": "<p><b>(a)</b> For a filled band with <span class=\"fl-inline\">E(-k)=E(k)</span>, differentiation gives <span class=\"fl-inline\">v(-k)=-v(k)</span>. The pair contributes <span class=\"fl-inline\">-e[v(k)+v(-k)]/L=0</span> to the current of a ring of length <span class=\"fl-inline\">L</span>. A self-inverse wave number has zero velocity. <b>The charges add. It is the currents that cancel.</b></p><p><b>(b)</b> Removing the electron changes charge by <span class=\"fl-inline\">+e</span> and crystal momentum by <span class=\"fl-inline\">-\\hbar k</span> modulo a reciprocal-lattice momentum. Define <span class=\"fl-inline\">k_h=-k</span> and <span class=\"fl-inline\">E_h(k_h)=E_{\\rm ref}-E(-k_h)</span>. Differentiation gives <span class=\"fl-inline\">v_h(k_h)=v(k)</span>, so</p><span class=\"fl-display\">I_h=+e\\,v(k)/L.</span><p><b>(c)</b> Refilling the state adds <span class=\"fl-inline\">-e</span> and <span class=\"fl-inline\">-ev(k)/L</span>. The excess charge and current both return to zero relative to the filled band with its compensating positive background.</p><p><b>(d)</b> A hole is an excitation of a nearly filled band. In a simple single-carrier sample the Hall sign can reveal its positive transport charge. A cyclotron measurement probes its band-dependent effective mass, which can depend on crystal direction. A free positron has the electron rest mass and requires no lattice.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the even dispersion. Establish odd group velocity. Sum the pair currents including self-inverse states.</li><li><b>Part (b), 3 points.</b> Give the missing charge. Assign the opposite crystal momentum. Derive the current from removal or hole velocity.</li><li><b>Part (c), 3 points.</b> Add the electron charge. Add its signed current. Recover the neutral reference including the background.</li><li><b>Part (d), 3 points.</b> Identify the missing-state excitation. Name a transport measurement with assumptions. Distinguish the lattice-dependent response from a free positron.</li></ul><h4>Alternative approach</h4><p>Compare the charge and current sums over occupied electron states directly before and after removal.</p><h4>Common errors</h4><p>Reversing both the carrier charge and its velocity would reproduce the missing electron's current instead of the change caused by its removal.</p>"
 },
 "FRQ-11": {
  "page": 28,
  "why": "<p><b>(a)</b> Set <span class=\"fl-inline\">q=kb</span> with <span class=\"fl-inline\">0&lt;q&lt;\\pi</span> and <span class=\"fl-inline\">A&gt;0</span>. The incident wave has unit amplitude and <span class=\"fl-inline\">E=E_0-2A\\cos q</span>. Write</p><span class=\"fl-display\">C_n=e^{iqn}+\\beta e^{-iqn}\\quad(n&lt;0),</span><span class=\"fl-display\">C_n=\\gamma e^{iqn}\\quad(n&gt;0).</span><p>The defect has its own unknown amplitude <span class=\"fl-inline\">C_0</span>.</p><p><b>(b)</b> For unchanged bonds the rows at <span class=\"fl-inline\">-1</span> and <span class=\"fl-inline\">+1</span> extrapolate to the same value <span class=\"fl-inline\">C_0=1+\\beta=\\gamma</span>. The defect row is <span class=\"fl-inline\">(F+2A\\cos q)C_0=A(C_{-1}+C_1)</span>. Inserting the waves yields <span class=\"fl-inline\">F\\gamma=2iA\\sin q\\,\\beta</span>. Define <span class=\"fl-inline\">K=2A\\sin q</span> to obtain</p><span class=\"fl-display\">\\beta=\\frac{F}{iK-F},\\qquad\\gamma=\\frac{iK}{iK-F}.</span><p><b>(c)</b> Indeed <span class=\"fl-inline\">F\\gamma=iK\\beta=iKF/(iK-F)</span> and <span class=\"fl-inline\">\\gamma-\\beta=1</span>. The transparent case <span class=\"fl-inline\">F=0</span> gives <span class=\"fl-inline\">(\\beta,\\gamma)=(0,1)</span>. At <span class=\"fl-inline\">|F|\\gg A</span> the pair approaches <span class=\"fl-inline\">(-1,0)</span>. For real <span class=\"fl-inline\">F</span>, the squared moduli sum to <span class=\"fl-inline\">(F^2+K^2)/(F^2+K^2)=1</span>.</p><p><b>(d)</b> Let the adjacent hopping elements be <span class=\"fl-inline\">-A_L,-A_R</span> with real coefficients. The neighbor equations now imply <span class=\"fl-inline\">A(1+\\beta)=A_L C_0</span> and <span class=\"fl-inline\">A\\gamma=A_R C_0</span>. Solve these together with</p><span class=\"fl-display\">(F+2A\\cos q)C_0=A_L C_{-1}+A_R C_1.</span><p>A unique defect amplitude still exists, but the two lead extrapolations need not equal each other.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Assign the incident direction. Include the reflected and outgoing waves. Use the perfect-lead dispersion.</li><li><b>Part (b), 3 points.</b> Match both extrapolations. Reduce the defect row. Solve for both complex amplitudes.</li><li><b>Part (c), 3 points.</b> Substitute into the row. Check no defect. Check a strong defect.</li><li><b>Part (d), 3 points.</b> Match the left neighbor. Match the right neighbor. Insert both modified bonds into the center equation.</li></ul><h4>Alternative approach</h4><p>Solve the three rows for <span class=\"fl-inline\">\\beta,C_0,\\gamma</span> simultaneously and then substitute the solution back at the two matching sites.</p><h4>Common errors</h4><p>The extrapolation <span class=\"fl-inline\">1+\\beta=\\gamma</span> relies on unchanged adjacent hoppings. Imposing it for arbitrary unequal bonds can overconstrain the scattering problem.</p>"
 },
 "FRQ-12": {
  "page": 29,
  "why": "<p><b>(a)</b> For <span class=\"fl-inline\">A&gt;0</span> and <span class=\"fl-inline\">0&lt;q=kb&lt;\\pi</span>, let <span class=\"fl-inline\">K=2A\\sin q</span>. The current of a plane wave of unit site amplitude is <span class=\"fl-inline\">K/\\hbar</span>. The three signed currents are</p><span class=\"fl-display\">J_i=K/\\hbar,\\quad J_r=-|\\beta|^2J_i,</span><span class=\"fl-display\">J_t=|\\gamma|^2J_i.</span><p>The interference terms in <span class=\"fl-inline\">C_n^*C_{n+1}</span> are real and do not enter the current.</p><p><b>(b)</b> The ratios are <span class=\"fl-inline\">R=-J_r/J_i</span> and <span class=\"fl-inline\">T=J_t/J_i</span>. For real <span class=\"fl-inline\">F</span>, <span class=\"fl-inline\">\\beta=F/(iK-F)</span> and <span class=\"fl-inline\">\\gamma=iK/(iK-F)</span> give</p><span class=\"fl-display\">R=\\frac{F^2}{F^2+K^2},\\quad T=\\frac{K^2}{F^2+K^2}.</span><p>Thus <span class=\"fl-inline\">R+T=1</span>. The identical asymptotic leads have equal speed magnitudes.</p><p><b>(c)</b> With <span class=\"fl-inline\">K\\ne0</span>, setting <span class=\"fl-inline\">F=0</span> gives <span class=\"fl-inline\">T=1</span>. For <span class=\"fl-inline\">|F|\\gg A</span>, <span class=\"fl-inline\">T\\simeq K^2/F^2</span> tends to zero. Approaching either edge at fixed nonzero <span class=\"fl-inline\">F</span> gives <span class=\"fl-inline\">K\\to0</span> and <span class=\"fl-inline\">R\\to1</span>. At the edge itself the incident current vanishes, so the ratio is understood as a limit.</p><p><b>(d)</b> For length-normalized modes in different leads use <span class=\"fl-inline\">T=|v_t/v_i||\\gamma|^2</span>. For <span class=\"fl-inline\">F=F_R-iW</span> with <span class=\"fl-inline\">W&gt;0</span>, the local probability loss rate is <span class=\"fl-inline\">2W|C_0|^2/\\hbar</span>. In otherwise identical leads this gives</p><span class=\"fl-display\">1-R-T=\\frac{2W|C_0|^2}{\\hbar J_i}.</span>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give the incident current. Retain the reflected sign. Give the transmitted current.</li><li><b>Part (b), 3 points.</b> Form the signed flux ratios. Evaluate both squared moduli. Verify conservation.</li><li><b>Part (c), 3 points.</b> Test the transparent case. Test the large barrier. Interpret the edge as a limiting flux ratio.</li><li><b>Part (d), 3 points.</b> Include the velocity ratio. Specify the absorbing sign of the potential. Explain the missing outgoing probability.</li></ul><h4>Alternative approach</h4><p>Sum the continuity equation across the defect and compare the outgoing currents with the incoming current and any local sink.</p><h4>Common errors</h4><p>A positive imaginary potential adds probability under the convention <span class=\"fl-inline\">e^{-iEt/\\hbar}</span>. An absorber has a negative imaginary part.</p>"
 },
 "FRQ-13": {
  "page": 30,
  "why": "<p><b>(a)</b> Put <span class=\"fl-inline\">K=2A\\sin(kb)&gt;0</span> and <span class=\"fl-inline\">\\eta=F/K</span>. For <span class=\"fl-inline\">|\\eta|\\ll1</span> the exact reflection amplitude gives</p><span class=\"fl-display\">\\beta=\\frac{F}{iK-F}=\\frac{-i\\eta}{1+i\\eta}</span><span class=\"fl-display\">=-i\\eta+O(\\eta^2).</span><p><b>(b)</b> Squaring gives <span class=\"fl-inline\">R=\\eta^2/(1+\\eta^2)=\\eta^2+O(\\eta^4)</span> for real <span class=\"fl-inline\">F</span>. Since <span class=\"fl-inline\">\\gamma=1+\\beta=1/(1+i\\eta)</span>, the transmitted phase is</p><span class=\"fl-display\">\\arg\\gamma=-\\arctan\\eta=-\\eta+O(\\eta^3).</span><p>The phase can change to first order even though the lost transmitted probability starts at second order.</p><p><b>(c)</b> At fixed nonzero <span class=\"fl-inline\">F</span> the denominator <span class=\"fl-inline\">K</span> tends to zero at either band edge. The expansion parameter becomes large and the quadratic estimate could even exceed one. The exact ratio instead approaches one from below.</p><p><b>(d)</b> Put the first defect at the origin and the second at <span class=\"fl-inline\">L=mb</span>. The extra trip to the second defect and back gives phase <span class=\"fl-inline\">2kL</span>. To first order in the two strengths,</p><span class=\"fl-display\">\\beta_{\\rm pair}\\simeq\\beta_1+\\beta_2e^{2ikL}.</span><p>For equal weak defects this gives <span class=\"fl-inline\">R_{\\rm pair}\\simeq4|\\beta_1|^2\\cos^2(kL)</span>. Higher orders include repeated scattering.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Choose the small ratio. Factor the complex denominator. Obtain the first-order amplitude with sign.</li><li><b>Part (b), 3 points.</b> Compute the reflected probability. Find the transmitted amplitude. Extract the signed first-order phase.</li><li><b>Part (c), 3 points.</b> Identify the vanishing kinetic factor. Explain loss of the expansion hierarchy. State the exact limiting reflection.</li><li><b>Part (d), 3 points.</b> Add amplitudes from the two sites. Give the round-trip phase. Square only after interference and state the approximation.</li></ul><h4>Alternative approach</h4><p>Expand the exact transmission phase and use <span class=\"fl-inline\">\\beta=\\gamma-1</span>. The same leading amplitude follows.</p><h4>Common errors</h4><p>The expansion parameter depends on the group velocity. Even a small <span class=\"fl-inline\">|F|/A</span> can give nearly complete reflection where <span class=\"fl-inline\">\\sin(kb)</span> vanishes.</p>"
 },
 "FRQ-14": {
  "page": 31,
  "why": "<p><b>(a)</b> Fix <span class=\"fl-inline\">K=2A\\sin(kb)&gt;0</span>. For large real <span class=\"fl-inline\">|F|</span> divide the exact fractions by <span class=\"fl-inline\">-F</span> to get</p><span class=\"fl-display\">\\beta=-\\frac{1}{1-iK/F}\\to-1,</span><span class=\"fl-display\">\\gamma=\\frac{-iK/F}{1-iK/F}\\to0.</span><p><b>(b)</b> Let <span class=\"fl-inline\">x=K/F</span>. Expanding gives <span class=\"fl-inline\">\\beta=-1-ix+O(x^2)</span> and <span class=\"fl-inline\">\\gamma=-ix+O(x^2)</span>. The reflected phase tends to <span class=\"fl-inline\">\\pi</span> modulo <span class=\"fl-inline\">2\\pi</span> and the small transmitted amplitude reverses sign when <span class=\"fl-inline\">F</span> reverses.</p><p><b>(c)</b> The exact flux ratios for identical leads are</p><span class=\"fl-display\">R=\\frac1{1+x^2},\\qquad T=\\frac{x^2}{1+x^2}.</span><p>They sum to one at every real <span class=\"fl-inline\">x</span>. As <span class=\"fl-inline\">|F|</span> increases, the transmitted probability falls as <span class=\"fl-inline\">K^2/F^2</span> and the reflected probability approaches one.</p><p><b>(d)</b> An inaccessible site at <span class=\"fl-inline\">n=0</span> imposes an extrapolated node there. Cutting the bond between sites <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">1</span> instead puts the missing neighbor at <span class=\"fl-inline\">n=1</span>, giving <span class=\"fl-inline\">e^{iq}+\\beta_{\\rm cut}e^{-iq}=0</span> with <span class=\"fl-inline\">q=kb</span>. Thus <span class=\"fl-inline\">\\beta_{\\rm cut}=-e^{2iq}</span>. A reference arm or a standing-wave measurement locates this phase shift. A cut with the same extrapolated node as the infinite defect would give the same limiting phase.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the small ratio. Take the reflected limit. Take the transmitted limit.</li><li><b>Part (b), 3 points.</b> Expand about the reflecting limit. Identify the reflection phase. Give the first transmitted term with its phase.</li><li><b>Part (c), 3 points.</b> Evaluate the reflected flux. Evaluate the transmitted flux. Check conservation and both limits.</li><li><b>Part (d), 3 points.</b> Specify the cut and phase reference. Derive the reflected phase for that boundary. Name a phase-sensitive comparison.</li></ul><h4>Alternative approach</h4><p>Treat each terminated lead as a standing wave and infer its reflection coefficient from the position of the extrapolated node.</p><h4>Common errors</h4><p>Near-perfect reflection alone does not fix the boundary phase. Compare amplitudes at the same reference site.</p>"
 },
 "FRQ-15": {
  "page": 32,
  "why": "<p><b>(a)</b> For <span class=\"fl-inline\">A&gt;0</span> and <span class=\"fl-inline\">F&lt;0</span>, take <span class=\"fl-inline\">x=\\kappa b&gt;0</span> and <span class=\"fl-inline\">C_n=C_0 e^{-x|n|}</span>. Away from zero the neighbors contribute <span class=\"fl-inline\">e^x+e^{-x}</span> times the local amplitude. The energy is therefore</p><span class=\"fl-display\">E_b=E_0-2A\\cosh x.</span><p>The same sign on consecutive sites gives the branch below the band.</p><p><b>(b)</b> At the defect both neighbors have amplitude <span class=\"fl-inline\">C_0e^{-x}</span>, giving <span class=\"fl-inline\">E_b=E_0+F-2Ae^{-x}</span>. Equating energies yields</p><span class=\"fl-display\">F=-2A(\\cosh x-e^{-x})=-2A\\sinh x.</span><p>Use <span class=\"fl-inline\">\\cosh^2 x=1+\\sinh^2 x</span> with positive <span class=\"fl-inline\">\\cosh x</span> to get</p><span class=\"fl-display\">E_b=E_0-\\sqrt{4A^2+F^2}.</span><p><b>(c)</b> The radical exceeds <span class=\"fl-inline\">2A</span> for any nonzero attraction, so <span class=\"fl-inline\">E_b&lt;E_0-2A</span>. As <span class=\"fl-inline\">F\\to0^-</span> the level approaches the edge from below. For <span class=\"fl-inline\">|F|\\gg A</span> it is <span class=\"fl-inline\">E_0-|F|-2A^2/|F|+\\cdots</span>, approaching the isolated defect level with a small downward hopping correction.</p><p><b>(d)</b> Rationalize the binding energy relative to the lower edge,</p><span class=\"fl-display\">E_{\\min}-E_b=\\frac{F^2}{\\sqrt{4A^2+F^2}+2A}</span><span class=\"fl-display\">\\simeq\\frac{F^2}{4A}.</span><p>For weak attraction <span class=\"fl-inline\">x=\\operatorname{arsinh}(|F|/2A)\\simeq|F|/(2A)</span>. The amplitude decay length is <span class=\"fl-inline\">\\xi=b/x\\simeq2Ab/|F|</span>. The probability decays twice as fast in the exponent.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Choose a tail decaying in both directions. Insert it into the perfect recurrence. Identify the lower branch.</li><li><b>Part (b), 3 points.</b> Apply the center equation. Reduce it to the hyperbolic sine relation. Choose the correct square-root sign.</li><li><b>Part (c), 3 points.</b> Prove the strict inequality. Approach the weak limit from below. Evaluate the strong limit.</li><li><b>Part (d), 3 points.</b> Measure binding from the band edge. Obtain its leading quadratic value. Derive the amplitude localization length.</li></ul><h4>Alternative approach</h4><p>Eliminate the real decay factor <span class=\"fl-inline\">r=e^{-x}</span> using <span class=\"fl-inline\">F=A(r-r^{-1})</span> and the root <span class=\"fl-inline\">0&lt;r&lt;1</span>. Spectroscopy and tail imaging then give independent checks on <span class=\"fl-inline\">F</span>.</p><h4>Common errors</h4><p>The binding energy is positive when measured downward from the lower edge. Using the distance from the band center includes the half-bandwidth.</p>"
 },
 "FRQ-16": {
  "page": 33,
  "why": "<p><b>(a)</b> Put <span class=\"fl-inline\">x=\\kappa b&gt;0</span> and <span class=\"fl-inline\">r=e^{-x}</span>. Count the central site once and each distance <span class=\"fl-inline\">n&gt;0</span> twice. The geometric sum gives</p><span class=\"fl-display\">1=|C_0|^2\\left(1+2\\sum_{n=1}^\\infty r^{2n}\\right)</span><span class=\"fl-display\">=|C_0|^2\\frac{1+r^2}{1-r^2}.</span><p><b>(b)</b> Invert the prefactor and multiply numerator and denominator by <span class=\"fl-inline\">e^x</span> to obtain</p><span class=\"fl-display\">|C_0|^2=\\frac{1-e^{-2x}}{1+e^{-2x}}=\\tanh x.</span><p>Choosing a real positive center gives <span class=\"fl-inline\">C_n=\\sqrt{\\tanh x}\\,e^{-x|n|}</span>.</p><p><b>(c)</b> The combined tail probability is <span class=\"fl-inline\">1-\\tanh x</span>. For <span class=\"fl-inline\">x\\ll1</span> the center carries about <span class=\"fl-inline\">x</span> and the tails <span class=\"fl-inline\">1-x</span>. For <span class=\"fl-inline\">x\\gg1</span> the center carries about <span class=\"fl-inline\">1-2e^{-2x}</span> and the tails <span class=\"fl-inline\">2e^{-2x}</span>. The two tails have equal weight by symmetry.</p><p><b>(d)</b> On a periodic ring of <span class=\"fl-inline\">N</span> sites, the two paths give <span class=\"fl-inline\">C_n\\propto r^n+r^{N-n}</span> for <span class=\"fl-inline\">0\\le n&lt;N</span>. Squaring produces a cross term <span class=\"fl-inline\">2r^N</span> at every site. Normalization therefore includes an overlap term <span class=\"fl-inline\">2Nr^N</span>. For the attractive defect the center equation becomes</p><span class=\"fl-display\">|F|=2A\\sinh x\\,\\frac{1-r^N}{1+r^N}.</span><p>The relative correction to the matching factor starts at <span class=\"fl-inline\">-2e^{-\\kappa Nb}</span>. The infinite-chain energy is recovered exponentially as the circumference exceeds the decay length.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Square the tail amplitudes. Count the central site and both halves. Evaluate the convergent series.</li><li><b>Part (b), 3 points.</b> Solve for the central weight. Identify the hyperbolic tangent. Give a fully normalized amplitude.</li><li><b>Part (c), 3 points.</b> Express total tail weight. Evaluate both shallow limits. Evaluate both deep limits.</li><li><b>Part (d), 3 points.</b> Construct the two periodic tails. Identify their overlap in the norm. Estimate the size dependence of the correction.</li></ul><h4>Alternative approach</h4><p>The identity <span class=\"fl-inline\">|C_0|^2=\\partial E_b/\\partial F</span> also checks the infinite-chain result. For <span class=\"fl-inline\">F&lt;0</span> this derivative is <span class=\"fl-inline\">|F|/\\sqrt{4A^2+F^2}=\\tanh x</span>.</p><h4>Common errors</h4><p>Using <span class=\"fl-inline\">e^{-x}</span> as the ratio of the probability series misses a factor of two in the exponent. Starting both sums at zero counts the central site twice.</p>"
 },
 "FRQ-17": {
  "page": 33,
  "why": "<p><b>(a)</b> Take the hopping matrix element to be <span class=\"fl-inline\">-A</span> with <span class=\"fl-inline\">A&gt;0</span>. On the right, <span class=\"fl-inline\">k=\\pi/b+i\\kappa</span> gives <span class=\"fl-inline\">e^{iknb}=(-1)^n e^{-\\kappa nb}</span>. Extending with a decaying left tail gives</p><span class=\"fl-display\">C_n=C_0(-1)^n e^{-x|n|},\\qquad x=\\kappa b&gt;0.</span><p><b>(b)</b> Away from zero the negative neighbor ratios give <span class=\"fl-inline\">E_b=E_0+2A\\cosh x</span>. At zero, <span class=\"fl-inline\">C_{\\pm1}=-C_0e^{-x}</span> gives <span class=\"fl-inline\">E_b=E_0+F+2Ae^{-x}</span>. Equating these expressions yields</p><span class=\"fl-display\">F=2A\\sinh x,</span><span class=\"fl-display\">E_b=E_0+\\sqrt{4A^2+F^2}.</span><p><b>(c)</b> The radical exceeds <span class=\"fl-inline\">2A</span> for <span class=\"fl-inline\">F&gt;0</span>, so the energy exceeds the upper edge. Moving outward one step multiplies the amplitude by <span class=\"fl-inline\">-e^{-x}</span>, reversing the sign while reducing the probability by a factor <span class=\"fl-inline\">e^{-2x}</span>. Resolving the sign requires a phase-sensitive measurement.</p><p><b>(d)</b> On this infinite chain change basis by <span class=\"fl-inline\">\\widetilde C_n=(-1)^n C_n</span>. Each link changes hopping sign, and the wave-number label shifts by <span class=\"fl-inline\">\\pi/b</span> modulo <span class=\"fl-inline\">2\\pi/b</span>. The same bound state now has equal signs on successive sites. Its energy, probability profile and localization length stay fixed.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Set the real part of the wave number. Use a decaying imaginary part. Continue the alternating tail to both halves.</li><li><b>Part (b), 3 points.</b> Derive the bulk energy. Match the defect equation. Eliminate the decay constant with the upper sign.</li><li><b>Part (c), 3 points.</b> Locate the level above the edge. Show the sign change. Distinguish amplitude phase from the probability profile.</li><li><b>Part (d), 3 points.</b> Implement the alternating basis change. Explain the shifted phase label. Preserve the physical localization and energy.</li></ul><h4>Alternative approach</h4><p>Map the attractive state to the repulsive one by reversing the defect sign and the sign of <span class=\"fl-inline\">E-E_0</span> while staggering the amplitudes.</p><h4>Common errors</h4><p>A decaying tail can alternate in sign. Choosing only a purely imaginary wave number would select the opposite band edge in the stated convention.</p>"
 },
 "FRQ-18": {
  "page": 34,
  "why": "<p><b>(a)</b> For unit incidence at a site with energy shift <span class=\"fl-inline\">F</span>, write <span class=\"fl-inline\">\\beta=-F/D(k)</span> and continue the sine to complex <span class=\"fl-inline\">k</span>. A pole for nonzero <span class=\"fl-inline\">F</span> requires</p><span class=\"fl-display\">D(k)=F-2iA\\sin(kb)=0.</span><p>The corresponding free waves must be examined on each side to establish whether this is a bound state.</p><p><b>(b)</b> For <span class=\"fl-inline\">F&lt;0</span> and <span class=\"fl-inline\">A&gt;0</span> choose <span class=\"fl-inline\">k=i\\kappa</span> with <span class=\"fl-inline\">\\kappa&gt;0</span>. The outgoing factors <span class=\"fl-inline\">e^{iknb}</span> on the right and <span class=\"fl-inline\">e^{-iknb}</span> on the left both become <span class=\"fl-inline\">e^{-\\kappa |n|b}</span>. Since <span class=\"fl-inline\">\\sin(i\\kappa b)=i\\sinh(\\kappa b)</span>,</p><span class=\"fl-display\">D=F+2A\\sinh(\\kappa b)=0.</span><p>Thus <span class=\"fl-inline\">|F|=2A\\sinh(\\kappa b)</span> as in direct matching.</p><p><b>(c)</b> Continuing the cosine gives</p><span class=\"fl-display\">E_b=E_0-2A\\cosh(\\kappa b)</span><span class=\"fl-display\">=E_0-\\sqrt{4A^2+F^2}.</span><p>As <span class=\"fl-inline\">F\\to0^-</span>, <span class=\"fl-inline\">\\kappa\\to0^+</span> and <span class=\"fl-inline\">E_b\\to E_0-2A</span> from below. The decay length diverges. At zero shift the threshold wave is no longer square summable.</p><p><b>(d)</b> A growing tail gives a divergent sum of site probabilities. In several bands each energy can admit multiple complex wave numbers, one set per channel. Specify the analytic branch for each and test decay in every occupied asymptotic channel. A pole with an open radiating channel can describe a resonance.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> State the reflection denominator. Set it to zero at nonzero defect strength. Distinguish a pole from a normalizable bound state.</li><li><b>Part (b), 3 points.</b> Choose the right decaying branch. Verify the outgoing left tail. Reduce the pole condition to the matching equation.</li><li><b>Part (c), 3 points.</b> Continue the dispersion. Recover the bound energy. Interpret the threshold and loss of localization.</li><li><b>Part (d), 3 points.</b> Apply square summability. Identify the channel and branch dependence. Distinguish bound and radiating solutions.</li></ul><h4>Alternative approach</h4><p>Write <span class=\"fl-inline\">z=e^{ikb}</span> and retain the root with <span class=\"fl-inline\">|z|&lt;1</span> for the right tail. Its modulus determines the decay length and its argument selects the edge.</p><h4>Common errors</h4><p>Solving the denominator alone can select a growing root. The real-axis phase and the bound energy must also correspond to the same sign of the defect.</p>"
 },
 "FRQ-19": {
  "page": 35,
  "why": "<p><b>(a)</b> Call the single-site reflection amplitude <span class=\"fl-inline\">r</span> and take the first defect as the phase reference. The leading paths reflect immediately at the first site, or pass it, reflect at the second site and pass the first site again. To first order in <span class=\"fl-inline\">F</span>, the transmissions in the second path can be set to one.</p><p><b>(b)</b> The one-way phase is <span class=\"fl-inline\">\\theta=kLb</span>. The second path acquires it twice, so</p><span class=\"fl-display\">r_{\\rm pair}\\simeq r(1+e^{2i\\theta})</span><span class=\"fl-display\">=2r e^{i\\theta}\\cos\\theta.</span><p><b>(c)</b> The leading probability is <span class=\"fl-inline\">4|r|^2\\cos^2\\theta</span>. Reflection is maximal at <span class=\"fl-inline\">\\theta=m\\pi</span> and cancels at <span class=\"fl-inline\">\\theta=(m+1/2)\\pi</span>. Adding probabilities gives the constant <span class=\"fl-inline\">2|r|^2</span> and loses the interference term.</p><p><b>(d)</b> For identical symmetric defects with single-site transmission amplitude <span class=\"fl-inline\">t</span>, each extra round trip contributes <span class=\"fl-inline\">r^2e^{2i\\theta}</span>. Summing the geometric series between reference planes at the two sites gives</p><span class=\"fl-display\">t_{\\rm pair}=\\frac{t^2 e^{i\\theta}}{1-r^2 e^{2i\\theta}}.</span><p>When <span class=\"fl-inline\">2\\theta+2\\arg r=2\\pi m</span>, the denominator has magnitude <span class=\"fl-inline\">1-|r|^2</span>. For lossless identical barriers this equals <span class=\"fl-inline\">|t|^2</span>, giving unit transmission even if the single-defect transmission is small but nonzero.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify immediate reflection. Trace the path reflected at the second site. State the weak-scattering approximation.</li><li><b>Part (b), 3 points.</b> Use the distance <span class=\"fl-inline\">Lb</span>. Include both propagation legs. Sum the complex amplitudes.</li><li><b>Part (c), 3 points.</b> Obtain constructive phases. Obtain destructive phases. Explain the missing cross term.</li><li><b>Part (d), 3 points.</b> Identify the round-trip multiplier. Sum the repeated paths. Give the resonance phase including reflection phases.</li></ul><h4>Alternative approach</h4><p>Multiply two site transfer matrices with a free propagation matrix between them. The same phase-dependent denominator controls the transmission.</p><h4>Common errors</h4><p>The distance is <span class=\"fl-inline\">L</span> cells, so the exponent contains <span class=\"fl-inline\">b</span>. At strong scattering the reflection phase contributes to every round trip.</p>"
 },
 "FRQ-20": {
  "page": 36,
  "why": "<p><b>(a)</b> Assume real hopping <span class=\"fl-inline\">-A</span> with <span class=\"fl-inline\">A&gt;0</span> and known spacing <span class=\"fl-inline\">b</span>. Measure the clean bandwidth <span class=\"fl-inline\">W</span> and its midpoint <span class=\"fl-inline\">E_0</span>, giving <span class=\"fl-inline\">A=W/4</span>. With a single tunable defect, measure the transmission phase <span class=\"fl-inline\">\\varphi</span> relative to the clean chain at <span class=\"fl-inline\">k_*</span> inside the band. Since <span class=\"fl-inline\">\\gamma=1/(1+iF/K_*)</span> with <span class=\"fl-inline\">K_*=2A\\sin(k_*b)&gt;0</span>,</p><span class=\"fl-display\">F=-K_*\\tan\\varphi.</span><p>A single phase in <span class=\"fl-inline\">(-\\pi/2,\\pi/2)</span> fixes the sign as well as the magnitude.</p><p><b>(b)</b> For a narrow right-moving packet put <span class=\"fl-inline\">K=2A\\sin(kb)</span>. The predictions at its center are</p><span class=\"fl-display\">v_g=bK/\\hbar,\\qquad R=\\frac{F^2}{F^2+K^2},</span><span class=\"fl-display\">T=1-R,\\qquad R+T=1.</span><p>For <span class=\"fl-inline\">F\\ne0</span> the localized level is</p><span class=\"fl-display\">E_b=E_0+\\operatorname{sgn}(F)\\sqrt{4A^2+F^2}.</span><p>A packet of appreciable width requires averaging the flux probabilities over its incident momentum weights.</p><p><b>(c)</b> As the edge is approached at fixed nonzero <span class=\"fl-inline\">F</span>, the speed falls and <span class=\"fl-inline\">R</span> rises toward one. For <span class=\"fl-inline\">F&lt;0</span> increasing <span class=\"fl-inline\">|F|</span> lowers the localized level and shortens its amplitude decay length <span class=\"fl-inline\">\\xi=b/\\operatorname{arsinh}(|F|/2A)</span>. Compare arrival times, separated packet weights and the localized density profile with these predictions.</p><p><b>(d)</b> A <span class=\"fl-inline\">\\cos(2kb)</span> correction suggests longer-range hopping. Extra branches suggest additional orbitals. Lost elastic weight or shifted outgoing energies suggest inelastic channels. Spatially separated reflectors can produce extra echoes or fringes versus <span class=\"fl-inline\">k</span>. Each effect calls for a check beyond the single coherent defect model.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Calibrate the hopping from the clean band. Specify an independent phase measurement. Recover the signed defect strength.</li><li><b>Part (b), 3 points.</b> Predict incident speed. Compute the two outgoing weights. Predict the bound energy on the appropriate branch.</li><li><b>Part (c), 3 points.</b> Test edge slowing. Check enhanced reflection. Connect the negative shift to energy and decay length.</li><li><b>Part (d), 3 points.</b> Identify a dispersion signature. Identify a channel or flux anomaly. Relate fringes or echoes to additional scatterers.</li></ul><h4>Alternative approach</h4><p>For a known attractive defect one can infer <span class=\"fl-inline\">|F|=K_*\\sqrt{R_*/(1-R_*)}</span> at one interior wave number and supply its sign from the known tuning direction.</p><h4>Common errors</h4><p>A reflection probability alone cannot identify the sign of a real defect. Using it without independent sign information leaves the bound-state branch undetermined.</p>"
 }
});
