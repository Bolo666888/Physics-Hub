Feynman.add('3-20', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>An operator specifies how each ket in its domain is mapped. Choose new orthonormal basis vectors as the columns of <span class=\"fl-inline\">U</span> in the old basis. Then <span class=\"fl-inline\">\\psi'=U^\\dagger\\psi</span> and <span class=\"fl-inline\">A'=U^\\dagger A U</span>.</p><span class=\"fl-display\">{\\psi'}^\\dagger A'\\psi'=\\psi^\\dagger UU^\\dagger A UU^\\dagger\\psi</span><span class=\"fl-display\">=\\psi^\\dagger A\\psi.</span><p>The expectation is unchanged because state and operator coordinates transform together.</p>",
  "other": {
   "A": "<p>A diagonal matrix can acquire off-diagonal entries in a rotated basis. Its entries represent the map in specific coordinates.</p>",
   "B": "<p>Different projectors can share the eigenvalues zero and one but select different directions in state space.</p>",
   "D": "<p>A linear operator acts on amplitudes and can combine relative phases that probabilities alone have discarded.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 3,
  "why": "<p>Linearity means that both addition and multiplication by any complex scalar pass through the map unchanged. Expand a ket in a fixed basis.</p><span class=\"fl-display\">A|\\psi\\rangle=\\sum_j\\psi_j A|j\\rangle.</span><p>The image of <span class=\"fl-inline\">|j\\rangle</span> is the <span class=\"fl-inline\">j</span>th matrix column. In finite dimensions those columns determine the image of every input vector.</p>",
  "other": {
   "B": "<p>Squared magnitudes erase phases. With <span class=\"fl-inline\">c_1=i</span> and <span class=\"fl-inline\">c_2=0</span> the output should still carry the factor <span class=\"fl-inline\">i</span>.</p>",
   "C": "<p>Setting one coefficient to zero should eliminate the corresponding ket from the output.</p>",
   "D": "<p>If <span class=\"fl-inline\">c_2=0</span> this rule would annihilate every input of the form <span class=\"fl-inline\">c_1|\\psi\\rangle</span>, even for the identity.</p>"
  }
 },
 "MCQ-03": {
  "answer": "B",
  "page": 3,
  "why": "<p>Use the defining inner-product relation for an adjoint and take the complex conjugate of the scalar.</p><span class=\"fl-display\">\\langle i|A^\\dagger|j\\rangle=\\langle j|A|i\\rangle^*=A_{ji}^*.</span><p>For Hermitian <span class=\"fl-inline\">A</span> the diagonal therefore satisfies <span class=\"fl-inline\">A_{ii}=A_{ii}^*</span>, so each diagonal entry is real. An arbitrary operator need not have real diagonal entries.</p>",
  "other": {
   "A": "<p>Conjugation alone leaves the input and output indices in their original order.</p>",
   "C": "<p>A transpose alone fails for complex entries. For instance a diagonal <span class=\"fl-inline\">i</span> must become <span class=\"fl-inline\">-i</span>.</p>",
   "D": "<p>Negating the matrix agrees with its adjoint only for an anti-Hermitian operator.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>Conjugation interchanges the outer states and takes the adjoint of the operator. For a normalized state and <span class=\"fl-inline\">A^\\dagger=A</span> this gives</p><span class=\"fl-display\">\\langle\\psi|A|\\psi\\rangle^*=\\langle\\psi|A^\\dagger|\\psi\\rangle=\\langle A\\rangle.</span><p>A number equal to its conjugate is real. Unitarity alone gives a different condition. For example <span class=\"fl-inline\">U=iI</span> obeys <span class=\"fl-inline\">U^\\dagger U=I</span> but <span class=\"fl-inline\">U^\\dagger=-U</span>.</p>",
  "other": {
   "A": "<p>Imaginary off-diagonal entries are possible in conjugate pairs, as in the Pauli matrix <span class=\"fl-inline\">\\sigma_y</span>.</p>",
   "C": "<p>The matrix <span class=\"fl-inline\">\\operatorname{diag}(1,-1)</span> is Hermitian and has two distinct eigenvalues.</p>",
   "D": "<p>Squaring an observable changes the moment being measured. The mean itself is real without this step.</p>"
  }
 },
 "MCQ-05": {
  "answer": "D",
  "page": 4,
  "why": "<p>Read <span class=\"fl-inline\">AB|\\psi\\rangle</span> as <span class=\"fl-inline\">A(B|\\psi\\rangle)</span>. For instance <span class=\"fl-inline\">B</span> can prepare a new direction that <span class=\"fl-inline\">A</span> then projects out. Interchanging the steps can change the result.</p><p>For commuting Hermitian matrices, <span class=\"fl-inline\">B</span> maps each eigenspace of <span class=\"fl-inline\">A</span> into itself. Within a degenerate eigenspace one must still choose vectors diagonalizing <span class=\"fl-inline\">B</span> to construct a common eigenbasis.</p>",
  "other": {
   "A": "<p>That sequence is written <span class=\"fl-inline\">BA|\\psi\\rangle</span>.</p>",
   "B": "<p>Symmetrization averages two possible orders. A single product specifies one of them.</p>",
   "C": "<p>A spin projection followed by a rotation generally differs from the same steps in reverse.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 4,
  "why": "<p>In an orthonormal energy basis, projecting onto each basis ket gives <span class=\"fl-inline\">C_n</span>. For repeated energy measurements on identically prepared copies, the relative frequency of an energy approaches the sum of <span class=\"fl-inline\">|C_n|^2</span> over its eigenspace.</p><span class=\"fl-display\">\\langle E\\rangle=\\sum_n |C_n|^2E_n.</span><p>If the only energies are 1 and 5 with probabilities <span class=\"fl-inline\">3/4</span> and <span class=\"fl-inline\">1/4</span>, the histogram mean approaches 2 even though no individual run gives 2.</p>",
  "other": {
   "A": "<p>Unpaired amplitudes can be complex and acquire a global phase without changing any measured frequency.</p>",
   "B": "<p>This has energy squared units and introduces cross terms between distinct energy outcomes.</p>",
   "D": "<p>Uniform weighting is justified only when the preparation gives equal weights in the selected list.</p>"
  }
 },
 "MCQ-07": {
  "answer": "C",
  "page": 4,
  "why": "<p>Normalize by dividing the ket and its bra by <span class=\"fl-inline\">\\sqrt{\\langle\\chi|\\chi\\rangle}</span>. Their two factors yield</p><span class=\"fl-display\">\\langle A\\rangle=\\frac{\\langle\\chi|A|\\chi\\rangle}{\\langle\\chi|\\chi\\rangle}.</span><p>Rescaling by any nonzero <span class=\"fl-inline\">c</span> multiplies numerator and denominator by the same <span class=\"fl-inline\">|c|^2</span>. This is why variational trial functions may retain arbitrary scale when minimizing the energy quotient.</p>",
  "other": {
   "A": "<p>Doubling the ket would multiply this expression by four without changing the physical state.</p>",
   "B": "<p>The inverted quotient has reciprocal units and is undefined for a perfectly valid zero mean.</p>",
   "D": "<p>Dividing by the magnitude discards the size of the mean and can give a zero denominator.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 5,
  "why": "<p>For normalized <span class=\"fl-inline\">|\\psi\\rangle</span>, the variance is a squared norm.</p><span class=\"fl-display\">(\\Delta E)^2=\\|(H-\\langle H\\rangle)|\\psi\\rangle\\|^2</span><span class=\"fl-display\">=\\langle H^2\\rangle-\\langle H\\rangle^2.</span><p>It vanishes precisely when the state is in one energy eigenspace. If orthonormal <span class=\"fl-inline\">|a\\rangle,|b\\rangle</span> have the same energy <span class=\"fl-inline\">E</span>, then both <span class=\"fl-inline\">(|a\\rangle\\pm|b\\rangle)/\\sqrt2</span> are distinct normalized states with sharp energy <span class=\"fl-inline\">E</span>.</p>",
  "other": {
   "A": "<p>An eigenstate of energy <span class=\"fl-inline\">E</span> gives <span class=\"fl-inline\">2E^2</span> here, which need not vanish.</p>",
   "B": "<p>A balanced mixture of energies <span class=\"fl-inline\">+E</span> and <span class=\"fl-inline\">-E</span> has zero mean but a finite spread for nonzero <span class=\"fl-inline\">E</span>.</p>",
   "C": "<p>Every normalized state makes this expression zero regardless of energy spread.</p>"
  }
 },
 "MCQ-09": {
  "answer": "C",
  "page": 5,
  "why": "<p>With a fixed Hamiltonian each coefficient evolves as <span class=\"fl-inline\">C_n(t)=C_n(0)e^{-iE_nt/\\hbar}</span>. The modulus squared is unchanged. For a pair of occupied levels the coherence evolves as</p><span class=\"fl-display\">C_m^*(t)C_n(t)=C_m^*(0)C_n(0)e^{-i(E_n-E_m)t/\\hbar}.</span><p>The angular frequency <span class=\"fl-inline\">|E_n-E_m|/\\hbar</span> can therefore appear in measurements that mix those levels.</p>",
  "other": {
   "A": "<p>Distinct energy eigenvalues drive distinct phase rates. Only the populations stay fixed in the energy basis.</p>",
   "B": "<p>An observable with a nonzero matrix element between occupied levels can detect their changing relative phase.</p>",
   "D": "<p>Overlapping spatial wavefunctions can give an oscillating interference contribution to the density.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 5,
  "why": "<p>Use <span class=\"fl-inline\">\\mathbf p=-i\\hbar\\nabla</span> in <span class=\"fl-inline\">H=\\mathbf p^2/(2m)+V</span>. Two derivatives produce the Laplacian and the factor <span class=\"fl-inline\">(-i)^2=-1</span> gives its sign.</p><span class=\"fl-display\">H\\psi=-\\frac{\\hbar^2}{2m}\\nabla^2\\psi+V\\psi.</span><p>For <span class=\"fl-inline\">V=0</span>, <span class=\"fl-inline\">\\nabla^2e^{i\\mathbf k\\cdot\\mathbf r}=-k^2e^{i\\mathbf k\\cdot\\mathbf r}</span> gives <span class=\"fl-inline\">E=\\hbar^2 k^2/(2m)=p^2/(2m)</span>.</p>",
  "other": {
   "A": "<p>The gradient term is a vector momentum. It cannot be added to a scalar potential energy.</p>",
   "B": "<p>The proposed kinetic term would give a negative energy for a free plane wave of nonzero momentum.</p>",
   "D": "<p>For zero potential this expression would vanish even for a moving free particle.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 6,
  "why": "<p>Expand the divergence <span class=\"fl-inline\">\\nabla\\cdot(\\psi^*\\nabla\\psi)</span> and integrate. Moving one derivative onto the conjugate gives</p><span class=\"fl-display\">-\\int\\psi^*\\nabla^2\\psi\\,d^3r=\\int|\\nabla\\psi|^2\\,d^3r</span><p>when the surface term vanishes. The normalized kinetic expectation is this nonnegative integral times <span class=\"fl-inline\">\\hbar^2/(2m)</span>. On a finite interval, zero endpoint values kill the boundary term separately. With periodic wavefunction and derivative the two boundary contributions cancel each other.</p>",
  "other": {
   "A": "<p>The minus sign from integration by parts cancels the minus sign in the kinetic operator.</p>",
   "B": "<p>A single gradient gives a vector. This expression is proportional to the mean velocity.</p>",
   "C": "<p>This integral is the potential energy expectation, which depends explicitly on <span class=\"fl-inline\">V</span>.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 6,
  "why": "<p>Expand the trial state over energy eigenstates. With <span class=\"fl-inline\">E_0</span> the ground energy every term in the following difference is nonnegative.</p><span class=\"fl-display\">\\langle H\\rangle_\\chi-E_0=\\sum_n|c_n|^2(E_n-E_0)\\ge0.</span><p>A continuum adds a nonnegative integral. Extending the variational family while retaining the old states can only maintain or lower its optimized minimum, since the old best choice remains available.</p>",
  "other": {
   "A": "<p>A weighted mean of available energies cannot fall below their minimum.</p>",
   "B": "<p>A smooth nodeless function of the wrong width can have excess kinetic or potential energy.</p>",
   "D": "<p>Even parity restricts the allowed components when parity is conserved. It does not fix which energy components occur.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 6,
  "why": "<p>Scale a normalized packet in one dimension as <span class=\"fl-inline\">\\psi_a(x)=a^{-1/2}f(x/a)</span>. Each derivative brings a further <span class=\"fl-inline\">1/a</span>. After changing variables to <span class=\"fl-inline\">u=x/a</span>,</p><span class=\"fl-display\">\\langle T\\rangle=\\frac{\\hbar^2}{2ma^2}\\int|f'(u)|^2\\,du.</span><p>In three dimensions the same inverse-square scaling competes with Coulomb attraction proportional to <span class=\"fl-inline\">-1/a</span>. Their sum has a finite minimum.</p>",
  "other": {
   "A": "<p>The squared norm is nonnegative for any width and can be kept exactly one by rescaling the amplitude.</p>",
   "C": "<p>A Coulomb potential remains negative. The sharp spatial variation affects the kinetic term directly.</p>",
   "D": "<p>A narrow packet has a distribution of positions near its center, which can remain finite throughout the narrowing.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 7,
  "why": "<p>Insert a position resolution of the identity. The kernel <span class=\"fl-inline\">x\\delta(x-x')</span> selects the amplitude at <span class=\"fl-inline\">x</span>.</p><span class=\"fl-display\">(\\hat x\\psi)(x)=\\int x\\delta(x-x')\\psi(x')\\,dx'=x\\psi(x).</span><p>Multiplying by <span class=\"fl-inline\">\\psi^*(x)</span> and integrating over <span class=\"fl-inline\">x</span> collapses the corresponding double integral to <span class=\"fl-inline\">\\int x|\\psi(x)|^2dx</span>. The last integral is a number, while the operator output is a function.</p>",
  "other": {
   "A": "<p>The derivative with <span class=\"fl-inline\">-i\\hbar</span> is the momentum operator in this representation.</p>",
   "B": "<p>A spatial shift acts by changing the argument of the wavefunction.</p>",
   "C": "<p>The mean is obtained only after taking an inner product with the state.</p>"
  }
 },
 "MCQ-15": {
  "answer": "C",
  "page": 7,
  "why": "<p>If the first moment exists and <span class=\"fl-inline\">\\rho(-x)=\\rho(x)</span>, the integrand <span class=\"fl-inline\">x\\rho(x)</span> is odd. Contributions from opposite positions cancel.</p><p>For two equally weighted narrow peaks centered at <span class=\"fl-inline\">\\pm a</span>, each of variance <span class=\"fl-inline\">\\sigma^2</span>, the mean is zero and <span class=\"fl-inline\">\\langle x^2\\rangle=a^2+\\sigma^2</span>. Increasing <span class=\"fl-inline\">a</span> can make the spread arbitrarily large without moving the mean.</p>",
  "other": {
   "A": "<p>The standard deviation measures spread and can be large for an even distribution.</p>",
   "B": "<p>A positive density can weight negative coordinates as heavily as positive ones.</p>",
   "D": "<p>The phase cancels in <span class=\"fl-inline\">|\\psi|^2</span>. Existence of the mean follows here from the stated integrability.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 7,
  "why": "<p>A feature originally at <span class=\"fl-inline\">x_0</span> appears at <span class=\"fl-inline\">x_0+a</span> after an active shift. The translated value at <span class=\"fl-inline\">x</span> therefore comes from the old argument <span class=\"fl-inline\">x-a</span>. Applying two translations gives</p><span class=\"fl-display\">(T(b)T(a)\\psi)(x)=\\psi(x-b-a)</span><span class=\"fl-display\">=(T(a+b)\\psi)(x).</span><p>The result is valid for any packet on the whole line.</p>",
  "other": {
   "A": "<p>This would move a peak at the origin to <span class=\"fl-inline\">-a</span>.</p>",
   "C": "<p>Multiplying by a position-dependent phase leaves the coordinate density in place. Also <span class=\"fl-inline\">ax</span> for a displacement <span class=\"fl-inline\">a</span> has units of length squared.</p>",
   "D": "<p>Squaring destroys the amplitude phase. A unitary translation acts linearly on the ket.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 8,
  "why": "<p>To first order in the displacement, compare the Taylor expansion with the unitary generator expansion.</p><span class=\"fl-display\">\\psi(x-a)\\simeq\\psi(x)-a\\psi'(x),</span><span class=\"fl-display\">T(a)\\psi\\simeq\\psi-\\frac{ia}{\\hbar}\\hat p\\psi.</span><p>Matching the linear terms gives <span class=\"fl-inline\">\\hat p=-i\\hbar\\partial_x</span>. Translating every particle by the same amount differentiates every coordinate, so <span class=\"fl-inline\">\\hat P=-i\\hbar\\sum_j\\partial_{x_j}</span>.</p>",
  "other": {
   "B": "<p>The coordinate operator generates a momentum shift through a phase in position space.</p>",
   "C": "<p>A real derivative with this coefficient would give an imaginary eigenvalue on a plane wave.</p>",
   "D": "<p>The extra <span class=\"fl-inline\">x</span> makes the displacement depend on position, as in a dilation.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 8,
  "why": "<p>For real <span class=\"fl-inline\">k</span>, applying momentum to the traveling wave gives</p><span class=\"fl-display\">-i\\hbar\\,\\partial_x e^{ikx}=\\hbar k\\,e^{ikx}.</span><p>In a periodic box an equal standing-wave combination of the distinct modes <span class=\"fl-inline\">\\pm k</span> gives equal probabilities for <span class=\"fl-inline\">\\pm\\hbar k</span>. Its mean is zero and its variance is <span class=\"fl-inline\">\\hbar^2k^2</span>.</p>",
  "other": {
   "A": "<p>The factor <span class=\"fl-inline\">i</span> from the derivative cancels the operator's <span class=\"fl-inline\">-i</span>, giving a positive coefficient of <span class=\"fl-inline\">k</span>.</p>",
   "B": "<p>Momentum uses one derivative. A second derivative enters kinetic energy.</p>",
   "D": "<p>This is the derivative eigenvalue. The momentum generator includes the factor <span class=\"fl-inline\">-i\\hbar</span>.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 8,
  "why": "<p>Integration by parts on <span class=\"fl-inline\">[0,L]</span> gives the difference</p><span class=\"fl-display\">\\langle\\phi|p\\psi\\rangle-\\langle p\\phi|\\psi\\rangle=-i\\hbar[\\phi^*\\psi]_0^L.</span><p>Symmetry requires zero for every allowed pair. One self-adjoint choice imposes the same phase <span class=\"fl-inline\">\\psi(L)=e^{i\\gamma}\\psi(0)</span> on the domain. A plane wave then requires <span class=\"fl-inline\">kL=\\gamma+2\\pi n</span>, shifting the momentum sequence by <span class=\"fl-inline\">\\hbar\\gamma/L</span>.</p>",
  "other": {
   "B": "<p>Differentiability alone leaves arbitrary endpoint products and hence a nonzero boundary form in general.</p>",
   "C": "<p>A common complex boundary phase cancels between the bra and ket. The functions need not be real.</p>",
   "D": "<p>The boundary condition relates endpoint data. A length also cannot be equated to an action.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 9,
  "why": "<p>Apply both orders to a smooth test function in their common domain. The product rule leaves one term.</p><span class=\"fl-display\">[x,p]\\psi=-i\\hbar x\\psi'+i\\hbar(x\\psi)'=i\\hbar\\psi.</span><p>For <span class=\"fl-inline\">H=p^2/(2m)+V(x)</span> this gives <span class=\"fl-inline\">[H,x]=-i\\hbar p/m</span> because the potential commutes with position. Thus <span class=\"fl-inline\">d\\langle x\\rangle/dt=(i/\\hbar)\\langle[H,x]\\rangle=\\langle p\\rangle/m</span>.</p>",
  "other": {
   "B": "<p>Differentiating <span class=\"fl-inline\">x\\psi</span> produces an extra term that survives the subtraction.</p>",
   "C": "<p>The terms containing the coordinate multiplier cancel, leaving a multiple of the identity.</p>",
   "D": "<p>The commutator has units of action and is anti-Hermitian, inconsistent with a real action squared.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 9,
  "why": "<p>Take the <span class=\"fl-inline\">z</span> component of the cross product. Substituting the momentum derivatives gives</p><span class=\"fl-display\">L_z=xp_y-yp_x=-i\\hbar(x\\partial_y-y\\partial_x).</span><p>At fixed distance from the axis, <span class=\"fl-inline\">\\partial_\\phi x=-y</span> and <span class=\"fl-inline\">\\partial_\\phi y=x</span>, so this is <span class=\"fl-inline\">-i\\hbar\\partial_\\phi</span>. Applying it to <span class=\"fl-inline\">e^{im\\phi}</span> gives the eigenvalue <span class=\"fl-inline\">m\\hbar</span>.</p>",
  "other": {
   "A": "<p>This differentiates along a radial dilation in the plane. It acts on a purely radial function, which an azimuthal derivative leaves unchanged.</p>",
   "C": "<p>This is a sum of squared momenta with two derivatives and different units from angular momentum.</p>",
   "D": "<p>An infinitesimal rotation requires opposite signs. This sum changes <span class=\"fl-inline\">x^2+y^2</span> by a term proportional to <span class=\"fl-inline\">xy</span>.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 9,
  "why": "<p>Expand <span class=\"fl-inline\">L_x=yp_z-zp_y</span> and <span class=\"fl-inline\">L_y=zp_x-xp_z</span>. The nonzero commutators leave</p><span class=\"fl-display\">[L_x,L_y]=-i\\hbar yp_x+i\\hbar xp_y=i\\hbar L_z.</span><p>In <span class=\"fl-inline\">|\\ell,m\\rangle</span> the transverse means vanish and each transverse variance is <span class=\"fl-inline\">\\hbar^2[\\ell(\\ell+1)-m^2]/2</span>. This is positive for <span class=\"fl-inline\">\\ell&gt;0</span>, even at <span class=\"fl-inline\">m=0</span>. The scalar <span class=\"fl-inline\">\\ell=0</span> is the exception.</p>",
  "other": {
   "B": "<p>Individual components can commute with the Hamiltonian while failing to commute with one another.</p>",
   "C": "<p>A scalar right side has the wrong dimensions and would act nontrivially even on an <span class=\"fl-inline\">\\ell=0</span> state.</p>",
   "D": "<p>The product would give three powers of action including <span class=\"fl-inline\">\\hbar</span>. The commutator on the left has two.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 10,
  "why": "<p>Orbital rotations act on the spatial argument through <span class=\"fl-inline\">\\mathbf L=\\mathbf r\\times\\mathbf p</span>. Spin rotations act on an internal two-component space for an electron. Their generators commute across the two spaces, while each set obeys its own angular momentum algebra.</p><p>A weak magnetic field can probe their different magnetic moment factors. Even an <span class=\"fl-inline\">\\ell=0</span> electron can give a spin splitting with zero orbital contribution.</p>",
  "other": {
   "A": "<p>A spin-half particle need not have a rotating surface or a prescribed internal orbit.</p>",
   "B": "<p>A single-valued scalar orbital gives integer magnetic and orbital labels. The electron's half-integer spin comes from its internal state.</p>",
   "D": "<p>An electron in an <span class=\"fl-inline\">s</span> orbital has zero orbital angular momentum and nonzero spin, separating the two observables.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 10,
  "why": "<p>Differentiate the bra, operator and ket. The bra contributes <span class=\"fl-inline\">i\\langle HA\\rangle/\\hbar</span> and the ket contributes <span class=\"fl-inline\">-i\\langle AH\\rangle/\\hbar</span>. The explicit derivative adds <span class=\"fl-inline\">\\langle\\partial_t A\\rangle</span>.</p><p>For <span class=\"fl-inline\">H=p^2/(2m)+V(x)</span> the canonical relation gives <span class=\"fl-inline\">[H,x]=-i\\hbar p/m</span> and <span class=\"fl-inline\">[H,p]=i\\hbar V'(x)</span>. Substitution yields</p><span class=\"fl-display\">\\frac{d\\langle x\\rangle}{dt}=\\frac{\\langle p\\rangle}{m},\\quad \\frac{d\\langle p\\rangle}{dt}=-\\langle V'(x)\\rangle.</span>",
  "other": {
   "A": "<p>This keeps only one product and misses both the evolution prefactor and the derivative of the operator.</p>",
   "B": "<p>The reversed commutator together with <span class=\"fl-inline\">1/i</span> gives the correct commutator term. The explicit derivative must enter with a plus sign.</p>",
   "C": "<p>A real expectation can vary with time. A moving wavepacket gives a simple example for position.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 10,
  "why": "<p>A sufficient condition for conservation in every state is to make each term in the expectation derivative vanish. Commutation removes the dynamical term and time independence removes the explicit one.</p><p>For a free particle this conserves mean momentum. Its centroid follows <span class=\"fl-inline\">\\langle x(t)\\rangle=\\langle x(0)\\rangle+t\\langle p(0)\\rangle/m</span>, yet a distribution of momenta can broaden the packet around that trajectory.</p>",
  "other": {
   "A": "<p>Hermiticity ensures a real mean. It places no condition on its time derivative.</p>",
   "B": "<p>An initial value fixes a starting point. For example, a packet can start at zero mean position and move away.</p>",
   "C": "<p>Equal dimensions say nothing about commutation. Two angular momentum components have the same units but generally fail to commute.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 11,
  "why": "<p>If <span class=\"fl-inline\">Av=\\lambda v</span> and <span class=\"fl-inline\">U</span> is a unitary basis change, then</p><span class=\"fl-display\">(U^\\dagger A U)(U^\\dagger v)=\\lambda U^\\dagger v.</span><p>The same eigenvalue belongs to the transformed ket. Inserting <span class=\"fl-inline\">\\psi'=U^\\dagger\\psi</span> and <span class=\"fl-inline\">A'=U^\\dagger A U</span> into the expectation gives <span class=\"fl-inline\">\\psi^\\dagger A\\psi</span> after canceling the two identity factors.</p>",
  "other": {
   "B": "<p>A rotation can turn a diagonal spin matrix into one with nonzero off-diagonal elements.</p>",
   "C": "<p>Ket coordinates must transform with the basis, even when the prepared state is unchanged.</p>",
   "D": "<p>Rephasing the basis vectors can change a nonzero off-diagonal phase without affecting any spin eigenvalue.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 11,
  "why": "<p>Write the input as <span class=\"fl-inline\">\\sum_j c_j|j\\rangle</span>. Each known output <span class=\"fl-inline\">A|j\\rangle</span> is a column, so form the same complex linear combination of those columns.</p><p>For <span class=\"fl-inline\">A|1\\rangle=|2\\rangle</span> and <span class=\"fl-inline\">A|2\\rangle=-|1\\rangle</span>, the input <span class=\"fl-inline\">(|1\\rangle+i|2\\rangle)/\\sqrt2</span> gives <span class=\"fl-inline\">(|2\\rangle-i|1\\rangle)/\\sqrt2</span>. The phase of the second coefficient survives the operation.</p>",
  "other": {
   "A": "<p>A basis measurement changes a coherent superposition into a selected outcome and loses the other contributions.</p>",
   "C": "<p>Equal averaging ignores the actual input weights and phases, so it cannot reproduce even arbitrary single-column choices.</p>",
   "D": "<p>A ket can be expanded in a basis. Diagonalization applies to a linear map on a space.</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 11,
  "why": "<p>Hermiticity means <span class=\"fl-inline\">A_{ij}=A_{ji}^*</span>. Reflect the given entry across the diagonal and conjugate it.</p><span class=\"fl-display\">A_{21}=(3+2i)^*=3-2i.</span><p>A diagonal entry is reflected onto itself, so the same condition forces every <span class=\"fl-inline\">A_{ii}</span> to be real.</p>",
  "other": {
   "A": "<p>This copies the imaginary part instead of reversing its sign under conjugation.</p>",
   "B": "<p>Negating the whole entry also changes the real part, which must remain three.</p>",
   "D": "<p>Conjugation preserves the coefficients of the real and imaginary axes in magnitude. It does not exchange those axes.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 11,
  "why": "<p>The diagonal element <span class=\"fl-inline\">A_{ii}=\\langle i|A|i\\rangle</span> is an expectation in a normalized basis state. For a Hermitian matrix it equals its own conjugate. Even one nonreal diagonal element rules out Hermiticity.</p><p>For instance <span class=\"fl-inline\">\\operatorname{diag}(1,i)</span> preserves the norm of every vector, yet its second diagonal entry changes to <span class=\"fl-inline\">-i</span> in the adjoint.</p>",
  "other": {
   "A": "<p>Hermitian observables can have several distinct real eigenvalues. Their distinct eigenspaces are orthogonal.</p>",
   "C": "<p>Conjugate pairing across the diagonal is precisely the correct condition for those entries.</p>",
   "D": "<p>Changing the prepared state changes the weights of the eigenvalues and can change the expectation.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 12,
  "why": "<p>Subtract the two output vectors for the same input.</p><span class=\"fl-display\">A(B|\\psi\\rangle)-B(A|\\psi\\rangle)=[A,B]|\\psi\\rangle.</span><p>A nonzero commutator can still vanish on a particular ket. If two Hermitian matrices commute everywhere, each eigenspace of the first is invariant under the second. Diagonalize the second in any degenerate block to select joint eigenvectors.</p>",
  "other": {
   "B": "<p>The sum is unchanged when the operators are exchanged. An ordered difference must reverse sign.</p>",
   "C": "<p>Eigenvalues alone omit the relative orientation of the two eigenbases that controls composition.</p>",
   "D": "<p>Both calculations start with the same ket, so its norm contains no information about the order.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 12,
  "why": "<p>The energy projector for either occupied level has probability one-half. Over many identically prepared copies the histogram has two peaks with approximately equal counts, so its average tends to</p><span class=\"fl-display\">\\langle H\\rangle=(E_1+E_2)/2.</span><p>For distinct levels this mean lies between the two recorded values. The variance is <span class=\"fl-inline\">(E_2-E_1)^2/4</span>.</p>",
  "other": {
   "B": "<p>The midpoint is an ensemble statistic. There is no weight there in the given preparation.</p>",
   "C": "<p>The preparation has support on two discrete outcomes. A continuous interval would require a different spectral distribution.</p>",
   "D": "<p>An ideal measurement of a Hermitian Hamiltonian returns a real eigenvalue. It does not package two energies into an amplitude.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 12,
  "why": "<p>The bra gains the conjugate factor <span class=\"fl-inline\">-7i</span> while the ket gains <span class=\"fl-inline\">7i</span>. Both quadratic forms are multiplied by <span class=\"fl-inline\">49</span>.</p><span class=\"fl-display\">R[7i\\chi]=\\frac{49\\langle\\chi|H|\\chi\\rangle}{49\\langle\\chi|\\chi\\rangle}=R[\\chi].</span><p>One can therefore optimize the shape of a nonzero trial function without first fixing its normalization, provided the denominator is retained.</p>",
  "other": {
   "A": "<p>The ket factor is accompanied by its complex conjugate from the bra.</p>",
   "B": "<p>The numerator alone grows by this amount. The denominator grows by exactly the same amount.</p>",
   "D": "<p>The product <span class=\"fl-inline\">(-7i)(7i)</span> is positive. A global phase cannot reverse an energy.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 13,
  "why": "<p>Write the variance as <span class=\"fl-inline\">\\sum_n p_n(E_n-\\bar E)^2</span>. All terms are nonnegative, so zero variance forces every component of positive weight to have <span class=\"fl-inline\">E_n=\\bar E</span>.</p><p>For orthonormal <span class=\"fl-inline\">|u\\rangle</span> and <span class=\"fl-inline\">|v\\rangle</span> with energy <span class=\"fl-inline\">E</span>, both <span class=\"fl-inline\">|u\\rangle</span> and <span class=\"fl-inline\">(|u\\rangle+i|v\\rangle)/\\sqrt2</span> are normalized, distinct, sharp-energy states. Each evolves with the same phase <span class=\"fl-inline\">e^{-iEt/\\hbar}</span>.</p>",
  "other": {
   "A": "<p>A degenerate eigenspace contains many possible normalized rays. Energy does not select a preferred basis within it.</p>",
   "C": "<p>Vanishing spread places no restriction on the value of the mean energy or its time phase.</p>",
   "D": "<p>Another observable can distinguish components within the energy eigenspace and have a nonzero spread.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 13,
  "why": "<p>Let <span class=\"fl-inline\">A_{12}=\\langle E_1|A|E_2\\rangle</span>. The two cross terms for a Hermitian observable combine into</p><span class=\"fl-display\">2\\,\\mathrm{Re}\\!\\left[C_1^*C_2 A_{12}e^{-i(E_2-E_1)t/\\hbar}\\right].</span><p>If both amplitudes are coherent and <span class=\"fl-inline\">A_{12}\\ne0</span>, the expectation oscillates at angular frequency <span class=\"fl-inline\">|E_2-E_1|/\\hbar</span>. For example, a projector onto the normalized sum of the two kets has <span class=\"fl-inline\">A_{12}=1/2</span>.</p>",
  "other": {
   "A": "<p>Energy is diagonal in this basis. Each energy probability involves the modulus of just one coefficient.</p>",
   "C": "<p>The orthogonal energy kets make the norm a sum of two time-independent populations.</p>",
   "D": "<p>An identity multiple has zero off-diagonal overlap between orthogonal energy eigenstates.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 13,
  "why": "<p>With the free-particle energy zero chosen at rest, the Hamiltonian is <span class=\"fl-inline\">\\mathbf p^2/(2m)</span>. Apply it to a plane wave to check the sign.</p><span class=\"fl-display\">-\\frac{\\hbar^2}{2m}\\nabla^2 e^{i\\mathbf k\\cdot\\mathbf r}</span><span class=\"fl-display\">=\\frac{\\hbar^2 k^2}{2m}e^{i\\mathbf k\\cdot\\mathbf r}.</span><p>The eigenvalue is <span class=\"fl-inline\">p^2/(2m)</span> and is independent of the direction of propagation.</p>",
  "other": {
   "B": "<p>This is a vector velocity operator. Energy is a scalar and depends quadratically on the momentum.</p>",
   "C": "<p>This coefficient gives the wrong units and a negative eigenvalue on a nonconstant plane wave.</p>",
   "D": "<p>Setting the potential to zero leaves the kinetic energy of moving states intact.</p>"
  }
 },
 "MCQ-36": {
  "answer": "A",
  "page": 14,
  "why": "<p>To move derivatives between two test functions one must integrate by parts. On <span class=\"fl-inline\">[0,L]</span> the momentum boundary term is proportional to <span class=\"fl-inline\">[\\phi^*\\psi]_0^L</span>. For the second derivative it is proportional to</p><span class=\"fl-display\">[\\phi^*\\psi'-(\\phi')^*\\psi]_0^L.</span><p>Both vanish for periodic functions with matching derivatives where required. Zero endpoint values also make both forms vanish, although that restriction alone makes momentum symmetric without making it self-adjoint on the interval.</p>",
  "other": {
   "B": "<p>Boundary conditions restrict the domain and spectrum, while <span class=\"fl-inline\">\\hbar</span> stays fixed.</p>",
   "C": "<p>A complex plane wave can satisfy periodic boundary conditions and carry nonzero momentum.</p>",
   "D": "<p>Endpoint terms arise precisely because the operators differentiate. A real multiplicative potential needs no integration by parts.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 14,
  "why": "<p>Each variational result bounds the ground energy from above. On a number line the constraints combine to give</p><span class=\"fl-display\">E_0\\le -5.1\\,\\mathrm{eV}&lt;-4.8\\,\\mathrm{eV}.</span><p>The tighter bound lowers the ceiling by <span class=\"fl-inline\">0.3\\,\\mathrm{eV}</span>. A nested enlargement of a trial family cannot raise the true optimized minimum, since every old trial state is still an option.</p>",
  "other": {
   "A": "<p>A numerically higher upper bound permits more possible ground energies and gives less information.</p>",
   "B": "<p>The two numbers exclude different intervals of possible energies. The variational principle does not force different trial families to tie.</p>",
   "C": "<p>A global phase cancels in the energy quotient, so its value has no bearing on the comparison.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 14,
  "why": "<p>A uniform dilation by two reduces each spatial derivative by a factor of two after the normalization and volume factors cancel. Squaring the gradient gives <span class=\"fl-inline\">T(2a)=T(a)/4</span>.</p><p>For a Coulomb trial family the energy has the form</p><span class=\"fl-display\">E(a)=A/a^2-B/a,\\quad A,B&gt;0.</span><p>The minimum at <span class=\"fl-inline\">a=2A/B</span> shows how two different width dependences can select a finite atomic size.</p>",
  "other": {
   "A": "<p>The increased volume is compensated by the normalization factor. The rescaled gradient is smaller.</p>",
   "B": "<p>Normalization cancels the volume scale but leaves the inverse lengths from derivatives.</p>",
   "C": "<p>Kinetic energy is proportional to an integral of squared gradient magnitudes. A dilation preserves its nonnegative sign.</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 15,
  "why": "<p>Using <span class=\"fl-inline\">\\hat x|x'\\rangle=x'|x'\\rangle</span> gives <span class=\"fl-inline\">x'\\delta(x-x')=x\\delta(x-x')</span> as distributions. For any test bra and ket,</p><span class=\"fl-display\">\\iint\\phi^*(x)x\\delta(x-x')\\psi(x')\\,dx'\\,dx</span><span class=\"fl-display\">=\\int\\phi^*(x)x\\psi(x)\\,dx.</span><p>The inner integral gives precisely the coordinate function <span class=\"fl-inline\">x\\psi(x)</span>.</p>",
  "other": {
   "A": "<p>Differentiating the delta kernel generates the momentum operator acting on a test function.</p>",
   "C": "<p>The support is <span class=\"fl-inline\">x'=-x</span>, giving <span class=\"fl-inline\">\\psi(-x)</span> and hence reflection.</p>",
   "D": "<p>A constant kernel integrates the input over all coordinates and cannot multiply its local value by <span class=\"fl-inline\">x</span>.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 15,
  "why": "<p>Consider an equal mixture of two narrow position distributions centered at <span class=\"fl-inline\">-10</span> and <span class=\"fl-inline\">+10</span> in the same length units, each of variance one. Their signed means cancel, while the second moment is <span class=\"fl-inline\">10^2+1=101</span>.</p><p>Certainty at zero would require vanishing spread. A perfect point eigenket is an idealization in continuous space.</p>",
  "other": {
   "A": "<p>Many different distributions have the same first moment. It does not identify an eigenstate.</p>",
   "B": "<p>The formula for the variance also requires <span class=\"fl-inline\">\\langle x^2\\rangle</span>, which remains unspecified.</p>",
   "C": "<p>Strictly negative outcomes with finite mean cannot give a zero mean. Opposite signs can balance.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 15,
  "why": "<p>Apply the first shift to a function and then evaluate the result at <span class=\"fl-inline\">x-b</span>.</p><span class=\"fl-display\">(T(b)T(a)f)(x)=f((x-b)-a)=f(x-(a+b)).</span><p>Both exponentials use the same generator, so <span class=\"fl-inline\">T(b)T(a)=T(a+b)</span>. In particular <span class=\"fl-inline\">b=-a</span> recovers the input.</p>",
  "other": {
   "A": "<p>The product of two displacements has units of area. It also incorrectly vanishes if one shift is zero.</p>",
   "C": "<p>Subtracting <span class=\"fl-inline\">b</span> from the net displacement would describe a second shift in the reverse direction.</p>",
   "D": "<p>Repeated shifts along the same line form a group, and the common generator commutes with itself.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 16,
  "why": "<p>Compare <span class=\"fl-inline\">\\psi(\\mathbf r-\\mathbf a)</span> with the operator expansion for a small vector displacement. Matching the coefficient of each component of <span class=\"fl-inline\">\\mathbf a</span> gives <span class=\"fl-inline\">\\mathbf p=-i\\hbar\\nabla</span>.</p><p>For <span class=\"fl-inline\">N</span> particles a common translation changes every position, so the generator is</p><span class=\"fl-display\">\\mathbf P=-i\\hbar\\sum_{j=1}^{N}\\nabla_j.</span><p>One derivative per coordinate reproduces the full first-order Taylor change.</p>",
  "other": {
   "A": "<p>This scalar operator is the square of the momentum magnitude.</p>",
   "B": "<p>The cross product generates rotations about the origin and has units of angular momentum.</p>",
   "D": "<p>A position multiplier cannot reproduce the directional derivative of an arbitrary packet.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 16,
  "why": "<p>In the periodic box the two modes are orthogonal and have weights <span class=\"fl-inline\">1/2</span> each. Their signed mean is <span class=\"fl-inline\">(\\hbar k-\\hbar k)/2=0</span>. Both outcomes have the same squared magnitude.</p><span class=\"fl-display\">(\\Delta p)^2=\\langle p^2\\rangle-\\langle p\\rangle^2=\\hbar^2 k^2.</span><p>The particle has nonzero mean kinetic energy even though its mean momentum vanishes.</p>",
  "other": {
   "B": "<p>The negative traveling component has the same weight as the positive component.</p>",
   "C": "<p>Adding magnitudes ignores both the relative signs of the eigenvalues and their probability weights.</p>",
   "D": "<p>The momentum operator includes <span class=\"fl-inline\">-i\\hbar</span> and has real eigenvalues on these periodic modes.</p>"
  }
 },
 "MCQ-44": {
  "answer": "D",
  "page": 16,
  "why": "<p>For <span class=\"fl-inline\">e^{ikx}</span>, periodicity requires <span class=\"fl-inline\">e^{ikL}=1</span>. The phase can wind through any integer number of complete turns, so <span class=\"fl-inline\">p_n=2\\pi n\\hbar/L</span> with <span class=\"fl-inline\">n\\in\\mathbb Z</span>.</p><p>Replacing periodicity by <span class=\"fl-inline\">\\psi(L)=e^{i\\gamma}\\psi(0)</span> shifts the sequence to <span class=\"fl-inline\">(2\\pi n+\\gamma)\\hbar/L</span> without changing the spacing.</p>",
  "other": {
   "A": "<p>Momentum is action divided by length. Increasing the box size reduces the separation of allowed momenta.</p>",
   "B": "<p>A general real wavenumber fails the endpoint phase condition.</p>",
   "C": "<p>Any integer winding returns to the same complex value at the end of the interval.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 16,
  "why": "<p>Commute <span class=\"fl-inline\">x</span> past each factor of <span class=\"fl-inline\">p</span> using <span class=\"fl-inline\">[x,p]=i\\hbar I</span>.</p><span class=\"fl-display\">[x,p^2]=[x,p]p+p[x,p]=2i\\hbar p.</span><p>With <span class=\"fl-inline\">H=p^2/(2m)+V(x)</span> the potential commutes with <span class=\"fl-inline\">x</span>. Hence <span class=\"fl-inline\">\\langle[x,H]\\rangle/(i\\hbar)=\\langle p\\rangle/m</span>, which gives the rate of change of the mean position.</p>",
  "other": {
   "A": "<p>Each elementary commutator replaces one momentum factor with a scalar, leaving just one momentum in each term.</p>",
   "B": "<p>Both elementary commutators enter with the same sign, so their contributions add.</p>",
   "C": "<p>Applying the commutator to a wavefunction leaves its first derivative. Multiplication by position would give a different operation.</p>"
  }
 },
 "MCQ-46": {
  "answer": "B",
  "page": 17,
  "why": "<p>A turn about <span class=\"fl-inline\">z</span> changes the azimuth <span class=\"fl-inline\">\\phi</span> while preserving <span class=\"fl-inline\">r</span> and <span class=\"fl-inline\">\\theta</span>. The active rotation of the orbital has argument <span class=\"fl-inline\">\\phi-\\delta</span>, giving <span class=\"fl-inline\">L_z=-i\\hbar\\partial_\\phi</span>.</p><span class=\"fl-display\">L_z e^{im\\phi}=m\\hbar e^{im\\phi}.</span><p>Single-valued orbital functions return to themselves under <span class=\"fl-inline\">\\phi\\to\\phi+2\\pi</span>, so <span class=\"fl-inline\">m</span> is integral.</p>",
  "other": {
   "A": "<p>Differentiating radius would change a spherically symmetric radial function under a rotation.</p>",
   "C": "<p>Multiplication by a polar cosine generally mixes different orbital multiplets and does not yield the azimuthal eigenvalue.</p>",
   "D": "<p>The second derivative with this coefficient gives <span class=\"fl-inline\">L_z^2</span> and loses the sign of <span class=\"fl-inline\">m</span>.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 17,
  "why": "<p>The angular momentum algebra gives <span class=\"fl-inline\">[L^2,L_z]=0</span>. The kets <span class=\"fl-inline\">|\\ell,m\\rangle</span> therefore carry sharp values <span class=\"fl-inline\">\\hbar^2\\ell(\\ell+1)</span> and <span class=\"fl-inline\">m\\hbar</span>.</p><p>For <span class=\"fl-inline\">\\ell&gt;0</span> the transverse second moments sum to <span class=\"fl-inline\">\\hbar^2[\\ell(\\ell+1)-m^2]&gt;0</span> and the transverse means vanish. By axial symmetry both transverse components have nonzero spread.</p>",
  "other": {
   "A": "<p>The commutator is <span class=\"fl-inline\">i\\hbar L_z</span>, so the two components have no complete common eigenbasis across all multiplets.</p>",
   "C": "<p>Simultaneously sharp Cartesian components would require all three to annihilate the state, leaving only <span class=\"fl-inline\">\\ell=0</span>.</p>",
   "D": "<p>Selecting a precise angle requires superposing angular waves. The angular Laplacian differentiates the azimuthal dependence.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 17,
  "why": "<p>For <span class=\"fl-inline\">\\ell=0</span> the spatial wavefunction is unchanged by orbital rotations. The spin state can still be spin up or spin down along a chosen axis, with <span class=\"fl-inline\">S^2=3\\hbar^2/4</span>.</p><p>A magnetic interaction proportional to <span class=\"fl-inline\">L_z+g_s S_z</span> then produces a spin-dependent splitting even though the orbital term vanishes.</p>",
  "other": {
   "B": "<p>Substituting <span class=\"fl-inline\">\\ell=0</span> into <span class=\"fl-inline\">\\ell(\\ell+1)\\hbar^2</span> gives exactly zero.</p>",
   "C": "<p>The only allowed magnetic projection is <span class=\"fl-inline\">m=0</span>. A nonzero component is also incompatible with a zero sum of component squares.</p>",
   "D": "<p>The letter <span class=\"fl-inline\">s</span> describes the orbital function and places no such restriction on the electron's intrinsic spin.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 18,
  "why": "<p>Use <span class=\"fl-inline\">\\dot{\\langle A\\rangle}=(i/\\hbar)\\langle[H,A]\\rangle</span> for an observable without explicit time dependence. Acting on a test function gives <span class=\"fl-inline\">[V,p]\\psi=i\\hbar V'\\psi</span>. The kinetic term commutes with <span class=\"fl-inline\">p</span>.</p><span class=\"fl-display\">\\frac{d\\langle p\\rangle}{dt}=-\\langle V'(x)\\rangle.</span><p>Similarly <span class=\"fl-inline\">[p^2,x]=-2i\\hbar p</span> and <span class=\"fl-inline\">[V,x]=0</span> give <span class=\"fl-inline\">d\\langle x\\rangle/dt=\\langle p\\rangle/m</span>.</p>",
  "other": {
   "A": "<p>The two factors of <span class=\"fl-inline\">i</span> supply the minus sign of the force.</p>",
   "B": "<p>For a nonlinear force the average depends on more than the mean coordinate.</p>",
   "C": "<p>The right side is a velocity. The derivative of momentum has the units of force.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 18,
  "why": "<p>With <span class=\"fl-inline\">V=m\\omega^2x^2/2</span> the force is linear, so <span class=\"fl-inline\">\\langle V'\\rangle=m\\omega^2\\langle x\\rangle</span>. Combining the first-moment equations gives</p><span class=\"fl-display\">\\frac{d^2\\langle x\\rangle}{dt^2}+\\omega^2\\langle x\\rangle=0.</span><p>The center follows the oscillator law even for an extended state. The ground state has center zero and position variance <span class=\"fl-inline\">\\hbar/(2m\\omega)</span>, which is positive.</p>",
  "other": {
   "B": "<p>The quartic force involves <span class=\"fl-inline\">\\langle x^3\\rangle</span>, which can change while <span class=\"fl-inline\">\\langle x\\rangle</span> is fixed.</p>",
   "C": "<p>Differentiability supplies a local force but cannot make an arbitrary nonlinear average a function of the first moments alone.</p>",
   "D": "<p>The walls reverse momentum in a manner that depends on the wavefunction near the endpoints. They do not exert a linear restoring force.</p>"
  }
 },
 "FRQ-01": {
  "page": 19,
  "why": "<p><b>(a)</b> The index <span class=\"fl-inline\">j</span> selects the input ket. Taking its image's inner product with <span class=\"fl-inline\">\\langle i|</span> reads the output row <span class=\"fl-inline\">i</span>. Thus <span class=\"fl-inline\">(2,-i)^\\mathsf T</span> and <span class=\"fl-inline\">(3,1)^\\mathsf T</span> are the two columns.</p><span class=\"fl-display\">A=\\begin{pmatrix}2&amp;3\\\\-i&amp;1\\end{pmatrix}.</span><p><b>(b)</b> By linearity the output is <span class=\"fl-inline\">(A|1\\rangle+2A|2\\rangle)/\\sqrt5</span>. The first component has numerator <span class=\"fl-inline\">2+6</span> and the second <span class=\"fl-inline\">-i+2</span>. Matrix multiplication confirms the same result.</p><span class=\"fl-display\">\\frac1{\\sqrt5}\\begin{pmatrix}2&amp;3\\\\-i&amp;1\\end{pmatrix}\\binom12=\\frac1{\\sqrt5}\\binom{8}{2-i}.</span><p><b>(c)</b> Transpose the matrix and conjugate every entry.</p><span class=\"fl-display\">A^\\dagger=\\begin{pmatrix}2&amp;i\\\\3&amp;1\\end{pmatrix}.</span><p>The upper-right entry becomes <span class=\"fl-inline\">i</span> instead of <span class=\"fl-inline\">3</span>, so <span class=\"fl-inline\">A</span> fails the Hermitian condition.</p><p><b>(d)</b> Take the columns of <span class=\"fl-inline\">U</span> to be the new basis kets in old coordinates. Then <span class=\"fl-inline\">\\psi'=U^\\dagger\\psi</span> and <span class=\"fl-inline\">A'=U^\\dagger A U</span>. Multiplying gives <span class=\"fl-inline\">A'\\psi'=U^\\dagger A\\psi</span>, precisely the new coordinates of the original output. Converting back cancels <span class=\"fl-inline\">U U^\\dagger</span>, preserving the quadratic form and the spectrum.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identifies input columns. Places the first image correctly. Places the second image correctly.</li><li><b>Part (b), 3 points.</b> Expands the ket by linearity. Performs the row products. Retains the original scale in the matching output.</li><li><b>Part (c), 3 points.</b> Transposes both off-diagonal entries. Conjugates the imaginary coefficient. Identifies a failed equality.</li><li><b>Part (d), 3 points.</b> Transforms the ket. Transforms the matrix by similarity. Shows output covariance.</li></ul><h4>Alternative approach</h4><p>A solution using explicit outer products <i>A=Σ<sub>ij</sub>A<sub>ij</sub>|i</i>⟩⟨ <i>j|</i> is acceptable and makes the column rule transparent.</p><h4>Common errors</h4><p>Common errors include putting output vectors into rows, conjugating A without transposing it, or changing the matrix while leaving state components in the old basis.</p>"
 },
 "FRQ-02": {
  "page": 20,
  "why": "<p><b>(a)</b> Take <span class=\"fl-inline\">B_{12}=2+i</span>. The reverse entry <span class=\"fl-inline\">B_{21}=2-i</span> is its conjugate, and both diagonal entries are real. Thus <span class=\"fl-inline\">B^\\dagger=B</span>. Its eigenvalues and expectations are real and eigenvectors of different eigenvalues are orthogonal. As a check,</p><span class=\"fl-display\">\\det(B-\\lambda I)=(1-\\lambda)(4-\\lambda)-5</span><span class=\"fl-display\">=\\lambda^2-5\\lambda-1.</span><p>The two roots are <span class=\"fl-inline\">(5\\pm\\sqrt{29})/2</span>.</p><p><b>(b)</b> Let the input column be <span class=\"fl-inline\">(a,b)^\\mathsf T</span>, with <span class=\"fl-inline\">|a|^2+|b|^2=1</span>. Contract with its conjugate row.</p><span class=\"fl-display\">\\langle B\\rangle=|a|^2+4|b|^2+a^*(2+i)b+b^*(2-i)a</span><span class=\"fl-display\">=|a|^2+4|b|^2+2\\,\\mathrm{Re}[a^*(2+i)b].</span><p><b>(c)</b> Hermiticity relates opposite entries to each other. They can carry phases as long as those phases reverse on conjugation. A relative phase between <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">b</span> changes the real cross term and can affect the measured mean.</p><p><b>(d)</b> After the change, <span class=\"fl-inline\">B_{21}=2-2i\\ne B_{12}^*</span>. Try <span class=\"fl-inline\">(1,1)^\\mathsf T/\\sqrt2</span> in the modified matrix.</p><span class=\"fl-display\">\\langle B_{\\rm new}\\rangle=(9-i)/2.</span><p>The imaginary part excludes an interpretation as a mean of real measurement results.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Verifies both diagonal entries. Verifies the off-diagonal relation. States consequences for eigenvalues and expectations.</li><li><b>Part (b), 3 points.</b> Uses a normalized complex vector. Obtains both cross terms. Pairs them to show reality.</li><li><b>Part (c), 3 points.</b> Describes conjugate pairing. Permits complex state amplitudes. Relates phase to the real cross term.</li><li><b>Part (d), 3 points.</b> Locates the mismatched entry. Gives a normalized witness. Interprets the nonreal mean.</li></ul><h4>Alternative approach</h4><p>Diagonalizing B and invoking real eigenvalues is an acceptable alternative verification, although direct conjugate symmetry should still be stated.</p><h4>Common errors</h4><p>Frequent errors are checking only real diagonals, requiring symmetric rather than conjugate-symmetric entries, or declaring every nonreal expectation physically meaningful.</p>"
 },
 "FRQ-03": {
  "page": 20,
  "why": "<p><b>(a)</b> In <span class=\"fl-inline\">AB|\\psi\\rangle</span> the operation <span class=\"fl-inline\">B</span> acts first. In <span class=\"fl-inline\">BA|\\psi\\rangle</span> the operation <span class=\"fl-inline\">A</span> acts first. Subtract their output kets in the stated order to obtain <span class=\"fl-inline\">[A,B]|\\psi\\rangle</span>.</p><p><b>(b)</b> On smooth test functions of compact support both operations and their products are defined. Compute</p><span class=\"fl-display\">xp\\psi=-i\\hbar x\\psi',\\qquad px\\psi=-i\\hbar(\\psi+x\\psi').</span><p>The two terms proportional to <span class=\"fl-inline\">x\\psi'</span> cancel on subtraction, leaving <span class=\"fl-inline\">[x,p]\\psi=i\\hbar\\psi</span>.</p><p><b>(c)</b> Add and subtract <span class=\"fl-inline\">pxp</span> between <span class=\"fl-inline\">xp^2</span> and <span class=\"fl-inline\">p^2x</span>. This gives the product rule</p><span class=\"fl-display\">[x,p^2]=[x,p]p+p[x,p]=2i\\hbar p.</span><p><b>(d)</b> For a general pair, equal outputs imply that this ket is in the kernel of the commutator. For example, <span class=\"fl-inline\">L_x</span> and <span class=\"fl-inline\">L_y</span> have equal ordered products on an <span class=\"fl-inline\">m=0</span> ket because <span class=\"fl-inline\">[L_x,L_y]=i\\hbar L_z</span>. This fails on <span class=\"fl-inline\">m\\ne0</span>. For <span class=\"fl-inline\">x,p</span> the commutator has no nonzero vector in its kernel on the test domain. Proving commutation requires an identity on the relevant domain.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Gives both action orders. Defines the signed commutator. Interprets its action on an input.</li><li><b>Part (b), 3 points.</b> Evaluates the first order. Applies the product rule to the reverse order. Obtains the identity times <span class=\"fl-inline\">i\\hbar</span>.</li><li><b>Part (c), 3 points.</b> Inserts the intermediate product. Forms two ordered commutators. Gets the factor of two.</li><li><b>Part (d), 3 points.</b> Restricts the inference to one input. Shows why this is insufficient in general. Identifies the special canonical case or the required full-domain check.</li></ul><h4>Alternative approach</h4><p>Directly differentiating twice is acceptable for part (c), provided the product rule is applied to every factor.</p><h4>Common errors</h4><p>Errors include reading products left to right, treating derivatives as commuting numbers, or inferring a global operator identity from one specially chosen state.</p>"
 },
 "FRQ-04": {
  "page": 21,
  "why": "<p><b>(a)</b> The magnitudes squared are <span class=\"fl-inline\">3/4</span> at <span class=\"fl-inline\">E_1</span> and <span class=\"fl-inline\">1/4</span> at <span class=\"fl-inline\">E_2</span>. The phase has unit modulus. The mean <span class=\"fl-inline\">\\bar E=(3E_1+E_2)/4</span> lies strictly between the two outcomes.</p><p><b>(b)</b> Weight the squared energies using the same probabilities and subtract the squared mean.</p><span class=\"fl-display\">(\\Delta E)^2=\\frac{3E_1^2+E_2^2}{4}-\\frac{(3E_1+E_2)^2}{16}</span><span class=\"fl-display\">=\\frac3{16}(E_2-E_1)^2.</span><p>This is positive as posed. It would vanish if only one level were populated or both had the same energy.</p><p><b>(c)</b> Factor off the first energy's common phase. With <span class=\"fl-inline\">\\delta=\\alpha-(E_2-E_1)t/\\hbar</span> the state becomes</p><span class=\"fl-display\">|\\psi(t)\\rangle=e^{-iE_1t/\\hbar}\\left(\\frac{\\sqrt3}2|E_1\\rangle+\\frac{e^{i\\delta}}2|E_2\\rangle\\right).</span><p>The energy probabilities, mean and variance are all constant.</p><p><b>(d)</b> An observable with a nonzero off-diagonal element can reveal this phase. For example project onto <span class=\"fl-inline\">(|E_1\\rangle+|E_2\\rangle)/\\sqrt2</span>. The probability is <span class=\"fl-inline\">1/2+(\\sqrt3/4)\\cos\\delta</span>. A function of <span class=\"fl-inline\">H</span> has no such cross term.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Computes both weights. Gives the mean. Distinguishes the mean from a single result.</li><li><b>Part (b), 3 points.</b> Computes the second moment. Simplifies the variance. States the zero-spread conditions.</li><li><b>Part (c), 3 points.</b> Evolves both amplitudes. Finds the relative phase. Preserves the energy distribution.</li><li><b>Part (d), 3 points.</b> Chooses a suitable observable. Computes or identifies its interference term. Explains why energy alone is insensitive.</li></ul><h4>Alternative approach</h4><p>Leaving the phase evolution as <span class=\"fl-inline\">e^{-i(E_2 -E_1)t/\\hbar}</span> is acceptable regardless of which component is used as the reference phase.</p><h4>Common errors</h4><p>Common errors are treating the expectation as a third outcome, retaining alpha in energy probabilities, or asserting that all expectations remain constant under a time-independent Hamiltonian.</p>"
 },
 "FRQ-05": {
  "page": 22,
  "why": "<p><b>(a)</b> Define <span class=\"fl-inline\">N=\\int|\\psi|^2dx</span>. Insert the differential operator between the conjugated and unconjugated wavefunctions.</p><span class=\"fl-display\">\\langle H\\rangle=-\\frac{\\hbar^2}{2mN}\\int\\psi^*\\psi''\\,dx</span><span class=\"fl-display\">{}+\\frac1N\\int V|\\psi|^2dx.</span><p>The first term is kinetic and the second averages the potential over the normalized density.</p><p><b>(b)</b> Move one derivative onto the bra.</p><span class=\"fl-display\">-\\int\\psi^*\\psi''dx=\\int|\\psi'|^2dx-[\\psi^*\\psi']_{\\rm ends}.</span><p>Require the bracket to vanish. Sufficient decay of <span class=\"fl-inline\">\\psi</span> and <span class=\"fl-inline\">\\psi'</span> at both infinities does this. On a finite interval Dirichlet values or periodic matching of both factors also suffice.</p><p><b>(c)</b> The remaining kinetic expectation is <span class=\"fl-inline\">\\hbar^2\\int|\\psi'|^2dx/(2mN)</span>. The integrand is nonnegative, <span class=\"fl-inline\">m&gt;0</span> and the nonzero trial function gives <span class=\"fl-inline\">N&gt;0</span>. Consequently <span class=\"fl-inline\">\\langle T\\rangle\\ge0</span>.</p><p><b>(d)</b> Write <span class=\"fl-inline\">\\psi=R e^{iS}</span> with real <span class=\"fl-inline\">R,S</span>. Then <span class=\"fl-inline\">\\psi'=e^{iS}(R'+iRS')</span> and</p><span class=\"fl-display\">|\\psi'|^2=(R')^2+R^2(S')^2.</span><p>The density remains <span class=\"fl-inline\">R^2</span>. For <span class=\"fl-inline\">S=kx</span> the extra kinetic expectation is exactly <span class=\"fl-inline\">\\hbar^2k^2/(2m)</span>, corresponding to a uniform phase gradient.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Defines the squared norm. Writes the kinetic form. Writes the normalized potential average.</li><li><b>Part (b), 3 points.</b> Shows the endpoint term. Gives its sign. States a sufficient cancellation condition.</li><li><b>Part (c), 3 points.</b> Identifies the squared derivative. Uses positive mass and norm. Concludes nonnegativity under the stated condition.</li><li><b>Part (d), 3 points.</b> Differentiates both factors. Evaluates the modulus square. Relates a phase gradient to extra energy at fixed density.</li></ul><h4>Alternative approach</h4><p>A three-dimensional derivation with gradients and a surface integral is fully equivalent.</p><h4>Common errors</h4><p>Errors include discarding boundary terms without naming a domain, leaving the kinetic form negative, or confusing a global phase with a spatial phase gradient.</p>"
 },
 "FRQ-06": {
  "page": 23,
  "why": "<p><b>(a)</b> A derivative scales as <span class=\"fl-inline\">1/a</span>, giving kinetic energy <span class=\"fl-inline\">C/a^2</span>, and Coulomb attraction scales as <span class=\"fl-inline\">-D/a</span>. For each admissible trial function the variational guarantee is <span class=\"fl-inline\">E(a)\\ge E_0</span>. Here <span class=\"fl-inline\">a</span> is positive.</p><p><b>(b)</b> Differentiate, multiply by <span class=\"fl-inline\">a^3</span> and solve for the stationary width.</p><span class=\"fl-display\">E'(a)=\\frac{-2C+Da}{a^3},\\qquad a_*=\\frac{2C}{D}.</span><p>At this point the potential contribution is twice the kinetic contribution in magnitude.</p><span class=\"fl-display\">E(a_*)=\\frac{D^2}{4C}-\\frac{D^2}{2C}=-\\frac{D^2}{4C}.</span><p><b>(c)</b> At the stationary point <span class=\"fl-inline\">E''(a_*)=2C/a_*^4&gt;0</span>. The energy rises to positive infinity near zero and tends to zero from below at large width. Since <span class=\"fl-inline\">[C]=\\mathrm{energy}\\times\\mathrm{length}^2</span> and <span class=\"fl-inline\">[D]=\\mathrm{energy}\\times\\mathrm{length}</span>, the optimum has length units and the minimum has energy units. A normalized spectral average cannot fall below its lowest energy.</p><p><b>(d)</b> Suppose <span class=\"fl-inline\">E(a,b_0)=E(a)</span> for all original trials. Then the expanded minimum can always reproduce the old result.</p><span class=\"fl-display\">E_0\\le\\min_{a,b}E(a,b)\\le E(a_*,b_0).</span><p>Improvement may be zero if the added parameter supplies no better shape.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Interprets the localization term. Interprets the attraction. States the upper-bound inequality.</li><li><b>Part (b), 3 points.</b> Differentiates both powers. Solves for the positive width. Substitutes to find the minimum energy.</li><li><b>Part (c), 3 points.</b> Checks the minimum and endpoints. Checks both dimensions. Justifies the bound by spectral averaging.</li><li><b>Part (d), 3 points.</b> Requires a nested family. Orders the two minima. Allows equality.</li></ul><h4>Alternative approach</h4><p>Completing the square in the variable <i>1/a</i> is an acceptable alternative minimization.</p><h4>Common errors</h4><p>Typical errors are balancing magnitudes without the derivative factor two, calling the result a lower bound, or claiming more parameters automatically guarantee the exact wavefunction.</p>"
 },
 "FRQ-07": {
  "page": 24,
  "why": "<p><b>(a)</b> Apply <span class=\"fl-inline\">\\hat x</span> on the right. The generalized eigenvalue gives <span class=\"fl-inline\">x'</span> and the overlap is the delta function.</p><span class=\"fl-display\">\\langle x|\\hat x|x'\\rangle=x'\\delta(x-x')=x\\delta(x-x').</span><p>The two expressions agree when integrated against a test function.</p><p><b>(b)</b> Put one resolution of the identity on each side of the operator. Integrate over <span class=\"fl-inline\">x'</span> first.</p><span class=\"fl-display\">\\langle x\\rangle=\\iint\\psi^*(x)x\\delta(x-x')\\psi(x')\\,dx'\\,dx</span><span class=\"fl-display\">=\\int x|\\psi(x)|^2dx.</span><p>This is the measured distribution's first moment.</p><p><b>(c)</b> Expand <span class=\"fl-inline\">\\langle(x-\\langle x\\rangle)^2\\rangle</span> to obtain <span class=\"fl-inline\">(\\Delta x)^2=\\langle x^2\\rangle-\\langle x\\rangle^2</span>. For even density the first moment vanishes by oddness. The integrand for the second is even and nonnegative, giving a positive width for a packet spread away from zero.</p><p><b>(d)</b> For <span class=\"fl-inline\">\\psi_a(x)=\\psi(x-a)</span> use <span class=\"fl-inline\">u=x-a</span> in both integrals. The mean becomes <span class=\"fl-inline\">\\langle x\\rangle_a=\\langle x\\rangle+a</span>. Since <span class=\"fl-inline\">x-\\langle x\\rangle_a=u-\\langle x\\rangle</span>, the variance and standard deviation are unchanged.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Uses the position eigenvalue. Inserts delta normalization. Justifies exchanging the coordinate labels on the support.</li><li><b>Part (b), 3 points.</b> Writes the two resolutions. Collapses the primed integral. Identifies the normalized first moment.</li><li><b>Part (c), 3 points.</b> Defines variance. Uses oddness for the mean. Explains why the second moment survives.</li><li><b>Part (d), 3 points.</b> Substitutes the shifted coordinate. Translates the mean. Proves invariance of the centered moment.</li></ul><h4>Alternative approach</h4><p>Using the spectral-measure language instead of delta kernels is acceptable when it reproduces the same probability moments.</p><h4>Common errors</h4><p>Common mistakes are treating <i>δ(x-x')</i> as an ordinary dimensionless number, equating zero mean with certainty, or letting rigid translation change the packet width.</p>"
 },
 "FRQ-08": {
  "page": 25,
  "why": "<p><b>(a)</b> For small real <span class=\"fl-inline\">a</span> the coordinate and generator expansions are</p><span class=\"fl-display\">\\psi(x-a)=\\psi(x)-a\\psi'(x)+O(a^2),</span><span class=\"fl-display\">T(a)\\psi=\\psi-\\frac{ia}{\\hbar}p\\psi+O(a^2).</span><p>Equating the first-order terms yields <span class=\"fl-inline\">p\\psi=-i\\hbar\\psi'</span>.</p><p><b>(b)</b> Take <span class=\"fl-inline\">\\psi(x)=C e^{-x^2/(4\\sigma^2)}</span>. The translated packet is</p><span class=\"fl-display\">(T(a)\\psi)(x)=C e^{-(x-a)^2/(4\\sigma^2)}.</span><p>Its density is maximal at <span class=\"fl-inline\">x=a</span>. The sign in the argument tells which original value now appears at <span class=\"fl-inline\">x</span>.</p><p><b>(c)</b> Successive evaluation gives <span class=\"fl-inline\">\\psi((x-a)-b)=\\psi(x-(a+b))</span>, proving <span class=\"fl-inline\">T(a)T(b)=T(a+b)</span>. On the full line the self-adjoint momentum generates a unitary group, so <span class=\"fl-inline\">T(a)^\\dagger=T(-a)</span> and the product with its adjoint is the identity. Equivalently, substitution <span class=\"fl-inline\">u=x-a</span> preserves the norm integral.</p><p><b>(d)</b> Using <span class=\"fl-inline\">e^{+iap/\\hbar}=T(-a)</span> instead gives <span class=\"fl-inline\">\\psi(x+a)</span> and moves the original center to <span class=\"fl-inline\">-a</span>. Both the exponential and the coordinate action must reverse together.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Expands the shifted function. Expands the exponential. Solves for the signed generator.</li><li><b>Part (b), 3 points.</b> Chooses a centered Gaussian. Shifts the whole argument. Locates the new maximum.</li><li><b>Part (c), 3 points.</b> Composes the displacements. Establishes inverse and adjoint. Checks normalization.</li><li><b>Part (d), 3 points.</b> Reverses the exponent. Derives the new argument. Interprets the displacement.</li></ul><h4>Alternative approach</h4><p>A passive-coordinate convention is acceptable if its meaning is declared and every sign is transformed consistently.</p><h4>Common errors</h4><p>Errors include believing <i>ψ(x-a)</i> moves the peak toward negative x, squaring the wavefunction during translation, or multiplying successive displacement parameters.</p>"
 },
 "FRQ-09": {
  "page": 25,
  "why": "<p><b>(a)</b> On a length <span class=\"fl-inline\">L</span> use <span class=\"fl-inline\">u_n(x)=e^{ik_nx}/\\sqrt L</span>. Endpoint matching requires <span class=\"fl-inline\">e^{ik_nL}=1</span>, or <span class=\"fl-inline\">k_n=2\\pi n/L</span> for integer <span class=\"fl-inline\">n</span>. Applying the generator gives</p><span class=\"fl-display\">-i\\hbar u_n'=\\hbar k_n u_n,\\quad p_n=2\\pi n\\hbar/L.</span><p><b>(b)</b> The orthonormal components have <span class=\"fl-inline\">P(p_n)=|c_n|^2</span> with <span class=\"fl-inline\">\\sum_n|c_n|^2=1</span>. For finite second moment,</p><span class=\"fl-display\">\\bar p=\\sum_n |c_n|^2p_n,\\quad</span><span class=\"fl-display\">(\\Delta p)^2=\\sum_n |c_n|^2 p_n^2-\\bar p^2.</span><p>No phase appears in these diagonal sums.</p><p><b>(c)</b> Choose nonzero <span class=\"fl-inline\">k</span> and combine <span class=\"fl-inline\">u_k</span> and <span class=\"fl-inline\">u_{-k}</span> with equal magnitudes. Removing their mutual coherence leaves the same two momentum weights <span class=\"fl-inline\">1/2</span>. In both cases <span class=\"fl-inline\">\\bar p=0</span> and <span class=\"fl-inline\">(\\Delta p)^2=\\hbar^2 k^2</span>.</p><p><b>(d)</b> Take the coherent ket proportional to <span class=\"fl-inline\">e^{ikx}+e^{i\\alpha}e^{-ikx}</span>. Its normalized position density is</p><span class=\"fl-display\">\\rho_{\\rm coh}(x)=\\frac{1+\\cos(2kx-\\alpha)}{L}.</span><p>The mixture gives <span class=\"fl-inline\">\\rho_{\\rm mix}=1/L</span>. Count positions on identically prepared copies using bins narrow compared with <span class=\"fl-inline\">\\pi/|k|</span>. A stable phase produces repeatable maxima and nodes.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Normalizes the waves. Enforces periodicity. Computes the derivative eigenvalue.</li><li><b>Part (b), 3 points.</b> Identifies the probabilities. Weights the eigenvalues. Subtracts the squared mean from the second moment.</li><li><b>Part (c), 3 points.</b> Compares the two weights. Evaluates the mean. Evaluates the variance in both preparations.</li><li><b>Part (d), 3 points.</b> Obtains the coherent cross term. Gives the flat mixture. Specifies a spatially resolved test.</li></ul><h4>Alternative approach</h4><p>Delta-normalized waves on the infinite line may replace the periodic box if the associated distributions are handled correctly.</p><h4>Common errors</h4><p>Common errors are assigning <i>k</i> instead of ℏ <i>k</i> as momentum, adding momentum amplitudes to get one outcome, or claiming identical momentum statistics imply identical states.</p>"
 },
 "FRQ-10": {
  "page": 26,
  "why": "<p><b>(a)</b> Integrate the derivative of <span class=\"fl-inline\">\\psi</span> against <span class=\"fl-inline\">\\phi^*</span> on <span class=\"fl-inline\">[0,L]</span>. Moving the derivative gives the bulk term <span class=\"fl-inline\">\\int i\\hbar(\\phi')^*\\psi\\,dx=\\langle p\\phi|\\psi\\rangle</span>. The remaining boundary form is</p><span class=\"fl-display\">\\langle\\phi|p\\psi\\rangle-\\langle p\\phi|\\psi\\rangle=-i\\hbar[\\phi^*\\psi]_0^L.</span><p>Symmetry requires cancellation for every pair of vectors in the domain.</p><p><b>(b)</b> Periodic <span class=\"fl-inline\">\\phi,\\psi</span> have equal endpoint values, so the products at <span class=\"fl-inline\">L</span> and zero match. More generally, imposing the same twist <span class=\"fl-inline\">e^{i\\gamma}</span> on both functions gives a factor <span class=\"fl-inline\">e^{-i\\gamma}e^{i\\gamma}=1</span> in the product.</p><p><b>(c)</b> The first-order eigenvalue equation gives <span class=\"fl-inline\">C e^{ipx/\\hbar}</span>. Periodicity then requires <span class=\"fl-inline\">pL/\\hbar=2\\pi n</span>. The norm integral is <span class=\"fl-inline\">|C|^2L</span>, fixing the magnitude of <span class=\"fl-inline\">C</span>.</p><span class=\"fl-display\">p_n=2\\pi n\\hbar/L,\\quad u_n(x)=e^{2\\pi i n x/L}/\\sqrt L.</span><p><b>(d)</b> A derivative expression needs a domain. With unrestricted endpoints one could take <span class=\"fl-inline\">\\phi=1</span> and <span class=\"fl-inline\">\\psi=x/L</span>, leaving boundary form <span class=\"fl-inline\">-i\\hbar</span>. A common phase twist instead gives a self-adjoint realization on the appropriate differentiable domain and shifts <span class=\"fl-inline\">p_n</span> by <span class=\"fl-inline\">\\hbar\\gamma/L</span>. The endpoint data affect measured momenta.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Moves the derivative onto the conjugate. Gets the signed boundary term. Requires all allowed pairs.</li><li><b>Part (b), 3 points.</b> Applies periodicity to both functions. Matches endpoint products. Explains cancellation including conjugation.</li><li><b>Part (c), 3 points.</b> Solves the differential equation. Obtains the integer spectrum. Normalizes each eigenfunction.</li><li><b>Part (d), 3 points.</b> Gives an example of failed cancellation. Distinguishes the differential formula from its domain. Relates a valid boundary choice to the spectrum.</li></ul><h4>Alternative approach</h4><p>A phase-twisted condition <i>ψ(L)=e<sup>iβ</sup>ψ(0)</i> is acceptable if its spectrum is shifted consistently.</p><h4>Common errors</h4><p>Errors include checking the boundary term only with <i>φ=ψ</i>, omitting the normalization length, or treating all derivative domains as spectrally identical.</p>"
 },
 "FRQ-11": {
  "page": 27,
  "why": "<p><b>(a)</b> On the specified common domain, <span class=\"fl-inline\">xp\\psi=-i\\hbar x\\psi'</span> and <span class=\"fl-inline\">px\\psi=-i\\hbar(\\psi+x\\psi')</span>. Subtraction leaves <span class=\"fl-inline\">[x,p]\\psi=i\\hbar\\psi</span>.</p><p><b>(b)</b> Put <span class=\"fl-inline\">u=(x-\\langle x\\rangle)\\psi</span> and <span class=\"fl-inline\">v=(p-\\langle p\\rangle)\\psi</span>. Their norms are the two standard deviations. Cauchy-Schwarz bounds their inner product, whose imaginary part is fixed by the commutator.</p><span class=\"fl-display\">\\Delta x\\,\\Delta p\\ge|\\mathrm{Im}\\langle u|v\\rangle|</span><span class=\"fl-display\">=\\tfrac12|\\langle[x,p]\\rangle|=\\hbar/2.</span><p><b>(c)</b> Prepare two independent ensembles in the same state. Measure position on one and momentum on the other. The two observed spreads must satisfy the inequality even though no particle undergoes both tests. Sequential measurement disturbance raises a separate question.</p><p><b>(d)</b> A zero spread would require <span class=\"fl-inline\">(x-\\langle x\\rangle)\\psi=0</span> almost everywhere, concentrating the entire norm on a single point. No square-integrable function supported there has unit norm. The formal delta ket is a generalized vector. As normalizable packets narrow, <span class=\"fl-inline\">\\Delta p\\ge\\hbar/(2\\Delta x)</span> grows without bound.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Calculates the first product. Includes the product-rule term. Obtains the signed commutator.</li><li><b>Part (b), 3 points.</b> Uses centered operators. Relates their inner product to the commutator. Gives the lower bound for standard deviations.</li><li><b>Part (c), 3 points.</b> Uses identical preparations. Separates the two measurements. Attributes the bound to the prepared state.</li><li><b>Part (d), 3 points.</b> Tests the zero-variance condition. Explains the failure of ordinary normalization. Infers the narrowing limit for momentum.</li></ul><h4>Alternative approach</h4><p>A Cauchy-Schwarz derivation of the uncertainty relation is acceptable if domains and centered operators are noted.</p><h4>Common errors</h4><p>Common errors are using the commutator with the wrong sign, replacing standard deviations by means, or interpreting the relation as merely a defect of measuring instruments.</p>"
 },
 "FRQ-12": {
  "page": 28,
  "why": "<p><b>(a)</b> For an active turn of the state, the new value at <span class=\"fl-inline\">(x,y)</span> comes from <span class=\"fl-inline\">(x+y\\delta\\theta,y-x\\delta\\theta)</span> to first order. Taylor expansion gives</p><span class=\"fl-display\">\\psi'=\\psi-\\delta\\theta(x\\partial_y-y\\partial_x)\\psi+O(\\delta\\theta^2).</span><p>Comparing with <span class=\"fl-inline\">1-i\\delta\\theta L_z/\\hbar</span> fixes the generator.</p><p><b>(b)</b> Substitute <span class=\"fl-inline\">p_x=-i\\hbar\\partial_x</span> and <span class=\"fl-inline\">p_y=-i\\hbar\\partial_y</span> into the cross product.</p><span class=\"fl-display\">L_z=xp_y-yp_x=-i\\hbar(x\\partial_y-y\\partial_x).</span><p>The cross-coordinate products have no extra derivative term because <span class=\"fl-inline\">\\partial_y x=\\partial_x y=0</span>.</p><p><b>(c)</b> By the chain rule at fixed radius and polar angle, <span class=\"fl-inline\">x\\partial_y-y\\partial_x=\\partial_\\phi</span>. Thus <span class=\"fl-inline\">L_z e^{im\\phi}=m\\hbar e^{im\\phi}</span>. A full turn of a single-valued scalar gives <span class=\"fl-inline\">e^{2\\pi i m}=1</span>, so <span class=\"fl-inline\">m</span> is integral.</p><p><b>(d)</b> A spinor also transforms in its internal components under rotations. The total generator is <span class=\"fl-inline\">J_z=L_z+S_z</span>. The orbital argument above constrains the spatial factor alone, so an electron can have spin projections <span class=\"fl-inline\">\\pm\\hbar/2</span> even with an <span class=\"fl-inline\">s</span> orbital.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Uses the inverse coordinate displacement. Expands to first order. Compares with the active unitary convention.</li><li><b>Part (b), 3 points.</b> Substitutes both components. Preserves the subtraction order. Verifies the differential generator.</li><li><b>Part (c), 3 points.</b> Uses the azimuthal derivative. Finds the signed eigenvalue. Applies single-valuedness.</li><li><b>Part (d), 3 points.</b> Identifies the internal action. Gives the total generator. Allows half-integer spin with integer orbital labels.</li></ul><h4>Alternative approach</h4><p>An opposite active/passive sign convention is acceptable if the finite rotation and generator exponential are mutually consistent.</p><h4>Common errors</h4><p>Errors include using a plus rather than cross-product combination, identifying m with the total magnitude, or deriving spin from a literal rotating electron surface.</p>"
 },
 "FRQ-13": {
  "page": 29,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">L_x=yp_z-zp_y</span> and <span class=\"fl-inline\">L_y=zp_x-xp_z</span>. Only matching coordinate and momentum labels contribute. The two surviving products give</p><span class=\"fl-display\">[yp_z,zp_x]=-i\\hbar yp_x,</span><span class=\"fl-display\">[-zp_y,-xp_z]=i\\hbar xp_y.</span><p>Their sum is <span class=\"fl-inline\">i\\hbar(xp_y-yp_x)=i\\hbar L_z</span>. Cyclic permutation gives the other two relations.</p><p><b>(b)</b> Apply the product rule for commutators to each square, keeping the order of the factors.</p><span class=\"fl-display\">[L_x^2,L_z]=-i\\hbar(L_xL_y+L_yL_x),</span><span class=\"fl-display\">[L_y^2,L_z]=+i\\hbar(L_yL_x+L_xL_y).</span><p>They cancel, and <span class=\"fl-inline\">L_z^2</span> commutes with <span class=\"fl-inline\">L_z</span>, giving <span class=\"fl-inline\">[L^2,L_z]=0</span>.</p><p><b>(c)</b> In the common orbital basis <span class=\"fl-inline\">|\\ell,m\\rangle</span>, the eigenvalues are <span class=\"fl-inline\">\\hbar^2\\ell(\\ell+1)</span> and <span class=\"fl-inline\">\\hbar m</span>. Here <span class=\"fl-inline\">\\ell=0,1,2,\\ldots</span> and <span class=\"fl-inline\">m</span> runs in integer steps from <span class=\"fl-inline\">-\\ell</span> to <span class=\"fl-inline\">\\ell</span>.</p><p><b>(d)</b> For <span class=\"fl-inline\">\\ell&gt;0</span> the ratio <span class=\"fl-inline\">m/\\sqrt{\\ell(\\ell+1)}</span> is useful for visualization. It leaves the transverse components uncertain. Their individual means vanish in an <span class=\"fl-inline\">L_z</span> eigenstate and their variances sum to <span class=\"fl-inline\">\\hbar^2[\\ell(\\ell+1)-m^2]&gt;0</span>. A classical arrow with fully specified components cannot represent these simultaneous statistics.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Expands the Cartesian components. Computes the two signed surviving terms. Recognizes the third angular component.</li><li><b>Part (b), 3 points.</b> Uses the product rule. Gets opposite ordered sums. Includes the trivial third term and concludes commutation.</li><li><b>Part (c), 3 points.</b> Gives the squared magnitude. Gives the signed projection. States both label ranges.</li><li><b>Part (d), 3 points.</b> Interprets the projection ratio. Quantifies transverse spread. Recognizes the limitation of a vector picture.</li></ul><h4>Alternative approach</h4><p>A derivation using infinitesimal rotation composition rather than Cartesian expansion is acceptable for part (a).</p><h4>Common errors</h4><p>Common errors are dropping operator order during expansion, using <i>l<sup>2</sup></i>ℏ<i><sup>2</sup></i>, or treating projection eigenvalues as literal vector orientations.</p>"
 },
 "FRQ-14": {
  "page": 30,
  "why": "<p><b>(a)</b> Differentiate the three factors in <span class=\"fl-inline\">\\langle\\psi|A|\\psi\\rangle</span> one at a time. The normalization condition only fixes the sum of the two state terms for the identity operator.</p><span class=\"fl-display\">\\begin{aligned}\\frac{d\\langle A\\rangle}{dt}&amp;=\\langle\\dot\\psi|A|\\psi\\rangle\\\\&amp;+\\langle\\psi|\\partial_t A|\\psi\\rangle\\\\&amp;+\\langle\\psi|A|\\dot\\psi\\rangle.\\end{aligned}</span><p><b>(b)</b> The ket evolves with <span class=\"fl-inline\">-iH/\\hbar</span>. Taking the adjoint gives <span class=\"fl-inline\">+iH/\\hbar</span> acting to the right of the bra since <span class=\"fl-inline\">H=H^\\dagger</span>. The two terms thus contain <span class=\"fl-inline\">HA</span> and <span class=\"fl-inline\">-AH</span> in that order.</p><span class=\"fl-display\">\\frac{d\\langle A\\rangle}{dt}=\\frac{i}{\\hbar}\\langle[H,A]\\rangle+\\langle\\partial_t A\\rangle</span><p><b>(c)</b> For every state the expectation of the Hermitian operator on the right must vanish at every time. On a common domain this requires the operator identity</p><span class=\"fl-display\">\\partial_t A+\\frac{i}{\\hbar}[H,A]=0.</span><p>For a time-independent <span class=\"fl-inline\">A</span> this reduces to <span class=\"fl-inline\">[H,A]=0</span>. An explicitly varying observable can also obey the identity by cancellation. A constant mean in a single energy eigenstate would give insufficient evidence.</p><p><b>(d)</b> Use <span class=\"fl-inline\">H(t)</span> at the instant of differentiation. Schrödinger evolution involves its value, so differentiating the state once never calls for <span class=\"fl-inline\">\\dot H</span>. If <span class=\"fl-inline\">A=H(t)</span>, its own explicit derivative survives and <span class=\"fl-inline\">[H(t),H(t)]=0</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Differentiate the bra. Include the explicit operator derivative. Differentiate the ket.</li><li><b>Part (b), 3 points.</b> Derive the bra sign. Preserve both product orders. Combine them into the signed commutator with the explicit derivative.</li><li><b>Part (c), 3 points.</b> Require conservation for every state. Allow the two terms to cancel. Give the time-independent special case.</li><li><b>Part (d), 3 points.</b> Use the instantaneous Hamiltonian. Explain the absence of an extra derivative of the generator. Identify the energy exception.</li></ul><h4>Alternative approach</h4><p>Writing <span class=\"fl-inline\">\\langle[A,H]\\rangle/(i\\hbar)</span> reverses both the order and the prefactor sign. A density-matrix derivation gives the same result by cyclicity of the trace.</p><h4>Common errors</h4><p>Differentiating only the ket omits the <span class=\"fl-inline\">HA</span> term. Requiring the two parts of the conservation condition to vanish separately excludes legitimate time-dependent invariants.</p>"
 },
 "FRQ-15": {
  "page": 30,
  "why": "<p><b>(a)</b> Since <span class=\"fl-inline\">V(x)</span> commutes with <span class=\"fl-inline\">x</span>, expand the kinetic term using <span class=\"fl-inline\">[p,x]=-i\\hbar</span>.</p><span class=\"fl-display\">[p^2,x]=p[p,x]+[p,x]p</span><span class=\"fl-display\">[H,x]=-\\frac{i\\hbar}{m}p</span><p><b>(b)</b> The kinetic term commutes with <span class=\"fl-inline\">p</span>. The same product rule gives <span class=\"fl-inline\">[x^n,p]=ni\\hbar x^{n-1}</span>. More generally, momentum generates translations of a differentiable potential. Differentiating <span class=\"fl-inline\">e^{iap/\\hbar}V(x)e^{-iap/\\hbar}=V(x+a)</span> at <span class=\"fl-inline\">a=0</span> yields</p><span class=\"fl-display\">[H,p]=[V(x),p]=i\\hbar V'(x).</span><p><b>(c)</b> Multiply each commutator by <span class=\"fl-inline\">i/\\hbar</span> and take its expectation. With <span class=\"fl-inline\">\\bar x=\\langle x\\rangle</span> and <span class=\"fl-inline\">\\bar p=\\langle p\\rangle</span>,</p><span class=\"fl-display\">\\dot{\\bar x}=\\frac{\\bar p}{m},\\qquad \\dot{\\bar p}=-\\langle V'(x)\\rangle.</span><p>Hamilton's equations use the force at <span class=\"fl-inline\">\\bar x</span>. Averaging gives that result exactly for an affine force and approximately for a sufficiently narrow packet in a smooth force field.</p><p><b>(d)</b> For instance, <span class=\"fl-inline\">F(x)=-g x^2</span> gives <span class=\"fl-inline\">\\langle F\\rangle=-g(\\bar x^2+\\sigma_x^2)</span>. Two preparations with the same centroid can accelerate differently. Even in a quadratic potential, where the centroid moves classically, the state can spread and exhibit interference. An ensemble average supplies no sequence of individual positions.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Drop the commuting potential. Apply the commutator product rule. Obtain the velocity factor with its sign.</li><li><b>Part (b), 3 points.</b> Drop the kinetic term. Justify the derivative rule. Obtain the sign of the potential commutator.</li><li><b>Part (c), 3 points.</b> Obtain both first-moment equations. Identify the distinction between the two forces. Give a condition for agreement.</li><li><b>Part (d), 3 points.</b> Explain the ensemble meaning. Identify information missing from the centroid. Reject a trajectory inference even for linear forces.</li></ul><h4>Alternative approach</h4><p>The translation identity alone suffices for the potential term. A coordinate-space integration by parts with vanishing boundary terms provides an independent check of the operator result.</p><h4>Common errors</h4><p>Interchanging <span class=\"fl-inline\">[H,p]</span> and <span class=\"fl-inline\">[p,H]</span> reverses the force. Substituting the mean position into a nonlinear force generally drops contributions from higher moments.</p>"
 },
 "FRQ-16": {
  "page": 31,
  "why": "<p><b>(a)</b> Differentiating the potential gives <span class=\"fl-inline\">F(x)=-4\\lambda x^3</span>. Ehrenfest's theorem gives</p><span class=\"fl-display\">\\frac{d\\langle p\\rangle}{dt}=-4\\lambda\\langle x^3\\rangle.</span><p>The third moment is needed even though the equation describes a first moment.</p><p><b>(b)</b> Define <span class=\"fl-inline\">\\sigma^2=\\langle(\\delta x)^2\\rangle</span> and <span class=\"fl-inline\">\\mu_3=\\langle(\\delta x)^3\\rangle</span>. Expanding the cube removes the term <span class=\"fl-inline\">3\\bar x^2\\langle\\delta x\\rangle</span> because the displacement is centered.</p><span class=\"fl-display\">\\langle x^3\\rangle=\\bar x^3+3\\bar x\\sigma^2+\\mu_3.</span><p><b>(c)</b> Away from zero a sufficient condition is <span class=\"fl-inline\">3|\\bar x|\\sigma^2+|\\mu_3|\\ll|\\bar x|^3</span>. At zero use an absolute force tolerance. A symmetric packet has <span class=\"fl-inline\">\\mu_3=0</span>, but a skewed zero-mean distribution can still accelerate. Narrow peaks of weights <span class=\"fl-inline\">2/3,1/3</span> at <span class=\"fl-inline\">-a,2a</span> with identical symmetric shapes have <span class=\"fl-inline\">\\bar x=0</span> and <span class=\"fl-inline\">\\mu_3=2a^3</span>.</p><p><b>(d)</b> A harmonic potential gives <span class=\"fl-inline\">\\langle F\\rangle=-m\\omega^2\\bar x</span> at any width. Use ensembles prepared the same way at different delay times. The first moment tracks the center and the variance measures broadening. Growth of the width shows physics beyond a single trajectory, though an ordinary classical ensemble can spread as well.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Differentiates the quartic. Averages the signed force. Identifies the third moment.</li><li><b>Part (b), 3 points.</b> Centers the coordinate. Gets the variance coefficient. Retains the signed third central moment.</li><li><b>Part (c), 3 points.</b> Gives a quantitative narrowness test. Handles the symmetric zero-mean case. Explains how skewness can invalidate the approximation.</li><li><b>Part (d), 3 points.</b> Explains linear-force closure. Specifies how to measure spreading. Distinguishes spreading from a uniquely quantum witness.</li></ul><h4>Alternative approach</h4><p>A cumulant expansion is acceptable in place of central moments if variance and skewness contributions are identified correctly.</p><h4>Common errors</h4><p>Errors include moving the expectation through the cubic function exactly, discarding odd central moments without a symmetry assumption, or claiming harmonic closure prevents wavepacket spreading.</p>"
 },
 "FRQ-17": {
  "page": 32,
  "why": "<p><b>(a)</b> Rotations preserve both <span class=\"fl-inline\">p^2</span> and distance from the fixed center. Hence the three orbital angular momentum generators and <span class=\"fl-inline\">L^2</span> are conserved. A translation generally changes <span class=\"fl-inline\">r</span>, so no one Cartesian momentum component is guaranteed to be conserved for an arbitrary central potential.</p><p><b>(b)</b> For any differentiable radial function the angular derivative acts tangentially, giving</p><span class=\"fl-display\">[\\mathbf L,V]=-i\\hbar\\,\\mathbf r\\times\\nabla V=0</span><p>because <span class=\"fl-inline\">\\nabla V=V'(r)\\hat{\\mathbf r}</span>. The kinetic term is a rotation scalar. Together these imply <span class=\"fl-inline\">[H,L_i]=0</span> and <span class=\"fl-inline\">d\\langle L_i\\rangle/dt=0</span> for all three components.</p><p><b>(c)</b> The momentum equation reads</p><span class=\"fl-display\">\\frac{d\\langle p_i\\rangle}{dt}=-\\left\\langle V'(r)\\frac{x_i}{r}\\right\\rangle.</span><p>A localized packet on one side of the center generally experiences a net force. Its torque about the center still vanishes because the force is radial. Special symmetric preparations may have zero mean force.</p><p><b>(d)</b> A spatial constant <span class=\"fl-inline\">V</span> restores translation invariance, so <span class=\"fl-inline\">[H,p_i]=0</span> for all <span class=\"fl-inline\">i</span>. About a displaced fixed origin <span class=\"fl-inline\">\\mathbf a</span>, angular momentum is <span class=\"fl-inline\">\\mathbf L-\\mathbf a\\times\\mathbf p</span>. Both terms are now conserved.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Tests the kinetic and potential symmetries. Names the conserved rotational generators. Tests translation invariance.</li><li><b>Part (b), 3 points.</b> Computes the potential commutator. Uses the radial gradient. Combines with the kinetic term and applies the expectation equation.</li><li><b>Part (c), 3 points.</b> Gives the projected force. Explains the difference between force and torque. Distinguishes state-specific cancellation from conservation.</li><li><b>Part (d), 3 points.</b> Restores translation symmetry. Conserves all momentum components. Shows angular momentum conservation about each fixed origin.</li></ul><h4>Alternative approach</h4><p>A torque-based Ehrenfest argument is acceptable if it is explicitly connected to the operator commutator and the central-force assumption.</p><h4>Common errors</h4><p>Common errors are inferring momentum conservation from time independence alone, confusing a radial force with zero force, or claiming noncommuting L components cannot each commute with H.</p>"
 },
 "FRQ-18": {
  "page": 33,
  "why": "<p><b>(a)</b> Choose the observable <span class=\"fl-inline\">A=H(t)</span> in the expectation-derivative formula, keeping the explicit dependence on the control.</p><span class=\"fl-display\">\\begin{aligned}\\frac{d\\langle H\\rangle}{dt}&amp;=\\frac{i}{\\hbar}\\langle[H,H]\\rangle\\\\&amp;\\quad+\\langle\\partial_t H\\rangle\\\\&amp;=\\dot\\lambda\\langle\\partial_\\lambda H\\rangle.\\end{aligned}</span><p>Here <span class=\"fl-inline\">\\lambda</span> accounts for all explicit time dependence.</p><p><b>(b)</b> Both factors of <span class=\"fl-inline\">H</span> in the commutator refer to the same instant. Their products cancel, while changing the control changes the operator whose mean is taken. The energy can therefore change even under unitary evolution.</p><p><b>(c)</b> For <span class=\"fl-inline\">H=p^2/(2m)+\\lambda(t)x</span>, differentiate at fixed <span class=\"fl-inline\">x,p</span>. The kinetic term contributes zero and <span class=\"fl-inline\">\\partial_\\lambda H=x</span>, giving</p><span class=\"fl-display\">\\frac{d\\langle H\\rangle}{dt}=\\dot\\lambda(t)\\langle x\\rangle.</span><p>The units are force per time times length, or power. Reversing the ramp at fixed state reverses the sign.</p><p><b>(d)</b> The integrated power is work transferred to the driven system. Energy uncertainty <span class=\"fl-inline\">\\Delta H=\\sqrt{\\langle H^2\\rangle-\\langle H\\rangle^2}</span> measures the spread in repeated energy measurements. With fixed <span class=\"fl-inline\">\\lambda</span>, a superposition of two distinct energies has nonzero spread and zero input power. Conversely an instantaneous energy eigenstate can have zero spread and a shifting energy.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Substitute the instantaneous energy operator. Include its explicit derivative. Apply the parameter chain rule.</li><li><b>Part (b), 3 points.</b> Explain the equal-time cancellation. Identify what the control changes. Distinguish norm conservation from energy conservation.</li><li><b>Part (c), 3 points.</b> Differentiate the specified Hamiltonian. Average over the state. Check the sign or dimensions of the result.</li><li><b>Part (d), 3 points.</b> Interpret integrated power. Define measurement spread. Give a case separating the two quantities.</li></ul><h4>Alternative approach</h4><p>If the system exerts the generalized force <span class=\"fl-inline\">-\\langle\\partial_\\lambda H\\rangle</span> on the control, the power delivered to the system is minus that force times the control velocity.</p><h4>Common errors</h4><p>Counting a separate state-derivative term after applying the theorem counts evolution twice. The identity <span class=\"fl-inline\">[H,H]=0</span> alone says nothing about the rate of external work.</p>"
 },
 "FRQ-19": {
  "page": 34,
  "why": "<p><b>(a)</b> For <span class=\"fl-inline\">H=p^2/(2m)+V(x)</span>, with the required commutators and moments defined, let <span class=\"fl-inline\">\\bar x=\\langle x\\rangle</span> and <span class=\"fl-inline\">\\bar p=\\langle p\\rangle</span>. The exact equations are</p><span class=\"fl-display\">\\dot{\\bar x}=\\bar p/m,\\qquad \\dot{\\bar p}=-\\langle V'(x)\\rangle.</span><p>They hold independently of the width of the state.</p><p><b>(b)</b> For a smooth force <span class=\"fl-inline\">F=-V'</span> expand about the centroid. The linear correction averages to zero because <span class=\"fl-inline\">\\langle x-\\bar x\\rangle=0</span>.</p><span class=\"fl-display\">\\langle F\\rangle=F(\\bar x)+\\tfrac12F''(\\bar x)(\\Delta x)^2+\\cdots.</span><p>Replacing the average by <span class=\"fl-inline\">F(\\bar x)</span> is accurate when curvature and higher-moment corrections are small at the required precision. For an affine force the replacement is exact.</p><p><b>(c)</b> Different momenta can separate in space, while a nonlinear force can distort the packet. As variance or asymmetry increases, the neglected terms can matter. The exact equation still tracks the mean force, but the two first moments no longer suffice for a prediction.</p><p><b>(d)</b> Prepare multiple copies at each delay. From one set of position histograms estimate the center and compare it with a Newtonian trajectory using the same initial means. From their centered second moments track spreading. In a parallel set split and recombine coherent paths, vary the relative phase and measure fringe visibility. A randomized-phase control tests whether the fringes require coherence.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> States the position equation. Gives the averaged force with its sign. Identifies the equations as exact on the stated domain.</li><li><b>Part (b), 3 points.</b> Centers the expansion. States a scale or accuracy condition. Gives a case of exact agreement.</li><li><b>Part (c), 3 points.</b> Identifies a spreading mechanism. Relates width or skewness to the correction. Distinguishes the approximation from Ehrenfest's theorem.</li><li><b>Part (d), 3 points.</b> Specifies a centroid comparison. Measures width separately. Tests interference on matched preparations.</li></ul><h4>Alternative approach</h4><p>Phase-space or Wigner-function language is acceptable if negative quasiprobability is not mistaken for negative position probability.</p><h4>Common errors</h4><p>Common errors are calling Ehrenfest approximate, calling its classical closure exact for all potentials, or using a single recorded position as both centroid and width.</p>"
 },
 "FRQ-20": {
  "page": 35,
  "why": "<p><b>(a)</b> Use the given polynomial in units where <span class=\"fl-inline\">A</span> is dimensionless. Applying <span class=\"fl-inline\">A</span> twice to one of its eigenkets gives <span class=\"fl-inline\">A^2|a_n\\rangle=a_n^2|a_n\\rangle</span>. Hence</p><span class=\"fl-display\">B|a_n\\rangle=(a_n^2+3a_n)|a_n\\rangle.</span><p>All the original eigenkets remain eigenkets, with transformed eigenvalues.</p><p><b>(b)</b> Project the result onto <span class=\"fl-inline\">\\langle a_m|</span>. Orthonormality gives <span class=\"fl-inline\">B_{mn}=(a_n^2+3a_n)\\delta_{mn}</span>. Thus the matrix is diagonal in the chosen basis. A polynomial in <span class=\"fl-inline\">A</span> also commutes with <span class=\"fl-inline\">A</span> directly.</p><p><b>(c)</b> For a normalized expansion with finite second moment, use the squared coefficient weights.</p><span class=\"fl-display\">\\langle B\\rangle=\\sum_n |c_n|^2(a_n^2+3a_n)</span><span class=\"fl-display\">=\\langle A\\rangle^2+3\\langle A\\rangle+(\\Delta A)^2.</span><p>The proposed substitution misses the variance. It is exact for a sharp <span class=\"fl-inline\">A</span>.</p><p><b>(d)</b> Two labels give equal transformed values when <span class=\"fl-inline\">(a_m-a_n)(a_m+a_n+3)=0</span>. For distinct inputs they must add to <span class=\"fl-inline\">-3</span>. For example <span class=\"fl-inline\">-1</span> and <span class=\"fl-inline\">-2</span> both give <span class=\"fl-inline\">B=-2</span>. Their span is a degenerate eigenspace of <span class=\"fl-inline\">B</span>. A measurement of <span class=\"fl-inline\">A</span> can resolve the labels that the <span class=\"fl-inline\">B</span> result leaves open.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Applies <span class=\"fl-inline\">A</span> twice. Adds the linear term. Identifies the inherited eigenvectors.</li><li><b>Part (b), 3 points.</b> Uses the orthonormal overlap. Gives the diagonal entries. Explains why there are no off-diagonal entries.</li><li><b>Part (c), 3 points.</b> Weights the transformed eigenvalues. Extracts the variance. States the equality condition.</li><li><b>Part (d), 3 points.</b> Derives the coincidence condition. Describes the degenerate span. Explains the loss of measurement resolution.</li></ul><h4>Alternative approach</h4><p>A spectral-projector derivation is acceptable and handles degeneracy especially cleanly.</p><h4>Common errors</h4><p>Common errors include replacing ⟨ <i>A<sup>2</sup></i>⟩ by ⟨ <i>A</i>⟩<i><sup>2</sup></i>, claiming B needs new unrelated eigenvectors, or assuming a degenerate B measurement resolves the original A labels.</p>"
 }
});
