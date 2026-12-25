Feynman.add('3-21', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 3,
  "why": "<p>The magnetic part of the action is <span class=\"fl-inline\">q\\int\\mathbf A\\cdot d\\mathbf s</span>. Divide by <span class=\"fl-inline\">\\hbar</span> to get a dimensionless angle, then take its complex phase. On a closed path the angle is <span class=\"fl-inline\">q\\Phi/\\hbar</span> for the oriented flux.</p><p>Reversing the traversal reverses the integral and conjugates the phase factor. The magnitude of the enclosed flux is unchanged.</p>",
  "other": {
   "A": "<p>Flux involves a surface integral of <span class=\"fl-inline\">\\mathbf B</span>. The path phase uses the line integral of <span class=\"fl-inline\">\\mathbf A</span> multiplied by charge.</p>",
   "C": "<p>A negative real exponent would attenuate the amplitude. The magnetic factor has unit magnitude.</p>",
   "D": "<p>The scalar potential enters the action through <span class=\"fl-inline\">-q\\int\\varphi\\,dt</span>, which integrates over time.</p>"
  }
 },
 "MCQ-02": {
  "answer": "C",
  "page": 3,
  "why": "<p>The mechanical momentum is <span class=\"fl-inline\">\\boldsymbol\\pi=-i\\hbar\\nabla-q\\mathbf A</span>. Contract it with itself in the specified operator order and divide by <span class=\"fl-inline\">2m</span> to get the kinetic energy.</p><p>Setting both potentials to zero gives</p><span class=\"fl-display\">i\\hbar\\partial_t\\psi=-\\frac{\\hbar^2}{2m}\\nabla^2\\psi.</span><p>The square is necessary for both the scalar character and the dimensions of kinetic energy.</p>",
  "other": {
   "A": "<p>This expression is a vector with velocity units, and the sign of the vector potential is reversed for a signed <span class=\"fl-inline\">q</span>.</p>",
   "B": "<p>Expansion requires terms linear in <span class=\"fl-inline\">\\mathbf A</span> as well as the positive coefficient <span class=\"fl-inline\">q^2/(2m)</span> of <span class=\"fl-inline\">|\\mathbf A|^2</span>.</p>",
   "D": "<p>A vector magnetic field cannot be added directly to a scalar kinetic energy.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 3,
  "why": "<p>Let <span class=\"fl-inline\">U=e^{iq\\chi/\\hbar}</span>. Differentiating <span class=\"fl-inline\">U\\psi</span> gives an additional term <span class=\"fl-inline\">q(\\nabla\\chi)U\\psi</span> in the canonical momentum. The shifted vector potential cancels it.</p><span class=\"fl-display\">(-i\\hbar\\nabla-q\\mathbf A')U\\psi=U(-i\\hbar\\nabla-q\\mathbf A)\\psi.</span><p>In the current the conjugate wavefunction contributes <span class=\"fl-inline\">U^*</span>, canceling the remaining phase. A time-dependent gauge also requires <span class=\"fl-inline\">\\varphi'=\\varphi-\\partial_t\\chi</span>.</p>",
  "other": {
   "B": "<p>A real exponential generally changes the normalized density and cannot supply the required phase gradient.</p>",
   "C": "<p>A vector gradient cannot be added to the scalar spatial wavefunction.</p>",
   "D": "<p>For a nonconstant gauge function this leaves the change in the mechanical momentum uncompensated.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>Two paths with common endpoints pick up the same added endpoint phase <span class=\"fl-inline\">q(\\chi_f-\\chi_i)/\\hbar</span> under a single-valued gauge change. Their phase difference is unchanged.</p><span class=\"fl-display\">\\Delta\\theta_{\\rm mag}=\\frac{q}{\\hbar}\\oint\\mathbf A\\cdot d\\mathbf l</span><span class=\"fl-display\">=\\frac{q\\Phi}{\\hbar}\\pmod{2\\pi}.</span><p>Different gauge descriptions predict the same fringe displacement. A real change of enclosed flux can shift the fringes even when neither path crosses the field region.</p>",
  "other": {
   "A": "<p>A smooth gradient can alter the vector potential at a point while leaving the fields unchanged.</p>",
   "C": "<p>The complete loop can enclose a magnetic field in a region excluded from both paths.</p>",
   "D": "<p>A nonzero gauge-dependent potential alone cannot determine a local force.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 4,
  "why": "<p>In one dimension write <span class=\"fl-inline\">p=-i\\hbar\\,d/dx</span>. The cross terms are <span class=\"fl-inline\">-q(pA+Ap)</span>. Acting on a test state gives</p><span class=\"fl-display\">(p-qA)^2\\psi=-\\hbar^2\\psi''+iq\\hbar A'\\psi</span><span class=\"fl-display\">{}+2iq\\hbar A\\psi'+q^2A^2\\psi.</span><p>Only the term with <span class=\"fl-inline\">p</span> to the left of <span class=\"fl-inline\">A</span> differentiates the potential. Treating both orders identically would miss that derivative.</p>",
  "other": {
   "A": "<p>The vector potential is a field variable. It supplies momentum when multiplied by the charge.</p>",
   "C": "<p>The difference of the two orders is <span class=\"fl-inline\">[p,A]\\psi=-i\\hbar A'\\psi</span>, generally nonzero.</p>",
   "D": "<p>The product of the two multiplication terms is <span class=\"fl-inline\">q^2A^2</span> and survives the ordered expansion.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 4,
  "why": "<p>For a region <span class=\"fl-inline\">\\Omega</span> with no internal sources or sinks, integrate the continuity equation and use the divergence theorem.</p><span class=\"fl-display\">\\frac{d}{dt}\\int_\\Omega\\rho\\,d^3r=-\\oint_{\\partial\\Omega}\\mathbf j\\cdot d\\mathbf S.</span><p>A detector absorbing every outward crossing with no inward flow records a probability per time equal to the outward flux. The accumulated detection probability equals the loss inside the region.</p>",
  "other": {
   "A": "<p>The time derivative of density is a scalar. A vector current must first be converted into its net outflow per volume.</p>",
   "B": "<p>A gauge-dependent dot product with the potential is not a local balance of probability.</p>",
   "D": "<p>These vector derivatives have incompatible dimensions. The required equation is scalar.</p>"
  }
 },
 "MCQ-07": {
  "answer": "C",
  "page": 4,
  "why": "<p>Form the real part of the mechanical momentum density divided by the mass.</p><span class=\"fl-display\">\\mathbf j=\\frac1m\\mathrm{Re}\\{\\psi^*(-i\\hbar\\nabla-q\\mathbf A)\\psi\\}.</span><p>Inserting <span class=\"fl-inline\">\\psi=\\sqrt\\rho\\,e^{i\\theta}</span> gives <span class=\"fl-inline\">\\mathbf j=\\rho(\\hbar\\nabla\\theta-q\\mathbf A)/m</span>. Under a gauge change the first term gains <span class=\"fl-inline\">q\\nabla\\chi</span> and the second loses exactly that amount.</p>",
  "other": {
   "A": "<p>The sum of the two derivative products gives the density gradient. Current requires their antisymmetric combination and the opposite sign on the potential term.</p>",
   "B": "<p>A traveling wave with <span class=\"fl-inline\">\\mathbf A=0</span> can still transport probability through its phase gradient.</p>",
   "D": "<p>This is scalar charge density, with no direction of flow.</p>"
  }
 },
 "MCQ-08": {
  "answer": "B",
  "page": 5,
  "why": "<p>Continuity fixes <span class=\"fl-inline\">\\nabla\\cdot\\mathbf j=0</span> for stationary density. On a field-free ring of circumference <span class=\"fl-inline\">L</span>, a wave <span class=\"fl-inline\">e^{ikx}/\\sqrt L</span> satisfies periodicity when <span class=\"fl-inline\">k=2\\pi n/L</span>.</p><span class=\"fl-display\">\\rho=1/L,\\qquad j=\\hbar k/(mL).</span><p>For <span class=\"fl-inline\">n\\ne0</span> probability enters and leaves each interval at equal, nonzero rates.</p>",
  "other": {
   "A": "<p>It is the excess of outgoing over incoming current that decreases probability in a region.</p>",
   "C": "<p>A running wave can have a uniform density and a varying spatial phase.</p>",
   "D": "<p>A probability current is real. Steady circulation can be detected through transport.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 5,
  "why": "<p>For a particle of signed charge <span class=\"fl-inline\">q</span>, multiply the probability continuity equation by <span class=\"fl-inline\">q</span>. The charge density is <span class=\"fl-inline\">q\\rho</span> and the corresponding charge current is <span class=\"fl-inline\">\\mathbf J=q\\mathbf j</span>.</p><p>For an electron <span class=\"fl-inline\">q=-e</span> and for an electron pair <span class=\"fl-inline\">q=-2e</span>. In a positive-carrier description a hole carries <span class=\"fl-inline\">+e</span> and a pair of holes <span class=\"fl-inline\">+2e</span>. Use the flow direction of the specified carriers consistently.</p>",
  "other": {
   "A": "<p>Dividing by charge gives the wrong units and fails for a neutral particle, which carries zero charge current.</p>",
   "B": "<p>Squaring the current loses its direction and its dependence on the sign of the charge.</p>",
   "C": "<p>Multiplying by mass gives mass transport for that particle, with units different from electric current.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 5,
  "why": "<p>The derivative of the minimally coupled Lagrangian with respect to velocity gives <span class=\"fl-inline\">\\mathbf p_{\\rm can}=m\\mathbf v+q\\mathbf A</span>. Solving for the mechanical momentum yields</p><span class=\"fl-display\">\\mathbf p_{\\rm mech}=m\\mathbf v=\\mathbf p_{\\rm can}-q\\mathbf A.</span><p>In coordinate space the canonical operator <span class=\"fl-inline\">-i\\hbar\\nabla</span> still generates ordinary translations of the wavefunction. The mechanical combination determines velocity.</p>",
  "other": {
   "B": "<p>The magnetic coupling in the Lagrangian has coefficient <span class=\"fl-inline\">q</span>, and subtracting it isolates the velocity term.</p>",
   "C": "<p>A neutral particle has perfectly ordinary mechanical momentum, which this proposed product would set to zero.</p>",
   "D": "<p>The two expressions coincide where <span class=\"fl-inline\">q\\mathbf A=0</span> but generally differ in a chosen gauge.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 6,
  "why": "<p>In the stated gauge, take the phase gradient to be continuous during a very short pulse. The change in <span class=\"fl-inline\">\\boldsymbol\\pi=\\mathbf p_{\\rm can}-q\\mathbf A</span> is then <span class=\"fl-inline\">-q\\Delta\\mathbf A</span>.</p><p>For a spatially uniform pulse with negligible scalar-potential gradient, the electric impulse agrees.</p><span class=\"fl-display\">q\\int\\mathbf E\\,dt=-q\\int\\partial_t\\mathbf A\\,dt=-q\\Delta\\mathbf A.</span><p>A pure gauge change would transform the wavefunction phase as well and supply no physical impulse.</p>",
  "other": {
   "A": "<p>A time-dependent vector potential in this gauge produces an electric field. That field supplies an impulse even if the magnetic field vanishes.</p>",
   "B": "<p>The density is an absolute square. Reversing a current can leave the density unchanged.</p>",
   "C": "<p>The pulse changes velocity through its electric force. No change in particle mass is required.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 6,
  "why": "<p>Write <span class=\"fl-inline\">\\pi_i=p_i-qA_i</span>. The canonical components commute and the potential components multiply, so only the cross commutators survive.</p><span class=\"fl-display\">[\\pi_x,\\pi_y]=i\\hbar q(\\partial_x A_y-\\partial_y A_x)</span><span class=\"fl-display\">=i\\hbar q B_z.</span><p>For uniform nonzero <span class=\"fl-inline\">B_z</span> these two transverse operators can be rescaled into a conjugate pair. Their squared sum in the kinetic energy has oscillator form, giving quantized cyclotron energy.</p>",
  "other": {
   "A": "<p>Ordinary mixed derivatives still commute on smooth test functions. The new terms arise from differentiating the potential.</p>",
   "C": "<p>The commutator survives with a fixed scalar mass and depends on field and charge.</p>",
   "D": "<p>Normalization fixes total probability and imposes no equality between velocity components.</p>"
  }
 },
 "MCQ-13": {
  "answer": "C",
  "page": 6,
  "why": "<p>Prepare the same normalized single-particle state <span class=\"fl-inline\">N</span> times. The expected count in a small detector cell is approximately <span class=\"fl-inline\">N|\\psi(\\mathbf r)|^2\\Delta V</span> if the density is nearly constant across the cell.</p><p>A two-lobe pattern emerges as the cell frequencies stabilize over many trials. Each trial gives one localized detection. A lobe carrying probability <span class=\"fl-inline\">p</span> has count fluctuations of order <span class=\"fl-inline\">\\sqrt{Np(1-p)}</span> for independent trials.</p>",
  "other": {
   "A": "<p>The same particle can be detected as a whole in either lobe. The weights specify the relative frequencies.</p>",
   "B": "<p>The density is a squared magnitude and discards a common phase. An amplitude is complex and transforms under rephasing.</p>",
   "D": "<p>A single-particle experiment gives one event or none in a specified cell. The probability is the expected cell occupancy, not an integer count in one run.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 7,
  "why": "<p>In a condensate model the complex order parameter <span class=\"fl-inline\">\\sqrt{\\rho_s}e^{i\\theta}</span> summarizes the coherent carriers. Its squared magnitude can be normalized to a pair density. The combination <span class=\"fl-inline\">\\hbar\\nabla\\theta-q\\mathbf A</span> determines the flow.</p><p>A common constant phase shift cannot change a junction current. The gauge-invariant phase difference across the barrier, including its vector-potential integral, can.</p>",
  "other": {
   "A": "<p>A one-electron probability density integrates to one. A condensate field describes a collective state.</p>",
   "B": "<p>Two samples with the same density profile can have different phase gradients and different currents.</p>",
   "C": "<p>The exact interacting state generally requires all electron coordinates and spins. The order parameter contains only selected collective information.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 7,
  "why": "<p>Two electrons contribute <span class=\"fl-inline\">q_{\\rm pair}=(-e)+(-e)=-2e</span>. The conventional spin singlet has integer total spin, and overlapping pairs can share a macroscopic phase.</p><p>In the London relation <span class=\"fl-inline\">\\lambda_L^2=m/(\\mu_0\\rho_s q^2)</span>, a lower superfluid density increases the penetration length. Reducing <span class=\"fl-inline\">\\rho_s</span> to one-quarter at fixed carrier mass and charge doubles <span class=\"fl-inline\">\\lambda_L</span>.</p>",
  "other": {
   "A": "<p>Cooling leaves each electron's charge unchanged. The coherent object contains two electrons.</p>",
   "C": "<p>Conventional pairs can extend over many particle spacings and overlap strongly.</p>",
   "D": "<p>Spin addition and electric charge addition are separate. Opposite spins do not remove either electron's charge.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 7,
  "why": "<p>A conventional superconducting current is tied to the collective phase. Below critical conditions the excitation gap suppresses low-energy quasiparticles and a change of winding requires a process such as a phase slip.</p><p>In a narrow wire, thermal activation over a free-energy barrier gives a rate factor <span class=\"fl-inline\">e^{-\\Delta F/(k_BT)}</span>. Warmer conditions favor activation, and a thinner cross section can lower the barrier. At low temperatures quantum phase slips can also matter.</p>",
  "other": {
   "A": "<p>Interactions, including lattice-mediated attraction in conventional superconductors, help produce the paired state.</p>",
   "B": "<p>Sustaining an ideal steady current requires no longitudinal voltage drop. A large driving field would change the motion.</p>",
   "D": "<p>The carriers have finite inertia. The current can respond to applied fields.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 8,
  "why": "<p>Cool a simply connected sample in a sufficiently weak applied field. A perfectly conducting state could preserve its initial interior flux because zero electric field gives zero flux-change rate. A superconductor in equilibrium in the Meissner regime develops screening currents and expels the field from the bulk.</p><p>Comparing field cooling with cooling before applying the field distinguishes these mechanisms, provided trapping and vortices are absent.</p>",
  "other": {
   "A": "<p>A supercurrent may persist at zero voltage. The magnetic response distinguishes the equilibrium state.</p>",
   "B": "<p>Retaining whatever flux was present describes ideal flux freezing. It misses expulsion upon entering the Meissner state.</p>",
   "C": "<p>The vector potential is gauge dependent. The measured bulk magnetic field supplies the relevant test.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 8,
  "why": "<p>For <span class=\"fl-inline\">x&gt;0</span> into the sample the London equation is <span class=\"fl-inline\">B''=B/\\lambda_L^2</span>. The general solution contains both exponentials. Requiring bounded behavior deep inside removes the growing one, and the surface value fixes the other coefficient.</p><span class=\"fl-display\">B(x)=B(0)e^{-x/\\lambda_L}.</span><p>Just below the transition the superfluid density is small, so <span class=\"fl-inline\">\\lambda_L\\propto1/\\sqrt{\\rho_s}</span> is larger than at low temperature.</p>",
  "other": {
   "A": "<p>The growing solution would be unbounded far from the applied field.</p>",
   "C": "<p>This is the first-order surface expansion. It becomes inaccurate at depths comparable with the penetration length.</p>",
   "D": "<p>Finite penetration gives a continuous decay in this model, with <span class=\"fl-inline\">B(\\lambda_L)=B(0)/e</span>.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 8,
  "why": "<p>On a loop where the order parameter is nonzero, single-valuedness requires <span class=\"fl-inline\">e^{i\\Delta\\theta}=1</span>. Hence the phase can wind by <span class=\"fl-inline\">2\\pi n</span> with integer <span class=\"fl-inline\">n</span>.</p><p>Changing winding requires a breakdown of the phase description somewhere on the contour. For a <span class=\"fl-inline\">2\\pi</span> slip across a weak link, integrate <span class=\"fl-inline\">\\hbar\\dot\\delta=qV</span> to obtain a pulse area of magnitude <span class=\"fl-inline\">h/|q|</span>.</p>",
  "other": {
   "B": "<p>A loop around a hole can carry nonzero integer winding even though the complex field returns to itself.</p>",
   "C": "<p>Phase is dimensionless. Integrating the phase itself against length cannot yield an action.</p>",
   "D": "<p>A fractional turn generally fails to restore the original complex amplitude.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 9,
  "why": "<p>Deep in a thick superconducting ring the mechanical circulation can be neglected, leaving <span class=\"fl-inline\">q\\Phi=nh</span>. Adjacent windings then differ in flux magnitude by</p><span class=\"fl-display\">\\Phi_0=\\frac{h}{|q|}=\\frac{h}{2e}.</span><p>A measured period half that expected for charge magnitude <span class=\"fl-inline\">e</span> supports a coherently transported charge magnitude <span class=\"fl-inline\">2e</span>. If circulation is appreciable the exact integer condition applies to the fluxoid.</p>",
  "other": {
   "A": "<p>This is the period associated with one elementary charge in the same winding argument.</p>",
   "B": "<p>Magnetic flux has units of action per charge. Multiplying by charge gives different units.</p>",
   "D": "<p>A full phase turn supplies <span class=\"fl-inline\">2\\pi\\hbar=h</span>, so the factor of <span class=\"fl-inline\">2\\pi</span> belongs in the numerator when using <span class=\"fl-inline\">\\hbar</span>.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 9,
  "why": "<p>Divide the integrated canonical momentum by the signed carrier charge. Single-valuedness fixes the fluxoid</p><span class=\"fl-display\">\\Phi+\\frac{m}{q}\\oint\\mathbf v\\cdot d\\mathbf l=n\\frac hq.</span><p>A contour inside a ring that encircles the hole can have nonzero winding. A contour that shrinks to a point through nonzero order parameter has zero winding. Changing the winding sector requires a zero of the order parameter to cross the contour.</p>",
  "other": {
   "B": "<p>Bare flux is locked to the winding only when the mechanical circulation contribution vanishes or is negligible.</p>",
   "C": "<p>The winding constrains a loop integral. The local field may vary continuously through the penetration layer.</p>",
   "D": "<p>The canonical momentum at one point depends on gauge. Its closed circulation supplies the phase constraint.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 9,
  "why": "<p>The imaginary part of the amplitude-phase equation balances density change against outward current, with <span class=\"fl-inline\">\\mathbf j=\\rho\\mathbf v</span>. In one dimension the product rule gives</p><span class=\"fl-display\">\\partial_t\\rho+v\\partial_x\\rho=-\\rho\\,\\partial_xv.</span><p>The left side follows a moving element. Applied to velocity, the same derivative gives the element's acceleration <span class=\"fl-inline\">\\partial_t v+v\\partial_xv</span>, which can be nonzero in a steady but spatially varying flow.</p>",
  "other": {
   "A": "<p>A flux is a vector, while the density rate is a scalar. Net local outflow requires a divergence.</p>",
   "B": "<p>The phase gradient alone omits both the transported density and the electromagnetic contribution to velocity.</p>",
   "C": "<p>The curvature energy enters the real phase equation. It does not create particles in the continuity equation.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 10,
  "why": "<p>Write the amplitude as <span class=\"fl-inline\">R=\\sqrt\\rho</span> where <span class=\"fl-inline\">R&gt;0</span>. The real part of the kinetic operator acting on <span class=\"fl-inline\">R</span> leaves a Laplacian contribution after division by the amplitude.</p><span class=\"fl-display\">Q=-\\frac{\\hbar^2}{2m}\\frac{\\nabla^2R}{R}.</span><p>When <span class=\"fl-inline\">R</span> varies appreciably over a length <span class=\"fl-inline\">L</span>, a typical magnitude is <span class=\"fl-inline\">\\hbar^2/(2mL^2)</span>. The sign depends on curvature and a constant positive density gives zero.</p>",
  "other": {
   "A": "<p>This is a vector with force units. The quantity entering the phase equation is an energy.</p>",
   "B": "<p>Differentiating a density in time and multiplying by action gives energy times density.</p>",
   "C": "<p>A purely local square has no curvature information and would survive in a uniform-density region.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 10,
  "why": "<p>In the ideal weak-tunneling model the pair-transfer current is proportional to the imaginary part of a relative phase factor. Since <span class=\"fl-inline\">\\mathrm{Im}(e^{i\\delta})=\\sin\\delta</span>,</p><span class=\"fl-display\">J=J_c\\sin\\delta.</span><p>At zero voltage the phase can stay fixed and support a dc current. A constant nonzero voltage advances the phase at signed rate <span class=\"fl-inline\">qV/\\hbar</span> and gives oscillations at frequency <span class=\"fl-inline\">|qV|/h</span>.</p>",
  "other": {
   "A": "<p>A square is even, so reversing phase would fail to reverse the current. It also fails the <span class=\"fl-inline\">2\\pi</span> periodicity test.</p>",
   "C": "<p>Ohm's law for a resistor would force zero current at zero voltage. The coherent junction can support a phase-biased current.</p>",
   "D": "<p>The hyperbolic cosine is neither periodic nor bounded by one and would predict maximum-scale current at zero phase.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 10,
  "why": "<p>Across a link from 1 to 2 the endpoint difference gains <span class=\"fl-inline\">q(\\chi_2-\\chi_1)/\\hbar</span>. Subtracting <span class=\"fl-inline\">(q/\\hbar)\\int_1^2\\mathbf A\\cdot d\\mathbf l</span> removes exactly that change.</p><p>In a symmetric two-junction loop with negligible self-inductance, write the two link phases as <span class=\"fl-inline\">\\bar\\delta\\pm\\pi\\Phi/\\Phi_0</span> up to orientation. Adding their sine currents gives</p><span class=\"fl-display\">J=2J_c\\sin\\bar\\delta\\cos(\\pi\\Phi/\\Phi_0).</span><p>Maximizing over the common phase gives <span class=\"fl-inline\">2J_c|\\cos(\\pi\\Phi/\\Phi_0)|</span>.</p>",
  "other": {
   "B": "<p>The line integral changes the phase comparison. The squared order-parameter magnitudes already fix the densities.</p>",
   "C": "<p>Local phases change under a gauge transformation. Their endpoint difference alone can change as well.</p>",
   "D": "<p>An enclosed magnetic flux alters the phase difference between paths even when the pair densities stay fixed.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 11,
  "why": "<p>Traverse the first path forward and return along the second. The relative magnetic phase is the difference of the two path actions divided by <span class=\"fl-inline\">\\hbar</span>.</p><span class=\"fl-display\">\\Delta\\theta=\\frac q\\hbar\\oint\\mathbf A\\cdot d\\mathbf l=\\frac{q\\Phi}{\\hbar}.</span><p>Reversing the contour reverses the signed flux and the phase. The magnitude of the flux stays the same, and a purely cosine interference term is even in this phase.</p>",
  "other": {
   "B": "<p>Flux enters linearly in the phase. Squaring the combined amplitude happens only after the phase factors are included.</p>",
   "C": "<p>Charge times flux has units of action, which must be divided by <span class=\"fl-inline\">\\hbar</span> to give a dimensionless angle.</p>",
   "D": "<p>A single-valued gauge function contributes zero to the closed integral of its gradient, leaving any nontrivial loop phase intact.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 11,
  "why": "<p>Electric potential is potential energy per charge. A signed charge <span class=\"fl-inline\">q</span> therefore has scalar potential energy <span class=\"fl-inline\">q\\varphi</span>. Its gradient gives the electrostatic force <span class=\"fl-inline\">-q\\nabla\\varphi</span>.</p><p>With both <span class=\"fl-inline\">\\varphi</span> and <span class=\"fl-inline\">\\mathbf A</span> zero, the Hamiltonian is <span class=\"fl-inline\">-\\hbar^2\\nabla^2/(2m)</span>, recovering free evolution without any charge dependence.</p>",
  "other": {
   "A": "<p>Dividing again by charge gives energy per charge squared and fails for neutral particles.</p>",
   "C": "<p>This is the gradient force from a scalar potential, with an extra inverse length.</p>",
   "D": "<p>The scalar energy must change sign with the scalar potential at fixed charge. A square would erase that sign.</p>"
  }
 },
 "MCQ-28": {
  "answer": "D",
  "page": 11,
  "why": "<p>For <span class=\"fl-inline\">\\theta'=\\theta+q\\chi/\\hbar</span> and <span class=\"fl-inline\">\\mathbf A'=\\mathbf A+\\nabla\\chi</span>, direct substitution gives</p><span class=\"fl-display\">\\hbar\\nabla\\theta'-q\\mathbf A'=\\hbar\\nabla\\theta-q\\mathbf A.</span><p>The density is invariant because the transformation changes only the phase. Multiplying the invariant combination by <span class=\"fl-inline\">\\rho/m</span> therefore gives the same probability current in both gauges.</p>",
  "other": {
   "A": "<p>The gauge terms add here, giving a spurious <span class=\"fl-inline\">2q\\nabla\\chi</span>.</p>",
   "B": "<p>Phase is dimensionless, while charge times squared vector potential has different dimensions.</p>",
   "C": "<p>The density gradient has no compensating gauge shift and does not have momentum units.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 11,
  "why": "<p>A gauge change multiplies contributions reaching a common detector from a common source by the same endpoint phase. If their total is <span class=\"fl-inline\">A</span>, the new total is <span class=\"fl-inline\">e^{i\\eta}A</span> and</p><span class=\"fl-display\">|e^{i\\eta}A|^2=|A|^2.</span><p>The predictions are unique when fields, preparation and detection are fixed. Gauge freedom concerns the choice of variables used to calculate them.</p>",
  "other": {
   "B": "<p>The phase gradient changes by <span class=\"fl-inline\">q\\nabla\\chi/\\hbar</span> together with the transformed potential.</p>",
   "C": "<p>An open line integral alone gains the difference of the gauge function at its ends.</p>",
   "D": "<p>Both the state representation and the Hamiltonian must be transformed consistently. Their separate entries can change.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 12,
  "why": "<p>A spatially uniform <span class=\"fl-inline\">A</span> commutes with <span class=\"fl-inline\">p=-i\\hbar\\partial_x</span>. In one dimension the ordered square reduces to</p><span class=\"fl-display\">(p-qA)^2\\psi=-\\hbar^2\\psi''+2iq\\hbar A\\psi'+q^2A^2\\psi.</span><p>Only the derivative-of-potential contribution <span class=\"fl-inline\">iq\\hbar A'\\psi</span> drops out. A uniform potential can still vary in time or affect the boundary phase on a ring.</p>",
  "other": {
   "A": "<p>The wavefunction can have a nonzero spatial derivative even where <span class=\"fl-inline\">A</span> is constant.</p>",
   "B": "<p>A gauge choice that removes a uniform potential locally may change the representation of the boundary condition.</p>",
   "D": "<p>The square of a nonzero constant is still nonzero. Uniformity constrains derivatives.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 12,
  "why": "<p>With the surface normal directed outward, integrate <span class=\"fl-inline\">\\partial_t\\rho=-\\nabla\\cdot\\mathbf j</span> over a fixed region and apply the divergence theorem.</p><span class=\"fl-display\">-\\frac{dP_{\\rm in}}{dt}=\\oint\\mathbf j\\cdot d\\mathbf S.</span><p>A perfect absorber with only outward crossings receives the lost probability. A constant outward rate of <span class=\"fl-inline\">0.04\\,\\mathrm{s}^{-1}</span> for five seconds accounts for probability <span class=\"fl-inline\">0.20</span>.</p>",
  "other": {
   "A": "<p>Conservation for the whole system allows redistribution across an internal surface.</p>",
   "C": "<p>Flux is a probability per time. It must be compared with a rate of change.</p>",
   "D": "<p>A free packet with no applied field can still pass through the surface.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 12,
  "why": "<p>Each derivative of <span class=\"fl-inline\">\\sqrt\\rho e^{i\\theta}</span> supplies an amplitude term and a phase term. In the antisymmetric combination the real amplitude derivatives cancel.</p><span class=\"fl-display\">\\psi^*\\nabla\\psi-\\psi\\nabla\\psi^*=2i\\rho\\nabla\\theta.</span><p>Including the magnetic contribution gives <span class=\"fl-inline\">\\mathbf j=\\rho(\\hbar\\nabla\\theta-q\\mathbf A)/m</span>. A gauge change adds the same <span class=\"fl-inline\">q\\nabla\\chi</span> to both momenta in parentheses, leaving their difference fixed.</p>",
  "other": {
   "A": "<p>A scalar phase cannot by itself specify the direction of a vector current.</p>",
   "B": "<p>The density gradients cancel. In addition, a density gradient and a momentum cannot be added as written.</p>",
   "D": "<p>This drops the flow even a free plane wave can carry and gives the wrong sign to the magnetic term.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 13,
  "why": "<p>For <span class=\"fl-inline\">\\psi=\\sqrt{\\rho_0}e^{i(kx-\\omega t)}</span>, the phase gradient is <span class=\"fl-inline\">k</span> and the squared magnitude is constant. At <span class=\"fl-inline\">A=0</span>,</p><span class=\"fl-display\">j=\\rho_0\\hbar k/m.</span><p>On a ring of circumference <span class=\"fl-inline\">L</span>, periodicity gives <span class=\"fl-inline\">k=2\\pi n/L</span>. Uniform density then permits steady flow for any nonzero integer winding. One-particle normalization gives <span class=\"fl-inline\">\\rho_0=1/L</span>.</p>",
  "other": {
   "A": "<p>This state has no spatial phase gradient, so it has no current in zero vector potential.</p>",
   "C": "<p>The density varies as <span class=\"fl-inline\">\\cos^2(kx)</span> and the two traveling components produce canceling currents.</p>",
   "D": "<p>A vanishing wavefunction has zero current and cannot represent a normalized particle.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 13,
  "why": "<p>For <span class=\"fl-inline\">j_x&gt;0</span> and electron charge <span class=\"fl-inline\">q=-e</span> with <span class=\"fl-inline\">e&gt;0</span>, the conventional current is <span class=\"fl-inline\">J_x=-e j_x&lt;0</span>. Two electrons moving together have charge <span class=\"fl-inline\">-2e</span> and give the same reversal relative to their pair flow.</p><p>In a nearly full band, an electron moving right into a vacancy leaves that vacancy to its left. Treating the left-moving vacancy as a hole of charge <span class=\"fl-inline\">+e</span> gives the same leftward conventional current.</p>",
  "other": {
   "B": "<p>This is the direction for a positive carrier moving with the stated probability flow.</p>",
   "C": "<p>A negative scalar reverses the flow direction, and multiplication by a nonzero charge preserves a nonzero magnitude.</p>",
   "D": "<p>Conversion to charge current is scalar multiplication. Magnetic forces are a separate issue.</p>"
  }
 },
 "MCQ-35": {
  "answer": "D",
  "page": 13,
  "why": "<p>In a fixed gauge the mechanical momentum is <span class=\"fl-inline\">\\boldsymbol\\pi=\\mathbf p_{\\rm can}-q\\mathbf A</span>. The ordered product <span class=\"fl-inline\">\\boldsymbol\\pi^2/(2m)</span> is the kinetic term and <span class=\"fl-inline\">\\boldsymbol\\pi/m</span> is the velocity operator.</p><p>Canonical momentum remains useful because <span class=\"fl-inline\">\\exp(-ia p_x/\\hbar)</span> shifts the wavefunction argument by <span class=\"fl-inline\">-a</span> in coordinate space.</p>",
  "other": {
   "A": "<p>Canonical momentum alone can give different phase gradients for two gauge descriptions of the same flow.</p>",
   "B": "<p>An average would retain a gauge-dependent contribution. The difference cancels the common gauge shift.</p>",
   "C": "<p>Magnetic field has different dimensions and affects the dynamics of momentum through the force law.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 14,
  "why": "<p>The fields are <span class=\"fl-inline\">\\mathbf B=\\nabla\\times\\mathbf A</span> and <span class=\"fl-inline\">\\mathbf E=-\\nabla\\varphi-\\partial_t\\mathbf A</span>. Here the curl and scalar gradient vanish, leaving a spatially uniform electric field.</p><span class=\"fl-display\">\\Delta\\mathbf p_{\\rm mech}=q\\int_{t_i}^{t_f}\\mathbf E\\,dt</span><span class=\"fl-display\">=-q[\\mathbf A(t_f)-\\mathbf A(t_i)].</span><p>This gives a finite impulse even for a rapid pulse of short duration.</p>",
  "other": {
   "A": "<p>Magnetic field comes from spatial curls and vanishes under the assumed uniformity.</p>",
   "B": "<p>The curl in this expression is the magnetic field and has different units from the electric field.</p>",
   "D": "<p>Zero curl does not constrain a vector potential's rate of change in time.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 14,
  "why": "<p>On a common local test domain the components satisfy <span class=\"fl-inline\">[\\pi_x,\\pi_y]=i\\hbar qB_z</span>, with cyclic counterparts. At zero field each such curvature term vanishes. In the simply connected region a smooth curl-free potential can also be removed by a gauge choice.</p><p>In a uniform nonzero field the noncommuting transverse pair instead produces the oscillator algebra underlying Landau levels.</p>",
  "other": {
   "A": "<p>The charge and magnetic field set the noncommutation term. The mass sets a scale for kinetic energy.</p>",
   "B": "<p>The terms combine as a difference of derivatives. Vanishing curl means exact cancellation.</p>",
   "C": "<p>A gauge gradient has zero curl, so it cannot alter this component commutator.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 14,
  "why": "<p>A single position measurement gives one location. The probability for a particular lobe is the integral of <span class=\"fl-inline\">|\\psi|^2</span> over its region. For equal lobe weights, 1000 independent preparations give an expected 500 detections per lobe, with a standard deviation <span class=\"fl-inline\">\\sqrt{1000(1/2)(1/2)}\\simeq16</span> in either count.</p><p>The histogram becomes more accurate as the relative count fluctuations decrease like <span class=\"fl-inline\">1/\\sqrt N</span>.</p>",
  "other": {
   "B": "<p>The weights can be fractional even though the detector records the full electron in a single event.</p>",
   "C": "<p>Two terms in a superposition still describe a one-electron preparation.</p>",
   "D": "<p>Local position probabilities are gauge invariant. Two separated lobes can be sampled at any relative phase.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 15,
  "why": "<p>A large coherent population can admit a smooth collective field. Its flow still depends on <span class=\"fl-inline\">\\hbar\\nabla\\theta-q\\mathbf A</span> and its winding still comes in full phase turns.</p><p>Adding a common constant to both electrodes' phases changes no junction measurement. Changing their gauge-invariant difference <span class=\"fl-inline\">\\delta</span> can reverse the current through <span class=\"fl-inline\">J=J_c\\sin\\delta</span>.</p>",
  "other": {
   "A": "<p>The flux period <span class=\"fl-inline\">h/(2e)</span> and phase evolution both retain Planck's constant.</p>",
   "B": "<p>Phase coherence concerns amplitudes extended through the material. It assigns no trajectory to any individual pair.</p>",
   "D": "<p>The endpoint and path terms transform together, so the complete phase difference remains observable.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 15,
  "why": "<p>At nonzero temperature thermal excitations can coexist with the condensate. The superfluid response generally weakens as temperature rises, while a coherent electron pair retains its charge <span class=\"fl-inline\">-2e</span>.</p><p>At fixed effective mass the London model gives</p><span class=\"fl-display\">\\frac{\\lambda_L(T)}{\\lambda_L(0)}=\\sqrt{\\frac{\\rho_s(0)}{\\rho_s(T)}}.</span><p>For example, halving the superfluid density lengthens penetration by <span class=\"fl-inline\">\\sqrt2</span>.</p>",
  "other": {
   "B": "<p>A gap suppresses the number of thermally excited quasiparticles without making it identically zero for every positive temperature.</p>",
   "C": "<p>Overlapping pairs need not become isolated molecules. The fermionic electronic states remain essential to the excitation picture.</p>",
   "D": "<p>The number of carriers contributing to coherent flow changes. Each electron pair still carries two electronic charges.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 15,
  "why": "<p>As long as the order parameter stays nonzero all around the ring, its winding cannot change continuously. A phase slip locally suppresses the amplitude and permits a change of winding. A vortex crossing can have the same effect.</p><p>For thermal activation the probability rate contains <span class=\"fl-inline\">e^{-\\Delta F/(k_BT)}</span>. Raising the temperature or reducing the barrier at a narrow section increases the likelihood of relaxation.</p>",
  "other": {
   "A": "<p>A consistent gauge transformation preserves the physical current and fluxoid.</p>",
   "C": "<p>A constant phase cancels between the two ends of any segment, leaving every winding unchanged.</p>",
   "D": "<p>An unchanged current state has undergone no event that could carry it into another winding sector.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 16,
  "why": "<p>In a simply connected sample cooled in a weak field, Meissner screening reduces the field in the bulk as the superconducting state forms. Near a flat surface it falls approximately as <span class=\"fl-inline\">B(0)e^{-x/\\lambda_L}</span>.</p><p>Ideal zero resistance alone can preserve flux present at the onset. Observing expulsion even after field cooling therefore tests the equilibrium response.</p>",
  "other": {
   "A": "<p>Retaining the original bulk field is compatible with ideal flux freezing and misses the screening response.</p>",
   "B": "<p>A growing field violates the bounded half-space solution and screening currents are needed to support the field gradient.</p>",
   "D": "<p>The London solution decays over a penetration depth. It has no alternating sign from layer to layer.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 16,
  "why": "<p>At fixed effective mass and charge, <span class=\"fl-inline\">\\lambda_L\\propto\\rho_s^{-1/2}</span>. Increasing <span class=\"fl-inline\">\\rho_s</span> by a factor of four shortens the decay length by a factor of two. At one old penetration depth the field then falls to <span class=\"fl-inline\">e^{-2}</span> of its surface value.</p><p>Just below the transition the superfluid density is typically lower and the penetration length larger than at low temperature.</p>",
  "other": {
   "B": "<p>The density occurs in the denominator under a square root.</p>",
   "C": "<p>The screening current at fixed mechanical velocity is proportional to the carrier density.</p>",
   "D": "<p>All quantities inside the square root are positive, including the charge squared for negative carriers.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 16,
  "why": "<p>In a fixed smooth gauge the map from the ring to the phase circle has integer winding while the order parameter is nonzero. A zero on the path makes the phase undefined and lets the winding change.</p><p>Across a weak link with <span class=\"fl-inline\">\\hbar\\dot\\delta=qV</span>, a signed <span class=\"fl-inline\">2\\pi</span> phase slip gives</p><span class=\"fl-display\">\\int V\\,dt=\\frac{\\hbar}{q}\\Delta\\delta.</span><p>The voltage pulse has area of magnitude <span class=\"fl-inline\">h/(2e)</span> for one pair slip. Reversing the slip reverses the pulse sign in a fixed convention.</p>",
  "other": {
   "B": "<p>A smooth single-valued gauge function contributes a gradient whose integral around the loop is zero.</p>",
   "C": "<p>A continuously changing integer must remain constant as long as the phase is defined on the loop.</p>",
   "D": "<p>The added global phase has zero gradient, so it contributes no circulation.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 17,
  "why": "<p>The phase difference between the two paths changes by <span class=\"fl-inline\">q\\Delta\\Phi/\\hbar</span> for a chosen orientation. With <span class=\"fl-inline\">|q|=2e</span> and <span class=\"fl-inline\">\\Delta\\Phi=h/(2e)</span> this is <span class=\"fl-inline\">\\pm2\\pi</span>. The relative phase factor and hence the interference pattern repeat.</p><p>A period <span class=\"fl-inline\">h/(2e)</span> corresponds to twice the charge magnitude inferred from a period <span class=\"fl-inline\">h/e</span> under the same simple winding assumptions.</p>",
  "other": {
   "A": "<p>A phase of magnitude <span class=\"fl-inline\">\\pi</span> occurs for a half-quantum increase.</p>",
   "B": "<p>A controlled phase shift changes interference without requiring loss of coherence.</p>",
   "D": "<p>The coefficient of flux in the phase is fixed by the pair charge. A shift by one period leaves that coefficient unchanged.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 17,
  "why": "<p>Draw one small circle entirely within the wall of a ring and a second contour that goes around its bore. In a vortex-free wall the first can shrink continuously to a point, where its winding is zero. The second would have to leave the coherent material, so it can retain nonzero winding.</p><p>These paths distinguish trivial circulation of the phase from a persistent fluxoid sector.</p>",
  "other": {
   "A": "<p>The complex order parameter can be single-valued all around a hole while its phase advances through complete turns.</p>",
   "B": "<p>The carrier charge is unchanged by the topology of the sample.</p>",
   "C": "<p>A contractible contour can shrink through a region of strictly positive density precisely when no vortex obstructs the contraction.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 17,
  "why": "<p>For a moving element at <span class=\"fl-inline\">x(t)</span> with <span class=\"fl-inline\">\\dot x=v(x,t)</span>, the chain rule differentiates both the explicit time and the position argument of the velocity.</p><span class=\"fl-display\">\\frac{dv(x(t),t)}{dt}=\\partial_t v+v\\,\\partial_x v.</span><p>For steady flow <span class=\"fl-inline\">v=bx</span> this equals <span class=\"fl-inline\">b^2x</span>. The element accelerates even though a probe at a fixed location sees a constant velocity.</p>",
  "other": {
   "B": "<p>The fixed-point derivative is just <span class=\"fl-inline\">\\partial_t</span>. The additional spatial derivative follows transport.</p>",
   "C": "<p>A gauge transformation changes the phase convention. The material derivative follows a physical velocity field.</p>",
   "D": "<p>The operator differentiates a field along a flow and carries units of inverse time.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 18,
  "why": "<p>For a constant positive density, <span class=\"fl-inline\">\\sqrt\\rho</span> is constant and its Laplacian vanishes. The curvature energy <span class=\"fl-inline\">Q=-\\hbar^2\\nabla^2\\sqrt\\rho/(2m\\sqrt\\rho)</span> is therefore zero. The positive-density condition keeps the denominator defined.</p><p>If the amplitude changes by a substantial fraction over a length <span class=\"fl-inline\">L</span>, the scale can instead be <span class=\"fl-inline\">\\hbar^2/(2mL^2)</span>.</p>",
  "other": {
   "A": "<p>Winding constrains phase circulation. The density can still vary near a vortex or a constriction.</p>",
   "B": "<p>The expression depends on local amplitude curvature. It requires no special value of applied field.</p>",
   "C": "<p>There is no factor of signed charge in the curvature energy.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 18,
  "why": "<p>For constant voltage, the signed phase equation integrates to <span class=\"fl-inline\">\\delta(t)=\\delta_0+qVt/\\hbar</span>. Substitution gives</p><span class=\"fl-display\">J(t)=J_c\\sin(\\delta_0+qVt/\\hbar),</span><span class=\"fl-display\">f=\\frac{|qV|}{2\\pi\\hbar}=\\frac{2e|V|}{h}.</span><p>The ideal supercurrent averages to zero over a full cycle. At zero voltage the phase can be constant, supporting a dc supercurrent set by the initial phase.</p>",
  "other": {
   "A": "<p>The voltage controls the phase rate. Multiplying a critical current by voltage would give power units.</p>",
   "C": "<p>The voltage drives coherent phase evolution, allowing alternating positive and negative currents.</p>",
   "D": "<p>Although the phase changes linearly, its sine stays between minus and plus one.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 18,
  "why": "<p>For equal sinusoidal junctions with negligible loop self-inductance, let the phase difference between arms be <span class=\"fl-inline\">2\\gamma=2\\pi\\Phi/\\Phi_0</span> up to orientation. Their currents share the same mean phase <span class=\"fl-inline\">\\delta</span>.</p><span class=\"fl-display\">J=J_c[\\sin(\\delta+\\gamma)+\\sin(\\delta-\\gamma)]</span><span class=\"fl-display\">=2J_c\\sin\\delta\\cos\\gamma.</span><p>The critical magnitude is <span class=\"fl-inline\">2J_c|\\cos(\\pi\\Phi/\\Phi_0)|</span>. It is maximal at integer flux quanta and vanishes at half-integers in this symmetric idealization.</p>",
  "other": {
   "A": "<p>Incoherent addition removes the phase information responsible for the modulation.</p>",
   "B": "<p>Pair charge sets the flux period. Its value is constant throughout the sweep.</p>",
   "C": "<p>A stationary loop in a variable applied field can exhibit the modulation. The flux through the loop is the control parameter.</p>"
  }
 },
 "FRQ-01": {
  "page": 19,
  "why": "<p><b>(a)</b> For a path <span class=\"fl-inline\">C</span> from site <span class=\"fl-inline\">a</span> to site <span class=\"fl-inline\">b</span> the hopping amplitude gains the factor</p><span class=\"fl-display\">U_{ba}=\\exp\\!\\left(\\frac{iq}{\\hbar}\\int_a^b\\mathbf A\\cdot d\\mathbf l\\right).</span><p>Reversing the link negates the integral. Thus <span class=\"fl-inline\">U_{ab}=U_{ba}^*</span> and <span class=\"fl-inline\">U_{ab}U_{ba}=1</span>. The phase alone preserves the hopping magnitude.</p><p><b>(b)</b> Multiply the link factors in traversal order. The exponents add. Stokes' theorem relates the resulting circulation to the flux with the corresponding surface orientation.</p><span class=\"fl-display\">\\prod_C U=\\exp\\!\\left(\\frac{iq}{\\hbar}\\oint_C\\mathbf A\\cdot d\\mathbf l\\right)</span><span class=\"fl-display\">=e^{iq\\Phi/\\hbar}.</span><p>Every single-valued gauge-gradient contribution cancels at the shared endpoints.</p><p><b>(c)</b> In one dimension transport the neighbor at <span class=\"fl-inline\">x+a</span> back to <span class=\"fl-inline\">x</span>. To first order the product of the reverse link and the shifted wave is</p><span class=\"fl-display\">\\psi+a(\\partial_x-iqA_x/\\hbar)\\psi+O(a^2).</span><p>Multiplying that covariant derivative by <span class=\"fl-inline\">-i\\hbar</span> gives <span class=\"fl-inline\">\\boldsymbol\\pi=-i\\hbar\\nabla-q\\mathbf A</span> in three dimensions. The Hamiltonian is <span class=\"fl-inline\">H=\\boldsymbol\\pi^2/(2m)+q\\varphi</span>, retaining operator order. Zero potentials recover the free kinetic term.</p><p><b>(d)</b> Work near an isolated, approximately parabolic band minimum with nearly isotropic curvature. The envelope and applied fields should vary slowly on the lattice scale. Anisotropy can require a mass tensor, strong interband coupling a multiband description, and spin magnetism a separate term.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Uses signed charge. Integrates the potential along the oriented link. Conjugates under reversal.</li><li><b>Part (b), 3 points.</b> Combines the oriented phases. Converts circulation to flux. Shows gauge independence of the closed product.</li><li><b>Part (c), 3 points.</b> Expands a neighbor with consistent link orientation. Derives the mechanical momentum. Forms the ordered kinetic energy and scalar term.</li><li><b>Part (d), 3 points.</b> Requires a suitable isolated band. States the curvature condition for a scalar mass. Requires slow variation or identifies a failure mode.</li></ul><h4>Alternative approach</h4><p>An opposite sign convention for the link is acceptable if charge, path orientation, gauge phase, and covariant derivative are all changed consistently.</p><h4>Common errors</h4><p>Common errors include integrating B along a link, turning the phase into real damping, dropping q's sign, or expanding the covariant square as if A commuted with derivatives.</p>"
 },
 "FRQ-02": {
  "page": 20,
  "why": "<p><b>(a)</b> For the convention <span class=\"fl-inline\">\\boldsymbol\\pi=-i\\hbar\\nabla-q\\mathbf A</span>, take <span class=\"fl-inline\">U=e^{iq\\chi/\\hbar}</span> and <span class=\"fl-inline\">\\psi'=U\\psi</span>. A real gauge function <span class=\"fl-inline\">\\chi</span> shifts the phase by <span class=\"fl-inline\">q\\chi/\\hbar</span> and preserves <span class=\"fl-inline\">|\\psi|</span>.</p><p><b>(b)</b> Differentiate the product and include the transformed vector potential.</p><span class=\"fl-display\">-i\\hbar\\nabla(U\\psi)=U(-i\\hbar\\nabla\\psi+q\\psi\\nabla\\chi).</span><p>The term <span class=\"fl-inline\">-q(\\mathbf A+\\nabla\\chi)U\\psi</span> cancels the added gradient, so <span class=\"fl-inline\">\\boldsymbol\\pi'\\psi'=U\\boldsymbol\\pi\\psi</span>. Applying this identity again gives <span class=\"fl-inline\">\\boldsymbol\\pi'^2\\psi'=U\\boldsymbol\\pi^2\\psi</span>.</p><p><b>(c)</b> The time derivative of <span class=\"fl-inline\">U</span> contributes a term of the same sign as the scalar-potential change.</p><span class=\"fl-display\">i\\hbar\\partial_t(U\\psi)=U(i\\hbar\\partial_t\\psi-q\\dot\\chi\\psi),</span><span class=\"fl-display\">H'(U\\psi)=U(H\\psi-q\\dot\\chi\\psi).</span><p>Subtracting leaves <span class=\"fl-inline\">U(i\\hbar\\partial_t-H)\\psi=0</span>, proving covariance even for time-dependent <span class=\"fl-inline\">\\chi</span>.</p><p><b>(d)</b> The density is unchanged. The current <span class=\"fl-inline\">\\mathrm{Re}(\\psi^*\\boldsymbol\\pi\\psi)/m</span> is also unchanged because <span class=\"fl-inline\">U^*U=1</span>. The magnetic field is unchanged since <span class=\"fl-inline\">\\nabla\\times\\nabla\\chi=0</span>, and the two changes in the electric field cancel. The local phase, vector potential and open-path integral generally change.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specifies the unit phase. Uses the signed charge consistently. Preserves the magnitude.</li><li><b>Part (b), 3 points.</b> Differentiates the local phase. Cancels the vector-potential shift. Establishes covariance of the kinetic term.</li><li><b>Part (c), 3 points.</b> Finds the time derivative term. Transforms the scalar potential. Shows that the full equation is preserved.</li><li><b>Part (d), 3 points.</b> Lists at least three invariant observables. Shows the cancellation for a current or field. Names at least two changing intermediate quantities.</li></ul><h4>Alternative approach</h4><p>A passive gauge convention with the opposite wavefunction exponent is acceptable if both potential rules are adjusted correspondingly.</p><h4>Common errors</h4><p>Errors include transforming A but not psi, forgetting the scalar-potential time term, or claiming local A and absolute theta are direct gauge-independent observables.</p>"
 },
 "FRQ-03": {
  "page": 20,
  "why": "<p><b>(a)</b> Set <span class=\"fl-inline\">\\rho=\\psi^*\\psi</span>. Multiply the Schrödinger equation by <span class=\"fl-inline\">\\psi^*</span> and subtract the conjugate equation multiplied by <span class=\"fl-inline\">\\psi</span>.</p><span class=\"fl-display\">i\\hbar\\partial_t\\rho=\\psi^*H\\psi-\\psi(H\\psi)^*.</span><p>The products containing a real scalar potential are identical and cancel.</p><p><b>(b)</b> The ordinary Laplacian terms combine through <span class=\"fl-inline\">\\psi^*\\nabla^2\\psi-\\psi\\nabla^2\\psi^*=\\nabla\\cdot(\\psi^*\\nabla\\psi-\\psi\\nabla\\psi^*)</span>. The real <span class=\"fl-inline\">A^2</span> terms cancel. The ordered cross terms give <span class=\"fl-inline\">(q/m)\\nabla\\cdot(\\rho\\mathbf A)</span> in <span class=\"fl-inline\">\\partial_t\\rho</span>. Thus <span class=\"fl-inline\">\\partial_t\\rho=-\\nabla\\cdot\\mathbf j</span> with</p><span class=\"fl-display\">\\mathbf j=\\frac{\\hbar}{2mi}(\\psi^*\\nabla\\psi-\\psi\\nabla\\psi^*)-\\frac qm\\rho\\mathbf A.</span><p><b>(c)</b> For a fixed region <span class=\"fl-inline\">V</span> use the divergence theorem with outward normal.</p><span class=\"fl-display\">\\frac d{dt}\\int_V\\rho\\,d^3r=-\\oint_{\\partial V}\\mathbf j\\cdot d\\mathbf S.</span><p>Net outward flux reduces the probability inside. Inward flux increases it. Vanishing net flux for a closed system preserves total normalization.</p><p><b>(d)</b> Add a potential energy <span class=\"fl-inline\">-iW(\\mathbf r)</span> with <span class=\"fl-inline\">W\\ge0</span>. Subtraction leaves <span class=\"fl-inline\">-2iW\\rho</span> on the right of the equation in part (a). Hence</p><span class=\"fl-display\">\\partial_t\\rho+\\nabla\\cdot\\mathbf j=-2W\\rho/\\hbar.</span><p>For uniform <span class=\"fl-inline\">W</span> and no boundary flux, <span class=\"fl-inline\">P(t)=P(0)e^{-2Wt/\\hbar}</span>. The lost norm accounts for the absorbed part of an effective open-system model.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Differentiates the density. Uses both evolution equations with opposite signs. Cancels the real potential.</li><li><b>Part (b), 3 points.</b> Collects the ordinary derivative terms. Includes the ordered magnetic contribution. Identifies the signed current in the continuity law.</li><li><b>Part (c), 3 points.</b> Converts the divergence to a surface flux. Interprets both directions. Gives a condition for conservation.</li><li><b>Part (d), 3 points.</b> Specifies the absorptive sign. Derives the factor of two and units. Relates norm loss to absorption.</li></ul><h4>Alternative approach</h4><p>A derivation using covariant derivatives rather than expanded components is acceptable and can make gauge covariance clearer.</p><h4>Common errors</h4><p>Errors include adding the equation and conjugate instead of subtracting, identifying charge current as probability current, or calling a designed absorbing sink a violation of all quantum conservation.</p>"
 },
 "FRQ-04": {
  "page": 21,
  "why": "<p><b>(a)</b> Put <span class=\"fl-inline\">R=\\sqrt{\\rho}</span> in a region of positive density. The derivative is <span class=\"fl-inline\">\\nabla\\psi=e^{i\\theta}(\\nabla R+iR\\nabla\\theta)</span>. Substitution into the current gives</p><span class=\"fl-display\">\\mathbf j=\\rho\\mathbf v,\\qquad \\mathbf v=\\frac{\\hbar\\nabla\\theta-q\\mathbf A}{m}.</span><p>This velocity is defined by dividing the probability current by the density.</p><p><b>(b)</b> The two products in the derivative contribution are</p><span class=\"fl-display\">\\psi^*\\nabla\\psi=R\\nabla R+iR^2\\nabla\\theta,</span><span class=\"fl-display\">\\psi\\nabla\\psi^*=R\\nabla R-iR^2\\nabla\\theta.</span><p>Subtracting gives <span class=\"fl-inline\">2i\\rho\\nabla\\theta</span>, exactly the term needed for the phase contribution.</p><p><b>(c)</b> With <span class=\"fl-inline\">\\theta'=\\theta+q\\chi/\\hbar</span> the first momentum gains <span class=\"fl-inline\">q\\nabla\\chi</span>. The transformed <span class=\"fl-inline\">-q\\mathbf A'</span> contributes <span class=\"fl-inline\">-q\\nabla\\chi</span> in addition to its old value. Thus velocity is unchanged, and the invariant density gives the same current.</p><p><b>(d)</b> On a field-free ring use <span class=\"fl-inline\">\\psi=e^{i(kx-\\omega t)}/\\sqrt L</span>, <span class=\"fl-inline\">k=2\\pi n/L</span> with <span class=\"fl-inline\">n\\ne0</span> and <span class=\"fl-inline\">\\omega=\\hbar k^2/(2m)</span>. The density is <span class=\"fl-inline\">1/L</span> and <span class=\"fl-inline\">j=\\hbar k/(mL)</span> is constant. Both <span class=\"fl-inline\">\\partial_t\\rho</span> and <span class=\"fl-inline\">\\partial_xj</span> vanish, although the ring carries probability around it.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Differentiates the polar expression. Includes the vector potential. Extracts the velocity where density is positive.</li><li><b>Part (b), 3 points.</b> Computes the two conjugate products. Cancels the real amplitude derivatives. Retains both phase derivatives.</li><li><b>Part (c), 3 points.</b> Shifts the endpoint phase field. Transforms the vector potential. Shows both velocity and current are invariant.</li><li><b>Part (d), 3 points.</b> Gives an admissible steady solution. Calculates its nonzero current. Verifies the local conservation equation.</li></ul><h4>Alternative approach</h4><p>A circulating phase on a ring is an acceptable steady-current example if its integer winding and periodicity are given.</p><h4>Common errors</h4><p>Common errors are retaining a density-gradient contribution to ordinary Schrödinger current, omitting A from velocity, or concluding steady density requires zero current.</p>"
 },
 "FRQ-05": {
  "page": 22,
  "why": "<p><b>(a)</b> Differentiate the Lagrangian with respect to the velocity while holding position and time fixed. The quadratic term contributes <span class=\"fl-inline\">m\\mathbf v</span>, the linear term <span class=\"fl-inline\">q\\mathbf A</span>, and the scalar potential contributes zero.</p><span class=\"fl-display\">\\mathbf p_{\\rm can}=m\\mathbf v+q\\mathbf A,\\qquad</span><span class=\"fl-display\">\\boldsymbol\\pi=m\\mathbf v=\\mathbf p_{\\rm can}-q\\mathbf A.</span><p><b>(b)</b> Form <span class=\"fl-inline\">H=\\mathbf p_{\\rm can}\\cdot\\mathbf v-L</span>. The terms <span class=\"fl-inline\">q\\mathbf A\\cdot\\mathbf v</span> cancel, leaving <span class=\"fl-inline\">m v^2/2+q\\varphi</span>. Insert the momentum difference and then quantize <span class=\"fl-inline\">\\mathbf p_{\\rm can}</span>.</p><span class=\"fl-display\">H=\\frac{1}{2m}(-i\\hbar\\nabla-q\\mathbf A)^2+q\\varphi.</span><p>The first derivative acts on the entire result of the second factor.</p><p><b>(c)</b> The canonical operator generates ordinary coordinate translations. A local phase shift <span class=\"fl-inline\">q\\chi/\\hbar</span> adds <span class=\"fl-inline\">q\\nabla\\chi</span> to the phase momentum. The same shift in <span class=\"fl-inline\">q\\mathbf A</span> cancels it in the mechanical combination. Velocity, kinetic energy and current are independent of this gauge choice.</p><p><b>(d)</b> For a physical uniform pulse in a gauge with <span class=\"fl-inline\">\\nabla\\varphi=0</span>, let the initial phase gradient remain fixed through the sudden change. The canonical momentum is initially unchanged, while</p><span class=\"fl-display\">\\Delta\\boldsymbol\\pi=-q\\Delta\\mathbf A=q\\int\\mathbf E\\,dt.</span><p>Here <span class=\"fl-inline\">\\mathbf E=-\\partial_t\\mathbf A</span>. A mere change of gauge would transform the phase as well and leave the impulse zero.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Differentiates the kinetic and coupling terms. Identifies the canonical momentum. Solves for the mechanical momentum.</li><li><b>Part (b), 3 points.</b> Performs the Legendre transform. Substitutes the canonical derivative operator. Preserves the ordered kinetic square and scalar term.</li><li><b>Part (c), 3 points.</b> Identifies the translation generator. Shows cancellation under a gauge change. Relates the mechanical operator to measurement.</li><li><b>Part (d), 3 points.</b> Specifies the fixed phase-gradient assumption. Finds the signed momentum change. Checks it using electric impulse.</li></ul><h4>Alternative approach</h4><p>A Hamiltonian rather than Lagrangian derivation is acceptable if the two momenta and signed charge are clearly separated.</p><h4>Common errors</h4><p>Errors include setting canonical p equal to mv in every gauge, changing the wavefunction phase discontinuously without dynamics, or using pair charge when the scenario specifies one particle.</p>"
 },
 "FRQ-06": {
  "page": 23,
  "why": "<p><b>(a)</b> Choose right-handed axes with field component <span class=\"fl-inline\">B_z</span> along the normal. The canonical momenta commute with one another. The functions <span class=\"fl-inline\">A_x,A_y</span> also commute, leaving two mixed terms. Use <span class=\"fl-inline\">[p_i,f]=-i\\hbar\\partial_i f</span>.</p><span class=\"fl-display\">\\begin{aligned}[\\pi_x,\\pi_y]&amp;=-q[p_x,A_y]-q[A_x,p_y]\\\\&amp;=i\\hbar q(\\partial_x A_y-\\partial_y A_x)\\\\&amp;=i\\hbar qB_z.\\end{aligned}</span><p>The curl removes any added gradient, so the result is gauge invariant.</p><p><b>(b)</b> Position commutes with the vector potential. Thus <span class=\"fl-inline\">[\\pi_j,x]=-i\\hbar\\delta_{jx}</span>, and the two factors of <span class=\"fl-inline\">\\pi_x</span> contribute equally.</p><span class=\"fl-display\">[H,x]=-\\frac{i\\hbar}{m}\\pi_x</span><span class=\"fl-display\">\\dot x=\\frac{i}{\\hbar}[H,x]=\\frac{\\pi_x}{m}</span><p>The same reasoning gives the other velocity components.</p><p><b>(c)</b> When <span class=\"fl-inline\">qB_z\\ne0</span>, set <span class=\"fl-inline\">Q=\\pi_x/(qB_z)</span> and <span class=\"fl-inline\">P=\\pi_y</span>. Their commutator is <span class=\"fl-inline\">i\\hbar</span>. The transverse Hamiltonian becomes a harmonic oscillator with <span class=\"fl-inline\">\\omega_c=|qB_z|/m</span>.</p><span class=\"fl-display\">H_\\perp=\\frac{P^2}{2m}+\\frac{m\\omega_c^2 Q^2}{2}</span><p>The transverse energy spacing is <span class=\"fl-inline\">\\hbar\\omega_c</span>. The sign of <span class=\"fl-inline\">qB_z</span> fixes the sense of rotation.</p><p><b>(d)</b> At <span class=\"fl-inline\">q=0</span> the vector potential drops out entirely. For <span class=\"fl-inline\">B_z=0</span> the transverse commutator vanishes and the cyclotron spacing closes. In a simply connected field-free region one can choose <span class=\"fl-inline\">\\mathbf A=0</span>. Other gauges can still distinguish canonical and mechanical momenta. Spin interactions lie outside this orbital Hamiltonian.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the two mixed terms. Use the derivative rule with its sign. Identify the oriented magnetic field.</li><li><b>Part (b), 3 points.</b> Find the position commutator. Expand the square. Identify mechanical momentum divided by mass as the velocity.</li><li><b>Part (c), 3 points.</b> Exhibit a conjugate pair. Recognize the oscillator Hamiltonian. Obtain a positive cyclotron spacing.</li><li><b>Part (d), 3 points.</b> Treat zero charge. Take the vanishing-field limit. State when the two momenta coincide.</li></ul><h4>Alternative approach</h4><p>Using the Landau gauge <span class=\"fl-inline\">A_y=B_zx</span> makes the sole nonzero mixed term explicit. Reversing the transverse axis order reverses the commutator and leaves the spacing fixed.</p><h4>Common errors</h4><p>Canonical momentum components commute here. Attributing the extra commutator to curved coordinates or dropping the sign of the charge would give the wrong magnetic response.</p>"
 },
 "FRQ-07": {
  "page": 24,
  "why": "<p><b>(a)</b> In one ideal run the detector registers the electron in one lobe, with probabilities <span class=\"fl-inline\">0.3</span> and <span class=\"fl-inline\">0.7</span>. For 100 independent copies the expected counts are 30 and 70. The standard deviation of the first count is <span class=\"fl-inline\">\\sqrt{100(0.3)(0.7)}=\\sqrt{21}</span>, so an exact split is unnecessary.</p><p><b>(b)</b> A charge detector in the first region records either <span class=\"fl-inline\">-e</span> or zero. Its mean is <span class=\"fl-inline\">0.3(-e)+0.7(0)=-0.3e</span>. This fractional mean comes from averaging whole-electron events. In each complete run the two detector charges sum to <span class=\"fl-inline\">-e</span>.</p><p><b>(c)</b> Let the normalized components arrive at one output with amplitudes <span class=\"fl-inline\">u,v</span> before the preparation weights. A coherent recombination gives</p><span class=\"fl-display\">P=0.3|u|^2+0.7|v|^2</span><span class=\"fl-display\">{}+2\\sqrt{0.21}\\,\\mathrm{Re}(e^{i\\alpha}u^*v).</span><p>Separated lobes have negligible overlap at each detector, but overlapping them later reveals the relative phase <span class=\"fl-inline\">\\alpha</span>. A common phase cancels from this expression.</p><p><b>(d)</b> An exact <span class=\"fl-inline\">N</span>-electron wavefunction <span class=\"fl-inline\">\\Psi(\\mathbf r_1,s_1,\\ldots,\\mathbf r_N,s_N)</span> changes sign under exchange of two complete electron labels. It predicts joint detections. A single orbital or a one-electron density has insufficient information to reconstruct all those correlations.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Gives the single-event result. Predicts both relative frequencies. Distinguishes expected from exact counts.</li><li><b>Part (b), 3 points.</b> Gives the possible local charges. Derives the fractional mean. Preserves the whole charge in each run.</li><li><b>Part (c), 3 points.</b> Constructs a common output. Displays the relative-phase term. Distinguishes separation from recombination.</li><li><b>Part (d), 3 points.</b> Includes all coordinates and spins. States antisymmetry. Explains what the one-body description omits.</li></ul><h4>Alternative approach</h4><p>A density-matrix treatment is acceptable and may contrast the coherent superposition with an incoherent 0.3/0.7 mixture.</p><h4>Common errors</h4><p>Common errors are predicting partial electron charges in one run, dismissing all phase as unobservable, or representing an interacting many-electron state by one coordinate exactly.</p>"
 },
 "FRQ-08": {
  "page": 25,
  "why": "<p><b>(a)</b> In this convention <span class=\"fl-inline\">|\\Psi|^2=\\rho_s</span> measures the coherent carrier contribution. The angle <span class=\"fl-inline\">\\theta</span> describes collective phase order among overlapping pairs. A single-electron probability amplitude would instead be normalized to one electron detection across the sample.</p><p><b>(b)</b> Apply the mechanical momentum to the field. In the real part of <span class=\"fl-inline\">\\Psi^*(-i\\hbar\\nabla-q\\mathbf A)\\Psi</span>, the amplitude derivative drops out. Divide by <span class=\"fl-inline\">m\\rho_s</span> for the velocity and multiply by charge density for the current.</p><span class=\"fl-display\">\\mathbf v=\\frac{\\hbar\\nabla\\theta-q\\mathbf A}{m},\\qquad \\mathbf J=q\\rho_s\\mathbf v.</span><p>Here <span class=\"fl-inline\">q=-2e</span> and <span class=\"fl-inline\">m</span> denotes the effective pair mass.</p><p><b>(c)</b> Adding a constant to <span class=\"fl-inline\">\\theta</span> changes neither its gradient nor the endpoint difference. Under a local gauge change the two endpoint phases can shift unequally. The measured combination is</p><span class=\"fl-display\">\\delta=\\theta_2-\\theta_1-\\frac q\\hbar\\int_1^2\\mathbf A\\cdot d\\mathbf l.</span><p>The integral's shift subtracts <span class=\"fl-inline\">q(\\chi_2-\\chi_1)/\\hbar</span>, canceling the extra endpoint phase.</p><p><b>(d)</b> Persistent currents depend on the stability of the winding sector. Fluxoid quantization follows from integer winding. Junction tunneling responds to the phase difference, and interference between two such paths produces periodic flux modulation. The same phase-current relation also gives London screening.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Uses the specified density normalization. Interprets the phase. Identifies the collective character.</li><li><b>Part (b), 3 points.</b> Computes the phase momentum. Divides by the pair mass. Forms the signed electric current density.</li><li><b>Part (c), 3 points.</b> Tests a constant shift. Includes the oriented path. Cancels the local gauge change.</li><li><b>Part (d), 3 points.</b> Explains one phase-sensitive phenomenon. Connects a second phenomenon to the relevant phase property. Gives a distinct third mechanism.</li></ul><h4>Alternative approach</h4><p>Using a condensate density differing by a factor of two is acceptable if pair density and electron density conventions are stated.</p><h4>Common errors</h4><p>Errors include normalizing the macroscopic field to one electron, omitting the signed pair charge, or treating absolute phase at one point as a direct meter reading.</p>"
 },
 "FRQ-09": {
  "page": 26,
  "why": "<p><b>(a)</b> In a conventional superconductor lattice response can mediate an effective attraction near the Fermi surface. A typical zero-current pair correlates opposite momenta in a spin singlet. Its charge is <span class=\"fl-inline\">-2e</span>, its spin is zero and its spatial extent can be much larger than the mean electron spacing.</p><p><b>(b)</b> Two spin-half constituents can form an integer-spin pairing channel. Many overlapping pairs can contribute to a common coherent amplitude. A spatial twist of its phase costs energy and carries current. The complete electronic state still obeys antisymmetry when two electrons are exchanged.</p><p><b>(c)</b> The total electron density counts all electrons. The superfluid density describes the part contributing to dissipationless response. At finite temperature quasiparticles can give a normal response alongside it. In pair-density units <span class=\"fl-inline\">2\\rho_s</span> is the corresponding carrier count in electron units for this simple model.</p><p><b>(d)</b> With <span class=\"fl-inline\">m</span> and <span class=\"fl-inline\">q</span> fixed, two immediate predictions are</p><span class=\"fl-display\">\\lambda_L=\\sqrt{\\frac m{\\mu_0\\rho_s q^2}},\\qquad |J|=|q|\\rho_s |v|.</span><p>A lower density allows deeper penetration and supports less current at a given velocity. The critical current generally falls toward the transition, but its precise value also depends on depairing, geometry and vortex motion.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identifies the attractive mechanism. Gives charge and spin. Describes momentum pairing and spatial extent.</li><li><b>Part (b), 3 points.</b> Combines the fermionic constituents. Explains collective phase rigidity. Preserves electron exchange symmetry.</li><li><b>Part (c), 3 points.</b> Distinguishes total and coherent densities. Names the finite-temperature excitations. Uses a consistent pair or electron count.</li><li><b>Part (d), 3 points.</b> Predicts the penetration trend. Computes the fixed-velocity change. Distinguishes this scaling from a critical-current prediction.</li></ul><h4>Alternative approach</h4><p>A microscopic phonon explanation is not required beyond an effective attraction; unconventional mechanisms are acceptable only if identified as outside the conventional model.</p><h4>Common errors</h4><p>Common errors are treating pairs as nonoverlapping point molecules, canceling electric charge with opposite spin, or assuming every electron belongs to the superfluid at finite temperature.</p>"
 },
 "FRQ-10": {
  "page": 26,
  "why": "<p><b>(a)</b> Single-valuedness fixes an integer winding while the coherent field remains nonzero around the ring. A state can relax within its branch without reaching the lower-energy branch of another winding. Phase stiffness and the excitation gap suppress ordinary decay channels. A prepared current can therefore persist without an applied voltage under subcritical conditions.</p><p><b>(b)</b> For a thin uniform ring of circumference <span class=\"fl-inline\">L</span> with tangential velocity <span class=\"fl-inline\">v_n</span> and prescribed total flux <span class=\"fl-inline\">\\Phi</span>, integrate the mechanical momentum relation.</p><span class=\"fl-display\">v_n=\\frac{nh-q\\Phi}{mL},\\qquad</span><span class=\"fl-display\">K_n=\\frac{(nh-q\\Phi)^2}{2mL^2}.</span><p>Here <span class=\"fl-inline\">K_n</span> is the flow kinetic energy per pair. Each integer selects a different parabola in flux. With appreciable self-inductance include magnetic energy and determine the flux consistently.</p><p><b>(c)</b> During a phase slip the magnitude of the order parameter vanishes locally, permitting the phase to change by a full turn. A vortex crossing the wall can also change winding. Thermal activation or quantum tunneling can connect branches.</p><p><b>(d)</b> In a resistive ring of inductance <span class=\"fl-inline\">\\mathcal L</span> and resistance <span class=\"fl-inline\">R</span>, zero applied voltage gives <span class=\"fl-inline\">\\mathcal L\\dot I+RI=0</span>, so <span class=\"fl-inline\">I(t)=I(0)e^{-Rt/\\mathcal L}</span>. Joule heating dissipates energy at <span class=\"fl-inline\">I^2R</span>. The metastable supercurrent has no comparable continuous resistive decay in the ideal model.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identifies the winding constraint. Explains the barrier between sectors. Connects metastability to persistence.</li><li><b>Part (b), 3 points.</b> Uses the gauge-invariant circulation. Obtains velocity branches. Relates those branches to kinetic and magnetic energy.</li><li><b>Part (c), 3 points.</b> Describes a specific event. Explains the loss of a defined phase. Identifies a means to cross the barrier.</li><li><b>Part (d), 3 points.</b> Gives a relaxation mechanism for the metal. Relates it to dissipation or a decay law. Contrasts persistent zero-voltage current.</li></ul><h4>Alternative approach</h4><p>An equivalent free-energy landscape versus winding or fluxoid earns full credit if local minima and barrier crossing are explicit.</p><h4>Common errors</h4><p>Errors include saying no interactions occur, allowing n to drift continuously, or identifying a gauge transformation as a physical phase slip.</p>"
 },
 "FRQ-11": {
  "page": 27,
  "why": "<p><b>(a)</b> Assume a uniform pair density and no vortex in the sample. Use <span class=\"fl-inline\">\\mathbf J=(\\rho_s q/m)(\\hbar\\nabla\\theta-q\\mathbf A)</span>. The phase gradient has zero curl here, and <span class=\"fl-inline\">\\nabla\\times\\mathbf A=\\mathbf B</span>.</p><span class=\"fl-display\">\\nabla\\times\\mathbf J=-\\frac{\\rho_s q^2}{m}\\mathbf B.</span><p>Both factors of charge are required.</p><p><b>(b)</b> In magnetostatics take the curl of <span class=\"fl-inline\">\\nabla\\times\\mathbf B=\\mu_0\\mathbf J</span>. Since <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=0</span>, the left side is <span class=\"fl-inline\">-\\nabla^2\\mathbf B</span>. Substituting the current curl gives</p><span class=\"fl-display\">\\nabla^2\\mathbf B=\\frac{\\mathbf B}{\\lambda_L^2},\\qquad \\lambda_L^2=\\frac m{\\mu_0\\rho_s q^2}.</span><p><b>(c)</b> Choose <span class=\"fl-inline\">\\mathbf B=B_z(x)\\hat{\\mathbf z}</span>. Of the two exponential solutions, the growing one violates boundedness. Apply <span class=\"fl-inline\">B_z(0)=B_0</span> and use Ampère's law for the current.</p><span class=\"fl-display\">B_z(x)=B_0e^{-x/\\lambda_L},\\qquad J_y=-\\frac{B_z'}{\\mu_0}=\\frac{B_z}{\\mu_0\\lambda_L}.</span><p>The integrated current per transverse width is <span class=\"fl-inline\">B_0/\\mu_0</span>. This layer supplies the field opposing the applied field inside.</p><p><b>(d)</b> The positive length scales as <span class=\"fl-inline\">\\sqrt{m}/(|q|\\sqrt{\\rho_s})</span>. Quadrupling pair mass doubles the length. Doubling charge magnitude or quadrupling density halves it, with other variables fixed. Reversing the sign of charge has no effect.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> States the uniform, vortex-free assumptions. Takes the curl of the phase-current relation. Gets the negative coefficient and charge square.</li><li><b>Part (b), 3 points.</b> Uses the magnetostatic equation. Applies the double-curl identity. Identifies the penetration equation and length.</li><li><b>Part (c), 3 points.</b> Selects the decaying exponential. Uses the surface value. Relates the field gradient to the screening current.</li><li><b>Part (d), 3 points.</b> Gives the mass scaling. Gives the charge magnitude scaling. Gives the density scaling.</li></ul><h4>Alternative approach</h4><p>A derivation in terms of an inverse penetration parameter is acceptable if the final length convention is made explicit.</p><h4>Common errors</h4><p>Common errors are retaining curl of a smooth phase as nonzero without a vortex, choosing the growing solution, or confusing <i>λ<sub>L</sub></i> with its inverse.</p>"
 },
 "FRQ-12": {
  "page": 28,
  "why": "<p><b>(a)</b> Prepare both thick simply connected samples in a weak static field. In the ideal conductivity model, bulk field initially present can remain when the resistance reaches zero. The equilibrium superconductor below its field threshold expels flux from the bulk, leaving a near-surface penetration layer.</p><p><b>(b)</b> For a fixed loop inside the ideal conductor, <span class=\"fl-inline\">\\mathbf E=0</span> gives</p><span class=\"fl-display\">\\frac{d\\Phi_B}{dt}=-\\oint\\mathbf E\\cdot d\\mathbf l=0.</span><p>This fixes the change in flux while allowing a nonzero initial value. Superconducting equilibrium additionally selects a screening state through its free energy and phase stiffness.</p><p><b>(c)</b> Cool in a weak applied field and measure the interior field well away from the surface. Repeat after cooling in zero field and then turning on the same field. Equilibrium Meissner screening gives a small interior field in both histories. An ideal frozen-flux model can remember which history was used.</p><p><b>(d)</b> A sample with thickness comparable to <span class=\"fl-inline\">\\lambda_L</span> has no deep interior. In a type-II material above the lower critical field, vortices allow flux into the bulk. Defects can pin vortices and retain a history-dependent signal. Sufficiently strong fields can also destroy superconductivity.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> States the field history. Predicts the retained field for ideal conduction. Predicts bulk expulsion for the superconductor.</li><li><b>Part (b), 3 points.</b> Applies Faraday's law. Distinguishes a fixed value from a zero value. Identifies an additional superconducting condition.</li><li><b>Part (c), 3 points.</b> Gives both preparation protocols. Specifies an interior field measurement. Compares the two predicted histories.</li><li><b>Part (d), 3 points.</b> Names a geometric or field limitation. Gives a second distinct limitation. Explains the resulting residual field or loss of screening.</li></ul><h4>Alternative approach</h4><p>A magnetic-susceptibility measurement is an acceptable experimental design if preparation history and field range are stated.</p><h4>Common errors</h4><p>Errors include asserting zero resistance mathematically forces B=0, claiming superconductors exclude all fields at any strength, or ignoring trapped vortices and sample geometry.</p>"
 },
 "FRQ-13": {
  "page": 29,
  "why": "<p><b>(a)</b> Choose an orientation and keep the contour inside material with nonzero order parameter. On returning to the start, <span class=\"fl-inline\">e^{i\\theta}</span> must agree with its initial value.</p><span class=\"fl-display\">\\oint\\nabla\\theta\\cdot d\\mathbf l=2\\pi n,\\qquad n\\in\\mathbb Z.</span><p><b>(b)</b> Integrate <span class=\"fl-inline\">m\\mathbf v=\\hbar\\nabla\\theta-q\\mathbf A</span> around this same contour. Stokes' theorem gives <span class=\"fl-inline\">\\Phi=\\oint\\mathbf A\\cdot d\\mathbf l</span> with the matching normal.</p><span class=\"fl-display\">m\\oint\\mathbf v\\cdot d\\mathbf l+q\\Phi=nh.</span><p><b>(c)</b> Negligible current at finite density means negligible velocity along the deep contour. Thus <span class=\"fl-inline\">\\Phi_n=nh/q=-nh/(2e)</span> for electron pairs and the chosen winding convention. The positive interval is</p><span class=\"fl-display\">\\Phi_0=|\\Phi_{n+1}-\\Phi_n|=\\frac h{2e}.</span><p>Reversing the loop orientation reverses both the signed flux and winding.</p><p><b>(d)</b> The period <span class=\"fl-inline\">h/|q|</span> inferred from phase winding gives <span class=\"fl-inline\">|q|=2e</span>, supporting coherent pairs. The hole lets the contour wind without shrinking through a region of nonzero order parameter. A contractible vortex-free contour has zero winding.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Requires nonzero amplitude on the path. Enforces single-valuedness. Gets integer winding including either sign.</li><li><b>Part (b), 3 points.</b> Integrates the mechanical relation. Identifies oriented flux. Converts <span class=\"fl-inline\">2\\pi\\hbar</span> to <span class=\"fl-inline\">h</span>.</li><li><b>Part (c), 3 points.</b> Drops circulation under the stated condition. Uses signed pair charge. Computes positive flux spacing.</li><li><b>Part (d), 3 points.</b> Infers charge magnitude. Explains the role of the hole. Tests a contractible contour.</li></ul><h4>Alternative approach</h4><p>Using signed flux and negative n for the electron-pair charge is acceptable; the reported quantum magnitude must be positive.</p><h4>Common errors</h4><p>Common errors are using h/e, omitting the circulation term before justifying it, or applying nonzero winding to every contractible loop.</p>"
 },
 "FRQ-14": {
  "page": 30,
  "why": "<p><b>(a)</b> Integrate <span class=\"fl-inline\">m\\mathbf v=\\hbar\\nabla\\theta-q\\mathbf A</span> around the coherent contour. Set <span class=\"fl-inline\">\\Phi_0=h/|q|</span> and let <span class=\"fl-inline\">N=n\\,\\mathrm{sgn}(q)</span> label the flux branches for a fixed positive orientation. Then</p><span class=\"fl-display\">\\Phi+\\frac m q\\oint\\mathbf v\\cdot d\\mathbf l=\\frac{nh}q=N\\Phi_0.</span><p>The circulation is appreciable here, so the fluxoid is quantized while the magnetic flux alone can vary.</p><p><b>(b)</b> In a uniform thin wire of length <span class=\"fl-inline\">\\ell</span> and area <span class=\"fl-inline\">S</span> take <span class=\"fl-inline\">I=\\rho_s q S v</span>. The circulation contribution equals <span class=\"fl-inline\">L_k I</span> with <span class=\"fl-inline\">L_k=m\\ell/(\\rho_s q^2 S)</span>. The magnetic flux is <span class=\"fl-inline\">\\Phi_{\\rm ext}+L_g I</span>. Finite penetration affects the current distribution and hence the effective inductances. Uniform flow is a useful approximation when the section is sufficiently thin.</p><p><b>(c)</b> For constant total inductance <span class=\"fl-inline\">L=L_k+L_g</span>, the allowed currents and stored energies at fixed applied flux are</p><span class=\"fl-display\">I_N=\\frac{N\\Phi_0-\\Phi_{\\rm ext}}{L},\\qquad</span><span class=\"fl-display\">E_N=\\frac{(N\\Phi_0-\\Phi_{\\rm ext})^2}{2L}.</span><p>Neighboring parabolas cross at <span class=\"fl-inline\">\\Phi_{\\rm ext}=(N+1/2)\\Phi_0</span>. An energy barrier can keep the ring on a metastable branch beyond a crossing.</p><p><b>(d)</b> A phase slip or a vortex crossing locally suppresses the amplitude to zero. The phase can then unwind and settle with one more or one fewer turn. Thermal activation or tunneling can enable this event. Smooth gauge relabeling cannot supply the physical transition.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Includes mechanical circulation. Uses signed charge and winding consistently. Distinguishes fluxoid from bare flux.</li><li><b>Part (b), 3 points.</b> Describes current penetration. Relates kinetic inductance to circulation. Includes the magnetic self-flux.</li><li><b>Part (c), 3 points.</b> Derives the current. Gets parabolic energy branches. Locates crossings and allows metastability.</li><li><b>Part (d), 3 points.</b> Identifies a switching event. Describes the loss of a defined phase. Connects it to discrete winding change.</li></ul><h4>Alternative approach</h4><p>Compare the two stored energies directly, <span class=\"fl-inline\">L_g I^2/2</span> in the magnetic field and <span class=\"fl-inline\">L_k I^2/2</span> in the moving condensate. Their sum gives the same branch curvature.</p><h4>Common errors</h4><p>Errors include calling bare flux exactly quantized in all geometries, letting the winding integer vary continuously, or omitting self-induced flux and current energy.</p>"
 },
 "FRQ-15": {
  "page": 31,
  "why": "<p><b>(a)</b> Put <span class=\"fl-inline\">R=\\sqrt\\rho</span> and <span class=\"fl-inline\">m\\mathbf v=\\hbar\\nabla\\theta-q\\mathbf A</span>. The imaginary part of the Schrödinger equation, after removing the common phase, is</p><span class=\"fl-display\">\\partial_t R=-\\mathbf v\\cdot\\nabla R-\\tfrac12 R\\nabla\\cdot\\mathbf v.</span><p>Multiply by <span class=\"fl-inline\">2R</span> and collect the two terms as <span class=\"fl-inline\">\\partial_t\\rho+\\nabla\\cdot(\\rho\\mathbf v)=0</span>. The conserved current is <span class=\"fl-inline\">\\rho\\mathbf v</span>.</p><p><b>(b)</b> The real part divided by <span class=\"fl-inline\">R</span> in a region with <span class=\"fl-inline\">R&gt;0</span> gives</p><span class=\"fl-display\">\\hbar\\partial_t\\theta+q\\varphi+\\frac12mv^2+Q=0,\\qquad</span><span class=\"fl-display\">Q=-\\frac{\\hbar^2}{2m}\\frac{\\nabla^2 R}{R}.</span><p>A model with a local interaction energy can include a chemical potential term as well.</p><p><b>(c)</b> Differentiate the momentum definition in time and use the gradient of the real equation. The potential derivatives combine into <span class=\"fl-inline\">\\mathbf E</span>, giving</p><span class=\"fl-display\">m\\partial_t\\mathbf v=q\\mathbf E-m\\nabla(v^2/2)-\\nabla Q.</span><p>Away from phase singularities <span class=\"fl-inline\">\\nabla\\times\\mathbf v=-q\\mathbf B/m</span>. Substitute <span class=\"fl-inline\">\\nabla(v^2/2)=(\\mathbf v\\cdot\\nabla)\\mathbf v+\\mathbf v\\times(\\nabla\\times\\mathbf v)</span> to obtain</p><span class=\"fl-display\">m(\\partial_t+\\mathbf v\\cdot\\nabla)\\mathbf v</span><span class=\"fl-display\">=q(\\mathbf E+\\mathbf v\\times\\mathbf B)-\\nabla Q.</span><p><b>(d)</b> For a field sampled along a moving density element, the chain rule adds the derivative from changing position to the derivative at a fixed point. This describes collective flow. Interference, phase winding and pair indistinguishability still matter, and the equation assigns no individual path to a named pair.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Defines the mechanical velocity. Obtains the imaginary amplitude equation. Converts it into continuity.</li><li><b>Part (b), 3 points.</b> Includes the signed scalar potential. Uses the mechanical kinetic energy. Gives the curvature term with its sign.</li><li><b>Part (c), 3 points.</b> Combines the time and scalar potential derivatives. Uses the velocity curl and vector identity. Recovers the Lorentz sign and pressure force.</li><li><b>Part (d), 3 points.</b> Explains both contributions. Relates the derivative to collective flow. Preserves the quantum interpretation.</li></ul><h4>Alternative approach</h4><p>An equivalent Bernoulli equation with a stated interaction chemical potential is acceptable and may better model compressibility.</p><h4>Common errors</h4><p>Common errors include losing quantum pressure, using partial instead of convective acceleration, or treating the order-parameter fluid as distinguishable classical particles.</p>"
 },
 "FRQ-16": {
  "page": 32,
  "why": "<p><b>(a)</b> Where the amplitude <span class=\"fl-inline\">R=\\sqrt\\rho</span> is positive and changes on length <span class=\"fl-inline\">L</span>, two derivatives give a scale <span class=\"fl-inline\">R/L^2</span>. Therefore</p><span class=\"fl-display\">Q=-\\frac{\\hbar^2}{2m}\\frac{R''}{R},\\qquad |Q|\\sim\\frac{\\hbar^2}{2mL^2}.</span><p>The dimensionless coefficient and sign depend on the shape.</p><p><b>(b)</b> If <span class=\"fl-inline\">Q</span> also changes over <span class=\"fl-inline\">L</span>, its force is of order <span class=\"fl-inline\">\\hbar^2/(2mL^3)</span>. Against a typical nonzero smooth force <span class=\"fl-inline\">F_*</span> require this scale to be much smaller than <span class=\"fl-inline\">F_*</span>. Equivalently,</p><span class=\"fl-display\">L\\gg\\left(\\frac{\\hbar^2}{2mF_*}\\right)^{1/3}.</span><p>In an interacting condensate compare <span class=\"fl-inline\">L</span> with the healing length too. A constant <span class=\"fl-inline\">Q</span> exerts no force regardless of its size.</p><p><b>(c)</b> Uniform positive density makes <span class=\"fl-inline\">R''=0</span>. For a contrasting smooth profile take <span class=\"fl-inline\">R=e^{-x^2/(2L^2)}</span>. Then <span class=\"fl-inline\">Q=\\hbar^2(1-x^2/L^2)/(2mL^2)</span> and its force at <span class=\"fl-inline\">x=L</span> is <span class=\"fl-inline\">\\hbar^2/(mL^3)</span>. Near interfaces the gradients can be large. At a true node the division by <span class=\"fl-inline\">R</span> fails and one must return to the underlying amplitude equation.</p><p><b>(d)</b> The one-component nondissipative equation omits normal quasiparticle currents and their dissipation. Thermal noise, lattice momentum exchange and pair breaking also require more physics. Realistic compressibility can require a specified interaction energy.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Uses amplitude curvature. Gets the inverse-square scale. Qualifies the profile-dependent coefficient.</li><li><b>Part (b), 3 points.</b> Takes one further derivative. Compares with the relevant force. States a length criterion with its assumptions.</li><li><b>Part (c), 3 points.</b> Tests the uniform limit. Shows how a varying amplitude supplies a force. Recognizes the node restriction.</li><li><b>Part (d), 3 points.</b> Identifies an omitted degree of freedom. Names a missing physical process. Explains the limitation for a real sample.</li></ul><h4>Alternative approach</h4><p>A calculation with a specific smooth profile, such as a hyperbolic tangent, is acceptable if it confirms the <i>1/L<sup>2</sup></i> scaling.</p><h4>Common errors</h4><p>Errors include treating Q as charge-dependent Lorentz force, declaring it zero whenever phase is uniform, or dropping it exactly at a density node where the simple estimate needs care.</p>"
 },
 "FRQ-17": {
  "page": 32,
  "why": "<p><b>(a)</b> Along a path from 1 to 2 use the signed pair charge <span class=\"fl-inline\">q</span> and define</p><span class=\"fl-display\">\\delta=\\theta_2-\\theta_1-\\frac q\\hbar\\int_1^2\\mathbf A\\cdot d\\mathbf l.</span><p>The endpoint difference gains <span class=\"fl-inline\">q(\\chi_2-\\chi_1)/\\hbar</span> under a gauge change. The line-integral change subtracts this same quantity.</p><p><b>(b)</b> Combining a weak tunneling matrix element with its conjugate gives a real energy proportional to <span class=\"fl-inline\">-\\cos\\delta</span>. Choose the current direction for which <span class=\"fl-inline\">J=(|q|/\\hbar)\\partial_\\delta U</span> and <span class=\"fl-inline\">U=-E_J\\cos\\delta</span>. Then</p><span class=\"fl-display\">J=J_c\\sin\\delta,\\qquad J_c=|q|E_J/\\hbar.</span><p>The current is odd and periodic under a full phase turn.</p><p><b>(c)</b> At zero voltage the phase can remain fixed. The greatest magnitude is <span class=\"fl-inline\">J_c</span> at <span class=\"fl-inline\">\\delta=\\pi/2+n\\pi</span>, with alternating signs. At <span class=\"fl-inline\">\\delta=n\\pi</span> the ideal current vanishes. A stationary nonzero phase can support a dc supercurrent without a voltage drop.</p><p><b>(d)</b> A thicker barrier reduces wavefunction overlap. In a simple tunneling regime the coupling decreases approximately exponentially with thickness and <span class=\"fl-inline\">J_c</span> decreases with it. Resistance and capacitance can also change in a real junction.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Fixes the path orientation. Gives the signed link phase. Checks gauge cancellation.</li><li><b>Part (b), 3 points.</b> Builds a real cosine coupling. Relates the current to a phase derivative. Obtains a periodic sine relation with a consistent sign.</li><li><b>Part (c), 3 points.</b> Connects zero voltage to constant phase. Gives both extrema and their phases. Locates the zeros.</li><li><b>Part (d), 3 points.</b> Relates thickness to overlap. Predicts the change in coupling. Gives the consequence for critical current.</li></ul><h4>Alternative approach</h4><p>An alternative sign for delta or J is acceptable when current direction and line-integral orientation are defined consistently.</p><h4>Common errors</h4><p>Common errors include using absolute phase, predicting current proportional to delta without periodicity, or assuming zero voltage implies zero supercurrent.</p>"
 },
 "FRQ-18": {
  "page": 33,
  "why": "<p><b>(a)</b> Choose the phase orientation of the lesson and a gauge with zero vector-potential integral across the barrier. Each reservoir phase changes at <span class=\"fl-inline\">-E_j/\\hbar</span>. Subtract the rates in the order <span class=\"fl-inline\">2-1</span> and use the electrochemical energy difference <span class=\"fl-inline\">E_1-E_2=qV</span>.</p><span class=\"fl-display\">\\dot\\delta=\\frac{qV}{\\hbar},\\qquad \\delta(t)=\\delta_0+\\frac{qVt}{\\hbar}</span><p><b>(b)</b> With <span class=\"fl-inline\">J=J_c\\sin\\delta</span> the signed rate determines the direction of rotation. The frequencies are magnitudes.</p><span class=\"fl-display\">J(t)=J_c\\sin\\!\\left(\\delta_0+\\frac{qVt}{\\hbar}\\right)</span><span class=\"fl-display\">\\omega_J=\\frac{|qV|}{\\hbar},\\qquad f_J=\\frac{|qV|}{h}</span><p>For electron pairs <span class=\"fl-inline\">|q|=2e</span>. Each cycle advances the phase by a full turn in one direction.</p><p><b>(c)</b> For <span class=\"fl-inline\">V\\ne0</span>, integrating the sine gives a cosine evaluated at endpoints one full turn apart. The endpoint values agree, so <span class=\"fl-inline\">\\bar J=0</span> over each complete cycle and in the long-time limit. A separate resistive channel can still carry direct current. At <span class=\"fl-inline\">V=0</span> the constant value <span class=\"fl-inline\">J_c\\sin\\delta_0</span> can be nonzero.</p><p><b>(d)</b> Under microwave drive the phase can lock, advancing by <span class=\"fl-inline\">2\\pi n</span> in each drive period <span class=\"fl-inline\">1/f_d</span>. The resulting mean voltage stays fixed while the bias current varies across a locking range.</p><span class=\"fl-display\">|\\bar V_n|=\\frac{|n|hf_d}{2e}</span><p>This is the integer step sequence. Locking over several drive periods can also give fractional steps in junctions with more general dynamics.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Declare phase and voltage orientations. Relate the phase rate to the energy difference. Integrate with the initial phase.</li><li><b>Part (b), 3 points.</b> Substitute the time-dependent phase. Give the angular frequency. Convert to cycles per second with the pair charge.</li><li><b>Part (c), 3 points.</b> Average the sine. Give the nonzero-voltage ideal result. Distinguish the static limit or a separate current channel.</li><li><b>Part (d), 3 points.</b> Describe microwave phase locking. Relate turns per period to mean phase rate. Obtain the step voltage with correct units.</li></ul><h4>Alternative approach</h4><p>Integrating the voltage over one locked cycle gives <span class=\"fl-inline\">n h/q</span>. Reversing the phase convention changes signed rates while preserving the measured frequency and step spacing.</p><h4>Common errors</h4><p>Using <span class=\"fl-inline\">\\hbar</span> in the ordinary frequency misses a full turn. A constant nonzero voltage alone drives an alternating ideal supercurrent. A steady quasiparticle contribution is a different current.</p>"
 },
 "FRQ-19": {
  "page": 34,
  "why": "<p><b>(a)</b> Take both link phases in the direction of current across the device. Subtracting the links closes the path and cancels the common endpoint phases. Choose the loop orientation so that</p><span class=\"fl-display\">\\delta_2-\\delta_1=2\\pi\\Phi/\\Phi_0\\pmod{2\\pi},\\quad \\Phi_0=h/(2e).</span><p>The difference includes the two vector-potential integrals. With negligible self-inductance the total flux is the applied flux.</p><p><b>(b)</b> Write <span class=\"fl-inline\">\\gamma=\\pi\\Phi/\\Phi_0</span> and choose representatives <span class=\"fl-inline\">\\delta_1=\\bar\\delta-\\gamma</span>, <span class=\"fl-inline\">\\delta_2=\\bar\\delta+\\gamma</span>. Adding the two sinusoidal currents gives</p><span class=\"fl-display\">I=2I_c\\sin\\bar\\delta\\cos\\gamma.</span><p>Varying the common phase allows <span class=\"fl-inline\">|\\sin\\bar\\delta|=1</span>, so the largest magnitude is</p><span class=\"fl-display\">I_{c,\\rm loop}=2I_c|\\cos(\\pi\\Phi/\\Phi_0)|.</span><p><b>(c)</b> Adding <span class=\"fl-inline\">\\Phi_0</span> increases <span class=\"fl-inline\">\\gamma</span> by <span class=\"fl-inline\">\\pi</span>. The cosine changes sign and its absolute value repeats. The envelope reaches <span class=\"fl-inline\">2I_c</span> at integer quanta and vanishes at <span class=\"fl-inline\">\\Phi=(n+1/2)\\Phi_0</span> when the two arm currents cancel.</p><p><b>(d)</b> Finite inductance makes the enclosed flux depend on circulating current. With unequal junction strengths and negligible inductance the half-quantum minimum becomes <span class=\"fl-inline\">|I_{c1}-I_{c2}|</span> and the maximum becomes <span class=\"fl-inline\">I_{c1}+I_{c2}</span>. Phase fluctuations can round the measured modulation. Each effect changes how one calibrates the loop.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specifies compatible orientations. Incorporates gauge-invariant link phases. Obtains the flux constraint modulo a full turn.</li><li><b>Part (b), 3 points.</b> Separates the mean phase. Adds the currents coherently. Maximizes over the mean phase and takes the magnitude.</li><li><b>Part (c), 3 points.</b> Gives the envelope period. Identifies the constructive peaks. Locates and explains the zeros.</li><li><b>Part (d), 3 points.</b> Includes induced flux. Explains the residual minimum from asymmetry. Describes the effect of noise.</li></ul><h4>Alternative approach</h4><p>Maximize the imaginary part of <span class=\"fl-inline\">e^{i\\bar\\delta}(I_{c1}e^{-i\\gamma}+I_{c2}e^{i\\gamma})</span>. Its maximum is the length of the phasor sum.</p><h4>Common errors</h4><p>Errors include adding junction probabilities incoherently, assigning period h/e, or treating the local A value rather than enclosed flux as the modulation control.</p>"
 },
 "FRQ-20": {
  "page": 35,
  "why": "<p><b>(a)</b> Two useful observations are the coherent charge magnitude <span class=\"fl-inline\">2e</span> and persistent current under suitable conditions. Four corrections matter. Pair formation depends on interactions. The pairs can extend over many lattice spacings. Many pairs overlap in a coherent state. Zero resistance by itself cannot explain the equilibrium expulsion of magnetic field.</p><p><b>(b)</b> Write <span class=\"fl-inline\">\\Psi=\\sqrt{\\rho_s}e^{i\\theta}</span> for the order parameter and <span class=\"fl-inline\">q=-2e</span> for electron pairs. In pair-density units the current is</p><span class=\"fl-display\">\\mathbf J=\\frac{q\\rho_s}{m}(\\hbar\\nabla\\theta-q\\mathbf A).</span><p>The transformations <span class=\"fl-inline\">\\theta\\to\\theta+q\\chi/\\hbar</span> and <span class=\"fl-inline\">\\mathbf A\\to\\mathbf A+\\nabla\\chi</span> cancel inside the parentheses. The mechanical momentum and current therefore have unambiguous predictions.</p><p><b>(c)</b> Curling the current in a uniform, vortex-free region and using magnetostatics gives <span class=\"fl-inline\">\\nabla^2\\mathbf B=\\mathbf B/\\lambda_L^2</span>, hence exponential screening. Around a hole, winding gives <span class=\"fl-inline\">m\\oint\\mathbf v\\cdot d\\mathbf l+q\\Phi=nh</span>, with flux spacing <span class=\"fl-inline\">h/(2e)</span> when circulation is negligible. Across a weak link the completed phase gives</p><span class=\"fl-display\">J=J_c\\sin\\delta,\\qquad \\hbar\\dot\\delta=qV</span><p>in the specified voltage convention. A constant voltage fixes the frequency <span class=\"fl-inline\">2e|V|/h</span>.</p><p><b>(d)</b> The simple model takes the pairing mechanism and gap as inputs, omits dissipative normal currents, assumes a local electromagnetic response and cannot resolve a vortex core with a uniform-density equation. Strong fields can break pairs. Fluctuation-driven slips, capacitance and shunt resistance can matter in real devices. Quantitative use requires the appropriate material, temperature and device regime.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identifies both useful features. Corrects the noninteracting and point-particle assumptions. Addresses collective coherence and equilibrium screening.</li><li><b>Part (b), 3 points.</b> Defines the collective variables and charge. Forms the current with the pair mass. Demonstrates gauge cancellation.</li><li><b>Part (c), 3 points.</b> Relates the curl to screening. Connects winding to the flux quantum. Gives both current and phase dynamics across the junction.</li><li><b>Part (d), 3 points.</b> Identifies two missing microscopic or transport ingredients. Gives two further limits on field or device behavior. Relates the limitations to a regime of validity.</li></ul><h4>Alternative approach</h4><p>A Ginzburg-Landau, BCS, or two-fluid vocabulary is acceptable when every added term is accurately tied to the chapter-level relations.</p><h4>Common errors</h4><p>Common errors include accepting h/e flux periodicity, treating A as absolute, equating zero resistance with complete Meissner expulsion, or claiming every electron belongs to an isolated pair.</p>"
 }
});
