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
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">H|E\\rangle=E|E\\rangle</span> for the isolated system and <span class=\"fl-inline\">|\\psi(t)\\rangle=C(t)|E\\rangle</span>. The phase advances at angular rate <span class=\"fl-inline\">E/\\hbar</span> in magnitude. An atom of fixed mass <span class=\"fl-inline\">M</span> at rest has <span class=\"fl-inline\">E=Mc^2=\\hbar\\omega</span>.</p><p><b>(b)</b> Project onto the normalized eigenstate and take <span class=\"fl-inline\">C(0)=1</span>. Separating variables gives</p><span class=\"fl-display\">i\\hbar\\dot C=EC,\\quad \\frac{dC}{C}=-\\frac{iE}{\\hbar}\\,dt.</span><span class=\"fl-display\">\\log\\frac{C(t)}{C(0)}=-\\frac{iEt}{\\hbar},\\quad C(t)=e^{-iEt/\\hbar}.</span><p><b>(c)</b> For any fixed observable <span class=\"fl-inline\">O</span>, the bra contributes the conjugate phase.</p><span class=\"fl-display\">\\langle O\\rangle_t=|C(t)|^2\\langle E|O|E\\rangle=\\langle E|O|E\\rangle.</span><p>An exact center-of-mass momentum <span class=\"fl-inline\">p=0</span> gives a spatial factor <span class=\"fl-inline\">e^{ipx/\\hbar}=1</span> throughout a normalization box. No location is singled out.</p><p><b>(d)</b> The identity commutes with <span class=\"fl-inline\">H</span>, so a common offset contributes one factor to the whole state.</p><span class=\"fl-display\">U_{H+AI}(t)=e^{-iAt/\\hbar}U_H(t).</span><p>The factor cancels in every cross term. A shift restricted to one alternative would change a relative phase by <span class=\"fl-inline\">-At/\\hbar</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the eigenstate. Relate phase rate to energy. Use the rest energy.</li><li><b>Part (b), 3 points.</b> Obtain the scalar equation. Integrate with the initial value. Give the exponential with its sign.</li><li><b>Part (c), 3 points.</b> Conjugate the bra phase. Show the expectation stays fixed. Explain the uniform wave at rest.</li><li><b>Part (d), 3 points.</b> Factor the evolution. Cancel the common phase. Contrast a shift of just one energy.</li></ul><h4>Alternative approach</h4><p>An energy-basis or direct differential-equation solution is acceptable if exact rest is distinguished from localization.</p><h4>Common errors</h4><p>Exact rest specifies momentum. A packet localized at an origin must include a range of momenta.</p>"
 },
 "FRQ-02": {
  "page": 22,
  "why": "<p><b>(a)</b> Orthonormality gives ⟨<i>ψ|ψ</i>⟩<i>=|a|<sup>2</sup>+|b|<sup>2</sup>=1</i>. A beat requires a stable relative phase between <i>a</i> and <i>b</i>, both coefficients nonzero, and <i>O<sub>12</sub>=</i>⟨ <i>E<sub>1</sub>|O|E<sub>2</sub></i>⟩<i>≠0</i>. If either coefficient or <i>O<sub>12</sub></i> vanishes, the off-diagonal product is zero even though the state remains normalized. Normalization and coherence are therefore separate requirements.</p><p><b>(b)</b> Let <span class=\"fl-inline\">\\Delta=E_2-E_1</span> and <span class=\"fl-inline\">c_j(t)=c_j(0)e^{-iE_jt/\\hbar}</span>. Pairing each bra with each ket in <span class=\"fl-inline\">\\sum_{ij}c_i^*O_{ij}c_j</span> gives</p><span class=\"fl-display\">\\begin{aligned}\\langle O\\rangle_t={}&amp;|a|^2O_{11}+|b|^2O_{22}\\\\&amp;+a^*b O_{12}e^{-i\\Delta t/\\hbar}\\\\&amp;+b^*a O_{21}e^{i\\Delta t/\\hbar}.\\end{aligned}</span><p>Since <span class=\"fl-inline\">O_{21}=O_{12}^*</span>, the last two terms sum to twice the real part of the first cross term.</p><p><b>(c)</b> For distinct energies the angular beat frequency is <span class=\"fl-inline\">|\\Delta|/\\hbar</span>, or <span class=\"fl-inline\">|\\Delta|/h</span> cycles per second. Adding <span class=\"fl-inline\">A</span> replaces <span class=\"fl-inline\">\\Delta</span> by <span class=\"fl-inline\">(E_2+A)-(E_1+A)=\\Delta</span>.</p><p><b>(d)</b> Replace <span class=\"fl-inline\">b</span> by <span class=\"fl-inline\">be^{i\\phi}</span> with <span class=\"fl-inline\">\\phi</span> uniformly random across preparations. Both cross terms vanish on averaging since</p><span class=\"fl-display\">\\frac1{2\\pi}\\int_0^{2\\pi}e^{\\pm i\\phi}\\,d\\phi=0.</span><p>The two diagonal terms survive. Partial phase stability can leave a smaller beat.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use orthonormality for the norm. Require two nonzero coherent components. Identify a nonzero coupling <span class=\"fl-inline\">O_{12}</span>.</li><li><b>Part (b), 3 points.</b> Weight both diagonal terms. Derive the phase of one cross term. Include its conjugate and show reality.</li><li><b>Part (c), 3 points.</b> Extract the energy difference. Convert to a beat frequency. Demonstrate cancellation of the offset.</li><li><b>Part (d), 3 points.</b> Specify a phase distribution. Average both interference terms. Retain both populations.</li></ul><h4>Alternative approach</h4><p>A density-matrix derivation is acceptable if the off-diagonal coherence and Bohr frequency are explicit.</p><h4>Common errors</h4><p>Squaring each energy component separately drops the beat. A diagonal observable cannot detect it, even for a perfectly coherent state.</p>"
 },
 "FRQ-03": {
  "page": 23,
  "why": "<p><b>(a)</b> Treat the atom alone as an open subsystem and the atom plus field as the larger energy-conserving system. Probability lost from the atomic excited subspace appears in correlated lower-atom and photon states of the closed larger system.</p><p><b>(b)</b> With <span class=\"fl-inline\">\\omega_0=E_0/\\hbar</span>, take the amplitude for <span class=\"fl-inline\">t\\ge0</span> to be</p><span class=\"fl-display\">C(t)=e^{-i\\omega_0t-t/(2\\tau)},\\quad |C(t)|^2=e^{-t/\\tau}.</span><p>The modulus decreases, so this component alone cannot be a stationary state of the full Hamiltonian.</p><p><b>(c)</b> Set <span class=\"fl-inline\">\\delta=\\omega-\\omega_0</span> and <span class=\"fl-inline\">\\gamma=1/(2\\tau)</span>. Transform the causal amplitude, measuring the frequency from a fixed lower level.</p><span class=\"fl-display\">\\tilde C=\\int_0^\\infty e^{-(\\gamma-i\\delta)t}dt=\\frac1{\\gamma-i\\delta}.</span><span class=\"fl-display\">|\\tilde C|^2=\\frac1{\\gamma^2+\\delta^2}.</span><p>Half height occurs at <span class=\"fl-inline\">\\delta=\\pm\\gamma</span>. The full angular width is <span class=\"fl-inline\">1/\\tau</span>, the ordinary frequency width <span class=\"fl-inline\">1/(2\\pi\\tau)</span> and the energy width <span class=\"fl-inline\">\\hbar/\\tau</span>.</p><p><b>(d)</b> As <span class=\"fl-inline\">\\tau\\to\\infty</span> the normalized natural line tends to a delta function. Collisions can interrupt the phase of one emitter, shortening its coherence time. An ensemble with different resonance frequencies, for example from different velocities, can also give a broad line even for long-lived emitters.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Include atom and field in the closed system. Identify the open excited sector. Account for probability transferred to emission channels.</li><li><b>Part (b), 3 points.</b> Specify the carrier phase. Use the half rate in the amplitude. Check the population lifetime.</li><li><b>Part (c), 3 points.</b> Evaluate the one-sided transform. Find both half-height points. Convert the full width to energy.</li><li><b>Part (d), 3 points.</b> Take the infinite-lifetime limit. Explain collisional dephasing. Identify the ensemble spread.</li></ul><h4>Alternative approach</h4><p>A one-sided Fourier transform or pole-of-the-propagator argument is acceptable with a stated width convention.</p><h4>Common errors</h4><p>Using <span class=\"fl-inline\">e^{-t/\\tau}</span> for the amplitude doubles the decay rate of the population. Read the full width from both sides of the intensity peak.</p>"
 },
 "FRQ-04": {
  "page": 24,
  "why": "<p><b>(a)</b> Use the same initial state <span class=\"fl-inline\">|i\\rangle</span>, final test <span class=\"fl-inline\">|f\\rangle</span> and elapsed time in both laboratories. Their generators are <span class=\"fl-inline\">H</span> and <span class=\"fl-inline\">H'=H+AI</span>, where the real constant <span class=\"fl-inline\">A</span> shifts every energy equally.</p><p><b>(b)</b> As <span class=\"fl-inline\">[H,I]=0</span>, the two terms exponentiate separately.</p><span class=\"fl-display\">U=e^{-iHt/\\hbar},\\qquad U'=e^{-iAt/\\hbar}U.</span><p><b>(c)</b> A factor of unit modulus cancels in the square of any transition amplitude, and the offset cancels in any energy difference.</p><span class=\"fl-display\">|\\langle f|U'|i\\rangle|^2=|\\langle f|U|i\\rangle|^2.</span><span class=\"fl-display\">E'_m-E'_n=E_m+A-E_n-A=E_m-E_n.</span><p><b>(d)</b> If arm 1 alone acquires the offset for time <span class=\"fl-inline\">T</span>, its phase relative to arm 2 changes by <span class=\"fl-inline\">-AT/\\hbar</span>. For a balanced recombiner and initial difference <span class=\"fl-inline\">\\phi</span>, one output has probability</p><span class=\"fl-display\">P_+=\\tfrac12[1+\\cos(\\phi-AT/\\hbar)].</span><p>This operation acts on the projector onto arm 1, so the relative phase can shift the fringes.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify identical preparations. Compare the same test. Define the common shift.</li><li><b>Part (b), 3 points.</b> Write the original propagator. Establish commutation. Factor the shifted propagator.</li><li><b>Part (c), 3 points.</b> Apply the factor to an arbitrary amplitude. Cancel it in the probability. Subtract the shifted energies.</li><li><b>Part (d), 3 points.</b> Restrict the offset to one arm. Find the signed phase difference. Show its effect on an output.</li></ul><h4>Alternative approach</h4><p>Operator-factorization or path-amplitude reasoning is acceptable if universal and arm-dependent offsets are separated.</p><h4>Common errors</h4><p>An arm-dependent potential changes the experiment. Changing where both laboratories put zero energy cannot shift a fringe.</p>"
 },
 "FRQ-05": {
  "page": 25,
  "why": "<p><b>(a)</b> For the positive-energy branch use <span class=\"fl-inline\">P^\\mu=(E/c,\\mathbf p)</span> and <span class=\"fl-inline\">X^\\mu=(ct,\\mathbf r)</span> with metric <span class=\"fl-inline\">(+---)</span>. The phase <span class=\"fl-inline\">-P_\\mu X^\\mu/\\hbar</span> reduces at rest to <span class=\"fl-inline\">-Mc^2t'/\\hbar</span>.</p><p><b>(b)</b> Let the particle move with velocity <span class=\"fl-inline\">\\mathbf v</span> in the lab. Substitute <span class=\"fl-inline\">t'=\\gamma(t-\\mathbf v\\cdot\\mathbf r/c^2)</span>.</p><span class=\"fl-display\">\\begin{aligned}-Mc^2t'&amp;=\\gamma M\\mathbf v\\cdot\\mathbf r-\\gamma Mc^2t\\\\&amp;=\\mathbf p\\cdot\\mathbf r-Et.\\end{aligned}</span><p>Division by <span class=\"fl-inline\">\\hbar</span> gives the required scalar phase.</p><p><b>(c)</b> The plane wave <span class=\"fl-inline\">N e^{i(\\mathbf k\\cdot\\mathbf r-\\omega t)}</span> has constant density <span class=\"fl-inline\">|N|^2</span>. Matching coefficients gives</p><span class=\"fl-display\">\\mathbf p=\\hbar\\mathbf k,\\quad E=\\hbar\\omega,\\quad\\lambda=\\frac{h}{|\\mathbf p|}.</span><p><b>(d)</b> A boost maps a definite four-momentum to a single four-momentum. Localization needs a range of momenta whose spatial phases reinforce near the chosen center and cancel farther away. Reversing <span class=\"fl-inline\">\\mathbf p</span> merely reverses the spatial phase gradient.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define both four-vectors. Specify the invariant and metric. Write the rest phase.</li><li><b>Part (b), 3 points.</b> Transform the rest time. Identify the two boosted coefficients. Obtain the phase with consistent signs.</li><li><b>Part (c), 3 points.</b> Read off energy and momentum. Convert the wave number to wavelength. Compute the uniform density.</li><li><b>Part (d), 3 points.</b> Describe a boost of one mode. Require a momentum spread. Explain how interference localizes the packet.</li></ul><h4>Alternative approach</h4><p>Either covariant four-vector notation or an explicit Lorentz transformation is acceptable with the metric convention declared.</p><h4>Common errors</h4><p>Boosting a rest phase requires transforming the time coordinate too. Treating <span class=\"fl-inline\">t'</span> as lab time loses the entire spatial phase.</p>"
 },
 "FRQ-06": {
  "page": 26,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">E(p)=\\sqrt{p^2c^2+M^2c^4}</span> for a packet peaked at <span class=\"fl-inline\">p_0</span>. Take its momentum width small enough that <span class=\"fl-inline\">E'(p)</span> varies little across the occupied band.</p><p><b>(b)</b> With <span class=\"fl-inline\">q=p-p_0</span> and <span class=\"fl-inline\">E_0=E(p_0)</span>, the numerator of the phase is</p><span class=\"fl-display\">px-Et\\simeq p_0x-E_0t+q(x-E'_0t).</span><p>After extracting the carrier, the integral over <span class=\"fl-inline\">q</span> depends on <span class=\"fl-inline\">x-E'_0t</span> alone. Thus the envelope travels at <span class=\"fl-inline\">v_g=E'_0</span> to this order.</p><p><b>(c)</b> Differentiate <span class=\"fl-inline\">E^2</span> and insert <span class=\"fl-inline\">p_0=\\gamma Mv</span>, <span class=\"fl-inline\">E_0=\\gamma Mc^2</span>.</p><span class=\"fl-display\">2E_0 E'_0=2p_0c^2,\\quad v_g=\\frac{p_0c^2}{E_0}=v.</span><p>At <span class=\"fl-inline\">|p_0|\\ll Mc</span> this is approximately <span class=\"fl-inline\">p_0/M</span>. At high momentum its magnitude tends to <span class=\"fl-inline\">c</span> from below for <span class=\"fl-inline\">M&gt;0</span>.</p><p><b>(d)</b> For <span class=\"fl-inline\">p_0\\ne0</span>, a carrier crest moves at <span class=\"fl-inline\">v_{\\rm ph}=E_0/p_0=c^2/v_g</span>. A crest can exceed <span class=\"fl-inline\">c</span> without transporting a new signal. The first-order packet approximation describes the peak, while a causal relativistic disturbance cannot send a front outside the light cone.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use positive energy. Specify the central momentum. State a narrow-band condition.</li><li><b>Part (b), 3 points.</b> Expand about the central momentum. Separate the carrier. Read the envelope velocity.</li><li><b>Part (c), 3 points.</b> Differentiate the mass shell. Recover the signed velocity. Check both momentum limits.</li><li><b>Part (d), 3 points.</b> Find the phase velocity. Distinguish crest motion from a signal. State the causal limit.</li></ul><h4>Alternative approach</h4><p>A stationary-phase or narrow-envelope derivation is acceptable if it obtains <i>dE/dp</i>.</p><h4>Common errors</h4><p>The ratio <span class=\"fl-inline\">E/p</span> is the slope of a ray from the origin. The packet speed uses the tangent to the dispersion curve.</p>"
 },
 "FRQ-07": {
  "page": 27,
  "why": "<p><b>(a)</b> For a free nonrelativistic particle, choose a Gaussian with no initial position-momentum correlation.</p><span class=\"fl-display\">a(p)\\propto e^{-\\sigma_0^2(p-p_0)^2/\\hbar^2}e^{-ipx_0/\\hbar}.</span><p>Squaring gives <span class=\"fl-inline\">\\Delta p=\\hbar/(2\\sigma_0)</span>, so <span class=\"fl-inline\">\\Delta x\\,\\Delta p=\\hbar/2</span>.</p><p><b>(b)</b> With <span class=\"fl-inline\">q=p-p_0</span>, the expansion <span class=\"fl-inline\">E=E_0+p_0q/M+q^2/(2M)</span> is exact. Put <span class=\"fl-inline\">u=x-x_0-p_0t/M</span> and <span class=\"fl-inline\">s=\\hbar t/(2M\\sigma_0^2)</span>. Apart from the carrier the Fourier integral gives</p><span class=\"fl-display\">\\int dq\\,e^{-\\sigma_0^2(1+is)q^2/\\hbar^2+iqu/\\hbar}</span><span class=\"fl-display\">\\propto\\frac{1}{\\sqrt{1+is}}\\exp\\!\\left[\\frac{-u^2}{4\\sigma_0^2(1+is)}\\right].</span><p><b>(c)</b> Since <span class=\"fl-inline\">\\operatorname{Re}(1+is)^{-1}=1/(1+s^2)</span>, squaring produces a probability Gaussian centered at <span class=\"fl-inline\">x_0+p_0t/M</span> with</p><span class=\"fl-display\">\\sigma_x^2(t)=\\sigma_0^2+\\left(\\frac{\\hbar t}{2M\\sigma_0}\\right)^2.</span><p>The prefactor keeps the area fixed. Momentum weights do not change.</p><p><b>(d)</b> Doubling <span class=\"fl-inline\">M</span> quarters the added variance at fixed time and initial width. For exactly linear dispersion over the occupied band, the quadratic phase is absent. Every component then translates the envelope at the same velocity.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Center the momentum Gaussian. Set the initial position by its phase. Obtain the minimum momentum spread.</li><li><b>Part (b), 3 points.</b> Expand through second order. Form the moving coordinate. Evaluate the Gaussian with its complex width.</li><li><b>Part (c), 3 points.</b> Take the modulus squared. Extract the variance. Separate center drift from spreading.</li><li><b>Part (d), 3 points.</b> Give the mass dependence. Suppress the curvature term. Predict rigid translation.</li></ul><h4>Alternative approach</h4><p>Fourier integration or covariance evolution is acceptable if the initial-width convention is stated.</p><h4>Common errors</h4><p>Use the standard deviation of the probability density when specifying <span class=\"fl-inline\">\\sigma_0</span>. The exponent in the amplitude has half the corresponding coefficient.</p>"
 },
 "FRQ-08": {
  "page": 28,
  "why": "<p><b>(a)</b> During the pulse <span class=\"fl-inline\">H=H_0+V_0I</span>. The extra term has <span class=\"fl-inline\">[H_0,V_0I]=0</span> and <span class=\"fl-inline\">\\nabla V_0=0</span> everywhere accessible to the particle.</p><p><b>(b)</b> Put <span class=\"fl-inline\">|\\psi(t)\\rangle=e^{-iV_0t/\\hbar}|\\chi(t)\\rangle</span>. Substituting into the Schrödinger equation cancels the term <span class=\"fl-inline\">V_0|\\chi\\rangle</span> from both sides, leaving evolution under <span class=\"fl-inline\">H_0</span> alone for <span class=\"fl-inline\">\\chi</span>.</p><span class=\"fl-display\">U(T)=e^{-iV_0T/\\hbar}U_0(T).</span><p><b>(c)</b> The extra force is <span class=\"fl-inline\">-\\nabla V_0=0</span>. With <span class=\"fl-inline\">\\theta=V_0T/\\hbar</span>, the final amplitudes are <span class=\"fl-inline\">c'_j=e^{-i\\theta}c_j</span> relative to the unpulsed evolution. Thus <span class=\"fl-inline\">|c'_j|^2=|c_j|^2</span> and <span class=\"fl-inline\">c_i'^*c'_j=c_i^*c_j</span>.</p><p><b>(d)</b> For an ideal pulse confined to one separated arm, only that arm picks up the factor. Subtracting its phase from the reference arm gives an extra <span class=\"fl-inline\">+\\theta</span>. The reverse order gives <span class=\"fl-inline\">-\\theta</span>. For equal incident amplitudes the initially bright output becomes</p><span class=\"fl-display\">P=\\left|\\frac{1+e^{-i\\theta}}2\\right|^2=\\cos^2(\\theta/2).</span>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the identity term. Show commutation. Evaluate the gradient.</li><li><b>Part (b), 3 points.</b> Isolate the pulse phase. Obtain the unperturbed equation. Evaluate the factor at switch-off.</li><li><b>Part (c), 3 points.</b> Compute the added force. Check populations. Check coherence between components.</li><li><b>Part (d), 3 points.</b> Identify the pulsed arm. Specify the subtraction order. Relate the shift to fringes.</li></ul><h4>Alternative approach</h4><p>Evolution-operator or action-phase reasoning is acceptable if the zero force and one-arm phase are both addressed.</p><h4>Common errors</h4><p>A zero gradient rules out a local force in the uniform region. Two paths can still accumulate different phases if their potentials differ.</p>"
 },
 "FRQ-09": {
  "page": 29,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">E&gt;\\max(V_1,V_2)</span>, put the boundary at zero and omit the common time factor <span class=\"fl-inline\">e^{-iEt/\\hbar}</span>. For incidence from the left use</p><span class=\"fl-display\">\\psi_1=e^{ik_1x}+r e^{-ik_1x},\\quad\\psi_2=t e^{ik_2x}.</span><p><b>(b)</b> Conservation of total energy fixes both positive wave numbers. Continuity of the wave and its derivative then gives</p><span class=\"fl-display\">k_j=\\sqrt{2M(E-V_j)}/\\hbar.</span><span class=\"fl-display\">1+r=t,\\qquad k_1(1-r)=k_2t.</span><p><b>(c)</b> Substitute <span class=\"fl-inline\">t=1+r</span> into the derivative condition and divide by <span class=\"fl-inline\">k_1+k_2</span>.</p><span class=\"fl-display\">r=\\frac{k_1-k_2}{k_1+k_2},\\qquad t=\\frac{2k_1}{k_1+k_2}.</span><p>The current of a traveling term is <span class=\"fl-inline\">\\hbar k|A|^2/M</span> with signed <span class=\"fl-inline\">k</span>. Hence</p><span class=\"fl-display\">R=|r|^2,\\quad T=\\frac{k_2}{k_1}|t|^2=\\frac{4k_1k_2}{(k_1+k_2)^2}.</span><p>The numerators sum to <span class=\"fl-inline\">(k_1+k_2)^2</span>. Below the upper step, a decaying tail alone carries zero outgoing current.</p><p><b>(d)</b> A moving interface gives a time-dependent potential. Its actuator can exchange energy with the wave. A reflected frequency can shift, and a periodic drive can create sidebands, so imposing the same lab frequency on every outgoing wave is unjustified.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Choose the incident and reflected directions. Exclude incidence from the right. Use one temporal frequency.</li><li><b>Part (b), 3 points.</b> Use each local kinetic energy. Match the wave. Match the derivative including the reflection sign.</li><li><b>Part (c), 3 points.</b> Solve for both amplitudes. Include the velocity ratio. Verify unit total flux.</li><li><b>Part (d), 3 points.</b> Identify explicit time dependence. Account for external work. Describe the frequency change.</li></ul><h4>Alternative approach</h4><p>Direct boundary matching or transfer-matrix algebra is acceptable if probability flux is used.</p><h4>Common errors</h4><p>The same total energy applies on both sides. The kinetic energy and current per unit density can differ.</p>"
 },
 "FRQ-10": {
  "page": 30,
  "why": "<p><b>(a)</b> For <span class=\"fl-inline\">0&lt;E&lt;V_0</span> define <span class=\"fl-inline\">k=\\sqrt{2ME}/\\hbar</span> and <span class=\"fl-inline\">\\kappa=\\sqrt{2M(V_0-E)}/\\hbar</span>. Suppressing <span class=\"fl-inline\">e^{-iEt/\\hbar}</span>, take</p><span class=\"fl-display\">\\begin{aligned}\\psi_{\\rm I}&amp;=e^{ikx}+r e^{-ikx},\\\\\\psi_{\\rm II}&amp;=A e^{\\kappa x}+B e^{-\\kappa x},\\\\\\psi_{\\rm III}&amp;=t e^{ikx}.\\end{aligned}</span><p><b>(b)</b> Write <span class=\"fl-inline\">u=\\kappa a</span> and <span class=\"fl-inline\">D=t e^{ika}</span>. Match <span class=\"fl-inline\">\\psi</span> and <span class=\"fl-inline\">\\psi'</span> in that order at each boundary.</p><span class=\"fl-display\">\\begin{aligned}1+r&amp;=A+B,\\\\ik(1-r)&amp;=\\kappa(A-B),\\\\D&amp;=Ae^u+Be^{-u},\\\\ikD&amp;=\\kappa(Ae^u-Be^{-u}).\\end{aligned}</span><p><b>(c)</b> The last two equations give <span class=\"fl-inline\">Ae^u=D(1+ik/\\kappa)/2</span> and <span class=\"fl-inline\">Be^{-u}=D(1-ik/\\kappa)/2</span>. Substitute into the first two and eliminate <span class=\"fl-inline\">r</span> to obtain</p><span class=\"fl-display\">D^{-1}=\\cosh u+i\\frac{\\kappa^2-k^2}{2k\\kappa}\\sinh u.</span><p>The exterior speeds agree, so <span class=\"fl-inline\">T=|D|^2</span>. Use <span class=\"fl-inline\">\\cosh^2u=1+\\sinh^2u</span> and then <span class=\"fl-inline\">\\sinh u\\simeq e^u/2</span> for <span class=\"fl-inline\">u\\gg1</span>.</p><span class=\"fl-display\">T=\\left[1+\\frac{V_0^2\\sinh^2u}{4E(V_0-E)}\\right]^{-1}</span><span class=\"fl-display\">\\simeq\\frac{16E(V_0-E)}{V_0^2}e^{-2u}.</span><p><b>(d)</b> At fixed height, <span class=\"fl-inline\">a\\to0</span> gives <span class=\"fl-inline\">t\\to1</span>, <span class=\"fl-inline\">r\\to0</span> and full transmission. As <span class=\"fl-inline\">a\\to\\infty</span>, <span class=\"fl-inline\">t</span> and <span class=\"fl-inline\">A</span> vanish. The reflected flux equals the incident flux, but a nonzero decaying term <span class=\"fl-inline\">B e^{-\\kappa x}</span> survives near the entrance.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the two wave numbers. Give both exterior waves with the correct boundary condition. Retain both interior exponentials.</li><li><b>Part (b), 3 points.</b> Match at zero. Match at <span class=\"fl-inline\">a</span>. Use the derivative signs and factors.</li><li><b>Part (c), 3 points.</b> Eliminate the interior amplitudes. Find the exact flux transmission. Recover the thick-barrier prefactor and exponent.</li><li><b>Part (d), 3 points.</b> Check the thin limit. Check thick-limit fluxes. Identify the residual boundary tail.</li></ul><h4>Alternative approach</h4><p>A transfer matrix or four-equation boundary solution is acceptable if it reproduces the exact coefficient and limits.</p><h4>Common errors</h4><p>Discarding the growing exponential before applying the second boundary conditions loses the phase relation that allows transmission.</p>"
 },
 "FRQ-11": {
  "page": 31,
  "why": "<p><b>(a)</b> For an effective radial potential the turning points solve <span class=\"fl-inline\">V(r_j)=E</span>. The alpha has fixed energy <span class=\"fl-inline\">E</span> and encounters the barrier at rate <span class=\"fl-inline\">\\nu</span>. Use unit preformation probability for this estimate.</p><p><b>(b)</b> In the forbidden region <span class=\"fl-inline\">p_r^2=2M_\\alpha(E-V)&lt;0</span>. Integrating <span class=\"fl-inline\">|p_r|/\\hbar</span> gives the WKB amplitude exponent</p><span class=\"fl-display\">G=\\frac1\\hbar\\int_{r_1}^{r_2}\\sqrt{2M_\\alpha[V(r)-E]}\\,dr.</span><p>For a Coulomb exterior <span class=\"fl-inline\">V=K/r</span>, the outer turning point is <span class=\"fl-inline\">r_2=K/E</span>. Each encounter transmits an amplitude of order <span class=\"fl-inline\">e^{-G}</span> and a probability of order <span class=\"fl-inline\">e^{-2G}</span>.</p><p><b>(c)</b> For <span class=\"fl-inline\">\\nu=10^{21}\\,\\mathrm{s}^{-1}</span> and penetration probability <span class=\"fl-inline\">10^{-38}</span>,</p><span class=\"fl-display\">\\Gamma\\simeq\\nu e^{-2G}=10^{-17}\\,\\mathrm{s}^{-1}.</span><span class=\"fl-display\">\\tau=\\Gamma^{-1}=10^{17}\\,\\mathrm{s}\\simeq3.2\\times10^9\\,\\mathrm{yr}.</span><p><b>(d)</b> Raising <span class=\"fl-inline\">E</span> shrinks <span class=\"fl-inline\">r_2</span> and reduces the integrand. With <span class=\"fl-inline\">\\nu</span> fixed, <span class=\"fl-inline\">\\tau'/\\tau=e^{2(G'-G)}</span>. A decrease of <span class=\"fl-inline\">G</span> by <span class=\"fl-inline\">\\tfrac12\\ln10</span> cuts the lifetime by a factor of ten.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> State the turning-point condition. Identify conserved energy. Interpret the encounter rate.</li><li><b>Part (b), 3 points.</b> Determine the forbidden momentum magnitude. Integrate over the forbidden interval. Square the penetration amplitude.</li><li><b>Part (c), 3 points.</b> Multiply attempts by escape probability. Invert the rate. Convert to years.</li><li><b>Part (d), 3 points.</b> Track the outer turning point. Explain why the action decreases. Quantify the exponential sensitivity.</li></ul><h4>Alternative approach</h4><p>A Gamow-factor or general WKB derivation is acceptable if the turning points and factor of two are explicit.</p><h4>Common errors</h4><p>The attempt frequency is a rate of encounters. Counting it as the escape rate would omit the very small penetration probability.</p>"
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
  "why": "<p><b>(a)</b> Neglect changes in the longitudinal speed and the displacement in <span class=\"fl-inline\">y</span> during passage. A ray takes <span class=\"fl-inline\">\\Delta t=w/v</span> to cross the strip.</p><p><b>(b)</b> A ray at height <span class=\"fl-inline\">y</span> acquires the extra phase <span class=\"fl-inline\">-\\int V(y)\\,dt/\\hbar</span>. Its spatial slope is the extra transverse wave number.</p><span class=\"fl-display\">\\delta\\phi=-\\frac{V(y)w}{\\hbar v},\\quad\\delta k_y=-\\frac{wV'(y)}{\\hbar v}.</span><p><b>(c)</b> For <span class=\"fl-inline\">|\\delta k_y|\\ll p/\\hbar</span>, the tilt equals the ratio of the transverse increment to the longitudinal wave number.</p><span class=\"fl-display\">\\delta\\theta\\simeq\\frac{\\hbar\\delta k_y}{p}=-\\frac{wV'(y)}{pv}.</span><p>Thus <span class=\"fl-inline\">p\\delta\\theta=-V'(y)\\Delta t=F_y\\Delta t</span>, the impulse estimate.</p><p><b>(d)</b> A subwavelength longitudinal thickness can invalidate the slowly varying propagation approximation at the interfaces. Fine transverse features can also diffract into a wide range of angles. Check reflection and diffraction by wave matching. A short transit alone does not imply a large deflection.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the longitudinal width. Hold the speed fixed. Compute the transit time.</li><li><b>Part (b), 3 points.</b> Integrate the potential in time. Preserve the phase sign. Differentiate across the beam.</li><li><b>Part (c), 3 points.</b> Use the small-angle limit. Convert phase slope to momentum. Recover the transverse impulse.</li><li><b>Part (d), 3 points.</b> Compare spatial scales with wavelength. Identify a possible failure of the ray model. Specify a wave calculation.</li></ul><h4>Alternative approach</h4><p>A momentum-impulse derivation is acceptable if it is explicitly matched to the phase-gradient result.</p><h4>Common errors</h4><p>The derivative of phase is a wave number. Differentiating the wave number a second time would predict zero tilt for a constant transverse force.</p>"
 },
 "FRQ-15": {
  "page": 36,
  "why": "<p><b>(a)</b> After separation take <span class=\"fl-inline\">P_R</span> and <span class=\"fl-inline\">P_T</span> as projectors onto the two disjoint detection regions. They are orthogonal and exhaust the outgoing packet. For <span class=\"fl-inline\">j=R,T</span>,</p><span class=\"fl-display\">p_j=\\langle P_j\\rangle,\\quad|\\psi_j\\rangle=P_j|\\psi\\rangle/\\sqrt{p_j}.</span><p>For <span class=\"fl-inline\">p_j&gt;0</span>, a subsequent test <span class=\"fl-inline\">Q</span> succeeds with conditional probability <span class=\"fl-inline\">\\langle\\psi_j|Q|\\psi_j\\rangle</span>.</p><p><b>(b)</b> The position operator is diagonal in these regions, so <span class=\"fl-inline\">P_R xP_T=0</span>. Inserting their sum gives</p><span class=\"fl-display\">x_j=\\frac{\\langle P_j xP_j\\rangle}{p_j},\\quad\\langle x\\rangle=p_Rx_R+p_Tx_T.</span><p><b>(c)</b> Equal narrow packets at <span class=\"fl-inline\">\\pm L</span> give zero mean even with negligible density near the origin. Ehrenfest gives <span class=\"fl-inline\">M\\,d^2\\langle x\\rangle/dt^2=\\langle F(x)\\rangle</span>, which need not equal <span class=\"fl-inline\">F(\\langle x\\rangle)</span> for a nonlinear force.</p><p><b>(d)</b> Couple the branches to normalized records in <span class=\"fl-inline\">\\alpha|R,e_R\\rangle+\\beta|T,e_T\\rangle</span>. Tracing out the records leaves the cross term</p><span class=\"fl-display\">\\rho_{RT}=\\alpha\\beta^*\\langle e_T|e_R\\rangle.</span><p>Orthogonal records remove interference from a branch-only recombination experiment. Small overlap reduces contrast.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the disjoint projectors. Calculate the branch weights. Normalize the conditional prediction.</li><li><b>Part (b), 3 points.</b> Define the branch means. Eliminate cross terms. Weight the two means.</li><li><b>Part (c), 3 points.</b> Give a separated example. Locate its mean. State the exact average-force equation.</li><li><b>Part (d), 3 points.</b> Correlate a record with each branch. Derive the overlap multiplier. State the zero-interference condition.</li></ul><h4>Alternative approach</h4><p>Conditional-state or density-matrix language is acceptable if the empty-region mean and coherence factor are explained.</p><h4>Common errors</h4><p>The mean position is an ensemble statistic. It need not coincide with either packet peak or even lie in a populated region.</p>"
 },
 "FRQ-16": {
  "page": 37,
  "why": "<p><b>(a)</b> In the ordered <span class=\"fl-inline\">z</span> basis the initial spinor and its component energies are</p><span class=\"fl-display\">|{+x}\\rangle=\\frac1{\\sqrt2}\\binom11,\\qquad E_\\pm=\\mp\\mu B.</span><p><b>(b)</b> Let <span class=\"fl-inline\">a=\\mu B/\\hbar&gt;0</span>. Multiply each component by its energy phase. In the convention where the lower component carries the azimuth relative to the upper,</p><span class=\"fl-display\">\\psi(t)=\\frac1{\\sqrt2}\\binom{e^{iat}}{e^{-iat}},\\quad\\frac{C_-}{C_+}=e^{-2iat}.</span><p>Therefore <span class=\"fl-inline\">\\phi=-2at</span> modulo <span class=\"fl-inline\">2\\pi</span>.</p><p><b>(c)</b> The equatorial spin has components <span class=\"fl-inline\">(\\cos\\phi,\\sin\\phi,0)</span>. The probability of the positive outcome on axis <span class=\"fl-inline\">j</span> is <span class=\"fl-inline\">(1+n_j)/2</span>, giving</p><span class=\"fl-display\">P(+x)=\\cos^2(at),\\quad P(\\pm y)=\\frac{1\\mp\\sin(2at)}2.</span><p>At <span class=\"fl-inline\">t=\\pi/(4a)</span> only <span class=\"fl-inline\">-y</span> clicks.</p><p><b>(d)</b> Reversing <span class=\"fl-inline\">B</span> sends <span class=\"fl-inline\">a</span> to <span class=\"fl-inline\">-a</span>. The even <span class=\"fl-inline\">x</span> probability is unchanged, the odd sine exchanges the <span class=\"fl-inline\">y</span> probabilities, and the two <span class=\"fl-inline\">z</span> populations stay equal.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the energy basis. Normalize the equal-phase state. Assign both energies.</li><li><b>Part (b), 3 points.</b> Evolve both components. Form the lower-to-upper ratio. Extract the signed azimuth.</li><li><b>Part (c), 3 points.</b> Obtain the return probability. Give both signed transverse signals. Identify the first quarter turn.</li><li><b>Part (d), 3 points.</b> Reverse the azimuth. Identify the even signal. Exchange the two <span class=\"fl-inline\">y</span> outcomes.</li></ul><h4>Alternative approach</h4><p>State-vector, Pauli-operator, or Bloch-vector propagation is acceptable with the signed convention stated.</p><h4>Common errors</h4><p>Reversing the order of the component ratio reverses the inferred azimuth. Check the sign at the first quarter period.</p>"
 },
 "FRQ-17": {
  "page": 38,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">H=-\\mu B\\sigma_z</span> put <span class=\"fl-inline\">a=\\mu B/\\hbar</span>. The <span class=\"fl-inline\">+z</span> and <span class=\"fl-inline\">-z</span> paths each contribute one factor of <span class=\"fl-inline\">1/\\sqrt2</span> at preparation and another at the <span class=\"fl-inline\">+x</span> analyzer. No record distinguishes them.</p><p><b>(b)</b> For the <span class=\"fl-inline\">-x</span> test the second route changes sign. Adding the two amplitudes for each output gives</p><span class=\"fl-display\">A_{\\pm x}=\\tfrac12(e^{iat}\\pm e^{-iat}).</span><span class=\"fl-display\">P(+x)=\\cos^2(at),\\quad P(-x)=\\sin^2(at).</span><p><b>(c)</b> In the usual lower-to-upper spinor convention <span class=\"fl-inline\">\\dot\\phi=-2a</span>. One full revolution takes <span class=\"fl-inline\">T=2\\pi/|\\dot\\phi|=\\pi/|a|</span> for nonzero field. Both probabilities recur after that time even though the spinor changes sign.</p><p><b>(d)</b> Let the record overlap <span class=\"fl-inline\">q=\\langle e_-|e_+\\rangle</span> multiply the <span class=\"fl-inline\">+z,-z</span> coherence. Tracing over the record gives</p><span class=\"fl-display\">P(+x)=\\tfrac12[1+\\operatorname{Re}(qe^{2iat})].</span><p>The two extrema are <span class=\"fl-inline\">(1\\pm|q|)/2</span>. Complete dephasing gives <span class=\"fl-inline\">1/2</span> at every time, and partial coherence gives visibility <span class=\"fl-inline\">|q|</span> for a phase scan.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify both intermediate modes. Include both projection factors. Explain coherent addition.</li><li><b>Part (b), 3 points.</b> Sum the phases with the analyzer signs. Square the return amplitude. Obtain the complementary probability.</li><li><b>Part (c), 3 points.</b> Give the signed angular rate. Compute the positive period. Explain recurrence despite the spinor sign.</li><li><b>Part (d), 3 points.</b> Apply the overlap to the interference term. Find the complete-dephasing limit. Relate partial coherence to contrast.</li></ul><h4>Alternative approach</h4><p>Amplitude-path or Bloch-projection reasoning is acceptable if dephasing is treated separately.</p><h4>Common errors</h4><p>The spinor phases advance at opposite rates. The return probability repeats at the frequency of their difference.</p>"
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
