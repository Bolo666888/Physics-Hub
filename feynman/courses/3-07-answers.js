Feynman.add('3-07', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 3,
  "why": "<p>Write <span class=\"fl-inline\">|\\psi(t)\\rangle=c(t)|E\\rangle</span> with <span class=\"fl-inline\">H|E\\rangle=E|E\\rangle</span>. Schrödinger's equation reduces to</p><span class=\"fl-display\">i\\hbar\\dot c=Ec,\\qquad c(t)=c(0)e^{-iEt/\\hbar}.</span><p>The energy is real, so the phase factor has modulus one. All components of this energy eigenstate acquire it together.</p>",
  "other": {
   "A": "<p>Unitary evolution preserves norm.</p>",
   "B": "<p>The ket is constant in time only for a special choice such as <span class=\"fl-inline\">E=0</span>. In general its complex phase evolves.</p>",
   "C": "<p>A closed eigenstate does not randomly change energy.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>For a time-independent test state <span class=\"fl-inline\">|a\\rangle</span>, the transition amplitude is <span class=\"fl-inline\">e^{-iEt/\\hbar}\\langle a|E\\rangle</span>. Taking its squared magnitude removes the common phase,</p><span class=\"fl-display\">P(a,t)=|\\langle a|E\\rangle|^2.</span><p>This holds for every fixed analyzer, so the measurement statistics are stationary.</p>",
  "other": {
   "A": "<p>A nonzero energy eigenvalue gives an evolving phase while leaving the probabilities fixed.</p>",
   "C": "<p>Definite energy often implies delocalization rather than known position.</p>",
   "D": "<p>Any eigenvalue can define a stationary state.</p>"
  }
 },
 "MCQ-03": {
  "answer": "B",
  "page": 3,
  "why": "<p>Take a superposition with amplitudes <span class=\"fl-inline\">a,b</span> at distinct energies and a test that overlaps both components. The cross term in its probability contains</p><span class=\"fl-display\">2\\operatorname{Re}(A^*B e^{-i(E_2-E_1)t/\\hbar}),</span><p>where <span class=\"fl-inline\">A,B</span> include the prepared amplitudes and test overlaps. The beat requires coherence and a measurement sensitive to both contributions.</p>",
  "other": {
   "A": "<p>One phase is global.</p>",
   "C": "<p>A common shift cancels from energy differences.</p>",
   "D": "<p>Beats are interference and require amplitudes.</p>"
  }
 },
 "MCQ-04": {
  "answer": "D",
  "page": 4,
  "why": "<p>For an energy shift common to all components, the evolution operator factorizes,</p><span class=\"fl-display\">e^{-i(H+AI)t/\\hbar}=e^{-iAt/\\hbar}e^{-iHt/\\hbar}.</span><p>Because the first factor is a common phase, it cancels in probabilities. The differences <span class=\"fl-inline\">(E_i+A)-(E_j+A)</span> also remain <span class=\"fl-inline\">E_i-E_j</span>.</p>",
  "other": {
   "A": "<p>Energy differences are unchanged.</p>",
   "B": "<p>A unit phase does not decay probability.</p>",
   "C": "<p>A constant energy origin does not set momentum.</p>"
  }
 },
 "MCQ-05": {
  "answer": "D",
  "page": 4,
  "why": "<p>A bare excited atom with the field in vacuum couples to states containing a lower atomic level and an emitted photon. The initial preparation is therefore generally a superposition of exact energies of the coupled system. Its finite lifetime gives the spectral line a natural width while total energy remains conserved.</p>",
  "other": {
   "A": "<p>Choosing a zero of energy cannot prevent the state from coupling to other atom–field configurations.</p>",
   "B": "<p>Decay still has quantum phases.</p>",
   "C": "<p>The total atom-plus-field energy is conserved.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 4,
  "why": "<p>Choose the time convention <span class=\"fl-inline\">e^{-iEt/\\hbar}</span>. A displacement along <span class=\"fl-inline\">\\mathbf p</span> must advance the spatial phase at rate <span class=\"fl-inline\">|\\mathbf p|/\\hbar</span>, so the combined factor is</p><span class=\"fl-display\">e^{i(\\mathbf p\\cdot\\mathbf r-Et)/\\hbar}.</span><p>Both <span class=\"fl-inline\">\\mathbf p\\cdot\\mathbf r</span> and <span class=\"fl-inline\">Et</span> have units of action. Their difference divided by <span class=\"fl-inline\">\\hbar</span> is a dimensionless scalar.</p>",
  "other": {
   "A": "<p>Momentum squared and position squared have different dimensions. The negative real exponential would also vary in magnitude.</p>",
   "C": "<p>A real cosine alone does not carry the stated traveling complex phase.</p>",
   "D": "<p>Energy and momentum multiply the wrong coordinates.</p>"
  }
 },
 "MCQ-07": {
  "answer": "C",
  "page": 5,
  "why": "<p>Advancing one wavelength along the direction of motion raises the plane-wave phase by <span class=\"fl-inline\">2\\pi</span>. Thus</p><span class=\"fl-display\">\\frac{p\\lambda}{\\hbar}=2\\pi,\\qquad \\lambda=\\frac hp</span><p>for nonzero momentum magnitude <span class=\"fl-inline\">p</span>. The units are action divided by momentum, giving length.</p>",
  "other": {
   "A": "<p>This has inverse-length units.</p>",
   "B": "<p>The product has wrong dimensions.</p>",
   "D": "<p>The photon relation is not the general massive-particle expression.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 5,
  "why": "<p>For a packet centered at momentum <span class=\"fl-inline\">p</span> the group velocity is <span class=\"fl-inline\">d\\omega/dk</span>. With <span class=\"fl-inline\">E=\\hbar\\omega</span> and <span class=\"fl-inline\">p=\\hbar k</span>,</p><span class=\"fl-display\">v_g=\\frac{dE}{dp}=\\frac{d}{dp}\\frac{p^2}{2M}=\\frac pM.</span><p>For this kinetic-energy convention the phase velocity <span class=\"fl-inline\">E/p</span> is only half the group velocity.</p>",
  "other": {
   "A": "<p>Energy divided by momentum is phase velocity here.</p>",
   "B": "<p>This would diverge as the packet's central momentum approached zero. The slope of the given quadratic dispersion instead goes to zero.</p>",
   "C": "<p>Massive nonrelativistic packets move below <i>c</i>.</p>"
  }
 },
 "MCQ-09": {
  "answer": "C",
  "page": 6,
  "why": "<p>A single free plane wave <span class=\"fl-inline\">\\psi=Ae^{i(kx-\\omega t)}</span> has modulus squared <span class=\"fl-inline\">|A|^2</span> at every point. It gives no localized peak. In a finite periodic box it is spread uniformly across the box. On the infinite line it cannot be normalized to one as an ordinary position probability density.</p>",
  "other": {
   "A": "<p>The plane wave has definite energy under free dispersion.</p>",
   "B": "<p>Momentum can be nonzero.</p>",
   "D": "<p>A free propagating mode with real momentum has real wave number <span class=\"fl-inline\">k=p/\\hbar</span>. Its constant magnitude is what prevents localization.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 6,
  "why": "<p>Two close wave numbers interfere to give a slow envelope with phase <span class=\"fl-inline\">(\\Delta k\\,x-\\Delta\\omega\\,t)/2</span>. A fixed feature therefore travels at <span class=\"fl-inline\">\\Delta\\omega/\\Delta k</span>. In the narrow-band limit,</p><span class=\"fl-display\">v_g=\\frac{d\\omega}{dk}.</span><p>Individual carrier crests generally travel at the different speed <span class=\"fl-inline\">\\omega/k</span>.</p>",
  "other": {
   "B": "<p>Phase velocity can differ.</p>",
   "C": "<p>Quantum theory predicts detection statistics rather than adding a hidden trajectory.</p>",
   "D": "<p>A global phase has no spatial envelope.</p>"
  }
 },
 "MCQ-11": {
  "answer": "A",
  "page": 6,
  "why": "<p>If <span class=\"fl-inline\">V_0</span> is added everywhere, <span class=\"fl-inline\">\\nabla V_0=0</span>, so the additional force vanishes. The change in the time evolution is</p><span class=\"fl-display\">\\psi'(\\mathbf r,t)=e^{-iV_0t/\\hbar}\\psi(\\mathbf r,t).</span><p>This factor has unit magnitude and is common to every part of the state. In particular it cancels from all relative phases.</p>",
  "other": {
   "B": "<p>A nonzero constant has zero gradient.</p>",
   "C": "<p>All levels shift together.</p>",
   "D": "<p>The phase has unit modulus.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 7,
  "why": "<p>For a stationary scattering state write <span class=\"fl-inline\">\\psi(x,t)=u(x)e^{-iEt/\\hbar}</span>. Matching across a static interface keeps the same time factor on both sides. In allowed regions,</p><span class=\"fl-display\">p_j^2=2M(E-V_j),\\qquad \\omega=E/\\hbar.</span><p>The momentum magnitude and wavelength can change while the conserved energy fixes one temporal frequency.</p>",
  "other": {
   "A": "<p>Momentum changes when <i>E-V</i> changes.</p>",
   "B": "<p>Wavelength follows momentum.</p>",
   "C": "<p>Potential and kinetic contributions trade.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 7,
  "why": "<p>In a region of constant <span class=\"fl-inline\">V</span>, substitute <span class=\"fl-inline\">e^{ikx}</span> into the stationary equation. When <span class=\"fl-inline\">E&lt;V</span>,</p><span class=\"fl-display\">(\\hbar k)^2=-2M(V-E),\\qquad \\hbar k=\\pm i\\hbar\\kappa.</span><p>The imaginary propagation parameter describes exponential spatial behavior. A measurement of the Hermitian momentum operator still returns a real value.</p>",
  "other": {
   "A": "<p>The square is negative, not large positive.</p>",
   "C": "<p>The potential changes the dispersion.</p>",
   "D": "<p>The total energy remains fixed.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 7,
  "why": "<p>For constant <span class=\"fl-inline\">V&gt;E</span> rearrange the stationary Schrödinger equation,</p><span class=\"fl-display\">u''=\\frac{2M(V-E)}{\\hbar^2}u.</span><p>A decaying exponential has <span class=\"fl-inline\">u''=\\kappa^2u</span>. Choosing the positive root gives <span class=\"fl-inline\">\\kappa=\\sqrt{2M(V-E)}/\\hbar</span>. The numerator has momentum units, so the result is an inverse length.</p>",
  "other": {
   "B": "<p>This is the penetration length, not its inverse.</p>",
   "C": "<p>The dimensions and sign are wrong.</p>",
   "D": "<p>A decay constant must have inverse-length units.</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 8,
  "why": "<p>The time derivative acting on <span class=\"fl-inline\">u(x)e^{-iEt/\\hbar}</span> returns the same energy after multiplication by <span class=\"fl-inline\">i\\hbar</span> in each region. Inside the barrier the <b>spatial</b> equation becomes <span class=\"fl-inline\">u''=\\kappa^2u</span>. Matching its solutions to propagating waves across the interfaces preserves the common temporal frequency.</p>",
  "other": {
   "A": "<p>Borrowing language is not the stationary derivation.</p>",
   "B": "<p>Energy can remain well defined.</p>",
   "C": "<p>The barrier remains present.</p>"
  }
 },
 "MCQ-16": {
  "answer": "A",
  "page": 8,
  "why": "<p>For <span class=\"fl-inline\">H=\\mathbf p^2/(2M)+V(\\mathbf r)</span> the kinetic term commutes with momentum. The commutator <span class=\"fl-inline\">[V,p_j]=i\\hbar\\,\\partial_j V</span> therefore gives</p><span class=\"fl-display\">\\frac{d\\langle p_j\\rangle}{dt}=\\frac{i}{\\hbar}\\langle[H,p_j]\\rangle</span><span class=\"fl-display\">=-\\langle\\partial_j V\\rangle.</span><p>This is the force averaged over the entire state, including the negative sign from the two factors of <span class=\"fl-inline\">i</span>.</p>",
  "other": {
   "B": "<p>Evaluating the force at the mean position is exact for an affine force. A general nonlinear force can also depend on the width and shape of the packet.</p>",
   "C": "<p>A uniform nonzero force changes the mean momentum at a constant rate even though the particle evolves unitarily.</p>",
   "D": "<p>Potential energy does not have force units.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 8,
  "why": "<p>A packet concentrated around its mean position <span class=\"fl-inline\">X</span> samples a limited range of forces. If the force varies little over that range and the packet stays concentrated, then</p><span class=\"fl-display\">M\\ddot X=\\langle F(x)\\rangle\\simeq F(X).</span><p>A split packet can have a mean between its two peaks, where little probability is present.</p>",
  "other": {
   "A": "<p>Normalization only fixes the total probability. It leaves the width and number of separated peaks unspecified.</p>",
   "B": "<p>Broadness undermines one-position approximation.</p>",
   "C": "<p>Sharp structure enhances quantum diffraction.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 9,
  "why": "<p>For <span class=\"fl-inline\">V(x)=a+bx+cx^2</span> the force is affine, so</p><span class=\"fl-display\">\\langle F\\rangle=-b-2c\\langle x\\rangle=F(\\langle x\\rangle).</span><p>The first moments evolve without the variance or higher moments, even for a broad packet. This does not guarantee that the packet itself stays narrow.</p>",
  "other": {
   "B": "<p>Jagged potentials generate higher-moment sensitivity.</p>",
   "C": "<p>The theorem has exact useful cases.</p>",
   "D": "<p>Gain is outside the closed Hermitian model.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 9,
  "why": "<p>In the <span class=\"fl-inline\">z</span> basis, <span class=\"fl-inline\">\\sigma_z=\\operatorname{diag}(1,-1)</span>. Multiplying by the scalar <span class=\"fl-inline\">-\\mu B</span> yields</p><span class=\"fl-display\">H=\\begin{pmatrix}-\\mu B&amp;0\\\\0&amp;+\\mu B\\end{pmatrix}.</span><p>The diagonal entries are the energies of <span class=\"fl-inline\">+z</span> and <span class=\"fl-inline\">-z</span> respectively. Their order reverses if the signed coupling changes sign.</p>",
  "other": {
   "A": "<p>Equal energies would produce no relative phase.</p>",
   "B": "<p>A field splits the levels.</p>",
   "C": "<p>The coupling is linear in weak field.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 10,
  "why": "<p>With <span class=\"fl-inline\">H=-\\mu B\\sigma_z</span>, each <span class=\"fl-inline\">z</span> amplitude evolves independently,</p><span class=\"fl-display\">C_\\pm(t)=C_\\pm(0)e^{\\pm i\\mu Bt/\\hbar}.</span><p>The two phase factors have unit magnitude, so each separate population is conserved. Only a measurement mixing the two components can reveal their changing relative phase.</p>",
  "other": {
   "A": "<p>Off-diagonal coupling would be needed for population transfer.</p>",
   "B": "<p>Unitarity preserves total norm.</p>",
   "D": "<p>Relative phase remains coherent.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 10,
  "why": "<p>Put <span class=\"fl-inline\">a=\\mu Bt/\\hbar</span>. After evolution the <span class=\"fl-inline\">+x</span> state has <span class=\"fl-inline\">z</span> components <span class=\"fl-inline\">(e^{ia},e^{-ia})^T/\\sqrt2</span>. Project onto the original positive <span class=\"fl-inline\">x</span> state,</p><span class=\"fl-display\">\\mathcal A_{+x}=\\tfrac12(e^{ia}+e^{-ia})=\\cos a.</span><p>The return probability is <span class=\"fl-inline\">\\cos^2a</span>. The negative channel receives <span class=\"fl-inline\">\\sin^2a</span>, so the total remains one.</p>",
  "other": {
   "A": "<p>A cosine can be negative and is an amplitude.</p>",
   "C": "<p>Closed uniform evolution is oscillatory, not decay.</p>",
   "D": "<p>Relative phase changes the transverse direction.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 10,
  "why": "<p>The azimuth is the phase of <span class=\"fl-inline\">C_-/C_+</span>. Its time dependence is set by the <b>difference</b> between the two energies,</p><span class=\"fl-display\">\\dot\\phi=-\\frac{E_--E_+}{\\hbar}=-\\frac{2\\mu B}{\\hbar}.</span><p>For <span class=\"fl-inline\">\\mu B&gt;0</span> the positive angular frequency is <span class=\"fl-inline\">2\\mu B/\\hbar</span>. The negative derivative specifies the sense of rotation in this convention.</p>",
  "other": {
   "A": "<p>This is one component's phase rate, not the relative rate.</p>",
   "B": "<p>The units are time, not inverse time.</p>",
   "C": "<p>The weak magnetic energy is linear in field.</p>"
  }
 },
 "MCQ-23": {
  "answer": "A",
  "page": 11,
  "why": "<p>For a spin with a transverse component, the relative phase advances at the signed rate <span class=\"fl-inline\">-2\\mu B/\\hbar</span>. Substituting <span class=\"fl-inline\">-B</span> reverses this rate and preserves its magnitude. Thus the direction of precession reverses and its period remains <span class=\"fl-inline\">\\pi\\hbar/|\\mu B|</span>.</p>",
  "other": {
   "B": "<p>Reversal leaves the energy splitting nonzero. A transverse component continues to rotate.</p>",
   "C": "<p>Populations remain normalized.</p>",
   "D": "<p>Measured probabilities are real.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 11,
  "why": "<p>The precessing vector is built from expectations of the Pauli matrices. For example, <span class=\"fl-inline\">s_x+is_y=2C_+^*C_-</span> rotates as the two amplitudes acquire different phases. Directional count rates can follow a circle without specifying positions or velocities of material points on a surface.</p>",
  "other": {
   "A": "<p>Spin is angular momentum.</p>",
   "B": "<p>Magnetic coupling drives its phases.</p>",
   "D": "<p>Transverse probabilities vary.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 11,
  "why": "<p>For a narrow packet in a smooth potential, the mean force can be approximated by the force at the mean position. Then</p><span class=\"fl-display\">M\\ddot{\\mathbf R}\\simeq-\\nabla V(\\mathbf R),\\qquad \\mathbf R=\\langle\\mathbf r\\rangle.</span><p>This is Newton's equation for the center, valid while spreading and branching remain small on the force-variation scale.</p>",
  "other": {
   "B": "<p>The underlying theory remains quantum.</p>",
   "C": "<p>Coherence may survive unless physically suppressed.</p>",
   "D": "<p>Uncertainty does not become false.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 12,
  "why": "<p>For an energy eigenket the time-dependent bra and ket carry opposite phases. For any fixed observable <span class=\"fl-inline\">O</span>,</p><span class=\"fl-display\">\\langle O\\rangle_t=e^{iEt/\\hbar}e^{-iEt/\\hbar}\\langle E|O|E\\rangle</span><span class=\"fl-display\">=\\langle E|O|E\\rangle.</span><p>This result only needs the state to have a definite energy. The observable need not commute with the Hamiltonian.</p>",
  "other": {
   "A": "<p>A common eigenstate phase cancels from the expectation.</p>",
   "C": "<p>Unit-modulus phase does not cause decay.</p>",
   "D": "<p>Stationarity does not require zero energy.</p>"
  }
 },
 "MCQ-27": {
  "answer": "D",
  "page": 12,
  "why": "<p>On a free ring of circumference <span class=\"fl-inline\">L</span> choose <span class=\"fl-inline\">k=2\\pi n/L</span> with <span class=\"fl-inline\">n\\ne0</span>. A stationary momentum eigenstate has wavefunction</p><span class=\"fl-display\">\\psi(x,t)=L^{-1/2}e^{i(kx-Et/\\hbar)}.</span><p>Its density is the constant <span class=\"fl-inline\">1/L</span>, yet its momentum is <span class=\"fl-inline\">\\hbar k</span>. It even carries a steady probability current <span class=\"fl-inline\">\\hbar k/(mL)</span>.</p>",
  "other": {
   "A": "<p>A momentum-energy plane wave can be stationary in its density.</p>",
   "B": "<p>Zero energy is not required.</p>",
   "C": "<p>Stationarity is an evolution property, not a measurement instant.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 13,
  "why": "<p>Divide the dynamical phase of component two by that of component one. The ratio is <span class=\"fl-inline\">e^{-i(E_2-E_1)t/\\hbar}</span>, so an interference term completes a cycle in <span class=\"fl-inline\">2\\pi\\hbar/|E_2-E_1|</span> for unequal energies. The beat angular frequency is therefore</p><span class=\"fl-display\">\\omega_b=\\frac{|E_2-E_1|}{\\hbar}.</span>",
  "other": {
   "A": "<p>Beats use a difference, not a sum.</p>",
   "C": "<p>This has wrong dimensions for angular frequency.</p>",
   "D": "<p>Different coherent phase rates generally produce a beat.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 13,
  "why": "<p>After removing the known unshifted evolution, the two components are</p><span class=\"fl-display\">a|1\\rangle+b e^{-iAT/\\hbar}|2\\rangle.</span><p>The populations are unchanged, but a coherent recombination can compare the phases. For <span class=\"fl-inline\">AT=\\pi\\hbar</span> the shifted component reverses sign and a constructive contribution can become destructive.</p>",
  "other": {
   "A": "<p>A state-selective shift changes a relative phase.</p>",
   "B": "<p>Unitary phase evolution preserves each component magnitude.</p>",
   "D": "<p>A coherent Hamiltonian shift does not itself dephase.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 13,
  "why": "<p>For exponential population decay <span class=\"fl-inline\">e^{-t/\\tau}</span> the amplitude envelope is <span class=\"fl-inline\">e^{-t/(2\\tau)}</span>. Its frequency-domain intensity has the shape</p><span class=\"fl-display\">I(\\omega)\\propto\\frac1{(\\omega-\\omega_0)^2+1/(4\\tau^2)}.</span><p>Half-maximum occurs at offsets <span class=\"fl-inline\">\\pm1/(2\\tau)</span>, so the full natural width in angular frequency is <span class=\"fl-inline\">1/\\tau</span>. Halving the lifetime doubles this width.</p>",
  "other": {
   "A": "<p>Shorter time means poorer energy resolution.</p>",
   "B": "<p>Lifetime and linewidth are linked.</p>",
   "C": "<p>Broadening is not the same as shifting the line to zero.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 14,
  "why": "<p>Acting on the given exponential, the spatial derivative contributes <span class=\"fl-inline\">i\\mathbf p/\\hbar</span> and the time derivative <span class=\"fl-inline\">-iE/\\hbar</span>. With the operator factors this gives</p><span class=\"fl-display\">-i\\hbar\\nabla\\psi=\\mathbf p\\,\\psi,</span><span class=\"fl-display\">i\\hbar\\partial_t\\psi=E\\psi.</span><p>The opposite signs reflect the opposite spatial and temporal phase signs.</p>",
  "other": {
   "B": "<p>The assignments are reversed.</p>",
   "C": "<p>The translation generators do not both equal position.</p>",
   "D": "<p>The plane wave is an eigenfunction of both energy and momentum generators.</p>"
  }
 },
 "MCQ-32": {
  "answer": "B",
  "page": 14,
  "why": "<p>For a free particle the de Broglie wavelength is inversely proportional to momentum magnitude. For example, doubling <span class=\"fl-inline\">p</span> gives</p><span class=\"fl-display\">\\lambda(2p)=\\frac{h}{2p}=\\frac12\\lambda(p).</span><p>The spatial phase accumulates twice as quickly, producing a shorter wavelength.</p>",
  "other": {
   "A": "<p>The relation is inverse.</p>",
   "C": "<p>A momentum change changes wave number.</p>",
   "D": "<p>Real momentum remains real merely because its magnitude grows.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 14,
  "why": "<p>The energy <span class=\"fl-inline\">E(p)=p^2/(2M)</span> is even, while its derivative is odd. Substituting the reversed momentum gives</p><span class=\"fl-display\">v_g(-p)=-p/M=-v_g(p).</span><p>The speed and kinetic energy are unchanged, but the packet now moves in the opposite direction.</p>",
  "other": {
   "A": "<p>For <i>p<sup>2</sup>/(2M)</i>, velocity is odd in momentum.</p>",
   "C": "<p>The nonrelativistic model does not force speed <i>c</i>.</p>",
   "D": "<p>Reversing momentum does not alter mass.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 15,
  "why": "<p>A localized packet combines extended waves with phases chosen to reinforce near one location and cancel farther away. For example, a momentum amplitude with factor <span class=\"fl-inline\">e^{-ipx_0/\\hbar}</span> makes the spatial phase <span class=\"fl-inline\">p(x-x_0)/\\hbar</span>, aligning the contributions at <span class=\"fl-inline\">x=x_0</span>.</p>",
  "other": {
   "A": "<p>One exact momentum is delocalized.</p>",
   "B": "<p>Localization is coherent interference, not an energy average.</p>",
   "D": "<p>Global phase carries no position information.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 15,
  "why": "<p>A single group speed comes from keeping only the linear term of <span class=\"fl-inline\">\\omega(k)</span> about the carrier. The quadratic phase across bandwidth <span class=\"fl-inline\">\\Delta k</span> grows on the scale</p><span class=\"fl-display\">\\tfrac12|\\omega''(k_0)|(\\Delta k)^2t.</span><p>When this is appreciable the envelope can spread or distort, even though each narrow spectral slice still has its own group velocity.</p>",
  "other": {
   "B": "<p>Narrow bandwidth and a nearly straight dispersion curve usually make the common group velocity approximation accurate.</p>",
   "C": "<p>Stationarity is not the stated breakdown mechanism.</p>",
   "D": "<p>Bandwidth and dispersion, not mass alone, decide.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 16,
  "why": "<p>A potential offset affecting just one branch for duration <span class=\"fl-inline\">T</span> supplies a phase difference</p><span class=\"fl-display\">\\Delta\\phi=-V_0T/\\hbar.</span><p>The branch magnitude is unchanged. Recombination compares this shifted phase with the untouched reference. For <span class=\"fl-inline\">V_0T=\\pi\\hbar</span>, equal contributions that once reinforced can cancel.</p>",
  "other": {
   "A": "<p>A path-limited constant phase is relative and observable.</p>",
   "C": "<p>Force needs spatial gradient.</p>",
   "D": "<p>A unitary phase shifter preserves norm.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 16,
  "why": "<p>At fixed total energy in an allowed region,</p><span class=\"fl-display\">|p|=\\sqrt{2M(E-V)}.</span><p>Reducing <span class=\"fl-inline\">V</span> raises <span class=\"fl-inline\">E-V</span> and thus increases the momentum magnitude. For instance, doubling this kinetic energy increases <span class=\"fl-inline\">|p|</span> by a factor of <span class=\"fl-inline\">\\sqrt2</span>.</p>",
  "other": {
   "A": "<p>Lower potential leaves more kinetic energy.</p>",
   "B": "<p>Energy conservation requires momentum adjustment.</p>",
   "D": "<p>Imaginary momentum occurs only when <i>E&lt;V</i>.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 16,
  "why": "<p>For the positive imaginary branch <span class=\"fl-inline\">k=i\\kappa</span>, the plane-wave factor becomes</p><span class=\"fl-display\">e^{ikx}=e^{i(i\\kappa)x}=e^{-\\kappa x}.</span><p>The other root gives <span class=\"fl-inline\">e^{\\kappa x}</span>. A semi-infinite barrier extending to the right excludes the growing branch. A finite barrier generally needs both terms to match its two edges.</p>",
  "other": {
   "A": "<p>Negative kinetic term gives evanescence, not faster oscillation.</p>",
   "B": "<p>The stationary equation imposes spatial variation.</p>",
   "C": "<p>Boundary conditions do not create a delta solution.</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 17,
  "why": "<p>The distance for the decaying amplitude to fall by a factor of <span class=\"fl-inline\">e</span> is</p><span class=\"fl-display\">\\ell=\\frac1\\kappa=\\frac{\\hbar}{\\sqrt{2M(V-E)}}.</span><p>At fixed mass, quadrupling the energy shortfall halves this length. The probability density falls by <span class=\"fl-inline\">e</span> in the shorter distance <span class=\"fl-inline\">1/(2\\kappa)</span>.</p>",
  "other": {
   "A": "<p>The decay coefficient increases with the square root of the energy gap. Its reciprocal therefore shrinks.</p>",
   "C": "<p>It depends on <i>V-E</i>.</p>",
   "D": "<p>A physical decay length is positive.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 17,
  "why": "<p>Match the wavefunction and its derivative at both edges of a finite rectangular barrier. For <span class=\"fl-inline\">0&lt;E&lt;V</span> the interior solution can connect to an outgoing oscillation beyond the barrier. In the thick-barrier limit the transmitted probability has leading dependence</p><span class=\"fl-display\">T\\propto e^{-2\\kappa L}.</span><p>The two in the exponent comes from squaring the amplitude. Increasing the width strongly suppresses transmission while keeping it finite for finite <span class=\"fl-inline\">L</span>.</p>",
  "other": {
   "A": "<p>The stationary energy remains conserved.</p>",
   "B": "<p>The barrier is still present.</p>",
   "D": "<p>No classical forbidden path is inserted.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 17,
  "why": "<p>In one dimension put <span class=\"fl-inline\">X=\\langle x\\rangle</span> and <span class=\"fl-inline\">\\sigma_x^2=\\langle(x-X)^2\\rangle</span>. Taylor-expand a smooth force about <span class=\"fl-inline\">X</span>. The first-order correction averages to zero, leaving</p><span class=\"fl-display\">\\langle F\\rangle\\simeq F(X)+\\tfrac12 F''(X)\\sigma_x^2.</span><p>If this and higher corrections are negligible, the force at the packet center is a good approximation.</p>",
  "other": {
   "B": "<p>A normalized state can have very large variance, so curvature of the force can matter.</p>",
   "C": "<p>A broad packet generally samples more nonlinear variation. A strictly linear force is a special case in which the width drops out.</p>",
   "D": "<p>Smoothness, not discontinuity, is required.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 18,
  "why": "<p>If two packet branches become correlated with environmental states <span class=\"fl-inline\">|\\epsilon_1\\rangle</span> and <span class=\"fl-inline\">|\\epsilon_2\\rangle</span>, their interference contribution acquires the overlap <span class=\"fl-inline\">\\langle\\epsilon_1|\\epsilon_2\\rangle</span>. A small overlap suppresses interference in the reduced state. Both branches can still be extended or widely separated.</p>",
  "other": {
   "A": "<p>Decoherence and localization are distinct.</p>",
   "B": "<p>The enlarged system remains unitary.</p>",
   "D": "<p>A record suppresses rather than enhances cross terms.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 18,
  "why": "<p>A uniform potential <span class=\"fl-inline\">V(\\mathbf r)=V_0</span> has no spatial variation, so</p><span class=\"fl-display\">\\mathbf F=-\\nabla V_0=\\mathbf0.</span><p>Its numerical value can shift the energy and the dynamical phase. The vanishing force means no change of mean momentum from this term.</p>",
  "other": {
   "B": "<p>A constant has zero derivative.</p>",
   "C": "<p>No divergence follows.</p>",
   "D": "<p>A real scalar potential gives a real zero force.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 18,
  "why": "<p>The subtraction must include both signed energies,</p><span class=\"fl-display\">E_--E_+=(+\\mu B)-(-\\mu B)=2\\mu B.</span><p>For positive <span class=\"fl-inline\">\\mu B</span> this is the positive energy gap. For either sign the magnitude of the precession frequency is <span class=\"fl-inline\">2|\\mu B|/\\hbar</span> in angular units.</p>",
  "other": {
   "A": "<p>This is one level magnitude, not the gap.</p>",
   "C": "<p>The levels are split.</p>",
   "D": "<p>The magnetic energy is linear in weak field.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 19,
  "why": "<p>The direct populations discard the relative phase. A positive <span class=\"fl-inline\">x</span> analyzer instead measures</p><span class=\"fl-display\">P_{+x}=\\tfrac12|C_++C_-|^2</span><span class=\"fl-display\">=\\tfrac12+\\operatorname{Re}(C_+^*C_-).</span><p>The corresponding <span class=\"fl-inline\">+y</span> measurement supplies the imaginary part of that cross term. Together they resolve the transverse phase when both components are present.</p>",
  "other": {
   "A": "<p>Field-axis populations do not reveal their relative phase.</p>",
   "B": "<p>Norm carries no azimuthal information.</p>",
   "D": "<p>An isolated global phase is not observable.</p>"
  }
 },
 "MCQ-46": {
  "answer": "C",
  "page": 19,
  "why": "<p>Let <span class=\"fl-inline\">a=\\mu Bt/\\hbar</span>. A zero requires <span class=\"fl-inline\">\\cos a=0</span> and the first positive solution for <span class=\"fl-inline\">\\mu B&gt;0</span> is <span class=\"fl-inline\">a=\\pi/2</span>. Thus</p><span class=\"fl-display\">t_0=\\frac{\\pi\\hbar}{2\\mu B}.</span><p>At this instant the two spin components differ in phase by <span class=\"fl-inline\">\\pi</span>, so the spin points along <span class=\"fl-inline\">-x</span>.</p>",
  "other": {
   "A": "<p>That is the quarter-direction time, when the state points along <i>-y</i>.</p>",
   "B": "<p>At this later time the <i>+x</i> probability has returned.</p>",
   "D": "<p>The cosine-squared signal reaches zero.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 19,
  "why": "<p>Hold <span class=\"fl-inline\">\\mu</span> fixed and compare the energy spacings in the two fields,</p><span class=\"fl-display\">\\frac{|\\omega_L(2B)|}{|\\omega_L(B)|}=\\frac{2|\\mu(2B)|}{2|\\mu B|}=2.</span><p>Doubling the field doubles the angular frequency. The period and the first zero time of the return signal are both halved.</p>",
  "other": {
   "A": "<p>The rate is directly proportional to field.</p>",
   "C": "<p>No square-law appears in the ideal splitting.</p>",
   "D": "<p>The energy gap changes with field.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 20,
  "why": "<p>Starting from <span class=\"fl-inline\">+x</span>, reversal changes <span class=\"fl-inline\">a=\\mu Bt/\\hbar</span> to <span class=\"fl-inline\">-a</span>. The return signal is even, <span class=\"fl-inline\">\\cos^2(-a)=\\cos^2a</span>. A positive <span class=\"fl-inline\">y</span> test gives</p><span class=\"fl-display\">P_{+y}(B)=\\tfrac12[1-\\sin(2a)].</span><p>Its deviation from half reverses sign, revealing which way the spin turns.</p>",
  "other": {
   "A": "<p>Cosine squared is even rather than complementary.</p>",
   "B": "<p>Probabilities remain real.</p>",
   "D": "<p>Reversal changes sense but not the ongoing oscillation.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 20,
  "why": "<p>With an initially transverse polarized beam, sort counts by time in the two <span class=\"fl-inline\">x</span> ports. For an initial <span class=\"fl-inline\">+x</span> spin, the ideal asymmetry is</p><span class=\"fl-display\">\\frac{N_+-N_-}{N_++N_-}\\simeq\\cos(2\\mu Bt/\\hbar).</span><p>Fit the time dependence to obtain the precession frequency. A common time-dependent loss cancels if it affects both channels equally.</p>",
  "other": {
   "B": "<p>Spin-insensitive totals contain no phase-to-direction conversion.</p>",
   "C": "<p>Global phase cannot be read alone.</p>",
   "D": "<p>A spin-sensitive preparation or analyzer is required.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 21,
  "why": "<p>Imagine two equal localized branches centered near <span class=\"fl-inline\">x=\\pm d</span> with negligible overlap. Their mean is zero, even though almost no particles are detected there. A single trajectory following the mean misses both branches and cannot predict later interference on recombination.</p>",
  "other": {
   "B": "<p>Normalization alone does not guarantee a trajectory.</p>",
   "C": "<p>Large mass helps but does not eliminate coherent branches by itself.</p>",
   "D": "<p>This is a regime where a single classical path can remain accurate.</p>"
  }
 },
 "FRQ-01": {
  "page": 21,
  "why": "<p><b>(a)</b> Identify <i>|E</i>⟩, its eigenvalue <i>E</i>, a time-independent observable, and the closed-system assumption. The equality <i>E=Mc<sup>2</sup>=</i>ℏ<i>ω</i> describes the internal rest-energy phase; it does not localize the center of mass.</p><p><b>(b)</b> Solve <i>i</i>ℏ <i>d|ψ</i>⟩<i>/dt=E|ψ</i>⟩ to get <span class=\"fl-inline\">e^{-iEt/\\hbar}</span><i>|E</i>⟩. Separating variables gives <i>dC/C=-iE dt/</i>ℏ, and integration with <i>C(0)=1</i> fixes the exponential.</p><p><b>(c)</b> The norm and every time-independent expectation value remain constant because the phase cancels with its conjugate. For time-independent <i>O</i>, the factors <span class=\"fl-inline\">e^{+iEt/\\hbar}</span> and <span class=\"fl-inline\">e^{-iEt/\\hbar}</span> cancel in ⟨ <i>E|O|E</i>⟩, while <i>Δ p=0</i> makes the spatial plane-wave magnitude uniform.</p><p><b>(d)</b> Add a constant <i>A</i> to the Hamiltonian and show that only a global phase changes. The shifted evolution is <span class=\"fl-inline\">e^{-iAt/\\hbar}</span><span class=\"fl-inline\">e^{-iHt/\\hbar}</span>; only a difference of offsets between alternatives can enter an interference term.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and assumptions of Exact stationary phase; 1 point for the requested definitions; 1 point for the explicit result: Identify <i>|E</i>⟩, its eigenvalue <i>E</i>, a time-independent observable, and the closed-system assumption. The equality <i>E=Mc<sup>2</sup>=</i>ℏ<i>ω</i> describes the internal rest-energy phase; it does not localize the center of mass.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting equation; 1 point for intermediate algebra specific to Exact stationary phase; 1 point for the derived result: Solve <i>i</i>ℏ <i>d|ψ</i>⟩<i>/dt=E|ψ</i>⟩ to get <span class=\"fl-inline\">e^{-iEt/\\hbar}</span><i>|E</i>⟩. Separating variables gives <i>dC/C=-iE dt/</i>ℏ, and integration with <i>C(0)=1</i> fixes the exponential.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for a units, normalization, or limiting check; 1 point for the interpretation: The norm and every time-independent expectation value remain constant because the phase cancels with its conjugate. For time-independent <i>O</i>, the factors <span class=\"fl-inline\">e^{+iEt/\\hbar}</span> and <span class=\"fl-inline\">e^{-iEt/\\hbar}</span> cancel in ⟨ <i>E|O|E</i>⟩, while <i>Δ p=0</i> makes the spatial plane-wave magnitude uniform.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for the resulting prediction; 1 point for its limitation or diagnostic: Add a constant <i>A</i> to the Hamiltonian and show that only a global phase changes. The shifted evolution is <span class=\"fl-inline\">e^{-iAt/\\hbar}</span><span class=\"fl-inline\">e^{-iHt/\\hbar}</span>; only a difference of offsets between alternatives can enter an interference term.</li></ul><h4>Acceptable alternatives</h4><p>An energy-basis or direct differential-equation solution is acceptable if exact rest is distinguished from localization. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not infer localization from <i>p=0</i>, or treat a common dynamical phase as a changing probability. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-02": {
  "page": 22,
  "why": "<p><b>(a)</b> Orthonormality gives ⟨<i>ψ|ψ</i>⟩<i>=|a|<sup>2</sup>+|b|<sup>2</sup>=1</i>. A beat requires a stable relative phase between <i>a</i> and <i>b</i>, both coefficients nonzero, and <i>O<sub>12</sub>=</i>⟨ <i>E<sub>1</sub>|O|E<sub>2</sub></i>⟩<i>≠0</i>. If either coefficient or <i>O<sub>12</sub></i> vanishes, the off-diagonal product is zero even though the state remains normalized. Normalization and coherence are therefore separate requirements.</p><p><b>(b)</b> Evolve each component and compute the expectation cross term proportional to <i>a<sup>*</sup>b </i><span class=\"fl-inline\">e^{-i(E_2 -E_1)t/\\hbar}</span>. The two cross terms are complex conjugates, so their sum is <i>2Re[a<sup>*</sup>bO<sub>12</sub></i><span class=\"fl-inline\">e^{-i(E_2 -E_1)t/\\hbar}</span><i>]</i> and the expectation remains real.</p><p><b>(c)</b> The signal oscillates at <i>|E<sub>2</sub>-E<sub>1</sub>|/</i>ℏ; adding one common energy offset changes no beat. Replacing each energy by <i>E<sub>j</sub>+A</i> leaves <i>E<sub>2</sub>-E<sub>1</sub></i> and therefore the beat frequency unchanged.</p><p><b>(d)</b> Average over a distribution of uncontrolled phases and predict the disappearance of the beat. Uniform phase averaging sets ⟨ <i>e<sup>iφ</sup></i>⟩<i>=0</i>, deleting the off-diagonal terms but not the diagonal populations.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and assumptions of Two-energy quantum beat; 1 point for the requested definitions; 1 point for the explicit result: Orthonormality gives ⟨<i>ψ|ψ</i>⟩<i>=|a|<sup>2</sup>+|b|<sup>2</sup>=1</i>. A beat requires a stable relative phase between <i>a</i> and <i>b</i>, both coefficients nonzero, and <i>O<sub>12</sub>=</i>⟨ <i>E<sub>1</sub>|O|E<sub>2</sub></i>⟩<i>≠0</i>. If either coefficient or <i>O<sub>12</sub></i> vanishes, the off-diagonal product is zero even though the state remains normalized. Normalization and coherence are therefore separate requirements.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting equation; 1 point for intermediate algebra specific to Two-energy quantum beat; 1 point for the derived result: Evolve each component and compute the expectation cross term proportional to <i>a<sup>*</sup>b </i><span class=\"fl-inline\">e^{-i(E_2 -E_1)t/\\hbar}</span>. The two cross terms are complex conjugates, so their sum is <i>2Re[a<sup>*</sup>bO<sub>12</sub></i><span class=\"fl-inline\">e^{-i(E_2 -E_1)t/\\hbar}</span><i>]</i> and the expectation remains real.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for a units, normalization, or limiting check; 1 point for the interpretation: The signal oscillates at <i>|E<sub>2</sub>-E<sub>1</sub>|/</i>ℏ; adding one common energy offset changes no beat. Replacing each energy by <i>E<sub>j</sub>+A</i> leaves <i>E<sub>2</sub>-E<sub>1</sub></i> and therefore the beat frequency unchanged.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for the resulting prediction; 1 point for its limitation or diagnostic: Average over a distribution of uncontrolled phases and predict the disappearance of the beat. Uniform phase averaging sets ⟨ <i>e<sup>iφ</sup></i>⟩<i>=0</i>, deleting the off-diagonal terms but not the diagonal populations.</li></ul><h4>Acceptable alternatives</h4><p>A density-matrix derivation is acceptable if the off-diagonal coherence and Bohr frequency are explicit. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not omit the conjugate cross term or use the sum of energies as the beat frequency. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-03": {
  "page": 23,
  "why": "<p><b>(a)</b> Treat the atom alone as an open subsystem and the atom plus field as the larger energy-conserving system. Probability lost from the atomic excited subspace appears in correlated lower-atom and photon states of the closed larger system.</p><p><b>(b)</b> Model the excited amplitude approximately as <span class=\"fl-inline\">e^{-iE_0 t/\\hbar}</span><i>e<sup>−t/(2τ)</sup></i> and explain why it is not a pure stationary phase. The factor <i>1/2</i> in the amplitude decay is required because <i>|e<sup>−t/(2τ)</sup>|<sup>2</sup>=e<sup>−t/τ</sup></i>.</p><p><b>(c)</b> The survival probability decays as <i>e<sup>−t/τ</sup></i>, and the finite duration produces a frequency width of order <i>1/τ</i>. The transform contains a denominator proportional to <i>1/(2τ)-i(ω-ω<sub>0</sub>)</i>, so its squared magnitude is Lorentzian with width of order <i>1/τ</i>, or energy width of order ℏ<i>/τ</i>.</p><p><b>(d)</b> Take <i>τ→∞</i> and recover the ideal sharp stationary level. As <i>τ→∞</i> the line approaches a delta-like ideal level; collisions and ensemble variation can broaden it even when radiative lifetime is long.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and assumptions of Finite lifetime and linewidth; 1 point for the requested definitions; 1 point for the explicit result: Treat the atom alone as an open subsystem and the atom plus field as the larger energy-conserving system. Probability lost from the atomic excited subspace appears in correlated lower-atom and photon states of the closed larger system.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting equation; 1 point for intermediate algebra specific to Finite lifetime and linewidth; 1 point for the derived result: Model the excited amplitude approximately as <span class=\"fl-inline\">e^{-iE_0 t/\\hbar}</span><i>e<sup>−t/(2τ)</sup></i> and explain why it is not a pure stationary phase. The factor <i>1/2</i> in the amplitude decay is required because <i>|e<sup>−t/(2τ)</sup>|<sup>2</sup>=e<sup>−t/τ</sup></i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for a units, normalization, or limiting check; 1 point for the interpretation: The survival probability decays as <i>e<sup>−t/τ</sup></i>, and the finite duration produces a frequency width of order <i>1/τ</i>. The transform contains a denominator proportional to <i>1/(2τ)-i(ω-ω<sub>0</sub>)</i>, so its squared magnitude is Lorentzian with width of order <i>1/τ</i>, or energy width of order ℏ<i>/τ</i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for the resulting prediction; 1 point for its limitation or diagnostic: Take <i>τ→∞</i> and recover the ideal sharp stationary level. As <i>τ→∞</i> the line approaches a delta-like ideal level; collisions and ensemble variation can broaden it even when radiative lifetime is long.</li></ul><h4>Acceptable alternatives</h4><p>A one-sided Fourier transform or pole-of-the-propagator argument is acceptable with a stated width convention. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not put <i>e<sup>−t/τ</sup></i> in the amplitude and then call <i>τ</i> the probability lifetime. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-04": {
  "page": 24,
  "why": "<p><b>(a)</b> Identify the common identity offset and the same preparation and measurement. Because <i>I</i> commutes with <i>H</i>, the exponential can be factored without approximation.</p><p><b>(b)</b> Show <i>U'(t)=</i><span class=\"fl-inline\">e^{-iAt/\\hbar}</span><i>U(t)</i>, so every transition amplitude gains one common phase. Acting on any state gives <i>U'(t)|ψ</i>⟩<i>=</i><span class=\"fl-inline\">e^{-iAt/\\hbar}</span><i>U(t)|ψ</i>⟩, a common phase for the entire closed alternative.</p><p><b>(c)</b> Absolute squares, expectation values, and energy differences agree in both descriptions. In <i>|</i>⟨ <i>f|U'|i</i>⟩<i>|<sup>2</sup></i> the new phase cancels, and every gap satisfies <i>(E<sub>m</sub>+A)-(E<sub>n</sub>+A)=E<sub>m</sub>-E<sub>n</sub></i>.</p><p><b>(d)</b> Apply different offsets to two interferometer arms and explain why the effect is no longer a removable global phase. If only one arm receives the offset, the arm ratio gains <span class=\"fl-inline\">e^{-iAT/\\hbar}</span>, so a recombiner converts the relative phase into shifted counts.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and assumptions of Energy-origin invariance; 1 point for the requested definitions; 1 point for the explicit result: Identify the common identity offset and the same preparation and measurement. Because <i>I</i> commutes with <i>H</i>, the exponential can be factored without approximation.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting equation; 1 point for intermediate algebra specific to Energy-origin invariance; 1 point for the derived result: Show <i>U'(t)=</i><span class=\"fl-inline\">e^{-iAt/\\hbar}</span><i>U(t)</i>, so every transition amplitude gains one common phase. Acting on any state gives <i>U'(t)|ψ</i>⟩<i>=</i><span class=\"fl-inline\">e^{-iAt/\\hbar}</span><i>U(t)|ψ</i>⟩, a common phase for the entire closed alternative.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for a units, normalization, or limiting check; 1 point for the interpretation: Absolute squares, expectation values, and energy differences agree in both descriptions. In <i>|</i>⟨ <i>f|U'|i</i>⟩<i>|<sup>2</sup></i> the new phase cancels, and every gap satisfies <i>(E<sub>m</sub>+A)-(E<sub>n</sub>+A)=E<sub>m</sub>-E<sub>n</sub></i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for the resulting prediction; 1 point for its limitation or diagnostic: Apply different offsets to two interferometer arms and explain why the effect is no longer a removable global phase. If only one arm receives the offset, the arm ratio gains <span class=\"fl-inline\">e^{-iAT/\\hbar}</span>, so a recombiner converts the relative phase into shifted counts.</li></ul><h4>Acceptable alternatives</h4><p>Operator-factorization or path-amplitude reasoning is acceptable if universal and arm-dependent offsets are separated. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not remove an offset that acts on only one coherent branch as though it were global. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-05": {
  "page": 25,
  "why": "<p><b>(a)</b> Choose the phase convention <span class=\"fl-inline\">e^{i(\\mathbf{p}\\cdot\\mathbf{r}-Et)/\\hbar}</span> and state the dispersion regime. With metric convention declared, the invariant action phase is <i>-P<sub>μ</sub> X<sup>μ</sup>/</i>ℏ<i>=(</i> <b><i>p</i></b> <i>·</i> <b><i>r</i></b> <i>-Et)/</i>ℏ.</p><p><b>(b)</b> Differentiate the phase to identify <b><i>k</i></b> <i>=</i> <b><i>p</i></b> <i>/</i>ℏ, <i>ω=E/</i>ℏ, and <i>λ=h/p</i>. A Lorentz boost changes the components of <i>P<sup>μ</sup></i> and <i>X<sup>μ</sup></i> while preserving their contraction, producing the moving plane-wave phase from the rest phase.</p><p><b>(c)</b> The probability density of one ideal plane wave is uniform, so it is a momentum state rather than a localized particle packet. Spatial and temporal gradients give <b><i>p</i></b> <i>=</i>ℏ <b><i>k</i></b> and <i>E=</i>ℏ<i>ω</i>, while constant magnitude confirms delocalization.</p><p><b>(d)</b> Reverse <b><i>p</i></b> and track the spatial phase and propagation direction. A localized packet instead integrates plane waves over different momenta; a single boost of one exact rest eigenstate still yields one exact momentum state.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and assumptions of Free-particle phase; 1 point for the requested definitions; 1 point for the explicit result: Choose the phase convention <span class=\"fl-inline\">e^{i(\\mathbf{p}\\cdot\\mathbf{r}-Et)/\\hbar}</span> and state the dispersion regime. With metric convention declared, the invariant action phase is <i>-P<sub>μ</sub> X<sup>μ</sup>/</i>ℏ<i>=(</i> <b><i>p</i></b> <i>·</i> <b><i>r</i></b> <i>-Et)/</i>ℏ.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting equation; 1 point for intermediate algebra specific to Free-particle phase; 1 point for the derived result: Differentiate the phase to identify <b><i>k</i></b> <i>=</i> <b><i>p</i></b> <i>/</i>ℏ, <i>ω=E/</i>ℏ, and <i>λ=h/p</i>. A Lorentz boost changes the components of <i>P<sup>μ</sup></i> and <i>X<sup>μ</sup></i> while preserving their contraction, producing the moving plane-wave phase from the rest phase.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for a units, normalization, or limiting check; 1 point for the interpretation: The probability density of one ideal plane wave is uniform, so it is a momentum state rather than a localized particle packet. Spatial and temporal gradients give <b><i>p</i></b> <i>=</i>ℏ <b><i>k</i></b> and <i>E=</i>ℏ<i>ω</i>, while constant magnitude confirms delocalization.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for the resulting prediction; 1 point for its limitation or diagnostic: Reverse <b><i>p</i></b> and track the spatial phase and propagation direction. A localized packet instead integrates plane waves over different momenta; a single boost of one exact rest eigenstate still yields one exact momentum state.</li></ul><h4>Acceptable alternatives</h4><p>Either covariant four-vector notation or an explicit Lorentz transformation is acceptable with the metric convention declared. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not claim that a Lorentz boost alone creates a localized momentum superposition. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-06": {
  "page": 26,
  "why": "<p><b>(a)</b> Distinguish phase velocity, group velocity, and signal transport. Use <i>E(p)=√(p<sup>2</sup>c<sup>2</sup>+M<sup>2</sup>c<sup>4</sup>)</i> and assume the momentum envelope is narrow around <i>p<sub>0</sub></i>.</p><p><b>(b)</b> Differentiate to obtain <i>v<sub>g</sub>=dE/dp=pc<sup>2</sup>/E</i>. The first-order expansion <i>E(p) ≈ E<sub>0</sub>+(p-p<sub>0</sub>)E'<sub>0</sub></i> makes the envelope depend on <i>x-E'<sub>0</sub>t</i>.</p><p><b>(c)</b> Using relativistic momentum and energy, this equals the particle velocity and remains below <i>c</i> for nonzero mass. Differentiation gives <i>E'<sub>0</sub>=p<sub>0</sub>c<sup>2</sup>/E<sub>0</sub>=v</i>; it tends to <i>p<sub>0</sub>/M</i> at low speed and to <i>c</i> from below at high momentum.</p><p><b>(d)</b> Take <i>p&lt;&lt; Mc</i> and recover <i>p/M</i>. The phase velocity <i>E/p</i> can exceed <i>c</i>, but it carries no localized signal; the causal packet front is governed by the relativistic dispersion.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and assumptions of Relativistic group velocity; 1 point for the requested definitions; 1 point for the explicit result: Distinguish phase velocity, group velocity, and signal transport. Use <i>E(p)=√(p<sup>2</sup>c<sup>2</sup>+M<sup>2</sup>c<sup>4</sup>)</i> and assume the momentum envelope is narrow around <i>p<sub>0</sub></i>.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting equation; 1 point for intermediate algebra specific to Relativistic group velocity; 1 point for the derived result: Differentiate to obtain <i>v<sub>g</sub>=dE/dp=pc<sup>2</sup>/E</i>. The first-order expansion <i>E(p) ≈ E<sub>0</sub>+(p-p<sub>0</sub>)E'<sub>0</sub></i> makes the envelope depend on <i>x-E'<sub>0</sub>t</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for a units, normalization, or limiting check; 1 point for the interpretation: Using relativistic momentum and energy, this equals the particle velocity and remains below <i>c</i> for nonzero mass. Differentiation gives <i>E'<sub>0</sub>=p<sub>0</sub>c<sup>2</sup>/E<sub>0</sub>=v</i>; it tends to <i>p<sub>0</sub>/M</i> at low speed and to <i>c</i> from below at high momentum.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for the resulting prediction; 1 point for its limitation or diagnostic: Take <i>p&lt;&lt; Mc</i> and recover <i>p/M</i>. The phase velocity <i>E/p</i> can exceed <i>c</i>, but it carries no localized signal; the causal packet front is governed by the relativistic dispersion.</li></ul><h4>Acceptable alternatives</h4><p>A stationary-phase or narrow-envelope derivation is acceptable if it obtains <i>dE/dp</i>. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not identify <i>E/p</i> with the packet or signal speed. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-07": {
  "page": 27,
  "why": "<p><b>(a)</b> Use <i>a(p) ∝ exp[-σ<sub>0</sub><sup>2</sup>(p-p<sub>0</sub>)<sup>2</sup>/</i>ℏ<i><sup>2</sup>]</i><span class=\"fl-inline\">e^{-ipx_0 /\\hbar}</span>, with <i>Δ p=</i>ℏ<i>/(2σ<sub>0</sub>)</i>. For a minimum-uncertainty Gaussian with position standard deviation <i>σ<sub>0</sub></i>, take <i>Δ p=</i>ℏ<i>/(2σ<sub>0</sub>)</i>.</p><p><b>(b)</b> Writing <i>p=p<sub>0</sub>+q</i>, expand <i>E=E<sub>0</sub>+(p<sub>0</sub>/M)q+q<sup>2</sup>/(2M)</i>. The linear term translates the packet, and Gaussian integration of the quadratic phase gives <i>σ<sub>x</sub><sup>2</sup>(t)=σ<sub>0</sub><sup>2</sup>+[</i>ℏ <i>t/(2Mσ<sub>0</sub>)]<sup>2</sup></i>. The quadratic term in <i>E(p)=p<sup>2</sup>/(2M)</i> makes different momentum components acquire unequal curvature phases.</p><p><b>(c)</b> The center is <i>x<sub>0</sub>+p<sub>0</sub>t/M</i>, while width grows even though momentum variance stays fixed. The probability remains normalized because free evolution is unitary. Direct Gaussian propagation yields <i>σ<sub>x</sub><sup>2</sup>(t)=σ<sub>0</sub><sup>2</sup>[1+(</i>ℏ <i>t/(2Mσ<sub>0</sub><sup>2</sup>))<sup>2</sup>]</i>, while the center moves at <i>p<sub>0</sub>/M</i>.</p><p><b>(d)</b> At fixed <i>σ<sub>0</sub>,t</i>, larger <i>M</i> reduces the second term. For exactly linear dispersion the quadratic term vanishes and an ideal narrow packet does not spread. Larger <i>M</i> slows spreading; exactly linear dispersion has no second derivative and therefore no quadratic-dispersion broadening in this ideal model.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and assumptions of Wave-packet spreading; 1 point for the requested definitions; 1 point for the explicit result: Use <i>a(p) ∝ exp[-σ<sub>0</sub><sup>2</sup>(p-p<sub>0</sub>)<sup>2</sup>/</i>ℏ<i><sup>2</sup>]</i><span class=\"fl-inline\">e^{-ipx_0 /\\hbar}</span>, with <i>Δ p=</i>ℏ<i>/(2σ<sub>0</sub>)</i>. For a minimum-uncertainty Gaussian with position standard deviation <i>σ<sub>0</sub></i>, take <i>Δ p=</i>ℏ<i>/(2σ<sub>0</sub>)</i>.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting equation; 1 point for intermediate algebra specific to Wave-packet spreading; 1 point for the derived result: Writing <i>p=p<sub>0</sub>+q</i>, expand <i>E=E<sub>0</sub>+(p<sub>0</sub>/M)q+q<sup>2</sup>/(2M)</i>. The linear term translates the packet, and Gaussian integration of the quadratic phase gives <i>σ<sub>x</sub><sup>2</sup>(t)=σ<sub>0</sub><sup>2</sup>+[</i>ℏ <i>t/(2Mσ<sub>0</sub>)]<sup>2</sup></i>. The quadratic term in <i>E(p)=p<sup>2</sup>/(2M)</i> makes different momentum components acquire unequal curvature phases.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for a units, normalization, or limiting check; 1 point for the interpretation: The center is <i>x<sub>0</sub>+p<sub>0</sub>t/M</i>, while width grows even though momentum variance stays fixed. The probability remains normalized because free evolution is unitary. Direct Gaussian propagation yields <i>σ<sub>x</sub><sup>2</sup>(t)=σ<sub>0</sub> <sup>2</sup>[1+(</i>ℏ <i>t/(2Mσ<sub>0</sub><sup>2</sup>))<sup>2</sup>]</i>, while the center moves at <i>p<sub>0</sub>/M</i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for the resulting prediction; 1 point for its limitation or diagnostic: At fixed <i>σ<sub>0</sub>,t</i>, larger <i>M</i> reduces the second term. For exactly linear dispersion the quadratic term vanishes and an ideal narrow packet does not spread. Larger <i>M</i> slows spreading; exactly linear dispersion has no second derivative and therefore no quadratic-dispersion broadening in this ideal model.</li></ul><h4>Acceptable alternatives</h4><p>Fourier integration or covariance evolution is acceptable if the initial-width convention is stated. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not confuse center translation with variance growth or omit the factor set by the width convention. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-08": {
  "page": 28,
  "why": "<p><b>(a)</b> State that <i>V<sub>0</sub>I</i> commutes with the rest of the Hamiltonian and has zero spatial gradient. The Hamiltonian is <i>H<sub>0</sub>+V<sub>0</sub>I</i>, and ∇ <i>V<sub>0</sub>=0</i> makes the force vanish.</p><p><b>(b)</b> Factor the evolution into <span class=\"fl-inline\">e^{-iV_0 T/\\hbar}</span> times the zero-potential evolution. Commutation gives <i>U(T)=</i><span class=\"fl-inline\">e^{-iV_0 T/\\hbar}</span><span class=\"fl-inline\">e^{-iH_0 T/\\hbar}</span> exactly.</p><p><b>(c)</b> No force, population change, or internal relative phase occurs; the energy origin has shifted. The common factor cancels from probabilities and expectation values, so neither acceleration nor internal population transfer follows.</p><p><b>(d)</b> Apply the same pulse only in one spatial arm and derive relative phase <i>V<sub>0</sub>T/</i>ℏ. For one arm only, the relative phase is <i>Δφ=-V<sub>0</sub>T/</i>ℏ; balanced-output probabilities then vary sinusoidally with that phase.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and assumptions of Constant potential; 1 point for the requested definitions; 1 point for the explicit result: State that <i>V<sub>0</sub>I</i> commutes with the rest of the Hamiltonian and has zero spatial gradient. The Hamiltonian is <i>H<sub>0</sub>+V<sub>0</sub>I</i>, and ∇ <i>V<sub>0</sub>=0</i> makes the force vanish.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting equation; 1 point for intermediate algebra specific to Constant potential; 1 point for the derived result: Factor the evolution into <span class=\"fl-inline\">e^{-iV_0 T/\\hbar}</span> times the zero-potential evolution. Commutation gives <i>U(T)=</i><span class=\"fl-inline\">e^{-iV_0 T/\\hbar}</span><span class=\"fl-inline\">e^{-iH_0 T/\\hbar}</span> exactly.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for a units, normalization, or limiting check; 1 point for the interpretation: No force, population change, or internal relative phase occurs; the energy origin has shifted. The common factor cancels from probabilities and expectation values, so neither acceleration nor internal population transfer follows.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for the resulting prediction; 1 point for its limitation or diagnostic: Apply the same pulse only in one spatial arm and derive relative phase <i>V<sub>0</sub>T/</i>ℏ. For one arm only, the relative phase is <i>Δφ=-V<sub>0</sub>T/</i>ℏ; balanced-output probabilities then vary sinusoidally with that phase.</li></ul><h4>Acceptable alternatives</h4><p>Evolution-operator or action-phase reasoning is acceptable if the zero force and one-arm phase are both addressed. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not assign acceleration to a potential with zero spatial gradient. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-09": {
  "page": 29,
  "why": "<p><b>(a)</b> Use <i>ψ<sub>1</sub>=</i><span class=\"fl-inline\">e^{ik_1 x}</span><i>+r </i><span class=\"fl-inline\">e^{-ik_1 x}</span>, <i>ψ<sub>2</sub>=t </i><span class=\"fl-inline\">e^{ik_2 x}</span>, and the shared factor <span class=\"fl-inline\">e^{-iEt/\\hbar}</span>. Use <span class=\"fl-inline\">e^{-iEt/\\hbar}</span> in every region: <span class=\"fl-inline\">e^{ik_1 x}</span><i>+r </i><span class=\"fl-inline\">e^{-ik_1 x}</span> on the left and <i>t </i><span class=\"fl-inline\">e^{ik_2 x}</span> on the right.</p><p><b>(b)</b> Energy gives <i>k<sub>j</sub>=√(2M(E-V<sub>j</sub>))/</i>ℏ. Continuity of <i>ψ</i> and <i>ψ'</i> at the step gives <i>1+r=t</i> and <i>k<sub>1</sub>(1-r)=k<sub>2</sub>t</i>, hence <i>r=(k<sub>1</sub>-k<sub>2</sub>)/(k<sub>1</sub>+k<sub>2</sub>)</i> and <i>t=2k<sub>1</sub>/(k<sub>1</sub>+k<sub>2</sub>)</i>. Continuity of <i>ψ</i> and <i>ψ'</i> gives <i>1+r=t</i> and <i>k<sub>1</sub>(1-r)=k<sub>2</sub>t</i>, with ℏ<i><sup>2</sup>k<sub>1</sub><sup>2</sup>/(2M)=E</i> and ℏ<i><sup>2</sup>k<sub>2</sub><sup>2</sup>/(2M)=E-V<sub>0</sub></i>.</p><p><b>(c)</b> The flux coefficients are <i>R=|r|<sup>2</sup></i> and <i>T=(k<sub>2</sub>/k<sub>1</sub>)|t|<sup>2</sup>=4k<sub>1</sub>k<sub>2</sub>/(k<sub>1</sub>+k<sub>2</sub>)<sup>2</sup></i>, so <i>R+T=1</i>. If <i>E&lt;V<sub>2</sub></i>, <i>k<sub>2</sub>=iκ</i> and a semi-infinite step has evanescent penetration but zero asymptotic transmitted flux. Thus <i>R=[(k<sub>1</sub>-k<sub>2</sub>)/(k<sub>1</sub>+k<sub>2</sub>)]<sup>2</sup></i> and <i>T=4k<sub>1</sub>k<sub>2</sub>/(k<sub>1</sub>+k<sub>2</sub>)<sup>2</sup></i>, including the flux factor so <i>R+T=1</i>.</p><p><b>(d)</b> A time-dependent step can exchange energy with its source, creating sideband frequencies; the stationary one-frequency matching no longer applies. A time-dependent step can exchange energy with its external actuator; one stationary frequency is then not a valid global ansatz.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and assumptions of Static step and energy conservation; 1 point for the requested definitions; 1 point for the explicit result: Use <i>ψ<sub>1</sub>=</i><span class=\"fl-inline\">e^{ik_1 x}</span><i>+r </i><span class=\"fl-inline\">e^{-ik_1 x}</span>, <i>ψ<sub>2</sub>=t </i><span class=\"fl-inline\">e^{ik_2 x}</span>, and the shared factor <span class=\"fl-inline\">e^{-iEt/\\hbar}</span>. Use <span class=\"fl-inline\">e^{-iEt/\\hbar}</span> in every region: <span class=\"fl-inline\">e^{ik_1 x}</span><i>+r </i><span class=\"fl-inline\">e^{-ik_1 x}</span> on the left and <i>t </i><span class=\"fl-inline\">e^{ik_2 x}</span> on the right.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting equation; 1 point for intermediate algebra specific to Static step and energy conservation; 1 point for the derived result: Energy gives <i>k<sub>j</sub>=√(2M(E-V<sub>j</sub>))/</i>ℏ. Continuity of <i>ψ</i> and <i>ψ'</i> at the step gives <i>1+r=t</i> and <i>k<sub>1</sub>(1-r)=k<sub>2</sub>t</i>, hence <i>r=(k<sub>1</sub>-k<sub>2</sub>)/(k<sub>1</sub>+k<sub>2</sub>)</i> and <i>t=2k<sub>1</sub>/(k<sub>1</sub>+k<sub>2</sub>)</i>. Continuity of <i>ψ</i> and <i>ψ'</i> gives <i>1+r=t</i> and <i>k<sub>1</sub>(1-r)=k<sub>2</sub>t</i>, with ℏ<i><sup>2</sup>k<sub>1</sub><sup>2</sup>/(2M)=E</i> and ℏ<i><sup>2</sup>k<sub>2</sub><sup>2</sup>/(2M)=E-V<sub>0</sub></i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for a units, normalization, or limiting check; 1 point for the interpretation: The flux coefficients are <i>R=|r|<sup>2</sup></i> and <i>T=(k<sub>2</sub>/k<sub>1</sub>)|t|<sup>2</sup>=4k<sub>1</sub>k<sub>2</sub>/(k<sub>1</sub>+k<sub>2</sub>)<sup>2</sup></i>, so <i>R+T=1</i>. If <i>E&lt;V<sub>2</sub></i>, <i>k<sub>2</sub>=iκ</i> and a semi-infinite step has evanescent penetration but zero asymptotic transmitted flux. Thus <i>R=[(k<sub>1</sub>-k<sub>2</sub>)/(k<sub>1</sub>+k<sub>2</sub>)]<sup>2</sup></i> and <i>T=4k<sub>1</sub>k<sub>2</sub>/(k<sub>1</sub>+k<sub>2</sub>)<sup>2</sup></i>, including the flux factor so <i>R+T=1</i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for the resulting prediction; 1 point for its limitation or diagnostic: A time-dependent step can exchange energy with its source, creating sideband frequencies; the stationary one-frequency matching no longer applies. A time-dependent step can exchange energy with its external actuator; one stationary frequency is then not a valid global ansatz.</li></ul><h4>Acceptable alternatives</h4><p>Direct boundary matching or transfer-matrix algebra is acceptable if probability flux is used. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not equate squared amplitudes with transmitted flux when the wave numbers differ. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-10": {
  "page": 30,
  "why": "<p><b>(a)</b> Write <i>ψ<sub>I</sub>=e<sup>ikx</sup>+r e<sup>−ikx</sup></i>, <i>ψ<sub>II</sub>=A e<sup>κ x</sup>+B e<sup>−κ x</sup></i>, and <i>ψ<sub>III</sub>=t e<sup>ikx</sup></i>, with <i>k=√(2ME)/</i>ℏ, <i>κ=√(2M(V<sub>0</sub>-E))/</i>ℏ, and one shared factor <span class=\"fl-inline\">e^{-iEt/\\hbar}</span>. One common temporal factor <span class=\"fl-inline\">e^{-iEt/\\hbar}</span> appears in all three regions, so tunneling preserves the stationary energy even though the middle-region spatial exponent is real.</p><p><b>(b)</b> At <i>x=0</i>, continuity gives <i>1+r=A+B</i> and <i>ik(1-r)=κ(A-B)</i>. At <i>x=a</i>, it gives <i>Ae<sup>κ a</sup>+Be<sup>−κ a</sup>=t e<sup>ika</sup></i> and <i>κ(Ae<sup>κ a</sup>-Be<sup>−κ a</sup>)=ik t e<sup>ika</sup></i>. Both exponentials are required inside a finite barrier before elimination. The derivative signs distinguish the growing and decaying exponentials. Dropping the growing term before imposing the <i>x=a</i> conditions would generally make the four-equation system inconsistent.</p><p><b>(c)</b> Eliminating <i>r,A,B</i> gives <i>T=[1+V<sub>0</sub><sup>2</sup>sinh<sup>2</sup>(κ a)/(4E(V<sub>0</sub>-E))]<sup>−1</sup></i>. For <i>κ a&gt;&gt;1</i>, <i>sinh<sup>2</sup>(κ a) ≈ e<sup>2κ a</sup>/4</i>, so <i>T ≈ 16E(V<sub>0</sub>-E)e<sup>−2κ a</sup>/V<sub>0</sub><sup>2</sup></i>. The exponential is the dominant width dependence, but the energy-dependent prefactor is fixed by boundary matching and cannot be recovered from a decay-length argument alone.</p><p><b>(d)</b> As <i>a→0</i>, the boundaries merge, <i>r→0</i>, and <i>T→1</i>. As <i>a→∞</i>, the transmitted flux tends to zero and the physical semi-infinite continuation keeps only a decaying tail far inside, although its boundary amplitude is nonzero. The zero-width limit checks removal of the device. The infinite-width limit becomes a semi-infinite step: reflection flux approaches one while finite penetration remains near the first boundary.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and assumptions of Finite barrier tunneling; 1 point for the requested definitions; 1 point for the explicit result: Write <i>ψ<sub>I</sub>=e<sup>ikx</sup>+r e<sup>−ikx</sup></i>, <i>ψ<sub>II</sub>=A e<sup>κ x</sup>+B e<sup>−κ x</sup></i>, and <i>ψ<sub>III</sub>=t e<sup>ikx</sup></i>, with <i>k=√(2ME)/</i>ℏ, <i>κ=√(2M(V<sub>0</sub>-E))/</i>ℏ, and one shared factor <span class=\"fl-inline\">e^{-iEt/\\hbar}</span>. One common temporal factor <span class=\"fl-inline\">e^{-iEt/\\hbar}</span> appears in all three regions, so tunneling preserves the stationary energy even though the middle-region spatial exponent is real.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting equation; 1 point for intermediate algebra specific to Finite barrier tunneling; 1 point for the derived result: At <i>x=0</i>, continuity gives <i>1+r=A+B</i> and <i>ik(1-r)=κ(A-B)</i>. At <i>x=a</i>, it gives <i>A</i><span class=\"fl-inline\">e^{\\kappa a}</span><i>+Be<sup>−κ a</sup>=t e<sup>ika</sup></i> and <i>κ(Ae<sup>κ a</sup>-Be<sup>−κ a</sup>)=ik t e<sup>ika</sup></i>. Both exponentials are required inside a finite barrier before elimination. The derivative signs distinguish the growing and decaying exponentials. Dropping the growing term before imposing the <i>x=a</i> conditions would generally make the four-equation system inconsistent.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for a units, normalization, or limiting check; 1 point for the interpretation: Eliminating <i>r,A,B</i> gives <i>T=[1+V<sub>0</sub><sup>2</sup>sinh<sup>2</sup>(κ a)/(4E(V<sub>0</sub>-E))]<sup>−1</sup></i>. For <i>κ a&gt;&gt;1</i>, <i>sinh<sup>2</sup>(κ a) ≈ e<sup>2κ a</sup>/4</i>, so <i>T ≈ 16E(V<sub>0</sub>-E)e<sup>−2κ a</sup>/V<sub>0</sub><sup>2</sup></i>. The exponential is the dominant width dependence, but the energy-dependent prefactor is fixed by boundary matching and cannot be recovered from a decay-length argument alone.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for the resulting prediction; 1 point for its limitation or diagnostic: As <i>a→0</i>, the boundaries merge, <i>r→0</i>, and <i>T→1</i>. As <i>a→∞</i>, the transmitted flux tends to zero and the physical semi-infinite continuation keeps only a decaying tail far inside, although its boundary amplitude is nonzero. The zero-width limit checks removal of the device. The infinite-width limit becomes a semi-infinite step: reflection flux approaches one while finite penetration remains near the first boundary.</li></ul><h4>Acceptable alternatives</h4><p>A transfer matrix or four-equation boundary solution is acceptable if it reproduces the exact coefficient and limits. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not discard the growing exponential inside a finite barrier before enforcing the far boundary. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-11": {
  "page": 31,
  "why": "<p><b>(a)</b> Treat the alpha as a metastable component with conserved <i>E</i> and nuclear attempt frequency <i>ν</i>. The turning points satisfy <i>V(r<sub>j</sub>)=E</i>, and <i>ν</i> counts encounters with the forbidden region rather than supplying extra energy.</p><p><b>(b)</b> The WKB action is <span class=\"fl-inline\">G=\\frac1\\hbar\\int_{r_1}^{r_2}\\sqrt{2M_\\alpha[V(r)-E]}\\,dr</span>, so the escape probability per encounter is approximately <i>e<sup>−2G</sup></i>. The WKB exponent is <span class=\"fl-inline\">G=\\frac1\\hbar\\int_{r_1}^{r_2}\\sqrt{2M_\\alpha[V(r)-E]}\\,dr</span>, so one encounter transmits with probability approximately <i>e<sup>−2G</sup></i>.</p><p><b>(c)</b> The decay rate is <i>Γ ≈ ν e<sup>−2G</sup></i>. For illustrative <i>ν=10<sup>21</sup> s<sup>−1</sup></i> and <i>e<sup>−2G</sup>=10<sup>−38</sup></i>, <i>Γ=10<sup>−17</sup> s<sup>−1</sup></i> and <i>τ~10<sup>17</sup></i> <i>s≈3×10<sup>9</sup></i> years. With <i>ν=10<sup>21</sup> s<sup>−1</sup></i> and <i>e<sup>−2G</sup>=10<sup>−38</sup></i>, the rate is <i>10<sup>−17</sup> s<sup>−1</sup></i> and the lifetime is about <i>10<sup>17</sup> s≈3×10<sup>9</sup></i> years.</p><p><b>(d)</b> Raising <i>E</i> moves the outer turning point inward and lowers the integrand, decreasing <i>G</i>; changing <i>2G</i> by <i>ln10</i> changes lifetime by one decade. Increasing <i>E</i> lowers the integrand and moves the outer turning point inward; reducing <i>2G</i> by <i>ln 10</i> shortens the lifetime by one decade.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and assumptions of Alpha-decay logic; 1 point for the requested definitions; 1 point for the explicit result: Treat the alpha as a metastable component with conserved <i>E</i> and nuclear attempt frequency <i>ν</i>. The turning points satisfy <i>V(r<sub>j</sub>)=E</i>, and <i>ν</i> counts encounters with the forbidden region rather than supplying extra energy.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting equation; 1 point for intermediate algebra specific to Alpha-decay logic; 1 point for the derived result: The WKB action is <span class=\"fl-inline\">G=\\frac1\\hbar\\int_{r_1}^{r_2}\\sqrt{2M_\\alpha[V(r)-E]}\\,dr</span>, so the escape probability per encounter is approximately <i>e<sup>−2G</sup></i>. The WKB exponent is <span class=\"fl-inline\">G=\\frac1\\hbar\\int_{r_1}^{r_2}\\sqrt{2M_\\alpha[V(r)-E]}\\,dr</span>, so one encounter transmits with probability approximately <i>e<sup>−2G</sup></i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for a units, normalization, or limiting check; 1 point for the interpretation: The decay rate is <i>Γ ≈ ν e<sup>−2G</sup></i>. For illustrative <i>ν=10<sup>21</sup> s<sup>−1</sup></i> and <i>e<sup>−2G</sup>=10<sup>−38</sup></i>, <i>Γ=10<sup>−17</sup> s<sup>−1</sup></i> and <i>τ~10<sup>17</sup> s≈3×10<sup>9</sup></i> years. With <i>ν=10<sup>21</sup> s<sup>−1</sup></i> and <i>e<sup>−2G</sup>=10<sup>−38</sup></i>, the rate is <i>10<sup>−17</sup> s<sup>−1</sup></i> and the lifetime is about <i>10<sup>17</sup> s≈3×10<sup>9</sup></i> years.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for the resulting prediction; 1 point for its limitation or diagnostic: Raising <i>E</i> moves the outer turning point inward and lowers the integrand, decreasing <i>G</i>; changing <i>2G</i> by <i>ln10</i> changes lifetime by one decade. Increasing <i>E</i> lowers the integrand and moves the outer turning point inward; reducing <i>2G</i> by <i>ln 10</i> shortens the lifetime by one decade.</li></ul><h4>Acceptable alternatives</h4><p>A Gamow-factor or general WKB derivation is acceptable if the turning points and factor of two are explicit. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not describe tunneling as borrowed energy or omit the factor <i>e<sup>−2G</sup></i> in probability. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-12": {
  "page": 33,
  "why": "<p><b>(a)</b> Work on the whole real line with <span class=\"fl-inline\">\\hat p=-i\\hbar\\partial_x</span>. A prime below means a spatial derivative.</p><span class=\"fl-display\">\\langle x\\rangle=\\int x|\\psi|^2dx,\\qquad \\langle p\\rangle=-i\\hbar\\int\\psi^*\\psi'\\,dx.</span><p>Assume the moments exist, time differentiation under the integrals is valid, and the boundary products below vanish at both infinities.</p><p><b>(b)</b> Substitute <span class=\"fl-inline\">\\partial_t\\psi=i\\hbar\\psi''/(2M)-iV\\psi/\\hbar</span> and the conjugate. For position the potential terms cancel. Put <span class=\"fl-inline\">W=\\psi^*\\psi'-(\\psi^*)'\\psi</span>. Since <span class=\"fl-inline\">\\partial_t|\\psi|^2=i\\hbar W'/(2M)</span>,</p><span class=\"fl-display\">\\frac d{dt}\\langle x\\rangle=\\frac{i\\hbar}{2M}\\left([xW]-\\int W\\,dx\\right).</span><p>Here <span class=\"fl-inline\">[g]=g(+\\infty)-g(-\\infty)</span>. A second integration gives <span class=\"fl-inline\">\\int W\\,dx=2\\int\\psi^*\\psi'\\,dx-[|\\psi|^2]</span>. For momentum the kinetic integrand <span class=\"fl-inline\">\\psi^*\\psi'''-(\\psi^*)''\\psi'</span> is an exact derivative. Differentiating <span class=\"fl-inline\">V\\psi</span> cancels the term proportional to <span class=\"fl-inline\">V\\psi^*\\psi'</span> and leaves</p><span class=\"fl-display\">\\frac d{dt}\\langle p\\rangle=\\frac{\\hbar^2}{2M}[\\psi^*\\psi''-(\\psi^*)'\\psi']-\\int|\\psi|^2V'\\,dx.</span><p><b>(c)</b> With the stated decay all three bracketed boundary terms vanish. This gives</p><span class=\"fl-display\">\\frac d{dt}\\langle x\\rangle=\\frac{\\langle p\\rangle}{M},\\qquad \\frac d{dt}\\langle p\\rangle=-\\langle V'(x)\\rangle.</span><p>These equations describe averages. They do not supply the wavefunction, exclude splitting, or imply that the average force equals the force at the average position for nonlinear forces.</p><p><b>(d)</b> For <span class=\"fl-inline\">V=M\\omega^2x^2/2</span> the force is linear, so <span class=\"fl-inline\">x_c=\\langle x\\rangle</span> satisfies <span class=\"fl-inline\">\\ddot x_c+\\omega^2x_c=0</span>. Applying the position calculation to <span class=\"fl-inline\">x^2</span> yields <span class=\"fl-inline\">d\\langle x^2\\rangle/dt=\\langle xp+px\\rangle/M</span>. Subtract <span class=\"fl-inline\">d x_c^2/dt</span> to obtain</p><span class=\"fl-display\">\\frac{d\\sigma_x^2}{dt}=\\frac{\\langle xp+px\\rangle-2\\langle x\\rangle\\langle p\\rangle}{M}.</span><p>Two packets with identical first moments can have different position–momentum correlations and evolve with different widths.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give the position integral. Use the momentum operator. State decay and regularity requirements.</li><li><b>Part (b), 3 points.</b> Use the evolution of both conjugate factors. Exhibit both position boundary terms. Reduce the kinetic momentum contribution to its boundary and retain <span class=\"fl-inline\">V'</span>.</li><li><b>Part (c), 3 points.</b> Recover the mean velocity. Recover the mean force. Describe the limits of first moments.</li><li><b>Part (d), 3 points.</b> Close the harmonic center equation. Derive the symmetrized second-moment derivative. Obtain the independent variance law.</li></ul><h4>Alternative approach</h4><p>A commutator calculation can verify the signs if the same wavefunction domain and vanishing surface products are supplied.</p><h4>Common errors</h4><p>Moving derivatives across an inner product requires boundary conditions. A finite hard wall or a nondecaying wave requires a separate domain analysis.</p>"
 },
 "FRQ-13": {
  "page": 34,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">\\xi=x-x_c</span>. Its mean is zero and its root mean square is <span class=\"fl-inline\">\\sigma_x</span>. Let <span class=\"fl-inline\">L</span> be the distance over which <span class=\"fl-inline\">F=-V'</span> changes by a characteristic force scale <span class=\"fl-inline\">F_*</span>, for example <span class=\"fl-inline\">L=F_*/|F'(x_c)|</span> when that slope is representative and nonzero. Require <span class=\"fl-inline\">\\sigma_x\\ll L</span> and negligible tails where this estimate fails.</p><p><b>(b)</b> Taylor expansion gives</p><span class=\"fl-display\">V'(x_c+\\xi)=V'(x_c)+V''(x_c)\\xi+\\tfrac12V'''(x_c)\\xi^2+\\cdots.</span><p>The linear displacement term vanishes on averaging. The quadratic term contributes <span class=\"fl-inline\">V'''(x_c)\\sigma_x^2/2</span>. Higher moments must be controlled for this truncation to be useful.</p><p><b>(c)</b> Ehrenfest’s equation becomes</p><span class=\"fl-display\">M\\ddot x_c=-V'(x_c)-\\tfrac12 V'''(x_c)\\sigma_x^2+\\cdots.</span><p>The point-particle law <span class=\"fl-inline\">M\\ddot x_c\\simeq -V'(x_c)</span> is accurate if the correction and neglected terms are small compared with <span class=\"fl-inline\">|V'(x_c)|</span>. At a force zero use an absolute force tolerance instead. For a quadratic potential the force is linear and the center law is exact for any finite width.</p><p><b>(d)</b> For <span class=\"fl-inline\">F(x)=-\\lambda x^3</span> let two narrow equal-weight packets be centered at <span class=\"fl-inline\">x_c\\pm b</span>. Their average force is</p><span class=\"fl-display\">\\tfrac12[F(x_c+b)+F(x_c-b)]=-\\lambda(x_c^3+3x_c b^2).</span><p>The extra <span class=\"fl-inline\">-3\\lambda x_c b^2</span> grows with separation. Even at <span class=\"fl-inline\">x_c=0</span>, where the forces cancel, the mean need not coincide with either packet. A center trajectory alone cannot describe the two branches.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define center and spread. Define a relevant force scale or length. Require localization over the region of validity.</li><li><b>Part (b), 3 points.</b> Expand the force derivative. Use the zero centered first moment. Identify the leading variance correction.</li><li><b>Part (c), 3 points.</b> Use the exact mean force. State the relative correction test. Handle a force zero without division.</li><li><b>Part (d), 3 points.</b> Choose a nonlinear example. Compute the mean force for separated peaks. Explain why one trajectory loses information.</li></ul><h4>Alternative approach</h4><p>An expansion in central moments of the force directly gives <span class=\"fl-inline\">\\langle F\\rangle=F(x_c)+F''(x_c)\\sigma_x^2/2+\\cdots</span>.</p><h4>Common errors</h4><p>The first correction involves the third derivative of the potential. Small width at one instant gives no guarantee that the packet stays narrow.</p>"
 },
 "FRQ-14": {
  "page": 35,
  "why": "<p><b>(a)</b> The transit time is <i>Δ t=w/v</i>, and the potential is nearly constant along each narrow ray during transit. The thin-strip approximation gives the interaction time <i>Δ t=w/v</i>.</p><p><b>(b)</b> The extra phase is <i>δφ(y)=-V(y)Δ t/</i>ℏ<i>=-V(y)w/(</i>ℏ <i>v)</i>. Its gradient gives <i>δ k<sub>y</sub>=∂<sub>y</sub>δφ=-wV'(y)/(</i>ℏ <i>v)</i>. The extra action divided by ℏ is <i>δφ(y)=-V(y)w/(</i>ℏ <i>v)</i>, and differentiation gives <i>δ k<sub>y</sub>=-wV'(y)/(</i>ℏ <i>v)</i>.</p><p><b>(c)</b> With <i>k<sub>x</sub>=p/</i>ℏ, <i>δθ ≈ δ k<sub>y</sub>/k<sub>x</sub>=-wV'(y)/(pv)</i>. Since <i>F<sub>y</sub>=-V'(y)</i>, the transverse impulse is <i>Δ p<sub>y</sub>=F<sub>y</sub>w/v=</i>ℏ<i>δ k<sub>y</sub></i>, exactly matching the phase result. Dividing by <i>k<sub>x</sub>=p/</i>ℏ gives <i>δθ=-wV'(y)/(pv)</i>; multiplying by <i>p</i> reproduces the classical impulse <i>F<sub>y</sub>w/v</i>.</p><p><b>(d)</b> If <i>w</i> or the transverse variation is subwavelength, local-ray phase and small-angle assumptions fail; solve diffraction or exact wave matching instead. Large angles, rapid variation, or subwavelength width require full diffraction or wave matching rather than a local ray phase.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and assumptions of Phase-front deflection; 1 point for the requested definitions; 1 point for the explicit result: The transit time is <i>Δ t=w/v</i>, and the potential is nearly constant along each narrow ray during transit. The thin-strip approximation gives the interaction time <i>Δ t=w/v</i>.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting equation; 1 point for intermediate algebra specific to Phase-front deflection; 1 point for the derived result: The extra phase is <i>δφ(y)=-V(y)Δ t/</i>ℏ<i>=-V(y)w/(</i>ℏ <i>v)</i>. Its gradient gives <i>δ k<sub>y</sub>=∂<sub>y</sub>δφ=-wV'(y)/(</i>ℏ <i>v)</i>. The extra action divided by ℏ is <i>δφ(y)=-V(y)w/(</i>ℏ <i>v)</i>, and differentiation gives <i>δ k<sub>y</sub>=-wV'(y)/(</i>ℏ <i>v)</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for a units, normalization, or limiting check; 1 point for the interpretation: With <i>k<sub>x</sub>=p/</i>ℏ, <i>δθ ≈ δ k<sub>y</sub>/k<sub>x</sub>=-wV'(y)/(pv)</i>. Since <i>F<sub>y</sub>=-V'(y)</i>, the transverse impulse is <i>Δ p<sub>y</sub>=F<sub>y</sub>w/v=</i>ℏ<i>δ k<sub>y</sub></i>, exactly matching the phase result. Dividing by <i>k<sub>x</sub>=p/</i>ℏ gives <i>δθ=-wV'(y)/(pv)</i>; multiplying by <i>p</i> reproduces the classical impulse <i>F<sub>y</sub>w/v</i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for the resulting prediction; 1 point for its limitation or diagnostic: If <i>w</i> or the transverse variation is subwavelength, local-ray phase and small-angle assumptions fail; solve diffraction or exact wave matching instead. Large angles, rapid variation, or subwavelength width require full diffraction or wave matching rather than a local ray phase.</li></ul><h4>Acceptable alternatives</h4><p>A momentum-impulse derivation is acceptable if it is explicitly matched to the phase-gradient result. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not lose the minus sign from <i>δφ=-VΔ t/</i>ℏ or confuse <i>k<sub>y</sub></i> with momentum. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-15": {
  "page": 36,
  "why": "<p><b>(a)</b> Identify the two spatially separated alternatives and distinguish the expectation value from branch-conditioned detections. Use projectors <i>P<sub>R</sub>,P<sub>T</sub></i>, probabilities <i>p<sub>j</sub>=</i>⟨ <i>P<sub>j</sub></i>⟩, and conditional means <i>x<sub>j</sub>=</i>⟨ <i>P<sub>j</sub>xP<sub>j</sub></i>⟩<i>/p<sub>j</sub></i> after spatial separation.</p><p><b>(b)</b> The exact state is a superposition; ⟨ <i>x</i>⟩ may lie between the branches and need not coincide with either detected packet. Negligible branch overlap gives ⟨ <i>x</i>⟩ <i>≈ p<sub>R</sub>x<sub>R</sub>+p<sub>T</sub>x<sub>T</sub></i>.</p><p><b>(c)</b> Ehrenfest's theorem still holds for the total mean, but a single Newtonian path is a poor description. That weighted mean may lie in the empty region between packets; it summarizes the distribution and is not the location of an individual detection.</p><p><b>(d)</b> Couple branch position to an environment and predict suppression of later interference while each branch remains quantum. Environmental record overlap <i>q=</i>⟨ <i>e<sub>T</sub>|e<sub>R</sub></i>⟩ multiplies the off-diagonal branch term, so <i>q=0</i> removes later interference without selecting a classical pre-existing path.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and assumptions of Broad split packet; 1 point for the requested definitions; 1 point for the explicit result: Identify the two spatially separated alternatives and distinguish the expectation value from branch-conditioned detections. Use projectors <i>P<sub>R</sub>,P<sub>T</sub></i>, probabilities <i>p<sub>j</sub>=</i>⟨ <i>P<sub>j</sub></i>⟩, and conditional means <i>x<sub>j</sub>=</i>⟨ <i>P<sub>j</sub>xP<sub>j</sub></i>⟩<i>/p<sub>j</sub></i> after spatial separation.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting equation; 1 point for intermediate algebra specific to Broad split packet; 1 point for the derived result: The exact state is a superposition; ⟨ <i>x</i>⟩ may lie between the branches and need not coincide with either detected packet. Negligible branch overlap gives ⟨ <i>x</i>⟩ <i>≈ p<sub>R</sub>x<sub>R</sub>+p<sub>T</sub>x<sub>T</sub></i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for a units, normalization, or limiting check; 1 point for the interpretation: Ehrenfest's theorem still holds for the total mean, but a single Newtonian path is a poor description. That weighted mean may lie in the empty region between packets; it summarizes the distribution and is not the location of an individual detection.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for the resulting prediction; 1 point for its limitation or diagnostic: Couple branch position to an environment and predict suppression of later interference while each branch remains quantum. Environmental record overlap <i>q=</i>⟨ <i>e<sub>T</sub>|e<sub>R</sub></i>⟩ multiplies the off-diagonal branch term, so <i>q=0</i> removes later interference without selecting a classical pre-existing path.</li></ul><h4>Acceptable alternatives</h4><p>Conditional-state or density-matrix language is acceptable if the empty-region mean and coherence factor are explained. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not interpret an expectation value between separated branches as a likely single detection position. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-16": {
  "page": 37,
  "why": "<p><b>(a)</b> The initial components are <i>C<sub>+</sub>(0)=C<sub>-</sub>(0)=1/√(2)</i>, and direction spinors use relative phase <i>e<sup>iφ</sup></i>. The <i>+x</i> state is <i>(|+z</i>⟩<i>+|-z</i>⟩<i>)/√(2)</i>, and the energies are <i>-μ B</i> and <i>+μ B</i>.</p><p><b>(b)</b> Evolution gives <i>C<sub>±</sub>=2<sup>−1/2</sup>e<sup>± iat</sup></i>, <i>a=μ B/</i>ℏ. Therefore <i>C<sub>-</sub>/C<sub>+</sub>=e<sup>−2iat</sup></i> and <i>φ(t)=-2at</i>: the Bloch direction moves from <i>+x</i> toward <i>-y</i>. Evolution gives components <i>e<sup>+iat</sup>/√(2)</i> and <i>e<sup>−iat</sup>/√(2)</i>, so their ratio has azimuth <i>φ=-2at</i>, with <i>a=μ B/</i>ℏ.</p><p><b>(c)</b> <i>P(+x)=cos<sup>2</sup>(at)</i>, <i>P(+y)=[1-sin(2at)]/2</i>, and <i>P(-y)=[1+sin(2at)]/2</i>. At <i>t=π/(4a)</i>, the direction is <i>-y</i>. Projection gives <i>P(+x)=cos<sup>2</sup>at</i>, <i>P(+y)=[1-sin(2at)]/2</i>, and <i>P(-y)=[1+sin(2at)]/2</i>; the first quarter turn points toward <i>-y</i>.</p><p><b>(d)</b> Reversing <i>B</i> reverses the signed azimuth and swaps the <i>y</i> probabilities, while the even function <i>P(+x)</i> is unchanged. Reversing <i>B</i> exchanges the signed <i>y</i> signals but leaves the even <i>+x</i> return probability unchanged.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and assumptions of Spin phases in a z field; 1 point for the requested definitions; 1 point for the explicit result: The initial components are <i>C<sub>+</sub>(0)=C<sub>-</sub>(0)=1/√(2)</i>, and direction spinors use relative phase <i>e<sup>iφ</sup></i>. The <i>+x</i> state is <i>(|+z</i>⟩<i>+|-z</i>⟩<i>)/√(2)</i>, and the energies are <i>-μ B</i> and <i>+μ B</i>.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting equation; 1 point for intermediate algebra specific to Spin phases in a z field; 1 point for the derived result: Evolution gives <i>C<sub>±</sub>=2<sup>−1/2</sup>e<sup>± iat</sup></i>, <i>a=μ B/</i>ℏ. Therefore <i>C<sub>-</sub>/C<sub>+</sub>=e<sup>−2iat</sup></i> and <i>φ(t)=-2at</i>: the Bloch direction moves from <i>+x</i> toward <i>-y</i>. Evolution gives components <i>e<sup>+iat</sup>/√(2)</i> and <i>e<sup>−iat</sup>/√(2)</i>, so their ratio has azimuth <i>φ=-2at</i>, with <i>a=μ B/</i>ℏ.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for a units, normalization, or limiting check; 1 point for the interpretation: <i>P(+x)=cos<sup>2</sup>(at)</i>, <i>P(+y)=[1-sin(2at)]/2</i>, and <i>P(-y)=[1+sin(2at)]/2</i>. At <i>t=π/(4a)</i>, the direction is <i>-y</i>. Projection gives <i>P(+x)=cos<sup>2</sup>at</i>, <i>P(+y)=[1-sin(2at)]/2</i>, and <i>P(-y)=[1+sin(2at)]/2</i>; the first quarter turn points toward <i>-y</i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for the resulting prediction; 1 point for its limitation or diagnostic: Reversing <i>B</i> reverses the signed azimuth and swaps the <i>y</i> probabilities, while the even function <i>P(+x)</i> is unchanged. Reversing <i>B</i> exchanges the signed <i>y</i> signals but leaves the even <i>+x</i> return probability unchanged.</li></ul><h4>Acceptable alternatives</h4><p>State-vector, Pauli-operator, or Bloch-vector propagation is acceptable with the signed convention stated. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not miss the factor of two or reverse the <i>+y</i> and <i>-y</i> quarter-cycle result. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-17": {
  "page": 38,
  "why": "<p><b>(a)</b> Identify the indistinguishable <i>+z</i> and <i>-z</i> routes to the same <i>+x</i> detector event. The indistinguishable <i>+z</i> and <i>-z</i> histories must be added before the absolute square is taken.</p><p><b>(b)</b> Add the two amplitudes to obtain <i>A<sub>+x</sub>=cos(μ Bt/</i>ℏ<i>)</i>, then square. Their sum is <i>A<sub>+x</sub>=(e<sup>iat</sup>+e<sup>−iat</sup>)/2=cos at</i>, so <i>P(+x)=cos<sup>2</sup>at</i> and <i>P(-x)=sin<sup>2</sup>at</i>.</p><p><b>(c)</b> <i>P<sub>+x</sub>=cos<sup>2</sup>(μ Bt/</i>ℏ<i>)</i>, with complementary probability <i>sin<sup>2</sup>(μ Bt/</i>ℏ<i>)</i> and angular repetition rate <i>2μ B/</i>ℏ. The probability repeats when <i>at</i> changes by <i>π</i>, while the signed Bloch azimuth changes at angular rate <i>2a</i>.</p><p><b>(d)</b> Insert complete dephasing between <i>z</i> components and predict constant one-half transverse probability. Complete dephasing gives <i>1/2</i>; partial coherence <i>q</i> changes the return signal to <i>[1+Re(q e<sup>2iat</sup>)]/2</i>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and assumptions of Transverse return probability; 1 point for the requested definitions; 1 point for the explicit result: Identify the indistinguishable <i>+z</i> and <i>-z</i> routes to the same <i>+x</i> detector event. The indistinguishable <i>+z</i> and <i>-z</i> histories must be added before the absolute square is taken.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting equation; 1 point for intermediate algebra specific to Transverse return probability; 1 point for the derived result: Add the two amplitudes to obtain <i>A<sub>+x</sub>=cos(μ Bt/</i>ℏ<i>)</i>, then square. Their sum is <i>A<sub>+x</sub>=(e<sup>iat</sup>+e<sup>−iat</sup>)/2=cos at</i>, so <i>P(+x)=cos<sup>2</sup>at</i> and <i>P(-x)=sin<sup>2</sup>at</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for a units, normalization, or limiting check; 1 point for the interpretation: <i>P<sub>+x</sub>=cos<sup>2</sup>(μ Bt/</i>ℏ<i>)</i>, with complementary probability <i>sin<sup>2</sup>(μ Bt/</i>ℏ<i>)</i> and angular repetition rate <i>2μ B/</i>ℏ. The probability repeats when <i>at</i> changes by <i>π</i>, while the signed Bloch azimuth changes at angular rate <i>2a</i>.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for the resulting prediction; 1 point for its limitation or diagnostic: Insert complete dephasing between <i>z</i> components and predict constant one-half transverse probability. Complete dephasing gives <i>1/2</i>; partial coherence <i>q</i> changes the return signal to <i>[1+Re(q e<sup>2iat</sup>)]/2</i>.</li></ul><h4>Acceptable alternatives</h4><p>Amplitude-path or Bloch-projection reasoning is acceptable if dephasing is treated separately. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not square each <i>z</i>-route before adding when no which-route record exists. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-18": {
  "page": 39,
  "why": "<p><b>(a)</b> The initial polar angle is fixed by populations; <i>φ<sub>0</sub></i> is the relative phase, not a global phase. Write <i>|ψ(0)</i>⟩<i>=cos(θ/2)|+z</i>⟩<i>+</i><span class=\"fl-inline\">e^{i\\phi_0}</span><i>sin(θ/2)|-z</i>⟩.</p><p><b>(b)</b> After time <i>t</i>, dividing the lower component by the upper gives <span class=\"fl-inline\">e^{i[\\phi_0 -2\\mu Bt/\\hbar]}</span>, so <i>φ(t)=φ<sub>0</sub>-2μ Bt/</i>ℏ. The component ratio becomes <span class=\"fl-inline\">e^{i(\\phi_0 -2\\mu Bt/\\hbar)}</span><i>tan(θ/2)</i>, directly fixing the signed azimuth.</p><p><b>(c)</b> The Bloch vector remains at polar angle <i>θ</i>, conserves <i>s<sub>z</sub>=cosθ</i>, and rotates in the negative-azimuthal sense for <i>μ B&gt;0</i>. The polar angle, norm, energy populations, and <i>s<sub>z</sub>=cosθ</i> remain fixed under this longitudinal field.</p><p><b>(d)</b> Longitudinal relaxation changes <i>s<sub>z</sub></i> toward equilibrium; pure dephasing damps <i>s<sub>x</sub>,s<sub>y</sub></i> without initially changing <i>s<sub>z</sub></i>. Reversing <i>B</i> reverses the phase sense. Pure dephasing damps transverse contrast at fixed populations; longitudinal relaxation also moves <i>s<sub>z</sub></i> toward its equilibrium value.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and assumptions of Bloch precession; 1 point for the requested definitions; 1 point for the explicit result: The initial polar angle is fixed by populations; <i>φ<sub>0</sub></i> is the relative phase, not a global phase. Write <i>|ψ(0)</i>⟩<i>=cos(θ/2)|+z</i>⟩<i>+</i><span class=\"fl-inline\">e^{i\\phi_0}</span><i>sin(θ/2)|-z</i>⟩.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting equation; 1 point for intermediate algebra specific to Bloch precession; 1 point for the derived result: After time <i>t</i>, dividing the lower component by the upper gives <span class=\"fl-inline\">e^{i[\\phi_0 -2\\mu Bt/\\hbar]}</span>, so <i>φ(t)=φ<sub>0</sub>-2μ Bt/</i>ℏ. The component ratio becomes <span class=\"fl-inline\">e^{i(\\phi_0 -2\\mu Bt/\\hbar)}</span><i>tan(θ/2)</i>, directly fixing the signed azimuth.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for a units, normalization, or limiting check; 1 point for the interpretation: The Bloch vector remains at polar angle <i>θ</i>, conserves <i>s<sub>z</sub>=cosθ</i>, and rotates in the negative-azimuthal sense for <i>μ B&gt;0</i>. The polar angle, norm, energy populations, and <i>s<sub>z</sub>=cosθ</i> remain fixed under this longitudinal field.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for the resulting prediction; 1 point for its limitation or diagnostic: Longitudinal relaxation changes <i>s<sub>z</sub></i> toward equilibrium; pure dephasing damps <i>s<sub>x</sub>,s<sub>y</sub></i> without initially changing <i>s<sub>z</sub></i>. Reversing <i>B</i> reverses the phase sense. Pure dephasing damps transverse contrast at fixed populations; longitudinal relaxation also moves <i>s<sub>z</sub></i> toward its equilibrium value.</li></ul><h4>Acceptable alternatives</h4><p>A commutator or component-ratio derivation is acceptable if it gives the signed rate and conserved latitude. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not treat the global phase as azimuth or let pure dephasing change the longitudinal population by definition. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-19": {
  "page": 40,
  "why": "<p><b>(a)</b> The local energies are <i>E<sub>±</sub>(z)=-/+μ B(z)</i>. A uniform <i>B</i> has zero spatial gradient, whereas nonuniform <i>B(z)</i> can exert opposite center-of-mass forces. For local eigenstates, <i>E<sub>±</sub>(z)=-/+μ B(z)</i>; constant <i>B</i> has no spatial energy gradient.</p><p><b>(b)</b> For arbitrary initial amplitudes, uniform-field evolution gives <i>C<sub>+</sub>(t)=C<sub>+</sub>(0)</i><span class=\"fl-inline\">e^{+i\\mu Bt/\\hbar}</span> and <i>C<sub>-</sub>(t)=C<sub>-</sub>(0)</i><span class=\"fl-inline\">e^{-i\\mu Bt/\\hbar}</span>. Therefore <i>C<sub>-</sub>(t)/C<sub>+</sub>(t)=[C<sub>-</sub>(0)/C<sub>+</sub>(0)]</i><span class=\"fl-inline\">e^{-2i\\mu Bt/\\hbar}</span>: populations remain fixed while transverse phase rotates. The factor of two belongs to the relative phase because the two component phases have opposite signs. A uniform field changes no center-of-mass momentum in this ideal model because both energy gradients vanish.</p><p><b>(c)</b> A gradient gives <i>F<sub>±</sub>=-dE<sub>±</sub>/dz=±μ dB/dz</i>, correlating the two spin labels with distinct path packets and potentially leaving which-path information. A gradient gives <i>F<sub>±</sub>=-∂<sub>z</sub>E<sub>±</sub>=±μ dB/dz</i>, correlating spin labels with distinct path wave packets.</p><p><b>(d)</b> Recovering the phase signal requires recombining the spatial modes with matched phases and erasing all path records; a spin echo can refocus reversible static phase spread but not an orthogonal environmental record. Recovering a fringe requires overlapping the spatial modes and erasing every path record; an echo can refocus reversible static phase spread but not an irreversible record.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and assumptions of Uniform field versus gradient; 1 point for the requested definitions; 1 point for the explicit result: The local energies are <i>E<sub>±</sub>(z)=-/+μ B(z)</i>. A uniform <i>B</i> has zero spatial gradient, whereas nonuniform <i>B(z)</i> can exert opposite center-of-mass forces. For local eigenstates, <i>E<sub>±</sub>(z)=-/+μ B(z)</i>; constant <i>B</i> has no spatial energy gradient.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting equation; 1 point for intermediate algebra specific to Uniform field versus gradient; 1 point for the derived result: For arbitrary initial amplitudes, uniform-field evolution gives <i>C<sub>+</sub>(t)=C<sub>+</sub>(0)</i><span class=\"fl-inline\">e^{+i\\mu Bt/\\hbar}</span> and <i>C<sub>-</sub>(t)=C<sub>-</sub>(0)</i><span class=\"fl-inline\">e^{-i\\mu Bt/\\hbar}</span>. Therefore <i>C<sub>-</sub>(t)/C<sub>+</sub>(t)=[C<sub>-</sub>(0)/C<sub>+</sub>(0)]</i><span class=\"fl-inline\">e^{-2i\\mu Bt/\\hbar}</span>: populations remain fixed while transverse phase rotates. The factor of two belongs to the relative phase because the two component phases have opposite signs. A uniform field changes no center-of-mass momentum in this ideal model because both energy gradients vanish.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for a units, normalization, or limiting check; 1 point for the interpretation: A gradient gives <i>F<sub>±</sub>=-dE<sub>±</sub>/dz=±μ dB/dz</i>, correlating the two spin labels with distinct path packets and potentially leaving which-path information. A gradient gives <i>F<sub>±</sub>=-∂<sub>z</sub>E<sub>±</sub>=±μ dB/dz</i>, correlating spin labels with distinct path wave packets.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for the resulting prediction; 1 point for its limitation or diagnostic: Recovering the phase signal requires recombining the spatial modes with matched phases and erasing all path records; a spin echo can refocus reversible static phase spread but not an orthogonal environmental record. Recovering a fringe requires overlapping the spatial modes and erasing every path record; an echo can refocus reversible static phase spread but not an irreversible record.</li></ul><h4>Acceptable alternatives</h4><p>Energy-gradient or wave-packet phase-gradient reasoning is acceptable if internal and translational effects are separated. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not claim a spatially uniform field produces Stern-Gerlach separation. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 },
 "FRQ-20": {
  "page": 41,
  "why": "<p><b>(a)</b> Identify the three distinct model errors and the relevant observable in each claim. Exact rest means an extended momentum eigenstate, a constant potential has zero gradient, and transverse spin follows the energy difference rather than either component phase alone.</p><p><b>(b)</b> A definite momentum-energy plane wave is delocalized; force is <i>-</i> ∇ <i>V</i>, so a universal constant potential contributes only global phase; spin direction depends on the relative phase of levels split by <i>2μ B</i>. Use the plane-wave Fourier relation, Ehrenfest force equation, and component ratio under <i>H=-μ Bσ<sub>z</sub></i> as three independent corrections.</p><p><b>(c)</b> For a narrow free packet, ⟨ <i>x</i>⟩<i>(t)=x<sub>0</sub>+p<sub>0</sub>t/M</i>, while its width evolves separately. Applying constant <i>V<sub>0</sub></i> to one arm for time <i>T</i> gives <i>Δφ=-V<sub>0</sub>T/</i>ℏ and balanced-port probability <i>P<sub>+</sub>=[1+cos(Δφ)]/2</i>. For a <i>+x</i> spin, <i>C<sub>-</sub>/C<sub>+</sub>=</i><span class=\"fl-inline\">e^{-2i\\mu Bt/\\hbar}</span>, so <i>φ(t)=-2μ Bt/</i>ℏ and <i>P(+x)=cos<sup>2</sup>(μ Bt/</i>ℏ<i>)</i>. These are translation, one-arm phase, and signed-precession predictions. These observables test three different structures: the phase gradient fixes packet motion, a branch-dependent scalar offset fixes interferometer phase, and an internal energy difference fixes the signed spin azimuth. None follows from a universal global-phase slogan alone.</p><p><b>(d)</b> A finite packet translates and spreads; a potential gradient adds acceleration or deflection; dephasing multiplies the transverse spin contrast by a coherence envelope without changing the ideal Hamiltonian frequency. A finite packet spreads, a gradient accelerates or deflects it, and dephasing reduces spin-fringe contrast without changing the unitary precession frequency itself.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the physical setup and assumptions of Integrated time-evolution audit; 1 point for the requested definitions; 1 point for the explicit result: Identify the three distinct model errors and the relevant observable in each claim. Exact rest means an extended momentum eigenstate, a constant potential has zero gradient, and transverse spin follows the energy difference rather than either component phase alone.</li><li><b>Part (b), 3 points:</b> 1 point for a correct starting equation; 1 point for intermediate algebra specific to Integrated time-evolution audit; 1 point for the derived result: A definite momentum-energy plane wave is delocalized; force is <i>-</i> ∇ <i>V</i>, so a universal constant potential contributes only global phase; spin direction depends on the relative phase of levels split by <i>2μ B</i>. Use the plane-wave Fourier relation, Ehrenfest force equation, and component ratio under <i>H=-μ Bσ<sub>z</sub></i> as three independent corrections.</li><li><b>Part (c), 3 points:</b> 1 point for the requested calculation; 1 point for a units, normalization, or limiting check; 1 point for the interpretation: For a narrow free packet, ⟨ <i>x</i>⟩<i>(t)=x<sub>0</sub>+p<sub>0</sub>t/M</i>, while its width evolves separately. Applying constant <i>V<sub>0</sub></i> to one arm for time <i>T</i> gives <i>Δφ=-V<sub>0</sub>T/</i>ℏ and balanced-port probability <i>P<sub>+</sub>=[1+cos(Δφ)]/2</i>. For a <i>+x</i> spin, <i>C<sub>-</sub>/C<sub>+</sub>=</i><span class=\"fl-inline\">e^{-2i\\mu Bt/\\hbar}</span>, so <i>φ(t)=-2μ Bt/</i>ℏ and <i>P(+x)=cos<sup>2</sup>(μ Bt/</i>ℏ<i>)</i>. These are translation, one-arm phase, and signed-precession predictions. These observables test three different structures: the phase gradient fixes packet motion, a branch-dependent scalar offset fixes interferometer phase, and an internal energy difference fixes the signed spin azimuth. None follows from a universal global-phase slogan alone.</li><li><b>Part (d), 3 points:</b> 1 point for implementing the changed condition; 1 point for the resulting prediction; 1 point for its limitation or diagnostic: A finite packet translates and spreads; a potential gradient adds acceleration or deflection; dephasing multiplies the transverse spin contrast by a coherence envelope without changing the ideal Hamiltonian frequency. A finite packet spreads, a gradient accelerates or deflects it, and dephasing reduces spin-fringe contrast without changing the unitary precession frequency itself.</li></ul><h4>Acceptable alternatives</h4><p>Any coherent synthesis is acceptable if all three claims are corrected by distinct equations and observable tests. An equivalent phase convention, basis, diagram, or normalized state earns full credit when it is declared and used consistently. A verbal derivation is acceptable only if every amplitude relation and observable implication is unambiguous.</p><h4>Common errors</h4><p>Do not use one generic phase slogan in place of the three distinct localization, force, and spin calculations. Other common errors are adding probabilities for coherent alternatives, squaring before summing amplitudes, omitting a complex conjugate, treating a global phase as measurable, and reporting a probability outside the interval from zero to one.</p>"
 }
});
